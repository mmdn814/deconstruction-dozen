import React, { useMemo } from 'react';
import { tokenizeForReading, useReadingAid } from '../lib/readingAid.js';
import { useI18n } from '../i18n/index.js';

const SIZES = {
  lg: { word: 'text-lg font-black', aid: 'text-[11px]', ruby: 'text-[10px]' },
  md: { word: 'text-base font-black', aid: 'text-[10.5px]', ruby: 'text-[9.5px]' },
  sm: { word: 'text-sm font-bold', aid: 'text-[10px]', ruby: 'text-[9px]' }
};

// 一句话按词排开：词与词之间留空；打开「注音」时，
// 日语汉字词上方标假名、每个词下方标罗马音；英语标音标；西语拆音节并标出重读音节。
export const ReadingText = ({ text, lang, kana, size = 'md', className = '', forceAid }) => {
  const { show } = useReadingAid();
  const aidOn = forceAid ?? show;
  const tokens = useMemo(() => tokenizeForReading(text, lang, kana), [text, lang, kana]);
  const s = SIZES[size] || SIZES.md;
  const hasRuby = aidOn && lang === 'ja' && tokens.some((t) => t.r);

  return (
    <span className={`inline-flex flex-wrap items-end gap-x-2.5 gap-y-1.5 ${className}`}>
      {tokens.map((t, i) => {
        if (t.punct) {
          return (
            <span key={i} className={`${s.word} text-slate-900 -ml-2 self-center`}>
              {t.w}
            </span>
          );
        }
        let aid = null;
        if (aidOn) {
          if (lang === 'ja') aid = t.roma;
          else if (lang === 'en') aid = t.aid;
          else if (['es', 'pt', 'de'].includes(lang) && t.syl?.length) {
            aid = t.syl.map((syl, si) => (
              <React.Fragment key={si}>
                {si > 0 && <span className="text-slate-300">·</span>}
                <span className={si === t.stress ? 'text-rose-600 font-black' : ''}>{syl}</span>
              </React.Fragment>
            ));
          }
        }
        return (
          <span key={i} className="inline-flex flex-col items-center leading-tight">
            {hasRuby && <span className={`${s.ruby} text-slate-400 h-3.5 whitespace-nowrap`}>{t.r || ''}</span>}
            <span className={`${s.word} text-slate-900 whitespace-nowrap`}>{t.w}</span>
            {aidOn && (
              <span className={`${s.aid} text-slate-500 whitespace-nowrap mt-0.5 ${lang === 'en' ? 'font-mono tracking-tight' : ''}`}>
                {aid || ' '}
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
};

// 页面顶部的「注音」开关
export const ReadingAidToggle = () => {
  const { show, setShow } = useReadingAid();
  const { t } = useI18n();
  return (
    <button
      type="button"
      onClick={() => setShow(!show)}
      className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
        show ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-white text-slate-500 border-slate-200'
      }`}
      title={t('aid.title')}
    >
      {show ? t('aid.on') : t('aid.off')}
    </button>
  );
};
