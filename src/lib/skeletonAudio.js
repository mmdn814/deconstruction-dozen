// 英语 / 西语棋盘骨架句的录音：scripts/skeleton-audio.py 用 Qwen3-TTS 预先生成，每个能造出来的句子一个文件。
// 文件名直接由句子算出来（去重音、转小写、连字符；问句加 -q），所以不需要清单。
// scripts/skeleton-sentences.mjs 列出全部句子，并检查文件名不重复。

// 日语这类没有拉丁字母的句子：先去掉振假名标记，再用句子算一个短的哈希做文件名
const hash = (str) => {
  let h = 0x811c9dc5;
  for (const ch of str) {
    h ^= ch.codePointAt(0);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
};
export const skeletonSlug = (text) => {
  const plain = String(text).replace(/〔([^|〕]+)\|[^〕]+〕/g, '$1');
  if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(plain)) return `ja-${hash(plain)}`;
  return (
    plain
      .replace(/ß/g, 'ss')
      .normalize('NFD')
      .replace(/[\u0300-\u036f'’]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') + (/\?$/.test(plain) ? '-q' : '')
  );
};

/** 骨架句的录音地址 */
export const skeletonAudio = (text, lang) => (text && ['en', 'es', 'pt', 'de', 'ja'].includes(lang) ? `/audio/skeletons/${lang}/${skeletonSlug(text)}.mp3` : null);
