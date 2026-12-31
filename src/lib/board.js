// 飞行棋棋盘：进度、出题、判分。题目全部自动判分，不需要 AI。
import { CONJUGATORS } from './conjugators.js';
import { CASES, decline, distractors, parseNoun } from './deCase.js';
import { KANA_AUDIO_MAP, getWordAudioUrl, resolveAudioUrl } from './core.js';
import { parseWordFile, WORD_THEMES } from '../data/wordThemes.js';
import { kanaToRomaji } from './readingAid.js';
import { wordGlossesFor, drillsFor } from '../i18n/content.js';
import { getDrillAudio } from '../data/drillAudio.js';
import { skeletonAudio } from './skeletonAudio.js';
import { localized } from '../i18n/index.js';
import { shuffle } from './study.js';
import { SKELETONS as JA_SKELETONS, FORM_NAMES, answerOptions } from '../data/boards/skeletons.js';
import { EN_SKELETONS } from '../data/boards/enSkeletons.js';
import { ES_SKELETONS } from '../data/boards/esSkeletons.js';
import { PT_SKELETONS } from '../data/boards/ptSkeletons.js';
import { DE_SKELETONS } from '../data/boards/deSkeletons.js';
import { LADDER_LESSONS, getLadderAudio } from '../data/ladder/index.js';
import { alignRuby } from './furigana.js';

// 所有棋盘的骨架句（日语 s1…、英语 en1…、西语 es1…、葡语 pt1…）
export const SKELETONS = { ...JA_SKELETONS, ...EN_SKELETONS, ...ES_SKELETONS, ...PT_SKELETONS, ...DE_SKELETONS };

const allWordFiles = import.meta.glob('../data/words/*/*.txt', { query: '?raw', import: 'default', eager: true });
const wordFiles = Object.fromEntries(Object.entries(allWordFiles).filter(([k]) => k.includes('/words/ja/')));
// 各语言词库：单词 → { 主题, 行号, 读音, 中文 }（单词课按这个取读音、释义、录音和复习卡 id）
const wordIndexCache = {};
const wordIndex = (lang) => {
  if (wordIndexCache[lang]) return wordIndexCache[lang];
  const map = new Map();
  WORD_THEMES.forEach((t) => {
    const raw = allWordFiles[`../data/words/${lang}/${t.id}.txt`];
    if (!raw) return;
    parseWordFile(raw).forEach((x, idx) => {
      if (!map.has(x.w)) map.set(x.w, { theme: t.id, idx, r: x.r, cn: x.cn });
    });
  });
  return (wordIndexCache[lang] = map);
};
/** 一个单词课里的词：写了 gloss 就用写的，否则从词库按母语取释义；audio 可以直接指定录音文件 */
const vocabItem = (lang, x, native, obj) => {
  const info = wordIndex(lang).get(x.w);
  let gloss = x.gloss ? localized(x.gloss, native) || String(x.gloss) : '';
  if (!gloss && info) gloss = native === 'zh' ? info.cn : wordGlossesFor(native, lang, info.theme)?.(x.w, info.idx) || info.cn;
  // 日语：没写读音时用词表里的读音（今日 → きょう）
  const kana = x.kana || (lang === 'ja' && info?.r) || x.w;
  return {
    id: info && !x.audio ? `w:${info.theme}:${info.idx}` : `v:${x.w}`,
    ...(obj ? { obj } : {}),
    word: x.w,
    kana,
    romaji: lang === 'ja' ? kanaToRomaji(kana) : x.ex || x.ipa || info?.r || '',
    gloss,
    // ex：辅音用例词的录音（单独合成的辅音读不准）
    audioUrl: x.audio ? resolveAudioUrl(x.audio) : getWordAudioUrl(x.ex || x.w, lang, x.ex ? '' : x.kana || info?.r),
    alts: x.alts || null,
    ...(x.ex ? { ex: x.ex, noListen: !!x.noListen } : {})
  };
};

export const HIRAGANA = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん';
const isHira = (s) => /^[ぁ-ん]+$/.test(s);
const isKata = (s) => /^[ァ-ン]+$/.test(s);
/** 平假名 → 片假名（同一个读音，码位差 0x60） */
export const toKata = (s) => String(s || '').replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
export const toHiraKana = (s) => String(s || '').replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

// 一格的假名可以写成字符串（'あいうえお'）或数组（['きゃ', 'きゅ', ...]，拗音两个字算一个）
export const kanaUnits = (k) => (Array.isArray(k) ? k : [...String(k || '')]);
/** 到第 index 格（含）为止学过的假名，以及这一格新学的假名。chars 是所有学过的字（含 っ ー 这类规则字） */
export const learnedKana = (board, index) => {
  const all = [];
  let fresh = [];
  let chars = '';
  board.squares.slice(0, index + 1).forEach((sq, i) => {
    if (sq.kana) {
      const u = kanaUnits(sq.kana);
      all.push(...u);
      chars += u.join('');
      if (i === index) fresh = u;
    }
    if (sq.chars) chars += sq.chars;
  });
  return { all, fresh, chars };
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
  const freshUnits = kanaUnits(fresh);
  const seen = new Set();
  const list = jaWords().filter((x) => {
    if (seen.has(x.kana)) return false;
    if (![...toHiraKana(x.kana)].every((c) => learned.includes(c))) return false;
    seen.add(x.kana);
    return true;
  });
  // 优先：含本课新假名的 > 2～3 拍的实词 > 单个假名（多半是助词）
  const len = (x) => (x.kana.length === 1 ? 5 : x.kana.length);
  const score = (x) => (freshUnits.some((u) => toHiraKana(x.kana).includes(u)) ? 0 : 1) * 10 + len(x);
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
    return { id: `w:${x.theme}:${x.idx}`, word: x.w, kana: x.kana, gloss, audioUrl: getWordAudioUrl(x.w, 'ja', x.kana) };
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
// 听音题不放读音相同的词（西语 tú / tu、él / el 只差重音符号）
const soundKey = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const qListenWord = (w, words, rng, obj = 'words') => ({
  kind: 'listenWord',
  obj,
  audio: w.audioUrl,
  speak: w.kana,
  ...pickOptions(w.kana, words.map((x) => x.kana).filter((k) => k === w.kana || soundKey(k) !== soundKey(w.kana)), 4, rng)
});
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
    const { chars, fresh } = learnedKana(board, index);
    return readableWords(chars, fresh, native, 8);
  }
  const lang = board.lang || 'ja';
  if (sq.words) return sq.words.map((x) => vocabItem(lang, x, native));
  if (sq.groups) return Object.entries(sq.groups).flatMap(([obj, list]) => list.map((x) => vocabItem(lang, x, native, obj)));
  return [];
};
/** 到第 index 格为止教过的全部假名课单词（检查站只考这些） */
export const taughtWords = (board, index, native, withVocab = false, from = 0) => {
  const seen = new Set();
  const out = [];
  board.squares.slice(0, index + 1).forEach((sq, i) => {
    if (i < from) return;
    if (sq.type !== 'kana' && !(withVocab && sq.groups)) return;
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
  const fh = fresh.join(' ');
  const fk = fresh.map(toKata).join(' ');
  if (sq.type === 'skeleton') {
    const def = SKELETONS[sq.skel];
    // 回答问句用的「是 / 不是」按学的语言换（以前写死了日语的 はい / いいえ）
    const YESNO = { ja: 'はい / いいえ', en: 'Yes / No', es: 'Sí / No', pt: 'Sim / Não', de: 'Ja / Nein' };
    const p = { p: def.pattern, yn: YESNO[board.lang] || YESNO.ja };
    return (sq.part === 'A' ? ['parts', 'build', 'pron', ...(def.answers ? ['answer'] : [])] : ['forms', 'expand', 'build']).map((id) => ({
      id,
      text: t(`board.obj.skel.${id}${id === 'build' && sq.part === 'B' ? 'B' : ''}`, p)
    }));
  }
  if (sq.type === 'checkpoint' && sq.scope === 'skeleton') return [{ id: 'skel', text: t('board.obj.skelAll') }];
  if (sq.type === 'checkpoint' && sq.scope === 'words') return [{ id: 'words', text: t('board.obj.wordsCheck', { n: taughtWords(board, index, native, true, sq.from || 0).length }) }];
  if (sq.type === 'tense') {
    const names = tenseNames(sq, native, board.lang).join(' · ');
    return ['name', 'build', 'listen'].map((id) => ({ id, text: t(`board.obj.tense.${id}`, { list: names }) }));
  }
  if (sq.type === 'final') {
    const hasKana = board.squares.some((x) => x.type === 'kana');
    return [
      ...(hasKana ? [{ id: 'kana', text: t('board.obj.finalKana') }] : []),
      { id: 'words', text: t('board.obj.finalWords') },
      { id: 'skel', text: t('board.obj.finalSkel') },
      ...(board.squares.some((x) => x.type === 'tense') ? [{ id: 'tense', text: t('board.obj.finalTense') }] : [])
    ];
  }
  if (sq.type === 'kana') {
    return [
      { id: 'listen', text: t('board.obj.listen', { kana: `${fh} / ${fk}` }) },
      { id: 'read', text: t('board.obj.read', { kana: `${fh} / ${fk}` }) },
      { id: 'pair', text: t('board.obj.pair', { kana: fh }) },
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
const conceptQ = (q, native, rng, lang = 'ja') => {
  const options = q.options.map((o) => localized(o, native) || String(o));
  const answerIdx = typeof q.answer === 'number' ? q.answer : q.options.indexOf(q.answer);
  const order = shuffle(options.map((_, i) => i), rng);
  const base = { obj: q.obj, prompt: localized(q.q, native), show: q.show ? localized(q.show, native) : undefined, options: order.map((i) => options[i]), answer: order.indexOf(answerIdx) };
  if (q.listen) return { ...base, kind: 'listenWord', audio: getWordAudioUrl(q.listen, lang), speak: q.listen };
  return { ...base, kind: 'concept' };
};

// 词汇课：听音选词、看词选意思；数字课：听音选数字、看数字选读法；拍子课：听音分辨多一拍 / 少一拍
const vocabQ = (w, words, rng, i) => {
  // 辅音：听例词，选开头的音（ŋ 在词尾，只出看音标题）
  if (w.ex) {
    if (i % 2 === 0 && !w.noListen) return { kind: 'listenSound', obj: w.obj, audio: w.audioUrl, speak: w.ex, ...pickOptions(w.kana, words.map((x) => x.kana), 4, rng) };
    return qWordMeaning(w, words, rng, w.obj);
  }
  if (w.alts) {
    const opts = shuffle([w.kana, ...w.alts], rng);
    return { kind: 'listenWord', obj: w.obj, audio: w.audioUrl, speak: w.kana, options: opts, answer: opts.indexOf(w.kana) };
  }
  // 读法：日语数字写成「九（kyuu）」；没有单独读法的语言（西语、葡语）只写单词，不留空括号
  const withReading = (x) => (x.romaji && x.romaji !== x.kana ? `${x.kana}（${x.romaji}）` : x.kana);
  if (w.obj === 'numbers') {
    return i % 2 === 0
      ? { kind: 'listenWord', obj: w.obj, audio: w.audioUrl, speak: w.kana, ...pickOptions(w.gloss, words.map((x) => x.gloss), 4, rng) }
      : { kind: 'pickReading', obj: w.obj, show: w.gloss, ...pickOptions(withReading(w), words.map(withReading), 4, rng) };
  }
  return i % 2 === 0 ? qListenWord(w, words, rng, w.obj) : qWordMeaning(w, words, rng, w.obj);
};

// ---------- 骨架课出题（句子由 skeletons.js 生成，全部只用教过的词） ----------
const glossOf = (f, native) => {
  if (!f) return '';
  if (f.label) return localized(f.label, native);
  if (native === 'zh') return f.zh;
  const v = f[native];
  if (typeof v === 'string') return v || f.t || f.zh;
  if (Array.isArray(v)) return v.join('').trim();
  return v?.s || f.t || f.zh;
};
const blockText = (b) => b.m.replace(/\[([^\]]+)\]/g, '$1');
const ROLE_ASK = ['topic', 'subj', 'comp', 'attr', 'be', 'verb', 'obj', 'recv'];
const skelGen = {
  parts: (def, part, native, rng) => {
    const c = def.combo(rng);
    const x = def.make(c, def.forms[part][0]);
    // 同一种成分出现两次（西语 le … a Juan）就不问它，免得两个都对
    const roles = x.blocks.map((b) => b.r).filter((r, _, all) => ROLE_ASK.includes(r) && all.filter((y) => y === r).length === 1);
    const role = roles[Math.floor(rng() * roles.length)];
    const options = x.blocks.map(blockText);
    const answer = x.blocks.findIndex((b) => b.r === role);
    const order = shuffle(options.map((_, i) => i), rng);
    return { kind: 'whichRole', obj: 'parts', vars: { role: `@blocks.role.${role}` }, show: x.ja, options: order.map((i) => options[i]), answer: order.indexOf(answer) };
  },
  build: (def, part, native, rng) => {
    const c = def.combo(rng);
    const forms = def.forms[part];
    const form = forms[Math.floor(rng() * forms.length)];
    const x = def.make(c, form);
    const opts = shuffle([...new Set([x.ja, ...def.wrongs(c, form)])].slice(0, 4), rng);
    return { kind: 'pickSentence', obj: 'build', show: localized(x.meaning, native), options: opts, answer: opts.indexOf(x.ja) };
  },
  meaning: (def, part, native, rng) => {
    const forms = def.forms[part];
    const c = def.combo(rng);
    const form = forms[Math.floor(rng() * forms.length)];
    const x = def.make(c, form);
    const right = localized(x.meaning, native);
    const pool = [];
    for (let k = 0; k < 12 && pool.length < 6; k++) {
      const c2 = def.combo(rng);
      const f2 = forms[Math.floor(rng() * forms.length)];
      pool.push(localized(def.make(c2, f2).meaning, native));
    }
    return { kind: 'sentenceMeaning', obj: 'build', show: x.ja, ...pickOptions(right, pool, 4, rng) };
  },
  pron: (def, part, native, rng) => {
    const slot = def.pronounSlot;
    let c = def.combo(rng);
    // 有的骨架只有一部分主题是代词（骨架 8：これ / それ），就重抽到主题是代词为止
    for (let k = 0; k < 50 && def.pronounIds && !def.pronounIds.includes(c[slot].id); k++) c = def.combo(rng);
    let fillers = def.slots[slot].filter((f) => !def.pronounIds || def.pronounIds.includes(f.id));
    // 换上去的词要能和句子里其他词搭配（骨架 8：主题和形容词）
    fillers = fillers.filter((f) => (!f.adj || f.adj.includes(c.B.id)) && (!def.allowSwap || def.allowSwap(c, f)));
    const others = fillers.filter((f) => f.id !== c[slot].id);
    const to = others[Math.floor(rng() * others.length)];
    const form = def.forms[part][0];
    const from = def.make(c, form);
    const target = def.make({ ...c, [slot]: to }, form).ja;
    const pool = shuffle(others.filter((f) => f.id !== to.id), rng)
      .slice(0, 2)
      .map((f) => def.make({ ...c, [slot]: f }, form).ja);
    const opts = shuffle([target, from.ja, ...pool], rng);
    return { kind: 'pronSwap', obj: 'pron', vars: { to: glossOf(to, native) }, show: from.ja, options: opts, answer: opts.indexOf(target) };
  },
  answer: (def, part, native, rng) => {
    const c = def.combo(rng);
    const yes = rng() < 0.5;
    const x = def.make(c, 'q');
    const { correct, wrong } = (def.answerOptions || answerOptions)(c, yes, rng);
    const opts = shuffle([correct, ...wrong], rng);
    return { kind: yes ? 'answerYes' : 'answerNo', obj: 'answer', show: x.ja, options: opts, answer: opts.indexOf(correct) };
  },
  forms: (def, part, native, rng) => {
    const forms = def.forms.B;
    const form = forms[Math.floor(rng() * forms.length)];
    const x = def.make(def.combo(rng), form);
    const names = forms.map((f) => localized(FORM_NAMES[f], native));
    const order = shuffle(names.map((_, i) => i), rng).slice(0, Math.min(4, names.length));
    if (!order.includes(forms.indexOf(form))) order[0] = forms.indexOf(form);
    const opts = shuffle(order, rng);
    return { kind: 'whichForm', obj: 'forms', show: x.ja, options: opts.map((i) => names[i]), answer: opts.indexOf(forms.indexOf(form)) };
  },
  expand: (def, part, native, rng) => {
    const e = def.expansions[Math.floor(rng() * def.expansions.length)];
    const opts = shuffle([e.good, ...e.bad], rng);
    return { kind: 'expand', obj: 'expand', vars: { add: localized(e.add, native) }, show: e.base, options: opts, answer: opts.indexOf(e.good) };
  }
};
const skelObjQ = (sq, obj, native, rng, i = 0) => {
  const def = SKELETONS[sq.skel];
  // 「造句」目标一半是看意思选句子，一半是看句子选意思
  const q = obj === 'build' ? (i % 2 === 0 ? skelGen.build : skelGen.meaning)(def, sq.part, native, rng) : skelGen[obj](def, sq.part, native, rng);
  // 录音：题目是目标语句子的可以听题目；选项是句子的，答完听正确答案
  // 日语骨架的 id 是 s1、s7…，其他语言是 en1、de3…
  const lang = /^s\d/.test(def.id) ? 'ja' : def.id.slice(0, 2);
  const right = q.options[q.answer];
  if (q.kind !== 'pickSentence') q.showAudio = skeletonAudio(q.show, lang);
  if (['pickSentence', 'pronSwap', 'answerYes', 'answerNo', 'expand'].includes(q.kind)) q.answerAudio = skeletonAudio(right, lang);
  return q;
};
const skelObjIds = (sq) => (sq.part === 'A' ? ['parts', 'build', 'pron', ...(SKELETONS[sq.skel].answers ? ['answer'] : [])] : ['forms', 'expand', 'build']);

// ---------- 时态课：用 12 金句的「变时态」数据出题（英语棋盘） ----------
// sq.tenses：这一格考哪几种时态；题目只从这几种里出
const tenseItems = (sq, native, lang = 'en') => {
  const out = [];
  for (let id = 1; id <= 12; id++) {
    const d = drillsFor(lang, id, native);
    d.tenses.forEach((g) => {
      if (!sq.tenses.includes(g.tense)) return;
      g.rows.forEach((r, fi) => out.push({ id, tense: g.tense, label: localized(g.label, native), form: fi, text: r.text, mean: localized(r.zh, native), key: r.key }));
    });
  }
  return out;
};
export const tenseNames = (sq, native, lang = 'en') => {
  const seen = new Map();
  tenseItems(sq, native, lang).forEach((x) => seen.has(x.tense) || seen.set(x.tense, x.label));
  return sq.tenses.filter((x) => seen.has(x)).map((x) => seen.get(x));
};
// 同一句、同一种说法（肯定 / 否定 / 疑问）的其他时态：做干扰项最能练出差别
const siblings = (items, x) => items.filter((y) => y.id === x.id && y.form === x.form && y.tense !== x.tense);
// 看意思选句子：will 和 be going to 翻成母语几乎一样，不放在一起比；只用肯定句，意思要和其他选项不同
// 第 11 句本身说的是明天：西语现在时 Se la doy mañana 也是「明天给」，和将来时一样不放在一起比
const FUTURE = ['future', 'going'];
const futureLike = (x) => FUTURE.includes(x.tense) || (x.id === 11 && x.tense === 'present');
const meaningSiblings = (items, x) => siblings(items, x).filter((y) => !(futureLike(x) && futureLike(y)) && y.mean !== x.mean);
const tenseGen = {
  name: (items, rng) => {
    const x = items[Math.floor(rng() * items.length)];
    const labels = [...new Set(items.map((y) => y.label))];
    const opts = shuffle([x.label, ...shuffle(labels.filter((l) => l !== x.label), rng).slice(0, 3)], rng);
    return { kind: 'whichTense', obj: 'name', show: x.text, options: opts, answer: opts.indexOf(x.label) };
  },
  build: (items, rng) => {
    const pool = items.filter((x) => x.form === 0 && meaningSiblings(items, x).length >= 1);
    const x = pool[Math.floor(rng() * pool.length)];
    const opts = shuffle([x.text, ...shuffle(meaningSiblings(items, x), rng).slice(0, 3).map((y) => y.text)], rng);
    return { kind: 'pickSentence', obj: 'build', show: x.mean, options: opts, answer: opts.indexOf(x.text) };
  },
  listen: (items, rng) => {
    const pool = items.filter((x) => getDrillAudio(x.key)?.url && siblings(items, x).length >= 1);
    const x = pool[Math.floor(rng() * pool.length)];
    const opts = shuffle([x.text, ...shuffle(siblings(items, x), rng).slice(0, 3).map((y) => y.text)], rng);
    return { kind: 'listenWord', obj: 'listen', audio: getDrillAudio(x.key).url, speak: x.text, options: opts, answer: opts.indexOf(x.text) };
  }
};
const tenseQs = (sq, native, obj, n, rng, lang = 'en') => {
  const items = tenseItems(sq, native, lang);
  return Array.from({ length: n }, () => tenseGen[obj](items, rng));
};

// ---------- 一般课（第 1 格、寒暄、单词、代词、自我介绍）：按目标出题 ----------
const lessonObjQs = (board, index, obj, n, native, rng) => {
  const sq = board.squares[index];
  if (obj === 'case') return caseQs(board.squares[index].caseNouns || [], lessonWords(board, index, native), n, rng);
  if (obj === 'conj') return conjQs(CONJUGATORS[board.lang], lessonWords(board, index, native).filter((w) => CONJUGATORS[board.lang].canConjugate(w.word)), n, rng);
  if (sq.type === 'sentences' && ((sq.ladder || []).includes(obj) || obj === 'lines')) return ladderObjQs(board, index, obj, n, native, rng);
  const group = lessonWords(board, index, native).filter((w) => w.obj === obj);
  if (group.length) return shuffle(group, rng).slice(0, n).map((w, i) => vocabQ(w, group, rng, i));
  return shuffle((sq.quiz || []).filter((q) => q.obj === obj), rng)
    .slice(0, n)
    .map((q) => conceptQ(q, native, rng, board.lang));
};
const isLesson = (sq) => !!sq.objectives && sq.type !== 'skeleton';

// ---------- 德语名词格变化题：给名词和格，选出带冠词的正确形式（第三、四格多出一些） ----------
const CASE_ORDER = [2, 1, 3, 2, 1, 0];
const caseQs = (nouns, words, n, rng) =>
  shuffle(nouns, rng)
    .slice(0, n)
    .map((w, k) => {
      let c = CASE_ORDER[(k + Math.floor(rng() * CASE_ORDER.length)) % CASE_ORDER.length];
      let definite = k % 3 !== 2;
      // 第一格带定冠词就是题目里的词本身，太简单：改成不定冠词；阴性名词第四格也一样，改考第三格
      if (c === 0) definite = false;
      if (definite && c === 1 && parseNoun(w)?.g === 'f') c = 2;
      const right = decline(w, c, definite);
      const opts = shuffle([right, ...shuffle(distractors(w, c, definite), rng).slice(0, 3)], rng);
      const noun = String(w).replace(/\s*\(.*?\)/g, '');
      const gloss = words.find((x) => x.word === w)?.gloss || '';
      return { kind: 'case', obj: 'case', show: noun, prompt: `「${noun}」${gloss ? `（${gloss}）` : ''}用${CASES[c].name}（${CASES[c].hint}），${definite ? '带定冠词' : '带不定冠词'}怎么说？`, options: opts, answer: opts.indexOf(right) };
    });

// ---------- 西语动词变位题：给原形和人称，选出现在时 / 过去时的正确形式 ----------
const conjQs = ({ conjugate, PERSONS, TENSES }, verbs, n, rng) =>
  shuffle(verbs, rng)
    .slice(0, n)
    .map((w, k) => {
      const tense = k % 2 === 0 ? 'pres' : 'pret';
      const p = Math.floor(rng() * PERSONS.length);
      const right = conjugate(w.word, tense, p);
      const other = tense === 'pres' ? 'pret' : 'pres';
      // 干扰项：同一时态的其他人称 + 同一人称的另一个时态
      const pool = [...new Set([conjugate(w.word, other, p), ...shuffle(PERSONS.map((_, i) => i).filter((i) => i !== p), rng).map((i) => conjugate(w.word, tense, i))])].filter((x) => x && x !== right);
      const opts = shuffle([right, ...pool.slice(0, 3)], rng);
      const verb = String(w.word).replace(/\s*\(.*?\)/g, '');
      return { kind: 'conj', obj: 'conj', show: verb, prompt: `「${verb}」（${w.gloss}）用「${PERSONS[p]}」，${TENSES[tense]}怎么说？`, options: opts, answer: opts.indexOf(right) };
    });

// ---------- 常用句子格：用句子阶梯（400 句）里的几课出题 ----------
// 题目文字：日语加整句的假名读音（〔漢字|かな〕），母语意思从阶梯数据里取
const ladderRuby = (s) => alignRuby(s.ja, s.kana);
// 主题格自己的句子（sq.lines：{ ja, kana, zh, en, es, audio }），目标 id 是 'lines'
const lineItems = (sq, native) =>
  (sq.lines || []).map((s, i) => ({ key: `${sq.id || 'line'}_${i}`, obj: 'lines', text: s.en ?? s.es ?? s.pt ?? s.de ?? alignRuby(s.ja, s.kana), plain: s.en ?? s.es ?? s.pt ?? s.de ?? s.ja, mean: s[native] || s.zh, audio: s.audio || null }));
export const ladderItems = (sq, native, lang = 'ja') => [...lineItems(sq, native), ...ladderOnly(sq, native, lang)];
const ladderOnly = (sq, native, lang = 'ja') =>
  (sq.ladder || []).flatMap((id) => {
    const lesson = LADDER_LESSONS.find((l) => l.id === id);
    return (lesson?.sentences || []).map((s) => ({
      key: s.key,
      obj: id,
      text: lang === 'ja' ? ladderRuby(s) : s[lang],
      plain: s[lang],
      mean: s[native] || s.zh,
      audio: getLadderAudio(s.key, lang)?.url || null
    }));
  });
const ladderQ = (x, pool, rng, i) => {
  const means = pool.map((y) => y.mean);
  const kind = ['sentenceMeaning', 'listenSentence', 'pickSentence'][i % 3];
  if (kind === 'sentenceMeaning') return { kind, obj: x.obj, show: x.text, showAudio: x.audio, ...pickOptions(x.mean, means, 4, rng) };
  if (kind === 'listenSentence') return { kind, obj: x.obj, audio: x.audio, speak: x.plain, ...pickOptions(x.mean, means, 4, rng) };
  return { kind, obj: x.obj, show: x.mean, answerAudio: x.audio, ...pickOptions(x.text, pool.map((y) => y.text), 4, rng) };
};
const ladderObjQs = (board, index, obj, n, native, rng) => {
  const all = ladderItems(board.squares[index], native, board.lang);
  const mine = all.filter((x) => x.obj === obj);
  return shuffle(mine, rng)
    .slice(0, n)
    .map((x, i) => ladderQ(x, all, rng, i + Math.floor(rng() * 3)));
};

/** 讲完一张卡后的当场小练（2 题，只练这张卡讲的内容） */
export const cardCheckQuestions = (board, index, cardIdx, native, rng) => {
  const sq = board.squares[index];
  const card = sq.cards?.[cardIdx];
  if (sq.type === 'skeleton') return card?.obj ? [0, 1].map((i) => skelObjQ(sq, card.obj, native, rng, i)) : [];
  if (sq.type === 'tense') return card?.obj ? tenseQs(sq, native, card.obj, 2, rng, board.lang) : [];
  if (isLesson(sq)) return card?.obj ? lessonObjQs(board, index, card.obj, 2, native, rng) : [];
  if (sq.type === 'kana') {
    const { all, fresh } = learnedKana(board, index);
    const pool = fresh.length >= 4 ? fresh : all;
    return shuffle(fresh, rng).slice(0, 2).map((ch, i) => (i === 0 ? qListenKana(ch, pool, rng) : qPairKana(ch, pool, rng)));
  }
  return [];
};

// 假名题（假名课、检查站、毕业考共用）
const kanaQs = (focus, all, counts, rng) => {
  const pool = all.filter((c) => kanaAudio(c));
  const pick = (n) => shuffle(focus.filter((c) => kanaAudio(c)), rng).slice(0, n);
  return [...pick(counts.listen).map((ch) => qListenKana(ch, pool, rng)), ...pick(counts.read).map((ch) => qKanaRomaji(ch, pool, rng)), ...pick(counts.pair).map((ch) => qPairKana(ch, pool, rng))];
};
const wordQs = (words, n, rng) =>
  shuffle(words, rng)
    .slice(0, n)
    .map((w, i) => (i % 2 === 0 ? qListenWord(w, words, rng) : qWordMeaning(w, words, rng)));
// 到第 index 格为止的骨架课
const skeletonSquares = (board, from, to) => board.squares.map((sq, i) => ({ sq, i })).filter(({ sq, i }) => sq.type === 'skeleton' && i >= from && i <= to);

/** 练习（不计分）：题型和考试一样，范围也一样 */
export const practiceQuestions = (board, index, native, rng) => {
  const sq = board.squares[index];
  if (sq.type === 'skeleton') return skelObjIds(sq).flatMap((o) => [0, 1].map((i) => skelObjQ(sq, o, native, rng, i)));
  if (isLesson(sq)) return shuffle(sq.objectives.flatMap((o) => lessonObjQs(board, index, o.id, 2, native, rng)), rng).slice(0, 8);
  if (sq.type === 'checkpoint' && sq.scope) return shuffle(examQuestions(board, index, native, rng), rng).slice(0, 8);
  if (sq.type === 'tense') return shuffle(['name', 'build', 'listen'].flatMap((o) => tenseQs(sq, native, o, 3, rng, board.lang)), rng);
  if (sq.type === 'final') return shuffle(examQuestions(board, index, native, rng), rng).slice(0, 10);
  const { all, fresh } = learnedKana(board, index);
  const focus = sq.type === 'kana' ? fresh : all;
  const words = sq.type === 'kana' ? lessonWords(board, index, native) : taughtWords(board, index, native);
  return [...kanaQs(focus, all, { listen: 2, read: 2, pair: 2 }, rng), ...wordQs(words, 2, rng)];
};

/** 考试：按目标出题，每条目标固定题数，只考教过的 */
export const examQuestions = (board, index, native, rng) => {
  const sq = board.squares[index];
  if (sq.type === 'skeleton') {
    const per = { parts: 3, build: 4, pron: 3, answer: 2, forms: 3, expand: 3 };
    return shuffle(skelObjIds(sq).flatMap((o) => Array.from({ length: per[o] }, (_, i) => skelObjQ(sq, o, native, rng, i))), rng);
  }
  if (isLesson(sq)) {
    const per = sq.perObjective || (sq.groups ? 4 : 2);
    return shuffle(sq.objectives.flatMap((o) => lessonObjQs(board, index, o.id, per, native, rng)), rng);
  }
  if (sq.type === 'tense') {
    const per = sq.perObjective || 3;
    return shuffle(['name', 'build', 'listen'].flatMap((o) => tenseQs(sq, native, o, per, rng, board.lang)), rng);
  }
  if (sq.type === 'checkpoint' && sq.scope === 'words') {
    // 单词检查站：只考指定范围（from 之后）各课的单词，一共 15 题
    const words = taughtWords(board, index, native, true, sq.from || 0).filter((w) => !w.word.startsWith('/'));
    return wordQs(words, sq.quizSize || 15, rng).map((q) => ({ ...q, obj: 'words' }));
  }
  if (sq.type === 'checkpoint' && sq.scope === 'skeleton') {
    // 名词句检查站：从前面的每一格骨架课里各抽几题，一共 15 题
    const list = skeletonSquares(board, sq.from ?? 0, index);
    const qs = list.flatMap(({ sq: s }) => shuffle(skelObjIds(s), rng).flatMap((o, i) => [skelObjQ(s, o, native, rng, i)]));
    return shuffle(qs, rng).slice(0, 15).map((q) => ({ ...q, obj: 'skel' }));
  }
  if (sq.type === 'final' && !board.squares.some((x) => x.type === 'kana')) {
    // 没有假名的棋盘（英语）：单词 5 题 + 骨架句 10 题 + 时态 5 题 = 20 题
    const words = taughtWords(board, index, native, true).filter((w) => !w.word.startsWith('/'));
    const skel = skeletonSquares(board, 0, index).flatMap(({ sq: s }) => skelObjIds(s).map((o, i) => skelObjQ(s, o, native, rng, i)));
    const tenseSq = board.squares.filter((x) => x.type === 'tense').pop();
    const tq = tenseSq ? ['name', 'build', 'listen', 'build', 'name'].map((o) => tenseQs(tenseSq, native, o, 1, rng, board.lang)[0]) : [];
    return shuffle(
      [
        ...wordQs(words, 5, rng).map((q) => ({ ...q, obj: 'words' })),
        ...shuffle(skel, rng)
          .slice(0, tq.length ? 10 : 15)
          .map((q) => ({ ...q, obj: 'skel' })),
        ...tq.map((q) => ({ ...q, obj: 'tense' }))
      ],
      rng
    );
  }
  if (sq.type === 'final') {
    // 毕业考：假名 7 题 + 单词 4 题 + 骨架句 9 题 = 20 题
    const { all } = learnedKana(board, index);
    const words = taughtWords(board, index, native, true);
    const skel = skeletonSquares(board, 0, index).flatMap(({ sq: s }) => skelObjIds(s).map((o, i) => skelObjQ(s, o, native, rng, i)));
    return shuffle(
      [
        ...kanaQs(all, all, { listen: 3, read: 2, pair: 2 }, rng).map((q) => ({ ...q, obj: 'kana' })),
        ...wordQs(words, 4, rng).map((q) => ({ ...q, obj: 'words' })),
        ...shuffle(skel, rng)
          .slice(0, 9)
          .map((q) => ({ ...q, obj: 'skel' }))
      ],
      rng
    );
  }
  const { all, fresh } = learnedKana(board, index);
  const isCheck = sq.type === 'checkpoint';
  const counts = isCheck ? { listen: 5, read: 4, pair: 3, words: 3 } : { listen: 3, read: 3, pair: 2, words: 2 };
  const words = isCheck ? taughtWords(board, index, native) : lessonWords(board, index, native);
  return shuffle([...kanaQs(isCheck ? all : fresh, all, counts, rng), ...wordQs(words, counts.words, rng)], rng);
};

// ---------- 章节复习：一个区（章）学完后，把各格的题放在一起再做一遍，答错过的题优先 ----------
export const zoneSquares = (board, zone) => board.squares.map((sq, i) => ({ sq, i })).filter(({ sq, i }) => i + 1 >= zone.from && i + 1 <= zone.to && sq.type !== 'coming');
export const chapterQuestions = (board, zone, native, rng, wrongList = [], n = 20) => {
  const idx = zoneSquares(board, zone).map(({ i }) => i);
  const wrong = shuffle(
    wrongList.filter((w) => idx.includes(w.sq)).map((w) => ({ ...w.q, sq: w.sq, again: true })),
    rng
  ).slice(0, Math.ceil(n / 2));
  const per = Math.max(2, Math.ceil((n - wrong.length) / Math.max(1, idx.length)));
  const fresh = idx.flatMap((i) => shuffle(practiceQuestions(board, i, native, rng), rng).slice(0, per).map((q) => ({ ...q, sq: i })));
  return shuffle([...wrong, ...shuffle(fresh, rng).slice(0, n - wrong.length)], rng);
};
/** 记一道错题（同一道题只记一次，最多留 80 道） */
export const qKey = (q) => `${q.kind}|${q.show || q.speak || q.prompt || ''}|${q.options[q.answer]}`;
// ---------- 一格之内不重复、由易到难（board.v2 的棋盘） ----------
// 一次学习（讲解小测 → 练习 → 考试）共用一个 session：已经出过的题不再出，同一个句子 / 单词尽量不再出现；
// 上一次学这一格时出过的题（seen）也尽量避开，重做、回看时换一批。题池实在不够时才允许重复。
const showKey = (q) => String(q.show || q.speak || q.audio || '');
// 题型难度：认 → 选意思 → 选句子 / 换人称 → 回答 / 说出形式 → 扩句
const KIND_RANK = {
  listenSentence: 2,
  listenKana: 1, kanaRomaji: 1, pairToKata: 1, pairToHira: 1, listenSound: 1, listenWord: 1, wordMeaning: 1, pickReading: 1, concept: 1,
  whichRole: 2, sentenceMeaning: 2, whichTense: 2,
  pickSentence: 3, pronSwap: 3,
  answerYes: 4, answerNo: 4, whichForm: 4,
  expand: 5
};
export const kindRank = (q) => KIND_RANK[q.kind] || 3;
export const newSession = (seen = []) => ({ keys: new Set(), shows: new Set(), sents: new Set(), seen: new Set(seen) });
// 题里出现的目标语言句子（题面、正确选项）：去掉振假名标记后比较；太短的（假名、单词）不算句子
const plainText = (x) => String(x || '').replace(/〔([^|〕]+)\|[^〕]+〕/g, '$1').trim();
const isSentence = (x) => {
  const s = plainText(x);
  return /[\u3040-\u30ff\u4e00-\u9fff]/.test(s) ? s.length >= 5 : s.split(/\s+/).length >= 3;
};
export const sentencesOf = (q) => {
  const right = Array.isArray(q.options) ? q.options[typeof q.answer === 'number' ? q.answer : q.options.indexOf(q.answer)] : null;
  return [q.show, q.speak, typeof right === 'string' ? right : null].filter((x) => typeof x === 'string' && isSentence(x)).map(plainText);
};
/** 把一个句子记进本次学习（换词造句里造过的句子，练和考就不再出） */
export const markSentence = (session, text) => session?.sents.add(plainText(text));
/**
 * 从 make() 生成的题里挑出不重复的：保持原来每个目标的题数，重复的题换成同目标的新题。
 * make：每次调用生成一组题（会多调几次来凑备选）。easyFirst：按难度从易到难排。
 */
export const freshQuestions = (session, make, { easyFirst = true, stage = new Set() } = {}) => {
  const target = make();
  const pool = [...target];
  for (let k = 0; k < 12; k++) pool.push(...make());
  // 同一个句子在这一格的讲、练、考里只出现一次：骨架相同，换别的词
  const cost = (q) =>
    sentencesOf(q).filter((s) => session.sents.has(s)).length * 600 +
    (session.keys.has(qKey(q)) ? 1000 : 0) +
    (stage.has(qKey(q)) ? 1000 : 0) +
    (showKey(q) && stage.has(`s:${showKey(q)}`) ? 300 : 0) +
    (showKey(q) && session.shows.has(showKey(q)) ? 40 : 0) +
    (session.seen.has(qKey(q)) ? 120 : 0);
  const used = new Set();
  const out = target.map((t) => {
    let best = null;
    let bestCost = Infinity;
    pool.forEach((q, i) => {
      if (used.has(i) || q.obj !== t.obj) return;
      const c = cost(q) + (q.kind === t.kind ? 0 : 5);
      if (c < bestCost) {
        best = i;
        bestCost = c;
      }
    });
    const q = best === null ? t : pool[best];
    if (best !== null) used.add(best);
    session.keys.add(qKey(q));
    sentencesOf(q).forEach((s) => session.sents.add(s));
    stage.add(qKey(q));
    if (showKey(q)) {
      session.shows.add(showKey(q));
      stage.add(`s:${showKey(q)}`);
    }
    return q;
  });
  return easyFirst ? out.map((q, i) => [q, i]).sort((a, b) => kindRank(a[0]) - kindRank(b[0]) || a[1] - b[1]).map((x) => x[0]) : out;
};

// ---------- 错题本 ----------
// 每道错题：{ sq: 格子, q: 题目, picked: 当时选的选项文字, n: 错了几次, last: 最近答错的日期, streak: 之后连续答对几次 }
// 连续答对 MASTER_STREAK 次就移到「已掌握」：{ sq, q, date }。错题最多存 WRONG_MAX 道，已掌握最多 MASTERED_MAX 道。
export const MASTER_STREAK = 2;
const WRONG_MAX = 200;
const MASTERED_MAX = 100;
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const addWrong = (list = [], sq, q, pickedIdx = null) => {
  const old = list.find((w) => qKey(w.q) === qKey(q));
  const picked = pickedIdx !== null && pickedIdx !== undefined ? q.options[pickedIdx] : old?.picked;
  const entry = { sq, q, picked, n: (old?.n || 1) + (old ? 1 : 0), last: today(), streak: 0 };
  return [entry, ...list.filter((w) => qKey(w.q) !== qKey(q))].slice(0, WRONG_MAX);
};
export const removeWrong = (list = [], q) => list.filter((w) => qKey(w.q) !== qKey(q));
/**
 * 答题结果记进错题本，返回新的 { wrong, mastered }。
 * key：错题本里那道题的 qKey（练「同类新题」时，答的是新题，算在原来那道错题上）。
 */
export const recordAnswer = (bs, sq, q, ok, pickedIdx = null, key = null) => {
  const wrong = bs.wrong || [];
  const mastered = bs.mastered || [];
  const k = key || qKey(q);
  const hit = wrong.find((w) => qKey(w.q) === k);
  if (!ok) {
    const list = addWrong(wrong, hit ? hit.sq : sq, hit ? hit.q : q);
    // 记下选了什么（选项文字）；答错的是「同类新题」时不改原题的记录
    if (!q.variant && pickedIdx !== null && pickedIdx !== undefined) list[0] = { ...list[0], picked: q.options[pickedIdx] };
    return { wrong: list, mastered: mastered.filter((m) => qKey(m.q) !== k) };
  }
  if (!hit) return { wrong, mastered };
  const streak = (hit.streak || 0) + 1;
  if (streak >= MASTER_STREAK) {
    return { wrong: wrong.filter((w) => w !== hit), mastered: [{ sq: hit.sq, q: hit.q, date: today() }, ...mastered.filter((m) => qKey(m.q) !== k)].slice(0, MASTERED_MAX) };
  }
  return { wrong: wrong.map((w) => (w === hit ? { ...w, streak } : w)), mastered };
};

// 骨架课的「同类新题」：同一格、同一种题型、换了词的另一道题（找不到就返回 null）
export const variantQuestion = (board, w, native, rng) => {
  const sq = board.squares[w.sq];
  if (!sq || !['skeleton', 'checkpoint', 'tense', 'final'].includes(sq.type)) return null;
  const k = qKey(w.q);
  for (let tries = 0; tries < 6; tries++) {
    const pool = [...examQuestions(board, w.sq, native, rng), ...practiceQuestions(board, w.sq, native, rng)];
    const same = pool.filter((x) => x.kind === w.q.kind && x.obj === w.q.obj && qKey(x) !== k);
    if (same.length) return same[Math.floor(rng() * same.length)];
  }
  return null;
};

// 只练错题：每道错题出一次，选项重新打乱；已经答对过一次的骨架题换成同类新题
export const mistakeQuestions = (board, list, native, rng) =>
  shuffle(list, rng).map((w) => {
    const v = (w.streak || 0) >= 1 ? variantQuestion(board, w, native, rng) : null;
    const base = v || w.q;
    const order = shuffle(base.options.map((_, i) => i), rng);
    return { ...base, options: order.map((i) => base.options[i]), answer: order.indexOf(base.answer), sq: w.sq, ref: qKey(w.q), variant: Boolean(v) };
  });

export const passMark = (total, rate = 0.8) => Math.ceil(total * rate - 1e-9);

// ---------- 进度 ----------
// study.boards[boardId] = { pos: 当前格（0 开始）, passed: {格: 最好成绩}, review: 当前格是否为复习版, history: [...] }
/**
 * 棋盘改版后搬进度：board.migrate 是「旧第几格 → 新第几格」（从 1 数）。
 * 过关记录、错题、已掌握、最近出过的题都搬到新位置；中途进度清掉；当前位置放到第一个还没过关的格子。
 */
export const migrateBoard = (b, board) => {
  const map = board.migrate || {};
  const to = (i) => (map[Number(i) + 1] ? map[Number(i) + 1] - 1 : null);
  const hasProgress = Object.keys(b.passed || {}).length > 0 || (b.pos || 0) > 0 || (b.wrong || []).length > 0;
  if (!hasProgress) return { ...b, v: board.version };
  const passed = {};
  Object.entries(b.passed || {}).forEach(([i, score]) => {
    const n = to(i);
    if (n !== null) passed[n] = score;
  });
  const moveSq = (list) => (list || []).map((w) => ({ ...w, sq: to(w.sq) })).filter((w) => w.sq !== null);
  const seen = {};
  Object.entries(b.seen || {}).forEach(([i, keys]) => {
    const n = to(i);
    if (n !== null) seen[n] = keys;
  });
  let pos = 0;
  while (pos < board.squares.length && passed[pos]) pos += 1;
  return { ...b, v: board.version, pos, review: false, passed, wrong: moveSq(b.wrong), mastered: moveSq(b.mastered), seen, resume: null };
};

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
      return { word: x.w, kana: x.kana, gloss, audioUrl: getWordAudioUrl(x.w, 'ja', x.kana) };
    });
};
