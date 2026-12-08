// 两个小游戏：🎧 听音快打（易混音辨音）和 🧩 拼句竞速（按语序拼句）。
// 知识藏在规则里：听错音、语序错，就过不了关。
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, RotateCcw } from 'lucide-react';
import { LANGUAGE_CONFIG, speakText, getWordAudioUrl } from '../lib/core.js';
import { zeroToOneDataByLang } from '../data/zeroToOne.js';
import { tokenizeForReading } from '../lib/readingAid.js';
import { shuffle } from '../lib/study.js';
import { useI18n } from '../i18n/index.js';

const speakOnly = (w) => String(w || '').replace(/\s*[(（].*?[)）]\s*/g, '').trim();

// ---------- 出题 ----------
/** 听音快打：易混音对 + 同音词族，每题 2～3 个选项 */
export const buildListenRounds = (lang, rng, n) => {
  const z = zeroToOneDataByLang[lang] || {};
  // 只用有录音文件的词（没有录音的词不播放，也就没法出听力题）
  const playable = (ws) => ws.filter((w) => getWordAudioUrl(speakOnly(w), lang));
  const pool = [
    ...(z.minimalPairs || []).map((p) => playable([p.w1, p.w2])),
    ...(z.soundClusters || []).map((c) => playable((c.words || []).map((x) => x.w)))
  ].filter((ws) => ws.length >= 2);
  const picked = shuffle(pool, rng).slice(0, n);
  while (picked.length < n && pool.length) picked.push(pool[Math.floor(rng() * pool.length)]);
  return picked.map((group) => {
    const options = shuffle(group, rng).slice(0, Math.min(3, group.length));
    return { options, answer: options[Math.floor(rng() * options.length)] };
  });
};

/** 拼句竞速：把句子按词切开（日语按词块），打乱 */
export const buildBuilderRounds = (lang, items, rng, n) => {
  const usable = items
    .map((it) => ({ ...it, tokens: tokenizeForReading(it.text, lang, it.kana).filter((t) => !t.punct).map((t) => t.w) }))
    .filter((it) => it.tokens.length >= 3 && it.tokens.length <= 9);
  return shuffle(usable, rng)
    .slice(0, n)
    .map((it) => {
      let order = shuffle(it.tokens.map((w, i) => ({ w, i })), rng);
      if (order.every((x, i) => x.i === i)) order = [...order.slice(1), order[0]];
      return { ...it, pieces: order };
    });
};

// ---------- 通用：倒计时 ----------
const useCountdown = (seconds, active, onEnd) => {
  const [left, setLeft] = useState(seconds);
  const endRef = useRef(onEnd);
  endRef.current = onEnd;
  useEffect(() => setLeft(seconds), [seconds, active]);
  useEffect(() => {
    if (!active || !seconds) return undefined;
    if (left <= 0) {
      endRef.current?.();
      return undefined;
    }
    const id = setTimeout(() => setLeft((x) => x - 1), 1000);
    return () => clearTimeout(id);
  }, [left, active, seconds]);
  return left;
};

const GameHeader = ({ title, idx, total, combo, left, timer }) => {
  const { t } = useI18n();
  return (
    <div className="flex items-center justify-between gap-2 mb-3">
      <span className="text-sm font-black text-slate-800">{title}</span>
      <span className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
        {combo > 1 && <span className="text-amber-600">{t('game.combo', { n: combo })}</span>}
        {timer > 0 && <span className={left <= 3 ? 'text-rose-600' : ''}>{t('game.time', { n: left })}</span>}
        <span>{t('game.round', { n: Math.min(idx + 1, total), total })}</span>
      </span>
    </div>
  );
};

// ---------- 🎧 听音快打 ----------
export const ListenGame = ({ lang, rounds, timer = 0, onDone }) => {
  const { t } = useI18n();
  const speechLang = LANGUAGE_CONFIG[lang]?.speechLang;
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [results, setResults] = useState([]);
  const [combo, setCombo] = useState(0);
  const round = rounds[idx];

  const play = useCallback(
    (w, rate = 1.0) => {
      const s = speakOnly(w);
      const url = getWordAudioUrl(s, lang);
      if (url) speakText(s, rate, 1.0, null, speechLang, url);
    },
    [speechLang, lang]
  );

  useEffect(() => {
    if (round) setTimeout(() => play(round.answer), 250);
  }, [round, play]);

  const answer = (opt) => {
    if (picked !== null || !round) return;
    const ok = opt === round.answer;
    setPicked(opt ?? '');
    setResults((r) => [...r, ok]);
    setCombo((c) => (ok ? c + 1 : 0));
    if (!ok) setTimeout(() => play(round.answer), 300);
  };
  const left = useCountdown(timer, picked === null && Boolean(round), () => answer(null));

  const next = () => {
    if (idx + 1 >= rounds.length) onDone?.(results);
    else {
      setIdx(idx + 1);
      setPicked(null);
    }
  };
  if (!round) return null;
  const done = picked !== null;
  const ok = done && picked === round.answer;

  return (
    <div>
      <GameHeader title={t('game.listen.title')} idx={idx} total={rounds.length} combo={combo} left={left} timer={timer} />
      <p className="text-xs text-slate-600 mb-3">{t('game.listen.prompt')}</p>
      <button type="button" onClick={() => play(round.answer)} className="mb-4 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-sm font-bold">
        <Volume2 className="w-4 h-4" /> {t('game.replay')}
      </button>
      <button type="button" onClick={() => play(round.answer, 0.6)} className="mb-4 ml-2 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-sm font-bold">
        {t('common.slow')}
      </button>
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${round.options.length}, minmax(0, 1fr))` }}>
        {round.options.map((opt) => {
          const isAns = opt === round.answer;
          const style = !done
            ? 'bg-white border-slate-200 hover:border-indigo-400'
            : isAns
              ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
              : opt === picked
                ? 'bg-rose-50 border-rose-300 text-rose-700'
                : 'bg-white border-slate-200 opacity-60';
          return (
            <button key={opt} type="button" onClick={() => (done ? play(opt) : answer(opt))} className={`px-2 py-4 rounded-xl border-2 text-base font-black transition-all ${style}`}>
              {opt}
            </button>
          );
        })}
      </div>
      {done && (
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className={`text-sm font-bold ${ok ? 'text-emerald-700' : 'text-rose-600'}`}>
            {ok ? t('game.correct') : picked === '' ? t('game.timeUp') : t('game.wrong', { w: round.answer })}
          </span>
          <button type="button" onClick={next} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold">
            {idx + 1 >= rounds.length ? t('game.finish') : t('game.next')}
          </button>
        </div>
      )}
    </div>
  );
};

// ---------- 🧩 拼句竞速 ----------
export const BuilderGame = ({ lang, rounds, timer = 0, onDone }) => {
  const { t } = useI18n();
  const speechLang = LANGUAGE_CONFIG[lang]?.speechLang;
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState([]); // pieces 的下标
  const [result, setResult] = useState(null); // true / false
  const [results, setResults] = useState([]);
  const [combo, setCombo] = useState(0);
  const round = rounds[idx];
  const joiner = lang === 'ja' ? '' : ' ';

  const play = useCallback(() => {
    if (round) speakText(round.speak || round.text, 0.95, 1.0, null, speechLang, round.audioUrl);
  }, [round, speechLang]);

  const finish = useCallback(
    (order) => {
      const built = order.map((pi) => round.pieces[pi].w).join('\u0000');
      const ok = built === round.tokens.join('\u0000');
      setResult(ok);
      setResults((r) => [...r, ok]);
      setCombo((c) => (ok ? c + 1 : 0));
      play();
    },
    [round, play]
  );

  const left = useCountdown(timer ? Math.max(15, round ? round.tokens.length * 5 : 20) : 0, result === null && Boolean(round), () => finish(placed));

  const tap = (pi) => {
    if (result !== null) return;
    const nextOrder = [...placed, pi];
    setPlaced(nextOrder);
    if (nextOrder.length === round.pieces.length) finish(nextOrder);
  };
  const next = () => {
    if (idx + 1 >= rounds.length) onDone?.(results);
    else {
      setIdx(idx + 1);
      setPlaced([]);
      setResult(null);
    }
  };
  const progressTokens = useMemo(() => placed.map((pi) => round?.pieces[pi].w), [placed, round]);
  if (!round) return null;

  return (
    <div>
      <GameHeader title={t('game.builder.title')} idx={idx} total={rounds.length} combo={combo} left={left} timer={timer} />
      <p className="text-xs text-slate-600 mb-1">{t('game.builder.prompt')}</p>
      <div className="flex items-start gap-2 mb-3">
        <p className="flex-1 text-sm font-bold text-slate-800">{round.gloss}</p>
        <button type="button" onClick={play} className="shrink-0 p-2 rounded-lg bg-indigo-50 text-indigo-700" aria-label={t('dict.play')}>
          <Volume2 className="w-4 h-4" />
        </button>
      </div>
      <div className={`min-h-[52px] mb-3 p-2 rounded-xl border-2 border-dashed flex flex-wrap gap-1.5 items-center ${result === true ? 'border-emerald-400 bg-emerald-50' : result === false ? 'border-rose-300 bg-rose-50' : 'border-slate-200'}`}>
        {progressTokens.map((w, i) => (
          <span key={i} className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-base font-black text-slate-900">
            {w}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {round.pieces.map((p, pi) =>
          placed.includes(pi) ? null : (
            <button key={pi} type="button" onClick={() => tap(pi)} className="px-3 py-2 rounded-xl bg-indigo-600 text-white text-base font-black shadow-sm active:scale-95">
              {p.w}
            </button>
          )
        )}
        {result === null && placed.length > 0 && (
          <button type="button" onClick={() => setPlaced(placed.slice(0, -1))} className="px-3 py-2 rounded-xl bg-slate-100 text-slate-600 text-sm font-bold inline-flex items-center gap-1">
            <RotateCcw className="w-3.5 h-3.5" /> {t('game.builder.undo')}
          </button>
        )}
      </div>
      {result !== null && (
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className={`text-sm font-bold ${result ? 'text-emerald-700' : 'text-rose-600'}`}>
            {result ? t('game.builder.right') : `${t('game.builder.wrong')} ${round.tokens.join(joiner)}`}
          </span>
          <button type="button" onClick={next} className="shrink-0 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold">
            {idx + 1 >= rounds.length ? t('game.finish') : t('game.next')}
          </button>
        </div>
      )}
    </div>
  );
};
