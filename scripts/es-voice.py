#!/usr/bin/env python3
"""把西语的句子录音统一成西班牙口音（es-ES-ElviraNeural，和西语单词录音同一个声音）。

    python3 scripts/es-voice.py              # 常用句子 400 句和变时态/扩句里「合成」的西语录音 + 飞行棋骨架句
    python3 scripts/es-voice.py --only skeletons

- Tatoeba 真人录音（清单里 src 是 tatoeba 的）原样保留，只重录合成的。
- 只写 public/audio/ladder/es、public/audio/drills/es、public/audio/skeletons/es，以及 ladder/drills 的清单。
- 其他西语录音（12 句、场景、发音页、短文……）由 generate_audio.py 和 reading-audio.py 生成，它们的西语声音也已改成 Elvira。
代理从环境变量 HTTPS_PROXY 读取。需要 ffmpeg。
"""
import argparse, asyncio, importlib.util, json, os, ssl, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = 'es-ES-ElviraNeural'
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

spec = importlib.util.spec_from_file_location('sentence_audio', os.path.join(ROOT, 'scripts/sentence-audio.py'))
sa = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sa)


async def tts(text, out):
    tmp = out + '.raw.mp3'
    for attempt in range(4):
        try:
            await edge_tts.Communicate(text, VOICE, proxy=PROXY).save(tmp)
            if os.path.getsize(tmp) > 200:
                break
        except Exception as e:  # noqa: BLE001
            print('  retry', attempt + 1, text, e)
            await asyncio.sleep(2)
    else:
        return False
    os.replace(tmp, out)
    return True


async def run(jobs, limit=8):
    sem = asyncio.Semaphore(limit)
    fails = []

    async def one(text, out):
        async with sem:
            if not await tts(text, out):
                fails.append(out)
    await asyncio.gather(*(one(t, o) for t, o in jobs))
    return fails


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--only', choices=['sentences', 'skeletons'])
    args = ap.parse_args()
    if args.only != 'skeletons':
        items = [it for it in sa.load_items() if it['lang'] == 'es']
        manifests = {name: json.load(open(os.path.join(ROOT, cfg['manifest']), encoding='utf-8')) for name, cfg in sa.SETS.items()}
        todo = [it for it in items if (sa.get_entry(manifests, it) or {}).get('src') != 'tatoeba']
        kept = len(items) - len(todo)
        fails = await run([(it['tts'], sa.out_path(it)) for it in todo])
        for it in todo:
            if sa.out_path(it) not in fails:
                sa.put_entry(manifests, it, {'src': 'tts', 'voice': VOICE})
        for name, cfg in sa.SETS.items():
            with open(os.path.join(ROOT, cfg['manifest']), 'w', encoding='utf-8') as f:
                json.dump(manifests[name], f, ensure_ascii=False, indent=1, sort_keys=True)
                f.write('\n')
        print(f'句子：重录 {len(todo) - len(fails)} 条，保留真人录音 {kept} 条，失败 {fails}')
    if args.only != 'sentences':
        rows = json.loads(subprocess.run(['node', 'scripts/skeleton-sentences.mjs'], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
        rows = [r for r in rows if r['lang'] == 'es']
        fails = await run([(r['say'], os.path.join(ROOT, 'public/audio/skeletons/es', r['slug'] + '.mp3')) for r in rows])
        print(f'骨架句：重录 {len(rows) - len(fails)} 条，失败 {fails}')


asyncio.run(main())
