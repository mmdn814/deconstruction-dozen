// 句子阶梯：40 课原创分级短句（英 / 中 / 日 / 西），按语法由浅入深排列。
// 每句格式：[英语, 中文, 日语, 日语假名读音, 西语, 日语合成读音(可选)]
// 第 6 项只在汉字有多种读法时填写（如「家」いえ/うち），只用于生成合成音频，不显示。
// 音频来源记录在 audio.json：真人录音来自 Tatoeba（注明录音者与授权），其余为合成。
import part1 from './part1.json';
import part2 from './part2.json';
// 巴西葡语：每课一个提示（中文）和 10 句，顺序和上面的句子一一对应
import ptLadder from './pt.json';
// 德语：同上
import deLadder from './de.json';
import audioManifest from './audio.json';
import { LOCALES } from '../../i18n/index.js';

// 课名和提示：JSON 里有中文和英语；其他母语写在 src/locales/<母语>/content/ladder.js（[课名, 提示]）
const withLocales = (lesson) => {
  const title = { ...lesson.title };
  const note = { ...lesson.note };
  Object.values(LOCALES).forEach(({ meta, content }) => {
    const own = content?.ladder?.[lesson.id];
    if (!own) return;
    if (own[0]) title[meta.code] = own[0];
    if (own[1]) note[meta.code] = own[1];
  });
  return { ...lesson, title, note };
};

export const LADDER_LESSONS = [...part1, ...part2].map(withLocales).map((lesson) => ({
  ...lesson,
  notePt: ptLadder[lesson.id]?.note,
  noteDe: deLadder[lesson.id]?.note,
  sentences: lesson.s.map(([en, zh, ja, kana, es], idx) => ({
    key: `${lesson.id}_${idx}`,
    en,
    zh,
    ja,
    kana,
    es,
    pt: ptLadder[lesson.id]?.s[idx],
    de: deLadder[lesson.id]?.s[idx]
  }))
}));

export const LADDER_TOTAL = LADDER_LESSONS.reduce((n, l) => n + l.sentences.length, 0);

// 返回某句某语言的音频信息；没有录音时返回 null（页面改用浏览器朗读）
export const getLadderAudio = (key, lang) => {
  const entry = audioManifest[key]?.[lang];
  if (!entry) return null;
  return { ...entry, url: `/audio/ladder/${lang}/${key}.mp3` };
};
