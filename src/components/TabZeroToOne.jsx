import React, { useState, useEffect, useMemo } from 'react';
import { Volume2, Mic, Play, Headphones, X } from 'lucide-react';
import { LANGUAGE_CONFIG, playPurePhoneme, speakText, getWordAudioUrl, IPA_AUDIO_MAP, getIpaAudioUrl, scrollIntoViewComfortably } from '../lib/core.js';
import { zeroToOneDataByLang } from '../data/zeroToOne.js';
import { useI18n } from '../i18n/index.js';
import { localizeData } from '../content/index.js';
import { PronunciationEvaluator } from './PronunciationEvaluator.jsx';
import { useContinuousPlayer } from '../hooks/useContinuousPlayer.js';
import { ContinuousPlayerBar } from './ContinuousPlayerBar.jsx';

// --- TAB 1: Comprehensive Sound & Ear Training Hub (Decoder + Minimal Pairs + Sound Clusters) ---
export const TabZeroToOne = ({
  targetLang,
  getReadCount,
  onIncrementReadCount
}) => {
  const { t, native } = useI18n();
  const [subStage, setSubStage] = useState('decoder'); // 'decoder' | 'pairs' | 'clusters'
  const [activePhoneticCatIdx, setActivePhoneticCatIdx] = useState(0);

  // Minimal Pairs Interactive States
  const [earQuiz, setEarQuiz] = useState(null);
  const [activePairPractice, setActivePairPractice] = useState(null); // { idx, mode: 'words' | 'sentence' }

  // Sound Clusters Interactive States
  const [clusterQuiz, setClusterQuiz] = useState(null); // { clusterIdx, targetWordIdx, wordStr, guessedIdx }
  const [activeClusterPracticeIdx, setActiveClusterPracticeIdx] = useState(null);

  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;
  const localized = useMemo(() => localizeData(zeroToOneDataByLang, 'zeroToOne', native), [native]);
  const data = localized[targetLang] || localized.en;
  const phoneticCategories = data.phoneticCategories || [];
  const activePhoneticCat = phoneticCategories[activePhoneticCatIdx] || phoneticCategories[0];

  const player = useContinuousPlayer();

  const decoderPlaylist = useMemo(() => {
    if (!activePhoneticCat) return [];
    return activePhoneticCat.items.map((c, idx) => {
      const primaryChar = c.char.split('/')[0].replace(/（.*?）|\(.*?\)/g, '').trim();
      const soundText = c.sound || primaryChar;
      const cleanKey = c.char.replace(/\s*[\(（].*$/, '').replace(/\s*(清|浊).*$/, '').trim();
      const slashKey = `/${cleanKey.replace(/^\/+|\/+$/g, '')}/`;
      const enFile = IPA_AUDIO_MAP[c.char] || IPA_AUDIO_MAP[cleanKey] || IPA_AUDIO_MAP[slashKey];
      const audioUrl = targetLang === 'en'
        ? (enFile ? getIpaAudioUrl(enFile) : null)
        : `/audio/phonemes/${targetLang}/${activePhoneticCat.id}_${idx}.mp3`;

      return {
        id: `phoneme-${activePhoneticCat.id}-${idx}`,
        idx,
        text: soundText,
        displayText: c.char,
        subText: c.sub,
        cn: `${c.tip || ''} · ${t('zero.example', { w: c.sample || '' })} (${c.sampleCn || ''})`,
        audioUrl,
        speechLang: langConfig.speechLang
      };
    });
  }, [activePhoneticCat, targetLang, langConfig.speechLang]);

  const cleanSpeakWord = (raw) =>
    String(raw || '')
      .split('(')[0]
      .split('（')[0]
      .split('/')[0]
      .trim();

  // 易混相似音对决连读列表：每组按顺序连读 ①词A ➔ ②词B ➔ ③同句实战句子，悬浮窗展示词与句子及释义
  const pairsPlaylist = useMemo(() => {
    return (data.minimalPairs || []).flatMap((p, idx) => {
      const cleanW1 = cleanSpeakWord(p.w1);
      const cleanW2 = cleanSpeakWord(p.w2);
      return [
        {
          id: `pair-${idx}`,
          stepKey: `pair-${idx}-w1`,
          idx,
          type: 'word',
          text: cleanW1,
          displayText: `${p.tag || t('zero.pairTag')} · ① ${p.w1}`,
          subText: p.ipa1,
          cn: t('zero.compare', { n: '①', w: p.w1, ipa: p.ipa1 || '' }),
          audioUrl: getWordAudioUrl(cleanW1, targetLang),
          speechLang: langConfig.speechLang
        },
        {
          id: `pair-${idx}`,
          stepKey: `pair-${idx}-w2`,
          idx,
          type: 'word',
          text: cleanW2,
          displayText: `${p.tag || t('zero.pairTag')} · ② ${p.w2}`,
          subText: p.ipa2,
          cn: t('zero.compare', { n: '②', w: p.w2, ipa: p.ipa2 || '' }),
          audioUrl: getWordAudioUrl(cleanW2, targetLang),
          speechLang: langConfig.speechLang
        },
        {
          id: `pair-${idx}`,
          stepKey: `pair-${idx}-sent`,
          idx,
          type: 'sentence',
          text: p.sentence,
          displayText: `${p.w1} vs ${p.w2} · ${p.sentence}`,
          subText: p.tip,
          cn: p.sentenceCn,
          audioUrl: `/audio/zerotoone/${targetLang}/pair_${idx}.mp3`,
          speechLang: langConfig.speechLang
        }
      ];
    });
  }, [data.minimalPairs, targetLang, langConfig.speechLang]);

  const clustersPlaylist = useMemo(() => {
    return (data.soundClusters || []).flatMap((cluster, cIdx) =>
      cluster.words.map((w, wIdx) => {
        const clean = cleanSpeakWord(w.w);
        return {
          id: `cluster-${cIdx}-${wIdx}`,
          type: 'word',
          text: clean,
          displayText: w.w,
          subText: w.pron,
          cn: `${cluster.title} · ${w.cn}`,
          audioUrl: getWordAudioUrl(clean, targetLang),
          speechLang: langConfig.speechLang
        };
      })
    );
  }, [data.soundClusters, targetLang, langConfig.speechLang]);

  const currentPlaylist = subStage === 'decoder'
    ? decoderPlaylist
    : subStage === 'pairs'
      ? pairsPlaylist
      : clustersPlaylist;

  useEffect(() => {
    if (player.isPlaying && player.currentItem) {
      requestAnimationFrame(() => {
        const el = document.getElementById(player.currentItem.id);
        if (el) {
          scrollIntoViewComfortably(el);
        }
      });
    }
  }, [player.currentItem, player.isPlaying]);

  useEffect(() => {
    player.stop();
  }, [subStage, activePhoneticCatIdx, targetLang]);

  useEffect(() => {
    setEarQuiz(null);
    setActivePairPractice(null);
    setClusterQuiz(null);
    setActiveClusterPracticeIdx(null);
    setActivePhoneticCatIdx(0);
  }, [targetLang, subStage]);

  const startEarQuiz = (pair, idx) => {
    const side = Math.random() < 0.5 ? 1 : 2;
    const rawWord = cleanSpeakWord(side === 1 ? pair.w1 : pair.w2);
    setEarQuiz({ pairIdx: idx, targetSide: side, word: rawWord, guessed: null });
    speakText(rawWord, 0.92, 1.0, null, langConfig.speechLang, getWordAudioUrl(rawWord, targetLang));
  };

  const handleGuessEarQuiz = (side) => {
    if (!earQuiz) return;
    setEarQuiz((prev) => ({ ...prev, guessed: side }));
  };

  const startClusterQuiz = (cluster, clusterIdx) => {
    const randIdx = Math.floor(Math.random() * cluster.words.length);
    const chosen = cleanSpeakWord(cluster.words[randIdx].w);
    setClusterQuiz({
      clusterIdx,
      targetWordIdx: randIdx,
      wordStr: chosen,
      guessedIdx: null
    });
    speakText(chosen, 0.92, 1.0, null, langConfig.speechLang, getWordAudioUrl(chosen, targetLang));
  };

  const playClusterChain = (wordsList) => {
    let idx = 0;
    const playNext = () => {
      if (idx >= wordsList.length) return;
      const clean = cleanSpeakWord(wordsList[idx].w);
      idx += 1;
      speakText(clean, 0.94, 1.0, () => {
        setTimeout(playNext, 420);
      }, langConfig.speechLang, getWordAudioUrl(clean, targetLang));
    };
    playNext();
  };

  return (
    <div className="space-y-3.5">
      {/* Top Banner + 3 Sub-Stages Switcher */}
      <div className="bg-stone-50/80 border border-stone-200/90 rounded-xl p-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-md bg-blue-600 text-white text-[10.5px] font-extrabold">
              {t('zero.badge')}
            </span>
            <h2 className="text-sm font-black text-stone-900">
              {langConfig.flag} {t(`lang.${targetLang}`)} · {data.subtitle}
            </h2>
          </div>
          <p className="text-[11px] text-stone-500 mt-1">
            {t('zero.intro')}
          </p>
        </div>

        {/* 3 Sub-stage Switcher Buttons + 2 Continuous Play Buttons */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 bg-stone-100 p-0.5 rounded-xl border border-stone-200 overflow-x-auto scrollbar-none max-w-full">
            {[
              { id: 'decoder', label: t('zero.tab.decoder') },
              { id: 'pairs', label: t('zero.tab.pairs', { n: data.minimalPairs.length }) },
              { id: 'clusters', label: t('zero.tab.clusters', { n: data.soundClusters.length }) }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubStage(tab.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                  subStage === tab.id
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 两个直接连读按钮：磨耳朵 (1.2s) vs 跟读留白 (3.0s) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => player.startOrToggle(currentPlaylist, 0, 'listen')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-black transition-all shadow-2xs ${
                player.isPlaying && player.mode === 'listen'
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200'
                  : 'bg-white hover:bg-blue-50 text-blue-700 border border-blue-200'
              }`}
              title={t('zero.listenTitle')}
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>
                {player.isPlaying && player.mode === 'listen'
                  ? (player.isPaused ? t('common.resume') : t('common.pause'))
                  : t('common.listen')}
              </span>
            </button>

            <button
              type="button"
              onClick={() => player.startOrToggle(currentPlaylist, 0, 'shadow')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-black transition-all shadow-2xs ${
                player.isPlaying && player.mode === 'shadow'
                  ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-200'
                  : 'bg-white hover:bg-purple-50 text-purple-700 border border-purple-200'
              }`}
              title={t('zero.shadowTitle')}
            >
              <Mic className="w-3.5 h-3.5" />
              <span>
                {player.isPlaying && player.mode === 'shadow'
                  ? (player.isPaused ? t('common.resume') : t('common.pause'))
                  : t('common.shadowPlay')}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub-stage 1: Complete Phonetic System Chart + 4 Reading Rules */}
      {subStage === 'decoder' && (
        <div className="space-y-3">
          {/* Interactive Complete Phonetic System Matrix */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2.5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div>
                <h3 className="text-xs font-extrabold text-slate-800">{data.alphabetTitle}</h3>
                {activePhoneticCat && (
                  <p className="text-[11px] text-slate-500 mt-0.5">{activePhoneticCat.desc}</p>
                )}
              </div>

              {/* Category Switcher Tabs for Full Phonetic System */}
              {phoneticCategories.length > 1 && (
                <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 shadow-2xs shrink-0 overflow-x-auto scrollbar-none max-w-full">
                  {phoneticCategories.map((cat, idx) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActivePhoneticCatIdx(idx)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap shrink-0 ${
                        activePhoneticCatIdx === idx
                          ? 'bg-indigo-600 text-white shadow-2xs'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {activePhoneticCat && (
              <div
                className={`grid gap-2.5 ${
                  activePhoneticCat.isGrid5
                    ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
                    : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                }`}
              >
                {activePhoneticCat.items.map((c, idx) => {
                  const primaryChar = c.char.split('/')[0].replace(/（.*?）|\(.*?\)/g, '').trim();
                  const singleSoundText = c.sound || primaryChar;
                  const phonemeAudioUrl = targetLang === 'en' ? null : `/audio/phonemes/${targetLang}/${activePhoneticCat.id}_${idx}.mp3`;
                  const cardId = `phoneme-${activePhoneticCat.id}-${idx}`;
                  const isCurrentActive = player.isPlaying && player.currentItem?.id === cardId;

                  return (
                    <div
                      key={idx}
                      id={cardId}
                      onClick={() => playPurePhoneme(c.char, singleSoundText, langConfig.speechLang, null, false, phonemeAudioUrl)}
                      className={`rounded-xl p-2.5 cursor-pointer transition-all shadow-2xs flex flex-col justify-between gap-1.5 ${
                        isCurrentActive
                          ? 'border-blue-500 ring-2 ring-blue-400 shadow-md bg-blue-50/40'
                          : 'bg-white hover:bg-blue-50/50 border border-slate-200/90 hover:border-blue-400'
                      }`}
                    >
                      {/* Row 1: Phonetic Symbol / Kana + Pure Phoneme Single Sound Button + Spelling Rule Badge */}
                      <div className="flex items-center justify-between gap-1 flex-wrap">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="text-sm font-black text-slate-900 leading-none">
                            {c.char}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              playPurePhoneme(c.char, singleSoundText, langConfig.speechLang, null, false, phonemeAudioUrl);
                            }}
                            className="px-1.5 py-0.5 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold flex items-center gap-0.5 shrink-0 transition-colors shadow-2xs"
                            title={t('zero.pureTitle', { c: c.char })}
                          >
                            <Volume2 className="w-2.5 h-2.5" />
                            <span>{t('zero.pure')}</span>
                          </button>
                          {isCurrentActive && (
                            <span className="px-1.5 py-0.2 rounded bg-blue-600 text-white text-[9.5px] font-extrabold animate-pulse">
                              {t('zero.playing')}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-50 border border-blue-100 px-1.5 py-0.5 rounded shrink-0">
                          {c.sub}
                        </span>
                      </div>

                      {/* Row 2: Mouth / Pronunciation Tip */}
                      <p className="text-[10.5px] text-slate-500 leading-snug">{c.tip}</p>

                      {/* Row 3: Sample Word + Chinese Meaning + Slow Button */}
                      <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between gap-1 text-[11px]">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            const sampleText = c.sample || singleSoundText;
                            const wordAudio = getWordAudioUrl(sampleText, targetLang);
                            speakText(sampleText, 0.95, 1.0, null, langConfig.speechLang, wordAudio);
                          }}
                          className="font-bold text-slate-800 hover:text-blue-600 flex items-center gap-1 text-left min-w-0 truncate"
                          title={t('zero.sampleTitle')}
                        >
                          <Volume2 className="w-3 h-3 text-blue-600 shrink-0" />
                          <span className="truncate">
                            {t('zero.example', { w: c.sample })}
                            {c.sampleCn && (
                              <span className="text-slate-500 font-normal ml-1">
                                ({c.sampleCn})
                              </span>
                            )}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            const sampleText = c.sample || singleSoundText;
                            const wordAudio = getWordAudioUrl(sampleText, targetLang);
                            speakText(sampleText, 0.6, 1.0, null, langConfig.speechLang, wordAudio);
                          }}
                          className="px-1.5 py-0.5 rounded bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 text-[10px] font-bold shrink-0"
                          title={t('zero.slowSampleTitle')}
                        >
                          🐢
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 4 Golden Reading Rules */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
            <h3 className="text-xs font-extrabold text-slate-800 mb-2 flex items-center gap-1.5">
              <Volume2 className="w-4 h-4 text-blue-600" />
              <span>{t('zero.rulesTitle')}</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {data.rules.map((r, i) => (
                <div key={i} className="bg-white p-2.5 rounded-lg border border-slate-200/80 shadow-2xs">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="w-4 h-4 rounded-full bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-xs font-bold text-slate-800">{r.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed pl-5">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sub-stage 2: 10 Minimal Pairs + Same-Sentence Contrast + Ear Quiz + Recording & Playback */}
      {subStage === 'pairs' && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2.5">
          <div>
            <h3 className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
              <Mic className="w-4 h-4 text-rose-500" />
              <span>
                {t('zero.pairsTitle', { n: data.minimalPairs.length })}
              </span>
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {t('zero.pairsIntro')}
            </p>
          </div>

          <div className="space-y-2.5">
            {data.minimalPairs.map((pair, idx) => {
              const isQuizActive = earQuiz && earQuiz.pairIdx === idx;
              const isPracticingWords =
                activePairPractice && activePairPractice.idx === idx && activePairPractice.mode === 'words';
              const isPracticingSentence =
                activePairPractice && activePairPractice.idx === idx && activePairPractice.mode === 'sentence';

              const cleanW1 = cleanSpeakWord(pair.w1);
              const cleanW2 = cleanSpeakWord(pair.w2);
              const bothWordsTarget = `${cleanW1}, ${cleanW2}`;
              const isCurrentActive = player.isPlaying && player.currentItem?.id === `pair-${idx}`;
              const isPlayingW1 = player.isPlaying && player.currentItem?.stepKey === `pair-${idx}-w1`;
              const isPlayingW2 = player.isPlaying && player.currentItem?.stepKey === `pair-${idx}-w2`;
              const isPlayingSentence = player.isPlaying && player.currentItem?.stepKey === `pair-${idx}-sent`;

              return (
                <div
                  key={idx}
                  id={`pair-${idx}`}
                  className={`rounded-xl border p-3 transition-all shadow-2xs space-y-2 ${
                    isCurrentActive
                      ? 'border-blue-500 ring-2 ring-blue-400 shadow-md bg-blue-50/20'
                      : 'bg-white border-slate-200/90 hover:border-blue-300'
                  }`}
                >
                  {/* Row 1: Tag + Word A & Word B + Action Buttons */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
                    <span className="text-[10.5px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200/60 self-start lg:self-center shrink-0">
                      {pair.tag}
                    </span>

                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {/* Word A */}
                      <div className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 transition-colors ${
                        isPlayingW1
                          ? 'bg-blue-100 border-2 border-blue-600 ring-2 ring-blue-300'
                          : 'bg-slate-50 hover:bg-blue-50/70 border border-slate-200/80'
                      }`}>
                        <button
                          type="button"
                          onClick={() => {
                            const wordAudio = getWordAudioUrl(cleanW1, targetLang);
                            speakText(cleanW1, 0.95, 1.0, null, langConfig.speechLang, wordAudio);
                          }}
                          className="text-left flex-1"
                        >
                          <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1">
                            <Volume2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                            <span>A: {pair.w1}</span>
                          </div>
                          <div className="text-[10.5px] text-slate-500 font-mono">{pair.ipa1}</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const wordAudio = getWordAudioUrl(cleanW1, targetLang);
                            speakText(cleanW1, 0.6, 1.0, null, langConfig.speechLang, wordAudio);
                          }}
                          className="px-1.5 py-0.5 rounded bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 text-[10px] font-bold shrink-0 ml-1"
                        >
                          {t('common.slow')}
                        </button>
                      </div>

                      {/* Word B */}
                      <div className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 transition-colors ${
                        isPlayingW2
                          ? 'bg-emerald-100 border-2 border-emerald-600 ring-2 ring-emerald-300'
                          : 'bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/80'
                      }`}>
                        <button
                          type="button"
                          onClick={() => {
                            const wordAudio = getWordAudioUrl(cleanW2, targetLang);
                            speakText(cleanW2, 0.95, 1.0, null, langConfig.speechLang, wordAudio);
                          }}
                          className="text-left flex-1"
                        >
                          <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1">
                            <Volume2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>B: {pair.w2}</span>
                          </div>
                          <div className="text-[10.5px] text-slate-500 font-mono">{pair.ipa2}</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const wordAudio = getWordAudioUrl(cleanW2, targetLang);
                            speakText(cleanW2, 0.6, 1.0, null, langConfig.speechLang, wordAudio);
                          }}
                          className="px-1.5 py-0.5 rounded bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 text-[10px] font-bold shrink-0 ml-1"
                        >
                          {t('common.slow')}
                        </button>
                      </div>
                    </div>

                    {/* Action Triggers: Blind Ear Quiz & Word Pair Follow-Read */}
                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEarQuiz(pair, idx)}
                        className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition-colors ${
                          isQuizActive
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200'
                        }`}
                      >
                        {t('zero.blindTest')}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePairPractice((prev) =>
                            prev && prev.idx === idx && prev.mode === 'words'
                              ? null
                              : { idx, mode: 'words' }
                          )
                        }
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                          isPracticingWords
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200'
                        }`}
                      >
                        {t('zero.shadowPair')}
                      </button>
                    </div>
                  </div>

                  {/* 就地闭环测耳力区：紧跟词汇下方，听、猜、看结果一气呵成 */}
                  {isQuizActive && (
                    <div className="p-2.5 rounded-lg bg-indigo-50/90 border border-indigo-200 flex flex-wrap items-center justify-between gap-2 text-xs animate-in fade-in duration-150">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <button
                          type="button"
                          onClick={() => speakText(earQuiz.word, 0.92, 1.0, null, langConfig.speechLang, getWordAudioUrl(earQuiz.word, targetLang))}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 py-1 rounded-lg font-bold text-[11px] flex items-center gap-1 shadow-2xs"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{t('zero.replay')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => speakText(earQuiz.word, 0.6, 1.0, null, langConfig.speechLang, getWordAudioUrl(earQuiz.word, targetLang))}
                          className="bg-amber-500 hover:bg-amber-600 text-white px-2 py-1 rounded-lg font-bold text-[11px]"
                        >
                          {t('common.slow')}
                        </button>
                        <span className="text-indigo-950 font-semibold ml-1">{t('zero.whichOne')}</span>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <button
                          type="button"
                          onClick={() => handleGuessEarQuiz(1)}
                          className={`px-2.5 py-1 rounded-lg font-bold border text-[11px] transition-colors ${
                            earQuiz.guessed === 1
                              ? earQuiz.targetSide === 1
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-rose-600 text-white border-rose-600'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          {t('zero.guess', { side: 'A', w: pair.w1 })}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleGuessEarQuiz(2)}
                          className={`px-2.5 py-1 rounded-lg font-bold border text-[11px] transition-colors ${
                            earQuiz.guessed === 2
                              ? earQuiz.targetSide === 2
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-rose-600 text-white border-rose-600'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          {t('zero.guess', { side: 'B', w: pair.w2 })}
                        </button>
                        {earQuiz.guessed !== null && (
                          <span
                            className={`font-extrabold text-[11px] ml-1 ${
                              earQuiz.guessed === earQuiz.targetSide ? 'text-emerald-700' : 'text-rose-600'
                            }`}
                          >
                            {earQuiz.guessed === earQuiz.targetSide
                              ? t('zero.quizRight')
                              : t('zero.quizWrong', { side: earQuiz.targetSide === 1 ? 'A' : 'B' })}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => setEarQuiz(null)}
                          className="p-1 text-slate-400 hover:text-slate-600 rounded ml-1"
                          title={t('zero.closeQuiz')}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Row 2: Same-Sentence Contrast Box (Contains Both Confusing Words!) */}
                  {pair.sentence && (() => {
                    const pairAudioUrl = `/audio/zerotoone/${targetLang}/pair_${idx}.mp3`;
                    return (
                      <div className={`rounded-lg px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors ${
                        isPlayingSentence
                          ? 'bg-amber-100/90 border-2 border-amber-600 ring-2 ring-amber-300'
                          : 'bg-slate-50/90 border border-slate-200/80'
                      }`}>
                        <div className="space-y-0.5">
                          <div className="flex items-center flex-wrap gap-1.5">
                            <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-extrabold text-[10px]">
                              {t('zero.sameSentence')}
                            </span>
                            <span className="text-xs font-extrabold text-slate-900">{pair.sentence}</span>
                            <span className="text-[11px] text-slate-500">（{pair.sentenceCn}）</span>
                          </div>
                          <p className="text-[10.5px] text-slate-500">
                            🎯 <strong>{t('zero.tipLabel')}</strong>
                            {pair.tip}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => speakText(pair.sentence, 0.94, 1.0, null, langConfig.speechLang, pairAudioUrl)}
                            className="px-2 py-1 rounded-lg bg-white hover:bg-blue-50 text-blue-600 border border-slate-200 text-[11px] font-bold flex items-center gap-1"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>{t('zero.readSentence')}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => speakText(pair.sentence, 0.6, 1.0, null, langConfig.speechLang, pairAudioUrl)}
                            className="px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-bold"
                          >
                            {t('common.slow')}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setActivePairPractice((prev) =>
                                prev && prev.idx === idx && prev.mode === 'sentence'
                              ? null
                              : { idx, mode: 'sentence' }
                              )
                            }
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                              isPracticingSentence
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
                            }`}
                          >
                            {t('zero.shadowSentence')}
                          </button>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Recording & AI Pronunciation Evaluation Drawer for Either Word Pair or Full Contrast Sentence */}
                  {(isPracticingWords || isPracticingSentence) && (
                    <div className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-200 space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-extrabold text-blue-900">
                          {t('zero.evalTarget')}
                          <span className="ml-1 px-2 py-0.5 rounded bg-white border border-blue-200 text-blue-700 font-mono">
                            {isPracticingWords ? bothWordsTarget : pair.sentence}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setActivePairPractice(null)}
                          className="text-[11px] text-slate-400 hover:text-slate-600"
                        >
                          {t('zero.closeEval')}
                        </button>
                      </div>
                      <PronunciationEvaluator
                        targetSentence={isPracticingWords ? bothWordsTarget : pair.sentence}
                        targetLang={targetLang}
                        readCount={getReadCount(isPracticingWords ? bothWordsTarget : pair.sentence)}
                        onIncrementCount={onIncrementReadCount}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Sub-stage 3: 8 Sound Clusters / Word Families + Ear Quiz + Chain Follow-Read */}
      {subStage === 'clusters' && (
        <div className="space-y-3">
          {data.soundClusters.map((cluster, idx) => {
            const isClusterQuizActive = clusterQuiz && clusterQuiz.clusterIdx === idx;
            const isClusterPracticing = activeClusterPracticeIdx === idx;
            const chainTargetText = cluster.words.map((w) => cleanSpeakWord(w.w)).join(', ');

            return (
              <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2.5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-800">{cluster.title}</h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">{cluster.rule}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => playClusterChain(cluster.words)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] px-2.5 py-1.5 rounded-lg flex items-center gap-1 shadow-2xs"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>{t('zero.playCluster')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => startClusterQuiz(cluster, idx)}
                      className="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-[11px] px-2.5 py-1.5 rounded-lg"
                    >
                      {t('zero.blindTest')}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveClusterPracticeIdx((prev) => (prev === idx ? null : idx))
                      }
                      className={`font-bold text-[11px] px-2.5 py-1.5 rounded-lg border transition-colors ${
                        isClusterPracticing
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
                      }`}
                    >
                      {t('zero.shadowCluster')}
                    </button>
                  </div>
                </div>

                {/* 5 Words in the Cluster */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                  {cluster.words.map((item, wIdx) => {
                    const cleanSpeak = cleanSpeakWord(item.w);
                    const wordAudio = getWordAudioUrl(cleanSpeak, targetLang);
                    const isPlayingWord = player.isPlaying && player.currentItem?.id === `cluster-${idx}-${wIdx}`;
                    return (
                      <div
                        key={wIdx}
                        id={`cluster-${idx}-${wIdx}`}
                        onClick={() => speakText(cleanSpeak, 0.95, 1.0, null, langConfig.speechLang, wordAudio)}
                        className={`rounded-xl p-2.5 cursor-pointer transition-all shadow-2xs flex flex-col justify-between ${
                          isPlayingWord
                            ? 'bg-blue-100 border-2 border-blue-600 ring-2 ring-blue-300'
                            : 'bg-white hover:bg-blue-50/70 border border-slate-200/90 hover:border-blue-400'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1">
                          <span className="text-xs font-extrabold text-slate-900">{item.w}</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakText(cleanSpeak, 0.6, 1.0, null, langConfig.speechLang, wordAudio);
                            }}
                            className="px-1.5 py-0.2 rounded bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 text-[10px] font-bold shrink-0"
                          >
                            🐢
                          </button>
                        </div>
                        <div className="text-[10.5px] font-mono text-amber-700 mt-1">{item.pron}</div>
                        <div className="text-[11px] font-bold text-slate-700 mt-0.5">{item.cn}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Cluster Blind Ear Quiz Box */}
                {isClusterQuizActive && (
                  <div className="p-2.5 rounded-xl bg-indigo-50/90 border border-indigo-200 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => speakText(clusterQuiz.wordStr, 0.92, 1.0, null, langConfig.speechLang, getWordAudioUrl(clusterQuiz.wordStr, targetLang))}
                          className="bg-indigo-600 text-white px-2.5 py-1 rounded-lg font-bold text-[11px] flex items-center gap-1"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{t('zero.replayWord')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => speakText(clusterQuiz.wordStr, 0.6, 1.0, null, langConfig.speechLang, getWordAudioUrl(clusterQuiz.wordStr, targetLang))}
                          className="bg-amber-500 text-white px-2 py-1 rounded-lg font-bold text-[11px]"
                        >
                          {t('zero.slowListen')}
                        </button>
                        <span className="font-bold text-indigo-950">
                          {t('zero.clusterQuestion')}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setClusterQuiz(null)}
                        className="text-[11px] text-slate-400 hover:text-slate-600"
                      >
                        {t('zero.closeTest')}
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {cluster.words.map((wItem, wIdx) => {
                        const isPicked = clusterQuiz.guessedIdx === wIdx;
                        const isCorrect = clusterQuiz.targetWordIdx === wIdx;
                        return (
                          <button
                            key={wIdx}
                            type="button"
                            onClick={() =>
                              setClusterQuiz((prev) => ({ ...prev, guessedIdx: wIdx }))
                            }
                            className={`px-2.5 py-1 rounded-lg font-bold border text-[11px] transition-all ${
                              isPicked
                                ? isCorrect
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-rose-600 text-white border-rose-600'
                                : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
                            }`}
                          >
                            {wItem.w}
                          </button>
                        );
                      })}
                      {clusterQuiz.guessedIdx !== null && (
                        <span
                          className={`font-extrabold text-[11px] ml-1 ${
                            clusterQuiz.guessedIdx === clusterQuiz.targetWordIdx
                              ? 'text-emerald-700'
                              : 'text-rose-600'
                          }`}
                        >
                          {clusterQuiz.guessedIdx === clusterQuiz.targetWordIdx
                            ? t('zero.clusterRight')
                            : t('zero.clusterWrong', { w: cluster.words[clusterQuiz.targetWordIdx].w })}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Cluster Chain Recording & Evaluation Drawer */}
                {isClusterPracticing && (
                  <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-emerald-950">
                        {t('zero.clusterEval')}
                        <span className="ml-1 px-2 py-0.5 rounded bg-white border border-emerald-200 text-emerald-800 font-mono">
                          {chainTargetText}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveClusterPracticeIdx(null)}
                        className="text-[11px] text-slate-400 hover:text-slate-600"
                      >
                        {t('zero.closeEval')}
                      </button>
                    </div>
                    <PronunciationEvaluator
                      targetSentence={chainTargetText}
                      targetLang={targetLang}
                      readCount={getReadCount(chainTargetText)}
                      onIncrementCount={onIncrementReadCount}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 底部悬浮连续播放控制条 */}
      <ContinuousPlayerBar
        isPlaying={player.isPlaying}
        isPaused={player.isPaused}
        mode={player.mode}
        onToggleMode={player.toggleMode}
        title={
          subStage === 'decoder'
            ? t('zero.barDecoder', { name: activePhoneticCat?.name || '' })
            : subStage === 'pairs'
              ? t('zero.barPairs', { n: data.minimalPairs.length })
              : t('zero.barClusters', { n: data.soundClusters.length })
        }
        progressText={`${player.currentIndex + 1} / ${currentPlaylist.length}`}
        currentText={player.currentItem?.displayText || player.currentItem?.text}
        currentCn={player.currentItem?.cn}
        onPrev={player.prev}
        onTogglePlay={player.togglePlay}
        onNext={player.next}
        onStop={player.stop}
      />
    </div>
  );
};

