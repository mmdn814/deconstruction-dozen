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
// 原则：只考教过的。每格先算出「本课教了什么」（目标 + 固定的单词清单），练习和考试都只从这里出题。
// 题目格式：{ kind, obj, prompt?, audio?, speak?, show?, options: [显示文字], answer: 下标 }
const pickOptions = (answer, pool, n, rng) => {
  const others = shuffle([...new Set(pool)].filter((x) => x !== answer), rng).slice(0, n - 1);
  const options = shuffle([answer, ...others], rng);
  return { options, answer: options.indexOf(answer) };
};

const qListenKana = (ch, pool, rng) => ({ kind: 'listenKana', obj: 'listen', audio: kanaAudio(ch), speak: ch, ...pickOptions(ch, pool, 4, rng) });
const qKanaRomaji = (ch, pool, rng) => ({ kind: 'kanaRomaji', obj: 'read', show: ch, ...pickOptions(kanaRomaji(ch), pool.map(kanaRomaji), 4, rng) });
const qListenWord = (w, words, rng, obj = 'words') => ({ kind: 'listenWord', obj, audio: w.audioUrl, speak: w.kana, ...pickOptions(w.kana, words.map((x) => x.kana), 4, rng) });
const qWordMeaning = (w, words, rng, obj = 'words') => ({
  kind: 'wordMeaning',
  obj,
  show: w.kana,
  audio: w.audioUrl,
  speak: w.kana,
  ...pickOptions(w.gloss, words.map((x) => x.gloss).filter(Boolean), 4, rng)
});

/** 本格固定教的单词（假名课：只用已学假名能读的 8 个词；寒暄课：数据里写好的词） */
export const lessonWords = (board, index, native) => {
  const sq = board.squares[index];
  if (sq.type === 'kana') {
    const { all, fresh } = learnedKana(board, index);
    return readableWords(all, fresh, native, 8);
  }
  if (sq.type === 'vocab') {
    return Object.entries(sq.groups).flatMap(([obj, list]) =>
      list.map((x) => ({
        id: `v:${x.w}`,
        obj,
        word: x.w,
        kana: x.kana || x.w,
        romaji: kanaToRomaji(x.kana || x.w),
        gloss: localized(x.gloss, native) || String(x.gloss),
        audioUrl: getWordAudioUrl(x.w, 'ja')
      }))
    );
  }
  return [];
};
/** 到第 index 格为止教过的全部假名课单词（检查站只考这些） */
export const taughtWords = (board, index, native) => {
  const seen = new Set();
  const out = [];
  board.squares.slice(0, index + 1).forEach((sq, i) => {
    if (sq.type !== 'kana') return;
    lessonWords(board, i, native).forEach((w) => {
      if (!seen.has(w.kana)) {
        seen.add(w.kana);
        out.push(w);
      }
    });
  });
  return out;
};

/** 学完你能……：每格的学习目标（考试按目标出题） */
export const objectivesFor = (board, index, native, t) => {
  const sq = board.squares[index];
  if (sq.objectives) return sq.objectives.map((o) => ({ id: o.id, text: localized(o.text, native) }));
  const { all, fresh } = learnedKana(board, index);
  if (sq.type === 'kana') {
    return [
      { id: 'listen', text: t('board.obj.listen', { kana: fresh }) },
      { id: 'read', text: t('board.obj.read', { kana: fresh }) },
      { id: 'words', text: t('board.obj.words', { n: lessonWords(board, index, native).length }) }
    ];
  }
  if (sq.type === 'checkpoint') {
    return [
      { id: 'listen', text: t('board.obj.listenAll', { n: all.length }) },
      { id: 'read', text: t('board.obj.readAll', { n: all.length }) },
      { id: 'words', text: t('board.obj.wordsAll', { n: taughtWords(board, index, native).length }) }
    ];
  }
  return [];
};

// 第 1 格这类「概念题」：题库里每题标明属于哪条目标
const conceptQ = (q, native, rng) => {
  const options = q.options.map((o) => localized(o, native) || String(o));
  const answerIdx = typeof q.answer === 'number' ? q.answer : q.options.indexOf(q.answer);
  const order = shuffle(options.map((_, i) => i), rng);
  const base = { obj: q.obj, prompt: localized(q.q, native), options: order.map((i) => options[i]), answer: order.indexOf(answerIdx) };
  if (q.listen) return { ...base, kind: 'listenWord', audio: getWordAudioUrl(q.listen, 'ja'), speak: q.listen };
  return { ...base, kind: 'concept' };
};

// 寒暄课：听音选词、看词选意思；数字课：听音选数字、看数字选读法
const vocabQ = (w, words, rng, i) => {
  if (w.obj === 'numbers') {
    return i % 2 === 0
      ? { kind: 'listenWord', obj: w.obj, audio: w.audioUrl, speak: w.kana, ...pickOptions(w.gloss, words.map((x) => x.gloss), 4, rng) }
      : { kind: 'pickReading', obj: w.obj, show: w.gloss, ...pickOptions(`${w.kana}（${w.romaji}）`, words.map((x) => `${x.kana}（${x.romaji}）`), 4, rng) };
  }
  return i % 2 === 0 ? qListenWord(w, words, rng, w.obj) : qWordMeaning(w, words, rng, w.obj);
};

/** 讲完一张卡后的当场小练（2 题，只练这张卡讲的内容） */
export const cardCheckQuestions = (board, index, cardIdx, native, rng) => {
  const sq = board.squares[index];
  const card = sq.cards?.[cardIdx];
  if (sq.type === 'intro') return shuffle(sq.quiz.filter((q) => q.obj === card?.obj), rng).slice(0, 2).map((q) => conceptQ(q, native, rng));
  if (sq.type === 'vocab') {
    const group = lessonWords(board, index, native).filter((w) => w.obj === card?.obj);
    return shuffle(group, rng).slice(0, 2).map((w, i) => vocabQ(w, group, rng, i));
  }
  if (sq.type === 'kana') {
    const { all, fresh } = learnedKana(board, index);
    return shuffle([...fresh], rng).slice(0, 2).map((ch) => qListenKana(ch, [...fresh].length >= 4 ? [...fresh] : [...all], rng));
  }
  return [];
};

/** 练习（不计分）：题型和考试一样，范围也一样 */
export const practiceQuestions = (board, index, native, rng) => {
  const sq = board.squares[index];
  if (sq.type === 'intro') return shuffle(sq.quiz, rng).slice(0, 6).map((q) => conceptQ(q, native, rng));
  if (sq.type === 'vocab') {
    const words = lessonWords(board, index, native);
    return shuffle(words, rng).slice(0, 8).map((w, i) => vocabQ(w, words.filter((x) => x.obj === w.obj), rng, i));
  }
  const { all, fresh } = learnedKana(board, index);
  const focus = sq.type === 'kana' ? fresh : all;
  const pool = [...all].filter((c) => kanaAudio(c));
  const words = sq.type === 'kana' ? lessonWords(board, index, native) : taughtWords(board, index, native);
  const qs = shuffle([...focus], rng)
    .slice(0, 6)
    .map((ch, i) => (i % 2 === 0 ? qListenKana(ch, pool, rng) : qKanaRomaji(ch, pool, rng)));
  shuffle(words, rng)
    .slice(0, 2)
    .forEach((w, i) => qs.push(i === 0 ? qListenWord(w, words, rng) : qWordMeaning(w, words, rng)));
  return qs;
};

/** 考试：按目标出题，每条目标固定题数，只考教过的 */
export const examQuestions = (board, index, native, rng) => {
  const sq = board.squares[index];
  if (sq.type === 'intro') {
    const per = sq.perObjective || 2;
    return shuffle(
      sq.objectives.flatMap((o) => shuffle(sq.quiz.filter((q) => q.obj === o.id), rng).slice(0, per).map((q) => conceptQ(q, native, rng))),
      rng
    );
  }
  if (sq.type === 'vocab') {
    const per = sq.perObjective || 4;
    const words = lessonWords(board, index, native);
    return shuffle(
      sq.objectives.flatMap((o) => {
        const group = words.filter((w) => w.obj === o.id);
        return shuffle(group, rng).slice(0, per).map((w, i) => vocabQ(w, group, rng, i));
      }),
      rng
    );
  }
  const { all, fresh } = learnedKana(board, index);
  const isCheck = sq.type === 'checkpoint';
  const focus = isCheck ? all : fresh;
  const pool = [...all].filter((c) => kanaAudio(c));
  const counts = isCheck ? { listen: 6, read: 5, words: 4 } : { listen: 4, read: 3, words: 3 };
  const listenTargets = shuffle([...focus], rng).slice(0, counts.listen);
  const readTargets = shuffle([...focus], rng).slice(0, counts.read);
  const words = isCheck ? taughtWords(board, index, native) : lessonWords(board, index, native);
  const qs = [
    ...listenTargets.map((ch) => qListenKana(ch, pool, rng)),
    ...readTargets.map((ch) => qKanaRomaji(ch, pool, rng)),
    ...shuffle(words, rng)
      .slice(0, counts.words)
      .map((w, i) => (i % 2 === 0 ? qListenWord(w, words, rng) : qWordMeaning(w, words, rng)))
  ];
  return shuffle(qs, rng);
};

export const passMark = (total, rate = 0.8) => Math.ceil(total * rate - 1e-9);

// ---------- 进度 ----------
// study.boards[boardId] = { pos: 当前格（0 开始）, passed: {格: 最好成绩}, review: 当前格是否为复习版, history: [...] }
export const boardState = (study, boardId) => study.boards?.[boardId] || { pos: 0, passed: {}, review: false, history: [] };
