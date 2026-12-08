// 学习卡片：复习（先回想，再自评 不会 / 模糊 / 会了）和新学（直接看答案）。
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { LANGUAGE_CONFIG, speakText } from '../lib/core.js';
import { ReadingText } from './ReadingText.jsx';
import { resolveItem, GRADES } from '../lib/study.js';
import { useI18n } from '../i18n/index.js';

const btn = 'px-4 py-2 rounded-xl text-sm font-bold transition-all';

// ---------- 一张学习卡（复习 / 新学） ----------
export const StudyCard = ({ item, lang, mode, onGrade }) => {
  const { t } = useI18n();
  const [revealed, setRevealed] = useState(mode === 'learn');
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
      ) : (
        <button type="button" onClick={() => setRevealed(true)} className={`${btn} bg-slate-100 text-slate-700`}>
          {t('today.showMeaning')}
        </button>
      )}
      <div className="mt-4 flex justify-center gap-2">
        {mode === 'learn' ? (
          <button type="button" onClick={() => onGrade(GRADES.good)} className={`${btn} bg-slate-900 text-white`}>
            {t('today.gotIt')}
          </button>
        ) : (
          revealed && (
            <>
              <button type="button" onClick={() => onGrade(GRADES.again)} className={`${btn} bg-rose-50 text-rose-700 border border-rose-200`}>
                {t('today.grade.again')}
              </button>
              <button type="button" onClick={() => onGrade(GRADES.hard)} className={`${btn} bg-amber-50 text-amber-700 border border-amber-200`}>
                {t('today.grade.hard')}
              </button>
              <button type="button" onClick={() => onGrade(GRADES.good)} className={`${btn} bg-emerald-600 text-white`}>
                {t('today.grade.good')}
              </button>
            </>
          )
        )}
      </div>
    </div>
  );
};

// ---------- 一串卡片 ----------
export const CardDeck = ({ ids, lang, native, mode, onGrade, onDone }) => {
  const items = useMemo(() => ids.map((id) => resolveItem(id, lang, native)).filter(Boolean), [ids, lang, native]);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!items.length) onDone();
  }, [items.length, onDone]);
  if (!items[i]) return null;
  return (
    <div>
      <div className="h-1 rounded bg-slate-100 mb-3 overflow-hidden">
        <div className="h-full bg-indigo-400 transition-all" style={{ width: `${(i / items.length) * 100}%` }} />
      </div>
      <StudyCard
        key={items[i].id}
        item={items[i]}
        lang={lang}
        mode={mode}
        onGrade={(g) => {
          onGrade(items[i].id, g);
          if (i + 1 >= items.length) onDone();
          else setI(i + 1);
        }}
      />
    </div>
  );
};

