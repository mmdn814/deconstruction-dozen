#!/usr/bin/env python3
"""句子音频（常用句子 400 句 + 12 金句的变时态/扩句练习）：优先使用 Tatoeba 真人录音，找不到再用 edge-tts 合成。

用法（在项目根目录运行，需要能访问 tatoeba.org 和微软语音服务）：

    pip install edge-tts            # 合成补位
    pip install faster-whisper      # 可选：--verify 自动校验合成音
    export HTTPS_PROXY=http://127.0.0.1:7890   # 需要代理时设置
    python3 scripts/sentence-audio.py                # 真人录音 + 合成补位
    python3 scripts/sentence-audio.py --no-tts       # 只取真人录音
    python3 scripts/sentence-audio.py --verify       # 生成后用语音识别校验合成音
    python3 scripts/sentence-audio.py --set drills   # 只处理一组（ladder 或 drills）

规则：
- 只写 public/audio/ladder/、public/audio/drills/ 和对应的 audio.json，不碰项目里其他音频。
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
import subprocess
import sys
import tarfile
import unicodedata
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_FILES = [os.path.join(ROOT, 'src/data/ladder/part1.json'), os.path.join(ROOT, 'src/data/ladder/part2.json')]
# 每组：音频目录、清单文件、清单是否按语言分层（ladder：key → {lang: …}；drills：key → …）
SETS = {
    'ladder': {'dir': 'public/audio/ladder', 'manifest': 'src/data/ladder/audio.json', 'nested': True},
    'drills': {'dir': 'public/audio/drills', 'manifest': 'src/data/drills-audio.json', 'nested': False},
}
AUDIO_ROOT = os.path.join(ROOT, 'public/audio')
CACHE = os.path.join(ROOT, 'scripts/.tatoeba-cache')
REPORT = os.path.join(ROOT, 'scripts/audio-check-report.csv')

LANGS = {'en': 'eng', 'ja': 'jpn', 'es': 'spa'}
FIELD = {'en': 0, 'ja': 2, 'es': 4}
VOICES = {'en': 'en-US-AvaMultilingualNeural', 'ja': 'ja-JP-NanamiNeural', 'es': 'es-ES-ElviraNeural'}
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


def load_items():
    """返回 [{set, key, lang, text, tts, kana}]"""
    items = []
    lessons = []
    for p in DATA_FILES:
        with open(p, encoding='utf-8') as f:
            lessons += json.load(f)
    for lesson in lessons:
        for idx, s in enumerate(lesson['s']):
            key = f"{lesson['id']}_{idx}"
            for lang in LANGS:
                text = s[FIELD[lang]]
                tts = s[5] if lang == 'ja' and len(s) > 5 else text
                items.append({'set': 'ladder', 'key': key, 'lang': lang, 'text': text, 'tts': tts, 'kana': s[3] if lang == 'ja' else ''})
    dump = subprocess.run(
        ['node', '--input-type=module', '-e', """
const m = await import('./src/data/drills.js');
const out = [];
for (const lang of ['en', 'ja', 'es']) for (const id of Object.keys(m.DRILLS[lang])) {
  const d = m.flattenDrills(lang, Number(id));
  [...d.tenses.flatMap((g) => g.rows), ...d.expand].forEach((r) => out.push({ key: r.key, lang, text: r.text, kana: r.kana || '' }));
}
console.log(JSON.stringify(out));
"""],
        cwd=ROOT, capture_output=True, text=True, check=True)
    for r in json.loads(dump.stdout):
        items.append({'set': 'drills', 'key': r['key'], 'lang': r['lang'], 'text': r['text'], 'tts': r['text'], 'kana': r['kana']})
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


def verify(items, manifests):
    from faster_whisper import WhisperModel
    model = WhisperModel('small', device='cpu', compute_type='int8')
    rows, flagged = [], 0
    for it in items:
        entry = get_entry(manifests, it)
        if not entry or entry['src'] != 'tts':
            continue
        path = out_path(it)
        segs, _ = model.transcribe(path, language=it['lang'], beam_size=5)
        heard = ''.join(s.text for s in segs).strip()
        targets = [it['text']] + ([it['kana']] if it['kana'] else [])
        score = max(difflib.SequenceMatcher(None, norm(t, it['lang']), norm(heard, it['lang'])).ratio() for t in targets)
        ok = score >= 0.85
        flagged += 0 if ok else 1
        rows.append([it['set'], it['key'], it['lang'], it['text'], heard, f'{score:.2f}', 'OK' if ok else '需人工听'])
    with open(REPORT, 'w', encoding='utf-8', newline='') as f:
        w = csv.writer(f)
        w.writerow(['set', 'key', 'lang', 'text', 'heard', 'score', 'status'])
        w.writerows(rows)
    print(f'校验完成：{len(rows)} 条合成音，{flagged} 条需要人工听一下 → {REPORT}')


def out_path(it):
    return os.path.join(ROOT, SETS[it['set']]['dir'], it['lang'], f"{it['key']}.mp3")


def get_entry(manifests, it):
    m = manifests[it['set']]
    return m.get(it['key'], {}).get(it['lang']) if SETS[it['set']]['nested'] else m.get(it['key'])


def put_entry(manifests, it, entry):
    m = manifests[it['set']]
    if SETS[it['set']]['nested']:
        m.setdefault(it['key'], {})[it['lang']] = entry
    else:
        m[it['key']] = entry


def write_credits(items, manifests):
    lines = ['句子真人录音来源（Tatoeba, https://tatoeba.org）', '每行：分组 / 句子编号 / 语言 / 录音者 / 授权 / 链接', '']
    for it in items:
        e = get_entry(manifests, it)
        if e and e['src'] == 'tatoeba':
            link = e.get('attribution') or f"https://tatoeba.org/sentences/show/{e['id']}"
            lines.append(f"{it['set']}\t{it['key']}\t{it['lang']}\t{e['user']}\t{e['license']}\t{link}")
    os.makedirs(AUDIO_ROOT, exist_ok=True)
    path = os.path.join(AUDIO_ROOT, 'CREDITS-real-voices.txt')
    # 德语发音模块的维基词典录音（scripts/de-real-audio.py 写的 pronunciation 行）原样保留
    keep = [l for l in open(path, encoding='utf-8').read().split('\n') if l.startswith('pronunciation\t')] if os.path.exists(path) else []
    with open(path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines + keep) + '\n')


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--no-tts', action='store_true', help='只取真人录音，不合成')
    ap.add_argument('--no-nc', action='store_true', help='排除禁止商用（NC）授权的录音')
    ap.add_argument('--verify', action='store_true', help='用语音识别校验合成音')
    ap.add_argument('--lang', choices=list(LANGS), help='只处理一种语言')
    ap.add_argument('--set', choices=list(SETS), help='只处理一组')
    args = ap.parse_args()

    items = load_items()
    if args.lang:
        items = [it for it in items if it['lang'] == args.lang]
    if args.set:
        items = [it for it in items if it['set'] == args.set]

    manifests = {}
    for name, cfg in SETS.items():
        path = os.path.join(ROOT, cfg['manifest'])
        manifests[name] = json.load(open(path, encoding='utf-8')) if os.path.exists(path) else {}

    wanted = {lang: {norm(it['text'], lang) for it in items if it['lang'] == lang} for lang in LANGS}
    found = load_tatoeba(wanted, allow_nc=not args.no_nc)

    stats = {'real': 0, 'tts': 0, 'missing': 0}
    for it in items:
        lang, text = it['lang'], it['text']
        path = out_path(it)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        current = get_entry(manifests, it)
        cand = found.get((lang, norm(text, lang)))

        if cand:
            if current and current['src'] == 'tatoeba' and current['id'] == cand['id'] and os.path.exists(path):
                stats['real'] += 1
                continue
            if download_recording(cand, lang, path):
                put_entry(manifests, it, {k: cand[k] for k in ('src', 'id', 'user', 'license', 'attribution')})
                stats['real'] += 1
                print(f"🎙️ 真人 {it['set']} {it['key']} [{lang}] {text} — {cand['user']} ({cand['license']})")
                continue

        if current and os.path.exists(path):
            stats['real' if current['src'] == 'tatoeba' else 'tts'] += 1
            continue
        if args.no_tts:
            stats['missing'] += 1
            continue
        if await synthesize(it['tts'], lang, path):
            put_entry(manifests, it, {'src': 'tts', 'voice': VOICES[lang]})
            stats['tts'] += 1
            print(f"🔈 合成 {it['set']} {it['key']} [{lang}] {text}")
        else:
            stats['missing'] += 1

    for name, cfg in SETS.items():
        with open(os.path.join(ROOT, cfg['manifest']), 'w', encoding='utf-8') as f:
            json.dump(manifests[name], f, ensure_ascii=False, indent=1, sort_keys=True)
            f.write('\n')
    write_credits(load_items(), manifests)
    print(f"完成：真人 {stats['real']} 条，合成 {stats['tts']} 条，缺失 {stats['missing']} 条")

    if args.verify:
        verify(items, manifests)


if __name__ == '__main__':
    sys.exit(asyncio.run(main()))
