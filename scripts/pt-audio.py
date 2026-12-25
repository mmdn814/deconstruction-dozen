# 巴西葡语录音：单词（词表 + 发音页用到的词）、发音页单音、最小对立句。用 edge-tts 的巴西葡语声音生成，再裁掉首尾静音。
#   python3 scripts/pt-audio.py            生成缺的文件，并更新 src/data/wordAudioIndex.json 的 pt 部分
# 代理从环境变量 HTTPS_PROXY 读取。
import asyncio, hashlib, json, os, re, subprocess, sys
import edge_tts

VOICE = 'pt-BR-FranciscaNeural'
PROXY = os.environ.get('HTTPS_PROXY') or os.environ.get('HTTP_PROXY') or None
sem = asyncio.Semaphore(8)
fails = []

def clean_key(w):
    # 和 src/lib/core.js 的 cleanWordAudioKey 一致
    w = str(w or '').split('(')[0].split('（')[0]
    return re.sub(r'[.,!?;:"\'~]', '', w).strip()

def file_name(key):
    return re.sub(r'[^\w]+', '_', key).strip('_') + '__' + hashlib.sha1(key.encode()).hexdigest()[:10] + '.mp3'

async def tts(text, out):
    if os.path.exists(out) and os.path.getsize(out) > 500:
        return
    os.makedirs(os.path.dirname(out), exist_ok=True)
    tmp = out + '.raw.mp3'
    for attempt in range(4):
        async with sem:
            try:
                await edge_tts.Communicate(text, VOICE, proxy=PROXY).save(tmp)
                break
            except Exception as e:
                if attempt == 3:
                    fails.append((out, text, str(e)))
                    return
        await asyncio.sleep(1 + attempt)
    # 裁掉开头和结尾的静音，前后各留 0.05 秒
    flt = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse'
    r = await asyncio.create_subprocess_exec('ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', flt, '-b:a', '48k', out)
    await r.wait()
    os.remove(tmp)

def load():
    js = r"""
const fs = require('fs');
const { zeroToOneDataByLang } = require('./src/data/zeroToOne.js');
const z = zeroToOneDataByLang.pt;
const words = [];
for (const f of fs.readdirSync('src/data/words/pt')) for (const l of fs.readFileSync('src/data/words/pt/' + f, 'utf8').split('\n')) if (l.trim()) words.push(l.split('|')[0]);
z.phoneticCategories.forEach((c) => c.items.forEach((it) => words.push(it.sample)));
z.soundClusters.forEach((c) => c.words.forEach((x) => words.push(x.w)));
z.minimalPairs.forEach((p) => words.push(p.w1, p.w2));
Object.values(z.legoWords).flat().forEach((x) => words.push(x.w));
// 12 金句、变时态 / 扩句练习、语言地图：句子录音，句子里的词也要有单词录音（点词会读）
const { sentencesByLang } = require('./src/data/sentences.js');
const { flattenDrills } = require('./src/data/drills.js');
const { MAP_PT } = require('./src/data/langMapPt.js');
const sents = [];
sentencesByLang.pt.forEach((x) => {
  sents.push({ text: x.en.join(' '), out: `public/audio/core/pt/core_${x.id}.mp3` }, { text: x.workplace, out: `public/audio/core/pt/workplace_${x.id}.mp3` });
  x.en.forEach((w) => words.push(w));
  const d = flattenDrills('pt', x.id);
  d.tenses.forEach((g) => g.rows.forEach((r) => sents.push({ text: r.text, out: `public/audio/drills/pt/${r.key}.mp3`, drill: r.key })));
  d.expand.forEach((r) => sents.push({ text: r.text, out: `public/audio/drills/pt/${r.key}.mp3`, drill: r.key }));
});
const blocks = MAP_PT.posters.flatMap((p) => p.blocks);
blocks.filter((b) => b.t === 'ladder').forEach((b) => b.lines.forEach((l, i) => {
  sents.push({ text: l.parts.map((p) => p[1]).join(' '), out: `public/audio/map/pt/ladder_${i}.mp3` });
  l.parts.forEach((p) => words.push(p[1]));
}));
blocks.filter((b) => b.t === 'table').forEach((b) => b.rows.forEach((r) => r.forEach((c) => Array.isArray(c) && words.push(c[0]))));
blocks.filter((b) => b.t === 'usage').forEach((b) => b.items.forEach((it) => it.rows.forEach((r) => sents.push({ text: r[1], out: null }))));
const phon = [];
z.phoneticCategories.forEach((c) => c.items.forEach((it, i) => phon.push({ id: c.id, i, sound: it.sound })));
console.log(JSON.stringify({ words, phon, sents, pairs: z.minimalPairs.map((p) => p.sentence) }));
"""
    return json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)

async def main():
    d = load()
    index = {}
    jobs = []
    for w in d['words']:
        key = clean_key(w)
        if not key or key in index:
            continue
        index[key] = file_name(key)
        jobs.append(tts(key.replace('/', ', '), f'public/audio/words/pt/{index[key]}'))
    for p in d['phon']:
        jobs.append(tts(p['sound'], f"public/audio/phonemes/pt/{p['id']}_{p['i']}.mp3"))
    drills = []
    for x in d['sents']:
        if x['out']:
            jobs.append(tts(x['text'], x['out']))
            if x.get('drill'):
                drills.append(x['drill'])
    # 常用句子 400 句、小人图 61 句、飞行棋骨架句
    ladder = json.load(open('src/data/ladder/pt.json', encoding='utf-8'))
    ladder_keys = []
    for lid, lesson in ladder.items():
        for i, text in enumerate(lesson['s']):
            ladder_keys.append(f'{lid}_{i}')
            jobs.append(tts(text, f'public/audio/ladder/pt/{lid}_{i}.mp3'))
    for i, text in enumerate(json.load(open('src/data/picturesPt.json', encoding='utf-8'))):
        jobs.append(tts(text, f'public/audio/stages/pt/scene_{i}.mp3'))
    skel = json.loads(subprocess.run(['node', 'scripts/skeleton-sentences.mjs'], capture_output=True, text=True, check=True).stdout)
    for r in skel:
        if r['lang'] == 'pt':
            jobs.append(tts(r['text'], f"public/audio/skeletons/pt/{r['slug']}.mp3"))
    for i, s in enumerate(d['pairs']):
        jobs.append(tts(s, f'public/audio/zerotoone/pt/pair_{i}.mp3'))
    print(f'{len(index)} 个单词，{len(d["phon"])} 个单音，{len(d["pairs"])} 个句子', flush=True)
    done = 0
    for chunk in range(0, len(jobs), 200):
        await asyncio.gather(*jobs[chunk:chunk + 200])
        done += len(jobs[chunk:chunk + 200])
        print(f'{done}/{len(jobs)}', flush=True)
    idx_path = 'src/data/wordAudioIndex.json'
    allidx = json.load(open(idx_path, encoding='utf-8'))
    allidx['pt'] = {k: v for k, v in sorted(index.items()) if os.path.exists(f'public/audio/words/pt/{v}')}
    json.dump(allidx, open(idx_path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    man_path = 'src/data/drills-audio.json'
    man = json.load(open(man_path, encoding='utf-8'))
    for k in drills:
        if os.path.exists(f'public/audio/drills/pt/{k}.mp3'):
            man[k] = {'src': 'tts', 'voice': VOICE}
    json.dump(dict(sorted(man.items())), open(man_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    open(man_path, 'a').write('\n')
    lad_path = 'src/data/ladder/audio.json'
    lad = json.load(open(lad_path, encoding='utf-8'))
    for k in ladder_keys:
        if os.path.exists(f'public/audio/ladder/pt/{k}.mp3'):
            lad.setdefault(k, {})['pt'] = {'src': 'tts', 'voice': VOICE}
    json.dump(lad, open(lad_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1, sort_keys=True)
    open(lad_path, 'a').write('\n')
    print('失败', len(fails), fails[:5])

asyncio.run(main())
