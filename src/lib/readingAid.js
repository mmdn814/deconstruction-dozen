// 注音：把一句话拆成一个一个词，并给每个词配上「看不懂也能读出来」的提示。
// - 日语：分词，汉字词上方标假名，每个词下方标罗马音（助词 は/へ/を 读作 wa/e/o）
// - 英语：每个词下方标音标（和发音步骤学的音标一致）
// - 西语：每个词拆音节，标出重读音节
import { createContext, useContext } from 'react';
import { splitMora } from './kana.js';
import { syllabifyEsWord, syllabifyPtWord, syllabifyDeWord } from './spell.js';
import enIpaExtra from '../data/enIpaExtra.json';

export const ReadingAidContext = createContext({ show: true, setShow: () => {} });
export const useReadingAid = () => useContext(ReadingAidContext);

// ---------- 英语音标词典：3000 词表 + 补充表 ----------
const enWordFiles = import.meta.glob('../data/words/en/*.txt', { query: '?raw', import: 'default', eager: true });
const EN_IPA = (() => {
  const map = {};
  Object.values(enWordFiles).forEach((raw) => {
    String(raw)
      .split('\n')
      .forEach((line) => {
        const [word, ipa] = line.split('|');
        if (!word || !ipa) return;
        const key = word.replace(/\s*\(.*?\)\s*/g, '').trim().toLowerCase();
        const clean = ipa.replace(/[/[\]]/g, '').split(',')[0].trim();
        if (key && clean && !map[key]) map[key] = clean;
      });
  });
  Object.entries(enIpaExtra).forEach(([k, v]) => {
    map[k] = v;
  });
  return map;
})();

const EN_PUNCT = /^[^A-Za-z']+|[^A-Za-z']+$/g;

const enTokens = (text) =>
  String(text)
    .replace(/’/g, "'")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => {
      const key = w.replace(EN_PUNCT, '').toLowerCase();
      return { w, aid: EN_IPA[key] ? `/${EN_IPA[key]}/` : '' };
    });

// ---------- 西语：音节 + 重音 ----------
const esTokens = (text, syllabify = syllabifyEsWord) =>
  String(text)
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => {
      const core = w.replace(/[¿?¡!.,;:"«»()]/g, '');
      if (!core) return { w, syl: [] };
      const { syllables, stress } = syllabify(core);
      return { w, syl: syllables, stress: syllables.length > 1 ? stress : -1 };
    });

// ---------- 日语：罗马音 ----------
const toHira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

export const kanaToRomaji = (kana, { particle = false } = {}) => {
  const k = toHira(String(kana || '').trim());
  if (!k) return '';
  if (particle) {
    if (k === 'は') return 'wa';
    if (k === 'へ') return 'e';
    if (k === 'を') return 'o';
  }
  const mora = splitMora(k);
  if (!mora.length) return '';
  let out = '';
  let geminate = false;
  let prevN = false;
  mora.forEach((m) => {
    if (m.note === '停一拍') {
      geminate = true;
      return;
    }
    if (m.note === '拉长') {
      const v = out.match(/[aeiou]$/);
      out += v ? v[0] : '';
      return;
    }
    let r = m.r;
    if (geminate) {
      r = (r.startsWith('ch') ? 't' : r[0]) + r;
      geminate = false;
    }
    // ん 后面接元音或 y 时加撇号，避免误读：きんえん → kin'en
    if (prevN && /^[aeiouy]/.test(r)) out += "'";
    prevN = m.k === 'ん' || m.k === 'ン';
    out += r;
  });
  return out;
};

const KANJI = /[㐀-鿿々〆ヶ]/;
const PUNCT_JA = /^[\s、。，．・！？!?「」『』（）()…〜~]+$/;
const PARTICLES = new Set(['は', 'へ', 'を']);

// 独立成词的助词（前后要空开）；其余平假名碎片都并回前一个词（动词、形容词的词尾）
const STANDALONE = new Set(['は', 'が', 'を', 'に', 'で', 'と', 'の', 'へ', 'も', 'か', 'ね', 'よ', 'から', 'まで', 'より', 'や', 'には', 'では', 'とは', 'にも', 'でも']);
const SPLIT_SUFFIX = ['ください', 'でした', 'です'];
const JOIN = [['で', 'した'], ['で', 'しょう'], ['くだ', 'さい']];
const HIRA_ONLY = /^[ぁ-ゖー]+$/;
const ROMA_EXCEPTIONS = { こんにちは: 'konnichiwa', こんばんは: 'konbanwa' };

const segmentJa = (text) => {
  if (typeof Intl === 'undefined' || !Intl.Segmenter) return [text];
  const seg = new Intl.Segmenter('ja', { granularity: 'word' });
  const raw = [...seg.segment(text)].map((s) => s.segment).filter((s) => s.trim());
  // 1) 「時に」「何と」这类“汉字 + 助词”被切在一起的，拆开
  const pre = [];
  raw.forEach((t) => {
    const m = t.match(/^([㐀-鿿々]+)([にとでをはがのへも])$/);
    if (m) pre.push(m[1], m[2]);
    else pre.push(t);
  });
  // 2) 固定组合先拼回去：で + した → でした
  const joined = [];
  for (let i = 0; i < pre.length; i += 1) {
    const pair = JOIN.find(([x, y]) => pre[i] === x && pre[i + 1] === y);
    if (pair) {
      joined.push(pair[0] + pair[1]);
      i += 1;
    } else joined.push(pre[i]);
  }
  // 3) 把词尾碎片并回前一个词：あ + げ + ます → あげます，赤 + か + っ + た → 赤かった
  //    看起来像助词、但后面紧跟促音「っ」的（赤か|った、曲が|って），也是词尾
  const units = [];
  joined.forEach((t, i) => {
    const prev = units[units.length - 1];
    const next = joined[i + 1] || '';
    const tailLike = !STANDALONE.has(t) || next.startsWith('っ');
    const attach =
      prev &&
      HIRA_ONLY.test(t) &&
      tailLike &&
      !PUNCT_JA.test(prev) &&
      !STANDALONE.has(prev) &&
      !SPLIT_SUFFIX.includes(t);
    if (attach) units[units.length - 1] = prev + t;
    else units.push(t);
  });
  // 4) です / でした / ください / 句尾的か 单独成词：赤いです → 赤い です，ありますか → あります か
  const out = [];
  units.forEach((u) => {
    if (u.length > 2 && /すか$/.test(u)) {
      out.push(u.slice(0, -1), 'か');
      return;
    }
    const suf = SPLIT_SUFFIX.find((x) => u.endsWith(x) && u !== x);
    if (suf) out.push(u.slice(0, -suf.length), suf);
    else out.push(u);
  });
  // 再处理一次 です か 拆出来后前面又剩 です 的情况（例：赤いですか）
  const final = [];
  out.forEach((u) => {
    const suf = SPLIT_SUFFIX.find((x) => u.endsWith(x) && u !== x);
    if (suf) final.push(u.slice(0, -suf.length), suf);
    else final.push(u);
  });
  return final;
};

// 把分好的词和整句假名读音对齐，得到每个词自己的读音。
// 汉字词的读音长度未知，所以要回溯：彼女の → かのじょ|の，而不是 か|の
const alignJa = (tokens, reading) => {
  const R = toHira(String(reading || '').replace(/\s/g, ''));
  const solve = (ti, p, pending) => {
    if (ti === tokens.length) {
      if (!pending.length) return p === R.length ? [] : null;
      return p < R.length ? [{ w: pending.join(''), r: R.slice(p) }] : null;
    }
    const tok = tokens[ti];
    if (KANJI.test(tok)) return solve(ti + 1, p, [...pending, tok]);
    const lit = toHira(tok);
    if (PUNCT_JA.test(tok)) {
      if (pending.length) {
        const idx = R.indexOf(lit, p + 1);
        const end = idx < 0 ? R.length : idx;
        const rest = solve(ti + 1, idx < 0 ? end : end + lit.length, []);
        return rest ? [{ w: pending.join(''), r: R.slice(p, end) }, { w: tok, r: '' }, ...rest] : null;
      }
      const skip = R.startsWith(lit, p) ? lit.length : 0;
      const rest = solve(ti + 1, p + skip, []);
      return rest ? [{ w: tok, r: '' }, ...rest] : null;
    }
    if (!pending.length) {
      if (!R.startsWith(lit, p)) return null;
      const rest = solve(ti + 1, p + lit.length, []);
      return rest ? [{ w: tok, r: '' }, ...rest] : null;
    }
    // 每个汉字至少读一个假名：彼女 至少两个假名，所以不会被切成「か」
    const minLen = [...pending.join('')].filter((c) => KANJI.test(c)).length || 1;
    for (let idx = R.indexOf(lit, p + minLen); idx >= 0; idx = R.indexOf(lit, idx + 1)) {
      const rest = solve(ti + 1, idx + lit.length, []);
      if (rest) return [{ w: pending.join(''), r: R.slice(p, idx) }, { w: tok, r: '' }, ...rest];
    }
    return null;
  };
  return solve(0, 0, []);
};

const romajiOf = (word, reading, first) => {
  const h = toHira(reading);
  if (ROMA_EXCEPTIONS[h]) return ROMA_EXCEPTIONS[h];
  if (!first && STANDALONE.has(word) && word.length > 1 && word.endsWith('は')) {
    return kanaToRomaji(h.slice(0, -1)) + 'wa';
  }
  return kanaToRomaji(h, { particle: !first && PARTICLES.has(word) });
};

const jaTokens = (text, kana) => {
  const t = String(text || '');
  // 已经用空格分好词的（如看图场景里的假名句子），直接按空格拆
  const tokens = /\s/.test(t.trim()) ? t.split(/\s+/).filter(Boolean) : segmentJa(t);
  const aligned = kana ? alignJa(tokens, kana) : tokens.map((w) => ({ w, r: '' }));
  if (!aligned) {
    // 对不齐时退回整句：原文 + 整句读音
    return [{ w: t, r: kana || '', roma: kanaToRomaji(kana) }];
  }
  return aligned.map((u, i) => {
    if (PUNCT_JA.test(u.w)) return { w: u.w, punct: true };
    const reading = u.r || u.w;
    return {
      w: u.w,
      r: u.r && toHira(u.r) !== toHira(u.w) ? u.r : '',
      roma: romajiOf(u.w, reading, i === 0)
    };
  });
};

/**
 * @returns {{ w: string, r?: string, roma?: string, aid?: string, syl?: string[], stress?: number, punct?: boolean }[]}
 */
export const tokenizeForReading = (text, lang, kana) => {
  if (!text) return [];
  if (lang === 'ja') return jaTokens(text, kana);
  if (lang === 'es') return esTokens(text);
  if (lang === 'pt') return esTokens(text, syllabifyPtWord);
  if (lang === 'de') return esTokens(text, syllabifyDeWord);
  return enTokens(text);
};
