#!/usr/bin/env python3
"""英语合成录音统一用 edge-tts 的 en-US-AvaMultilingualNeural 重新生成（比原来的 Jenny 更自然）。

覆盖：单词、12 金句和职场句、变时态 / 扩句练习和常用句子里的合成句（Tatoeba 真人录音不动）、
语言地图、最小对立句、图片场景、棋盘骨架句。裁掉首尾静音，写成 48 kbps 单声道 mp3。

    python3 scripts/en-audio.py              # 全部重新生成（已经是 Ava 的跳过，见 .ava-done.json）
    python3 scripts/en-audio.py --only words # 只做一组：words core drills ladder map zerotoone stages skeletons
    python3 scripts/en-audio.py --list       # 只列出要生成的条目数

代理从环境变量 HTTPS_PROXY 读取。拼读用的分音节录音是另外一套（scripts/spell-audio.py），换了声音要一起重录（--redo）。
"""
import argparse, asyncio, json, os, re, ssl, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = 'en-US-AvaMultilingualNeural'
PROXY = os.environ.get('HTTPS_PROXY') or os.environ.get('HTTP_PROXY') or None
DONE_FILE = os.path.join(ROOT, 'scripts/.ava-done.json')  # 断点续跑用，不提交

# 走 HTTPS 代理时，代理证书可能不在系统证书里：有 CA 文件就一起信任
CA = os.environ.get('SSL_CERT_FILE') or ('/root/.ccr/ca-bundle.crt' if os.path.exists('/root/.ccr/ca-bundle.crt') else None)
if CA:
    _orig = ssl.create_default_context
    def _ctx(*a, **k):
        c = _orig(*a, **k)
        c.load_verify_locations(CA)
        return c
    ssl.create_default_context = _ctx
import edge_tts  # noqa: E402


def node(js):
    return json.loads(subprocess.run(['node', '--input-type=module', '-e', js], cwd=ROOT, capture_output=True, text=True, check=True).stdout)


def items():
    out = []
    add = lambda group, text, path: text and out.append({'g': group, 'text': re.sub(r'\(.*?\)|（.*?）', '', text).strip(), 'out': path})
    idx = json.load(open(os.path.join(ROOT, 'src/data/wordAudioIndex.json'), encoding='utf-8'))['en']
    for key, f in idx.items():
        add('words', key, f'public/audio/words/en/{f}')
    data = node("""
const s = await import('./src/data/sentences.js');
const d = await import('./src/data/drills.js');
const z = await import('./src/data/zeroToOne.js');
const core = s.sentencesByLang.en.map((x) => ({ id: x.id, core: x.en.join(' '), work: x.workplace || '' }));
const drills = [];
for (const id of Object.keys(d.DRILLS.en)) { const f = d.flattenDrills('en', Number(id)); [...f.tenses.flatMap((g) => g.rows), ...f.expand].forEach((r) => drills.push({ key: r.key, text: r.text })); }
console.log(JSON.stringify({ core, drills, pairs: (z.zeroToOneDataByLang.en.minimalPairs || []).map((p) => p.sentence) }));
""")
    for c in data['core']:
        add('core', c['core'], f"public/audio/core/en/core_{c['id']}.mp3")
        add('core', c['work'], f"public/audio/core/en/workplace_{c['id']}.mp3")
    dm = json.load(open(os.path.join(ROOT, 'src/data/drills-audio.json'), encoding='utf-8'))
    for r in data['drills']:
        if dm.get(r['key'], {}).get('src') == 'tts':
            add('drills', r['text'], f"public/audio/drills/en/{r['key']}.mp3")
    lm = json.load(open(os.path.join(ROOT, 'src/data/ladder/audio.json'), encoding='utf-8'))
    for p in ('part1.json', 'part2.json'):
        for lesson in json.load(open(os.path.join(ROOT, 'src/data/ladder', p), encoding='utf-8')):
            for i, s in enumerate(lesson['s']):
                key = f"{lesson['id']}_{i}"
                if lm.get(key, {}).get('en', {}).get('src') == 'tts':
                    add('ladder', s[0], f'public/audio/ladder/en/{key}.mp3')
    for i, s in enumerate(['I drank beer.', 'I drank cold beer.', 'I drank cold beer with a friend.', 'I drank cold beer with a friend at the bar.', 'I drank cold beer with a friend at the bar at 8 pm.']):
        add('map', s, f'public/audio/map/en/ladder_{i}.mp3')
    for i, s in enumerate(data['pairs']):
        add('zerotoone', s, f'public/audio/zerotoone/en/pair_{i}.mp3')
    src = open(os.path.join(ROOT, 'src/data/pictures.jsx'), encoding='utf-8').read()
    q = r"'((?:[^'\\]|\\.)*)'"
    for i, m in enumerate(re.findall(r"S\(\s*" + r",\s*".join([q] * 6) + r"\s*\)", src)):
        add('stages', m[0].replace("\\'", "'"), f'public/audio/stages/en/scene_{i}.mp3')
    skel = json.loads(subprocess.run(['node', 'scripts/skeleton-sentences.mjs'], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    for r in skel:
        if r['lang'] == 'en':
            add('skeletons', r['text'], f"public/audio/skeletons/en/{r['slug']}.mp3")
    return out


FLT = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse'


async def make(it, sem, done, fails):
    out = os.path.join(ROOT, it['out'])
    tmp = out + '.ava.mp3'
    for attempt in range(6):
        async with sem:
            try:
                await edge_tts.Communicate(it['text'], VOICE, proxy=PROXY).save(tmp)
                if os.path.getsize(tmp) > 500:
                    break
            except Exception:
                pass
        await asyncio.sleep(2 + attempt * 3)
    else:
        fails.append(it)
        return
    p = await asyncio.create_subprocess_exec('ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', FLT, '-ac', '1', '-b:a', '48k', out + '.new.mp3')
    await p.wait()
    os.replace(out + '.new.mp3', out)
    os.remove(tmp)
    done[it['out']] = it['text']


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--only')
    ap.add_argument('--list', action='store_true')
    a = ap.parse_args()
    todo = [x for x in items() if not a.only or x['g'] == a.only]
    done = json.load(open(DONE_FILE, encoding='utf-8')) if os.path.exists(DONE_FILE) else {}
    todo = [x for x in todo if done.get(x['out']) != x['text']]
    groups = {}
    for x in todo:
        groups[x['g']] = groups.get(x['g'], 0) + 1
    print('要生成：', groups, '共', len(todo))
    if a.list:
        return
    sem, fails = asyncio.Semaphore(6), []
    for i in range(0, len(todo), 200):
        await asyncio.gather(*(make(x, sem, done, fails) for x in todo[i : i + 200]))
        json.dump(done, open(DONE_FILE, 'w', encoding='utf-8'), ensure_ascii=False)
        print(f'{min(i + 200, len(todo))}/{len(todo)}，失败 {len(fails)}', flush=True)
    # 清单里的声音名改成 Ava
    for path, nested in (('src/data/drills-audio.json', False), ('src/data/ladder/audio.json', True)):
        m = json.load(open(os.path.join(ROOT, path), encoding='utf-8'))
        for k, v in m.items():
            e = v.get('en') if nested else (v if k.startswith('en') else None)
            if e and e.get('src') == 'tts':
                e['voice'] = VOICE
        with open(os.path.join(ROOT, path), 'w', encoding='utf-8') as f:
            json.dump(m, f, ensure_ascii=False, indent=1, sort_keys=True)
            f.write('\n')
    print('完成，失败：', [(x['out'], x['text']) for x in fails])


if __name__ == '__main__':
    sys.exit(asyncio.run(main()))
