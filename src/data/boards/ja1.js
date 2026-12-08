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
    { from: 2, to: 12, color: 'sky', name: L('平假名与寒暄', 'Hiragana and greetings', 'Hiragana y saludos') },
    { from: 13, to: 15, color: 'emerald', name: L('片假名', 'Katakana', 'Katakana') },
    { from: 16, to: 18, color: 'amber', name: L('第一批词与人称', 'First words and pronouns', 'Primeras palabras y pronombres') },
    { from: 19, to: 30, color: 'rose', name: L('第一批骨架句', 'First sentence skeletons', 'Primeros esqueletos de frase') }
  ],
  squares: [
    {
      type: 'intro',
      title: L('认识日语', 'Meet Japanese', 'Conoce el japonés'),
      // 学完你能……：每条目标对应一张讲解卡，考试每条目标出 2 题
      objectives: [
        { id: 'scripts', text: L('说出三套文字各用在哪里：汉字表意思，平假名写语法、写没有汉字的词、给汉字标读音，片假名写外来语', 'Say where each script is used: kanji for meaning; hiragana for grammar, words without kanji and readings above kanji; katakana for borrowed words', 'Decir dónde se usa cada escritura: kanji para el significado; hiragana para la gramática, palabras sin kanji y la lectura sobre los kanji; katakana para palabras extranjeras') },
        { id: 'order', text: L('知道日语的动词放在句子最后', 'Know that the verb goes at the end of the sentence', 'Saber que el verbo va al final de la frase') },
        { id: 'particles', text: L('认出助词 は、を，并知道它们怎么读', 'Recognise the particles は and を and how they are read', 'Reconocer las partículas は y を y cómo se leen') },
        { id: 'beats', text: L('知道一个假名一拍，听出多一拍和少一拍', 'Know that each kana is one beat, and hear an extra beat', 'Saber que cada kana es un tiempo y oír un tiempo de más') }
      ],
      cards: [
        {
          obj: 'scripts',
          title: L('三套文字，各管一件事', 'Three scripts, each with its own job', 'Tres escrituras, cada una con su función'),
          body: L(
            '日语同时用三套文字。汉字（山、食、高）写词的主体，表示意思。平假名（あいう）有三个用处：① 写语法部分，比如助词 は、を 和词尾（食べ「る」、高「い」）；② 写没有汉字或不常用汉字的词，比如 ありがとう、これ；③ 在汉字上方标读音，叫「振假名」，比如 日本 上面标 にほん。片假名（アイウ）主要写外来语，比如 コーヒー（咖啡）。我们先学平假名，因为每句话都离不开它，而且学会了就能读出汉字上标的读音。',
            'Japanese uses three scripts together. Kanji (山, 食, 高) write the core of words and carry meaning. Hiragana (あいう) has three jobs: (1) grammar parts, such as the particles は and を and word endings (食べ「る」, 高「い」); (2) words with no kanji or no common kanji, such as ありがとう and これ; (3) small readings written above kanji, called furigana, such as にほん above 日本. Katakana (アイウ) mainly writes borrowed words, like コーヒー (coffee). We start with hiragana: every sentence needs it, and once you know it you can read the furigana above kanji.',
            'El japonés usa tres escrituras juntas. Los kanji (山, 食, 高) escriben el núcleo de las palabras y llevan el significado. El hiragana (あいう) tiene tres usos: (1) las partes gramaticales, como las partículas は y を y las terminaciones (食べ「る」, 高「い」); (2) palabras sin kanji o con kanji poco usado, como ありがとう y これ; (3) la lectura pequeña escrita encima de los kanji, llamada furigana, como にほん sobre 日本. El katakana (アイウ) sirve sobre todo para palabras extranjeras, como コーヒー (café). Empezamos por el hiragana: toda frase lo necesita y, al saberlo, puedes leer el furigana de los kanji.'
          ),
          examples: [
            { word: '山', ruby: [['山', 'やま']], gloss: L('山（汉字写意思，上面可以标读音 やま）', 'mountain (kanji for the meaning; furigana やま can go above it)', 'montaña (kanji para el significado; encima puede ir la lectura やま)') },
            { word: '高い', ruby: [['高', 'たか'], ['い']], gloss: L('高的（汉字 高 + 平假名词尾 い）', 'tall; expensive (kanji 高 + hiragana ending い)', 'alto; caro (kanji 高 + terminación en hiragana い)') },
            { word: 'ありがとう', gloss: L('谢谢（没有常用汉字，用平假名写）', 'thank you (no common kanji, so hiragana)', 'gracias (sin kanji habitual, en hiragana)') },
            { word: 'コーヒー', gloss: L('咖啡（外来语，用片假名）', 'coffee (borrowed word, katakana)', 'café (palabra extranjera, katakana)') }
          ]
        },
        {
          obj: 'order',
          title: L('动词永远在最后', 'The verb always comes last', 'El verbo siempre va al final'),
          body: L(
            '中文说「我 给 约翰 苹果」，日语说「我 约翰 苹果 给」：先说谁、对谁、什么，动词放在句子最后。不管句子多长，最后一个词都是动词。',
            'English says "I give John an apple". Japanese says "I, to John, an apple, give": who, to whom and what come first, and the verb comes at the very end. However long the sentence, the last word is the verb.',
            'En español decimos «Le doy una manzana a John». En japonés se dice «yo, a John, una manzana, doy»: primero quién, a quién y qué, y el verbo va al final. Por larga que sea la frase, la última palabra es el verbo.'
          ),
          examples: [{ core: 3, gloss: L('我把苹果给约翰。（あげます = 给，在最后）', 'I give John the apple. (あげます = give, at the end)', 'Le doy la manzana a John. (あげます = doy, al final)') }]
        },
        {
          obj: 'particles',
          title: L('助词：贴在词后面的小标签', 'Particles: small tags after words', 'Partículas: etiquetas detrás de las palabras'),
          body: L(
            'は、に、を 这些小字叫「助词」，贴在词的后面，告诉你这个词在句子里的角色：は 标出主题，に 标出给谁，を 标出对象。注意：は 当助词时读 wa，を 读 o。',
            'Small words like は, に and を are particles. They follow a word and tell you its role: は marks the topic, に marks who receives, を marks the object. Note: as particles, は is read "wa" and を is read "o".',
            'Palabras pequeñas como は, に y を son partículas. Van detrás de una palabra e indican su función: は marca el tema, に quién recibe y を el objeto. Ojo: como partículas, は se lee «wa» y を se lee «o».'
          ),
          examples: [{ core: 3, gloss: L('私は（我＝主题）ジョンに（给约翰）リンゴを（苹果＝对象）あげます（给）', '私は (I = topic) ジョンに (to John) リンゴを (apple = object) あげます (give)', '私は (yo = tema) ジョンに (a John) リンゴを (manzana = objeto) あげます (doy)') }]
        },
        {
          obj: 'beats',
          title: L('一个假名一拍，长短要准', 'One kana, one beat: length matters', 'Un kana, un tiempo: la duración importa'),
          body: L(
            '日语按「拍」说话，每个假名一拍，长音、小っ、ん 也各占一拍。少一拍意思就变：おばさん（阿姨，4 拍）和 おばあさん（奶奶，5 拍）。多听几遍，注意中间那个拉长的「あ」。',
            'Japanese is spoken in beats: each kana is one beat, and long vowels, the small っ and ん each take a beat too. Drop a beat and the meaning changes: おばさん (aunt, 4 beats) vs おばあさん (grandmother, 5 beats). Listen a few times for the stretched "a" in the middle.',
            'El japonés se habla por tiempos: cada kana es un tiempo, y las vocales largas, la っ pequeña y la ん también ocupan uno. Si quitas un tiempo, cambia el significado: おばさん (tía, 4 tiempos) y おばあさん (abuela, 5 tiempos). Escucha varias veces la «a» alargada del medio.'
          ),
          examples: [
            { word: 'おばさん', gloss: L('阿姨（4 拍）', 'aunt (4 beats)', 'tía (4 tiempos)') },
            { word: 'おばあさん', gloss: L('奶奶（5 拍）', 'grandmother (5 beats)', 'abuela (5 tiempos)') }
          ]
        }
      ],
      // 题库：每道题标明属于哪条目标；只考讲过的内容
      quiz: [
        { obj: 'scripts', q: L('日语一共用几套文字？', 'How many scripts does Japanese use?', '¿Cuántas escrituras usa el japonés?'), options: ['1', '2', '3', '4'], answer: '3' },
        { obj: 'scripts', q: L('外来语（比如「咖啡」）一般用哪种文字写？', 'Which script is used for borrowed words like "coffee"?', '¿Qué escritura se usa para palabras extranjeras como «café»?'), options: [L('平假名', 'hiragana', 'hiragana'), L('片假名', 'katakana', 'katakana'), L('汉字', 'kanji', 'kanji')], answer: 1 },
        { obj: 'scripts', q: L('汉字在日语里主要用来表示什么？', 'What do kanji mainly carry in Japanese?', '¿Qué expresan principalmente los kanji en japonés?'), options: [L('意思', 'meaning', 'el significado'), L('拍子', 'rhythm', 'el ritmo'), L('外来语', 'borrowed words', 'palabras extranjeras')], answer: 0 },
        { obj: 'scripts', q: L('语法小零件（比如助词）用哪种文字写？', 'Which script writes the small grammar pieces (like particles)?', '¿Qué escritura se usa para las piezas gramaticales (como las partículas)?'), options: [L('平假名', 'hiragana', 'hiragana'), L('片假名', 'katakana', 'katakana'), L('汉字', 'kanji', 'kanji')], answer: 0 },
        { obj: 'scripts', q: L('汉字上方标读音的小字（振假名）一般用哪种文字？', 'Which script is used for the small readings above kanji (furigana)?', '¿Qué escritura se usa para la lectura pequeña encima de los kanji (furigana)?'), options: [L('平假名', 'hiragana', 'hiragana'), L('片假名', 'katakana', 'katakana'), L('汉字', 'kanji', 'kanji')], answer: 0 },
        { obj: 'scripts', q: L('「ありがとう」这种没有常用汉字的词，一般用哪种文字写？', 'A word with no common kanji, like ありがとう, is usually written in…', 'Una palabra sin kanji habitual, como ありがとう, se suele escribir en…'), options: [L('平假名', 'hiragana', 'hiragana'), L('片假名', 'katakana', 'katakana'), L('汉字', 'kanji', 'kanji')], answer: 0 },
        { obj: 'scripts', q: L('「高い」里的「い」是什么？', 'In 高い, what is the い?', 'En 高い, ¿qué es la い?'), options: [L('用平假名写的词尾', 'a word ending written in hiragana', 'una terminación escrita en hiragana'), L('外来语', 'a borrowed word', 'una palabra extranjera'), L('另一个汉字', 'another kanji', 'otro kanji')], answer: 0 },
        { obj: 'order', q: L('日语句子的动词一般放在哪里？', 'Where does the verb usually go in a Japanese sentence?', '¿Dónde suele ir el verbo en una frase japonesa?'), options: [L('开头', 'at the start', 'al principio'), L('中间', 'in the middle', 'en medio'), L('最后', 'at the end', 'al final')], answer: 2 },
        { obj: 'order', q: L('「我把苹果给约翰」按日语的顺序是？', 'In Japanese order, "I give John the apple" is…', 'En orden japonés, «le doy la manzana a John» es…'), options: [L('我 · 给 · 约翰 · 苹果', 'I · give · John · apple', 'yo · doy · a John · manzana'), L('我 · 约翰 · 苹果 · 给', 'I · John · apple · give', 'yo · a John · manzana · doy'), L('给 · 我 · 约翰 · 苹果', 'give · I · John · apple', 'doy · yo · a John · manzana')], answer: 1 },
        { obj: 'order', q: L('「私は ジョンに リンゴを あげます」里，哪个是动词「给」？', 'In 私は ジョンに リンゴを あげます, which word is the verb "give"?', 'En 私は ジョンに リンゴを あげます, ¿qué palabra es el verbo «dar»?'), options: ['私は', 'ジョンに', 'リンゴを', 'あげます'], answer: 'あげます' },
        { obj: 'particles', q: L('「は」当助词时读作？', 'How is は read as a particle?', '¿Cómo se lee は como partícula?'), options: ['ha', 'wa', 'o'], answer: 'wa' },
        { obj: 'particles', q: L('「を」当助词时读作？', 'How is を read as a particle?', '¿Cómo se lee を como partícula?'), options: ['o', 'wa', 'e'], answer: 'o' },
        { obj: 'particles', q: L('は、に、を 这种贴在词后面的小字叫什么？', 'What are small words like は, に, を called?', '¿Cómo se llaman palabras pequeñas como は, に, を?'), options: [L('助词', 'particles', 'partículas'), L('动词', 'verbs', 'verbos'), L('汉字', 'kanji', 'kanji')], answer: 0 },
        { obj: 'particles', q: L('「私は」里的 は 标出的是什么？', 'In 私は, what does は mark?', 'En 私は, ¿qué marca は?'), options: [L('主题（在说谁）', 'the topic (who we talk about)', 'el tema (de quién hablamos)'), L('给谁', 'who receives', 'quién recibe'), L('对象', 'the object', 'el objeto')], answer: 0 },
        { obj: 'beats', q: L('一个假名一般占几拍？', 'How many beats does one kana usually take?', '¿Cuántos tiempos ocupa normalmente un kana?'), options: [L('半拍', 'half a beat', 'medio tiempo'), L('一拍', 'one beat', 'un tiempo'), L('两拍', 'two beats', 'dos tiempos')], answer: 1 },
        { obj: 'beats', q: L('「おばさん」和「おばあさん」差在哪里？', 'What is the difference between おばさん and おばあさん?', '¿Qué diferencia hay entre おばさん y おばあさん?'), options: [L('声调', 'pitch', 'el tono'), L('多了一拍长音', 'one extra long beat', 'un tiempo largo más'), L('浊音', 'a voiced sound', 'un sonido sonoro')], answer: 1 },
        { obj: 'beats', q: L('听一听，是哪一个？', 'Listen. Which one is it?', 'Escucha. ¿Cuál es?'), listen: 'おばあさん', options: ['おばさん', 'おばあさん'], answer: 'おばあさん' },
        { obj: 'beats', q: L('听一听，是哪一个？', 'Listen. Which one is it?', 'Escucha. ¿Cuál es?'), listen: 'おばさん', options: ['おばさん', 'おばあさん'], answer: 'おばさん' }
      ],
      perObjective: 2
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
    {
      type: 'vocab',
      title: L('寒暄和数字', 'Greetings and numbers', 'Saludos y números'),
      // 这一格练「听懂、会说」：寒暄里有 ご、ば、が 这类浊音（第 9 格才学），所以旁边标罗马音，不考认读
      cards: [
        {
          obj: 'greet',
          title: L('每天都用得上的寒暄', 'Greetings you use every day', 'Saludos de todos los días'),
          body: L(
            '先会听、会说，不用急着认字。早上说 おはようございます，白天说 こんにちは，晚上说 こんばんは；谢谢是 ありがとうございます，对不起或劳驾是 すみません。点一下就能听。',
            'Listen and say them first; no need to read them yet. Morning: おはようございます. Daytime: こんにちは. Evening: こんばんは. Thank you: ありがとうございます. Sorry / excuse me: すみません. Tap to hear each one.',
            'Primero escúchalos y dilos; no hace falta leerlos todavía. Por la mañana: おはようございます. De día: こんにちは. Por la noche: こんばんは. Gracias: ありがとうございます. Perdón / disculpe: すみません. Toca para oír cada uno.'
          )
        },
        {
          obj: 'numbers',
          title: L('数字 1 到 10', 'Numbers 1 to 10', 'Números del 1 al 10'),
          body: L(
            'いち、に、さん、よん、ご、ろく、なな、はち、きゅう、じゅう。4 也可以说 し，7 也可以说 しち，但日常说 よん 和 なな 更不容易听错。',
            'いち, に, さん, よん, ご, ろく, なな, はち, きゅう, じゅう. 4 can also be し and 7 can be しち, but よん and なな are easier to hear correctly in daily life.',
            'いち, に, さん, よん, ご, ろく, なな, はち, きゅう, じゅう. El 4 también puede ser し y el 7 しち, pero よん y なな se entienden mejor en el día a día.'
          )
        }
      ],
      objectives: [
        { id: 'greet', text: L('听懂并说出早上、白天、晚上的问候，以及谢谢、对不起', 'Understand and say good morning / hello / good evening, thank you and sorry', 'Entender y decir buenos días / hola / buenas noches, gracias y perdón') },
        { id: 'numbers', text: L('听懂并说出数字 1 到 10', 'Understand and say the numbers 1 to 10', 'Entender y decir los números del 1 al 10') }
      ],
      groups: {
        greet: [
          { w: 'おはようございます', gloss: L('早上好（礼貌）', 'good morning (polite)', 'buenos días (cortés)') },
          { w: 'こんにちは', gloss: L('你好（白天）', 'hello (daytime)', 'hola (de día)') },
          { w: 'こんばんは', gloss: L('晚上好', 'good evening', 'buenas noches (saludo)') },
          { w: 'ありがとうございます', gloss: L('谢谢（礼貌）', 'thank you (polite)', 'gracias (cortés)') },
          { w: 'すみません', gloss: L('对不起；劳驾', 'sorry; excuse me', 'perdón; disculpe') },
          { w: 'さようなら', gloss: L('再见', 'goodbye', 'adiós') },
          { w: 'おやすみなさい', gloss: L('晚安（睡前）', 'good night (before bed)', 'buenas noches (al acostarse)') },
          { w: 'はい', gloss: L('是；好的', 'yes', 'sí') },
          { w: 'いいえ', gloss: L('不；不是', 'no', 'no') }
        ],
        numbers: [
          { w: '一', kana: 'いち', gloss: '1' },
          { w: '二', kana: 'に', gloss: '2' },
          { w: '三', kana: 'さん', gloss: '3' },
          { w: '四', kana: 'よん', gloss: '4' },
          { w: '五', kana: 'ご', gloss: '5' },
          { w: '六', kana: 'ろく', gloss: '6' },
          { w: '七', kana: 'なな', gloss: '7' },
          { w: '八', kana: 'はち', gloss: '8' },
          { w: '九', kana: 'きゅう', gloss: '9' },
          { w: '十', kana: 'じゅう', gloss: '10' }
        ]
      },
      perObjective: 4
    },
    { type: 'coming', title: L('浊音 · 半浊音', 'Voiced sounds', 'Sonidos sonoros') },
    { type: 'coming', title: L('拗音', 'Combined sounds', 'Sonidos combinados') },
    { type: 'coming', title: L('小っ · 长音', 'Small っ and long vowels', 'La っ pequeña y vocales largas') },
    { type: 'coming', title: L('🏁 平假名全检查', '🏁 Full hiragana check', '🏁 Control completo de hiragana') },
    { type: 'coming', title: L('片假名（上）', 'Katakana (1)', 'Katakana (1)') },
    { type: 'coming', title: L('片假名（下）· 外来语', 'Katakana (2) and borrowed words', 'Katakana (2) y palabras extranjeras') },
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
    { type: 'coming', title: L('自我介绍', 'Introducing yourself', 'Presentarse') },
    { type: 'coming', title: L('🏁 总复习', '🏁 Big review', '🏁 Gran repaso') },
    { type: 'coming', title: L('🏆 棋盘①毕业考试', '🏆 Board 1 final test', '🏆 Examen final del tablero 1') }
  ]
};
