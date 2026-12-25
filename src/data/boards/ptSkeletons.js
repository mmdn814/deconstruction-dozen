// 葡语（巴西）棋盘的骨架句：槽位换词，程序生成葡语句子、色块、四种母语（中 / 英 / 日 / 西）的意思和考题。
// 处理 ser 变位、阴阳性和单复数（形容词、este / esta、meu / minha）、dar 的变位、
// 宾语代词 o / a 放在动词前（Ele a dá para mim）、para 后面用 mim。
// 巴西口语里「你」用 você，动词和「他」一样。问句不倒装，只在句尾加问号、语调上扬。
// 返回的句子放在 ja 字段（和其他骨架共用一套出题程序）。

const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];
const cap = (s) => (s ? s.replace(/^(¿?)(.)/, (m, q, c) => q + c.toUpperCase()) : s);
const G = (zh, en, ja, es) => ({ zh, en, ja, es });
const sentence = (parts, q) => {
  const text = cap(parts.map((p) => p.t).join(' ')) + (q ? '?' : '.');
  const blocks = parts.map((p, i) => ({ r: p.r, m: (i === 0 ? cap(p.t) : p.t) + (i === parts.length - 1 ? (q ? '?' : '.') : ''), g: p.g }));
  return { text, ja: text, blocks };
};
const isQ = (form) => ['q', 'pastQ', 'negQ'].includes(form);
const end = (form) => (isQ(form) ? '?' : '.');
const esQ = (s, q) => (q ? `¿${s}?` : `${s}.`);

// ---------- 人称 ----------
// en：英语的主格 / 宾格 / be 动词；es：西语的主语、ser、dar、间接宾语代词（me / te / se…）
export const PESSOAS = [
  { id: 'eu', s: 'eu', ser: 'sou', serP: 'era', dar: 'dou', darP: 'dei', poder: 'posso', querer: 'quero', ter: 'tenho', ir: 'vou', para: 'mim', zh: '我', ja: '私',
    en: { s: 'I', o: 'me', be: 'am', was: 'was', third: false },
    es: { s: 'yo', ser: 'soy', serP: 'era', dar: 'doy', darP: 'di', poder: 'puedo', querer: 'quiero', tener: 'tengo', ir: 'voy', cl: 'me' } },
  { id: 'voce', s: 'você', ser: 'é', serP: 'era', dar: 'dá', darP: 'deu', poder: 'pode', querer: 'quer', ter: 'tem', ir: 'vai', para: 'você', zh: '你', ja: 'あなた',
    en: { s: 'you', o: 'you', be: 'are', was: 'were', third: false },
    es: { s: 'tú', ser: 'eres', serP: 'eras', dar: 'das', darP: 'diste', poder: 'puedes', querer: 'quieres', tener: 'tienes', ir: 'vas', cl: 'te' } },
  { id: 'ele', s: 'ele', ser: 'é', serP: 'era', dar: 'dá', darP: 'deu', poder: 'pode', querer: 'quer', ter: 'tem', ir: 'vai', para: 'ele', zh: '他', ja: '彼',
    en: { s: 'he', o: 'him', be: 'is', was: 'was', third: true },
    es: { s: 'él', ser: 'es', serP: 'era', dar: 'da', darP: 'dio', poder: 'puede', querer: 'quiere', tener: 'tiene', ir: 'va', cl: 'se', a: 'a él' } },
  { id: 'ela', s: 'ela', ser: 'é', serP: 'era', dar: 'dá', darP: 'deu', poder: 'pode', querer: 'quer', ter: 'tem', ir: 'vai', para: 'ela', f: true, zh: '她', ja: '彼女',
    en: { s: 'she', o: 'her', be: 'is', was: 'was', third: true },
    es: { s: 'ella', ser: 'es', serP: 'era', dar: 'da', darP: 'dio', poder: 'puede', querer: 'quiere', tener: 'tiene', ir: 'va', cl: 'se', a: 'a ella' } },
  { id: 'nos', s: 'nós', ser: 'somos', serP: 'éramos', dar: 'damos', darP: 'demos', poder: 'podemos', querer: 'queremos', ter: 'temos', ir: 'vamos', para: 'nós', pl: true, zh: '我们', ja: '私たち',
    en: { s: 'we', o: 'us', be: 'are', was: 'were', third: false },
    es: { s: 'nosotros', ser: 'somos', serP: 'éramos', dar: 'damos', darP: 'dimos', poder: 'podemos', querer: 'queremos', tener: 'tenemos', ir: 'vamos', cl: 'nos' } },
  { id: 'eles', s: 'eles', ser: 'são', serP: 'eram', dar: 'dão', darP: 'deram', poder: 'podem', querer: 'querem', ter: 'têm', ir: 'vão', para: 'eles', pl: true, zh: '他们', ja: '彼ら',
    en: { s: 'they', o: 'them', be: 'are', was: 'were', third: false },
    es: { s: 'ellos', ser: 'son', serP: 'eran', dar: 'dan', darP: 'dieron', poder: 'pueden', querer: 'quieren', tener: 'tienen', ir: 'van', cl: 'se', a: 'a ellos' } }
];
const subjG = (S) => G(S.zh, S.en.s, S.ja, S.es.s);
const otherP = (S, key) => PESSOAS.find((p) => p[key] !== S[key] && (S.pl ? !p.pl : p.pl)) || PESSOAS.find((p) => p[key] !== S[key]);

// ---------- 形容词：[阳性, 阴性, 阳性复数, 阴性复数]；ja 是い形容词的词干 ----------
const ADJ = {
  alto: { pt: ['alto', 'alta', 'altos', 'altas'], es: ['alto', 'alta', 'altos', 'altas'], zh: '高', en: 'tall', ja: '背が高' },
  baixo: { pt: ['baixo', 'baixa', 'baixos', 'baixas'], es: ['bajo', 'baja', 'bajos', 'bajas'], zh: '矮', en: 'short', ja: '背が低' },
  jovem: { pt: ['jovem', 'jovem', 'jovens', 'jovens'], es: ['joven', 'joven', 'jóvenes', 'jóvenes'], zh: '年轻', en: 'young', ja: '若' },
  simpatico: { pt: ['simpático', 'simpática', 'simpáticos', 'simpáticas'], es: ['simpático', 'simpática', 'simpáticos', 'simpáticas'], zh: '亲切', en: 'nice', ja: '優し' },
  grande: { pt: ['grande', 'grande', 'grandes', 'grandes'], es: ['grande', 'grande', 'grandes', 'grandes'], zh: '大', en: 'big', ja: '大き' },
  pequeno: { pt: ['pequeno', 'pequena', 'pequenos', 'pequenas'], es: ['pequeño', 'pequeña', 'pequeños', 'pequeñas'], zh: '小', en: 'small', ja: '小さ' },
  novo: { pt: ['novo', 'nova', 'novos', 'novas'], es: ['nuevo', 'nueva', 'nuevos', 'nuevas'], zh: '新', en: 'new', ja: '新し' },
  vermelho: { pt: ['vermelho', 'vermelha', 'vermelhos', 'vermelhas'], es: ['rojo', 'roja', 'rojos', 'rojas'], zh: '红', en: 'red', ja: '赤' },
  caro: { pt: ['caro', 'cara', 'caros', 'caras'], es: ['caro', 'cara', 'caros', 'caras'], zh: '贵', en: 'expensive', ja: '高' }
};
const PEOPLE_ADJ = ['alto', 'baixo', 'jovem', 'simpatico'];
const THING_ADJ = ['grande', 'pequeno', 'novo', 'vermelho', 'caro'];
const idx = (f, pl) => (pl ? 2 : 0) + (f ? 1 : 0);
const agree = (a, f, pl) => ADJ[a].pt[idx(f, pl)];
const agreeEs = (a, f, pl) => ADJ[a].es[idx(f, pl)];
const adjG = (a) => G(ADJ[a].zh, ADJ[a].en, `${ADJ[a].ja}い`, ADJ[a].es[0]);
const JA_END = { pos: 'いです', neg: 'くないです', past: 'かったです', pastNeg: 'くなかったです', q: 'いですか', pastQ: 'かったですか', negQ: 'くないですか' };
// eu / você 男女都可以（alto、alta 都对），错的形式只改单复数
const wrongAgree = (S, a) => {
  if (S.id === 'eu' || S.id === 'voce') return agree(a, S.f, !S.pl);
  const flipped = agree(a, !S.f, S.pl);
  return flipped !== agree(a, S.f, S.pl) ? flipped : agree(a, S.f, !S.pl);
};

const COISAS = [
  { id: 'maca', s: 'a maçã', f: true, zh: '苹果', ja: 'りんご', en: 'the apple', es: 'la manzana' },
  { id: 'carro', s: 'o carro', zh: '车', ja: '車', en: 'the car', es: 'el coche' },
  { id: 'livro', s: 'o livro', zh: '书', ja: '本', en: 'the book', es: 'el libro' },
  { id: 'casa', s: 'a casa', f: true, zh: '房子', ja: '家', en: 'the house', es: 'la casa' }
];

// ---------- 骨架 1：A é B（ser + 形容词） ----------
const S1_SUBJ = [
  ...PESSOAS.map((p) => ({ ...p, adj: PEOPLE_ADJ })),
  ...COISAS.map((x) => ({
    id: x.id, s: x.s, ser: 'é', serP: 'era', f: x.f, zh: x.zh, ja: x.ja, adj: THING_ADJ,
    en: { s: x.en, be: 'is', was: 'was', third: true },
    es: { s: x.es, ser: 'es', serP: 'era' }
  }))
];
const serForm = (S, form) => ({ pos: S.ser, neg: `não ${S.ser}`, past: S.serP, pastNeg: `não ${S.serP}`, q: S.ser, pastQ: S.serP, negQ: `não ${S.ser}` })[form];
const wrongSer = (S, form) => {
  const w = S.pl ? 'é' : S.ser === 'sou' ? 'é' : 'são';
  const wp = S.serP === 'era' ? 'eram' : 'era';
  return { pos: w, neg: `não ${w}`, past: wp, pastNeg: `não ${wp}`, q: w, pastQ: wp, negQ: `não ${w}` }[form];
};
const serG = (form) =>
  ({
    pos: G('是', 'is / am / are', 'です', 'es'),
    neg: G('不是', 'is not', 'ではない', 'no es'),
    past: G('（过去）是', 'was / were', '（過去）', 'era'),
    pastNeg: G('（过去）不是', 'was not', '（過去の否定）', 'no era'),
    q: G('是……吗？', 'is…?', '〜ですか', '¿es…?'),
    pastQ: G('（过去）是……吗？', 'was…?', '（過去）〜ですか', '¿era…?'),
    negQ: G('不是……吗？', "isn't…?", '〜ではないですか', '¿no es…?')
  })[form];
const enBe = (S, form) => {
  const { be, was } = S.en;
  return { pos: be, neg: be === 'am' ? 'am not' : `${be} not`, past: was, pastNeg: `${was} not`, q: be, pastQ: was, negQ: be === 'am' ? "aren't" : `${be}n't` }[form];
};
const esSer = (S, form) => ({ pos: S.es.ser, neg: `no ${S.es.ser}`, past: S.es.serP, pastNeg: `no ${S.es.serP}`, q: S.es.ser, pastQ: S.es.serP, negQ: `no ${S.es.ser}` })[form];
const adjMeaning = (S, a, form) => {
  const q = isQ(form);
  const enS = S.en.s;
  return {
    zh: { pos: `${S.zh}很${ADJ[a].zh}。`, neg: `${S.zh}不${ADJ[a].zh}。`, past: `${S.zh}以前很${ADJ[a].zh}。`, pastNeg: `${S.zh}以前不${ADJ[a].zh}。`, q: `${S.zh}${ADJ[a].zh}吗？`, pastQ: `${S.zh}以前${ADJ[a].zh}吗？`, negQ: `${S.zh}不${ADJ[a].zh}吗？` }[form],
    en: q ? `${cap(enBe(S, form))} ${enS} ${ADJ[a].en}?` : `${cap(enS)} ${enBe(S, form)} ${ADJ[a].en}.`,
    ja: `${S.ja}は${ADJ[a].ja}${JA_END[form]}${q ? '？' : '。'}`,
    es: esQ(cap(`${S.es.s} ${esSer(S, form)} ${agreeEs(a, S.f, S.pl)}`), q)
  };
};
const adjSentence = (c, form) => {
  const S = c.A;
  const a = c.B.id;
  const out = sentence([{ r: 'subj', t: S.s, g: subjG(S) }, { r: 'be', t: serForm(S, form), g: serG(form) }, { r: 'comp', t: agree(a, S.f, S.pl), g: adjG(a) }], isQ(form));
  out.meaning = adjMeaning(S, a, form);
  return out;
};
const comboS1 = (rng) => {
  const A = pick(S1_SUBJ, rng);
  return { A, B: { id: pick(A.adj, rng) } };
};
const S1 = {
  id: 'pt1',
  pattern: 'A + ser (sou / é / são…) + B',
  slots: { A: S1_SUBJ, B: Object.keys(ADJ).map((id) => ({ id, ...ADJ[id], es: ADJ[id].es[0] })) },
  pronounSlot: 'A',
  pronounIds: PESSOAS.map((p) => p.id),
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'pastNeg'] },
  combo: comboS1,
  make: adjSentence,
  wrongs: (c, form) => {
    const S = c.A;
    const a = c.B.id;
    const right = agree(a, S.f, S.pl);
    return [`${cap(S.s)} ${wrongSer(S, form)} ${right}${end(form)}`, `${cap(S.s)} ${serForm(S, form)} ${wrongAgree(S, a)}${end(form)}`, `${cap(S.s)} ${right}${end(form)}`];
  },
  tiles: (c, form) => {
    const S = c.A;
    const a = c.B.id;
    return { answer: [cap(S.s), serForm(S, form), `${agree(a, S.f, S.pl)}${end(form)}`], extra: [wrongSer(S, form), `${wrongAgree(S, a)}${end(form)}`] };
  },
  expansions: [
    {
      add: G('加上「非常」：muito 放在形容词前面', 'Add "very": muito goes before the adjective', '「とても」を足す：muito は形容詞の前', 'Añade «muy»: muito va delante del adjetivo'),
      base: 'Ela é simpática.',
      good: 'Ela é muito simpática.',
      bad: ['Ela é simpática muito.', 'Muito ela é simpática.'],
      meaning: G('她非常亲切。', 'She is very nice.', '彼女はとても優しいです。', 'Ella es muy simpática.')
    },
    {
      add: G('加上「也」：também 放在动词前面', 'Add "too": também goes before the verb', '「〜も」を足す：também は動詞の前', 'Añade «también»: va delante del verbo'),
      base: 'Eu sou alto.',
      good: 'Eu também sou alto.',
      bad: ['Eu sou também alto também.', 'Também eu sou alto também.'],
      meaning: G('我也个子高。', 'I am tall too.', '私も背が高いです。', 'Yo también soy alto.')
    },
    {
      add: G('描述名词：形容词一般放在名词后面', 'Describe a noun: the adjective usually goes after it', '名詞を説明：形容詞はふつう名詞の後ろ', 'Describir un sustantivo: el adjetivo suele ir detrás'),
      base: 'O carro é caro.',
      good: 'O carro vermelho é caro.',
      bad: ['O vermelho carro é caro.', 'O carro é caro vermelho.'],
      meaning: G('那辆红色的车很贵。', 'The red car is expensive.', 'その赤い車は高いです。', 'El coche rojo es caro.')
    }
  ]
};

// ---------- 骨架 7：A é B?（问句和回答：语序不变，句尾升调） ----------
const swapP = (S) => (S.id === 'eu' ? PESSOAS[1] : S.id === 'voce' ? PESSOAS[0] : S);
const ptAnswerOptions = (c, yes) => {
  const S = c.A;
  const a = c.B.id;
  const me = swapP(S);
  const adj = agree(a, S.f, S.pl);
  const right = yes ? `Sim, ${me.ser} ${adj}.` : `Não, não ${me.ser} ${adj}.`;
  const wrong = [
    yes ? `Sim, não ${me.ser} ${adj}.` : `Não, ${me.ser} ${adj}.`,
    yes ? `Sim, ${me.ser} ${wrongAgree(S, a)}.` : `Não, não ${me.ser} ${wrongAgree(S, a)}.`,
    S.id === 'eu' || S.id === 'voce'
      ? yes
        ? `Sim, ${S.s} ${S.ser} ${adj}.`
        : `Não, ${S.s} não ${S.ser} ${adj}.`
      : yes
        ? `Sim, ${wrongSer(S, 'pos')} ${adj}.`
        : `Não, não ${wrongSer(S, 'pos')} ${adj}.`
  ].filter((x) => x !== right);
  return { correct: right, wrong: [...new Set(wrong)] };
};
const S7 = {
  id: 'pt7',
  pattern: 'A + ser + B?',
  slots: S1.slots,
  pronounSlot: 'A',
  pronounIds: S1.pronounIds,
  answers: true,
  answerOptions: ptAnswerOptions,
  forms: { A: ['q'], B: ['q', 'pastQ', 'negQ'] },
  combo: comboS1,
  make: adjSentence,
  wrongs: (c, form) => {
    const S = c.A;
    const a = c.B.id;
    const v = serForm(S, form);
    // 用错变位、形容词不配、像西语那样把动词提前加倒问号
    return [`${cap(S.s)} ${wrongSer(S, form)} ${agree(a, S.f, S.pl)}?`, `${cap(S.s)} ${v} ${wrongAgree(S, a)}?`, `¿${cap(v)} ${S.s} ${agree(a, S.f, S.pl)}?`];
  },
  tiles: (c, form) => {
    const S = c.A;
    const a = c.B.id;
    return { answer: [cap(S.s), serForm(S, form), `${agree(a, S.f, S.pl)}?`], extra: [wrongSer(S, form), `${wrongAgree(S, a)}?`] };
  },
  expansions: [
    {
      add: G('加上「现在」：agora 放在句尾', 'Add "now": agora goes at the end', '「今」を足す：agora は文末', 'Añade «ahora»: agora va al final'),
      base: 'O carro é caro?',
      good: 'O carro é caro agora?',
      bad: ['O carro agora é caro agora?', 'Agora o carro é agora caro?'],
      meaning: G('那辆车现在贵吗？', 'Is the car expensive now?', 'その車は今高いですか？', '¿El coche es caro ahora?')
    },
    {
      add: G('加上「非常」：muito 放在形容词前面', 'Add "very": muito goes before the adjective', '「とても」を足す：muito は形容詞の前', 'Añade «muy»: muito va delante del adjetivo'),
      base: 'Você é alto?',
      good: 'Você é muito alto?',
      bad: ['Você é alto muito?', 'Muito você é alto?'],
      meaning: G('你个子很高吗？', 'Are you very tall?', 'あなたはとても背が高いですか？', '¿Eres muy alto?')
    },
    {
      add: G('加上「也」：também 放在动词前面', 'Add "too": também goes before the verb', '「〜も」を足す：também は動詞の前', 'Añade «también»: va delante del verbo'),
      base: 'Ela é simpática?',
      good: 'Ela também é simpática?',
      bad: ['Ela é simpática também também?', 'Também ela é também simpática?'],
      meaning: G('她也很亲切吗？', 'Is she nice too?', '彼女も優しいですか？', '¿Ella también es simpática?')
    }
  ]
};

// ---------- 骨架 2：Este é meu livro / É o livro do João ----------
const DEMOS = [
  { id: 'este', m: 'este', f: 'esta', zh: '这', en: 'this', ja: 'これ', es: ['este', 'esta'] },
  { id: 'esse', m: 'esse', f: 'essa', zh: '那', en: 'that', ja: 'それ', es: ['ese', 'esa'] },
  { id: 'it', m: '', f: '', zh: '这', en: 'it', ja: 'それ', es: ['', ''], label: G('（不说主语）', '(no subject)', '（主語なし）', '(sin sujeto)') }
];
const DONOS = [
  { id: 'meu', pre: ['meu', 'minha'], wrong: 'eu', zh: '我的', en: 'my', ja: '私の', es: 'mi', esPre: ['mi', 'mi'] },
  { id: 'seu', pre: ['seu', 'sua'], wrong: 'você', zh: '你的', en: 'your', ja: 'あなたの', es: 'tu', esPre: ['tu', 'tu'] },
  { id: 'nosso', pre: ['nosso', 'nossa'], wrong: 'nós', zh: '我们的', en: 'our', ja: '私たちの', es: 'nuestro', esPre: ['nuestro', 'nuestra'] },
  { id: 'dele', post: 'dele', wrong: 'ele', zh: '他的', en: 'his', ja: '彼の', es: 'de él', esPost: 'de él' },
  { id: 'joao', post: 'do João', wrong: 'João', zh: '若昂的', en: "João's", ja: 'ジョアンの', es: 'de João', esPost: 'de João' },
  { id: 'maria', post: 'da Maria', wrong: 'Maria', zh: '玛丽亚的', en: "Maria's", ja: 'マリアの', es: 'de María', esPost: 'de María' }
];
const ITENS = [
  { id: 'livro', n: 'livro', zh: '书', en: 'book', ja: '本', es: 'libro' },
  { id: 'carro', n: 'carro', zh: '车', en: 'car', ja: '車', es: 'coche' },
  { id: 'celular', n: 'celular', zh: '手机', en: 'phone', ja: '携帯電話', es: 'móvil' },
  { id: 'casa', n: 'casa', f: true, zh: '房子', en: 'house', ja: '家', es: 'casa' },
  { id: 'mesa', n: 'mesa', f: true, zh: '桌子', en: 'table', ja: 'テーブル', es: 'mesa' },
  { id: 'chave', n: 'chave', f: true, zh: '钥匙', en: 'key', ja: 'かぎ', es: 'llave' }
];
const art = (C) => (C.f ? 'a' : 'o');
// meu / minha 放在名词前（巴西口语常省掉冠词）；dele、do João 放在名词后，名词前要有冠词
const possNP = (B, C) => (B.pre ? `${B.pre[C.f ? 1 : 0]} ${C.n}` : `${art(C)} ${C.n} ${B.post}`);
const possNPes = (B, C) => (B.esPre ? `${B.esPre[C.f ? 1 : 0]} ${C.es}` : `${C.f ? 'la' : 'el'} ${C.es} ${B.esPost}`);
const possSentence = (c, form) => {
  const { A, B, C } = c;
  const q = form === 'q';
  const dem = C.f ? A.f : A.m;
  const parts = [];
  if (dem) parts.push({ r: 'subj', t: dem, g: G(A.zh, A.en, A.ja, A.es[C.f ? 1 : 0]) });
  parts.push(
    { r: 'be', t: form === 'neg' ? 'não é' : 'é', g: form === 'neg' ? G('不是', 'is not', 'ではない', 'no es') : G('是', 'is', 'です', 'es') },
    { r: 'comp', t: possNP(B, C), g: G(`${B.zh}${C.zh}`, `${B.en} ${C.en}`, `${B.ja}${C.ja}`, possNPes(B, C)) }
  );
  const out = sentence(parts, q);
  const demEs = A.es[C.f ? 1 : 0];
  const esCore = `${demEs ? `${demEs} ` : ''}${form === 'neg' ? 'no es' : 'es'} ${possNPes(B, C)}`;
  out.meaning = {
    zh: { pos: `${A.zh}是${B.zh}${C.zh}。`, neg: `${A.zh}不是${B.zh}${C.zh}。`, q: `${A.zh}是${B.zh}${C.zh}吗？` }[form],
    en: { pos: `${cap(A.en)} is ${B.en} ${C.en}.`, neg: `${cap(A.en)} is not ${B.en} ${C.en}.`, q: `Is ${A.en} ${B.en} ${C.en}?` }[form],
    ja: { pos: `${A.ja}は${B.ja}${C.ja}です。`, neg: `${A.ja}は${B.ja}${C.ja}ではありません。`, q: `${A.ja}は${B.ja}${C.ja}ですか？` }[form],
    es: esQ(cap(esCore), q)
  };
  return out;
};
const S2 = {
  id: 'pt2',
  pattern: 'Este é meu + B / É o + B + do João',
  slots: { A: DEMOS, B: DONOS, C: ITENS },
  pronounSlot: 'B',
  forms: { A: ['pos'], B: ['pos', 'neg', 'q'] },
  combo: (rng) => ({ A: pick(DEMOS, rng), B: pick(DONOS, rng), C: pick(ITENS, rng) }),
  make: possSentence,
  wrongs: (c, form) => {
    const { A, B, C } = c;
    const dem = C.f ? A.f : A.m;
    const wrongDem = C.f ? A.m : A.f;
    const v = form === 'neg' ? 'não é' : 'é';
    const head = (d) => (d ? `${cap(d)} ${v}` : cap(v));
    const e = form === 'q' ? '?' : '.';
    const out = [];
    // 用主格代词当「谁的」（Este é eu livro / É o livro João）
    out.push(B.pre ? `${head(dem)} ${B.wrong} ${C.n}${e}` : `${head(dem)} ${art(C)} ${C.n} ${B.wrong}${e}`);
    // 阴阳性不对（Esta é meu livro / É o casa dele）
    if (wrongDem) out.push(`${head(wrongDem)} ${possNP(B, C)}${e}`);
    else out.push(`${head(dem)} ${B.pre ? `${B.pre[C.f ? 0 : 1]} ${C.n}` : `${C.f ? 'o' : 'a'} ${C.n} ${B.post}`}${e}`);
    // 位置不对（Este é livro meu / É dele o livro）
    out.push(`${head(dem)} ${B.pre ? `${C.n} ${B.pre[C.f ? 1 : 0]}` : `${B.post} ${art(C)} ${C.n}`}${e}`);
    return out;
  },
  tiles: (c, form) => {
    const { A, B, C } = c;
    const dem = C.f ? A.f : A.m;
    const v = form === 'neg' ? 'não é' : 'é';
    const e = form === 'q' ? '?' : '.';
    const answer = [...(dem ? [cap(dem)] : []), dem ? v : cap(v), `${possNP(B, C)}${e}`];
    const badNP = B.pre ? `${B.pre[C.f ? 0 : 1]} ${C.n}` : `${C.f ? 'o' : 'a'} ${C.n} ${B.post}`;
    return { answer, extra: [B.wrong, `${badNP}${e}`] };
  },
  expansions: [
    {
      add: G('加上形容词：novo 放在名词后面', 'Add an adjective: novo goes after the noun', '形容詞を足す：novo は名詞の後ろ', 'Añade un adjetivo: novo va detrás del sustantivo'),
      base: 'Este é meu livro.',
      good: 'Este é meu livro novo.',
      bad: ['Este é novo meu livro.', 'Este novo é meu livro.'],
      meaning: G('这是我的新书。', 'This is my new book.', 'これは私の新しい本です。', 'Este es mi libro nuevo.')
    },
    {
      add: G('问「谁的？」：De quem…?', 'Ask "whose?": De quem…?', '「だれの？」と聞く：De quem…?', 'Pregunta «¿de quién?»: De quem…?'),
      base: 'É o carro do João.',
      good: 'De quem é o carro?',
      bad: ['Quem de é o carro?', 'É de quem o carro de?'],
      meaning: G('这是谁的车？', 'Whose car is it?', 'それはだれの車ですか？', '¿De quién es el coche?')
    },
    {
      add: G('加上「也」：também 放在动词前面', 'Add "too": também goes before the verb', '「〜も」を足す：também は動詞の前', 'Añade «también»: va delante del verbo'),
      base: 'Essa é minha chave.',
      good: 'Essa também é minha chave.',
      bad: ['Essa é minha também chave.', 'Essa é minha chave também também.'],
      meaning: G('那也是我的钥匙。', 'That is my key too.', 'それも私のかぎです。', 'Esa también es mi llave.')
    }
  ]
};

// ---------- 骨架 8：复数 As maçãs são vermelhas ----------
const DETS = [
  { id: 'os', m: 'os', f: 'as', zh: '', en: 'the', ja: 'その', es: ['los', 'las'], label: G('os / as（特指）', 'os / as (the)', 'os / as（その）', 'os / as (los / las)') },
  { id: 'estes', m: 'estes', f: 'estas', zh: '这些', en: 'these', ja: 'この', es: ['estos', 'estas'], label: G('这些', 'these', 'これらの', 'estos') },
  { id: 'esses', m: 'esses', f: 'essas', zh: '那些', en: 'those', ja: 'あの', es: ['esos', 'esas'], label: G('那些', 'those', 'あれらの', 'esos') }
];
const PLURAIS = [
  { id: 'macas', n: 'maçãs', f: true, zh: '苹果', en: 'apples', ja: 'りんご', es: 'manzanas' },
  { id: 'livros', n: 'livros', zh: '书', en: 'books', ja: '本', es: 'libros' },
  { id: 'carros', n: 'carros', zh: '车', en: 'cars', ja: '車', es: 'coches' },
  { id: 'casas', n: 'casas', f: true, zh: '房子', en: 'houses', ja: '家', es: 'casas' }
];
const SAO = { pos: 'são', neg: 'não são', past: 'eram', q: 'são' };
const SON = { pos: 'son', neg: 'no son', past: 'eran', q: 'son' };
const SG_VERB = { pos: 'é', neg: 'não é', past: 'era', q: 'é' };
const pluralSentence = (c, form) => {
  const { D, N } = c;
  const a = c.B.id;
  const det = N.f ? D.f : D.m;
  const detEs = D.es[N.f ? 1 : 0];
  const q = form === 'q';
  const out = sentence(
    [
      { r: 'subj', t: `${det} ${N.n}`, g: G(`${D.zh}${N.zh}`, `${D.en} ${N.en}`, `${D.ja}${N.ja}`, `${detEs} ${N.es}`) },
      { r: 'be', t: SAO[form], g: { pos: G('是（复数 são）', 'are', 'です（複数）', 'son'), neg: G('不是', 'are not', 'ではない', 'no son'), past: G('（过去）是', 'were', '（過去）', 'eran'), q: G('是……吗？', 'are…?', '〜ですか', '¿son…?') }[form] },
      { r: 'comp', t: agree(a, N.f, true), g: adjG(a) }
    ],
    q
  );
  out.meaning = {
    zh: { pos: `${D.zh}${N.zh}都很${ADJ[a].zh}。`, neg: `${D.zh}${N.zh}都不${ADJ[a].zh}。`, past: `${D.zh}${N.zh}以前都很${ADJ[a].zh}。`, q: `${D.zh}${N.zh}都${ADJ[a].zh}吗？` }[form],
    en: { pos: `${cap(D.en)} ${N.en} are ${ADJ[a].en}.`, neg: `${cap(D.en)} ${N.en} are not ${ADJ[a].en}.`, past: `${cap(D.en)} ${N.en} were ${ADJ[a].en}.`, q: `Are ${D.en} ${N.en} ${ADJ[a].en}?` }[form],
    ja: `${D.ja}${N.ja}は${ADJ[a].ja}${JA_END[form]}${q ? '？' : '。'}`,
    es: esQ(cap(`${detEs} ${N.es} ${SON[form]} ${agreeEs(a, N.f, true)}`), q)
  };
  return out;
};
const sgDet = (D, N) => ({ os: N.f ? 'a' : 'o', estes: N.f ? 'esta' : 'este', esses: N.f ? 'essa' : 'esse' })[D.id];
const S8 = {
  id: 'pt8',
  pattern: 'Os / Estes + substantivos + são + B',
  slots: { D: DETS, N: PLURAIS, B: THING_ADJ.map((id) => ({ id, ...ADJ[id], es: ADJ[id].es[0] })) },
  pronounSlot: 'D',
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'q'] },
  combo: (rng) => ({ D: pick(DETS, rng), N: pick(PLURAIS, rng), B: { id: pick(THING_ADJ, rng) } }),
  make: pluralSentence,
  wrongs: (c, form) => {
    const { D, N } = c;
    const a = c.B.id;
    const det = N.f ? D.f : D.m;
    const e = form === 'q' ? '?' : '.';
    return [`${cap(det)} ${N.n} ${SG_VERB[form]} ${agree(a, N.f, true)}${e}`, `${cap(det)} ${N.n} ${SAO[form]} ${agree(a, N.f, false)}${e}`, `${cap(sgDet(D, N))} ${N.n} ${SAO[form]} ${agree(a, N.f, true)}${e}`];
  },
  tiles: (c, form) => {
    const { D, N } = c;
    const a = c.B.id;
    const det = N.f ? D.f : D.m;
    const e = form === 'q' ? '?' : '.';
    return { answer: [cap(det), N.n, SAO[form], `${agree(a, N.f, true)}${e}`], extra: [SG_VERB[form], `${agree(a, N.f, false)}${e}`] };
  },
  expansions: [
    {
      add: G('加上「所有的」：todas 放在 as 前面', 'Add "all": todas goes before as', '「全部の」を足す：todas は as の前', 'Añade «todas»: va delante de as'),
      base: 'As maçãs são vermelhas.',
      good: 'Todas as maçãs são vermelhas.',
      bad: ['As todas maçãs são vermelhas.', 'As maçãs todas são vermelhas todas.'],
      meaning: G('所有的苹果都是红的。', 'All the apples are red.', 'りんごは全部赤いです。', 'Todas las manzanas son rojas.')
    },
    {
      add: G('加上地点：da mesa 放在名词后面（de + a = da）', 'Add a place: da mesa goes after the noun (de + a = da)', '場所を足す：da mesa は名詞の後ろ（de + a = da）', 'Añade un lugar: da mesa va detrás (de + a = da)'),
      base: 'Os livros são novos.',
      good: 'Os livros da mesa são novos.',
      bad: ['Os da mesa livros são novos.', 'Os livros são da mesa novos.'],
      meaning: G('桌上的书是新的。', 'The books on the table are new.', 'テーブルの上の本は新しいです。', 'Los libros de la mesa son nuevos.')
    },
    {
      add: G('加上「非常」：muito 放在形容词前面', 'Add "very": muito goes before the adjective', '「とても」を足す：muito は形容詞の前', 'Añade «muy»: muito va delante del adjetivo'),
      base: 'Estes carros são caros.',
      good: 'Estes carros são muito caros.',
      bad: ['Estes muito carros são caros.', 'Estes carros são caros muito.'],
      meaning: G('这些车非常贵。', 'These cars are very expensive.', 'この車はとても高いです。', 'Estos coches son muy caros.')
    }
  ]
};

// ---------- 骨架 3：Eu dou a maçã para o João（dar 的变位） ----------
const RECEBEDORES = [
  { id: 'joao', t: 'para o João', zh: '若昂', en: 'João', ja: 'ジョアン', es: 'a João' },
  { id: 'maria', t: 'para a Maria', zh: '玛丽亚', en: 'Maria', ja: 'マリア', es: 'a María' },
  { id: 'mae', t: 'para a minha mãe', zh: '我妈妈', en: 'my mother', ja: '母', es: 'a mi madre' },
  { id: 'professor', t: 'para o professor', zh: '老师', en: 'the teacher', ja: '先生', es: 'al profesor' }
];
const PRESENTES = [
  { id: 'maca', t: 'a maçã', f: true, zh: '苹果', en: 'the apple', ja: 'りんご', es: 'la manzana' },
  { id: 'livro', t: 'um livro', zh: '一本书', en: 'a book', ja: '本', es: 'un libro' },
  { id: 'dinheiro', t: 'o dinheiro', zh: '钱', en: 'the money', ja: 'お金', es: 'el dinero' },
  { id: 'chave', t: 'a chave', f: true, zh: '钥匙', en: 'the key', ja: 'かぎ', es: 'la llave' }
];
const darForm = (S, form) => ({ pos: S.dar, neg: `não ${S.dar}`, past: S.darP, q: S.dar })[form];
const darG = (form) => ({ pos: G('给', 'give(s)', 'あげる', 'da / doy'), neg: G('不给', "don't give", 'あげない', 'no da'), past: G('给了（过去）', 'gave', 'あげた', 'dio / di'), q: G('给', 'give', 'あげる', 'da / doy') })[form];
const enGive = (S, form) => ({ pos: S.en.third ? 'gives' : 'give', neg: `${S.en.third ? "doesn't" : "don't"} give`, past: 'gave' })[form];
const JA_GIVE = { pos: 'あげます。', neg: 'あげません。', past: 'あげました。', q: 'あげますか？' };
const daSentence = (c, form) => {
  const { A: S, R, T } = c;
  const q = form === 'q';
  const out = sentence(
    [
      { r: 'subj', t: S.s, g: subjG(S) },
      { r: 'verb', t: darForm(S, form), g: darG(form) },
      { r: 'obj', t: T.t, g: G(T.zh, T.en, `${T.ja}を`, T.es) },
      { r: 'recv', t: R.t, g: G(`给${R.zh}（para = 给）`, `to ${R.en} (para = to)`, `${R.ja}に（para ＝〜に）`, `${R.es} (para = a)`) }
    ],
    q
  );
  const es = S.es;
  const esVerb = { pos: es.dar, neg: `no le ${es.dar}`, past: es.darP, q: es.dar }[form];
  out.meaning = {
    zh: { pos: `${S.zh}给${R.zh}${T.zh}。`, neg: `${S.zh}不给${R.zh}${T.zh}。`, past: `${S.zh}给了${R.zh}${T.zh}。`, q: `${S.zh}给${R.zh}${T.zh}吗？` }[form],
    en: q ? `${S.en.third ? 'Does' : 'Do'} ${S.en.s} give ${R.en} ${T.en}?` : `${cap(S.en.s)} ${enGive(S, form)} ${R.en} ${T.en}.`,
    ja: `${S.ja}は${R.ja}に${T.ja}を${JA_GIVE[form]}`,
    es: esQ(cap(`${es.s} ${form === 'neg' ? '' : 'le '}${esVerb} ${T.es} ${R.es}`), q)
  };
  return out;
};
const otherDar = (S, form) => {
  const o = otherP(S, form === 'past' ? 'darP' : 'dar');
  return form === 'past' ? o.darP : o.dar;
};
const S3 = {
  id: 'pt3',
  pattern: 'A + dar + algo + para alguém',
  slots: { A: PESSOAS, R: RECEBEDORES, T: PRESENTES },
  pronounSlot: 'A',
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'q'] },
  combo: (rng) => ({ A: pick(PESSOAS, rng), R: pick(RECEBEDORES, rng), T: pick(PRESENTES, rng) }),
  make: daSentence,
  wrongs: (c, form) => {
    const { A: S, R, T } = c;
    const s = cap(S.s);
    const no = form === 'neg' ? 'não ' : '';
    const v = darForm(S, form);
    const e = form === 'q' ? '?' : '.';
    return [
      `${s} ${no}${otherDar(S, form)} ${T.t} ${R.t}${e}`,
      // 漏了 para（Eu dou a maçã o João）
      `${s} ${v} ${T.t} ${R.t.replace(/^para /, '')}${e}`,
      // 否定放错（Eu dou não…）或者语序乱（Eu a maçã dou…）
      form === 'neg' ? `${s} ${S.dar} não ${T.t} ${R.t}.` : `${s} ${T.t} ${v} ${R.t}${e}`
    ];
  },
  tiles: (c, form) => {
    const { A: S, R, T } = c;
    return { answer: [cap(S.s), darForm(S, form), T.t, `${R.t}${form === 'q' ? '?' : '.'}`], extra: [otherDar(S, form)] };
  },
  expansions: [
    {
      add: G('加上「每天」：todos os dias 放在句尾', 'Add "every day": todos os dias goes at the end', '「毎日」を足す：todos os dias は文末', 'Añade «todos los días»: va al final'),
      base: 'Eu dou a maçã para o João.',
      good: 'Eu dou a maçã para o João todos os dias.',
      bad: ['Eu dou todos os dias a maçã para o João todos.', 'Eu todos dou a maçã para o João os dias.'],
      meaning: G('我每天把苹果给若昂。', 'I give João the apple every day.', '私は毎日ジョアンにりんごをあげます。', 'Le doy la manzana a João todos los días.')
    },
    {
      add: G('加上地点：na escola 放在句尾（em + a = na）', 'Add a place: na escola goes at the end (em + a = na)', '場所を足す：na escola は文末（em + a = na）', 'Añade un lugar: na escola va al final (em + a = na)'),
      base: 'Ela dá um livro para a Maria.',
      good: 'Ela dá um livro para a Maria na escola.',
      bad: ['Ela na escola dá um livro para a Maria na.', 'Ela dá na um livro escola para a Maria.'],
      meaning: G('她在学校给玛丽亚一本书。', 'She gives Maria a book at school.', '彼女は学校でマリアに本をあげます。', 'Ella le da un libro a María en la escuela.')
    },
    {
      add: G('加上形容词：vermelha 放在 maçã 后面', 'Add an adjective: vermelha goes after maçã', '形容詞を足す：vermelha は maçã の後ろ', 'Añade un adjetivo: vermelha va detrás de maçã'),
      base: 'Nós damos a maçã para o professor.',
      good: 'Nós damos a maçã vermelha para o professor.',
      bad: ['Nós damos a vermelha maçã para o professor vermelha.', 'Nós damos a maçã para o professor vermelha.'],
      meaning: G('我们把红苹果给老师。', 'We give the teacher the red apple.', '私たちは先生に赤いりんごをあげます。', 'Le damos la manzana roja al profesor.')
    }
  ]
};

// ---------- 骨架 5：Ele a dá para mim（宾语代词放在动词前，para 后面用 mim） ----------
const COISAS_OBJ = [
  { id: 'livro', cl: 'o', zh: '书', en: 'the book', ja: '本', es: 'lo' },
  { id: 'dinheiro', cl: 'o', zh: '钱', en: 'the money', ja: 'お金', es: 'lo' },
  { id: 'maca', cl: 'a', zh: '苹果', en: 'the apple', ja: 'りんご', es: 'la' },
  { id: 'chave', cl: 'a', zh: '钥匙', en: 'the key', ja: 'かぎ', es: 'la' }
];
const okPair = (A, O) => A.id !== O.id && !((A.id === 'eu' && O.id === 'nos') || (A.id === 'nos' && O.id === 'eu'));
const cloSentence = (c, form) => {
  const { A: S, O, T } = c;
  const q = form === 'q';
  const verb = form === 'past' ? S.darP : S.dar;
  const no = form === 'neg';
  const out = sentence(
    [
      { r: 'subj', t: S.s, g: subjG(S) },
      {
        r: 'obj',
        t: `${no ? 'não ' : ''}${T.cl}`,
        g: G(`${no ? '不 + ' : ''}它（${T.zh}，放在动词前）`, `${no ? 'not + ' : ''}it (${T.en}, before the verb)`, `${no ? '否定 + ' : ''}それ（${T.ja}）を（動詞の前）`, `${no ? 'no + ' : ''}${T.es} (antes del verbo)`)
      },
      { r: 'verb', t: verb, g: darG(no ? 'pos' : form) },
      { r: 'recv', t: `para ${O.para}`, g: G(`给${O.zh}${O.id === 'eu' ? '（para 后面用 mim）' : ''}`, `to ${O.en.o}${O.id === 'eu' ? ' (mim after para)' : ''}`, `${O.ja}に${O.id === 'eu' ? '（para の後ろは mim）' : ''}`, `a ${O.id === 'eu' ? 'mí (para mim)' : O.es.s}`) }
    ],
    q
  );
  const it = `it (${T.en})`;
  const es = S.es;
  const esVerb = form === 'past' ? es.darP : es.dar;
  const esTail = O.es.a ? ` ${O.es.a}` : '';
  out.meaning = {
    zh: { pos: `${S.zh}把它（${T.zh}）给${O.zh}。`, neg: `${S.zh}不把它（${T.zh}）给${O.zh}。`, past: `${S.zh}把它（${T.zh}）给了${O.zh}。`, q: `${S.zh}把它（${T.zh}）给${O.zh}吗？` }[form],
    en: q ? `${S.en.third ? 'Does' : 'Do'} ${S.en.s} give ${it} to ${O.en.o}?` : `${cap(S.en.s)} ${enGive(S, form === 'neg' ? 'neg' : form)} ${it} to ${O.en.o}.`,
    ja: `${S.ja}は${O.ja}にそれ（${T.ja}）を${JA_GIVE[form]}`,
    es: esQ(cap(`${es.s} ${no ? 'no ' : ''}${O.es.cl} ${T.es} ${esVerb}${esTail}`), q)
  };
  return out;
};
const S5 = {
  id: 'pt5',
  pattern: 'A + o / a + dar + para mim / você / ele…',
  slots: { A: PESSOAS, O: PESSOAS, T: COISAS_OBJ },
  pronounSlot: 'O',
  allowSwap: (c, f) => okPair(c.A, f),
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'q'] },
  combo: (rng) => {
    const A = pick(PESSOAS, rng);
    return { A, O: pick(PESSOAS.filter((p) => okPair(A, p)), rng), T: pick(COISAS_OBJ, rng) };
  },
  make: cloSentence,
  wrongs: (c, form) => {
    const { A: S, O, T } = c;
    const s = cap(S.s);
    const no = form === 'neg' ? 'não ' : '';
    const v = form === 'past' ? S.darP : S.dar;
    const e = form === 'q' ? '?' : '.';
    const wrongCl = T.cl === 'o' ? 'a' : 'o';
    const wrongPara = O.id === 'eu' ? 'eu' : O.id === 'ele' ? 'lhe' : O.id === 'ela' ? 'a' : 'mim';
    return [
      // para 后面用错（para eu）
      `${s} ${no}${T.cl} ${v} para ${wrongPara}${e}`,
      // o / a 和东西的阴阳性不一致
      `${s} ${no}${wrongCl} ${v} para ${O.para}${e}`,
      // 代词放在动词后面
      `${s} ${no}${v} ${T.cl} para ${O.para}${e}`
    ];
  },
  tiles: (c, form) => {
    const { A: S, O, T } = c;
    const v = form === 'past' ? S.darP : S.dar;
    return {
      answer: [cap(S.s), `${form === 'neg' ? 'não ' : ''}${T.cl}`, v, `para ${O.para}${form === 'q' ? '?' : '.'}`],
      extra: [T.cl === 'o' ? 'a' : 'o', O.id === 'eu' ? 'para eu' : 'para mim']
    };
  },
  expansions: [
    {
      add: G('加上「马上」：logo 放在句尾', 'Add "right away": logo goes at the end', '「すぐに」を足す：logo は文末', 'Añade «enseguida»: logo va al final'),
      base: 'Ele o dá para mim.',
      good: 'Ele o dá para mim logo.',
      bad: ['Ele o logo dá para mim.', 'Ele logo o dá para logo mim.'],
      meaning: G('他马上把它给我。', 'He gives it to me right away.', '彼はすぐにそれを私にくれます。', 'Él me lo da enseguida.')
    },
    {
      add: G('加上「明天」：amanhã，动词用 vai dar', 'Add "tomorrow": amanhã, and the verb becomes vai dar', '「明日」を足す：amanhã、動詞は vai dar', 'Añade «mañana»: amanhã, y el verbo pasa a vai dar'),
      base: 'Ela a dá para ele.',
      good: 'Ela vai dá-la para ele amanhã.',
      bad: ['Ela vai a dar para ele amanhã a.', 'Ela vai para dá-la ele amanhã.'],
      meaning: G('她明天会把它给他。', 'She is going to give it to him tomorrow.', '彼女は明日それを彼にあげるつもりです。', 'Ella se la va a dar a él mañana.')
    },
    {
      add: G('把 a 换成具体的东西：a chave 放在动词后面', 'Replace a with the thing: a chave goes after the verb', 'a を具体的な物に：a chave は動詞の後ろ', 'Cambia a por la cosa: a chave va detrás del verbo'),
      base: 'Eles a dão para nós.',
      good: 'Eles dão a chave para nós.',
      bad: ['Eles a dão a chave para nós a.', 'Eles a chave dão para nós.'],
      meaning: G('他们把钥匙给我们。', 'They give us the key.', '彼らは私たちにかぎをくれます。', 'Ellos nos dan la llave.')
    }
  ]
};

// ---------- 骨架 9：poder / querer / ter que / ir + 动词原形 ----------
const MODAIS = [
  { id: 'poder', zh: '能', zhNeg: '不能', en: 'can', ja: 'pot', es: 'poder' },
  { id: 'querer', zh: '想', zhNeg: '不想', en: 'want to', ja: 'tai', es: 'querer' },
  { id: 'ter', zh: '必须', zhNeg: '不必', en: 'have to', ja: 'must', es: 'tener que' },
  { id: 'ir', zh: '打算', zhNeg: '不打算', en: 'be going to', ja: 'plan', es: 'ir a' }
];
const VPS = [
  { id: 'comer', t: 'comer a maçã', conj: 'como', zh: '吃苹果', en: 'eat the apple', es: 'comer la manzana', jaObj: 'りんごを', ja: { pot: '食べられ', must: '食べなければ', mustNeg: '食べなくても', tai: '食べた', plan: '食べる' } },
  { id: 'ler', t: 'ler o livro', conj: 'leio', zh: '看这本书', en: 'read the book', es: 'leer el libro', jaObj: 'その本を', ja: { pot: '読め', must: '読まなければ', mustNeg: '読まなくても', tai: '読みた', plan: '読む' } },
  { id: 'ir', t: 'ir para casa', conj: 'vou', zh: '回家', en: 'go home', es: 'ir a casa', jaObj: '家に', ja: { pot: '帰れ', must: '帰らなければ', mustNeg: '帰らなくても', tai: '帰りた', plan: '帰る' } },
  { id: 'comprar', t: 'comprar o carro', conj: 'compro', zh: '买那辆车', en: 'buy the car', es: 'comprar el coche', jaObj: 'その車を', ja: { pot: '買え', must: '買わなければ', mustNeg: '買わなくても', tai: '買いた', plan: '買う' } },
  { id: 'dar', t: 'dá-lo para ele', conj: 'o dou', zh: '把它给他', en: 'give it to him', es: 'dárselo a él', jaObj: '彼にそれを', ja: { pot: 'あげられ', must: 'あげなければ', mustNeg: 'あげなくても', tai: 'あげた', plan: 'あげる' } }
];
const modalPt = (S, M) => ({ poder: S.poder, querer: S.querer, ter: `${S.ter} que`, ir: S.ir })[M.id];
const modalEs = (S, M) => ({ poder: S.es.poder, querer: S.es.querer, ter: `${S.es.tener} que`, ir: `${S.es.ir} a` })[M.id];
const enModal = (S, M, form) => {
  const en = S.en;
  if (M.id === 'querer') return { pos: en.third ? 'wants to' : 'want to', neg: `${en.third ? "doesn't" : "don't"} want to` }[form];
  if (M.id === 'ter') return { pos: en.third ? 'has to' : 'have to', neg: `${en.third ? "doesn't" : "don't"} have to` }[form];
  if (M.id === 'ir') return { pos: `${en.be} going to`, neg: `${en.be === 'am' ? 'am not' : `${en.be}n't`} going to` }[form];
  return { pos: 'can', neg: "can't" }[form];
};
const enModalQ = (S, M, V) => {
  const en = S.en;
  if (M.id === 'querer') return `${en.third ? 'Does' : 'Do'} ${en.s} want to ${V.en}?`;
  if (M.id === 'ter') return `${en.third ? 'Does' : 'Do'} ${en.s} have to ${V.en}?`;
  if (M.id === 'ir') return `${cap(en.be)} ${en.s} going to ${V.en}?`;
  return `Can ${en.s} ${V.en}?`;
};
const jaModal = (M, V, form) =>
  ({
    pot: { pos: `${V.ja.pot}ます`, neg: `${V.ja.pot}ません`, q: `${V.ja.pot}ますか` },
    tai: { pos: `${V.ja.tai}いです`, neg: `${V.ja.tai}くないです`, q: `${V.ja.tai}いですか` },
    must: { pos: `${V.ja.must}なりません`, neg: `${V.ja.mustNeg}いいです`, q: `${V.ja.must}なりませんか` },
    plan: { pos: `${V.ja.plan}つもりです`, neg: `${V.ja.plan}つもりはありません`, q: `${V.ja.plan}つもりですか` }
  })[M.ja][form];
const modalSentence = (c, form) => {
  const { A: S, M, V } = c;
  const q = form === 'q';
  const neg = form === 'neg';
  const out = sentence(
    [
      { r: 'subj', t: S.s, g: subjG(S) },
      {
        r: 'aux',
        t: `${neg ? 'não ' : ''}${modalPt(S, M)}`,
        g: G(neg ? M.zhNeg : M.zh, neg ? enModal(S, M, 'neg') : M.en, { pot: '〜できる', tai: '〜たい', must: '〜なければならない', plan: '〜つもり' }[M.ja], `${neg ? 'no ' : ''}${M.es}`)
      },
      { r: 'verb', t: V.t, g: G(V.zh, V.en, V.jaObj + V.ja.plan, V.es) }
    ],
    q
  );
  out.meaning = {
    zh: { pos: `${S.zh}${M.zh}${V.zh}。`, neg: `${S.zh}${M.zhNeg}${V.zh}。`, q: `${S.zh}${M.zh}${V.zh}吗？` }[form],
    en: q ? enModalQ(S, M, V) : `${cap(S.en.s)} ${enModal(S, M, form)} ${V.en}.`,
    ja: `${S.ja}は${V.jaObj}${jaModal(M, V, form)}${q ? '？' : '。'}`,
    es: esQ(cap(`${S.es.s} ${neg ? 'no ' : ''}${modalEs(S, M)} ${V.es}`), q)
  };
  return out;
};
const S9 = {
  id: 'pt9',
  pattern: 'A + poder / querer / ter que / ir + infinitivo',
  slots: { A: PESSOAS, M: MODAIS, V: VPS },
  pronounSlot: 'A',
  forms: { A: ['pos'], B: ['pos', 'neg', 'q'] },
  combo: (rng) => ({ A: pick(PESSOAS, rng), M: pick(MODAIS, rng), V: pick(VPS, rng) }),
  make: modalSentence,
  wrongs: (c, form) => {
    const { A: S, M, V } = c;
    const s = cap(S.s);
    const no = form === 'neg' ? 'não ' : '';
    const e = form === 'q' ? '?' : '.';
    const mod = modalPt(S, M);
    const other = PESSOAS.find((p) => modalPt(p, M) !== mod && !!p.pl !== !!S.pl) || PESSOAS.find((p) => modalPt(p, M) !== mod);
    const conjV = V.id === 'dar' ? 'o dou para ele' : V.t.replace(/^\S+/, V.conj);
    return [
      // 后面的动词也变了位
      `${s} ${no}${mod} ${conjV}${e}`,
      // 情态动词变错人称
      `${s} ${no}${modalPt(other, M)} ${V.t}${e}`,
      // ir 后面多加 a（西语习惯），ter 后面漏了 que，其余用了原形
      M.id === 'ir' ? `${s} ${no}${S.ir} a ${V.t}${e}` : M.id === 'ter' ? `${s} ${no}${S.ter} ${V.t}${e}` : `${s} ${no}${M.id} ${V.t}${e}`
    ];
  },
  tiles: (c, form) => {
    const { A: S, M, V } = c;
    const other = PESSOAS.find((p) => modalPt(p, M) !== modalPt(S, M) && !!p.pl !== !!S.pl) || PESSOAS.find((p) => modalPt(p, M) !== modalPt(S, M));
    return { answer: [cap(S.s), `${form === 'neg' ? 'não ' : ''}${modalPt(S, M)}`, `${V.t}${form === 'q' ? '?' : '.'}`], extra: [modalPt(other, M)] };
  },
  expansions: [
    {
      add: G('加上「现在」：agora 放在句尾', 'Add "now": agora goes at the end', '「今」を足す：agora は文末', 'Añade «ahora»: agora va al final'),
      base: 'Eu tenho que ir para casa.',
      good: 'Eu tenho que ir para casa agora.',
      bad: ['Eu tenho agora que ir para casa agora.', 'Agora eu tenho que para ir casa.'],
      meaning: G('我现在必须回家。', 'I have to go home now.', '私は今、家に帰らなければなりません。', 'Tengo que ir a casa ahora.')
    },
    {
      add: G('加上原因：porque 引出后面的小句子', 'Add a reason: porque introduces another clause', '理由を足す：porque のあとに小さな文', 'Añade una causa: porque introduce otra oración'),
      base: 'Ela quer comer a maçã.',
      good: 'Ela quer comer a maçã porque está com fome.',
      bad: ['Ela quer comer porque está com fome a maçã.', 'Ela quer comer a maçã porque com fome está.'],
      meaning: G('她想吃苹果，因为她饿了。', 'She wants to eat the apple because she is hungry.', '彼女はおなかがすいているので、りんごを食べたいです。', 'Ella quiere comer la manzana porque tiene hambre.')
    },
    {
      add: G('加上「今天」：hoje 放在句尾', 'Add "today": hoje goes at the end', '「今日」を足す：hoje は文末', 'Añade «hoy»: hoje va al final'),
      base: 'Nós não podemos comprar o carro.',
      good: 'Nós não podemos comprar o carro hoje.',
      bad: ['Nós não hoje podemos comprar o carro.', 'Nós não podemos hoje comprar o carro hoje.'],
      meaning: G('我们今天买不了那辆车。', "We can't buy the car today.", '私たちは今日その車を買えません。', 'No podemos comprar el coche hoy.')
    }
  ]
};

export const PT_SKELETONS = { pt1: S1, pt7: S7, pt2: S2, pt8: S8, pt3: S3, pt5: S5, pt9: S9 };
