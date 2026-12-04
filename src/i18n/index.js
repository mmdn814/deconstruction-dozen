// 多母语框架：界面文字、释义和讲解都按「学习者的母语」显示。
//
// 每种母语是 src/locales/<代码>/ 下的一个文件夹，放进去就会被自动发现，不用在别处登记：
//   index.js   meta（名字、朗读语言、给 AI 的语言名）+ ui + content
//   ui.js      界面文字，键和 src/locales/zh/ui.js 一一对应；缺的键回退到中文
//   content/   讲解内容包（见 src/i18n/content.js）
//   glosses/<要学的语言>/<主题>.txt   单词释义
// 中文是底稿：中文讲解直接写在 src/data/ 里，其他母语用内容包覆盖。
import { createContext, useContext } from 'react';

const modules = import.meta.glob('../locales/*/index.js', { import: 'default', eager: true });

export const LOCALES = Object.fromEntries(Object.values(modules).map((m) => [m.meta.code, m]));

/** 可选的母语列表，按 meta.order 排序 */
export const NATIVE_LANGS = Object.values(LOCALES)
  .map((m) => m.meta)
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export const DEFAULT_NATIVE = 'zh';

export const getNative = (code) => LOCALES[code]?.meta || LOCALES[DEFAULT_NATIVE].meta;

export const translate = (native, key, vars) => {
  const raw = LOCALES[native]?.ui?.[key] ?? LOCALES[DEFAULT_NATIVE].ui[key] ?? key;
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (m, name) => (vars[name] !== undefined ? String(vars[name]) : m));
};

/** 取内容字段在当前母语下的版本：字符串视为中文；对象按母语取，缺了回退中文。 */
export const localized = (value, native) => {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value;
  return value[native] ?? value.zh ?? '';
};

export const I18nContext = createContext({
  native: DEFAULT_NATIVE,
  setNative: () => {},
  t: (key, vars) => translate(DEFAULT_NATIVE, key, vars)
});

export const useI18n = () => useContext(I18nContext);
