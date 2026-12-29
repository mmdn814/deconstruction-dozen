// 棋盘①的骨架课：每个骨架是一句「句型」，槽位里可以换词。程序据此生成：
//   日语句子（带振假名标记）、色块、学习者母语的意思（处理英语 am/is/are、西语阴阳性和单复数）、考题。
// 振假名标记：〔漢字|かな〕。色块标记沿用 expandBlocks.js：[助词]。
// 句子意思按母语写：zh / en / es（日语母语者不学日语）。

import { VERB_SKELETONS, VERB_FORM_NAMES } from './jaVerbSkeletons.js';

const R = (t, k) => (k && k !== t ? `〔${t}|${k}〕` : t);
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

// 一个色块：base 是正文（可以带振假名），p 是跟在后面的助词
const part = (r, base, p, rd, g) => ({ r, base, p: p || '', rd, g });
export const assemble = (parts, end) => {
  const ja = parts.map((x) => x.base + x.p).join('') + end;
  const blocks = parts.map((x, i) => ({
    r: x.r,
    m: x.base + (x.p ? `[${x.p}]` : '') + (i === parts.length - 1 ? end : ''),
    rd: x.rd,
    g: x.g
  }));
  return { ja, blocks };
};

// ---------- 人称代词（骨架 1、7 的主题） ----------
export const PRONOUNS = [
  { id: 'watashi', t: '私', k: 'わたし', rd: 'watashi', zh: '我', en: { s: 'I', be: 'am', was: 'was' }, es: { s: 'yo', ser: 'soy', era: 'era' } },
  { id: 'anata', t: 'あなた', rd: 'anata', zh: '你', en: { s: 'you', be: 'are', was: 'were' }, es: { s: 'tú', ser: 'eres', era: 'eras' } },
  { id: 'kare', t: '彼', k: 'かれ', rd: 'kare', zh: '他', en: { s: 'he', be: 'is', was: 'was' }, es: { s: 'él', ser: 'es', era: 'era' } },
  { id: 'kanojo', t: '彼女', k: 'かのじょ', rd: 'kanojo', zh: '她', en: { s: 'she', be: 'is', was: 'was' }, es: { s: 'ella', ser: 'es', era: 'era', f: true } },
  { id: 'watashitachi', t: '私たち', k: 'わたしたち', rd: 'watashitachi', zh: '我们', pl: true, en: { s: 'we', be: 'are', was: 'were' }, es: { s: 'nosotros', ser: 'somos', era: 'éramos' } },
  { id: 'karera', t: '彼ら', k: 'かれら', rd: 'karera', zh: '他们', pl: true, en: { s: 'they', be: 'are', was: 'were' }, es: { s: 'ellos', ser: 'son', era: 'eran' } }
];
const pronGloss = (p) => ({ zh: p.zh, en: p.en.s, es: p.es.s });

// ---------- 身份名词（骨架 1、7 的表语） ----------
export const ROLES = [
  { id: 'gakusei', t: '学生', k: 'がくせい', rd: 'gakusei', zh: '学生', en: ['a student', 'students'], es: ['estudiante', 'estudiante', 'estudiantes'] },
  { id: 'sensei', t: '先生', k: 'せんせい', rd: 'sensei', zh: '老师', en: ['a teacher', 'teachers'], es: ['profesor', 'profesora', 'profesores'] },
  { id: 'kaishain', t: '会社員', k: 'かいしゃいん', rd: 'kaishain', zh: '公司职员', en: ['an office worker', 'office workers'], es: ['empleado', 'empleada', 'empleados'] },
  { id: 'isha', t: '医者', k: 'いしゃ', rd: 'isha', zh: '医生', en: ['a doctor', 'doctors'], es: ['médico', 'médica', 'médicos'] },
  { id: 'nihonjin', t: '日本人', k: 'にほんじん', rd: 'nihonjin', zh: '日本人', en: ['Japanese', 'Japanese'], es: ['japonés', 'japonesa', 'japoneses'] },
  { id: 'chuugokujin', t: '中国人', k: 'ちゅうごくじん', rd: 'chuugokujin', zh: '中国人', en: ['Chinese', 'Chinese'], es: ['chino', 'china', 'chinos'] },
  { id: 'ryuugakusei', t: '留学生', k: 'りゅうがくせい', rd: 'ryuugakusei', zh: '留学生', en: ['an international student', 'international students'], es: ['estudiante extranjero', 'estudiante extranjera', 'estudiantes extranjeros'] },
  { id: 'tenin', t: '店員', k: 'てんいん', rd: 'ten-in', zh: '店员', en: ['a shop clerk', 'shop clerks'], es: ['dependiente', 'dependienta', 'dependientes'] },
  { id: 'kangoshi', t: '看護師', k: 'かんごし', rd: 'kangoshi', zh: '护士', en: ['a nurse', 'nurses'], es: ['enfermero', 'enfermera', 'enfermeros'] }
];
const roleFor = (role, p, lang) => (lang === 'en' ? role.en[p.pl ? 1 : 0] : role.es[p.pl ? 2 : p.es.f ? 1 : 0]);

// ---------- 骨架 1：A は B です（名词句） ----------
const S1_END = {
  pos: { ja: 'です', rd: 'desu', g: { zh: '是', en: 'is', es: 'es' } },
  neg: { ja: 'じゃありません', rd: 'ja arimasen', g: { zh: '不是', en: 'is not', es: 'no es' } },
  past: { ja: 'でした', rd: 'deshita', g: { zh: '（以前）是', en: 'was', es: 'era' } },
  pastNeg: { ja: 'じゃありませんでした', rd: 'ja arimasen deshita', g: { zh: '（以前）不是', en: 'was not', es: 'no era' } },
  q: { ja: 'ですか', rd: 'desu ka', g: { zh: '是……吗？', en: 'is…?', es: '¿es…?' } },
  pastQ: { ja: 'でしたか', rd: 'deshita ka', g: { zh: '（以前）是……吗？', en: 'was…?', es: '¿era…?' } },
  negQ: { ja: 'じゃありませんか', rd: 'ja arimasen ka', g: { zh: '不是……吗？', en: "isn't…?", es: '¿no es…?' } }
};
const QFORMS = ['q', 'pastQ', 'negQ'];
const nounSentence = (A, B, form) => {
  const e = S1_END[form];
  const q = QFORMS.includes(form);
  const parts = [part('topic', R(A.t, A.k), 'は', `${A.rd} wa`, pronGloss(A)), part('comp', R(B.t, B.k), '', B.rd, { zh: B.zh, en: B.en[0], es: B.es[0] })];
  const { ja, blocks } = assemble(parts, '');
  blocks.push({ r: 'be', m: q ? `${e.ja.slice(0, -1)}[か？]` : `${e.ja}。`, rd: e.rd, g: e.g });
  const enB = roleFor(B, A, 'en');
  const esB = roleFor(B, A, 'es');
  const s = A.en.s;
  const meaning = {
    pos: { zh: `${A.zh}是${B.zh}。`, en: `${cap(s)} ${A.en.be} ${enB}.`, es: `${cap(A.es.s)} ${A.es.ser} ${esB}.` },
    neg: { zh: `${A.zh}不是${B.zh}。`, en: `${cap(s)} ${A.en.be} not ${enB}.`, es: `${cap(A.es.s)} no ${A.es.ser} ${esB}.` },
    past: { zh: `${A.zh}以前是${B.zh}。`, en: `${cap(s)} ${A.en.was} ${enB}.`, es: `${cap(A.es.s)} ${A.es.era} ${esB}.` },
    pastNeg: { zh: `${A.zh}以前不是${B.zh}。`, en: `${cap(s)} ${A.en.was} not ${enB}.`, es: `${cap(A.es.s)} no ${A.es.era} ${esB}.` },
    q: { zh: `${A.zh}是${B.zh}吗？`, en: `${cap(A.en.be)} ${s} ${enB}?`, es: `¿${cap(A.es.s)} ${A.es.ser} ${esB}?` },
    pastQ: { zh: `${A.zh}以前是${B.zh}吗？`, en: `${cap(A.en.was)} ${s} ${enB}?`, es: `¿${cap(A.es.s)} ${A.es.era} ${esB}?` },
    negQ: {
      zh: `${A.zh}不是${B.zh}吗？`,
      en: `${cap(A.en.be === 'am' ? "aren't" : `${A.en.be}n't`)} ${s} ${enB}?`,
      es: `¿${cap(A.es.s)} no ${A.es.ser} ${esB}?`
    }
  }[form];
  return { ja: ja + e.ja + (q ? '？' : '。'), blocks, meaning };
};

// 错误的写法（做干扰项）：助词用错、词序颠倒、句尾用错
const nounWrongs = (A, B, form) => {
  const e = S1_END[form].ja + (QFORMS.includes(form) ? '？' : '。');
  const a = R(A.t, A.k);
  const b = R(B.t, B.k);
  return [`${a}を${b}${e}`, `${a}は${e.slice(0, -1)}${b}${e.slice(-1)}`, `${b}${a}は${e}`];
};

const S1 = {
  id: 's1',
  pattern: 'A は B です',
  slots: { A: PRONOUNS, B: ROLES },
  pronounSlot: 'A',
  forms: { A: ['pos'], B: ['pos', 'neg', 'past', 'pastNeg'] },
  combo: (rng) => ({ A: pick(PRONOUNS, rng), B: pick(ROLES, rng) }),
  make: (c, form) => nounSentence(c.A, c.B, form),
  wrongs: (c, form) => nounWrongs(c.A, c.B, form),
  // 换词练习的积木：正确的块 + 干扰块
  tiles: (c, form, rng) => {
    const other = pick(ROLES.filter((x) => x.id !== c.B.id), rng);
    return {
      answer: [R(c.A.t, c.A.k), 'は', R(c.B.t, c.B.k), S1_END[form].ja + '。'],
      extra: ['を', R(other.t, other.k), S1_END[form === 'pos' ? 'neg' : 'pos'].ja + '。']
    };
  },
  expansions: [
    {
      add: { zh: '加上「也」：も 代替 は', en: 'Add "also": も replaces は', es: 'Añade «también»: も sustituye a は' },
      base: `${R('私', 'わたし')}は${R('学生', 'がくせい')}です。`,
      good: `${R('私', 'わたし')}も${R('学生', 'がくせい')}です。`,
      bad: [`${R('私', 'わたし')}はも${R('学生', 'がくせい')}です。`, `${R('私', 'わたし')}は${R('学生', 'がくせい')}もです。`],
      meaning: { zh: '我也是学生。', en: 'I am a student too.', es: 'Yo también soy estudiante.' }
    },
    {
      add: { zh: '加上「大学的」：大学の 放在 学生 前面', en: 'Add "university": 大学の goes before 学生', es: 'Añade «de la universidad»: 大学の va antes de 学生' },
      base: `${R('彼', 'かれ')}は${R('学生', 'がくせい')}です。`,
      good: `${R('彼', 'かれ')}は${R('大学', 'だいがく')}の${R('学生', 'がくせい')}です。`,
      bad: [`${R('彼', 'かれ')}は${R('学生', 'がくせい')}の${R('大学', 'だいがく')}です。`, `${R('大学', 'だいがく')}は${R('彼', 'かれ')}の${R('学生', 'がくせい')}です。`],
      meaning: { zh: '他是大学生。', en: 'He is a university student.', es: 'Él es estudiante universitario.' }
    },
    {
      add: { zh: '加上「日语的」：日本語の 放在 先生 前面', en: 'Add "Japanese (subject)": 日本語の goes before 先生', es: 'Añade «de japonés»: 日本語の va antes de 先生' },
      base: `${R('彼女', 'かのじょ')}は${R('先生', 'せんせい')}です。`,
      good: `${R('彼女', 'かのじょ')}は${R('日本語', 'にほんご')}の${R('先生', 'せんせい')}です。`,
      bad: [`${R('彼女', 'かのじょ')}は${R('先生', 'せんせい')}の${R('日本語', 'にほんご')}です。`, `${R('日本語', 'にほんご')}は${R('彼女', 'かのじょ')}の${R('先生', 'せんせい')}です。`],
      meaning: { zh: '她是日语老师。', en: 'She is a Japanese teacher.', es: 'Ella es profesora de japonés.' }
    },
    {
      add: { zh: '加上「现在」：今 放在主题后面', en: 'Add "now": 今 goes after the topic', es: 'Añade «ahora»: 今 va después del tema' },
      base: `${R('彼', 'かれ')}は${R('会社員', 'かいしゃいん')}です。`,
      good: `${R('彼', 'かれ')}は${R('今', 'いま')}、${R('会社員', 'かいしゃいん')}です。`,
      bad: [`${R('彼', 'かれ')}は${R('会社員', 'かいしゃいん')}${R('今', 'いま')}です。`, `${R('今', 'いま')}は${R('彼', 'かれ')}${R('会社員', 'かいしゃいん')}です。`],
      meaning: { zh: '他现在是公司职员。', en: 'He is an office worker now.', es: 'Ahora él es empleado.' }
    },
    {
      add: { zh: '加上「医院的」：病院の 放在 看護師 前面', en: 'Add "at the hospital": 病院の goes before 看護師', es: 'Añade «del hospital»: 病院の va antes de 看護師' },
      base: `${R('彼女', 'かのじょ')}は${R('看護師', 'かんごし')}です。`,
      good: `${R('彼女', 'かのじょ')}は${R('病院', 'びょういん')}の${R('看護師', 'かんごし')}です。`,
      bad: [`${R('彼女', 'かのじょ')}は${R('看護師', 'かんごし')}の${R('病院', 'びょういん')}です。`, `${R('病院', 'びょういん')}は${R('彼女', 'かのじょ')}の${R('看護師', 'かんごし')}です。`],
      meaning: { zh: '她是医院的护士。', en: 'She is a nurse at a hospital.', es: 'Ella es enfermera de un hospital.' }
    },
    {
      add: { zh: '加上「这家店的」：この店の 放在 店員 前面', en: 'Add "at this shop": この店の goes before 店員', es: 'Añade «de esta tienda»: この店の va antes de 店員' },
      base: `${R('彼', 'かれ')}は${R('店員', 'てんいん')}です。`,
      good: `${R('彼', 'かれ')}はこの${R('店', 'みせ')}の${R('店員', 'てんいん')}です。`,
      bad: [`${R('彼', 'かれ')}は${R('店員', 'てんいん')}のこの${R('店', 'みせ')}です。`, `この${R('店', 'みせ')}は${R('彼', 'かれ')}の${R('店員', 'てんいん')}です。`],
      meaning: { zh: '他是这家店的店员。', en: 'He is a clerk at this shop.', es: 'Él es dependiente de esta tienda.' }
    },
    {
      add: { zh: '换主题「我的朋友」：私の友達は', en: 'Change the topic to "my friend": 私の友達は', es: 'Cambia el tema a «mi amigo»: 私の友達は' },
      base: `${R('彼', 'かれ')}は${R('医者', 'いしゃ')}です。`,
      good: `${R('私', 'わたし')}の${R('友達', 'ともだち')}は${R('医者', 'いしゃ')}です。`,
      bad: [`${R('私', 'わたし')}は${R('友達', 'ともだち')}の${R('医者', 'いしゃ')}です。`, `${R('友達', 'ともだち')}の${R('私', 'わたし')}は${R('医者', 'いしゃ')}です。`],
      meaning: { zh: '我的朋友是医生。', en: 'My friend is a doctor.', es: 'Mi amigo es médico.' }
    },
    {
      add: { zh: '加上「去年」：去年 + でした', en: 'Add "last year": 去年 + でした', es: 'Añade «el año pasado»: 去年 + でした' },
      base: `${R('私', 'わたし')}は${R('留学生', 'りゅうがくせい')}です。`,
      good: `${R('私', 'わたし')}は${R('去年', 'きょねん')}、${R('留学生', 'りゅうがくせい')}でした。`,
      bad: [`${R('私', 'わたし')}は${R('去年', 'きょねん')}、${R('留学生', 'りゅうがくせい')}です。`, `${R('去年', 'きょねん')}は${R('私', 'わたし')}の${R('留学生', 'りゅうがくせい')}でした。`],
      meaning: { zh: '我去年是留学生。', en: 'I was an international student last year.', es: 'El año pasado era estudiante extranjero.' }
    }
  ]
};

// ---------- 骨架 7：A は B ですか（疑问 + 回答） ----------
// 回答时人称要换：あなたは学生ですか → はい、私は学生です
const swapPerson = (p) => (p.id === 'anata' ? PRONOUNS[0] : p.id === 'watashi' ? PRONOUNS[1] : p);
export const answerOptions = (c, yes, rng = Math.random) => {
  const me = swapPerson(c.A);
  const a = R(me.t, me.k);
  const wrongA = R(c.A.t, c.A.k);
  const b = R(c.B.t, c.B.k);
  const right = yes ? `はい、${a}は${b}です。` : `いいえ、${a}は${b}じゃありません。`;
  const pool = yes
    ? [`はい、そうです。`, right, `いいえ、そうです。`, `はい、${a}は${b}じゃありません。`, c.A.id !== me.id ? `はい、${wrongA}は${b}です。` : `はい、${b}は${a}です。`]
    : [`いいえ、ちがいます。`, right, `はい、ちがいます。`, `いいえ、${a}は${b}です。`, c.A.id !== me.id ? `いいえ、${wrongA}は${b}じゃありません。` : `いいえ、${b}は${a}じゃありません。`];
  // 两个对的（短答、长答）里取一个做正确答案，其余错的做干扰
  const correct = pool[rng() < 0.5 ? 0 : 1];
  const wrong = pool.slice(2);
  return { correct, wrong };
};
const S7 = {
  id: 's7',
  pattern: 'A は B ですか',
  slots: { A: PRONOUNS, B: ROLES },
  pronounSlot: 'A',
  answers: true,
  forms: { A: ['q'], B: ['q', 'pastQ', 'negQ'] },
  combo: S1.combo,
  make: (c, form) => nounSentence(c.A, c.B, form),
  wrongs: (c, form) => {
    const a = R(c.A.t, c.A.k);
    const b = R(c.B.t, c.B.k);
    const e = S1_END[form].ja;
    return [`${a}を${b}${e}？`, `${a}は${e}${b}？`, `か${a}は${b}${e.slice(0, -1)}？`];
  },
  tiles: (c, form, rng) => {
    const other = pick(ROLES.filter((x) => x.id !== c.B.id), rng);
    const e = S1_END[form].ja;
    return { answer: [R(c.A.t, c.A.k), 'は', R(c.B.t, c.B.k), e.slice(0, -1), 'か？'], extra: ['を', R(other.t, other.k), '。'] };
  },
  expansions: [
    {
      add: { zh: '问「你也……吗？」：も 代替 は', en: 'Ask "…too?": も replaces は', es: 'Pregunta «¿también…?»: も sustituye a は' },
      base: `あなたは${R('学生', 'がくせい')}ですか？`,
      good: `あなたも${R('学生', 'がくせい')}ですか？`,
      bad: [`あなたはも${R('学生', 'がくせい')}ですか？`, `あなたも${R('学生', 'がくせい')}かです？`],
      meaning: { zh: '你也是学生吗？', en: 'Are you a student too?', es: '¿Tú también eres estudiante?' }
    },
    {
      add: { zh: '加上「大学的」', en: 'Add "university"', es: 'Añade «de la universidad»' },
      base: `${R('彼女', 'かのじょ')}は${R('学生', 'がくせい')}ですか？`,
      good: `${R('彼女', 'かのじょ')}は${R('大学', 'だいがく')}の${R('学生', 'がくせい')}ですか？`,
      bad: [`${R('彼女', 'かのじょ')}は${R('学生', 'がくせい')}の${R('大学', 'だいがく')}ですか？`, `${R('大学', 'だいがく')}は${R('彼女', 'かのじょ')}の${R('学生', 'がくせい')}ですか？`],
      meaning: { zh: '她是大学生吗？', en: 'Is she a university student?', es: '¿Ella es estudiante universitaria?' }
    },
    {
      add: { zh: '换成「那个人」：あの人 做主题', en: 'Use "that person": あの人 as the topic', es: 'Usa «esa persona»: あの人 como tema' },
      base: `${R('彼', 'かれ')}は${R('先生', 'せんせい')}ですか？`,
      good: `あの${R('人', 'ひと')}は${R('先生', 'せんせい')}ですか？`,
      bad: [`${R('人', 'ひと')}はあの${R('先生', 'せんせい')}ですか？`, `あの${R('先生', 'せんせい')}は${R('人', 'ひと')}ですか？`],
      meaning: { zh: '那个人是老师吗？', en: 'Is that person a teacher?', es: '¿Esa persona es profesora?' }
    },
    {
      add: { zh: '问「哪国人？」：何人 ですか', en: 'Ask "what nationality?": 何人ですか', es: 'Pregunta «¿de qué país?»: 何人ですか' },
      base: `あなたは${R('中国人', 'ちゅうごくじん')}ですか？`,
      good: `あなたは${R('何人', 'なにじん')}ですか？`,
      bad: [`${R('何人', 'なにじん')}はあなたですか？`, `あなたは${R('何', 'なに')}ですか${R('人', 'じん')}？`],
      meaning: { zh: '你是哪国人？', en: 'What nationality are you?', es: '¿De qué país eres?' }
    },
    {
      add: { zh: '问「谁？」：だれですか', en: 'Ask "who?": だれですか', es: 'Pregunta «¿quién?»: だれですか' },
      base: `あの${R('人', 'ひと')}は${R('先生', 'せんせい')}ですか？`,
      good: `あの${R('人', 'ひと')}はだれですか？`,
      bad: [`だれはあの${R('人', 'ひと')}ですか？`, `あの${R('人', 'ひと')}はですかだれ？`],
      meaning: { zh: '那个人是谁？', en: 'Who is that person?', es: '¿Quién es esa persona?' }
    },
    {
      add: { zh: '用名字问：田中さんは', en: 'Ask by name: 田中さんは', es: 'Pregunta con el nombre: 田中さんは' },
      base: `${R('彼', 'かれ')}は${R('会社員', 'かいしゃいん')}ですか？`,
      good: `${R('田中', 'たなか')}さんは${R('会社員', 'かいしゃいん')}ですか？`,
      bad: [`${R('田中', 'たなか')}は${R('会社員', 'かいしゃいん')}さんですか？`, `さん${R('田中', 'たなか')}は${R('会社員', 'かいしゃいん')}ですか？`],
      meaning: { zh: '田中先生是公司职员吗？', en: 'Is Mr. Tanaka an office worker?', es: '¿El señor Tanaka es empleado?' }
    },
    {
      add: { zh: '加上「现在」：今 放在主题后面', en: 'Add "now": 今 goes after the topic', es: 'Añade «ahora»: 今 va después del tema' },
      base: `${R('彼', 'かれ')}は${R('学生', 'がくせい')}ですか？`,
      good: `${R('彼', 'かれ')}は${R('今', 'いま')}、${R('学生', 'がくせい')}ですか？`,
      bad: [`${R('彼', 'かれ')}は${R('学生', 'がくせい')}${R('今', 'いま')}ですか？`, `${R('今', 'いま')}は${R('彼', 'かれ')}${R('学生', 'がくせい')}ですか？`],
      meaning: { zh: '他现在是学生吗？', en: 'Is he a student now?', es: '¿Ahora él es estudiante?' }
    }
  ]
};

// ---------- 骨架 2：A は B の C です ----------
const DEMOS = [
  { id: 'kore', t: 'これ', rd: 'kore', zh: '这', en: 'this', es: 'esto' },
  { id: 'sore', t: 'それ', rd: 'sore', zh: '那', en: 'that', es: 'eso' },
  { id: 'are', t: 'あれ', rd: 'are', zh: '那（远处）', en: 'that (over there)', es: 'aquello' }
];
const OWNERS = [
  { id: 'watashi', t: '私', k: 'わたし', rd: 'watashi', zh: '我', en: 'my', es: ['mi', ''], esG: 'de mí' },
  { id: 'anata', t: 'あなた', rd: 'anata', zh: '你', en: 'your', es: ['tu', ''], esG: 'de ti' },
  { id: 'kare', t: '彼', k: 'かれ', rd: 'kare', zh: '他', en: 'his', es: ['su', ' (de él)'], esG: 'de él' },
  { id: 'kanojo', t: '彼女', k: 'かのじょ', rd: 'kanojo', zh: '她', en: 'her', es: ['su', ' (de ella)'], esG: 'de ella' },
  { id: 'sensei', t: '先生', k: 'せんせい', rd: 'sensei', zh: '老师', en: "the teacher's", es: ['el', ' del profesor'], esG: 'del profesor' },
  { id: 'tomodachi', t: '友達', k: 'ともだち', rd: 'tomodachi', zh: '朋友', en: "my friend's", es: ['el', ' de mi amigo'], esG: 'de mi amigo' },
  { id: 'haha', t: '母', k: 'はは', rd: 'haha', zh: '我妈妈', en: "my mother's", es: ['el', ' de mi madre'], esG: 'de mi madre' },
  { id: 'chichi', t: '父', k: 'ちち', rd: 'chichi', zh: '我爸爸', en: "my father's", es: ['el', ' de mi padre'], esG: 'de mi padre' }
];
const THINGS = [
  { id: 'hon', t: '本', k: 'ほん', rd: 'hon', zh: '书', en: 'book', es: 'libro' },
  { id: 'kaban', t: 'かばん', rd: 'kaban', zh: '包', en: 'bag', es: 'bolso' },
  { id: 'pen', t: 'ペン', rd: 'pen', zh: '笔', en: 'pen', es: 'bolígrafo' },
  { id: 'kasa', t: '傘', k: 'かさ', rd: 'kasa', zh: '伞', en: 'umbrella', es: 'paraguas' },
  { id: 'kuruma', t: '車', k: 'くるま', rd: 'kuruma', zh: '车', en: 'car', es: 'coche' },
  { id: 'tokei', t: '時計', k: 'とけい', rd: 'tokei', zh: '表', en: 'watch', es: 'reloj' },
  { id: 'sumaho', t: 'スマホ', rd: 'sumaho', zh: '手机', en: 'phone', es: 'móvil' },
  { id: 'saifu', t: '財布', k: 'さいふ', rd: 'saifu', zh: '钱包', en: 'wallet', es: 'cartera', esF: true },
  { id: 'kagi', t: '鍵', k: 'かぎ', rd: 'kagi', zh: '钥匙', en: 'key', es: 'llave', esF: true },
  { id: 'kippu', t: '切符', k: 'きっぷ', rd: 'kippu', zh: '车票', en: 'ticket', es: 'billete' },
  { id: 'pasokon', t: 'パソコン', rd: 'pasokon', zh: '电脑', en: 'computer', es: 'ordenador' }
];
const S2_END = { pos: S1_END.pos, neg: S1_END.neg, q: S1_END.q };
const possSentence = (c, form) => {
  const { A, B, C } = c;
  const e = S2_END[form];
  const q = form === 'q';
  const parts = [
    part('topic', A.t, 'は', `${A.rd} wa`, { zh: A.zh, en: A.en, es: A.es }),
    part('attr', R(B.t, B.k), 'の', `${B.rd} no`, { zh: `${B.zh}的`, en: B.en, es: B.esG }),
    part('comp', R(C.t, C.k), '', C.rd, { zh: C.zh, en: C.en, es: C.es })
  ];
  const { ja, blocks } = assemble(parts, '');
  blocks.push({ r: 'be', m: q ? 'です[か？]' : `${e.ja}。`, rd: e.rd, g: e.g });
  const enNP = `${B.en} ${C.en}`;
  const esNP = B.es[0] === 'el' ? `${C.esF ? 'la' : 'el'} ${C.es}${B.es[1]}` : `${B.es[0]} ${C.es}${B.es[1]}`;
  const meaning = {
    pos: { zh: `${A.zh}是${B.zh}的${C.zh}。`, en: `${cap(A.en)} is ${enNP}.`, es: `${cap(A.es)} es ${esNP}.` },
    neg: { zh: `${A.zh}不是${B.zh}的${C.zh}。`, en: `${cap(A.en)} is not ${enNP}.`, es: `${cap(A.es)} no es ${esNP}.` },
    q: { zh: `${A.zh}是${B.zh}的${C.zh}吗？`, en: `Is ${A.en} ${enNP}?`, es: `¿${cap(A.es)} es ${esNP}?` }
  }[form];
  return { ja: ja + e.ja + (q ? '？' : '。'), blocks, meaning };
};
const S2 = {
  id: 's2',
  pattern: 'A は B の C です',
  slots: { A: DEMOS, B: OWNERS, C: THINGS },
  pronounSlot: 'B',
  forms: { A: ['pos'], B: ['pos', 'neg', 'q'] },
  combo: (rng) => ({ A: pick(DEMOS, rng), B: pick(OWNERS, rng), C: pick(THINGS, rng) }),
  make: possSentence,
  wrongs: (c, form) => {
    const e = S2_END[form].ja + (form === 'q' ? '？' : '。');
    const b = R(c.B.t, c.B.k);
    const cc = R(c.C.t, c.C.k);
    return [`${c.A.t}は${cc}の${b}${e}`, `${c.A.t}の${b}は${cc}${e}`, `${c.A.t}は${b}を${cc}${e}`];
  },
  tiles: (c, form, rng) => {
    const other = pick(THINGS.filter((x) => x.id !== c.C.id), rng);
    return { answer: [c.A.t, 'は', R(c.B.t, c.B.k), 'の', R(c.C.t, c.C.k), S2_END[form].ja + (form === 'q' ? '？' : '。')], extra: ['を', R(other.t, other.k), 'が'] };
  },
  expansions: [
    {
      add: { zh: '加上「也」：も 代替 は', en: 'Add "also": も replaces は', es: 'Añade «también»: も sustituye a は' },
      base: `これは${R('私', 'わたし')}の${R('本', 'ほん')}です。`,
      good: `これも${R('私', 'わたし')}の${R('本', 'ほん')}です。`,
      bad: [`これはも${R('私', 'わたし')}の${R('本', 'ほん')}です。`, `これは${R('私', 'わたし')}も${R('本', 'ほん')}です。`],
      meaning: { zh: '这也是我的书。', en: 'This is my book too.', es: 'Esto también es mi libro.' }
    },
    {
      add: { zh: '加上「日语的」：说书的内容', en: 'Add "Japanese": what the book is about', es: 'Añade «de japonés»: de qué es el libro' },
      base: `それは${R('本', 'ほん')}です。`,
      good: `それは${R('日本語', 'にほんご')}の${R('本', 'ほん')}です。`,
      bad: [`それは${R('本', 'ほん')}の${R('日本語', 'にほんご')}です。`, `${R('日本語', 'にほんご')}はそれの${R('本', 'ほん')}です。`],
      meaning: { zh: '那是日语书。', en: 'That is a Japanese book.', es: 'Eso es un libro de japonés.' }
    },
    {
      add: { zh: '问「谁的？」：だれ 放在 の 前面', en: 'Ask "whose?": だれ goes before の', es: 'Pregunta «¿de quién?»: だれ va antes de の' },
      base: `これは${R('私', 'わたし')}のかばんです。`,
      good: `これはだれのかばんですか？`,
      bad: [`これはだれかばんのですか？`, `だれはこれのかばんですか？`],
      meaning: { zh: '这是谁的包？', en: 'Whose bag is this?', es: '¿De quién es este bolso?' }
    },
    {
      add: { zh: '问「哪个是你的？」：どれですか', en: 'Ask "which one is yours?": どれですか', es: 'Pregunta «¿cuál es el tuyo?»: どれですか' },
      base: `これはあなたの${R('傘', 'かさ')}です。`,
      good: `あなたの${R('傘', 'かさ')}はどれですか？`,
      bad: [`どれはあなたの${R('傘', 'かさ')}ですか？`, `あなたのどれは${R('傘', 'かさ')}ですか？`],
      meaning: { zh: '你的伞是哪一把？', en: 'Which one is your umbrella?', es: '¿Cuál es tu paraguas?' }
    },
    {
      add: { zh: '加上「新的」：新しい 放在名词前面', en: 'Add "new": 新しい goes before the noun', es: 'Añade «nuevo»: 新しい va antes del sustantivo' },
      base: `これは${R('私', 'わたし')}のスマホです。`,
      good: `これは${R('私', 'わたし')}の${R('新しい', 'あたらしい')}スマホです。`,
      bad: [`これは${R('新しい', 'あたらしい')}の${R('私', 'わたし')}のスマホです。`, `これは${R('私', 'わたし')}のスマホ${R('新しい', 'あたらしい')}です。`],
      meaning: { zh: '这是我的新手机。', en: 'This is my new phone.', es: 'Este es mi móvil nuevo.' }
    },
    {
      add: { zh: '说「不是我的，是他的」：〜じゃありません。彼のです', en: 'Say "not mine, his": …じゃありません。彼のです', es: 'Di «no es mío, es suyo»: …じゃありません。彼のです' },
      base: `それは${R('私', 'わたし')}の${R('財布', 'さいふ')}です。`,
      good: `それは${R('私', 'わたし')}の${R('財布', 'さいふ')}じゃありません。${R('彼', 'かれ')}のです。`,
      bad: [`それは${R('私', 'わたし')}の${R('財布', 'さいふ')}じゃありません。${R('彼', 'かれ')}です。`, `それは${R('私', 'わたし')}じゃありませんの${R('財布', 'さいふ')}です。`],
      meaning: { zh: '那不是我的钱包，是他的。', en: 'That isn\'t my wallet. It\'s his.', es: 'Esa no es mi cartera. Es suya.' }
    },
    {
      add: { zh: '说「我的是这个」：私のはこれです', en: 'Say "mine is this one": 私のはこれです', es: 'Di «el mío es este»: 私のはこれです' },
      base: `これは${R('私', 'わたし')}の${R('切符', 'きっぷ')}です。`,
      good: `${R('私', 'わたし')}のはこれです。`,
      bad: [`${R('私', 'わたし')}はのこれです。`, `これの${R('私', 'わたし')}はです。`],
      meaning: { zh: '我的是这个。', en: 'Mine is this one.', es: 'El mío es este.' }
    }
  ]
};

// ---------- 骨架 8：形容词（现在 / 过去） ----------
const ADJ = [
  { id: 'akai', t: '赤い', k: 'あかい', rd: 'akai', zh: '红', en: 'red', es: ['rojo', 'roja'] },
  { id: 'ookii', t: '大きい', k: 'おおきい', rd: 'ookii', zh: '大', en: 'big', es: ['grande', 'grande'] },
  { id: 'yasui', t: '安い', k: 'やすい', rd: 'yasui', zh: '便宜', en: 'cheap', es: ['barato', 'barata'] },
  { id: 'takai', t: '高い', k: 'たかい', rd: 'takai', zh: '贵', en: 'expensive', es: ['caro', 'cara'] },
  { id: 'oishii', t: 'おいしい', rd: 'oishii', zh: '好吃', en: 'delicious', es: ['rico', 'rica'] },
  { id: 'samui', t: '寒い', k: 'さむい', rd: 'samui', zh: '冷', en: 'cold', es: ['frío', 'fría'] },
  { id: 'atsui', t: '暑い', k: 'あつい', rd: 'atsui', zh: '热', en: 'hot', es: ['caluroso', 'calurosa'] },
  { id: 'tanoshii', t: '楽しい', k: 'たのしい', rd: 'tanoshii', zh: '开心、有意思', en: 'fun', es: ['divertido', 'divertida'] },
  { id: 'muzukashii', t: '難しい', k: 'むずかしい', rd: 'muzukashii', zh: '难', en: 'difficult', es: ['difícil', 'difícil'] },
  { id: 'isogashii', t: '忙しい', k: 'いそがしい', rd: 'isogashii', zh: '忙', en: 'busy', es: ['pesado', 'pesada'] },
  { id: 'atarashii', t: '新しい', k: 'あたらしい', rd: 'atarashii', zh: '新', en: 'new', es: ['nuevo', 'nueva'] },
  { id: 'furui', t: '古い', k: 'ふるい', rd: 'furui', zh: '旧', en: 'old', es: ['viejo', 'vieja'] },
  { id: 'chikai', t: '近い', k: 'ちかい', rd: 'chikai', zh: '近', en: 'close', es: ['cercano', 'cercana'] },
  { id: 'tooi', t: '遠い', k: 'とおい', rd: 'tooi', zh: '远', en: 'far', es: ['lejano', 'lejana'] },
  { id: 'hiroi', t: '広い', k: 'ひろい', rd: 'hiroi', zh: '宽敞', en: 'spacious', es: ['amplio', 'amplia'] },
  { id: 'semai', t: '狭い', k: 'せまい', rd: 'semai', zh: '小（窄）', en: 'cramped', es: ['estrecho', 'estrecha'] }
];
// 主题和能搭配的形容词（不让「天气很红」这种句子出现）
const SUBJECTS = [
  { id: 'ringo', t: 'リンゴ', rd: 'ringo', zh: '苹果', en: 'the apple', es: 'la manzana', f: true, adj: ['akai', 'ookii', 'yasui', 'takai', 'oishii'] },
  { id: 'tenki', t: '天気', k: 'てんき', rd: 'tenki', zh: '天气', en: 'the weather', es: 'el clima', adj: ['samui', 'atsui'] },
  { id: 'eiga', t: '映画', k: 'えいが', rd: 'eiga', zh: '电影', en: 'the movie', es: 'la película', f: true, adj: ['tanoshii', 'muzukashii'] },
  { id: 'tesuto', t: 'テスト', rd: 'tesuto', zh: '考试', en: 'the test', es: 'el examen', adj: ['muzukashii'] },
  { id: 'raamen', t: 'ラーメン', rd: 'raamen', zh: '拉面', en: 'the ramen', es: 'el ramen', adj: ['oishii', 'yasui', 'takai'] },
  { id: 'kore', t: 'これ', rd: 'kore', zh: '这个', en: 'this', es: 'esto', adj: ['ookii', 'yasui', 'takai', 'oishii', 'akai', 'atarashii', 'furui', 'muzukashii'] },
  { id: 'sore', t: 'それ', rd: 'sore', zh: '那个', en: 'that', es: 'eso', adj: ['ookii', 'yasui', 'takai', 'oishii', 'akai', 'atarashii', 'furui', 'muzukashii'] },
  { id: 'heya', t: '部屋', k: 'へや', rd: 'heya', zh: '房间', en: 'the room', es: 'la habitación', f: true, adj: ['hiroi', 'semai', 'atarashii', 'furui', 'samui', 'atsui'] },
  { id: 'eki', t: '駅', k: 'えき', rd: 'eki', zh: '车站', en: 'the station', es: 'la estación', f: true, adj: ['chikai', 'tooi', 'ookii', 'atarashii', 'furui'] },
  { id: 'shigoto', t: '仕事', k: 'しごと', rd: 'shigoto', zh: '工作', en: 'work', es: 'el trabajo', adj: ['isogashii', 'tanoshii', 'muzukashii'] },
  { id: 'hoteru', t: 'ホテル', rd: 'hoteru', zh: '酒店', en: 'the hotel', es: 'el hotel', adj: ['takai', 'yasui', 'atarashii', 'furui', 'chikai', 'tooi', 'hiroi', 'semai'] },
  { id: 'ryokou', t: '旅行', k: 'りょこう', rd: 'ryokou', zh: '旅行', en: 'the trip', es: 'el viaje', adj: ['tanoshii'] },
  { id: 'koohii', t: 'コーヒー', rd: 'koohii', zh: '咖啡', en: 'the coffee', es: 'el café', adj: ['oishii', 'takai', 'yasui'] },
  { id: 'mise', t: '店', k: 'みせ', rd: 'mise', zh: '店', en: 'the shop', es: 'la tienda', f: true, adj: ['ookii', 'yasui', 'takai', 'chikai', 'tooi', 'atarashii', 'furui'] }
];
const adjForm = (B, form) => {
  const stemT = B.t.slice(0, -1);
  const stemK = (B.k || B.t).slice(0, -1);
  const stemR = B.rd.slice(0, -1);
  const tail = { pos: ['い', 'i'], neg: ['くない', 'kunai'], past: ['かった', 'katta'], pastNeg: ['くなかった', 'kunakatta'], pastQ: ['かった', 'katta'] }[form];
  return { base: R(stemT + tail[0], B.k ? stemK + tail[0] : null), rd: stemR + tail[1] };
};
const adjSentence = (c, form) => {
  const { A, B } = c;
  const f = adjForm(B, form);
  const q = form === 'pastQ';
  const esAdj = B.es[A.f ? 1 : 0];
  const formG = {
    pos: { zh: `很${B.zh}`, en: `is ${B.en}`, es: `es ${esAdj}` },
    neg: { zh: `不${B.zh}`, en: `is not ${B.en}`, es: `no es ${esAdj}` },
    past: { zh: `当时很${B.zh}`, en: `was ${B.en}`, es: `era ${esAdj}` },
    pastNeg: { zh: `当时不${B.zh}`, en: `was not ${B.en}`, es: `no era ${esAdj}` },
    pastQ: { zh: `当时${B.zh}吗`, en: `was ${B.en}?`, es: `¿era ${esAdj}?` }
  }[form];
  const parts = [part('topic', R(A.t, A.k), 'は', `${A.rd} wa`, { zh: A.zh, en: A.en, es: A.es }), part('comp', f.base, '', f.rd, formG)];
  const { ja, blocks } = assemble(parts, '');
  blocks.push({ r: 'be', m: q ? 'です[か？]' : 'です。', rd: q ? 'desu ka' : 'desu', g: { zh: '（礼貌）', en: '(polite)', es: '(cortés)' } });
  const meaning = {
    pos: { zh: `${A.zh}很${B.zh}。`, en: `${cap(A.en)} is ${B.en}.`, es: `${cap(A.es)} es ${esAdj}.` },
    neg: { zh: `${A.zh}不${B.zh}。`, en: `${cap(A.en)} is not ${B.en}.`, es: `${cap(A.es)} no es ${esAdj}.` },
    past: { zh: `${A.zh}当时很${B.zh}。`, en: `${cap(A.en)} was ${B.en}.`, es: `${cap(A.es)} era ${esAdj}.` },
    pastNeg: { zh: `${A.zh}当时不${B.zh}。`, en: `${cap(A.en)} was not ${B.en}.`, es: `${cap(A.es)} no era ${esAdj}.` },
    pastQ: { zh: `${A.zh}当时${B.zh}吗？`, en: `Was ${A.en} ${B.en}?`, es: `¿${cap(A.es)} era ${esAdj}?` }
  }[form];
  return { ja: ja + (q ? 'ですか？' : 'です。'), blocks, meaning };
};
const S8 = {
  id: 's8',
  pattern: 'A は B かったです',
  slots: { A: SUBJECTS, B: ADJ },
  pronounSlot: 'A',
  pronounIds: ['kore', 'sore'],
  forms: { A: ['pos', 'past'], B: ['pos', 'neg', 'past', 'pastNeg', 'pastQ'] },
  combo: (rng) => {
    const A = pick(SUBJECTS, rng);
    const id = pick(A.adj, rng);
    return { A, B: ADJ.find((x) => x.id === id) };
  },
  make: adjSentence,
  wrongs: (c, form) => {
    const a = R(c.A.t, c.A.k);
    const right = adjForm(c.B, form).base;
    const stemT = c.B.t.slice(0, -1);
    const stemK = (c.B.k || c.B.t).slice(0, -1);
    const raw = R(c.B.t, c.B.k);
    const end = form === 'pastQ' ? 'ですか？' : 'です。';
    // 常见错误：い 没去掉（赤いかった）、用名词的 でした、助词用错
    const pool = [`${a}は${raw}かった${end}`, `${a}は${raw}でした。`, `${a}を${right}${end}`, `${a}は${R(stemT + 'くない', c.B.k ? stemK + 'くない' : null)}でした。`];
    return pool.filter((x) => x !== `${a}は${right}${end}`).slice(0, 3);
  },
  tiles: (c, form) => {
    const f = adjForm(c.B, form);
    const other = ['past', 'pastQ'].includes(form) ? adjForm(c.B, 'pos') : adjForm(c.B, 'past');
    return { answer: [R(c.A.t, c.A.k), 'は', f.base, form === 'pastQ' ? 'ですか？' : 'です。'], extra: ['を', other.base, 'でした。'] };
  },
  expansions: [
    {
      add: { zh: '加上「昨天的」：昨日の 放在 テスト 前面', en: 'Add "yesterday\'s": 昨日の goes before テスト', es: 'Añade «de ayer»: 昨日の va antes de テスト' },
      base: `テストは${R('難しかった', 'むずかしかった')}です。`,
      good: `${R('昨日', 'きのう')}のテストは${R('難しかった', 'むずかしかった')}です。`,
      bad: [`テストの${R('昨日', 'きのう')}は${R('難しかった', 'むずかしかった')}です。`, `テストは${R('昨日', 'きのう')}の${R('難しかった', 'むずかしかった')}です。`],
      meaning: { zh: '昨天的考试很难。', en: "Yesterday's test was difficult.", es: 'El examen de ayer fue difícil.' }
    },
    {
      add: { zh: '加上「非常」：とても 放在形容词前面', en: 'Add "very": とても goes before the adjective', es: 'Añade «muy»: とても va antes del adjetivo' },
      base: `${R('映画', 'えいが')}は${R('楽しかった', 'たのしかった')}です。`,
      good: `${R('映画', 'えいが')}はとても${R('楽しかった', 'たのしかった')}です。`,
      bad: [`${R('映画', 'えいが')}は${R('楽しかった', 'たのしかった')}とてもです。`, `${R('映画', 'えいが')}とてもは${R('楽しかった', 'たのしかった')}です。`],
      meaning: { zh: '电影非常有意思。', en: 'The movie was very fun.', es: 'La película fue muy divertida.' }
    },
    {
      add: { zh: '连接两个形容词「又大又红」：大きい → 大きくて', en: 'Join two adjectives "big and red": 大きい → 大きくて', es: 'Une dos adjetivos «grande y roja»: 大きい → 大きくて' },
      base: `リンゴは${R('赤かった', 'あかかった')}です。`,
      good: `リンゴは${R('大きくて', 'おおきくて')}${R('赤かった', 'あかかった')}です。`,
      bad: [`リンゴは${R('大きいくて', 'おおきいくて')}${R('赤かった', 'あかかった')}です。`, `リンゴは${R('大きかったくて', 'おおきかったくて')}${R('赤い', 'あかい')}です。`],
      meaning: { zh: '苹果又大又红。', en: 'The apple was big and red.', es: 'La manzana era grande y roja.' }
    },
    {
      add: { zh: '加上「这家」：この店', en: 'Add "this": この店', es: 'Añade «esta»: この店' },
      base: `${R('店', 'みせ')}は${R('安かった', 'やすかった')}です。`,
      good: `この${R('店', 'みせ')}は${R('安かった', 'やすかった')}です。`,
      bad: [`${R('店', 'みせ')}このは${R('安かった', 'やすかった')}です。`, `この${R('店', 'みせ')}は${R('安いかった', 'やすいかった')}です。`],
      meaning: { zh: '这家店当时很便宜。', en: 'This shop was cheap.', es: 'Esta tienda era barata.' }
    },
    {
      add: { zh: '加上「有点」：ちょっと 放在形容词前面', en: 'Add "a bit": ちょっと goes before the adjective', es: 'Añade «un poco»: ちょっと va antes del adjetivo' },
      base: `${R('部屋', 'へや')}は${R('狭かった', 'せまかった')}です。`,
      good: `${R('部屋', 'へや')}はちょっと${R('狭かった', 'せまかった')}です。`,
      bad: [`${R('部屋', 'へや')}は${R('狭かった', 'せまかった')}ちょっとです。`, `ちょっと${R('部屋', 'へや')}は${R('狭いかった', 'せまいかった')}です。`],
      meaning: { zh: '房间有点小。', en: 'The room was a bit cramped.', es: 'La habitación era un poco estrecha.' }
    },
    {
      add: { zh: '说「不太……」：あまり + 否定', en: 'Say "not very…": あまり + negative', es: 'Di «no muy…»: あまり + negativo' },
      base: `${R('仕事', 'しごと')}は${R('忙しかった', 'いそがしかった')}です。`,
      good: `${R('仕事', 'しごと')}はあまり${R('忙しくなかった', 'いそがしくなかった')}です。`,
      bad: [`${R('仕事', 'しごと')}はあまり${R('忙しかった', 'いそがしかった')}です。`, `${R('仕事', 'しごと')}はあまり${R('忙しいくなかった', 'いそがしいくなかった')}です。`],
      meaning: { zh: '工作不太忙。', en: 'Work wasn\'t very busy.', es: 'El trabajo no fue muy pesado.' }
    },
    {
      add: { zh: '加上「上周的」：先週の 放在 旅行 前面', en: 'Add "last week\'s": 先週の goes before 旅行', es: 'Añade «de la semana pasada»: 先週の va antes de 旅行' },
      base: `${R('旅行', 'りょこう')}は${R('楽しかった', 'たのしかった')}です。`,
      good: `${R('先週', 'せんしゅう')}の${R('旅行', 'りょこう')}は${R('楽しかった', 'たのしかった')}です。`,
      bad: [`${R('旅行', 'りょこう')}の${R('先週', 'せんしゅう')}は${R('楽しかった', 'たのしかった')}です。`, `${R('先週', 'せんしゅう')}${R('旅行', 'りょこう')}は${R('楽しいかった', 'たのしいかった')}です。`],
      meaning: { zh: '上周的旅行很开心。', en: 'Last week\'s trip was fun.', es: 'El viaje de la semana pasada fue divertido.' }
    }
  ]
};

export const SKELETONS = { s1: S1, s7: S7, s2: S2, s8: S8, ...VERB_SKELETONS };

// 每种句尾形式的名字（考「这是哪种说法」）
export const FORM_NAMES = {
  pos: { zh: '肯定', en: 'positive', es: 'afirmativa', ja: '肯定' },
  neg: { zh: '否定', en: 'negative', es: 'negativa', ja: '否定' },
  past: { zh: '过去', en: 'past', es: 'pasado', ja: '過去' },
  pastNeg: { zh: '过去否定', en: 'past negative', es: 'pasado negativo', ja: '過去の否定' },
  q: { zh: '疑问', en: 'question', es: 'pregunta', ja: '疑問' },
  pastQ: { zh: '过去疑问', en: 'past question', es: 'pregunta en pasado', ja: '過去の疑問' },
  negQ: { zh: '否定疑问', en: 'negative question', es: 'pregunta negativa', ja: '否定の疑問' },
  ...VERB_FORM_NAMES
};

/** 去掉振假名标记，只留正文（〔私|わたし〕→ 私） */
export const stripRuby = (s) => String(s || '').replace(/〔([^|〕]+)\|[^〕]+〕/g, '$1');
/** 只留读音（〔私|わたし〕→ わたし） */
export const rubyReading = (s) => String(s || '').replace(/〔[^|〕]+\|([^〕]+)〕/g, '$1');
