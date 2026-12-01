// 句子阶梯：40 课原创分级短句（英 / 中 / 日 / 西），按语法由浅入深排列。
// 每句格式：[英语, 中文, 日语, 日语假名读音, 西语, 日语合成读音(可选)]
// 第 6 项只在汉字有多种读法时填写（如「家」いえ/うち），只用于生成合成音频，不显示。
// 音频来源记录在 audio.json：真人录音来自 Tatoeba（注明录音者与授权），其余为合成。
import part1 from './part1.json';
import part2 from './part2.json';
import audioManifest from './audio.json';

export const LADDER_LESSONS = [...part1, ...part2].map((lesson) => ({
  ...lesson,
  sentences: lesson.s.map(([en, zh, ja, kana, es], idx) => ({
    key: `${lesson.id}_${idx}`,
    en,
    zh,
    ja,
    kana,
    es
  }))
}));

export const LADDER_TOTAL = LADDER_LESSONS.reduce((n, l) => n + l.sentences.length, 0);

// 返回某句某语言的音频信息；没有录音时返回 null（页面改用浏览器朗读）
export const getLadderAudio = (key, lang) => {
  const entry = audioManifest[key]?.[lang];
  if (!entry) return null;
  return { ...entry, url: `/audio/ladder/${lang}/${key}.mp3` };
};
