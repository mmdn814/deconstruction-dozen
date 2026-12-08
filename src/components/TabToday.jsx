// 📅 今日：每天 5～20 分钟的一课（复习 → 新单词 → 新句子 → 小游戏 → 跟读金句），
// 加上连续天数、旅行地图与明信片、每日挑战、日历提醒和备份。数据只存在本机。
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, Settings2, X, Flame, Share2 } from 'lucide-react';
import { LANGUAGE_CONFIG, speakText, stopAllAudio } from '../lib/core.js';
import { ReadingText } from './ReadingText.jsx';
import { ListenGame, BuilderGame, buildListenRounds, buildBuilderRounds } from './StudyGames.jsx';
import { sentencesByLang } from '../data/sentences.js';
import { coreFor } from '../i18n/content.js';
import { coreText } from './TabDeconstruction.jsx';
import { useI18n } from '../i18n/index.js';
import { TRAVEL, travelStop } from '../data/travel.js';
import {
  loadStudy,
  saveStudy,
  langState,
  buildPlan,
  resolveItem,
  gradeCard,
  GRADES,
  dueIds,
  recentIds,
  wordSeq,
  sentSeq,
  computeStreak,
  totalDays,
  dateKey,
  seededRng,
  challengeKey,
  SITE_URL,
  buildIcs,
  downloadFile,
  exportBackup,
  importBackup,
  planSize
} from '../lib/study.js';

const btn = 'px-4 py-2 rounded-xl text-sm font-bold transition-all';

// ---------- 分享：手机上用系统分享，电脑上复制到剪贴板 ----------
const shareText = async (text) => {
  try {
    if (navigator.share) {
      await navigator.share({ text });
      return 'shared';
    }
  } catch {
    return 'cancelled';
  }
  try {
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch {
    return 'failed';
  }
};

// ---------- 一张学习卡（复习 / 新学） ----------
const StudyCard = ({ item, lang, mode, onGrade }) => {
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
const CardDeck = ({ ids, lang, native, mode, onGrade, onDone }) => {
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

// ---------- 开口跟读：一句 12 金句 ----------
const SpeakStep = ({ lang, native, coreId, onShadow, onDone }) => {
  const { t } = useI18n();
  const item = (sentencesByLang[lang] || []).find((s) => s.id === coreId);
  const [count, setCount] = useState(0);
  const speechLang = LANGUAGE_CONFIG[lang]?.speechLang;
  if (!item) return null;
  const text = coreText(item, lang);
  const gloss = coreFor(item, lang, native).cn;
  const play = (rate = 1.0) => speakText(text, rate, 1.0, null, speechLang, `/audio/core/${lang}/core_${item.id}.mp3`);
  return (
    <div className="text-center py-2">
      <p className="text-[11px] font-bold text-indigo-600 mb-2">{t('detail.label', { id: item.id })}</p>
      <ReadingText text={text} lang={lang} size="lg" className="justify-center" />
      <p className="text-sm text-slate-600 mt-2">{gloss}</p>
      <p className="text-xs text-slate-500 mt-3">{t('today.speakHint')}</p>
      <div className="flex justify-center gap-2 my-3">
        <button type="button" onClick={() => play()} className="p-2 rounded-lg bg-indigo-50 text-indigo-700" aria-label={t('dict.play')}>
          <Volume2 className="w-4 h-4" />
        </button>
        <button type="button" onClick={() => play(0.65)} className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-bold">
          {t('common.slow')}
        </button>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => {
            onShadow?.(text);
            setCount((c) => c + 1);
          }}
          className={`${btn} bg-violet-600 text-white`}
        >
          {t('today.speakCount', { n: Math.min(count + 1, 3) })}
        </button>
        <button type="button" onClick={onDone} className={`${btn} ${count >= 3 ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'}`}>
          {count >= 3 ? t('today.finishLesson') : t('today.skip')}
        </button>
      </div>
    </div>
  );
};

// ---------- 一课的流程 ----------
const LessonRunner = ({ lang, native, steps, timer, onGrade, onShadow, onFinish, onExit }) => {
  const { t } = useI18n();
  const [si, setSi] = useState(0);
  const step = steps[si];
  const next = useCallback(() => {
    if (si + 1 >= steps.length) onFinish();
    else setSi((x) => x + 1);
  }, [si, steps.length, onFinish]);

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-3">
        <div className="flex gap-1 flex-wrap">
          {steps.map((s, i) => (
            <span key={i} className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold ${i === si ? 'bg-indigo-600 text-white' : i < si ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
              {t(`today.step.${s.label}`)}
            </span>
          ))}
        </div>
        <button type="button" onClick={onExit} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100" aria-label={t('today.exit')}>
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="rounded-2xl border border-slate-200 p-4 bg-white">
        {(step.type === 'review' || step.type === 'learn') && (
          <CardDeck key={si} ids={step.ids} lang={lang} native={native} mode={step.type} onGrade={onGrade} onDone={next} />
        )}
        {step.type === 'listen' && <ListenGame key={si} lang={lang} rounds={step.rounds} timer={timer ? 8 : 0} onDone={next} />}
        {step.type === 'builder' && <BuilderGame key={si} lang={lang} rounds={step.rounds} timer={timer ? 1 : 0} onDone={next} />}
        {step.type === 'speak' && <SpeakStep key={si} lang={lang} native={native} coreId={step.coreId} onShadow={onShadow} onDone={next} />}
      </div>
    </div>
  );
};

// ---------- 主页面 ----------
export const TabToday = ({ targetLang: lang, onNavigate, onShadow }) => {
  const { t, native } = useI18n();
  const [study, setStudyState] = useState(loadStudy);
  const setStudy = useCallback((updater) => {
    setStudyState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveStudy(next);
      return next;
    });
  }, []);
  const [run, setRun] = useState(null); // { kind: 'full' | 'mini' | 'challenge', steps }
  const [justDone, setJustDone] = useState(null); // 'full' | 'mini'
  const [showSettings, setShowSettings] = useState(false);
  const [postcard, setPostcard] = useState(null);
  const [toast, setToast] = useState('');
  const [playing, setPlaying] = useState(false);
  const playRef = useRef(0);

  const today = dateKey();
  const ls = langState(study, lang);
  const plan = useMemo(() => buildPlan(study, lang), [study, lang]);
  const { streak, leaveLeftThisWeek } = computeStreak(study.checkins);
  const checkin = study.checkins[today];
  const doneFull = Boolean(checkin?.full?.includes(lang));
  const doneMini = Boolean(checkin?.light?.includes(lang));
  const nextStop = travelStop(lang, ls.day);
  const travel = TRAVEL[lang] || TRAVEL.en;
  const langName = t(`lang.${lang}`);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };
  useEffect(() => () => stopAllAudio(), []);
  useEffect(() => {
    setRun(null);
    setJustDone(null);
  }, [lang]);

  const updateLang = (fn) =>
    setStudy((s) => ({ ...s, langs: { ...s.langs, [lang]: fn(langState(s, lang)) } }));

  const grade = useCallback(
    (id, g) => updateLang((l) => ({ ...l, cards: { ...l.cards, [id]: gradeCard(l.cards[id], g) } })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang]
  );

  const addCheckin = (s, kind) => {
    const c = s.checkins[today] || { full: [], light: [] };
    const list = c[kind] || [];
    return { ...s.checkins, [today]: { ...c, [kind]: list.includes(lang) ? list : [...list, lang] } };
  };

  // ----- 开始一课 -----
  const startFull = () => {
    const rng = seededRng(`${today}|${lang}|${ls.day}`);
    const steps = [];
    if (plan.review.length) steps.push({ type: 'review', label: 'review', ids: plan.review });
    if (plan.words.length) steps.push({ type: 'learn', label: 'words', ids: plan.words });
    if (plan.sentences.length) steps.push({ type: 'learn', label: 'sentences', ids: plan.sentences });
    if (plan.game === 'listen') steps.push({ type: 'listen', label: 'game', rounds: buildListenRounds(lang, rng, plan.gameRounds) });
    else {
      // 拼句用今天和最近学过的句子
      const seq = sentSeq();
      const recent = seq.slice(Math.max(0, ls.sentPtr - 12), ls.sentPtr + plan.sentences.length);
      const items = recent.map((id) => resolveItem(id, lang, native)).filter(Boolean);
      const rounds = buildBuilderRounds(lang, items, rng, Math.min(plan.gameRounds, 5));
      if (rounds.length) steps.push({ type: 'builder', label: 'game', rounds });
      else steps.push({ type: 'listen', label: 'game', rounds: buildListenRounds(lang, rng, plan.gameRounds) });
    }
    steps.push({ type: 'speak', label: 'speak', coreId: plan.coreId });
    setJustDone(null);
    setRun({ kind: 'full', steps, words: plan.words.length, sentences: plan.sentences.length });
  };
  const startMini = () => {
    let ids = dueIds(ls.cards).slice(0, 10);
    if (!ids.length) ids = recentIds(ls.cards, 8);
    const steps = ids.length
      ? [{ type: 'review', label: 'review', ids }]
      : [{ type: 'learn', label: 'words', ids: wordSeq(lang).slice(ls.wordPtr, ls.wordPtr + 3) }];
    setJustDone(null);
    setRun({ kind: 'mini', steps, words: ids.length ? 0 : 3, sentences: 0 });
  };

  const finishRun = () => {
    const r = run;
    setRun(null);
    if (r.kind === 'full') {
      const stop = travelStop(lang, ls.day);
      setStudy((s) => {
        const l = langState(s, lang);
        return {
          ...s,
          checkins: addCheckin(s, 'full'),
          langs: {
            ...s.langs,
            [lang]: {
              ...l,
              day: l.day + 1,
              wordPtr: l.wordPtr + r.words,
              sentPtr: l.sentPtr + r.sentences,
              postcards: [...(l.postcards || []), { day: l.day + 1, date: today }]
            }
          }
        };
      });
      setJustDone('full');
      setPostcard({ ...stop, day: ls.day + 1, date: today, fresh: true });
    } else {
      setStudy((s) => {
        const l = langState(s, lang);
        return { ...s, checkins: addCheckin(s, 'light'), langs: { ...s.langs, [lang]: { ...l, wordPtr: l.wordPtr + r.words } } };
      });
      setJustDone('mini');
    }
  };

  // ----- 连读今天的内容 -----
  const playToday = () => {
    if (playing) {
      playRef.current += 1;
      stopAllAudio();
      setPlaying(false);
      return;
    }
    const size = planSize(study.settings.minutes);
    const ids = [
      ...wordSeq(lang).slice(Math.max(0, ls.wordPtr - size.words), ls.wordPtr),
      ...sentSeq().slice(Math.max(0, ls.sentPtr - size.sentences), ls.sentPtr)
    ];
    // 没有录音的单词跳过（和单词页一样不播放）
    const items = ids.map((id) => resolveItem(id, lang, native)).filter((it) => it && (it.kind !== 'word' || it.audioUrl));
    if (!items.length) return;
    const token = (playRef.current += 1);
    setPlaying(true);
    const speechLang = LANGUAGE_CONFIG[lang]?.speechLang;
    const step = (i) => {
      if (playRef.current !== token) return;
      if (i >= items.length) {
        setPlaying(false);
        return;
      }
      speakText(items[i].speak, 0.95, 1.0, () => setTimeout(() => step(i + 1), 900), speechLang, items[i].audioUrl);
    };
    step(0);
  };

  // ----- 今日挑战 -----
  const cKey = challengeKey(lang);
  const challenge = study.challenges?.[cKey];
  const startChallenge = () => {
    const rng = seededRng(`challenge|${cKey}`);
    const pool = sentSeq()
      .slice(0, 120)
      .map((id) => resolveItem(id, lang, native))
      .filter(Boolean);
    const listen = buildListenRounds(lang, rng, 3);
    const builder = buildBuilderRounds(lang, pool, rng, 2);
    setRun({
      kind: 'challenge',
      steps: [
        { type: 'listen', label: 'game', rounds: listen },
        { type: 'builder', label: 'game', rounds: builder }
      ],
      results: []
    });
  };
  const challengeGrid = (res) => res.map((ok) => (ok ? '🟩' : '🟥')).join('');
  const shareChallenge = async (res) => {
    const msg = `${t('today.challengeShare', {
      flag: travel.flag,
      date: today,
      grid: challengeGrid(res),
      score: res.filter(Boolean).length,
      total: res.length,
      streak
    })}\n${SITE_URL}`;
    const r = await shareText(msg);
    if (r === 'copied') showToast(t('today.shared'));
  };
  const shareDay = async () => {
    const msg = `${t('today.shareText', { lang: langName, day: ls.day, streak })} ${travel.flag}\n${SITE_URL}`;
    const r = await shareText(msg);
    if (r === 'copied') showToast(t('today.shared'));
  };

  // ----- 设置 -----
  const setSetting = (k, v) => setStudy((s) => ({ ...s, settings: { ...s.settings, [k]: v } }));
  const addToCalendar = () => {
    const ics = buildIcs({
      time: study.settings.remindAt,
      title: t('today.icsTitle', { n: study.settings.minutes }),
      description: t('today.icsDesc')
    });
    downloadFile('deconstruction-dozen-daily.ics', ics, 'text/calendar');
  };
  const doExport = () => downloadFile(`deconstruction-dozen-backup-${today}.json`, exportBackup(), 'application/json');
  const doImport = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importBackup(String(reader.result));
        alert(t('today.set.importOk'));
        window.location.reload();
      } catch {
        alert(t('today.set.importFail'));
      }
    };
    reader.readAsText(file);
  };

  // ================= 正在上课 =================
  if (run) {
    if (run.kind === 'challenge') {
      return (
        <ChallengeRunner
          lang={lang}
          run={run}
          timer={study.settings.timer}
          onExit={() => setRun(null)}
          onFinish={(res) => {
            setRun(null);
            if (!challenge) setStudy((s) => ({ ...s, challenges: { ...(s.challenges || {}), [cKey]: { results: res } } }));
          }}
        />
      );
    }
    return (
      <LessonRunner
        lang={lang}
        native={native}
        steps={run.steps}
        timer={study.settings.timer}
        onGrade={grade}
        onShadow={onShadow}
        onFinish={finishRun}
        onExit={() => setRun(null)}
      />
    );
  }

  const minutes = study.settings.minutes;
  const onboarding = !study.settings.onboarded;

  return (
    <div className="space-y-3">
      {/* 头部：天数、下一站、连续天数 */}
      <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-3 md:p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-[10px] font-black bg-indigo-600 text-white px-2 py-0.5 rounded-md">{t('today.badge')}</span>
            <h2 className="text-lg font-black text-slate-900 mt-1.5">
              {travel.flag} {t('today.dayStop', { n: ls.day + 1, stop: `${nextStop.emoji} ${nextStop.name}` })}
            </h2>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {t('today.totalDays', { n: totalDays(study.checkins) })} · {leaveLeftThisWeek ? t('today.leaveLeft') : t('today.leaveUsed')}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 text-sm font-black">
              <Flame className="w-4 h-4" /> {streak}
            </span>
            <button type="button" onClick={() => setShowSettings((x) => !x)} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600" aria-label={t('today.settings')}>
              <Settings2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 设置 */}
      {(showSettings || onboarding) && (
        <div className="rounded-2xl border border-slate-200 p-3 md:p-4 space-y-3">
          <p className="text-sm font-black text-slate-800">{onboarding ? t('today.firstTitle') : t('today.settings')}</p>
          <div>
            <p className="text-xs font-bold text-slate-600 mb-1.5">{onboarding ? t('today.firstMinutes') : t('today.set.minutes')}</p>
            <div className="flex gap-2">
              {[5, 10, 20].map((m) => (
                <button key={m} type="button" onClick={() => setSetting('minutes', m)} className={`${btn} border ${minutes === m ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'}`}>
                  {t('today.minutes', { n: m })}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-600 mb-1.5">{onboarding ? t('today.firstTime') : t('today.set.remind')}</p>
            <div className="flex flex-wrap items-center gap-2">
              <input type="time" value={study.settings.remindAt} onChange={(e) => setSetting('remindAt', e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-bold" />
              <button type="button" onClick={addToCalendar} className={`${btn} bg-white border border-slate-200 text-slate-700`}>
                {t('today.set.calendar')}
              </button>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">{t('today.set.calendarNote')}</p>
          </div>
          {!onboarding && (
            <>
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <input type="checkbox" checked={study.settings.timer} onChange={(e) => setSetting('timer', e.target.checked)} className="w-4 h-4" />
                {t('today.set.timer')}
              </label>
              <div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={doExport} className={`${btn} bg-white border border-slate-200 text-slate-700`}>
                    {t('today.set.export')}
                  </button>
                  <label className={`${btn} bg-white border border-slate-200 text-slate-700 cursor-pointer`}>
                    {t('today.set.import')}
                    <input type="file" accept="application/json,.json" className="hidden" onChange={(e) => e.target.files?.[0] && doImport(e.target.files[0])} />
                  </label>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">{t('today.set.backupNote')}</p>
              </div>
            </>
          )}
          {onboarding && (
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => setSetting('onboarded', true)} className={`${btn} bg-slate-900 text-white`}>
                {t('today.firstGo')}
              </button>
              <button type="button" onClick={() => onNavigate?.('map')} className="text-xs font-bold text-indigo-600 underline">
                {t('today.firstMap')}
              </button>
            </div>
          )}
        </div>
      )}

      {/* 今天的一课 */}
      {!onboarding && (
        <div className="rounded-2xl border border-slate-200 p-3 md:p-4">
          {justDone || doneFull || doneMini ? (
            <div className="text-center py-2">
              <p className="text-xl font-black text-emerald-700">{justDone === 'mini' || (!doneFull && doneMini) ? t('today.doneMini') : t('today.doneTitle')}</p>
              <p className="text-sm text-slate-600 mt-1">{t('today.streakLine', { n: streak })}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <button type="button" onClick={playToday} className={`${btn} bg-indigo-50 text-indigo-700 border border-indigo-200`}>
                  {playing ? t('today.stopPlay') : t('today.playToday')}
                </button>
                <button type="button" onClick={shareDay} className={`${btn} bg-white border border-slate-200 text-slate-700 inline-flex items-center gap-1`}>
                  <Share2 className="w-4 h-4" /> {t('today.share')}
                </button>
                <button type="button" onClick={startFull} className={`${btn} bg-slate-900 text-white`}>
                  {doneFull ? t('today.again') : t('today.start')}
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="text-sm font-black text-slate-800 mb-2">{t('today.planTitle', { n: minutes })}</p>
              <ul className="text-sm text-slate-700 space-y-1 mb-3">
                <li>🔁 {plan.review.length ? t('today.plan.review', { n: plan.review.length }) : t('today.nothingDue')}</li>
                {plan.words.length > 0 && <li>🧱 {t('today.plan.words', { n: plan.words.length })}</li>}
                {plan.sentences.length > 0 && <li>🪜 {t('today.plan.sentences', { n: plan.sentences.length })}</li>}
                <li>{plan.game === 'listen' ? t('today.plan.game.listen') : t('today.plan.game.builder')}</li>
                <li>🎤 {t('today.plan.speak', { n: plan.coreId })}</li>
              </ul>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={startFull} className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-base font-black shadow-sm">
                  {t('today.start')}
                </button>
                <button type="button" onClick={startMini} className="text-xs font-bold text-slate-500 underline">
                  {t('today.mini')}
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* 今日挑战 */}
      {!onboarding && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-3 md:p-4">
          <p className="text-sm font-black text-slate-800">{t('today.challengeTitle')}</p>
          <p className="text-xs text-slate-600 mt-0.5 mb-2">{t('today.challengeDesc')}</p>
          {challenge ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-lg">{challengeGrid(challenge.results)}</span>
              <span className="text-sm font-black text-slate-800">
                {t('today.challengeDone', { score: challenge.results.filter(Boolean).length, total: challenge.results.length })}
              </span>
              <button type="button" onClick={() => shareChallenge(challenge.results)} className={`${btn} bg-white border border-slate-200 text-slate-700 inline-flex items-center gap-1`}>
                <Share2 className="w-4 h-4" /> {t('today.share')}
              </button>
              <button type="button" onClick={startChallenge} className="text-xs font-bold text-slate-500 underline">
                {t('today.challengeRetry')}
              </button>
            </div>
          ) : (
            <button type="button" onClick={startChallenge} className={`${btn} bg-amber-500 text-white`}>
              {t('today.challengeStart')}
            </button>
          )}
        </div>
      )}

      {/* 旅行地图 */}
      <div className="rounded-2xl border border-slate-200 p-3 md:p-4">
        <p className="text-sm font-black text-slate-800">{t('today.mapTitle')}</p>
        <p className="text-xs text-slate-600 mt-0.5 mb-3">{t('today.mapDesc')}</p>
        {nextStop.lap > 1 && <p className="text-[11px] font-bold text-indigo-600 mb-2">{t('today.lap', { n: nextStop.lap })}</p>}
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-1.5">
          {travel.stops.map(([emoji, name], i) => {
            const lapBase = (nextStop.lap - 1) * travel.stops.length;
            const reached = lapBase + i < ls.day;
            const isNext = lapBase + i === ls.day;
            const card = reached ? (ls.postcards || []).find((p) => p.day === lapBase + i + 1) : null;
            return (
              <button
                key={i}
                type="button"
                title={name}
                disabled={!reached}
                onClick={() => setPostcard({ emoji, name, day: lapBase + i + 1, date: card?.date || '' })}
                className={`aspect-square rounded-xl flex flex-col items-center justify-center text-center p-0.5 border ${
                  reached ? 'bg-emerald-50 border-emerald-200' : isNext ? 'bg-indigo-50 border-indigo-400 border-2 animate-pulse' : 'bg-slate-50 border-slate-100'
                }`}
              >
                <span className={`text-lg md:text-xl ${reached || isNext ? '' : 'grayscale opacity-30'}`}>{emoji}</span>
                <span className="text-[8.5px] leading-tight text-slate-500 font-bold">{i + 1}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 明信片 */}
      {postcard && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setPostcard(null)}>
          <div className="w-full max-w-sm rounded-2xl bg-[#fffdf7] border-4 border-dashed border-amber-300 p-5 text-center shadow-xl" onClick={(e) => e.stopPropagation()}>
            {postcard.fresh && <p className="text-xs font-black text-amber-600 mb-1">{t('today.newPostcard')}</p>}
            <p className="text-6xl my-2">{postcard.emoji}</p>
            <p className="text-lg font-black text-slate-900">{postcard.name}</p>
            <p className="text-xs text-slate-500 mt-1">{t('today.postcardDay', { n: postcard.day, date: postcard.date })}</p>
            <p className="text-sm text-slate-700 mt-3">{t('today.postcardFrom', { stop: postcard.name })}</p>
            <button type="button" onClick={() => setPostcard(null)} className={`${btn} bg-slate-900 text-white mt-4`}>
              {t('common.close')}
            </button>
          </div>
        </div>
      )}

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold shadow-lg">{toast}</div>}
    </div>
  );
};

// ---------- 今日挑战的流程（收集每题对错） ----------
const ChallengeRunner = ({ lang, run, timer, onFinish, onExit }) => {
  const { t } = useI18n();
  const [si, setSi] = useState(0);
  const [all, setAll] = useState([]);
  const step = run.steps[si];
  const done = (res) => {
    const merged = [...all, ...res];
    if (si + 1 >= run.steps.length) onFinish(merged);
    else {
      setAll(merged);
      setSi(si + 1);
    }
  };
  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-black text-amber-700">{t('today.challengeTitle')}</span>
        <button type="button" onClick={onExit} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100" aria-label={t('today.exit')}>
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="rounded-2xl border border-amber-200 p-4 bg-white">
        {step.type === 'listen' ? (
          <ListenGame key={si} lang={lang} rounds={step.rounds} timer={timer ? 8 : 0} onDone={done} />
        ) : (
          <BuilderGame key={si} lang={lang} rounds={step.rounds} timer={timer ? 1 : 0} onDone={done} />
        )}
      </div>
    </div>
  );
};
