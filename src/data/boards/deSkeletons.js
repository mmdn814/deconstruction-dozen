// 德语棋盘的骨架句：槽位换词，程序生成德语句子、色块、四种母语（中 / 英 / 日 / 西）的意思和考题。
// 处理 sein / geben / haben 和情态动词的变位、问句倒装（动词放句首）、表语形容词不变词尾、
// mein / meine 跟着名词的性变、给谁（与格）在前给什么（宾格）在后、两个代词时宾格在前（ihn mir）、
// 情态动词在第二位而原形放句末、nicht 的位置。
// 返回的句子放在 ja 字段（和其他骨架共用一套出题程序）。

const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const G = (zh, en, ja, es) => ({ zh, en, ja, es });
const sentence = (parts, q) => {
  const text = cap(parts.map((p) => p.t).join(' ')) + (q ? '?' : '.');
  const blocks = parts.map((p, i) => ({ r: p.r, m: (i === 0 ? cap(p.t) : p.t) + (i === parts.length - 1 ? (q ? '?' : '.') : ''), g: p.g }));
  return { text, ja: text, blocks };
};
const isQ = (form) => ['q', 'pastQ', 'negQ'].includes(form);
const end = (form) => (isQ(form) ? '?' : '.');
const esQ = (s, q) => (q ? `¿${s}?` : `${s}.`);
const NICHT = (q) => ({ r: 'aux', t: 'nicht', g: G('不（放在后面）', 'not (goes late)', '〜ない（後ろに置く）', 'no (va detrás)') });

// ---------- 人称 ----------
// en：英语的主格 / 宾格 / be 动词；es：西语的主语、ser、dar、间接宾语代词（me / te / se…）
export const PERSONEN = [
  { id: 'ich', s: 'ich', sein: 'bin', seinP: 'war', geben: 'gebe', haben: 'habe', dat: 'mir', acc: 'mich', kann: 'kann', will: 'will', muss: 'muss', werde: 'werde', zh: '我', ja: '私',
    en: { s: 'I', o: 'me', be: 'am', was: 'was', third: false },
    es: { s: 'yo', ser: 'soy', serP: 'era', dar: 'doy', darP: 'di', poder: 'puedo', querer: 'quiero', tener: 'tengo', ir: 'voy', cl: 'me' } },
  { id: 'du', s: 'du', sein: 'bist', seinP: 'warst', geben: 'gibst', haben: 'hast', dat: 'dir', acc: 'dich', kann: 'kannst', will: 'willst', muss: 'musst', werde: 'wirst', zh: '你', ja: 'あなた',
    en: { s: 'you', o: 'you', be: 'are', was: 'were', third: false },
    es: { s: 'tú', ser: 'eres', serP: 'eras', dar: 'das', darP: 'diste', poder: 'puedes', querer: 'quieres', tener: 'tienes', ir: 'vas', cl: 'te' } },
  { id: 'er', s: 'er', sein: 'ist', seinP: 'war', geben: 'gibt', haben: 'hat', dat: 'ihm', acc: 'ihn', kann: 'kann', will: 'will', muss: 'muss', werde: 'wird', zh: '他', ja: '彼',
    en: { s: 'he', o: 'him', be: 'is', was: 'was', third: true },
    es: { s: 'él', ser: 'es', serP: 'era', dar: 'da', darP: 'dio', poder: 'puede', querer: 'quiere', tener: 'tiene', ir: 'va', cl: 'se', a: 'a él' } },
  { id: 'sie', s: 'sie', sein: 'ist', seinP: 'war', geben: 'gibt', haben: 'hat', dat: 'ihr', acc: 'sie', kann: 'kann', will: 'will', muss: 'muss', werde: 'wird', f: true, zh: '她', ja: '彼女',
    en: { s: 'she', o: 'her', be: 'is', was: 'was', third: true },
    es: { s: 'ella', ser: 'es', serP: 'era', dar: 'da', darP: 'dio', poder: 'puede', querer: 'quiere', tener: 'tiene', ir: 'va', cl: 'se', a: 'a ella' } },
  { id: 'wir', s: 'wir', sein: 'sind', seinP: 'waren', geben: 'geben', haben: 'haben', dat: 'uns', acc: 'uns', kann: 'können', will: 'wollen', muss: 'müssen', werde: 'werden', pl: true, zh: '我们', ja: '私たち',
    en: { s: 'we', o: 'us', be: 'are', was: 'were', third: false },
    es: { s: 'nosotros', ser: 'somos', serP: 'éramos', dar: 'damos', darP: 'dimos', poder: 'podemos', querer: 'queremos', tener: 'tenemos', ir: 'vamos', cl: 'nos' } },
  { id: 'siePl', s: 'sie', sein: 'sind', seinP: 'waren', geben: 'geben', haben: 'haben', dat: 'ihnen', acc: 'sie', kann: 'können', will: 'wollen', muss: 'müssen', werde: 'werden', pl: true, zh: '他们', ja: '彼ら',
    label: G('他们（sie + 复数动词）', 'they (sie + plural verb)', '彼ら（sie + 複数の動詞）', 'ellos (sie + verbo en plural)'),
    en: { s: 'they', o: 'them', be: 'are', was: 'were', third: false },
    es: { s: 'ellos', ser: 'son', serP: 'eran', dar: 'dan', darP: 'dieron', poder: 'pueden', querer: 'quieren', tener: 'tienen', ir: 'van', cl: 'se', a: 'a ellos' } }
];
const subjG = (S) => G(S.zh, S.en.s, S.ja, S.es.s);
const otherP = (S, key) => PERSONEN.find((p) => p[key] !== S[key] && (S.pl ? !p.pl : p.pl)) || PERSONEN.find((p) => p[key] !== S[key]);

// ---------- 形容词：放在 sein 后面时不加词尾；es 是西语的 [阳, 阴, 阳复, 阴复]，ja 是い形容词的词干 ----------
const ADJ = {
  grossP: { de: 'groß', es: ['alto', 'alta', 'altos', 'altas'], zh: '高', en: 'tall', ja: '背が高' },
  kleinP: { de: 'klein', es: ['bajo', 'baja', 'bajos', 'bajas'], zh: '矮', en: 'short', ja: '背が低' },
  jung: { de: 'jung', es: ['joven', 'joven', 'jóvenes', 'jóvenes'], zh: '年轻', en: 'young', ja: '若' },
  nett: { de: 'nett', es: ['simpático', 'simpática', 'simpáticos', 'simpáticas'], zh: '亲切', en: 'nice', ja: '優し' },
  gross: { de: 'groß', es: ['grande', 'grande', 'grandes', 'grandes'], zh: '大', en: 'big', ja: '大き' },
  klein: { de: 'klein', es: ['pequeño', 'pequeña', 'pequeños', 'pequeñas'], zh: '小', en: 'small', ja: '小さ' },
  neu: { de: 'neu', es: ['nuevo', 'nueva', 'nuevos', 'nuevas'], zh: '新', en: 'new', ja: '新し' },
  rot: { de: 'rot', es: ['rojo', 'roja', 'rojos', 'rojas'], zh: '红', en: 'red', ja: '赤' },
  teuer: { de: 'teuer', es: ['caro', 'cara', 'caros', 'caras'], zh: '贵', en: 'expensive', ja: '高' }
};
const PEOPLE_ADJ = ['grossP', 'kleinP', 'jung', 'nett'];
const THING_ADJ = ['gross', 'klein', 'neu', 'rot', 'teuer'];
const agreeEs = (a, f, pl) => ADJ[a].es[(pl ? 2 : 0) + (f ? 1 : 0)];
const adjG = (a) => G(ADJ[a].zh, ADJ[a].en, `${ADJ[a].ja}い`, ADJ[a].es[0]);
const JA_END = { pos: 'いです', neg: 'くないです', past: 'かったです', pastNeg: 'くなかったです', q: 'いですか', pastQ: 'かったですか', negQ: 'くないですか' };

// esF：西语里这个东西是阴性（西语的意思要配阴阳性）；pron：回答时代替它的代词
const DINGE = [
  { id: 'apfel', s: 'der Apfel', pron: 'er', esF: true, zh: '苹果', ja: 'りんご', en: 'the apple', es: 'la manzana' },
  { id: 'auto', s: 'das Auto', pron: 'es', zh: '车', ja: '車', en: 'the car', es: 'el coche' },
  { id: 'buch', s: 'das Buch', pron: 'es', zh: '书', ja: '本', en: 'the book', es: 'el libro' },
  { id: 'haus', s: 'das Haus', pron: 'es', esF: true, zh: '房子', ja: '家', en: 'the house', es: 'la casa' }
];

// ---------- 骨架 1：A ist B（sein + 形容词） ----------
const S1_SUBJ = [
  ...PERSONEN.map((p) => ({ ...p, adj: PEOPLE_ADJ })),
  ...DINGE.map((x) => ({
    id: x.id, s: x.s, sein: 'ist', seinP: 'war', pron: x.pron, f: x.esF, zh: x.zh, ja: x.ja, adj: THING_ADJ,
    en: { s: x.en, be: 'is', was: 'was', third: true },
    es: { s: x.es, ser: 'es', serP: 'era' }
  }))
];
const isPast = (form) => ['past', 'pastNeg', 'pastQ'].includes(form);
const isNeg = (form) => ['neg', 'pastNeg', 'negQ'].includes(form);
const seinForm = (S, form) => (isPast(form) ? S.seinP : S.sein);
const wrongSein = (S, form) => (isPast(form) ? (S.pl ? 'war' : S.seinP === 'war' ? 'waren' : 'war') : S.pl ? 'ist' : S.sein === 'ist' ? 'sind' : 'ist');
const seinG = (form) =>
  ({
    pos: G('是', 'is / am / are', 'です', 'es'),
    neg: G('是', 'is', 'です', 'es'),
    past: G('（过去）是', 'was / were', '（過去）', 'era'),
    pastNeg: G('（过去）是', 'was / were', '（過去）', 'era'),
    q: G('是……吗？（动词放句首）', 'is…? (verb first)', '〜ですか（動詞が文頭）', '¿es…? (verbo primero)'),
    pastQ: G('（过去）是……吗？', 'was…?', '（過去）〜ですか', '¿era…?'),
    negQ: G('不是……吗？', "isn't…?", '〜ではないですか', '¿no es…?')
  })[form];
const compPart = (a, form) => {
  const neg = isNeg(form);
  const g = adjG(a);
  return { r: 'comp', t: `${neg ? 'nicht ' : ''}${ADJ[a].de}`, g: neg ? G(`不${g.zh}（nicht 放在形容词前）`, `not ${g.en}`, `${ADJ[a].ja}くない`, `no ${g.es}`) : g };
};
const enBe = (S, form) => {
  const { be, was } = S.en;
  return { pos: be, neg: be === 'am' ? 'am not' : `${be} not`, past: was, pastNeg: `${was} not`, q: be, pastQ: was, negQ: be === 'am' ? "aren't" : `${be}n't` }[form];
};
const esSer = (S, form) => ({ pos: S.es.ser, neg: `no ${S.es.ser}`, past: S.es.serP, pastNeg: `no ${S.es.serP}`, q: S.es.ser, pastQ: S.es.serP, negQ: `no ${S.es.ser}` })[form];
const adjMeaning = (S, a, form) => {
  const q = isQ(form);
  return {
    zh: { pos: `${S.zh}很${ADJ[a].zh}。`, neg: `${S.zh}不${ADJ[a].zh}。`, past: `${S.zh}以前很${ADJ[a].zh}。`, pastNeg: `${S.zh}以前不${ADJ[a].zh}。`, q: `${S.zh}${ADJ[a].zh}吗？`, pastQ: `${S.zh}以前${ADJ[a].zh}吗？`, negQ: `${S.zh}不${ADJ[a].zh}吗？` }[form],
    en: q ? `${cap(enBe(S, form))} ${S.en.s} ${ADJ[a].en}?` : `${cap(S.en.s)} ${enBe(S, form)} ${ADJ[a].en}.`,
    ja: `${S.ja}は${ADJ[a].ja}${JA_END[form]}${q ? '？' : '。'}`,
    es: esQ(cap(`${S.es.s} ${esSer(S, form)} ${agreeEs(a, S.f, S.pl)}`), q)
  };
};
const adjSentence = (c, form) => {
  const S = c.A;
  const a = c.B.id;
  const subj = { r: 'subj', t: S.s, g: subjG(S) };
  const be = { r: 'be', t: seinForm(S, form), g: seinG(form) };
  const parts = isQ(form) ? [be, subj, compPart(a, form)] : [subj, be, compPart(a, form)];
  const out = sentence(parts, isQ(form));
  out.meaning = adjMeaning(S, a, form);
  return out;
};
const comboS1 = (rng) => {
  const A = pick(S1_SUBJ, rng);
  return { A, B: { id: pick(A.adj, rng) } };
};
const adjSlot = (id) => ({ id, ...ADJ[id], es: ADJ[id].es[0] });
const S1 = {
  id: 'de1',
  pattern: 'A + sein (bin / ist / sind…) + B',
  slots: { A: S1_SUBJ, B: Object.keys(ADJ).map(adjSlot) },
  pronounSlot: 'A',
  pronounIds: PERSONEN.map((p) => p.id),
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'pastNeg'] },
  combo: comboS1,
  make: adjSentence,
  wrongs: (c, form) => {
    const S = c.A;
    const a = c.B.id;
    const comp = compPart(a, form).t;
    // 变位错、漏了 sein、把动词放到最后
    return [`${cap(S.s)} ${wrongSein(S, form)} ${comp}${end(form)}`, `${cap(S.s)} ${comp}${end(form)}`, `${cap(S.s)} ${comp} ${seinForm(S, form)}${end(form)}`];
  },
  tiles: (c, form) => {
    const S = c.A;
    const a = c.B.id;
    return { answer: [cap(S.s), seinForm(S, form), `${compPart(a, form).t}${end(form)}`], extra: [wrongSein(S, form)] };
  },
  expansions: [
    {
      add: G('加上「非常」：sehr 放在形容词前面', 'Add "very": sehr goes before the adjective', '「とても」を足す：sehr は形容詞の前', 'Añade «muy»: sehr va delante del adjetivo'),
      base: 'Sie ist nett.',
      good: 'Sie ist sehr nett.',
      bad: ['Sie ist nett sehr.', 'Sehr sie ist nett.'],
      meaning: G('她非常亲切。', 'She is very nice.', '彼女はとても優しいです。', 'Ella es muy simpática.')
    },
    {
      add: G('加上「也」：auch 放在动词后面', 'Add "too": auch goes after the verb', '「〜も」を足す：auch は動詞の後ろ', 'Añade «también»: auch va detrás del verbo'),
      base: 'Ich bin groß.',
      good: 'Ich bin auch groß.',
      bad: ['Ich auch bin groß.', 'Auch ich groß bin.'],
      meaning: G('我也个子高。', 'I am tall too.', '私も背が高いです。', 'Yo también soy alto.')
    },
    {
      add: G('描述名词：形容词放在名词前面，还要加词尾（das rote Auto）', 'Describe a noun: the adjective goes before it and takes an ending (das rote Auto)', '名詞を説明：形容詞は名詞の前で語尾がつく（das rote Auto）', 'Describir un sustantivo: el adjetivo va delante y lleva terminación (das rote Auto)'),
      base: 'Das Auto ist teuer.',
      good: 'Das rote Auto ist teuer.',
      bad: ['Das Auto rot ist teuer.', 'Das rot Auto ist teuer.'],
      meaning: G('那辆红色的车很贵。', 'The red car is expensive.', 'その赤い車は高いです。', 'El coche rojo es caro.')
    }
  ]
};

// ---------- 骨架 7：Ist A B?（问句和回答：动词放句首） ----------
const swapP = (S) => (S.id === 'ich' ? PERSONEN[1] : S.id === 'du' ? PERSONEN[0] : S);
const ansPron = (S) => (S.pron ? S.pron : swapP(S).s);
const ansSein = (S) => (S.pron ? 'ist' : swapP(S).sein);
const deAnswerOptions = (c, yes) => {
  const S = c.A;
  const a = ADJ[c.B.id].de;
  const p = ansPron(S);
  const v = ansSein(S);
  const wrongV = S.pron ? 'sind' : wrongSein(swapP(S), 'pos');
  const right = yes ? `Ja, ${p} ${v} ${a}.` : `Nein, ${p} ${v} nicht ${a}.`;
  const wrong = yes
    ? [`Ja, ${p} ${v} nicht ${a}.`, `Ja, ${p} ${wrongV} ${a}.`, `Ja, ${p} ${a} ${v}.`]
    : [`Nein, ${p} ${v} ${a}.`, `Nein, ${p} nicht ${v} ${a}.`, `Nein, ${p} ${wrongV} nicht ${a}.`];
  return { correct: right, wrong: [...new Set(wrong.filter((x) => x !== right))] };
};
const S7 = {
  id: 'de7',
  pattern: 'sein + A + B?',
  slots: S1.slots,
  pronounSlot: 'A',
  pronounIds: S1.pronounIds,
  answers: true,
  answerOptions: deAnswerOptions,
  forms: { A: ['q'], B: ['q', 'pastQ', 'negQ'] },
  combo: comboS1,
  make: adjSentence,
  wrongs: (c, form) => {
    const S = c.A;
    const a = c.B.id;
    const v = seinForm(S, form);
    const comp = compPart(a, form).t;
    // 变位错、动词没放到句首（放在最后）、主语和形容词顺序乱
    return [`${cap(wrongSein(S, form))} ${S.s} ${comp}?`, `${cap(S.s)} ${comp} ${v}?`, `${cap(v)} ${comp} ${S.s}?`];
  },
  tiles: (c, form) => {
    const S = c.A;
    const a = c.B.id;
    return { answer: [cap(seinForm(S, form)), S.s, `${compPart(a, form).t}?`], extra: [wrongSein(S, form)] };
  },
  expansions: [
    {
      add: G('加上「现在」：jetzt 放在主语后面', 'Add "now": jetzt goes after the subject', '「今」を足す：jetzt は主語の後ろ', 'Añade «ahora»: jetzt va detrás del sujeto'),
      base: 'Ist das Auto teuer?',
      good: 'Ist das Auto jetzt teuer?',
      bad: ['Jetzt das Auto ist teuer?', 'Ist das Auto teuer jetzt jetzt?'],
      meaning: G('那辆车现在贵吗？', 'Is the car expensive now?', 'その車は今高いですか？', '¿El coche es caro ahora?')
    },
    {
      add: G('加上「非常」：sehr 放在形容词前面', 'Add "very": sehr goes before the adjective', '「とても」を足す：sehr は形容詞の前', 'Añade «muy»: sehr va delante del adjetivo'),
      base: 'Bist du groß?',
      good: 'Bist du sehr groß?',
      bad: ['Bist du groß sehr?', 'Sehr bist du groß?'],
      meaning: G('你个子很高吗？', 'Are you very tall?', 'あなたはとても背が高いですか？', '¿Eres muy alto?')
    },
    {
      add: G('加上「也」：auch 放在主语后面', 'Add "too": auch goes after the subject', '「〜も」を足す：auch は主語の後ろ', 'Añade «también»: auch va detrás del sujeto'),
      base: 'Ist sie nett?',
      good: 'Ist sie auch nett?',
      bad: ['Auch ist sie nett?', 'Ist auch nett sie?'],
      meaning: G('她也很亲切吗？', 'Is she nice too?', '彼女も優しいですか？', '¿Ella también es simpática?')
    }
  ]
};

// ---------- 骨架 2：Das ist mein Buch / Das ist Johanns Buch ----------
const DEMOS = [
  { id: 'das', t: 'das', zh: '这', en: 'this', ja: 'これ', es: 'esto' },
  { id: 'es', t: 'es', zh: '它', en: 'it', ja: 'それ', es: '(eso)' }
];
// pre：[阳性 / 中性, 阴性]；人名加 -s 不变
const BESITZER = [
  { id: 'mein', pre: ['mein', 'meine'], wrong: 'ich', zh: '我的', en: 'my', ja: '私の', es: 'mi', esPre: ['mi', 'mi'] },
  { id: 'dein', pre: ['dein', 'deine'], wrong: 'du', zh: '你的', en: 'your', ja: 'あなたの', es: 'tu', esPre: ['tu', 'tu'] },
  { id: 'unser', pre: ['unser', 'unsere'], wrong: 'wir', zh: '我们的', en: 'our', ja: '私たちの', es: 'nuestro', esPre: ['nuestro', 'nuestra'] },
  { id: 'sein', pre: ['sein', 'seine'], wrong: 'er', zh: '他的', en: 'his', ja: '彼の', es: 'su (de él)', esPre: ['su', 'su'] },
  { id: 'ihr', pre: ['ihr', 'ihre'], wrong: 'sie', zh: '她的', en: 'her', ja: '彼女の', es: 'su (de ella)', esPre: ['su', 'su'] },
  { id: 'johann', pre: ['Johanns', 'Johanns'], name: 'Johann', wrong: 'Johann', zh: '约翰的', en: "Johann's", ja: 'ヨハンの', es: 'de Johann', esPost: 'de Johann' },
  { id: 'maria', pre: ['Marias', 'Marias'], name: 'Maria', wrong: 'Maria', zh: '玛丽亚的', en: "Maria's", ja: 'マリアの', es: 'de María', esPost: 'de María' }
];
// f：德语阴性（mein → meine）；esF：西语阴性
const SACHEN = [
  { id: 'buch', n: 'Buch', zh: '书', en: 'book', ja: '本', es: 'libro' },
  { id: 'auto', n: 'Auto', zh: '车', en: 'car', ja: '車', es: 'coche' },
  { id: 'handy', n: 'Handy', zh: '手机', en: 'phone', ja: '携帯電話', es: 'móvil' },
  { id: 'schluessel', n: 'Schlüssel', zh: '钥匙', en: 'key', ja: 'かぎ', es: 'llave', esF: true },
  { id: 'tisch', n: 'Tisch', zh: '桌子', en: 'table', ja: 'テーブル', es: 'mesa', esF: true },
  { id: 'tasche', n: 'Tasche', f: true, zh: '包', en: 'bag', ja: 'かばん', es: 'bolso' },
  { id: 'lampe', n: 'Lampe', f: true, zh: '灯', en: 'lamp', ja: 'ランプ', es: 'lámpara', esF: true }
];
const possNP = (B, C) => `${B.pre[C.f ? 1 : 0]} ${C.n}`;
const possNPes = (B, C) => (B.esPre ? `${B.esPre[C.esF ? 1 : 0]} ${C.es}` : `${C.esF ? 'la' : 'el'} ${C.es} ${B.esPost}`);
const possSentence = (c, form) => {
  const { A, B, C } = c;
  const q = form === 'q';
  const neg = form === 'neg';
  const subj = { r: 'subj', t: A.t, g: G(A.zh, A.en, A.ja, A.es) };
  const be = { r: 'be', t: neg ? 'ist nicht' : 'ist', g: neg ? G('不是（nicht 放在 ist 后面）', 'is not', 'ではない', 'no es') : q ? G('是……吗？（动词放句首）', 'is…? (verb first)', '〜ですか（動詞が文頭）', '¿es…?') : G('是', 'is', 'です', 'es') };
  const comp = {
    r: 'comp',
    t: possNP(B, C),
    g: G(`${B.zh}${C.zh}${B.name ? '（人名 + s，放在前面）' : C.f ? '（阴性名词：-e）' : ''}`, `${B.en} ${C.en}`, `${B.ja}${C.ja}`, possNPes(B, C))
  };
  const out = sentence(q ? [be, subj, comp] : [subj, be, comp], q);
  const esCore = `${A.id === 'das' ? 'esto ' : ''}${neg ? 'no es' : 'es'} ${possNPes(B, C)}`;
  out.meaning = {
    zh: { pos: `${A.zh}是${B.zh}${C.zh}。`, neg: `${A.zh}不是${B.zh}${C.zh}。`, q: `${A.zh}是${B.zh}${C.zh}吗？` }[form],
    en: { pos: `${cap(A.en)} is ${B.en} ${C.en}.`, neg: `${cap(A.en)} is not ${B.en} ${C.en}.`, q: `Is ${A.en} ${B.en} ${C.en}?` }[form],
    ja: { pos: `${A.ja}は${B.ja}${C.ja}です。`, neg: `${A.ja}は${B.ja}${C.ja}ではありません。`, q: `${A.ja}は${B.ja}${C.ja}ですか？` }[form],
    es: esQ(cap(esCore), q)
  };
  return out;
};
const S2 = {
  id: 'de2',
  pattern: 'Das ist + mein / Johanns + B',
  slots: { A: DEMOS, B: BESITZER, C: SACHEN },
  pronounSlot: 'B',
  forms: { A: ['pos'], B: ['pos', 'neg', 'q'] },
  combo: (rng) => ({ A: pick(DEMOS, rng), B: pick(BESITZER, rng), C: pick(SACHEN, rng) }),
  make: possSentence,
  wrongs: (c, form) => {
    const { A, B, C } = c;
    const q = form === 'q';
    const v = form === 'neg' ? 'ist nicht' : 'ist';
    const head = q ? `Ist ${A.t}` : `${cap(A.t)} ${v}`;
    const e = q ? '?' : '.';
    // 用主格代词 / 人名不加 s；阴阳性不对（或人名前加冠词）；顺序不对
    const badGender = B.name ? `der ${possNP(B, C)}` : `${B.pre[C.f ? 0 : 1]} ${C.n}`;
    return [`${head} ${B.wrong} ${C.n}${e}`, `${head} ${badGender}${e}`, `${head} ${C.n} ${B.pre[C.f ? 1 : 0]}${e}`];
  },
  tiles: (c, form) => {
    const { A, B, C } = c;
    const q = form === 'q';
    const v = form === 'neg' ? 'ist nicht' : 'ist';
    const e = q ? '?' : '.';
    const answer = q ? ['Ist', A.t, `${possNP(B, C)}${e}`] : [cap(A.t), v, `${possNP(B, C)}${e}`];
    const bad = B.name ? B.wrong : `${B.pre[C.f ? 0 : 1]} ${C.n}${e}`;
    return { answer, extra: [B.wrong, bad].filter((x, i, a) => a.indexOf(x) === i) };
  },
  expansions: [
    {
      add: G('加上形容词：neues 放在名词前面（中性加 -es）', 'Add an adjective: neues goes before the noun (-es for neuter)', '形容詞を足す：neues は名詞の前（中性は -es）', 'Añade un adjetivo: neues va delante (neutro: -es)'),
      base: 'Das ist mein Buch.',
      good: 'Das ist mein neues Buch.',
      bad: ['Das ist mein Buch neues.', 'Das ist neues mein Buch.'],
      meaning: G('这是我的新书。', 'This is my new book.', 'これは私の新しい本です。', 'Este es mi libro nuevo.')
    },
    {
      add: G('问「谁的？」：Wem gehört …?', 'Ask "whose?": Wem gehört …?', '「だれの？」と聞く：Wem gehört …?', 'Pregunta «¿de quién?»: Wem gehört …?'),
      base: 'Das ist Johanns Auto.',
      good: 'Wem gehört das Auto?',
      bad: ['Wem das Auto gehört?', 'Gehört wem das Auto?'],
      meaning: G('这辆车是谁的？', 'Whose car is it?', 'その車はだれのですか？', '¿De quién es el coche?')
    },
    {
      add: G('加上「也」：auch 放在 ist 后面', 'Add "too": auch goes after ist', '「〜も」を足す：auch は ist の後ろ', 'Añade «también»: auch va detrás de ist'),
      base: 'Das ist meine Tasche.',
      good: 'Das ist auch meine Tasche.',
      bad: ['Das auch ist meine Tasche.', 'Das ist meine auch Tasche.'],
      meaning: G('那也是我的包。', 'That is my bag too.', 'それも私のかばんです。', 'Ese también es mi bolso.')
    }
  ]
};

// ---------- 骨架 8：复数 Die Äpfel sind rot ----------
const DETS = [
  { id: 'die', t: 'die', sg: { m: 'der', n: 'das' }, zh: '', en: 'the', ja: 'その', es: ['los', 'las'], label: G('die（复数一律用 die）', 'die (plural is always die)', 'die（複数は必ず die）', 'die (el plural siempre es die)') },
  { id: 'diese', t: 'diese', sg: { m: 'dieser', n: 'dieses' }, zh: '这些', en: 'these', ja: 'この', es: ['estos', 'estas'], label: G('这些', 'these', 'これらの', 'estos') },
  { id: 'meine', t: 'meine', sg: { m: 'mein', n: 'mein' }, zh: '我的', en: 'my', ja: '私の', es: ['mis', 'mis'], label: G('我的', 'my', '私の', 'mis') }
];
const PLURALE = [
  { id: 'aepfel', n: 'Äpfel', sgN: 'Apfel', g: 'm', esF: true, zh: '苹果', en: 'apples', ja: 'りんご', es: 'manzanas' },
  { id: 'buecher', n: 'Bücher', sgN: 'Buch', g: 'n', zh: '书', en: 'books', ja: '本', es: 'libros' },
  { id: 'autos', n: 'Autos', sgN: 'Auto', g: 'n', zh: '车', en: 'cars', ja: '車', es: 'coches' },
  { id: 'haeuser', n: 'Häuser', sgN: 'Haus', g: 'n', esF: true, zh: '房子', en: 'houses', ja: '家', es: 'casas' }
];
const SIND = { pos: 'sind', neg: 'sind', past: 'waren', q: 'Sind' };
const IST = { pos: 'ist', neg: 'ist', past: 'war', q: 'Ist' };
const SON = { pos: 'son', neg: 'no son', past: 'eran', q: 'son' };
const pluralSentence = (c, form) => {
  const { D, N } = c;
  const a = c.B.id;
  const detEs = D.es[N.esF ? 1 : 0];
  const q = form === 'q';
  const subj = { r: 'subj', t: `${D.t} ${N.n}`, g: G(`${D.zh}${N.zh}`, `${D.en} ${N.en}`, `${D.ja}${N.ja}`, `${detEs} ${N.es}`) };
  const be = { r: 'be', t: SIND[form].toLowerCase(), g: { pos: G('是（复数 sind）', 'are', 'です（複数）', 'son'), neg: G('是', 'are', 'です', 'son'), past: G('（过去）是（waren）', 'were', '（過去）', 'eran'), q: G('是……吗？（动词放句首）', 'are…?', '〜ですか', '¿son…?') }[form] };
  const comp = compPart(a, form === 'neg' ? 'neg' : 'pos');
  const out = sentence(q ? [be, subj, comp] : [subj, be, comp], q);
  out.meaning = {
    zh: { pos: `${D.zh}${N.zh}都很${ADJ[a].zh}。`, neg: `${D.zh}${N.zh}都不${ADJ[a].zh}。`, past: `${D.zh}${N.zh}以前都很${ADJ[a].zh}。`, q: `${D.zh}${N.zh}都${ADJ[a].zh}吗？` }[form],
    en: { pos: `${cap(D.en)} ${N.en} are ${ADJ[a].en}.`, neg: `${cap(D.en)} ${N.en} are not ${ADJ[a].en}.`, past: `${cap(D.en)} ${N.en} were ${ADJ[a].en}.`, q: `Are ${D.en} ${N.en} ${ADJ[a].en}?` }[form],
    ja: `${D.ja}${N.ja}は${ADJ[a].ja}${JA_END[form]}${q ? '？' : '。'}`,
    es: esQ(cap(`${detEs} ${N.es} ${SON[form]} ${agreeEs(a, N.esF, true)}`), q)
  };
  return out;
};
const S8 = {
  id: 'de8',
  pattern: 'Die / Diese + Plural + sind + B',
  slots: { D: DETS, N: PLURALE, B: THING_ADJ.map(adjSlot) },
  pronounSlot: 'D',
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'q'] },
  combo: (rng) => ({ D: pick(DETS, rng), N: pick(PLURALE, rng), B: { id: pick(THING_ADJ, rng) } }),
  make: pluralSentence,
  wrongs: (c, form) => {
    const { D, N } = c;
    const comp = compPart(c.B.id, form === 'neg' ? 'neg' : 'pos').t;
    const q = form === 'q';
    const e = q ? '?' : '.';
    const say = (det, noun, verb) => (q ? `${verb} ${det} ${noun} ${comp}?` : `${cap(det)} ${noun} ${verb} ${comp}${e}`);
    // 动词用单数、名词用单数、冠词用单数
    return [say(D.t, N.n, q ? IST[form] : IST[form]), say(D.t, N.sgN, SIND[form]), say(D.sg[N.g], N.n, SIND[form])];
  },
  tiles: (c, form) => {
    const { D, N } = c;
    const comp = compPart(c.B.id, form === 'neg' ? 'neg' : 'pos').t;
    const q = form === 'q';
    const e = q ? '?' : '.';
    const answer = q ? [SIND[form], D.t, N.n, `${comp}?`] : [cap(D.t), N.n, SIND[form], `${comp}${e}`];
    return { answer, extra: [IST[form], N.sgN] };
  },
  expansions: [
    {
      add: G('加上「所有的」：alle 放在名词前面（不再用 die）', 'Add "all": alle goes before the noun (instead of die)', '「全部の」を足す：alle は名詞の前（die の代わり）', 'Añade «todos»: alle va delante (en lugar de die)'),
      base: 'Die Äpfel sind rot.',
      good: 'Alle Äpfel sind rot.',
      bad: ['Die alle Äpfel sind rot.', 'Die Äpfel sind alle rot alle.'],
      meaning: G('所有的苹果都是红的。', 'All the apples are red.', 'りんごは全部赤いです。', 'Todas las manzanas son rojas.')
    },
    {
      add: G('加上地点：auf dem Tisch 放在名词后面', 'Add a place: auf dem Tisch goes after the noun', '場所を足す：auf dem Tisch は名詞の後ろ', 'Añade un lugar: auf dem Tisch va detrás del sustantivo'),
      base: 'Die Bücher sind neu.',
      good: 'Die Bücher auf dem Tisch sind neu.',
      bad: ['Die auf dem Tisch Bücher sind neu.', 'Die Bücher sind auf neu dem Tisch.'],
      meaning: G('桌上的书是新的。', 'The books on the table are new.', 'テーブルの上の本は新しいです。', 'Los libros de la mesa son nuevos.')
    },
    {
      add: G('加上「非常」：sehr 放在形容词前面', 'Add "very": sehr goes before the adjective', '「とても」を足す：sehr は形容詞の前', 'Añade «muy»: sehr va delante del adjetivo'),
      base: 'Diese Autos sind teuer.',
      good: 'Diese Autos sind sehr teuer.',
      bad: ['Diese sehr Autos sind teuer.', 'Diese Autos sind teuer sehr.'],
      meaning: G('这些车非常贵。', 'These cars are very expensive.', 'この車はとても高いです。', 'Estos coches son muy caros.')
    }
  ]
};

// ---------- 骨架 3：Ich gebe Johann den Apfel（geben 的变位；给谁在前，给什么在后） ----------
const EMPFAENGER = [
  { id: 'johann', t: 'Johann', zh: '约翰', en: 'Johann', ja: 'ヨハン', es: 'a Johann' },
  { id: 'maria', t: 'Maria', zh: '玛丽亚', en: 'Maria', ja: 'マリア', es: 'a María' },
  { id: 'mutter', t: 'meiner Mutter', nom: 'meine Mutter', zh: '我妈妈', en: 'my mother', ja: '母', es: 'a mi madre' },
  { id: 'lehrer', t: 'dem Lehrer', nom: 'der Lehrer', zh: '老师', en: 'the teacher', ja: '先生', es: 'al profesor' }
];
// nom：主格（错误选项用）；dat：错用的与格
const GESCHENKE = [
  { id: 'apfel', t: 'den Apfel', nom: 'der Apfel', zh: '苹果', en: 'the apple', ja: 'りんご', es: 'la manzana' },
  { id: 'buch', t: 'das Buch', dat: 'dem Buch', zh: '书', en: 'the book', ja: '本', es: 'el libro' },
  { id: 'geld', t: 'das Geld', dat: 'dem Geld', zh: '钱', en: 'the money', ja: 'お金', es: 'el dinero' },
  { id: 'schluessel', t: 'den Schlüssel', nom: 'der Schlüssel', zh: '钥匙', en: 'the key', ja: 'かぎ', es: 'la llave' }
];
const gebenG = (form) => ({ pos: G('给', 'give(s)', 'あげる', 'da / doy'), neg: G('给', 'give(s)', 'あげる', 'da'), q: G('给……吗？（动词放句首）', 'give…? (verb first)', 'あげますか（動詞が文頭）', '¿da…?') })[form];
const enGive = (S, form) => ({ pos: S.en.third ? 'gives' : 'give', neg: `${S.en.third ? "doesn't" : "don't"} give`, past: 'gave' })[form];
const JA_GIVE = { pos: 'あげます。', neg: 'あげません。', past: 'あげました。', q: 'あげますか？' };
const recvG = (R) => G(`给${R.zh}（与格：给谁）`, `to ${R.en} (dative)`, `${R.ja}に（与格）`, R.es);
const objG = (T) => G(`${T.zh}（宾格）`, `${T.en} (accusative)`, `${T.ja}を（対格）`, T.es);
const PERFEKT_G = G('（完成时）haben 放第二位', '(perfect) haben in second place', '（完了）haben が 2 番目', '(perfecto) haben en 2.ª posición');
const PART_G = G('给了（过去分词放最后）', 'given (participle goes last)', 'あげた（過去分詞は最後）', 'dado (el participio al final)');
const giveSentence = (c, form) => {
  const { A: S, R, T } = c;
  const subj = { r: 'subj', t: S.s, g: subjG(S) };
  const recv = { r: 'recv', t: R.t, g: recvG(R) };
  const obj = { r: 'obj', t: T.t, g: objG(T) };
  let parts;
  if (form === 'past') parts = [subj, { r: 'aux', t: S.haben, g: PERFEKT_G }, recv, obj, { r: 'verb', t: 'gegeben', g: PART_G }];
  else if (form === 'q') parts = [{ r: 'verb', t: S.geben, g: gebenG('q') }, subj, recv, obj];
  else parts = [subj, { r: 'verb', t: S.geben, g: gebenG(form) }, recv, obj, ...(form === 'neg' ? [NICHT()] : [])];
  const out = sentence(parts, form === 'q');
  const es = S.es;
  const esVerb = { pos: es.dar, neg: `no le ${es.dar}`, past: es.darP, q: es.dar }[form];
  out.meaning = {
    zh: { pos: `${S.zh}给${R.zh}${T.zh}。`, neg: `${S.zh}不给${R.zh}${T.zh}。`, past: `${S.zh}给了${R.zh}${T.zh}。`, q: `${S.zh}给${R.zh}${T.zh}吗？` }[form],
    en: form === 'q' ? `${S.en.third ? 'Does' : 'Do'} ${S.en.s} give ${R.en} ${T.en}?` : `${cap(S.en.s)} ${enGive(S, form)} ${R.en} ${T.en}.`,
    ja: `${S.ja}は${R.ja}に${T.ja}を${JA_GIVE[form]}`,
    es: esQ(cap(`${es.s} ${form === 'neg' ? '' : 'le '}${esVerb} ${T.es} ${R.es}`), form === 'q')
  };
  return out;
};
const giveText = (S, R, T, form, { verb = S.geben, obj = T.t, recv = R.t } = {}) =>
  ({
    pos: `${cap(S.s)} ${verb} ${recv} ${obj}.`,
    neg: `${cap(S.s)} ${verb} ${recv} ${obj} nicht.`,
    past: `${cap(S.s)} ${S.haben} ${recv} ${obj} gegeben.`,
    q: `${cap(verb)} ${S.s} ${recv} ${obj}?`
  })[form];
const S3 = {
  id: 'de3',
  pattern: 'A + geben + wem (Dativ) + was (Akkusativ)',
  slots: { A: PERSONEN, R: EMPFAENGER, T: GESCHENKE },
  pronounSlot: 'A',
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'q'] },
  combo: (rng) => ({ A: pick(PERSONEN, rng), R: pick(EMPFAENGER, rng), T: pick(GESCHENKE, rng) }),
  make: giveSentence,
  wrongs: (c, form) => {
    const { A: S, R, T } = c;
    const other = otherP(S, 'geben');
    const out = [];
    // 变位错（完成时：haben 变错）
    out.push(form === 'past' ? `${cap(S.s)} ${otherP(S, 'haben').haben} ${R.t} ${T.t} gegeben.` : giveText(S, R, T, form, { verb: other.geben }));
    // 格用错：宾语用主格 / 与格，或者「给谁」用主格
    if (R.nom) out.push(giveText(S, R, T, form, { recv: R.nom }));
    else out.push(giveText(S, R, T, form, { obj: T.nom || T.dat }));
    // 位置错：否定 nicht 放在动词前 / 动词放到最后 / 过去分词没放最后
    if (form === 'neg') out.push(`${cap(S.s)} nicht ${S.geben} ${R.t} ${T.t}.`);
    else if (form === 'past') out.push(`${cap(S.s)} ${S.haben} gegeben ${R.t} ${T.t}.`);
    else if (form === 'q') out.push(`${cap(S.s)} ${R.t} ${T.t} ${S.geben}?`);
    else out.push(`${cap(S.s)} ${R.t} ${T.t} ${S.geben}.`);
    return out;
  },
  tiles: (c, form) => {
    const { A: S, R, T } = c;
    const e = form === 'q' ? '?' : '.';
    const answer =
      form === 'past'
        ? [cap(S.s), S.haben, R.t, T.t, `gegeben${e}`]
        : form === 'q'
          ? [cap(S.geben), S.s, R.t, `${T.t}${e}`]
          : form === 'neg'
            ? [cap(S.s), S.geben, R.t, T.t, `nicht${e}`]
            : [cap(S.s), S.geben, R.t, `${T.t}${e}`];
    return { answer, extra: [otherP(S, 'geben').geben, T.nom || T.dat] };
  },
  expansions: [
    {
      add: G('加上「每天早上」：jeden Morgen 放在动词后面', 'Add "every morning": jeden Morgen goes after the verb', '「毎朝」を足す：jeden Morgen は動詞の後ろ', 'Añade «cada mañana»: jeden Morgen va detrás del verbo'),
      base: 'Ich gebe Johann den Apfel.',
      good: 'Ich gebe Johann jeden Morgen den Apfel.',
      bad: ['Ich jeden Morgen gebe Johann den Apfel.', 'Ich gebe Johann den Apfel jeden Morgen jeden.'],
      meaning: G('我每天早上把苹果给约翰。', 'I give Johann the apple every morning.', '私は毎朝ヨハンにりんごをあげます。', 'Le doy la manzana a Johann cada mañana.')
    },
    {
      add: G('把时间放到句首：动词还是第二位，主语跑到动词后面', 'Put the time first: the verb stays second and the subject moves after it', '時間を文頭に：動詞は 2 番目のまま、主語は動詞の後ろへ', 'Pon el tiempo delante: el verbo sigue segundo y el sujeto va detrás'),
      base: 'Sie gibt Maria das Buch.',
      good: 'Heute gibt sie Maria das Buch.',
      bad: ['Heute sie gibt Maria das Buch.', 'Heute sie Maria das Buch gibt.'],
      meaning: G('今天她把书给玛丽亚。', 'Today she gives Maria the book.', '今日、彼女はマリアに本をあげます。', 'Hoy ella le da el libro a María.')
    },
    {
      add: G('加上形容词：roten 放在名词前面（den + 形容词 -en）', 'Add an adjective: roten goes before the noun (den + adjective -en)', '形容詞を足す：roten は名詞の前（den + 形容詞 -en）', 'Añade un adjetivo: roten va delante (den + adjetivo en -en)'),
      base: 'Wir geben dem Lehrer den Apfel.',
      good: 'Wir geben dem Lehrer den roten Apfel.',
      bad: ['Wir geben dem Lehrer den Apfel roten.', 'Wir geben dem Lehrer den rot Apfel.'],
      meaning: G('我们把红苹果给老师。', 'We give the teacher the red apple.', '私たちは先生に赤いりんごをあげます。', 'Le damos la manzana roja al profesor.')
    }
  ]
};

// ---------- 骨架 5：Er gibt ihn mir（两个代词：宾格在前，与格在后） ----------
const DINGE_PRON = [
  { id: 'apfel', cl: 'ihn', zh: '苹果', en: 'the apple', ja: 'りんご', es: 'la', g: '阳性 der Apfel → ihn', gEn: 'masculine der Apfel → ihn' },
  { id: 'schluessel', cl: 'ihn', zh: '钥匙', en: 'the key', ja: 'かぎ', es: 'la', g: '阳性 der Schlüssel → ihn', gEn: 'masculine der Schlüssel → ihn' },
  { id: 'buch', cl: 'es', zh: '书', en: 'the book', ja: '本', es: 'lo', g: '中性 das Buch → es', gEn: 'neuter das Buch → es' },
  { id: 'tasche', cl: 'sie', zh: '包', en: 'the bag', ja: 'かばん', es: 'lo', g: '阴性 die Tasche → sie', gEn: 'feminine die Tasche → sie' }
];
const okPair = (A, O) => A.id !== O.id && !((A.id === 'ich' && O.id === 'wir') || (A.id === 'wir' && O.id === 'ich'));
const wrongCl = (cl) => ({ ihn: 'es', es: 'ihn', sie: 'ihn' })[cl];
const proText = (S, O, T, form, { cl = T.cl, dat = O.dat, swap = false } = {}) => {
  const pair = swap ? `${dat} ${cl}` : `${cl} ${dat}`;
  return {
    pos: `${cap(S.s)} ${S.geben} ${pair}.`,
    neg: `${cap(S.s)} ${S.geben} ${pair} nicht.`,
    past: `${cap(S.s)} ${S.haben} ${pair} gegeben.`,
    q: `${cap(S.geben)} ${S.s} ${pair}?`
  }[form];
};
const proSentence = (c, form) => {
  const { A: S, O, T } = c;
  const subj = { r: 'subj', t: S.s, g: subjG(S) };
  const obj = { r: 'obj', t: T.cl, g: G(`它（${T.zh}；${T.g}）`, `it (${T.en}; ${T.gEn})`, `それを（${T.ja}）`, `${T.es} (acusativo)`) };
  const recv = { r: 'recv', t: O.dat, g: G(`给${O.zh}（与格，放在「它」后面）`, `to ${O.en.o} (dative, after "it")`, `${O.ja}に（与格、「それ」の後ろ）`, `a ${O.id === 'ich' ? 'mí' : O.es.s} (dativo)`) };
  let parts;
  if (form === 'past') parts = [subj, { r: 'aux', t: S.haben, g: PERFEKT_G }, obj, recv, { r: 'verb', t: 'gegeben', g: PART_G }];
  else if (form === 'q') parts = [{ r: 'verb', t: S.geben, g: gebenG('q') }, subj, obj, recv];
  else parts = [subj, { r: 'verb', t: S.geben, g: gebenG(form) }, obj, recv, ...(form === 'neg' ? [NICHT()] : [])];
  const out = sentence(parts, form === 'q');
  const it = `it (${T.en})`;
  const es = S.es;
  const esVerb = form === 'past' ? es.darP : es.dar;
  const esTail = O.es.a ? ` ${O.es.a}` : '';
  out.meaning = {
    zh: { pos: `${S.zh}把它（${T.zh}）给${O.zh}。`, neg: `${S.zh}不把它（${T.zh}）给${O.zh}。`, past: `${S.zh}把它（${T.zh}）给了${O.zh}。`, q: `${S.zh}把它（${T.zh}）给${O.zh}吗？` }[form],
    en: form === 'q' ? `${S.en.third ? 'Does' : 'Do'} ${S.en.s} give ${it} to ${O.en.o}?` : `${cap(S.en.s)} ${enGive(S, form)} ${it} to ${O.en.o}.`,
    ja: `${S.ja}は${O.ja}にそれ（${T.ja}）を${JA_GIVE[form]}`,
    es: esQ(cap(`${es.s} ${form === 'neg' ? 'no ' : ''}${O.es.cl} ${T.es} ${esVerb}${esTail}`), form === 'q')
  };
  return out;
};
const S5 = {
  id: 'de5',
  pattern: 'A + geben + ihn / es / sie + mir / dir / ihm…',
  slots: { A: PERSONEN, O: PERSONEN, T: DINGE_PRON },
  pronounSlot: 'O',
  allowSwap: (c, f) => okPair(c.A, f),
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'q'] },
  combo: (rng) => {
    const A = pick(PERSONEN, rng);
    return { A, O: pick(PERSONEN.filter((p) => okPair(A, p)), rng), T: pick(DINGE_PRON, rng) };
  },
  make: proSentence,
  wrongs: (c, form) => {
    const { A: S, O, T } = c;
    return [
      // 「给谁」用了宾格（mich 代替 mir）；wir / ihr 宾格与格同形时改成用错「它」
      O.acc !== O.dat ? proText(S, O, T, form, { dat: O.acc }) : proText(S, O, T, form, { cl: wrongCl(T.cl) === T.cl ? 'ihn' : wrongCl(T.cl), dat: O.dat === 'uns' ? 'unser' : O.dat }),
      // 两个代词顺序反了（mir ihn）
      proText(S, O, T, form, { swap: true }),
      // 「它」和东西的性不一致
      proText(S, O, T, form, { cl: wrongCl(T.cl) })
    ];
  },
  tiles: (c, form) => {
    const { A: S, O, T } = c;
    const e = form === 'q' ? '?' : '.';
    const answer =
      form === 'past'
        ? [cap(S.s), S.haben, T.cl, O.dat, `gegeben${e}`]
        : form === 'q'
          ? [cap(S.geben), S.s, T.cl, `${O.dat}${e}`]
          : form === 'neg'
            ? [cap(S.s), S.geben, T.cl, O.dat, `nicht${e}`]
            : [cap(S.s), S.geben, T.cl, `${O.dat}${e}`];
    return { answer, extra: [wrongCl(T.cl), O.acc !== O.dat ? O.acc : 'unser'] };
  },
  expansions: [
    {
      add: G('加上「马上」：sofort 放在代词后面', 'Add "right away": sofort goes after the pronouns', '「すぐに」を足す：sofort は代名詞の後ろ', 'Añade «enseguida»: sofort va detrás de los pronombres'),
      base: 'Er gibt ihn mir.',
      good: 'Er gibt ihn mir sofort.',
      bad: ['Er sofort gibt ihn mir.', 'Er gibt sofort mir ihn.'],
      meaning: G('他马上把它给我。', 'He gives it to me right away.', '彼はすぐにそれを私にくれます。', 'Él me lo da enseguida.')
    },
    {
      add: G('加上「明天」：用 wird … geben，geben 放最后', 'Add "tomorrow": use wird … geben, geben goes last', '「明日」を足す：wird … geben、geben は最後', 'Añade «mañana»: usa wird … geben, geben al final'),
      base: 'Sie gibt es ihm.',
      good: 'Sie wird es ihm morgen geben.',
      bad: ['Sie wird geben es ihm morgen.', 'Sie wird es ihm geben morgen morgen.'],
      meaning: G('她明天会把它给他。', 'She will give it to him tomorrow.', '彼女は明日それを彼にあげるつもりです。', 'Ella se lo va a dar a él mañana.')
    },
    {
      add: G('把「它」换成具体的东西：名词时「给谁」在前', 'Replace "it" with the thing: with a noun, "to whom" comes first', '「それ」を具体的な物に：名詞なら「だれに」が先', 'Cambia «lo» por la cosa: con un sustantivo, «a quién» va primero'),
      base: 'Sie geben ihn uns.',
      good: 'Sie geben uns den Schlüssel.',
      bad: ['Sie geben den Schlüssel ihn uns.', 'Sie geben ihn uns den Schlüssel.'],
      meaning: G('他们把钥匙给我们。', 'They give us the key.', '彼らは私たちにかぎをくれます。', 'Ellos nos dan la llave.')
    }
  ]
};

// ---------- 骨架 9：können / wollen / müssen / werden + 动词原形（原形放句末） ----------
const MODALE = [
  { id: 'koennen', key: 'kann', zh: '能', zhNeg: '不能', en: 'can', ja: 'pot', es: 'poder' },
  { id: 'wollen', key: 'will', zh: '想', zhNeg: '不想', en: 'want to', ja: 'tai', es: 'querer' },
  { id: 'muessen', key: 'muss', zh: '必须', zhNeg: '不必', en: 'have to', ja: 'must', es: 'tener que' },
  { id: 'werden', key: 'werde', zh: '将要', zhNeg: '不会', en: 'will', ja: 'plan', es: 'ir a' }
];
// o：中间的部分；v：原形；neg：加 nicht 以后的 [中间, 原形]；conj：错误选项里被变了位的形式
const VPS = [
  { id: 'essen', o: 'den Apfel', v: 'essen', neg: ['den Apfel', 'nicht essen'], conj: 'esse', oG: G('苹果', 'the apple', 'りんごを', 'la manzana'), zh: '吃苹果', en: 'eat the apple', es: 'comer la manzana', jaObj: 'りんごを', ja: { pot: '食べられ', must: '食べなければ', mustNeg: '食べなくても', tai: '食べた', plan: '食べる' } },
  { id: 'lesen', o: 'das Buch', v: 'lesen', neg: ['das Buch', 'nicht lesen'], conj: 'lese', oG: G('这本书', 'the book', 'その本を', 'el libro'), zh: '看这本书', en: 'read the book', es: 'leer el libro', jaObj: 'その本を', ja: { pot: '読め', must: '読まなければ', mustNeg: '読まなくても', tai: '読みた', plan: '読む' } },
  { id: 'gehen', o: 'nach Hause', v: 'gehen', neg: ['nicht nach Hause', 'gehen'], conj: 'gehe', oG: G('回家（nach Hause）', 'home', '家に', 'a casa'), zh: '回家', en: 'go home', es: 'ir a casa', jaObj: '家に', ja: { pot: '帰れ', must: '帰らなければ', mustNeg: '帰らなくても', tai: '帰りた', plan: '帰る' } },
  { id: 'kaufen', o: 'das Auto', v: 'kaufen', neg: ['das Auto', 'nicht kaufen'], conj: 'kaufe', oG: G('那辆车', 'the car', 'その車を', 'el coche'), zh: '买那辆车', en: 'buy the car', es: 'comprar el coche', jaObj: 'その車を', ja: { pot: '買え', must: '買わなければ', mustNeg: '買わなくても', tai: '買いた', plan: '買う' } },
  { id: 'geben', o: 'ihn ihm', v: 'geben', neg: ['ihn ihm', 'nicht geben'], conj: 'gebe', oG: G('它给他（ihn ihm）', 'it to him', '彼にそれを', 'se lo'), zh: '把它给他', en: 'give it to him', es: 'dárselo a él', jaObj: '彼にそれを', ja: { pot: 'あげられ', must: 'あげなければ', mustNeg: 'あげなくても', tai: 'あげた', plan: 'あげる' } }
];
const modalDe = (S, M) => S[M.key];
const modalEs = (S, M) => ({ koennen: S.es.poder, wollen: S.es.querer, muessen: `${S.es.tener} que`, werden: `${S.es.ir} a` })[M.id];
const enModal = (S, M, form) => {
  const en = S.en;
  if (M.id === 'wollen') return { pos: en.third ? 'wants to' : 'want to', neg: `${en.third ? "doesn't" : "don't"} want to` }[form];
  if (M.id === 'muessen') return { pos: en.third ? 'has to' : 'have to', neg: `${en.third ? "doesn't" : "don't"} have to` }[form];
  if (M.id === 'werden') return { pos: 'will', neg: "won't" }[form];
  return { pos: 'can', neg: "can't" }[form];
};
const enModalQ = (S, M, V) => {
  const en = S.en;
  if (M.id === 'wollen') return `${en.third ? 'Does' : 'Do'} ${en.s} want to ${V.en}?`;
  if (M.id === 'muessen') return `${en.third ? 'Does' : 'Do'} ${en.s} have to ${V.en}?`;
  if (M.id === 'werden') return `Will ${en.s} ${V.en}?`;
  return `Can ${en.s} ${V.en}?`;
};
const jaModal = (M, V, form) =>
  ({
    pot: { pos: `${V.ja.pot}ます`, neg: `${V.ja.pot}ません`, q: `${V.ja.pot}ますか` },
    tai: { pos: `${V.ja.tai}いです`, neg: `${V.ja.tai}くないです`, q: `${V.ja.tai}いですか` },
    must: { pos: `${V.ja.must}なりません`, neg: `${V.ja.mustNeg}いいです`, q: `${V.ja.must}なりませんか` },
    plan: { pos: `${V.ja.plan}つもりです`, neg: `${V.ja.plan}つもりはありません`, q: `${V.ja.plan}つもりですか` }
  })[M.ja][form];
const auxG = (S, M, form) =>
  G(
    `${form === 'neg' ? M.zhNeg : M.zh}（第二位）`,
    form === 'neg' ? enModal(S, M, 'neg') : M.en,
    { pot: '〜できる', tai: '〜たい', must: '〜なければならない', plan: '〜つもり' }[M.ja],
    `${form === 'neg' ? 'no ' : ''}${M.es}`
  );
const modalSentence = (c, form) => {
  const { A: S, M, V } = c;
  const q = form === 'q';
  const [o, v] = form === 'neg' ? V.neg : [V.o, V.v];
  const subj = { r: 'subj', t: S.s, g: subjG(S) };
  const aux = { r: 'aux', t: modalDe(S, M), g: auxG(S, M, form) };
  const mid = { r: 'obj', t: o, g: form === 'neg' && o.startsWith('nicht') ? G(`不 + ${V.oG.zh}`, `not + ${V.oG.en}`, V.oG.ja, `no + ${V.oG.es}`) : V.oG };
  const verb = { r: 'verb', t: v, g: G(`${form === 'neg' && v.startsWith('nicht') ? '不 + ' : ''}${V.zh}（原形放最后）`, `${V.en.split(' ')[0]} (infinitive last)`, `${V.ja.plan}（不定形は最後）`, `${V.es.split(' ')[0]} (infinitivo al final)`) };
  const out = sentence(q ? [aux, subj, mid, verb] : [subj, aux, mid, verb], q);
  out.meaning = {
    zh: { pos: `${S.zh}${M.zh}${V.zh}。`, neg: `${S.zh}${M.zhNeg}${V.zh}。`, q: `${S.zh}${M.zh}${V.zh}吗？` }[form],
    en: q ? enModalQ(S, M, V) : `${cap(S.en.s)} ${enModal(S, M, form)} ${V.en}.`,
    ja: `${S.ja}は${V.jaObj}${jaModal(M, V, form)}${q ? '？' : '。'}`,
    es: esQ(cap(`${S.es.s} ${form === 'neg' ? 'no ' : ''}${modalEs(S, M)} ${V.es}`), q)
  };
  return out;
};
const modalText = (S, M, V, form, { mod = modalDe(S, M), tail = null } = {}) => {
  const [o, v] = form === 'neg' ? V.neg : [V.o, V.v];
  const rest = tail || `${o} ${v}`;
  return form === 'q' ? `${cap(mod)} ${S.s} ${rest}?` : `${cap(S.s)} ${mod} ${rest}.`;
};
const otherModal = (S, M) => PERSONEN.find((p) => modalDe(p, M) !== modalDe(S, M) && !!p.pl !== !!S.pl) || PERSONEN.find((p) => modalDe(p, M) !== modalDe(S, M));
const S9 = {
  id: 'de9',
  pattern: 'A + können / wollen / müssen / werden + … + Infinitiv',
  slots: { A: PERSONEN, M: MODALE, V: VPS },
  pronounSlot: 'A',
  forms: { A: ['pos'], B: ['pos', 'neg', 'q'] },
  combo: (rng) => ({ A: pick(PERSONEN, rng), M: pick(MODALE, rng), V: pick(VPS, rng) }),
  make: modalSentence,
  wrongs: (c, form) => {
    const { A: S, M, V } = c;
    const [o, v] = form === 'neg' ? V.neg : [V.o, V.v];
    const conjV = v.replace(V.v, V.conj);
    return [
      // 后面的动词也变了位
      modalText(S, M, V, form, { tail: `${o} ${conjV}` }),
      // 情态动词变错人称
      modalText(S, M, V, form, { mod: modalDe(otherModal(S, M), M) }),
      // 原形没放到最后（像英语那样紧跟情态动词）
      modalText(S, M, V, form, { tail: `${v} ${o}` })
    ];
  },
  tiles: (c, form) => {
    const { A: S, M, V } = c;
    const [o, v] = form === 'neg' ? V.neg : [V.o, V.v];
    const e = form === 'q' ? '?' : '.';
    const answer = form === 'q' ? [cap(modalDe(S, M)), S.s, o, `${v}${e}`] : [cap(S.s), modalDe(S, M), o, `${v}${e}`];
    return { answer, extra: [modalDe(otherModal(S, M), M), v.replace(V.v, V.conj)] };
  },
  expansions: [
    {
      add: G('加上「现在」：jetzt 放在情态动词后面', 'Add "now": jetzt goes after the modal', '「今」を足す：jetzt は助動詞の後ろ', 'Añade «ahora»: jetzt va detrás del modal'),
      base: 'Ich muss nach Hause gehen.',
      good: 'Ich muss jetzt nach Hause gehen.',
      bad: ['Ich muss nach Hause gehen jetzt.', 'Ich jetzt muss nach Hause gehen.'],
      meaning: G('我现在必须回家。', 'I have to go home now.', '私は今、家に帰らなければなりません。', 'Tengo que ir a casa ahora.')
    },
    {
      add: G('加上原因：weil 从句里，动词放到最后', 'Add a reason: in a weil clause the verb goes last', '理由を足す：weil の文では動詞が最後', 'Añade una causa: en la oración con weil el verbo va al final'),
      base: 'Sie will den Apfel essen.',
      good: 'Sie will den Apfel essen, weil sie Hunger hat.',
      bad: ['Sie will den Apfel essen, weil sie hat Hunger.', 'Sie will essen den Apfel, weil sie Hunger hat.'],
      meaning: G('她想吃苹果，因为她饿了。', 'She wants to eat the apple because she is hungry.', '彼女はおなかがすいているので、りんごを食べたいです。', 'Ella quiere comer la manzana porque tiene hambre.')
    },
    {
      add: G('加上「今天」：heute 放在情态动词后面', 'Add "today": heute goes after the modal', '「今日」を足す：heute は助動詞の後ろ', 'Añade «hoy»: heute va detrás del modal'),
      base: 'Wir können das Auto nicht kaufen.',
      good: 'Wir können das Auto heute nicht kaufen.',
      bad: ['Wir können heute nicht das Auto kaufen heute.', 'Wir heute können das Auto nicht kaufen.'],
      meaning: G('我们今天买不了那辆车。', "We can't buy the car today.", '私たちは今日その車を買えません。', 'No podemos comprar el coche hoy.')
    }
  ]
};

export const DE_SKELETONS = { de1: S1, de7: S7, de2: S2, de8: S8, de3: S3, de5: S5, de9: S9 };
