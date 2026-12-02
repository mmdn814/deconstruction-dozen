import React, { useState } from 'react';
import { LANGUAGE_CONFIG } from '../lib/core.js';
import { TabDeconstruction } from './TabDeconstruction.jsx';
import { SentenceLadder } from './SentenceLadder.jsx';
import { TabScenario } from './TabScenario.jsx';
import { LADDER_TOTAL } from '../data/ladder/index.js';
import { useI18n } from '../i18n/index.js';

const SUB_TABS = [
  ['core', 'sent.core', 'sent.coreDesc'],
  ['ladder', 'sent.ladder', 'sent.ladderDesc'],
  ['scenario', 'sent.scenario', 'sent.scenarioDesc']
];

// STEP 3 · 句子：12 金句为中心，加常用句子和场景实战
export const TabSentences = ({ targetLang, getReadCount, onIncrementReadCount, initialSub = 'core' }) => {
  const { t } = useI18n();
  const [sub, setSub] = useState(initialSub);
  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;
  const current = SUB_TABS.find(([id]) => id === sub) || SUB_TABS[0];

  return (
    <div className="space-y-3">
      <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-violet-50 border border-indigo-200/80 rounded-2xl p-3 space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[10.5px] font-extrabold">{t('sent.badge')}</span>
            <h2 className="text-sm font-black text-slate-900">
              {t('sent.heading', { flag: langConfig.flag, lang: t(`lang.${targetLang}`) })}
            </h2>
          </div>
          <div className="inline-flex items-center p-0.5 bg-white/90 rounded-xl border border-indigo-200/80 overflow-x-auto scrollbar-none max-w-full">
            {SUB_TABS.map(([id, labelKey]) => (
              <button
                key={id}
                type="button"
                onClick={() => setSub(id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-black whitespace-nowrap transition-all ${
                  sub === id ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t(labelKey, { n: LADDER_TOTAL })}
              </button>
            ))}
          </div>
        </div>
        <p className="text-[11px] text-slate-600">{t(current[2])}</p>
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
