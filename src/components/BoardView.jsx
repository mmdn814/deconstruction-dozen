// ✈️ 飞行棋（按计划学）：每天一格，每格按「讲 → 练 → 复习 → 考试」走。
// 答对 80% 过关、前进一格；考不过退回上一格（复习版：只有练习和考试）。学过的内容和复习卡都保留。
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Volume2, X } from 'lucide-react';
import { speakText, getWordAudioUrl, resolveAudioUrl, callAI, loadFromStorage, STORAGE_KEYS } from '../lib/core.js';
import { hiddenAudio } from '../data/boards/jaHidden.js';
import { ReadingText } from './ReadingText.jsx';
import { CardDeck } from './StudyCards.jsx';
import { sentencesByLang } from '../data/sentences.js';
import { coreText } from './TabDeconstruction.jsx';
import { useI18n, localized, getNative } from '../i18n/index.js';
import { TRAVEL, travelStop } from '../data/travel.js';
import { dueIds, gradeCard, GRADES, seededRng, dateKey, shuffle } from '../lib/study.js';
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
  boardState,
  SKELETONS,
  chapterQuestions,
  zoneSquares,
  recordAnswer,
  mistakeQuestions,
  qKey,
  MASTER_STREAK,
  newSession, markSentence,
  migrateBoard,
  freshQuestions
} from '../lib/board.js';
import { KANA_ORIGINS } from '../data/boards/kanaOrigins.js';
import { KANA_STROKES } from '../data/kanaStrokes.js';
import { stripRuby } from '../data/boards/skeletons.js';
import { drillsFor } from '../i18n/content.js';
import { getDrillAudio } from '../data/drillAudio.js';
import { skeletonAudio } from '../lib/skeletonAudio.js';
import { SKELETON_RULES } from '../data/boards/ja1.js';
import { KanaDetailModal } from './KanaStudio.jsx';
import { RubyText } from './RubyText.jsx';
import { SentenceBlocks } from './SentenceBlocks.jsx';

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
/** 骨架句的播放按钮；没有录音（日语骨架）就不显示 */
const PlaySentence = ({ text, url }) => {
  const { t } = useI18n();
  if (!url) return null;
  return (
    <button type="button" onClick={() => playJa(text, url)} className="p-2 rounded-lg bg-indigo-50 text-indigo-700 shrink-0" aria-label={t('dict.play')} data-play-sentence>
      <Volume2 className="w-4 h-4" />
    </button>
  );
};
const zoneOf = (board, n) => board.zones.find((z) => n >= z.from && n <= z.to) || board.zones[0];

// ---------- 讲 ----------
const ExplainCard = ({ card, native, skel, lang = 'ja' }) => {
  card = skel ? { ...card, skel } : card;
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
            const url = getWordAudioUrl(ex.word, lang);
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
      {card.blocksOf?.length > 0 && <SkelExamples list={card.blocksOf} skel={card.skel} native={native} lang={lang} />}
      {card.tenseOf && <TenseExamples spec={card.tenseOf} native={native} lang={lang} />}
      {card.sentences?.length > 0 && (
        <div className="mt-2 flex flex-col gap-1.5">
          {card.sentences.map((x, i) => (
            // 有录音的句子（常用句子格）点一下就听
            <button
              key={i}
              type="button"
              disabled={!x.audio}
              onClick={() => x.audio && playJa(stripRuby(x.ja), x.audio)}
              className="text-left rounded-lg bg-indigo-50/60 border border-indigo-100 px-2.5 py-1.5 disabled:cursor-default"
              data-card-sentence
            >
              <span className="text-lg font-black text-slate-900 leading-loose">
                {x.audio && <Volume2 className="inline w-4 h-4 text-indigo-500 mr-1 align-middle" />}
                <RubyText text={x.ja} />
              </span>
              <span className="block text-xs text-slate-600">{localized(x.g, native)}</span>
            </button>
          ))}
        </div>
      )}
      {!card.examples?.length && <span className="sr-only">{t('board.step.explain')}</span>}
    </div>
  );
};

// 骨架课讲解卡里的例句：用色块显示
const comboOf = (def, ids) => Object.fromEntries(Object.entries(ids).map(([k, id]) => [k, def.slots[k].find((f) => f.id === id)]));
const SkelExamples = ({ list, skel, native, lang }) => {
  const def = SKELETONS[skel];
  if (!def) return null;
  return (
    <div className="mt-2 space-y-2">
      {list.map((x, i) => {
        const r = def.make(comboOf(def, x.c), x.form);
        return (
          <div key={i}>
            <SentenceBlocks lang={lang} blocks={r.blocks} />
            <div className="flex items-center gap-2 mt-1">
              <PlaySentence text={r.ja} url={skeletonAudio(r.ja, lang)} />
              <p className="text-xs text-slate-600">= {localized(r.meaning, native)}</p>
            </div>
          </div>
        );
      })}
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
export const QuizRunner = ({ questions, scored, onDone, onAnswer, start = null, onProgress }) => {
  const { t } = useI18n();
  // start：中途关掉后接着做（从下一道没答的题开始）
  const [i, setI] = useState(start?.i || 0);
  const [picked, setPicked] = useState(null);
  const [correct, setCorrect] = useState(start?.correct || 0);
  const q = questions[i];
  useEffect(() => {
    if (q?.audio && (q.kind === 'listenKana' || q.kind === 'listenWord' || q.kind === 'listenSound' || q.kind === 'listenSentence')) {
      const id = setTimeout(() => playJa(q.speak, q.audio), 250);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [q]);
  if (!q) return null;
  const done = picked !== null;
  const ok = done && picked === q.answer;
  // 题目里的变量：以 @ 开头的是另一个界面文字的 key（比如角色名）
  const vars = Object.fromEntries(Object.entries(q.vars || {}).map(([k, v]) => [k, String(v).startsWith('@') ? t(String(v).slice(1)) : v]));
  const prompt = q.prompt || t(q.look ? 'kana.q.look' : `board.q.${q.kind}`, vars);
  const longShow = stripRuby(q.show || '').length > 6;
  const pick = (idx) => {
    if (done) return;
    setPicked(idx);
    onAnswer?.(q, idx === q.answer, idx);
    // 一选就记下进度：关掉再回来从下一题开始，不能重答这一题
    onProgress?.({ i: i + 1, correct: correct + (idx === q.answer ? 1 : 0) });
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
  // 跳过：练习里跳过不计分；考试里跳过算这一题不会（记进错题本）
  const skip = () => {
    if (done) return;
    if (scored) onAnswer?.(q, false, null);
    onProgress?.({ i: i + 1, correct });
    next();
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
          <span className={`${longShow ? 'text-xl sm:text-2xl leading-loose' : 'text-4xl'} font-black text-slate-900 text-center`}>
            <RubyText text={q.show} />
          </span>
          {q.audio && q.kind === 'wordMeaning' && (
            <button type="button" onClick={() => playJa(q.speak, q.audio)} className="p-2 rounded-lg bg-indigo-50 text-indigo-700" aria-label={t('dict.play')}>
              <Volume2 className="w-4 h-4" />
            </button>
          )}
          <PlaySentence text={q.show} url={q.showAudio} />
        </div>
      )}
      {q.audio && (q.kind === 'listenKana' || q.kind === 'listenWord' || q.kind === 'listenSound' || q.kind === 'listenSentence') && (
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
            <button key={idx} type="button" data-answer={idx === q.answer ? '1' : undefined} onClick={() => pick(idx)} className={`rounded-xl border-2 px-2 ${bigOptions ? 'py-3 text-2xl' : 'py-2.5 text-base leading-loose'} font-black transition-all ${style}`}>
              <RubyText text={opt} />
            </button>
          );
        })}
      </div>
      {!done && (
        <div className="mt-3 flex justify-end">
          <button type="button" onClick={skip} data-skip className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-500 hover:bg-slate-100">
            {scored ? t('board.skipExam') : t('board.skip')} ⏭
          </button>
        </div>
      )}
      {done && (
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className={`flex items-center gap-2 text-sm font-bold ${ok ? 'text-emerald-700' : 'text-rose-600'}`}>
            <PlaySentence text={q.options[q.answer]} url={q.answerAudio} />
            {ok ? t('game.correct') : t('board.answerWas', { a: stripRuby(q.options[q.answer]) })}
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

// 时态课讲解卡里的例句：12 金句里某一句的几种时态，点一下听录音
const TenseExamples = ({ spec, native, lang }) => {
  const d = drillsFor(lang, spec.id, native);
  const groups = spec.tenses.map((tn) => d.tenses.find((g) => g.tense === tn)).filter(Boolean);
  return (
    <div className="mt-2 flex flex-col gap-1.5" data-tense-examples>
      {groups.map((g) => {
        const row = g.rows[0];
        const url = getDrillAudio(row.key)?.url;
        return (
          <button key={g.tense} type="button" onClick={() => url && playJa(row.text, url)} className="text-left rounded-lg bg-indigo-50/60 border border-indigo-100 px-2.5 py-1.5">
            <span className="text-[10.5px] font-black text-indigo-700">{localized(g.label, native)}</span>
            <span className="flex items-center gap-1.5 text-base font-black text-slate-900">
              {url && <Volume2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />}
              {row.text}
            </span>
            <span className="block text-xs text-slate-600">{localized(row.zh, native)}</span>
          </button>
        );
      })}
    </div>
  );
};

// ---------- 换词造句：看意思，按顺序点积木拼句子；至少造对 N 个不同的句子 ----------
const Workshop = ({ sq, native, rng, onDone, lang = 'ja', session = null }) => {
  const { t } = useI18n();
  const def = SKELETONS[sq.skel];
  const forms = def.forms[sq.part];
  const need = SKELETON_RULES.minSubstitutions;
  const [built, setBuilt] = useState([]);
  const make = (done) => {
    for (let k = 0; k < 40; k++) {
      const c = def.combo(rng);
      const form = forms[Math.floor(rng() * forms.length)];
      const x = def.make(c, form);
      const plain = String(x.ja).replace(/〔([^|〕]+)\|[^〕]+〕/g, '$1').trim();
      if ((!done.includes(x.ja) && !session?.sents.has(plain)) || k === 39) {
        markSentence(session, x.ja);
        const tl = def.tiles(c, form, rng);
        const pool = shuffle(
          [...tl.answer, ...tl.extra].map((text, id) => ({ text, id })),
          rng
        );
        return { x, answer: tl.answer, pool };
      }
    }
    return null;
  };
  const [cur, setCur] = useState(() => make([]));
  const [picked, setPicked] = useState([]);
  const [state, setState] = useState('build'); // build | right | wrong | reveal
  const [tries, setTries] = useState(0);
  const sayCur = () => {
    const url = skeletonAudio(cur.x.ja, lang);
    if (url) playJa(cur.x.ja, url);
  };
  const text = (ids) => ids.map((id) => cur.pool.find((p) => p.id === id).text).join('');
  const check = () => {
    if (text(picked) === cur.answer.join('')) {
      setState('right');
      sayCur();
      setBuilt((b) => (b.includes(cur.x.ja) ? b : [...b, cur.x.ja]));
    } else {
      setTries((n) => n + 1);
      setState(tries + 1 >= 2 ? 'reveal' : 'wrong');
    }
  };
  const nextOne = () => {
    setCur(make(built));
    setPicked([]);
    setTries(0);
    setState('build');
  };
  const doneCount = built.length;
  return (
    <div data-workshop>
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-black text-slate-900">{t('board.workshop.title')}</p>
        <span className={`text-xs font-black px-2 py-0.5 rounded-full ${doneCount >= need ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-50 text-indigo-700'}`}>
          {t('board.workshop.progress', { n: doneCount, need })}
        </span>
      </div>
      <p className="text-[11.5px] text-slate-600 mb-2">{t('board.workshop.intro', { n: need, p: def.pattern, lang: t(`lang.${lang}`) })}</p>
      <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 mb-2">
        <p className="text-[11px] font-bold text-amber-700">{t('board.workshop.say', { lang: t(`lang.${lang}`) })}</p>
        <p className="text-base font-black text-slate-900">{localized(cur.x.meaning, native)}</p>
      </div>
      <div className={`min-h-[3.25rem] rounded-xl border-2 border-dashed p-2 flex flex-wrap gap-1.5 items-center ${state === 'wrong' ? 'border-rose-300 bg-rose-50' : state === 'right' ? 'border-emerald-300 bg-emerald-50' : 'border-slate-300'}`} data-workshop-answer>
        {picked.map((id) => (
          <button key={id} type="button" disabled={state === 'right' || state === 'reveal'} onClick={() => { setPicked((p) => p.filter((x) => x !== id)); setState('build'); }} className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-lg font-black leading-loose">
            <RubyText text={cur.pool.find((p) => p.id === id).text} rtClass="text-[0.5em] font-bold text-indigo-100" />
          </button>
        ))}
        {!picked.length && <span className="text-xs text-slate-400">{t('board.workshop.empty')}</span>}
      </div>
      {state !== 'right' && state !== 'reveal' && (
        <div className="flex flex-wrap gap-1.5 mt-2" data-workshop-pool>
          {cur.pool
            .filter((p) => !picked.includes(p.id))
            .map((p) => (
              <button key={p.id} type="button" onClick={() => { setPicked((x) => [...x, p.id]); setState('build'); }} className="px-2.5 py-1 rounded-lg border-2 border-slate-200 bg-white text-lg font-black leading-loose hover:border-indigo-400" data-tile={p.text} data-pos={p.id < cur.answer.length ? p.id : undefined}>
                <RubyText text={p.text} />
              </button>
            ))}
        </div>
      )}
      {state === 'wrong' && <p className="text-sm font-bold text-rose-600 mt-2">{t('board.workshop.wrong')}</p>}
      {(state === 'right' || state === 'reveal') && (
        <div className="mt-3">
          <p className={`text-sm font-black mb-1 ${state === 'right' ? 'text-emerald-700' : 'text-amber-700'}`}>{state === 'right' ? t('board.workshop.right') : t('board.workshop.reveal')}</p>
          <div className="flex items-start gap-2">
            <PlaySentence text={cur.x.ja} url={skeletonAudio(cur.x.ja, lang)} />
            <SentenceBlocks lang={lang} blocks={cur.x.blocks} />
          </div>
        </div>
      )}
      <div className="flex flex-wrap justify-end gap-2 mt-3">
        {state !== 'right' && state !== 'reveal' && (
          <button type="button" disabled={picked.length !== cur.answer.length} onClick={check} className={`${btn} bg-slate-900 text-white disabled:opacity-40`}>
            {t('board.workshop.check')}
          </button>
        )}
        {(state === 'right' || state === 'reveal') && (
          <button type="button" onClick={nextOne} className={`${btn} ${doneCount >= need ? 'bg-slate-100 text-slate-700' : 'bg-slate-900 text-white'}`}>
            {doneCount >= need ? t('board.workshop.more') : t('board.workshop.next')}
          </button>
        )}
        {doneCount >= need && (
          <button type="button" onClick={onDone} className={`${btn} bg-indigo-600 text-white`}>
            {t('board.workshop.done')}
          </button>
        )}
      </div>
      {built.length > 0 && (
        <div className="mt-3 border-t border-slate-100 pt-2">
          <p className="text-[11px] font-bold text-slate-500 mb-1">{t('board.workshop.list')}</p>
          <ol className="list-decimal pl-5 text-sm text-slate-700">
            {built.map((b) => (
              <li key={b} className="leading-loose">
                <span className="inline-flex items-center gap-2">
                  <RubyText text={b} />
                  <PlaySentence text={b} url={skeletonAudio(b, lang)} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};

// ---------- 一格的完整流程：讲（一张卡 + 当场 2 题）→ 本课单词 → 练 → 复习 → 考 ----------
const SquareLesson = ({ board, index, review, revisit = false, native, cards, seen = [], resume = null, onProgress, onGrade, onFinish, onExit, onAnswer }) => {
  const { t } = useI18n();
  const sq = board.squares[index];
  const { all: learned, fresh } = useMemo(() => learnedKana(board, index), [board, index]);
  const [writing, setWriting] = useState(null);
  const [know, setKnow] = useState(false);
  const rng = useMemo(() => seededRng(`${board.id}|${index}|${Date.now()}`), [board.id, index]);
  // v2 棋盘：这一次学习里出过的题不再出，上次学这一格出过的也尽量避开，题目由易到难
  const [session] = useState(() => newSession(seen));
  const fresh2 = (make, stage) => (board.v2 ? freshQuestions(session, make, { stage }) : make());
  const objectives = useMemo(() => objectivesFor(board, index, native, t), [board, index, native, t]);
  const words = useMemo(() => lessonWords(board, index, native), [board, index, native]);
  const reviewIds = useMemo(() => dueIds(cards).slice(0, 15), [cards]);
  const steps = useMemo(() => {
    const s = [];
    if (!review) s.push('explain');
    s.push('practice');
    // 回看已经过关的格子时不插入每日复习
    if (reviewIds.length && !revisit) s.push('review');
    s.push('exam');
    return s;
  }, [review, revisit, reviewIds.length]);
  // 接着上次：resume 里记着做到哪一步、第几张卡、题目和答到第几题
  const [si, setSi] = useState(() => {
    if (!resume) return 0;
    const at = steps.indexOf(resume.step);
    if (at >= 0) return at;
    return resume.step === 'review' ? steps.indexOf('exam') : 0;
  });
  const step = steps[si];
  const next = () => setSi((x) => Math.min(x + 1, steps.length - 1));

  // 讲：一张卡一张卡来，每张后面当场 2 题
  const lessonCards = sq.cards || [];
  const [ci, setCi] = useState(() => (resume && resume.step === 'explain' ? resume.ci || 0 : 0));
  const [checking, setChecking] = useState(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const checkQs = useMemo(() => fresh2(() => cardCheckQuestions(board, index, ci, native, rng), new Set()), [board, index, ci, native, rng]);
  // 讲完卡片后的额外页面：本课单词、换词造句
  const pages = [...(words.length > 0 && !sq.groups ? ['words'] : []), ...(sq.type === 'skeleton' ? ['workshop'] : [])];
  const page = ci >= lessonCards.length ? pages[ci - lessonCards.length] : null;
  const afterCard = () => {
    if (ci + 1 < lessonCards.length + pages.length) {
      setCi(ci + 1);
      setChecking(false);
    } else next();
  };
  const answerHook = (q, ok, idx) => onAnswer?.(index, q, ok, idx);
  const card = lessonCards[ci];
  const cardWords = sq.groups && card ? words.filter((w) => w.obj === card.obj) : [];

  const [practiceQs] = useState(() => resume?.practiceQs || fresh2(() => practiceQuestions(board, index, native, rng), new Set()));
  const [practiceDone, setPracticeDone] = useState(() => !!resume?.practiceDone || (resume?.practiceProg?.i || 0) >= practiceQs.length);
  const [practiceProg, setPracticeProg] = useState(() => resume?.practiceProg || null);
  const [examQs, setExamQs] = useState(() => resume?.examQs || null);
  const [examProg, setExamProg] = useState(() => resume?.examProg || null);
  // 每一步变化都存一下，中途关掉也能接着做
  useEffect(() => {
    onProgress?.({ step, ci, practiceQs, practiceDone, practiceProg, examQs, examProg });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, ci, practiceDone, practiceProg, examQs, examProg]);
  const finishExam = (score) => onFinish({ score, total: examQs.length, learnedWords: words.filter((w) => w.id.startsWith('w:')).map((w) => w.id), fresh: [...fresh, ...fresh.map(toKata)] });
  // 上次关掉时考试最后一题已经答完：直接出成绩
  useEffect(() => {
    if (examQs && examProg && examProg.i >= examQs.length) finishExam(examProg.correct);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const examPreview = useMemo(() => examQuestions(board, index, native, rng), [board, index, native, rng]);
  const countByObj = examPreview.reduce((m, q) => ({ ...m, [q.obj]: (m[q.obj] || 0) + 1 }), {});

  return (
    <div className="max-w-xl mx-auto">
      {writing && <KanaDetailModal ch={writing} onClose={() => setWriting(null)} onGrade={onGrade} />}
      {know && <KnowledgeView board={board} upTo={index} start={index} native={native} onClose={() => setKnow(false)} />}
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
          {revisit && <span className="px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-sky-100 text-sky-700">{t('board.revisitTag')}</span>}
          {step !== 'exam' && (
            <button type="button" onClick={() => setSi(steps.indexOf('exam'))} data-direct-exam title={t('board.directExamHint')} className="px-2 py-0.5 rounded-full text-[10.5px] font-black bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100">
              ⏭ {t('board.directExam')}
            </button>
          )}
        </div>
        <button type="button" onClick={() => setKnow(true)} className="ml-auto mr-1 px-2 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-black shrink-0" data-open-knowledge>
          📚 {t('knowledge.button')}
        </button>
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
                <ExplainCard card={card} native={native} skel={sq.skel} lang={board.lang} />
                {fresh.length > 0 && sq.type === 'kana' && (
                  <div className="mb-3">
                    <p className="text-xs font-bold text-slate-600 mb-1.5">{t('board.tapAll')}</p>
                    <KanaTiles kana={fresh} />
                    <div className={`flex flex-wrap items-center gap-1 mt-2 ${fresh.some((c) => KANA_STROKES[c]) ? '' : 'hidden'}`}>
                      <span className="text-[11px] font-bold text-slate-600 mr-1">{t('kana.writeThese')}</span>
                      {fresh.filter((c) => KANA_STROKES[c]).map((c) => (
                        <button key={c} type="button" onClick={() => setWriting(c)} className="px-2 h-8 rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-800 font-black" data-write-kana={c}>
                          {c}
                          {toKata(c)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {sq.type === 'checkpoint' && !sq.scope && learned.length > 0 && <KanaTiles kana={learned} big={false} />}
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
                <QuizRunner key={`check-${ci}`} questions={checkQs} scored={false} onDone={afterCard} onAnswer={answerHook} />
              </div>
            )}
            {page === 'workshop' && <Workshop sq={sq} native={native} rng={rng} onDone={afterCard} lang={board.lang} session={board.v2 ? session : null} />}
            {page === 'words' && (
              <div>
                <p className="text-sm font-bold text-slate-800 mb-2">{t('board.lessonWords', { n: words.length })}</p>
                <WordList words={words} />
                <p className="text-[11px] text-slate-500 mt-2">{t('board.wordsNote')}</p>
                <div className="flex justify-end mt-3">
                  <button type="button" onClick={afterCard} className={`${btn} bg-slate-900 text-white`}>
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
            {review && fresh.length > 0 && (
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
              <QuizRunner questions={practiceQs} scored={false} start={practiceProg} onProgress={setPracticeProg} onDone={() => setPracticeDone(true)} onAnswer={answerHook} />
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
        {step === 'review' && <CardDeck ids={reviewIds} lang={board.lang} native={native} mode="review" onGrade={onGrade} onDone={next} />}
        {step === 'exam' &&
          (examQs ? (
            <QuizRunner questions={examQs} scored start={examProg} onProgress={setExamProg} onAnswer={answerHook} onDone={finishExam} />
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
              {revisit && <p className="text-xs text-sky-700 mt-1">{t('board.revisitExam')}</p>}
              <button type="button" onClick={() => setExamQs(board.v2 ? fresh2(() => examQuestions(board, index, native, rng), new Set()) : examPreview)} className={`${btn} bg-indigo-600 text-white mt-3`}>
                {t('board.examStart')}
              </button>
            </div>
          ))}
      </div>
    </div>
  );
};

// ---------- 章节复习：把一章（一个区）各格的题放在一起再做一遍，错题先出 ----------
const ChapterReview = ({ board, zone, native, wrong, onAnswer, onDone, onExit }) => {
  const { t } = useI18n();
  const [qs] = useState(() => chapterQuestions(board, zone, native, seededRng(`${board.id}|ch|${zone.from}|${Date.now()}`), wrong));
  const [score, setScore] = useState(null);
  return (
    <div className="max-w-xl mx-auto" data-chapter-review={zone.from}>
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-black text-slate-800">{t('board.chapter.title', { name: localized(zone.name, native) })}</p>
        <button type="button" onClick={onExit} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100" aria-label={t('today.exit')}>
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="rounded-2xl border border-slate-200 p-3 md:p-4 bg-white">
        {score === null ? (
          <>
            <p className="text-[11.5px] text-slate-600 mb-3">{t('board.chapter.intro')}</p>
            <QuizRunner
              questions={qs}
              scored={false}
              onAnswer={(q, ok, idx) => onAnswer(q.sq, q, ok, idx)}
              onDone={(n) => {
                setScore(n);
                onDone?.();
              }}
            />
          </>
        ) : (
          <div className="text-center py-3">
            <p className="text-base font-black text-emerald-700">{t('board.chapter.done', { n: score, total: qs.length })}</p>
            <button type="button" onClick={onExit} className={`${btn} bg-slate-900 text-white mt-3`}>
              {t('board.chapter.back')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ---------- 错题本：复习文档 + 只练错题 ----------
// 题目文字和答题时一样：以 @ 开头的变量是另一个界面文字的 key
const usePrompt = () => {
  const { t } = useI18n();
  return (q) => {
    const vars = Object.fromEntries(Object.entries(q.vars || {}).map(([k, v]) => [k, String(v).startsWith('@') ? t(String(v).slice(1)) : v]));
    return q.prompt || t(q.look ? 'kana.q.look' : `board.q.${q.kind}`, vars);
  };
};
const MistakeItem = ({ w, mastered = false }) => {
  const { t } = useI18n();
  const promptOf = usePrompt();
  const q = w.q;
  const right = q.options[q.answer];
  const hasAudio = q.audio && /^listen/.test(q.kind);
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-2.5" data-mistake>
      <p className="text-[12px] font-bold text-slate-600">{promptOf(q)}</p>
      <div className="flex items-center gap-2 mt-1">
        {q.show && (
          <span className={`${stripRuby(q.show).length > 6 ? 'text-base' : 'text-2xl'} font-black text-slate-900`}>
            <RubyText text={q.show} />
          </span>
        )}
        {hasAudio && (
          <button type="button" onClick={() => playJa(q.speak, q.audio)} className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold">
            <Volume2 className="w-3.5 h-3.5" /> {t('game.replay')}
          </button>
        )}
        {q.show && <PlaySentence text={q.show} url={q.showAudio} />}
      </div>
      <div className="mt-1.5 space-y-0.5 text-sm">
        <p className="text-emerald-700 font-bold">
          ✅ {t('mistakes.right')}：<RubyText text={right} />
        </p>
        {!mastered && w.picked && w.picked !== right && (
          <p className="text-rose-600 font-bold">
            ❌ {t('mistakes.picked')}：<RubyText text={w.picked} />
          </p>
        )}
      </div>
      <p className="text-[10.5px] text-slate-400 mt-1">
        {mastered
          ? t('mistakes.masteredOn', { date: w.date })
          : `${t('mistakes.times', { n: w.n || 1 })}${w.last ? ` · ${t('mistakes.last', { date: w.last })}` : ''}${(w.streak || 0) > 0 ? ` · ${t('mistakes.streak', { n: MASTER_STREAK - w.streak })}` : ''}`}
      </p>
    </div>
  );
};

// ---------- 知识点：每一格教的音、单词、句子，随时能打开看（不用答错题才看到） ----------
const KnowledgeView = ({ board, upTo, start, native, onClose }) => {
  const { t } = useI18n();
  const [idx, setIdx] = useState(start);
  const sq = board.squares[idx];
  const objectives = useMemo(() => objectivesFor(board, idx, native, t), [board, idx, native, t]);
  const words = useMemo(() => lessonWords(board, idx, native), [board, idx, native]);
  const { all: learned, fresh } = useMemo(() => learnedKana(board, idx), [board, idx]);
  // 句子：用这一格的骨架换词造几个例句（不重复），再加上扩句
  const sentences = useMemo(() => {
    const def = sq.skel && SKELETONS[sq.skel];
    if (!def) return { made: [], expand: [] };
    const rng = seededRng(`${board.id}|know|${idx}`);
    const forms = def.forms[sq.part] || Object.values(def.forms).flat();
    const seen = new Set();
    const made = [];
    for (let k = 0; k < 200 && made.length < 8; k++) {
      const x = def.make(def.combo(rng), forms[k % forms.length]);
      const text = x.text ?? x.ja;
      if (seen.has(text)) continue;
      seen.add(text);
      made.push({ text, meaning: localized(x.meaning, native) });
    }
    const expand = sq.part === 'B' || sq.part === undefined ? def.expansions.map((e) => ({ text: e.good, meaning: localized(e.meaning, native) })) : [];
    return { made, expand };
  }, [board.id, idx, sq, native]);
  const say = (text) => playJa(stripRuby(text), skeletonAudio(text, board.lang));
  const Sentence = ({ s }) => (
    <button type="button" onClick={() => say(s.text)} className="w-full text-left rounded-xl border border-slate-200 p-2 flex items-start gap-2" data-know-sentence>
      <Volume2 className="w-4 h-4 text-blue-500 mt-1 shrink-0" />
      <span>
        <span className="block text-base font-bold text-slate-900">
          <RubyText text={s.text} />
        </span>
        <span className="block text-xs text-slate-500">{s.meaning}</span>
      </span>
    </button>
  );
  const sounds = sq.type === 'kana' ? fresh : sq.type === 'checkpoint' && !sq.scope ? learned : [];
  return (
    <div className="fixed inset-0 z-40 bg-black/30 flex justify-center overflow-y-auto p-2 sm:p-6" data-knowledge>
      <div className="bg-white rounded-2xl w-full max-w-xl h-fit p-3 md:p-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-black text-slate-900">📚 {t('knowledge.title')}</p>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100" aria-label={t('common.close')}>
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex flex-wrap gap-1 mb-3">
          {board.squares.slice(0, upTo + 1).map((s, i) =>
            s.type === 'coming' ? null : (
              <button
                key={i}
                type="button"
                onClick={() => setIdx(i)}
                className={`w-8 h-8 rounded-lg text-xs font-black border ${i === idx ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-600 border-slate-200'}`}
                data-know-square={i + 1}
              >
                {i + 1}
              </button>
            )
          )}
        </div>
        <h3 className="text-base font-black text-slate-900 mb-2">
          {t('board.square', { n: idx + 1 })} · {localized(sq.title, native)}
        </h3>
        {objectives.length > 0 && <Objectives items={objectives} title={t('board.objectives')} />}
        {sounds.length > 0 && (
          <div className="mb-3">
            <p className="text-xs font-black text-slate-700 mb-1.5">{t('knowledge.sounds')}</p>
            <KanaTiles kana={sounds} big={sq.type === 'kana'} />
          </div>
        )}
        {words.length > 0 && (
          <div className="mb-3">
            <p className="text-xs font-black text-slate-700 mb-1.5">{t('knowledge.words', { n: words.length })}</p>
            <WordList words={words} />
          </div>
        )}
        {sentences.made.length > 0 && (
          <div className="mb-3 space-y-1.5">
            <p className="text-xs font-black text-slate-700">{t('knowledge.sentences')}</p>
            {sentences.made.map((s) => (
              <Sentence key={s.text} s={s} />
            ))}
          </div>
        )}
        {sentences.expand.length > 0 && (
          <div className="mb-3 space-y-1.5">
            <p className="text-xs font-black text-slate-700">{t('knowledge.expand')}</p>
            {sentences.expand.map((s) => (
              <Sentence key={s.text} s={s} />
            ))}
          </div>
        )}
        {(sq.cards || []).length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-black text-slate-700">{t('knowledge.points')}</p>
            {sq.cards.map((card, ci) => (
              <div key={ci} className="rounded-xl border border-slate-100 bg-slate-50/50 p-2">
                <ExplainCard card={card} native={native} skel={sq.skel} lang={board.lang} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const MistakeBook = ({ board, bs, native, zone, onZone, onPractice, onOpenSquare, onExit }) => {
  const { t } = useI18n();
  const [showMastered, setShowMastered] = useState(false);
  const inZone = (w) => !zone || (w.sq + 1 >= zone.from && w.sq + 1 <= zone.to);
  const wrong = (bs.wrong || []).filter(inZone);
  const mastered = (bs.mastered || []).filter(inZone);
  const bySq = {};
  wrong.forEach((w) => (bySq[w.sq] = bySq[w.sq] || []).push(w));
  const squares = Object.keys(bySq).map(Number).sort((a, b) => a - b);
  const canOpen = (i) => Boolean(bs.passed?.[i]) || i === bs.pos;
  const countIn = (z) => (bs.wrong || []).filter((w) => w.sq + 1 >= z.from && w.sq + 1 <= z.to).length;
  return (
    <div className="max-w-2xl mx-auto space-y-3" data-mistake-book>
      <div className="flex items-center justify-between">
        <p className="text-base font-black text-slate-900">📕 {t('mistakes.title')} · {localized(board.title, native)}</p>
        <button type="button" onClick={onExit} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100" aria-label={t('today.exit')}>
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="text-[11.5px] text-slate-600">{t('mistakes.intro', { n: MASTER_STREAK })}</p>
      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => onZone(null)} className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${!zone ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'}`}>
          {t('mistakes.all')} · {(bs.wrong || []).length}
        </button>
        {board.zones.map((z) => (
          <button
            type="button"
            key={z.from}
            onClick={() => onZone(z)}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${zone?.from === z.from ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'}`}
          >
            {localized(z.name, native)} · {countIn(z)}
          </button>
        ))}
      </div>
      {wrong.length > 0 ? (
        <button type="button" onClick={() => onPractice(wrong)} className="w-full px-4 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-black" data-mistake-practice>
          ✏️ {t('mistakes.practice', { n: wrong.length })}
        </button>
      ) : (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-bold text-emerald-700">{t('mistakes.empty')}</p>
      )}
      {squares.map((i) => (
        <div key={i} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-2.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-black text-slate-800">
              {t('board.square', { n: i + 1 })} · {localized(board.squares[i]?.title, native)} <span className="text-rose-600">· {bySq[i].length}</span>
            </p>
            <button
              type="button"
              disabled={!canOpen(i)}
              onClick={() => onOpenSquare(i)}
              className="shrink-0 px-2 py-1 rounded-lg text-[11px] font-bold bg-white border border-indigo-200 text-indigo-700 disabled:opacity-40"
            >
              {t('mistakes.openSquare', { n: i + 1 })}
            </button>
          </div>
          {bySq[i].map((w) => (
            <MistakeItem key={qKey(w.q)} w={w} />
          ))}
        </div>
      ))}
      {mastered.length > 0 && (
        <div className="rounded-2xl border border-emerald-200 p-2.5">
          <button type="button" onClick={() => setShowMastered((v) => !v)} className="text-sm font-black text-emerald-700">
            {showMastered ? '▾' : '▸'} {t('mistakes.mastered', { n: mastered.length })}
          </button>
          {showMastered && (
            <div className="mt-2 space-y-2">
              {mastered.map((w) => (
                <MistakeItem key={qKey(w.q)} w={w} mastered />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const MistakePractice = ({ questions, onAnswer, onDone, onExit }) => {
  const { t } = useI18n();
  const [score, setScore] = useState(null);
  return (
    <div className="max-w-xl mx-auto" data-mistake-run>
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-black text-slate-800">✏️ {t('mistakes.runTitle')}</p>
        <button type="button" onClick={onExit} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100" aria-label={t('today.exit')}>
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="rounded-2xl border border-slate-200 p-3 md:p-4 bg-white">
        {score === null ? (
          <>
            <p className="text-[11.5px] text-slate-600 mb-3">{t('mistakes.runIntro', { n: MASTER_STREAK })}</p>
            <QuizRunner
              questions={questions}
              scored={false}
              onAnswer={onAnswer}
              onDone={(n) => {
                setScore(n);
                onDone?.();
              }}
            />
          </>
        ) : (
          <div className="text-center py-3">
            <p className="text-base font-black text-emerald-700">{t('mistakes.runDone', { n: score, total: questions.length })}</p>
            <button type="button" onClick={onExit} className={`${btn} bg-slate-900 text-white mt-3`}>
              {t('mistakes.back')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ---------- 隐藏题：一个大关全部过关后出现，选做 ----------
// 依次播放几段录音（听整段对话）
const useSequence = () => {
  const ref = React.useRef(null);
  const stop = () => {
    if (ref.current) ref.current.pause();
    ref.current = null;
  };
  useEffect(() => stop, []);
  const play = (urls, onEach) => {
    stop();
    const go = (i) => {
      if (i >= urls.length) return onEach?.(-1);
      onEach?.(i);
      const a = new Audio(resolveAudioUrl(urls[i]));
      ref.current = a;
      a.onended = () => ref.current === a && setTimeout(() => go(i + 1), 350);
      a.play().catch(() => go(i + 1));
    };
    go(0);
  };
  return { play, stop };
};

const HiddenHeader = ({ ch, native, onExit }) => {
  const { t } = useI18n();
  return (
    <div className="flex items-center justify-between mb-3">
      <span className="text-sm font-black text-fuchsia-700">
        {ch.emoji} {localized(ch.title, native)}
      </span>
      <button type="button" onClick={onExit} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100" aria-label={t('today.exit')}>
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

const DialogLine = ({ line, native, url, showMean = true, active = false }) => (
  <button
    type="button"
    onClick={() => playJa(stripRuby(line.ja), url)}
    className={`w-full text-left rounded-xl px-3 py-2 border flex gap-2 items-start ${line.who === 'me' ? 'bg-emerald-50 border-emerald-200 ml-6' : 'bg-white border-slate-200 mr-6'} ${active ? 'ring-2 ring-fuchsia-400' : ''}`}
    data-dialog-line={line.who}
  >
    <span className="text-lg shrink-0">{line.who === 'me' ? '🙂' : '🧑'}</span>
    <span>
      <span className="block text-base font-black text-slate-900 leading-loose">
        <RubyText text={line.ja} />
      </span>
      {showMean && <span className="block text-xs text-slate-500">{localized(line.mean, native)}</span>}
    </span>
  </button>
);

const HiddenDialog = ({ ch, native, onDone, onExit }) => {
  const { t } = useI18n();
  const seq = useSequence();
  const urls = ch.lines.map((_, i) => hiddenAudio(ch.id, i, ch.lang));
  const mine = ch.lines.map((l, i) => (l.who === 'me' ? i : -1)).filter((i) => i >= 0);
  const [phase, setPhase] = useState('listen'); // listen | quiz | done
  const [playing, setPlaying] = useState(-1);
  const [k, setK] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const li = mine[k];
  const line = ch.lines[li];
  const options = useMemo(() => (line ? shuffle([line.ja, ...line.wrong], Math.random) : []), [line]);
  // 轮到「我」之前，先放对方刚说的那句
  useEffect(() => {
    if (phase === 'quiz' && li > 0 && ch.lines[li - 1].who === 'a') playJa(stripRuby(ch.lines[li - 1].ja), urls[li - 1]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, k]);
  const pick = (opt) => {
    if (picked !== null) return;
    setPicked(opt);
    if (opt === line.ja) setScore((s) => s + 1);
    playJa(stripRuby(line.ja), urls[li]);
  };
  const next = () => {
    setPicked(null);
    if (k + 1 >= mine.length) setPhase('done');
    else setK(k + 1);
  };
  return (
    <div className="max-w-xl mx-auto" data-hidden={ch.id}>
      <HiddenHeader ch={ch} native={native} onExit={onExit} />
      <div className="rounded-2xl border border-fuchsia-200 bg-fuchsia-50/30 p-3 md:p-4">
        {phase === 'listen' && (
          <div className="text-center">
            <p className="text-sm text-slate-700 mb-3">{localized(ch.intro, native)}</p>
            <div className="flex justify-center gap-2">
              <button type="button" onClick={() => seq.play(urls, setPlaying)} className={`${btn} bg-fuchsia-600 text-white`} data-hidden-listen>
                {playing >= 0 ? t('hidden.playing', { n: playing + 1, total: urls.length }) : t('hidden.listenAll')}
              </button>
              <button
                type="button"
                onClick={() => {
                  seq.stop();
                  setPlaying(-1);
                  setPhase('quiz');
                }}
                className={`${btn} bg-slate-900 text-white`}
                data-hidden-start
              >
                {t('hidden.startQuiz')}
              </button>
            </div>
          </div>
        )}
        {phase === 'quiz' && line && (
          <div>
            <p className="text-[11px] font-bold text-slate-500 mb-2">{t('hidden.turn', { n: k + 1, total: mine.length })}</p>
            <div className="space-y-1.5 mb-3">
              {ch.lines.slice(0, li).map((l, i) => (
                <DialogLine key={i} line={l} native={native} url={urls[i]} showMean={l.who === 'a'} active={i === li - 1} />
              ))}
            </div>
            <p className="text-sm font-bold text-slate-800 mb-2">{t('hidden.whatSay')}</p>
            <div className="grid gap-2">
              {options.map((opt) => {
                const style = picked === null ? 'bg-white border-slate-200 hover:border-fuchsia-400' : opt === line.ja ? 'bg-emerald-50 border-emerald-400' : opt === picked ? 'bg-rose-50 border-rose-300' : 'bg-white border-slate-200 opacity-60';
                return (
                  <button key={opt} type="button" onClick={() => pick(opt)} className={`rounded-xl border-2 px-3 py-2 text-left text-base font-black leading-loose ${style}`} data-answer={opt === line.ja ? '1' : undefined}>
                    <RubyText text={opt} />
                  </button>
                );
              })}
            </div>
            {picked !== null && (
              <div className="mt-3 flex items-center justify-between gap-2">
                <span className={`text-sm font-bold ${picked === line.ja ? 'text-emerald-700' : 'text-rose-600'}`}>
                  {picked === line.ja ? t('game.correct') : t('board.answerWas', { a: stripRuby(line.ja) })} · {localized(line.mean, native)}
                </span>
                <button type="button" onClick={next} className={`${btn} bg-slate-900 text-white`}>
                  {k + 1 >= mine.length ? t('game.finish') : t('game.next')}
                </button>
              </div>
            )}
          </div>
        )}
        {phase === 'done' && (
          <div>
            <p className="text-base font-black text-slate-900 text-center mb-1">{t('hidden.score', { n: score, total: mine.length })}</p>
            <p className="text-xs text-slate-500 text-center mb-3">{t('hidden.transcript')}</p>
            <div className="space-y-1.5 mb-3">
              {ch.lines.map((l, i) => (
                <DialogLine key={i} line={l} native={native} url={urls[i]} />
              ))}
            </div>
            <div className="flex justify-center gap-2">
              <button type="button" onClick={() => seq.play(urls, setPlaying)} className={`${btn} bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200`}>
                {t('hidden.listenAll')}
              </button>
              <button type="button" onClick={() => onDone(score, mine.length)} className={`${btn} bg-slate-900 text-white`} data-hidden-finish>
                {t('hidden.finish')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// 写作题：看意思拼句子；设置了 API Key 还可以自己写，AI 批改
const TileSentence = ({ item, native, onDone }) => {
  const { t } = useI18n();
  const pool = useMemo(() => shuffle([...item.tiles, ...item.extra].map((text, id) => ({ text, id })), Math.random), [item]);
  const [picked, setPicked] = useState([]);
  const [state, setState] = useState('build'); // build | right | wrong
  const tileOf = (id) => pool.find((x) => x.id === id);
  const text = picked.map((id) => tileOf(id).text).join('');
  const check = () => setState(text === item.tiles.join('') ? 'right' : 'wrong');
  return (
    <div data-hidden-tiles>
      <p className="text-sm font-bold text-slate-800 mb-2">{t('hidden.build', { m: localized(item.mean, native) })}</p>
      <div className="min-h-12 rounded-xl border-2 border-dashed border-fuchsia-300 bg-white p-2 flex flex-wrap gap-1.5 mb-2">
        {picked.map((id) => (
          <button key={id} type="button" disabled={state !== 'build'} onClick={() => setPicked((cur) => cur.filter((x) => x !== id))} className="px-2 py-1 rounded-lg bg-fuchsia-100 text-slate-900 font-black text-base leading-loose">
            <RubyText text={tileOf(id).text} />
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {pool.map((p) =>
          picked.includes(p.id) ? null : (
            <button key={p.id} type="button" disabled={state !== 'build'} onClick={() => setPicked((cur) => [...cur, p.id])} className="px-2 py-1 rounded-lg border border-slate-300 bg-white font-black text-base leading-loose" data-tile={p.id} data-text={stripRuby(p.text)}>
              <RubyText text={p.text} />
            </button>
          )
        )}
      </div>
      {state === 'build' ? (
        <button type="button" disabled={!picked.length} onClick={check} className={`${btn} bg-slate-900 text-white disabled:opacity-40`} data-tiles-check>
          {t('board.workshop.check')}
        </button>
      ) : (
        <div className="flex items-center justify-between gap-2">
          <span className={`text-sm font-bold ${state === 'right' ? 'text-emerald-700' : 'text-rose-600'}`}>
            {state === 'right' ? t('game.correct') : t('board.answerWas', { a: stripRuby(item.tiles.join(item.spaced ? ' ' : '')) })}
          </span>
          <button type="button" onClick={() => onDone(state === 'right')} className={`${btn} bg-slate-900 text-white`} data-tiles-next>
            {t('game.next')}
          </button>
        </div>
      )}
    </div>
  );
};

const parseAiJson = (raw) => {
  try {
    return JSON.parse(String(raw || '').replace(/^```(json)?|```$/g, '').trim());
  } catch {
    return null;
  }
};

const HiddenWrite = ({ ch, native, onDone, onExit }) => {
  const { t } = useI18n();
  const [k, setK] = useState(0);
  const [score, setScore] = useState(0);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [review, setReview] = useState(null);
  const hasKey = !!String(loadFromStorage(STORAGE_KEYS.API_KEY, '') || '').trim();
  const done = k >= ch.items.length;
  const ask = async () => {
    setBusy(true);
    const nativeName = getNative(native)?.aiName || 'Chinese';
    const raw = await callAI(
      ch.lang === 'en' || ch.lang === 'es' || ch.lang === 'pt' || ch.lang === 'de'
        ? `Task for the learner: ${localized(ch.task, 'zh')}\nThe learner is a beginner learning ${{ es: 'Spanish (as spoken in Spain)', pt: 'Brazilian Portuguese', de: 'German' }[ch.lang] || 'English'}.\nLearner's ${{ es: 'Spanish', pt: 'Portuguese', de: 'German' }[ch.lang] || 'English'} text:\n${draft}\n\nCheck it. Point out grammar and word-choice mistakes briefly in ${nativeName}, and give a corrected, natural version that stays at beginner level.`
        : `Task for the learner: ${localized(ch.task, 'en')}\nThe learner is a beginner who has learned only simple polite Japanese (です / ます forms).\nLearner's Japanese text:\n${draft}\n\nCheck it. Point out grammar, particle and word-choice mistakes briefly in ${nativeName}, and give a corrected, natural version that stays at beginner level.`,
      `You are a kind ${{ en: 'English', es: 'Spanish', pt: 'Brazilian Portuguese', de: 'German' }[ch.lang] || 'Japanese'} teacher. Reply in JSON only.`,
      { type: 'OBJECT', properties: { feedback: { type: 'STRING' }, better: { type: 'STRING' } } }
    );
    setReview(parseAiJson(raw) || { feedback: t('hidden.aiError') });
    setBusy(false);
  };
  return (
    <div className="max-w-xl mx-auto" data-hidden={ch.id}>
      <HiddenHeader ch={ch} native={native} onExit={onExit} />
      <div className="rounded-2xl border border-fuchsia-200 bg-fuchsia-50/30 p-3 md:p-4">
        {k === 0 && score === 0 && <p className="text-sm text-slate-700 mb-3">{localized(ch.intro, native)}</p>}
        {!done ? (
          <div>
            <p className="text-[11px] font-bold text-slate-500 mb-2">{t('hidden.turn', { n: k + 1, total: ch.items.length })}</p>
            <TileSentence
              key={k}
              item={ch.items[k]}
              native={native}
              onDone={(ok) => {
                if (ok) setScore((s) => s + 1);
                setK(k + 1);
              }}
            />
          </div>
        ) : (
          <div>
            <p className="text-base font-black text-slate-900 text-center mb-3">{t('hidden.score', { n: score, total: ch.items.length })}</p>
            <div className="rounded-xl border border-slate-200 bg-white p-3 mb-3">
              <p className="text-sm font-black text-slate-800 mb-1">✍️ {t('hidden.ownTitle')}</p>
              <p className="text-xs text-slate-600 mb-2">{localized(ch.task, native)}</p>
              {hasKey ? (
                <>
                  <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={4} className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm" placeholder={t('hidden.ownPh')} data-hidden-draft />
                  <button type="button" disabled={!draft.trim() || busy} onClick={ask} className={`${btn} bg-fuchsia-600 text-white mt-2 disabled:opacity-40`}>
                    {busy ? t('hidden.aiBusy') : t('hidden.aiCheck')}
                  </button>
                  {review && (
                    <div className="mt-2 rounded-lg bg-fuchsia-50 border border-fuchsia-100 p-2 text-sm">
                      <p className="text-slate-700">{review.feedback}</p>
                      {review.better && <p className="mt-1 font-black text-slate-900">→ {review.better}</p>}
                    </div>
                  )}
                </>
              ) : (
                <p className="text-xs text-slate-500" data-hidden-nokey>{t('hidden.noKey')}</p>
              )}
            </div>
            <div className="flex justify-center">
              <button type="button" onClick={() => onDone(score, ch.items.length)} className={`${btn} bg-slate-900 text-white`} data-hidden-finish>
                {t('hidden.finish')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const HiddenChallenge = (props) => (props.ch.type === 'dialog' ? <HiddenDialog {...props} /> : <HiddenWrite {...props} />);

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
  const [chapter, setChapter] = useState(null);
  // 错题本：{ zone: 只看某一章（null 是全部） }；练错题：{ questions, daily }
  const [book, setBook] = useState(null);
  const [practice, setPractice] = useState(null);
  // 回看：正在看的已过关格子（null 表示在学当前格）
  const [viewIdx, setViewIdx] = useState(null);
  const [know, setKnow] = useState(false);
  // 隐藏题：正在做的是哪一关的（zone.from）
  const [hiddenRun, setHiddenRun] = useState(null);
  const sq = board.squares[bs.pos];
  // 一章学完：这一区里所有（不是「制作中」的）格子都过关了
  const zoneDone = (z) => zoneSquares(board, z).every(({ i }) => bs.passed?.[i]);
  const wrongIn = (z) => {
    const idx = zoneSquares(board, z).map(({ i }) => i);
    return (bs.wrong || []).filter((w) => idx.includes(w.sq)).length;
  };
  // 答题时记错题：答错就记下（连选了什么一起记），之后连续答对 2 次才移到「已掌握」
  const onAnswer = useCallback(
    (sqIdx, q, ok, idx = null, key = null) =>
      saveBoard((b) => {
        // 记下每格最近出过的题（v2 棋盘重做时避开）
        const seen = { ...(b.seen || {}) };
        if (sqIdx !== undefined && sqIdx !== null) seen[sqIdx] = [qKey(q), ...(seen[sqIdx] || []).filter((k) => k !== qKey(q))].slice(0, 60);
        return { ...b, ...recordAnswer(b, sqIdx, q, ok, idx, key), seen };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  // 棋盘改版（加了格子）：把旧进度搬到新位置，只做一次
  // 新棋盘第一次打开：从旧棋盘（board.migrateFrom）搬进度
  useEffect(() => {
    const old = board.migrateFrom && !study.boards?.[board.id] && study.boards?.[board.migrateFrom];
    if (old) setStudy((s) => ({ ...s, boards: { ...(s.boards || {}), [board.id]: migrateBoard(old, board) } }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board.id]);
  useEffect(() => {
    if (!board.version || (bs.v || 1) >= board.version) return;
    saveBoard((b) => migrateBoard(b, board));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board.id, board.version]);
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

  // 中途进度：cur 是当前格，view 是正在回看的格子；做完一格就清掉
  const resumeFor = (key, sqIdx, isReview) => {
    const r = bs.resume?.[key];
    return r && r.sq === sqIdx && !!r.review === !!isReview && r.native === native ? r : null;
  };
  const saveResume = (key, sqIdx, isReview) => (state) =>
    saveBoard((b) => ({ ...b, resume: { ...(b.resume || {}), [key]: { ...state, sq: sqIdx, review: !!isReview, native } } }));
  const clearResume = (key) => saveBoard((b) => ({ ...b, resume: { ...(b.resume || {}), [key]: null } }));

  // 回看结束：只更新最好成绩，不前进也不退格
  const finishRevisit = ({ score, total }) => {
    const from = viewIdx;
    setRunning(false);
    setViewIdx(null);
    saveBoard((b) => ({
      ...b,
      resume: { ...(b.resume || {}), view: null },
      passed: { ...b.passed, [from]: Math.max(score, b.passed?.[from] || 0) },
      history: [...(b.history || []).slice(-50), { square: from, score, total, passed: score >= passMark(total, board.passRate), revisit: true, date: dateKey() }]
    }));
    onCheckin?.();
    setResult({ revisit: true, score, total, from, best: Math.max(score, bs.passed?.[from] || 0) });
  };

  const finish = ({ score, total, learnedWords, fresh }) => {
    setRunning(false);
    const need = passMark(total, board.passRate);
    const passed = score >= need;
    const from = bs.pos;
    // 学过的假名和词进入复习
    if (passed) {
      (fresh || []).forEach((ch) => {
        if (!cards[`k:${ch}`]) grade(`k:${ch}`, GRADES.good);
      });
      (learnedWords || []).forEach((id) => {
        if (!cards[id]) grade(id, GRADES.good);
      });
    }
    // 过关后跳到下一个还没过的格子（棋盘加了新格子以后，后面可能有已经过关的格子）
    let to = passed ? from + 1 : Math.max(0, from - 1);
    while (passed && to < board.squares.length && bs.passed?.[to]) to += 1;
    saveBoard((b) => ({
      ...b,
      resume: { ...(b.resume || {}), cur: null },
      pos: to,
      review: !passed && from > 0,
      passed: passed ? { ...b.passed, [from]: Math.max(score, b.passed?.[from] || 0) } : b.passed,
      history: [...(b.history || []).slice(-50), { square: from, score, total, passed, date: dateKey() }]
    }));
    onCheckin?.();
    // 这一格是一章的最后一格：提示做章节复习
    const z = zoneOf(board, from + 1);
    // 这一格过关后，这一关的格子全部过了：提示隐藏题
    const zoneNow = zoneOf(board, from + 1);
    const hiddenZone = passed && board.hidden?.[zoneNow.from] && !bs.hidden?.[zoneNow.from] && zoneSquares(board, zoneNow).every(({ i }) => i === from || bs.passed?.[i]) ? zoneNow : null;
    setResult({ passed, score, total, need, from, to, chapterEnd: passed && z.to === from + 1 ? z : null, hiddenZone });
    if (passed && !bs.passed?.[from]) {
      const stop = travelStop(board.lang, from);
      setTimeout(() => onPostcard?.({ ...stop, day: from + 1, date: dateKey(), fresh: true }), 300);
    }
  };

  const openSquare = (i) => {
    setResult(null);
    if (i === bs.pos) {
      setRunning(true);
      return;
    }
    setViewIdx(i);
    setRunning(true);
  };
  const wrongList = bs.wrong || [];
  // 「继续上次」按钮上写做到哪儿了
  const curResume = sq ? resumeFor('cur', bs.pos, bs.review) : null;
  const resumeWhere = (r) => {
    const quiz = r.step === 'exam' ? r.examQs && r.examProg : r.step === 'practice' && !r.practiceDone ? r.practiceProg : null;
    const qs = r.step === 'exam' ? r.examQs : r.practiceQs;
    if (quiz) return `${t(`board.step.${r.step}`)} ${Math.min(quiz.i + 1, qs.length)}/${qs.length}`;
    if (r.step === 'explain') return `${t('board.step.explain')} ${(r.ci || 0) + 1}`;
    return t(`board.step.${r.step}`);
  };
  const openBook = (zoneFilter = null) => {
    setResult(null);
    setBook({ zone: zoneFilter });
  };
  const startPractice = (list, daily = false) => {
    const rng = seededRng(`${board.id}|mistakes|${Date.now()}`);
    setPractice({ questions: mistakeQuestions(board, list, native, rng), daily, back: book });
    setBook(null);
    setRunning(true);
  };
  // 今天的错题：每天固定 3 道（最久没练的先出）
  const dailyList = [...wrongList].sort((a, b) => String(a.last || '').localeCompare(String(b.last || ''))).slice(0, 3);
  const dailyDone = bs.mistakeDay === dateKey();

  if (running && practice) {
    return (
      <MistakePractice
        questions={practice.questions}
        onAnswer={(q, ok, idx) => onAnswer(q.sq, q, ok, idx, q.ref)}
        onDone={() => {
          onCheckin?.();
          if (practice.daily) saveBoard((b) => ({ ...b, mistakeDay: dateKey() }));
        }}
        onExit={() => {
          const back = practice.back;
          setPractice(null);
          setRunning(false);
          if (back) setBook(back);
        }}
      />
    );
  }
  if (book) {
    return (
      <MistakeBook
        board={board}
        bs={bs}
        native={native}
        zone={book.zone}
        onZone={(z) => setBook({ zone: z })}
        onPractice={(list) => startPractice(list)}
        onOpenSquare={(i) => {
          setBook(null);
          openSquare(i);
        }}
        onExit={() => setBook(null)}
      />
    );
  }

  const openHidden = (z) => {
    setResult(null);
    setHiddenRun(z.from);
    setRunning(true);
  };
  const finishHidden = (score, total) => {
    const from = hiddenRun;
    const ch = board.hidden[from];
    const first = !bs.hidden?.[from];
    saveBoard((b) => ({ ...b, hidden: { ...(b.hidden || {}), [from]: { best: Math.max(score, b.hidden?.[from]?.best || 0), total, date: dateKey() } } }));
    setHiddenRun(null);
    setRunning(false);
    onCheckin?.();
    // 第一次做完：一张特别的明信片
    if (first) setTimeout(() => onPostcard?.({ emoji: ch.emoji, name: localized(ch.title, native), day: zoneOf(board, from).to, date: dateKey(), fresh: true }), 300);
  };
  if (running && hiddenRun && board.hidden?.[hiddenRun]) {
    return (
      <HiddenChallenge
        ch={board.hidden[hiddenRun]}
        native={native}
        onDone={finishHidden}
        onExit={() => {
          setHiddenRun(null);
          setRunning(false);
        }}
      />
    );
  }

  if (running && chapter) {
    return (
      <ChapterReview
        board={board}
        zone={chapter}
        native={native}
        wrong={bs.wrong || []}
        onAnswer={onAnswer}
        onDone={() => onCheckin?.()}
        onExit={() => {
          setChapter(null);
          setRunning(false);
        }}
      />
    );
  }
  const openChapter = (z) => {
    setResult(null);
    setChapter(z);
    setRunning(true);
  };

  if (running && viewIdx !== null) {
    return (
      <SquareLesson
        key={`view-${viewIdx}`}
        board={board}
        index={viewIdx}
        review={false}
        revisit
        native={native}
        cards={cards}
        seen={bs.seen?.[viewIdx] || []}
        resume={resumeFor('view', viewIdx, false)}
        onProgress={saveResume('view', viewIdx, false)}
        onGrade={grade}
        onFinish={finishRevisit}
        onAnswer={onAnswer}
        onExit={() => {
          setRunning(false);
          setViewIdx(null);
        }}
      />
    );
  }

  if (running && sq) {
    return (
      <SquareLesson
        board={board}
        index={bs.pos}
        review={bs.review}
        native={native}
        cards={cards}
        seen={bs.seen?.[bs.pos] || []}
        resume={resumeFor('cur', bs.pos, bs.review)}
        onProgress={saveResume('cur', bs.pos, bs.review)}
        onGrade={grade}
        onFinish={finish}
        onAnswer={onAnswer}
        onExit={() => setRunning(false)}
      />
    );
  }

  const knowUpTo = Math.min(board.squares.length - 1, Math.max(bs.pos, ...Object.keys(bs.passed || {}).map(Number)));
  return (
    <div className="space-y-3">
      {know && <KnowledgeView board={board} upTo={knowUpTo} start={Math.min(bs.pos, board.squares.length - 1)} native={native} onClose={() => setKnow(false)} />}
      <div className="rounded-2xl border border-slate-200 p-3 md:p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-slate-500">{localized(board.title, native)}</p>
          <button type="button" onClick={() => setKnow(true)} className="ml-auto shrink-0 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-black" data-open-knowledge>
            📚 {t('knowledge.button')}
          </button>
          {(wrongList.length > 0 || (bs.mastered || []).length > 0) && (
            <button type="button" onClick={() => openBook()} className="shrink-0 px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-black" data-open-mistakes>
              📕 {t('mistakes.button', { n: wrongList.length })}
            </button>
          )}
        </div>
        {wrongList.length > 0 && !result && (
          <div className="mt-2 rounded-xl border border-rose-100 bg-rose-50/60 px-3 py-2 flex items-center justify-between gap-2" data-daily-mistakes>
            <p className="text-xs font-bold text-rose-700">{dailyDone ? t('mistakes.dailyDone') : t('mistakes.daily', { n: dailyList.length })}</p>
            {!dailyDone && (
              <button type="button" onClick={() => startPractice(dailyList, true)} className="shrink-0 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-black">
                {t('mistakes.dailyGo')}
              </button>
            )}
          </div>
        )}
        {result?.revisit && (
          <div className="mt-2 mb-3 rounded-xl p-3 border bg-sky-50 border-sky-200" data-revisit-result>
            <p className="text-base font-black text-sky-700">{t('board.revisitDone', { n: result.from + 1 })}</p>
            <p className="text-sm text-slate-700 mt-0.5">{t('board.revisitBody', { score: result.score, total: result.total, best: result.best })}</p>
          </div>
        )}
        {result && !result.revisit && (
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
            {result.hiddenZone && (
              <div className="mt-2">
                <p className="text-sm font-bold text-fuchsia-700">{t('hidden.unlocked')}</p>
                <button type="button" onClick={() => openHidden(result.hiddenZone)} className={`${btn} bg-fuchsia-600 text-white mt-2`} data-open-hidden={result.hiddenZone.from}>
                  {board.hidden[result.hiddenZone.from].emoji} {localized(board.hidden[result.hiddenZone.from].title, native)}
                </button>
              </div>
            )}
            {result.chapterEnd && (
              <div className="mt-2">
                <p className="text-sm text-slate-700">{t('board.chapter.suggest')}</p>
                <button type="button" onClick={() => openChapter(result.chapterEnd)} className={`${btn} bg-indigo-600 text-white mt-2`} data-open-chapter={result.chapterEnd.from}>
                  {t('board.chapter.button')} · {localized(result.chapterEnd.name, native)}
                </button>
              </div>
            )}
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
              {curResume ? t('board.resume', { where: resumeWhere(curResume) }) : bs.review ? t('board.startReview') : t('board.start')}
            </button>
            {curResume && (
              <button type="button" onClick={() => clearResume('cur')} className="ml-3 text-xs font-bold text-slate-500 underline" data-restart>
                {t('board.restart')}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 p-3 md:p-4">
        <div className="flex flex-wrap gap-x-3 gap-y-1 mb-2">
          {board.zones.map((z) => (
            <span key={z.from} className="inline-flex items-center gap-1 text-[10.5px] font-bold text-slate-600">
              <span className={`w-3 h-3 rounded border ${ZONE_STYLE[z.color]}`} />
              {localized(z.name, native)}
              {zoneDone(z) && (
                <button type="button" onClick={() => openChapter(z)} className="ml-0.5 px-1.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-700" data-chapter={z.from}>
                  📚 {t('board.chapter.short')}
                </button>
              )}
              {zoneDone(z) && board.hidden?.[z.from] && (
                <button type="button" onClick={() => openHidden(z)} className="ml-0.5 px-1.5 py-0.5 rounded-md bg-fuchsia-50 border border-fuchsia-200 text-fuchsia-700" data-hidden-zone={z.from}>
                  🎁 {bs.hidden?.[z.from] ? `${t('hidden.button')} ✅` : t('hidden.button')}
                </button>
              )}
              {wrongIn(z) > 0 && (
                <button type="button" onClick={() => openBook(z)} className="ml-0.5 px-1.5 py-0.5 rounded-md bg-rose-50 border border-rose-200 text-rose-700" data-zone-mistakes={z.from}>
                  📕 {t('board.chapter.wrong', { n: wrongIn(z) })}
                </button>
              )}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-1.5">
          {board.squares.map((s, i) => {
            const z = zoneOf(board, i + 1);
            const passed = Boolean(bs.passed?.[i]);
            const here = i === bs.pos;
            // 过关的格子可以点开回看；当前格点一下就开始学；还没到的格子不能点
            const open = (passed || here) && s.type !== 'coming' && i < board.squares.length;
            return (
              <button
                type="button"
                key={i}
                disabled={!open}
                onClick={() => open && openSquare(i)}
                title={localized(s.title, native) + (passed && !here ? ` · ${t('board.revisitHint')}` : '')}
                aria-label={`${t('board.square', { n: i + 1 })} · ${localized(s.title, native)}`}
                data-square={i + 1}
                className={`relative aspect-square rounded-xl border flex flex-col items-center justify-center text-center p-0.5 ${ZONE_STYLE[z.color]} ${here ? 'ring-2 ring-indigo-500' : ''} ${!passed && !here ? 'opacity-60 cursor-default' : 'cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all'}`}
              >
                <span className={`text-lg md:text-xl ${passed || here ? '' : 'grayscale'}`}>{/🏆/.test(localized(s.title, native)) ? '🏆' : s.type === 'checkpoint' || /🏁/.test(localized(s.title, native)) ? '🏁' : travelStop(board.lang, i).emoji}</span>
                <span className="text-[9px] leading-tight text-slate-500 font-bold">{i + 1}</span>
                {passed && <span className="absolute top-0.5 right-1 text-[10px]">✅</span>}
                {here && <span className="absolute -top-2 -left-1 text-base">✈️</span>}
                {s.type === 'coming' && !here && <span className="absolute bottom-0.5 right-1 text-[9px]">🔒</span>}
              </button>
            );
          })}
        </div>
        <p className="text-[11px] text-slate-500 mt-2">{t('board.rule', { pct: Math.round(board.passRate * 100) })}</p>
        <p className="text-[11px] text-slate-500">{t('board.revisitNote')}</p>
      </div>
    </div>
  );
};
