#!/usr/bin/env python3
"""隐藏题对话和第二部分主题格句子的录音：对方用 ja-JP-KeitaNeural（男声），「我」和主题格句子用 ja-JP-NanamiNeural，按假名读音合成。
已经有的文件跳过。

    node scripts/hidden-lines.mjs > /tmp/hidden.json
    python3 scripts/hidden-audio.py /tmp/hidden.json

放在 public/audio/ 下（每行的 path）。代理从环境变量 HTTPS_PROXY 读取。需要 ffmpeg。
"""
import asyncio, json, os, ssl, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICES = {'a': 'ja-JP-KeitaNeural', 'me': 'ja-JP-NanamiNeural'}
# 英语：对方 Andrew（男声），我和主题格句子 Ava（和英语其他录音同一个声音）
VOICES_EN = {'a': 'en-US-AndrewMultilingualNeural', 'me': 'en-US-AvaMultilingualNeural'}
# 西语（中文母语版）：西班牙口音，「我」和西语单词、例句同一个声音
VOICES_ES = {'a': 'es-ES-AlvaroNeural', 'me': 'es-ES-ElviraNeural'}
# 葡语（中文母语版）：巴西口音，「我」和葡语其他录音同一个声音
VOICES_PT = {'a': 'pt-BR-AntonioNeural', 'me': 'pt-BR-FranciscaNeural'}
# 德语（中文母语版）：「我」和德语例句同一个声音
VOICES_DE = {'a': 'de-DE-FlorianMultilingualNeural', 'me': 'de-DE-SeraphinaMultilingualNeural'}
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
    rows = json.load(open(sys.argv[1], encoding='utf-8'))
    fails = []
    for r in rows:
        out = os.path.join(ROOT, 'public/audio', r['path'])
        os.makedirs(os.path.dirname(out), exist_ok=True)
        if os.path.exists(out) and os.path.getsize(out) > 500:
            continue
        tmp = out + '.raw.mp3'
        for attempt in range(5):
            try:
                voice = {'en': VOICES_EN, 'es': VOICES_ES, 'pt': VOICES_PT, 'de': VOICES_DE}.get(r.get('lang'), VOICES)[r['who']]
                await edge_tts.Communicate(r['say'], voice, proxy=PROXY).save(tmp)
                if os.path.getsize(tmp) > 500:
                    break
            except Exception:
                await asyncio.sleep(2 + attempt * 3)
        else:
            fails.append(r['file'])
            continue
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', tmp, '-af', FLT, '-ac', '1', '-b:a', '48k', out], check=True)
        os.remove(tmp)
    print(len(rows), '条，失败', fails)


asyncio.run(main())
