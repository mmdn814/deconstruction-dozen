import React, { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, Volume2, Headphones, Mic, Eye, EyeOff } from 'lucide-react';
import { LANGUAGE_CONFIG, speakText, scrollIntoViewComfortably } from '../lib/core.js';
import { sentencesByLang } from '../data/sentences.js';
import { CORE_KANA_JA } from '../data/drills.js';
import { drillsFor } from '../i18n/content.js';
import { getDrillAudio } from '../data/drillAudio.js';
import { DeconstructionCard, MASTERY_TARGET, coreText, coreView } from './TabDeconstruction.jsx';
import { TabSubstitution } from './TabSubstitution.jsx';
import { PronunciationEvaluator } from './PronunciationEvaluator.jsx';
import { ReadingText } from './ReadingText.jsx';
import { useI18n, localized } from '../i18n/index.js';
import { useContinuousPlayer } from '../hooks/useContinuousPlayer.js';
import { ContinuousPlayerBar } from './ContinuousPlayerBar.jsx';
import { SentenceBlocks, useSentenceView, ViewToggle, BlocksHint } from './SentenceBlocks.jsx';
import { expandBlocksFor } from '../data/expandBlocks.js';

const TABS = ['break', 'tense', 'expand', 'build'];

const FORM_STYLE = [
  'bg-emerald-50 text-emerald-700 border-emerald-200',
  'bg-rose-50 text-rose-700 border-rose-200',
  'bg-sky-50 text-sky-700 border-sky-200'
];

// 一行练习句：注音 + 常速 / 慢速 + 中文
const DrillLine = ({ row, lang, speechLang, showZh, active, badge, blocks = null }) => {
  const { t, native } = useI18n();
  const audio = getDrillAudio(row.key);
  const speak = (rate) => speakText(row.text, rate, 1.0, null, speechLang, audio?.url);
  return (
    <div
      id={`drill-${row.key}`}
      className={`flex items-start gap-2 px-2.5 py-2 rounded-lg border transition-all ${blocks ? 'flex-wrap sm:flex-nowrap' : ''} ${
        active ? 'border-blue-500 ring-2 ring-blue-300 bg-blue-50/30' : 'border-slate-200 bg-white'
      }`}
    >
      {badge}
      <div className={`flex-1 min-w-0 space-y-1 ${blocks ? 'basis-full order-last sm:basis-auto sm:order-none' : ''}`}>
        {blocks ? (
          <SentenceBlocks lang={lang} blocks={blocks} />
        ) : (
          <button type="button" onClick={() => speak(0.95)} className="text-left block">
            <ReadingText text={row.text} lang={lang} kana={row.kana} size="md" />
          </button>
        )}
        {showZh && <div className="text-[11.5px] text-slate-600">{localized(row.zh, native)}</div>}
      </div>
      <div className="flex items-center gap-1 shrink-0 ml-auto">
        <button
          type="button"
          onClick={() => speak(0.95)}
          className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600"
          title={t('common.normal')}
        >
          <Volume2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => speak(0.6)}
          className="px-1.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 text-[10.5px] font-bold"
          title={t('common.slow')}
        >
          🐢
        </button>
      </div>
    </div>
  );
};

export const CoreSentenceDetail = ({
  targetLang,
  sentenceId,
  initialTab = 'break',
  onBack,
  onSwitch,
  getReadCount,
  onIncrementReadCount
}) => {
  const { t, native } = useI18n();
  const sentences = sentencesByLang[targetLang] || sentencesByLang.en;
  const item = coreView(sentences.find((s) => s.id === sentenceId) || sentences[0], native, targetLang);
  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;
  const [tab, setTab] = useState(initialTab === 'shadow' ? 'break' : initialTab);
  const [showZh, setShowZh] = useState(true);
  const [expanded, setExpanded] = useState(true);
  const player = useContinuousPlayer();
  const [view, setView] = useSentenceView();

  const text = coreText(item, targetLang);
  const readCount = getReadCount ? getReadCount(text) : 0;
  const drills = useMemo(() => drillsFor(targetLang, item.id, native), [targetLang, item.id, native]);

  useEffect(() => {
    player.stop();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [sentenceId, targetLang, tab]);

  const playlist = useMemo(() => {
    const rows =
      tab === 'tense'
        ? drills.tenses.flatMap((g) => g.rows.map((r) => ({ ...r, group: localized(g.label, native) })))
        : drills.expand.map((r) => ({ ...r, group: localized(r.label, native) }));
    return rows.map((r) => ({
      id: r.key,
      type: 'sentence',
      text: r.text,
      cn: localized(r.zh, native),
      title: r.group,
      audioUrl: getDrillAudio(r.key)?.url,
      speechLang: langConfig.speechLang
    }));
  }, [tab, drills, langConfig.speechLang, native]);

  useEffect(() => {
    if (!player.isPlaying || !player.currentItem) return;
    requestAnimationFrame(() => {
      const el = document.getElementById(`drill-${player.currentItem.id}`);
      if (el) scrollIntoViewComfortably(el);
    });
  }, [player.currentItem, player.isPlaying]);

  const activeKey = player.isPlaying ? player.currentItem?.id : null;

  const playButtons = (
    <div className="flex items-center gap-1.5">
      {[
        ['listen', Headphones, t('common.listen'), 'bg-blue-600 text-white', 'bg-blue-50 text-blue-700 border border-blue-200'],
        ['shadow', Mic, t('common.shadowPlay'), 'bg-purple-600 text-white', 'bg-purple-50 text-purple-700 border border-purple-200']
      ].map(([mode, Icon, label, on, off]) => {
        const active = player.isPlaying && player.mode === mode;
        return (
          <button
            key={mode}
            type="button"
            onClick={() => player.startOrToggle(playlist, 0, mode)}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-black ${active ? on : off}`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{active ? (player.isPaused ? t('common.resume') : t('common.pause')) : label}</span>
          </button>
        );
      })}
      <button
        type="button"
        onClick={() => setShowZh((v) => !v)}
        className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-slate-500 hover:bg-slate-100 text-xs font-bold"
      >
        {showZh ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
        <span>{showZh ? t('common.glossHide') : t('common.glossShow')}</span>
      </button>
    </div>
  );

  return (
    <div className="space-y-3">
      {/* 返回 + 切换句子 */}
      <div className="bg-stone-50/80 border border-stone-200/90 rounded-xl p-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t('detail.back')}</span>
        </button>
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
          {sentences.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onSwitch(s.id)}
              className={`px-2 py-0.5 rounded-md text-xs font-bold border shrink-0 ${
                s.id === item.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-stone-700 border-stone-200 hover:text-blue-600'
              }`}
            >
              #{s.id}
            </button>
          ))}
        </div>
      </div>

      {/* 本句 */}
      <div className="bg-white border border-blue-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-1 min-w-0">
          <div className="text-[10.5px] font-bold text-blue-600">{t('detail.label', { id: item.id })}</div>
          <ReadingText text={text} lang={targetLang} kana={targetLang === 'ja' ? CORE_KANA_JA[item.id] : undefined} size="lg" />
          <div className="text-xs text-slate-600">{item.cn}</div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => speakText(text, 0.95, 1.0, null, langConfig.speechLang, `/audio/core/${targetLang}/core_${item.id}.mp3`)}
            className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600"
          >
            <Volume2 className="w-4 h-4" />
          </button>
          <span
            className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${
              readCount >= MASTERY_TARGET ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-500 border-slate-200'
            }`}
          >
            {t('detail.count', { n: Math.min(readCount, MASTERY_TARGET), target: MASTERY_TARGET })}
          </span>
        </div>
      </div>

      {/* 分页 */}
      <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl border border-stone-200/80 overflow-x-auto scrollbar-none">
        {TABS.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
              tab === id ? 'bg-white text-blue-700 shadow-2xs' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {t(`detail.tab.${id}`)}
          </button>
        ))}
      </div>

      {tab === 'break' && (
        <div className="space-y-3">
          <DeconstructionCard
            showHint
            item={item}
            targetLang={targetLang}
            isExpanded={expanded}
            onToggle={() => setExpanded((v) => !v)}
          />
          <div className="bg-white border border-rose-200 rounded-xl p-3 space-y-2">
            <div className="text-xs font-black text-rose-700">{t('detail.shadowHead', { n: MASTERY_TARGET })}</div>
            <PronunciationEvaluator
              targetSentence={text}
              targetLang={targetLang}
              readCount={readCount}
              onIncrementCount={onIncrementReadCount}
            />
          </div>
        </div>
      )}

      {tab === 'tense' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11.5px] text-slate-600 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 flex-1 min-w-[240px]">
              💡 {localized(drills.note, native)}
            </p>
            {playButtons}
          </div>
          {drills.tenses.map((g) => (
            <div key={g.tense} className="space-y-1.5">
              <div className="text-xs font-black text-slate-800 flex items-center gap-2">
                <span>{localized(g.label, native)}</span>
                <span className="flex-1 border-t border-dashed border-slate-300" />
              </div>
              {g.rows.map((row, i) => (
                <DrillLine
                  key={row.key}
                  row={row}
                  lang={targetLang}
                  speechLang={langConfig.speechLang}
                  showZh={showZh}
                  active={activeKey === row.key}
                  badge={
                    <span className={`px-1.5 py-0.5 rounded border text-[10px] font-bold shrink-0 mt-1 ${FORM_STYLE[i] || FORM_STYLE[0]}`}>
                      {localized(row.form, native)}
                    </span>
                  }
                />
              ))}
            </div>
          ))}
        </div>
      )}

      {tab === 'expand' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11.5px] text-slate-600 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 flex-1 min-w-[240px]">
              💡 {drills.expandNote}
            </p>
            {playButtons}
          </div>
          {expandBlocksFor(targetLang, item.id, 0) && (
            <div className="flex flex-wrap items-center gap-2">
              <ViewToggle view={view} onChange={setView} />
              {view === 'blocks' && (
                <div className="flex-1 min-w-[200px]">
                  <BlocksHint lang={targetLang} extra="mods" />
                </div>
              )}
            </div>
          )}
          <div className="space-y-1.5">
            {drills.expand.map((row, i) => (
              <DrillLine
                key={row.key}
                row={row}
                lang={targetLang}
                speechLang={langConfig.speechLang}
                showZh={showZh}
                active={activeKey === row.key}
                blocks={view === 'blocks' ? expandBlocksFor(targetLang, item.id, i) : null}
                badge={
                  <div className="flex sm:flex-col items-center gap-1 sm:gap-0 shrink-0 mt-0.5 sm:w-16">
                    <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-black flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="text-[9.5px] font-bold text-indigo-700 text-center leading-tight sm:mt-0.5">{localized(row.label, native)}</span>
                  </div>
                }
              />
            ))}
          </div>
        </div>
      )}

      {tab === 'build' && (
        <TabSubstitution
          key={`${targetLang}-${item.id}`}
          targetLang={targetLang}
          initialSkeletonId={item.id}
          getReadCount={getReadCount}
          onIncrementReadCount={onIncrementReadCount}
        />
      )}

      {(tab === 'tense' || tab === 'expand') && (
        <ContinuousPlayerBar
          isPlaying={player.isPlaying}
          isPaused={player.isPaused}
          mode={player.mode}
          onToggleMode={player.toggleMode}
          title={t('detail.barTitle', { id: item.id, group: player.currentItem?.title || '' })}
          progressText={`${player.currentIndex + 1} / ${playlist.length}`}
          currentText={player.currentItem?.text}
          currentCn={player.currentItem?.cn}
          onPrev={player.prev}
          onTogglePlay={player.togglePlay}
          onNext={player.next}
          onStop={player.stop}
        />
      )}
    </div>
  );
};
