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
const isKata = (s) => /^[ァ-ン]+$/.test(s);
/** 平假名 → 片假名（同一个读音，码位差 0x60） */
export const toKata = (s) => String(s || '').replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
export const toHiraKana = (s) => String(s || '').replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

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
    .map((x) => {
      if (isKata(x.w)) return { ...x, kana: x.w, kata: true };
      return { ...x, kana: isHira(x.w) ? x.w : isHira(x.r) ? x.r : '' };
    })
    .filter((x) => x.kana && getWordAudioUrl(x.w, 'ja'));
  return jaWordsCache;
};
export const readableWords = (learned, fresh, native, limit = 8, kataMax = 2) => {
  const seen = new Set();
  const list = jaWords().filter((x) => {
    if (seen.has(x.kana)) return false;
    if (![...toHiraKana(x.kana)].every((c) => learned.includes(c))) return false;
    seen.add(x.kana);
    return true;
  });
  // 优先：含本课新假名的 > 2～3 拍的实词 > 单个假名（多半是助词）
  const len = (x) => (x.kana.length === 1 ? 5 : x.kana.length);
  const score = (x) => (fresh && [...toHiraKana(x.kana)].some((c) => fresh.includes(c)) ? 0 : 1) * 10 + len(x);
  const sorted = list.sort((a, b) => score(a) - score(b) || (a.kana < b.kana ? -1 : 1));
  // 片假名词最多 kataMax 个，其余是平假名词
  const kata = sorted.filter((x) => x.kata).slice(0, kataMax);
  const hira = sorted.filter((x) => !x.kata).slice(0, limit - kata.length);
  return [...hira, ...kata].map((x) => {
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

// 假名题：每题随机用平假名或片假名出（同一题里选项用同一套）
const script = (ch, rng) => (rng() < 0.5 ? ch : toKata(ch));
const qListenKana = (ch, pool, rng) => {
  const kata = rng() < 0.5;
  const f = (c) => (kata ? toKata(c) : c);
  // を 和 お 读音一样，听音题里不能同时出现
  const same = (c) => c !== ch && kanaRomaji(c) === kanaRomaji(ch);
  return { kind: 'listenKana', obj: 'listen', audio: kanaAudio(ch), speak: ch, ...pickOptions(f(ch), pool.filter((c) => !same(c)).map(f), 4, rng) };
};
const qKanaRomaji = (ch, pool, rng) => ({ kind: 'kanaRomaji', obj: 'read', show: script(ch, rng), ...pickOptions(kanaRomaji(ch), pool.map(kanaRomaji), 4, rng) });
// 平假名 ↔ 片假名配对：看一个，选同音的另一个
const qPairKana = (ch, pool, rng) => {
  const toK = rng() < 0.5;
  const show = toK ? ch : toKata(ch);
  const f = (c) => (toK ? toKata(c) : c);
  return { kind: toK ? 'pairToKata' : 'pairToHira', obj: 'pair', show, audio: kanaAudio(ch), speak: ch, ...pickOptions(f(ch), pool.map(f), 4, rng) };
};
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
      { id: 'listen', text: t('board.obj.listen', { kana: `${fresh} / ${toKata(fresh)}` }) },
      { id: 'read', text: t('board.obj.read', { kana: `${fresh} / ${toKata(fresh)}` }) },
      { id: 'pair', text: t('board.obj.pair', { kana: fresh }) },
      { id: 'words', text: t('board.obj.words', { n: lessonWords(board, index, native).length }) }
    ];
  }
  if (sq.type === 'checkpoint') {
    return [
      { id: 'listen', text: t('board.obj.listenAll', { n: all.length }) },
      { id: 'read', text: t('board.obj.readAll', { n: all.length }) },
      { id: 'pair', text: t('board.obj.pairAll', { n: all.length }) },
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
    const pool = [...fresh].length >= 4 ? [...fresh] : [...all];
    return shuffle([...fresh], rng).slice(0, 2).map((ch, i) => (i === 0 ? qListenKana(ch, pool, rng) : qPairKana(ch, pool, rng)));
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
    .map((ch, i) => [qListenKana, qKanaRomaji, qPairKana][i % 3](ch, pool, rng));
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
  const counts = isCheck ? { listen: 5, read: 4, pair: 3, words: 3 } : { listen: 3, read: 3, pair: 2, words: 2 };
  const listenTargets = shuffle([...focus], rng).slice(0, counts.listen);
  const readTargets = shuffle([...focus], rng).slice(0, counts.read);
  const pairTargets = shuffle([...focus], rng).slice(0, counts.pair);
  const words = isCheck ? taughtWords(board, index, native) : lessonWords(board, index, native);
  const qs = [
    ...listenTargets.map((ch) => qListenKana(ch, pool, rng)),
    ...readTargets.map((ch) => qKanaRomaji(ch, pool, rng)),
    ...pairTargets.map((ch) => qPairKana(ch, pool, rng)),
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

// ---------- 五十音页：自选范围的练习 ----------
// 长得像的假名：同一组里互相做干扰项
export const LOOKALIKES = [
  ['ぬ', 'め'], ['ね', 'れ', 'わ'], ['は', 'ほ'], ['る', 'ろ'], ['さ', 'ち'], ['き', 'さ'], ['い', 'り'], ['あ', 'お'], ['ま', 'も'], ['こ', 'に'],
  ['シ', 'ツ'], ['ソ', 'ン'], ['ク', 'タ', 'ケ'], ['ウ', 'ワ', 'フ'], ['コ', 'ユ'], ['チ', 'テ'], ['ノ', 'メ'], ['マ', 'ア'], ['ス', 'ヌ'], ['ル', 'レ'], ['シ', 'ミ']
];
/** 在选中的假名（平假名写法）范围内能用的「长得像」组 */
export const lookalikeGroups = (chars) => LOOKALIKES.filter((g) => g.every((c) => chars.includes(toHiraKana(c))));

/**
 * chars: 平假名字符串；script: 'hira' | 'kata' | 'both'；mode: 'mix' | 'look'
 * 每题带 ch（平假名写法），答完可以给复习卡打分。
 */
export const kanaPracticeQuestions = (chars, rng, n = 10, { script = 'both', mode = 'mix' } = {}) => {
  const list = [...chars];
  if (!list.length) return [];
  if (mode === 'look') {
    const groups = lookalikeGroups(chars);
    if (!groups.length) return [];
    return Array.from({ length: n }, () => {
      const g = groups[Math.floor(rng() * groups.length)];
      const ans = g[Math.floor(rng() * g.length)];
      const opts = shuffle([...g], rng);
      return { kind: 'listenKana', obj: 'look', prompt: null, look: true, ch: toHiraKana(ans), audio: kanaAudio(toHiraKana(ans)), speak: toHiraKana(ans), options: opts, answer: opts.indexOf(ans) };
    });
  }
  const fix = (s) => (script === 'hira' ? toHiraKana(s) : script === 'kata' ? toKata(s) : s);
  const builders = script === 'both' ? [qListenKana, qKanaRomaji, qPairKana] : [qListenKana, qKanaRomaji];
  const pool = list.length >= 4 ? list : [...new Set([...list, ...HIRAGANA.slice(0, 10)])];
  const targets = [];
  while (targets.length < n) targets.push(...shuffle(list, rng));
  return targets.slice(0, n).map((ch, i) => {
    const q = builders[i % builders.length](ch, pool, rng);
    const out = { ...q, ch };
    if (q.kind === 'listenKana') out.options = q.options.map(fix);
    if (q.kind === 'kanaRomaji') out.show = fix(q.show);
    return out;
  });
};

/** 例词：含这个假名、有录音的短词（片假名就找片假名词） */
export const kanaExampleWords = (ch, native, n = 3) => {
  const kata = /[ァ-ン]/.test(ch);
  const seen = new Set();
  return jaWords()
    .filter((x) => !!x.kata === kata && x.kana.includes(ch) && x.kana.length <= 4 && !seen.has(x.kana) && seen.add(x.kana))
    .sort((a, b) => (a.kana.length === 1 ? 9 : a.kana.length) - (b.kana.length === 1 ? 9 : b.kana.length) || (a.kana < b.kana ? -1 : 1))
    .slice(0, n)
    .map((x) => {
      let gloss = x.cn;
      if (native !== 'zh') {
        const g = wordGlossesFor(native, 'ja', x.theme);
        gloss = g ? g(x.w, x.idx) : '';
      }
      return { word: x.w, kana: x.kana, gloss, audioUrl: getWordAudioUrl(x.w, 'ja') };
    });
};
