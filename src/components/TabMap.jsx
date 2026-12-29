import React, { useMemo, useEffect } from 'react';
import { useI18n } from '../i18n/index.js';
import { Headphones, Mic } from 'lucide-react';
import { say, SlowToggle, WholeLine, Poster, SubTitle, DataMap } from './mapKit.jsx';
import { MAP_EN } from '../data/langMapEn.js';
import { MAP_ES } from '../data/langMapEs.js';
import { MAP_PT } from '../data/langMapPt.js';
import { MAP_DE } from '../data/langMapDe.js';
import { LANGUAGE_CONFIG, KANA_AUDIO_MAP, IPA_AUDIO_MAP, getIpaAudioUrl, getWordAudioUrl, scrollIntoViewComfortably } from '../lib/core.js';
import { zeroToOneDataByLang } from '../data/zeroToOne.js';
import { useContinuousPlayer } from '../hooks/useContinuousPlayer.js';
import { ContinuousPlayerBar } from './ContinuousPlayerBar.jsx';
import * as JA_RAW from '../data/langMapJa.js';
import { applyOverlay, getPack, localizeData } from '../i18n/content.js';

const { toKatakana, ROLE_STYLE } = JA_RAW;

// 日语挂图的数据按学习者母语替换释义，通过 context 传给各张挂图
const MapCtx = React.createContext({ J: JA_RAW, t: (k) => k });
const useMap = () => React.useContext(MapCtx);

// 语言地图：五张「挂图」，只用来看、听、读。没有选项，没有跳转，点哪里读哪里。

// 把例句切成「词 + 后面跟着的助词」的小块，方便一块一块点读。
// reading 是用空格分好的假名；块数对得上时，就用假名来读，读音更准。
const splitChunks = (ja, reading) => {
  if (typeof Intl === 'undefined' || !Intl.Segmenter) return [{ text: ja, speak: ja }];
  const chunks = [];
  for (const { segment } of new Intl.Segmenter('ja', { granularity: 'word' }).segment(ja)) {
    const isPunct = /^[。、？！\s]+$/.test(segment);
    const startsNew = !isPunct && /[^\u3041-\u309f]/.test(segment);
    if (startsNew || chunks.length === 0) chunks.push({ text: segment });
    else chunks[chunks.length - 1].text += segment;
  }
  const kana = String(reading || '').replace(/[。、]/g, ' ').split(/\s+/).filter(Boolean);
  return chunks.map((c, i) => ({ text: c.text, speak: kana.length === chunks.length ? kana[i] : c.text.replace(/[。、？！]/g, '') }));
};

// 只给汉字部分标假名：食べる → 食(た)べる
const Ruby = ({ w, r }) => {
  if (!r || r === w) return <>{w}</>;
  let n = 0;
  while (n < w.length && n < r.length && w[w.length - 1 - n] === r[r.length - 1 - n]) n += 1;
  const head = w.slice(0, w.length - n);
  const tail = w.slice(w.length - n);
  if (!head) return <>{w}</>;
  return (
    <>
      <ruby>
        {head}
        <rt className="text-[0.55em] font-semibold text-slate-500">{r.slice(0, r.length - n)}</rt>
      </ruby>
      {tail}
    </>
  );
};

// --- 1. 五十音图 ---
const KanaCell = ({ cell, first, activeId = null }) => {
  if (!cell) return <div className="border-b border-r border-dashed border-emerald-200" />;
  const cellId = `map-kana-${cell.k}`;
  const isCurrentActive = activeId === cellId;
  return (
    <button
      id={cellId}
      type="button"
      onClick={() => say(cell.k, 0.8, 'ja')}
      className={`flex items-baseline justify-center gap-1 py-1 border-b border-r border-dashed border-emerald-200 transition-all active:bg-emerald-50 ${
        isCurrentActive ? 'bg-amber-100 ring-2 ring-amber-400 font-extrabold shadow-sm' : ''
      }`}
    >
      <span className={`text-2xl font-black leading-none ${first ? 'text-slate-900' : 'text-rose-600'}`}>{cell.k}</span>
      <span className="text-xs font-bold text-slate-400 leading-none">{toKatakana(cell.k)}</span>
      <span className="text-[11px] text-slate-600 leading-none">{cell.r}</span>
    </button>
  );
};

const KanaPoster = ({ activeId = null }) => {
  const { J, t } = useMap();
  return (
  <Poster title={t('map.ja.kanaTitle')} note={t('map.ja.kanaNote')}>
    {J.KANA_TABLES.map((table, ti) => (
      <React.Fragment key={table.id}>
        {ti > 0 && <SubTitle>{t('map.ja.dakuon')}</SubTitle>}
        <div className="grid grid-cols-5 border-t border-l border-dashed border-emerald-200">
          {table.rows.map((r, ri) => r.map((cell, ci) => <KanaCell key={`${ri}-${ci}`} cell={cell} first={ci === 0} activeId={activeId} />))}
        </div>
      </React.Fragment>
    ))}
    <SubTitle>{t('map.ja.yoonTitle')}</SubTitle>
    <div className="grid grid-cols-3 border-t border-l border-dashed border-emerald-200">
      {J.YOON_ROWS.flatMap((r) => [0, 2, 4].map((i) => ({ k: r[i], r: r[i + 1] }))).map((cell, i) => {
        const yoonId = `map-kana-${cell.k}`;
        const isCurrentActive = activeId === yoonId;
        return (
          <button
            key={cell.k}
            id={yoonId}
            type="button"
            onClick={() => say(cell.k, 0.8, 'ja')}
            className={`flex items-baseline justify-center gap-1.5 py-1 border-b border-r border-dashed border-emerald-200 transition-all active:bg-emerald-50 ${
              isCurrentActive ? 'bg-amber-100 ring-2 ring-amber-400 font-extrabold shadow-sm' : ''
            }`}
          >
            <span className={`text-lg font-black leading-none ${i % 3 === 0 ? 'text-slate-900' : 'text-rose-600'}`}>{cell.k}</span>
            <span className="text-[11px] text-slate-600 leading-none">{cell.r}</span>
          </button>
        );
      })}
    </div>
  </Poster>
  );
};

// --- 2. 句子成分 ---
const STAGES = [
  { ids: ['subj', 'obj', 'verb'], cnKey: 'map.ja.stage0' },
  { ids: ['subj', 'time', 'obj', 'verb'], cnKey: 'map.ja.stage1' },
  { ids: ['subj', 'time', 'place', 'obj', 'verb'], cnKey: 'map.ja.stage2' },
  { ids: ['subj', 'time', 'place', 'with', 'obj', 'verb'], cnKey: 'map.ja.stage3' },
  { ids: ['subj', 'time', 'place', 'with', 'mod', 'obj', 'verb'], cnKey: 'map.ja.stage4' }
];

const ROLE_TEXT = {
  主语: 'text-rose-600',
  时间: 'text-violet-600',
  地点: 'text-fuchsia-600',
  同伴: 'text-sky-600',
  修饰: 'text-cyan-600',
  宾语: 'text-amber-600',
  谓语: 'text-emerald-600'
};


const SentencePoster = ({ activeId = null }) => {
  const { J, t } = useMap();
  return (
  <Poster title={t('map.ja.sentTitle')} note={t('map.ja.sentNote')}>
    <div className="space-y-2.5">
      {STAGES.map((stage, si) => {
        const ladderId = `map-ladder-${si}`;
        const isCurrentActive = activeId === ladderId;
        const parts = stage.ids.map((id) => J.SENTENCE_PARTS.find((p) => p.id === id));
        const text = parts.map((p) => p.w + p.p).join('') + '。';
        return (
          <div
            key={si}
            id={ladderId}
            className={`rounded-xl p-1.5 transition-all ${
              isCurrentActive ? 'ring-2 ring-blue-500 bg-blue-50/70 shadow-sm' : ''
            }`}
          >
            <div className="flex flex-wrap items-end gap-x-1 gap-y-1">
              {parts.map((p) => (
                <React.Fragment key={p.id}>
                  <button type="button" onClick={() => say(p.r, 0.9, 'ja')} className="inline-flex flex-col items-center active:opacity-60">
                    <span className={`text-[10px] font-extrabold leading-none ${ROLE_TEXT[p.role]}`}>{t(`role.${p.role}`)}</span>
                    <span className="text-[9px] font-semibold text-slate-500 leading-none h-2.5 mt-0.5">{p.r !== p.w ? p.r : ''}</span>
                    <span className={`px-1 rounded text-[15px] font-black leading-snug ${ROLE_STYLE[p.role].replace(/border-\S+/, '')}`}>
                      {p.w}
                    </span>
                  </button>
                  {p.p && (
                    <button
                      type="button"
                      onClick={() => say(p.r + p.p, 0.9, 'ja')}
                      className="inline-flex flex-col items-center active:opacity-60"
                    >
                      <span className="text-[10px] font-bold leading-none text-slate-400">{t('map.ja.particle')}</span>
                      <span className="text-[9px] leading-none h-2.5 mt-0.5 text-slate-400">{t(`map.ja.pg.${p.p}`)}</span>
                      <span className="px-1 rounded border border-dashed border-slate-400 text-[15px] font-black text-slate-600 leading-snug">
                        {p.p}
                      </span>
                    </button>
                  )}
                </React.Fragment>
              ))}
              <span className="text-[15px] font-bold text-slate-500 leading-snug">。</span>
            </div>
            <WholeLine
              text={text}
              audioUrl={`/audio/map/ja/ladder_${si}.mp3`}
              langCode="ja"
              className="text-xs text-slate-700 mt-0.5"
            >
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-slate-800 text-white text-[10px] font-bold mr-1">
                {si + 1}
              </span>
              {t(stage.cnKey)}
            </WholeLine>
          </div>
        );
      })}
    </div>
    <div className="mt-2.5 pt-2 border-t border-dashed border-slate-300 text-xs text-slate-700 leading-relaxed">
      <strong>{t('map.ja.verbLast')}</strong> {t('map.ja.particleRule')}
    </div>
  </Poster>
  );
};

// --- 3. 时态 ---
const FORM_HEAD = ['text-cyan-600', 'text-yellow-600', 'text-emerald-600', 'text-rose-600', 'text-fuchsia-600'];
const FORM_BG = ['bg-cyan-100', 'bg-yellow-100', 'bg-emerald-100', 'bg-rose-100', 'bg-fuchsia-100'];

const verbCn = (verb, i) => {
  if (verb.glosses) return verb.glosses[i];
  if (i === 2 && verb.cn === '去') return '去了(人在那)';
  if (i === 2 && verb.cn === '来') return '已经来了';
  return [verb.cn, verb.cn, `正在${verb.cn}`, `${verb.cn}了`, `不${verb.cn}`][i];
};

const TensePoster = () => {
  const { J, t } = useMap();
  return (
  <Poster title={t('map.ja.tenseTitle')} note={t('map.ja.tenseNote')}>
    <div className="grid gap-y-1 text-center" style={{ gridTemplateColumns: '1fr 1.1fr 1.4fr 1fr 1.1fr' }}>
      {J.VERB_FORMS.map((f, i) => (
        <div key={f.id} className={`text-xs font-black pb-1 border-b-2 border-slate-800 ${FORM_HEAD[i]}`}>
          {f.name.replace(/ \/ (状态|state)$/, '')}
        </div>
      ))}
      {J.VERBS.map((verb) =>
        verb.forms.map((f, i) => (
          <button key={f.w} type="button" onClick={() => say(f.w)} className="active:opacity-60 pt-1">
            <div className={`inline-block px-0.5 rounded text-[12px] font-black leading-snug whitespace-nowrap ${FORM_BG[i]}`}>
              <Ruby w={f.w} r={f.r} />
            </div>
            <div className="text-[10.5px] text-slate-600 leading-tight">{verbCn(verb, i)}</div>
          </button>
        ))
      )}
    </div>

    <SubTitle>{t('map.ja.adjTitle')}</SubTitle>
    <div className="grid gap-y-1 text-center" style={{ gridTemplateColumns: '0.8fr 1.1fr 1fr 1.45fr' }}>
      {[t('map.ja.now'), t('map.ja.neg'), t('map.ja.past'), t('map.ja.pastNeg')].map((h, i) => (
        <div key={h} className={`text-[11px] font-black ${['text-cyan-600', 'text-fuchsia-600', 'text-rose-600', 'text-slate-500'][i]}`}>
          {h}
        </div>
      ))}
      {J.ADJ_GRIDS.map((g) =>
        g.cells.map((c, i) => (
          <button key={c[0]} type="button" onClick={() => say(c[0])} className="active:opacity-60 pt-1">
            <div
              className={`inline-block px-0.5 rounded text-[11.5px] font-black leading-snug whitespace-nowrap ${
                ['bg-cyan-100', 'bg-fuchsia-100', 'bg-rose-100', 'bg-slate-200'][i]
              }`}
            >
              <Ruby w={c[0]} r={c[1]} />
            </div>
            <div className="text-[10.5px] text-slate-600 leading-tight">{c[2]}</div>
          </button>
        ))
      )}
    </div>
  </Poster>
  );
};

// --- 4. 语法体系：人称、こそあど、疑问词 ---
const Word = ({ w, r, cn, tone }) => (
  <button type="button" onClick={() => say(r && r !== w ? r.split(' / ')[0] : w)} className="flex items-baseline gap-1.5 text-left active:opacity-60">
    <span className={`px-1 rounded text-sm font-black text-slate-900 ${tone}`}>
      <Ruby w={w} r={r ? r.split(' / ')[0] : ''} />
    </span>
    <span className="text-[11px] text-slate-600">{cn}</span>
  </button>
);

const TONES = ['bg-sky-100', 'bg-fuchsia-100', 'bg-emerald-100', 'bg-amber-100'];

const SystemPoster = () => {
  const { J, t } = useMap();
  return (
  <Poster title={t('map.ja.sysTitle')} note={t('map.ja.sysNote')}>
    <SubTitle>{t('map.ja.people')}</SubTitle>
    <div className="grid grid-cols-3 gap-x-2">
      {J.PRONOUNS.map((g) => (
        <div key={g.title} className="space-y-1">
          <div className="text-[10.5px] font-extrabold text-slate-400">{g.title}</div>
          {g.items.map((it, i) => (
            <Word key={it.w} w={it.w} r={it.r} cn={it.cn.replace(/（.*）|\s*\(.*\)$/, '')} tone={TONES[i % 4]} />
          ))}
        </div>
      ))}
    </div>

    <SubTitle>{t('map.ja.kosoado')}</SubTitle>
    <div className="grid gap-y-1 text-center" style={{ gridTemplateColumns: '2.6rem repeat(4, 1fr)' }}>
      <div />
      {[t('map.ja.nearMe'), t('map.ja.nearYou'), t('map.ja.farBoth'), t('map.ja.question')].map((h) => (
        <div key={h} className="text-[10.5px] font-extrabold text-slate-400">
          {h}
        </div>
      ))}
      {J.KOSOADO.rows.map((r) => (
        <React.Fragment key={r.name}>
          <div className="text-[10.5px] font-extrabold text-slate-400 self-center text-left">{r.name}</div>
          {r.cells.map((c, i) => (
            <button key={c.w} type="button" onClick={() => say(c.w)} className="active:opacity-60">
              <span className={`px-1 rounded text-sm font-black text-slate-900 ${TONES[i]}`}>{c.w}</span>
              <div className="text-[10.5px] text-slate-600 leading-tight">{c.cn}</div>
            </button>
          ))}
        </React.Fragment>
      ))}
    </div>

    <SubTitle>{t('map.ja.qWords')}</SubTitle>
    <div className="grid grid-cols-2 gap-x-3 gap-y-1">
      {J.QUESTION_WORDS.map((q, i) => (
        <Word key={q.w} w={q.w} r={q.r} cn={t('map.ja.ask', { w: q.cn.replace(/（.*）|\s*\(.*\)$/, '') })} tone={TONES[i % 4]} />
      ))}
    </div>
  </Poster>
  );
};

// --- 5. 助词 ---
const P_TONES = [
  'bg-emerald-100',
  'bg-amber-100',
  'bg-indigo-100',
  'bg-teal-100',
  'bg-rose-100',
  'bg-lime-100',
  'bg-sky-100',
  'bg-orange-100',
  'bg-yellow-100',
  'bg-violet-100',
  'bg-cyan-100',
  'bg-pink-100'
];

const ParticlePoster = () => {
  const { J, t } = useMap();
  return (
  <Poster title={t('map.ja.partTitle')} note={t('map.ja.partNote')} wide>
    <div className="lg:columns-2 lg:gap-3">
      {J.PARTICLES.map((item, pi) => {
        const rows = [[item.core, item.main], ...item.more];
        return (
          <div key={item.p} className="flex border-b border-slate-200 break-inside-avoid">
            <button
              type="button"
              onClick={() => say(item.p, 0.8)}
              className={`w-11 shrink-0 flex items-center justify-center text-lg font-black text-slate-900 ${P_TONES[pi % P_TONES.length]}`}
            >
              {item.p}
            </button>
            <div className="flex-1 min-w-0 divide-y divide-slate-100">
              {rows.map(([use, e], ri) => (
                <div key={use} className="grid grid-cols-[5.6rem_1fr] gap-x-2 px-2 py-1 items-center">
                  <span className={`text-[11px] leading-snug ${ri === 0 ? 'font-extrabold text-slate-900' : 'text-slate-500'}`}>{use}</span>
                  <span>
                    <span className="flex flex-wrap text-[13px] font-bold text-slate-900 leading-snug">
                      {splitChunks(e.ja, e.r).map((c, ci) => (
                        <button
                          key={ci}
                          type="button"
                          onClick={() => say(c.speak)}
                          className="rounded px-0.5 -mx-0.5 active:bg-amber-200 hover:bg-amber-100"
                        >
                          {c.text}
                        </button>
                      ))}
                    </span>
                    <WholeLine text={e.ja} className="text-[11px] text-slate-600 leading-snug">
                      {e.cn}
                    </WholeLine>
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  </Poster>
  );
};

export const TabMap = ({ targetLang, onNavigate }) => {
  const { t, native } = useI18n();
  const J = useMemo(() => applyOverlay({ ...JA_RAW }, getPack(native, 'langMap')?.ja), [native]);
  const esSpec = useMemo(() => applyOverlay(MAP_ES, getPack(native, 'langMap')?.es), [native]);
  const enSpec = useMemo(() => applyOverlay(MAP_EN, getPack(native, 'langMap')?.en), [native]);
  const ptSpec = useMemo(() => applyOverlay(MAP_PT, getPack(native, 'langMap')?.pt), [native]);
  const deSpec = useMemo(() => applyOverlay(MAP_DE, getPack(native, 'langMap')?.de), [native]);
  const zData = useMemo(() => localizeData(zeroToOneDataByLang, 'zeroToOne', native), [native]);
  const mapCtx = useMemo(() => ({ J, t }), [J, t]);
  const langConfig = LANGUAGE_CONFIG[targetLang] || LANGUAGE_CONFIG.en;
  const player = useContinuousPlayer();

  // 语言地图全景贯通播放列表：严格从头（第 1 张海报：五十音 / 发音表）开始依次连读，再进入长句阶梯
  const mapPlaylist = useMemo(() => {
    const list = [];

    // --- 1. 日语：严格从「五十音图（清音 46 + 浊音 25 + 拗音 33）」从头开始读 ---
    if (targetLang === 'ja') {
      // 1.1 清音 (46个) + 浊音/半浊音 (25个)
      J.KANA_TABLES.forEach((table) => {
        table.rows.forEach((r) => {
          r.forEach((cell) => {
            if (cell && cell.k) {
              list.push({
                id: `map-kana-${cell.k}`,
                text: cell.k,
                displayText: `${cell.k} (${toKatakana(cell.k)})`,
                subText: cell.r,
                cn: `${table.title} · ${cell.r}`,
                audioUrl: KANA_AUDIO_MAP[cell.k] || null,
                speechLang: 'ja-JP'
              });
            }
          });
        });
      });

      // 1.2 拗音 (33个)
      J.YOON_ROWS.forEach((r) => {
        [0, 2, 4].forEach((i) => {
          const k = r[i];
          const rom = r[i + 1];
          if (k) {
            list.push({
              id: `map-kana-${k}`,
              text: k,
              displayText: k,
              subText: rom,
              cn: t('map.ja.yoonItem', { r: rom }),
              audioUrl: KANA_AUDIO_MAP[k] || null,
              speechLang: 'ja-JP'
            });
          }
        });
      });

      // 1.3 一分钟看懂日语句子 (7 阶)
      STAGES.forEach((stage, si) => {
        const parts = stage.ids.map((id) => J.SENTENCE_PARTS.find((p) => p.id === id));
        const text = parts.map((p) => p.w + p.p).join('') + '。';
        list.push({
          id: `map-ladder-${si}`,
          text,
          displayText: text,
          cn: t('map.ladderItem', { n: si + 1, cn: t(stage.cnKey) }),
          audioUrl: `/audio/map/ja/ladder_${si}.mp3`,
          speechLang: 'ja-JP'
        });
      });

      return list;
    }

    // --- 2. 英语 / 西语：从第 1 张海报「发音表」从头开始读 ---
    const soundCats = (zData[targetLang] || {}).phoneticCategories || [];
    soundCats.forEach((cat) => {
      cat.items.forEach((it, itemIdx) => {
        const key = it.char.startsWith('/') ? it.char.split(' ')[0] : it.char;
        const cleanKey = it.char.replace(/\s*[\(（].*$/, '').replace(/\s*(清|浊).*$/, '').trim();
        const slashKey = `/${cleanKey.replace(/^\/+|\/+$/g, '')}/`;
        const enFile = targetLang === 'en' ? (IPA_AUDIO_MAP[it.char] || IPA_AUDIO_MAP[cleanKey] || IPA_AUDIO_MAP[slashKey]) : null;
        const audioUrl = targetLang === 'en'
          ? (enFile ? getIpaAudioUrl(enFile) : getWordAudioUrl(it.sample, 'en'))
          : `/audio/phonemes/${targetLang}/${cat.id}_${itemIdx}.mp3`;

        list.push({
          id: `map-sound-${targetLang}-${cat.id}-${itemIdx}`,
          text: it.sound || cleanKey,
          displayText: `${key} · ${t('zero.example', { w: it.sample })}`,
          subText: it.sub,
          cn: `${cat.name.split('(')[0].trim()} · ${it.sample} (${it.sampleCn || ''})`,
          audioUrl,
          speechLang: langConfig.speechLang
        });
      });
    });

    // 2.2 一分钟看懂句子 (5 阶)
    const spec = { es: esSpec, pt: ptSpec, de: deSpec }[targetLang] || enSpec;
    const ladderBlock = spec.posters.flatMap((p) => p.blocks).find((b) => b.t === 'ladder');
    if (ladderBlock) {
      ladderBlock.lines.forEach((line, li) => {
        const fullSentence = line.parts.map((p) => p[1]).join(' ');
        list.push({
          id: `map-ladder-${li}`,
          text: fullSentence,
          displayText: fullSentence,
          cn: t('map.ladderItem', { n: li + 1, cn: line.cn }),
          audioUrl: `/audio/map/${targetLang}/ladder_${li}.mp3`,
          speechLang: langConfig.speechLang
        });
      });
    }

    return list;
  }, [targetLang, langConfig.speechLang, J, esSpec, enSpec, ptSpec, deSpec, zData, t]);

  useEffect(() => {
    if (player.isPlaying && player.currentItem) {
      requestAnimationFrame(() => {
        const el = document.getElementById(player.currentItem.id);
        if (el) {
          scrollIntoViewComfortably(el);
        }
      });
    }
  }, [player.currentItem, player.isPlaying]);

  useEffect(() => {
    player.stop();
  }, [targetLang]);

  return (
    <div className="space-y-3">
      {/* Top Header & Continuous Play Toolbar */}
      <div className="bg-stone-50/80 border border-stone-200/90 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shadow-2xs">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-md bg-blue-600 text-white text-[10.5px] font-extrabold shadow-2xs">
              {t('map.badge')}
            </span>
            <h2 className="text-sm font-black text-stone-900">
              {langConfig.flag} {t(`lang.${targetLang}`)} · {t('map.heading')}
            </h2>
          </div>
          <p className="text-[11px] text-stone-500 mt-1">
            {t('map.intro')}
          </p>
        </div>

        {/* 两个直接连读模式按钮 + 龟速切换 */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => player.startOrToggle(mapPlaylist, 0, 'listen')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-black transition-all shadow-2xs ${
                player.isPlaying && player.mode === 'listen'
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200'
                  : 'bg-white hover:bg-blue-50 text-blue-700 border border-blue-200'
              }`}
              title={t('zero.listenTitle')}
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>
                {player.isPlaying && player.mode === 'listen'
                  ? (player.isPaused ? t('common.resume') : t('common.pause'))
                  : t('common.listen')}
              </span>
            </button>

            <button
              type="button"
              onClick={() => player.startOrToggle(mapPlaylist, 0, 'shadow')}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-black transition-all shadow-2xs ${
                player.isPlaying && player.mode === 'shadow'
                  ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-200'
                  : 'bg-white hover:bg-purple-50 text-purple-700 border border-purple-200'
              }`}
              title={t('zero.shadowTitle')}
            >
              <Mic className="w-3.5 h-3.5" />
              <span>
                {player.isPlaying && player.mode === 'shadow'
                  ? (player.isPaused ? t('common.resume') : t('common.pause'))
                  : t('common.shadowPlay')}
              </span>
            </button>
          </div>

          <SlowToggle />
        </div>
      </div>

      {/* Main Map Posters Grid */}
      {targetLang === 'en' && <DataMap spec={enSpec} activeId={player.currentItem?.id} />}
      {targetLang === 'es' && <DataMap spec={esSpec} activeId={player.currentItem?.id} />}
      {targetLang === 'pt' && <DataMap spec={ptSpec} activeId={player.currentItem?.id} />}
      {targetLang === 'de' && <DataMap spec={deSpec} activeId={player.currentItem?.id} />}
      {targetLang === 'ja' && (
        <MapCtx.Provider value={mapCtx}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">
          <KanaPoster activeId={player.currentItem?.id} />
          <div className="space-y-3">
            <SentencePoster activeId={player.currentItem?.id} />
            <TensePoster />
            <SystemPoster />
          </div>
          <ParticlePoster />
        </div>
        </MapCtx.Provider>
      )}

      {/* Floating Bottom Mini Player */}
      {onNavigate && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-3 space-y-2">
          <div className="text-sm font-black text-slate-900">{t('map.nextTitle')}</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {['zero', 'words', 'sentences', 'reading'].map((id) => [id, t(`nav.${id}`), t(`map.next.${id}`)]).map(([id, title, desc]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onNavigate(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white hover:bg-blue-50 border border-blue-200 rounded-xl p-2.5 text-left"
              >
                <div className="text-xs font-black text-blue-700">{title} →</div>
                <div className="text-[10.5px] text-slate-500 mt-0.5">{desc}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      <ContinuousPlayerBar
        player={player}
        title={t('map.barTitle', { lang: t(`lang.${targetLang}`) })}
        progressText={t('map.barProgress', { n: player.currentIndex + 1, total: mapPlaylist.length, item: player.currentItem?.displayText || '' })}
      />
    </div>
  );
};
