// 多母语框架：界面文字按「学习者的母语」显示，内容（释义、讲解）也按母语选取。
//
// - 界面文字：t('key', { 变量 })，文字放在 ./<母语>.js。缺的键回退到中文。
// - 内容字段：可以是字符串（= 中文），也可以是 { zh, en, ja, es } 对象，用 localized() 取当前母语的版本。
// - 新增一种母语：复制 zh.js 翻译成新文件，在 MESSAGES 里登记，再把 NATIVE_LANGS 里对应项的 ready 改成 true。
import { createContext, useContext } from 'react';
import zh from './zh.js';
import en from './en.js';

const MESSAGES = { zh, en };

export const NATIVE_LANGS = [
  { code: 'zh', name: '中文', speechLang: 'zh-CN', aiName: '简体中文', ready: true },
  { code: 'en', name: 'English', speechLang: 'en-US', aiName: 'English', ready: true },
  { code: 'ja', name: '日本語', speechLang: 'ja-JP', aiName: '日本語', ready: false },
  { code: 'es', name: 'Español', speechLang: 'es-ES', aiName: 'español', ready: false }
];

export const getNative = (code) => NATIVE_LANGS.find((n) => n.code === code) || NATIVE_LANGS[0];

export const translate = (native, key, vars) => {
  const raw = MESSAGES[native]?.[key] ?? MESSAGES.zh[key] ?? key;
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
  native: 'zh',
  setNative: () => {},
  t: (key, vars) => translate('zh', key, vars)
});

export const useI18n = () => useContext(I18nContext);
