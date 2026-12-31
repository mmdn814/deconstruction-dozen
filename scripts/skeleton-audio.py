#!/usr/bin/env python3
"""英语 / 西语棋盘骨架句的录音：用本机的 Qwen3-TTS（MLX，Apple 芯片）离线合成。

用法（在项目根目录运行，用装了 mlx-audio 的 Python）：

    QWEN=~/qwen3-tts-mlx
    $QWEN/.venv/bin/python scripts/skeleton-audio.py --qwen $QWEN              # 只补缺的
    $QWEN/.venv/bin/python scripts/skeleton-audio.py --qwen $QWEN --redo es/es-ese-mi-coche-q
    node scripts/skeleton-sentences.mjs --check                                # 检查有没有缺

- 句子来自 scripts/skeleton-sentences.mjs，改了骨架的词以后重跑一次即可。
- 英语：CustomVoice 模型的预设声音 aiden。
- 西语：先用 VoiceDesign 设计了一个拉美口音的老师声音（references/es_teacher_reference.wav），
  再用 Base 模型照着这段声音念，保证每句是同一个人。
- 只写 public/audio/skeletons/。需要 ffmpeg。
- 注意：西语骨架句现在改用 scripts/es-voice.py 以西班牙口音（es-ES-ElviraNeural）生成，不要再用本脚本重录西语。
"""
import argparse
import gc
import json
import os
import subprocess

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public/audio/skeletons')
SR = 24000
BATCH = 16
EN_STYLE = 'Speak clearly at a calm, slightly slow pace for language learners.'
ES_REF_TEXT = 'Ella quiere comer la manzana porque tiene hambre.'


def finish(audio, path):
    """裁掉头尾静音、统一音量，写成 48 kbps 单声道 mp3（和其他句子录音一样）"""
    a = np.asarray(audio, dtype=np.float32).reshape(-1)
    hop = SR // 100
    rms = np.sqrt(np.mean(a[: len(a) // hop * hop].reshape(-1, hop) ** 2, axis=1) + 1e-12)
    loud = rms > rms.max() * 0.02
    idx = np.flatnonzero(loud)
    a = a[max(0, (idx[0] - 6) * hop) : (idx[-1] + 13) * hop].copy()
    gain = 0.1 / np.sqrt(np.mean(rms[rms > rms.max() * 0.1] ** 2))
    a *= min(gain, 0.95 / np.abs(a).max())
    fade = SR // 100
    a[:fade] *= np.linspace(0, 1, fade)
    a[-fade:] *= np.linspace(1, 0, fade)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + '.tmp'
    subprocess.run(
        ['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '48k', '-f', 'mp3', tmp],
        input=a.astype('<f4').tobytes(), check=True)
    os.replace(tmp, path)
    return len(a) / SR


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--qwen', default=os.path.expanduser('~/qwen3-tts-mlx'), help='Qwen3-TTS 目录（里面有 models/ 和 references/）')
    ap.add_argument('--redo', nargs='*', default=[], help='重新生成这些：语言/文件名，不带 .mp3')
    args = ap.parse_args()
    os.environ.setdefault('HF_HUB_OFFLINE', '1')
    import mlx.core as mx
    from mlx_audio.tts.utils import load_model

    mx.set_cache_limit(1 << 30)
    rows = json.loads(subprocess.run(['node', 'scripts/skeleton-sentences.mjs'], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    path = lambda r: os.path.join(OUT, r['lang'], r['slug'] + '.mp3')
    for lang, name in (('en', 'CustomVoice'), ('es', 'Base')):
        todo = [r for r in rows if r['lang'] == lang and (f"{lang}/{r['slug']}" in args.redo or not os.path.exists(path(r)))]
        todo.sort(key=lambda r: len(r['text']))  # 长度相近的放一批，省时间
        if not todo:
            continue
        model = load_model(os.path.join(args.qwen, f'models/Qwen3-TTS-12Hz-1.7B-{name}-bf16'))
        for i in range(0, len(todo), BATCH):
            b = todo[i : i + BATCH]
            if lang == 'en':
                opts = {'voices': ['aiden'] * len(b), 'instructs': [EN_STYLE] * len(b), 'lang_code': 'english'}
            else:
                opts = {'ref_audio': os.path.join(args.qwen, 'references/es_teacher_reference.wav'), 'ref_text': ES_REF_TEXT, 'lang_code': 'spanish'}
            for r in model.batch_generate(texts=[x['text'] for x in b], max_tokens=150, **opts):
                finish(r.audio, path(b[r.sequence_idx]))
            print(lang, i + len(b), '/', len(todo), flush=True)
        del model
        gc.collect()
        mx.clear_cache()


if __name__ == '__main__':
    main()
