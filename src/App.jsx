import React, { useState, useEffect, useMemo } from 'react';
import {
  Volume2,
  Layers,
  Map as MapIcon,
  BookOpen as SentenceIcon,
  FileText,
  Settings,
  KeyRound,
  Headphones,
  Info,
  CalendarCheck
} from 'lucide-react';

import {
  STORAGE_KEYS,
  loadFromStorage,
  saveToStorage,
  LANGUAGE_CONFIG,
  targetAllowed,
  setSpeechLang
} from './lib/core.js';

import { TabMap } from './components/TabMap.jsx';
import { TabToday } from './components/TabToday.jsx';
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
import { AboutModal } from './components/AboutModal.jsx';
import { I18nContext, NATIVE_LANGS, DEFAULT_NATIVE, getNative, translate } from './i18n/index.js';

const READING_AID_KEY = 'dd_reading_aid_v1';
const NATIVE_KEY = 'dd_native_v1';

// --- Main App Component ---
export default function App() {
  const [targetLang, setTargetLang] = useState(() => loadFromStorage(STORAGE_KEYS.LANG, 'en'));
  const [activeTab, setActiveTab] = useState('today');

  const [readCounts, setReadCounts] = useState(() => loadFromStorage(STORAGE_KEYS.PROGRESS, {}));

  const [showApiModal, setShowApiModal] = useState(false);
  const [customApiKey, setCustomApiKey] = useState(() => loadFromStorage(STORAGE_KEYS.API_KEY, ''));
  const [showAid, setShowAid] = useState(() => loadFromStorage(READING_AID_KEY, true));
  const [earOpen, setEarOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const aidValue = useMemo(() => ({ show: showAid, setShow: setShowAid }), [showAid]);

  // 学习者的母语：决定界面文字和释义用哪种语言；要学的语言不能和母语相同
  const [native, setNativeState] = useState(() => {
    const saved = loadFromStorage(NATIVE_KEY, 'zh');
    return NATIVE_LANGS.some((n) => n.code === saved) ? saved : DEFAULT_NATIVE;
  });
  const setNative = (code) => {
    setNativeState(code);
    if (!targetAllowed(targetLang, code)) {
      const other = Object.keys(LANGUAGE_CONFIG).find((c) => targetAllowed(c, code));
      if (other) setTargetLang(other);
    }
  };
  const i18nValue = useMemo(() => ({ native, setNative, t: (key, vars) => translate(native, key, vars) }), [native, targetLang]);
  const { t } = i18nValue;
  // 页面顶部括号里的标点按母语习惯（中文：（，）；日语：（、）；其他：( , )）
  const paren = getNative(native).paren || [' (', ', ', ')'];

  // 打开时如果保存的目标语言和母语相同（例如母语是英语、上次学的也是英语），换成另一门语言
  useEffect(() => {
    if (!targetAllowed(targetLang, native)) {
      const other = Object.keys(LANGUAGE_CONFIG).find((c) => targetAllowed(c, native));
      if (other) setTargetLang(other);
    }
  }, [native, targetLang]);

  useEffect(() => {
    saveToStorage(NATIVE_KEY, native);
    document.documentElement.lang = getNative(native).htmlLang || native;
  }, [native]);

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

  const langTabs = (LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en).tabs;
  const tabs = [
    { id: 'today', label: t('nav.today'), icon: CalendarCheck },
    { id: 'map', label: t('nav.map'), icon: MapIcon },
    { id: 'zero', label: t('nav.zero'), icon: Volume2 },
    { id: 'words', label: t('nav.words'), icon: Layers },
    { id: 'sentences', label: t('nav.sentences'), icon: SentenceIcon },
    { id: 'reading', label: t('nav.reading'), icon: FileText }
  ].filter((tab) => !langTabs || langTabs.includes(tab.id));
  // 建设中的语言只有部分页面：当前页不在里面就跳到第一页
  const shownTab = tabs.some((tab) => tab.id === activeTab) ? activeTab : tabs[0].id;
  const partial = !!langTabs;
  const targetLangs = Object.values(LANGUAGE_CONFIG).filter((l) => targetAllowed(l.code, native));

  const coreList = sentencesByLang[targetLang] || sentencesByLang.en;
  const totalMastered = coreList.filter((item) => (readCounts[coreText(item, targetLang)] || 0) >= MASTERY_TARGET).length;
  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;

  return (
    <I18nContext.Provider value={i18nValue}>
    <ReadingAidContext.Provider value={aidValue}>
    <div className="min-h-screen bg-[#F9F9FB] text-stone-800 font-sans p-2 md:p-3 pb-24">
      <div className="max-w-7xl mx-auto space-y-2.5">
        {/* Compact Header */}
        <header className="bg-white rounded-2xl shadow-2xs border border-slate-200/90 px-3.5 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h1 className="text-lg md:text-xl font-black tracking-tight text-slate-900">
                  Deconstruction Dozen{' '}
                  <span className="text-blue-600">{langConfig.title}</span>
                </h1>
                {/* Language Switcher */}
                <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                  {targetLangs.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setTargetLang(l.code)}
                      className={`px-2 py-0.5 rounded-md text-xs font-bold capitalize whitespace-nowrap transition-all ${
                        targetLang === l.code
                          ? 'bg-white text-blue-600 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {l.flag} {t(`lang.${l.code}`)}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {partial ? (
                  t('app.partial', { lang: t(`lang.${targetLang}`) })
                ) : (
                  <>
                    {t('app.tagline', { lang: t(`lang.${targetLang}`) })}{paren[0]}
                    <strong className="text-emerald-600">{totalMastered}</strong> / {coreList.length} {t('app.mastery')}
                    {paren[1]}
                    {t('app.masteryRule', { n: MASTERY_TARGET })}
                    {paren[2]}
                  </>
                )}
              </p>
              <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                <label className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold border bg-white text-slate-600 border-slate-200">
                  <span>{t('app.native')}</span>
                  <select
                    value={native}
                    onChange={(e) => setNative(e.target.value)}
                    className="bg-transparent font-bold text-slate-800 outline-none"
                  >
                    {NATIVE_LANGS.map((n) => (
                      <option key={n.code} value={n.code}>
                        {n.name}
                        {n.beta ? ' (Beta)' : ''}
                      </option>
                    ))}
                  </select>
                </label>
                <ReadingAidToggle />
                {!partial && <button
                  type="button"
                  onClick={() => setEarOpen(true)}
                  className="px-2.5 py-1 rounded-lg text-xs font-bold border bg-blue-50 text-blue-700 border-blue-200 flex items-center gap-1"
                >
                  <Headphones className="w-3.5 h-3.5" />
                  <span>{t('app.ear')}</span>
                </button>}
                <button
                  type="button"
                  onClick={() => setAboutOpen(true)}
                  className="px-2.5 py-1 rounded-lg text-xs font-bold border bg-white text-slate-600 border-slate-200 flex items-center gap-1"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>{t('app.about')}</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowApiModal(true)}
              className="lg:hidden px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 text-xs font-bold flex items-center gap-1"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>{t('app.apiShort')}</span>
            </button>
          </div>

          {/* Navigation Tabs + Settings */}
          <div className="flex items-center gap-1.5 w-full lg:w-auto min-w-0 overflow-hidden">
            <nav className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl border border-stone-200/80 overflow-x-auto min-w-0 max-w-full scrollbar-none">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = shownTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 whitespace-nowrap ${
                      active
                        ? 'bg-blue-600 text-white shadow-2xs'
                        : 'text-stone-600 hover:bg-white/80 hover:text-stone-900'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setShowApiModal(true)}
              className="hidden lg:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold border border-stone-200/80"
              title={t('app.apiTitle')}
            >
              <KeyRound className="w-3.5 h-3.5 text-blue-600" />
              <span>{t('app.api')}</span>
            </button>
          </div>
        </header>

        {/* Main Content Container */}
        <main className="bg-white rounded-2xl shadow-xs border border-stone-200/90 p-2.5 md:p-4">
          {shownTab === 'today' && <TabToday targetLang={targetLang} onNavigate={setActiveTab} onShadow={handleIncrementReadCount} />}
          {shownTab === 'map' && <TabMap targetLang={targetLang} onNavigate={setActiveTab} />}
          {shownTab === 'zero' && (
            <TabZeroToOne
              targetLang={targetLang}
              getReadCount={getReadCount}
              onIncrementReadCount={handleIncrementReadCount}
            />
          )}
          {shownTab === 'words' && <TabWords targetLang={targetLang} />}
          {shownTab === 'sentences' && (
            <TabSentences
              targetLang={targetLang}
              getReadCount={getReadCount}
              onIncrementReadCount={handleIncrementReadCount}
            />
          )}
          {shownTab === 'reading' && (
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
      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
    </ReadingAidContext.Provider>
    </I18nContext.Provider>
  );
}
