// 日语棋盘①「30 天读懂日语」：每格一课，按「讲 → 练 → 复习 → 考试」走，考试答对 80% 才能前进，
// 考不过退回上一格（复习版）。文字按学习者母语写：{ zh, en, es }（日语母语者不学日语）。
//
// 格子类型：
//   intro      认识日语（讲解 + 概念题）
//   kana       学新假名（kana 是本课新学的假名）
//   checkpoint 检查站（考到目前为止学过的全部假名）
//   skeleton   12 金句骨架课（两天一个骨架：A = 拆解 + 替换造句 + 代词，B = 时态 + 扩句 + 考试）
//   coming     还在制作中
//
// 骨架课的过关规则（之后实现）：替换造句至少 5 个不同的正确句子；人称代词有专课（第 18 格），
// 每个骨架课里也要练代词换位。

const L = (zh, en, es) => ({ zh, en, es });

export const SKELETON_RULES = { minSubstitutions: 5 };

export const JA_BOARD_1 = {
  id: 'ja-1',
  lang: 'ja',
  title: L('棋盘①：30 天读懂日语', 'Board 1: Read Japanese in 30 days', 'Tablero 1: Lee japonés en 30 días'),
  passRate: 0.8,
  zones: [
    { from: 1, to: 1, color: 'violet', name: L('认识日语', 'Meet Japanese', 'Conoce el japonés') },
    { from: 2, to: 11, color: 'sky', name: L('平假名', 'Hiragana', 'Hiragana') },
    { from: 12, to: 15, color: 'emerald', name: L('片假名', 'Katakana', 'Katakana') },
    { from: 16, to: 18, color: 'amber', name: L('第一批词与人称', 'First words and pronouns', 'Primeras palabras y pronombres') },
    { from: 19, to: 30, color: 'rose', name: L('第一批骨架句', 'First sentence skeletons', 'Primeros esqueletos de frase') }
  ],
  squares: [
    {
      type: 'intro',
      title: L('认识日语', 'Meet Japanese', 'Conoce el japonés'),
      cards: [
        {
          title: L('三套文字，各管一件事', 'Three scripts, each with its own job', 'Tres escrituras, cada una con su función'),
          body: L(
            '日语同时用三套文字：平假名（あいう）写语法小零件和日语自己的词；片假名（アイウ）写外来语，比如 コーヒー（咖啡）；汉字（日本、私）表示意思。一句话里三种经常一起出现。我们先学平假名，因为每句话都离不开它。',
            'Japanese uses three scripts at once. Hiragana (あいう) writes the small grammar pieces and native words; katakana (アイウ) writes words borrowed from other languages, like コーヒー (coffee); kanji (日本, 私) carry meaning. All three often appear in one sentence. We start with hiragana, because every sentence needs it.',
            'El japonés usa tres escrituras a la vez. El hiragana (あいう) escribe las piezas gramaticales y las palabras propias; el katakana (アイウ) escribe palabras extranjeras, como コーヒー (café); los kanji (日本, 私) llevan el significado. Las tres aparecen a menudo en la misma frase. Empezamos por el hiragana, porque toda frase lo necesita.'
          ),
          examples: [
            { word: 'わたし', gloss: L('我（平假名）', 'I; me (hiragana)', 'yo (hiragana)') },
            { word: 'コーヒー', gloss: L('咖啡（片假名）', 'coffee (katakana)', 'café (katakana)') },
            { word: '日本', kana: 'にほん', gloss: L('日本（汉字）', 'Japan (kanji)', 'Japón (kanji)') }
          ]
        },
        {
          title: L('动词永远在最后', 'The verb always comes last', 'El verbo siempre va al final'),
          body: L(
            '中文说「我 给 约翰 苹果」，日语说「我 约翰 苹果 给」：先说谁、对谁、什么，动词放在句子最后。',
            'English says "I give John an apple". Japanese says "I, to John, an apple, give": who, to whom and what come first, and the verb comes at the very end.',
            'En español decimos «Le doy una manzana a John». En japonés se dice «yo, a John, una manzana, doy»: primero quién, a quién y qué, y el verbo va al final.'
          ),
          examples: [{ core: 3, gloss: L('我把苹果给约翰。', 'I give John the apple.', 'Le doy la manzana a John.') }]
        },
        {
          title: L('助词：贴在词后面的小标签', 'Particles: small tags after words', 'Partículas: etiquetas detrás de las palabras'),
          body: L(
            'は、に、を 这些小字叫「助词」，贴在词的后面，告诉你这个词在句子里的角色：は 标出主题，に 标出给谁，を 标出对象。注意：は 当助词时读 wa，を 读 o。',
            'Small words like は, に and を are particles. They follow a word and tell you its role: は marks the topic, に marks who receives, を marks the object. Note: as particles, は is read "wa" and を is read "o".',
            'Palabras pequeñas como は, に y を son partículas. Van detrás de una palabra e indican su función: は marca el tema, に quién recibe y を el objeto. Ojo: como partículas, は se lee «wa» y を se lee «o».'
          ),
          examples: [{ core: 3, gloss: L('私は（我＝主题）ジョンに（给约翰）リンゴを（苹果＝对象）あげます（给）', '私は (I = topic) ジョンに (to John) リンゴを (apple = object) あげます (give)', '私は (yo = tema) ジョンに (a John) リンゴを (manzana = objeto) あげます (doy)') }]
        },
        {
          title: L('一个假名一拍，长短要准', 'One kana, one beat: length matters', 'Un kana, un tiempo: la duración importa'),
          body: L(
            '日语按「拍」说话，每个假名一拍，长音、小っ、ん 也各占一拍。少一拍意思就变：おばさん（阿姨，4 拍）和 おばあさん（奶奶，5 拍）。',
            'Japanese is spoken in beats: each kana is one beat, and long vowels, the small っ and ん each take a beat too. Drop a beat and the meaning changes: おばさん (aunt, 4 beats) vs おばあさん (grandmother, 5 beats).',
            'El japonés se habla por tiempos: cada kana es un tiempo, y las vocales largas, la っ pequeña y la ん también ocupan uno. Si quitas un tiempo, cambia el significado: おばさん (tía, 4 tiempos) y おばあさん (abuela, 5 tiempos).'
          ),
          examples: [
            { word: 'おばさん', gloss: L('阿姨（4 拍）', 'aunt (4 beats)', 'tía (4 tiempos)') },
            { word: 'おばあさん', gloss: L('奶奶（5 拍）', 'grandmother (5 beats)', 'abuela (5 tiempos)') }
          ]
        }
      ],
      quiz: [
        { q: L('日语一共用几套文字？', 'How many scripts does Japanese use?', '¿Cuántas escrituras usa el japonés?'), options: ['1', '2', '3', '4'], answer: '3' },
        {
          q: L('外来语（比如「咖啡」）一般用哪种文字写？', 'Which script is used for borrowed words like "coffee"?', '¿Qué escritura se usa para palabras extranjeras como «café»?'),
          options: [L('平假名', 'hiragana', 'hiragana'), L('片假名', 'katakana', 'katakana'), L('汉字', 'kanji', 'kanji')],
          answer: 1
        },
        { q: L('日语句子的动词一般放在哪里？', 'Where does the verb usually go in a Japanese sentence?', '¿Dónde suele ir el verbo en una frase japonesa?'), options: [L('开头', 'at the start', 'al principio'), L('中间', 'in the middle', 'en medio'), L('最后', 'at the end', 'al final')], answer: 2 },
        { q: L('「は」当助词时读作？', 'How is は read as a particle?', '¿Cómo se lee は como partícula?'), options: ['ha', 'wa', 'o'], answer: 'wa' },
        { q: L('「を」当助词时读作？', 'How is を read as a particle?', '¿Cómo se lee を como partícula?'), options: ['o', 'wa', 'e'], answer: 'o' },
        { q: L('は、に、を 这种贴在词后面的小字叫什么？', 'What are small words like は, に, を called?', '¿Cómo se llaman palabras pequeñas como は, に, を?'), options: [L('助词', 'particles', 'partículas'), L('动词', 'verbs', 'verbos'), L('汉字', 'kanji', 'kanji')], answer: 0 },
        { q: L('一个假名一般占几拍？', 'How many beats does one kana usually take?', '¿Cuántos tiempos ocupa normalmente un kana?'), options: [L('半拍', 'half a beat', 'medio tiempo'), L('一拍', 'one beat', 'un tiempo'), L('两拍', 'two beats', 'dos tiempos')], answer: 1 },
        { q: L('「おばさん」和「おばあさん」差在哪里？', 'What is the difference between おばさん and おばあさん?', '¿Qué diferencia hay entre おばさん y おばあさん?'), options: [L('声调', 'pitch', 'el tono'), L('多了一拍长音', 'one extra long beat', 'un tiempo largo más'), L('浊音', 'a voiced sound', 'un sonido sonoro')], answer: 1 },
        { q: L('日语有几个元音？', 'How many vowels does Japanese have?', '¿Cuántas vocales tiene el japonés?'), options: ['3', '5', '7'], answer: '5' },
        { q: L('汉字在日语里主要用来表示什么？', 'What do kanji mainly carry in Japanese?', '¿Qué expresan principalmente los kanji en japonés?'), options: [L('意思', 'meaning', 'significado'), L('拍子', 'rhythm', 'el ritmo'), L('外来语', 'borrowed words', 'palabras extranjeras')], answer: 0 }
      ],
      quizSize: 8
    },
    {
      type: 'kana',
      kana: 'あいうえお',
      title: L('五个元音 あいうえお', 'The five vowels あいうえお', 'Las cinco vocales あいうえお'),
      cards: [
        {
          title: L('只有 5 个元音', 'Only 5 vowels', 'Solo 5 vocales'),
          body: L(
            'あ a、い i、う u、え e、お o。每个音都短而清楚，嘴型不要滑动。后面所有假名都是「辅音 + 这 5 个元音」。う 的嘴唇放松，不要像中文「乌」那样噘起来。',
            'あ a, い i, う u, え e, お o. Each is short and pure, with no glide. Every other kana is "consonant + one of these 5 vowels". For う keep your lips relaxed, not rounded.',
            'あ a, い i, う u, え e, お o. Son cortas y puras, casi iguales que las vocales españolas. Todos los demás kana son «consonante + una de estas 5 vocales». En う, labios relajados, sin redondear.'
          )
        }
      ]
    },
    {
      type: 'kana',
      kana: 'かきくけこさしすせそ',
      title: L('か行 · さ行', 'The か and さ rows', 'Filas か y さ'),
      cards: [
        {
          title: L('k 和 s + 元音', 'k and s + vowel', 'k y s + vocal'),
          body: L(
            'か行 = k + 元音：か き く け こ。さ行 = s + 元音，但 し 读 shi（不是 si）。す 的 u 常常很轻，几乎听不见。',
            'The か row is k + vowel: か き く け こ. The さ row is s + vowel, but し is "shi" (not "si"). The u in す is often very light.',
            'La fila か es k + vocal: か き く け こ. La fila さ es s + vocal, pero し se lee «shi» (no «si»). La u de す suele ser muy suave.'
          )
        }
      ]
    },
    {
      type: 'kana',
      kana: 'たちつてとなにぬねの',
      title: L('た行 · な行', 'The た and な rows', 'Filas た y な'),
      cards: [
        {
          title: L('t 和 n + 元音', 't and n + vowel', 't y n + vocal'),
          body: L(
            'た行 = t + 元音，但有两个例外：ち 读 chi，つ 读 tsu（像英语 cats 的结尾）。な行 = n + 元音，很规则。の 也是最常用的助词「的」。',
            'The た row is t + vowel, with two exceptions: ち is "chi" and つ is "tsu" (like the end of "cats"). The な row is n + vowel, fully regular. の is also the very common particle "\'s / of".',
            'La fila た es t + vocal, con dos excepciones: ち se lee «chi» y つ «tsu» (como en «tsunami»). La fila な es n + vocal, totalmente regular. の también es la partícula «de», muy frecuente.'
          )
        }
      ]
    },
    {
      type: 'kana',
      kana: 'はひふへほまみむめも',
      title: L('は行 · ま行', 'The は and ま rows', 'Filas は y ま'),
      cards: [
        {
          title: L('h 和 m + 元音', 'h and m + vowel', 'h y m + vocal'),
          body: L(
            'は行 = h + 元音，但 ふ 读 fu：嘴唇轻轻吹气，牙齿不碰嘴唇。还要记住：は 当助词时读 wa，へ 当助词时读 e。ま行 = m + 元音，很规则。',
            'The は row is h + vowel, but ふ is "fu": blow gently through your lips, teeth not touching. Remember: as particles, は is read "wa" and へ is read "e". The ま row is m + vowel, fully regular.',
            'La fila は es h suave (como una «j» muy débil) + vocal, pero ふ se lee «fu»: sopla suave con los labios, sin dientes. Recuerda: como partículas, は se lee «wa» y へ se lee «e». La fila ま es m + vocal, regular.'
          )
        }
      ]
    },
    {
      type: 'kana',
      kana: 'やゆよらりるれろわをん',
      title: L('や行 · ら行 · わ · を · ん', 'や, ら, わ, を and ん', 'や, ら, わ, を y ん'),
      cards: [
        {
          title: L('最后 11 个平假名', 'The last 11 hiragana', 'Los últimos 11 hiragana'),
          body: L(
            'や行只有 や ゆ よ 三个。ら行的 r 是舌尖在上齿龈轻轻一弹，介于 l 和 d 之间，不要卷舌。わ行只剩 わ 和 を，を 只当助词用，读 o。ん 是独立的一拍鼻音，不能和前面的音连成一拍。',
            'The や row has only や ゆ よ. The ら row "r" is a quick tap of the tongue behind the teeth, between l and d; do not curl your tongue. Only わ and を remain in the わ row; を is only used as a particle and read "o". ん is a nasal sound that takes a full beat of its own.',
            'La fila や solo tiene や ゆ よ. La «r» de la fila ら es un toque rápido de la lengua, como la r suave de «pero». De la fila わ solo quedan わ y を; を solo se usa como partícula y se lee «o». ん es una nasal que ocupa un tiempo entero ella sola.'
          )
        }
      ]
    },
    {
      type: 'checkpoint',
      title: L('🏁 平假名检查站', '🏁 Hiragana checkpoint', '🏁 Control de hiragana'),
      cards: [
        {
          title: L('46 个平假名大检查', 'All 46 hiragana', 'Los 46 hiragana'),
          body: L(
            '考到目前为止学过的全部平假名：听音选假名、看假名选读音、听词选词。答对 80% 才能进入下一区（浊音）。考不过会退回上一格，复习后再来。',
            'A test of every hiragana so far: pick the kana you hear, pick the reading of a kana, pick the word you hear. Get 80% right to move on to voiced sounds. If not, you go back one square to review and try again.',
            'Un examen de todos los hiragana hasta ahora: elige el kana que oyes, la lectura de un kana y la palabra que oyes. Acierta el 80 % para pasar a los sonidos sonoros. Si no, vuelves una casilla para repasar e intentarlo otra vez.'
          )
        }
      ],
      quizSize: 15
    },
    { type: 'coming', title: L('浊音 · 半浊音', 'Voiced sounds', 'Sonidos sonoros') },
    { type: 'coming', title: L('拗音', 'Combined sounds', 'Sonidos combinados') },
    { type: 'coming', title: L('小っ · 长音', 'Small っ and long vowels', 'La っ pequeña y vocales largas') },
    { type: 'coming', title: L('🏁 平假名全检查', '🏁 Full hiragana check', '🏁 Control completo de hiragana') },
    { type: 'coming', title: L('片假名（上）', 'Katakana (1)', 'Katakana (1)') },
    { type: 'coming', title: L('片假名（下）· 长音ー', 'Katakana (2) and ー', 'Katakana (2) y ー') },
    { type: 'coming', title: L('外来语', 'Borrowed words', 'Palabras extranjeras') },
    { type: 'coming', title: L('🏁 假名大检查', '🏁 Kana checkpoint', '🏁 Control de kana') },
    { type: 'coming', title: L('第一批词：人与物', 'First words: people and things', 'Primeras palabras: personas y cosas') },
    { type: 'coming', title: L('第一批词：动作', 'First words: actions', 'Primeras palabras: acciones') },
    { type: 'coming', title: L('人称代词总表', 'The pronoun table', 'La tabla de pronombres') },
    { type: 'coming', title: L('骨架 1：A は B です（拆解 · 替换 · 代词）', 'Skeleton 1: A は B です (parts, swaps, pronouns)', 'Esqueleto 1: A は B です (partes, cambios, pronombres)') },
    { type: 'coming', title: L('骨架 1：时态 · 扩句 · 考试', 'Skeleton 1: tenses, expansion, test', 'Esqueleto 1: tiempos, ampliación, examen') },
    { type: 'coming', title: L('骨架 2：の（拆解 · 替换 · 代词）', 'Skeleton 2: の (parts, swaps, pronouns)', 'Esqueleto 2: の (partes, cambios, pronombres)') },
    { type: 'coming', title: L('骨架 2：时态 · 扩句 · 考试', 'Skeleton 2: tenses, expansion, test', 'Esqueleto 2: tiempos, ampliación, examen') },
    { type: 'coming', title: L('🏁 检查站：名词句', '🏁 Checkpoint: noun sentences', '🏁 Control: frases nominales') },
    { type: 'coming', title: L('骨架 7：疑问 か（拆解 · 替换 · 代词）', 'Skeleton 7: questions with か', 'Esqueleto 7: preguntas con か') },
    { type: 'coming', title: L('骨架 7：时态 · 扩句 · 考试', 'Skeleton 7: tenses, expansion, test', 'Esqueleto 7: tiempos, ampliación, examen') },
    { type: 'coming', title: L('骨架 8：形容词过去（拆解 · 替换 · 代词）', 'Skeleton 8: adjectives in the past', 'Esqueleto 8: adjetivos en pasado') },
    { type: 'coming', title: L('骨架 8：时态 · 扩句 · 考试', 'Skeleton 8: tenses, expansion, test', 'Esqueleto 8: tiempos, ampliación, examen') },
    { type: 'coming', title: L('寒暄与自我介绍', 'Greetings and introducing yourself', 'Saludos y presentarse') },
    { type: 'coming', title: L('🏁 总复习', '🏁 Big review', '🏁 Gran repaso') },
    { type: 'coming', title: L('🏆 棋盘①毕业考试', '🏆 Board 1 final test', '🏆 Examen final del tablero 1') }
  ]
};
