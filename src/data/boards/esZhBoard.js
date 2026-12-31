// 西语飞行棋（中文母语版）：和英语中文版（enZhBoard.js）一样，在原来 30 格的基础上扩成「第一部分 + 主题扩词」。
// 只给中文母语用户（英语、日语母语继续用 es1.js 的 30 格），所以新内容只写中文。
// 原来 30 格（es-1）的进度第一次打开时按 OLD_TO_NEW 搬过来。规划见 docs/ja-board-plan.md。
import { LADDER_LESSONS, getLadderAudio } from '../ladder/index.js';
import { ES_BOARD_1 } from './es1.js';
import { buildPart2 } from './ja2Part2.js';
import { ES_PART2_CHAPTERS } from './esZhThemes.js';
import { ES_SENTENCE_WORDS } from './esZhSentenceWords.js';
import { ES_HIDDEN } from './esZhHidden.js';

const Z = (zh) => ({ zh });

// 常用句子格（西语）：阶梯课的西语句子 + 中文意思；格子开头先学句子里的新词
const sentencesSquare = (ids, title) => {
  const lessons = ids.map((id) => LADDER_LESSONS.find((l) => l.id === id));
  return {
    type: 'sentences',
    title: Z(title),
    ladder: ids,
    perObjective: ids.length > 2 ? 3 : 4,
    objectives: lessons.map((l) => ({ id: l.id, text: Z(`听懂、看懂「${l.title.zh}」的 10 句常用句子`) })),
    cards: lessons.map((l) => ({
      obj: l.id,
      title: Z(`常用句子：${l.title.zh}`),
      body: Z('点一下句子听录音。先看懂意思就行，不用背；里面用到的句型后面还会学。考试会考：看句子选意思、听句子选意思、看意思选句子。'),
      sentences: l.sentences.map((s) => ({ ja: s.es, g: Z(s.zh), audio: getLadderAudio(s.key, 'es')?.url || null }))
    }))
  };
};

// 常用句子格加「本格新词」
const withWords = (sq, n) => {
  const list = ES_SENTENCE_WORDS[n];
  if (sq.type !== 'sentences' || !list?.length) return sq;
  return {
    ...sq,
    groups: { words: list.map((w) => ({ w })) },
    objectives: [{ id: 'words', text: Z(`听懂、读懂这一格句子里的 ${list.length} 个新词`) }, ...sq.objectives],
    cards: [{ obj: 'words', title: Z('先认识本格的新词'), body: Z('这些词都在下面的常用句子里。点一下听读音，看看意思，再去读句子就容易多了。') }, ...sq.cards]
  };
};

const OLD = ES_BOARD_1.squares;
const S = (n) => OLD[n - 1];
const part1 = [
  // ① 发音和第一批词（1–11）
  ...OLD.slice(0, 11),
  // ② ser 句（12–24）
  S(12),
  S(13),
  sentencesSquare(['l01', 'l39'], '常用句子：我是…… · 打招呼'),
  S(14),
  S(15),
  sentencesSquare(['l06', 'l35'], '常用句子：问答 · 疑问词'),
  S(16),
  S(17),
  sentencesSquare(['l03', 'l05'], '常用句子：这个那个 · 我的你的'),
  S(18),
  S(19),
  sentencesSquare(['l04', 'l07', 'l23'], '常用句子：复数 · 颜色 · 大小'),
  S(20),
  // ③ 动词句（25–34）
  S(21),
  S(22),
  sentencesSquare(['l19', 'l30'], '常用句子：吃和喝 · 一天的生活'),
  S(23),
  S(24),
  sentencesSquare(['l13', 'l12'], '常用句子：拿、放、给 · 家人'),
  S(25),
  S(26),
  sentencesSquare(['l32', 'l20', 'l22'], '常用句子：必须 · 想要 · 会和能'),
  { type: 'checkpoint', scope: 'skeleton', from: 24, title: Z('🏁 检查站：动词句'), cards: [{ title: Z('骨架句检查站'), body: Z('15 题，考骨架 3、5、9。') }] },
  // ④ 时态（35–42）
  S(27),
  sentencesSquare(['l33', 'l15'], '常用句子：过去的事 · 来去'),
  S(28),
  sentencesSquare(['l14', 'l16'], '常用句子：将要、正在、已经 · 开和关'),
  S(29),
  sentencesSquare(['l40', 'l21', 'l31'], '常用句子：计划 · 喜欢 · 心情'),
  sentencesSquare(['l08', 'l36', 'l25'], '常用句子：在哪里 · 有…… · 家里'),
  { ...S(30), title: Z('🏆 第一部分毕业考试') }
].map((sq, i) => withWords(sq, i + 1));

const PART1_ZONES = [
  { from: 1, to: 11, color: 'violet', name: Z('① 发音和第一批词') },
  { from: 12, to: 24, color: 'sky', name: Z('② ser 句（是 / 很）') },
  { from: 25, to: 34, color: 'emerald', name: Z('③ 动词句') },
  { from: 35, to: 42, color: 'amber', name: Z('④ 时态') }
];
const part2 = buildPart2(part1.length, ES_PART2_CHAPTERS, 'es');

// 原来 30 格（第几格，从 1 数）→ 新棋盘的第几格；旧毕业考不对应（和英语的 30 格结构一样）
const OLD_TO_NEW = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12, 13: 13, 14: 15, 15: 16, 16: 18, 17: 19, 18: 21, 19: 22, 20: 24, 21: 25, 22: 26, 23: 28, 24: 29, 25: 31, 26: 32, 27: 35, 28: 37, 29: 39 };

export const ES_ZH_BOARD = {
  ...ES_BOARD_1,
  id: 'es-zh',
  title: Z('西语：发音 + 12 金句 + 3000 词'),
  v2: true,
  migrateFrom: 'es-1',
  migrate: OLD_TO_NEW,
  squares: [...part1, ...part2.squares],
  zones: [...PART1_ZONES, ...part2.zones],
  hidden: ES_HIDDEN
};
