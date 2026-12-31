// 把 ja2Themes.js 的主题数据做成棋盘格：每个主题格 = 词表 + 生活句子 + 阶梯课；每个大关最后一格是单词检查站。
import { LADDER_LESSONS, getLadderAudio } from '../ladder/index.js';
import { alignRuby } from '../../lib/furigana.js';
import { skeletonSlug } from '../../lib/skeletonAudio.js';
import { PART2_CHAPTERS } from './ja2Themes.js';
import { conjugate, canConjugate, PERSONS } from '../../lib/esConjugate.js';

const L = (zh, en, es) => ({ zh, en, es });
/** 主题格句子的录音地址（scripts/hidden-audio.py 录） */
export const lineAudio = (text, lang = 'ja') => `/audio/lines/${lang}/${skeletonSlug(text)}.mp3`;
// 句子在页面上的写法：日语按读音标振假名，英语原样
const lineText = (l, lang) => (lang === 'ja' ? alignRuby(l.ja, l.kana) : l[lang]);

// 西语动词格的变位讲解：词尾规则 + 本格一个动词的六个人称（现在时 → 过去时）
// 例子动词：优先选本格里一个不规则的（现在时 yo 不是「原形去词尾 + o」），更能看出变化；没有就用第一个
const regularYo = (w) => String(w).replace(/\s*\(.*?\)/g, '').split(' ')[0].replace(/se$/, '').replace(/(ar|er|ir|ír)$/, 'o');
const conjCard = (spec) => {
  const verbs = spec.words.filter(canConjugate);
  const v = verbs.find((w) => !conjugate(w, 'pres', 0).replace(/^(no |me )/g, '').startsWith(regularYo(w))) || verbs[0];
  return {
    obj: 'conj',
    title: { zh: `动词变位：${v.replace(/\s*\(.*?\)/g, '')}` },
    body: {
      zh:
        '西语动词要按主语换词尾。规则动词：-ar 现在时是 -o / -as / -a / -amos / -áis / -an，过去时是 -é / -aste / -ó / -amos / -asteis / -aron；-er 和 -ir 现在时是 -o / -es / -e / -emos（-imos）/ -éis（-ís）/ -en，过去时是 -í / -iste / -ió / -imos / -isteis / -ieron。很多常用动词不规则（tener → tengo、hacer → hice），有的会变词根（pensar → pienso、pedir → pido）。带 se 的动词把 me / te / se / nos / os / se 放在前面。下面是本格这个动词的变位，箭头左边是现在时，右边是过去时；考试会考本格动词的变位。'
    },
    sentences: PERSONS.map((p, i) => ({ ja: `${p}：${conjugate(v, 'pres', i)} → ${conjugate(v, 'pret', i)}`, g: { zh: ['我', '你', '他 / 她 / 您', '我们', '你们', '他们 / 她们 / 您们'][i] } }))
  };
};

const themeSquare = (spec, lang = 'ja') => {
  const lessons = spec.ladder.map((id) => LADDER_LESSONS.find((l) => l.id === id));
  const conj = lang === 'es' && spec.conj && spec.words.some(canConjugate);
  return {
    type: 'sentences',
    title: spec.title,
    ladder: spec.ladder,
    perObjective: 4,
    groups: { words: spec.words.map((w) => ({ w })) },
    lines: spec.lines.map((l) => ({ ...l, audio: lineAudio(l[lang], lang) })),
    objectives: [
      { id: 'words', text: L(`听懂、读懂这一格的 ${spec.words.length} 个新词`, `Hear and read the ${spec.words.length} new words of this square`, `Oír y leer las ${spec.words.length} palabras nuevas de esta casilla`) },
      { id: 'lines', text: L('听懂、看懂 6 个用到这些词的生活句子', 'Understand 6 everyday sentences that use these words', 'Entender 6 frases cotidianas con estas palabras') },
      ...(conj ? [{ id: 'conj', text: { zh: '会给本格的动词变位：现在时和过去时，六个人称' } }] : []),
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
      ...(conj ? [conjCard(spec)] : []),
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
