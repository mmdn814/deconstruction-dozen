// 英语 / 西语棋盘骨架句的录音：scripts/skeleton-audio.py 用 Qwen3-TTS 预先生成，每个能造出来的句子一个文件。
// 文件名直接由句子算出来（去重音、转小写、连字符；问句加 -q），所以不需要清单。
// scripts/skeleton-sentences.mjs 列出全部句子，并检查文件名不重复。

export const skeletonSlug = (text) =>
  text
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f'’]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') + (/\?$/.test(text) ? '-q' : '');

/** 骨架句的录音地址；日语骨架还没有录音，返回 null */
export const skeletonAudio = (text, lang) => (text && ['en', 'es', 'pt', 'de'].includes(lang) ? `/audio/skeletons/${lang}/${skeletonSlug(text)}.mp3` : null);
