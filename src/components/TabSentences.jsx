import React, { useState } from 'react';
import { LANGUAGE_CONFIG } from '../lib/core.js';
import { TabDeconstruction } from './TabDeconstruction.jsx';
import { SentenceLadder } from './SentenceLadder.jsx';
import { TabScenario } from './TabScenario.jsx';
import { LADDER_TOTAL } from '../data/ladder/index.js';

const SUB_TABS = [
  ['core', '🔑 12 金句', '用 12 个句子看清整门语言的语法骨架。每一句都可以继续练：变时态、扩句、造句、跟读。'],
  ['ladder', `🪜 常用句子（${LADDER_TOTAL} 句）`, '40 课原创短句，从“我是…”一路到约人见面。部分课开头有小人图热身，先看图猜意思。'],
  ['scenario', '💬 场景实战', '和 AI 扮演的角色对话，把学过的句子用出来（需要在右上角填 API Key）。']
];

// STEP 3 · 句子：12 金句为中心，加常用句子和场景实战
export const TabSentences = ({ targetLang, getReadCount, onIncrementReadCount, initialSub = 'core' }) => {
  const [sub, setSub] = useState(initialSub);
  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;
  const current = SUB_TABS.find(([id]) => id === sub) || SUB_TABS[0];

  return (
    <div className="space-y-3">
      <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-violet-50 border border-indigo-200/80 rounded-2xl p-3 space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[10.5px] font-extrabold">STEP 3 · 句子</span>
            <h2 className="text-sm font-black text-slate-900">
              {langConfig.flag} {langConfig.name} · 从 12 金句出发
            </h2>
          </div>
          <div className="inline-flex items-center p-0.5 bg-white/90 rounded-xl border border-indigo-200/80 overflow-x-auto scrollbar-none max-w-full">
            {SUB_TABS.map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setSub(id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-black whitespace-nowrap transition-all ${
                  sub === id ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <p className="text-[11px] text-slate-600">{current[2]}</p>
      </div>

      {sub === 'core' && (
        <TabDeconstruction targetLang={targetLang} getReadCount={getReadCount} onIncrementReadCount={onIncrementReadCount} />
      )}
      {sub === 'ladder' && (
        <SentenceLadder targetLang={targetLang} getReadCount={getReadCount} onIncrementReadCount={onIncrementReadCount} />
      )}
      {sub === 'scenario' && <TabScenario targetLang={targetLang} />}
    </div>
  );
};
