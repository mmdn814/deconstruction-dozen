import React, { useState, useEffect } from 'react';
import { RefreshCw, Volume2, Sparkles, Loader2, X, ChevronDown, ChevronUp } from 'lucide-react';
import { LANGUAGE_CONFIG, speakText, callGemini } from '../lib/core.js';
import { sentencesByLang, scenarioBatchesBySkeleton, buildLegoBlocksForSentence } from '../data/sentences.js';
import { WordWithTooltip } from './SentenceVisualizer.jsx';
import { PronunciationEvaluator } from './PronunciationEvaluator.jsx';
import { useI18n, getNative } from '../i18n/index.js';
import { coreFor, scenarioBatchesFor, legoHintsFor } from '../i18n/content.js';

const TARGET_AI_NAME = { en: 'English', ja: 'Japanese', es: 'Spanish', pt: 'Brazilian Portuguese', de: 'German' };

// --- TAB 3: Sentence Substitution, Zero-Basis Lego Builder & AI Pronunciation Diagnosis ---
export const TabSubstitution = ({
  targetLang,
  initialSkeletonId = 11,
  getReadCount,
  onIncrementReadCount
}) => {
  const { t, native } = useI18n();
  const nativeAi = getNative(native).aiName;
  const targetAi = TARGET_AI_NAME[targetLang];
  const sentences = (sentencesByLang[targetLang] || sentencesByLang.en).map((s) => coreFor(s, targetLang, native));
  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;

  const [selectedSkeletonId, setSelectedSkeletonId] = useState(initialSkeletonId || 11);
  const [showSkeletonList, setShowSkeletonList] = useState(false);
  const [scenarioCat, setScenarioCat] = useState('work'); // 'work' | 'daily' | 'living' | 'travel'
  const [batchIdx, setBatchIdx] = useState(0);
  const [aiCustomBatch, setAiCustomBatch] = useState(null);
  const [loadingBatch, setLoadingBatch] = useState(false);

  const [selectedExampleIdx, setSelectedExampleIdx] = useState(0); // 0..4 or 'custom'
  const [customChineseInput, setCustomChineseInput] = useState('');

  const [inputMode, setInputMode] = useState('lego'); // 'lego' | 'type'
  const [userTranslation, setUserTranslation] = useState('');
  const [selectedLegoTiles, setSelectedLegoTiles] = useState([]);

  const [loadingDiagnosis, setLoadingDiagnosis] = useState(false);
  const [diagnosisResult, setDiagnosisResult] = useState(null);

  useEffect(() => {
    if (initialSkeletonId) {
      setSelectedSkeletonId(initialSkeletonId);
    }
  }, [initialSkeletonId]);

  const currentSkeleton =
    sentences.find((s) => s.id === selectedSkeletonId) || sentences[0];

  const nativeBatches = scenarioBatchesFor(scenarioBatchesBySkeleton.default, native);
  const batchesForCat = nativeBatches[scenarioCat] || nativeBatches.work;
  const currentExamplesList =
    aiCustomBatch || batchesForCat[batchIdx % batchesForCat.length];

  const activeChineseTarget =
    selectedExampleIdx === 'custom'
      ? customChineseInput.trim() || t('sub.customDefault')
      : currentExamplesList[selectedExampleIdx] || currentExamplesList[0];

  const legoData = buildLegoBlocksForSentence(targetLang, selectedSkeletonId, {
    lit: currentSkeleton.lit,
    extraHints: legoHintsFor(targetLang, native)
  });

  useEffect(() => {
    setSelectedLegoTiles([]);
    setUserTranslation('');
    setDiagnosisResult(null);
  }, [selectedSkeletonId, targetLang]);

  const handleCycleBatch = () => {
    setAiCustomBatch(null);
    setBatchIdx((prev) => (prev + 1) % batchesForCat.length);
    setSelectedExampleIdx(0);
  };

  const handleGenerateAiExamples = async () => {
    setLoadingBatch(true);
    const catNames = { work: 'work', daily: 'daily conversation', living: 'living abroad', travel: 'travel' };
    const prompt = `
      Sentence pattern being practiced: #${currentSkeleton.id} "${currentSkeleton.en.join(' ')}" (${currentSkeleton.nat.join(' ')})
      Situation: ${catNames[scenarioCat]}
      Write 5 natural, short sentences in ${nativeAi} that a learner could translate into ${targetAi} using this pattern.
    `;
    const schema = {
      type: 'OBJECT',
      properties: {
        sentences: { type: 'ARRAY', items: { type: 'STRING' } }
      },
      required: ['sentences']
    };
    const res = await callGemini(prompt, 'You are an experienced language course designer. Output JSON only.', schema);
    if (res) {
      try {
        const parsed = JSON.parse(res);
        if (Array.isArray(parsed.sentences) && parsed.sentences.length >= 5) {
          setAiCustomBatch(parsed.sentences.slice(0, 5));
          setSelectedExampleIdx(0);
        }
      } catch (e) {}
    }
    setLoadingBatch(false);
  };

  const handleAddLegoTile = (block) => {
    speakText(block.word, 0.95, 1.0, null, langConfig.speechLang);
    const next = [...selectedLegoTiles, block];
    setSelectedLegoTiles(next);
    setUserTranslation(next.map((b) => b.word).join(' '));
  };

  const handleRemoveLegoTile = (idx) => {
    const next = selectedLegoTiles.filter((_, i) => i !== idx);
    setSelectedLegoTiles(next);
    setUserTranslation(next.map((b) => b.word).join(' '));
  };

  const handleFillRecommendedOrder = () => {
    setUserTranslation(legoData.recommendedOrder);
    speakText(legoData.recommendedOrder, 0.95, 1.0, null, langConfig.speechLang);
  };

  // Ensure words array and full sentence stay 100% synced
  const getSyncedSentenceData = (sentenceStr) => {
    const clean = String(sentenceStr || '').trim();
    const words = clean ? clean.split(/\s+/) : [];
    return { fullSentence: clean, words };
  };

  const handleRunDiagnosis = async () => {
    const attempt = userTranslation.trim() || legoData.recommendedOrder;
    setLoadingDiagnosis(true);

    const prompt = `
      Target language: ${targetAi} (${langConfig.code})
      Sentence pattern #${currentSkeleton.id}: "${currentSkeleton.en.join(' ')}"
      Sentence to translate (in ${nativeAi}): "${activeChineseTarget}"
      The learner's ${targetAi} attempt: "${attempt}"

      Return JSON:
      1. feedback: in ${nativeAi}, say whether the learner used the pattern correctly; point out word-order or grammar strengths and fixes.
      2. standardSentence: the most standard, complete ${targetAi} sentence using this pattern (never drop articles or particles).
      3. alternatives: 2 common alternatives a native speaker would say, each with:
         - sentence: the full ${targetAi} sentence (with all articles / particles)
         - register: a short label in ${nativeAi} for when to use it (e.g. formal business, everyday speech)
         - grammarCompare: in ${nativeAi}, explain how it differs from the base pattern (which phrase, article or particle changed and why).
    `;

    const schema = {
      type: 'OBJECT',
      properties: {
        feedback: { type: 'STRING' },
        standardSentence: { type: 'STRING' },
        alternatives: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              sentence: { type: 'STRING' },
              register: { type: 'STRING' },
              grammarCompare: { type: 'STRING' }
            },
            required: ['sentence', 'register', 'grammarCompare']
          }
        }
      },
      required: ['feedback', 'standardSentence', 'alternatives']
    };

    const res = await callGemini(prompt, `You are a native-level ${targetAi} grammar coach. Reply in ${nativeAi}.`, schema);
    if (res) {
      try {
        const parsed = JSON.parse(res);
        setDiagnosisResult(parsed);
      } catch (e) {}
    } else {
      setDiagnosisResult({
        feedback: t('sub.fallbackFeedback', { id: currentSkeleton.id }),
        standardSentence: currentSkeleton.workplace,
        alternatives: [
          {
            sentence: currentSkeleton.en.join(' '),
            register: t('sub.fallbackRegister'),
            grammarCompare: t('sub.fallbackCompare', { id: currentSkeleton.id, trap: currentSkeleton.trap })
          }
        ]
      });
    }
    setLoadingDiagnosis(false);
  };

  return (
    <div className="space-y-3.5">
      {/* Step 1: Select Core Skeleton */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 min-w-0">
            <h3 className="text-xs font-extrabold text-slate-800 shrink-0">
              {t('sub.step1')}
            </h3>
            <span className="text-xs text-blue-600 font-bold px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 truncate">
              #{currentSkeleton.id} {currentSkeleton.en.join(' ')}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowSkeletonList((prev) => !prev)}
            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 transition-colors"
          >
            <span>{showSkeletonList ? t('sub.hideList') : t('sub.showList')}</span>
            {showSkeletonList ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {showSkeletonList && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 pt-2 border-t border-slate-100 animate-in fade-in duration-150">
            {sentences.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSelectedSkeletonId(s.id);
                  setShowSkeletonList(false);
                }}
                className={`text-left px-2.5 py-1.5 rounded-lg border text-xs transition-all truncate ${
                  selectedSkeletonId === s.id
                    ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-2xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200/80'
                }`}
              >
                <span className="opacity-75 mr-1">{s.id}.</span>
                <span>{s.en.join(' ')}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Step 2: Select Scenario & 5 Target Chinese Sentences + Custom Radio Option */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold text-slate-800">
            {t('sub.step2')}
          </h3>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCycleBatch}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              <span>{t('sub.nextBatch', { n: (batchIdx % batchesForCat.length) + 1, total: batchesForCat.length })}</span>
            </button>
            <button
              type="button"
              onClick={handleGenerateAiExamples}
              disabled={loadingBatch}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold disabled:opacity-50"
            >
              {loadingBatch ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
              <span>{t('sub.aiNew')}</span>
            </button>
          </div>
        </div>

        {/* 4 Category Tabs */}
        <div className="grid grid-cols-4 gap-1.5">
          {[
            { id: 'work', label: t('sub.cat.work') },
            { id: 'daily', label: t('sub.cat.daily') },
            { id: 'living', label: t('sub.cat.living') },
            { id: 'travel', label: t('sub.cat.travel') }
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setScenarioCat(cat.id);
                setAiCustomBatch(null);
                setSelectedExampleIdx(0);
              }}
              className={`py-1.5 rounded-lg text-xs font-bold border transition-all ${
                scenarioCat === cat.id
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 5 Preset Radio Options + 6th Custom Option */}
        <div className="space-y-1.5">
          {currentExamplesList.map((sentenceText, idx) => {
            const isSelected = selectedExampleIdx === idx;
            return (
              <div
                key={idx}
                onClick={() => setSelectedExampleIdx(idx)}
                className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg border cursor-pointer text-xs transition-all ${
                  isSelected
                    ? 'bg-blue-50/80 border-blue-300 text-blue-950 font-bold'
                    : 'bg-white hover:bg-slate-50 border-slate-200/80 text-slate-700'
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                    isSelected ? 'border-blue-600' : 'border-slate-400'
                  }`}
                >
                  {isSelected && <span className="w-2 h-2 rounded-full bg-blue-600" />}
                </span>
                <span>{sentenceText}</span>
              </div>
            );
          })}

          {/* 6th Option: Custom Target Sentence */}
          <div
            onClick={() => setSelectedExampleIdx('custom')}
            className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg border cursor-pointer text-xs transition-all ${
              selectedExampleIdx === 'custom'
                ? 'bg-blue-50/80 border-blue-300 text-blue-950 font-bold'
                : 'bg-white hover:bg-slate-50 border-slate-200/80 text-slate-700'
            }`}
          >
            <span
              className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                selectedExampleIdx === 'custom' ? 'border-blue-600' : 'border-slate-400'
              }`}
            >
              {selectedExampleIdx === 'custom' && <span className="w-2 h-2 rounded-full bg-blue-600" />}
            </span>
            <span>{t('sub.customLabel')}</span>
          </div>
        </div>

        {/* Conditional Display: Only show input box when 'custom' is selected */}
        {selectedExampleIdx === 'custom' ? (
          <input
            type="text"
            value={customChineseInput}
            onChange={(e) => setCustomChineseInput(e.target.value)}
            placeholder={t('sub.customPh')}
            autoFocus
            className="w-full px-3 py-2 rounded-lg border-2 border-blue-500 text-xs focus:outline-none bg-white"
          />
        ) : (
          <div className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200/80 text-[11px] text-slate-600 flex items-center justify-between">
            <span>
              {t('sub.selected')}<strong className="text-slate-800">{activeChineseTarget}</strong>
            </span>
            <span className="text-blue-600 font-semibold">{t('sub.goStep3')}</span>
          </div>
        )}
      </div>

      {/* Step 3: Zero-Basis Lego Builder Mode OR Free Typing Mode */}
      <div className="bg-white rounded-xl border-l-4 border-l-blue-600 border border-slate-200 p-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold text-slate-800">
            {t('sub.step3', { lang: t(`lang.${targetLang}`) })}
          </h3>

          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setInputMode('lego')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                inputMode === 'lego'
                  ? 'bg-white text-blue-600 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('sub.lego')}
            </button>
            <button
              type="button"
              onClick={() => setInputMode('type')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                inputMode === 'type'
                  ? 'bg-white text-blue-600 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('sub.typing')}
            </button>
          </div>
        </div>

        {inputMode === 'lego' ? (
          <div className="space-y-2.5">
            {/* Assembled Sentence Tray */}
            <div className="min-h-[46px] p-2 rounded-xl bg-slate-50 border border-dashed border-slate-300 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {selectedLegoTiles.length === 0 ? (
                  <span className="text-xs text-slate-400">
                    {t('sub.legoHint')}
                  </span>
                ) : (
                  selectedLegoTiles.map((tile, idx) => (
                    <button
                      key={`${tile.id}-${idx}`}
                      type="button"
                      onClick={() => handleRemoveLegoTile(idx)}
                      className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center gap-1 shadow-2xs hover:bg-rose-600 transition-colors"
                      title={t('sub.removeTile')}
                    >
                      <span>{tile.word}</span>
                      <X className="w-3 h-3 opacity-80" />
                    </button>
                  ))
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleFillRecommendedOrder}
                  className="px-2 py-1 rounded-md bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-bold"
                >
                  {t('sub.showOrder')}
                </button>
                {selectedLegoTiles.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedLegoTiles([]);
                      setUserTranslation('');
                    }}
                    className="px-2 py-1 rounded-md bg-slate-200 hover:bg-slate-300 text-slate-700 text-[11px] font-bold"
                  >
                    {t('sub.clear')}
                  </button>
                )}
              </div>
            </div>

            {/* Available Word Blocks */}
            <div className="flex flex-wrap gap-1.5">
              {legoData.blocks.map((block) => (
                <button
                  key={block.id}
                  type="button"
                  onClick={() => handleAddLegoTile(block)}
                  className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-400 transition-all shadow-2xs text-left"
                >
                  <div className="text-xs font-extrabold text-slate-900">{block.word}</div>
                  <div className="text-[10px] text-slate-400">{block.hint}</div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <textarea
            rows={2}
            value={userTranslation}
            onChange={(e) => setUserTranslation(e.target.value)}
            placeholder={t('sub.typePh', { pattern: currentSkeleton.en.join(' '), lang: t(`lang.${targetLang}`) })}
            className="w-full p-2.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
          />
        )}
      </div>

      {/* Submit Button */}
      <button
        type="button"
        onClick={handleRunDiagnosis}
        disabled={loadingDiagnosis}
        className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-xs disabled:opacity-60 transition-all"
      >
        {loadingDiagnosis ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{t('sub.diagnosing')}</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            <span>{t('sub.diagnose')}</span>
          </>
        )}
      </button>

      {/* AI Diagnosis & Native Alternatives Result */}
      {diagnosisResult && (
        <div className="bg-white rounded-xl border border-slate-200 p-3.5 space-y-3.5">
          <div className="bg-blue-50/70 border border-blue-200/80 rounded-lg p-2.5 text-xs text-slate-700 leading-relaxed">
            <strong className="text-blue-700">{t('sub.diagnosisLabel')}</strong>
            {diagnosisResult.feedback}
          </div>

          {/* Standard Skeleton Match Sentence */}
          {(() => {
            const syncedStd = getSyncedSentenceData(diagnosisResult.standardSentence);
            return (
              <div className="border border-stone-200/90 rounded-xl p-3 space-y-2 bg-stone-50/50 shadow-2xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-emerald-700">
                    {t('sub.standard')}
                  </span>
                </div>

                <div className="flex items-center flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => speakText(syncedStd.fullSentence, 0.95, 1.0, null, langConfig.speechLang)}
                    className="p-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  {syncedStd.words.map((w, idx) => (
                    <WordWithTooltip key={idx} word={w} targetLang={targetLang} />
                  ))}
                  <button
                    type="button"
                    onClick={() => speakText(syncedStd.fullSentence, 0.62, 1.0, null, langConfig.speechLang)}
                    className="px-2 py-0.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 text-[10.5px] font-bold transition-colors"
                  >
                    {t('common.slow')}
                  </button>
                </div>

                <PronunciationEvaluator
                  targetSentence={syncedStd.fullSentence}
                  targetLang={targetLang}
                  readCount={getReadCount(syncedStd.fullSentence)}
                  onIncrementCount={onIncrementReadCount}
                />
              </div>
            );
          })()}

          {/* Native Alternatives with Grammar & Register Comparison */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-extrabold text-stone-800">
              {t('sub.alternatives')}
            </h4>

            {(diagnosisResult.alternatives || []).map((alt, idx) => {
              const syncedAlt = getSyncedSentenceData(alt.sentence);
              return (
                <div
                  key={idx}
                  className="border border-stone-200/90 rounded-xl p-3 space-y-2 bg-stone-50/40 shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakText(syncedAlt.fullSentence, 0.95, 1.0, null, langConfig.speechLang)}
                        className="p-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      {syncedAlt.words.map((w, wIdx) => (
                        <WordWithTooltip key={wIdx} word={w} targetLang={targetLang} />
                      ))}
                      <button
                        type="button"
                        onClick={() => speakText(syncedAlt.fullSentence, 0.62, 1.0, null, langConfig.speechLang)}
                        className="px-2 py-0.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 text-[10.5px] font-bold transition-colors"
                      >
                        {t('common.slow')}
                      </button>
                      {alt.register && (
                        <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10.5px] font-bold">
                          {alt.register}
                        </span>
                      )}
                    </div>
                  </div>

                  {alt.grammarCompare && (
                    <div className="bg-amber-50/70 border border-amber-200/70 rounded-lg p-2 text-[11px] text-stone-700 leading-relaxed">
                      💡 <strong>{t('sub.compareLabel')}</strong>
                      {alt.grammarCompare}
                    </div>
                  )}

                  <PronunciationEvaluator
                    targetSentence={syncedAlt.fullSentence}
                    targetLang={targetLang}
                    readCount={getReadCount(syncedAlt.fullSentence)}
                    onIncrementCount={onIncrementReadCount}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

