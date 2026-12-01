import React, { useState, useMemo } from 'react';
import { X, Headphones } from 'lucide-react';
import { LANGUAGE_CONFIG } from '../lib/core.js';
import { buildEarPlaylist, EAR_SOURCES, EAR_WORD_THEMES } from '../lib/earPlaylist.js';
import { LADDER_LESSONS } from '../data/ladder/index.js';
import { useContinuousPlayer } from '../hooks/useContinuousPlayer.js';
import { ContinuousPlayerBar } from './ContinuousPlayerBar.jsx';

// 磨耳朵电台：一直挂在页面上，选好范围后连续播放，切换步骤也不会停
export const EarTrainer = ({ targetLang, open, onClose }) => {
  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;
  const [sources, setSources] = useState(['core', 'drills', 'ladder']);
  const [wordTheme, setWordTheme] = useState('greet');
  const [ladderFrom, setLadderFrom] = useState(0);
  const [ladderTo, setLadderTo] = useState(4);
  const [repeat, setRepeat] = useState(1);
  const [withZh, setWithZh] = useState(false);
  const [mode, setMode] = useState('listen');
  const player = useContinuousPlayer();

  const playlist = useMemo(
    () => buildEarPlaylist({ lang: targetLang, sources, wordTheme, ladderFrom, ladderTo: Math.max(ladderFrom, ladderTo), repeat, withZh }),
    [targetLang, sources, wordTheme, ladderFrom, ladderTo, repeat, withZh]
  );

  const toggleSource = (id) =>
    setSources((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const start = () => {
    if (!playlist.length) return;
    player.stop();
    setTimeout(() => player.startOrToggle(playlist, 0, mode), 50);
    onClose();
  };

  const minutes = Math.max(1, Math.round((playlist.length * (mode === 'shadow' ? 5 : 3)) / 60));

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-0 sm:p-3" onClick={onClose}>
          <div
            className="bg-white w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Headphones className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-black text-slate-900">磨耳朵电台 · {langConfig.flag} {langConfig.name}</span>
              </div>
              <button type="button" onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:bg-slate-100">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-4 text-xs">
              <div className="space-y-1.5">
                <div className="font-black text-slate-700">播放内容（按学习顺序连播）</div>
                {EAR_SOURCES.map(([id, label]) => (
                  <label key={id} className="flex items-center gap-2 py-1 cursor-pointer">
                    <input type="checkbox" checked={sources.includes(id)} onChange={() => toggleSource(id)} />
                    <span className="font-bold text-slate-700">{label}</span>
                    {id === 'words' && sources.includes('words') && (
                      <select
                        value={wordTheme}
                        onChange={(e) => setWordTheme(e.target.value)}
                        className="ml-auto border border-slate-300 rounded-md px-1.5 py-0.5 max-w-[45%]"
                      >
                        <option value="all">全部主题（约 3000 词）</option>
                        {EAR_WORD_THEMES.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.emoji} {(targetLang !== 'ja' && t.alt) || t.name}
                          </option>
                        ))}
                      </select>
                    )}
                    {id === 'ladder' && sources.includes('ladder') && (
                      <span className="ml-auto flex items-center gap-1">
                        <select value={ladderFrom} onChange={(e) => setLadderFrom(Number(e.target.value))} className="border border-slate-300 rounded-md px-1 py-0.5">
                          {LADDER_LESSONS.map((l, i) => (
                            <option key={l.id} value={i}>第 {i + 1} 课</option>
                          ))}
                        </select>
                        <span>到</span>
                        <select value={ladderTo} onChange={(e) => setLadderTo(Number(e.target.value))} className="border border-slate-300 rounded-md px-1 py-0.5">
                          {LADDER_LESSONS.map((l, i) => (
                            <option key={l.id} value={i}>第 {i + 1} 课</option>
                          ))}
                        </select>
                      </span>
                    )}
                  </label>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <div className="font-black text-slate-700">每句重复</div>
                  <div className="flex gap-1">
                    {[1, 2, 3].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRepeat(n)}
                        className={`px-2.5 py-1 rounded-lg border font-bold ${repeat === n ? 'bg-blue-600 text-white border-blue-600' : 'border-slate-200 text-slate-600'}`}
                      >
                        {n} 遍
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="font-black text-slate-700">停顿</div>
                  <div className="flex gap-1">
                    {[
                      ['listen', '磨耳朵（短）'],
                      ['shadow', '跟读（长）']
                    ].map(([m, label]) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMode(m)}
                        className={`px-2 py-1 rounded-lg border font-bold ${mode === m ? 'bg-purple-600 text-white border-purple-600' : 'border-slate-200 text-slate-600'}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={withZh} onChange={(e) => setWithZh(e.target.checked)} />
                <span className="font-bold text-slate-700">每句后面读一遍中文</span>
                <span className="text-slate-400">（中文用设备自带的朗读）</span>
              </label>

              <p className="text-[11px] text-slate-500 bg-slate-50 border border-slate-200 rounded-lg p-2 leading-relaxed">
                共 {playlist.length} 条，约 {minutes} 分钟。播放时可以切换到其他步骤继续学。
                提示：手机锁屏后，只有预先录好的音频能继续播放；设备自带朗读（还没生成音频的句子、中文）会在锁屏时暂停。
              </p>

              <button
                type="button"
                onClick={start}
                disabled={!playlist.length}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-sm font-black flex items-center justify-center gap-2"
              >
                <Headphones className="w-4 h-4" />
                开始播放
              </button>
            </div>
          </div>
        </div>
      )}

      {player.isPlaying && (
        <ContinuousPlayerBar
          isPlaying={player.isPlaying}
          isPaused={player.isPaused}
          mode={player.mode}
          onToggleMode={player.toggleMode}
          title="🎧 磨耳朵电台"
          progressText={`${player.currentIndex + 1} / ${player.playlist.length}`}
          currentText={player.currentItem?.displayText || player.currentItem?.text}
          currentCn={player.currentItem?.speechLang === 'zh-CN' ? '' : player.currentItem?.cn}
          onPrev={player.prev}
          onTogglePlay={player.togglePlay}
          onNext={player.next}
          onStop={player.stop}
        />
      )}
    </>
  );
};
