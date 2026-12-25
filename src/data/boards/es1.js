// 西语棋盘①「30 天读懂西语」：规则和日语、英语棋盘一样（讲 → 练 → 复习 → 考试，答对 80% 前进，考不过退回上一格）。
// 西语拼读很规则，发音只占第 2–3 格（元音和重音、特殊字母和 r / rr），重点放在单词、
// 句子结构（骨架句：ser、阴阳性和单复数、dar 的变位、代词前置 se lo）和时态（12 金句）。
// 文字按学习者母语写：{ zh, en, ja }（西语母语者不学西语）。
// 单词课只写西语单词：释义（按母语）、录音和复习卡都从西语词库里自动取。

const L = (zh, en, ja) => ({ zh, en, ja });
// 元音用发音页的录音；辅音单独读不准，播放以它开头的例词（ex）
const vowel = (sym, i, zh, en, ja) => ({ w: `/${sym}/`, audio: `audio/phonemes/es/es_vowels_${i}.mp3`, gloss: L(zh, en, ja) });
const cons = (sym, ex, zh, en, ja) => ({ w: `/${sym}/`, ex, gloss: L(zh, en, ja) });
const pair = (w, alt, gloss) => ({ w, alts: [alt], gloss });
const words = (...ws) => ws.map((w) => ({ w }));
const BUILD = {
  title: L('动手换词造句', 'Build sentences', '入れ替えて文を作る'),
  body: L('至少造对 5 个不同的句子再进入练习。', 'Build at least 5 different correct sentences before practising.', '違う文を 5 つ以上正しく作ってから練習へ。')
};
const BUILD_B = (zh, en, ja) => ({ obj: 'build', title: L(`换词造句（${zh}）`, `Build sentences (${en})`, `入れ替えて作文（${ja}）`), body: BUILD.body });

export const ES_BOARD_1 = {
  id: 'es-1',
  lang: 'es',
  title: L('棋盘①：30 天读懂西语', 'Board 1: read Spanish in 30 days', 'ボード①：30 日でスペイン語が読める'),
  passRate: 0.8,
  zones: [
    { from: 1, to: 3, color: 'violet', name: L('认识西语和发音', 'Spanish and its sounds', 'スペイン語と発音') },
    { from: 4, to: 11, color: 'sky', name: L('第一批词和代词', 'First words and pronouns', '最初の単語と代名詞') },
    { from: 12, to: 20, color: 'emerald', name: L('ser 句（是 / 很）', 'Sentences with ser', 'ser の文') },
    { from: 21, to: 26, color: 'amber', name: L('动词句', 'Sentences with verbs', '動詞の文') },
    { from: 27, to: 30, color: 'rose', name: L('时态（12 金句）', 'Tenses (12 key sentences)', '時制（12 の基本文）') }
  ],
  squares: [
    {
      type: 'intro',
      title: L('认识西语', 'Meet Spanish', 'スペイン語を知ろう'),
      objectives: [
        { id: 'letters', text: L('知道西语「怎么写就怎么读」', 'Know that Spanish is read as it is written', 'スペイン語は「書いたとおりに読む」と知る') },
        { id: 'order', text: L('知道西语的语序，以及主语常常省略', 'Know Spanish word order, and that the subject is often dropped', 'スペイン語の語順と、主語をよく省くことを知る') },
        { id: 'gender', text: L('知道名词分阳性（el）和阴性（la）', 'Know that nouns are masculine (el) or feminine (la)', '名詞に男性（el）と女性（la）があると知る') },
        { id: 'forms', text: L('知道动词跟着人变：soy / eres / es', 'Know that verbs change with the person: soy / eres / es', '動詞が人に合わせて変わると知る：soy / eres / es') }
      ],
      cards: [
        {
          obj: 'letters',
          title: L('怎么写就怎么读', 'Read it as it is written', '書いたとおりに読む'),
          body: L(
            '西语用 27 个字母（比英语多一个 ñ）。好消息是：拼写和发音几乎一一对应，学会规则就能读出任何单词。重音符号（á、é、í、ó、ú）告诉你重读哪个音节。',
            'Spanish uses 27 letters (English plus ñ). The good news: spelling and sound match almost one to one, so once you know the rules you can read any word. The accent mark (á, é, í, ó, ú) shows which syllable is stressed.',
            'スペイン語のアルファベットは 27 文字（英語 + ñ）。うれしいことに、つづりと発音がほぼ 1 対 1 なので、規則を覚えればどんな単語も読めます。アクセント記号（á、é、í、ó、ú）は強く読む音節を示します。'
          ),
          examples: [{ word: 'hola', gloss: L('你好：h 不发音', 'hello: the h is silent', 'こんにちは：h は読まない') }]
        },
        {
          obj: 'order',
          title: L('主语 → 动词 → 宾语，主语常省略', 'Subject → verb → object; the subject is often dropped', '主語 → 動詞 → 目的語、主語はよく省く'),
          body: L(
            '西语和中文一样是「谁 + 做什么 + 对什么」：Yo como la manzana（我吃苹果）。但动词的词尾已经说明了是谁，所以主语常常不说：Como la manzana 也是「我吃苹果」。',
            'Like English, Spanish goes "who + does + what": Yo como la manzana (I eat the apple). But the verb ending already shows who, so the subject is often left out: Como la manzana also means "I eat the apple".',
            'スペイン語は「だれが + どうする + 何を」：Yo como la manzana（私はりんごを食べる）。日本語と違い動詞は真ん中。動詞の語尾でだれかがわかるので、主語はよく省きます：Como la manzana でも「私はりんごを食べる」。'
          ),
          examples: [{ word: 'comer', gloss: L('吃：yo como（我吃）', 'to eat: yo como (I eat)', '食べる：yo como（私は食べる）') }]
        },
        {
          obj: 'gender',
          title: L('阳性 el，阴性 la', 'Masculine el, feminine la', '男性 el、女性 la'),
          body: L(
            '每个名词都有「性」：el libro（书，阳性），la casa（房子，阴性）。一般 -o 结尾是阳性，-a 结尾是阴性。形容词也要跟着变：el libro nuevo，la casa nueva。',
            'Every noun has a gender: el libro (the book, masculine), la casa (the house, feminine). Usually -o is masculine and -a is feminine. Adjectives change to match: el libro nuevo, la casa nueva.',
            'すべての名詞に「性」があります：el libro（本、男性）、la casa（家、女性）。ふつう -o で終われば男性、-a なら女性。形容詞も合わせて変わります：el libro nuevo、la casa nueva。'
          ),
          examples: [{ word: 'la casa', gloss: L('房子：阴性', 'the house: feminine', '家：女性') }]
        },
        {
          obj: 'forms',
          title: L('动词跟着人变', 'Verbs change with the person', '動詞は人に合わせて変わる'),
          body: L(
            '中文「是」从来不变，西语却有六种形式：yo soy、tú eres、él es、nosotros somos、ellos son……这是西语最重要的规则，后面的骨架课会反复练。',
            'English has I am / he is / they are; Spanish has six forms: yo soy, tú eres, él es, nosotros somos, ellos son… This is the most important rule in Spanish, and the skeleton lessons practise it again and again.',
            '日本語の「です」は変わりませんが、スペイン語には 6 つの形があります：yo soy、tú eres、él es、nosotros somos、ellos son…。いちばん大事な規則なので、後の骨格レッスンでくり返し練習します。'
          ),
          examples: [{ word: 'tener', gloss: L('有：yo tengo（我有）', 'to have: yo tengo (I have)', '持つ：yo tengo（私は持っている）') }]
        }
      ],
      quiz: [
        { obj: 'letters', q: L('西语的拼写和发音对应吗？', 'Do Spanish spelling and sound match?', 'スペイン語のつづりと発音は対応している？'), options: [L('几乎一一对应，学会规则就能读', 'Almost one to one: learn the rules and you can read', 'ほぼ 1 対 1。規則を覚えれば読める'), L('完全不对应，每个词都要死记', 'Not at all: every word must be memorised', 'まったく対応しない。単語ごとに暗記')], answer: 0 },
        { obj: 'letters', q: L('hola 里的 h 读吗？', 'Is the h in hola pronounced?', 'hola の h は読む？'), options: [L('不读', 'No, it is silent', '読まない'), L('读成 /h/', 'Yes, as /h/', '/h/ と読む')], answer: 0 },
        { obj: 'letters', q: L('西语比英语多哪个字母？', 'Which letter does Spanish have that English does not?', '英語になくスペイン語にある文字は？'), options: ['ñ', 'ç', 'ß'], answer: 'ñ' },
        { obj: 'order', q: L('「我吃苹果」怎么排？', 'How do you order "I eat the apple"?', '「私はりんごを食べる」の語順は？'), options: ['Yo como la manzana.', 'Yo la manzana como.', 'Como yo manzana la.'], answer: 0 },
        { obj: 'order', q: L('Como la manzana. 是谁在吃？', 'Como la manzana. Who is eating?', 'Como la manzana. 食べているのはだれ？'), options: [L('我（动词词尾 -o 说明了）', 'I (the ending -o tells you)', '私（語尾 -o でわかる）'), L('看不出来', "You can't tell", 'わからない'), L('他', 'he', '彼')], answer: 0 },
        { obj: 'gender', q: L('casa 是阳性还是阴性？', 'Is casa masculine or feminine?', 'casa は男性？女性？'), options: [L('阴性：la casa', 'feminine: la casa', '女性：la casa'), L('阳性：el casa', 'masculine: el casa', '男性：el casa')], answer: 0 },
        { obj: 'gender', q: L('libro 前面用什么？', 'Which article goes before libro?', 'libro の前に付くのは？'), options: ['el', 'la'], answer: 'el' },
        { obj: 'gender', q: L('「新房子」怎么说？', 'How do you say "the new house"?', '「新しい家」は？'), options: ['la casa nueva', 'la casa nuevo', 'el casa nueva'], answer: 'la casa nueva' },
        { obj: 'forms', q: L('「他是」怎么说？', 'How do you say "he is"?', '「彼は〜です」は？'), options: ['él es', 'él soy', 'él son'], answer: 'él es' },
        { obj: 'forms', q: L('「我是」怎么说？', 'How do you say "I am"?', '「私は〜です」は？'), options: ['yo soy', 'yo es', 'yo eres'], answer: 'yo soy' },
        { obj: 'forms', q: L('「他们是」怎么说？', 'How do you say "they are"?', '「彼らは〜です」は？'), options: ['ellos son', 'ellos es', 'ellos somos'], answer: 'ellos son' }
      ],
      perObjective: 2
    },
    {
      type: 'lesson',
      title: L('元音和重音', 'Vowels and stress', '母音とアクセント'),
      objectives: [
        { id: 'vowels', text: L('听出 5 个元音 a e i o u', 'Hear the 5 vowels a e i o u', '5 つの母音 a e i o u を聞き分ける') },
        { id: 'stress', text: L('分辨 papa / papá 这类只差重音的词', 'Tell apart words that differ only in stress, like papa / papá', 'papa / papá のようにアクセントだけ違う語を聞き分ける') },
        { id: 'rules', text: L('知道重音规则和重音符号', 'Know the stress rules and the accent mark', 'アクセントの規則と記号を知る') }
      ],
      cards: [
        {
          obj: 'vowels',
          title: L('5 个元音，永远不变', 'Five vowels that never change', '5 つの母音、いつも同じ音'),
          body: L(
            '西语只有 5 个元音，和日语的「アイウエオ」很像，短而清楚，不像英语那样变来变去：a（啊）、e（诶）、i（衣）、o（哦）、u（乌）。点每个音听一听。',
            'Spanish has only 5 vowels. They are short and pure and never change like English vowels do: a (as in father), e (as in bed), i (as in see), o (as in more), u (as in food). Listen to each one.',
            'スペイン語の母音は 5 つだけ。日本語の「アイウエオ」とほぼ同じで、短くはっきり、英語のように変わりません。1 つずつ聞いてみましょう。'
          )
        },
        {
          obj: 'stress',
          title: L('重音一变，意思就变', 'Move the stress, change the word', 'アクセントが変わると別の語'),
          body: L(
            'papa（土豆）重读前面，papá（爸爸）重读后面；hablo（我说）和 habló（他说了）。多听几遍再做听辨题。',
            'papa (potato) is stressed at the start, papá (dad) at the end; hablo (I speak) and habló (he spoke). Listen a few times before the quiz.',
            'papa（じゃがいも）は前を強く、papá（お父さん）は後ろを強く。hablo（私は話す）と habló（彼は話した）。何度か聞いてから問題へ。'
          ),
          examples: [{ word: 'papa', gloss: L('土豆', 'potato', 'じゃがいも') }, { word: 'papá', gloss: L('爸爸', 'dad', 'お父さん') }]
        },
        {
          obj: 'rules',
          title: L('重音规则', 'Where the stress goes', 'アクセントの位置'),
          body: L(
            '以元音、n 或 s 结尾的词重读倒数第二个音节（ca-sa、ha-blan）；以其他辅音结尾的重读最后一个音节（ha-blar、re-loj）。不按这个规则的，就写重音符号：ca-fé、te-lé-fo-no。',
            'Words ending in a vowel, n or s stress the second-to-last syllable (ca-sa, ha-blan); words ending in another consonant stress the last syllable (ha-blar, re-loj). Words that break this rule get an accent mark: ca-fé, te-lé-fo-no.',
            '母音・n・s で終わる語は後ろから 2 番目の音節を強く（ca-sa、ha-blan）、それ以外の子音で終わる語は最後の音節を強く（ha-blar、re-loj）。この規則に合わない語にはアクセント記号：ca-fé、te-lé-fo-no。'
          ),
          examples: [{ word: 'el café', gloss: L('咖啡：重读 fé', 'coffee: stress on fé', 'コーヒー：fé を強く') }]
        }
      ],
      groups: {
        vowels: [
          vowel('a', 0, '像「啊」', 'like a in father', '「ア」'),
          vowel('e', 1, '像「诶」', 'like e in bed', '「エ」'),
          vowel('i', 2, '像「衣」', 'like ee in see', '「イ」'),
          vowel('o', 3, '像「哦」', 'like o in more', '「オ」'),
          vowel('u', 4, '像「乌」', 'like oo in food', '「ウ」')
        ],
        stress: [
          pair('papa', 'papá', L('土豆（重读 pa-）', 'potato (stress on pa-)', 'じゃがいも（前を強く）')),
          pair('papá', 'papa', L('爸爸（重读 -pá）', 'dad (stress on -pá)', 'お父さん（後ろを強く）')),
          pair('hablo', 'habló', L('我说（重读 ha-）', 'I speak (stress on ha-)', '私は話す（前を強く）')),
          pair('habló', 'hablo', L('他说了（重读 -bló）', 'he spoke (stress on -bló)', '彼は話した（後ろを強く）'))
        ]
      },
      quiz: [
        { obj: 'rules', q: L('casa 重读哪里？', 'Where is the stress in casa?', 'casa のアクセントは？'), options: ['CA-sa', 'ca-SA'], answer: 0 },
        { obj: 'rules', q: L('hablar 重读哪里？', 'Where is the stress in hablar?', 'hablar のアクセントは？'), options: ['ha-BLAR', 'HA-blar'], answer: 0 },
        { obj: 'rules', q: L('café 为什么写重音符号？', 'Why does café have an accent mark?', 'café にアクセント記号があるのはなぜ？'), options: [L('它以元音结尾却重读最后一个音节', 'It ends in a vowel but stresses the last syllable', '母音で終わるのに最後を強く読むから'), L('所有名词都要写', 'All nouns have one', '名詞にはすべて付く'), L('表示它是阴性', 'It shows the word is feminine', '女性名詞の印')], answer: 0 },
        { obj: 'rules', q: L('以 n 或 s 结尾的词一般重读？', 'Words ending in n or s are usually stressed on…?', 'n や s で終わる語はふつうどこを強く？'), options: [L('倒数第二个音节', 'the second-to-last syllable', '後ろから 2 番目の音節'), L('最后一个音节', 'the last syllable', '最後の音節')], answer: 0 },
        { obj: 'rules', q: L('西语有几个元音？', 'How many vowel sounds does Spanish have?', 'スペイン語の母音はいくつ？'), options: ['5', '12', '7'], answer: '5' }
      ],
      perObjective: 3
    },
    {
      type: 'lesson',
      title: L('特殊字母和 r / rr', 'Special letters and r / rr', '特別な文字と r / rr'),
      objectives: [
        { id: 'special', text: L('读对 j、ñ、ll、ch、z 这些特殊字母', 'Read special letters: j, ñ, ll, ch, z', '特別な文字 j、ñ、ll、ch、z が読める') },
        { id: 'r', text: L('分清单击的 r 和大舌音 rr', 'Tell the tapped r from the rolled rr', '弾く r と巻き舌の rr を区別する') },
        { id: 'pairs', text: L('分辨 pero / perro 这类词', 'Tell apart words like pero / perro', 'pero / perro のような語を聞き分ける') },
        { id: 'rules', text: L('知道 c、g 在 e / i 前面变音，h 不发音', 'Know that c and g change before e / i, and h is silent', 'c と g は e / i の前で音が変わり、h は読まないと知る') }
      ],
      cards: [
        {
          obj: 'special',
          title: L('和英语不一样的字母', 'Letters that differ from English', '英語と違う文字'),
          body: L(
            'j 像用力的「赫」（joven）；ñ 像「尼」（mañana）；ll 像「耶」（la llave）；ch 像「吃」（el chico）；z 在西班牙读成咬舌的 /θ/，在拉美读 /s/（cero）。b 和 v 读音一样（vino、bueno）。',
            'j is a strong h, like Scottish loch (joven); ñ is like ny in canyon (mañana); ll is like y in yes (la llave); ch is like church (el chico); z sounds like th in think in Spain and like s in Latin America (cero). b and v sound the same (vino, bueno).',
            'j は強い「ハ」（joven）、ñ は「ニャ」行（mañana）、ll は「ヤ」行（la llave）、ch は「チャ」行（el chico）。z はスペインでは舌をはさむ /θ/、中南米では /s/（cero）。b と v は同じ音（vino、bueno）。'
          ),
          examples: [{ word: 'mañana', gloss: L('明天：ñ', 'tomorrow: ñ', '明日：ñ') }, { word: 'la llave', gloss: L('钥匙：ll', 'the key: ll', 'かぎ：ll') }]
        },
        {
          obj: 'r',
          title: L('r 弹一下，rr 打个滚', 'r taps once, rr rolls', 'r は 1 回はじく、rr は巻く'),
          body: L(
            '单个 r 在词中间：舌尖轻轻弹一下上牙后面（pero）。rr，以及词首的 r：舌尖连续颤动（el perro、rojo）。大舌音要多练，一开始发不出来也没关系。',
            'A single r between vowels: the tongue taps once behind the top teeth (pero). rr, and r at the start of a word: the tongue trills several times (el perro, rojo). The trill takes practice; it is fine if you can\'t do it yet.',
            '母音の間の r：舌先で上の歯の裏を 1 回はじく（日本語のラ行に近い：pero）。rr と語頭の r：舌先をふるわせる巻き舌（el perro、rojo）。巻き舌はすぐにできなくても大丈夫。'
          ),
          examples: [{ word: 'rojo', gloss: L('红：词首 r 也打滚', 'red: an initial r also rolls', '赤：語頭の r も巻き舌') }]
        },
        {
          obj: 'pairs',
          title: L('听辨：r 还是 rr', 'Listen: r or rr', '聞き分け：r か rr か'),
          body: L('pero（但是）和 perro（狗）、caro（贵）和 carro（车）。', 'pero (but) and perro (dog), caro (expensive) and carro (car).', 'pero（でも）と perro（犬）、caro（高い）と carro（車）。'),
          examples: [{ word: 'pero' }, { word: 'el perro' }]
        },
        {
          obj: 'rules',
          title: L('c、g 遇到 e / i 会变', 'c and g change before e / i', 'c と g は e / i の前で変わる'),
          body: L(
            'ca co cu 读 /k/（casa），ce ci 读 /θ/ 或 /s/（cena）。ga go gu 读 /g/（gato），ge gi 读 /x/（gente）。想在 e / i 前读 /k/、/g/，就写 que qui（queso）、gue gui。h 永远不发音（hola）。',
            'ca co cu sound /k/ (casa); ce ci sound /θ/ or /s/ (cena). ga go gu sound /g/ (gato); ge gi sound /x/ (gente). To keep /k/ or /g/ before e / i, write que qui (queso) and gue gui. h is always silent (hola).',
            'ca co cu は /k/（casa）、ce ci は /θ/ か /s/（cena）。ga go gu は /g/（gato）、ge gi は /x/（gente）。e / i の前で /k/ /g/ にしたいときは que qui（queso）、gue gui と書く。h はいつも読まない（hola）。'
          ),
          examples: [{ word: 'la cena', gloss: L('晚饭：ce', 'dinner: ce', '夕食：ce') }, { word: 'el queso', gloss: L('奶酪：que', 'cheese: que', 'チーズ：que') }]
        }
      ],
      groups: {
        special: [
          cons('x', 'joven', 'j（joven）：用力的「赫」', 'j (joven): a strong h', 'j（joven）：強い「ハ」'),
          cons('ɲ', 'mañana', 'ñ（mañana）：像「尼」', 'ñ (mañana): like ny', 'ñ（mañana）：「ニャ」行'),
          cons('ʝ', 'la llave', 'll（llave）：像「耶」', 'll (llave): like y in yes', 'll（llave）：「ヤ」行'),
          cons('tʃ', 'el chico', 'ch（chico）：像「吃」', 'ch (chico): like church', 'ch（chico）：「チャ」行'),
          cons('θ', 'cero', 'z、ce、ci（cero）：咬舌音', 'z, ce, ci (cero): like th in think', 'z・ce・ci（cero）：舌をはさむ音'),
          cons('b', 'vino', 'b 和 v（vino）：一样的音', 'b and v (vino): the same sound', 'b と v（vino）：同じ音'),
          cons('k', 'el queso', 'c、qu（queso）：/k/', 'c, qu (queso): /k/', 'c・qu（queso）：/k/'),
          cons('g', 'el gato', 'ga、go、gu（gato）：/g/', 'ga, go, gu (gato): /g/', 'ga・go・gu（gato）：/g/')
        ],
        r: [
          cons('ɾ', 'pero', '单个 r（pero）：弹一下', 'single r (pero): one tap', 'r（pero）：1 回はじく'),
          cons('r', 'el perro', 'rr 和词首 r（perro）：打滚', 'rr and initial r (perro): a trill', 'rr と語頭の r（perro）：巻き舌'),
          cons('l', 'la leche', 'l（leche）：舌尖顶上牙', 'l (leche): tongue behind the teeth', 'l（leche）：舌先を歯の裏に')
        ],
        pairs: [
          pair('pero', 'perro', L('但是（单个 r）', 'but (single r)', 'でも（r）')),
          pair('perro', 'pero', L('狗（rr）', 'dog (rr)', '犬（rr）')),
          pair('caro', 'carro', L('贵（单个 r）', 'expensive (single r)', '高い（r）')),
          pair('carro', 'caro', L('车（rr）', 'car (rr)', '車（rr）'))
        ]
      },
      quiz: [
        { obj: 'rules', q: L('cena 的 c 读什么？', 'How is the c in cena pronounced?', 'cena の c はどう読む？'), options: [L('/θ/ 或 /s/', '/θ/ or /s/', '/θ/ か /s/'), '/k/', '/tʃ/'], answer: 0 },
        { obj: 'rules', q: L('gente 的 g 读什么？', 'How is the g in gente pronounced?', 'gente の g はどう読む？'), options: ['/x/', '/g/', '/dʒ/'], answer: '/x/' },
        { obj: 'rules', q: L('想在 e 前面读 /k/，要写成？', 'To get /k/ before e, you write…?', 'e の前で /k/ と読ませるには？'), options: ['que', 'ce', 'ke'], answer: 'que' },
        { obj: 'rules', q: L('hola 的 h 读吗？', 'Is the h in hola pronounced?', 'hola の h は読む？'), options: [L('不读', 'No, it is silent', '読まない'), L('读', 'Yes', '読む')], answer: 0 },
        { obj: 'rules', q: L('gato 的 g 读什么？', 'How is the g in gato pronounced?', 'gato の g はどう読む？'), options: ['/g/', '/x/'], answer: '/g/' },
        { obj: 'rules', q: L('b 和 v 的读音？', 'How do b and v sound?', 'b と v の音は？'), options: [L('一样', 'the same', '同じ'), L('v 要咬下唇', 'v needs the lip', 'v は下唇をかむ')], answer: 0 }
      ],
      perObjective: 3
    },
    {
      type: 'lesson',
      title: L('寒暄 · 自我介绍 · 数字', 'Greetings, introductions and numbers', 'あいさつ・自己紹介・数字'),
      objectives: [
        { id: 'greet', text: L('会说 9 句日常寒暄', 'Say 9 everyday greetings', '毎日のあいさつ 9 つが言える') },
        { id: 'intro', text: L('会做最简单的自我介绍', 'Introduce yourself simply', 'かんたんな自己紹介ができる') },
        { id: 'numbers', text: L('听懂、读懂 1 到 10', 'Hear and read 1 to 10', '1 から 10 を聞いて読める') }
      ],
      cards: [
        {
          obj: 'greet',
          title: L('每天都用的寒暄', 'Everyday greetings', '毎日使うあいさつ'),
          body: L('点每句听一听。buenos días（早上好）用到中午，下午用 buenas tardes，晚上用 buenas noches。', 'Listen to each one. buenos días (good morning) is used until midday; buenas tardes in the afternoon and buenas noches in the evening.', '1 つずつ聞いてみましょう。buenos días（おはよう）は昼まで、午後は buenas tardes、夜は buenas noches。')
        },
        {
          obj: 'intro',
          title: L('自我介绍', 'Introducing yourself', '自己紹介'),
          body: L(
            'Hola, me llamo Li.（你好，我叫小李。）Mucho gusto.（很高兴认识你。）问别人：¿Cómo te llamas?（你叫什么名字？）¿Cómo estás?（你好吗？）回答：Estoy bien.（我很好。）问句前后都有问号，前面的是倒过来的 ¿。',
            'Hola, me llamo Li. (Hi, my name is Li.) Mucho gusto. (Nice to meet you.) To ask: ¿Cómo te llamas? (What\'s your name?) ¿Cómo estás? (How are you?) Answer: Estoy bien. (I\'m fine.) Questions have a mark at both ends; the first one is upside down: ¿.',
            'Hola, me llamo Li.（こんにちは、リーです。）Mucho gusto.（はじめまして。）相手に：¿Cómo te llamas?（お名前は？）¿Cómo estás?（元気？）答え：Estoy bien.（元気です。）疑問文は前後に「?」、前は逆さの ¿。'
          )
        },
        {
          obj: 'numbers',
          title: L('uno 到 diez', 'uno to diez', 'uno から diez'),
          body: L('注意 cinco、doce 里的 c（/θ/ 或 /s/）和 cuatro 的 cua。', 'Watch the c in cinco (/θ/ or /s/) and the cua in cuatro.', 'cinco の c（/θ/ か /s/）と cuatro の cua に注意。')
        }
      ],
      groups: {
        greet: words('hola', 'buenos días', 'buenas noches', 'adiós', 'gracias', 'de nada', 'por favor', 'perdón', 'lo siento'),
        intro: words('mucho gusto', 'me llamo', 'cómo te llamas', 'cómo estás', 'estoy bien'),
        numbers: words('uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez')
      },
      perObjective: 3
    },
    {
      type: 'lesson',
      title: L('人和家人', 'People and family', '人と家族'),
      objectives: [
        { id: 'people', text: L('认识 8 个表示人的词', 'Know 8 words for people', '人を表す 8 語がわかる') },
        { id: 'family', text: L('认识 8 个家人的称呼', 'Know 8 family words', '家族の呼び方 8 つがわかる') }
      ],
      cards: [
        { obj: 'people', title: L('人', 'People', '人'), body: L('男的用 -o / el，女的用 -a / la：el chico（男孩）、la chica（女孩）。', 'Males often take -o / el, females -a / la: el chico (boy), la chica (girl).', '男性は -o / el、女性は -a / la：el chico（男の子）、la chica（女の子）。') },
        { obj: 'family', title: L('家人', 'Family', '家族'), body: L('el hermano（兄弟）、la hermana（姐妹）。复数阳性可以指男女都有：los padres = 父母。', 'el hermano (brother), la hermana (sister). A masculine plural can mean mixed: los padres = parents.', 'el hermano（兄弟）、la hermana（姉妹）。男性複数は男女まとめても使う：los padres＝両親。') }
      ],
      groups: {
        people: words('el hombre', 'la mujer', 'el chico', 'la chica', 'el niño', 'el amigo', 'el profesor', 'el estudiante'),
        family: words('el padre', 'la madre', 'el hermano', 'la hermana', 'el abuelo', 'la abuela', 'el hijo', 'la hija')
      },
      perObjective: 4
    },
    {
      type: 'lesson',
      title: L('身边的东西：el / la', 'Things around you: el / la', '身の回りの物：el / la'),
      objectives: [
        { id: 'things', text: L('认识 10 样身边的东西', 'Know 10 everyday objects', '身の回りの物 10 個がわかる') },
        { id: 'article', text: L('会用 el / la 和 un / una', 'Use el / la and un / una', 'el / la と un / una を使い分ける') }
      ],
      cards: [
        { obj: 'things', title: L('身边的东西', 'Everyday objects', '身の回りの物'), body: L('点每个词听一听，连 el / la 一起记。', 'Listen to each word and learn it together with el / la.', '1 つずつ聞いて、el / la と一緒に覚えましょう。') },
        {
          obj: 'article',
          title: L('el / la，un / una', 'el / la, un / una', 'el / la、un / una'),
          body: L(
            'el / la =「这个、那个」（特指），un / una =「一个」。阳性 el libro → un libro，阴性 la mesa → una mesa。复数：los libros、las mesas。',
            'el / la = "the", un / una = "a". Masculine el libro → un libro; feminine la mesa → una mesa. Plural: los libros, las mesas.',
            'el / la ＝「その」（特定の物）、un / una ＝「1 つの」。男性 el libro → un libro、女性 la mesa → una mesa。複数：los libros、las mesas。'
          )
        }
      ],
      groups: { things: words('el libro', 'el bolso', 'el bolígrafo', 'el teléfono', 'la llave', 'el paraguas', 'el coche', 'la silla', 'la mesa', 'la casa') },
      quiz: [
        { obj: 'article', q: L('哪个是对的？', 'Which is correct?', '正しいのはどれ？'), options: ['una mesa', 'un mesa'], answer: 0 },
        { obj: 'article', q: L('哪个是对的？', 'Which is correct?', '正しいのはどれ？'), options: ['un libro', 'una libro'], answer: 0 },
        { obj: 'article', q: L('哪个是对的？', 'Which is correct?', '正しいのはどれ？'), options: ['la silla', 'el silla'], answer: 0 },
        { obj: 'article', q: L('哪个是对的？', 'Which is correct?', '正しいのはどれ？'), options: ['los coches', 'las coches'], answer: 0 },
        { obj: 'article', q: L('un / una 是什么意思？', 'What does un / una mean?', 'un / una の意味は？'), options: [L('一个', 'a / an', '1 つの'), L('这个（特指）', 'the', 'その'), L('很多', 'many', 'たくさん')], answer: 0 },
        { obj: 'article', q: L('哪个是对的？', 'Which is correct?', '正しいのはどれ？'), options: ['una llave', 'un llave'], answer: 0 }
      ],
      perObjective: 4
    },
    {
      type: 'lesson',
      title: L('形容词和颜色', 'Adjectives and colours', '形容詞と色'),
      objectives: [
        { id: 'adj', text: L('认识 12 个常用形容词', 'Know 12 common adjectives', 'よく使う形容詞 12 個がわかる') },
        { id: 'colors', text: L('认识 6 种颜色', 'Know 6 colours', '6 つの色がわかる') },
        { id: 'agree', text: L('形容词跟着名词变阴阳性和单复数', 'Make adjectives agree in gender and number', '形容詞を名詞の性と数に合わせる') }
      ],
      cards: [
        { obj: 'adj', title: L('常用形容词', 'Common adjectives', 'よく使う形容詞'), body: L('词典里写的是阳性单数（-o）。', 'Dictionaries list the masculine singular (-o).', '辞書の形は男性単数（-o）です。') },
        { obj: 'colors', title: L('颜色', 'Colours', '色'), body: L('颜色放在名词后面：la manzana roja（红苹果）。', 'Colours go after the noun: la manzana roja (the red apple).', '色は名詞の後ろ：la manzana roja（赤いりんご）。') },
        {
          obj: 'agree',
          title: L('形容词要「配对」', 'Adjectives must agree', '形容詞は名詞に合わせる'),
          body: L(
            '-o 结尾的形容词有四种形式：el coche rojo、la casa roja、los coches rojos、las casas rojas。-e 或辅音结尾的不分阴阳，只加复数：grande → grandes，azul → azules。',
            'Adjectives in -o have four forms: el coche rojo, la casa roja, los coches rojos, las casas rojas. Adjectives in -e or a consonant don\'t change for gender, only for plural: grande → grandes, azul → azules.',
            '-o で終わる形容詞は 4 つの形：el coche rojo、la casa roja、los coches rojos、las casas rojas。-e や子音で終わるものは性で変わらず、複数だけ：grande → grandes、azul → azules。'
          )
        }
      ],
      groups: {
        adj: words('bueno', 'malo', 'grande', 'pequeño', 'nuevo', 'viejo', 'caro', 'barato', 'alto', 'bajo', 'joven', 'simpático'),
        colors: words('rojo', 'azul', 'verde', 'blanco', 'negro', 'amarillo')
      },
      quiz: [
        { obj: 'agree', q: L('「红房子」怎么说？', 'How do you say "the red house"?', '「赤い家」は？'), options: ['la casa roja', 'la casa rojo', 'la roja casa'], answer: 'la casa roja' },
        { obj: 'agree', q: L('「新书（复数）」怎么说？', 'How do you say "the new books"?', '「新しい本（複数）」は？'), options: ['los libros nuevos', 'los libros nuevo', 'los libros nuevas'], answer: 'los libros nuevos' },
        { obj: 'agree', q: L('「大房子（复数）」怎么说？', 'How do you say "the big houses"?', '「大きい家（複数）」は？'), options: ['las casas grandes', 'las casas granda', 'las casas grande'], answer: 'las casas grandes' },
        { obj: 'agree', q: L('形容词一般放在哪里？', 'Where does the adjective usually go?', '形容詞はふつうどこに置く？'), options: [L('名词后面', 'after the noun', '名詞の後ろ'), L('名词前面', 'before the noun', '名詞の前')], answer: 0 },
        { obj: 'agree', q: L('「蓝色的车」怎么说？', 'How do you say "the blue car"?', '「青い車」は？'), options: ['el coche azul', 'el coche azula', 'el azul coche'], answer: 'el coche azul' }
      ],
      perObjective: 4
    },
    {
      type: 'lesson',
      title: L('吃的喝的', 'Food and drink', '食べ物と飲み物'),
      objectives: [
        { id: 'food', text: L('认识 8 种吃的', 'Know 8 foods', '食べ物 8 つがわかる') },
        { id: 'drink', text: L('认识 4 种喝的', 'Know 4 drinks', '飲み物 4 つがわかる') }
      ],
      cards: [
        { obj: 'food', title: L('吃的', 'Food', '食べ物'), body: L('点每个词听一听，连 el / la 一起记。', 'Listen to each word and learn it with el / la.', '1 つずつ聞いて、el / la と一緒に覚えましょう。') },
        { obj: 'drink', title: L('喝的', 'Drinks', '飲み物'), body: L('el agua（水）是阴性，但因为 a 开头重读，单数用 el：el agua fría。', 'el agua (water) is feminine, but because it starts with a stressed a, the singular takes el: el agua fría.', 'el agua（水）は女性名詞ですが、強い a で始まるので単数は el：el agua fría。') }
      ],
      groups: {
        food: words('la manzana', 'la naranja', 'el plátano', 'el pan', 'el arroz', 'la carne', 'el pescado', 'el huevo'),
        drink: words('el agua', 'la leche', 'el café', 'el té')
      },
      perObjective: 4
    },
    {
      type: 'lesson',
      title: L('常用动词', 'Common verbs', 'よく使う動詞'),
      objectives: [{ id: 'verbs', text: L('认识 12 个最常用的动词', 'Know the 12 most common verbs', 'いちばんよく使う動詞 12 個がわかる') }],
      cards: [
        {
          obj: 'verbs',
          title: L('动词原形：-ar、-er、-ir', 'Infinitives: -ar, -er, -ir', '動詞の原形：-ar、-er、-ir'),
          body: L(
            '西语动词原形都以 -ar、-er、-ir 结尾：hablar、comer、escribir。用的时候要按人变位：yo como（我吃）、él come（他吃）。后面的骨架课会练 dar（给）的变位。',
            'Every Spanish infinitive ends in -ar, -er or -ir: hablar, comer, escribir. In a sentence the verb changes with the person: yo como (I eat), él come (he eats). The skeleton lessons practise the forms of dar (to give).',
            'スペイン語の動詞の原形は -ar、-er、-ir で終わります：hablar、comer、escribir。文の中では人に合わせて変わる：yo como（私は食べる）、él come（彼は食べる）。後の骨格レッスンで dar（あげる）の変化を練習します。'
          )
        }
      ],
      groups: { verbs: words('comer', 'beber', 'leer', 'escribir', 'ir', 'venir', 'comprar', 'dar', 'ver', 'querer', 'tener', 'hablar') },
      perObjective: 8
    },
    {
      type: 'lesson',
      title: L('人称代词总表', 'The pronoun table', '人称代名詞の表'),
      objectives: [
        { id: 'subject', text: L('认识主格：yo、tú、él、ella、nosotros、ellos、ustedes', 'Know the subject pronouns: yo, tú, él, ella, nosotros, ellos, ustedes', '主格がわかる：yo、tú、él、ella、nosotros、ellos、ustedes') },
        { id: 'object', text: L('认识宾格：me、te、lo、la、nos', 'Know the object pronouns: me, te, lo, la, nos', '目的格がわかる：me、te、lo、la、nos') },
        { id: 'possessive', text: L('认识所有格：mi、tu、su、nuestro', 'Know the possessives: mi, tu, su, nuestro', '所有格がわかる：mi、tu、su、nuestro') },
        { id: 'use', text: L('知道它们放在哪里、什么时候省略', 'Know where they go and when to drop them', 'どこに置き、いつ省くかわかる') }
      ],
      cards: [
        {
          obj: 'subject',
          title: L('主格：做事的人', 'Subject: who does it', '主格：する人'),
          body: L('tú 是「你」（熟人），usted / ustedes 是「您 / 你们」（客气，动词用第三人称）。因为动词已经说明了是谁，主格常常省略。', 'tú is informal "you"; usted / ustedes is polite "you" (singular / plural) and takes the third-person verb. The subject is often dropped because the verb already shows who.', 'tú は親しい「あなた」、usted / ustedes はていねいな「あなた / あなたたち」（動詞は 3 人称）。動詞でだれかわかるので、主格はよく省きます。')
        },
        {
          obj: 'object',
          title: L('宾格：放在动词前面！', 'Object pronouns go before the verb!', '目的格は動詞の前！'),
          body: L('和中文、英语都不一样，宾格代词放在变位动词前面：Lo como（我吃它），不说 Como lo。lo 指阳性的东西，la 指阴性的东西。', 'Unlike English, object pronouns go before the conjugated verb: Lo como (I eat it), never Como lo. lo is for masculine things, la for feminine ones.', '英語と違い、目的格の代名詞は活用した動詞の前：Lo como（それを食べる）、Como lo とは言わない。lo は男性の物、la は女性の物。')
        },
        {
          obj: 'possessive',
          title: L('所有格：谁的', 'Possessive: whose', '所有格：だれの'),
          body: L('放在名词前面：mi libro（我的书）、su coche（他的 / 她的 / 您的车）。nuestro 也要配阴阳：nuestra casa。', 'They go before the noun: mi libro (my book), su coche (his / her / your car). nuestro agrees in gender too: nuestra casa.', '名詞の前：mi libro（私の本）、su coche（彼の・彼女の・あなたの車）。nuestro も性を合わせる：nuestra casa。')
        },
        {
          obj: 'use',
          title: L('三种形式一起看', 'All three forms together', '3 つの形をまとめて'),
          body: L('yo / me / mi，tú / te / tu，él / lo / su，nosotros / nos / nuestro。注意 tú（你，有重音符号）和 tu（你的）不一样。', 'yo / me / mi, tú / te / tu, él / lo / su, nosotros / nos / nuestro. Note that tú (you, with an accent) differs from tu (your).', 'yo / me / mi、tú / te / tu、él / lo / su、nosotros / nos / nuestro。tú（あなた、記号あり）と tu（あなたの）は別の語。')
        }
      ],
      groups: {
        subject: words('yo', 'tú', 'él', 'ella', 'nosotros', 'ellos', 'ustedes'),
        object: words('me', 'lo', 'la', 'nos'),
        possessive: words('mi', 'tu', 'su', 'nuestro')
      },
      quiz: [
        { obj: 'use', q: L('「我吃它（苹果）」怎么说？', 'How do you say "I eat it (the apple)"?', '「私はそれ（りんご）を食べる」は？'), options: ['La como.', 'Como la.', 'Lo como la.'], answer: 'La como.' },
        { obj: 'use', q: L('「我的书」怎么说？', 'How do you say "my book"?', '「私の本」は？'), options: ['mi libro', 'yo libro', 'me libro'], answer: 'mi libro' },
        { obj: 'use', q: L('「我们的房子」怎么说？', 'How do you say "our house"?', '「私たちの家」は？'), options: ['nuestra casa', 'nuestro casa', 'nosotros casa'], answer: 'nuestra casa' },
        { obj: 'use', q: L('Somos estudiantes. 是谁？', 'Somos estudiantes. Who?', 'Somos estudiantes. だれのこと？'), options: [L('我们（somos 说明了）', 'we (somos tells you)', '私たち（somos でわかる）'), L('他们', 'they', '彼ら'), L('看不出来', "you can't tell", 'わからない')], answer: 0 },
        { obj: 'use', q: L('tú 和 tu 一样吗？', 'Are tú and tu the same?', 'tú と tu は同じ？'), options: [L('不一样：tú = 你，tu = 你的', 'No: tú = you, tu = your', '違う：tú＝あなた、tu＝あなたの'), L('一样', 'Yes, the same', '同じ')], answer: 0 },
        { obj: 'use', q: L('对不熟的人客气地说「您」用？', 'Which is the polite "you"?', 'ていねいな「あなた」は？'), options: ['usted', 'tú', 'yo'], answer: 'usted' }
      ],
      perObjective: 3
    },
    {
      type: 'checkpoint',
      scope: 'words',
      from: 3,
      title: L('🏁 单词检查站', '🏁 Word checkpoint', '🏁 単語チェック'),
      cards: [
        {
          title: L('前面学过的单词', 'The words so far', 'これまでの単語'),
          body: L(
            '考第 4–10 格学过的单词和代词：听音选词、看词选意思。答对 80% 才能进入 ser 句。',
            'A test on the words and pronouns from squares 4 to 10: listen and choose, read and choose the meaning. Score 80% to move on to sentences with ser.',
            '4〜10 マス目の単語と代名詞のテスト：聞いて選ぶ、見て意味を選ぶ。80% で ser の文に進めます。'
          )
        }
      ],
      quizSize: 15
    },
    {
      type: 'skeleton',
      skel: 'es1',
      part: 'A',
      title: L('骨架 1：A es B（拆解 · 替换 · 代词）', 'Skeleton 1: A es B (parts, swaps, pronouns)', '骨格 1：A es B（分解・入れ替え・代名詞）'),
      cards: [
        {
          obj: 'parts',
          title: L('主语 + ser + 形容词', 'Subject + ser + adjective', '主語 + ser + 形容詞'),
          body: L(
            '「A es B」= A 是 / 很 B。中文说「她很高」不用「是」，西语一定要有 ser：Ella es alta，不能说 Ella alta。',
            '"A es B" = A is B. The verb ser is required: Ella es alta (she is tall), never Ella alta.',
            '「A es B」＝A は B です。ser は必ず必要：Ella es alta（彼女は背が高い）、Ella alta とは言えない。'
          ),
          blocksOf: [{ c: { A: 'ella', B: 'alto' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('换人：ser 和形容词都跟着变', 'Change the person: ser and the adjective both change', '人を替える：ser も形容詞も変わる'),
          body: L(
            'yo soy、tú eres、él / ella es、nosotros somos、ellos son。形容词也要配：Él es alto，Ella es alta，Nosotros somos altos。东西也一样：La casa es nueva。',
            'yo soy, tú eres, él / ella es, nosotros somos, ellos son. The adjective agrees too: Él es alto, Ella es alta, Nosotros somos altos. Same for things: La casa es nueva.',
            'yo soy、tú eres、él / ella es、nosotros somos、ellos son。形容詞も合わせる：Él es alto、Ella es alta、Nosotros somos altos。物も同じ：La casa es nueva。'
          ),
          blocksOf: [
            { c: { A: 'yo', B: 'joven' }, form: 'pos' },
            { c: { A: 'nosotros', B: 'simpatico' }, form: 'pos' },
            { c: { A: 'casa', B: 'nuevo' }, form: 'pos' }
          ]
        },
        { obj: 'build', ...BUILD }
      ]
    },
    {
      type: 'skeleton',
      skel: 'es1',
      part: 'B',
      title: L('骨架 1：否定 · 过去 · 扩句', 'Skeleton 1: negative, past, expanding', '骨格 1：否定・過去・拡張'),
      words: words('muy', 'también'),
      cards: [
        {
          obj: 'forms',
          title: L('否定加 no，过去用 era', 'Negative: add no; past: era', '否定は no、過去は era'),
          body: L(
            '否定：在动词前面加 no：No es caro。过去（描述以前的样子）：soy / es → era，somos → éramos，son → eran。',
            'Negative: put no before the verb: No es caro. Past (describing how things were): soy / es → era, somos → éramos, son → eran.',
            '否定：動詞の前に no：No es caro。過去（以前の様子）：soy / es → era、somos → éramos、son → eran。'
          ),
          blocksOf: [
            { c: { A: 'ella', B: 'bajo' }, form: 'neg' },
            { c: { A: 'nosotros', B: 'joven' }, form: 'past' },
            { c: { A: 'coche', B: 'caro' }, form: 'pastNeg' }
          ]
        },
        {
          obj: 'expand',
          title: L('扩句：muy、también、名词后的形容词', 'Expand: muy, también, adjective after the noun', '拡張：muy、también、名詞の後ろの形容詞'),
          body: L('muy 放在形容词前：muy alta。también 放在动词前：Yo también soy alto。形容词描述名词时放在后面：el coche rojo。', 'muy goes before the adjective: muy alta. también goes before the verb: Yo también soy alto. An adjective describing a noun goes after it: el coche rojo.', 'muy は形容詞の前：muy alta。también は動詞の前：Yo también soy alto。名詞を説明する形容詞は後ろ：el coche rojo。')
        },
        BUILD_B('否定 · 过去', 'negative, past', '否定・過去')
      ]
    },
    {
      type: 'skeleton',
      skel: 'es7',
      part: 'A',
      title: L('骨架 7：¿Es A B?（问句和回答）', 'Skeleton 7: ¿Es A B? (questions and answers)', '骨格 7：¿Es A B?（疑問文と答え）'),
      cards: [
        {
          obj: 'parts',
          title: L('动词提前，两头加问号', 'Verb first, question marks at both ends', '動詞を前に、前後に「?」'),
          body: L('Ella es alta. → ¿Es ella alta? 句子前面是倒问号 ¿，后面是 ?。口语里语序不变、只把语调升高也可以：¿Ella es alta?', 'Ella es alta. → ¿Es ella alta? An upside-down ¿ opens the question and ? closes it. In speech you can also keep the order and just raise your voice: ¿Ella es alta?', 'Ella es alta. → ¿Es ella alta? 文頭に逆さの ¿、文末に ?。話し言葉では語順そのままで上げ調子でも OK：¿Ella es alta?'),
          blocksOf: [{ c: { A: 'ella', B: 'alto' }, form: 'q' }]
        },
        {
          obj: 'answer',
          title: L('回答：Sí / No，人称要换', 'Answer with Sí / No and switch the person', '答え：Sí / No、人称を替える'),
          body: L('¿Eres alto? → Sí, soy alto. / No, no soy alto.（问 tú 答 yo，主语一般省略）。否定回答有两个 no：第一个是「不」，第二个是「不是」。', '¿Eres alto? → Sí, soy alto. / No, no soy alto. (asked with tú, answer with yo; the subject is usually dropped). A negative answer has two no\'s: the first answers, the second negates the verb.', '¿Eres alto? → Sí, soy alto. / No, no soy alto.（tú で聞かれたら yo で答える。主語はふつう省く）。否定の答えは no が 2 つ：1 つ目は「いいえ」、2 つ目は動詞の否定。')
        },
        {
          obj: 'pron',
          title: L('换人来问', 'Ask about other people', '人を替えて聞く'),
          body: L('¿Soy…? ¿Eres…? ¿Es…? ¿Son…? ser 和形容词都跟着主语变。', '¿Soy…? ¿Eres…? ¿Es…? ¿Son…? Both ser and the adjective follow the subject.', '¿Soy…? ¿Eres…? ¿Es…? ¿Son…? ser も形容詞も主語に合わせて変わる。'),
          blocksOf: [{ c: { A: 'ellos', B: 'simpatico' }, form: 'q' }]
        },
        { obj: 'build', title: L('动手换词造问句', 'Build questions', '入れ替えて疑問文を作る'), body: L('至少造对 5 个不同的问句再进入练习。', 'Build at least 5 different correct questions before practising.', '違う疑問文を 5 つ以上正しく作ってから練習へ。') }
      ]
    },
    {
      type: 'skeleton',
      skel: 'es7',
      part: 'B',
      title: L('骨架 7：过去问句 · 否定问句 · 扩句', 'Skeleton 7: past and negative questions, expanding', '骨格 7：過去・否定の疑問文・拡張'),
      words: words('ahora'),
      cards: [
        {
          obj: 'forms',
          title: L('三种问法', 'Three ways to ask', '3 つの聞き方'),
          body: L('¿Es caro?（现在）¿Era caro?（过去）¿No es caro?（不是……吗？）', '¿Es caro? (present) ¿Era caro? (past) ¿No es caro? (isn\'t it…?)', '¿Es caro?（現在）¿Era caro?（過去）¿No es caro?（〜ではないの？）'),
          blocksOf: [
            { c: { A: 'tu', B: 'alto' }, form: 'pastQ' },
            { c: { A: 'coche', B: 'rojo' }, form: 'negQ' }
          ]
        },
        {
          obj: 'expand',
          title: L('扩句：ahora、muy、también', 'Expand: ahora, muy, también', '拡張：ahora、muy、también'),
          body: L('¿Es caro el coche ahora?（那辆车现在贵吗？）¿Eres tú muy alto?（你个子很高吗？）', '¿Es caro el coche ahora? (Is the car expensive now?) ¿Eres tú muy alto? (Are you very tall?)', '¿Es caro el coche ahora?（その車は今高い？）¿Eres tú muy alto?（あなたはとても背が高い？）')
        },
        { obj: 'build', title: L('换词造问句（带时态）', 'Build questions (with tenses)', '入れ替えて疑問文（時制つき）'), body: L('至少造对 5 个不同的问句再进入练习。', 'Build at least 5 different correct questions before practising.', '違う疑問文を 5 つ以上正しく作ってから練習へ。') }
      ]
    },
    {
      type: 'skeleton',
      skel: 'es2',
      part: 'A',
      title: L('骨架 2：mi libro / el libro de Juan（谁的）', 'Skeleton 2: mi libro / el libro de Juan (whose)', '骨格 2：mi libro / el libro de Juan（だれの）'),
      cards: [
        {
          obj: 'parts',
          title: L('所有格在前，de + 人名在后', 'Possessive before, de + name after', '所有格は前、de + 名前は後ろ'),
          body: L('Este es mi libro.（这是我的书。）Es el libro de Juan.（这是胡安的书：「胡安的」放在后面，用 de。）不能说 Juan libro。', 'Este es mi libro. (This is my book.) Es el libro de Juan. (It is Juan\'s book: "of Juan" comes after, with de.) Never Juan libro.', 'Este es mi libro.（これは私の本です。）Es el libro de Juan.（それはフアンの本です：「フアンの」は後ろに de で。）Juan libro とは言わない。'),
          blocksOf: [
            { c: { A: 'este', B: 'mi', C: 'libro' }, form: 'pos' },
            { c: { A: 'it', B: 'juan', C: 'coche' }, form: 'pos' }
          ]
        },
        {
          obj: 'pron',
          title: L('este / esta 和 nuestro / nuestra 跟着东西变', 'este / esta and nuestro / nuestra follow the thing', 'este / esta と nuestro / nuestra は物に合わせる'),
          body: L('阳性：este libro、nuestro coche；阴性：esta casa、nuestra mesa。mi、tu、su 不分阴阳。', 'Masculine: este libro, nuestro coche; feminine: esta casa, nuestra mesa. mi, tu, su don\'t change for gender.', '男性：este libro、nuestro coche。女性：esta casa、nuestra mesa。mi・tu・su は性で変わらない。'),
          blocksOf: [{ c: { A: 'este', B: 'nuestro', C: 'casa' }, form: 'pos' }]
        },
        { obj: 'build', ...BUILD }
      ]
    },
    {
      type: 'skeleton',
      skel: 'es2',
      part: 'B',
      title: L('骨架 2：否定 · 疑问 · 扩句', 'Skeleton 2: negative, question, expanding', '骨格 2：否定・疑問・拡張'),
      words: words('de quién'),
      cards: [
        {
          obj: 'forms',
          title: L('no es 和 ¿Es…?', 'no es and ¿Es…?', 'no es と ¿Es…?'),
          body: L('Este no es mi libro.（这不是我的书。）¿Es esta tu llave?（这是你的钥匙吗？）', 'Este no es mi libro. (This is not my book.) ¿Es esta tu llave? (Is this your key?)', 'Este no es mi libro.（これは私の本ではありません。）¿Es esta tu llave?（これはあなたのかぎですか？）'),
          blocksOf: [{ c: { A: 'este', B: 'tu', C: 'llave' }, form: 'q' }]
        },
        {
          obj: 'expand',
          title: L('扩句：形容词、¿De quién?、también', 'Expand: adjective, ¿De quién?, también', '拡張：形容詞、¿De quién?、también'),
          body: L('mi libro nuevo（我的新书：形容词放最后）。问「谁的？」：¿De quién es el coche?', 'mi libro nuevo (my new book: the adjective goes last). To ask "whose?": ¿De quién es el coche?', 'mi libro nuevo（私の新しい本：形容詞は最後）。「だれの？」は ¿De quién es el coche?')
        },
        BUILD_B('否定 · 疑问', 'negative, question', '否定・疑問')
      ]
    },
    {
      type: 'skeleton',
      skel: 'es8',
      part: 'A',
      title: L('骨架 8：复数 Las manzanas son rojas', 'Skeleton 8: plural Las manzanas son rojas', '骨格 8：複数 Las manzanas son rojas'),
      cards: [
        {
          obj: 'parts',
          title: L('全部变复数', 'Make everything plural', 'ぜんぶ複数にする'),
          body: L('一个以上：la manzana → las manzanas，es → son，roja → rojas。冠词、名词、动词、形容词都要变。', 'More than one: la manzana → las manzanas, es → son, roja → rojas. Article, noun, verb and adjective all change.', '2 つ以上なら：la manzana → las manzanas、es → son、roja → rojas。冠詞・名詞・動詞・形容詞がぜんぶ変わる。'),
          blocksOf: [{ c: { D: 'los', N: 'manzanas', B: 'rojo' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('estos / estas，esos / esas', 'estos / estas, esos / esas', 'estos / estas、esos / esas'),
          body: L('estos libros（这些书），esas casas（那些房子）。这些词也要配阴阳。', 'estos libros (these books), esas casas (those houses). These words agree in gender too.', 'estos libros（これらの本）、esas casas（あれらの家）。これも性を合わせる。'),
          blocksOf: [{ c: { D: 'esos', N: 'coches', B: 'caro' }, form: 'pos' }]
        },
        { obj: 'build', ...BUILD }
      ]
    },
    {
      type: 'skeleton',
      skel: 'es8',
      part: 'B',
      title: L('骨架 8：否定 · 过去 · 疑问 · 扩句', 'Skeleton 8: negative, past, question, expanding', '骨格 8：否定・過去・疑問・拡張'),
      words: words('todos'),
      cards: [
        {
          obj: 'forms',
          title: L('no son、eran、¿Son…?', 'no son, eran, ¿Son…?', 'no son、eran、¿Son…?'),
          body: L('Los libros no son nuevos.（书不是新的。）Los coches eran caros.（那些车以前很贵。）¿Son rojas las manzanas?', 'Los libros no son nuevos. (The books aren\'t new.) Los coches eran caros. (The cars were expensive.) ¿Son rojas las manzanas?', 'Los libros no son nuevos.（本は新しくない。）Los coches eran caros.（車は高かった。）¿Son rojas las manzanas?'),
          blocksOf: [{ c: { D: 'estos', N: 'casas', B: 'pequeno' }, form: 'past' }]
        },
        {
          obj: 'expand',
          title: L('扩句：todos、地点、muy', 'Expand: todos, place, muy', '拡張：todos、場所、muy'),
          body: L('Todas las manzanas son rojas.（所有苹果都是红的。）Los libros de la mesa son nuevos.（桌上的书是新的：地点放在名词后面。）', 'Todas las manzanas son rojas. (All the apples are red.) Los libros de la mesa son nuevos. (The place goes after the noun.)', 'Todas las manzanas son rojas.（りんごは全部赤い。）Los libros de la mesa son nuevos.（場所は名詞の後ろ。）')
        },
        BUILD_B('带时态', 'with tenses', '時制つき')
      ]
    },
    {
      type: 'checkpoint',
      scope: 'skeleton',
      from: 11,
      title: L('🏁 检查站：ser 句', '🏁 Checkpoint: sentences with ser', '🏁 チェック：ser の文'),
      cards: [
        {
          title: L('四个 ser 骨架一起考', 'The four ser skeletons together', '4 つの ser の骨格をまとめて'),
          body: L('骨架 1、7、2、8 混在一起考 15 题。答对 80% 才能进入动词句。', '15 questions mixing skeletons 1, 7, 2 and 8. Score 80% to move on to sentences with verbs.', '骨格 1・7・2・8 のミックスで 15 問。80% で動詞の文へ。')
        }
      ],
      quizSize: 15
    },
    {
      type: 'skeleton',
      skel: 'es3',
      part: 'A',
      title: L('骨架 3：Le doy la manzana a Juan（dar 的变位）', 'Skeleton 3: Le doy la manzana a Juan (forms of dar)', '骨格 3：Le doy la manzana a Juan（dar の変化）'),
      cards: [
        {
          obj: 'parts',
          title: L('谁 + le + 给 + 什么 + a 谁', 'Who + le + gives + what + a whom', 'だれが + le + あげる + 何を + a だれに'),
          body: L(
            'Yo le doy la manzana a Juan. 给谁用 a（a Juan），而且前面通常再用 le 先说一遍「给他」——这是西语的习惯，le 和 a Juan 指的是同一个人。',
            'Yo le doy la manzana a Juan. The receiver takes a (a Juan), and Spanish usually adds le ("to him") before the verb as well; le and a Juan are the same person.',
            'Yo le doy la manzana a Juan. 「だれに」は a（a Juan）。さらに動詞の前に le（彼に）をもう一度言うのがスペイン語の習慣。le と a Juan は同じ人。'
          ),
          blocksOf: [{ c: { A: 'yo', R: 'juan', T: 'manzana' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('dar 跟着人变', 'dar changes with the person', 'dar は人に合わせて変わる'),
          body: L('yo doy、tú das、él / ella da、nosotros damos、ellos dan。', 'yo doy, tú das, él / ella da, nosotros damos, ellos dan.', 'yo doy、tú das、él / ella da、nosotros damos、ellos dan。'),
          blocksOf: [{ c: { A: 'ella', R: 'maria', T: 'libro' }, form: 'pos' }]
        },
        { obj: 'build', ...BUILD }
      ]
    },
    {
      type: 'skeleton',
      skel: 'es3',
      part: 'B',
      title: L('骨架 3：否定 · 过去 di / dio · 疑问', 'Skeleton 3: negative, past di / dio, question', '骨格 3：否定・過去 di / dio・疑問'),
      words: words('todos los días'),
      cards: [
        {
          obj: 'forms',
          title: L('no 放在 le 前面', 'no goes before le', 'no は le の前'),
          body: L(
            '否定：Yo no le doy…（no 放在最前面，不说 le no doy）。疑问：语序不变，加问号和升调：¿Tú le das…? 过去：yo di、tú diste、él dio、nosotros dimos、ellos dieron。',
            'Negative: Yo no le doy… (no goes first; never le no doy). Question: same order, add question marks and a rising tone: ¿Tú le das…? Past: yo di, tú diste, él dio, nosotros dimos, ellos dieron.',
            '否定：Yo no le doy…（no はいちばん前。le no doy とは言わない）。疑問：語順はそのまま、「?」と上げ調子：¿Tú le das…? 過去：yo di、tú diste、él dio、nosotros dimos、ellos dieron。'
          ),
          blocksOf: [
            { c: { A: 'el', R: 'profesor', T: 'dinero' }, form: 'neg' },
            { c: { A: 'tu', R: 'juan', T: 'llave' }, form: 'q' },
            { c: { A: 'nosotros', R: 'madre', T: 'manzana' }, form: 'past' }
          ]
        },
        {
          obj: 'expand',
          title: L('扩句：todos los días、地点、形容词', 'Expand: todos los días, place, adjective', '拡張：todos los días、場所、形容詞'),
          body: L('时间和地点一般放在句尾：Le doy la manzana a Juan todos los días. Ella le da un libro a María en la escuela.', 'Time and place usually go at the end: Le doy la manzana a Juan todos los días. Ella le da un libro a María en la escuela.', '時間や場所はふつう文末：Le doy la manzana a Juan todos los días. Ella le da un libro a María en la escuela.')
        },
        BUILD_B('否定 · 过去 · 疑问', 'negative, past, question', '否定・過去・疑問')
      ]
    },
    {
      type: 'skeleton',
      skel: 'es5',
      part: 'A',
      title: L('骨架 5：Se la da a él（代词前置）', 'Skeleton 5: Se la da a él (pronouns before the verb)', '骨格 5：Se la da a él（代名詞は動詞の前）'),
      cards: [
        {
          obj: 'parts',
          title: L('给谁 + 什么，都放在动词前面', 'To whom + what, both before the verb', 'だれに + 何を、両方とも動詞の前'),
          body: L(
            '东西换成代词（lo / la）后，两个代词都放在动词前面，「给谁」在前：Él me la da.（他把它给我。）不说 Él da me la。',
            'When the thing becomes a pronoun (lo / la), both pronouns go before the verb, with "to whom" first: Él me la da. (He gives it to me.) Never Él da me la.',
            '物を代名詞（lo / la）にすると、2 つの代名詞を動詞の前に置き、「だれに」が先：Él me la da.（彼はそれを私にくれる。）Él da me la とは言わない。'
          ),
          blocksOf: [{ c: { A: 'el', O: 'yo', T: 'manzana' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('le + lo / la → se lo / se la', 'le + lo / la → se lo / se la', 'le + lo / la → se lo / se la'),
          body: L('给他 / 她 / 他们的 le 碰到 lo / la 要变成 se：不说 le lo，说 se lo。因为 se 看不出是谁，常在句尾加 a él / a ella 说清楚。me、te、nos 不变。', 'The le for him / her / them turns into se before lo / la: not le lo but se lo. Since se doesn\'t show who, a él / a ella is often added at the end. me, te, nos don\'t change.', '彼・彼女・彼らに の le は lo / la の前で se になる：le lo ではなく se lo。se ではだれかわからないので、文末に a él / a ella を足すことが多い。me・te・nos は変わらない。'),
          blocksOf: [
            { c: { A: 'ella', O: 'el', T: 'libro' }, form: 'pos' },
            { c: { A: 'ellos', O: 'nosotros', T: 'llave' }, form: 'pos' }
          ]
        },
        { obj: 'build', ...BUILD }
      ]
    },
    {
      type: 'skeleton',
      skel: 'es5',
      part: 'B',
      title: L('骨架 5：否定 · 过去 · 疑问 · 扩句', 'Skeleton 5: negative, past, question, expanding', '骨格 5：否定・過去・疑問・拡張'),
      words: words('mañana'),
      cards: [
        {
          obj: 'forms',
          title: L('no 放在代词前面', 'no goes before the pronouns', 'no は代名詞の前'),
          body: L('Ella no se lo da.（她不把它给他。）过去：Ellos nos la dieron. 疑问：¿Tú me lo das?', 'Ella no se lo da. (She doesn\'t give it to him.) Past: Ellos nos la dieron. Question: ¿Tú me lo das?', 'Ella no se lo da.（彼女はそれを彼にあげない。）過去：Ellos nos la dieron. 疑問：¿Tú me lo das?'),
          blocksOf: [{ c: { A: 'ella', O: 'el', T: 'dinero' }, form: 'neg' }]
        },
        {
          obj: 'expand',
          title: L('扩句：enseguida、mañana、具体的东西', 'Expand: enseguida, mañana, the actual thing', '拡張：enseguida、mañana、具体的な物'),
          body: L('Él me lo da enseguida.（他马上把它给我。）把 la 换回具体的东西，它就回到动词后面：Ellos nos dan la llave。', 'Él me lo da enseguida. (He gives it to me right away.) Put the actual thing back instead of la and it returns after the verb: Ellos nos dan la llave.', 'Él me lo da enseguida.（彼はすぐにそれをくれる。）la を具体的な物に戻すと動詞の後ろへ：Ellos nos dan la llave。')
        },
        BUILD_B('带时态', 'with tenses', '時制つき')
      ]
    },
    {
      type: 'skeleton',
      skel: 'es9',
      part: 'A',
      title: L('骨架 9：poder / querer / deber / ir a + 动词', 'Skeleton 9: poder / querer / deber / ir a + verb', '骨格 9：poder / querer / deber / ir a + 動詞'),
      cards: [
        {
          obj: 'parts',
          title: L('变位的情态 + 动词原形', 'Conjugated modal + infinitive', '活用した助動詞 + 動詞の原形'),
          body: L(
            'Puedo comer la manzana.（能）Quiero leer el libro.（想）Debo ir a casa.（必须）Voy a comprar el coche.（打算）只有前面的词变位，后面的动词保持原形；ir 后面要加 a。',
            'Puedo comer la manzana. (can) Quiero leer el libro. (want to) Debo ir a casa. (must) Voy a comprar el coche. (going to) Only the first verb is conjugated; the second stays in the infinitive. ir needs a before the infinitive.',
            'Puedo comer la manzana.（できる）Quiero leer el libro.（したい）Debo ir a casa.（しなければ）Voy a comprar el coche.（つもり）活用するのは前の語だけで、後ろの動詞は原形のまま。ir の後ろには a。'
          ),
          blocksOf: [{ c: { A: 'yo', M: 'poder', V: 'comer' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('换人：只变第一个动词', 'Change the person: only the first verb changes', '人を替える：前の動詞だけ変わる'),
          body: L('yo quiero、tú quieres、ella quiere、nosotros queremos、ellos quieren + 原形。', 'yo quiero, tú quieres, ella quiere, nosotros queremos, ellos quieren + infinitive.', 'yo quiero、tú quieres、ella quiere、nosotros queremos、ellos quieren + 原形。'),
          blocksOf: [{ c: { A: 'ella', M: 'querer', V: 'leer' }, form: 'pos' }]
        },
        { obj: 'build', ...BUILD }
      ]
    },
    {
      type: 'skeleton',
      skel: 'es9',
      part: 'B',
      title: L('骨架 9：否定 · 疑问 · 扩句', 'Skeleton 9: negative, question, expanding', '骨格 9：否定・疑問・拡張'),
      words: words('porque', 'hoy'),
      cards: [
        {
          obj: 'forms',
          title: L('no 放在第一个动词前', 'no goes before the first verb', 'no は前の動詞の前'),
          body: L('No puedo（不能）、no quiero（不想）、no debo（不应该）、no voy a（不打算）。疑问：¿Puedes…? ¿Quieres…?', 'No puedo (can\'t), no quiero (don\'t want to), no debo (shouldn\'t), no voy a (not going to). Questions: ¿Puedes…? ¿Quieres…?', 'No puedo（できない）、no quiero（したくない）、no debo（すべきでない）、no voy a（つもりはない）。疑問：¿Puedes…? ¿Quieres…?'),
          blocksOf: [
            { c: { A: 'nosotros', M: 'poder', V: 'comprar' }, form: 'neg' },
            { c: { A: 'el', M: 'querer', V: 'ir' }, form: 'q' }
          ]
        },
        {
          obj: 'expand',
          title: L('扩句：ahora、hoy、porque', 'Expand: ahora, hoy, porque', '拡張：ahora、hoy、porque'),
          body: L('Ella quiere comer la manzana porque tiene hambre.（porque 引出原因，放在后面。）', 'Ella quiere comer la manzana porque tiene hambre. (porque introduces the reason, at the end.)', 'Ella quiere comer la manzana porque tiene hambre.（porque のあとに理由。）')
        },
        BUILD_B('否定 · 疑问', 'negative, question', '否定・疑問')
      ]
    },
    {
      type: 'tense',
      tenses: ['present', 'past', 'imperfect', 'future'],
      title: L('时态①：现在 · 过去 · 将来（12 金句）', 'Tenses 1: present, past, future (12 key sentences)', '時制①：現在・過去・未来（12 の基本文）'),
      cards: [
        {
          obj: 'name',
          title: L('三个时间，动词怎么变', 'Three times: how the verb changes', '3 つの時、動詞はどう変わる'),
          body: L(
            '现在时：doy（经常、事实）。简单过去时：di（某个时候做完了）。将来：voy a dar（ir a + 原形，打算、将要）。点每句听一听。',
            'Present: doy (habits, facts). Simple past: di (done at a point in the past). Future: voy a dar (ir a + infinitive, going to). Listen to each sentence.',
            '現在形：doy（いつも・事実）。単純過去：di（過去のある時に終わった）。未来：voy a dar（ir a + 原形、〜するつもり）。1 文ずつ聞いてみましょう。'
          ),
          tenseOf: { id: 3, tenses: ['present', 'past', 'future'] }
        },
        {
          obj: 'build',
          title: L('ser 的过去：era（描述以前的样子）', 'The past of ser: era (how things were)', 'ser の過去：era（以前の様子）'),
          body: L('La manzana es roja → era roja（过去未完成时，描述过去的状态）→ va a estar roja。', 'La manzana es roja → era roja (imperfect: describing a past state) → va a estar roja.', 'La manzana es roja → era roja（線過去：過去の状態）→ va a estar roja。'),
          tenseOf: { id: 1, tenses: ['present', 'imperfect', 'future'] }
        },
        {
          obj: 'listen',
          title: L('听出时态', 'Hear the tense', '時制を聞き分ける'),
          body: L('听动词：doy / di / voy a dar。先听这几句，再做听力题。', 'Listen to the verb: doy / di / voy a dar. Listen to these sentences before the listening questions.', '動詞を聞く：doy / di / voy a dar。この文を聞いてから聞き取り問題へ。'),
          tenseOf: { id: 11, tenses: ['future', 'present', 'past'] }
        }
      ],
      perObjective: 3
    },
    {
      type: 'tense',
      tenses: ['present', 'progressive', 'perfect', 'past'],
      title: L('时态②：进行时 · 完成时（12 金句）', 'Tenses 2: progressive and perfect (12 key sentences)', '時制②：進行形・完了形（12 の基本文）'),
      cards: [
        {
          obj: 'name',
          title: L('正在做 / 已经做了', 'Doing now / have done', '〜している / もう〜した'),
          body: L(
            '进行时：estar + -ando / -iendo，正在做：Le estoy dando…。现在完成时：haber + 过去分词，已经做了、和现在有关：Le he dado…（dar → dado）。',
            'Progressive: estar + -ando / -iendo, happening now: Le estoy dando… Present perfect: haber + past participle, already done and relevant now: Le he dado… (dar → dado).',
            '進行形：estar + -ando / -iendo、今している：Le estoy dando…。現在完了：haber + 過去分詞、もうした（今に関係がある）：Le he dado…（dar → dado）。'
          ),
          tenseOf: { id: 3, tenses: ['progressive', 'perfect'] }
        },
        {
          obj: 'build',
          title: L('过去时和完成时的区别', 'Past or perfect', '単純過去と現在完了の違い'),
          body: L('Se la dio a Juan（过去某个时候给了）和 Se la ha dado a Juan（已经给了，现在在胡安手上）。', 'Se la dio a Juan (gave it at some point in the past) and Se la ha dado a Juan (has given it; Juan has it now).', 'Se la dio a Juan（過去のある時にあげた）と Se la ha dado a Juan（もうあげて、今フアンが持っている）。'),
          tenseOf: { id: 5, tenses: ['past', 'perfect', 'progressive'] }
        },
        {
          obj: 'listen',
          title: L('听出 estoy 和 he', 'Hear estoy and he', 'estoy と he を聞き取る'),
          body: L('听到 estoy / está + -ando 是进行时，听到 he / ha / hemos 是完成时。', 'If you hear estoy / está + -ando, it is progressive; if you hear he / ha / hemos, it is perfect.', 'estoy / está + -ando が聞こえたら進行形、he / ha / hemos なら現在完了。'),
          tenseOf: { id: 4, tenses: ['past', 'perfect'] }
        }
      ],
      perObjective: 3
    },
    {
      type: 'tense',
      tenses: ['present', 'past', 'imperfect', 'future', 'progressive', 'perfect'],
      title: L('🏁 时态检查站（12 金句）', '🏁 Tense checkpoint (12 key sentences)', '🏁 時制チェック（12 の基本文）'),
      cards: [
        {
          title: L('六种时态一起考', 'All six tenses together', '6 つの時制をまとめて'),
          body: L('12 金句的六种时态混在一起考 15 题：说出时态、看意思选句子、听句子选时态。答对 80% 才能参加毕业考试。', '15 questions on the six tenses of the 12 sentences: name the tense, pick the sentence from its meaning, and pick it by ear. Score 80% to sit the final exam.', '12 の基本文の 6 つの時制から 15 問：時制を答える、意味から文を選ぶ、聞いて選ぶ。80% で卒業テストへ。')
        }
      ],
      perObjective: 5
    },
    {
      type: 'final',
      title: L('🏆 棋盘①毕业考试', '🏆 Board 1 final exam', '🏆 ボード①卒業テスト'),
      cards: [
        {
          title: L('毕业考试', 'Final exam', '卒業テスト'),
          body: L(
            '20 题，覆盖整个棋盘：单词、代词、7 个骨架句和 12 金句的时态。答对 80%（16 题）就毕业了！',
            '20 questions from the whole board: words, pronouns, the 7 skeletons and the tenses of the 12 sentences. Score 80% (16) to graduate!',
            '20 問でボード全体から出題：単語、代名詞、7 つの骨格、12 の基本文の時制。80%（16 問）で卒業！'
          )
        }
      ],
      quizSize: 20
    }
  ]
};
