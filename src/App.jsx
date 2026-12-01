import React, { useState, useEffect, useMemo } from 'react';
import {
  Volume2,
  Layers,
  Map as MapIcon,
  BookOpen as SentenceIcon,
  FileText,
  Settings,
  KeyRound,
  Headphones
} from 'lucide-react';

import {
  STORAGE_KEYS,
  loadFromStorage,
  saveToStorage,
  LANGUAGE_CONFIG,
  setSpeechLang
} from './lib/core.js';

import { TabMap } from './components/TabMap.jsx';
import { TabZeroToOne } from './components/TabZeroToOne.jsx';
import { TabWords } from './components/TabWords.jsx';
import { TabSentences } from './components/TabSentences.jsx';
import { TabReading } from './components/TabReading.jsx';
import { ApiSettingsModal } from './components/ApiSettingsModal.jsx';
import { EarTrainer } from './components/EarTrainer.jsx';
import { ReadingAidToggle } from './components/ReadingText.jsx';
import { ReadingAidContext } from './lib/readingAid.js';
import { sentencesByLang } from './data/sentences.js';
import { MASTERY_TARGET, coreText } from './components/TabDeconstruction.jsx';

const READING_AID_KEY = 'dd_reading_aid_v1';

// --- Main App Component ---
export default function App() {
  const [targetLang, setTargetLang] = useState(() => loadFromStorage(STORAGE_KEYS.LANG, 'en'));
  const [activeTab, setActiveTab] = useState('map');

  const [readCounts, setReadCounts] = useState(() => loadFromStorage(STORAGE_KEYS.PROGRESS, {}));

  const [showApiModal, setShowApiModal] = useState(false);
  const [customApiKey, setCustomApiKey] = useState(() => loadFromStorage(STORAGE_KEYS.API_KEY, ''));
  const [showAid, setShowAid] = useState(() => loadFromStorage(READING_AID_KEY, true));
  const [earOpen, setEarOpen] = useState(false);
  const aidValue = useMemo(() => ({ show: showAid, setShow: setShowAid }), [showAid]);

  useEffect(() => {
    saveToStorage(READING_AID_KEY, showAid);
  }, [showAid]);

  useEffect(() => {
    setSpeechLang((LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en).speechLang);
    saveToStorage(STORAGE_KEYS.LANG, targetLang);
  }, [targetLang]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PROGRESS, readCounts);
  }, [readCounts]);

  const getReadCount = (sentence) => readCounts[sentence] || 0;

  const handleIncrementReadCount = (sentence) => {
    if (!sentence) return;
    setReadCounts((prev) => ({
      ...prev,
      [sentence]: (prev[sentence] || 0) + 1
    }));
  };

  const tabs = [
    { id: 'map', label: '0. 🗺️ 概览', icon: MapIcon },
    { id: 'zero', label: '1. 🗣️ 发音', icon: Volume2 },
    { id: 'words', label: '2. 🧱 单词', icon: Layers },
    { id: 'sentences', label: '3. 🔑 句子', icon: SentenceIcon },
    { id: 'reading', label: '4. 📝 短文', icon: FileText }
  ];

  const coreList = sentencesByLang[targetLang] || sentencesByLang.en;
  const totalMastered = coreList.filter((item) => (readCounts[coreText(item, targetLang)] || 0) >= MASTERY_TARGET).length;
  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;

  return (
    <ReadingAidContext.Provider value={aidValue}>
    <div className="min-h-screen bg-[#F9F9FB] text-stone-800 font-sans p-2 md:p-3 pb-24">
      <div className="max-w-7xl mx-auto space-y-2.5">
        {/* Compact Header */}
        <header className="bg-white rounded-2xl shadow-2xs border border-slate-200/90 px-3.5 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg md:text-xl font-black tracking-tight text-slate-900">
                  Deconstruction Dozen{' '}
                  <span className="text-blue-600">{langConfig.title}</span>
                </h1>
                {/* Language Switcher */}
                <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                  {Object.values(LANGUAGE_CONFIG).map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setTargetLang(l.code)}
                      className={`px-2 py-0.5 rounded-md text-xs font-bold transition-all ${
                        targetLang === l.code
                          ? 'bg-white text-blue-600 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {l.flag} {l.name}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Tim Ferriss 12句解构法 · {langConfig.name}从零破冰与肌肉记忆引擎（12 金句已掌握{' '}
                <strong className="text-emerald-600">{totalMastered}</strong> / {coreList.length}，每句跟读满 {MASTERY_TARGET} 遍算掌握）
              </p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <ReadingAidToggle />
                <button
                  type="button"
                  onClick={() => setEarOpen(true)}
                  className="px-2.5 py-1 rounded-lg text-xs font-bold border bg-blue-50 text-blue-700 border-blue-200 flex items-center gap-1"
                >
                  <Headphones className="w-3.5 h-3.5" />
                  <span>磨耳朵电台</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowApiModal(true)}
              className="lg:hidden px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 text-xs font-bold flex items-center gap-1"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>API</span>
            </button>
          </div>

          {/* Navigation Tabs + Settings */}
          <div className="flex items-center gap-1.5 w-full lg:w-auto overflow-hidden">
            <nav className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl border border-stone-200/80 overflow-x-auto max-w-full scrollbar-none">
              {tabs.map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 whitespace-nowrap ${
                      active
                        ? 'bg-blue-600 text-white shadow-2xs'
                        : 'text-stone-600 hover:bg-white/80 hover:text-stone-900'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setShowApiModal(true)}
              className="hidden lg:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold border border-stone-200/80"
              title="配置自定义 API Key (BYOK)"
            >
              <KeyRound className="w-3.5 h-3.5 text-blue-600" />
              <span>API设置</span>
            </button>
          </div>
        </header>

        {/* Main Content Container */}
        <main className="bg-white rounded-2xl shadow-xs border border-stone-200/90 p-2.5 md:p-4">
          {activeTab === 'map' && <TabMap targetLang={targetLang} onNavigate={setActiveTab} />}
          {activeTab === 'zero' && (
            <TabZeroToOne
              targetLang={targetLang}
              getReadCount={getReadCount}
              onIncrementReadCount={handleIncrementReadCount}
            />
          )}
          {activeTab === 'words' && <TabWords targetLang={targetLang} />}
          {activeTab === 'sentences' && (
            <TabSentences
              targetLang={targetLang}
              getReadCount={getReadCount}
              onIncrementReadCount={handleIncrementReadCount}
            />
          )}
          {activeTab === 'reading' && (
            <TabReading
              targetLang={targetLang}
              getReadCount={getReadCount}
              onIncrementReadCount={handleIncrementReadCount}
            />
          )}
        </main>
      </div>

      {/* BYOK API Key Modal */}
      <ApiSettingsModal
        isOpen={showApiModal}
        onClose={() => setShowApiModal(false)}
        customApiKey={customApiKey}
        setCustomApiKey={setCustomApiKey}
      />

      <EarTrainer targetLang={targetLang} open={earOpen} onClose={() => setEarOpen(false)} />
    </div>
    </ReadingAidContext.Provider>
  );
}
