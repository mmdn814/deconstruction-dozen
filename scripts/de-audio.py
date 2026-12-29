#!/usr/bin/env python3
"""德语录音：单词（词表 + 发音页用到的词）、发音页单音、最小对立句，以及已经写好的句子内容
（12 金句、变时态 / 扩句、语言地图、常用句子、小人图、骨架句：对应数据存在才生成）。
句子用 edge-tts 的 de-DE-SeraphinaMultilingualNeural，单词和单音用 de-DE-KatjaNeural，再裁掉首尾静音。

    python3 scripts/de-audio.py     生成缺的文件，并更新 src/data/wordAudioIndex.json 的 de 部分和句子清单

代理从环境变量 HTTPS_PROXY 读取。
"""
import asyncio, hashlib, json, os, re, ssl, subprocess

LANG = 'de'
VOICE = 'de-DE-SeraphinaMultilingualNeural'  # 句子
# 单词和发音表的单音用只说德语的 Katja：多语言声音读单独一个词时，偶尔判断不准是哪种语言
WORD_VOICE = 'de-DE-KatjaNeural'
PROXY = os.environ.get('HTTPS_PROXY') or os.environ.get('HTTP_PROXY') or None
CA = os.environ.get('SSL_CERT_FILE') or ('/root/.ccr/ca-bundle.crt' if os.path.exists('/root/.ccr/ca-bundle.crt') else None)
if CA:
    _orig = ssl.create_default_context
    def _ctx(*a, **k):
        c = _orig(*a, **k)
        c.load_verify_locations(CA)
        return c
    ssl.create_default_context = _ctx
import edge_tts  # noqa: E402

sem = asyncio.Semaphore(6)
fails = []
FLT = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse'


def clean_key(w):
    # 和 src/lib/core.js 的 cleanWordAudioKey 一致
    w = str(w or '').split('(')[0].split('（')[0]
    return re.sub(r'[.,!?;:"\'~]', '', w).strip()


def file_name(key):
    return re.sub(r'[^\w]+', '_', key).strip('_') + '__' + hashlib.sha1(key.encode()).hexdigest()[:10] + '.mp3'


async def tts(text, out, voice=VOICE):
    if os.path.exists(out) and os.path.getsize(out) > 500:
        return
    os.makedirs(os.path.dirname(out), exist_ok=True)
    tmp = out + '.raw.mp3'
    for attempt in range(6):
        async with sem:
            try:
                await edge_tts.Communicate(text, voice, proxy=PROXY).save(tmp)
                if os.path.getsize(tmp) > 500:
                    break
            except Exception:
                pass
        await asyncio.sleep(2 + attempt * 3)
    else:
        fails.append((out, text))
        return
    r = await asyncio.create_subprocess_exec('ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', FLT, '-ac', '1', '-b:a', '48k', out)
    await r.wait()
    os.remove(tmp)


def load():
    js = r"""
const fs = require('fs');
const { zeroToOneDataByLang } = require('./src/data/zeroToOne.js');
const z = zeroToOneDataByLang.de;
const words = [];
for (const f of fs.readdirSync('src/data/words/de')) for (const l of fs.readFileSync('src/data/words/de/' + f, 'utf8').split('\n')) if (l.trim()) words.push(l.split('|')[0]);
z.phoneticCategories.forEach((c) => c.items.forEach((it) => words.push(it.sample)));
z.soundClusters.forEach((c) => c.words.forEach((x) => words.push(x.w)));
z.minimalPairs.forEach((p) => words.push(p.w1, p.w2));
Object.values(z.legoWords).flat().forEach((x) => words.push(x.w));
const sents = [];
// 后面几期的内容：数据写好了才生成
const { sentencesByLang } = require('./src/data/sentences.js');
const { flattenDrills, DRILLS } = require('./src/data/drills.js');
(sentencesByLang.de || []).forEach((x) => {
  sents.push({ text: x.en.join(' '), out: `public/audio/core/de/core_${x.id}.mp3` }, { text: x.workplace, out: `public/audio/core/de/workplace_${x.id}.mp3` });
  x.en.forEach((w) => words.push(w));
  if (!DRILLS.de || !DRILLS.de[x.id]) return;
  const d = flattenDrills('de', x.id);
  d.tenses.forEach((g) => g.rows.forEach((r) => sents.push({ text: r.text, out: `public/audio/drills/de/${r.key}.mp3`, drill: r.key })));
  d.expand.forEach((r) => sents.push({ text: r.text, out: `public/audio/drills/de/${r.key}.mp3`, drill: r.key }));
});
let MAP = null;
try { MAP = require('./src/data/langMapDe.js').MAP_DE; } catch (e) {}
if (MAP) {
  const blocks = MAP.posters.flatMap((p) => p.blocks);
  blocks.filter((b) => b.t === 'ladder').forEach((b) => b.lines.forEach((l, i) => {
    sents.push({ text: l.parts.map((p) => p[1]).join(' '), out: `public/audio/map/de/ladder_${i}.mp3` });
    l.parts.forEach((p) => words.push(p[1]));
  }));
  blocks.filter((b) => b.t === 'table').forEach((b) => b.rows.forEach((r) => r.forEach((c) => Array.isArray(c) && words.push(c[0]))));
}
const phon = [];
z.phoneticCategories.forEach((c) => c.items.forEach((it, i) => phon.push({ id: c.id, i, sound: it.sound })));
console.log(JSON.stringify({ words, phon, sents, pairs: z.minimalPairs.map((p) => p.sentence) }));
"""
    return json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)


async def main():
    d = load()
    index, jobs, drills, ladder_keys = {}, [], [], []
    for w in d['words']:
        key = clean_key(w)
        if not key or key in index:
            continue
        index[key] = file_name(key)
        jobs.append(tts(key.replace('/', ', '), f'public/audio/words/{LANG}/{index[key]}', WORD_VOICE))
    for p in d['phon']:
        jobs.append(tts(p['sound'], f"public/audio/phonemes/{LANG}/{p['id']}_{p['i']}.mp3", WORD_VOICE))
    for i, s in enumerate(d['pairs']):
        jobs.append(tts(s, f'public/audio/zerotoone/{LANG}/pair_{i}.mp3'))
    for x in d['sents']:
        if x['out']:
            jobs.append(tts(x['text'], x['out']))
            if x.get('drill'):
                drills.append(x['drill'])
    if os.path.exists(f'src/data/ladder/{LANG}.json'):
        for lid, lesson in json.load(open(f'src/data/ladder/{LANG}.json', encoding='utf-8')).items():
            for i, text in enumerate(lesson['s']):
                ladder_keys.append(f'{lid}_{i}')
                jobs.append(tts(text, f'public/audio/ladder/{LANG}/{lid}_{i}.mp3'))
    if os.path.exists('src/data/picturesDe.json'):
        for i, text in enumerate(json.load(open('src/data/picturesDe.json', encoding='utf-8'))):
            jobs.append(tts(re.sub(r'\s*\(.*?\)', '', text), f'public/audio/stages/{LANG}/scene_{i}.mp3'))
    skel = json.loads(subprocess.run(['node', 'scripts/skeleton-sentences.mjs'], capture_output=True, text=True, check=True).stdout)
    for r in skel:
        if r['lang'] == LANG:
            jobs.append(tts(r['text'], f"public/audio/skeletons/{LANG}/{r['slug']}.mp3"))
    print(f'{len(index)} 个单词，{len(d["phon"])} 个单音，共 {len(jobs)} 个文件', flush=True)
    for chunk in range(0, len(jobs), 200):
        await asyncio.gather(*jobs[chunk:chunk + 200])
        print(f'{min(chunk + 200, len(jobs))}/{len(jobs)}，失败 {len(fails)}', flush=True)
    idx_path = 'src/data/wordAudioIndex.json'
    allidx = json.load(open(idx_path, encoding='utf-8'))
    allidx[LANG] = {k: v for k, v in sorted(index.items()) if os.path.exists(f'public/audio/words/{LANG}/{v}')}
    json.dump(allidx, open(idx_path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    if drills:
        man_path = 'src/data/drills-audio.json'
        man = json.load(open(man_path, encoding='utf-8'))
        for k in drills:
            if os.path.exists(f'public/audio/drills/{LANG}/{k}.mp3'):
                man[k] = {'src': 'tts', 'voice': VOICE}
        with open(man_path, 'w', encoding='utf-8') as f:
            json.dump(dict(sorted(man.items())), f, ensure_ascii=False, indent=1)
            f.write('\n')
    if ladder_keys:
        lad_path = 'src/data/ladder/audio.json'
        lad = json.load(open(lad_path, encoding='utf-8'))
        for k in ladder_keys:
            if os.path.exists(f'public/audio/ladder/{LANG}/{k}.mp3'):
                lad.setdefault(k, {})[LANG] = {'src': 'tts', 'voice': VOICE}
        with open(lad_path, 'w', encoding='utf-8') as f:
            json.dump(lad, f, ensure_ascii=False, indent=1, sort_keys=True)
            f.write('\n')
    print('失败', len(fails), fails[:5])


asyncio.run(main())
