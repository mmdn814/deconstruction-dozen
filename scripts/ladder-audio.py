#!/usr/bin/env python3
"""句子阶梯音频：优先使用 Tatoeba 真人录音，找不到再用 edge-tts 合成。

用法（在项目根目录运行，需要能访问 tatoeba.org 和微软语音服务）：

    pip install edge-tts            # 合成补位
    pip install faster-whisper      # 可选：--verify 自动校验合成音
    export HTTPS_PROXY=http://127.0.0.1:7890   # 需要代理时设置
    python3 scripts/ladder-audio.py                # 真人录音 + 合成补位
    python3 scripts/ladder-audio.py --no-tts       # 只取真人录音
    python3 scripts/ladder-audio.py --verify       # 生成后用语音识别校验合成音

规则：
- 只写 public/audio/ladder/ 和 src/data/ladder/audio.json，不碰项目里其他音频。
- 真人录音永远优先：之前是合成的句子，一旦 Tatoeba 有了录音，重跑会自动替换。
- 只用带开放授权（CC 系列）的录音；Tatoeba 上没有授权的录音不会使用。
  加 --no-nc 可排除“禁止商用”（NC）的录音。
- 每条真人录音都记录录音者、授权和链接，页面上显示，并汇总到 public/audio/ladder/CREDITS.txt。
"""
import argparse
import asyncio
import bz2
import csv
import difflib
import io
import json
import os
import re
import sys
import tarfile
import unicodedata
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_FILES = [os.path.join(ROOT, 'src/data/ladder/part1.json'), os.path.join(ROOT, 'src/data/ladder/part2.json')]
MANIFEST = os.path.join(ROOT, 'src/data/ladder/audio.json')
AUDIO_DIR = os.path.join(ROOT, 'public/audio/ladder')
CACHE = os.path.join(ROOT, 'scripts/.tatoeba-cache')
REPORT = os.path.join(ROOT, 'scripts/ladder-audio-report.csv')

LANGS = {'en': 'eng', 'ja': 'jpn', 'es': 'spa'}
FIELD = {'en': 0, 'ja': 2, 'es': 4}
VOICES = {'en': 'en-US-JennyNeural', 'ja': 'ja-JP-NanamiNeural', 'es': 'es-MX-DaliaNeural'}
PROXY = os.environ.get('HTTPS_PROXY') or os.environ.get('HTTP_PROXY') or None

SENTENCES_URL = 'https://downloads.tatoeba.org/exports/per_language/{code}/{code}_sentences.tsv.bz2'
AUDIO_LIST_URL = 'https://downloads.tatoeba.org/exports/sentences_with_audio.tar.bz2'
AUDIO_URLS = [
    'https://tatoeba.org/audio/download/{audio_id}',
    'https://audio.tatoeba.org/sentences/{code}/{sentence_id}.mp3',
]
UA = {'User-Agent': 'deconstruction-dozen-audio-builder'}

# 授权优先级：越靠前越好；不在表里的（包括空授权）一律不用
LICENSE_RANK = ['CC0 1.0', 'CC BY 4.0', 'CC BY 3.0', 'CC BY-SA 4.0', 'CC BY-SA 3.0',
                'CC BY-NC 4.0', 'CC BY-NC 3.0', 'CC BY-NC-SA 4.0', 'CC BY-NC-SA 3.0',
                'CC BY-NC-ND 4.0', 'CC BY-NC-ND 3.0', 'CC BY-ND 4.0', 'CC BY-ND 3.0']


def opener():
    handlers = [urllib.request.ProxyHandler({'http': PROXY, 'https': PROXY})] if PROXY else []
    return urllib.request.build_opener(*handlers)


def fetch(url, timeout=60):
    req = urllib.request.Request(url, headers=UA)
    with opener().open(req, timeout=timeout) as r:
        return r.read()


def cached(url, name):
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, name)
    if not os.path.exists(path):
        print(f'下载 {url} …')
        data = fetch(url, timeout=600)
        with open(path, 'wb') as f:
            f.write(data)
    return path


def norm(text, lang):
    t = unicodedata.normalize('NFKC', text).strip().lower()
    t = t.replace('’', "'").replace('‘', "'")
    if lang == 'ja':
        return re.sub(r'[\s、。，．・！？!?「」『』…〜~]', '', t)
    t = re.sub(r"[^\w\s']", ' ', t)
    return re.sub(r'\s+', ' ', t).strip()


def load_lessons():
    lessons = []
    for p in DATA_FILES:
        with open(p, encoding='utf-8') as f:
            lessons += json.load(f)
    items = []
    for lesson in lessons:
        for idx, s in enumerate(lesson['s']):
            items.append({'key': f"{lesson['id']}_{idx}", 's': s})
    return items


def load_tatoeba(wanted, allow_nc):
    """wanted: {lang: set(normalized text)} → {(lang, norm): best candidate}"""
    tar_path = cached(AUDIO_LIST_URL, 'sentences_with_audio.tar.bz2')
    audio_info = {}
    with tarfile.open(tar_path, 'r:bz2') as tar:
        member = next(m for m in tar.getmembers() if m.name.endswith('.csv'))
        reader = io.TextIOWrapper(tar.extractfile(member), encoding='utf-8')
        for row in csv.reader(reader, delimiter='\t'):
            if len(row) >= 5 and row[1].isdigit():
                sid, aid, user, lic, attr = row[0], row[1], row[2], row[3], row[4]
            elif len(row) >= 4:
                sid, aid, user, lic, attr = row[0], '', row[1], row[2], row[3]
            else:
                continue
            lic = (lic or '').strip()
            if lic not in LICENSE_RANK:
                continue
            if not allow_nc and '-NC' in lic:
                continue
            audio_info.setdefault(sid, []).append({'audioId': aid, 'user': user, 'license': lic, 'attribution': attr or ''})

    found = {}
    for lang, code in LANGS.items():
        path = cached(SENTENCES_URL.format(code=code), f'{code}_sentences.tsv.bz2')
        with bz2.open(path, 'rt', encoding='utf-8') as f:
            for line in f:
                parts = line.rstrip('\n').split('\t')
                if len(parts) < 3:
                    continue
                sid, text = parts[0], parts[2]
                if sid not in audio_info:
                    continue
                n = norm(text, lang)
                if n not in wanted[lang]:
                    continue
                for cand in audio_info[sid]:
                    c = {'src': 'tatoeba', 'id': int(sid), 'text': text, **cand}
                    best = found.get((lang, n))
                    rank = LICENSE_RANK.index(c['license'])
                    if best is None or rank < LICENSE_RANK.index(best['license']):
                        found[(lang, n)] = c
    return found


def download_recording(cand, lang, out_path):
    for tpl in AUDIO_URLS:
        if '{audio_id}' in tpl and not cand.get('audioId'):
            continue
        url = tpl.format(audio_id=cand.get('audioId'), code=LANGS[lang], sentence_id=cand['id'])
        try:
            data = fetch(url)
            if len(data) > 500:
                with open(out_path, 'wb') as f:
                    f.write(data)
                return True
        except Exception as e:  # noqa: BLE001
            print(f'  下载失败 {url}: {e}')
    return False


async def synthesize(text, lang, out_path):
    import edge_tts
    for attempt in range(3):
        try:
            await edge_tts.Communicate(text, VOICES[lang], proxy=PROXY).save(out_path)
            if os.path.getsize(out_path) > 200:
                return True
        except Exception as e:  # noqa: BLE001
            print(f'  合成失败（第 {attempt + 1} 次）{text}: {e}')
            await asyncio.sleep(1.5)
    return False


def verify(manifest, items):
    from faster_whisper import WhisperModel
    model = WhisperModel('small', device='cpu', compute_type='int8')
    rows, flagged = [], 0
    for it in items:
        for lang in LANGS:
            entry = manifest.get(it['key'], {}).get(lang)
            if not entry or entry['src'] != 'tts':
                continue
            path = os.path.join(AUDIO_DIR, lang, f"{it['key']}.mp3")
            segs, _ = model.transcribe(path, language=lang, beam_size=5)
            heard = ''.join(s.text for s in segs).strip()
            targets = [it['s'][FIELD[lang]]] + ([it['s'][3]] if lang == 'ja' else [])
            score = max(difflib.SequenceMatcher(None, norm(t, lang), norm(heard, lang)).ratio() for t in targets)
            ok = score >= 0.85
            flagged += 0 if ok else 1
            rows.append([it['key'], lang, it['s'][FIELD[lang]], heard, f'{score:.2f}', 'OK' if ok else '需人工听'])
    with open(REPORT, 'w', encoding='utf-8', newline='') as f:
        w = csv.writer(f)
        w.writerow(['key', 'lang', 'text', 'heard', 'score', 'status'])
        w.writerows(rows)
    print(f'校验完成：{len(rows)} 条合成音，{flagged} 条需要人工听一下 → {REPORT}')


def write_credits(manifest):
    lines = ['句子阶梯真人录音来源（Tatoeba, https://tatoeba.org）', '每行：句子编号 / 语言 / 录音者 / 授权 / 链接', '']
    for key in sorted(manifest):
        for lang, e in sorted(manifest[key].items()):
            if e['src'] == 'tatoeba':
                link = e.get('attribution') or f"https://tatoeba.org/sentences/show/{e['id']}"
                lines.append(f"{key}\t{lang}\t{e['user']}\t{e['license']}\t{link}")
    os.makedirs(AUDIO_DIR, exist_ok=True)
    with open(os.path.join(AUDIO_DIR, 'CREDITS.txt'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines) + '\n')


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--no-tts', action='store_true', help='只取真人录音，不合成')
    ap.add_argument('--no-nc', action='store_true', help='排除禁止商用（NC）授权的录音')
    ap.add_argument('--verify', action='store_true', help='用语音识别校验合成音')
    ap.add_argument('--lang', choices=list(LANGS), help='只处理一种语言')
    args = ap.parse_args()

    items = load_lessons()
    langs = [args.lang] if args.lang else list(LANGS)
    manifest = json.load(open(MANIFEST, encoding='utf-8')) if os.path.exists(MANIFEST) else {}

    wanted = {lang: {norm(it['s'][FIELD[lang]], lang) for it in items} for lang in LANGS}
    found = load_tatoeba(wanted, allow_nc=not args.no_nc)

    stats = {'real': 0, 'tts': 0, 'missing': 0}
    for it in items:
        for lang in langs:
            text = it['s'][FIELD[lang]]
            out_dir = os.path.join(AUDIO_DIR, lang)
            os.makedirs(out_dir, exist_ok=True)
            out_path = os.path.join(out_dir, f"{it['key']}.mp3")
            current = manifest.get(it['key'], {}).get(lang)
            cand = found.get((lang, norm(text, lang)))

            if cand:
                if current and current['src'] == 'tatoeba' and current['id'] == cand['id'] and os.path.exists(out_path):
                    stats['real'] += 1
                    continue
                if download_recording(cand, lang, out_path):
                    manifest.setdefault(it['key'], {})[lang] = {k: cand[k] for k in ('src', 'id', 'user', 'license', 'attribution')}
                    stats['real'] += 1
                    print(f"🎙️ 真人 {it['key']} [{lang}] {text} — {cand['user']} ({cand['license']})")
                    continue

            if current and os.path.exists(out_path):
                stats[current['src'] == 'tatoeba' and 'real' or 'tts'] += 1
                continue
            if args.no_tts:
                stats['missing'] += 1
                continue
            tts_text = it['s'][5] if lang == 'ja' and len(it['s']) > 5 else text
            if await synthesize(tts_text, lang, out_path):
                manifest.setdefault(it['key'], {})[lang] = {'src': 'tts', 'voice': VOICES[lang]}
                stats['tts'] += 1
                print(f"🔈 合成 {it['key']} [{lang}] {text}")
            else:
                stats['missing'] += 1

    with open(MANIFEST, 'w', encoding='utf-8') as f:
        json.dump(manifest, f, ensure_ascii=False, indent=1, sort_keys=True)
        f.write('\n')
    write_credits(manifest)
    print(f"完成：真人 {stats['real']} 条，合成 {stats['tts']} 条，缺失 {stats['missing']} 条")

    if args.verify:
        verify(manifest, items)


if __name__ == '__main__':
    sys.exit(asyncio.run(main()))
