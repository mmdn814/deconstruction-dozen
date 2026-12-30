import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useI18n, getNative } from '../i18n/index.js';
import { localizeData, wordGlossesFor, themeNameFor } from '../i18n/content.js';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Layers,
  Headphones,
  Mic,
  Pause,
  Volume2
} from 'lucide-react';
import {
  LANGUAGE_CONFIG,
  speakText,
  speakWord,
  playPurePhoneme,
  stopAllAudio,
  playSpell,
  playSlowWord,
  getWordAudioUrl,
  callGemini,
  loadFromStorage,
  saveToStorage,
  STORAGE_KEYS,
  scrollIntoViewComfortably
} from '../lib/core.js';
import { zeroToOneDataByLang } from '../data/zeroToOne.js';
import { WORD_THEMES, CORE_THEME_ID, parseWordFile } from '../data/wordThemes.js';
import { splitMora, moraSpeakUnits } from '../lib/kana.js';
import { splitEnSyllables, splitEsSyllables } from '../lib/spell.js';
import wordIndex from '../data/words/index.json';
import { useContinuousPlayer } from '../hooks/useContinuousPlayer.js';
import { ContinuousPlayerBar } from './ContinuousPlayerBar.jsx';

// 每个主题舱是一个独立的小文件，点开才加载，首页不受 3000 词拖累
const wordFiles = import.meta.glob('../data/words/*/*.txt', { query: '?raw', import: 'default', eager: true });

const READ_KEY = 'dd_words_read_v1';
const EXTRA_KEY = 'dd_words_extra_v1';
const PAGE_SIZE = 12;

const wordId = (item) => (item.r && item.r !== item.w ? `${item.w}|${item.r}` : item.w);
const cleanWord = (w) => String(w || '').split('(')[0].split('（')[0].trim();

export const TabWords = ({ targetLang }) => {
  const { t: tr, native } = useI18n();
  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;
  const counts = wordIndex[targetLang] || {};
  const builtInTotal = Object.values(counts).reduce((a, b) => a + b, 0);

  const [themeId, setThemeId] = useState(CORE_THEME_ID);
  const [showAllThemes, setShowAllThemes] = useState(false);
  const [page, setPage] = useState(0);
  const [readMap, setReadMap] = useState(() => loadFromStorage(READ_KEY, {}));
  const [extraMap, setExtraMap] = useState(() => loadFromStorage(EXTRA_KEY, {}));
  const [aiState, setAiState] = useState({ loading: false, error: '' });

  useEffect(() => saveToStorage(READ_KEY, readMap), [readMap]);
  useEffect(() => saveToStorage(EXTRA_KEY, extraMap), [extraMap]);

  useEffect(() => {
    setThemeId(CORE_THEME_ID);
    setPage(0);
  }, [targetLang]);

  useEffect(() => {
    setPage(0);
    setAiState({ loading: false, error: '' });
  }, [targetLang, themeId]);

  const coreWords = useMemo(() => {
    const z = localizeData(zeroToOneDataByLang, 'zeroToOne', native);
    const lego = (z[targetLang] || z.en).legoWords || {};
    return [...(lego.verbs || []), ...(lego.nouns || []), ...(lego.modifiers || [])].map((x) => ({
      w: x.w,
      r: x.pron,
      cn: x.cn
    }));
  }, [targetLang, native]);

  // 词表自带中文释义；其他母语从 src/locales/<母语>/glosses/ 取，缺的留空（不显示中文）
  const getThemeWords = useCallback((tid) => {
    if (tid === CORE_THEME_ID) return coreWords;
    const raw = wordFiles[`../data/words/${targetLang}/${tid}.txt`];
    const list = raw ? parseWordFile(raw) : [];
    if (native === 'zh') return list;
    const gloss = wordGlossesFor(native, targetLang, tid);
    return list.map((x, i) => ({ ...x, cn: gloss ? gloss(x.w, i) : '' }));
  }, [targetLang, coreWords, native]);

  // AI 加的词按「母语 + 语言」分开存，释义语言才对得上
  const extraKey = native === 'zh' ? targetLang : `${native}-${targetLang}`;

  const readOfLang = readMap[targetLang] || {};
  const extras = (extraMap[extraKey] || {})[themeId] || [];
  const isCore = themeId === CORE_THEME_ID;
  const builtIn = getThemeWords(themeId);
  const words = [...builtIn, ...extras];
  const pageCount = Math.max(1, Math.ceil(words.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount - 1);
  const pageWords = words.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);
  const totalRead = Object.keys(readOfLang).length;
  const themeRead = words.filter((x) => readOfLang[wordId(x)]).length;
  const theme = WORD_THEMES.find((t) => t.id === themeId);

  const themeName = (t) => themeNameFor(t, targetLang, native);

  const markRead = (item) => {
    if (!readOfLang[wordId(item)]) {
      setReadMap((prev) => ({ ...prev, [targetLang]: { ...(prev[targetLang] || {}), [wordId(item)]: 1 } }));
    }
  };

  const player = useContinuousPlayer();

  // 全量 3000 词贯通播放列表（涵盖核心词砖 + 全主题舱）
  const full3000Playlist = useMemo(() => {
    const list = [];
    // 1. 核心词砖
    coreWords.forEach((w, idx) => {
      const clean = cleanWord(w.w);
      list.push({
        id: wordId(w),
        themeId: CORE_THEME_ID,
        themeTitle: tr('words.coreShort'),
        pageIndex: Math.floor(idx / PAGE_SIZE),
        type: 'word',
        text: clean,
        displayText: w.w,
        subText: w.r,
        cn: w.cn,
        audioUrl: getWordAudioUrl(clean, targetLang, w.r),
        speechLang: langConfig.speechLang,
        rawItem: w
      });
    });

    // 2. 依次加入各个主题舱全部词汇
    WORD_THEMES.forEach((t) => {
      const themeWordList = getThemeWords(t.id);
      const extraList = (extraMap[extraKey] || {})[t.id] || [];
      const combined = [...themeWordList, ...extraList];
      combined.forEach((w, idx) => {
        const clean = cleanWord(w.w);
        list.push({
          id: wordId(w),
          themeId: t.id,
          themeTitle: `${t.emoji} ${themeName(t)}`,
          pageIndex: Math.floor(idx / PAGE_SIZE),
          type: 'word',
          text: clean,
          displayText: w.w,
          subText: w.r,
          cn: w.cn,
          audioUrl: getWordAudioUrl(clean, targetLang, w.r),
          speechLang: langConfig.speechLang,
          rawItem: w
        });
      });
    });

    return list.filter((item) => item.audioUrl);
  }, [coreWords, targetLang, langConfig.speechLang, getThemeWords, extraMap, extraKey, tr]);

  useEffect(() => {
    if (player.isPlaying && player.currentItem) {
      if (player.currentItem.themeId && player.currentItem.themeId !== themeId) {
        setThemeId(player.currentItem.themeId);
      }
      if (player.currentItem.pageIndex !== undefined && player.currentItem.pageIndex !== page) {
        setPage(player.currentItem.pageIndex);
      }
      if (player.currentItem.rawItem) {
        markRead(player.currentItem.rawItem);
      }
      requestAnimationFrame(() => {
        const el = document.getElementById(`word-${player.currentItem.id}`);
        if (el) {
          scrollIntoViewComfortably(el);
        }
      });
    }
  }, [player.currentItem, player.isPlaying]);

  useEffect(() => {
    player.stop();
  }, [targetLang]);

  const handleAutoPlayWords = (targetMode) => {
    const startIdx = Math.max(0, full3000Playlist.findIndex((item) => item.themeId === themeId && item.pageIndex >= safePage));
    player.startOrToggle(full3000Playlist, startIdx, targetMode);
  };

  const handleCard = (item) => {
    const wordText = cleanWord(item.w);
    speakWord(wordText, 1.0, 1.0, null, langConfig.speechLang);
    markRead(item);
  };

  // 拼读过程：日语拆成一拍一拍，英语拆成一个个音素，西语拆成音节。
  // 每个单位：k 显示的字，r 下面的小字，note 不能单独发音的说明，hot 重读，step 逐个朗读时怎么读
  const unitsOf = (item) => {
    if (targetLang === 'ja') {
      const fromReading = splitMora(item.r);
      const mora = fromReading.length ? fromReading : splitMora(cleanWord(item.w));
      const steps = moraSpeakUnits(mora);
      let si = 0;
      return mora.map((m) => {
        const step = m.note === '拉长' ? null : steps[si++] || null;
        return { k: m.k, r: m.note ? tr(`mora.${m.note}`) : m.r, note: m.note, step };
      });
    }
    // 英语、西语、葡语按音节拆（英语显示音标音节）。冠词也算一个音节，因为录音里有它；
    // seg 是这个音节在录音切点里的序号，拼读时直接放录音的那一段
    let seg = 0;
    const withSeg = (u) => (u.gap ? u : { ...u, seg: seg++, step: { text: u.k } });
    if (targetLang === 'en') return splitEnSyllables(item.r).map(withSeg);
    if (['es', 'pt', 'de'].includes(targetLang)) return splitEsSyllables(cleanWord(item.w), targetLang).map(withSeg);
    return [];
  };

  // 拼读：分音节录音的停顿位置（src/data/spellCuts.json，用到时才加载）
  const [spellCuts, setSpellCuts] = useState(null);
  useEffect(() => {
    if (['en', 'es', 'pt', 'de'].includes(targetLang) && !spellCuts) import('../data/spellCuts.json').then((m) => setSpellCuts(m.default));
  }, [targetLang, spellCuts]);
  const [spelling, setSpelling] = useState(null); // { id, idx }：拼读时正在读的音节，-1 是整词
  // 这个词的拼读录音：{ wordUrl, spellUrl, cuts }。单音节词没有分音节录音，只放整词
  const spellClipFor = (item, units) => {
    const wordUrl = getWordAudioUrl(cleanWord(item.w), targetLang, item.r);
    if (!wordUrl || !spellCuts) return null;
    const file = decodeURIComponent(wordUrl.split('/').pop());
    const cuts = spellCuts[targetLang]?.[file];
    const n = units.filter((u) => !u.gap).length;
    if (!cuts || cuts.length - 1 !== n) return n > 1 ? null : { wordUrl, spellUrl: null, cuts: null };
    // 英语：切点在整词录音上，拼读时整词放慢读（见 playSlowWord）
    if (targetLang === 'en') return { wordUrl, slow: true, cuts };
    return { wordUrl, spellUrl: `/audio/spell/${targetLang}/${encodeURIComponent(file)}`, cuts };
  };

  const playStep = (step, onEnd, fast = false) => {
    if (!step) return onEnd && onEnd();
    if (step.pause) return setTimeout(() => onEnd && onEnd(), fast ? 150 : 260);
    if (step.phoneme) {
      playPurePhoneme(
        step.phoneme[0],
        step.phoneme[1],
        langConfig.speechLang,
        () => {
          // 每个真实音素放完后，留出 120ms 的呼吸间隔，保证韵律清晰自然
          setTimeout(() => onEnd && onEnd(), fast ? 120 : 180);
        },
        fast
      );
      return;
    }
    // 西班牙语或日语音节拼读
    const rate = fast ? 1.0 : 0.88;
    return speakText(
      step.text,
      rate,
      1.0,
      () => {
        setTimeout(() => onEnd && onEnd(), fast ? 90 : 150);
      },
      langConfig.speechLang
    );
  };

  // 拼读：逐个读音素或音节，停顿后再读整词的预生成录音。没有整词录音时，整词不播放。
  const spellOut = (item, units) => {
    const clip = spellClipFor(item, units);
    if (clip) {
      // 先放分音节慢读（逐个高亮），停一下，再放整词
      markRead(item);
      const opts = { onSegment: (idx) => setSpelling({ id: wordId(item), idx }), onDone: () => setSpelling(null) };
      if (clip.slow) playSlowWord(clip.wordUrl, clip.cuts, opts);
      else playSpell(clip.spellUrl, clip.cuts, clip.wordUrl, opts);
      return;
    }
    stopAllAudio();
    const steps = units.map((u) => u.step).filter(Boolean);
    let i = 0;
    const next = () => {
      if (i >= steps.length) {
        // 音素念完后，留出 320ms 自然呼吸停顿（拼读心理学：从分解音素自然融合成整词）
        setTimeout(() => {
          const wordText = cleanWord(item.w);
          speakWord(wordText, 1.0, 1.0, null, langConfig.speechLang);
        }, 320);
        markRead(item);
        return;
      }
      const cur = steps[i];
      i += 1;
      playStep(cur, next, false);
    };
    next();
  };

  const unlockMore = async () => {
    if (!loadFromStorage(STORAGE_KEYS.API_KEY, '')) {
      setAiState({ loading: false, error: tr('words.needKey') });
      return;
    }
    setAiState({ loading: true, error: '' });
    const known = words.map((x) => x.w).join(', ');
    const targetAi = { en: 'English', ja: 'Japanese', es: 'Spanish', pt: 'Brazilian Portuguese', de: 'German' }[targetLang];
    const nativeAi = getNative(native).aiName;
    const topic = isCore ? 'the most common everyday words' : themeName(theme);
    const readingHint =
      targetLang === 'ja' ? 'the hiragana reading' : targetLang === 'en' ? 'IPA with slashes' : 'the word split into syllables, with the stressed syllable marked';
    const prompt = `List 12 more common, practical ${targetAi} words for complete beginners on the topic "${topic}". Do not repeat any of these: ${known}. For each word give w (the ${targetAi} word), r (${readingHint}) and cn (a short meaning in ${nativeAi}).`;
    const schema = {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: { w: { type: 'STRING' }, r: { type: 'STRING' }, cn: { type: 'STRING' } },
        required: ['w', 'r', 'cn']
      }
    };
    const res = await callGemini(prompt, `You design ${targetAi} vocabulary lessons for complete beginners whose native language is ${nativeAi}.`, schema);
    let list = [];
    try {
      list = JSON.parse(res || '[]');
    } catch {
      list = [];
    }
    const have = new Set(words.map((x) => x.w));
    const fresh = (Array.isArray(list) ? list : []).filter((x) => x && x.w && !have.has(x.w)).slice(0, 12);
    if (!fresh.length) {
      setAiState({ loading: false, error: tr('words.aiEmpty') });
      return;
    }
    setExtraMap((prev) => {
      const ofLang = prev[extraKey] || {};
      return { ...prev, [extraKey]: { ...ofLang, [themeId]: [...(ofLang[themeId] || []), ...fresh] } };
    });
    setAiState({ loading: false, error: '' });
    setPage(Math.floor(words.length / PAGE_SIZE));
  };

  const themeChip = (id, label, count) => {
    const active = themeId === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => setThemeId(id)}
        className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all text-left ${
          active
            ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
            : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300'
        }`}
      >
        {label}
        <span className={`ml-1 font-mono text-[10.5px] ${active ? 'text-emerald-100' : 'text-slate-400'}`}>
          {count}
        </span>
      </button>
    );
  };

  return (
    <div className="space-y-3.5">
      <div className="bg-stone-50/80 border border-stone-200/90 rounded-xl p-3 space-y-2 shadow-2xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10.5px] font-extrabold shadow-2xs">
            {tr('words.badge')}
          </span>
          <h2 className="text-sm font-black text-stone-900">
            {langConfig.flag} {tr(`lang.${targetLang}`)} · {tr('words.heading')}
          </h2>
          <span className="ml-auto text-xs font-bold text-stone-600">
            {tr('words.readCount')} <strong className="text-emerald-600">{totalRead}</strong>
            {builtInTotal > 0 && <> / {builtInTotal + coreWords.length}</>}
          </span>
        </div>
        <p className="text-[11px] text-stone-500">
          {tr('words.intro')}
        </p>
        {builtInTotal === 0 && (
          <p className="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1">
            {tr('words.inProgress', { lang: tr(`lang.${targetLang}`) })}
          </p>
        )}
      </div>

      {/* Theme Cabin Selector Header & Expandable Grid */}
      <div className="bg-white border border-slate-200/90 rounded-xl p-2.5 space-y-2 shadow-2xs">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-black text-slate-900 flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-emerald-600" />
              <span>{tr('words.currentTheme')}</span>
            </span>
            <span className="px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200">
              {isCore ? tr('words.core') : (theme ? `${theme.emoji} ${themeName(theme)}` : '')} {tr('words.countWords', { n: words.length })}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowAllThemes((prev) => !prev)}
            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 transition-colors"
          >
            <span>{showAllThemes ? tr('words.hideThemes') : tr('words.showThemes', { n: WORD_THEMES.length + 1 })}</span>
            {showAllThemes ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {showAllThemes && (
          <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5 animate-in fade-in duration-150">
            {themeChip(CORE_THEME_ID, tr('words.core'), coreWords.length)}
            {WORD_THEMES.filter((t) => builtInTotal === 0 || counts[t.id]).map((t) =>
              themeChip(t.id, `${t.emoji} ${themeName(t)}`, counts[t.id] || 0)
            )}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="text-sm font-black text-slate-900">
            {isCore ? tr('words.core') : (theme ? `${theme.emoji} ${themeName(theme)}` : '')}
            <span className="ml-2 text-xs font-bold text-slate-500">
              {tr('words.themeRead', { n: themeRead, total: words.length })}
            </span>
          </div>

          {words.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => handleAutoPlayWords('listen')}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-black transition-all shadow-2xs ${
                  player.isPlaying && player.mode === 'listen'
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200'
                    : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200'
                }`}
                title={tr('words.listenTitle')}
              >
                <Headphones className="w-3.5 h-3.5" />
                <span>
                  {player.isPlaying && player.mode === 'listen'
                    ? (player.isPaused ? tr('common.resume') : tr('common.pause'))
                    : tr('words.listenAll')}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleAutoPlayWords('shadow')}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-black transition-all shadow-2xs ${
                  player.isPlaying && player.mode === 'shadow'
                    ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-200'
                    : 'bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200'
                }`}
                title={tr('words.shadowTitle')}
              >
                <Mic className="w-3.5 h-3.5" />
                <span>
                  {player.isPlaying && player.mode === 'shadow'
                    ? (player.isPaused ? tr('common.resume') : tr('common.pause'))
                    : tr('words.shadowAll')}
                </span>
              </button>
            </div>
          )}
        </div>
        {pageCount > 1 && (
          <div className="flex items-center gap-1 text-xs font-bold text-slate-600">
            <button
              type="button"
              disabled={safePage === 0}
              onClick={() => setPage(safePage - 1)}
              className="p-1.5 rounded-lg border border-slate-200 disabled:opacity-40"
              aria-label={tr('words.prevPage')}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span>
              {tr('words.page', { n: safePage + 1, total: pageCount })}
            </span>
            <button
              type="button"
              disabled={safePage >= pageCount - 1}
              onClick={() => setPage(safePage + 1)}
              className="p-1.5 rounded-lg border border-slate-200 disabled:opacity-40"
              aria-label={tr('words.nextPage')}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {words.length === 0 ? (
        <div className="text-sm text-slate-500 text-center p-6 border border-dashed border-slate-300 rounded-xl">
          {tr('words.empty')}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {pageWords.map((item) => {
            const done = !!readOfLang[wordId(item)];
            const canHear = !!getWordAudioUrl(cleanWord(item.w), targetLang);
            const mora = unitsOf(item);
            const isCurrentActive = player.isPlaying && player.currentItem?.id === wordId(item);
            return (
              <div
                key={wordId(item)}
                id={`word-${wordId(item)}`}
                className={`relative rounded-xl border p-2.5 transition-all ${
                  isCurrentActive
                    ? 'border-emerald-500 ring-2 ring-emerald-400/90 shadow-md bg-emerald-50/40'
                    : done
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-white border-slate-200 hover:border-blue-300'
                }`}
              >
                <button type="button" onClick={() => handleCard(item)} className="block w-full text-left active:opacity-60">
                  {isCurrentActive ? (
                    <span className="absolute top-1.5 right-1.5 flex items-center gap-1 text-[10px] font-extrabold text-emerald-700 bg-white/90 px-1.5 py-0.5 rounded shadow-xs animate-pulse">
                      <Volume2 className="w-3 h-3" />
                      {tr('zero.playing')}
                    </span>
                  ) : done ? (
                    <span className="absolute top-1.5 right-1.5 flex items-center gap-0.5 text-[10px] font-extrabold text-emerald-600">
                      <Check className="w-3 h-3" />
                      {tr('words.read')}
                    </span>
                  ) : null}
                  <div className="text-lg font-black text-slate-900 leading-tight pr-12 break-words">{item.w}</div>
                  {item.r && <div className="text-xs text-blue-700 font-semibold mt-0.5 break-words">{item.r}</div>}
                  <div className="text-xs text-slate-600 mt-0.5">{item.cn}</div>
                  {!canHear && (
                    <div className="text-[10px] font-bold text-slate-400 mt-0.5">{tr('words.noAudio')}</div>
                  )}
                </button>
                {mora.length > 0 && (
                  <div className="flex flex-wrap items-stretch gap-0.5 mt-1.5 pt-1.5 border-t border-dashed border-slate-200">
                    {mora.map((m, mi) =>
                      m.gap ? (
                        <span key={mi} className="w-1.5" />
                      ) : (
                        <button
                          key={mi}
                          type="button"
                          disabled={!m.step || !!m.note}
                          onClick={() => {
                            const clip = m.seg !== undefined && spellClipFor(item, mora);
                            if (clip?.slow) playSlowWord(clip.wordUrl, clip.cuts, { only: m.seg });
                            else if (clip?.spellUrl) playSpell(clip.spellUrl, clip.cuts, null, { only: m.seg });
                            else if (clip) playSpell(null, null, clip.wordUrl);
                            else playStep(m.step, null, false);
                          }}
                          className={`min-w-[1.5rem] px-1 rounded text-center leading-none py-0.5 transition-colors ${
                            spelling?.id === wordId(item) && (spelling.idx === -1 || spelling.idx === m.seg)
                              ? 'bg-blue-600 text-white'
                              : m.note
                              ? 'bg-amber-100 text-amber-800'
                              : m.hot
                                ? 'bg-rose-100 text-rose-700 active:bg-rose-200'
                                : 'bg-slate-100 text-slate-800 active:bg-blue-200'
                          }`}
                        >
                          <span className="block text-[13px] font-black">{m.k}</span>
                          {m.r && <span className="block text-[9.5px] font-mono mt-0.5">{m.r}</span>}
                        </button>
                      )
                    )}
                    <button
                      type="button"
                      onClick={() => spellOut(item, mora)}
                      className="ml-auto self-center px-1.5 py-1 rounded-md bg-blue-600 text-white text-[10.5px] font-extrabold active:bg-blue-800"
                    >
                      {tr('words.spell')}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="flex flex-col items-center gap-1.5 pt-1">
        <button
          type="button"
          onClick={unlockMore}
          disabled={aiState.loading}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white text-xs font-extrabold"
        >
          {aiState.loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
          <span>{tr('words.aiMore')}</span>
        </button>
        {extras.length > 0 && <span className="text-[11px] text-slate-500">{tr('words.aiAdded', { n: extras.length })}</span>}
        {aiState.error && <span className="text-[11px] font-bold text-rose-600 text-center">{aiState.error}</span>}
      </div>

      {/* 底部悬浮连续播放控制条 */}
      <ContinuousPlayerBar
        isPlaying={player.isPlaying}
        isPaused={player.isPaused}
        mode={player.mode}
        onToggleMode={player.toggleMode}
        title={tr('words.barTitle', { title: player.currentItem?.themeTitle || (isCore ? tr('words.coreShort') : (theme ? themeName(theme) : '')) })}
        progressText={tr('words.barProgress', { n: player.currentIndex + 1, total: full3000Playlist.length })}
        currentText={`${player.currentItem?.displayText || ''} ${player.currentItem?.subText ? `(${player.currentItem.subText})` : ''}`}
        currentCn={player.currentItem?.cn}
        onPrev={player.prev}
        onTogglePlay={player.togglePlay}
        onNext={player.next}
        onStop={player.stop}
      />
    </div>
  );
};
