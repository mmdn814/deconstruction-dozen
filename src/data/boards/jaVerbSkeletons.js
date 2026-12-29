// 日语棋盘的动词骨架：12 金句里的句 3、4、5、6（「给」类：A は B に C を V-ます）
// 和句 9、10、11、12（必须 / 想要 / 打算 / 不能：A は C を V）。
// 和 skeletons.js 里的名词、形容词骨架用同一套接口：slots、forms、combo、make、wrongs、tiles、expansions。
// 句子意思按母语写：zh / en / es。振假名标记：〔漢字|かな〕。

const R = (t, k) => (k && k !== t ? `〔${t}|${k}〕` : t);
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];
const part = (r, base, p, rd, g) => ({ r, base, p: p || '', rd, g });

// ---------- 名词（宾语） ----------
// en / es：放进句子里的样子（带冠词）
const N = (id, t, k, rd, zh, en, es) => ({ id, t, k, rd, zh, en, es });
export const VERB_NOUNS = [
  N('ringo', 'りんご', null, 'ringo', '苹果', 'an apple', 'una manzana'),
  N('hana', '花', 'はな', 'hana', '花', 'flowers', 'flores'),
  N('hon', '本', 'ほん', 'hon', '书', 'a book', 'un libro'),
  N('okashi', 'お菓子', 'おかし', 'okashi', '点心', 'sweets', 'dulces'),
  N('kasa', '傘', 'かさ', 'kasa', '伞', 'an umbrella', 'un paraguas'),
  N('pen', 'ペン', null, 'pen', '笔', 'a pen', 'un bolígrafo'),
  N('okane', 'お金', 'おかね', 'okane', '钱', 'money', 'dinero'),
  N('shashin', '写真', 'しゃしん', 'shashin', '照片', 'a photo', 'una foto'),
  N('pasupooto', 'パスポート', null, 'pasupooto', '护照', 'my passport', 'mi pasaporte'),
  N('kippu', '切符', 'きっぷ', 'kippu', '车票', 'a ticket', 'un billete'),
  N('tegami', '手紙', 'てがみ', 'tegami', '信', 'a letter', 'una carta'),
  N('meeru', 'メール', null, 'meeru', '邮件', 'an email', 'un correo'),
  N('kagi', '鍵', 'かぎ', 'kagi', '钥匙', 'the key', 'la llave'),
  N('denwabangou', '電話番号', 'でんわばんごう', 'denwa bangou', '电话号码', 'my phone number', 'mi número de teléfono'),
  N('juusho', '住所', 'じゅうしょ', 'juusho', '地址', 'my address', 'mi dirección'),
  N('namae', '名前', 'なまえ', 'namae', '名字', 'my name', 'mi nombre'),
  N('raamen', 'ラーメン', null, 'raamen', '拉面', 'ramen', 'ramen'),
  N('pan', 'パン', null, 'pan', '面包', 'bread', 'pan'),
  N('keeki', 'ケーキ', null, 'keeki', '蛋糕', 'a cake', 'un pastel'),
  N('koohii', 'コーヒー', null, 'koohii', '咖啡', 'coffee', 'café'),
  N('ocha', 'お茶', 'おちゃ', 'ocha', '茶', 'tea', 'té'),
  N('mizu', '水', 'みず', 'mizu', '水', 'water', 'agua'),
  N('biiru', 'ビール', null, 'biiru', '啤酒', 'beer', 'cerveza'),
  N('shinbun', '新聞', 'しんぶん', 'shinbun', '报纸', 'the newspaper', 'el periódico'),
  N('eiga', '映画', 'えいが', 'eiga', '电影', 'a movie', 'una película'),
  N('terebi', 'テレビ', null, 'terebi', '电视', 'TV', 'la tele'),
  N('gohan', 'ご飯', 'ごはん', 'gohan', '饭', 'a meal', 'la comida'),
  N('nihongo', '日本語', 'にほんご', 'nihongo', '日语', 'Japanese', 'japonés'),
  N('eigo', '英語', 'えいご', 'eigo', '英语', 'English', 'inglés')
];
const noun = (id) => VERB_NOUNS.find((x) => x.id === id);

// 指示代词做宾语（句 5、6：それを）
const DEMO_OBJ = [
  { id: 'kore', t: 'これ', rd: 'kore', zh: '这个', en: 'this', es: 'esto', demo: true },
  { id: 'sore', t: 'それ', rd: 'sore', zh: '那个', en: 'that', es: 'eso', demo: true },
  { id: 'are', t: 'あれ', rd: 'are', zh: '那个（远处的）', en: 'that one over there', es: 'aquello', demo: true }
];

// ---------- 接受的人（に） ----------
// es.cl：西语的间接宾语代词；es.a：句末的「a …」（me / te 不用）
const RECV = [
  { id: 'jon', t: 'ジョン', rd: 'jon', zh: '约翰', en: 'John', es: { cl: 'le', a: 'a John' } },
  { id: 'kare', t: '彼', k: 'かれ', rd: 'kare', zh: '他', en: 'him', es: { cl: 'le', a: 'a él' } },
  { id: 'kanojo', t: '彼女', k: 'かのじょ', rd: 'kanojo', zh: '她', en: 'her', es: { cl: 'le', a: 'a ella' } },
  { id: 'tomodachi', t: '友達', k: 'ともだち', rd: 'tomodachi', zh: '朋友', en: 'my friend', es: { cl: 'le', a: 'a mi amigo' } },
  { id: 'sensei', t: '先生', k: 'せんせい', rd: 'sensei', zh: '老师', en: 'the teacher', es: { cl: 'le', a: 'al profesor' } },
  { id: 'haha', t: '母', k: 'はは', rd: 'haha', zh: '妈妈', en: 'my mother', es: { cl: 'le', a: 'a mi madre' } },
  { id: 'tanaka', t: '田中さん', k: 'たなかさん', rd: 'tanaka-san', zh: '田中', en: 'Mr. Tanaka', es: { cl: 'le', a: 'al señor Tanaka' } }
];
// 句 6：「她把那个给他 / 我 / 你 / 他们」
const RECV6 = [
  RECV[1],
  { id: 'watashi', t: '私', k: 'わたし', rd: 'watashi', zh: '我', en: 'me', es: { cl: 'me', a: '' } },
  { id: 'anata', t: 'あなた', rd: 'anata', zh: '你', en: 'you', es: { cl: 'te', a: '' } },
  { id: 'karera', t: '彼ら', k: 'かれら', rd: 'karera', zh: '他们', en: 'them', es: { cl: 'les', a: 'a ellos' } }
];

// ---------- 主语 ----------
// en.s3：英语动词要不要加 s；es.i：西语变位的位置 [yo, él/ella, nosotros, tú]
const SUBJ = {
  watashi: { id: 'watashi', t: '私', k: 'わたし', rd: 'watashi', zh: '我', en: { s: 'I', s3: false, be: 'am' }, es: { s: 'yo', i: 0 } },
  kare: { id: 'kare', t: '彼', k: 'かれ', rd: 'kare', zh: '他', en: { s: 'he', s3: true, be: 'is' }, es: { s: 'él', i: 1 } },
  kanojo: { id: 'kanojo', t: '彼女', k: 'かのじょ', rd: 'kanojo', zh: '她', en: { s: 'she', s3: true, be: 'is' }, es: { s: 'ella', i: 1 } },
  watashitachi: { id: 'watashitachi', t: '私たち', k: 'わたしたち', rd: 'watashitachi', zh: '我们', en: { s: 'we', s3: false, be: 'are' }, es: { s: 'nosotros', i: 2 } },
  anata: { id: 'anata', t: 'あなた', rd: 'anata', zh: '你', en: { s: 'you', s3: false, be: 'are' }, es: { s: 'tú', i: 3 } }
};

// ---------- 「给」类动词（句 3–6） ----------
// st：ます形的词干 [写法, 读音]；zh.v / zh.p：现在 / 过去，{B} 是接受的人
// es.pres / es.past：[yo, él, nosotros]
const GIVE = [
  {
    id: 'ageru', st: ['あげ'], rd: 'age', zh: { v: '给{B}', p: '给了{B}' }, en: { base: 'give', s3: 'gives', past: 'gave' },
    es: { pres: ['doy', 'da', 'damos'], past: ['di', 'dio', 'dimos'] }, objs: ['ringo', 'hana', 'hon', 'okashi']
  },
  {
    id: 'kasu', ba: true, st: ['貸し', 'かし'], rd: 'kashi', zh: { v: '借给{B}', p: '借给了{B}' }, en: { base: 'lend', s3: 'lends', past: 'lent' },
    es: { pres: ['presto', 'presta', 'prestamos'], past: ['presté', 'prestó', 'prestamos'] }, objs: ['kasa', 'hon', 'pen', 'okane']
  },
  {
    id: 'miseru', ba: true, st: ['見せ', 'みせ'], rd: 'mise', zh: { v: '给{B}看', p: '给{B}看了' }, en: { base: 'show', s3: 'shows', past: 'showed' },
    es: { pres: ['muestro', 'muestra', 'mostramos'], past: ['mostré', 'mostró', 'mostramos'] }, objs: ['shashin', 'pasupooto', 'kippu', 'tegami']
  },
  {
    id: 'okuru', ba: true, st: ['送り', 'おくり'], rd: 'okuri', zh: { v: '寄给{B}', p: '寄给了{B}' }, en: { base: 'send', s3: 'sends', past: 'sent' },
    es: { pres: ['envío', 'envía', 'enviamos'], past: ['envié', 'envió', 'enviamos'] }, objs: ['tegami', 'shashin', 'meeru', 'hana']
  },
  {
    id: 'watasu', ba: true, st: ['渡し', 'わたし'], rd: 'watashi', zh: { v: '交给{B}', p: '交给了{B}' }, en: { base: 'hand', s3: 'hands', past: 'handed' },
    es: { pres: ['entrego', 'entrega', 'entregamos'], past: ['entregué', 'entregó', 'entregamos'] }, objs: ['kagi', 'kippu', 'tegami', 'okane']
  },
  {
    id: 'oshieru', st: ['教え', 'おしえ'], rd: 'oshie', zh: { v: '告诉{B}', p: '告诉了{B}' }, en: { base: 'tell', s3: 'tells', past: 'told' },
    es: { pres: ['digo', 'dice', 'decimos'], past: ['dije', 'dijo', 'dijimos'] }, objs: ['denwabangou', 'juusho', 'namae'], noDemo: true
  }
];

const GIVE_END = {
  pos: ['ます', 'masu'],
  neg: ['ません', 'masen'],
  past: ['ました', 'mashita'],
  pastNeg: ['ませんでした', 'masen deshita'],
  q: ['ますか', 'masu ka'],
  pastQ: ['ましたか', 'mashita ka']
};
const isQ = (form) => /Q$|^q$/.test(form);

// 「我的」跟着主语变：we → our、he → his（西语 mi → nuestro / su）
const POSS = {
  watashi: { en: 'my', es: ['mi', 'mi'] },
  anata: { en: 'your', es: ['tu', 'tu'] },
  kare: { en: 'his', es: ['su', 'su'] },
  kanojo: { en: 'her', es: ['su', 'su'] },
  watashitachi: { en: 'our', es: ['nuestro', 'nuestra'] }
};
const FEM = /^(mi|tu|su) (dirección)/;
const possFor = (S, C) => {
  const p = POSS[S.id] || POSS.watashi;
  return {
    ...C,
    en: C.en.replace(/^my /, `${p.en} `),
    es: C.es.replace(/^mi /, `${FEM.test(C.es) ? p.es[1] : p.es[0]} `)
  };
};

// 把词干和词尾拼成带振假名的写法
// 振假名只标在词干上，后面的词尾不标：〔食べ|たべ〕たいです
const withStem = (st, tail) => R(st[0], st[1] || null) + tail;

// 动词块：问句的「か」单独标成助词色块
const verbBlock = (base, rd, form, g) => ({ r: 'verb', m: isQ(form) ? `${base.slice(0, -1)}[か？]` : `${base}。`, rd, g });

const enGive = (S, V, form) => {
  const s3 = S.en.s3;
  return {
    pos: s3 ? V.en.s3 : V.en.base,
    neg: `${s3 ? "doesn't" : "don't"} ${V.en.base}`,
    past: V.en.past,
    pastNeg: `didn't ${V.en.base}`,
    q: V.en.base,
    pastQ: V.en.base
  }[form];
};

/**
 * 句 3–6：A は B に C を V（noun 宾语）或 A は C を B に V（指示代词宾语，句 5、6）
 */
// 给「我」东西：あげる 要换成 くれる（彼女は私にそれをくれます）
const giveStem = (V, B) => (V.id === 'ageru' && B.id === 'watashi' ? { st: ['くれ'], rd: 'kure' } : { st: V.st, rd: V.rd });

const giveSentence = (c, form) => {
  const { A, B, V } = c;
  const C = possFor(A, c.C);
  const demo = !!C.demo;
  const [tail, tailRd] = GIVE_END[form];
  const stem = giveStem(V, B);
  const vBase = withStem(stem.st, tail);
  const vRd = `${stem.rd}${tailRd}`;
  const pTopic = part('topic', R(A.t, A.k), 'は', `${A.rd} wa`, { zh: A.zh, en: cap(A.en.s), es: A.es.s });
  const pRecv = part('recv', R(B.t, B.k), 'に', `${B.rd} ni`, { zh: B.zh, en: `(to) ${B.en}`, es: B.es.a || B.es.cl });
  const pObj = part('obj', R(C.t, C.k), 'を', `${C.rd} o`, { zh: C.zh, en: C.en, es: C.es });
  const parts = demo ? [pTopic, pObj, pRecv] : [pTopic, pRecv, pObj];
  const blocks = parts.map((x) => ({ r: x.r, m: `${x.base}[${x.p}]`, rd: x.rd, g: x.g }));
  const vG = { zh: V.zh.v.replace('{B}', ''), en: V.en.base, es: V.es.pres[0] };
  blocks.push(verbBlock(vBase, vRd, form, vG));
  const ja = parts.map((x) => x.base + x.p).join('') + vBase + (isQ(form) ? '？' : '。');

  // 中文
  const zhV = (form.startsWith('past') ? V.zh.p : V.zh.v).replace('{B}', B.zh);
  // 借给、寄给、交给、给…看 用「把」更自然：我把信交给了老师
  const zhCore = demo || V.ba ? `把${C.zh}${zhV}` : `${zhV}${C.zh}`;
  const zh = {
    pos: `${A.zh}${zhCore}。`,
    neg: `${A.zh}不${zhCore}。`,
    past: `${A.zh}${zhCore}。`,
    pastNeg: `${A.zh}没${zhCore.replace('了', '')}。`,
    q: `${A.zh}${zhCore}吗？`,
    pastQ: `${A.zh}${zhCore}吗？`
  }[form];

  // 英语
  const vEn = enGive(A, V, form);
  const rest = demo ? `${C.en} to ${B.en}` : `${B.en} ${C.en}`;
  const en = {
    q: `${A.en.s3 ? 'Does' : 'Do'} ${A.en.s} ${vEn} ${rest}?`,
    pastQ: `Did ${A.en.s} ${vEn} ${rest}?`
  }[form] || `${cap(A.en.s)} ${vEn} ${rest}.`;

  // 西语：(no) le doy una manzana a John
  const conj = (form.startsWith('past') ? V.es.past : V.es.pres)[A.es.i];
  const neg = form === 'neg' || form === 'pastNeg';
  const esCore = `${neg ? 'no ' : ''}${B.es.cl} ${conj} ${C.es}${B.es.a ? ` ${B.es.a}` : ''}`;
  const es = isQ(form) ? `¿${cap(A.es.s)} ${esCore}?` : `${cap(A.es.s)} ${esCore}.`;

  return { ja, blocks, meaning: { zh, en, es } };
};

const giveWrongs = (c, form) => {
  const { A, B, C, V } = c;
  const a = R(A.t, A.k);
  const b = R(B.t, B.k);
  const cc = R(C.t, C.k);
  const [tail] = GIVE_END[form];
  const end = isQ(form) ? '？' : '。';
  const v = withStem(giveStem(V, B).st, tail);
  const dict = V.id === 'ageru' ? 'あげる' : null;
  // 常见错误：に / を 用反、助词用 が、动词原形接 ます
  return [
    C.demo ? `${a}は${cc}に${b}を${v}${end}` : `${a}は${b}を${cc}に${v}${end}`,
    C.demo ? `${a}は${cc}が${b}に${v}${end}` : `${a}は${b}に${cc}が${v}${end}`,
    C.demo ? `${a}を${cc}は${b}に${v}${end}` : dict ? `${a}は${b}に${cc}を${dict}${tail}${end}` : `${a}を${b}は${cc}に${v}${end}`
  ];
};

const giveTiles = (c, form, rng) => {
  const { A, B, C, V } = c;
  const [tail] = GIVE_END[form];
  const v = withStem(giveStem(V, B).st, tail) + (isQ(form) ? '？' : '。');
  const otherV = pick(GIVE.filter((x) => x.id !== V.id), rng);
  const answer = C.demo
    ? [R(A.t, A.k), 'は', R(C.t, C.k), 'を', R(B.t, B.k), 'に', v]
    : [R(A.t, A.k), 'は', R(B.t, B.k), 'に', R(C.t, C.k), 'を', v];
  return { answer, extra: ['が', 'で', withStem(otherV.st, tail) + (isQ(form) ? '？' : '。')] };
};

const giveDef = ({ id, pattern, subjects, recv, demo, forms, expansions }) => {
  const objsOf = (V) => (demo ? DEMO_OBJ : V.objs.map(noun));
  const verbs = demo ? GIVE.filter((v) => !v.noDemo) : GIVE;
  return {
    id,
    pattern,
    slots: { A: subjects, B: recv, V: verbs, C: demo ? DEMO_OBJ : [...new Set(verbs.flatMap((v) => v.objs))].map(noun) },
    pronounSlot: 'B',
    forms,
    combo: (rng) => {
      const V = pick(verbs, rng);
      return { A: pick(subjects, rng), B: pick(recv, rng), V, C: pick(objsOf(V), rng) };
    },
    // 换人的时候，宾语和动词不变（不会造出「教える + 花」这种句子）
    allowSwap: () => true,
    make: giveSentence,
    wrongs: giveWrongs,
    tiles: giveTiles,
    expansions
  };
};

// ---------- 「做」类动词（句 9–12：必须 / 想要 / 打算 / 不能） ----------
// st：ます词干；nai：ない词干；dict：原形；pot：可能形词干。都是 [写法, 读音]
const DO = [
  {
    id: 'taberu', st: ['食べ', 'たべ'], nai: ['食べ', 'たべ'], dict: ['食べる', 'たべる'], pot: ['食べられ', 'たべられ'], rd: { st: 'tabe', nai: 'tabe', dict: 'taberu', pot: 'taberare' },
    zh: '吃', en: 'eat', es: 'comer', objs: ['ringo', 'raamen', 'pan', 'keeki']
  },
  {
    id: 'nomu', st: ['飲み', 'のみ'], nai: ['飲ま', 'のま'], dict: ['飲む', 'のむ'], pot: ['飲め', 'のめ'], rd: { st: 'nomi', nai: 'noma', dict: 'nomu', pot: 'nome' },
    zh: '喝', en: 'drink', es: 'tomar', objs: ['koohii', 'ocha', 'mizu', 'biiru']
  },
  {
    id: 'yomu', st: ['読み', 'よみ'], nai: ['読ま', 'よま'], dict: ['読む', 'よむ'], pot: ['読め', 'よめ'], rd: { st: 'yomi', nai: 'yoma', dict: 'yomu', pot: 'yome' },
    zh: '看', en: 'read', es: 'leer', objs: ['hon', 'shinbun', 'tegami']
  },
  {
    id: 'miru', st: ['見', 'み'], nai: ['見', 'み'], dict: ['見る', 'みる'], pot: ['見られ', 'みられ'], rd: { st: 'mi', nai: 'mi', dict: 'miru', pot: 'mirare' },
    zh: '看', en: 'watch', es: 'ver', objs: ['eiga', 'terebi', 'shashin']
  },
  {
    id: 'kau', st: ['買い', 'かい'], nai: ['買わ', 'かわ'], dict: ['買う', 'かう'], pot: ['買え', 'かえ'], rd: { st: 'kai', nai: 'kawa', dict: 'kau', pot: 'kae' },
    zh: '买', en: 'buy', es: 'comprar', objs: ['kippu', 'pan', 'kasa', 'hon']
  },
  {
    id: 'kaku', st: ['書き', 'かき'], nai: ['書か', 'かか'], dict: ['書く', 'かく'], pot: ['書け', 'かけ'], rd: { st: 'kaki', nai: 'kaka', dict: 'kaku', pot: 'kake' },
    zh: '写', en: 'write', es: 'escribir', objs: ['tegami', 'meeru', 'namae']
  },
  {
    id: 'tsukuru', st: ['作り', 'つくり'], nai: ['作ら', 'つくら'], dict: ['作る', 'つくる'], pot: ['作れ', 'つくれ'], rd: { st: 'tsukuri', nai: 'tsukura', dict: 'tsukuru', pot: 'tsukure' },
    zh: '做', en: 'make', es: 'hacer', objs: ['gohan', 'keeki']
  },
  {
    id: 'benkyou', st: ['勉強し', 'べんきょうし'], nai: ['勉強し', 'べんきょうし'], dict: ['勉強する', 'べんきょうする'], pot: ['勉強でき', 'べんきょうでき'],
    rd: { st: 'benkyou shi', nai: 'benkyou shi', dict: 'benkyou suru', pot: 'benkyou deki' }, zh: '学', en: 'study', es: 'estudiar', objs: ['nihongo', 'eigo']
  }
];

// 每种说法：用哪个词干 + 词尾；这几种问句要换成问「你」
const DO_END = {
  must: ['nai', 'なければなりません', 'nakereba narimasen'],
  mustNot: ['nai', 'なくてもいいです', 'nakute mo ii desu'],
  mustPast: ['nai', 'なければなりませんでした', 'nakereba narimasen deshita'],
  want: ['st', 'たいです', 'tai desu'],
  wantNeg: ['st', 'たくないです', 'takunai desu'],
  wantPast: ['st', 'たかったです', 'takatta desu'],
  wantQ: ['st', 'たいですか', 'tai desu ka'],
  plan: ['dict', 'つもりです', ' tsumori desu'],
  planNeg: ['nai', 'ないつもりです', 'nai tsumori desu'],
  planQ: ['dict', 'つもりですか', ' tsumori desu ka'],
  can: ['pot', 'ます', 'masu'],
  cannot: ['pot', 'ません', 'masen'],
  couldnt: ['pot', 'ませんでした', 'masen deshita'],
  canQ: ['pot', 'ますか', 'masu ka']
};
// 问句的主语是「我 / 我们」时改成「你」（「我想吃吗？」不自然）
const subjFor = (A, form) => (isQ(form) && (A.id === 'watashi' || A.id === 'watashitachi') ? SUBJ.anata : A);

// 各语言的「必须 / 想要 / 打算 / 能」，es 按 [yo, él, nosotros, tú]
const ES_AUX = {
  must: ['tengo que', 'tiene que', 'tenemos que', 'tienes que'],
  mustPast: ['tuve que', 'tuvo que', 'tuvimos que', 'tuviste que'],
  want: ['quiero', 'quiere', 'queremos', 'quieres'],
  wantPast: ['quería', 'quería', 'queríamos', 'querías'],
  plan: ['voy a', 'va a', 'vamos a', 'vas a'],
  can: ['puedo', 'puede', 'podemos', 'puedes'],
  couldnt: ['pude', 'pudo', 'pudimos', 'pudiste']
};

const doMeaning = (S, V, C, form) => {
  const vo = `${V.zh}${C.zh}`;
  const zh = {
    must: `${S.zh}必须${vo}。`,
    mustNot: `${S.zh}不用${vo}。`,
    mustPast: `${S.zh}那时必须${vo}。`,
    want: `${S.zh}想${vo}。`,
    wantNeg: `${S.zh}不想${vo}。`,
    wantPast: `${S.zh}那时想${vo}。`,
    wantQ: `${S.zh}想${vo}吗？`,
    plan: `${S.zh}打算${vo}。`,
    planNeg: `${S.zh}不打算${vo}。`,
    planQ: `${S.zh}打算${vo}吗？`,
    can: `${S.zh}能${vo}。`,
    cannot: `${S.zh}不能${vo}。`,
    couldnt: `${S.zh}没能${vo}。`,
    canQ: `${S.zh}能${vo}吗？`
  }[form];
  const s = S.en.s;
  const s3 = S.en.s3;
  const vEn = `${V.en} ${C.en}`;
  const be = S.en.be;
  const beShort = { I: "I'm", he: "he's", she: "she's", we: "we're", you: "you're" }[s];
  const en = {
    must: `${cap(s)} ${s3 ? 'has' : 'have'} to ${vEn}.`,
    mustNot: `${cap(s)} ${s3 ? "doesn't" : "don't"} have to ${vEn}.`,
    mustPast: `${cap(s)} had to ${vEn}.`,
    want: `${cap(s)} ${s3 ? 'wants' : 'want'} to ${vEn}.`,
    wantNeg: `${cap(s)} ${s3 ? "doesn't" : "don't"} want to ${vEn}.`,
    wantPast: `${cap(s)} wanted to ${vEn}.`,
    wantQ: `${s3 ? 'Does' : 'Do'} ${s} want to ${vEn}?`,
    plan: `${cap(beShort)} going to ${vEn}.`,
    planNeg: `${cap(beShort)} not going to ${vEn}.`,
    planQ: `${cap(be)} ${s} going to ${vEn}?`,
    can: `${cap(s)} can ${vEn}.`,
    cannot: `${cap(s)} can't ${vEn}.`,
    couldnt: `${cap(s)} couldn't ${vEn}.`,
    canQ: `Can ${s} ${vEn}?`
  }[form];
  const i = S.es.i;
  const ve = `${V.es} ${C.es}`;
  const sub = cap(S.es.s);
  const es = {
    must: `${sub} ${ES_AUX.must[i]} ${ve}.`,
    mustNot: `${sub} no ${ES_AUX.must[i]} ${ve}.`,
    mustPast: `${sub} ${ES_AUX.mustPast[i]} ${ve}.`,
    want: `${sub} ${ES_AUX.want[i]} ${ve}.`,
    wantNeg: `${sub} no ${ES_AUX.want[i]} ${ve}.`,
    wantPast: `${sub} ${ES_AUX.wantPast[i]} ${ve}.`,
    wantQ: `¿${sub} ${ES_AUX.want[i]} ${ve}?`,
    plan: `${sub} ${ES_AUX.plan[i]} ${ve}.`,
    planNeg: `${sub} no ${ES_AUX.plan[i]} ${ve}.`,
    planQ: `¿${sub} ${ES_AUX.plan[i]} ${ve}?`,
    can: `${sub} ${ES_AUX.can[i]} ${ve}.`,
    cannot: `${sub} no ${ES_AUX.can[i]} ${ve}.`,
    couldnt: `${sub} no ${ES_AUX.couldnt[i]} ${ve}.`,
    canQ: `¿${sub} ${ES_AUX.can[i]} ${ve}?`
  }[form];
  return { zh, en, es };
};

const doVerb = (V, form) => {
  const [stemKey, tail, tailRd] = DO_END[form];
  return { base: withStem(V[stemKey], tail), rd: `${V.rd[stemKey]}${tailRd.startsWith(' ') ? tailRd : ` ${tailRd}`}`.replace(/\s+/g, ' ').trim() };
};

const doSentence = (c, form) => {
  const S = subjFor(c.A, form);
  const { V } = c;
  const C = possFor(S, c.C);
  const v = doVerb(V, form);
  const parts = [part('topic', R(S.t, S.k), 'は', `${S.rd} wa`, { zh: S.zh, en: cap(S.en.s), es: S.es.s }), part('obj', R(C.t, C.k), 'を', `${C.rd} o`, { zh: C.zh, en: C.en, es: C.es })];
  const blocks = parts.map((x) => ({ r: x.r, m: `${x.base}[${x.p}]`, rd: x.rd, g: x.g }));
  blocks.push(verbBlock(v.base, v.rd, form, { zh: V.zh, en: V.en, es: V.es }));
  const ja = parts.map((x) => x.base + x.p).join('') + v.base + (isQ(form) ? '？' : '。');
  return { ja, blocks, meaning: doMeaning(S, V, C, form) };
};

// 常见错误：用错词干（食べるたい、食べりたい）、を 写成 が / に
const WRONG_STEM = { nai: 'dict', st: 'dict', dict: 'st', pot: 'dict' };
const doWrongs = (c, form) => {
  const S = subjFor(c.A, form);
  const { V, C } = c;
  const [stemKey, tail] = DO_END[form];
  const end = isQ(form) ? '？' : '。';
  const a = R(S.t, S.k);
  const cc = R(C.t, C.k);
  const right = withStem(V[stemKey], tail);
  const wrongStem = withStem(V[WRONG_STEM[stemKey]], tail);
  return [`${a}は${cc}を${wrongStem}${end}`, `${a}は${cc}に${right}${end}`, `${a}を${cc}は${right}${end}`].filter((x) => x !== `${a}は${cc}を${right}${end}`);
};

const doTiles = (c, form, rng) => {
  const S = subjFor(c.A, form);
  const { V, C } = c;
  const [stemKey, tail] = DO_END[form];
  const end = isQ(form) ? '？' : '。';
  const other = pick(DO.filter((x) => x.id !== V.id), rng);
  return {
    answer: [R(S.t, S.k), 'は', R(C.t, C.k), 'を', withStem(V[stemKey], tail) + end],
    extra: ['が', 'に', withStem(V[WRONG_STEM[stemKey]], tail) + end, R(other.dict[0], other.dict[1])]
  };
};

const doDef = ({ id, pattern, subjects, forms, expansions }) => ({
  id,
  pattern,
  slots: { A: subjects, V: DO, C: [...new Set(DO.flatMap((v) => v.objs))].map(noun) },
  pronounSlot: 'A',
  forms,
  combo: (rng) => {
    const V = pick(DO, rng);
    return { A: pick(subjects, rng), V, C: noun(pick(V.objs, rng)) };
  },
  allowSwap: () => true,
  make: doSentence,
  wrongs: doWrongs,
  tiles: doTiles,
  expansions
});

// ---------- 扩句 ----------
const X = (add, base, good, bad, meaning) => ({ add, base, good, bad, meaning });
const L = (zh, en, es) => ({ zh, en, es });
const W = R('私', 'わたし');
const WT = R('私たち', 'わたしたち');
const KARE = R('彼', 'かれ');
const KANO = R('彼女', 'かのじょ');

const S3 = giveDef({
  id: 's3',
  pattern: 'A は B に C を V-ます',
  subjects: [SUBJ.watashi],
  recv: RECV,
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'pastNeg'] },
  expansions: [
    X(L('加上「明天」：明日 放在主题后面（不加 に）', 'Add "tomorrow": 明日 goes after the topic (no に)', 'Añade «mañana»: 明日 va después del tema (sin に)'),
      `${W}は${R('母', 'はは')}に${R('花', 'はな')}をあげます。`, `${W}は${R('明日', 'あした')}、${R('母', 'はは')}に${R('花', 'はな')}をあげます。`,
      [`${W}は${R('明日', 'あした')}に${R('母', 'はは')}に${R('花', 'はな')}をあげます。`, `${R('明日', 'あした')}は${W}に${R('母', 'はは')}を${R('花', 'はな')}をあげます。`],
      L('我明天送妈妈花。', "I'll give my mother flowers tomorrow.", 'Mañana le doy flores a mi madre.')),
    X(L('加上「也」：も 放在 に 后面', 'Add "too": も goes after に', 'Añade «también»: も va después de に'),
      `${W}はジョンにりんごをあげます。`, `${W}は${KARE}にもりんごをあげます。`,
      [`${W}は${KARE}もにりんごをあげます。`, `${W}は${KARE}にりんごもをあげます。`],
      L('我也给他苹果。', 'I give him an apple too.', 'También le doy una manzana a él.')),
    X(L('加上「朋友生日的时候」：友達の誕生日に', 'Add "on my friend\'s birthday": 友達の誕生日に', 'Añade «en el cumpleaños de mi amigo»: 友達の誕生日に'),
      `${W}は${R('友達', 'ともだち')}に${R('本', 'ほん')}をあげます。`, `${W}は${R('友達', 'ともだち')}の${R('誕生日', 'たんじょうび')}に${R('本', 'ほん')}をあげます。`,
      [`${W}は${R('友達', 'ともだち')}の${R('誕生日', 'たんじょうび')}で${R('本', 'ほん')}をあげます。`, `${W}は${R('誕生日', 'たんじょうび')}を${R('友達', 'ともだち')}に${R('本', 'ほん')}をあげます。`],
      L('朋友生日的时候，我送他一本书。', "I give my friend a book on his birthday.", 'Le regalo un libro a mi amigo en su cumpleaños.')),
    X(L('问「寄什么？」：何を + ますか', 'Ask "send what?": 何を + ますか', 'Pregunta «¿qué envías?»: 何を + ますか'),
      `${W}は${R('先生', 'せんせい')}に${R('手紙', 'てがみ')}を${R('送ります', 'おくります')}。`, `あなたは${R('先生', 'せんせい')}に${R('何', 'なに')}を${R('送ります', 'おくります')}か？`,
      [`あなたは${R('先生', 'せんせい')}に${R('何', 'なに')}が${R('送ります', 'おくります')}か？`, `あなたは${R('何', 'なに')}を${R('先生', 'せんせい')}を${R('送ります', 'おくります')}か？`],
      L('你给老师寄什么？', 'What are you sending the teacher?', '¿Qué le envías al profesor?')),
    X(L('加上「两个」：数量放在 を 后面、动词前面', 'Add "two": the number goes after を, before the verb', 'Añade «dos»: el número va después de を, antes del verbo'),
      `${W}はジョンにりんごをあげます。`, `${W}はジョンにりんごを${R('二つ', 'ふたつ')}あげます。`,
      [`${W}はジョンに${R('二つ', 'ふたつ')}をりんごあげます。`, `${W}はジョンにりんごを${R('二つ', 'ふたつ')}をあげます。`],
      L('我给约翰两个苹果。', 'I give John two apples.', 'Le doy dos manzanas a John.'))
  ]
});

const S4 = giveDef({
  id: 's4',
  pattern: '私たちは B に C を V-ます',
  subjects: [SUBJ.watashitachi],
  recv: RECV,
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'pastNeg'] },
  expansions: [
    X(L('加上「一起」：一緒に', 'Add "together": 一緒に', 'Añade «juntos»: 一緒に'),
      `${WT}は${R('先生', 'せんせい')}に${R('花', 'はな')}をあげます。`, `${WT}は${R('一緒', 'いっしょ')}に${R('先生', 'せんせい')}に${R('花', 'はな')}をあげます。`,
      [`${WT}は${R('一緒', 'いっしょ')}を${R('先生', 'せんせい')}に${R('花', 'はな')}をあげます。`, `${WT}は${R('先生', 'せんせい')}に${R('一緒', 'いっしょ')}に${R('花', 'はな')}にあげます。`],
      L('我们一起送老师花。', 'We give the teacher flowers together.', 'Le damos flores al profesor juntos.')),
    X(L('换成「大家」：みんなに', 'Change to "everyone": みんなに', 'Cambia a «todos»: みんなに'),
      `${WT}は${R('田中さん', 'たなかさん')}に${R('お菓子', 'おかし')}をあげます。`, `${WT}はみんなに${R('お菓子', 'おかし')}をあげます。`,
      [`${WT}はみんなを${R('お菓子', 'おかし')}にあげます。`, `${WT}はみんなに${R('お菓子', 'おかし')}がをあげます。`],
      L('我们给大家点心。', 'We give sweets to everyone.', 'Les damos dulces a todos.')),
    X(L('反过来「收到」：あげます → もらいます', 'The other way, "receive": あげます → もらいます', 'Al revés, «recibir»: あげます → もらいます'),
      `${WT}は${KARE}に${R('本', 'ほん')}をあげます。`, `${WT}は${KARE}に${R('本', 'ほん')}をもらいます。`,
      [`${WT}は${KARE}を${R('本', 'ほん')}にもらいます。`, `${WT}は${KARE}に${R('本', 'ほん')}をもらいあげます。`],
      L('我们从他那里收到书。', 'We get a book from him.', 'Recibimos un libro de él.')),
    X(L('加上「昨天」：昨日 + ました', 'Add "yesterday": 昨日 + ました', 'Añade «ayer»: 昨日 + ました'),
      `${WT}は${R('母', 'はは')}に${R('写真', 'しゃしん')}を${R('送ります', 'おくります')}。`, `${WT}は${R('昨日', 'きのう')}、${R('母', 'はは')}に${R('写真', 'しゃしん')}を${R('送りました', 'おくりました')}。`,
      [`${WT}は${R('昨日', 'きのう')}、${R('母', 'はは')}に${R('写真', 'しゃしん')}を${R('送ります', 'おくります')}。`, `${WT}は${R('昨日', 'きのう')}に${R('母', 'はは')}に${R('写真', 'しゃしん')}を${R('送りました', 'おくりました')}。`],
      L('我们昨天给妈妈寄了照片。', 'We sent our mother photos yesterday.', 'Ayer le enviamos fotos a nuestra madre.')),
    X(L('加上「下周」：来週', 'Add "next week": 来週', 'Añade «la semana que viene»: 来週'),
      `${WT}は${R('先生', 'せんせい')}に${R('手紙', 'てがみ')}を${R('渡します', 'わたします')}。`, `${WT}は${R('来週', 'らいしゅう')}、${R('先生', 'せんせい')}に${R('手紙', 'てがみ')}を${R('渡します', 'わたします')}。`,
      [`${WT}は${R('来週', 'らいしゅう')}、${R('先生', 'せんせい')}に${R('手紙', 'てがみ')}を${R('渡しました', 'わたしました')}。`, `${WT}は${R('来週', 'らいしゅう')}に${R('先生', 'せんせい')}を${R('手紙', 'てがみ')}に${R('渡します', 'わたします')}。`],
      L('我们下周把信交给老师。', "We'll hand the letter to the teacher next week.", 'La semana que viene le entregamos la carta al profesor.'))
  ]
});

const S5 = giveDef({
  id: 's5',
  pattern: '彼は それを B に V-ます',
  subjects: [SUBJ.kare],
  recv: RECV.filter((x) => x.id !== 'kare'),
  demo: true,
  forms: { A: ['pos'], B: ['pos', 'q', 'past', 'pastQ'] },
  expansions: [
    X(L('加上「明天」：明日', 'Add "tomorrow": 明日', 'Añade «mañana»: 明日'),
      `${KARE}はそれをジョンにあげます。`, `${KARE}は${R('明日', 'あした')}それをジョンにあげます。`,
      [`${KARE}は${R('明日', 'あした')}にそれをジョンにあげます。`, `${KARE}はそれを${R('明日', 'あした')}をジョンにあげます。`],
      L('他明天把那个给约翰。', "He'll give that to John tomorrow.", 'Mañana él le da eso a John.')),
    X(L('问「哪个？」：どれを + ますか', 'Ask "which one?": どれを + ますか', 'Pregunta «¿cuál?»: どれを + ますか'),
      `${KARE}はこれを${R('友達', 'ともだち')}に${R('貸します', 'かします')}。`, `${KARE}はどれを${R('友達', 'ともだち')}に${R('貸します', 'かします')}か？`,
      [`${KARE}はどれが${R('友達', 'ともだち')}に${R('貸します', 'かします')}か？`, `どれは${KARE}を${R('友達', 'ともだち')}に${R('貸します', 'かします')}か？`],
      L('他把哪个借给朋友？', 'Which one does he lend to his friend?', '¿Cuál le presta él a su amigo?')),
    X(L('问「给谁？」：だれに + ますか', 'Ask "to whom?": だれに + ますか', 'Pregunta «¿a quién?»: だれに + ますか'),
      `${KARE}はそれを${R('先生', 'せんせい')}に${R('見せます', 'みせます')}。`, `${KARE}はそれをだれに${R('見せます', 'みせます')}か？`,
      [`${KARE}はそれをだれが${R('見せます', 'みせます')}か？`, `${KARE}はだれをそれに${R('見せます', 'みせます')}か？`],
      L('他把那个给谁看？', 'Who does he show that to?', '¿A quién le muestra eso él?')),
    X(L('加上「已经」：もう + ました', 'Add "already": もう + ました', 'Añade «ya»: もう + ました'),
      `${KARE}はそれを${R('母', 'はは')}に${R('送りました', 'おくりました')}。`, `${KARE}はもうそれを${R('母', 'はは')}に${R('送りました', 'おくりました')}。`,
      [`${KARE}はそれをもうを${R('母', 'はは')}に${R('送りました', 'おくりました')}。`, `${KARE}はもうそれを${R('母', 'はは')}に${R('送ります', 'おくります')}。`],
      L('他已经把那个寄给妈妈了。', 'He has already sent that to his mother.', 'Él ya le envió eso a su madre.')),
    X(L('加上「马上」：すぐ', 'Add "right away": すぐ', 'Añade «enseguida»: すぐ'),
      `${KARE}はそれを${R('田中さん', 'たなかさん')}に${R('渡します', 'わたします')}。`, `${KARE}はすぐそれを${R('田中さん', 'たなかさん')}に${R('渡します', 'わたします')}。`,
      [`${KARE}はすぐをそれを${R('田中さん', 'たなかさん')}に${R('渡します', 'わたします')}。`, `${KARE}はそれをすぐの${R('田中さん', 'たなかさん')}に${R('渡します', 'わたします')}。`],
      L('他马上把那个交给田中。', 'He hands that to Mr. Tanaka right away.', 'Él le entrega eso al señor Tanaka enseguida.'))
  ]
});

const S6 = giveDef({
  id: 's6',
  pattern: '彼女は それを B に V-ます',
  subjects: [SUBJ.kanojo],
  recv: RECV6,
  demo: true,
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'pastNeg'] },
  expansions: [
    X(L('加上「总是」：いつも', 'Add "always": いつも', 'Añade «siempre»: いつも'),
      `${KANO}はそれを${W}に${R('貸します', 'かします')}。`, `${KANO}はいつもそれを${W}に${R('貸します', 'かします')}。`,
      [`${KANO}はいつもをそれを${W}に${R('貸します', 'かします')}。`, `${KANO}はそれをいつもの${W}に${R('貸します', 'かします')}。`],
      L('她总是把那个借给我。', 'She always lends that to me.', 'Ella siempre me presta eso.')),
    X(L('「为我做」：て形 + くれます', '"Do it for me": て-form + くれます', '«Hacerlo por mí»: forma て + くれます'),
      `${KANO}はこれを${W}に${R('見せます', 'みせます')}。`, `${KANO}はこれを${W}に${R('見せて', 'みせて')}くれます。`,
      [`${KANO}はこれを${W}に${R('見せ', 'みせ')}くれます。`, `${KANO}はこれを${W}を${R('見せて', 'みせて')}くれます。`],
      L('她把这个给我看。', 'She kindly shows this to me.', 'Ella me muestra esto (amablemente).')),
    X(L('请别人做：て形 + ください', 'Ask someone: て-form + ください', 'Pedir algo: forma て + ください'),
      `${KANO}はそれを${KARE}に${R('渡します', 'わたします')}。`, `それを${KARE}に${R('渡して', 'わたして')}ください。`,
      [`それを${KARE}に${R('渡す', 'わたす')}ください。`, `それを${KARE}を${R('渡して', 'わたして')}ください。`],
      L('请把那个交给他。', 'Please hand that to him.', 'Por favor, entrégale eso a él.')),
    X(L('加上「昨天」：昨日 + ました', 'Add "yesterday": 昨日 + ました', 'Añade «ayer»: 昨日 + ました'),
      `${KANO}はそれを${R('彼ら', 'かれら')}に${R('送ります', 'おくります')}。`, `${KANO}は${R('昨日', 'きのう')}それを${R('彼ら', 'かれら')}に${R('送りました', 'おくりました')}。`,
      [`${KANO}は${R('昨日', 'きのう')}それを${R('彼ら', 'かれら')}に${R('送ります', 'おくります')}。`, `${KANO}は${R('昨日', 'きのう')}をそれを${R('彼ら', 'かれら')}に${R('送りました', 'おくりました')}。`],
      L('她昨天把那个寄给了他们。', 'She sent that to them yesterday.', 'Ayer ella les envió eso.')),
    X(L('给两个人：彼と私に', 'To two people: 彼と私に', 'A dos personas: 彼と私に'),
      `${KANO}はあれを${KARE}にあげます。`, `${KANO}はあれを${KARE}と${W}にあげます。`,
      [`${KANO}はあれを${KARE}に${W}とあげます。`, `${KANO}はあれを${KARE}と${W}をあげます。`],
      L('她把那个给他和我。', 'She gives that to him and me.', 'Ella nos da eso a él y a mí.'))
  ]
});

const FOUR = [SUBJ.watashi, SUBJ.kare, SUBJ.kanojo, SUBJ.watashitachi];

const S9 = doDef({
  id: 's9',
  pattern: 'A は C を V-なければなりません',
  subjects: FOUR,
  forms: { A: ['must'], B: ['must', 'mustNot', 'mustPast'] },
  expansions: [
    X(L('加上「每天」：毎日（不加 に）', 'Add "every day": 毎日 (no に)', 'Añade «todos los días»: 毎日 (sin に)'),
      `${W}は${R('日本語', 'にほんご')}を${R('勉強', 'べんきょう')}しなければなりません。`, `${W}は${R('毎日', 'まいにち')}${R('日本語', 'にほんご')}を${R('勉強', 'べんきょう')}しなければなりません。`,
      [`${W}は${R('毎日', 'まいにち')}に${R('日本語', 'にほんご')}を${R('勉強', 'べんきょう')}しなければなりません。`, `${W}は${R('毎日', 'まいにち')}${R('日本語', 'にほんご')}を${R('勉強', 'べんきょう')}するなければなりません。`],
      L('我每天都必须学日语。', 'I have to study Japanese every day.', 'Tengo que estudiar japonés todos los días.')),
    X(L('加上「今天」：今日', 'Add "today": 今日', 'Añade «hoy»: 今日'),
      `${W}は${R('手紙', 'てがみ')}を${R('書かなければなりません', 'かかなければなりません')}。`, `${W}は${R('今日', 'きょう')}、${R('手紙', 'てがみ')}を${R('書かなければなりません', 'かかなければなりません')}。`,
      [`${W}は${R('今日', 'きょう')}に${R('手紙', 'てがみ')}を${R('書かなければなりません', 'かかなければなりません')}。`, `${W}は${R('今日', 'きょう')}、${R('手紙', 'てがみ')}を${R('書きなければなりません', 'かきなければなりません')}。`],
      L('我今天必须写信。', 'I have to write a letter today.', 'Hoy tengo que escribir una carta.')),
    X(L('加上地点「在车站」：駅で', 'Add a place, "at the station": 駅で', 'Añade un lugar, «en la estación»: 駅で'),
      `${W}は${R('切符', 'きっぷ')}を${R('買わなければなりません', 'かわなければなりません')}。`, `${W}は${R('駅', 'えき')}で${R('切符', 'きっぷ')}を${R('買わなければなりません', 'かわなければなりません')}。`,
      [`${W}は${R('駅', 'えき')}に${R('切符', 'きっぷ')}を${R('買わなければなりません', 'かわなければなりません')}。`, `${W}は${R('駅', 'えき')}で${R('切符', 'きっぷ')}を${R('買うなければなりません', 'かうなければなりません')}。`],
      L('我必须在车站买票。', 'I have to buy a ticket at the station.', 'Tengo que comprar un billete en la estación.')),
    X(L('说「不用」：なくてもいいです', 'Say "don\'t have to": なくてもいいです', 'Di «no hace falta»: なくてもいいです'),
      `${KARE}は${R('新聞', 'しんぶん')}を${R('読まなければなりません', 'よまなければなりません')}。`, `${KARE}は${R('新聞', 'しんぶん')}を${R('読まなくてもいいです', 'よまなくてもいいです')}。`,
      [`${KARE}は${R('新聞', 'しんぶん')}を${R('読むなくてもいいです', 'よむなくてもいいです')}。`, `${KARE}は${R('新聞', 'しんぶん')}を${R('読まなくていいでもです', 'よまなくていいでもです')}。`],
      L('他不用看报纸。', "He doesn't have to read the newspaper.", 'Él no tiene que leer el periódico.')),
    X(L('加上「快点」：早く', 'Add "quickly": 早く', 'Añade «rápido»: 早く'),
      `${WT}は${R('ご飯', 'ごはん')}を${R('作らなければなりません', 'つくらなければなりません')}。`, `${WT}は${R('早く', 'はやく')}${R('ご飯', 'ごはん')}を${R('作らなければなりません', 'つくらなければなりません')}。`,
      [`${WT}は${R('早く', 'はやく')}${R('ご飯', 'ごはん')}が${R('作らなければなりません', 'つくらなければなりません')}。`, `${WT}は${R('早く', 'はやく')}${R('ご飯', 'ごはん')}を${R('作るなければなりません', 'つくるなければなりません')}。`],
      L('我们必须快点做饭。', 'We have to make a meal quickly.', 'Tenemos que hacer la comida rápido.'))
  ]
});

const S10 = doDef({
  id: 's10',
  pattern: 'A は C を V-たいです',
  subjects: [SUBJ.watashi, SUBJ.watashitachi],
  forms: { A: ['want'], B: ['want', 'wantNeg', 'wantPast', 'wantQ'] },
  expansions: [
    X(L('问「想吃什么？」：何を + たいですか', 'Ask "what do you want to eat?": 何を + たいですか', 'Pregunta «¿qué quieres comer?»: 何を + たいですか'),
      `${W}はラーメンを${R('食べたいです', 'たべたいです')}。`, `${R('何', 'なに')}を${R('食べたいです', 'たべたいです')}か？`,
      [`${R('何', 'なに')}を${R('食べるたいです', 'たべるたいです')}か？`, `${R('何', 'なに')}を${R('食べたです', 'たべたです')}か？`],
      L('你想吃什么？', 'What do you want to eat?', '¿Qué quieres comer?')),
    X(L('加上地点「在日本」：日本で', 'Add a place, "in Japan": 日本で', 'Añade un lugar, «en Japón»: 日本で'),
      `${W}はすしを${R('食べたいです', 'たべたいです')}。`, `${W}は${R('日本', 'にほん')}ですしを${R('食べたいです', 'たべたいです')}。`,
      [`${W}は${R('日本', 'にほん')}にすしを${R('食べたいです', 'たべたいです')}。`, `${W}は${R('日本', 'にほん')}ですしを${R('食べりたいです', 'たべりたいです')}。`],
      L('我想在日本吃寿司。', 'I want to eat sushi in Japan.', 'Quiero comer sushi en Japón.')),
    X(L('加上「一起」：一緒に', 'Add "together": 一緒に', 'Añade «juntos»: 一緒に'),
      `${WT}は${R('映画', 'えいが')}を${R('見たいです', 'みたいです')}。`, `${WT}は${R('一緒', 'いっしょ')}に${R('映画', 'えいが')}を${R('見たいです', 'みたいです')}。`,
      [`${WT}は${R('一緒', 'いっしょ')}を${R('映画', 'えいが')}を${R('見たいです', 'みたいです')}。`, `${WT}は${R('一緒', 'いっしょ')}に${R('映画', 'えいが')}を${R('見るたいです', 'みるたいです')}。`],
      L('我们想一起看电影。', 'We want to watch a movie together.', 'Queremos ver una película juntos.')),
    X(L('说「不太想」：あまり + たくないです', 'Say "don\'t really want to": あまり + たくないです', 'Di «no tengo muchas ganas»: あまり + たくないです'),
      `${W}はビールを${R('飲みたいです', 'のみたいです')}。`, `${W}はあまりビールを${R('飲みたくないです', 'のみたくないです')}。`,
      [`${W}はあまりビールを${R('飲みたいです', 'のみたいです')}。`, `${W}はあまりビールを${R('飲みたいくないです', 'のみたいくないです')}。`],
      L('我不太想喝啤酒。', "I don't really want to drink beer.", 'No tengo muchas ganas de tomar cerveza.')),
    X(L('加上「新的」：新しい 放在名词前面', 'Add "new": 新しい goes before the noun', 'Añade «nuevo»: 新しい va antes del sustantivo'),
      `${W}はかばんを${R('買いたいです', 'かいたいです')}。`, `${W}は${R('新しい', 'あたらしい')}かばんを${R('買いたいです', 'かいたいです')}。`,
      [`${W}は${R('新しい', 'あたらしい')}のかばんを${R('買いたいです', 'かいたいです')}。`, `${W}はかばん${R('新しい', 'あたらしい')}を${R('買いたいです', 'かいたいです')}。`],
      L('我想买个新包。', 'I want to buy a new bag.', 'Quiero comprar un bolso nuevo.'))
  ]
});

const S11 = doDef({
  id: 's11',
  pattern: 'A は C を V-るつもりです',
  subjects: FOUR,
  forms: { A: ['plan'], B: ['plan', 'planNeg', 'planQ'] },
  expansions: [
    X(L('加上「明天」：明日', 'Add "tomorrow": 明日', 'Añade «mañana»: 明日'),
      `${W}は${R('手紙', 'てがみ')}を${R('書く', 'かく')}つもりです。`, `${W}は${R('明日', 'あした')}、${R('手紙', 'てがみ')}を${R('書く', 'かく')}つもりです。`,
      [`${W}は${R('明日', 'あした')}、${R('手紙', 'てがみ')}を${R('書き', 'かき')}つもりです。`, `${W}は${R('明日', 'あした')}に${R('手紙', 'てがみ')}を${R('書く', 'かく')}つもりです。`],
      L('我打算明天写信。', "I'm going to write a letter tomorrow.", 'Mañana voy a escribir una carta.')),
    X(L('加上「周末」：週末に', 'Add "on the weekend": 週末に', 'Añade «el fin de semana»: 週末に'),
      `${WT}は${R('映画', 'えいが')}を${R('見る', 'みる')}つもりです。`, `${WT}は${R('週末', 'しゅうまつ')}に${R('映画', 'えいが')}を${R('見る', 'みる')}つもりです。`,
      [`${WT}は${R('週末', 'しゅうまつ')}を${R('映画', 'えいが')}を${R('見る', 'みる')}つもりです。`, `${WT}は${R('週末', 'しゅうまつ')}に${R('映画', 'えいが')}を${R('見ます', 'みます')}つもりです。`],
      L('我们打算周末看电影。', "We're going to watch a movie on the weekend.", 'Vamos a ver una película el fin de semana.')),
    X(L('问「打算做什么？」：何を + つもりですか', 'Ask "what is he going to make?": 何を + つもりですか', 'Pregunta «¿qué va a hacer?»: 何を + つもりですか'),
      `${KARE}はケーキを${R('作る', 'つくる')}つもりです。`, `${KARE}は${R('何', 'なに')}を${R('作る', 'つくる')}つもりですか？`,
      [`${KARE}は${R('何', 'なに')}が${R('作る', 'つくる')}つもりですか？`, `${KARE}は${R('何', 'なに')}を${R('作り', 'つくり')}つもりですか？`],
      L('他打算做什么？', 'What is he going to make?', '¿Qué va a hacer él?')),
    X(L('说「不打算」：ない形 + つもりです', 'Say "not going to": ない-form + つもりです', 'Di «no voy a»: forma ない + つもりです'),
      `${W}はコーヒーを${R('飲む', 'のむ')}つもりです。`, `${W}は${R('今日', 'きょう')}、コーヒーを${R('飲まない', 'のまない')}つもりです。`,
      [`${W}は${R('今日', 'きょう')}、コーヒーを${R('飲むない', 'のむない')}つもりです。`, `${W}は${R('今日', 'きょう')}、コーヒーを${R('飲みない', 'のみない')}つもりです。`],
      L('我今天不打算喝咖啡。', "I'm not going to drink coffee today.", 'Hoy no voy a tomar café.')),
    X(L('加上「明年」和「在日本」：来年、日本で', 'Add "next year" and "in Japan": 来年、日本で', 'Añade «el año que viene» y «en Japón»: 来年、日本で'),
      `${W}は${R('日本語', 'にほんご')}を${R('勉強', 'べんきょう')}するつもりです。`, `${W}は${R('来年', 'らいねん')}、${R('日本', 'にほん')}で${R('日本語', 'にほんご')}を${R('勉強', 'べんきょう')}するつもりです。`,
      [`${W}は${R('来年', 'らいねん')}、${R('日本', 'にほん')}に${R('日本語', 'にほんご')}を${R('勉強', 'べんきょう')}するつもりです。`, `${W}は${R('来年', 'らいねん')}、${R('日本', 'にほん')}で${R('日本語', 'にほんご')}を${R('勉強', 'べんきょう')}しつもりです。`],
      L('我打算明年在日本学日语。', "I'm going to study Japanese in Japan next year.", 'El año que viene voy a estudiar japonés en Japón.'))
  ]
});

const S12 = doDef({
  id: 's12',
  pattern: 'A は C を V-られません',
  subjects: FOUR,
  forms: { A: ['cannot'], B: ['can', 'cannot', 'couldnt', 'canQ'] },
  expansions: [
    X(L('加上「那个」：その 放在名词前面', 'Add "that": その goes before the noun', 'Añade «ese»: その va antes del sustantivo'),
      `${W}はりんごを${R('食べられません', 'たべられません')}。`, `${W}はそのりんごを${R('食べられません', 'たべられません')}。`,
      [`${W}はそれのりんごを${R('食べられません', 'たべられません')}。`, `${W}はそのりんごを${R('食べれらません', 'たべれらません')}。`],
      L('我不能吃那个苹果。', "I can't eat that apple.", 'No puedo comer esa manzana.')),
    X(L('加上「还」：まだ + 否定', 'Add "yet": まだ + negative', 'Añade «todavía»: まだ + negativo'),
      `${W}は${R('新聞', 'しんぶん')}を${R('読めません', 'よめません')}。`, `${W}はまだ${R('日本語', 'にほんご')}の${R('新聞', 'しんぶん')}を${R('読めません', 'よめません')}。`,
      [`${W}はまだ${R('日本語', 'にほんご')}の${R('新聞', 'しんぶん')}を${R('読むません', 'よむません')}。`, `${W}はまだ${R('新聞', 'しんぶん')}の${R('日本語', 'にほんご')}を${R('読めません', 'よめません')}。`],
      L('我还看不懂日语报纸。', "I can't read Japanese newspapers yet.", 'Todavía no puedo leer periódicos en japonés.')),
    X(L('加上「一个人」：一人で', 'Add "by himself": 一人で', 'Añade «solo»: 一人で'),
      `${KARE}は${R('ご飯', 'ごはん')}を${R('作れません', 'つくれません')}。`, `${KARE}は${R('一人', 'ひとり')}で${R('ご飯', 'ごはん')}を${R('作れません', 'つくれません')}。`,
      [`${KARE}は${R('一人', 'ひとり')}に${R('ご飯', 'ごはん')}を${R('作れません', 'つくれません')}。`, `${KARE}は${R('一人', 'ひとり')}で${R('ご飯', 'ごはん')}を${R('作るません', 'つくるません')}。`],
      L('他一个人做不了饭。', "He can't make a meal by himself.", 'Él no puede hacer la comida solo.')),
    X(L('加上「昨天」：昨日 + ませんでした', 'Add "yesterday": 昨日 + ませんでした', 'Añade «ayer»: 昨日 + ませんでした'),
      `${W}はテレビを${R('見られません', 'みられません')}。`, `${W}は${R('昨日', 'きのう')}、テレビを${R('見られませんでした', 'みられませんでした')}。`,
      [`${W}は${R('昨日', 'きのう')}、テレビを${R('見られません', 'みられません')}。`, `${W}は${R('昨日', 'きのう')}、テレビを${R('見るませんでした', 'みるませんでした')}。`],
      L('我昨天没能看电视。', "I couldn't watch TV yesterday.", 'Ayer no pude ver la tele.')),
    X(L('说原因：〜ので（因为……）', 'Give a reason: 〜ので (because…)', 'Da una razón: 〜ので (porque…)'),
      `${W}はラーメンを${R('食べられません', 'たべられません')}。`, `${R('辛い', 'からい')}ので、${W}はこのラーメンを${R('食べられません', 'たべられません')}。`,
      [`${R('辛い', 'からい')}ので、${W}はこのラーメンを${R('食べるません', 'たべるません')}。`, `${R('辛い', 'からい')}ので、${W}はこのラーメンが${R('食べるられません', 'たべるられません')}。`],
      L('太辣了，我吃不了这碗拉面。', "It's spicy, so I can't eat this ramen.", 'Pica, así que no puedo comer este ramen.'))
  ]
});

export const VERB_SKELETONS = { s3: S3, s4: S4, s5: S5, s6: S6, s9: S9, s10: S10, s11: S11, s12: S12 };

// 新加的句尾形式的名字（考「这是哪种说法」）
export const VERB_FORM_NAMES = {
  must: { zh: '必须', en: 'must', es: 'obligación', ja: '義務' },
  mustNot: { zh: '不用', en: "don't have to", es: 'no hace falta', ja: '不要' },
  mustPast: { zh: '过去必须', en: 'had to', es: 'obligación pasada', ja: '過去の義務' },
  want: { zh: '想要', en: 'want to', es: 'deseo', ja: '希望' },
  wantNeg: { zh: '不想', en: "don't want to", es: 'no querer', ja: '希望の否定' },
  wantPast: { zh: '过去想要', en: 'wanted to', es: 'deseo pasado', ja: '過去の希望' },
  wantQ: { zh: '问想不想', en: 'want? (question)', es: '¿quieres?', ja: '希望の疑問' },
  plan: { zh: '打算', en: 'going to', es: 'plan', ja: '予定' },
  planNeg: { zh: '不打算', en: 'not going to', es: 'no planear', ja: '予定の否定' },
  planQ: { zh: '问打不打算', en: 'going to? (question)', es: '¿vas a?', ja: '予定の疑問' },
  can: { zh: '能', en: 'can', es: 'poder', ja: '可能' },
  cannot: { zh: '不能', en: "can't", es: 'no poder', ja: '可能の否定' },
  couldnt: { zh: '没能', en: "couldn't", es: 'no pude', ja: '過去の不可能' },
  canQ: { zh: '问能不能', en: 'can? (question)', es: '¿puedes?', ja: '可能の疑問' }
};
