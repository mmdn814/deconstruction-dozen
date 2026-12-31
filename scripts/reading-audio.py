#!/usr/bin/env python3
"""短文页示例短文的录音：每种学习语言一篇（src/components/TabReading.jsx 的 SAMPLES），按页面同样的规则分句，
每句一个文件，放在 public/audio/reading/<语言>/，清单写在 src/data/readingAudio.json（{ 语言: { 句子: 文件名 } }）。
声音和各语言其他录音一致。用户自己贴的或 AI 生成的短文没有录音，页面用浏览器的朗读声音。

    python3 scripts/reading-audio.py

代理从环境变量 HTTPS_PROXY 读取。需要 ffmpeg 和 Node（用浏览器同款的 Intl.Segmenter 分句）。
"""
import asyncio, hashlib, json, os, ssl, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICES = {'en': 'en-US-AvaMultilingualNeural', 'ja': 'ja-JP-NanamiNeural', 'es': 'es-ES-ElviraNeural', 'pt': 'pt-BR-FranciscaNeural', 'de': 'de-DE-SeraphinaMultilingualNeural'}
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

JS = r"""
const fs = require('fs');
const src = fs.readFileSync('src/components/TabReading.jsx', 'utf8');
const SAMPLES = eval('(' + src.slice(src.indexOf('const SAMPLES = ') + 16, src.indexOf('\n};', src.indexOf('const SAMPLES = ')) + 2) + ')');
const split = (body, lang) => [...new Intl.Segmenter(lang, { granularity: 'sentence' }).segment(String(body).replace(/\s+/g, ' ').trim())].map((s) => s.segment.trim()).filter(Boolean);
const out = {};
for (const [lang, s] of Object.entries(SAMPLES)) out[lang] = split(s.body, lang);
console.log(JSON.stringify(out));
"""


async def one(lang, text, out):
    if os.path.exists(out) and os.path.getsize(out) > 500:
        return True
    tmp = out + '.raw.mp3'
    for attempt in range(6):
        try:
            await edge_tts.Communicate(text, VOICES[lang], proxy=PROXY).save(tmp)
            if os.path.getsize(tmp) > 500:
                break
        except Exception:
            pass
        await asyncio.sleep(2 + attempt * 3)
    else:
        return False
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', tmp, '-af', FLT, '-ac', '1', '-b:a', '48k', out], check=True)
    os.remove(tmp)
    return True


async def main():
    data = json.loads(subprocess.run(['node', '-e', JS], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    manifest, fails = {}, []
    for lang, sents in data.items():
        os.makedirs(os.path.join(ROOT, 'public/audio/reading', lang), exist_ok=True)
        for s in sents:
            name = hashlib.sha1(s.encode()).hexdigest()[:12] + '.mp3'
            if await one(lang, s, os.path.join(ROOT, 'public/audio/reading', lang, name)):
                manifest.setdefault(lang, {})[s] = name
            else:
                fails.append((lang, s))
    json.dump(manifest, open(os.path.join(ROOT, 'src/data/readingAudio.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print({k: len(v) for k, v in manifest.items()}, '失败', fails)


asyncio.run(main())
