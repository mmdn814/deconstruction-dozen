import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Volume2, Mic, Headphones, Upload, Trash2, Loader2, Sparkles, Plus } from 'lucide-react';
import { LANGUAGE_CONFIG, speakText, callAI, loadFromStorage, saveToStorage, scrollIntoViewComfortably } from '../lib/core.js';
import { ReadingText } from './ReadingText.jsx';
import { PronunciationEvaluator } from './PronunciationEvaluator.jsx';
import { useContinuousPlayer } from '../hooks/useContinuousPlayer.js';
import { ContinuousPlayerBar } from './ContinuousPlayerBar.jsx';

const STORE_KEY = 'dd_reading_texts_v1';

// 每种语言一篇原创示例短文（日语附假名读音，方便显示罗马音）
const SAMPLES = {
  en: {
    title: '示例：我的一天',
    body: 'My name is Anna. I live in a small town near the sea. Every morning, I walk my dog on the beach. After that, I drink coffee and read the news. On weekends, I visit my parents. They have a big garden with many flowers.'
  },
  ja: {
    title: '示例：我的一天',
    body: 'わたしの名前はアンナです。海の近くの小さい町に住んでいます。毎朝、浜辺で犬と散歩します。そのあと、コーヒーを飲んでニュースを読みます。週末は両親の家に行きます。両親の家には大きい庭があります。',
    kana: [
      'わたしのなまえはアンナです。',
      'うみのちかくのちいさいまちにすんでいます。',
      'まいあさ、はまべでいぬとさんぽします。',
      'そのあと、コーヒーをのんでニュースをよみます。',
      'しゅうまつはりょうしんのいえにいきます。',
      'りょうしんのいえにはおおきいにわがあります。'
    ]
  },
  es: {
    title: '示例：我的一天',
    body: 'Me llamo Ana. Vivo en un pueblo pequeño cerca del mar. Todas las mañanas, paseo a mi perro por la playa. Después, tomo café y leo las noticias. Los fines de semana, visito a mis padres. Ellos tienen un jardín grande con muchas flores.'
  }
};

const MODES = [
  ['shadow', '📖 跟读'],
  ['check', '🎤 录音纠音'],
  ['qa', '❓ 一问一答']
];

export const splitSentences = (body, lang) => {
  const text = String(body || '').replace(/\s+/g, ' ').trim();
  if (!text) return [];
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const seg = new Intl.Segmenter(lang, { granularity: 'sentence' });
    return [...seg.segment(text)].map((s) => s.segment.trim()).filter(Boolean);
  }
  return text.split(/(?<=[.!?。！？])\s*/).map((s) => s.trim()).filter(Boolean);
};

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
      `短文：\n${body}\n\n问题：${qa.q}\n参考答案：${qa.answer}\n学习者的回答：${answer}\n\n请判断学习者的回答是否回答对了问题（意思对即可，不要求和参考答案一样），用简体中文给一两句反馈，指出语法或用词错误，再给一个更自然的${langConfig.name}说法。`,
      `你是耐心的${langConfig.name}老师，学生是零基础的中文母语者。`,
      {
        type: 'OBJECT',
        properties: {
          correct: { type: 'BOOLEAN' },
          feedback: { type: 'STRING' },
          better: { type: 'STRING' }
        }
      }
    );
    setResult(parseJson(raw) || { feedback: '没有拿到 AI 的回复，请检查 API 设置后再试。' });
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
          placeholder={`用${langConfig.name}回答…`}
          className="flex-1 min-w-0 border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm"
        />
        {dictation.supported && (
          <button
            type="button"
            onClick={dictation.listening ? dictation.stop : dictation.start}
            className={`p-2 rounded-lg border ${dictation.listening ? 'bg-rose-600 text-white border-rose-600' : 'bg-rose-50 text-rose-700 border-rose-200'}`}
            title="说出答案"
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
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : '检查'}
        </button>
      </div>
      {result && (
        <div className={`text-xs rounded-lg p-2 border ${result.correct ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
          <div className="font-bold">{result.correct ? '✅ 答对了' : '💡 再看看'}</div>
          <div className="text-slate-700 mt-0.5">{result.feedback}</div>
          {result.better && (
            <button type="button" onClick={() => speakText(result.better, 0.95, 1.0, null, langConfig.speechLang)} className="mt-1 text-left text-slate-900 font-bold">
              🔈 {result.better}
            </button>
          )}
        </div>
      )}
      <button type="button" onClick={() => setShowRef((v) => !v)} className="text-[11px] font-bold text-slate-400 hover:text-slate-700">
        {showRef ? '收起参考答案' : '看参考答案'}
      </button>
      {showRef && <div className="text-xs text-slate-600">{qa.answer}</div>}
    </div>
  );
};

// STEP 4 · 短文练习
export const TabReading = ({ targetLang, getReadCount, onIncrementReadCount }) => {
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

  const sample = { id: 'sample', ...SAMPLES[targetLang] };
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
    if (!file) return;
    const body = await file.text();
    setDraftTitle(file.name.replace(/\.[^.]+$/, ''));
    setDraftBody(body.slice(0, 5000));
    setEditing(true);
    e.target.value = '';
  };

  const removeCurrent = () => {
    if (current.id === 'sample') return;
    updateTexts((list) => list.filter((t) => t.id !== current.id));
    setCurrentId('sample');
  };

  const genKana = async () => {
    setBusy('kana');
    const raw = await callAI(
      `给下面每个日语句子写出完整的平假名读音（片假名词保持片假名，标点保留），按顺序返回，数量必须是 ${sentences.length} 个：\n${sentences.map((s, i) => `${i + 1}. ${s}`).join('\n')}`,
      '你是日语老师，只输出 JSON。',
      { type: 'OBJECT', properties: { readings: { type: 'ARRAY', items: { type: 'STRING' } } } }
    );
    const data = parseJson(raw);
    if (data?.readings?.length === sentences.length) {
      updateTexts((list) => list.map((t) => (t.id === current.id ? { ...t, kana: data.readings } : t)));
    } else {
      alert('没有拿到完整的读音，请检查右上角 API 设置后再试。');
    }
    setBusy('');
  };

  const genQuestions = async () => {
    setBusy('qa');
    const raw = await callAI(
      `根据下面的${langConfig.name}短文，出 5 个简单的理解问题，问题和参考答案都用${langConfig.name}，句子要短，适合初学者；再给每个问题一个中文翻译。${
        targetLang === 'ja' ? '另外给每个问题写出平假名读音 qKana。' : ''
      }\n\n${current.body}`,
      `你是${langConfig.name}老师，学生是零基础的中文母语者。`,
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
    else alert('没有拿到问题，请检查右上角 API 设置后再试。');
    setBusy('');
  };

  const playlist = sentences.map((s, i) => ({
    id: `reading-${i}`,
    type: 'sentence',
    text: s,
    speechLang: langConfig.speechLang
  }));

  useEffect(() => {
    if (!player.isPlaying || !player.currentItem) return;
    const el = document.getElementById(player.currentItem.id);
    if (el) scrollIntoViewComfortably(el);
  }, [player.currentItem, player.isPlaying]);

  const kanaFor = (i) => (targetLang === 'ja' ? current.kana?.[i] : undefined);

  return (
    <div className="space-y-3">
      <div className="bg-gradient-to-r from-violet-50 via-fuchsia-50 to-pink-50 border border-violet-200/80 rounded-2xl p-3 space-y-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="px-2 py-0.5 rounded-md bg-violet-600 text-white text-[10.5px] font-extrabold">STEP 4 · 短文练习</span>
          <h2 className="text-sm font-black text-slate-900">
            {langConfig.flag} 贴一篇{langConfig.name}短文，跟读、录音、回答问题
          </h2>
        </div>
        <p className="text-[11px] text-slate-600">
          短文的朗读用的是设备自带的合成声音（任意文字都没有现成的真人录音）。录音纠音和一问一答需要在右上角填 API Key：录音先由浏览器的语音识别转成文字，再把文字发给你设置的 AI 服务。
          短文只保存在这台设备的浏览器里。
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
          <Plus className="w-3.5 h-3.5" /> 新短文
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border border-slate-200 text-slate-600 bg-white"
        >
          <Upload className="w-3.5 h-3.5" /> 上传 .txt
        </button>
        <input ref={fileRef} type="file" accept=".txt,text/plain" className="hidden" onChange={onFile} />
        {current.id !== 'sample' && !editing && (
          <button type="button" onClick={removeCurrent} className="ml-auto p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50" title="删除这篇">
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {editing ? (
        <div className="bg-white border border-violet-200 rounded-xl p-3 space-y-2">
          <input
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            placeholder="标题（可不填）"
            className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm"
          />
          <textarea
            value={draftBody}
            onChange={(e) => setDraftBody(e.target.value)}
            placeholder={`把${langConfig.name}短文粘贴到这里（建议 3–15 句）`}
            rows={7}
            className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setEditing(false)} className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-500">
              取消
            </button>
            <button type="button" onClick={saveDraft} disabled={!draftBody.trim()} className="px-3 py-1.5 rounded-lg bg-violet-600 text-white text-xs font-bold disabled:opacity-40">
              保存并开始练习
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl border border-stone-200/80">
              {MODES.map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMode(id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${mode === id ? 'bg-white text-violet-700 shadow-2xs' : 'text-stone-600'}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              {targetLang === 'ja' && current.id !== 'sample' && !current.kana && (
                <button
                  type="button"
                  onClick={genKana}
                  disabled={!!busy}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold"
                >
                  {busy === 'kana' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  AI 生成假名和罗马音
                </button>
              )}
              {mode === 'shadow' &&
                [
                  ['listen', Headphones, '🎧 连读'],
                  ['shadow', Mic, '🗣️ 跟读留白']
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
                      <span>{active ? (player.isPaused ? '▶ 继续' : '⏸ 暂停') : label}</span>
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
                      <button type="button" onClick={() => speakText(s, 0.95, 1.0, null, langConfig.speechLang)} className="text-left flex-1 min-w-0">
                        <ReadingText text={s} lang={targetLang} kana={kanaFor(i)} size="md" />
                      </button>
                      <div className="flex items-center gap-1 shrink-0">
                        <button type="button" onClick={() => speakText(s, 0.95, 1.0, null, langConfig.speechLang)} className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => speakText(s, 0.6, 1.0, null, langConfig.speechLang)}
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
                            <Mic className="w-3.5 h-3.5" /> 录音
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
                  <p className="text-xs text-slate-600">AI 会根据这篇短文出 5 个简单问题，你用{langConfig.name}说或写出答案，AI 来判断对不对。</p>
                  <button
                    type="button"
                    onClick={genQuestions}
                    disabled={!!busy}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-black disabled:opacity-40"
                  >
                    {busy === 'qa' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    出题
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
          title={`短文 · ${current.title}`}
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
