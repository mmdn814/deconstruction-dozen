import React, { useState, useEffect, useMemo } from 'react';
import { Volume2, Mic, Eye, EyeOff, ChevronLeft, ChevronRight, Headphones } from 'lucide-react';
import { LANGUAGE_CONFIG, speakText, scrollIntoViewComfortably } from '../lib/core.js';
import { LADDER_LESSONS, LADDER_TOTAL, getLadderAudio } from '../data/ladder/index.js';
import { PronunciationEvaluator } from './PronunciationEvaluator.jsx';
import { useContinuousPlayer } from '../hooks/useContinuousPlayer.js';
import { ContinuousPlayerBar } from './ContinuousPlayerBar.jsx';
import { ReadingText } from './ReadingText.jsx';
import { useI18n, localized } from '../i18n/index.js';
import { PICTURE_STAGES, SceneArt } from '../data/pictures.jsx';
import { ladderNotePt } from '../i18n/content.js';

// 13 阶小人图放进对应的课，作为“看图热身”
const STAGE_TO_LESSON = {
  who: 'l01',
  here_there: 'l02',
  this_that: 'l03',
  these_those: 'l04',
  prepositions: 'l08',
  body_parts: 'l11',
  actions: 'l13',
  tenses: 'l14',
  motion_from_to: 'l15',
  in_into_out: 'l16',
  time: 'l17',
  sizes: 'l23',
  routines: 'l30'
};

const STAGE_SCENES = (() => {
  const byLesson = {};
  let globalIdx = 0;
  PICTURE_STAGES.forEach((stg) => {
    stg.scenes.forEach((scene) => {
      const lessonId = STAGE_TO_LESSON[stg.id];
      if (lessonId) (byLesson[lessonId] = byLesson[lessonId] || []).push({ ...scene, globalIdx, stageTitle: stg.title });
      globalIdx += 1;
    });
  });
  return byLesson;
})();

const PHASE_STYLE = {
  将要: 'bg-sky-100 text-sky-700 border-sky-200',
  正在: 'bg-amber-100 text-amber-700 border-amber-200',
  完成: 'bg-emerald-100 text-emerald-700 border-emerald-200'
};

const PictureWarmup = ({ scenes, targetLang, speechLang }) => {
  const { t, native } = useI18n();
  // 小人图的释义：中文用 cn，其他母语直接用该语言那一行的句子
  const glossOf = (scene) => (native === 'zh' ? scene.cn : scene[native]?.text || scene.cn);
  const [showZh, setShowZh] = useState(false);
  return (
    <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-2.5 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-black text-amber-800">{t('ladder.warmup')}</span>
        <button
          type="button"
          onClick={() => setShowZh((v) => !v)}
          className="text-[11px] font-bold text-slate-500 hover:text-slate-800"
        >
          {showZh ? t('common.glossHide') : t('common.glossShow')}
        </button>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
        {scenes.map((scene) => {
          const line = scene[targetLang] || scene.en;
          const audioUrl = `/audio/stages/${targetLang}/scene_${scene.globalIdx}.mp3`;
          const say = () => speakText(line.say, 0.9, 1.0, null, speechLang, audioUrl);
          return (
            <button
              key={scene.globalIdx}
              type="button"
              onClick={say}
              className="bg-white border border-slate-200 hover:border-amber-400 rounded-lg p-1.5 text-left space-y-1"
            >
              <div className="relative">
                <SceneArt name={scene.art} />
                {scene.phase && (
                  <span className={`absolute top-1 left-1 px-1 py-0.5 rounded border text-[9.5px] font-bold ${PHASE_STYLE[scene.phase]}`}>
                    {scene.phase}
                  </span>
                )}
              </div>
              {targetLang === 'ja' ? (
                <ReadingText text={line.say} lang="ja" kana={line.text.replace(/\s/g, '')} size="sm" />
              ) : (
                <ReadingText text={line.text} lang={targetLang} size="sm" />
              )}
              {showZh && <div className="text-[10.5px] text-slate-500">{glossOf(scene)}</div>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// 句子阶梯：40 课原创分级短句，纯文字 + 音频。
// 音频优先用 Tatoeba 真人录音，没有的再用合成音；两者都没有时用浏览器朗读。
const AudioBadge = ({ audio }) => {
  const { t } = useI18n();
  if (!audio) return null;
  if (audio.src === 'tatoeba') {
    return (
      <a
        href={audio.attribution || `https://tatoeba.org/sentences/show/${audio.id}`}
        target="_blank"
        rel="noreferrer"
        className="px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold hover:bg-emerald-100"
        title={t('ladder.realTitle', { user: audio.user, license: audio.license })}
      >
        {t('ladder.real', { user: audio.user })}
      </a>
    );
  }
  return (
    <span
      className="px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-500 border border-slate-200 text-[10px] font-bold"
      title={t('ladder.ttsTitle')}
    >
      {t('ladder.tts')}
    </span>
  );
};

export const SentenceLadder = ({ targetLang, getReadCount, onIncrementReadCount }) => {
  const { t, native } = useI18n();
  // 释义用学习者的母语：常用句子本身就有英、中、日、西四种语言
  const glossOf = (s) => s[native] ?? s.zh;
  const [lessonIdx, setLessonIdx] = useState(0);
  const [shownZh, setShownZh] = useState({});
  const [practiceKey, setPracticeKey] = useState(null);

  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;
  const lesson = LADDER_LESSONS[lessonIdx];
  const player = useContinuousPlayer();

  useEffect(() => {
    setPracticeKey(null);
    setShownZh({});
  }, [lessonIdx, targetLang]);

  useEffect(() => {
    player.stop();
  }, [targetLang]);

  const playlist = useMemo(() => {
    const list = [];
    LADDER_LESSONS.forEach((l, lIdx) => {
      l.sentences.forEach((s) => {
        const audio = getLadderAudio(s.key, targetLang);
        list.push({
          id: s.key,
          lessonIdx: lIdx,
          lessonTitle: localized(l.title, native),
          type: 'sentence',
          text: s[targetLang] || s.en,
          cn: glossOf(s),
          audioUrl: audio?.url,
          speechLang: langConfig.speechLang
        });
      });
    });
    return list;
  }, [targetLang, langConfig.speechLang, native]);

  // 连读时自动翻课并跟随滚动
  useEffect(() => {
    if (!player.isPlaying || !player.currentItem) return;
    if (player.currentItem.lessonIdx !== lessonIdx) setLessonIdx(player.currentItem.lessonIdx);
    requestAnimationFrame(() => {
      const el = document.getElementById(`ladder-${player.currentItem.id}`);
      if (el) scrollIntoViewComfortably(el);
    });
  }, [player.currentItem, player.isPlaying]);

  const goLesson = (idx) => {
    setLessonIdx(Math.max(0, Math.min(LADDER_LESSONS.length - 1, idx)));
  };

  const handleAutoPlay = (targetMode) => {
    const startIdx = Math.max(0, playlist.findIndex((item) => item.lessonIdx >= lessonIdx));
    player.startOrToggle(playlist, startIdx, targetMode);
  };

  const playButton = (targetMode, Icon, idle, colors) => {
    const active = player.isPlaying && player.mode === targetMode;
    return (
      <button
        type="button"
        onClick={() => handleAutoPlay(targetMode)}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-black transition-all shadow-2xs ${
          active ? colors.active : colors.idle
        }`}
      >
        <Icon className="w-3.5 h-3.5" />
        <span>{active ? (player.isPaused ? t('common.resume') : t('common.pause')) : idle}</span>
      </button>
    );
  };

  return (
    <div className="space-y-3">
      {/* 选课与连读 */}
      <div className="bg-white/95 border border-amber-200/80 rounded-xl p-2 flex flex-wrap items-center justify-between gap-2 shadow-2xs">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={lessonIdx <= 0}
            onClick={() => goLesson(lessonIdx - 1)}
            className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 disabled:opacity-40 text-amber-900 border border-amber-200"
            title={t('common.prevLesson')}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <select
            value={lessonIdx}
            onChange={(e) => goLesson(Number(e.target.value))}
            className="text-xs font-bold bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-700 shadow-2xs max-w-[60vw]"
          >
            {LADDER_LESSONS.map((l, i) => (
              <option key={l.id} value={i}>
                {t('ladder.lessonOption', { n: i + 1, title: localized(l.title, native) })}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={lessonIdx >= LADDER_LESSONS.length - 1}
            onClick={() => goLesson(lessonIdx + 1)}
            className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 disabled:opacity-40 text-amber-900 border border-amber-200"
            title={t('common.nextLesson')}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center gap-1.5">
          {playButton('listen', Headphones, t('common.listen'), {
            active: 'bg-blue-600 text-white',
            idle: 'bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200'
          })}
          {playButton('shadow', Mic, t('common.shadowPlay'), {
            active: 'bg-purple-600 text-white',
            idle: 'bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200'
          })}
        </div>
      </div>

      <div className="px-1 space-y-0.5">
        <div className="text-xs font-black text-slate-800">
          {t('ladder.lessonHead', { n: lessonIdx + 1, total: LADDER_LESSONS.length, title: localized(lesson.title, native) })}
        </div>
        <p className="text-[11px] text-slate-600">💡 {(targetLang === 'pt' && ladderNotePt(lesson, native)) || (targetLang === 'de' && lesson.noteDe) || localized(lesson.note, native)}</p>
      </div>

      {STAGE_SCENES[lesson.id] && (
        <PictureWarmup scenes={STAGE_SCENES[lesson.id]} targetLang={targetLang} speechLang={langConfig.speechLang} />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {lesson.sentences.map((s, i) => {
          const text = s[targetLang] || s.en;
          const audio = getLadderAudio(s.key, targetLang);
          const zhShown = !!shownZh[s.key];
          const practicing = practiceKey === s.key;
          const active = player.isPlaying && player.currentItem?.id === s.key;
          const speak = (rate) => speakText(text, rate, 1.0, null, langConfig.speechLang, audio?.url);

          return (
            <div
              key={s.key}
              id={`ladder-${s.key}`}
              className={`bg-white border rounded-xl p-3 space-y-2 transition-all ${
                active ? 'border-blue-500 ring-2 ring-blue-400/90 shadow-md' : 'border-slate-200 shadow-2xs'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <button type="button" onClick={() => speak(0.95)} className="text-left min-w-0 flex items-start gap-1.5">
                  <span className="text-[10.5px] font-bold text-slate-400 mt-1.5">{i + 1}.</span>
                  <ReadingText text={text} lang={targetLang} kana={targetLang === 'ja' ? s.kana : undefined} size="md" />
                </button>
                <AudioBadge audio={audio} />
              </div>

              {zhShown && (
                <div className="text-xs text-slate-700 bg-amber-50/60 px-2 py-1 rounded-lg border border-amber-100">
                  {glossOf(s)}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => speak(0.95)}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{t('common.normal')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => speak(0.6)}
                  className="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 text-xs font-bold"
                >
                  {t('common.slow')}
                </button>
                <button
                  type="button"
                  onClick={() => setPracticeKey(practicing ? null : s.key)}
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold ${
                    practicing ? 'bg-rose-600 text-white border-rose-600' : 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>{t('common.shadow')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShownZh((prev) => ({ ...prev, [s.key]: !prev[s.key] }))}
                  className="ml-auto flex items-center gap-1 px-2 py-1.5 rounded-lg text-slate-500 hover:bg-slate-100 text-xs font-bold"
                >
                  {zhShown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{zhShown ? t('common.glossHide') : t('common.glossShow')}</span>
                </button>
              </div>

              {practicing && (
                <div className="pt-2 border-t border-rose-100">
                  <PronunciationEvaluator
                    targetSentence={text}
                    targetLang={targetLang}
                    readCount={getReadCount ? getReadCount(text) : 0}
                    onIncrementCount={onIncrementReadCount}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          disabled={lessonIdx <= 0}
          onClick={() => {
            goLesson(lessonIdx - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-600 border border-slate-200 text-xs font-bold"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{t('common.prevLesson')}</span>
        </button>
        <span className="text-[11px] font-bold text-slate-400">{t('ladder.total', { n: LADDER_TOTAL })}</span>
        <button
          type="button"
          disabled={lessonIdx >= LADDER_LESSONS.length - 1}
          onClick={() => {
            goLesson(lessonIdx + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-600 border border-slate-200 text-xs font-bold"
        >
          <span>{t('common.nextLesson')}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <ContinuousPlayerBar
        isPlaying={player.isPlaying}
        isPaused={player.isPaused}
        mode={player.mode}
        onToggleMode={player.toggleMode}
        title={t('ladder.barTitle', { title: player.currentItem?.lessonTitle || localized(lesson.title, native) })}
        progressText={t('ladder.progress', { n: player.currentIndex + 1, total: playlist.length })}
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
