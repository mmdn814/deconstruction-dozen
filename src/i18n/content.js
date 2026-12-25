// 母语内容包：按学习者母语替换内容里的释义和讲解。
//
// 原始数据（src/data/*）是中文母语版。其他母语的内容放在 src/locales/<母语>/content/，结构和原始数据一样，
// 只写需要替换的字段：数组按位置对应，对象按键对应，其余字段保持原样（null = 沿用底稿）。
import { flattenDrills, TENSE_LABELS, EXPAND_NOTE } from '../data/drills.js';
import { LOCALES } from './index.js';

const PACKS = Object.fromEntries(Object.entries(LOCALES).map(([code, m]) => [code, m.content || {}]));

/** 把 overlay 合并进 base，返回新对象；base 不会被修改。 */
export const applyOverlay = (base, overlay) => {
  if (overlay === undefined || overlay === null) return base;
  if (Array.isArray(overlay)) {
    if (!Array.isArray(base)) return overlay;
    return base.map((item, i) => applyOverlay(item, overlay[i]));
  }
  if (typeof overlay === 'object' && base && typeof base === 'object' && !Array.isArray(base)) {
    const out = { ...base };
    Object.keys(overlay).forEach((k) => {
      out[k] = applyOverlay(base[k], overlay[k]);
    });
    return out;
  }
  return overlay;
};

/** 取某份数据在当前母语下的版本，例如 localizeData(zeroToOneDataByLang, 'zeroToOne', native) */
export const localizeData = (base, packKey, native) => {
  if (!native || native === 'zh') return base;
  return applyOverlay(base, PACKS[native]?.[packKey]);
};

export const getPack = (native, packKey) => (native && native !== 'zh' ? PACKS[native]?.[packKey] : undefined);

// ---------- 具体内容的取法 ----------

/** 变时态 / 扩句：返回和 flattenDrills 一样的结构，释义、标签、提示换成学习者母语 */
export const drillsFor = (lang, id, native) => {
  const base = flattenDrills(lang, id);
  const pack = getPack(native, 'drills');
  const own = pack?.[lang]?.[id];
  if (!own) return { ...base, expandNote: EXPAND_NOTE[lang] };
  const labels = pack.labels?.[lang] || {};
  const formName = (f, i) => pack.customForms?.[f] || pack.forms?.[i] || f;
  return {
    note: own.note ?? base.note,
    expandNote: pack.expandNote?.[lang] ?? EXPAND_NOTE[lang],
    tenses: base.tenses.map((g, gi) => ({
      ...g,
      label: labels[g.tense] || TENSE_LABELS[lang][g.tense] || g.label,
      rows: g.rows.map((r, ri) => ({ ...r, form: formName(r.form, ri), zh: own.t?.[gi]?.[ri] ?? r.zh }))
    })),
    expand: base.expand.map((r, i) => ({ ...r, label: own.x?.[i]?.[0] ?? r.label, zh: own.x?.[i]?.[1] ?? r.zh }))
  };
};

/** 12 金句：按母语替换逐字直译、意译、连线、易错点 */
export const coreFor = (item, lang, native) => {
  const own = getPack(native, 'sentences')?.core?.[lang]?.[item.id];
  return own ? { ...item, ...own } : { ...item, cn: item.cn || item.nat.join('') };
};

/** 悬停释义词典 */
export const wordDictFor = (dict, native) => {
  const own = getPack(native, 'sentences')?.wordDict;
  if (!own) return dict;
  const out = { ...dict };
  Object.entries(own).forEach(([k, v]) => {
    out[k] = { ...dict[k], ...v };
  });
  return out;
};

export const scenarioBatchesFor = (batches, native) => getPack(native, 'sentences')?.scenarioBatches || batches;
/** 常用句子每课的葡语提示：中文写在 src/data/ladder/pt.json，其他母语在 content/pt.js 的 ladderNotes */
export const ladderNotePt = (lesson, native) => (native === 'zh' ? lesson.notePt : getPack(native, 'ladderPt')?.[lesson.id]) || lesson.notePt;
export const legoHintsFor = (lang, native) => getPack(native, 'sentences')?.legoHints?.[lang];
export const personasFor = (list, lang, native) => applyOverlay(list, getPack(native, 'personas')?.[lang]);

/** 单词主题名 */
export const themeNameFor = (theme, targetLang, native) => {
  if (!theme) return '';
  const own = getPack(native, 'themes')?.[theme.id];
  const t = own || theme;
  return (targetLang !== 'ja' && t.alt) || t.name || '';
};

// 单词释义：src/locales/<母语>/glosses/<要学的语言>/<主题>.txt，每行 `词|释义`，顺序和词表一致
const glossFiles = import.meta.glob('../locales/*/glosses/*/*.txt', { query: '?raw', import: 'default', eager: true });
const glossCache = {};
export const wordGlossesFor = (native, lang, themeId) => {
  if (!native || native === 'zh') return null;
  const key = `${native}/${lang}/${themeId}`;
  if (glossCache[key] !== undefined) return glossCache[key];
  const raw = glossFiles[`../locales/${native}/glosses/${lang}/${themeId}.txt`];
  if (!raw) return (glossCache[key] = null);
  const rows = String(raw).split('\n').filter(Boolean).map((l) => {
    const i = l.indexOf('|');
    return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
  });
  const byWord = new Map(rows.map(([w, g]) => [w, g]));
  // 先按行号对齐（同一个词出现两次时意思可能不同），对不上再按词查
  const lookup = (word, index) => (rows[index]?.[0] === word ? rows[index][1] : byWord.get(word) || '');
  glossCache[key] = lookup;
  return lookup;
};
