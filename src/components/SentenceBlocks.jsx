// 色块句子：每个意群一个色块，上面写角色，中间是原文（日语上方加罗马字），下面是母语意思。
// 同一个角色在三种语言里颜色相同，方便比较语序。
import React, { useEffect, useState } from 'react';
import { useI18n, localized } from '../i18n/index.js';
import { blocksFor } from '../data/sentenceBlocks.js';
import { parseMarkup } from '../data/expandBlocks.js';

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
          {seg.t}
        </span>
      ) : seg.role && seg.role !== block.r ? (
        <span key={i} className={`${ROLE_STYLE[seg.role]?.text} underline decoration-2 underline-offset-4`}>
          {seg.t}
        </span>
      ) : (
        <React.Fragment key={i}>{seg.t}</React.Fragment>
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

export const SentenceBlocks = ({ lang, id, blocks: given }) => {
  const { t, native } = useI18n();
  const blocks = given || blocksFor(lang, id);
  if (!blocks) return null;
  return (
    <div className="flex flex-wrap gap-1.5" data-blocks={lang}>
      {blocks.map((bl, i) => {
        const st = ROLE_STYLE[bl.r] || ROLE_STYLE.subj;
        return (
          <div
            key={i}
            className={`rounded-lg border px-2 py-1 min-w-[3.5rem] flex flex-col items-center text-center ${bl.ghost ? 'border-dashed bg-white border-violet-300' : st.box}`}
          >
            <span className={`text-[9.5px] font-black tracking-wide whitespace-nowrap ${st.label}`}>{t(`blocks.role.${bl.r}`)}</span>
            {bl.rd && <span className="text-[10.5px] text-slate-500 leading-tight">{bl.rd}</span>}
            <span className={`font-black leading-snug ${bl.ghost ? 'text-slate-400 italic text-base' : 'text-slate-900 text-lg'}`}>
              <BlockText block={bl} />
            </span>
            <span className="text-[10.5px] text-slate-600 leading-tight max-w-[11rem]">{localized(bl.g, native)}</span>
          </div>
        );
      })}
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
