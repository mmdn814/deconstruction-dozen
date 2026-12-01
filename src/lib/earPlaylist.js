// 磨耳朵电台：把各步骤的内容按学习顺序串成一个连播列表
import { LANGUAGE_CONFIG, IPA_AUDIO_MAP, getIpaAudioUrl, getWordAudioUrl } from './core.js';
import { zeroToOneDataByLang } from '../data/zeroToOne.js';
import { sentencesByLang } from '../data/sentences.js';
import { flattenDrills } from '../data/drills.js';
import { getDrillAudio } from '../data/drillAudio.js';
import { LADDER_LESSONS, getLadderAudio } from '../data/ladder/index.js';
import { WORD_THEMES } from '../data/wordThemes.js';

const wordFiles = import.meta.glob('../data/words/*/*.txt', { query: '?raw', import: 'default', eager: true });

export const EAR_SOURCES = [
  ['pron', '🗣️ 发音（全景发音表）'],
  ['words', '🧱 单词（按主题）'],
  ['core', '🔑 12 金句'],
  ['drills', '⏱ 金句变时态 + 扩句'],
  ['ladder', '🪜 常用句子（按课）']
];

export const EAR_WORD_THEMES = WORD_THEMES.filter((t) => wordFiles[`../data/words/en/${t.id}.txt`]);

const pronItems = (lang) => {
  const cats = zeroToOneDataByLang[lang]?.phoneticCategories || [];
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
        cn: c.sample ? `例：${c.sample}${c.sampleCn ? `（${c.sampleCn}）` : ''}` : '',
        audioUrl: lang === 'en' ? (enFile ? getIpaAudioUrl(enFile) : null) : `/audio/phonemes/${lang}/${cat.id}_${idx}.mp3`,
        speechLang
      };
    })
  );
};

const wordItems = (lang, themeId) => {
  const ids = themeId === 'all' ? EAR_WORD_THEMES.map((t) => t.id) : [themeId];
  const speechLang = LANGUAGE_CONFIG[lang].speechLang;
  return ids.flatMap((tid) => {
    const raw = wordFiles[`../data/words/${lang}/${tid}.txt`] || '';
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
          cn: zh || '',
          audioUrl: getWordAudioUrl(clean, lang),
          speechLang
        };
      });
  });
};

const coreItems = (lang) => {
  const speechLang = LANGUAGE_CONFIG[lang].speechLang;
  return (sentencesByLang[lang] || []).map((s) => ({
    id: `ear-core-${s.id}`,
    type: 'sentence',
    text: lang === 'ja' ? s.en.join('') : s.en.join(' '),
    cn: s.nat.join(''),
    audioUrl: `/audio/core/${lang}/core_${s.id}.mp3`,
    speechLang
  }));
};

const drillItems = (lang) => {
  const speechLang = LANGUAGE_CONFIG[lang].speechLang;
  return (sentencesByLang[lang] || []).flatMap((s) => {
    const d = flattenDrills(lang, s.id);
    const rows = [...d.tenses.flatMap((g) => g.rows), ...d.expand];
    return rows.map((r) => ({
      id: `ear-drill-${r.key}`,
      type: 'sentence',
      text: r.text,
      cn: r.zh,
      audioUrl: getDrillAudio(r.key)?.url,
      speechLang
    }));
  });
};

const ladderItems = (lang, from, to) => {
  const speechLang = LANGUAGE_CONFIG[lang].speechLang;
  return LADDER_LESSONS.slice(from, to + 1).flatMap((l) =>
    l.sentences.map((s) => ({
      id: `ear-ladder-${s.key}`,
      type: 'sentence',
      text: s[lang],
      cn: s.zh,
      audioUrl: getLadderAudio(s.key, lang)?.url,
      speechLang
    }))
  );
};

/**
 * @param {{ lang: string, sources: string[], wordTheme: string, ladderFrom: number, ladderTo: number, repeat: number, withZh: boolean }} opts
 */
export const buildEarPlaylist = ({ lang, sources, wordTheme = 'greet', ladderFrom = 0, ladderTo = 4, repeat = 1, withZh = false }) => {
  const groups = {
    pron: () => pronItems(lang),
    words: () => wordItems(lang, wordTheme),
    core: () => coreItems(lang),
    drills: () => drillItems(lang),
    ladder: () => ladderItems(lang, ladderFrom, ladderTo)
  };
  const base = EAR_SOURCES.filter(([id]) => sources.includes(id)).flatMap(([id]) => groups[id]());
  const out = [];
  base.forEach((item) => {
    for (let r = 0; r < repeat; r += 1) out.push({ ...item, id: `${item.id}#${r}` });
    if (withZh && item.cn && item.type !== 'phoneme') {
      out.push({ id: `${item.id}#zh`, type: 'sentence', text: item.cn, cn: item.cn, speechLang: 'zh-CN', gapMs: 500 });
    }
  });
  return out;
};
