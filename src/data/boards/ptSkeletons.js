// 葡语（巴西）棋盘的骨架句：槽位换词，程序生成葡语句子、色块、中文意思和考题。
// 处理 ser 变位、阴阳性和单复数（形容词、este / esta、meu / minha）、dar 的变位、
// 宾语代词 o / a 放在动词前（Ele a dá para mim）、para 后面用 mim。
// 巴西口语里「你」用 você，动词和「他」一样。问句不倒装，只在句尾加问号、语调上扬。
// 目前只给中文母语开放，意思只写 zh。返回的句子放在 ja 字段（和其他骨架共用一套出题程序）。

const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const Z = (zh) => ({ zh });
const sentence = (parts, q) => {
  const text = cap(parts.map((p) => p.t).join(' ')) + (q ? '?' : '.');
  const blocks = parts.map((p, i) => ({ r: p.r, m: (i === 0 ? cap(p.t) : p.t) + (i === parts.length - 1 ? (q ? '?' : '.') : ''), g: p.g }));
  return { text, ja: text, blocks };
};
const isQ = (form) => ['q', 'pastQ', 'negQ'].includes(form);

// ---------- 人称 ----------
export const PESSOAS = [
  { id: 'eu', s: 'eu', ser: 'sou', serP: 'era', dar: 'dou', darP: 'dei', poder: 'posso', querer: 'quero', ter: 'tenho', ir: 'vou', para: 'mim', zh: '我' },
  { id: 'voce', s: 'você', ser: 'é', serP: 'era', dar: 'dá', darP: 'deu', poder: 'pode', querer: 'quer', ter: 'tem', ir: 'vai', para: 'você', zh: '你' },
  { id: 'ele', s: 'ele', ser: 'é', serP: 'era', dar: 'dá', darP: 'deu', poder: 'pode', querer: 'quer', ter: 'tem', ir: 'vai', para: 'ele', zh: '他' },
  { id: 'ela', s: 'ela', ser: 'é', serP: 'era', dar: 'dá', darP: 'deu', poder: 'pode', querer: 'quer', ter: 'tem', ir: 'vai', para: 'ela', f: true, zh: '她' },
  { id: 'nos', s: 'nós', ser: 'somos', serP: 'éramos', dar: 'damos', darP: 'demos', poder: 'podemos', querer: 'queremos', ter: 'temos', ir: 'vamos', para: 'nós', pl: true, zh: '我们' },
  { id: 'eles', s: 'eles', ser: 'são', serP: 'eram', dar: 'dão', darP: 'deram', poder: 'podem', querer: 'querem', ter: 'têm', ir: 'vão', para: 'eles', pl: true, zh: '他们' }
];
// 用错的变位：换成另一个人称（单数 ↔ 复数）
const otherP = (S, key) => PESSOAS.find((p) => p[key] !== S[key] && (S.pl ? !p.pl : p.pl)) || PESSOAS.find((p) => p[key] !== S[key]);

// ---------- 形容词：[阳性, 阴性, 阳性复数, 阴性复数] ----------
const ADJ = {
  alto: { pt: ['alto', 'alta', 'altos', 'altas'], zh: '高', people: true },
  baixo: { pt: ['baixo', 'baixa', 'baixos', 'baixas'], zh: '矮', people: true },
  jovem: { pt: ['jovem', 'jovem', 'jovens', 'jovens'], zh: '年轻', people: true },
  simpatico: { pt: ['simpático', 'simpática', 'simpáticos', 'simpáticas'], zh: '亲切', people: true },
  grande: { pt: ['grande', 'grande', 'grandes', 'grandes'], zh: '大' },
  pequeno: { pt: ['pequeno', 'pequena', 'pequenos', 'pequenas'], zh: '小' },
  novo: { pt: ['novo', 'nova', 'novos', 'novas'], zh: '新' },
  vermelho: { pt: ['vermelho', 'vermelha', 'vermelhos', 'vermelhas'], zh: '红' },
  caro: { pt: ['caro', 'cara', 'caros', 'caras'], zh: '贵' }
};
const PEOPLE_ADJ = ['alto', 'baixo', 'jovem', 'simpatico'];
const THING_ADJ = ['grande', 'pequeno', 'novo', 'vermelho', 'caro'];
const agree = (a, f, pl) => ADJ[a].pt[(pl ? 2 : 0) + (f ? 1 : 0)];
// eu / você 男女都可以（alto、alta 都对），错的形式只改单复数
const wrongAgree = (S, a) => {
  if (S.id === 'eu' || S.id === 'voce') return agree(a, S.f, !S.pl);
  const flipped = agree(a, !S.f, S.pl);
  return flipped !== agree(a, S.f, S.pl) ? flipped : agree(a, S.f, !S.pl);
};

const COISAS = [
  { id: 'maca', s: 'a maçã', f: true, zh: '苹果' },
  { id: 'carro', s: 'o carro', zh: '车' },
  { id: 'livro', s: 'o livro', zh: '书' },
  { id: 'casa', s: 'a casa', f: true, zh: '房子' }
];

// ---------- 骨架 1：A é B（ser + 形容词） ----------
const S1_SUBJ = [
  ...PESSOAS.map((p) => ({ ...p, adj: PEOPLE_ADJ })),
  ...COISAS.map((x) => ({ id: x.id, s: x.s, ser: 'é', serP: 'era', f: x.f, zh: x.zh, adj: THING_ADJ }))
];
const serForm = (S, form) => ({ pos: S.ser, neg: `não ${S.ser}`, past: S.serP, pastNeg: `não ${S.serP}`, q: S.ser, pastQ: S.serP, negQ: `não ${S.ser}` })[form];
const wrongSer = (S, form) => {
  const w = S.pl ? 'é' : S.ser === 'sou' ? 'é' : 'são';
  const wp = S.serP === 'era' ? 'eram' : 'era';
  return { pos: w, neg: `não ${w}`, past: wp, pastNeg: `não ${wp}`, q: w, pastQ: wp, negQ: `não ${w}` }[form];
};
const serG = (form) =>
  Z({ pos: '是', neg: '不是', past: '（过去）是', pastNeg: '（过去）不是', q: '是……吗？', pastQ: '（过去）是……吗？', negQ: '不是……吗？' }[form]);
const ZH_ADJ = (S, a, form) =>
  ({ pos: `${S.zh}很${ADJ[a].zh}。`, neg: `${S.zh}不${ADJ[a].zh}。`, past: `${S.zh}以前很${ADJ[a].zh}。`, pastNeg: `${S.zh}以前不${ADJ[a].zh}。`, q: `${S.zh}${ADJ[a].zh}吗？`, pastQ: `${S.zh}以前${ADJ[a].zh}吗？`, negQ: `${S.zh}不${ADJ[a].zh}吗？` })[form];
const adjSentence = (c, form) => {
  const S = c.A;
  const a = c.B.id;
  const out = sentence(
    [
      { r: 'subj', t: S.s, g: Z(S.zh) },
      { r: 'be', t: serForm(S, form), g: serG(form) },
      { r: 'comp', t: agree(a, S.f, S.pl), g: Z(ADJ[a].zh) }
    ],
    isQ(form)
  );
  out.meaning = Z(ZH_ADJ(S, a, form));
  return out;
};
const comboS1 = (rng) => {
  const A = pick(S1_SUBJ, rng);
  return { A, B: { id: pick(A.adj, rng) } };
};
const end = (form) => (isQ(form) ? '?' : '.');
const S1 = {
  id: 'pt1',
  pattern: 'A + ser (sou / é / são…) + B',
  slots: { A: S1_SUBJ, B: Object.keys(ADJ).map((id) => ({ id, ...ADJ[id] })) },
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
      add: Z('加上「非常」：muito 放在形容词前面'),
      base: 'Ela é simpática.',
      good: 'Ela é muito simpática.',
      bad: ['Ela é simpática muito.', 'Muito ela é simpática.'],
      meaning: Z('她非常亲切。')
    },
    {
      add: Z('加上「也」：também 放在动词前面'),
      base: 'Eu sou alto.',
      good: 'Eu também sou alto.',
      bad: ['Eu sou também alto também.', 'Também eu sou alto também.'],
      meaning: Z('我也个子高。')
    },
    {
      add: Z('描述名词：形容词一般放在名词后面'),
      base: 'O carro é caro.',
      good: 'O carro vermelho é caro.',
      bad: ['O vermelho carro é caro.', 'O carro é caro vermelho.'],
      meaning: Z('那辆红色的车很贵。')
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
  pattern: 'A + ser + B?（语序不变，句尾升调）',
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
      add: Z('加上「现在」：agora 放在句尾'),
      base: 'O carro é caro?',
      good: 'O carro é caro agora?',
      bad: ['O carro agora é caro agora?', 'Agora o carro é agora caro?'],
      meaning: Z('那辆车现在贵吗？')
    },
    {
      add: Z('加上「非常」：muito 放在形容词前面'),
      base: 'Você é alto?',
      good: 'Você é muito alto?',
      bad: ['Você é alto muito?', 'Muito você é alto?'],
      meaning: Z('你个子很高吗？')
    },
    {
      add: Z('加上「也」：também 放在动词前面'),
      base: 'Ela é simpática?',
      good: 'Ela também é simpática?',
      bad: ['Ela é simpática também também?', 'Também ela é também simpática?'],
      meaning: Z('她也很亲切吗？')
    }
  ]
};

// ---------- 骨架 2：Este é meu livro / É o livro do João ----------
const DEMOS = [
  { id: 'este', m: 'este', f: 'esta', zh: '这' },
  { id: 'esse', m: 'esse', f: 'essa', zh: '那' },
  { id: 'it', m: '', f: '', zh: '这', label: Z('（不说主语）') }
];
const DONOS = [
  { id: 'meu', pre: ['meu', 'minha'], zh: '我的', wrong: 'eu' },
  { id: 'seu', pre: ['seu', 'sua'], zh: '你的', wrong: 'você' },
  { id: 'nosso', pre: ['nosso', 'nossa'], zh: '我们的', wrong: 'nós' },
  { id: 'dele', post: 'dele', zh: '他的', wrong: 'ele' },
  { id: 'joao', post: 'do João', zh: '若昂的', wrong: 'João' },
  { id: 'maria', post: 'da Maria', zh: '玛丽亚的', wrong: 'Maria' }
];
const ITENS = [
  { id: 'livro', n: 'livro', zh: '书' },
  { id: 'carro', n: 'carro', zh: '车' },
  { id: 'celular', n: 'celular', zh: '手机' },
  { id: 'casa', n: 'casa', f: true, zh: '房子' },
  { id: 'mesa', n: 'mesa', f: true, zh: '桌子' },
  { id: 'chave', n: 'chave', f: true, zh: '钥匙' }
];
const art = (C) => (C.f ? 'a' : 'o');
// meu / minha 放在名词前（巴西口语常省掉冠词）；dele、do João 放在名词后，名词前要有冠词
const possNP = (B, C) => (B.pre ? `${B.pre[C.f ? 1 : 0]} ${C.n}` : `${art(C)} ${C.n} ${B.post}`);
const possSentence = (c, form) => {
  const { A, B, C } = c;
  const q = form === 'q';
  const dem = C.f ? A.f : A.m;
  const parts = [];
  if (dem) parts.push({ r: 'subj', t: dem, g: Z(A.zh) });
  parts.push({ r: 'be', t: form === 'neg' ? 'não é' : 'é', g: Z(form === 'neg' ? '不是' : '是') }, { r: 'comp', t: possNP(B, C), g: Z(`${B.zh}${C.zh}`) });
  const out = sentence(parts, q);
  out.meaning = Z({ pos: `${A.zh}是${B.zh}${C.zh}。`, neg: `${A.zh}不是${B.zh}${C.zh}。`, q: `${A.zh}是${B.zh}${C.zh}吗？` }[form]);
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
    const np = possNP(B, C);
    const answer = [...(dem ? [cap(dem)] : []), dem ? v : cap(v), `${np}${e}`];
    const badNP = B.pre ? `${B.pre[C.f ? 0 : 1]} ${C.n}` : `${C.f ? 'o' : 'a'} ${C.n} ${B.post}`;
    return { answer, extra: [B.wrong, `${badNP}${e}`] };
  },
  expansions: [
    {
      add: Z('加上形容词：novo 放在名词后面'),
      base: 'Este é meu livro.',
      good: 'Este é meu livro novo.',
      bad: ['Este é novo meu livro.', 'Este novo é meu livro.'],
      meaning: Z('这是我的新书。')
    },
    {
      add: Z('问「谁的？」：De quem…?'),
      base: 'É o carro do João.',
      good: 'De quem é o carro?',
      bad: ['Quem de é o carro?', 'É de quem o carro de?'],
      meaning: Z('这是谁的车？')
    },
    {
      add: Z('加上「也」：também 放在动词前面'),
      base: 'Essa é minha chave.',
      good: 'Essa também é minha chave.',
      bad: ['Essa é minha também chave.', 'Essa é minha chave também também.'],
      meaning: Z('那也是我的钥匙。')
    }
  ]
};

// ---------- 骨架 8：复数 As maçãs são vermelhas ----------
const DETS = [
  { id: 'os', m: 'os', f: 'as', zh: '', label: Z('os / as（特指）') },
  { id: 'estes', m: 'estes', f: 'estas', zh: '这些', label: Z('这些') },
  { id: 'esses', m: 'esses', f: 'essas', zh: '那些', label: Z('那些') }
];
const PLURAIS = [
  { id: 'macas', n: 'maçãs', f: true, zh: '苹果' },
  { id: 'livros', n: 'livros', zh: '书' },
  { id: 'carros', n: 'carros', zh: '车' },
  { id: 'casas', n: 'casas', f: true, zh: '房子' }
];
const SAO = { pos: 'são', neg: 'não são', past: 'eram', q: 'são' };
const SG_VERB = { pos: 'é', neg: 'não é', past: 'era', q: 'é' };
const pluralSentence = (c, form) => {
  const { D, N } = c;
  const a = c.B.id;
  const det = N.f ? D.f : D.m;
  const out = sentence(
    [
      { r: 'subj', t: `${det} ${N.n}`, g: Z(`${D.zh}${N.zh}`) },
      { r: 'be', t: SAO[form], g: Z({ pos: '是（复数 são）', neg: '不是', past: '（过去）是', q: '是……吗？' }[form]) },
      { r: 'comp', t: agree(a, N.f, true), g: Z(ADJ[a].zh) }
    ],
    form === 'q'
  );
  out.meaning = Z({ pos: `${D.zh}${N.zh}都很${ADJ[a].zh}。`, neg: `${D.zh}${N.zh}都不${ADJ[a].zh}。`, past: `${D.zh}${N.zh}以前都很${ADJ[a].zh}。`, q: `${D.zh}${N.zh}都${ADJ[a].zh}吗？` }[form]);
  return out;
};
const sgDet = (D, N) => ({ os: N.f ? 'a' : 'o', estes: N.f ? 'esta' : 'este', esses: N.f ? 'essa' : 'esse' })[D.id];
const S8 = {
  id: 'pt8',
  pattern: 'Os / Estes + substantivos + são + B',
  slots: { D: DETS, N: PLURAIS, B: THING_ADJ.map((id) => ({ id, ...ADJ[id] })) },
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
      add: Z('加上「所有的」：todas 放在 as 前面'),
      base: 'As maçãs são vermelhas.',
      good: 'Todas as maçãs são vermelhas.',
      bad: ['As todas maçãs são vermelhas.', 'As maçãs todas são vermelhas todas.'],
      meaning: Z('所有的苹果都是红的。')
    },
    {
      add: Z('加上地点：da mesa 放在名词后面（de + a = da）'),
      base: 'Os livros são novos.',
      good: 'Os livros da mesa são novos.',
      bad: ['Os da mesa livros são novos.', 'Os livros são da mesa novos.'],
      meaning: Z('桌上的书是新的。')
    },
    {
      add: Z('加上「非常」：muito 放在形容词前面'),
      base: 'Estes carros são caros.',
      good: 'Estes carros são muito caros.',
      bad: ['Estes muito carros são caros.', 'Estes carros são caros muito.'],
      meaning: Z('这些车非常贵。')
    }
  ]
};

// ---------- 骨架 3：Eu dou a maçã para o João（dar 的变位） ----------
const RECEBEDORES = [
  { id: 'joao', t: 'para o João', zh: '若昂' },
  { id: 'maria', t: 'para a Maria', zh: '玛丽亚' },
  { id: 'mae', t: 'para a minha mãe', zh: '我妈妈' },
  { id: 'professor', t: 'para o professor', zh: '老师' }
];
const PRESENTES = [
  { id: 'maca', t: 'a maçã', f: true, zh: '苹果' },
  { id: 'livro', t: 'um livro', zh: '一本书' },
  { id: 'dinheiro', t: 'o dinheiro', zh: '钱' },
  { id: 'chave', t: 'a chave', f: true, zh: '钥匙' }
];
const darForm = (S, form) => ({ pos: S.dar, neg: `não ${S.dar}`, past: S.darP, q: S.dar })[form];
const darG = (form) => Z({ pos: '给', neg: '不给', past: '给了（过去）', q: '给' }[form]);
const daSentence = (c, form) => {
  const { A: S, R, T } = c;
  const out = sentence(
    [
      { r: 'subj', t: S.s, g: Z(S.zh) },
      { r: 'verb', t: darForm(S, form), g: darG(form) },
      { r: 'obj', t: T.t, g: Z(T.zh) },
      { r: 'recv', t: R.t, g: Z(`给${R.zh}（para = 给）`) }
    ],
    form === 'q'
  );
  out.meaning = Z({ pos: `${S.zh}给${R.zh}${T.zh}。`, neg: `${S.zh}不给${R.zh}${T.zh}。`, past: `${S.zh}给了${R.zh}${T.zh}。`, q: `${S.zh}给${R.zh}${T.zh}吗？` }[form]);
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
      add: Z('加上「每天」：todos os dias 放在句尾'),
      base: 'Eu dou a maçã para o João.',
      good: 'Eu dou a maçã para o João todos os dias.',
      bad: ['Eu dou todos os dias a maçã para o João todos.', 'Eu todos dou a maçã para o João os dias.'],
      meaning: Z('我每天把苹果给若昂。')
    },
    {
      add: Z('加上地点：na escola 放在句尾（em + a = na）'),
      base: 'Ela dá um livro para a Maria.',
      good: 'Ela dá um livro para a Maria na escola.',
      bad: ['Ela na escola dá um livro para a Maria na.', 'Ela dá na um livro escola para a Maria.'],
      meaning: Z('她在学校给玛丽亚一本书。')
    },
    {
      add: Z('加上形容词：vermelha 放在 maçã 后面'),
      base: 'Nós damos a maçã para o professor.',
      good: 'Nós damos a maçã vermelha para o professor.',
      bad: ['Nós damos a vermelha maçã para o professor vermelha.', 'Nós damos a maçã para o professor vermelha.'],
      meaning: Z('我们把红苹果给老师。')
    }
  ]
};

// ---------- 骨架 5：Ele a dá para mim（宾语代词放在动词前，para 后面用 mim） ----------
const COISAS_OBJ = [
  { id: 'livro', cl: 'o', zh: '书' },
  { id: 'dinheiro', cl: 'o', zh: '钱' },
  { id: 'maca', cl: 'a', zh: '苹果' },
  { id: 'chave', cl: 'a', zh: '钥匙' }
];
const okPair = (A, O) => A.id !== O.id && !((A.id === 'eu' && O.id === 'nos') || (A.id === 'nos' && O.id === 'eu'));
const cloSentence = (c, form) => {
  const { A: S, O, T } = c;
  const verb = form === 'past' ? S.darP : S.dar;
  const out = sentence(
    [
      { r: 'subj', t: S.s, g: Z(S.zh) },
      { r: 'obj', t: `${form === 'neg' ? 'não ' : ''}${T.cl}`, g: Z(`${form === 'neg' ? '不 + ' : ''}它（${T.zh}，放在动词前）`) },
      { r: 'verb', t: verb, g: darG(form === 'neg' ? 'pos' : form) },
      { r: 'recv', t: `para ${O.para}`, g: Z(`给${O.zh}${O.id === 'eu' ? '（para 后面用 mim）' : ''}`) }
    ],
    form === 'q'
  );
  out.meaning = Z({ pos: `${S.zh}把它（${T.zh}）给${O.zh}。`, neg: `${S.zh}不把它（${T.zh}）给${O.zh}。`, past: `${S.zh}把它（${T.zh}）给了${O.zh}。`, q: `${S.zh}把它（${T.zh}）给${O.zh}吗？` }[form]);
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
      add: Z('加上「马上」：logo 放在句尾'),
      base: 'Ele o dá para mim.',
      good: 'Ele o dá para mim logo.',
      bad: ['Ele o logo dá para mim.', 'Ele logo o dá para logo mim.'],
      meaning: Z('他马上把它给我。')
    },
    {
      add: Z('加上「明天」：amanhã，动词用 vai dar'),
      base: 'Ela a dá para ele.',
      good: 'Ela vai dá-la para ele amanhã.',
      bad: ['Ela vai a dar para ele amanhã a.', 'Ela vai para dá-la ele amanhã.'],
      meaning: Z('她明天会把它给他。')
    },
    {
      add: Z('把 a 换成具体的东西：a chave 放在动词后面'),
      base: 'Eles a dão para nós.',
      good: 'Eles dão a chave para nós.',
      bad: ['Eles a dão a chave para nós a.', 'Eles a chave dão para nós.'],
      meaning: Z('他们把钥匙给我们。')
    }
  ]
};

// ---------- 骨架 9：poder / querer / ter que / ir + 动词原形 ----------
const MODAIS = [
  { id: 'poder', zh: '能', zhNeg: '不能' },
  { id: 'querer', zh: '想', zhNeg: '不想' },
  { id: 'ter', zh: '必须', zhNeg: '不必' },
  { id: 'ir', zh: '打算', zhNeg: '不打算' }
];
const VPS = [
  { id: 'comer', t: 'comer a maçã', conj: 'como', zh: '吃苹果' },
  { id: 'ler', t: 'ler o livro', conj: 'leio', zh: '看这本书' },
  { id: 'ir', t: 'ir para casa', conj: 'vou', zh: '回家' },
  { id: 'comprar', t: 'comprar o carro', conj: 'compro', zh: '买那辆车' },
  { id: 'dar', t: 'dá-lo para ele', conj: 'o dou', zh: '把它给他' }
];
const modalPt = (S, M) => ({ poder: S.poder, querer: S.querer, ter: `${S.ter} que`, ir: S.ir })[M.id];
const modalSentence = (c, form) => {
  const { A: S, M, V } = c;
  const out = sentence(
    [
      { r: 'subj', t: S.s, g: Z(S.zh) },
      { r: 'aux', t: `${form === 'neg' ? 'não ' : ''}${modalPt(S, M)}`, g: Z(form === 'neg' ? M.zhNeg : M.zh) },
      { r: 'verb', t: V.t, g: Z(V.zh) }
    ],
    form === 'q'
  );
  out.meaning = Z({ pos: `${S.zh}${M.zh}${V.zh}。`, neg: `${S.zh}${M.zhNeg}${V.zh}。`, q: `${S.zh}${M.zh}${V.zh}吗？` }[form]);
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
      add: Z('加上「现在」：agora 放在句尾'),
      base: 'Eu tenho que ir para casa.',
      good: 'Eu tenho que ir para casa agora.',
      bad: ['Eu tenho agora que ir para casa agora.', 'Agora eu tenho que para ir casa.'],
      meaning: Z('我现在必须回家。')
    },
    {
      add: Z('加上原因：porque 引出后面的小句子'),
      base: 'Ela quer comer a maçã.',
      good: 'Ela quer comer a maçã porque está com fome.',
      bad: ['Ela quer comer porque está com fome a maçã.', 'Ela quer comer a maçã porque com fome está.'],
      meaning: Z('她想吃苹果，因为她饿了。')
    },
    {
      add: Z('加上「今天」：hoje 放在句尾'),
      base: 'Nós não podemos comprar o carro.',
      good: 'Nós não podemos comprar o carro hoje.',
      bad: ['Nós não hoje podemos comprar o carro.', 'Nós não podemos hoje comprar o carro hoje.'],
      meaning: Z('我们今天买不了那辆车。')
    }
  ]
};

export const PT_SKELETONS = { pt1: S1, pt7: S7, pt2: S2, pt8: S8, pt3: S3, pt5: S5, pt9: S9 };
