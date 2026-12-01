import React, { useState, useEffect, useMemo } from 'react';
import {
  Volume2,
  Mic,
  Eye,
  EyeOff,
  BookOpen,
  Layers,
  Headphones
} from 'lucide-react';
import { LANGUAGE_CONFIG, speakText, scrollIntoViewComfortably } from '../lib/core.js';
import { PICTURE_STAGES, SceneArt } from '../data/pictures.jsx';
import { SentenceLadder } from './SentenceLadder.jsx';
import { LADDER_TOTAL } from '../data/ladder/index.js';
import { PronunciationEvaluator } from './PronunciationEvaluator.jsx';
import { useContinuousPlayer } from '../hooks/useContinuousPlayer.js';
import { ContinuousPlayerBar } from './ContinuousPlayerBar.jsx';

const PHASE_STYLE = {
  将要: 'bg-sky-100 text-sky-700 border-sky-200',
  正在: 'bg-amber-100 text-amber-700 border-amber-200',
  完成: 'bg-emerald-100 text-emerald-700 border-emerald-200'
};

export const TabPictures = ({
  targetLang,
  getReadCount,
  onIncrementReadCount
}) => {
  // 浏览模式：'ladder' (句子阶梯，纯文字) | 'stages' (13 阶看图)
  const [viewMode, setViewMode] = useState('ladder');
  const [shownCn, setShownCn] = useState({});
  const [practiceKey, setPracticeKey] = useState(null);

  // Stages 模式状态
  const [stageIdx, setStageIdx] = useState(0);

  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;
  const stage = PICTURE_STAGES[stageIdx];

  // 切页或切模式时，重置跟读态与显隐态
  useEffect(() => {
    setPracticeKey(null);
    setShownCn({});
  }, [viewMode, targetLang, stageIdx]);

  const player = useContinuousPlayer();

  // 2. 构建 13 阶句型播放列表
  const stagesPlaylist = useMemo(() => {
    const list = [];
    let globalIdx = 0;
    PICTURE_STAGES.forEach((stg, sIdx) => {
      stg.scenes.forEach((scn, scnIdx) => {
        const line = scn[targetLang] || scn.en;
        const speechLang = scn[targetLang] ? langConfig.speechLang : 'en-US';
        list.push({
          id: `${stg.id}-${scnIdx}`,
          stageIdx: sIdx,
          stageTitle: stg.title,
          text: line.say || line.text,
          displayText: line.text,
          cn: scn.cn,
          audioUrl: `/audio/stages/${targetLang}/scene_${globalIdx}.mp3`,
          speechLang
        });
        globalIdx++;
      });
    });
    return list;
  }, [targetLang, langConfig.speechLang]);

  // 连读切换或当前项改变时，自动翻页与平滑跟随视口
  useEffect(() => {
    if (player.isPlaying && player.currentItem) {
      if (viewMode === 'stages' && player.currentItem.stageIdx !== undefined && player.currentItem.stageIdx !== stageIdx) {
        setStageIdx(player.currentItem.stageIdx);
      }
      requestAnimationFrame(() => {
        const el = document.getElementById(`panel-${player.currentItem.id}`);
        if (el) {
          scrollIntoViewComfortably(el);
        }
      });
    }
  }, [player.currentItem, player.isPlaying, viewMode]);

  // 切换模式或语种时停止播放
  useEffect(() => {
    player.stop();
  }, [viewMode, targetLang]);

  const handleAutoPlayStages = (targetMode) => {
    const startIdx = Math.max(0, stagesPlaylist.findIndex((item) => item.stageIdx >= stageIdx));
    player.startOrToggle(stagesPlaylist, startIdx, targetMode);
  };

  return (
    <div className="space-y-3.5">
      {/* 顶部标题与模式切换栏 */}
      <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-rose-50 border border-amber-200/80 rounded-2xl p-3 space-y-2 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 rounded-md bg-amber-600 text-white text-[10.5px] font-extrabold">
              STEP 3 · 看图小人短句
            </span>
            <h2 className="text-sm font-black text-slate-900">
              {langConfig.flag} {langConfig.name} · 看图直接懂，不靠翻译
            </h2>
          </div>

          {/* 模式选择 */}
          <div className="inline-flex items-center p-0.5 bg-white/90 rounded-xl border border-amber-200/80 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('ladder')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-black transition-all ${
                viewMode === 'ladder'
                  ? 'bg-amber-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>📖 句子阶梯 ({LADDER_TOTAL} 句)</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('stages')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-black transition-all ${
                viewMode === 'stages'
                  ? 'bg-amber-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>🎯 13 阶看图</span>
            </button>
          </div>
        </div>

        <p className="text-[11px] text-slate-600">
          {viewMode === 'ladder'
            ? '40 课原创短句，从“我是…”一路到约人见面，语法一步一步往上加。先听再看中文；标「🎙️ 真人」的是母语者录音。'
            : '13 个语法阶段（61 个场景），用小人图直接看懂意思，不靠翻译。'}
        </p>

      </div>

      {viewMode === 'ladder' && (
        <SentenceLadder
          targetLang={targetLang}
          getReadCount={getReadCount}
          onIncrementReadCount={onIncrementReadCount}
        />
      )}

      {/* ================= 模式二：🎯 13 阶看图 ================= */}
      {viewMode === 'stages' && (
        <div className="space-y-3.5">
          <div className="flex items-center gap-1.5 bg-white/90 p-1 rounded-xl border border-amber-200/80 overflow-x-auto scrollbar-none max-w-full">
            {PICTURE_STAGES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStageIdx(i)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-all whitespace-nowrap shrink-0 ${
                  i === stageIdx
                    ? 'bg-amber-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {s.title} ({s.scenes.length})
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
            <p className="text-xs text-slate-600 font-medium">{stage.hint}</p>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleAutoPlayStages('listen')}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-black transition-all shadow-2xs ${
                  player.isPlaying && viewMode === 'stages' && player.mode === 'listen'
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200'
                    : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200'
                }`}
                title="自动连读：单句停顿 1.2 秒"
              >
                <Headphones className="w-3.5 h-3.5" />
                <span>
                  {player.isPlaying && viewMode === 'stages' && player.mode === 'listen'
                    ? (player.isPaused ? '▶ 继续磨耳朵' : '⏸ 暂停磨耳朵')
                    : '🎧 磨耳朵连读'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleAutoPlayStages('shadow')}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-black transition-all shadow-2xs ${
                  player.isPlaying && viewMode === 'stages' && player.mode === 'shadow'
                    ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-200'
                    : 'bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200'
                }`}
                title="自动连读：单句停顿 3.0 秒留足跟读时间"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>
                  {player.isPlaying && viewMode === 'stages' && player.mode === 'shadow'
                    ? (player.isPaused ? '▶ 继续跟读' : '⏸ 暂停跟读')
                    : '🗣️ 跟读留白连读'}
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {(() => {
              const stageOffset = PICTURE_STAGES.slice(0, stageIdx).reduce((acc, s) => acc + s.scenes.length, 0);
              return stage.scenes.map((scene, i) => {
                const globalIdx = stageOffset + i;
                const stageAudioUrl = `/audio/stages/${targetLang}/scene_${globalIdx}.mp3`;
                const line = scene[targetLang] || scene.en;
                const speechLang = scene[targetLang] ? langConfig.speechLang : 'en-US';
                const key = `${stage.id}-${i}`;
                const cnShown = !!shownCn[key];
                const practicing = practiceKey === key;
                const isCurrentActive = player.isPlaying && player.currentItem?.id === key;

                return (
                  <div
                    key={key}
                    id={`panel-${key}`}
                    className={`bg-white border rounded-xl p-2.5 space-y-2 transition-all ${
                      isCurrentActive
                        ? 'border-blue-500 ring-2 ring-blue-400/90 shadow-md bg-blue-50/20'
                        : 'border-slate-200 shadow-2xs hover:border-slate-300'
                    }`}
                  >
                    <div className="relative">
                      <SceneArt name={scene.art} />
                      {scene.phase && (
                        <span
                          className={`absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md border text-[10.5px] font-extrabold ${PHASE_STYLE[scene.phase]}`}
                        >
                          {scene.phase}
                        </span>
                      )}
                      {isCurrentActive && (
                        <span className="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-md bg-blue-600 text-white text-[10px] font-black shadow-md flex items-center gap-1 animate-pulse">
                          <Volume2 className="w-3 h-3" />
                          <span>连读中</span>
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => speakText(line.say, 0.9, 1.0, null, speechLang, stageAudioUrl)}
                      className="block w-full text-left"
                    >
                      <div className="text-base font-black text-slate-900 leading-snug">
                        {line.text}
                      </div>
                      {line.roma && (
                        <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                          {line.roma}
                        </div>
                      )}
                    </button>

                    <div className="text-xs min-h-[1.25rem] text-slate-600">
                      {cnShown ? scene.cn : ''}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakText(line.say, 0.9, 1.0, null, speechLang, stageAudioUrl)}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>常速</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => speakText(line.say, 0.55, 1.0, null, speechLang, stageAudioUrl)}
                        className="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 text-xs font-bold"
                      >
                        🐢 慢速
                      </button>
                      <button
                        type="button"
                        onClick={() => setPracticeKey(practicing ? null : key)}
                        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold ${
                          practicing
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200'
                        }`}
                      >
                        <Mic className="w-3.5 h-3.5" />
                        <span>跟读</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShownCn((prev) => ({ ...prev, [key]: !prev[key] }))}
                        className="ml-auto flex items-center gap-1 px-2 py-1.5 rounded-lg text-slate-500 hover:bg-slate-100 text-xs font-bold"
                      >
                        {cnShown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>{cnShown ? '藏中文' : '看中文'}</span>
                      </button>
                    </div>

                    {practicing && (
                      <PronunciationEvaluator
                        targetSentence={line.say}
                        targetLang={targetLang}
                        readCount={getReadCount ? getReadCount(line.say) : 0}
                        onIncrementCount={onIncrementReadCount}
                      />
                    )}
                  </div>
                );
              });
            })()}
          </div>
        </div>
      )}

      {/* 底部悬浮迷你连续播放控制条 */}
      {viewMode === 'stages' && (
      <ContinuousPlayerBar
        isPlaying={player.isPlaying}
        isPaused={player.isPaused}
        mode={player.mode}
        onToggleMode={player.toggleMode}
        title={`13 阶看图 · ${player.currentItem?.stageTitle || ''}`}
        progressText={`${player.currentIndex + 1} / ${stagesPlaylist.length} 场景`}
        currentText={player.currentItem?.displayText || player.currentItem?.text}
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
