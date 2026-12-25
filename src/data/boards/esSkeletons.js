// 西语棋盘的骨架句：槽位换词，程序生成西语句子、色块、学习者母语的意思（zh / en / ja）和考题。
// 处理西语的 ser 变位、阴阳性和单复数（形容词、este / esta、nuestro / nuestra）、dar 的变位、
// 以及代词前置（le 在 lo / la 前面变成 se：se la da）。英语意思处理 am / is / are 和 -s。
// 返回的句子放在 ja 字段（和其他骨架共用一套出题程序）。

const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];
const cap = (s) => (s ? s.replace(/^(¿?)(.)/, (m, q, c) => q + c.toUpperCase()) : s);
const G = (zh, en, ja) => ({ zh, en, ja });
const sentence = (parts, q) => {
  const words = parts.map((p) => p.t);
  const text = (q ? '¿' : '') + cap(words.join(' ')) + (q ? '?' : '.');
  const blocks = parts.map((p, i) => ({
    r: p.r,
    m: (i === 0 ? (q ? '¿' : '') + cap(p.t) : p.t) + (i === parts.length - 1 ? (q ? '?' : '.') : ''),
    g: p.g
  }));
  return { text, ja: text, blocks };
};
const enCap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

// ---------- 人称 ----------
// ser / serP（过去：era）/ dar / darP（过去：di）/ poder / querer / deber / irA；cl：间接宾语代词（给我、给你……）
export const PERSONAS = [
  { id: 'yo', s: 'yo', ser: 'soy', serP: 'era', dar: 'doy', darP: 'di', poder: 'puedo', querer: 'quiero', deber: 'debo', ir: 'voy', cl: 'me', zh: '我', ja: '私', en: { s: 'I', o: 'me', be: 'am', was: 'was', third: false } },
  { id: 'tu', s: 'tú', ser: 'eres', serP: 'eras', dar: 'das', darP: 'diste', poder: 'puedes', querer: 'quieres', deber: 'debes', ir: 'vas', cl: 'te', zh: '你', ja: 'あなた', en: { s: 'you', o: 'you', be: 'are', was: 'were', third: false } },
  { id: 'el', s: 'él', ser: 'es', serP: 'era', dar: 'da', darP: 'dio', poder: 'puede', querer: 'quiere', deber: 'debe', ir: 'va', cl: 'se', a: 'a él', zh: '他', ja: '彼', en: { s: 'he', o: 'him', be: 'is', was: 'was', third: true } },
  { id: 'ella', s: 'ella', ser: 'es', serP: 'era', dar: 'da', darP: 'dio', poder: 'puede', querer: 'quiere', deber: 'debe', ir: 'va', cl: 'se', a: 'a ella', f: true, zh: '她', ja: '彼女', en: { s: 'she', o: 'her', be: 'is', was: 'was', third: true } },
  { id: 'nosotros', s: 'nosotros', ser: 'somos', serP: 'éramos', dar: 'damos', darP: 'dimos', poder: 'podemos', querer: 'queremos', deber: 'debemos', ir: 'vamos', cl: 'nos', pl: true, zh: '我们', ja: '私たち', en: { s: 'we', o: 'us', be: 'are', was: 'were', third: false } },
  { id: 'ellos', s: 'ellos', ser: 'son', serP: 'eran', dar: 'dan', darP: 'dieron', poder: 'pueden', querer: 'quieren', deber: 'deben', ir: 'van', cl: 'se', a: 'a ellos', pl: true, zh: '他们', ja: '彼ら', en: { s: 'they', o: 'them', be: 'are', was: 'were', third: false } }
];
const subjG = (p) => G(p.zh, p.en.s, p.ja);

// ---------- 形容词 ----------
// es：[阳性, 阴性, 阳性复数, 阴性复数]；ja：い形容词的词干
const ADJ = {
  alto: { es: ['alto', 'alta', 'altos', 'altas'], zh: '高', en: 'tall', ja: '背が高', people: true },
  bajo: { es: ['bajo', 'baja', 'bajos', 'bajas'], zh: '矮', en: 'short', ja: '背が低', people: true },
  joven: { es: ['joven', 'joven', 'jóvenes', 'jóvenes'], zh: '年轻', en: 'young', ja: '若', people: true },
  simpatico: { es: ['simpático', 'simpática', 'simpáticos', 'simpáticas'], zh: '亲切', en: 'nice', ja: '優し', people: true },
  grande: { es: ['grande', 'grande', 'grandes', 'grandes'], zh: '大', en: 'big', ja: '大き' },
  pequeno: { es: ['pequeño', 'pequeña', 'pequeños', 'pequeñas'], zh: '小', en: 'small', ja: '小さ' },
  nuevo: { es: ['nuevo', 'nueva', 'nuevos', 'nuevas'], zh: '新', en: 'new', ja: '新し' },
  rojo: { es: ['rojo', 'roja', 'rojos', 'rojas'], zh: '红', en: 'red', ja: '赤' },
  caro: { es: ['caro', 'cara', 'caros', 'caras'], zh: '贵', en: 'expensive', ja: '高' }
};
const PEOPLE_ADJ = ['alto', 'bajo', 'joven', 'simpatico'];
const THING_ADJ = ['grande', 'pequeno', 'nuevo', 'rojo', 'caro'];
const agree = (a, f, pl) => ADJ[a].es[(pl ? 2 : 0) + (f ? 1 : 0)];
const JA_END = { pos: 'いです', neg: 'くないです', past: 'かったです', pastNeg: 'くなかったです', q: 'いですか', pastQ: 'かったですか', negQ: 'くないですか' };

const COSAS = [
  { id: 'manzana', s: 'la manzana', f: true, zh: '苹果', en: 'the apple', ja: 'りんご' },
  { id: 'coche', s: 'el coche', zh: '车', en: 'the car', ja: '車' },
  { id: 'libro', s: 'el libro', zh: '书', en: 'the book', ja: '本' },
  { id: 'casa', s: 'la casa', f: true, zh: '房子', en: 'the house', ja: '家' }
];

// ---------- 骨架 1：A es B（ser + 形容词） ----------
const S1_SUBJ = [
  ...PERSONAS.map((p) => ({ ...p, kind: 'person', adj: PEOPLE_ADJ })),
  ...COSAS.map((x) => ({ id: x.id, s: x.s, ser: 'es', serP: 'era', f: x.f, zh: x.zh, ja: x.ja, en: { s: x.en, be: 'is', was: 'was', third: true }, kind: 'thing', adj: THING_ADJ }))
];
const serForm = (S, form) =>
  ({ pos: S.ser, neg: `no ${S.ser}`, past: S.serP, pastNeg: `no ${S.serP}`, q: S.ser, pastQ: S.serP, negQ: `no ${S.ser}` })[form];
const enBe = (S, form) => {
  const { be, was } = S.en;
  return { pos: be, neg: be === 'am' ? 'am not' : `${be} not`, past: was, pastNeg: `${was} not`, q: be, pastQ: was, negQ: be === 'am' ? "aren't" : `${be}n't` }[form];
};
const serG = (form) =>
  ({
    pos: G('是', 'is / am / are', 'です'),
    neg: G('不是', 'is not', 'ではない'),
    past: G('（过去）是', 'was / were', '（過去）'),
    pastNeg: G('（过去）不是', 'was not', '（過去の否定）'),
    q: G('是……吗？', 'is…?', '〜ですか'),
    pastQ: G('（过去）是……吗？', 'was…?', '（過去）〜ですか'),
    negQ: G('不是……吗？', "isn't…?", '〜ではないですか')
  })[form];
const adjSentence = (c, form) => {
  const S = c.A;
  const a = c.B.id;
  const q = ['q', 'pastQ', 'negQ'].includes(form);
  const adjEs = agree(a, S.f, S.pl);
  const subj = { r: 'subj', t: S.s, g: subjG(S) };
  const verb = { r: 'be', t: serForm(S, form), g: serG(form) };
  const adj = { r: 'comp', t: adjEs, g: G(ADJ[a].zh, ADJ[a].en, ADJ[a].ja + 'い') };
  const out = sentence(q ? [verb, subj, adj] : [subj, verb, adj], q);
  const ens = S.en.s;
  const enBeF = enBe(S, form);
  out.meaning = {
    zh: { pos: `${S.zh}很${ADJ[a].zh}。`, neg: `${S.zh}不${ADJ[a].zh}。`, past: `${S.zh}以前很${ADJ[a].zh}。`, pastNeg: `${S.zh}以前不${ADJ[a].zh}。`, q: `${S.zh}${ADJ[a].zh}吗？`, pastQ: `${S.zh}以前${ADJ[a].zh}吗？`, negQ: `${S.zh}不${ADJ[a].zh}吗？` }[form],
    en: q ? `${enCap(enBeF)} ${ens} ${ADJ[a].en}?` : `${enCap(ens)} ${enBeF} ${ADJ[a].en}.`,
    ja: `${S.ja}は${ADJ[a].ja}${JA_END[form]}${q ? '？' : '。'}`
  };
  return out;
};
const comboS1 = (rng) => {
  const A = pick(S1_SUBJ, rng);
  return { A, B: { id: pick(A.adj, rng) } };
};
// 用错的 ser：换成别的人称的变位
const wrongSer = (S, form) => {
  const w = S.ser === 'es' ? (S.pl ? 'es' : 'son') : S.ser === 'son' ? 'es' : 'es';
  const wp = S.serP === 'era' ? 'eran' : 'era';
  return { pos: w, neg: `no ${w}`, past: wp, pastNeg: `no ${wp}`, q: w, pastQ: wp, negQ: `no ${w}` }[form];
};
// 错的形容词形式。yo / tú 男女都可以（alto、alta 都对），所以只改单复数
const wrongAgree = (S, a) => {
  if (S.id === 'yo' || S.id === 'tu') return agree(a, S.f, !S.pl);
  const flipped = agree(a, !S.f, S.pl);
  return flipped !== agree(a, S.f, S.pl) ? flipped : agree(a, S.f, !S.pl);
};
const S1 = {
  id: 'es1',
  pattern: 'A + ser (soy / es / son…) + B',
  slots: { A: S1_SUBJ, B: Object.keys(ADJ).map((id) => ({ id, ...ADJ[id] })) },
  pronounSlot: 'A',
  pronounIds: PERSONAS.map((p) => p.id),
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'pastNeg'] },
  combo: comboS1,
  make: (c, form) => adjSentence(c, form),
  wrongs: (c, form) => {
    const S = c.A;
    const a = c.B.id;
    const right = agree(a, S.f, S.pl);
    return [`${cap(S.s)} ${wrongSer(S, form)} ${right}.`, `${cap(S.s)} ${serForm(S, form)} ${wrongAgree(S, a)}.`, `${cap(S.s)} ${right}.`];
  },
  tiles: (c, form) => {
    const S = c.A;
    const a = c.B.id;
    return { answer: [cap(S.s), serForm(S, form), `${agree(a, S.f, S.pl)}.`], extra: [wrongSer(S, form), `${wrongAgree(S, a)}.`] };
  },
  expansions: [
    {
      add: G('加上「非常」：muy 放在形容词前面', 'Add "very": muy goes before the adjective', '「とても」を足す：muy は形容詞の前'),
      base: 'Ella es simpática.',
      good: 'Ella es muy simpática.',
      bad: ['Ella es simpática muy.', 'Muy ella es simpática.'],
      meaning: G('她非常亲切。', 'She is very nice.', '彼女はとても優しいです。')
    },
    {
      add: G('加上「也」：también 放在动词前面', 'Add "too": también goes before the verb', '「〜も」を足す：también は動詞の前'),
      base: 'Yo soy alto.',
      good: 'Yo también soy alto.',
      bad: ['Yo soy también alto.', 'Yo soy alto también también.'],
      meaning: G('我也个子高。', 'I am tall too.', '私も背が高いです。')
    },
    {
      add: G('描述名词：形容词一般放在名词后面', 'Describe a noun: the adjective usually goes after it', '名詞を説明：形容詞はふつう名詞の後ろ'),
      base: 'El coche es caro.',
      good: 'El coche rojo es caro.',
      bad: ['El rojo coche es caro.', 'El coche es caro rojo.'],
      meaning: G('那辆红色的车很贵。', 'The red car is expensive.', 'その赤い車は高いです。')
    }
  ]
};

// ---------- 骨架 7：¿Es A B?（问句和回答） ----------
const swapPerson = (S) => (S.id === 'yo' ? PERSONAS[1] : S.id === 'tu' ? PERSONAS[0] : S);
const esAnswerOptions = (c, yes) => {
  const S = c.A;
  const a = c.B.id;
  const me = swapPerson(S);
  const adj = agree(a, S.f, S.pl);
  const right = yes ? `Sí, ${me.ser} ${adj}.` : `No, no ${me.ser} ${adj}.`;
  const wrong = [
    // 前后矛盾（Sí, no soy alto.）
    yes ? `Sí, no ${me.ser} ${adj}.` : `No, ${me.ser} ${adj}.`,
    // 形容词阴阳性 / 单复数不对
    yes ? `Sí, ${me.ser} ${wrongAgree(S, a)}.` : `No, no ${me.ser} ${wrongAgree(S, a)}.`,
    // 问「你」答「你」（人称没换），其余用错变位
    S.id === 'yo' || S.id === 'tu' ? (yes ? `Sí, ${S.ser} ${adj}.` : `No, no ${S.ser} ${adj}.`) : yes ? `Sí, ${wrongSer(S, 'pos')} ${adj}.` : `No, no ${wrongSer(S, 'pos')} ${adj}.`
  ].filter((x) => x !== right);
  return { correct: right, wrong: [...new Set(wrong)] };
};
const S7 = {
  id: 'es7',
  pattern: '¿Ser + A + B?',
  slots: S1.slots,
  pronounSlot: 'A',
  pronounIds: S1.pronounIds,
  answers: true,
  answerOptions: esAnswerOptions,
  forms: { A: ['q'], B: ['q', 'pastQ', 'negQ'] },
  combo: comboS1,
  make: S1.make,
  wrongs: (c, form) => {
    const S = c.A;
    const a = c.B.id;
    const v = serForm(S, form);
    return [`¿${cap(wrongSer(S, form))} ${S.s} ${agree(a, S.f, S.pl)}?`, `¿${cap(v)} ${S.s} ${wrongAgree(S, a)}?`, `${cap(v)} ${S.s} ${agree(a, S.f, S.pl)}?`];
  },
  tiles: (c, form) => {
    const S = c.A;
    const a = c.B.id;
    return { answer: [`¿${cap(serForm(S, form))}`, S.s, `${agree(a, S.f, S.pl)}?`], extra: [`¿${cap(wrongSer(S, form))}`, `${wrongAgree(S, a)}?`] };
  },
  expansions: [
    {
      add: G('加上「现在」：ahora 放在句尾', 'Add "now": ahora goes at the end', '「今」を足す：ahora は文末'),
      base: '¿Es caro el coche?',
      good: '¿Es caro el coche ahora?',
      bad: ['¿Ahora es caro el coche ahora?', '¿Es ahora caro el coche ahora?'],
      meaning: G('那辆车现在贵吗？', 'Is the car expensive now?', 'その車は今高いですか？')
    },
    {
      add: G('加上「非常」：muy 放在形容词前面', 'Add "very": muy goes before the adjective', '「とても」を足す：muy は形容詞の前'),
      base: '¿Eres tú alto?',
      good: '¿Eres tú muy alto?',
      bad: ['¿Eres tú alto muy?', '¿Muy eres tú alto?'],
      meaning: G('你个子很高吗？', 'Are you very tall?', 'あなたはとても背が高いですか？')
    },
    {
      add: G('加上「也」：también 放在动词前面', 'Add "too": también goes before the verb', '「〜も」を足す：también は動詞の前'),
      base: '¿Ella es simpática?',
      good: '¿Ella también es simpática?',
      bad: ['¿Ella es simpática también también?', '¿También ella es también simpática?'],
      meaning: G('她也很亲切吗？', 'Is she nice too?', '彼女も優しいですか？')
    }
  ]
};

// ---------- 骨架 2：Este es mi libro / Es el coche de Juan ----------
const DEMOS = [
  { id: 'este', m: 'este', f: 'esta', zh: '这', en: 'this', ja: 'これ' },
  { id: 'ese', m: 'ese', f: 'esa', zh: '那', en: 'that', ja: 'それ' },
  { id: 'it', m: '', f: '', zh: '这（省略主语）', en: 'it', ja: 'それ', label: G('（不说主语）', '(no subject)', '（主語なし）') }
];
const OWNERS = [
  { id: 'mi', es: ['mi', 'mi'], zh: '我的', en: 'my', ja: '私の', subj: 'yo' },
  { id: 'tu', es: ['tu', 'tu'], zh: '你的', en: 'your', ja: 'あなたの', subj: 'tú' },
  { id: 'su', es: ['su', 'su'], zh: '他的', en: 'his', ja: '彼の', subj: 'él', after: '' },
  { id: 'nuestro', es: ['nuestro', 'nuestra'], zh: '我们的', en: 'our', ja: '私たちの', subj: 'nosotros' },
  { id: 'juan', es: null, zh: '胡安的', en: "Juan's", ja: 'フアンの', de: 'de Juan' },
  { id: 'maria', es: null, zh: '玛丽亚的', en: "María's", ja: 'マリアの', de: 'de María' }
];
const ITEMS = [
  { id: 'libro', n: 'libro', zh: '书', en: 'book', ja: '本' },
  { id: 'coche', n: 'coche', zh: '车', en: 'car', ja: '車' },
  { id: 'telefono', n: 'teléfono', zh: '手机', en: 'phone', ja: '電話' },
  { id: 'casa', n: 'casa', f: true, zh: '房子', en: 'house', ja: '家' },
  { id: 'mesa', n: 'mesa', f: true, zh: '桌子', en: 'table', ja: 'テーブル' },
  { id: 'llave', n: 'llave', f: true, zh: '钥匙', en: 'key', ja: 'かぎ' }
];
const possNP = (B, C) => (B.es ? `${B.es[C.f ? 1 : 0]} ${C.n}` : `${C.f ? 'la' : 'el'} ${C.n} ${B.de}`);
const possSentence = (c, form) => {
  const { A, B, C } = c;
  const q = form === 'q';
  const dem = C.f ? A.f : A.m;
  const parts = [];
  const verb = { r: 'be', t: form === 'neg' ? 'no es' : 'es', g: form === 'neg' ? G('不是', 'is not', 'ではない') : G('是', 'is', 'です') };
  const subj = dem ? { r: 'subj', t: dem, g: G(A.zh, A.en, A.ja) } : null;
  const np = { r: 'comp', t: possNP(B, C), g: G(`${B.zh}${C.zh}`, `${B.en} ${C.en}`, `${B.ja}${C.ja}`) };
  if (q) parts.push(verb, ...(subj ? [subj] : []), np);
  else parts.push(...(subj ? [subj] : []), verb, np);
  const out = sentence(parts, q);
  const enA = A.en;
  out.meaning = {
    zh: { pos: `${A.id === 'it' ? '这' : A.zh}是${B.zh}${C.zh}。`, neg: `${A.id === 'it' ? '这' : A.zh}不是${B.zh}${C.zh}。`, q: `${A.id === 'it' ? '这' : A.zh}是${B.zh}${C.zh}吗？` }[form],
    en: { pos: `${enCap(enA)} is ${B.en} ${C.en}.`, neg: `${enCap(enA)} is not ${B.en} ${C.en}.`, q: `Is ${enA} ${B.en} ${C.en}?` }[form],
    ja: { pos: `${A.ja}は${B.ja}${C.ja}です。`, neg: `${A.ja}は${B.ja}${C.ja}ではありません。`, q: `${A.ja}は${B.ja}${C.ja}ですか？` }[form]
  };
  return out;
};
const S2 = {
  id: 'es2',
  pattern: 'Este es mi + B / Es el + B + de Juan',
  slots: { A: DEMOS, B: OWNERS, C: ITEMS },
  pronounSlot: 'B',
  forms: { A: ['pos'], B: ['pos', 'neg', 'q'] },
  combo: (rng) => ({ A: pick(DEMOS, rng), B: pick(OWNERS, rng), C: pick(ITEMS, rng) }),
  make: possSentence,
  wrongs: (c, form) => {
    const { A, B, C } = c;
    const dem = C.f ? A.f : A.m;
    const wrongDem = C.f ? A.m : A.f;
    const v = form === 'neg' ? 'no es' : 'es';
    const head = (d) => (form === 'q' ? `¿Es${d ? ' ' + d : ''}` : `${d ? cap(d) + ' ' + v : cap(v)}`);
    const end = form === 'q' ? '?' : '.';
    const out = [];
    // 用了主格代词当「谁的」（Este es yo libro）
    if (B.subj) out.push(`${head(dem)} ${B.subj} ${C.n}${end}`);
    else out.push(`${head(dem)} ${C.f ? 'la' : 'el'} ${C.n} ${B.de.replace('de ', '')}${end}`);
    // 阴阳性不对（Esta es mi libro / Este es nuestra casa）
    if (wrongDem) out.push(`${head(wrongDem)} ${possNP(B, C)}${end}`);
    else out.push(`${head(dem)} ${B.es ? `${B.es[1] !== B.es[0] ? B.es[C.f ? 0 : 1] : B.es[0] + 's'} ${C.n}` : `${C.f ? 'el' : 'la'} ${C.n} ${B.de}`}${end}`);
    // 词序不对（Este es libro mi）
    out.push(`${head(dem)} ${B.es ? `${C.n} ${B.es[C.f ? 1 : 0]}` : `${B.de} ${C.f ? 'la' : 'el'} ${C.n}`}${end}`);
    return out;
  },
  tiles: (c, form) => {
    const { A, B, C } = c;
    const dem = C.f ? A.f : A.m;
    const v = form === 'neg' ? 'no es' : 'es';
    const np = possNP(B, C);
    const end = form === 'q' ? '?' : '.';
    const answer = form === 'q' ? ['¿Es', ...(dem ? [dem] : []), `${np}?`] : [...(dem ? [cap(dem)] : []), dem ? v : cap(v), `${np}${end}`];
    const badNP = B.es ? (B.es[1] !== B.es[0] ? `${B.es[C.f ? 0 : 1]} ${C.n}` : `${B.es[0]}s ${C.n}`) : `${C.f ? 'el' : 'la'} ${C.n} ${B.de}`;
    return { answer, extra: [B.subj || 'Juan', `${badNP}${end}`] };
  },
  expansions: [
    {
      add: G('加上形容词：nuevo 放在名词后面', 'Add an adjective: nuevo goes after the noun', '形容詞を足す：nuevo は名詞の後ろ'),
      base: 'Este es mi libro.',
      good: 'Este es mi libro nuevo.',
      bad: ['Este es nuevo mi libro.', 'Este nuevo es mi libro.'],
      meaning: G('这是我的新书。', 'This is my new book.', 'これは私の新しい本です。')
    },
    {
      add: G('问「谁的？」：¿De quién…?', 'Ask "whose?": ¿De quién…?', '「だれの？」と聞く：¿De quién…?'),
      base: 'Es el coche de Juan.',
      good: '¿De quién es el coche?',
      bad: ['¿Quién de es el coche?', '¿Es de quién el coche?'],
      meaning: G('这是谁的车？', 'Whose car is it?', 'それはだれの車ですか？')
    },
    {
      add: G('加上「也」：también 放在动词前面', 'Add "too": también goes before the verb', '「〜も」を足す：también は動詞の前'),
      base: 'Esa es mi llave.',
      good: 'Esa también es mi llave.',
      bad: ['Esa es mi también llave.', 'Esa es mi llave también también.'],
      meaning: G('那也是我的钥匙。', 'That is my key too.', 'それも私のかぎです。')
    }
  ]
};

// ---------- 骨架 8：复数 Las manzanas son rojas ----------
const DETS = [
  { id: 'los', m: 'los', f: 'las', zh: '', en: 'the', ja: 'その', label: G('los / las（特指）', 'los / las (the)', 'los / las（その）') },
  { id: 'estos', m: 'estos', f: 'estas', zh: '这些', en: 'these', ja: 'この', label: G('这些', 'these', 'これらの') },
  { id: 'esos', m: 'esos', f: 'esas', zh: '那些', en: 'those', ja: 'あの', label: G('那些', 'those', 'あれらの') }
];
const PLURALS = [
  { id: 'manzanas', n: 'manzanas', sg: 'manzana', f: true, zh: '苹果', en: 'apples', ja: 'りんご' },
  { id: 'libros', n: 'libros', sg: 'libro', zh: '书', en: 'books', ja: '本' },
  { id: 'coches', n: 'coches', sg: 'coche', zh: '车', en: 'cars', ja: '車' },
  { id: 'casas', n: 'casas', sg: 'casa', f: true, zh: '房子', en: 'houses', ja: '家' }
];
const SON = { pos: 'son', neg: 'no son', past: 'eran', q: 'son' };
const pluralSentence = (c, form) => {
  const { D, N } = c;
  const a = c.B.id;
  const q = form === 'q';
  const det = N.f ? D.f : D.m;
  const subj = { r: 'subj', t: `${det} ${N.n}`, g: G(`${D.zh}${N.zh}`, `${D.en} ${N.en}`, `${D.ja}${N.ja}`) };
  const verb = { r: 'be', t: SON[form], g: { pos: G('是（复数 son）', 'are', 'です（複数）'), neg: G('不是', 'are not', 'ではない'), past: G('（过去）是', 'were', '（過去）'), q: G('是……吗？', 'are…?', '〜ですか') }[form] };
  const adj = { r: 'comp', t: agree(a, N.f, true), g: G(ADJ[a].zh, ADJ[a].en, ADJ[a].ja + 'い') };
  const out = sentence(q ? [verb, subj, adj] : [subj, verb, adj], q);
  out.meaning = {
    zh: { pos: `${D.zh}${N.zh}都很${ADJ[a].zh}。`, neg: `${D.zh}${N.zh}都不${ADJ[a].zh}。`, past: `${D.zh}${N.zh}以前都很${ADJ[a].zh}。`, q: `${D.zh}${N.zh}都${ADJ[a].zh}吗？` }[form],
    en: { pos: `${enCap(D.en)} ${N.en} are ${ADJ[a].en}.`, neg: `${enCap(D.en)} ${N.en} are not ${ADJ[a].en}.`, past: `${enCap(D.en)} ${N.en} were ${ADJ[a].en}.`, q: `Are ${D.en} ${N.en} ${ADJ[a].en}?` }[form],
    ja: `${D.ja}${N.ja}は${ADJ[a].ja}${JA_END[form]}${q ? '？' : '。'}`
  };
  return out;
};
const S8 = {
  id: 'es8',
  pattern: 'Los / Estos + sustantivos + son + B',
  slots: { D: DETS, N: PLURALS, B: THING_ADJ.map((id) => ({ id, ...ADJ[id] })) },
  pronounSlot: 'D',
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'q'] },
  combo: (rng) => ({ D: pick(DETS, rng), N: pick(PLURALS, rng), B: { id: pick(THING_ADJ, rng) } }),
  make: pluralSentence,
  wrongs: (c, form) => {
    const { D, N } = c;
    const a = c.B.id;
    const det = N.f ? D.f : D.m;
    const sgDet = { los: N.f ? 'la' : 'el', estos: N.f ? 'esta' : 'este', esos: N.f ? 'esa' : 'ese' }[D.id];
    const wrongV = { pos: 'es', neg: 'no es', past: 'era', q: 'es' }[form];
    const adjSg = agree(a, N.f, false);
    const adjPl = agree(a, N.f, true);
    if (form === 'q') return [`¿${cap(wrongV)} ${det} ${N.n} ${adjPl}?`, `¿Son ${det} ${N.n} ${adjSg}?`, `¿Son ${sgDet} ${N.n} ${adjPl}?`];
    return [`${cap(det)} ${N.n} ${wrongV} ${adjPl}.`, `${cap(det)} ${N.n} ${SON[form]} ${adjSg}.`, `${cap(sgDet)} ${N.n} ${SON[form]} ${adjPl}.`];
  },
  tiles: (c, form) => {
    const { D, N } = c;
    const a = c.B.id;
    const det = N.f ? D.f : D.m;
    const wrongV = { pos: 'es', neg: 'no es', past: 'era', q: 'es' }[form];
    return form === 'q'
      ? { answer: ['¿Son', det, N.n, `${agree(a, N.f, true)}?`], extra: ['¿Es', `${agree(a, N.f, false)}?`] }
      : { answer: [cap(det), N.n, SON[form], `${agree(a, N.f, true)}.`], extra: [wrongV, `${agree(a, N.f, false)}.`] };
  },
  expansions: [
    {
      add: G('加上「所有的」：todas 放在 las 前面', 'Add "all": todas goes before las', '「全部の」を足す：todas は las の前'),
      base: 'Las manzanas son rojas.',
      good: 'Todas las manzanas son rojas.',
      bad: ['Las todas manzanas son rojas.', 'Las manzanas todas son rojas todas.'],
      meaning: G('所有的苹果都是红的。', 'All the apples are red.', 'りんごは全部赤いです。')
    },
    {
      add: G('加上地点：de la mesa 放在名词后面', 'Add a place: de la mesa goes after the noun', '場所を足す：de la mesa は名詞の後ろ'),
      base: 'Los libros son nuevos.',
      good: 'Los libros de la mesa son nuevos.',
      bad: ['Los de la mesa libros son nuevos.', 'Los libros son de la mesa nuevos.'],
      meaning: G('桌上的书是新的。', 'The books on the table are new.', 'テーブルの上の本は新しいです。')
    },
    {
      add: G('加上「非常」：muy 放在形容词前面', 'Add "very": muy goes before the adjective', '「とても」を足す：muy は形容詞の前'),
      base: 'Estos coches son caros.',
      good: 'Estos coches son muy caros.',
      bad: ['Estos muy coches son caros.', 'Estos coches son caros muy.'],
      meaning: G('这些车非常贵。', 'These cars are very expensive.', 'この車はとても高いです。')
    }
  ]
};

// ---------- 骨架 3：Yo le doy la manzana a Juan（dar 的变位） ----------
const RECEPTORES = [
  { id: 'juan', t: 'a Juan', zh: '胡安', en: 'Juan', ja: 'フアン' },
  { id: 'maria', t: 'a María', zh: '玛丽亚', en: 'María', ja: 'マリア' },
  { id: 'madre', t: 'a mi madre', zh: '我妈妈', en: 'my mother', ja: '母' },
  { id: 'profesor', t: 'al profesor', zh: '老师', en: 'the teacher', ja: '先生' }
];
const REGALOS = [
  { id: 'manzana', t: 'la manzana', f: true, zh: '苹果', en: 'the apple', ja: 'りんご' },
  { id: 'libro', t: 'un libro', zh: '一本书', en: 'a book', ja: '本' },
  { id: 'dinero', t: 'el dinero', zh: '钱', en: 'the money', ja: 'お金' },
  { id: 'llave', t: 'la llave', f: true, zh: '钥匙', en: 'the key', ja: 'かぎ' }
];
const darForm = (S, form) => ({ pos: S.dar, neg: S.dar, past: S.darP, q: S.dar })[form];
const enGive = (S, form) => ({ pos: S.en.third ? 'gives' : 'give', neg: `${S.en.third ? "doesn't" : "don't"} give`, past: 'gave', q: 'give' })[form];
const darG = (form) => ({ pos: G('给', 'give(s)', 'あげる'), neg: G('给（前面有 no = 不）', 'give (no before = not)', 'あげる（前の no で否定）'), past: G('给了（过去）', 'gave', 'あげた'), q: G('给', 'give', 'あげる') })[form];
const daSentence = (c, form) => {
  const { A: S, R, T } = c;
  const q = form === 'q';
  const parts = [{ r: 'subj', t: S.s, g: subjG(S) }];
  parts.push({ r: 'recv', t: form === 'neg' ? 'no le' : 'le', g: G(form === 'neg' ? '不 + 给他（代词）' : '给他（代词，先说一遍）', form === 'neg' ? 'not + to him (pronoun)' : 'to him (pronoun, said first)', form === 'neg' ? '否定 + 彼に（代名詞）' : '彼に（代名詞を先に）') });
  parts.push({ r: 'verb', t: darForm(S, form), g: darG(form) }, { r: 'obj', t: T.t, g: G(T.zh, T.en, `${T.ja}を`) }, { r: 'recv', t: R.t, g: G(`给${R.zh}`, `to ${R.en}`, `${R.ja}に`) });
  const out = sentence(parts, q);
  const en = S.en;
  out.meaning = {
    zh: { pos: `${S.zh}给${R.zh}${T.zh}。`, neg: `${S.zh}不给${R.zh}${T.zh}。`, past: `${S.zh}给了${R.zh}${T.zh}。`, q: `${S.zh}给${R.zh}${T.zh}吗？` }[form],
    en: { pos: `${enCap(en.s)} ${enGive(S, 'pos')} ${R.en} ${T.en}.`, neg: `${enCap(en.s)} ${enGive(S, 'neg')} ${R.en} ${T.en}.`, past: `${enCap(en.s)} gave ${R.en} ${T.en}.`, q: `${en.third ? 'Does' : 'Do'} ${en.s} give ${R.en} ${T.en}?` }[form],
    ja: `${S.ja}は${R.ja}に${T.ja}を${{ pos: 'あげます。', neg: 'あげません。', past: 'あげました。', q: 'あげますか？' }[form]}`
  };
  return out;
};
const otherDar = (S, form) => {
  const o = PERSONAS.find((p) => p.dar !== S.dar && (form === 'past' ? p.darP !== S.darP : true));
  return form === 'past' ? o.darP : o.dar;
};
const S3 = {
  id: 'es3',
  pattern: 'A + le + dar + algo + a alguien',
  slots: { A: PERSONAS, R: RECEPTORES, T: REGALOS },
  pronounSlot: 'A',
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'q'] },
  combo: (rng) => ({ A: pick(PERSONAS, rng), R: pick(RECEPTORES, rng), T: pick(REGALOS, rng) }),
  make: daSentence,
  wrongs: (c, form) => {
    const { A: S, R, T } = c;
    const s = cap(S.s);
    const le = form === 'neg' ? 'no le' : 'le';
    const v = darForm(S, form);
    const open = form === 'q' ? '¿' : '';
    const end = form === 'q' ? '?' : '.';
    const out = [`${open}${s} ${le} ${otherDar(S, form)} ${T.t} ${R.t}${end}`, `${open}${s} ${le} ${T.t} ${v} ${R.t}${end}`];
    out.push(form === 'neg' ? `${s} le no ${v} ${T.t} ${R.t}.` : `${open}${s} ${le} ${v} ${T.t} ${R.t.replace(/^(a |al )/, '')}${end}`);
    return out;
  },
  tiles: (c, form) => {
    const { A: S, R, T } = c;
    const q = form === 'q';
    return { answer: [`${q ? '¿' : ''}${cap(S.s)}`, form === 'neg' ? 'no le' : 'le', darForm(S, form), T.t, `${R.t}${q ? '?' : '.'}`], extra: [otherDar(S, form)] };
  },
  expansions: [
    {
      add: G('加上「每天」：todos los días 放在句尾', 'Add "every day": todos los días goes at the end', '「毎日」を足す：todos los días は文末'),
      base: 'Yo le doy la manzana a Juan.',
      good: 'Yo le doy la manzana a Juan todos los días.',
      bad: ['Yo le doy todos los días la manzana a Juan todos.', 'Yo todos le doy la manzana a Juan los días.'],
      meaning: G('我每天把苹果给胡安。', 'I give Juan the apple every day.', '私は毎日フアンにりんごをあげます。')
    },
    {
      add: G('加上地点：en la escuela 放在句尾', 'Add a place: en la escuela goes at the end', '場所を足す：en la escuela は文末'),
      base: 'Ella le da un libro a María.',
      good: 'Ella le da un libro a María en la escuela.',
      bad: ['Ella le en la escuela da un libro a María.', 'Ella le da en un libro la escuela a María.'],
      meaning: G('她在学校给玛丽亚一本书。', 'She gives María a book at school.', '彼女は学校でマリアに本をあげます。')
    },
    {
      add: G('加上形容词：roja 放在 manzana 后面', 'Add an adjective: roja goes after manzana', '形容詞を足す：roja は manzana の後ろ'),
      base: 'Nosotros le damos la manzana al profesor.',
      good: 'Nosotros le damos la manzana roja al profesor.',
      bad: ['Nosotros le damos la roja manzana al profesor roja.', 'Nosotros le damos la manzana al profesor roja.'],
      meaning: G('我们把红苹果给老师。', 'We give the teacher the red apple.', '私たちは先生に赤いりんごをあげます。')
    }
  ]
};

// ---------- 骨架 5：Él se la da a ella（宾语代词前置：le → se） ----------
const COSAS_OBJ = [
  { id: 'libro', cl: 'lo', zh: '书', en: 'the book', ja: '本' },
  { id: 'dinero', cl: 'lo', zh: '钱', en: 'the money', ja: 'お金' },
  { id: 'manzana', cl: 'la', zh: '苹果', en: 'the apple', ja: 'りんご' },
  { id: 'llave', cl: 'la', zh: '钥匙', en: 'the key', ja: 'かぎ' }
];
// 给的人和收的人不能是同一个（也不说「我把它给我们」）
const okPair = (A, O) => A.id !== O.id && !((A.id === 'yo' && O.id === 'nosotros') || (A.id === 'nosotros' && O.id === 'yo'));
const seLoSentence = (c, form) => {
  const { A: S, O, T } = c;
  const q = form === 'q';
  const parts = [{ r: 'subj', t: S.s, g: subjG(S) }];
  const cl = `${form === 'neg' ? 'no ' : ''}${O.cl} ${T.cl}`;
  parts.push(
    { r: 'recv', t: cl, g: G(`${form === 'neg' ? '不 + ' : ''}给${O.zh} + 它（${T.zh}）`, `${form === 'neg' ? 'not + ' : ''}to ${O.en.o} + it (${T.en})`, `${form === 'neg' ? '否定 + ' : ''}${O.ja}に + それ（${T.ja}）を`) },
    { r: 'verb', t: form === 'past' ? S.darP : S.dar, g: darG(form) }
  );
  if (O.a) parts.push({ r: 'recv', t: O.a, g: G(`给${O.zh}（说清楚是谁）`, `to ${O.en.o} (makes it clear)`, `${O.ja}に（だれかをはっきり）`) });
  const out = sentence(parts, q);
  const en = S.en;
  const it = `it (${T.en})`;
  out.meaning = {
    zh: { pos: `${S.zh}把它（${T.zh}）给${O.zh}。`, neg: `${S.zh}不把它（${T.zh}）给${O.zh}。`, past: `${S.zh}把它（${T.zh}）给了${O.zh}。`, q: `${S.zh}把它（${T.zh}）给${O.zh}吗？` }[form],
    en: { pos: `${enCap(en.s)} ${enGive(S, 'pos')} ${it} to ${O.en.o}.`, neg: `${enCap(en.s)} ${enGive(S, 'neg')} ${it} to ${O.en.o}.`, past: `${enCap(en.s)} gave ${it} to ${O.en.o}.`, q: `${en.third ? 'Does' : 'Do'} ${en.s} give ${it} to ${O.en.o}?` }[form],
    ja: `${S.ja}は${O.ja}にそれ（${T.ja}）を${{ pos: 'あげます。', neg: 'あげません。', past: 'あげました。', q: 'あげますか？' }[form]}`
  };
  return out;
};
const S5 = {
  id: 'es5',
  pattern: 'A + me / te / se + lo / la + dar',
  slots: { A: PERSONAS, O: PERSONAS, T: COSAS_OBJ },
  pronounSlot: 'O',
  allowSwap: (c, f) => okPair(c.A, f),
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'q'] },
  combo: (rng) => {
    const A = pick(PERSONAS, rng);
    return { A, O: pick(PERSONAS.filter((p) => okPair(A, p)), rng), T: pick(COSAS_OBJ, rng) };
  },
  make: seLoSentence,
  wrongs: (c, form) => {
    const { A: S, O, T } = c;
    const s = cap(S.s);
    const no = form === 'neg' ? 'no ' : '';
    const v = form === 'past' ? S.darP : S.dar;
    const tail = O.a ? ` ${O.a}` : '';
    const open = form === 'q' ? '¿' : '';
    const end = form === 'q' ? '?' : '.';
    const wrongCl = T.cl === 'lo' ? 'la' : 'lo';
    return [
      // le 没变成 se（le lo da），或者 me / te 的位置错（lo me da）
      O.cl === 'se' ? `${open}${s} ${no}le ${T.cl} ${v}${tail}${end}` : `${open}${s} ${no}${T.cl} ${O.cl} ${v}${tail}${end}`,
      // lo / la 和东西的阴阳性不一致
      `${open}${s} ${no}${O.cl} ${wrongCl} ${v}${tail}${end}`,
      // 代词放在动词后面
      `${open}${s} ${no}${v} ${O.cl} ${T.cl}${tail}${end}`
    ];
  },
  tiles: (c, form) => {
    const { A: S, O, T } = c;
    const q = form === 'q';
    const v = form === 'past' ? S.darP : S.dar;
    const answer = [`${q ? '¿' : ''}${cap(S.s)}`, `${form === 'neg' ? 'no ' : ''}${O.cl}`, T.cl, O.a ? v : `${v}${q ? '?' : '.'}`];
    if (O.a) answer.push(`${O.a}${q ? '?' : '.'}`);
    return { answer, extra: [O.cl === 'se' ? 'le' : 'se', T.cl === 'lo' ? 'la' : 'lo'] };
  },
  expansions: [
    {
      add: G('加上「马上」：enseguida 放在句尾', 'Add "right away": enseguida goes at the end', '「すぐに」を足す：enseguida は文末'),
      base: 'Él me lo da.',
      good: 'Él me lo da enseguida.',
      bad: ['Él me enseguida lo da.', 'Él enseguida me da lo.'],
      meaning: G('他马上把它给我。', 'He gives it to me right away.', '彼はすぐにそれを私にくれます。')
    },
    {
      add: G('加上「明天」：mañana，动词用 va a dar', 'Add "tomorrow": mañana, and the verb becomes va a dar', '「明日」を足す：mañana、動詞は va a dar'),
      base: 'Ella se la da a él.',
      good: 'Ella se la va a dar a él mañana.',
      bad: ['Ella se la va dar a él mañana.', 'Ella va se la a dar a él mañana.'],
      meaning: G('她明天会把它给他。', 'She is going to give it to him tomorrow.', '彼女は明日それを彼にあげるつもりです。')
    },
    {
      add: G('把 la 换成具体的东西：la llave 放在动词后面', 'Replace la with the thing: la llave goes after the verb', 'la を具体的な物に：la llave は動詞の後ろ'),
      base: 'Ellos nos la dan.',
      good: 'Ellos nos dan la llave.',
      bad: ['Ellos nos la dan la llave la.', 'Ellos la llave nos dan.'],
      meaning: G('他们把钥匙给我们。', 'They give us the key.', '彼らは私たちにかぎをくれます。')
    }
  ]
};

// ---------- 骨架 9：poder / querer / deber / ir a + 动词原形 ----------
const MODALES = [
  { id: 'poder', zh: '能', zhNeg: '不能', en: 'can', ja: 'pot' },
  { id: 'querer', zh: '想', zhNeg: '不想', en: 'want to', ja: 'tai' },
  { id: 'deber', zh: '必须', zhNeg: '不应该', en: 'must', ja: 'must' },
  { id: 'ir', zh: '打算', zhNeg: '不打算', en: 'be going to', ja: 'plan' }
];
const VPS = [
  { id: 'comer', t: 'comer la manzana', conj: 'como', zh: '吃苹果', en: 'eat the apple', jaObj: 'りんごを', ja: { pot: '食べられ', must: '食べなければ', mustNeg: '食べるべきでは', tai: '食べた', plan: '食べる' } },
  { id: 'leer', t: 'leer el libro', conj: 'leo', zh: '看这本书', en: 'read the book', jaObj: 'その本を', ja: { pot: '読め', must: '読まなければ', mustNeg: '読むべきでは', tai: '読みた', plan: '読む' } },
  { id: 'ir', t: 'ir a casa', conj: 'voy', zh: '回家', en: 'go home', jaObj: '家に', ja: { pot: '帰れ', must: '帰らなければ', mustNeg: '帰るべきでは', tai: '帰りた', plan: '帰る' } },
  { id: 'comprar', t: 'comprar el coche', conj: 'compro', zh: '买那辆车', en: 'buy the car', jaObj: 'その車を', ja: { pot: '買え', must: '買わなければ', mustNeg: '買うべきでは', tai: '買いた', plan: '買う' } },
  { id: 'dar', t: 'dárselo a él', conj: 'se lo doy', zh: '把它给他', en: 'give it to him', jaObj: '彼にそれを', ja: { pot: 'あげられ', must: 'あげなければ', mustNeg: 'あげるべきでは', tai: 'あげた', plan: 'あげる' } }
];
const modalEs = (S, M) => ({ poder: S.poder, querer: S.querer, deber: S.deber, ir: `${S.ir} a` })[M.id];
const enModal = (S, M, form) => {
  const en = S.en;
  if (M.id === 'querer') return { pos: en.third ? 'wants to' : 'want to', neg: `${en.third ? "doesn't" : "don't"} want to` }[form];
  if (M.id === 'ir') return { pos: `${en.be} going to`, neg: `${en.be === 'am' ? 'am not' : `${en.be}n't`} going to` }[form];
  return { pos: M.en, neg: M.id === 'poder' ? "can't" : "shouldn't" }[form];
};
const modalSentence = (c, form) => {
  const { A: S, M, V } = c;
  const q = form === 'q';
  const mod = modalEs(S, M);
  const parts = [
    { r: 'subj', t: S.s, g: subjG(S) },
    { r: 'aux', t: `${form === 'neg' ? 'no ' : ''}${mod}`, g: G(form === 'neg' ? M.zhNeg : M.zh, form === 'neg' ? enModal(S, M, 'neg') : M.en, { pot: '〜できる', tai: '〜たい', must: '〜なければならない', plan: '〜つもり' }[M.ja]) },
    { r: 'verb', t: V.t, g: G(V.zh, V.en, V.jaObj + V.ja.plan) }
  ];
  const out = sentence(parts, q);
  const jaEnd = {
    pot: { pos: `${V.ja.pot}ます`, neg: `${V.ja.pot}ません`, q: `${V.ja.pot}ますか` },
    tai: { pos: `${V.ja.tai}いです`, neg: `${V.ja.tai}くないです`, q: `${V.ja.tai}いですか` },
    must: { pos: `${V.ja.must}なりません`, neg: `${V.ja.mustNeg}ありません`, q: `${V.ja.must}なりませんか` },
    plan: { pos: `${V.ja.plan}つもりです`, neg: `${V.ja.plan}つもりはありません`, q: `${V.ja.plan}つもりですか` }
  }[M.ja][form];
  const en = S.en;
  const enQ = M.id === 'querer' ? `${en.third ? 'Does' : 'Do'} ${en.s} want to ${V.en}?` : M.id === 'ir' ? `${enCap(en.be)} ${en.s} going to ${V.en}?` : `${M.id === 'poder' ? 'Can' : 'Must'} ${en.s} ${V.en}?`;
  out.meaning = {
    zh: { pos: `${S.zh}${M.zh}${V.zh}。`, neg: `${S.zh}${M.zhNeg}${V.zh}。`, q: `${S.zh}${M.zh}${V.zh}吗？` }[form],
    en: { pos: `${enCap(en.s)} ${enModal(S, M, 'pos')} ${V.en}.`, neg: `${enCap(en.s)} ${enModal(S, M, 'neg')} ${V.en}.`, q: enQ }[form],
    ja: `${S.ja}は${V.jaObj}${jaEnd}${q ? '？' : '。'}`
  };
  return out;
};
const S9 = {
  id: 'es9',
  pattern: 'A + poder / querer / deber / ir a + infinitivo',
  slots: { A: PERSONAS, M: MODALES, V: VPS },
  pronounSlot: 'A',
  forms: { A: ['pos'], B: ['pos', 'neg', 'q'] },
  combo: (rng) => ({ A: pick(PERSONAS, rng), M: pick(MODALES, rng), V: pick(VPS, rng) }),
  make: modalSentence,
  wrongs: (c, form) => {
    const { A: S, M, V } = c;
    const s = cap(S.s);
    const no = form === 'neg' ? 'no ' : '';
    const open = form === 'q' ? '¿' : '';
    const end = form === 'q' ? '?' : '.';
    const mod = modalEs(S, M);
    const other = PERSONAS.find((p) => modalEs(p, M) !== mod);
    // 后面的动词也变位了、情态动词没变位 / 变错人称、ir 后面漏了 a
    const conjV = V.t.replace(/^\S+/, V.conj.split(' ').pop()).replace(/^(\S+) se lo/, 'se lo $1');
    return [
      `${open}${s} ${no}${mod} ${V.id === 'dar' ? `se lo doy a él` : conjV}${end}`,
      `${open}${s} ${no}${modalEs(other, M)} ${V.t}${end}`,
      M.id === 'ir' ? `${open}${s} ${no}${S.ir} ${V.t}${end}` : `${open}${s} ${no}${{ poder: 'poder', querer: 'querer', deber: 'deber' }[M.id]} ${V.t}${end}`
    ];
  },
  tiles: (c, form) => {
    const { A: S, M, V } = c;
    const q = form === 'q';
    const other = PERSONAS.find((p) => modalEs(p, M) !== modalEs(S, M));
    return { answer: [`${q ? '¿' : ''}${cap(S.s)}`, `${form === 'neg' ? 'no ' : ''}${modalEs(S, M)}`, `${V.t}${q ? '?' : '.'}`], extra: [modalEs(other, M)] };
  },
  expansions: [
    {
      add: G('加上「现在」：ahora 放在句尾', 'Add "now": ahora goes at the end', '「今」を足す：ahora は文末'),
      base: 'Yo debo ir a casa.',
      good: 'Yo debo ir a casa ahora.',
      bad: ['Yo debo ahora ir a casa ahora.', 'Ahora yo debo a ir casa.'],
      meaning: G('我现在必须回家。', 'I must go home now.', '私は今、家に帰らなければなりません。')
    },
    {
      add: G('加上原因：porque 引出后面的小句子', 'Add a reason: porque introduces another clause', '理由を足す：porque のあとに小さな文'),
      base: 'Ella quiere comer la manzana.',
      good: 'Ella quiere comer la manzana porque tiene hambre.',
      bad: ['Ella quiere comer porque tiene hambre la manzana.', 'Ella quiere comer la manzana porque hambre tiene.'],
      meaning: G('她想吃苹果，因为她饿了。', 'She wants to eat the apple because she is hungry.', '彼女はおなかがすいているので、りんごを食べたいです。')
    },
    {
      add: G('加上「今天」：hoy 放在句尾', 'Add "today": hoy goes at the end', '「今日」を足す：hoy は文末'),
      base: 'Nosotros no podemos comprar el coche.',
      good: 'Nosotros no podemos comprar el coche hoy.',
      bad: ['Nosotros no hoy podemos comprar el coche.', 'Nosotros no podemos hoy comprar el coche hoy.'],
      meaning: G('我们今天买不了那辆车。', "We can't buy the car today.", '私たちは今日その車を買えません。')
    }
  ]
};

export const ES_SKELETONS = { es1: S1, es7: S7, es2: S2, es8: S8, es3: S3, es5: S5, es9: S9 };
