// ✍️ 五十音：五十音表（平假名 / 片假名）、每个假名的笔顺动画、描红和手写检查、自选范围的练习。
// 学过和练过的假名记进复习卡（k:假名），和「今日」的复习、棋盘共用同一份进度。
// 笔顺数据来自 KanjiVG（CC BY-SA 3.0），见 src/data/kanaStrokes.js。
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, X, RotateCcw } from 'lucide-react';
import { useI18n } from '../i18n/index.js';
import { KANA_STROKES } from '../data/kanaStrokes.js';
import { KANA_ORIGINS } from '../data/boards/kanaOrigins.js';
import { HIRAGANA, toKata, toHiraKana, kanaRomaji, kanaAudio, kanaPracticeQuestions, kanaExampleWords, lookalikeGroups } from '../lib/board.js';
import { loadStudy, saveStudy, gradeCard, GRADES, seededRng } from '../lib/study.js';
import { QuizRunner, playJa } from './BoardView.jsx';
import { TypingTrainer } from './TypingTrainer.jsx';

// 五十音表的行（空位用 null）
export const KANA_ROWS = [
  ['a', 'あいうえお'],
  ['ka', 'かきくけこ'],
  ['sa', 'さしすせそ'],
  ['ta', 'たちつてと'],
  ['na', 'なにぬねの'],
  ['ha', 'はひふへほ'],
  ['ma', 'まみむめも'],
  ['ya', ['や', null, 'ゆ', null, 'よ']],
  ['ra', 'らりるれろ'],
  ['wa', ['わ', null, null, null, 'を']],
  ['n', ['ん', null, null, null, null]]
].map(([id, cells]) => ({ id, cells: typeof cells === 'string' ? [...cells] : cells }));

const btn = 'px-3 py-1.5 rounded-xl text-sm font-bold transition-all';

// ---------- 进度 ----------
// 写对的次数单独存一份（不放进 dd_study_v1，免得和「今日」页同时保存时互相覆盖）
const WRITE_KEY = 'dd_kana_write_v1';
export const loadWrites = () => {
  try {
    return JSON.parse(localStorage.getItem(WRITE_KEY) || '{}') || {};
  } catch {
    return {};
  }
};
const addWrite = (ch) => {
  const w = loadWrites();
  w[ch] = (w[ch] || 0) + 1;
  try {
    localStorage.setItem(WRITE_KEY, JSON.stringify(w));
  } catch {
    /* 存不了就算了 */
  }
  return w;
};
const cardOf = (study, ch) => study.langs?.ja?.cards?.[`k:${ch}`];
/** 0 没学过 · 1 学过 · 2 掌握（复习卡进入长期复习，并且至少自己写对过一次） */
export const kanaStatus = (study, ch, writes = {}) => {
  const c = cardOf(study, ch);
  if (!c) return 0;
  const wrote = (writes[ch] || 0) > 0;
  return c.state === 2 && c.stability >= 3 && wrote ? 2 : 1;
};
const useStudy = () => {
  const [study, setStudy] = useState(loadStudy);
  const update = (fn) =>
    setStudy((prev) => {
      const next = fn(structuredClone(prev));
      saveStudy(next);
      return next;
    });
  return [study, update];
};
const gradeKana = (s, ch, grade) => {
  s.langs = s.langs || {};
  s.langs.ja = s.langs.ja || { cards: {} };
  s.langs.ja.cards = s.langs.ja.cards || {};
  s.langs.ja.cards[`k:${ch}`] = gradeCard(s.langs.ja.cards[`k:${ch}`], grade);
  return s;
};

// ---------- 笔顺动画 ----------
const startOf = (d) => {
  const m = /^M\s*([\d.]+)[,\s]+([\d.]+)/.exec(d);
  return m ? [Number(m[1]), Number(m[2])] : [0, 0];
};
const Grid = () => (
  <g stroke="#e2e8f0" strokeWidth="0.6" strokeDasharray="2 2">
    <line x1="54.5" y1="0" x2="54.5" y2="109" />
    <line x1="0" y1="54.5" x2="109" y2="54.5" />
  </g>
);

export const StrokeAnim = ({ ch, size = 150 }) => {
  const paths = KANA_STROKES[ch] || [];
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-center">
      <svg key={run} viewBox="0 0 109 109" width={size} height={size} className="rounded-xl border border-slate-200 bg-white">
        <style>{'@keyframes kvDraw{to{stroke-dashoffset:0}}'}</style>
        <Grid />
        {paths.map((d, i) => (
          <path key={`g${i}`} d={d} fill="none" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        ))}
        {paths.map((d, i) => (
          <path
            key={`s${i}`}
            d={d}
            pathLength="1"
            fill="none"
            stroke="#0f172a"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ strokeDasharray: 1, strokeDashoffset: 1, animation: `kvDraw 0.55s ease-in-out ${i * 0.75}s forwards` }}
          />
        ))}
        {paths.map((d, i) => {
          const [x, y] = startOf(d);
          return (
            <text key={`n${i}`} x={x - 4} y={y - 2} fontSize="8" fontWeight="700" fill="#e11d48">
              {i + 1}
            </text>
          );
        })}
      </svg>
      <button type="button" onClick={() => setRun((r) => r + 1)} className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
        <RotateCcw className="w-3 h-3" /> {paths.length}
      </button>
    </div>
  );
};

// ---------- 描红 / 手写：每写一笔就和标准笔画比一比 ----------
const resample = (pts, n = 16) => {
  if (pts.length < 2) return Array.from({ length: n }, () => pts[0] || [0, 0]);
  const seg = [0];
  for (let i = 1; i < pts.length; i++) seg.push(seg[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = seg[seg.length - 1] || 1;
  const out = [];
  let j = 0;
  for (let k = 0; k < n; k++) {
    const target = (total * k) / (n - 1);
    while (j < seg.length - 2 && seg[j + 1] < target) j++;
    const span = seg[j + 1] - seg[j] || 1;
    const f = Math.min(1, Math.max(0, (target - seg[j]) / span));
    out.push([pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f]);
  }
  return out;
};
const meanDist = (a, b) => a.reduce((s, p, i) => s + Math.hypot(p[0] - b[i][0], p[1] - b[i][1]), 0) / a.length;
/** 这一笔写得对不对：形状和位置大致对上，并且方向不能反 */
export const strokeMatches = (user, ref, tol) => {
  const u = resample(user);
  const r = resample(ref);
  const fwd = meanDist(u, r);
  const back = meanDist([...u].reverse(), r);
  return fwd <= tol && fwd <= back + 1;
};

export const WritePad = ({ ch, guide = true, tol = 15, size = 240, onDone }) => {
  const { t } = useI18n();
  const paths = KANA_STROKES[ch] || [];
  const svgRef = useRef(null);
  const refEls = useRef([]);
  const [done, setDone] = useState(0);
  const [cur, setCur] = useState(null);
  const [bad, setBad] = useState(null);
  const [misses, setMisses] = useState(0);
  const [missHere, setMissHere] = useState(0);
  useEffect(() => {
    setDone(0);
    setMisses(0);
    setMissHere(0);
    setBad(null);
  }, [ch, guide]);

  const toLocal = (e) => {
    const r = svgRef.current.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 109, ((e.clientY - r.top) / r.height) * 109];
  };
  const refPoints = (i) => {
    const el = refEls.current[i];
    if (!el) return [];
    const len = el.getTotalLength();
    return Array.from({ length: 24 }, (_, k) => {
      const p = el.getPointAtLength((len * k) / 23);
      return [p.x, p.y];
    });
  };
  const down = (e) => {
    if (done >= paths.length) return;
    e.preventDefault();
    svgRef.current.setPointerCapture?.(e.pointerId);
    setBad(null);
    setCur([toLocal(e)]);
  };
  const move = (e) => {
    if (!cur) return;
    e.preventDefault();
    setCur((c) => [...c, toLocal(e)]);
  };
  const up = () => {
    if (!cur) return;
    const pts = cur;
    setCur(null);
    const ok = strokeMatches(pts, refPoints(done), tol);
    if (ok) {
      const nd = done + 1;
      setDone(nd);
      setMissHere(0);
      if (nd >= paths.length) onDone?.({ misses });
    } else {
      setBad(pts);
      setMisses((m) => m + 1);
      setMissHere((m) => m + 1);
    }
  };
  const poly = (pts) => pts.map((p) => p.join(',')).join(' ');
  const next = paths[done];
  const [hx, hy] = next ? startOf(next) : [0, 0];
  return (
    <div className="flex flex-col items-center">
      <svg
        ref={svgRef}
        viewBox="0 0 109 109"
        width={size}
        height={size}
        className="rounded-2xl border-2 border-slate-300 bg-white touch-none select-none"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        data-writepad={ch}
      >
        <Grid />
        {paths.map((d, i) => (
          <path
            key={i}
            ref={(el) => (refEls.current[i] = el)}
            d={d}
            fill="none"
            stroke={i < done ? '#0f172a' : guide ? '#e2e8f0' : 'transparent'}
            strokeWidth={i < done ? 5 : 6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
        {/* 写错两次：把这一笔亮出来；写错一次：标出起笔的位置 */}
        {next && missHere >= 2 && <path d={next} fill="none" stroke="#fda4af" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />}
        {next && (guide || missHere >= 1) && <circle cx={hx} cy={hy} r="3" fill="#e11d48" opacity="0.8" />}
        {bad && <polyline points={poly(bad)} fill="none" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />}
        {cur && <polyline points={poly(cur)} fill="none" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      <p className="text-[11px] font-bold mt-1 h-4 text-center">
        {done >= paths.length ? (
          <span className="text-emerald-600">{t('kana.write.good')}</span>
        ) : bad ? (
          <span className="text-rose-600">{t('kana.write.retry', { n: done + 1 })}</span>
        ) : (
          <span className="text-slate-500">{t('kana.write.stroke', { n: done + 1, total: paths.length })}</span>
        )}
      </p>
    </div>
  );
};

// ---------- 一组假名的详情（平假名 + 片假名一起）：读音、字源、笔顺、例词，然后 描红 ×3 → 自己写 ----------
// 每一轮左边写平假名、右边写片假名，两个都写完才进入下一轮。
const TRACE_TIMES = 3;
export const KanaDetail = ({ ch, onClose, onProgress }) => {
  const { t, native } = useI18n();
  const hira = toHiraKana(ch);
  const kata = toKata(hira);
  const [oh, ok] = KANA_ORIGINS[hira] || [];
  const words = useMemo(() => [...kanaExampleWords(hira, native, 2), ...kanaExampleWords(kata, native, 2)], [hira, kata, native]);
  const [round, setRound] = useState(0); // 0..TRACE_TIMES-1 描红，TRACE_TIMES 自己写，TRACE_TIMES+1 完成
  const [padKey, setPadKey] = useState(0);
  const [doneNow, setDoneNow] = useState({});
  const [totalMiss, setTotalMiss] = useState(0);
  useEffect(() => {
    setRound(0);
    setTotalMiss(0);
    setDoneNow({});
    playJa(hira, kanaAudio(hira));
  }, [hira]);
  const free = round === TRACE_TIMES;
  const finishOne = (c) => ({ misses }) => {
    setTotalMiss((m) => m + misses);
    if (free) onProgress?.(c, misses === 0 ? 'wrote' : 'wroteWithHelp');
    setDoneNow((d) => {
      const next = { ...d, [c]: true };
      if (next[hira] && next[kata]) {
        setTimeout(() => {
          setRound((r) => r + 1);
          setDoneNow({});
          setPadKey((k) => k + 1);
        }, 450);
      }
      return next;
    });
  };
  const restart = () => {
    setRound(0);
    setTotalMiss(0);
    setDoneNow({});
    setPadKey((k) => k + 1);
  };
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={onClose}>
      <div className="bg-white w-full sm:max-w-xl rounded-t-2xl sm:rounded-2xl p-4 max-h-[92vh] overflow-y-auto" onClick={(e) => e.stopPropagation()} data-kana-detail={hira}>
        <div className="flex items-start justify-between">
          <div className="flex items-end gap-3">
            <span className="text-6xl font-black text-slate-900 leading-none">{hira}</span>
            <span className="text-6xl font-black text-indigo-600 leading-none">{kata}</span>
            <div className="pb-1">
              <div className="text-lg font-black text-sky-700">{kanaRomaji(hira)}</div>
              {oh && (
                <div className="text-[11px] text-slate-500 leading-tight">
                  {t('kana.origin', { k: oh, c: hira })}
                  {ok ? ` · ${ok} → ${kata}` : ''}
                </div>
              )}
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100" aria-label={t('today.exit')}>
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex gap-2 mt-2">
          <button type="button" onClick={() => playJa(hira, kanaAudio(hira))} className={`${btn} bg-indigo-50 text-indigo-700 inline-flex items-center gap-1`}>
            <Volume2 className="w-4 h-4" /> {t('kana.listen')}
          </button>
          <button type="button" onClick={() => playJa(hira, kanaAudio(hira), 0.65)} className={`${btn} bg-amber-50 text-amber-700`}>
            {t('common.slow')}
          </button>
        </div>

        <p className="text-xs font-black text-slate-700 mt-3 mb-1">{t('kana.strokeOrderPair')}</p>
        <div className="grid grid-cols-2 gap-2">
          {[hira, kata].map((c) => (
            <div key={c} className="flex flex-col items-center">
              <span className="text-[11px] font-bold text-slate-500">
                {c} · {t('kana.strokes', { n: (KANA_STROKES[c] || []).length })}
              </span>
              <StrokeAnim ch={c} size={130} />
            </div>
          ))}
        </div>

        <p className="text-xs font-black text-slate-700 mt-3 mb-1">{t('kana.examples')}</p>
        {words.length ? (
          <div className="grid grid-cols-2 gap-1.5">
            {words.map((w) => (
              <button key={w.kana} type="button" onClick={() => playJa(w.kana, w.audioUrl)} className="text-left rounded-lg border border-slate-200 px-2 py-1">
                <span className="font-black text-slate-900">{w.kana}</span>
                {w.word !== w.kana && <span className="text-xs text-slate-500 ml-1">{w.word}</span>}
                <span className="block text-[11px] text-slate-600 leading-tight">{w.gloss}</span>
              </button>
            ))}
          </div>
        ) : (
          <p className="text-[11px] text-slate-400">{t('kana.noExamples')}</p>
        )}

        <div className="mt-4 rounded-xl border border-slate-200 p-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-black text-slate-700">
              {round > TRACE_TIMES ? t('kana.write.allDone') : free ? t('kana.write.free') : t('kana.write.trace', { n: round + 1, total: TRACE_TIMES })}
            </p>
            <div className="flex gap-1">
              {Array.from({ length: TRACE_TIMES + 1 }, (_, i) => (
                <span key={i} className={`w-2 h-2 rounded-full ${i < round ? 'bg-emerald-500' : i === round ? 'bg-indigo-500' : 'bg-slate-200'}`} />
              ))}
            </div>
          </div>
          {round <= TRACE_TIMES ? (
            <div className="grid grid-cols-2 gap-2">
              {[hira, kata].map((c) => (
                <div key={`${c}-${padKey}`} className={doneNow[c] ? 'opacity-60 pointer-events-none' : ''}>
                  <WritePad ch={c} guide={!free} tol={free ? 20 : 15} size={150} onDone={finishOne(c)} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-3">
              <p className="text-sm font-bold text-emerald-700">{totalMiss === 0 ? t('kana.write.perfect') : t('kana.write.doneMiss', { n: totalMiss })}</p>
              <button type="button" onClick={restart} className={`${btn} bg-slate-100 text-slate-700 mt-2`}>
                {t('kana.write.again')}
              </button>
            </div>
          )}
          <p className="text-[10.5px] text-slate-400 mt-1">{t('kana.write.note')}</p>
        </div>
      </div>
    </div>
  );
};

/** 在棋盘里打开假名详情：复习卡用棋盘自己的打分（onGrade），写字次数另存 */
export const KanaDetailModal = ({ ch, onClose, onGrade }) => (
  <KanaDetail
    ch={ch}
    onClose={onClose}
    onProgress={(c, how) => {
      addWrite(c);
      onGrade?.(`k:${c}`, how === 'wrote' ? GRADES.good : GRADES.hard);
    }}
  />
);

// 浊音 · 半浊音 和 拗音（33 个，每个都有自己的录音）
const DAKUON_ROWS = ['がぎぐげご', 'ざじずぜぞ', 'だぢづでど', 'ばびぶべぼ', 'ぱぴぷぺぽ'];
const YOON = ['きゃ', 'きゅ', 'きょ', 'しゃ', 'しゅ', 'しょ', 'ちゃ', 'ちゅ', 'ちょ', 'にゃ', 'にゅ', 'にょ', 'ひゃ', 'ひゅ', 'ひょ', 'みゃ', 'みゅ', 'みょ', 'りゃ', 'りゅ', 'りょ', 'ぎゃ', 'ぎゅ', 'ぎょ', 'じゃ', 'じゅ', 'じょ', 'びゃ', 'びゅ', 'びょ', 'ぴゃ', 'ぴゅ', 'ぴょ'];

// ---------- 页面 ----------
const STATUS_STYLE = ['border-slate-200 bg-white', 'border-sky-300 bg-sky-50', 'border-emerald-400 bg-emerald-50'];

export const KanaStudio = () => {
  const { t } = useI18n();
  const [study, update] = useStudy();
  const [writes, setWrites] = useState(loadWrites);
  const [view, setView] = useState('chart');
  const [open, setOpen] = useState(null);

  const all = [...HIRAGANA, ...toKata(HIRAGANA)];
  // 两种一起看时：两种都掌握才算掌握，学过任何一种就算学过
  const cellStatus = (c) => {
    const h = kanaStatus(study, c, writes);
    const k = kanaStatus(study, toKata(c), writes);
    return h === 2 && k === 2 ? 2 : h || k ? 1 : 0;
  };
  const learned = all.filter((c) => kanaStatus(study, c, writes) >= 1).length;
  const mastered = all.filter((c) => kanaStatus(study, c, writes) === 2).length;

  const onProgress = (c, how) => {
    setWrites(addWrite(c));
    update((s) => gradeKana(s, c, how === 'wrote' ? GRADES.good : GRADES.hard));
  };

  // 练习
  const [rows, setRows] = useState(['a', 'ka']);
  const [pMode, setPMode] = useState('mix');
  const [quiz, setQuiz] = useState(null);
  const [result, setResult] = useState(null);
  const chosen = KANA_ROWS.filter((r) => rows.includes(r.id))
    .flatMap((r) => r.cells.filter(Boolean))
    .join('');
  const lookOk = lookalikeGroups(chosen).length > 0;
  const start = () => {
    const rng = seededRng(`kana|${chosen}|${Date.now()}`);
    setResult(null);
    setQuiz(kanaPracticeQuestions(chosen, rng, 10, { script: 'both', mode: pMode === 'look' && lookOk ? 'look' : 'mix' }));
  };
  const onAnswer = (q, ok) => {
    // 题目里出现的是哪种写法，就给那张卡打分（配对题两种都算）
    const shown = q.options[q.answer];
    const ids = q.kind.startsWith('pair') ? [q.ch, toKata(q.ch)] : [/[ァ-ン]/.test(shown) || /[ァ-ン]/.test(q.show || '') ? toKata(q.ch) : q.ch];
    update((s) => {
      ids.forEach((c) => gradeKana(s, c, ok ? GRADES.good : GRADES.again));
      return s;
    });
  };

  return (
    <div className="space-y-3" data-kana-studio>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl bg-stone-100 p-0.5 border border-stone-200">
          {[
            ['chart', t('kana.view.chart')],
            ['practice', t('kana.view.practice')],
            ['type', t('kana.view.type')]
          ].map(([id, label]) => (
            <button key={id} type="button" onClick={() => setView(id)} className={`px-3 py-1 rounded-lg text-xs font-bold ${view === id ? 'bg-slate-900 text-white shadow-xs' : 'text-stone-600'}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {view === 'chart' && (
        <>
          <p className="text-[11.5px] text-slate-600">
            {t('kana.chartIntro')} {t('kana.progress', { learned, mastered, total: all.length })}
          </p>
          <div className="flex flex-wrap gap-3 text-[10.5px] text-slate-500">
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded border border-slate-200 bg-white" /> {t('kana.status.0')}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded border border-sky-300 bg-sky-50" /> {t('kana.status.1')}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded border border-emerald-400 bg-emerald-50" /> {t('kana.status.2')}
            </span>
          </div>
          <div className="space-y-1.5 max-w-xl">
            {KANA_ROWS.map((row) => (
              <div key={row.id} className="grid grid-cols-5 gap-1.5">
                {row.cells.map((c, i) =>
                  c ? (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setOpen(c)}
                      className={`rounded-xl border-2 py-2 flex flex-col items-center active:scale-95 ${STATUS_STYLE[cellStatus(c)]}`}
                      data-kana-cell={c}
                    >
                      <span className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                        {c}
                        <span className="text-lg sm:text-2xl text-indigo-600 ml-0.5">{toKata(c)}</span>
                      </span>
                      <span className="text-[11px] font-bold text-sky-700">{kanaRomaji(c)}</span>
                    </button>
                  ) : (
                    <span key={i} />
                  )
                )}
              </div>
            ))}
          </div>
          <p className="text-xs font-black text-slate-700 pt-2">{t('kana.dakuonTitle')}</p>
          <div className="space-y-1.5 max-w-xl">
            {DAKUON_ROWS.map((row) => (
              <div key={row} className="grid grid-cols-5 gap-1.5">
                {[...row].map((c) => (
                  <button key={c} type="button" onClick={() => setOpen(c)} className={`rounded-xl border-2 py-1.5 flex flex-col items-center active:scale-95 ${STATUS_STYLE[cellStatus(c)]}`} data-kana-cell={c}>
                    <span className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                      {c}
                      <span className="text-base sm:text-xl text-indigo-600 ml-0.5">{toKata(c)}</span>
                    </span>
                    <span className="text-[11px] font-bold text-sky-700">{kanaRomaji(c)}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
          <p className="text-xs font-black text-slate-700 pt-2">{t('kana.youonTitle')}</p>
          <div className="grid grid-cols-3 gap-1.5 max-w-xl">
            {YOON.map((c) => (
              <button key={c} type="button" onClick={() => playJa(c, kanaAudio(c))} className={`rounded-xl border-2 py-1.5 flex flex-col items-center active:scale-95 ${STATUS_STYLE[cellStatus(c)]}`} data-yoon={c}>
                <span className="text-lg sm:text-xl font-black text-slate-900 leading-tight">
                  {c}
                  <span className="text-sm sm:text-lg text-indigo-600 ml-1">{toKata(c)}</span>
                </span>
                <span className="text-[11px] font-bold text-sky-700">{kanaRomaji(c)}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {view === 'practice' && !quiz && (
        <div className="space-y-3 max-w-xl">
          {result !== null && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-sm font-bold text-emerald-800">{t('kana.result', { n: result, total: 10 })}</div>
          )}
          <div>
            <p className="text-xs font-black text-slate-700 mb-1.5">{t('kana.pick.rows')}</p>
            <div className="flex flex-wrap gap-1.5">
              {KANA_ROWS.map((r) => {
                const on = rows.includes(r.id);
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRows((xs) => (on ? xs.filter((x) => x !== r.id) : [...xs, r.id]))}
                    className={`px-2.5 py-1 rounded-lg border text-sm font-black ${on ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-700'}`}
                  >
                    {r.cells[0]}
                  </button>
                );
              })}
              <button type="button" onClick={() => setRows(KANA_ROWS.map((r) => r.id))} className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold text-slate-600">
                {t('kana.pick.all')}
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <div>
              <p className="text-xs font-black text-slate-700 mb-1.5">{t('kana.pick.mode')}</p>
              <div className="inline-flex rounded-xl bg-stone-100 p-0.5 border border-stone-200">
                {[
                  ['mix', t('kana.mode.mix')],
                  ['look', t('kana.mode.look')]
                ].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    disabled={id === 'look' && !lookOk}
                    onClick={() => setPMode(id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold disabled:opacity-40 ${pMode === id ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {pMode === 'look' && !lookOk && <p className="text-[11px] text-slate-500">{t('kana.mode.lookNeed')}</p>}
          <button type="button" disabled={!chosen} onClick={start} className={`${btn} bg-slate-900 text-white disabled:opacity-40`}>
            {t('kana.start', { n: chosen.length })}
          </button>
        </div>
      )}

      {view === 'practice' && quiz && (
        <div className="max-w-xl rounded-2xl border border-slate-200 p-3">
          <QuizRunner
            questions={quiz}
            scored={false}
            onAnswer={onAnswer}
            onDone={(n) => {
              setQuiz(null);
              setResult(n);
            }}
          />
        </div>
      )}

      {view === 'type' && <TypingTrainer />}

      <p className="text-[10.5px] text-slate-400">{t('kana.credit')}</p>
      {open && <KanaDetail ch={open} onClose={() => setOpen(null)} onProgress={onProgress} />}
    </div>
  );
};
