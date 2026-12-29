import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Volume2, Mic, Headphones, Upload, Trash2, Loader2, Sparkles, Plus } from 'lucide-react';
import { LANGUAGE_CONFIG, speakText, callAI, loadFromStorage, saveToStorage, scrollIntoViewComfortably } from '../lib/core.js';
import READING_AUDIO from '../data/readingAudio.json';
import { ReadingText } from './ReadingText.jsx';
import { PronunciationEvaluator } from './PronunciationEvaluator.jsx';
import { useContinuousPlayer } from '../hooks/useContinuousPlayer.js';
import { ContinuousPlayerBar } from './ContinuousPlayerBar.jsx';
import { useI18n, getNative } from '../i18n/index.js';

// 给 AI 的提示词用英文写，回答语言跟着学习者的母语走
const TARGET_AI_NAME = { en: 'English', ja: 'Japanese', es: 'Spanish', pt: 'Brazilian Portuguese', de: 'German' };

const STORE_KEY = 'dd_reading_texts_v1';

// 每种语言一篇原创示例短文（日语附假名读音，方便显示罗马音）
const SAMPLES = {
  en: {
    body: 'My name is Anna. I live in a small town near the sea. Every morning, I walk my dog on the beach. After that, I drink coffee and read the news. On weekends, I visit my parents. They have a big garden with many flowers.',
    // 每句的中文意思（顺序和分句一致）
    trans: { zh: ['我叫安娜。', '我住在海边的一个小镇上。', '每天早上，我在海滩上遛狗。', '然后，我喝咖啡、看新闻。', '周末，我去看我的父母。', '他们有一个种着很多花的大花园。'] }
  },
  ja: {
    body: 'わたしの名前はアンナです。海の近くの小さい町に住んでいます。毎朝、浜辺で犬と散歩します。そのあと、コーヒーを飲んでニュースを読みます。週末は両親の家に行きます。両親の家には大きい庭があります。',
    kana: [
      'わたしのなまえはアンナです。',
      'うみのちかくのちいさいまちにすんでいます。',
      'まいあさ、はまべでいぬとさんぽします。',
      'そのあと、コーヒーをのんでニュースをよみます。',
      'しゅうまつはりょうしんのいえにいきます。',
      'りょうしんのいえにはおおきいにわがあります。'
    ],
    // 每句的中文意思（顺序和分句一致）
    trans: { zh: ['我叫安娜。', '我住在海边的一个小镇上。', '每天早上，我和狗在海滩上散步。', '然后，我喝咖啡、看新闻。', '周末我去父母家。', '父母家有一个大院子。'] }
  },
  es: {
    body: 'Me llamo Ana. Vivo en un pueblo pequeño cerca del mar. Todas las mañanas, paseo a mi perro por la playa. Después, tomo café y leo las noticias. Los fines de semana, visito a mis padres. Ellos tienen un jardín grande con muchas flores.',
    // 每句的中文意思（顺序和分句一致）
    trans: { zh: ['我叫安娜。', '我住在海边的一个小村子里。', '每天早上，我带狗在海滩上散步。', '然后，我喝咖啡、看新闻。', '周末，我去看我的父母。', '他们有一个种着很多花的大花园。'] }
  },
  pt: {
    body: 'Eu me chamo Ana. Eu moro em uma cidade pequena perto do mar. Todas as manhãs, eu passeio com o meu cachorro na praia. Depois, eu tomo café e leio as notícias. Nos fins de semana, eu visito os meus pais. Eles têm um jardim grande com muitas flores.',
    // 每句的中文意思（顺序和分句一致）
    trans: { zh: ['我叫安娜。', '我住在海边的一座小城里。', '每天早上，我带狗在海滩上散步。', '然后，我喝咖啡、看新闻。', '周末，我去看我的父母。', '他们有一个种着很多花的大花园。'] }
  },
  de: {
    body: 'Ich heiße Anna. Ich wohne in einem kleinen Dorf am Meer. Jeden Morgen gehe ich mit meinem Hund am Strand spazieren. Danach trinke ich Kaffee und lese die Nachrichten. Am Wochenende besuche ich meine Eltern. Sie haben einen großen Garten mit vielen Blumen.',
    // 每句的中文意思（顺序和分句一致）
    trans: { zh: ['我叫安娜。', '我住在海边的一个小村子里。', '每天早上，我带狗在海滩上散步。', '然后，我喝咖啡、看新闻。', '周末，我去看我的父母。', '他们有一个种着很多花的大花园。'] }
  }
};

const MODES = ['shadow', 'check', 'qa'];

export const splitSentences = (body, lang) => {
  const text = String(body || '').replace(/\s+/g, ' ').trim();
  if (!text) return [];
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const seg = new Intl.Segmenter(lang, { granularity: 'sentence' });
    return [...seg.segment(text)].map((s) => s.segment.trim()).filter(Boolean);
  }
  return text.split(/(?<=[.!?。！？])\s*/).map((s) => s.trim()).filter(Boolean);
};

// 示例短文每句有预先录好的音频（scripts/reading-audio.py）；用户自己的短文没有，用浏览器朗读
const readingAudio = (s, lang) => (READING_AUDIO[lang]?.[s] ? `/audio/reading/${lang}/${READING_AUDIO[lang][s]}` : null);

const parseJson = (raw) => {
  if (!raw) return null;
  try {
    return JSON.parse(String(raw).replace(/^```(json)?|```$/g, '').trim());
  } catch {
    return null;
  }
};

// 语音输入（浏览器支持时）
const useDictation = (speechLang, onText) => {
  const [listening, setListening] = useState(false);
  const recRef = useRef(null);
  const Rec = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
  const start = () => {
    if (!Rec) return;
    const rec = new Rec();
    rec.lang = speechLang;
    rec.interimResults = false;
    rec.onresult = (e) => onText(e.results[0][0].transcript);
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  };
  const stop = () => recRef.current?.stop();
  return { supported: !!Rec, listening, start, stop };
};

const QaItem = ({ qa, idx, targetLang, body }) => {
  const { t, native } = useI18n();
  const nativeAi = getNative(native).aiName;
  const targetAi = TARGET_AI_NAME[targetLang];
  const langConfig = LANGUAGE_CONFIG[targetLang];
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showRef, setShowRef] = useState(false);
  const dictation = useDictation(langConfig.speechLang, (t) => setAnswer(t));

  const check = async () => {
    if (!answer.trim()) return;
    setLoading(true);
    const raw = await callAI(
      `Short text:\n${body}\n\nQuestion: ${qa.q}\nReference answer: ${qa.answer}\nLearner's answer: ${answer}\n\nDecide whether the learner answered the question correctly (the meaning matters; it does not have to match the reference answer). Write one or two sentences of feedback in ${nativeAi}, pointing out any grammar or word-choice mistakes, and put a more natural ${targetAi} answer in "better".`,
      `You are a patient ${targetAi} teacher. The student is a complete beginner whose native language is ${nativeAi}.`,
      {
        type: 'OBJECT',
        properties: {
          correct: { type: 'BOOLEAN' },
          feedback: { type: 'STRING' },
          better: { type: 'STRING' }
        }
      }
    );
    setResult(parseJson(raw) || { feedback: t('read.errNoReply') });
    setLoading(false);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2">
      <div className="flex items-start gap-2">
        <span className="w-5 h-5 rounded-full bg-violet-600 text-white text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
          {idx + 1}
        </span>
        <div className="flex-1 space-y-0.5">
          <button type="button" onClick={() => speakText(qa.q, 0.95, 1.0, null, langConfig.speechLang)} className="text-left">
            <ReadingText text={qa.q} lang={targetLang} kana={qa.qKana} size="sm" />
          </button>
          <div className="text-[11px] text-slate-500">{qa.qZh}</div>
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <input
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder={t('read.answerPh', { lang: t(`lang.${targetLang}`) })}
          className="flex-1 min-w-0 border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm"
        />
        {dictation.supported && (
          <button
            type="button"
            onClick={dictation.listening ? dictation.stop : dictation.start}
            className={`p-2 rounded-lg border ${dictation.listening ? 'bg-rose-600 text-white border-rose-600' : 'bg-rose-50 text-rose-700 border-rose-200'}`}
            title={t('read.speakAnswer')}
          >
            <Mic className="w-4 h-4" />
          </button>
        )}
        <button
          type="button"
          onClick={check}
          disabled={loading || !answer.trim()}
          className="px-3 py-1.5 rounded-lg bg-violet-600 text-white text-xs font-bold disabled:opacity-40"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : t('read.check')}
        </button>
      </div>
      {result && (
        <div className={`text-xs rounded-lg p-2 border ${result.correct ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
          <div className="font-bold">{result.correct ? t('read.correct') : t('read.retry')}</div>
          <div className="text-slate-700 mt-0.5">{result.feedback}</div>
          {result.better && (
            <button type="button" onClick={() => speakText(result.better, 0.95, 1.0, null, langConfig.speechLang)} className="mt-1 text-left text-slate-900 font-bold">
              🔈 {result.better}
            </button>
          )}
        </div>
      )}
      <button type="button" onClick={() => setShowRef((v) => !v)} className="text-[11px] font-bold text-slate-400 hover:text-slate-700">
        {showRef ? t('read.hideRef') : t('read.showRef')}
      </button>
      {showRef && <div className="text-xs text-slate-600">{qa.answer}</div>}
    </div>
  );
};

// STEP 4 · 短文练习
export const TabReading = ({ targetLang, getReadCount, onIncrementReadCount }) => {
  const { t, native } = useI18n();
  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;
  const [store, setStore] = useState(() => loadFromStorage(STORE_KEY, {}));
  const texts = store[targetLang] || [];
  const [currentId, setCurrentId] = useState('sample');
  const [mode, setMode] = useState('shadow');
  const [editing, setEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [practiceIdx, setPracticeIdx] = useState(null);
  const [busy, setBusy] = useState('');
  const [questions, setQuestions] = useState({});
  const fileRef = useRef(null);
  const player = useContinuousPlayer();

  useEffect(() => {
    saveToStorage(STORE_KEY, store);
  }, [store]);

  useEffect(() => {
    player.stop();
    setPracticeIdx(null);
  }, [targetLang, currentId, mode]);

  const sample = { id: 'sample', ...SAMPLES[targetLang], title: t('read.sampleTitle') };
  const current = currentId === 'sample' ? sample : texts.find((t) => t.id === currentId) || sample;
  const sentences = useMemo(() => splitSentences(current.body, targetLang), [current.body, targetLang]);
  const qaList = questions[`${targetLang}:${current.id}`];

  const updateTexts = (fn) => setStore((prev) => ({ ...prev, [targetLang]: fn(prev[targetLang] || []) }));

  const saveDraft = () => {
    const body = draftBody.trim();
    if (!body) return;
    const id = `t${Date.now()}`;
    updateTexts((list) => [{ id, title: draftTitle.trim() || body.slice(0, 16), body }, ...list]);
    setCurrentId(id);
    setEditing(false);
    setDraftTitle('');
    setDraftBody('');
  };

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    let body = '';
    if (/\.pdf$/i.test(file.name) || file.type === 'application/pdf') {
      // PDF：在浏览器里取出文字，取不出（扫描件）就提示
      setBusy('pdf');
      try {
        const { pdfToText } = await import('../lib/pdfText.js');
        const r = await pdfToText(file);
        if (r.empty) {
          alert(t('read.pdfEmpty'));
          return;
        }
        if (r.truncated) alert(t('read.pdfLong'));
        body = r.text;
      } catch {
        alert(t('read.pdfError'));
        return;
      } finally {
        setBusy('');
      }
    } else body = (await file.text()).slice(0, 5000);
    setDraftTitle(file.name.replace(/\.[^.]+$/, ''));
    setDraftBody(body);
    setEditing(true);
  };

  const removeCurrent = () => {
    if (current.id === 'sample') return;
    updateTexts((list) => list.filter((t) => t.id !== current.id));
    setCurrentId('sample');
  };

  const genTrans = async () => {
    setBusy('trans');
    const raw = await callAI(
      `Translate each ${TARGET_AI_NAME[targetLang]} sentence below into natural, simple ${getNative(native).aiName}. Return exactly ${sentences.length} translations, in order:\n${sentences.map((s, i) => `${i + 1}. ${s}`).join('\n')}`,
      `You are a ${TARGET_AI_NAME[targetLang]} teacher. Output JSON only.`,
      { type: 'OBJECT', properties: { translations: { type: 'ARRAY', items: { type: 'STRING' } } } }
    );
    const data = parseJson(raw);
    if (data?.translations?.length === sentences.length) {
      updateTexts((list) => list.map((x) => (x.id === current.id ? { ...x, trans: { ...(x.trans || {}), [native]: data.translations } } : x)));
    } else {
      alert(t('read.errTrans'));
    }
    setBusy('');
  };

  const genKana = async () => {
    setBusy('kana');
    const raw = await callAI(
      `Give the full hiragana reading of each Japanese sentence below (keep katakana words in katakana and keep punctuation). Return exactly ${sentences.length} readings, in order:\n${sentences.map((s, i) => `${i + 1}. ${s}`).join('\n')}`,
      'You are a Japanese teacher. Output JSON only.',
      { type: 'OBJECT', properties: { readings: { type: 'ARRAY', items: { type: 'STRING' } } } }
    );
    const data = parseJson(raw);
    if (data?.readings?.length === sentences.length) {
      updateTexts((list) => list.map((t) => (t.id === current.id ? { ...t, kana: data.readings } : t)));
    } else {
      alert(t('read.errKana'));
    }
    setBusy('');
  };

  const genQuestions = async () => {
    setBusy('qa');
    const raw = await callAI(
      `Based on the ${TARGET_AI_NAME[targetLang]} text below, write 5 simple comprehension questions for beginners. Write each question (q) and its reference answer (answer) in ${TARGET_AI_NAME[targetLang]}, keep them short, and translate each question into ${getNative(native).aiName} (qZh).${
        targetLang === 'ja' ? ' Also give the full hiragana reading of each question (qKana).' : ''
      }\n\n${current.body}`,
      `You are a ${TARGET_AI_NAME[targetLang]} teacher. The student is a complete beginner whose native language is ${getNative(native).aiName}.`,
      {
        type: 'OBJECT',
        properties: {
          questions: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                q: { type: 'STRING' },
                qZh: { type: 'STRING' },
                qKana: { type: 'STRING' },
                answer: { type: 'STRING' }
              }
            }
          }
        }
      }
    );
    const data = parseJson(raw);
    if (data?.questions?.length) setQuestions((prev) => ({ ...prev, [`${targetLang}:${current.id}`]: data.questions }));
    else alert(t('read.errQa'));
    setBusy('');
  };

  const playlist = sentences.map((s, i) => ({
    id: `reading-${i}`,
    type: 'sentence',
    text: s,
    speechLang: langConfig.speechLang,
    audioUrl: readingAudio(s, targetLang)
  }));

  useEffect(() => {
    if (!player.isPlaying || !player.currentItem) return;
    const el = document.getElementById(player.currentItem.id);
    if (el) scrollIntoViewComfortably(el);
  }, [player.currentItem, player.isPlaying]);

  const kanaFor = (i) => (targetLang === 'ja' ? current.kana?.[i] : undefined);
  // 每句的母语意思：示例短文自带（目前是中文），自己的短文用 AI 生成后存起来
  const transList = current.trans?.[native];
  const transFor = (i) => (transList?.length === sentences.length ? transList[i] : undefined);
  const [showTrans, setShowTrans] = useState(true);

  return (
    <div className="space-y-3">
      <div className="bg-gradient-to-r from-violet-50 via-fuchsia-50 to-pink-50 border border-violet-200/80 rounded-2xl p-3 space-y-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="px-2 py-0.5 rounded-md bg-violet-600 text-white text-[10.5px] font-extrabold">{t('read.badge')}</span>
          <h2 className="text-sm font-black text-slate-900">
            {t('read.heading', { flag: langConfig.flag, lang: t(`lang.${targetLang}`) })}
          </h2>
        </div>
        <p className="text-[11px] text-slate-600">
          {t('read.note')}
        </p>
      </div>

      {/* 短文列表 */}
      <div className="flex flex-wrap items-center gap-1.5">
        {[sample, ...texts].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setCurrentId(t.id);
              setEditing(false);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold border max-w-[45vw] truncate ${
              current.id === t.id && !editing ? 'bg-violet-600 text-white border-violet-600' : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            {t.title}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border border-dashed border-violet-300 text-violet-700 bg-violet-50"
        >
          <Plus className="w-3.5 h-3.5" /> {t('read.new')}
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border border-slate-200 text-slate-600 bg-white"
        >
          <Upload className="w-3.5 h-3.5" /> {busy === 'pdf' ? t('read.pdfBusy') : t('read.upload')}
        </button>
        <input ref={fileRef} type="file" accept=".txt,.pdf,text/plain,application/pdf" className="hidden" onChange={onFile} />
        {current.id !== 'sample' && !editing && (
          <button type="button" onClick={removeCurrent} className="ml-auto p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50" title={t('read.delete')}>
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {editing ? (
        <div className="bg-white border border-violet-200 rounded-xl p-3 space-y-2">
          <input
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            placeholder={t('read.titlePh')}
            className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm"
          />
          <textarea
            value={draftBody}
            onChange={(e) => setDraftBody(e.target.value)}
            placeholder={t('read.bodyPh', { lang: t(`lang.${targetLang}`) })}
            rows={7}
            className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setEditing(false)} className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-500">
              {t('common.cancel')}
            </button>
            <button type="button" onClick={saveDraft} disabled={!draftBody.trim()} className="px-3 py-1.5 rounded-lg bg-violet-600 text-white text-xs font-bold disabled:opacity-40">
              {t('read.save')}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl border border-stone-200/80">
              {MODES.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMode(id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${mode === id ? 'bg-white text-violet-700 shadow-2xs' : 'text-stone-600'}`}
                >
                  {t(`read.mode.${id}`)}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              {transList?.length === sentences.length ? (
                <button
                  type="button"
                  onClick={() => setShowTrans((v) => !v)}
                  className="px-2.5 py-1.5 rounded-lg bg-white text-slate-600 border border-slate-200 text-xs font-bold"
                  data-toggle-trans
                >
                  {showTrans ? t('read.hideTrans') : t('read.showTrans')}
                </button>
              ) : (
                current.id !== 'sample' && (
                  <button
                    type="button"
                    onClick={genTrans}
                    disabled={!!busy}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 text-xs font-bold"
                    data-gen-trans
                  >
                    {busy === 'trans' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                    {t('read.genTrans')}
                  </button>
                )
              )}
              {targetLang === 'ja' && current.id !== 'sample' && !current.kana && (
                <button
                  type="button"
                  onClick={genKana}
                  disabled={!!busy}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold"
                >
                  {busy === 'kana' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  {t('read.genKana')}
                </button>
              )}
              {mode === 'shadow' &&
                [
                  ['listen', Headphones, t('read.listen')],
                  ['shadow', Mic, t('read.shadowPlay')]
                ].map(([m, Icon, label]) => {
                  const active = player.isPlaying && player.mode === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => player.startOrToggle(playlist, 0, m)}
                      className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-black ${
                        active ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{active ? (player.isPaused ? t('common.resume') : t('common.pause')) : label}</span>
                    </button>
                  );
                })}
            </div>
          </div>

          {(mode === 'shadow' || mode === 'check') && (
            <div className="space-y-2">
              {sentences.map((s, i) => {
                const active = player.isPlaying && player.currentItem?.id === `reading-${i}`;
                return (
                  <div
                    key={`${i}-${s}`}
                    id={`reading-${i}`}
                    className={`bg-white border rounded-xl p-3 space-y-2 ${active ? 'border-blue-500 ring-2 ring-blue-300' : 'border-slate-200'}`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-[10.5px] font-bold text-slate-400 mt-1.5">{i + 1}.</span>
                      <div className="flex-1 min-w-0">
                        <button type="button" onClick={() => speakText(s, 0.95, 1.0, null, langConfig.speechLang, readingAudio(s, targetLang))} className="text-left w-full">
                          <ReadingText text={s} lang={targetLang} kana={kanaFor(i)} size="md" />
                        </button>
                        {showTrans && transFor(i) && <p className="text-xs text-slate-500 mt-1" data-trans>{transFor(i)}</p>}
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button type="button" onClick={() => speakText(s, 0.95, 1.0, null, langConfig.speechLang, readingAudio(s, targetLang))} className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => speakText(s, 0.6, 1.0, null, langConfig.speechLang, readingAudio(s, targetLang))}
                          className="px-1.5 py-1 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 text-[10.5px] font-bold"
                        >
                          🐢
                        </button>
                        {mode === 'check' && (
                          <button
                            type="button"
                            onClick={() => setPracticeIdx(practiceIdx === i ? null : i)}
                            className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-bold ${
                              practiceIdx === i ? 'bg-rose-600 text-white border-rose-600' : 'bg-rose-50 text-rose-700 border-rose-200'
                            }`}
                          >
                            <Mic className="w-3.5 h-3.5" /> {t('read.record')}
                          </button>
                        )}
                      </div>
                    </div>
                    {mode === 'check' && practiceIdx === i && (
                      <PronunciationEvaluator
                        targetSentence={s}
                        targetLang={targetLang}
                        readCount={getReadCount ? getReadCount(s) : 0}
                        onIncrementCount={onIncrementReadCount}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {mode === 'qa' && (
            <div className="space-y-2">
              {!qaList ? (
                <div className="bg-white border border-violet-200 rounded-xl p-4 text-center space-y-2">
                  <p className="text-xs text-slate-600">{t('read.qaIntro', { lang: t(`lang.${targetLang}`) })}</p>
                  <button
                    type="button"
                    onClick={genQuestions}
                    disabled={!!busy}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-black disabled:opacity-40"
                  >
                    {busy === 'qa' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    {t('read.qaStart')}
                  </button>
                </div>
              ) : (
                qaList.map((qa, i) => <QaItem key={`${current.id}-${i}`} qa={qa} idx={i} targetLang={targetLang} body={current.body} />)
              )}
            </div>
          )}
        </>
      )}

      {mode === 'shadow' && (
        <ContinuousPlayerBar
          isPlaying={player.isPlaying}
          isPaused={player.isPaused}
          mode={player.mode}
          onToggleMode={player.toggleMode}
          title={t('read.barTitle', { title: current.title })}
          progressText={`${player.currentIndex + 1} / ${playlist.length}`}
          currentText={player.currentItem?.text}
          onPrev={player.prev}
          onTogglePlay={player.togglePlay}
          onNext={player.next}
          onStop={player.stop}
        />
      )}
    </div>
  );
};
