import React, { useState, useEffect, useMemo } from 'react';
import { Volume2, ChevronDown, ChevronUp, Headphones, Mic } from 'lucide-react';
import { LANGUAGE_CONFIG, speakText, scrollIntoViewComfortably } from '../lib/core.js';
import { sentencesByLang } from '../data/sentences.js';
import { MiniSentenceVisualizer, WordWithTooltip } from './SentenceVisualizer.jsx';
import { useContinuousPlayer } from '../hooks/useContinuousPlayer.js';
import { ContinuousPlayerBar } from './ContinuousPlayerBar.jsx';
import { CoreSentenceDetail } from './CoreSentenceDetail.jsx';
import { useI18n } from '../i18n/index.js';
import { coreFor } from '../i18n/content.js';
import { SentenceBlocks, useSentenceView, ViewToggle, BlocksHint } from './SentenceBlocks.jsx';
import { blocksFor } from '../data/sentenceBlocks.js';

export const MASTERY_TARGET = 20;
export const coreText = (item, lang) => (lang === 'ja' ? item.en.join('') : item.en.join(' '));

// 按学习者母语取这一句的讲解（逐字直译、意译、连线、易错点）：内容在 src/content/<母语>/sentences.js，
// 没有时用原来的中文版本
export const coreView = (item, native, lang) => coreFor(item, lang, native);

// 卡片底部的练习入口：变时态 / 扩句 / 造句 / 跟读进度
const PracticeRow = ({ readCount, onOpen }) => {
  const { t } = useI18n();
  return (
  <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-stone-100">
    {[
      ['tense', t('practice.tense')],
      ['expand', t('practice.expand')],
      ['build', t('practice.build')],
      ['shadow', t('practice.shadow', { n: Math.min(readCount, MASTERY_TARGET), target: MASTERY_TARGET })]
    ].map(([tab, label]) => (
      <button
        key={tab}
        type="button"
        onClick={() => onOpen(tab)}
        className={`px-2 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
          tab === 'shadow' && readCount >= MASTERY_TARGET
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
            : 'bg-white hover:bg-blue-50 text-slate-600 hover:text-blue-700 border-slate-200'
        }`}
      >
        {label}
      </button>
    ))}
  </div>
  );
};

// 一张 12 金句拆解卡片（彩色连线、悬停释义、常速/慢速、避坑与职场演进）
export const DeconstructionCard = ({ item: rawItem, targetLang, isExpanded, onToggle, isCurrentActive = false, footer = null, showHint = false }) => {
  const { t, native } = useI18n();
  const [view, setView] = useSentenceView();
  const hasBlocks = !!blocksFor(targetLang, rawItem.id);
  const item = coreView(rawItem, native, targetLang);
  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;
  const fullCoreSentence = targetLang === 'ja' ? item.en.join('') : item.en.join(' ');
  const workplaceWords = item.workplace.split(' ');
  const coreAudioUrl = `/audio/core/${targetLang}/core_${item.id}.mp3`;
  const workplaceAudioUrl = `/audio/core/${targetLang}/workplace_${item.id}.mp3`;
  const toggleExpand = onToggle;

  return (
    <div
      id={`sentence-${item.id}`}
      className={`rounded-xl border transition-all p-3.5 flex flex-col justify-between space-y-2.5 shadow-2xs ${
        isCurrentActive
          ? 'bg-blue-50/20 border-blue-500 ring-2 ring-blue-400/90 shadow-md'
          : 'bg-white border-stone-200/90 hover:border-stone-300'
      }`}
    >
      {/* Top Area: Number Badge + 3-Layer Colored Line Visualizer + Normal/Slow Audio */}
      <div className="flex items-start gap-2.5">
        <div className="w-6 h-6 rounded-lg bg-blue-50 border border-blue-200/80 text-blue-600 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
          {item.id}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10.5px] font-semibold text-stone-400 truncate">
              {hasBlocks && view === 'blocks' ? '' : t('dec.hover')}
            </span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => speakText(fullCoreSentence, 0.95, 1.0, null, langConfig.speechLang, coreAudioUrl)}
                className="p-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
                title={t('dec.normalTitle')}
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => speakText(fullCoreSentence, 0.62, 1.0, null, langConfig.speechLang, coreAudioUrl)}
                className="px-1.5 py-0.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 text-[10.5px] font-bold transition-colors"
                title={t('dec.slowTitle')}
              >
                {t('common.slow')}
              </button>
            </div>
          </div>

          {hasBlocks && (
            <div className="mb-1.5">
              <ViewToggle view={view} onChange={setView} />
            </div>
          )}
          {hasBlocks && view === 'blocks' ? (
            <div className="space-y-1.5">
              <SentenceBlocks lang={targetLang} id={item.id} />
              <p className="text-xs text-stone-600">= {item.cn}</p>
              {showHint && <BlocksHint lang={targetLang} />}
            </div>
          ) : (
            <MiniSentenceVisualizer
              en={item.en}
              lit={item.lit}
              nat={item.nat}
              mapping={item.mapping}
              targetLang={targetLang}
            />
          )}
        </div>
      </div>

      {/* Bottom Area: Toggleable Trap & Workplace Example */}
      <div className="pt-2 border-t border-stone-100 space-y-1.5 text-xs">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => toggleExpand(item.id)}
            className="text-[11px] font-bold text-stone-500 hover:text-stone-800 flex items-center gap-1 transition-colors"
          >
            <span>{isExpanded ? t('dec.collapse') : t('dec.expand')}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {isExpanded && (
          <div className="space-y-1.5 pt-1 animate-in fade-in duration-150">
            <div className="flex items-start gap-2">
              <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200/70 font-bold text-[10.5px] shrink-0 mt-0.5">
                {t('dec.trap')}
              </span>
              <p className="text-stone-600 leading-relaxed text-[11.5px]">{item.trap}</p>
            </div>

            <div className="bg-stone-50/80 rounded-lg p-2 border border-stone-200/60 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center flex-wrap gap-1 min-w-0">
                  <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200/70 font-bold text-[10.5px] shrink-0 mr-1">
                    {t('dec.work')}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakText(item.workplace, 0.95, 1.0, null, langConfig.speechLang, workplaceAudioUrl)}
                    className="text-emerald-600 hover:text-emerald-700 p-0.5 shrink-0"
                    title={t('dec.workTitle')}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                  {workplaceWords.map((w, idx) => (
                    <WordWithTooltip key={idx} word={w} targetLang={targetLang} />
                  ))}
                  <button
                    type="button"
                    onClick={() => speakText(item.workplace, 0.62, 1.0, null, langConfig.speechLang, workplaceAudioUrl)}
                    className="px-1.5 py-0.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 text-[10px] font-bold ml-1 shrink-0"
                  >
                    {t('common.slow')}
                  </button>
                </div>
              </div>

              {item.workplaceCn && (
                <div className="text-xs text-stone-600 flex items-center gap-2 border-t border-stone-200/60 pt-1.5 mt-1">
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/70 px-1.5 py-0.5 rounded shrink-0">
                    {t('dec.gloss')}
                  </span>
                  <span className="text-stone-700 font-medium">{item.workplaceCn}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      {footer}
    </div>
  );
};

// --- TAB 2: 12 Sentences Deconstruction (2-Column Grid with Expandable Trap & Workplace) ---
export const TabDeconstruction = ({ targetLang, getReadCount, onIncrementReadCount }) => {
  const { t, native } = useI18n();
  const sentences = sentencesByLang[targetLang] || sentencesByLang.en;
  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;
  const [expandedMap, setExpandedMap] = useState({});
  const [detail, setDetail] = useState(null); // { id, tab } 打开某一句的练习页

  const player = useContinuousPlayer();

  const playlist = useMemo(() => {
    return sentences.map((s) => {
      const fullText = targetLang === 'ja' ? s.en.join('') : s.en.join(' ');
      return {
        id: s.id,
        text: fullText,
        cn: s.cn,
        audioUrl: `/audio/core/${targetLang}/core_${s.id}.mp3`,
        speechLang: langConfig.speechLang,
        title: t('dec.itemTitle', { id: s.id, gloss: coreView(s, native, targetLang).cn })
      };
    });
  }, [sentences, targetLang, langConfig.speechLang, native, t]);

  useEffect(() => {
    if (player.isPlaying && player.currentItem) {
      const el = document.getElementById(`sentence-${player.currentItem.id}`);
      if (el) {
        scrollIntoViewComfortably(el);
      }
    }
  }, [player.currentItem, player.isPlaying]);

  useEffect(() => {
    player.stop();
  }, [targetLang]);

  const toggleExpand = (id) => {
    setExpandedMap((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  if (detail) {
    return (
      <CoreSentenceDetail
        targetLang={targetLang}
        sentenceId={detail.id}
        initialTab={detail.tab}
        onBack={() => setDetail(null)}
        onSwitch={(id) => setDetail((d) => ({ ...d, id }))}
        getReadCount={getReadCount}
        onIncrementReadCount={onIncrementReadCount}
      />
    );
  }

  return (
    <div className="space-y-3">
      <BlocksHint lang={targetLang} />
      {/* Top Controller Bar */}
      <div className="bg-stone-50/80 border border-stone-200/90 rounded-xl p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
          <span className="text-[11px] font-bold text-stone-500 shrink-0 mr-1">{t('dec.jump')}</span>
          {sentences.map((s) => (
            <a
              key={s.id}
              href={`#sentence-${s.id}`}
              className="px-2 py-0.5 rounded-md bg-white hover:bg-stone-100 text-stone-700 hover:text-blue-600 text-xs font-bold border border-stone-200 shrink-0 transition-colors shadow-2xs"
            >
              #{s.id}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto flex-wrap">
          {/* 两个直接连读按钮：磨耳朵 (1.2s) vs 跟读留白 (3.0s) */}
          <button
            type="button"
            onClick={() => player.startOrToggle(playlist, 0, 'listen')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 transition-all shadow-2xs ${
              player.isPlaying && player.mode === 'listen'
                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200'
                : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200'
            }`}
            title={t('dec.listenTitle')}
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
            onClick={() => player.startOrToggle(playlist, 0, 'shadow')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-black flex items-center gap-1.5 transition-all shadow-2xs ${
              player.isPlaying && player.mode === 'shadow'
                ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-200'
                : 'bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200'
            }`}
            title={t('dec.shadowTitle')}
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

      {/* 2-Column Sentence Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {sentences.map((item) => (
          <DeconstructionCard
            key={item.id}
            item={item}
            targetLang={targetLang}
            isExpanded={!!expandedMap[item.id]}
            onToggle={toggleExpand}
            isCurrentActive={player.isPlaying && player.currentItem?.id === item.id}
            footer={
              <PracticeRow
                readCount={getReadCount ? getReadCount(coreText(item, targetLang)) : 0}
                onOpen={(tab) => setDetail({ id: item.id, tab })}
              />
            }
          />
        ))}
      </div>

      {/* 底部悬浮连续播放控制条 */}
      <ContinuousPlayerBar
        isPlaying={player.isPlaying}
        isPaused={player.isPaused}
        mode={player.mode}
        onToggleMode={player.toggleMode}
        title={player.currentItem?.title || t('dec.barTitle')}
        progressText={`${player.currentIndex + 1} / ${playlist.length}`}
        currentText={player.currentItem?.text}
        currentCn={player.currentItem?.cn}
        onPrev={player.prev}
        onTogglePlay={player.togglePlay}
        onNext={player.next}
        onStop={player.stop}
      />
    </div>
  );
};
