// 审听页面：在网址后面加 #audit 打开（不在菜单里）。
// 把某种语言的发音模块和单词录音一条条播放，听的人标「没问题 / 有问题」，
// 最后把有问题的清单复制或下载下来，交给维护者逐个修（改写法、指定读法或换真人录音）。
// 进度存在浏览器里（localStorage），关掉页面再打开会接着听。
import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { zeroToOneDataByLang } from '../data/zeroToOne.js';
import { WORD_THEMES, parseWordFile } from '../data/wordThemes.js';
import { getWordAudioUrl, resolveAudioUrl, stopAllAudio } from '../lib/core.js';

const wordFiles = import.meta.glob('../data/words/*/*.txt', { query: '?raw', import: 'default', eager: true });

const LANGS = [
  { id: 'de', name: '德语', flag: '🇩🇪' },
  { id: 'es', name: '西班牙语', flag: '🇪🇸' },
  { id: 'pt', name: '葡萄牙语', flag: '🇧🇷' },
  { id: 'ja', name: '日语', flag: '🇯🇵' },
  { id: 'en', name: '英语', flag: '🇺🇸' }
];
const STORE = 'dd_audit_v1';
const LANG_STORE = 'dd_audit_lang_v1';
const PRON = 'pron';

const load = (k, d) => {
  try {
    const v = JSON.parse(localStorage.getItem(k));
    return v ?? d;
  } catch {
    return d;
  }
};
const save = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* 存不下就只在这次打开时有效 */
  }
};

// 一种语言要听的全部条目：先是发音模块（单音、例词、音组、最小对立词），再按主题的单词
const buildItems = (lang) => {
  const items = [];
  const seen = new Set();
  const add = (it) => {
    if (seen.has(it.key)) return;
    seen.add(it.key);
    items.push(it);
  };
  const z = zeroToOneDataByLang[lang] || {};
  (z.phoneticCategories || []).forEach((cat) =>
    cat.items.forEach((c, i) => {
      if (lang !== 'en') {
        add({
          key: `sound:${cat.id}_${i}`,
          sec: PRON,
          kind: '单音按钮',
          w: c.char,
          r: c.sound && c.sound !== c.char ? c.sound : '',
          cn: c.sub || '',
          url: resolveAudioUrl(`/audio/phonemes/${lang}/${cat.id}_${i}.mp3`),
          file: `phonemes/${lang}/${cat.id}_${i}.mp3`
        });
      }
    })
  );
  const word = (w, r, cn, kind, sec) => {
    if (!w) return;
    const url = getWordAudioUrl(w, lang, r);
    add({ key: `word:${w}|${r || ''}`, sec, kind, w, r: r && r !== w ? r : '', cn: cn || '', url, file: url ? decodeURIComponent(url.split('/audio/')[1] || '') : '' });
  };
  (z.phoneticCategories || []).forEach((cat) => cat.items.forEach((c) => word(c.sample, '', c.sampleCn, '例词', PRON)));
  (z.soundClusters || []).forEach((c) => c.words.forEach((x) => word(x.w, x.pron || '', x.cn, '音组', PRON)));
  (z.minimalPairs || []).forEach((p) => {
    word(p.w1, '', p.cn1, '最小对立词', PRON);
    word(p.w2, '', p.cn2, '最小对立词', PRON);
  });
  WORD_THEMES.forEach((t) => {
    const raw = wordFiles[`../data/words/${lang}/${t.id}.txt`];
    if (raw) parseWordFile(raw).forEach((x) => word(x.w, x.r, x.cn, t.name, t.id));
  });
  return items;
};

const sectionName = (sec) => (sec === PRON ? '发音模块' : (WORD_THEMES.find((t) => t.id === sec) || {}).name || sec);

export const AuditPage = () => {
  const [lang, setLang] = useState(() => {
    const fromHash = (location.hash.split('/')[1] || '').toLowerCase();
    return LANGS.some((l) => l.id === fromHash) ? fromHash : load(LANG_STORE, 'de');
  });
  const [marks, setMarks] = useState(() => load(STORE, {}));
  const [sec, setSec] = useState('all');
  const [onlyBad, setOnlyBad] = useState(false);
  const [idx, setIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);
  const [noAudio, setNoAudio] = useState(false);
  const audioRef = useRef(null);
  const jumpRef = useRef(null); // 从清单点进来时要跳到的条目

  const all = useMemo(() => buildItems(lang), [lang]);
  const mine = marks[lang] || {};
  const list = useMemo(
    () => all.filter((it) => (sec === 'all' || it.sec === sec) && (!onlyBad || mine[it.key]?.s === 'bad')),
    [all, sec, onlyBad, mine]
  );
  const safeIdx = Math.min(idx, Math.max(0, list.length - 1));
  const cur = list[safeIdx];
  const sections = useMemo(() => [...new Set(all.map((it) => it.sec))], [all]);
  const done = all.filter((it) => mine[it.key]).length;
  const bad = all.filter((it) => mine[it.key]?.s === 'bad');
  const secDone = list.filter((it) => mine[it.key]).length;

  useEffect(() => save(STORE, marks), [marks]);
  useEffect(() => {
    save(LANG_STORE, lang);
    history.replaceState(null, '', `#audit/${lang}`);
  }, [lang]);

  // 切换语言或分组时，从第一条没听过的开始
  useEffect(() => {
    if (jumpRef.current) {
      setIdx(Math.max(0, list.findIndex((it) => it.key === jumpRef.current)));
      jumpRef.current = null;
      return;
    }
    const first = list.findIndex((it) => !mine[it.key]);
    setIdx(first < 0 ? 0 : first);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, sec, onlyBad]);

  useEffect(() => setNote(cur ? mine[cur.key]?.note || '' : ''), [cur?.key]); // eslint-disable-line react-hooks/exhaustive-deps

  const play = useCallback(() => {
    if (!cur) return;
    stopAllAudio();
    if (audioRef.current) audioRef.current.pause();
    if (!cur.url) {
      setNoAudio(true);
      return;
    }
    setNoAudio(false);
    const a = new Audio(cur.url);
    audioRef.current = a;
    a.onerror = () => setNoAudio(true);
    a.play().catch(() => {});
  }, [cur]);

  useEffect(() => {
    if (autoPlay) play();
  }, [cur?.key, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const mark = (s) => {
    if (!cur) return;
    setMarks((m) => ({ ...m, [lang]: { ...(m[lang] || {}), [cur.key]: { s, ...(s === 'bad' && note.trim() ? { note: note.trim() } : {}) } } }));
    if (s === 'ok' || note.trim()) next();
  };
  const saveNote = () => {
    if (!cur || mine[cur.key]?.s !== 'bad') return;
    setMarks((m) => ({ ...m, [lang]: { ...(m[lang] || {}), [cur.key]: { s: 'bad', ...(note.trim() ? { note: note.trim() } : {}) } } }));
  };
  const clearMark = () => {
    if (!cur) return;
    setMarks((m) => {
      const l = { ...(m[lang] || {}) };
      delete l[cur.key];
      return { ...m, [lang]: l };
    });
  };
  const next = () => setIdx((i) => Math.min(i + 1, list.length - 1));
  const prev = () => setIdx((i) => Math.max(i - 1, 0));
  const nextUnheard = () => {
    const j = list.findIndex((it, i) => i > safeIdx && !mine[it.key]);
    const k = j >= 0 ? j : list.findIndex((it) => !mine[it.key]);
    if (k >= 0) setIdx(k);
  };

  // 键盘：空格重听，J 或 → 没问题，K 有问题，← 上一条
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
      if (e.key === ' ') {
        e.preventDefault();
        play();
      } else if (e.key === 'j' || e.key === 'ArrowRight') mark('ok');
      else if (e.key === 'k') mark('bad');
      else if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const langName = LANGS.find((l) => l.id === lang).name;
  const report = () =>
    [
      `审听结果 · ${langName}（${lang}） · ${new Date().toLocaleDateString('zh-CN')}`,
      `已听 ${done} / ${all.length} 条，有问题 ${bad.length} 条`,
      '',
      ...bad.map((it) => `[${sectionName(it.sec)} · ${it.kind}] ${it.w}${it.r ? `（${it.r}）` : ''}${it.cn ? ` ${it.cn}` : ''}${mine[it.key].note ? ` —— ${mine[it.key].note}` : ''} ｜ ${it.file || '无录音'}`)
    ].join('\n');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(report());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  const download = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([report()], { type: 'text/plain;charset=utf-8' }));
    a.download = `audit-${lang}.txt`;
    a.click();
  };

  const st = cur ? mine[cur.key]?.s : null;
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
        <header className="space-y-2">
          <h1 className="text-2xl font-black">录音审听</h1>
          <p className="text-sm text-slate-600">
            每条录音会自动播放。读得对就点「没问题」，读错了（发音、重音、读成别的词、有杂音）就点「有问题」，可以写一句哪里不对。听完把下面的清单发给 Claude 修。进度保存在这个浏览器里，可以分几次听完。
          </p>
          <div className="flex flex-wrap gap-2">
            {LANGS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLang(l.id)}
                className={`px-3 py-2 rounded-xl text-sm font-bold border ${lang === l.id ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-slate-200 hover:border-indigo-400'}`}
              >
                {l.flag} {l.name}
              </button>
            ))}
          </div>
        </header>

        <section className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <select value={sec} onChange={(e) => setSec(e.target.value)} className="border border-slate-300 rounded-lg px-2 py-2 text-base">
              <option value="all">全部（{all.length} 条）</option>
              {sections.map((s) => (
                <option key={s} value={s}>
                  {sectionName(s)}（{all.filter((it) => it.sec === s).length} 条）
                </option>
              ))}
            </select>
            <label className="flex items-center gap-1">
              <input type="checkbox" checked={onlyBad} onChange={(e) => setOnlyBad(e.target.checked)} /> 只看有问题的
            </label>
            <label className="flex items-center gap-1">
              <input type="checkbox" checked={autoPlay} onChange={(e) => setAutoPlay(e.target.checked)} /> 自动播放
            </label>
          </div>
          <div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500" style={{ width: `${list.length ? (secDone / list.length) * 100 : 0}%` }} />
            </div>
            <p className="text-xs text-slate-500 mt-1">
              这一组已听 {secDone} / {list.length}；{langName}一共已听 {done} / {all.length}，有问题 {bad.length} 条
            </p>
          </div>

          {cur ? (
            <div className="space-y-3">
              <div className="text-xs text-slate-500">
                第 {safeIdx + 1} / {list.length} 条 · {sectionName(cur.sec)} · {cur.kind}
                {st && <span className={`ml-2 font-bold ${st === 'ok' ? 'text-emerald-600' : 'text-rose-600'}`}>{st === 'ok' ? '✓ 已标没问题' : '✗ 已标有问题'}</span>}
              </div>
              <button type="button" onClick={play} className="w-full text-left rounded-2xl border-2 border-indigo-100 hover:border-indigo-400 p-5">
                <div className="text-3xl font-black break-words">{cur.w}</div>
                {cur.r && <div className="text-lg text-indigo-700 mt-1">{cur.r}</div>}
                {cur.cn && <div className="text-slate-500 mt-1">{cur.cn}</div>}
                <div className="text-xs text-slate-400 mt-2">{noAudio ? '⚠️ 这条没有录音' : '🔊 点这里或按空格重听'}</div>
              </button>
              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                onBlur={saveNote}
                placeholder="有问题的话，写一句哪里不对（可不写）"
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-base"
              />
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => mark('ok')} className="py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold">
                  ✓ 没问题
                </button>
                <button type="button" onClick={() => mark('bad')} className="py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold">
                  ✗ 有问题
                </button>
              </div>
              <div className="flex flex-wrap gap-2 text-sm">
                <button type="button" onClick={prev} className="px-3 py-2 rounded-lg border border-slate-300">← 上一条</button>
                <button type="button" onClick={next} className="px-3 py-2 rounded-lg border border-slate-300">下一条 →</button>
                <button type="button" onClick={nextUnheard} className="px-3 py-2 rounded-lg border border-slate-300">跳到没听的</button>
                {st && <button type="button" onClick={clearMark} className="px-3 py-2 rounded-lg border border-slate-300">撤销标记</button>}
              </div>
              <p className="text-xs text-slate-400">电脑上可以用键盘：空格重听，J 或 → 没问题，K 有问题，← 上一条。点「有问题」后写了备注会自动跳到下一条，没写就停在这条，可以补写或点「下一条」。</p>
            </div>
          ) : (
            <p className="text-slate-500">{onlyBad ? '没有标为有问题的条目。' : '这一组没有条目。'}</p>
          )}
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-black">有问题的清单（{bad.length} 条）</h2>
            <div className="flex gap-2">
              <button type="button" onClick={copy} disabled={!bad.length} className="px-3 py-2 rounded-lg bg-indigo-600 disabled:bg-slate-300 text-white text-sm font-bold">
                {copied ? '已复制' : '复制清单'}
              </button>
              <button type="button" onClick={download} disabled={!bad.length} className="px-3 py-2 rounded-lg border border-slate-300 disabled:text-slate-300 text-sm font-bold">
                下载 .txt
              </button>
            </div>
          </div>
          {bad.length ? (
            <ul className="text-sm divide-y divide-slate-100">
              {bad.map((it) => (
                <li key={it.key} className="py-1.5">
                  <button
                    type="button"
                    className="text-left hover:text-indigo-700"
                    onClick={() => {
                      if (sec === 'all' && !onlyBad) setIdx(list.indexOf(it));
                      else {
                        jumpRef.current = it.key;
                        setSec('all');
                        setOnlyBad(false);
                      }
                    }}
                  >
                    <b>{it.w}</b>
                    {it.r && `（${it.r}）`} <span className="text-slate-500">{it.cn}</span>
                    {mine[it.key].note && <span className="text-rose-600"> —— {mine[it.key].note}</span>}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-500">还没有标为有问题的条目。</p>
          )}
        </section>
      </div>
    </div>
  );
};

export default AuditPage;
