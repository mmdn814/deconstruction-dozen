// ⌨️ 日文输入法打字练习：用罗马字打出假名，需要时按空格转换成汉字（和真实的输入法一样）。
// 进度存在本机：dd_typing_v1 = { 级别id: { 第几项: 打对的次数 } }
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, Lightbulb } from 'lucide-react';
import { useI18n, localized } from '../i18n/index.js';
import { TYPING_LEVELS, readingOf, writtenOf } from '../data/typingSets.js';
import { checkTyping, kanaToTyping } from '../lib/typing.js';
import { getWordAudioUrl, speakText } from '../lib/core.js';
import { RubyText } from './RubyText.jsx';
import { shuffle, seededRng } from '../lib/study.js';

const KEY = 'dd_typing_v1';
const loadProgress = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') || {};
  } catch {
    return {};
  }
};
const saveProgress = (p) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* 存不了就算了 */
  }
};
const audioOf = (item) => {
  const w = writtenOf(item.t).replace(/[。、？！]/g, '');
  return getWordAudioUrl(w, 'ja') || getWordAudioUrl(readingOf(item.t), 'ja');
};
const play = (item, rate = 1) => {
  const url = audioOf(item);
  if (url) speakText(writtenOf(item.t), rate, 1, null, 'ja-JP', url);
};

export const TypingTrainer = () => {
  const { t, native } = useI18n();
  const [progress, setProgress] = useState(loadProgress);
  const [li, setLi] = useState(0);
  const level = TYPING_LEVELS[li];
  const [ii, setIi] = useState(0);
  const item = level.items[ii];
  const reading = readingOf(item.t);
  const written = writtenOf(item.t);
  const hasKanji = written !== reading;
  const [raw, setRaw] = useState('');
  const [stage, setStage] = useState('type'); // type | convert | done
  const [hint, setHint] = useState(false);
  const [badCand, setBadCand] = useState(null);
  const inputRef = useRef(null);
  const check = useMemo(() => checkTyping(raw, reading), [raw, reading]);
  const cands = useMemo(() => (item.cands ? shuffle(item.cands, seededRng(item.t)) : null), [item]);

  const reset = (nextIi = ii) => {
    setIi(nextIi);
    setRaw('');
    setStage('type');
    setHint(false);
    setBadCand(null);
    setTimeout(() => inputRef.current?.focus(), 0);
  };
  useEffect(() => {
    reset(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [li]);

  const finish = () => {
    setStage('done');
    play(item);
    setProgress((p) => {
      const lv = { ...(p[level.id] || {}) };
      lv[ii] = (lv[ii] || 0) + 1;
      const next = { ...p, [level.id]: lv };
      saveProgress(next);
      return next;
    });
  };
  // 读音打完：有汉字的进入转换，没有的直接完成
  useEffect(() => {
    if (stage === 'type' && check.done) {
      if (hasKanji) setStage('convert');
      else finish();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [check.done, stage]);

  const nextItem = () => {
    const lv = progress[level.id] || {};
    // 下一个还没打过的；都打过了就按顺序往下
    const order = level.items.map((_, k) => (ii + 1 + k) % level.items.length);
    reset(order.find((k) => !lv[k]) ?? order[0]);
  };
  const pickCand = (c) => {
    if (c === written) {
      setBadCand(null);
      finish();
    } else setBadCand(c);
  };
  const onKeyDown = (e) => {
    if (e.key === ' ' && stage === 'convert' && !cands) {
      e.preventDefault();
      finish();
    } else if (e.key === 'Enter' && stage === 'done') {
      e.preventDefault();
      nextItem();
    }
  };

  const doneIn = (lv) => Object.keys(progress[lv.id] || {}).length;
  // 显示打出来的假名：对的绿色，从第一个错的开始红色，还没打完的字母灰色
  const shownChars = [...check.shown];
  const wrongAt = check.ok ? -1 : check.at;
  const expectChar = wrongAt >= 0 ? reading[wrongAt] : null;

  return (
    <div className="space-y-3 max-w-xl" data-typing>
      <div className="flex flex-wrap gap-1.5">
        {TYPING_LEVELS.map((lv, k) => (
          <button
            key={lv.id}
            type="button"
            onClick={() => setLi(k)}
            className={`px-2.5 py-1 rounded-lg border text-xs font-bold ${k === li ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-700'}`}
            data-typing-level={lv.id}
          >
            {k + 1}. {localized(lv.name, native)} · {doneIn(lv)}/{lv.items.length}
          </button>
        ))}
      </div>
      <p className="text-[11.5px] text-slate-600 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">💡 {localized(level.tip, native)}</p>

      <div className="rounded-2xl border border-slate-200 p-3 md:p-4 bg-white">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold text-slate-500">{t('typing.typeThis', { n: ii + 1, total: level.items.length })}</p>
            <p className="text-2xl sm:text-3xl font-black text-slate-900 leading-loose" data-typing-target>
              {/* 汉字转换这一级只给读音和意思，靠意思选汉字；点提示才显示汉字 */}
              {item.cands && !hint && stage !== 'done' ? reading : <RubyText text={item.t} />}
            </p>
            <p className="text-sm text-slate-600">{localized(item.g, native)}</p>
          </div>
          <div className="flex flex-col gap-1 shrink-0">
            {audioOf(item) && (
              <button type="button" onClick={() => play(item)} className="p-2 rounded-lg bg-indigo-50 text-indigo-700" aria-label={t('kana.listen')}>
                <Volume2 className="w-4 h-4" />
              </button>
            )}
            <button type="button" onClick={() => setHint((h) => !h)} className={`p-2 rounded-lg ${hint ? 'bg-amber-200 text-amber-800' : 'bg-amber-50 text-amber-700'}`} aria-label={t('typing.hint')} title={t('typing.hint')}>
              <Lightbulb className="w-4 h-4" />
            </button>
          </div>
        </div>
        {hint && (
          <p className="text-sm font-mono font-bold text-amber-800 bg-amber-50 rounded-lg px-2 py-1 mt-1" data-typing-hint>
            {kanaToTyping(reading)}
            {item.cands ? ` → ${written}` : ''}
          </p>
        )}

        {/* 输入法的「正在输入」那一行 */}
        <div className="mt-3 rounded-xl border-2 border-slate-300 bg-slate-50 px-3 py-2 min-h-[3rem] text-2xl font-black tracking-wide" data-typing-shown>
          {stage === 'done' && hasKanji ? (
            <span className="text-emerald-700">{written}</span>
          ) : (
            <>
              {shownChars.map((ch, k) => (
                <span key={k} className={`underline decoration-2 underline-offset-4 ${wrongAt >= 0 && k >= wrongAt ? 'text-rose-600 decoration-rose-400' : 'text-emerald-700 decoration-emerald-300'}`}>
                  {ch}
                </span>
              ))}
              <span className="text-slate-400 font-mono text-xl">{check.pending}</span>
              {!raw && <span className="text-sm font-bold text-slate-400">{t('typing.placeholder')}</span>}
            </>
          )}
        </div>
        <input
          ref={inputRef}
          value={raw}
          onChange={(e) => stage === 'type' && setRaw(e.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          readOnly={stage !== 'type' && !(stage === 'convert' && !cands)}
          className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2 text-lg font-mono focus:outline-none focus:ring-2 focus:ring-indigo-300"
          placeholder={t('typing.inputPh')}
          aria-label={t('typing.inputPh')}
          data-typing-input
        />
        {wrongAt >= 0 && stage === 'type' && (
          <p className="text-sm font-bold text-rose-600 mt-1" data-typing-wrong>
            {t('typing.wrongAt', { n: wrongAt + 1, k: expectChar, r: kanaToTyping(expectChar) })}
            {reading[wrongAt - 1] === 'ん' && /[なにぬねの]/.test(expectChar || '') ? ` ${t('typing.nnTip')}` : ''}
          </p>
        )}

        {stage === 'convert' && (
          <div className="mt-3" data-typing-convert>
            {cands ? (
              <>
                <p className="text-xs font-bold text-slate-600 mb-1">{t('typing.pickKanji')}</p>
                <div className="flex flex-col gap-1">
                  {cands.map((c, k) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => pickCand(c)}
                      className={`text-left rounded-lg border-2 px-3 py-1.5 text-lg font-black ${badCand === c ? 'border-rose-300 bg-rose-50 text-rose-700' : 'border-slate-200 bg-white hover:border-indigo-400'}`}
                      data-cand={c === written ? '1' : undefined}
                    >
                      <span className="text-xs text-slate-400 mr-2">{k + 1}</span>
                      {c}
                    </button>
                  ))}
                </div>
                {badCand && <p className="text-sm font-bold text-rose-600 mt-1">{/^[ぁ-んァ-ンー]+$/.test(badCand) ? t('typing.kanaOnly') : t('typing.wrongKanji')}</p>}
              </>
            ) : (
              <button type="button" onClick={finish} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold" data-typing-convert-btn>
                {t('typing.convert')}
              </button>
            )}
          </div>
        )}

        {stage === 'done' && (
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="text-sm font-black text-emerald-700">{t('typing.right')}</span>
            <button type="button" onClick={nextItem} className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-bold" data-typing-next>
              {t('typing.next')}
            </button>
          </div>
        )}
      </div>
      <p className="text-[10.5px] text-slate-400">{t('typing.note')}</p>
    </div>
  );
};
