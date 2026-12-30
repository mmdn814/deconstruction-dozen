#!/usr/bin/env python3
"""日语词表里同一个写法有几种读音的词（開く あく / ひらく、空く あく / すく、十分 じゅっぷん / じゅうぶん……），
每种读音单独录一个文件，放在 public/audio/words/ja/，并在 src/data/wordAudioIndex.json 的 ja 部分加上「词|读音」。
原来按写法录的那一个文件只有一种读音，所以另一种会读错。声音和其他日语单词一样：ja-JP-NanamiNeural，按假名读。

    python3 scripts/ja-reading-audio.py

代理从环境变量 HTTPS_PROXY 读取。需要 ffmpeg。
"""
import asyncio, collections, glob, json, os, ssl, subprocess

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

FLT = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.1,areverse'


async def main():
    readings = collections.defaultdict(set)
    for f in glob.glob(os.path.join(ROOT, 'src/data/words/ja/*.txt')):
        for line in open(f, encoding='utf-8'):
            p = line.strip().split('|')
            if len(p) >= 2 and p[0]:
                readings[p[0]].add(p[1] or p[0])
    multi = {w: sorted(r) for w, r in readings.items() if len(r) > 1}
    idx_path = os.path.join(ROOT, 'src/data/wordAudioIndex.json')
    index = json.load(open(idx_path, encoding='utf-8'))
    for w, rs in sorted(multi.items()):
        for r in rs:
            name = f'{w}__{r}.mp3'
            out = os.path.join(ROOT, 'public/audio/words/ja', name)
            tmp = out + '.raw.mp3'
            await edge_tts.Communicate(r, VOICE, proxy=PROXY).save(tmp)
            subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', tmp, '-af', FLT, '-ac', '1', '-b:a', '48k', out], check=True)
            os.remove(tmp)
            index['ja'][f'{w}|{r}'] = name
            print(w, r, name)
    json.dump(index, open(idx_path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))


asyncio.run(main())
