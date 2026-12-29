#!/usr/bin/env python3
"""日语棋盘骨架句的录音：用 edge-tts 的 ja-JP-NanamiNeural（和日语其他录音同一个声音），按假名读音合成，
放在 public/audio/skeletons/ja/，文件名见 src/lib/skeletonAudio.js（日语用句子的哈希）。

    node scripts/skeleton-sentences.mjs > /tmp/skel.json
    python3 scripts/ja-skeleton-audio.py /tmp/skel.json     # 只补缺的

代理从环境变量 HTTPS_PROXY 读取。需要 ffmpeg。
"""
import asyncio, json, os, ssl, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = 'ja-JP-NanamiNeural'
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

FLT = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse'


async def make(row, sem, fails):
    out = os.path.join(ROOT, 'public/audio/skeletons/ja', row['slug'] + '.mp3')
    if os.path.exists(out) and os.path.getsize(out) > 500:
        return
    tmp = out + '.raw.mp3'
    for attempt in range(6):
        async with sem:
            try:
                await edge_tts.Communicate(row['say'], VOICE, proxy=PROXY).save(tmp)
                if os.path.getsize(tmp) > 500:
                    break
            except Exception:
                pass
        await asyncio.sleep(2 + attempt * 3)
    else:
        fails.append(row['text'])
        return
    p = await asyncio.create_subprocess_exec('ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', tmp, '-af', FLT, '-ac', '1', '-b:a', '48k', out)
    await p.wait()
    os.remove(tmp)


async def main():
    rows = [r for r in json.load(open(sys.argv[1], encoding='utf-8')) if r['lang'] == 'ja']
    os.makedirs(os.path.join(ROOT, 'public/audio/skeletons/ja'), exist_ok=True)
    sem, fails = asyncio.Semaphore(6), []
    for i in range(0, len(rows), 200):
        await asyncio.gather(*(make(r, sem, fails) for r in rows[i : i + 200]))
        print(f'{min(i + 200, len(rows))}/{len(rows)}，失败 {len(fails)}', flush=True)
    print('失败', fails[:10])


asyncio.run(main())
