// 学习卡片：复习（先回想，再自评 不会 / 模糊 / 会了）和新学（直接看答案）。
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Volume2, ChevronLeft, ChevronRight } from 'lucide-react';
import { LANGUAGE_CONFIG, speakText } from '../lib/core.js';
import { ReadingText } from './ReadingText.jsx';
import { resolveItem, GRADES } from '../lib/study.js';
import { useI18n } from '../i18n/index.js';

const btn = 'px-4 py-2 rounded-xl text-sm font-bold transition-all';

// ---------- 一张学习卡（复习 / 新学） ----------
export const StudyCard = ({ item, lang, mode, onGrade }) => {
  const { t } = useI18n();
  const [revealed, setRevealed] = useState(mode === 'learn');
  // 复习：先选会不会。「会了」直接下一张；「不会 / 模糊」先显示意思，看完再点「下一个」记下这个评分
  const [pending, setPending] = useState(null);
  const speechLang = LANGUAGE_CONFIG[lang]?.speechLang;
  // 单词只播放预生成的录音，没有录音就不播放；句子没有录音时用设备朗读（页面上标为「合成」）
  const silent = item.kind === 'word' && !item.audioUrl;
  const play = useCallback(
    (rate = 1.0) => {
      if (silent) return;
      speakText(item.speak, rate, 1.0, null, speechLang, item.audioUrl);
    },
    [item, speechLang, silent]
  );
  useEffect(() => {
    setRevealed(mode === 'learn');
    setPending(null);
    const id = setTimeout(() => play(), 200);
    return () => clearTimeout(id);
  }, [item, mode, play]);

  return (
    <div className="text-center py-2">
      <div className="min-h-[72px] flex items-center justify-center">
        <ReadingText text={item.text} lang={lang} kana={item.kana} size={item.kind === 'word' ? 'lg' : 'md'} className="justify-center" />
      </div>
      {silent ? (
        <p className="text-[11px] font-bold text-slate-400 my-3">{t('words.noAudio')}</p>
      ) : (
        <div className="flex justify-center gap-2 my-3">
          <button type="button" onClick={() => play()} className="p-2 rounded-lg bg-indigo-50 text-indigo-700" aria-label={t('dict.play')}>
            <Volume2 className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => play(0.65)} className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-bold">
            {t('common.slow')}
          </button>
        </div>
      )}
      {revealed ? (
        <p className="text-base font-bold text-slate-700 min-h-[1.5rem]">{item.gloss}</p>
      ) : mode !== 'learn' ? (
        <button type="button" onClick={() => setRevealed(true)} className="text-xs font-bold text-slate-400 underline underline-offset-2">
          {t('today.showMeaning')}
        </button>
      ) : null}
      <div className="mt-4 flex justify-center gap-2">
        {mode === 'learn' ? (
          <button type="button" onClick={() => onGrade(GRADES.good)} className={`${btn} bg-slate-900 text-white`}>
            {t('today.gotIt')}
          </button>
        ) : pending != null ? (
          <button type="button" onClick={() => onGrade(pending)} data-card-continue className={`${btn} bg-slate-900 text-white`}>
            {t('cards.continue')}
          </button>
        ) : (
          <>
            <button type="button" onClick={() => { setPending(GRADES.again); setRevealed(true); }} className={`${btn} bg-rose-50 text-rose-700 border border-rose-200`}>
              {t('today.grade.again')}
            </button>
            <button type="button" onClick={() => { setPending(GRADES.hard); setRevealed(true); }} className={`${btn} bg-amber-50 text-amber-700 border border-amber-200`}>
              {t('today.grade.hard')}
            </button>
            <button type="button" onClick={() => onGrade(GRADES.good)} className={`${btn} bg-emerald-600 text-white`}>
              {t('today.grade.good')}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

// ---------- 一串卡片 ----------
// 左右箭头：→ 跳到下一张（还没评过的算「会了」，熟词不用看意思），← 回看上一张（不重新评分）。键盘左右键同样可用
export const CardDeck = ({ ids, lang, native, mode, onGrade, onDone }) => {
  const { t } = useI18n();
  // 打开时固定这一串卡片：评过分的卡会从「到期」列表里消失，不固定的话后面的卡会错位
  const [fixedIds] = useState(ids);
  const items = useMemo(() => fixedIds.map((id) => resolveItem(id, lang, native)).filter(Boolean), [fixedIds, lang, native]);
  const [i, setI] = useState(0);
  const [graded, setGraded] = useState(() => new Set());
  useEffect(() => {
    if (!items.length) onDone();
  }, [items.length, onDone]);
  const advance = useCallback(
    (g) => {
      const it = items[i];
      if (!it) return;
      if (!graded.has(it.id)) {
        onGrade(it.id, g);
        setGraded((s) => new Set(s).add(it.id));
      }
      if (i + 1 >= items.length) onDone();
      else setI(i + 1);
    },
    [items, i, graded, onGrade, onDone]
  );
  const back = useCallback(() => setI((x) => Math.max(0, x - 1)), []);
  useEffect(() => {
    const onKey = (e) => {
      if (e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') advance(GRADES.good);
      else if (e.key === 'ArrowLeft') back();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [advance, back]);
  if (!items[i]) return null;
  const arrow = 'shrink-0 w-10 h-10 rounded-full flex items-center justify-center border transition-all';
  return (
    <div>
      <div className="h-1 rounded bg-slate-100 mb-3 overflow-hidden">
        <div className="h-full bg-indigo-400 transition-all" style={{ width: `${(i / items.length) * 100}%` }} />
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={back}
          disabled={i === 0}
          aria-label={t('cards.prev')}
          title={t('cards.prev')}
          data-card-prev
          className={`${arrow} ${i === 0 ? 'border-slate-100 text-slate-200' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 min-w-0">
          <StudyCard key={items[i].id} item={items[i]} lang={lang} mode={mode} onGrade={advance} />
        </div>
        <button
          type="button"
          onClick={() => advance(GRADES.good)}
          aria-label={t('cards.next')}
          title={t('cards.next')}
          data-card-next
          className={`${arrow} border-indigo-200 text-indigo-600 hover:bg-indigo-50`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      <p className="text-center text-[11px] text-slate-400 mt-1">
        {i + 1} / {items.length} · {t('cards.hint')}
      </p>
    </div>
  );
};
