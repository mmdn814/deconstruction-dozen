// 每日学习：学习计划、间隔复习（FSRS）、连续天数、每日挑战、日历提醒、备份。
// 所有数据只存在本机浏览器（localStorage 的 dd_study_v1），不需要账号和服务器。
import { fsrs, createEmptyCard, Rating, TypeConvert, generatorParameters } from 'ts-fsrs';
import { loadFromStorage, saveToStorage, getWordAudioUrl, STORAGE_KEYS, KANA_AUDIO_MAP } from './core.js';
import { kanaToRomaji } from './readingAid.js';
import { zeroToOneDataByLang } from '../data/zeroToOne.js';
import { parseWordFile, WORD_THEMES } from '../data/wordThemes.js';
import { LADDER_LESSONS, getLadderAudio } from '../data/ladder/index.js';
import { localizeData, wordGlossesFor } from '../i18n/content.js';

export const STUDY_KEY = 'dd_study_v1';

// ---------- 日期（按本机时区） ----------
export const dateKey = (d = new Date()) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};
const parseDateKey = (k) => {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const startOfToday = (now = new Date()) => new Date(now.getFullYear(), now.getMonth(), now.getDate());
// ISO 周（周一开始），用来算每周一张请假卡
const weekKey = (d) => {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return `${t.getUTCFullYear()}-W${Math.ceil(((t - yearStart) / 86400000 + 1) / 7)}`;
};

// ---------- 存储 ----------
const emptyLang = () => ({ day: 0, wordPtr: 0, sentPtr: 0, cards: {}, postcards: [] });
export const DEFAULT_STUDY = {
  settings: { minutes: 10, remindAt: '20:00', timer: false, onboarded: false },
  checkins: {},
  langs: {},
  challenges: {}
};
export const loadStudy = () => {
  const s = loadFromStorage(STUDY_KEY, null);
  if (!s) return structuredClone(DEFAULT_STUDY);
  return { ...structuredClone(DEFAULT_STUDY), ...s, settings: { ...DEFAULT_STUDY.settings, ...(s.settings || {}) } };
};
export const saveStudy = (s) => saveToStorage(STUDY_KEY, s);
export const langState = (study, lang) => study.langs[lang] || emptyLang();

// ---------- 每天的量（按「每天几分钟」） ----------
export const PLAN_SIZES = {
  5: { words: 5, sentences: 2, reviewCap: 10, gameRounds: 3 },
  10: { words: 8, sentences: 4, reviewCap: 20, gameRounds: 5 },
  20: { words: 14, sentences: 6, reviewCap: 40, gameRounds: 8 }
};
export const planSize = (minutes) => PLAN_SIZES[minutes] || PLAN_SIZES[10];

// ---------- 学习内容（单词、句子）的顺序与查找 ----------
const wordFiles = import.meta.glob('../data/words/*/*.txt', { query: '?raw', import: 'default', eager: true });
const seqCache = {};

/** 单词顺序：先第 0 关的 36 个核心词，再按主题舱顺序 */
export const wordSeq = (lang) => {
  if (seqCache[lang]) return seqCache[lang];
  const lego = zeroToOneDataByLang[lang]?.legoWords || {};
  const core = [...(lego.verbs || []), ...(lego.nouns || []), ...(lego.modifiers || [])].map((_, i) => `w:core:${i}`);
  const themed = WORD_THEMES.flatMap((t) => {
    const raw = wordFiles[`../data/words/${lang}/${t.id}.txt`];
    return raw ? parseWordFile(raw).map((_, i) => `w:${t.id}:${i}`) : [];
  });
  seqCache[lang] = [...core, ...themed];
  return seqCache[lang];
};
/** 句子顺序：常用句子 40 课，按课排 */
export const sentSeq = () => LADDER_LESSONS.flatMap((l) => l.sentences.map((s) => `s:${s.key}`));
const sentByKey = Object.fromEntries(LADDER_LESSONS.flatMap((l) => l.sentences.map((s) => [s.key, { ...s, lesson: l }])));

const cleanWord = (w) => String(w || '').replace(/\s*[(（].*?[)）]\s*/g, '').trim();

/** 根据 id 取出要显示的内容：文字、读音、母语释义、音频 */
export const resolveItem = (id, lang, native) => {
  const [kind, a, b] = id.split(':');
  if (kind === 'w') {
    const i = Number(b);
    if (a === 'core') {
      const z = localizeData(zeroToOneDataByLang, 'zeroToOne', native)[lang]?.legoWords || {};
      const list = [...(z.verbs || []), ...(z.nouns || []), ...(z.modifiers || [])];
      const x = list[i];
      if (!x) return null;
      const w = cleanWord(x.w);
      return { id, kind: 'word', text: w, kana: '', gloss: x.cn || '', speak: w, audioUrl: getWordAudioUrl(w, lang) };
    }
    const raw = wordFiles[`../data/words/${lang}/${a}.txt`];
    const x = raw ? parseWordFile(raw)[i] : null;
    if (!x) return null;
    let gloss = x.cn;
    if (native !== 'zh') {
      const g = wordGlossesFor(native, lang, a);
      gloss = g ? g(x.w, i) : '';
    }
    const w = cleanWord(x.w);
    const kana = lang === 'ja' ? x.r : '';
    return { id, kind: 'word', text: w, kana, gloss, speak: lang === 'ja' && x.r ? x.r : w, audioUrl: getWordAudioUrl(w, lang, x.r) };
  }
  if (kind === 'k') {
    // 假名卡（飞行棋里学过的假名）
    const romaji = a === 'を' ? 'o' : a === 'ん' ? 'n' : kanaToRomaji(a) || a;
    return { id, kind: 'word', text: a, kana: '', gloss: romaji, speak: a, audioUrl: KANA_AUDIO_MAP[a] || null };
  }
  if (kind === 's') {
    const s = sentByKey[a];
    if (!s) return null;
    return {
      id,
      kind: 'sentence',
      text: s[lang],
      kana: lang === 'ja' ? s.kana : '',
      gloss: s[native] ?? s.zh,
      speak: s[lang],
      audioUrl: getLadderAudio(s.key, lang)?.url || null
    };
  }
  return null;
};

// ---------- 间隔复习（FSRS） ----------
const scheduler = fsrs(generatorParameters({ enable_short_term: false, enable_fuzz: true }));
export const GRADES = { again: Rating.Again, hard: Rating.Hard, good: Rating.Good };

/** 给一张卡打分，返回新的卡（可直接存进 localStorage） */
export const gradeCard = (stored, grade, now = new Date()) => {
  const card = stored ? TypeConvert.card(stored) : createEmptyCard(now);
  return scheduler.next(card, now, grade).card;
};
/** 今天该复习的卡：到期了，而且不是今天才学的 */
export const dueIds = (cards, now = new Date()) => {
  const today = startOfToday(now).getTime();
  return Object.entries(cards)
    .filter(([, c]) => new Date(c.due).getTime() <= now.getTime() && new Date(c.last_review || 0).getTime() < today)
    .sort((x, y) => new Date(x[1].due) - new Date(y[1].due))
    .map(([id]) => id);
};
/** 最近学过的卡（保底模式没有到期卡时用） */
export const recentIds = (cards, n) =>
  Object.entries(cards)
    .sort((x, y) => new Date(y[1].last_review || 0) - new Date(x[1].last_review || 0))
    .slice(0, n)
    .map(([id]) => id);

// ---------- 今天的计划 ----------
export const buildPlan = (study, lang, now = new Date()) => {
  const ls = langState(study, lang);
  const size = planSize(study.settings.minutes);
  const review = dueIds(ls.cards, now).slice(0, size.reviewCap);
  const words = wordSeq(lang).slice(ls.wordPtr, ls.wordPtr + size.words);
  const sentences = sentSeq().slice(ls.sentPtr, ls.sentPtr + size.sentences);
  return {
    day: ls.day + 1,
    review,
    words,
    sentences,
    coreId: (ls.day % 12) + 1,
    game: ls.day % 2 === 0 ? 'listen' : 'builder',
    gameRounds: size.gameRounds
  };
};

// ---------- 打卡与连续天数 ----------
/** 连续天数：从今天往前数；今天还没学不算断。每周有一张请假卡，可以补上一天。 */
export const computeStreak = (checkins, now = new Date()) => {
  const has = (d) => Boolean(checkins[dateKey(d)]);
  let d = startOfToday(now);
  if (!has(d)) d = addDays(d, -1);
  const usedLeave = new Set();
  let streak = 0;
  let leavesUsed = 0;
  for (let guard = 0; guard < 3660; guard += 1) {
    if (has(d)) {
      streak += 1;
    } else {
      const wk = weekKey(d);
      const prev = addDays(d, -1);
      // 只补「前一天学了」的单独一天，并且这一周还没用过请假卡
      if (!usedLeave.has(wk) && has(prev) && streak > 0) {
        usedLeave.add(wk);
        leavesUsed += 1;
      } else break;
    }
    d = addDays(d, -1);
  }
  const leaveLeftThisWeek = !usedLeave.has(weekKey(startOfToday(now)));
  return { streak, leavesUsed, leaveLeftThisWeek };
};

export const totalDays = (checkins) => Object.keys(checkins).length;

// ---------- 每日挑战（同一天、同一门语言，所有人题目一样） ----------
const hashString = (s) => {
  let h = 1779033703 ^ s.length;
  for (let i = 0; i < s.length; i += 1) {
    h = Math.imul(h ^ s.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
};
export const seededRng = (seed) => {
  let a = typeof seed === 'number' ? seed : hashString(String(seed));
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
export const shuffle = (arr, rng = Math.random) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const challengeKey = (lang, now = new Date()) => `${dateKey(now)}:${lang}`;
export const SITE_URL = 'https://mmdn814.github.io/deconstruction-dozen/';

// ---------- 日历提醒（.ics，每天重复） ----------
const icsEscape = (s) => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
export const buildIcs = ({ time = '20:00', title, description, url = SITE_URL }) => {
  const [hh, mm] = time.split(':').map((x) => String(Number(x) || 0).padStart(2, '0'));
  const start = new Date();
  const day = `${start.getFullYear()}${String(start.getMonth() + 1).padStart(2, '0')}${String(start.getDate()).padStart(2, '0')}`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Deconstruction Dozen//Daily study//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:daily-study-${Date.now()}@deconstruction-dozen`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${day}T${hh}${mm}00`,
    'DURATION:PT15M',
    'RRULE:FREQ=DAILY',
    `SUMMARY:${icsEscape(title)}`,
    `DESCRIPTION:${icsEscape(`${description}\n${url}`)}`,
    `URL:${url}`,
    'BEGIN:VALARM',
    'TRIGGER:PT0M',
    'ACTION:DISPLAY',
    `DESCRIPTION:${icsEscape(title)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
};

export const downloadFile = (name, content, type) => {
  const blob = new Blob([content], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
};

// ---------- 备份：导出 / 导入本机的学习记录（不含 API Key） ----------
const SECRET_KEYS = new Set([STORAGE_KEYS.API_KEY]);
export const exportBackup = () => {
  const data = {};
  for (let i = 0; i < localStorage.length; i += 1) {
    const k = localStorage.key(i);
    if (k && k.startsWith('dd_') && !SECRET_KEYS.has(k)) data[k] = localStorage.getItem(k);
  }
  return JSON.stringify({ app: 'deconstruction-dozen', version: 1, exportedAt: new Date().toISOString(), data }, null, 2);
};
export const importBackup = (text) => {
  const parsed = JSON.parse(text);
  if (parsed?.app !== 'deconstruction-dozen' || typeof parsed.data !== 'object') throw new Error('not a backup');
  Object.entries(parsed.data).forEach(([k, v]) => {
    if (k.startsWith('dd_') && !SECRET_KEYS.has(k) && typeof v === 'string') localStorage.setItem(k, v);
  });
};
