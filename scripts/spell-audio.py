#!/usr/bin/env python3
"""拼读录音：每个多音节单词一条「分音节慢读」录音（例如 "ne. ce. si. to."），放在 public/audio/spell/<语言>/，
文件名和单词录音一样。单词卡点「拼读」时先放这一条，停一下，再放整词录音。

    node scripts/syllable-units.mjs > /tmp/spell.json   # 列出要录的词和文字（英语用音标转写，见脚本说明）
    python3 scripts/spell-audio.py /tmp/spell.json       # 生成缺的录音，并写 src/data/spellCuts.json

英语不录分音节（见 syllable-units.mjs），切点算在整词录音上，用来慢读时高亮。
spellCuts.json：{ 语言: { 文件名: [开始, 切点1, …, 结束] } }（毫秒）。切点落在音节之间的停顿正中，
用来在播放时高亮正在读的音节，也用来单独播放某一个音节。改了词表或拆音节的规则后重跑这两步；
文字变了的词要先删掉旧录音（--redo 会全部重录）。代理从环境变量 HTTPS_PROXY 读取。需要 ffmpeg 和 numpy。
"""
import argparse, asyncio, json, os, ssl, subprocess, sys
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICES = {'en': 'en-US-AvaMultilingualNeural', 'es': 'es-ES-ElviraNeural', 'pt': 'pt-BR-FranciscaNeural', 'de': 'de-DE-SeraphinaMultilingualNeural'}
RATE = '-15%'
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

# 裁掉首尾静音；音节之间的停顿超过 0.35 秒的缩短到 0.35 秒（西语、德语念句号时停得太久）
FLT = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03:stop_periods=-1:stop_threshold=-45dB:stop_duration=0.35,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse'
SR = 16000
TEXTS = os.path.join(ROOT, 'scripts/.spell-texts.json')  # 每个文件当时用的文字，文字变了才重录（不提交）


async def make(row, sem, fails):
    out = os.path.join(ROOT, 'public/audio/spell', row['lang'], row['file'])
    os.makedirs(os.path.dirname(out), exist_ok=True)
    tmp = out + '.raw.mp3'
    for attempt in range(6):
        async with sem:
            try:
                await edge_tts.Communicate(row['text'], VOICES[row['lang']], proxy=PROXY, rate=RATE).save(tmp)
                if os.path.getsize(tmp) > 500:
                    break
            except Exception:
                pass
        await asyncio.sleep(2 + attempt * 3)
    else:
        fails.append(row)
        return False
    p = await asyncio.create_subprocess_exec('ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', tmp, '-af', FLT, '-ac', '1', '-b:a', '48k', out)
    await p.wait()
    os.remove(tmp)
    return True


def cuts_for(path, n, min_depth=6):
    raw = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
    hop = SR // 100
    fr = len(x) // hop
    if fr < 10:
        return None
    db = 20 * np.log10(np.sqrt(np.mean(x[: fr * hop].reshape(fr, hop) ** 2, axis=1)) + 1e-9)
    env = np.convolve(db, np.ones(5) / 5, mode='same')  # 50 毫秒平滑
    loud = np.where(env > env.max() - 30)[0]
    a, b = int(loud[0]), int(loud[-1])
    # 候选：声音中间的低谷（停顿或很弱的地方），按低谷的深度排序，取最深的 n-1 个，彼此至少隔 150 毫秒
    cands = []
    for i in range(a + 8, b - 7):
        if env[i] <= env[i - 1] and env[i] < env[i + 1]:
            depth = min(env[a:i].max(), env[i + 1 : b + 1].max()) - env[i]
            if depth > min_depth:
                cands.append((depth, i))
    mids = []
    for depth, i in sorted(cands, reverse=True):
        if len(mids) == n - 1:
            break
        if all(abs(i - m) >= 15 for m in mids):
            mids.append(i)
    if len(mids) < n - 1:
        return None
    mids.sort()
    return [a * 10] + [m * 10 for m in mids] + [(b + 1) * 10]


def even_cuts(path, n):
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True).stdout or 0) * 1000
    return [int(d * i / n) for i in range(n + 1)] if d else None


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('rows')
    ap.add_argument('--redo', action='store_true')
    args = ap.parse_args()
    rows = json.load(open(args.rows, encoding='utf-8'))
    texts = {} if args.redo or not os.path.exists(TEXTS) else json.load(open(TEXTS, encoding='utf-8'))
    key = lambda r: f"{r['lang']}/{r['file']}"
    todo = [r for r in rows if not r.get('word') and (texts.get(key(r)) != r['text'] or not os.path.exists(os.path.join(ROOT, 'public/audio/spell', key(r))))]
    print(f'共 {len(rows)} 条，要录 {len(todo)} 条', flush=True)
    sem, fails = asyncio.Semaphore(6), []
    for i in range(0, len(todo), 200):
        part = todo[i : i + 200]
        ok = await asyncio.gather(*(make(r, sem, fails) for r in part))
        for r, good in zip(part, ok):
            if good:
                texts[key(r)] = r['text']
        json.dump(texts, open(TEXTS, 'w', encoding='utf-8'), ensure_ascii=False)
        print(f'{min(i + 200, len(todo))}/{len(todo)}，失败 {len(fails)}', flush=True)
    # 切点：每条录音找出音节之间的停顿
    out, miss = {}, []
    from concurrent.futures import ThreadPoolExecutor
    def work(r):
        path = os.path.join(ROOT, 'public/audio/words' if r.get('word') else 'public/audio/spell', key(r))
        c = cuts_for(path, r['n'], 3 if r.get('word') else 6) if os.path.exists(path) else None
        if not c and r.get('word') and os.path.exists(path):
            c = even_cuts(path, r['n'])  # 整词里找不到低谷就平均分，只影响高亮
        return r, c
    with ThreadPoolExecutor(8) as ex:
        for r, c in ex.map(work, rows):
            if c:
                out.setdefault(r['lang'], {})[r['file']] = c
            else:
                miss.append(key(r))
    # 声音偶尔把短音节连成一个词读（"ma. lo." 读成 malo），找不到停顿就换更强的分隔符重录
    byk = {key(r): r for r in rows}
    for sep in ['.\n', '...\n']:
        retry = [byk[k] for k in miss if k in byk and not byk[k].get('word')]
        if not retry:
            break
        print(f'用分隔符 {sep!r} 重录 {len(retry)} 条', flush=True)
        alt = [dict(r, text=sep.join(r['text'].rstrip('.').split('. ')) + '.') for r in retry]
        ok = await asyncio.gather(*(make(r, sem, fails) for r in alt))
        miss = []
        for r, good in zip(alt, ok):
            c = cuts_for(os.path.join(ROOT, 'public/audio/spell', key(r)), r['n']) if good else None
            if c:
                out.setdefault(r['lang'], {})[r['file']] = c
                texts[key(r)] = byk[key(r)]['text']
            else:
                miss.append(key(r))
        json.dump(texts, open(TEXTS, 'w', encoding='utf-8'), ensure_ascii=False)
    for lang in out:
        out[lang] = dict(sorted(out[lang].items()))
    json.dump(out, open(os.path.join(ROOT, 'src/data/spellCuts.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('切点', {k: len(v) for k, v in out.items()}, '找不到停顿', len(miss), miss[:10])
    print('失败', [(r['lang'], r['file'], r['text']) for r in fails][:20])


if __name__ == '__main__':
    sys.exit(asyncio.run(main()))
