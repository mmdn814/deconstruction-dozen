// 飞行棋棋盘：进度、出题、判分。题目全部自动判分，不需要 AI。
import { KANA_AUDIO_MAP, getWordAudioUrl } from './core.js';
import { parseWordFile, WORD_THEMES } from '../data/wordThemes.js';
import { kanaToRomaji } from './readingAid.js';
import { wordGlossesFor } from '../i18n/content.js';
import { localized } from '../i18n/index.js';
import { shuffle } from './study.js';

const wordFiles = import.meta.glob('../data/words/ja/*.txt', { query: '?raw', import: 'default', eager: true });

export const HIRAGANA = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん';
const isHira = (s) => /^[ぁ-ん]+$/.test(s);

/** 到第 index 格（含）为止学过的假名，以及这一格新学的假名 */
export const learnedKana = (board, index) => {
  let all = '';
  let fresh = '';
  board.squares.slice(0, index + 1).forEach((sq, i) => {
    if (sq.kana) {
      all += sq.kana;
      if (i === index) fresh = sq.kana;
    }
  });
  return { all, fresh };
};

export const kanaRomaji = (ch) => {
  if (ch === 'を') return 'o';
  if (ch === 'ん') return 'n';
  return kanaToRomaji(ch) || ch;
};
export const kanaAudio = (ch) => KANA_AUDIO_MAP[ch] || null;

/** 只用已学假名就能读的词（有录音），优先包含本课新假名的、短的 */
let jaWordsCache = null;
const jaWords = () => {
  if (jaWordsCache) return jaWordsCache;
  jaWordsCache = WORD_THEMES.flatMap((t) => {
    const raw = wordFiles[`../data/words/ja/${t.id}.txt`];
    return raw ? parseWordFile(raw).map((x, i) => ({ ...x, theme: t.id, idx: i })) : [];
  })
    .map((x) => ({ ...x, kana: isHira(x.w) ? x.w : isHira(x.r) ? x.r : '' }))
    .filter((x) => x.kana && getWordAudioUrl(x.w, 'ja'));
  return jaWordsCache;
};
export const readableWords = (learned, fresh, native, limit = 8) => {
  const seen = new Set();
  const list = jaWords().filter((x) => {
    if (seen.has(x.kana)) return false;
    if (![...x.kana].every((c) => learned.includes(c))) return false;
    seen.add(x.kana);
    return true;
  });
  const score = (x) => (fresh && [...x.kana].some((c) => fresh.includes(c)) ? 0 : 1) * 10 + x.kana.length;
  return list
    .sort((a, b) => score(a) - score(b))
    .slice(0, limit)
    .map((x) => {
      let gloss = x.cn;
      if (native !== 'zh') {
        const g = wordGlossesFor(native, 'ja', x.theme);
        gloss = g ? g(x.w, x.idx) : '';
      }
      return { id: `w:${x.theme}:${x.idx}`, word: x.w, kana: x.kana, gloss, audioUrl: getWordAudioUrl(x.w, 'ja') };
    });
};

// ---------- 出题 ----------
// 题目格式：{ kind, prompt?, audio?, show?, options: [显示文字], answer: 下标 }
const pickOptions = (answer, pool, n, rng) => {
  const others = shuffle(pool.filter((x) => x !== answer), rng).slice(0, n - 1);
  const options = shuffle([answer, ...others], rng);
  return { options, answer: options.indexOf(answer) };
};

/** 听音选假名 */
const qListenKana = (ch, pool, rng) => ({ kind: 'listenKana', audio: kanaAudio(ch), speak: ch, ...pickOptions(ch, pool, 4, rng) });
/** 看假名选读音 */
const qKanaRomaji = (ch, pool, rng) => {
  const r = kanaRomaji(ch);
  const { options, answer } = pickOptions(r, [...new Set(pool.map(kanaRomaji))], 4, rng);
  return { kind: 'kanaRomaji', show: ch, options, answer };
};
/** 听词选词（假名） */
const qListenWord = (w, words, rng) => ({
  kind: 'listenWord',
  audio: w.audioUrl,
  speak: w.kana,
  ...pickOptions(w.kana, words.map((x) => x.kana), 4, rng)
});
/** 看词选意思 */
const qWordMeaning = (w, words, rng) => {
  const glosses = words.map((x) => x.gloss).filter(Boolean);
  return { kind: 'wordMeaning', show: w.kana, audio: w.audioUrl, speak: w.kana, ...pickOptions(w.gloss, glosses, 4, rng) };
};

/** 假名课的练习题：只练本课新假名 */
export const kanaPracticeQuestions = (learned, fresh, rng, n = 8) => {
  const pool = [...learned].filter((c) => kanaAudio(c));
  const targets = shuffle([...fresh, ...fresh], rng).slice(0, n);
  return targets.map((ch, i) => (i % 2 === 0 ? qListenKana(ch, pool, rng) : qKanaRomaji(ch, pool, rng)));
};

/** 假名课 / 检查站的考试 */
export const kanaExamQuestions = (learned, fresh, native, rng, n = 10) => {
  const pool = [...learned].filter((c) => kanaAudio(c));
  const focus = fresh || learned;
  const words = readableWords(learned, fresh, native, 40);
  const qs = [];
  const kanaTargets = shuffle([...focus, ...focus, ...pool], rng);
  const wordCount = words.length >= 4 ? Math.round(n * 0.3) : 0;
  for (let i = 0; i < n - wordCount; i += 1) {
    const ch = kanaTargets[i % kanaTargets.length];
    qs.push(i % 3 === 2 ? qKanaRomaji(ch, pool, rng) : qListenKana(ch, pool, rng));
  }
  shuffle(words, rng)
    .slice(0, wordCount)
    .forEach((w, i) => qs.push(i % 2 === 0 ? qListenWord(w, words, rng) : qWordMeaning(w, words, rng)));
  return shuffle(qs, rng);
};

/** 概念题（第 1 格）：从题库里抽 */
export const conceptQuestions = (square, native, rng) =>
  shuffle(square.quiz, rng)
    .slice(0, square.quizSize || square.quiz.length)
    .map((q) => {
      const options = q.options.map((o) => localized(o, native) || String(o));
      const answerIdx = typeof q.answer === 'number' ? q.answer : q.options.indexOf(q.answer);
      const order = shuffle(options.map((o, i) => i), rng);
      return { kind: 'concept', prompt: localized(q.q, native), options: order.map((i) => options[i]), answer: order.indexOf(answerIdx) };
    });

export const passMark = (total, rate = 0.8) => Math.ceil(total * rate - 1e-9);

// ---------- 进度 ----------
// study.boards[boardId] = { pos: 当前格（0 开始）, passed: {格: 最好成绩}, review: 当前格是否为复习版, history: [...] }
export const boardState = (study, boardId) => study.boards?.[boardId] || { pos: 0, passed: {}, review: false, history: [] };
