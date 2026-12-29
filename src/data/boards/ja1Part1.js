// 日语飞行棋第一部分（62 格，6 大关）：在原来 30 格的基础上，加上
//   · 句 3、4、5、6、9、10、11、12 的骨架课（jaVerbSkeletons.js）
//   · 「常用句子」格：句子阶梯（400 句）里的课，听、看、选意思
//   · 外来语、时间两节单词课和一个单词检查站
// 规划见 docs/ja-board-plan.md。原来 30 格的进度按 OLD_TO_NEW 搬到新位置。
import { LADDER_LESSONS, getLadderAudio } from '../ladder/index.js';
import { alignRuby } from '../../lib/furigana.js';
import { SENTENCE_SQUARE_WORDS } from './ja1SentenceWords.js';

const L = (zh, en, es) => ({ zh, en, es });
const R = (t, k) => (k && k !== t ? `〔${t}|${k}〕` : t);

// ---------- 常用句子格 ----------
const ladderRuby = (s) => alignRuby(s.ja, s.kana);
const sentencesSquare = (ids, title) => {
  const lessons = ids.map((id) => LADDER_LESSONS.find((l) => l.id === id));
  return {
    type: 'sentences',
    title,
    ladder: ids,
    perObjective: ids.length > 2 ? 3 : 4,
    objectives: lessons.map((l) => ({
      id: l.id,
      text: L(`听懂、看懂「${l.title.zh}」的 10 句常用句子`, `Understand the 10 everyday sentences of "${l.title.en}"`, `Entender las 10 frases cotidianas de «${l.title.es || l.title.en}»`)
    })),
    cards: lessons.map((l) => ({
      obj: l.id,
      title: L(`常用句子：${l.title.zh}`, `Everyday sentences: ${l.title.en}`, `Frases cotidianas: ${l.title.es || l.title.en}`),
      body: L(
        '点一下句子听录音。先看懂意思就行，不用背；里面用到的句型后面还会学。考试会考：看句子选意思、听句子选意思、看意思选句子。',
        'Tap a sentence to hear it. Just understand the meaning; no need to memorise. Some patterns come later. The test asks you to pick the meaning of a sentence you read or hear, and to pick the sentence for a meaning.',
        'Toca una frase para oírla. Basta con entender el significado; no hace falta memorizar. Algunas estructuras se verán más adelante. El examen pide elegir el significado de una frase que lees u oyes, y la frase para un significado.'
      ),
      sentences: l.sentences.map((s) => ({ ja: ladderRuby(s), g: L(s.zh, s.en, s.es), audio: getLadderAudio(s.key, 'ja')?.url || null }))
    }))
  };
};

// ---------- 骨架课 ----------
const BUILD_CARD = {
  obj: 'build',
  title: L('动手换词造句', 'Build sentences by swapping words', 'Construye frases cambiando palabras'),
  body: L(
    '看意思，按顺序点积木拼出日语句子。至少造对 5 个不同的句子才能进入练习。',
    'Read the meaning and tap the blocks in order to make the Japanese sentence. Build at least 5 different correct sentences to move on.',
    'Lee el significado y toca los bloques en orden para formar la frase. Construye al menos 5 frases correctas distintas para seguir.'
  )
};
const skel = (id, part, title, cards, words) => ({ type: 'skeleton', skel: id, part, title, cards: [...cards, BUILD_CARD], ...(words ? { words } : {}) });
const W = (w, kana, zh, en, es) => ({ w, ...(kana ? { kana } : {}), gloss: L(zh, en, es) });

const GIVE_WORDS = [
  W('あげる', null, '给', 'to give', 'dar'),
  W('貸す', 'かす', '借给', 'to lend', 'prestar'),
  W('見せる', 'みせる', '给…看', 'to show', 'mostrar'),
  W('送る', 'おくる', '寄、送', 'to send', 'enviar'),
  W('渡す', 'わたす', '交给', 'to hand over', 'entregar'),
  W('教える', 'おしえる', '告诉、教', 'to tell, to teach', 'decir, enseñar'),
  W('花', 'はな', '花', 'flowers', 'flores'),
  W('お菓子', 'おかし', '点心', 'sweets', 'dulces'),
  W('お金', 'おかね', '钱', 'money', 'dinero'),
  W('写真', 'しゃしん', '照片', 'photo', 'foto'),
  W('パスポート', null, '护照', 'passport', 'pasaporte'),
  W('手紙', 'てがみ', '信', 'letter', 'carta'),
  W('メール', null, '邮件', 'email', 'correo'),
  W('電話番号', 'でんわばんごう', '电话号码', 'phone number', 'número de teléfono'),
  W('住所', 'じゅうしょ', '地址', 'address', 'dirección'),
  W('名前', 'なまえ', '名字', 'name', 'nombre'),
  W('りんご', null, '苹果', 'apple', 'manzana')
];
const DO_WORDS = [
  W('食べる', 'たべる', '吃', 'to eat', 'comer'),
  W('飲む', 'のむ', '喝', 'to drink', 'beber, tomar'),
  W('読む', 'よむ', '读、看（书）', 'to read', 'leer'),
  W('見る', 'みる', '看', 'to see, to watch', 'ver'),
  W('買う', 'かう', '买', 'to buy', 'comprar'),
  W('書く', 'かく', '写', 'to write', 'escribir'),
  W('作る', 'つくる', '做、制作', 'to make', 'hacer'),
  W('勉強する', 'べんきょうする', '学习', 'to study', 'estudiar'),
  W('パン', null, '面包', 'bread', 'pan'),
  W('ケーキ', null, '蛋糕', 'cake', 'pastel'),
  W('お茶', 'おちゃ', '茶', 'tea', 'té'),
  W('水', 'みず', '水', 'water', 'agua'),
  W('ビール', null, '啤酒', 'beer', 'cerveza'),
  W('新聞', 'しんぶん', '报纸', 'newspaper', 'periódico'),
  W('テレビ', null, '电视', 'TV', 'tele'),
  W('ご飯', 'ごはん', '饭', 'meal, rice', 'comida, arroz'),
  W('英語', 'えいご', '英语', 'English', 'inglés')
];

// 「给」类骨架的 A 课：拆解 + 换人
const giveA = (id, title, intro, ex1, ex2, words) =>
  skel(
    id,
    'A',
    title,
    [
    { obj: 'parts', title: L('拆开看：谁 は + 给谁 に + 什么 を + 动词', 'Take it apart: who は + to whom に + what を + verb', 'Por partes: quién は + a quién に + qué を + verbo'), body: intro, blocksOf: [ex1] },
    {
      obj: 'pron',
      title: L('换人：只换「给谁」，其他不动', 'Swap the person: change only "to whom"', 'Cambia la persona: solo «a quién»'),
      body: L(
        '把 に 前面的人换掉，は、を 和动词都不变。日语的动词不跟着人变：私も彼も あげます。',
        'Change the person before に; は, を and the verb stay the same. Japanese verbs never change with the person: 私も彼も あげます.',
        'Cambia la persona antes de に; は, を y el verbo no cambian. El verbo japonés no cambia según la persona: 私も彼も あげます.'
      ),
      blocksOf: [ex2]
    }
    ],
    words
  );
// 「给」类骨架的 B 课：变形 + 扩句
const giveB = (id, title, ex, forms, words) =>
  skel(
    id,
    'B',
    title,
    [
      {
        obj: 'forms',
        title: L('只换动词的词尾', 'Change only the verb ending', 'Solo cambia la terminación del verbo'),
        body: L(
          'ます（做）→ ません（不做）→ ました（做了）→ ませんでした（没做）；问句在后面加 か。前面的部分都不动。',
          'ます (do) → ません (don\'t) → ました (did) → ませんでした (didn\'t); add か for a question. Everything before stays the same.',
          'ます (hacer) → ません (no hacer) → ました (hizo) → ませんでした (no hizo); añade か para preguntar. Lo de antes no cambia.'
        ),
        blocksOf: forms.map((form) => ({ c: ex, form }))
      },
      {
        obj: 'expand',
        title: L('扩句：时间、数量、疑问词', 'Expand: time, amounts, question words', 'Amplía: tiempo, cantidades, interrogativos'),
        body: L(
          '时间词（明日、昨日、来週）放在主题后面，不加 に；数量放在 を 后面、动词前面；问「什么、给谁」就把那个词换成 何、だれ，句尾加 か。',
          'Time words (明日, 昨日, 来週) go after the topic, without に; amounts go after を, before the verb; to ask "what / to whom", put 何 or だれ in that place and add か.',
          'Las palabras de tiempo (明日, 昨日, 来週) van después del tema, sin に; las cantidades van después de を, antes del verbo; para preguntar «qué / a quién», pon 何 o だれ en su lugar y añade か.'
        )
      }
    ],
    words
  );

// 「做」类骨架（必须 / 想要 / 打算 / 不能）
const doA = (id, title, body, ex1, ex2, words) =>
  skel(
    id,
    'A',
    title,
    [
    { obj: 'parts', title: L('拆开看：谁 は + 什么 を + 动词的变化', 'Take it apart: who は + what を + verb form', 'Por partes: quién は + qué を + forma del verbo'), body, blocksOf: [ex1] },
    {
      obj: 'pron',
      title: L('换人：只换主题', 'Swap the person: change only the topic', 'Cambia la persona: solo el tema'),
      body: L('把 は 前面的人换掉，后面一个字都不用改。', 'Change the person before は; nothing after it changes.', 'Cambia la persona antes de は; lo demás no cambia.'),
      blocksOf: [ex2]
    }
    ],
    words
  );
const doB = (id, title, body, ex, forms) =>
  skel(id, 'B', title, [
    { obj: 'forms', title: L('几种说法', 'The forms', 'Las formas'), body, blocksOf: forms.map((form) => ({ c: ex, form })) },
    {
      obj: 'expand',
      title: L('扩句：时间、地点、程度', 'Expand: time, place, degree', 'Amplía: tiempo, lugar, grado'),
      body: L(
        '时间（毎日、明日、来年）放在主题后面；地点用 で（駅で、日本で）；「一起」是 一緒に，「还没」是 まだ。',
        'Time (毎日, 明日, 来年) goes after the topic; places take で (駅で, 日本で); "together" is 一緒に and "still / yet" is まだ.',
        'El tiempo (毎日, 明日, 来年) va después del tema; los lugares llevan で (駅で, 日本で); «juntos» es 一緒に y «todavía» es まだ.'
      )
    }
  ]);

// 常用句子格加一张「本格新词」卡和一条目标；词的读音、释义、录音从 3000 词词表里取
const withWords = (sq, n) => {
  const list = SENTENCE_SQUARE_WORDS[n];
  if (sq.type !== 'sentences' || !list?.length) return sq;
  return {
    ...sq,
    groups: { words: list.map((w) => ({ w })) },
    objectives: [{ id: 'words', text: L(`听懂、读懂这一格句子里的 ${list.length} 个新词`, `Hear and read the ${list.length} new words in these sentences`, `Oír y leer las ${list.length} palabras nuevas de estas frases`) }, ...sq.objectives],
    cards: [
      {
        obj: 'words',
        title: L('先认识本格的新词', 'First, the new words', 'Primero, las palabras nuevas'),
        body: L(
          '这些词都在下面的常用句子里。点一下听读音，看看意思，再去读句子就容易多了。',
          'All of these words appear in the sentences that follow. Tap to hear each one; the sentences will be much easier after.',
          'Todas estas palabras aparecen en las frases que siguen. Toca para oír cada una; luego las frases serán mucho más fáciles.'
        )
      },
      ...sq.cards
    ]
  };
};

export const buildPart1 = (old) => buildSquares(old).map((sq, i) => withWords(sq, i + 1));

const buildSquares = (old) => {
  // old：原来的 30 格（下标 0–29）
  const S = (n) => old[n - 1];
  const final = {
    ...S(30),
    title: L('🏆 第一部分毕业考试', '🏆 Part 1 final test', '🏆 Examen final de la parte 1'),
    cards: [
      {
        title: L('毕业考试', 'Final test', 'Examen final'),
        body: L(
          '20 题，覆盖第一部分：假名、学过的单词，以及 12 个骨架句的拆解、造句、换人和变形。答对 80%（16 题）就毕业了！',
          '20 questions covering Part 1: kana, the words you learned, and the parts, building, swaps and forms of the 12 skeletons. Get 80% (16) to graduate!',
          '20 preguntas sobre la parte 1: kana, las palabras aprendidas y las partes, construcción, cambios y formas de los 12 esqueletos. ¡Con un 80 % (16) te gradúas!'
        )
      }
    ]
  };
  return [
    // ① 五十音（1–12）
    ...old.slice(0, 12),
    // ② 特殊音与入门词（13–22）
    S(13),
    S(14),
    S(15),
    S(16),
    S(17),
    {
      type: 'lesson',
      title: L('外来语：片假名词', 'Loanwords in katakana', 'Préstamos en katakana'),
      objectives: [
        { id: 'food', text: L('听懂、读懂 8 个吃喝的外来语', 'Hear and read 8 food and drink loanwords', 'Oír y leer 8 préstamos de comida y bebida') },
        { id: 'town', text: L('听懂、读懂 8 个城市和生活里的外来语', 'Hear and read 8 loanwords from town and daily life', 'Oír y leer 8 préstamos de la ciudad y la vida diaria') }
      ],
      cards: [
        {
          obj: 'food',
          title: L('外来语用片假名写', 'Loanwords are written in katakana', 'Los préstamos se escriben en katakana'),
          body: L(
            '从英语等外语借来的词用片假名写，长音写成「ー」：コーヒー（coffee）、ケーキ（cake）。读的时候把每个假名读清楚，和英语原词不太一样。点一下听。',
            'Words borrowed from English and other languages are written in katakana, with long sounds as ー: コーヒー (coffee), ケーキ (cake). Say every kana clearly; it sounds different from the English word. Tap to hear.',
            'Las palabras tomadas del inglés y otros idiomas se escriben en katakana, con las vocales largas como ー: コーヒー (coffee), ケーキ (cake). Pronuncia cada kana; suena distinto del inglés. Toca para oír.'
          )
        },
        {
          obj: 'town',
          title: L('城市和生活里的外来语', 'Loanwords around town', 'Préstamos en la ciudad'),
          body: L(
            'コンビニ（便利店）、スマホ（智能手机）这类词是日语自己缩短的，英语里没有。',
            'Words like コンビニ (convenience store) and スマホ (smartphone) are Japanese shortenings that do not exist in English.',
            'Palabras como コンビニ (tienda de conveniencia) y スマホ (móvil) son abreviaturas japonesas que no existen en inglés.'
          )
        }
      ],
      groups: {
        food: [
          W('コーヒー', null, '咖啡', 'coffee', 'café'),
          W('ジュース', null, '果汁', 'juice', 'zumo'),
          W('ビール', null, '啤酒', 'beer', 'cerveza'),
          W('パン', null, '面包', 'bread', 'pan'),
          W('ケーキ', null, '蛋糕', 'cake', 'pastel'),
          W('アイスクリーム', null, '冰淇淋', 'ice cream', 'helado'),
          W('サラダ', null, '沙拉', 'salad', 'ensalada'),
          W('ラーメン', null, '拉面', 'ramen', 'ramen')
        ],
        town: [
          W('ホテル', null, '酒店', 'hotel', 'hotel'),
          W('レストラン', null, '餐厅', 'restaurant', 'restaurante'),
          W('コンビニ', null, '便利店', 'convenience store', 'tienda de conveniencia'),
          W('トイレ', null, '厕所', 'toilet', 'baño'),
          W('タクシー', null, '出租车', 'taxi', 'taxi'),
          W('バス', null, '公交车', 'bus', 'autobús'),
          W('テレビ', null, '电视', 'TV', 'tele'),
          W('スマホ', null, '智能手机', 'smartphone', 'móvil')
        ]
      }
    },
    {
      type: 'lesson',
      title: L('时间：今天、明天、星期几', 'Time: today, tomorrow, days of the week', 'El tiempo: hoy, mañana, días de la semana'),
      objectives: [
        { id: 'days', text: L('听懂、读懂今天、明天、昨天这类时间词', 'Hear and read today, tomorrow, yesterday and similar words', 'Oír y leer hoy, mañana, ayer y palabras parecidas') },
        { id: 'week', text: L('听懂、读懂星期一到星期日', 'Hear and read Monday to Sunday', 'Oír y leer de lunes a domingo') }
      ],
      cards: [
        {
          obj: 'days',
          title: L('今天、明天、昨天', 'Today, tomorrow, yesterday', 'Hoy, mañana, ayer'),
          body: L(
            '今日（きょう）、明日（あした）、昨日（きのう）是特殊读法，要整个记。这些词放在句子里不加 に：明日、行きます。',
            '今日 (きょう), 明日 (あした) and 昨日 (きのう) have special readings; learn them whole. In a sentence they take no に: 明日、行きます.',
            '今日 (きょう), 明日 (あした) y 昨日 (きのう) tienen lecturas especiales; apréndelas enteras. En la frase no llevan に: 明日、行きます.'
          )
        },
        {
          obj: 'week',
          title: L('星期几：〜曜日', 'Days of the week: 〜曜日', 'Días de la semana: 〜曜日'),
          body: L(
            '星期一到星期日：月、火、水、木、金、土、日 + 曜日（ようび）。月=月亮，火=火，水=水，木=木，金=金，土=土，日=太阳。',
            'Monday to Sunday: 月, 火, 水, 木, 金, 土, 日 + 曜日 (ようび): moon, fire, water, wood, gold, earth, sun.',
            'De lunes a domingo: 月, 火, 水, 木, 金, 土, 日 + 曜日 (ようび): luna, fuego, agua, madera, oro, tierra, sol.'
          )
        }
      ],
      groups: {
        days: [{ w: '今日' }, { w: '明日' }, { w: '昨日' }, { w: '毎日' }, { w: '今' }, { w: '朝' }, { w: '夜' }, { w: '週末' }],
        week: [{ w: '月曜日' }, { w: '火曜日' }, { w: '水曜日' }, { w: '木曜日' }, { w: '金曜日' }, { w: '土曜日' }, { w: '日曜日' }, { w: '来週' }]
      }
    },
    S(18),
    S(19),
    { type: 'checkpoint', scope: 'words', from: 12, title: L('🏁 检查站：入门词', '🏁 Checkpoint: first words', '🏁 Control: primeras palabras'), quizSize: 15, cards: [{ title: L('单词检查站', 'Word checkpoint', 'Control de palabras'), body: L('15 题，考第 13 格以来学过的寒暄、外来语、时间、人与物和代词。', '15 questions on the greetings, loanwords, time words, people, things and pronouns since square 13.', '15 preguntas sobre los saludos, préstamos, palabras de tiempo, personas, cosas y pronombres desde la casilla 13.') }] },
    // ③ 名词句（23–33）
    S(20),
    S(21),
    sentencesSquare(['l01', 'l39'], L('常用句子：我是…… · 打招呼', 'Everyday sentences: I am… · greetings', 'Frases cotidianas: soy… · saludos')),
    S(22),
    S(23),
    sentencesSquare(['l06', 'l35'], L('常用句子：问答 · 疑问词', 'Everyday sentences: questions and answers', 'Frases cotidianas: preguntas y respuestas')),
    S(24),
    S(25),
    sentencesSquare(['l03', 'l05'], L('常用句子：这个那个 · 我的你的', 'Everyday sentences: this and that · mine and yours', 'Frases cotidianas: esto y eso · mío y tuyo')),
    { ...S(26), from: 22 },
    S(27),
    // ④ 形容词与「给」（34–43）
    S(28),
    S(29),
    sentencesSquare(['l07', 'l23', 'l24'], L('常用句子：颜色 · 大小 · 天气', 'Everyday sentences: colours, size, weather', 'Frases cotidianas: colores, tamaño, tiempo')),
    giveA(
      's3',
      L('骨架 3：私は B に C を あげます（拆解 · 换人）', 'Skeleton 3: 私は B に C を あげます (parts, swaps)', 'Esqueleto 3: 私は B に C を あげます (partes, cambios)'),
      L(
        '「私はジョンにりんごをあげます」= 我给约翰苹果。日语动词放在最后；给谁 后面加 に，给什么 后面加 を（读 o）。ます 是礼貌的现在 / 将来。',
        '"私はジョンにりんごをあげます" = I give John an apple. The verb comes last; に marks who receives, を (read o) marks the thing. ます is the polite present / future.',
        '«私はジョンにりんごをあげます» = Le doy una manzana a John. El verbo va al final; に marca quién recibe y を (se lee o) la cosa. ます es el presente / futuro cortés.'
      ),
      { c: { A: 'watashi', B: 'jon', V: 'ageru', C: 'ringo' }, form: 'pos' },
      { c: { A: 'watashi', B: 'sensei', V: 'okuru', C: 'tegami' }, form: 'pos' },
      GIVE_WORDS
    ),
    giveB('s3', L('骨架 3：否定 · 过去 · 扩句 · 考试', 'Skeleton 3: negative, past, expansion, test', 'Esqueleto 3: negación, pasado, ampliación, examen'), { A: 'watashi', B: 'tomodachi', V: 'kasu', C: 'kasa' }, ['neg', 'past', 'pastNeg']),
    sentencesSquare(['l19', 'l30'], L('常用句子：吃和喝 · 一天的生活', 'Everyday sentences: eating and drinking · a day', 'Frases cotidianas: comer y beber · un día')),
    giveA(
      's4',
      L('骨架 4：私たちは B に C を あげます（拆解 · 换人）', 'Skeleton 4: 私たちは B に C を あげます (parts, swaps)', 'Esqueleto 4: 私たちは B に C を あげます (partes, cambios)'),
      L(
        '主题换成「私たち」（我们），后面完全一样：私たちは彼にりんごをあげます。日语不分单复数，动词也不变。',
        'The topic becomes 私たち (we) and the rest is exactly the same: 私たちは彼にりんごをあげます. Japanese has no plural verb forms.',
        'El tema pasa a 私たち (nosotros) y lo demás es igual: 私たちは彼にりんごをあげます. El verbo japonés no tiene plural.'
      ),
      { c: { A: 'watashitachi', B: 'kare', V: 'ageru', C: 'ringo' }, form: 'pos' },
      { c: { A: 'watashitachi', B: 'haha', V: 'miseru', C: 'shashin' }, form: 'pos' }
    ),
    giveB('s4', L('骨架 4：否定 · 过去 · 扩句 · 考试', 'Skeleton 4: negative, past, expansion, test', 'Esqueleto 4: negación, pasado, ampliación, examen'), { A: 'watashitachi', B: 'sensei', V: 'watasu', C: 'tegami' }, ['neg', 'past', 'pastNeg']),
    sentencesSquare(['l15', 'l33'], L('常用句子：来去 · 过去的事', 'Everyday sentences: coming and going · the past', 'Frases cotidianas: ir y venir · el pasado')),
    { type: 'checkpoint', scope: 'skeleton', from: 33, title: L('🏁 检查站：形容词和「给」', '🏁 Checkpoint: adjectives and giving', '🏁 Control: adjetivos y dar'), cards: [{ title: L('骨架句检查站', 'Skeleton checkpoint', 'Control de esqueletos'), body: L('15 题，考骨架 8、3、4。', '15 questions on skeletons 8, 3 and 4.', '15 preguntas sobre los esqueletos 8, 3 y 4.') }] },
    // ⑤ それを（44–51）
    giveA(
      's5',
      L('骨架 5：彼は それを B に あげます（拆解 · 换人）', 'Skeleton 5: 彼は それを B に あげます (parts, swaps)', 'Esqueleto 5: 彼は それを B に あげます (partes, cambios)'),
      L(
        '「彼はそれをジョンにあげます」= 他把那个给约翰。宾语是 これ・それ・あれ 这类代词时，常放在前面：それを + 给谁 に。助词跟着词走，换位置意思不变。',
        '"彼はそれをジョンにあげます" = He gives that to John. When the thing is これ / それ / あれ it usually comes first: それを, then who に. Particles travel with their word, so the meaning does not change.',
        '«彼はそれをジョンにあげます» = Él le da eso a John. Cuando la cosa es これ / それ / あれ suele ir primero: それを y luego a quién に. Las partículas van con su palabra, así que el sentido no cambia.'
      ),
      { c: { A: 'kare', B: 'jon', V: 'ageru', C: 'sore' }, form: 'pos' },
      { c: { A: 'kare', B: 'tomodachi', V: 'kasu', C: 'kore' }, form: 'pos' }
    ),
    giveB('s5', L('骨架 5：疑问 · 过去 · 扩句 · 考试', 'Skeleton 5: questions, past, expansion, test', 'Esqueleto 5: preguntas, pasado, ampliación, examen'), { A: 'kare', B: 'sensei', V: 'miseru', C: 'kore' }, ['q', 'past', 'pastQ']),
    sentencesSquare(['l13', 'l12'], L('常用句子：拿、放、给 · 家人', 'Everyday sentences: take, put, give · family', 'Frases cotidianas: tomar, poner, dar · familia')),
    giveA(
      's6',
      L('骨架 6：彼女は それを 彼に あげます（拆解 · 换人）', 'Skeleton 6: 彼女は それを 彼に あげます (parts, swaps)', 'Esqueleto 6: 彼女は それを 彼に あげます (partes, cambios)'),
      L(
        '「彼女はそれを彼にあげます」= 她把那个给他。注意：别人给「我」东西时，あげます 要换成 くれます：彼女はそれを私にくれます。',
        '"彼女はそれを彼にあげます" = She gives that to him. Note: when someone gives something to me, あげます becomes くれます: 彼女はそれを私にくれます.',
        '«彼女はそれを彼にあげます» = Ella le da eso a él. Ojo: cuando alguien me da algo a mí, あげます pasa a くれます: 彼女はそれを私にくれます.'
      ),
      { c: { A: 'kanojo', B: 'kare', V: 'ageru', C: 'sore' }, form: 'pos' },
      { c: { A: 'kanojo', B: 'watashi', V: 'ageru', C: 'kore' }, form: 'pos' }
    ),
    giveB('s6', L('骨架 6：否定 · 过去 · 扩句 · 考试', 'Skeleton 6: negative, past, expansion, test', 'Esqueleto 6: negación, pasado, ampliación, examen'), { A: 'kanojo', B: 'anata', V: 'okuru', C: 'sore' }, ['neg', 'past', 'pastNeg']),
    sentencesSquare(['l14', 'l16'], L('常用句子：将要、正在、已经 · 开和关', 'Everyday sentences: about to, doing, done · open and close', 'Frases cotidianas: ir a, estar, ya · abrir y cerrar')),
    sentencesSquare(['l08', 'l36', 'l25'], L('常用句子：在哪里 · 有…… · 家里', 'Everyday sentences: where · there is · at home', 'Frases cotidianas: dónde · hay · en casa')),
    { type: 'checkpoint', scope: 'skeleton', from: 43, title: L('🏁 检查站：それを', '🏁 Checkpoint: それを', '🏁 Control: それを'), cards: [{ title: L('骨架句检查站', 'Skeleton checkpoint', 'Control de esqueletos'), body: L('15 题，考骨架 5、6。', '15 questions on skeletons 5 and 6.', '15 preguntas sobre los esqueletos 5 y 6.') }] },
    // ⑥ 必须 · 想要 · 打算 · 不能（52–62）
    doA(
      's9',
      L('骨架 9：〜なければなりません（必须）', 'Skeleton 9: 〜なければなりません (must)', 'Esqueleto 9: 〜なければなりません (tener que)'),
      L(
        '「私は日本語を勉強しなければなりません」= 我必须学日语。动词变成「ない形」去掉 い，再加 なければなりません：食べる → 食べなければ，飲む → 飲まなければ，する → しなければ。',
        '"私は日本語を勉強しなければなりません" = I have to study Japanese. Take the ない-form without い and add なければなりません: 食べる → 食べなければ, 飲む → 飲まなければ, する → しなければ.',
        '«私は日本語を勉強しなければなりません» = Tengo que estudiar japonés. Toma la forma ない sin い y añade なければなりません: 食べる → 食べなければ, 飲む → 飲まなければ, する → しなければ.'
      ),
      { c: { A: 'watashi', V: 'benkyou', C: 'nihongo' }, form: 'must' },
      { c: { A: 'kare', V: 'kaku', C: 'tegami' }, form: 'must' },
      DO_WORDS
    ),
    { ...doB('s9', L('骨架 9：不用 · 过去 · 扩句 · 考试', 'Skeleton 9: don\'t have to, past, expansion, test', 'Esqueleto 9: no hace falta, pasado, ampliación, examen'), L('なければなりません（必须）→ なくてもいいです（不用）→ なければなりませんでした（那时必须）。', 'なければなりません (must) → なくてもいいです (don\'t have to) → なければなりませんでした (had to).', 'なければなりません (tener que) → なくてもいいです (no hace falta) → なければなりませんでした (tuve que).'), { A: 'watashi', V: 'yomu', C: 'shinbun' }, ['must', 'mustNot', 'mustPast']) },
    doA(
      's10',
      L('骨架 10：〜たいです（想要）', 'Skeleton 10: 〜たいです (want to)', 'Esqueleto 10: 〜たいです (querer)'),
      L(
        '「私はすしを食べたいです」= 我想吃寿司。动词的 ます 去掉，换成 たいです：食べます → 食べたいです，飲みます → 飲みたいです。说自己想做什么时用；问别人时用 あなたは〜たいですか。',
        '"私はすしを食べたいです" = I want to eat sushi. Replace ます with たいです: 食べます → 食べたいです, 飲みます → 飲みたいです. Use it for yourself; ask others with あなたは〜たいですか.',
        '«私はすしを食べたいです» = Quiero comer sushi. Cambia ます por たいです: 食べます → 食べたいです, 飲みます → 飲みたいです. Úsalo para ti; a otros pregúntales con あなたは〜たいですか.'
      ),
      { c: { A: 'watashi', V: 'taberu', C: 'raamen' }, form: 'want' },
      { c: { A: 'watashitachi', V: 'miru', C: 'eiga' }, form: 'want' }
    ),
    doB('s10', L('骨架 10：不想 · 过去 · 疑问 · 考试', 'Skeleton 10: don\'t want, past, question, test', 'Esqueleto 10: no querer, pasado, pregunta, examen'), L('たいです（想）→ たくないです（不想）→ たかったです（那时想）→ たいですか（想……吗？）。たい 的变化和 い形容词一样。', 'たいです (want) → たくないです (don\'t want) → たかったです (wanted) → たいですか (do you want?). たい changes like an い-adjective.', 'たいです (quiero) → たくないです (no quiero) → たかったです (quería) → たいですか (¿quieres?). たい cambia como un adjetivo en い.'), { A: 'watashi', V: 'nomu', C: 'koohii' }, ['want', 'wantNeg', 'wantPast', 'wantQ']),
    sentencesSquare(['l32', 'l20', 'l21'], L('常用句子：必须 · 想要 · 喜欢', 'Everyday sentences: must · want · like', 'Frases cotidianas: tener que · querer · gustar')),
    doA(
      's11',
      L('骨架 11：〜つもりです（打算）', 'Skeleton 11: 〜つもりです (be going to)', 'Esqueleto 11: 〜つもりです (ir a)'),
      L(
        '「私は明日手紙を書くつもりです」= 我打算明天写信。动词用原形（字典里的样子：書く、食べる、する），后面加 つもりです。',
        '"私は明日手紙を書くつもりです" = I\'m going to write a letter tomorrow. Use the dictionary form (書く, 食べる, する) + つもりです.',
        '«私は明日手紙を書くつもりです» = Mañana voy a escribir una carta. Usa la forma de diccionario (書く, 食べる, する) + つもりです.'
      ),
      { c: { A: 'watashi', V: 'kaku', C: 'tegami' }, form: 'plan' },
      { c: { A: 'kanojo', V: 'tsukuru', C: 'keeki' }, form: 'plan' }
    ),
    doB('s11', L('骨架 11：不打算 · 疑问 · 扩句 · 考试', 'Skeleton 11: not going to, question, test', 'Esqueleto 11: no ir a, pregunta, examen'), L('原形 + つもりです（打算）→ ない形 + つもりです（不打算：飲まないつもりです）→ つもりですか（打算……吗？）。', 'Dictionary form + つもりです (going to) → ない-form + つもりです (not going to: 飲まないつもりです) → つもりですか (going to?).', 'Forma de diccionario + つもりです (voy a) → forma ない + つもりです (no voy a: 飲まないつもりです) → つもりですか (¿vas a?).'), { A: 'kare', V: 'kau', C: 'kippu' }, ['plan', 'planNeg', 'planQ']),
    doA(
      's12',
      L('骨架 12：〜られません（不能）', 'Skeleton 12: 〜られません (cannot)', 'Esqueleto 12: 〜られません (no poder)'),
      L(
        '「私はそのりんごを食べられません」= 我不能吃那个苹果。动词变成「能」的形式（可能形）：食べる → 食べられる，飲む → 飲める，する → できる，再加 ません。',
        '"私はそのりんごを食べられません" = I can\'t eat that apple. Use the "can" form (potential): 食べる → 食べられる, 飲む → 飲める, する → できる, then ません.',
        '«私はそのりんごを食べられません» = No puedo comer esa manzana. Usa la forma de «poder» (potencial): 食べる → 食べられる, 飲む → 飲める, する → できる, y luego ません.'
      ),
      { c: { A: 'watashi', V: 'taberu', C: 'ringo' }, form: 'cannot' },
      { c: { A: 'watashitachi', V: 'nomu', C: 'biiru' }, form: 'cannot' }
    ),
    doB('s12', L('骨架 12：能 · 没能 · 疑问 · 考试', 'Skeleton 12: can, couldn\'t, question, test', 'Esqueleto 12: poder, no pude, pregunta, examen'), L('可能形 + ます（能）→ ません（不能）→ ませんでした（没能）→ ますか（能……吗？）。', 'Potential + ます (can) → ません (can\'t) → ませんでした (couldn\'t) → ますか (can you?).', 'Potencial + ます (puedo) → ません (no puedo) → ませんでした (no pude) → ますか (¿puedes?).'), { A: 'watashi', V: 'yomu', C: 'shinbun' }, ['can', 'cannot', 'couldnt', 'canQ']),
    sentencesSquare(['l40', 'l22', 'l31'], L('常用句子：计划 · 会和能 · 心情', 'Everyday sentences: plans · can · feelings', 'Frases cotidianas: planes · poder · sentimientos')),
    final
  ];
};

export const PART1_ZONES = [
  { from: 1, to: 12, color: 'sky', name: L('① 五十音（平假名 + 片假名）', '① All kana (hiragana + katakana)', '① Todos los kana (hiragana + katakana)') },
  { from: 13, to: 22, color: 'emerald', name: L('② 特殊音与入门词', '② Special sounds and first words', '② Sonidos especiales y primeras palabras') },
  { from: 23, to: 33, color: 'amber', name: L('③ 名词句：是 · 吗 · 的', '③ Noun sentences: is · question · of', '③ Frases nominales: es · pregunta · de') },
  { from: 34, to: 43, color: 'rose', name: L('④ 形容词与「给」', '④ Adjectives and giving', '④ Adjetivos y dar') },
  { from: 44, to: 51, color: 'violet', name: L('⑤ それを：把那个给…', '⑤ それを: give that to…', '⑤ それを: dar eso a…') },
  { from: 52, to: 62, color: 'sky', name: L('⑥ 必须 · 想要 · 打算 · 不能', '⑥ Must · want · plan · cannot', '⑥ Tener que · querer · ir a · no poder') }
];

// 原来 30 格（第几格，从 1 数）→ 新棋盘的第几格；第 30 格（旧毕业考）不对应
export const OLD_TO_NEW = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12, 13: 13, 14: 14, 15: 15, 16: 16, 17: 17, 18: 20, 19: 21, 20: 23, 21: 24, 22: 26, 23: 27, 24: 29, 25: 30, 26: 32, 27: 33, 28: 34, 29: 35 };

export { R };
