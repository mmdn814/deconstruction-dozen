// 色块句子：每个意群一个色块，上面写角色，中间是原文（日语上方加罗马字），下面是母语意思。
// 同一个角色在三种语言里颜色相同，方便比较语序。
import React, { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { useI18n, localized } from '../i18n/index.js';
import { blocksFor } from '../data/sentenceBlocks.js';
import { parseMarkup, plainOf } from '../data/expandBlocks.js';
import { ROLE_NOTES, PARTICLE_NOTES, particleKey } from '../data/blockNotes.js';
import { baseWordDict } from '../data/sentences.js';
import { wordDictFor } from '../i18n/content.js';
import { getWordAudioUrl, speakText, LANGUAGE_CONFIG } from '../lib/core.js';
import { RubyText } from './RubyText.jsx';
import { stripRuby } from '../data/boards/skeletons.js';

export const ROLE_STYLE = {
  topic: { box: 'bg-violet-100 border-violet-300', label: 'text-violet-700', text: 'text-violet-800' },
  subj: { box: 'bg-violet-100 border-violet-300', label: 'text-violet-700', text: 'text-violet-800' },
  verb: { box: 'bg-amber-100 border-amber-300', label: 'text-amber-800', text: 'text-amber-800' },
  be: { box: 'bg-yellow-50 border-yellow-300', label: 'text-yellow-700', text: 'text-yellow-700' },
  obj: { box: 'bg-emerald-100 border-emerald-300', label: 'text-emerald-700', text: 'text-emerald-700' },
  recv: { box: 'bg-sky-100 border-sky-300', label: 'text-sky-700', text: 'text-sky-700' },
  comp: { box: 'bg-pink-100 border-pink-300', label: 'text-pink-700', text: 'text-pink-700' },
  attr: { box: 'bg-lime-100 border-lime-300', label: 'text-lime-700', text: 'text-lime-700' },
  aux: { box: 'bg-orange-100 border-orange-300', label: 'text-orange-700', text: 'text-orange-700' },
  time: { box: 'bg-teal-100 border-teal-300', label: 'text-teal-700', text: 'text-teal-700' },
  place: { box: 'bg-indigo-100 border-indigo-300', label: 'text-indigo-700', text: 'text-indigo-700' },
  adv: { box: 'bg-fuchsia-100 border-fuchsia-300', label: 'text-fuchsia-700', text: 'text-fuchsia-700' },
  clause: { box: 'bg-slate-100 border-slate-300', label: 'text-slate-600', text: 'text-slate-600' }
};

const BlockText = ({ block }) => {
  // 标记写法：{文字:角色} 修饰成分，[文字] 助词
  if (block.m) {
    return parseMarkup(block.m).map((seg, i) =>
      seg.particle ? (
        <span key={i} className="text-rose-600 underline decoration-2 underline-offset-4">
          <RubyText text={seg.t} />
        </span>
      ) : seg.role && seg.role !== block.r ? (
        <span key={i} className={`${ROLE_STYLE[seg.role]?.text} underline decoration-2 underline-offset-4`}>
          <RubyText text={seg.t} />
        </span>
      ) : (
        <React.Fragment key={i}>
          <RubyText text={seg.t} />
        </React.Fragment>
      )
    );
  }
  if (block.parts) {
    return block.parts.map(([txt, role], i) => (
      <span key={i} className={i > 0 ? `${ROLE_STYLE[role]?.text} underline decoration-2 underline-offset-4` : ''}>
        {txt}
      </span>
    ));
  }
  if (block.p && block.t.endsWith(block.p)) {
    const head = block.t.slice(0, -block.p.length);
    return (
      <>
        {head}
        <span className="text-rose-600 underline decoration-2 underline-offset-4">{block.p}</span>
      </>
    );
  }
  return block.t;
};

const plainText = (bl) => stripRuby(bl.m ? plainOf(bl.m) : bl.t);
const particlesOf = (bl) => {
  if (bl.m) return parseMarkup(bl.m).filter((x) => x.particle).map((x) => particleKey(x.t));
  return bl.p ? [particleKey(bl.p)] : [];
};
const clean = (s) => String(s || '').replace(/[.,?!¿¡。、？！]/g, '').trim();
/** 有录音才播：整块 → 去掉助词 → 最后一个词 */
const audioFor = (bl, lang) => {
  const text = clean(plainText(bl));
  const tries = [text];
  const ps = particlesOf(bl);
  if (ps.length && text.endsWith(ps[ps.length - 1])) tries.push(text.slice(0, -ps[ps.length - 1].length));
  if (/\s/.test(text)) tries.push(text.split(/\s+/).pop());
  // 片假名写的词，词库里可能是平假名（リンゴ → りんご）
  tries.slice().forEach((w) => /[ァ-ン]/.test(w) && tries.push(w.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))));
  for (const w of tries) {
    const url = w && getWordAudioUrl(w, lang);
    if (url) return { w, url };
  }
  return null;
};

/** 悬停 / 点一下出现的讲解框 */
const BlockTip = ({ bl, lang, anchor, onClose, onHold, onRelease }) => {
  const { t, native } = useI18n();
  const ref = useRef(null);
  const [pos, setPos] = useState({ left: 0, top: 0 });
  const st = ROLE_STYLE[bl.r] || ROLE_STYLE.subj;
  const dict = wordDictFor(baseWordDict, native);
  const text = plainText(bl);
  // 词典里的详细释义：日语按整块查，英语 / 西语按单词查
  const entries =
    lang === 'ja'
      ? [[text, dict[text] || dict[clean(text)]]].filter(([, v]) => v)
      : clean(text)
          .split(/\s+/)
          .map((w) => [w, dict[w] || dict[w.toLowerCase()]])
          .filter(([, v]) => v);
  const parts = particlesOf(bl).filter((k) => PARTICLE_NOTES[k]);
  const audio = audioFor(bl, lang);
  const speech = LANGUAGE_CONFIG[lang]?.speechLang;
  useEffect(() => {
    const r = anchor.getBoundingClientRect();
    const w = Math.min(300, window.innerWidth - 16);
    const left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8));
    const h = ref.current?.offsetHeight || 160;
    const above = r.top - h - 8;
    setPos({ left, top: above > 8 ? above : r.bottom + 8, width: w });
  }, [anchor]);
  useEffect(() => {
    const close = () => onClose();
    window.addEventListener('scroll', close, true);
    return () => window.removeEventListener('scroll', close, true);
  }, [onClose]);
  return (
    <div
      ref={ref}
      className="fixed z-50 rounded-xl bg-slate-900 text-white shadow-xl p-3 text-left"
      style={{ left: pos.left, top: pos.top, width: pos.width }}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onPointerEnter={onHold}
      onPointerLeave={onRelease}
      data-block-tip
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="text-base font-black">{text}</div>
          {bl.rd && <div className="text-xs font-mono text-amber-300">{bl.rd}</div>}
        </div>
        {audio && (
          <div className="flex gap-1 shrink-0">
            <button type="button" onClick={() => speakText(audio.w, 1, 1, null, speech, audio.url)} className="px-2 py-1 rounded-md bg-blue-600 text-[11px] font-bold inline-flex items-center gap-1">
              <Volume2 className="w-3 h-3" /> {t('blocks.tip.play')}
            </button>
            <button type="button" onClick={() => speakText(audio.w, 0.65, 1, null, speech, audio.url)} className="px-1.5 py-1 rounded-md bg-amber-600 text-[11px]">
              🐢
            </button>
          </div>
        )}
      </div>
      <div className="border-t border-white/15 mt-2 pt-2 space-y-1.5 text-[12px] leading-relaxed">
        <p>
          <span className={`inline-block px-1.5 rounded bg-white text-[10.5px] font-black mr-1 ${st.label}`}>{t(`blocks.role.${bl.r}`)}</span>
          {localized(ROLE_NOTES[bl.r], native)}
        </p>
        {bl.ghost && <p className="text-slate-300">{t('blocks.tip.ghost')}</p>}
        <p className="text-slate-200">
          {t('blocks.tip.means')}
          {localized(bl.g, native)}
        </p>
        {parts.map((k) => (
          <p key={k} className="text-rose-200">
            {localized(PARTICLE_NOTES[k], native)}
          </p>
        ))}
        {entries.map(([w, v]) => (
          <p key={w}>
            <span className="font-bold">{w}</span>{' '}
            {v.pos && <span className="inline-block px-1 rounded bg-sky-800 text-sky-100 text-[10.5px] mr-1">{v.pos}</span>}
            <span className="text-slate-200">{v.meaning}</span>
          </p>
        ))}
      </div>
    </div>
  );
};

export const SentenceBlocks = ({ lang, id, blocks: given }) => {
  const { t, native } = useI18n();
  const blocks = given || blocksFor(lang, id);
  const [tip, setTip] = useState(null); // { i, el, pinned }
  const hoverTimer = useRef(null);
  const closeTimer = useRef(null);
  // 鼠标离开色块后稍等再关：可以把鼠标移到讲解框上点「发音」，也不怕指针抖动
  const hold = () => clearTimeout(closeTimer.current);
  const release = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setTip((cur) => (cur?.pinned ? cur : null)), 220);
  };
  useEffect(() => {
    if (!tip?.pinned) return undefined;
    const close = () => setTip(null);
    document.addEventListener('mousedown', close);
    document.addEventListener('touchstart', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('touchstart', close);
    };
  }, [tip?.pinned]);
  if (!blocks) return null;
  return (
    <div className="flex flex-wrap gap-1.5" data-blocks={lang}>
      {blocks.map((bl, i) => {
        const st = ROLE_STYLE[bl.r] || ROLE_STYLE.subj;
        return (
          <button
            type="button"
            key={i}
            onPointerEnter={(e) => {
              if (e.pointerType !== 'mouse' || tip?.pinned) return;
              const el = e.currentTarget;
              hold();
              clearTimeout(hoverTimer.current);
              hoverTimer.current = setTimeout(() => setTip((cur) => (cur?.i === i ? cur : { i, el, pinned: false })), 120);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType !== 'mouse') return;
              clearTimeout(hoverTimer.current);
              release();
            }}
            onMouseDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            onClick={(e) => {
              const el = e.currentTarget;
              setTip((cur) => (cur?.i === i && cur.pinned ? null : { i, el, pinned: true }));
            }}
            className={`rounded-lg border px-2 py-1 min-w-[3.5rem] flex flex-col items-center text-center cursor-help hover:shadow-md transition-shadow ${bl.ghost ? 'border-dashed bg-white border-violet-300' : st.box} ${tip?.i === i ? 'ring-2 ring-slate-400' : ''}`}
            data-block-i={i}
          >
            <span className={`text-[9.5px] font-black tracking-wide whitespace-nowrap ${st.label}`}>{t(`blocks.role.${bl.r}`)}</span>
            {bl.rd && <span className="text-[10.5px] text-slate-500 leading-tight">{bl.rd}</span>}
            <span className={`font-black leading-snug ${bl.ghost ? 'text-slate-400 italic text-base' : 'text-slate-900 text-lg'}`}>
              <BlockText block={bl} />
            </span>
            <span className="text-[10.5px] text-slate-600 leading-tight max-w-[11rem]">{localized(bl.g, native)}</span>
          </button>
        );
      })}
      {tip && blocks[tip.i] && <BlockTip key={tip.i} bl={blocks[tip.i]} lang={lang} anchor={tip.el} onClose={() => setTip(null)} onHold={hold} onRelease={() => !tip.pinned && release()} />}
    </div>
  );
};

// 色块 / 连线 两种显示，所有句子卡片共用一个选择（存在本机）
const VIEW_KEY = 'dd_sentence_view_v1';
const readView = () => {
  try {
    return localStorage.getItem(VIEW_KEY) || 'blocks';
  } catch {
    return 'blocks';
  }
};
export const useSentenceView = () => {
  const [view, setView] = useState(readView);
  useEffect(() => {
    const on = () => setView(readView());
    window.addEventListener('dd-sentence-view', on);
    return () => window.removeEventListener('dd-sentence-view', on);
  }, []);
  const change = (v) => {
    try {
      localStorage.setItem(VIEW_KEY, v);
    } catch {
      /* 存不了也照常切换 */
    }
    setView(v);
    window.dispatchEvent(new Event('dd-sentence-view'));
  };
  return [view, change];
};

export const ViewToggle = ({ view, onChange }) => {
  const { t } = useI18n();
  return (
    <div className="inline-flex rounded-lg border border-stone-200 bg-stone-50 p-0.5">
      {['blocks', 'lines'].map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          className={`px-1.5 py-0.5 rounded-md text-[10.5px] font-bold ${view === v ? 'bg-white text-slate-900 shadow-2xs' : 'text-stone-500'}`}
        >
          {t(`blocks.view.${v}`)}
        </button>
      ))}
    </div>
  );
};

/** 色块说明：颜色的意思 + 这门语言要注意的标记 */
export const BlocksHint = ({ lang, extra }) => {
  const { t } = useI18n();
  return (
    <p className="text-[11px] text-stone-500 leading-relaxed">
      {t('blocks.hint')} {t(`blocks.hint.${lang}`)} {extra ? t(`blocks.hint.${extra}`) : ''}
    </p>
  );
};
