// 英语棋盘的骨架句：每个骨架有几个槽位，程序据此生成英语句子、色块、学习者母语的意思和考题。
// 处理英语的 am / is / are、he gives 的 -s、do / does、宾格代词，以及复数。
// 母语意思写 zh / ja / es（英语母语者不学英语）：日语形容词变形，西语分 ser / estar、代词前置、阴阳性和单复数。
// 返回的句子放在 ja 字段（和日语骨架共用一套出题程序）。

const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const G = (zh, ja, es) => ({ zh, ja, es });
// 一句话：parts 是色块 [{ r, t, g }]，end 是句末标点
const sentence = (parts, end) => {
  const words = parts.map((p) => p.t);
  words[0] = cap(words[0]);
  const text = words.join(' ') + end;
  const blocks = parts.map((p, i) => ({ r: p.r, m: (i === 0 ? cap(p.t) : p.t) + (i === parts.length - 1 ? end : ''), g: p.g }));
  return { text, ja: text, blocks };
};

// ---------- 人称 ----------
// es: s 主语，ser / serP（过去）/ estar / estarP / dar / darP（过去）/ poder / deber / querer；f 阴性，pl 复数
export const PEOPLE = [
  { id: 'i', s: 'I', o: 'me', poss: 'my', be: 'am', was: 'was', third: false, zh: '我', ja: '私', jaO: '私', es: { s: 'yo', ser: 'soy', serP: 'era', estar: 'estoy', estarP: 'estaba', dar: 'doy', darP: 'di', poder: 'puedo', deber: 'debo', querer: 'quiero', cl: 'me' } },
  { id: 'you', s: 'you', o: 'you', poss: 'your', be: 'are', was: 'were', third: false, zh: '你', ja: 'あなた', jaO: 'あなた', es: { s: 'tú', ser: 'eres', serP: 'eras', estar: 'estás', estarP: 'estabas', dar: 'das', darP: 'diste', poder: 'puedes', deber: 'debes', querer: 'quieres', cl: 'te' } },
  { id: 'he', s: 'he', o: 'him', poss: 'his', be: 'is', was: 'was', third: true, zh: '他', ja: '彼', jaO: '彼', es: { s: 'él', ser: 'es', serP: 'era', estar: 'está', estarP: 'estaba', dar: 'da', darP: 'dio', poder: 'puede', deber: 'debe', querer: 'quiere', cl: 'se', a: 'a él' } },
  { id: 'she', s: 'she', o: 'her', poss: 'her', be: 'is', was: 'was', third: true, zh: '她', ja: '彼女', jaO: '彼女', es: { s: 'ella', ser: 'es', serP: 'era', estar: 'está', estarP: 'estaba', dar: 'da', darP: 'dio', poder: 'puede', deber: 'debe', querer: 'quiere', cl: 'se', a: 'a ella', f: true } },
  { id: 'we', s: 'we', o: 'us', poss: 'our', be: 'are', was: 'were', third: false, pl: true, zh: '我们', ja: '私たち', jaO: '私たち', es: { s: 'nosotros', ser: 'somos', serP: 'éramos', estar: 'estamos', estarP: 'estábamos', dar: 'damos', darP: 'dimos', poder: 'podemos', deber: 'debemos', querer: 'queremos', cl: 'nos', pl: true } },
  { id: 'they', s: 'they', o: 'them', poss: 'their', be: 'are', was: 'were', third: false, pl: true, zh: '他们', ja: '彼ら', jaO: '彼ら', es: { s: 'ellos', ser: 'son', serP: 'eran', estar: 'están', estarP: 'estaban', dar: 'dan', darP: 'dieron', poder: 'pueden', deber: 'deben', querer: 'quieren', cl: 'se', a: 'a ellos', pl: true } }
];
const subjG = (p) => G(p.zh, p.ja, p.es.s);
const neg = (be) => (be === 'am' ? 'am not' : `${be}n't`);

// ---------- 形容词 ----------
// ja：い形容词的词干（去掉最后的 い）；es：[阳性, 阴性, 阳性复数, 阴性复数] 和用 ser 还是 estar
const ADJ = {
  happy: { t: 'happy', zh: '开心', ja: 'うれし', es: ['feliz', 'feliz', 'felices', 'felices'], estar: true, people: true },
  sad: { t: 'sad', zh: '难过', ja: '悲し', es: ['triste', 'triste', 'tristes', 'tristes'], estar: true, people: true },
  busy: { t: 'busy', zh: '忙', ja: '忙し', es: ['ocupado', 'ocupada', 'ocupados', 'ocupadas'], estar: true, people: true },
  kind: { t: 'kind', zh: '善良', ja: '優し', es: ['amable', 'amable', 'amables', 'amables'], people: true },
  big: { t: 'big', zh: '大', ja: '大き', es: ['grande', 'grande', 'grandes', 'grandes'] },
  small: { t: 'small', zh: '小', ja: '小さ', es: ['pequeño', 'pequeña', 'pequeños', 'pequeñas'] },
  new: { t: 'new', zh: '新', ja: '新し', es: ['nuevo', 'nueva', 'nuevos', 'nuevas'] },
  red: { t: 'red', zh: '红', ja: '赤', es: ['rojo', 'roja', 'rojos', 'rojas'] },
  expensive: { t: 'expensive', zh: '贵', ja: '高', es: ['caro', 'cara', 'caros', 'caras'] }
};
const PEOPLE_ADJ = ['happy', 'sad', 'busy', 'kind'];
const THING_ADJ = ['big', 'small', 'new', 'red', 'expensive'];
const adjEs = (a, f, pl) => a.es[(pl ? 2 : 0) + (f ? 1 : 0)];
const JA_ADJ_END = { pos: 'いです', neg: 'くないです', past: 'かったです', pastNeg: 'くなかったです', q: 'いですか', pastQ: 'かったですか', negQ: 'くないですか' };

// 东西（单数）
const THINGS = [
  { id: 'apple', t: 'the apple', zh: '苹果', ja: 'りんご', es: { s: 'la manzana', f: true } },
  { id: 'car', t: 'the car', zh: '车', ja: '車', es: { s: 'el coche' } },
  { id: 'book', t: 'the book', zh: '书', ja: '本', es: { s: 'el libro' } },
  { id: 'bag', t: 'the bag', zh: '包', ja: 'かばん', es: { s: 'el bolso' } }
];

// ---------- 骨架 1：A is B（be + 形容词） ----------
// 主题：人称代词（配人的形容词）或东西（配东西的形容词）
const S1_SUBJECTS = [
  ...PEOPLE.map((p) => ({ ...p, kind: 'person', adj: PEOPLE_ADJ })),
  ...THINGS.map((x) => ({ id: x.id, s: x.t, be: 'is', was: 'was', third: true, zh: x.zh, ja: x.ja, es: { s: x.es.s, f: x.es.f, ser: 'es', serP: 'era', estar: 'está', estarP: 'estaba' }, kind: 'thing', adj: THING_ADJ }))
];
const beForm = (S, form) => {
  const { be, was } = S;
  return { pos: be, neg: neg(be), past: was, pastNeg: `${was}n't`, q: be, pastQ: was, negQ: be === 'am' ? "aren't" : `${be}n't` }[form];
};
const beG = (form) =>
  ({
    pos: G('是（这里不用翻）', 'です', 'ser / estar'),
    neg: G('不', 'ではない', 'no'),
    past: G('（过去）', '（過去）', '(pasado)'),
    pastNeg: G('（过去）不', '（過去の否定）', '(pasado) no'),
    q: G('……吗？', '〜ですか', '¿…?'),
    pastQ: G('（过去）……吗？', '（過去）〜ですか', '(pasado) ¿…?'),
    negQ: G('不……吗？', '〜ではないですか', '¿no…?')
  })[form];
const adjSentence = (c, form) => {
  const S = c.A;
  const a = ADJ[c.B];
  const be = beForm(S, form);
  const q = ['q', 'pastQ', 'negQ'].includes(form);
  const subj = { r: 'subj', t: S.s, g: subjG(S) };
  const verb = { r: 'be', t: be, g: beG(form) };
  const adj = { r: 'comp', t: a.t, g: G(a.zh, a.ja + 'い', a.es[0]) };
  const out = sentence(q ? [verb, subj, adj] : [subj, verb, adj], q ? '?' : '.');
  const esVerb = a.estar ? (['past', 'pastNeg', 'pastQ'].includes(form) ? S.es.estarP : S.es.estar) : ['past', 'pastNeg', 'pastQ'].includes(form) ? S.es.serP : S.es.ser;
  const esA = adjEs(a, S.es.f, S.pl);
  const esNo = ['neg', 'pastNeg', 'negQ'].includes(form) ? 'no ' : '';
  const esS = cap(S.es.s);
  out.meaning = {
    zh: { pos: `${S.zh}很${a.zh}。`, neg: `${S.zh}不${a.zh}。`, past: `${S.zh}当时很${a.zh}。`, pastNeg: `${S.zh}当时不${a.zh}。`, q: `${S.zh}${a.zh}吗？`, pastQ: `${S.zh}当时${a.zh}吗？`, negQ: `${S.zh}不${a.zh}吗？` }[form],
    ja: `${S.ja}は${a.ja}${JA_ADJ_END[form]}${q ? '？' : '。'}`,
    es: q ? `¿${esS} ${esNo}${esVerb} ${esA}?` : `${esS} ${esNo}${esVerb} ${esA}.`
  };
  return out;
};
const comboS1 = (rng) => {
  const A = pick(S1_SUBJECTS, rng);
  return { A, B: { id: pick(A.adj, rng) } };
};
const wrongBe = (S) => (S.be === 'is' ? 'are' : 'is');
const S1 = {
  id: 'en1',
  pattern: 'A + am / is / are + B',
  slots: { A: S1_SUBJECTS, B: Object.keys(ADJ).map((id) => ({ id, ...ADJ[id] })) },
  pronounSlot: 'A',
  pronounIds: PEOPLE.map((p) => p.id),
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'pastNeg'] },
  combo: comboS1,
  make: (c, form) => adjSentence({ A: c.A, B: c.B.id }, form),
  wrongs: (c, form) => {
    const S = c.A;
    const B = c.B.id;
    const right = beForm(S, form);
    const bad = form === 'pos' ? wrongBe(S) : form === 'neg' ? `${wrongBe(S)}n't` : form === 'past' ? (S.was === 'was' ? 'were' : 'was') : S.was === 'was' ? "weren't" : "wasn't";
    return [`${cap(S.s)} ${bad} ${B}.`, `${cap(S.s)} ${B} ${right}.`, `${cap(right)} ${S.s} ${B}.`];
  },
  tiles: (c, form, rng) => {
    const S = c.A;
    const B = c.B.id;
    const other = pick(S.adj.filter((x) => x !== B), rng);
    return { answer: [cap(S.s), beForm(S, form), `${B}.`], extra: [form === 'pos' || form === 'past' ? wrongBe(S) : `${wrongBe(S)}n't`, `${other}.`] };
  },
  expansions: [
    {
      add: G('加上「非常」：very 放在形容词前面', '「とても」を足す：very は形容詞の前', 'Añade «muy»: very va antes del adjetivo'),
      base: 'I am happy.',
      good: 'I am very happy.',
      bad: ['I am happy very.', 'Very I am happy.'],
      meaning: G('我非常开心。', '私はとてもうれしいです。', 'Estoy muy feliz.')
    },
    {
      add: G('加上「今天」：today 一般放在句尾', '「今日」を足す：today はふつう文末', 'Añade «hoy»: today suele ir al final'),
      base: 'She is busy.',
      good: 'She is busy today.',
      bad: ['She today is busy.', 'She is today busy.'],
      meaning: G('她今天很忙。', '彼女は今日忙しいです。', 'Hoy ella está ocupada.')
    },
    {
      add: G('加上形容词描述名词：new 放在 car 前面', '名詞の前に形容詞：new は car の前', 'Añade un adjetivo al nombre: new va antes de car'),
      base: 'The car is red.',
      good: 'The new car is red.',
      bad: ['The car new is red.', 'The car is red new.'],
      meaning: G('那辆新车是红色的。', 'その新しい車は赤いです。', 'El coche nuevo es rojo.')
    }
  ]
};

// ---------- 骨架 7：Is A B?（be 提前就是问句）+ 简短回答 ----------
const swapPerson = (S) => (S.id === 'i' ? PEOPLE[1] : S.id === 'you' ? PEOPLE[0] : S.kind === 'thing' ? { s: 'it', be: 'is' } : S);
const enAnswerOptions = (c, yes) => {
  const S = c.A;
  const me = swapPerson(S);
  const short = (p, positive) => (positive ? `${p.s} ${p.be}` : p.be === 'am' ? "I'm not" : `${p.s} ${p.be}n't`);
  const yn = yes ? 'Yes' : 'No';
  const right = `${yn}, ${short(me, yes)}.`;
  const wrong = [
    // be 用错（Yes, it are.）
    `${yn}, ${me.s} ${yes ? wrongBe(me) : `${wrongBe(me)}n't`}.`,
    // 前后矛盾（Yes, it isn't.）
    `${yn}, ${short(me, !yes)}.`,
    // 问 you 答 you（人称没换）；其余用错助动词（Yes, it does.）
    S.id === 'i' || S.id === 'you' ? `${yn}, ${short(S, yes)}.` : `${yn}, ${me.s} ${yes ? 'does' : "doesn't"}.`
  ].filter((x) => x !== right);
  return { correct: right, wrong: [...new Set(wrong)] };
};

const S7 = {
  id: 'en7',
  pattern: 'Am / Is / Are + A + B?',
  slots: S1.slots,
  pronounSlot: 'A',
  pronounIds: S1.pronounIds,
  answers: true,
  answerOptions: enAnswerOptions,
  forms: { A: ['q'], B: ['q', 'pastQ', 'negQ'] },
  combo: comboS1,
  make: S1.make,
  wrongs: (c, form) => {
    const S = c.A;
    const B = c.B.id;
    const be = beForm(S, form);
    return [`${S.third ? 'Does' : 'Do'} ${S.s} ${B}?`, `${cap(wrongBe(S))} ${S.s} ${B}?`, `${cap(be)} ${B} ${S.s}?`];
  },
  tiles: (c, form, rng) => {
    const S = c.A;
    const B = c.B.id;
    const other = pick(S.adj.filter((x) => x !== B), rng);
    return { answer: [cap(beForm(S, form)), S.s, `${B}?`], extra: [cap(wrongBe(S)), `${other}?`] };
  },
  expansions: [
    {
      add: G('问「也……吗？」：too 放在句尾', '「〜も？」と聞く：too は文末', 'Pregunta «¿también?»: too va al final'),
      base: 'Are you happy?',
      good: 'Are you happy too?',
      bad: ['Are too you happy?', 'Too are you happy?'],
      meaning: G('你也开心吗？', 'あなたもうれしいですか？', '¿Tú también estás feliz?')
    },
    {
      add: G('加上「现在」：now 放在句尾', '「今」を足す：now は文末', 'Añade «ahora»: now va al final'),
      base: 'Is he busy?',
      good: 'Is he busy now?',
      bad: ['Now is busy he?', 'Is now he busy?'],
      meaning: G('他现在忙吗？', '彼は今忙しいですか？', '¿Él está ocupado ahora?')
    },
    {
      add: G('加上「非常」：very 放在形容词前面', '「とても」を足す：very は形容詞の前', 'Añade «muy»: very va antes del adjetivo'),
      base: 'Is the car expensive?',
      good: 'Is the car very expensive?',
      bad: ['Is very the car expensive?', 'Is the car expensive very?'],
      meaning: G('那辆车很贵吗？', 'その車はとても高いですか？', '¿El coche es muy caro?')
    }
  ]
};

// ---------- 骨架 2：This is my book / It is John's book ----------
const DEMO = [
  { id: 'this', t: 'this', zh: '这', ja: 'これ', es: 'este' },
  { id: 'that', t: 'that', zh: '那', ja: 'あれ', es: 'ese' },
  { id: 'it', t: 'it', zh: '它', ja: 'それ', es: '' }
];
const OWNERS = [
  { id: 'my', t: 'my', zh: '我的', ja: '私の', es: ['mi'] },
  { id: 'your', t: 'your', zh: '你的', ja: 'あなたの', es: ['tu'] },
  { id: 'his', t: 'his', zh: '他的', ja: '彼の', es: ['su', ' (de él)'] },
  { id: 'her', t: 'her', zh: '她的', ja: '彼女の', es: ['su', ' (de ella)'] },
  { id: 'our', t: 'our', zh: '我们的', ja: '私たちの', es: ['nuestro'] },
  { id: 'their', t: 'their', zh: '他们的', ja: '彼らの', es: ['su', ' (de ellos)'] },
  { id: 'johns', t: "John's", zh: '约翰的', ja: 'ジョンの', es: ['el', ' de John'] }
];
const ITEMS = [
  { id: 'book', t: 'book', zh: '书', ja: '本', es: 'libro' },
  { id: 'bag', t: 'bag', zh: '包', ja: 'かばん', es: 'bolso' },
  { id: 'pen', t: 'pen', zh: '笔', ja: 'ペン', es: 'bolígrafo' },
  { id: 'car', t: 'car', zh: '车', ja: '車', es: 'coche' },
  { id: 'phone', t: 'phone', zh: '手机', ja: '電話', es: 'teléfono' },
  { id: 'umbrella', t: 'umbrella', zh: '伞', ja: '傘', es: 'paraguas' }
];
const possSentence = (c, form) => {
  const { A, B, C } = c;
  const q = form === 'q';
  const be = form === 'neg' ? "isn't" : 'is';
  const subj = { r: 'subj', t: A.t, g: G(A.zh, A.ja, A.es || '(eso)') };
  const verb = { r: 'be', t: q ? 'is' : be, g: form === 'neg' ? G('不是', 'ではない', 'no es') : G('是', 'です', 'es') };
  const obj = { r: 'comp', t: `${B.t} ${C.t}`, g: G(`${B.zh}${C.zh}`, `${B.ja}${C.ja}`, B.es[0] === 'el' ? `el ${C.es}${B.es[1]}` : `${B.es[0]} ${C.es}${B.es[1] || ''}`) };
  const out = sentence(q ? [verb, subj, obj] : [subj, verb, obj], q ? '?' : '.');
  const esNP = obj.g.es;
  const esA = A.es ? `${cap(A.es)} ` : '';
  out.meaning = {
    zh: { pos: `${A.zh}是${B.zh}${C.zh}。`, neg: `${A.zh}不是${B.zh}${C.zh}。`, q: `${A.zh}是${B.zh}${C.zh}吗？` }[form],
    ja: { pos: `${A.ja}は${B.ja}${C.ja}です。`, neg: `${A.ja}は${B.ja}${C.ja}ではありません。`, q: `${A.ja}は${B.ja}${C.ja}ですか？` }[form],
    es: { pos: `${esA}${A.es ? 'es' : 'Es'} ${esNP}.`, neg: `${esA}${A.es ? 'no es' : 'No es'} ${esNP}.`, q: `¿${esA}${A.es ? 'es' : 'Es'} ${esNP}?` }[form]
  };
  return out;
};
const S2 = {
  id: 'en2',
  pattern: "A is my / your / John's + B",
  slots: { A: DEMO, B: OWNERS, C: ITEMS },
  pronounSlot: 'B',
  forms: { A: ['pos'], B: ['pos', 'neg', 'q'] },
  combo: (rng) => ({ A: pick(DEMO, rng), B: pick(OWNERS, rng), C: pick(ITEMS, rng) }),
  make: possSentence,
  wrongs: (c, form) => {
    const { A, B, C } = c;
    const end = form === 'q' ? '?' : '.';
    const be = form === 'neg' ? "isn't" : 'is';
    const subjForm = { my: 'I', your: 'you', his: 'he', her: 'she', our: 'we', their: 'they', johns: 'John' }[B.id];
    const head = form === 'q' ? `Is ${A.t}` : `${cap(A.t)} ${be}`;
    return [`${head} ${subjForm} ${C.t}${end}`, `${head} ${C.t} ${B.t}${end}`, `${head} ${B.id === 'johns' ? 'John' : B.t + "'s"} ${C.t}${end}`];
  },
  tiles: (c, form, rng) => {
    const { A, B, C } = c;
    const subjForm = { my: 'I', your: 'you', his: 'he', her: 'she', our: 'we', their: 'they', johns: 'John' }[B.id];
    const other = pick(ITEMS.filter((x) => x.id !== C.id), rng);
    const end = form === 'q' ? '?' : '.';
    const head = form === 'q' ? ['Is', A.t] : [cap(A.t), form === 'neg' ? "isn't" : 'is'];
    return { answer: [...head, B.t, `${C.t}${end}`], extra: [subjForm, `${other.t}${end}`] };
  },
  expansions: [
    {
      add: G('加上形容词：new 放在 my 和 book 之间', '形容詞を足す：new は my と book の間', 'Añade un adjetivo: new va entre my y book'),
      base: 'This is my book.',
      good: 'This is my new book.',
      bad: ['This is new my book.', 'This is my book new.'],
      meaning: G('这是我的新书。', 'これは私の新しい本です。', 'Este es mi libro nuevo.')
    },
    {
      add: G('问「谁的？」：Whose 放在最前面', '「だれの？」と聞く：Whose は文頭', 'Pregunta «¿de quién?»: Whose va al principio'),
      base: "It is John's bag.",
      good: 'Whose bag is it?',
      bad: ['Whose is it bag?', 'It is whose bag?'],
      meaning: G('这是谁的包？', 'それはだれのかばんですか？', '¿De quién es el bolso?')
    },
    {
      add: G('加上「也」：too 放在句尾', '「〜も」を足す：too は文末', 'Añade «también»: too va al final'),
      base: 'That is her pen.',
      good: 'That is her pen too.',
      bad: ['That too is her pen.', 'That is too her pen.'],
      meaning: G('那也是她的笔。', 'あれも彼女のペンです。', 'Ese también es su bolígrafo.')
    }
  ]
};

// ---------- 骨架 8：复数 The apples are red ----------
const DETS = [
  { id: 'the', t: 'the', zh: '', ja: 'その', es: ['los', 'las'], label: { zh: 'the（特指）', ja: 'the（その）', es: 'the (los / las)' } },
  { id: 'these', t: 'these', zh: '这些', ja: 'この', es: ['estos', 'estas'], label: { zh: '这些', ja: 'これらの', es: 'estos / estas' } },
  { id: 'those', t: 'those', zh: '那些', ja: 'あの', es: ['esos', 'esas'], label: { zh: '那些', ja: 'あれらの', es: 'esos / esas' } }
];
const PLURALS = [
  { id: 'apples', t: 'apples', sg: 'apple', zh: '苹果', ja: 'りんご', es: 'manzanas', f: true },
  { id: 'books', t: 'books', sg: 'book', zh: '书', ja: '本', es: 'libros' },
  { id: 'cars', t: 'cars', sg: 'car', zh: '车', ja: '車', es: 'coches' },
  { id: 'bags', t: 'bags', sg: 'bag', zh: '包', ja: 'かばん', es: 'bolsos' }
];
const pluralSentence = (c, form) => {
  const { D, N } = c;
  const a = ADJ[c.B.id || c.B];
  const q = form === 'q';
  const be = { pos: 'are', neg: "aren't", past: 'were', q: 'are' }[form];
  const subj = { r: 'subj', t: `${D.t} ${N.t}`, g: G(`${D.zh}${N.zh}`, `${D.ja}${N.ja}`, `${D.es[N.f ? 1 : 0]} ${N.es}`) };
  const verb = { r: 'be', t: be, g: { pos: G('是（复数用 are）', 'です（複数は are）', 'son'), neg: G('不', 'ではない', 'no son'), past: G('（过去）', '（過去）', 'eran'), q: G('……吗？', '〜ですか', '¿son…?') }[form] };
  const adj = { r: 'comp', t: a.t, g: G(a.zh, a.ja + 'い', adjEs(a, N.f, true)) };
  const out = sentence(q ? [verb, subj, adj] : [subj, verb, adj], q ? '?' : '.');
  const esS = cap(subj.g.es);
  const esA = adjEs(a, N.f, true);
  out.meaning = {
    zh: { pos: `${D.zh}${N.zh}都很${a.zh}。`, neg: `${D.zh}${N.zh}都不${a.zh}。`, past: `${D.zh}${N.zh}当时都很${a.zh}。`, q: `${D.zh}${N.zh}都${a.zh}吗？` }[form],
    ja: `${D.ja}${N.ja}は${a.ja}${JA_ADJ_END[form]}${q ? '？' : '。'}`,
    es: { pos: `${esS} son ${esA}.`, neg: `${esS} no son ${esA}.`, past: `${esS} eran ${esA}.`, q: `¿${esS} son ${esA}?` }[form]
  };
  return out;
};
const S8 = {
  id: 'en8',
  pattern: 'The / These / Those + nouns-s + are + B',
  slots: { D: DETS, N: PLURALS, B: THING_ADJ.map((id) => ({ id, ...ADJ[id] })) },
  pronounSlot: 'D',
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'q'] },
  combo: (rng) => ({ D: pick(DETS, rng), N: pick(PLURALS, rng), B: { id: pick(THING_ADJ, rng) } }),
  make: pluralSentence,
  wrongs: (c, form) => {
    const { D, N } = c;
    const adj = c.B.id || c.B;
    const be = { pos: 'are', neg: "aren't", past: 'were', q: 'are' }[form];
    const wrongBeP = { pos: 'is', neg: "isn't", past: 'was', q: 'is' }[form];
    const sgDet = { the: 'a', these: 'this', those: 'that' }[D.id];
    if (form === 'q') return [`${cap(wrongBeP)} ${D.t} ${N.t} ${adj}?`, `Are ${D.t} ${N.sg} ${adj}?`, `Are ${sgDet} ${N.t} ${adj}?`];
    return [`${cap(D.t)} ${N.t} ${wrongBeP} ${adj}.`, `${cap(D.t)} ${N.sg} ${be} ${adj}.`, `${cap(sgDet)} ${N.t} ${be} ${adj}.`];
  },
  tiles: (c, form) => {
    const { D, N } = c;
    const adj = c.B.id || c.B;
    const be = { pos: 'are', neg: "aren't", past: 'were', q: 'are' }[form];
    const wrongBeP = { pos: 'is', neg: "isn't", past: 'was', q: 'is' }[form];
    return form === 'q'
      ? { answer: ['Are', D.t, N.t, `${adj}?`], extra: ['Is', N.sg] }
      : { answer: [cap(D.t), N.t, be, `${adj}.`], extra: [wrongBeP, N.sg] };
  },
  expansions: [
    {
      add: G('加上「都」：all 放在最前面', '「全部」を足す：all は文頭', 'Añade «todos»: all va al principio'),
      base: 'The apples are red.',
      good: 'All the apples are red.',
      bad: ['The all apples are red.', 'The apples are all red all.'],
      meaning: G('所有的苹果都是红的。', 'りんごは全部赤いです。', 'Todas las manzanas son rojas.')
    },
    {
      add: G('加上地点：on the table 放在名词后面', '場所を足す：on the table は名詞の後ろ', 'Añade un lugar: on the table va después del nombre'),
      base: 'The books are new.',
      good: 'The books on the table are new.',
      bad: ['The on the table books are new.', 'The books are on the table new.'],
      meaning: G('桌上的书是新的。', 'テーブルの上の本は新しいです。', 'Los libros de la mesa son nuevos.')
    },
    {
      add: G('加上「非常」：very 放在形容词前面', '「とても」を足す：very は形容詞の前', 'Añade «muy»: very va antes del adjetivo'),
      base: 'These cars are expensive.',
      good: 'These cars are very expensive.',
      bad: ['These very cars are expensive.', 'These cars very are expensive.'],
      meaning: G('这些车非常贵。', 'この車はとても高いです。', 'Estos coches son muy caros.')
    }
  ]
};

// ---------- 骨架 3：I give John the apple（一般现在时，he gives） ----------
const RECEIVERS = [
  { id: 'john', t: 'John', zh: '约翰', ja: 'ジョン', es: 'a John' },
  { id: 'mary', t: 'Mary', zh: '玛丽', ja: 'メアリー', es: 'a Mary' },
  { id: 'mother', t: 'my mother', zh: '我妈妈', ja: '母', es: 'a mi madre' },
  { id: 'teacher', t: 'the teacher', zh: '老师', ja: '先生', es: 'al profesor' }
];
const GIFTS = [
  { id: 'apple', t: 'the apple', zh: '苹果', ja: 'りんご', es: 'la manzana' },
  { id: 'book', t: 'a book', zh: '一本书', ja: '本', es: 'un libro' },
  { id: 'money', t: 'the money', zh: '钱', ja: 'お金', es: 'el dinero' },
  { id: 'key', t: 'the key', zh: '钥匙', ja: 'かぎ', es: 'la llave' }
];
const giveVerb = (S, form) => ({ pos: S.third ? 'gives' : 'give', neg: `${S.third ? "doesn't" : "don't"} give`, past: 'gave', q: 'give' })[form];
const giveG = (form) =>
  ({ pos: G('给', 'あげる', 'dar'), neg: G('不给', 'あげない', 'no dar'), past: G('给了（过去）', 'あげた', 'dio / di'), q: G('给', 'あげる', 'dar') })[form];
const giveSentence = (c, form) => {
  const { A: S, R, T } = c;
  const q = form === 'q';
  const parts = [];
  if (q) parts.push({ r: 'aux', t: S.third ? 'does' : 'do', g: G('（问句开头）', '（疑問）', '(pregunta)') });
  parts.push({ r: 'subj', t: S.s, g: subjG(S) }, { r: 'verb', t: giveVerb(S, form), g: giveG(form) }, { r: 'recv', t: R.t, g: G(`给${R.zh}`, `${R.ja}に`, R.es) }, { r: 'obj', t: T.t, g: G(T.zh, `${T.ja}を`, T.es) });
  const out = sentence(parts, q ? '?' : '.');
  const es = S.es;
  const esS = cap(es.s);
  out.meaning = {
    zh: { pos: `${S.zh}给${R.zh}${T.zh}。`, neg: `${S.zh}不给${R.zh}${T.zh}。`, past: `${S.zh}给了${R.zh}${T.zh}。`, q: `${S.zh}给${R.zh}${T.zh}吗？` }[form],
    ja: `${S.ja}は${R.ja}に${T.ja}を${{ pos: 'あげます。', neg: 'あげません。', past: 'あげました。', q: 'あげますか？' }[form]}`,
    es: { pos: `${esS} le ${es.dar} ${T.es} ${R.es}.`, neg: `${esS} no le ${es.dar} ${T.es} ${R.es}.`, past: `${esS} le ${es.darP} ${T.es} ${R.es}.`, q: `¿${esS} le ${es.dar} ${T.es} ${R.es}?` }[form]
  };
  return out;
};
const S3 = {
  id: 'en3',
  pattern: 'A + give(s) + someone + something',
  slots: { A: PEOPLE, R: RECEIVERS, T: GIFTS },
  pronounSlot: 'A',
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'q'] },
  combo: (rng) => ({ A: pick(PEOPLE, rng), R: pick(RECEIVERS, rng), T: pick(GIFTS, rng) }),
  make: giveSentence,
  wrongs: (c, form) => {
    const { A: S, R, T } = c;
    const s = cap(S.s);
    if (form === 'q') return [`${S.third ? 'Do' : 'Does'} ${S.s} give ${R.t} ${T.t}?`, `${S.third ? 'Does' : 'Do'} ${S.s} gives ${R.t} ${T.t}?`, `Give ${S.s} ${R.t} ${T.t}?`];
    if (form === 'neg') return [`${s} ${S.third ? "don't" : "doesn't"} give ${R.t} ${T.t}.`, `${s} ${S.third ? "doesn't" : "don't"} gives ${R.t} ${T.t}.`, `${s} not give ${R.t} ${T.t}.`];
    if (form === 'past') return [`${s} gived ${R.t} ${T.t}.`, `${s} gives ${R.t} ${T.t}.`, `${s} gave ${T.t} ${R.t}.`];
    return [`${s} ${S.third ? 'give' : 'gives'} ${R.t} ${T.t}.`, `${s} ${giveVerb(S, 'pos')} ${T.t} ${R.t}.`, `${s} ${R.t} ${giveVerb(S, 'pos')} ${T.t}.`];
  },
  tiles: (c, form) => {
    const { A: S, R, T } = c;
    if (form === 'q') return { answer: [S.third ? 'Does' : 'Do', S.s, 'give', R.t, `${T.t}?`], extra: [S.third ? 'Do' : 'Does', 'gives'] };
    const v = giveVerb(S, form);
    return { answer: [cap(S.s), v, R.t, `${T.t}.`], extra: [form === 'pos' ? (S.third ? 'give' : 'gives') : form === 'neg' ? `${S.third ? "don't" : "doesn't"} give` : 'gived'] };
  },
  expansions: [
    {
      add: G('加上「每天早上」：every morning 放在句尾', '「毎朝」を足す：every morning は文末', 'Añade «todas las mañanas»: every morning va al final'),
      base: 'I give John the apple.',
      good: 'I give John the apple every morning.',
      bad: ['I give every morning John the apple.', 'Every morning give I John the apple.'],
      meaning: G('我每天早上把苹果给约翰。', '私は毎朝ジョンにりんごをあげます。', 'Le doy la manzana a John todas las mañanas.')
    },
    {
      add: G('加上地点：at school 放在宾语后面', '場所を足す：at school は目的語の後ろ', 'Añade un lugar: at school va después del objeto'),
      base: 'She gives Mary a book.',
      good: 'She gives Mary a book at school.',
      bad: ['She at school gives Mary a book.', 'She gives at school Mary a book.'],
      meaning: G('她在学校给玛丽一本书。', '彼女は学校でメアリーに本をあげます。', 'Ella le da un libro a Mary en la escuela.')
    },
    {
      add: G('加上形容词：red 放在 apple 前面', '形容詞を足す：red は apple の前', 'Añade un adjetivo: red va antes de apple'),
      base: 'We give the teacher the apple.',
      good: 'We give the teacher the red apple.',
      bad: ['We give the teacher the apple red.', 'We give red the teacher the apple.'],
      meaning: G('我们把红苹果给老师。', '私たちは先生に赤いりんごをあげます。', 'Le damos la manzana roja al profesor.')
    }
  ]
};

// ---------- 骨架 5：He gives it to him（宾格代词 me / him / her） ----------
const giveItSentence = (c, form) => {
  const { A: S, O } = c;
  const q = form === 'q';
  const parts = [];
  if (q) parts.push({ r: 'aux', t: S.third ? 'does' : 'do', g: G('（问句开头）', '（疑問）', '(pregunta)') });
  parts.push(
    { r: 'subj', t: S.s, g: subjG(S) },
    { r: 'verb', t: giveVerb(S, form), g: giveG(form) },
    { r: 'obj', t: 'it', g: G('它', 'それを', 'lo') },
    { r: 'recv', t: `to ${O.o}`, g: G(`给${O.zh}`, `${O.jaO}に`, O.es.a || { yo: 'a mí', tú: 'a ti', nosotros: 'a nosotros' }[O.es.s]) }
  );
  const out = sentence(parts, q ? '?' : '.');
  const es = S.es;
  const cl = `${O.es.cl} lo`;
  const extra = O.es.a ? ` ${O.es.a}` : '';
  const esS = cap(es.s);
  out.meaning = {
    zh: { pos: `${S.zh}把它给${O.zh}。`, neg: `${S.zh}不把它给${O.zh}。`, past: `${S.zh}把它给了${O.zh}。`, q: `${S.zh}把它给${O.zh}吗？` }[form],
    ja: `${S.ja}は${O.jaO}にそれを${{ pos: 'あげます。', neg: 'あげません。', past: 'あげました。', q: 'あげますか？' }[form]}`,
    es: { pos: `${esS} ${cl} ${es.dar}${extra}.`, neg: `${esS} no ${cl} ${es.dar}${extra}.`, past: `${esS} ${cl} ${es.darP}${extra}.`, q: `¿${esS} ${cl} ${es.dar}${extra}?` }[form]
  };
  return out;
};
const S5 = {
  id: 'en5',
  pattern: 'A + give(s) + it + to + me / him / her',
  slots: { A: PEOPLE, O: PEOPLE },
  pronounSlot: 'O',
  // 换宾语时不能换成和主语同一个人（不说 I give it to me）
  allowSwap: (c, f) => f.id !== c.A.id,
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'q'] },
  combo: (rng) => {
    const A = pick(PEOPLE, rng);
    return { A, O: pick(PEOPLE.filter((p) => p.id !== A.id), rng) };
  },
  make: giveItSentence,
  wrongs: (c, form) => {
    const { A: S, O } = c;
    const s = cap(S.s);
    const v = giveVerb(S, form);
    if (form === 'q') return [`${S.third ? 'Does' : 'Do'} ${S.s} give it to ${O.s === 'I' ? 'I' : O.s}?`, `${S.third ? 'Does' : 'Do'} ${S.s} give to ${O.o} it?`, `${S.third ? 'Do' : 'Does'} ${S.s} give it to ${O.o}?`];
    return [`${s} ${v} it to ${O.s === 'I' ? 'I' : O.s}.`, `${s} ${v} to ${O.o} it.`, `${s} ${v} ${O.poss} it.`].filter((x) => x !== `${s} ${v} it to ${O.o}.`);
  },
  tiles: (c, form) => {
    const { A: S, O } = c;
    if (form === 'q') return { answer: [S.third ? 'Does' : 'Do', S.s, 'give', 'it', 'to', `${O.o}?`], extra: [`${O.s === 'I' ? 'I' : O.s}?`] };
    return { answer: [cap(S.s), giveVerb(S, form), 'it', 'to', `${O.o}.`], extra: [`${O.s === 'I' ? 'I' : O.s}.`] };
  },
  expansions: [
    {
      add: G('加上「马上」：right away 放在句尾', '「すぐに」を足す：right away は文末', 'Añade «enseguida»: right away va al final'),
      base: 'He gives it to me.',
      good: 'He gives it to me right away.',
      bad: ['He gives right away it to me.', 'Right away gives he it to me.'],
      meaning: G('他马上把它给我。', '彼はすぐにそれを私にくれます。', 'Él me lo da enseguida.')
    },
    {
      add: G('加上「明天」：tomorrow 放在句尾，动词用 will give', '「明日」を足す：tomorrow は文末、動詞は will give', 'Añade «mañana»: tomorrow al final y el verbo pasa a will give'),
      base: 'She gives it to him.',
      good: 'She will give it to him tomorrow.',
      bad: ['She will gives it to him tomorrow.', 'She tomorrow will give it to him.'],
      meaning: G('她明天会把它给他。', '彼女は明日それを彼にあげるでしょう。', 'Ella se lo dará mañana.')
    },
    {
      add: G('把 it 换成具体的东西：the key', 'it を具体的な物に：the key', 'Cambia it por algo concreto: the key'),
      base: 'They give it to us.',
      good: 'They give the key to us.',
      bad: ['They give to us the key it.', 'They give it the key to us.'],
      meaning: G('他们把钥匙给我们。', '彼らは私たちにかぎをくれます。', 'Ellos nos dan la llave.')
    }
  ]
};

// ---------- 骨架 9：can / must / want to + 动词原形 ----------
const MODALS = [
  { id: 'can', zh: '能', zhNeg: '不能', ja: 'pot', es: 'poder' },
  { id: 'must', zh: '必须', zhNeg: '不可以', ja: 'must', es: 'deber' },
  { id: 'want', zh: '想', zhNeg: '不想', ja: 'tai', es: 'querer' }
];
const VPS = [
  { id: 'eat', t: 'eat the apple', zh: '吃苹果', jaObj: 'りんごを', ja: { pot: '食べられ', must: '食べなければ', mustNeg: '食べては', tai: '食べた' }, es: 'comer la manzana' },
  { id: 'read', t: 'read the book', zh: '看这本书', jaObj: 'その本を', ja: { pot: '読め', must: '読まなければ', mustNeg: '読んでは', tai: '読みた' }, es: 'leer el libro' },
  { id: 'go', t: 'go home', zh: '回家', jaObj: '家に', ja: { pot: '帰れ', must: '帰らなければ', mustNeg: '帰っては', tai: '帰りた' }, es: 'ir a casa' },
  { id: 'buy', t: 'buy the car', zh: '买那辆车', jaObj: 'その車を', ja: { pot: '買え', must: '買わなければ', mustNeg: '買っては', tai: '買いた' }, es: 'comprar el coche' },
  { id: 'give', t: 'give it to him', zh: '把它给他', jaObj: '彼にそれを', ja: { pot: 'あげられ', must: 'あげなければ', mustNeg: 'あげては', tai: 'あげた' }, es: 'dárselo a él' }
];
const modalEn = (S, M, form) => {
  if (M.id === 'want') return { pos: S.third ? 'wants to' : 'want to', neg: `${S.third ? "doesn't" : "don't"} want to`, q: ['want to'] }[form];
  return { pos: M.id, neg: M.id === 'can' ? "can't" : "mustn't", q: [] }[form];
};
const modalSentence = (c, form) => {
  const { A: S, M, V } = c;
  const q = form === 'q';
  const parts = [];
  if (q) {
    parts.push({ r: 'aux', t: M.id === 'want' ? (S.third ? 'does' : 'do') : M.id, g: G(`${M.zh}……吗`, '（疑問）', '(pregunta)') });
    parts.push({ r: 'subj', t: S.s, g: subjG(S) });
    if (M.id === 'want') parts.push({ r: 'aux', t: 'want to', g: G('想', '〜たい', 'querer') });
  } else {
    parts.push({ r: 'subj', t: S.s, g: subjG(S) }, { r: 'aux', t: modalEn(S, M, form), g: G(form === 'neg' ? M.zhNeg : M.zh, { pot: '〜できる', must: '〜なければならない', tai: '〜たい' }[M.ja], M.es) });
  }
  parts.push({ r: 'verb', t: V.t, g: G(V.zh, V.jaObj + V.ja.tai.replace(/た$/, '') , V.es) });
  const out = sentence(parts, q ? '?' : '.');
  const jaEnd = {
    pot: { pos: `${V.ja.pot}ます`, neg: `${V.ja.pot}ません`, q: `${V.ja.pot}ますか` },
    must: { pos: `${V.ja.must}なりません`, neg: `${V.ja.mustNeg}いけません`, q: `${V.ja.must}なりませんか` },
    tai: { pos: `${V.ja.tai}いです`, neg: `${V.ja.tai}くないです`, q: `${V.ja.tai}いですか` }
  }[M.ja][form];
  const es = S.es;
  const esM = es[M.es];
  const esS = cap(es.s);
  out.meaning = {
    zh: { pos: `${S.zh}${M.zh}${V.zh}。`, neg: `${S.zh}${M.zhNeg}${V.zh}。`, q: `${S.zh}${M.zh}${V.zh}吗？` }[form],
    ja: `${S.ja}は${V.jaObj}${jaEnd}${q ? '？' : '。'}`,
    es: { pos: `${esS} ${esM} ${V.es}.`, neg: `${esS} no ${esM} ${V.es}.`, q: `¿${esS} ${esM} ${V.es}?` }[form]
  };
  return out;
};
const S9 = {
  id: 'en9',
  pattern: 'A + can / must / want to + verb',
  slots: { A: PEOPLE, M: MODALS, V: VPS },
  pronounSlot: 'A',
  forms: { A: ['pos'], B: ['pos', 'neg', 'q'] },
  combo: (rng) => ({ A: pick(PEOPLE, rng), M: pick(MODALS, rng), V: pick(VPS, rng) }),
  make: modalSentence,
  wrongs: (c, form) => {
    const { A: S, M, V } = c;
    const s = cap(S.s);
    const vs = V.t.replace(/^(\w+)/, (w) => (w === 'go' ? 'goes' : `${w}s`));
    if (form === 'q') return M.id === 'want' ? [`${S.third ? 'Do' : 'Does'} ${S.s} want to ${V.t}?`, `${S.third ? 'Does' : 'Do'} ${S.s} wants to ${V.t}?`, `${s} want to ${V.t}?`] : [`${cap(M.id)} ${S.s} to ${V.t}?`, `${cap(M.id)} ${S.s} ${vs}?`, `${S.third ? 'Does' : 'Do'} ${S.s} ${M.id} ${V.t}?`];
    const m = modalEn(S, M, form);
    if (M.id === 'want') return [`${s} ${form === 'pos' ? (S.third ? 'want to' : 'wants to') : `${S.third ? "don't" : "doesn't"} want to`} ${V.t}.`, `${s} ${m.replace(' to', '')} ${V.t}.`, `${s} ${m} ${vs}.`];
    return [`${s} ${m} to ${V.t}.`, `${s} ${m} ${vs}.`, `${s} ${M.id === 'can' ? (form === 'neg' ? "don't can" : 'cans') : form === 'neg' ? "don't must" : 'musts'} ${V.t}.`];
  },
  tiles: (c, form) => {
    const { A: S, M, V } = c;
    if (form === 'q') return M.id === 'want' ? { answer: [S.third ? 'Does' : 'Do', S.s, 'want to', `${V.t}?`], extra: ['wants to', S.third ? 'Do' : 'Does'] } : { answer: [cap(M.id), S.s, `${V.t}?`], extra: ['to', 'do'] };
    return { answer: [cap(S.s), modalEn(S, M, form), `${V.t}.`], extra: [M.id === 'want' ? (S.third ? 'want to' : 'wants to') : 'to', form === 'neg' ? "don't" : 'does'] };
  },
  expansions: [
    {
      add: G('加上「现在」：now 放在句尾', '「今」を足す：now は文末', 'Añade «ahora»: now va al final'),
      base: 'I must go home.',
      good: 'I must go home now.',
      bad: ['I must now go home now.', 'Now must I go home.'],
      meaning: G('我现在必须回家。', '私は今、家に帰らなければなりません。', 'Debo ir a casa ahora.')
    },
    {
      add: G('加上原因：because 引出后面的小句子', '理由を足す：because のあとに小さな文', 'Añade una causa: because introduce otra frase'),
      base: 'She wants to eat the apple.',
      good: 'She wants to eat the apple because she is hungry.',
      bad: ['She wants to eat because she is hungry the apple.', 'She wants to eat the apple because hungry she is.'],
      meaning: G('她想吃苹果，因为她饿了。', '彼女はおなかがすいているので、りんごを食べたいです。', 'Ella quiere comer la manzana porque tiene hambre.')
    },
    {
      add: G('加上「今天」：today 放在句尾', '「今日」を足す：today は文末', 'Añade «hoy»: today va al final'),
      base: "We can't buy the car.",
      good: "We can't buy the car today.",
      bad: ["We can't today buy the car.", "Today can't we buy the car."],
      meaning: G('我们今天买不了那辆车。', '私たちは今日その車を買えません。', 'Hoy no podemos comprar el coche.')
    }
  ]
};

export const EN_SKELETONS = { en1: S1, en7: S7, en2: S2, en8: S8, en3: S3, en5: S5, en9: S9 };
