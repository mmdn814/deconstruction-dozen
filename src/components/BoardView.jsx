// ✈️ 飞行棋（按计划学）：每天一格，每格按「讲 → 练 → 复习 → 考试」走。
// 答对 80% 过关、前进一格；考不过退回上一格（复习版：只有练习和考试）。学过的内容和复习卡都保留。
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Volume2, X } from 'lucide-react';
import { speakText, getWordAudioUrl } from '../lib/core.js';
import { ReadingText } from './ReadingText.jsx';
import { CardDeck } from './StudyCards.jsx';
import { sentencesByLang } from '../data/sentences.js';
import { coreText } from './TabDeconstruction.jsx';
import { useI18n, localized } from '../i18n/index.js';
import { TRAVEL, travelStop } from '../data/travel.js';
import { dueIds, gradeCard, GRADES, seededRng, dateKey } from '../lib/study.js';
import {
  learnedKana,
  kanaRomaji,
  kanaAudio,
  toKata,
  lessonWords,
  objectivesFor,
  cardCheckQuestions,
  practiceQuestions,
  examQuestions,
  passMark,
  boardState
} from '../lib/board.js';
import { KANA_ORIGINS } from '../data/boards/kanaOrigins.js';
import { KanaDetailModal } from './KanaStudio.jsx';

const btn = 'px-4 py-2 rounded-xl text-sm font-bold transition-all';
const ZONE_STYLE = {
  violet: 'bg-violet-50 border-violet-200',
  sky: 'bg-sky-50 border-sky-200',
  emerald: 'bg-emerald-50 border-emerald-200',
  amber: 'bg-amber-50 border-amber-200',
  rose: 'bg-rose-50 border-rose-200'
};
export const playJa = (text, url, rate = 1.0) => {
  if (url) speakText(text, rate, 1.0, null, 'ja-JP', url);
};
const zoneOf = (board, n) => board.zones.find((z) => n >= z.from && n <= z.to) || board.zones[0];

// ---------- 讲 ----------
const ExplainCard = ({ card, native }) => {
  const { t } = useI18n();
  return (
    <div className="rounded-xl border border-slate-200 p-3 mb-3 bg-white">
      <p className="text-sm font-black text-slate-900 mb-1">{localized(card.title, native)}</p>
      <p className="text-sm text-slate-700 leading-relaxed">{localized(card.body, native)}</p>
      {card.examples?.length > 0 && (
        <div className="mt-2 flex flex-col gap-1.5">
          {card.examples.map((ex, i) => {
            if (ex.core) {
              const item = sentencesByLang.ja.find((s) => s.id === ex.core);
              const text = coreText(item, 'ja');
              return (
                <button key={i} type="button" onClick={() => playJa(text, `/audio/core/ja/core_${ex.core}.mp3`)} className="text-left rounded-lg bg-indigo-50/60 border border-indigo-100 p-2">
                  <ReadingText text={text} lang="ja" size="md" />
                  <span className="block text-xs text-slate-600 mt-1">🔊 {localized(ex.gloss, native)}</span>
                </button>
              );
            }
            const url = getWordAudioUrl(ex.word, 'ja');
            return (
              <button key={i} type="button" onClick={() => playJa(ex.word, url)} className="text-left rounded-lg bg-indigo-50/60 border border-indigo-100 px-2.5 py-1.5 flex items-center gap-2">
                <Volume2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                {ex.ruby ? (
                  // 振假名只标在汉字上，后面的平假名词尾不标
                  <span className="text-base font-black text-slate-900">
                    {ex.ruby.map(([base, reading], ri) =>
                      reading ? (
                        <ruby key={ri}>
                          {base}
                          <rt className="text-[10px] font-bold text-rose-600">{reading}</rt>
                        </ruby>
                      ) : (
                        <span key={ri}>{base}</span>
                      )
                    )}
                  </span>
                ) : ex.kana ? (
                  <ruby className="text-base font-black text-slate-900">
                    {ex.word}
                    <rt className="text-[10px] font-bold text-rose-600">{ex.kana}</rt>
                  </ruby>
                ) : (
                  <span className="text-base font-black text-slate-900">{ex.word}</span>
                )}
                <span className="text-xs text-slate-600">· {localized(ex.gloss, native)}</span>
              </button>
            );
          })}
        </div>
      )}
      {!card.examples?.length && <span className="sr-only">{t('board.step.explain')}</span>}
    </div>
  );
};

/** 假名格：点每个假名听一听。大格子显示 平假名 + 片假名 + 罗马字 + 字源 */
const KanaTiles = ({ kana, big = true }) => {
  const { t } = useI18n();
  return (
    <div className={`grid gap-1.5 ${big ? 'grid-cols-3 sm:grid-cols-5' : 'grid-cols-6 sm:grid-cols-8'}`}>
      {[...kana].map((ch) => {
        const [oh, ok] = KANA_ORIGINS[ch] || [];
        return (
          <button key={ch} type="button" onClick={() => playJa(ch, kanaAudio(ch))} className={`rounded-xl border border-sky-200 bg-white flex flex-col items-center justify-center ${big ? 'py-2.5' : 'py-1.5'} active:scale-95`}>
            <span className={big ? 'text-3xl font-black text-slate-900' : 'text-lg font-black text-slate-900'}>
              {ch}
              <span className={`${big ? 'text-2xl' : 'text-base'} text-indigo-700 ml-1`}>{toKata(ch)}</span>
            </span>
            <span className="text-[11px] font-bold text-sky-700">{kanaRomaji(ch)}</span>
            {big && oh && (
              <span className="text-[10px] text-slate-500 mt-0.5" title={t('board.originHint')}>
                {oh}→{ch}
                {ok ? ` · ${ok}→${toKata(ch)}` : ''}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

// ---------- 练 / 考：选择题 ----------
export const QuizRunner = ({ questions, scored, onDone, onAnswer }) => {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [correct, setCorrect] = useState(0);
  const q = questions[i];
  useEffect(() => {
    if (q?.audio && (q.kind === 'listenKana' || q.kind === 'listenWord')) {
      const id = setTimeout(() => playJa(q.speak, q.audio), 250);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [q]);
  if (!q) return null;
  const done = picked !== null;
  const ok = done && picked === q.answer;
  const prompt = q.prompt || t(q.look ? 'kana.q.look' : `board.q.${q.kind}`);
  const pick = (idx) => {
    if (done) return;
    setPicked(idx);
    onAnswer?.(q, idx === q.answer);
    if (idx === q.answer) setCorrect((c) => c + 1);
    else if (q.audio) setTimeout(() => playJa(q.speak, q.audio), 250);
  };
  const next = () => {
    if (i + 1 >= questions.length) onDone(correct);
    else {
      setI(i + 1);
      setPicked(null);
    }
  };
  const bigOptions = q.kind === 'listenKana' || q.kind === 'pairToKata' || q.kind === 'pairToHira';
  return (
    <div>
      <div className="flex items-center justify-between mb-2 text-[11px] font-bold text-slate-500">
        <span>{scored ? t('board.step.exam') : t('board.practiceTitle')}</span>
        <span>
          {i + 1} / {questions.length}
          {scored ? '' : ` · ✅ ${correct}`}
        </span>
      </div>
      <p className="text-sm font-bold text-slate-800 mb-2">{prompt}</p>
      {q.show && (
        <div className="flex items-center justify-center gap-2 my-3">
          <span className="text-4xl font-black text-slate-900">{q.show}</span>
          {q.audio && q.kind === 'wordMeaning' && (
            <button type="button" onClick={() => playJa(q.speak, q.audio)} className="p-2 rounded-lg bg-indigo-50 text-indigo-700" aria-label={t('dict.play')}>
              <Volume2 className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
      {q.audio && (q.kind === 'listenKana' || q.kind === 'listenWord') && (
        <div className="flex justify-center gap-2 my-3">
          <button type="button" onClick={() => playJa(q.speak, q.audio)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-sm font-bold">
            <Volume2 className="w-4 h-4" /> {t('game.replay')}
          </button>
          <button type="button" onClick={() => playJa(q.speak, q.audio, 0.65)} className="px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-sm font-bold">
            {t('common.slow')}
          </button>
        </div>
      )}
      <div className={`grid gap-2 ${bigOptions ? 'grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {q.options.map((opt, idx) => {
          const style = !done
            ? 'bg-white border-slate-200 hover:border-indigo-400'
            : idx === q.answer
              ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
              : idx === picked
                ? 'bg-rose-50 border-rose-300 text-rose-700'
                : 'bg-white border-slate-200 opacity-60';
          return (
            <button key={idx} type="button" data-answer={idx === q.answer ? '1' : undefined} onClick={() => pick(idx)} className={`rounded-xl border-2 px-2 ${bigOptions ? 'py-3 text-2xl' : 'py-2.5 text-base'} font-black transition-all ${style}`}>
              {opt}
            </button>
          );
        })}
      </div>
      {done && (
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className={`text-sm font-bold ${ok ? 'text-emerald-700' : 'text-rose-600'}`}>
            {ok ? t('game.correct') : t('board.answerWas', { a: q.options[q.answer] })}
          </span>
          <button type="button" onClick={next} className={`${btn} bg-slate-900 text-white`}>
            {i + 1 >= questions.length ? t('game.finish') : t('game.next')}
          </button>
        </div>
      )}
    </div>
  );
};

// ---------- 学完你能…… ----------
const Objectives = ({ items, title }) => (
  <div className="rounded-xl bg-indigo-50/70 border border-indigo-100 p-3 mb-3">
    <p className="text-xs font-black text-indigo-700 mb-1">{title}</p>
    <ol className="list-decimal pl-5 text-sm text-slate-700 space-y-0.5">
      {items.map((o) => (
        <li key={o.id}>{o.text}</li>
      ))}
    </ol>
  </div>
);

/** 本课单词：点一下听 */
const WordList = ({ words }) => (
  <div className="grid grid-cols-2 gap-2">
    {words.map((w) => (
      <button key={w.id} type="button" onClick={() => playJa(w.kana, w.audioUrl)} className="rounded-xl border border-slate-200 p-2 text-left">
        <span className="block text-lg font-black text-slate-900">{w.kana}</span>
        <span className="block text-[11px] text-slate-500">
          {w.romaji ? `${w.romaji} · ` : ''}
          {w.word !== w.kana ? `${w.word} · ` : ''}
          {w.gloss}
        </span>
      </button>
    ))}
  </div>
);

// ---------- 一格的完整流程：讲（一张卡 + 当场 2 题）→ 本课单词 → 练 → 复习 → 考 ----------
const SquareLesson = ({ board, index, review, native, cards, onGrade, onFinish, onExit }) => {
  const { t } = useI18n();
  const sq = board.squares[index];
  const { all: learned, fresh } = useMemo(() => learnedKana(board, index), [board, index]);
  const [writing, setWriting] = useState(null);
  const rng = useMemo(() => seededRng(`${board.id}|${index}|${Date.now()}`), [board.id, index]);
  const objectives = useMemo(() => objectivesFor(board, index, native, t), [board, index, native, t]);
  const words = useMemo(() => lessonWords(board, index, native), [board, index, native]);
  const reviewIds = useMemo(() => dueIds(cards).slice(0, 15), [cards]);
  const steps = useMemo(() => {
    const s = [];
    if (!review) s.push('explain');
    s.push('practice');
    if (reviewIds.length) s.push('review');
    s.push('exam');
    return s;
  }, [review, reviewIds.length]);
  const [si, setSi] = useState(0);
  const step = steps[si];
  const next = () => setSi((x) => Math.min(x + 1, steps.length - 1));

  // 讲：一张卡一张卡来，每张后面当场 2 题
  const lessonCards = sq.cards || [];
  const [ci, setCi] = useState(0);
  const [checking, setChecking] = useState(false);
  const checkQs = useMemo(() => cardCheckQuestions(board, index, ci, native, rng), [board, index, ci, native, rng]);
  const showWordsPage = words.length > 0 && sq.type !== 'vocab';
  const afterCard = () => {
    if (ci + 1 < lessonCards.length) {
      setCi(ci + 1);
      setChecking(false);
    } else if (showWordsPage) {
      setCi(lessonCards.length);
      setChecking(false);
    } else next();
  };
  const card = lessonCards[ci];
  const cardWords = sq.type === 'vocab' && card ? words.filter((w) => w.obj === card.obj) : [];

  const [practiceQs] = useState(() => practiceQuestions(board, index, native, rng));
  const [practiceDone, setPracticeDone] = useState(false);
  const [examQs, setExamQs] = useState(null);
  const examPreview = useMemo(() => examQuestions(board, index, native, rng), [board, index, native, rng]);
  const countByObj = examPreview.reduce((m, q) => ({ ...m, [q.obj]: (m[q.obj] || 0) + 1 }), {});

  return (
    <div className="max-w-xl mx-auto">
      {writing && <KanaDetailModal ch={writing} onClose={() => setWriting(null)} onGrade={onGrade} />}
      <div className="flex items-center justify-between mb-3">
        <div className="flex gap-1 flex-wrap items-center">
          <span className="text-xs font-black text-slate-700 mr-1">
            {t('board.square', { n: index + 1 })} · {localized(sq.title, native)}
          </span>
          {steps.map((s, i) => (
            <span key={s} className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold ${i === si ? 'bg-indigo-600 text-white' : i < si ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
              {t(`board.step.${s}`)}
            </span>
          ))}
          {review && <span className="px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-amber-100 text-amber-700">{t('board.reviewTag')}</span>}
        </div>
        <button type="button" onClick={onExit} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100" aria-label={t('today.exit')}>
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="rounded-2xl border border-slate-200 p-3 md:p-4 bg-white">
        {step === 'explain' && (
          <div>
            {ci === 0 && !checking && objectives.length > 0 && <Objectives items={objectives} title={t('board.objectives')} />}
            {card && !checking && (
              <>
                {lessonCards.length > 1 && <p className="text-[11px] font-bold text-slate-400 mb-1">{t('board.cardOf', { n: ci + 1, total: lessonCards.length })}</p>}
                <ExplainCard card={card} native={native} />
                {fresh && sq.type === 'kana' && (
                  <div className="mb-3">
                    <p className="text-xs font-bold text-slate-600 mb-1.5">{t('board.tapAll')}</p>
                    <KanaTiles kana={fresh} />
                    <div className="flex flex-wrap items-center gap-1 mt-2">
                      <span className="text-[11px] font-bold text-slate-600 mr-1">{t('kana.writeThese')}</span>
                      {[...fresh].map((c) => (
                        <button key={c} type="button" onClick={() => setWriting(c)} className="px-2 h-8 rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-800 font-black" data-write-kana={c}>
                          {c}
                          {toKata(c)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {sq.type === 'checkpoint' && <KanaTiles kana={learned} big={false} />}
                {cardWords.length > 0 && (
                  <div className="mb-3">
                    <WordList words={cardWords} />
                  </div>
                )}
                <div className="flex justify-end mt-3">
                  <button type="button" onClick={() => (checkQs.length ? setChecking(true) : afterCard())} className={`${btn} bg-slate-900 text-white`}>
                    {checkQs.length ? t('board.checkNow') : t('board.next')}
                  </button>
                </div>
              </>
            )}
            {card && checking && (
              <div>
                <p className="text-xs font-black text-violet-700 mb-2">{t('board.quickCheck')}</p>
                <QuizRunner key={`check-${ci}`} questions={checkQs} scored={false} onDone={afterCard} />
              </div>
            )}
            {!card && showWordsPage && (
              <div>
                <p className="text-sm font-bold text-slate-800 mb-2">{t('board.lessonWords', { n: words.length })}</p>
                <WordList words={words} />
                <p className="text-[11px] text-slate-500 mt-2">{t('board.wordsNote')}</p>
                <div className="flex justify-end mt-3">
                  <button type="button" onClick={next} className={`${btn} bg-slate-900 text-white`}>
                    {t('board.next')}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
        {step === 'practice' && (
          <div>
            {review && objectives.length > 0 && <Objectives items={objectives} title={t('board.objectives')} />}
            {review && fresh && (
              <div className="mb-3">
                <KanaTiles kana={fresh} />
              </div>
            )}
            {review && words.length > 0 && (
              <div className="mb-3">
                <WordList words={words} />
              </div>
            )}
            {!practiceDone ? (
              <QuizRunner questions={practiceQs} scored={false} onDone={() => setPracticeDone(true)} />
            ) : (
              <div className="text-center py-2">
                <p className="text-sm font-bold text-slate-700">{t('board.practiceDone')}</p>
                <button type="button" onClick={next} className={`${btn} bg-slate-900 text-white mt-3`}>
                  {t('board.next')}
                </button>
              </div>
            )}
          </div>
        )}
        {step === 'review' && <CardDeck ids={reviewIds} lang="ja" native={native} mode="review" onGrade={onGrade} onDone={next} />}
        {step === 'exam' &&
          (examQs ? (
            <QuizRunner
              questions={examQs}
              scored
              onDone={(score) => onFinish({ score, total: examQs.length, learnedWords: words.filter((w) => w.id.startsWith('w:')).map((w) => w.id), fresh: fresh + toKata(fresh) })}
            />
          ) : (
            <div className="py-2">
              <p className="text-sm font-black text-slate-800 mb-2">{t('board.examScope')}</p>
              <ul className="text-sm text-slate-700 space-y-1 mb-3">
                {objectives.map((o) => (
                  <li key={o.id}>
                    • {o.text} <span className="text-xs font-bold text-slate-500">{t('board.qCount', { n: countByObj[o.id] || 0 })}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm font-bold text-slate-800">{t('board.examIntro', { n: examPreview.length, pass: passMark(examPreview.length, board.passRate) })}</p>
              <button type="button" onClick={() => setExamQs(examPreview)} className={`${btn} bg-indigo-600 text-white mt-3`}>
                {t('board.examStart')}
              </button>
            </div>
          ))}
      </div>
    </div>
  );
};

// ---------- 棋盘主页 ----------
export const BoardView = ({ board, study, setStudy, native, onCheckin, onPostcard, onRunningChange }) => {
  const { t } = useI18n();
  const bs = boardState(study, board.id);
  const [running, setRunningState] = useState(false);
  const setRunning = (v) => {
    setRunningState(v);
    onRunningChange?.(v);
  };
  const [result, setResult] = useState(null);
  const sq = board.squares[bs.pos];
  const zone = zoneOf(board, bs.pos + 1);
  const finished = bs.pos >= board.squares.length;
  const cards = study.langs?.[board.lang]?.cards || {};
  const stops = (TRAVEL[board.lang] || TRAVEL.en).stops;

  const saveBoard = useCallback(
    (fn) =>
      setStudy((s) => ({ ...s, boards: { ...(s.boards || {}), [board.id]: fn(boardState(s, board.id)) } })),
    [setStudy, board.id]
  );
  const grade = useCallback(
    (id, g) =>
      setStudy((s) => {
        const l = s.langs?.[board.lang] || { day: 0, wordPtr: 0, sentPtr: 0, cards: {}, postcards: [] };
        return { ...s, langs: { ...s.langs, [board.lang]: { ...l, cards: { ...l.cards, [id]: gradeCard(l.cards[id], g) } } } };
      }),
    [setStudy, board.lang]
  );

  const finish = ({ score, total, learnedWords, fresh }) => {
    setRunning(false);
    const need = passMark(total, board.passRate);
    const passed = score >= need;
    const from = bs.pos;
    // 学过的假名和词进入复习
    if (passed) {
      [...(fresh || '')].forEach((ch) => {
        if (!cards[`k:${ch}`]) grade(`k:${ch}`, GRADES.good);
      });
      (learnedWords || []).forEach((id) => {
        if (!cards[id]) grade(id, GRADES.good);
      });
    }
    const to = passed ? from + 1 : Math.max(0, from - 1);
    saveBoard((b) => ({
      ...b,
      pos: to,
      review: !passed && from > 0,
      passed: passed ? { ...b.passed, [from]: Math.max(score, b.passed?.[from] || 0) } : b.passed,
      history: [...(b.history || []).slice(-50), { square: from, score, total, passed, date: dateKey() }]
    }));
    onCheckin?.();
    setResult({ passed, score, total, need, from, to });
    if (passed && !bs.passed?.[from]) {
      const stop = travelStop(board.lang, from);
      setTimeout(() => onPostcard?.({ ...stop, day: from + 1, date: dateKey(), fresh: true }), 300);
    }
  };

  if (running && sq) {
    return (
      <SquareLesson
        board={board}
        index={bs.pos}
        review={bs.review}
        native={native}
        cards={cards}
        onGrade={grade}
        onFinish={finish}
        onExit={() => setRunning(false)}
      />
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-slate-200 p-3 md:p-4">
        <p className="text-[11px] font-bold text-slate-500">{localized(board.title, native)}</p>
        {result && (
          <div className={`mt-2 mb-3 rounded-xl p-3 border ${result.passed ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
            <p className={`text-base font-black ${result.passed ? 'text-emerald-700' : 'text-amber-700'}`}>{result.passed ? t('board.passTitle') : t('board.failTitle')}</p>
            <p className="text-sm text-slate-700 mt-0.5">
              {result.passed
                ? t('board.passBody', { score: result.score, total: result.total, n: result.to + 1 })
                : result.from === 0
                  ? t('board.failFirst', { score: result.score, total: result.total, pass: result.need })
                  : t('board.failBody', { score: result.score, total: result.total, pass: result.need, n: result.to + 1 })}
            </p>
            {!result.passed && result.from > 0 && <p className="text-xs font-bold text-amber-700 mt-1 animate-pulse">{t('board.retreatAnim')}</p>}
          </div>
        )}
        {finished ? (
          <p className="text-lg font-black text-emerald-700 mt-1">{t('board.done')}</p>
        ) : sq.type === 'coming' ? (
          <div className="mt-1">
            <h2 className="text-lg font-black text-slate-900">
              {t('board.square', { n: bs.pos + 1 })} · {localized(sq.title, native)}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{t('board.coming')}</p>
          </div>
        ) : (
          <div className="mt-1">
            <p className="text-[11px] font-bold text-indigo-600">{localized(zone.name, native)}</p>
            <h2 className="text-lg font-black text-slate-900">
              {t('board.square', { n: bs.pos + 1 })} · {localized(sq.title, native)}
              {bs.review && <span className="ml-2 align-middle px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-amber-100 text-amber-700">{t('board.reviewTag')}</span>}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{t('board.flow')}</p>
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setRunning(true);
              }}
              className="mt-3 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-base font-black shadow-sm"
            >
              {bs.review ? t('board.startReview') : t('board.start')}
            </button>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 p-3 md:p-4">
        <div className="flex flex-wrap gap-x-3 gap-y-1 mb-2">
          {board.zones.map((z) => (
            <span key={z.from} className="inline-flex items-center gap-1 text-[10.5px] font-bold text-slate-600">
              <span className={`w-3 h-3 rounded border ${ZONE_STYLE[z.color]}`} />
              {localized(z.name, native)}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-1.5">
          {board.squares.map((s, i) => {
            const z = zoneOf(board, i + 1);
            const passed = Boolean(bs.passed?.[i]);
            const here = i === bs.pos;
            return (
              <div
                key={i}
                title={localized(s.title, native)}
                className={`relative aspect-square rounded-xl border flex flex-col items-center justify-center text-center p-0.5 ${ZONE_STYLE[z.color]} ${here ? 'ring-2 ring-indigo-500' : ''} ${!passed && !here ? 'opacity-60' : ''}`}
              >
                <span className={`text-lg md:text-xl ${passed || here ? '' : 'grayscale'}`}>{/🏆/.test(localized(s.title, native)) ? '🏆' : s.type === 'checkpoint' || /🏁/.test(localized(s.title, native)) ? '🏁' : stops[i]?.[0]}</span>
                <span className="text-[9px] leading-tight text-slate-500 font-bold">{i + 1}</span>
                {passed && <span className="absolute top-0.5 right-1 text-[10px]">✅</span>}
                {here && <span className="absolute -top-2 -left-1 text-base">✈️</span>}
                {s.type === 'coming' && !here && <span className="absolute bottom-0.5 right-1 text-[9px]">🔒</span>}
              </div>
            );
          })}
        </div>
        <p className="text-[11px] text-slate-500 mt-2">{t('board.rule', { pct: Math.round(board.passRate * 100) })}</p>
      </div>
    </div>
  );
};
