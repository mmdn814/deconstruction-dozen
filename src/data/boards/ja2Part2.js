// 把 ja2Themes.js 的主题数据做成棋盘格：每个主题格 = 词表 + 生活句子 + 阶梯课；每个大关最后一格是单词检查站。
import { LADDER_LESSONS, getLadderAudio } from '../ladder/index.js';
import { alignRuby } from '../../lib/furigana.js';
import { skeletonSlug } from '../../lib/skeletonAudio.js';
import { PART2_CHAPTERS } from './ja2Themes.js';
import { CONJUGATORS } from '../../lib/conjugators.js';
import { caseTable, CASE_INTRO } from '../../lib/deCase.js';

const L = (zh, en, es) => ({ zh, en, es });
/** 主题格句子的录音地址（scripts/hidden-audio.py 录） */
export const lineAudio = (text, lang = 'ja') => `/audio/lines/${lang}/${skeletonSlug(text)}.mp3`;
// 句子在页面上的写法：日语按读音标振假名，英语原样
const lineText = (l, lang) => (lang === 'ja' ? alignRuby(l.ja, l.kana) : l[lang]);

// 西语动词格的变位讲解：词尾规则 + 本格一个动词的六个人称（现在时 → 过去时）
const conjCard = (spec, lang) => {
  const C = CONJUGATORS[lang];
  const tb = C.conjTable(spec.words);
  return {
    obj: 'conj',
    title: { zh: `动词变位：${tb.verb}` },
    body: { zh: C.CONJ_INTRO },
    sentences: tb.rows.map((r) => ({ ja: r.text, g: { zh: r.zh }, audio: lineAudio(r.say, lang) }))
  };
};

// 德语名词格的讲解：四个格的冠词变化 + 本格一个名词的变化表
const caseCard = (spec) => {
  const tb = caseTable(spec.caseNouns);
  return {
    obj: 'case',
    title: { zh: `名词的格：${tb.noun}` },
    body: { zh: CASE_INTRO },
    sentences: tb.rows.map((r) => ({ ja: r.text, g: { zh: r.zh }, audio: lineAudio(r.say, 'de') }))
  };
};

const themeSquare = (spec, lang = 'ja') => {
  const lessons = spec.ladder.map((id) => LADDER_LESSONS.find((l) => l.id === id));
  const conj = !!CONJUGATORS[lang] && spec.conj && spec.words.some(CONJUGATORS[lang].canConjugate);
  const cases = lang === 'de' && spec.caseNouns?.length >= 4;
  return {
    type: 'sentences',
    title: spec.title,
    ladder: spec.ladder,
    perObjective: 4,
    groups: { words: spec.words.map((w) => ({ w })) },
    lines: spec.lines.map((l) => ({ ...l, audio: lineAudio(l[lang], lang) })),
    ...(cases ? { caseNouns: spec.caseNouns } : {}),
    objectives: [
      { id: 'words', text: L(`听懂、读懂这一格的 ${spec.words.length} 个新词`, `Hear and read the ${spec.words.length} new words of this square`, `Oír y leer las ${spec.words.length} palabras nuevas de esta casilla`) },
      { id: 'lines', text: L('听懂、看懂 6 个用到这些词的生活句子', 'Understand 6 everyday sentences that use these words', 'Entender 6 frases cotidianas con estas palabras') },
      ...(conj ? [{ id: 'conj', text: { zh: `会给本格的动词变位：现在时和${lang === 'de' ? '完成时' : '过去时'}，${CONJUGATORS[lang].PERSONS.length === 4 ? '四种' : '六个'}人称` } }] : []),
      ...(cases ? [{ id: 'case', text: { zh: '会把本格的名词变成四个格（第一、四、三、二格），配上定冠词和不定冠词' } }] : []),
      ...lessons.map((l) => ({ id: l.id, text: L(`听懂、看懂「${l.title.zh}」的 10 句常用句子`, `Understand the 10 everyday sentences of "${l.title.en}"`, `Entender las 10 frases cotidianas de «${l.title.es || l.title.en}»`) }))
    ],
    cards: [
      {
        obj: 'words',
        title: L('本格新词', 'New words', 'Palabras nuevas'),
        body: L('点一下听读音、看意思。这些词学完都会进入每日复习，不用一次全记住。', 'Tap to hear each word and see its meaning. All of them go into your daily review, so you do not need to remember them all at once.', 'Toca para oír cada palabra y ver su significado. Todas pasan al repaso diario, así que no hace falta recordarlas de una vez.')
      },
      {
        obj: 'lines',
        title: L('用这些词的生活句子', 'Everyday sentences with these words', 'Frases cotidianas con estas palabras'),
        body: L('句型都是第一部分学过的，只是换上了新词。点一下句子听录音。', 'The patterns are all from Part 1, with the new words swapped in. Tap a sentence to hear it.', 'Las estructuras son todas de la parte 1, con las palabras nuevas. Toca una frase para oírla.'),
        sentences: spec.lines.map((l) => ({ ja: lineText(l, lang), g: lang === 'ja' ? L(l.zh, l.en, l.es) : { zh: l.zh }, audio: lineAudio(l[lang], lang) }))
      },
      ...(conj ? [conjCard(spec, lang)] : []),
      ...(cases ? [caseCard(spec)] : []),
      ...lessons.map((l) => ({
        obj: l.id,
        title: L(`常用句子：${l.title.zh}`, `Everyday sentences: ${l.title.en}`, `Frases cotidianas: ${l.title.es || l.title.en}`),
        body: L('点一下句子听录音，看懂意思就行。', 'Tap a sentence to hear it; just understand the meaning.', 'Toca una frase para oírla; basta con entenderla.'),
        sentences: l.sentences.map((s) => ({ ja: lang === 'ja' ? alignRuby(s.ja, s.kana) : s[lang], g: lang === 'ja' ? L(s.zh, s.en, s.es) : { zh: s.zh }, audio: getLadderAudio(s.key, lang)?.url || null }))
      }))
    ]
  };
};

/** start：第二部分第一格的下标（从 0 数） */
export const buildPart2 = (start, chapters = PART2_CHAPTERS, lang = 'ja') => {
  const squares = [];
  const zones = [];
  chapters.forEach((ch) => {
    const from = start + squares.length;
    ch.squares.forEach((spec) => squares.push(themeSquare(spec, lang)));
    squares.push({
      type: 'checkpoint',
      scope: 'words',
      from,
      quizSize: 20,
      title: L(`🏁 检查站：${ch.name.zh.replace(/^\S+ /, '')}`, `🏁 Checkpoint: ${(ch.name.en || '').replace(/^\S+ /, '')}`, `🏁 Control: ${(ch.name.es || '').replace(/^\S+ /, '')}`),
      cards: [{ title: L('单词检查站', 'Word checkpoint', 'Control de palabras'), body: L('20 题，考这一关学过的词。', '20 questions on the words of this chapter.', '20 preguntas sobre las palabras de este capítulo.') }]
    });
    zones.push({ from: from + 1, to: start + squares.length, color: ch.color, name: ch.name });
  });
  return { squares, zones };
};
