#!/usr/bin/env python3
"""发音模块换成真人录音（维基共享资源，CC BY-SA 等，逐条署名）。
德语用维基词典的标准录音 De-<词>.ogg；英语用 Lingua Libre 美国母语者的录音 LL-Q1860 (eng)-<录音人>-<词>.wav。

    python3 scripts/real-audio.py [--lang en]            # 下载、转换，替换发音模块用到的录音，写署名
    python3 scripts/real-audio.py [--lang en] --dir DIR  # 已经下载好的文件放在 DIR 里（文件名不变），只做转换
    （维基媒体常常限制云端机器下载：用 tools/<语言>-real-audio-download.html 在浏览器里下载成一个 zip）

- 清单在 scripts/de-real-audio-list.json（词 → 文件名、授权、下载地址），发音模块的单音示范词、例词、音组和最小对立词，共 101 个。
- 单音按钮：public/audio/phonemes/de/<类>_<序号>.mp3 换成示范词的真人录音；
  例词等：public/audio/words/de/ 里对应的单词录音换成真人录音（文件名不变）。
- 转成单声道 48k mp3，统一响度（loudnorm），裁掉首尾静音。
- 作者从维基共享资源的文件页读，写进 public/audio/CREDITS-real-voices.txt。
维基媒体对没有联系方式的客户端限流很严：下载慢慢来，遇到 429 退避重试。
"""
import argparse, json, os, re, subprocess, sys, time, html, hashlib, urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DELAY = float(os.environ.get('WM_DELAY', '3'))
UA = os.environ.get('WM_USER_AGENT', 'AudioLookup/1.0 (open-source educational app; non-commercial)')
FLT = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse,loudnorm=I=-18:TP=-2:LRA=11'


def get(url, out=None):
    for k in range(12):
        r = subprocess.run(['curl', '-sL', '-w', '%{http_code}', '-A', UA, url] + (['-o', out] if out else []), capture_output=True, text=True)
        code = r.stdout[-3:]
        if code == '429':
            time.sleep(DELAY + 20 + 20 * k)
            continue
        return code, r.stdout[:-3]
    return '429', ''


def clean_key(w):
    w = str(w or '').split('(')[0].split('（')[0]
    return re.sub(r'[.,!?;:"\'~]', '', w).strip()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--dir')
    ap.add_argument('--lang', default='de')
    args = ap.parse_args()
    lst = json.load(open(os.path.join(ROOT, f'scripts/{args.lang}-real-audio-list.json'), encoding='utf-8'))
    pron = json.loads(subprocess.run(['node', '-e', """
const z = require('./src/data/zeroToOne.js').zeroToOneDataByLang[process.argv[1]];
const phon = []; z.phoneticCategories.forEach((c) => c.items.forEach((it, i) => phon.push({ id: c.id, i, sound: it.sound })));
console.log(JSON.stringify({ phon }));""", args.lang], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    index = json.load(open(os.path.join(ROOT, 'src/data/wordAudioIndex.json'), encoding='utf-8'))[args.lang]
    work = args.dir or os.path.join(ROOT, f'scripts/.{args.lang}-real-audio')
    os.makedirs(work, exist_ok=True)
    credits, done = [], 0
    for w, v in lst.items():
        ogg = os.path.join(work, v['file'])
        author = v.get('author')
        if not author:
            code, body = get('https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(v['file']))
            m = re.search(r'id="fileinfotpl(?:&#95;|_)aut".*?</td>\s*<td[^>]*>(.*?)</td>', body, re.S)
            author = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', m.group(1)))).strip() if m else '?'
            v['author'] = author
            time.sleep(DELAY)
        if not (os.path.exists(ogg) and os.path.getsize(ogg) > 5000):
            code, _ = get(v['url'], ogg)
            time.sleep(DELAY)
            if code != '200' or os.path.getsize(ogg) < 5000:
                print('下载失败', w, code, flush=True)
                continue
        # 英语的单音按钮用 audio/ipa 里的音标录音，不换
        targets = [os.path.join(ROOT, f'public/audio/phonemes/{args.lang}', f"{p['id']}_{p['i']}.mp3") for p in pron['phon'] if p['sound'] == w] if args.lang != 'en' else []
        if clean_key(w) in index:
            targets.append(os.path.join(ROOT, f'public/audio/words/{args.lang}', index[clean_key(w)]))
        for t in targets:
            subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', ogg, '-af', FLT, '-ar', '44100', '-ac', '1', '-b:a', '48k', t], check=True)
        credits.append(f"pronunciation\t{w}\t{args.lang}\t{author}\t{v['license']}\thttps://commons.wikimedia.org/wiki/File:{urllib.parse.quote(v['file'])}")
        done += 1
        print('✓', w, author, v['license'], len(targets), '个文件', flush=True)
    json.dump(lst, open(os.path.join(ROOT, f'scripts/{args.lang}-real-audio-list.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    path = os.path.join(ROOT, 'public/audio/CREDITS-real-voices.txt')
    old = [l for l in open(path, encoding='utf-8').read().split('\n') if not (l.startswith('pronunciation\t') and l.split('\t')[2:3] == [args.lang])]
    open(path, 'w', encoding='utf-8').write('\n'.join([*old, *credits]).rstrip('\n') + '\n')
    print(f'完成 {done} / {len(lst)}')


if __name__ == '__main__':
    main()
