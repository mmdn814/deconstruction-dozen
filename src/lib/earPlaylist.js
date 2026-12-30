// 磨耳朵电台：把各步骤的内容按学习顺序串成一个连播列表
import { LANGUAGE_CONFIG, IPA_AUDIO_MAP, getIpaAudioUrl, getWordAudioUrl } from './core.js';
import { zeroToOneDataByLang } from '../data/zeroToOne.js';
import { sentencesByLang } from '../data/sentences.js';
import { drillsFor, coreFor, localizeData, wordGlossesFor } from '../i18n/content.js';
import { getDrillAudio } from '../data/drillAudio.js';
import { LADDER_LESSONS, getLadderAudio } from '../data/ladder/index.js';
import { WORD_THEMES } from '../data/wordThemes.js';
import { localized, getNative, translate } from '../i18n/index.js';

const wordFiles = import.meta.glob('../data/words/*/*.txt', { query: '?raw', import: 'default', eager: true });

// 第二项是界面文字的键（见 src/i18n/zh.js）
export const EAR_SOURCES = [
  ['pron', 'ear.src.pron'],
  ['words', 'ear.src.words'],
  ['core', 'ear.src.core'],
  ['drills', 'ear.src.drills'],
  ['ladder', 'ear.src.ladder']
];

export const EAR_WORD_THEMES = WORD_THEMES.filter((t) => wordFiles[`../data/words/en/${t.id}.txt`]);

const pronItems = (lang, native) => {
  const cats = localizeData(zeroToOneDataByLang, 'zeroToOne', native)[lang]?.phoneticCategories || [];
  const speechLang = LANGUAGE_CONFIG[lang].speechLang;
  return cats.flatMap((cat) =>
    cat.items.map((c, idx) => {
      const primary = c.char.split('/')[0].replace(/（.*?）|\(.*?\)/g, '').trim();
      const cleanKey = c.char.replace(/\s*[(（].*$/, '').replace(/\s*(清|浊).*$/, '').trim();
      const slashKey = `/${cleanKey.replace(/^\/+|\/+$/g, '')}/`;
      const enFile = IPA_AUDIO_MAP[c.char] || IPA_AUDIO_MAP[cleanKey] || IPA_AUDIO_MAP[slashKey];
      return {
        id: `ear-pron-${cat.id}-${idx}`,
        type: 'phoneme',
        text: c.sound || primary,
        displayText: c.char,
        cn: c.sample ? translate(native, 'zero.example', { w: `${c.sample}${c.sampleCn ? ` (${c.sampleCn})` : ''}` }) : '',
        audioUrl: lang === 'en' ? (enFile ? getIpaAudioUrl(enFile) : null) : `/audio/phonemes/${lang}/${cat.id}_${idx}.mp3`,
        speechLang
      };
    })
  );
};

const wordItems = (lang, themeId, native) => {
  const ids = themeId === 'all' ? EAR_WORD_THEMES.map((t) => t.id) : [themeId];
  const speechLang = LANGUAGE_CONFIG[lang].speechLang;
  return ids.flatMap((tid) => {
    const raw = wordFiles[`../data/words/${lang}/${tid}.txt`] || '';
    const gloss = wordGlossesFor(native, lang, tid);
    return String(raw)
      .split('\n')
      .filter(Boolean)
      .map((line, i) => {
        const [word, reading, zh] = line.split('|');
        const clean = word.replace(/\s*[(（].*?[)）]\s*/g, '').trim();
        return {
          id: `ear-word-${tid}-${i}`,
          type: 'word',
          text: lang === 'ja' && reading ? reading : clean,
          displayText: word,
          cn: gloss ? gloss(word, i) : native === 'zh' ? zh || '' : '',
          audioUrl: getWordAudioUrl(clean, lang, lang === 'ja' ? reading : ''),
          speechLang
        };
      })
      .filter((item) => item.audioUrl);
  });
};

const coreItems = (lang, native) => {
  const speechLang = LANGUAGE_CONFIG[lang].speechLang;
  return (sentencesByLang[lang] || []).map((s) => ({
    id: `ear-core-${s.id}`,
    type: 'sentence',
    text: lang === 'ja' ? s.en.join('') : s.en.join(' '),
    cn: coreFor(s, lang, native).cn,
    audioUrl: `/audio/core/${lang}/core_${s.id}.mp3`,
    speechLang
  }));
};

const drillItems = (lang, native) => {
  const speechLang = LANGUAGE_CONFIG[lang].speechLang;
  return (sentencesByLang[lang] || []).flatMap((s) => {
    const d = drillsFor(lang, s.id, native);
    const rows = [...d.tenses.flatMap((g) => g.rows), ...d.expand];
    return rows.map((r) => ({
      id: `ear-drill-${r.key}`,
      type: 'sentence',
      text: r.text,
      cn: localized(r.zh, native),
      audioUrl: getDrillAudio(r.key)?.url,
      speechLang
    }));
  });
};

const ladderItems = (lang, from, to, native) => {
  const speechLang = LANGUAGE_CONFIG[lang].speechLang;
  return LADDER_LESSONS.slice(from, to + 1).flatMap((l) =>
    l.sentences.map((s) => ({
      id: `ear-ladder-${s.key}`,
      type: 'sentence',
      text: s[lang],
      cn: s[native] ?? s.zh,
      audioUrl: getLadderAudio(s.key, lang)?.url,
      speechLang
    }))
  );
};

/**
 * @param {{ lang: string, sources: string[], wordTheme: string, ladderFrom: number, ladderTo: number, repeat: number, withZh: boolean, native: string }} opts
 */
export const buildEarPlaylist = ({ lang, native = 'zh', sources, wordTheme = 'greet', ladderFrom = 0, ladderTo = 4, repeat = 1, withZh = false }) => {
  const groups = {
    pron: () => pronItems(lang, native),
    words: () => wordItems(lang, wordTheme, native),
    core: () => coreItems(lang, native),
    drills: () => drillItems(lang, native),
    ladder: () => ladderItems(lang, ladderFrom, ladderTo, native)
  };
  const base = EAR_SOURCES.filter(([id]) => sources.includes(id)).flatMap(([id]) => groups[id]());
  const out = [];
  base.forEach((item) => {
    for (let r = 0; r < repeat; r += 1) out.push({ ...item, id: `${item.id}#${r}` });
    if (withZh && item.cn && item.type !== 'phoneme') {
      // 加读一遍学习者母语的释义
      out.push({ id: `${item.id}#zh`, type: 'sentence', text: item.cn, cn: item.cn, speechLang: getNative(native).speechLang, isGloss: true, gapMs: 500 });
    }
  });
  return out;
};
