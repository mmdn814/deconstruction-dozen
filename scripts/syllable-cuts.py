#!/usr/bin/env python3
"""拼读用的音节切点：在每个单词录音里找出音节之间的「音量低谷」，存成 src/data/syllableCuts.json。

单词卡点「拼读」时，网页按这些切点把同一条录音一段一段地放（中间停顿），最后再放一遍整词，
所以拆开读和整词读是同一个声音，不用设备自带的朗读。

    node scripts/syllable-units.mjs > /tmp/units.json   # 每条录音该切成几个音节
    python3 scripts/syllable-cuts.py /tmp/units.json      # 分析录音，写 src/data/syllableCuts.json

换了录音（例如重新生成英语单词）以后重跑这两步即可。需要 ffmpeg 和 numpy。
格式：{ 语言: { 录音文件名: [开始, 切点1, 切点2, …, 结束] } }，单位毫秒。
"""
import json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np

SR = 16000
HOP = 160  # 10 毫秒一帧

def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768

def cuts_for(path, n):
    x = load(path)
    if len(x) < SR * 0.15:
        return None
    frames = len(x) // HOP
    rms = np.sqrt(np.mean(x[: frames * HOP].reshape(frames, HOP) ** 2, axis=1) + 1e-10)
    db = 20 * np.log10(rms)
    env = np.convolve(db, np.ones(5) / 5, mode='same')  # 50 毫秒平滑
    top = env.max()
    voiced = np.where(env > top - 35)[0]
    if not len(voiced):
        return None
    a, b = int(voiced[0]), int(voiced[-1])
    # 候选低谷：局部最小，深度 = 两边最高点里较低的那个 - 谷底
    cands = []
    for i in range(a + 6, b - 5):
        if env[i] <= env[i - 1] and env[i] < env[i + 1]:
            left = env[a:i].max()
            right = env[i + 1 : b + 1].max()
            depth = min(left, right) - env[i]
            if depth > 1.5:
                cands.append((depth, i))
    cands.sort(reverse=True)
    chosen = []
    for depth, i in cands:
        if len(chosen) == n - 1:
            break
        if all(abs(i - j) >= 7 for j in chosen) and i - a >= 6 and b - i >= 6:
            chosen.append(i)
    # 低谷不够：剩下的按时长平均补上
    if len(chosen) < n - 1:
        edges = sorted([a] + chosen + [b])
        while len(chosen) < n - 1:
            gaps = [(edges[k + 1] - edges[k], k) for k in range(len(edges) - 1)]
            g, k = max(gaps)
            mid = (edges[k] + edges[k + 1]) // 2
            chosen.append(mid)
            edges = sorted(edges + [mid])
    pts = [a] + sorted(chosen) + [b + 1]
    return [int(p * 10) for p in pts]

def main():
    rows = json.load(open(sys.argv[1], encoding='utf-8'))
    out = {}
    def work(r):
        try:
            return r, cuts_for(f"public/audio/words/{r['lang']}/{r['file']}", r['n'])
        except Exception as e:
            return r, None
    with ThreadPoolExecutor(8) as ex:
        for r, c in ex.map(work, rows):
            if c:
                out.setdefault(r['lang'], {})[r['file']] = c
    for lang in out:
        out[lang] = dict(sorted(out[lang].items()))
    json.dump(out, open('src/data/syllableCuts.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print({k: len(v) for k, v in out.items()})

if __name__ == '__main__':
    main()
