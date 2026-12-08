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
    { from: 2, to: 12, color: 'sky', name: L('五十音（平假名 + 片假名）', 'All kana (hiragana + katakana)', 'Todos los kana (hiragana + katakana)') },
    { from: 13, to: 17, color: 'emerald', name: L('寒暄与特殊音', 'Greetings and special sounds', 'Saludos y sonidos especiales') },
    { from: 18, to: 19, color: 'amber', name: L('第一批词与人称', 'First words and pronouns', 'Primeras palabras y pronombres') },
    { from: 20, to: 30, color: 'rose', name: L('第一批骨架句', 'First sentence skeletons', 'Primeros esqueletos de frase') }
  ],
  squares: [
    {
      type: 'intro',
      title: L('认识日语', 'Meet Japanese', 'Conoce el japonés'),
      // 学完你能……：每条目标对应一张讲解卡，考试每条目标出 2 题
      objectives: [
        { id: 'scripts', text: L('说出三套文字各用在哪里：汉字表意思，平假名写语法、写没有汉字的词、给汉字标读音，片假名写外来语', 'Say where each script is used: kanji for meaning; hiragana for grammar, words without kanji and readings above kanji; katakana for borrowed words', 'Decir dónde se usa cada escritura: kanji para el significado; hiragana para la gramática, palabras sin kanji y la lectura sobre los kanji; katakana para palabras extranjeras') },
        { id: 'romaji', text: L('知道罗马字的两个用处：标读音、用电脑和手机打日语', 'Know the two jobs of romaji: showing readings and typing Japanese', 'Saber los dos usos del rōmaji: mostrar la lectura y escribir japonés en el teclado') },
        { id: 'kinds', text: L('说出片假名的三个用处，以及日语汉字的三种情况', 'Name the three uses of katakana and the three kinds of kanji', 'Nombrar los tres usos del katakana y los tres tipos de kanji') },
        { id: 'order', text: L('知道日语的动词放在句子最后', 'Know that the verb goes at the end of the sentence', 'Saber que el verbo va al final de la frase') },
        { id: 'particles', text: L('认出助词 は、を，并知道它们怎么读', 'Recognise the particles は and を and how they are read', 'Reconocer las partículas は y を y cómo se leen') },
        { id: 'beats', text: L('知道一个假名一拍，听出多一拍和少一拍', 'Know that each kana is one beat, and hear an extra beat', 'Saber que cada kana es un tiempo y oír un tiempo de más') }
      ],
      cards: [
        {
          obj: 'scripts',
          title: L('三套文字，各管一件事', 'Three scripts, each with its own job', 'Tres escrituras, cada una con su función'),
          body: L(
            '日语同时用三套文字。汉字（山、食、高）写词的主体，表示意思。平假名（あいう）有三个用处：① 写语法部分，比如助词 は、を 和词尾（食べ「る」、高「い」）；② 写没有汉字或不常用汉字的词，比如 ありがとう、これ；③ 在汉字上方标读音，叫「振假名」，比如 日本 上面标 にほん。片假名（アイウ）主要写外来语，比如 コーヒー（咖啡）。这 30 天里，平假名和片假名一起学，一天一行：它们读音完全一样，只是写法不同。',
            'Japanese uses three scripts together. Kanji (山, 食, 高) write the core of words and carry meaning. Hiragana (あいう) has three jobs: (1) grammar parts, such as the particles は and を and word endings (食べ「る」, 高「い」); (2) words with no kanji or no common kanji, such as ありがとう and これ; (3) small readings written above kanji, called furigana, such as にほん above 日本. Katakana (アイウ) mainly writes borrowed words, like コーヒー (coffee). On this board you learn hiragana and katakana together, one row a day: they sound exactly the same and only look different.',
            'El japonés usa tres escrituras juntas. Los kanji (山, 食, 高) escriben el núcleo de las palabras y llevan el significado. El hiragana (あいう) tiene tres usos: (1) las partes gramaticales, como las partículas は y を y las terminaciones (食べ「る」, 高「い」); (2) palabras sin kanji o con kanji poco usado, como ありがとう y これ; (3) la lectura pequeña escrita encima de los kanji, llamada furigana, como にほん sobre 日本. El katakana (アイウ) sirve sobre todo para palabras extranjeras, como コーヒー (café). En este tablero aprendes hiragana y katakana juntos, una fila al día: suenan exactamente igual y solo se escriben distinto.'
          ),
          examples: [
            { word: '山', ruby: [['山', 'やま']], gloss: L('山（汉字写意思，上面可以标读音 やま）', 'mountain (kanji for the meaning; furigana やま can go above it)', 'montaña (kanji para el significado; encima puede ir la lectura やま)') },
            { word: '高い', ruby: [['高', 'たか'], ['い']], gloss: L('高的（汉字 高 + 平假名词尾 い）', 'tall; expensive (kanji 高 + hiragana ending い)', 'alto; caro (kanji 高 + terminación en hiragana い)') },
            { word: 'ありがとう', gloss: L('谢谢（没有常用汉字，用平假名写）', 'thank you (no common kanji, so hiragana)', 'gracias (sin kanji habitual, en hiragana)') },
            { word: 'コーヒー', gloss: L('咖啡（外来语，用片假名）', 'coffee (borrowed word, katakana)', 'café (palabra extranjera, katakana)') }
          ]
        },
        {
          obj: 'romaji',
          title: L('罗马字：用拉丁字母写读音', 'Romaji: readings in Latin letters', 'Rōmaji: la lectura con letras latinas'),
          body: L('罗马字就是用拉丁字母写日语的读音，比如 か 写成 ka，さくら 写成 sakura。它有两个用处：① 标读音，像拼音一样帮你记住怎么读；② 打字：在电脑和手机上输入 ka，就会出来 か，再按空格还能变成汉字。罗马字只是辅助，日本人平时不用它写句子，所以我们每个假名都会配罗马字，但目标是直接认假名。', 'Romaji writes Japanese sounds in Latin letters: か is ka, さくら is sakura. It has two jobs: (1) showing the reading, a bit like a pronunciation guide; (2) typing: on a computer or phone you type "ka" and get か, then press space to turn it into kanji. Romaji is only a helper: Japanese people do not write sentences in it. We show romaji with every kana, but the goal is to read the kana directly.', 'El rōmaji escribe los sonidos del japonés con letras latinas: か es ka, さくら es sakura. Tiene dos usos: (1) mostrar la lectura, como una guía de pronunciación; (2) escribir en el teclado: en el ordenador o el móvil escribes «ka» y sale か, y con la barra espaciadora se convierte en kanji. El rōmaji solo es una ayuda: los japoneses no escriben frases con él. Mostramos el rōmaji con cada kana, pero el objetivo es leer los kana directamente.'),
          examples: [
            { word: 'さくら', gloss: L('sakura：樱花', 'sakura: cherry blossom', 'sakura: flor de cerezo') }
          ]
        },
        {
          obj: 'kinds',
          title: L('片假名的三个用处 · 汉字的三种情况', 'Three uses of katakana, three kinds of kanji', 'Tres usos del katakana, tres tipos de kanji'),
          body: L('片假名有三个用处：① 写外来语，比如 コーヒー（咖啡）；② 写拟声词，比如 ワンワン（汪汪）；③ 强调，像中文加粗一样，比如把「不行」写成 ダメ。日语汉字有三种情况：① 和中文一样，比如 山、人；② 和中文繁体一样，比如 書（书）、車（车）；③ 日本自己造的字（国字），比如 込、畑（旱田），中文里没有。所以会中文的人看日语汉字能猜对很多意思，但读音要重新学。', 'Katakana has three uses: (1) borrowed words, like コーヒー (coffee); (2) sound words, like ワンワン (woof woof); (3) emphasis, a bit like bold text, for example writing "no way" as ダメ. Kanji come in three kinds: (1) the same as in Chinese, like 山 (mountain) and 人 (person); (2) the same as traditional Chinese, like 書 (book) and 車 (car); (3) characters made in Japan, like 畑 (dry field), which Chinese does not have. If you know Chinese characters you can guess many meanings, but the readings are new.', 'El katakana tiene tres usos: (1) palabras extranjeras, como コーヒー (café); (2) onomatopeyas, como ワンワン (guau guau); (3) énfasis, como poner algo en negrita, por ejemplo «¡ni hablar!» escrito ダメ. Los kanji son de tres tipos: (1) iguales que en chino, como 山 (montaña) y 人 (persona); (2) iguales que en chino tradicional, como 書 (libro) y 車 (coche); (3) caracteres creados en Japón, como 畑 (campo de cultivo seco), que no existen en chino. Quien sabe chino adivina muchos significados, pero las lecturas son nuevas.'),
          examples: [
            { word: 'コーヒー', gloss: L('咖啡（外来语）', 'coffee (borrowed word)', 'café (palabra extranjera)') },
            { word: 'ワンワン', gloss: L('汪汪（拟声词）', 'woof woof (sound word)', 'guau guau (onomatopeya)') },
            { word: 'ダメ', gloss: L('不行！（强调）', 'no way! (emphasis)', '¡ni hablar! (énfasis)') }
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
        { obj: 'romaji', q: L('「ka」这种用拉丁字母写的读音叫什么？', 'What is "ka", a reading written in Latin letters, called?', '¿Cómo se llama «ka», una lectura escrita con letras latinas?'), options: [L('罗马字', 'romaji', 'rōmaji'), L('片假名', 'katakana', 'katakana'), L('振假名', 'furigana', 'furigana')], answer: 0 },
        { obj: 'romaji', q: L('在手机上输入 ka，会出来哪个假名？', 'You type "ka" on your phone. Which kana appears?', 'Escribes «ka» en el móvil. ¿Qué kana aparece?'), options: ['か', 'さ', 'た', 'な'], answer: 'か' },
        { obj: 'romaji', q: L('日本人平时用罗马字写句子吗？', 'Do Japanese people normally write sentences in romaji?', '¿Los japoneses escriben frases en rōmaji normalmente?'), options: [L('不用，罗马字只是辅助', 'no, romaji is only a helper', 'no, el rōmaji solo es una ayuda'), L('用，大部分句子都是', 'yes, most sentences', 'sí, casi todas las frases')], answer: 0 },
        { obj: 'kinds', q: L('「ワンワン」（汪汪）这种拟声词一般用哪种文字？', 'Sound words like ワンワン (woof woof) are usually written in…', 'Las onomatopeyas como ワンワン (guau guau) se suelen escribir en…'), options: [L('片假名', 'katakana', 'katakana'), L('平假名', 'hiragana', 'hiragana'), L('汉字', 'kanji', 'kanji')], answer: 0 },
        { obj: 'kinds', q: L('下面哪一个不是片假名的用处？', 'Which of these is NOT a use of katakana?', '¿Cuál de estos NO es un uso del katakana?'), options: [L('给汉字标读音', 'readings above kanji', 'la lectura sobre los kanji'), L('外来语', 'borrowed words', 'palabras extranjeras'), L('拟声词', 'sound words', 'onomatopeyas'), L('强调', 'emphasis', 'énfasis')], answer: 0 },
        { obj: 'kinds', q: L('「畑」（旱田）这种字属于哪一类？', 'A character like 畑 (dry field) is…', 'Un carácter como 畑 (campo seco) es…'), options: [L('日本自己造的字', 'made in Japan', 'creado en Japón'), L('和中文一样的字', 'the same as in Chinese', 'igual que en chino'), L('片假名', 'katakana', 'katakana')], answer: 0 },
        { obj: 'kinds', q: L('会中文的人看日语汉字，通常怎么样？', 'If you know Chinese characters, what usually happens with Japanese kanji?', 'Si sabes caracteres chinos, ¿qué suele pasar con los kanji japoneses?'), options: [L('能猜出不少意思，但读音要重新学', 'you can guess many meanings, but must learn the readings', 'adivinas muchos significados, pero debes aprender las lecturas'), L('读音和中文完全一样', 'the readings are the same as Chinese', 'las lecturas son iguales que en chino'), L('完全看不懂', 'you understand nothing', 'no entiendes nada')], answer: 0 },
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
      title: L('あ行 · ア行', 'The あ row (ア)', 'Fila あ (ア)'),
      cards: [
        {
          title: L('发音要点', 'How to say them', 'Cómo se pronuncian'),
          body: L(
            '5 个元音，和拼音的 a i u e o 很像，但要更短、更轻。う 不嘟嘴，嘴唇放松；お 嘴唇圆一点，但不要滑动。总口诀：口型小、发音轻、语速快。平假名和片假名读音完全一样，就像英文字母的小写和大写。',
            'The 5 vowels: short and light. For う keep your lips relaxed, not rounded; お is round but does not glide. Rule of thumb: small mouth, light sound, quick. Hiragana and katakana sound exactly the same, like lower- and upper-case letters.',
            'Las 5 vocales, casi iguales que las españolas, pero más cortas y suaves. En う no redondees los labios; お es redonda pero sin deslizarse. Regla: boca pequeña, sonido suave, rápido. El hiragana y el katakana suenan exactamente igual, como minúsculas y mayúsculas.'
          )
        }
      ]
    },
    {
      type: 'kana',
      kana: 'かきくけこ',
      title: L('か行 · カ行', 'The か row (カ)', 'Fila か (カ)'),
      cards: [
        {
          title: L('发音要点', 'How to say them', 'Cómo se pronuncian'),
          body: L(
            'k + 元音。く 不嘟嘴；こ 是短促的 ko，不要读成拖长的“抠”。カ、コ 这样的片假名长得像简单的汉字，要当成读音来读。',
            'k + vowel. Keep your lips relaxed for く; こ is a short "ko". Some katakana look like simple kanji (カ, コ): read them as sounds.',
            'k + vocal. く con labios relajados; こ es una «ko» corta. Algunos katakana parecen kanji sencillos (カ, コ): léelos como sonidos.'
          )
        }
      ]
    },
    {
      type: 'kana',
      kana: 'さしすせそ',
      title: L('さ行 · サ行', 'The さ row (サ)', 'Fila さ (サ)'),
      cards: [
        {
          title: L('发音要点', 'How to say them', 'Cómo se pronuncian'),
          body: L(
            's + 元音，但有特殊音：し 读 shi（接近“西”）；す 是平舌的 su，结尾的 u 常常很轻；せ 读 se。',
            's + vowel, with one special sound: し is "shi". In す the u is often almost silent; せ is "se".',
            's + vocal, con un sonido especial: し se lee «shi». En す la u casi no se oye; せ es «se».'
          )
        }
      ]
    },
    {
      type: 'kana',
      kana: 'たちつてと',
      title: L('た行 · タ行', 'The た row (タ)', 'Fila た (タ)'),
      cards: [
        {
          title: L('发音要点', 'How to say them', 'Cómo se pronuncian'),
          body: L(
            't + 元音，但有两个特殊音：ち 读 chi（接近“七”），つ 读 tsu（平舌的“刺”再带一点 u）。',
            't + vowel, with two special sounds: ち is "chi" and つ is "tsu" (like the end of "cats").',
            't + vocal, con dos sonidos especiales: ち se lee «chi» y つ «tsu» (como en «tsunami»).'
          )
        }
      ]
    },
    {
      type: 'kana',
      kana: 'なにぬねの',
      title: L('な行 · ナ行', 'The な row (ナ)', 'Fila な (ナ)'),
      cards: [
        {
          title: L('发音要点', 'How to say them', 'Cómo se pronuncian'),
          body: L(
            'n + 元音，很规整，没有特殊音。の 也是最常用的助词「的」。',
            'n + vowel, fully regular. の is also the very common particle meaning "of".',
            'n + vocal, totalmente regular. の también es la partícula «de», muy frecuente.'
          )
        }
      ]
    },
    {
      type: 'checkpoint',
      title: L('🏁 检查站：前五行', '🏁 Checkpoint: the first five rows', '🏁 Control: las cinco primeras filas'),
      cards: [
        {
          title: L('前五行大检查', 'The first five rows', 'Las cinco primeras filas'),
          body: L(
            '考到目前为止学过的 25 对假名（平假名 + 片假名）：听音选假名、看假名说读音、平假名和片假名配对，以及学过的单词。答对 80% 才能继续；考不过会退回上一格复习。',
            'A test of the 25 kana pairs so far (hiragana + katakana): pick the kana you hear, say the reading, match hiragana with katakana, and the words you learned. 80% to move on; otherwise you go back one square to review.',
            'Un examen de los 25 pares de kana hasta ahora (hiragana + katakana): elige el kana que oyes, di la lectura, empareja hiragana con katakana y las palabras aprendidas. 80 % para seguir; si no, vuelves una casilla para repasar.'
          )
        }
      ],
      quizSize: 15
    },
    {
      type: 'kana',
      kana: 'はひふへほ',
      title: L('は行 · ハ行', 'The は row (ハ)', 'Fila は (ハ)'),
      cards: [
        {
          title: L('发音要点', 'How to say them', 'Cómo se pronuncian'),
          body: L(
            'h + 元音，但有特殊音：ふ 读 fu，上牙不要碰下唇，只是轻轻吹气。へ 的平假名和片假名几乎一模一样。还要记住：は 当助词读 wa，へ 当助词读 e。',
            'h + vowel, with one special sound: ふ is "fu": blow gently, teeth not touching your lip. へ looks almost the same in hiragana and katakana. Remember: as particles, は is read "wa" and へ is read "e".',
            'h suave + vocal, con un sonido especial: ふ se lee «fu»: sopla suave, sin que los dientes toquen el labio. へ es casi igual en hiragana y en katakana. Recuerda: como partículas, は se lee «wa» y へ se lee «e».'
          )
        }
      ]
    },
    {
      type: 'kana',
      kana: 'まみむめも',
      title: L('ま行 · マ行', 'The ま row (マ)', 'Fila ま (マ)'),
      cards: [
        {
          title: L('发音要点', 'How to say them', 'Cómo se pronuncian'),
          body: L(
            'm + 元音，很规整。む 不嘟嘴。',
            'm + vowel, fully regular. Keep your lips relaxed for む.',
            'm + vocal, totalmente regular. En む, labios relajados.'
          )
        }
      ]
    },
    {
      type: 'kana',
      kana: 'やゆよらりるれろ',
      title: L('や行 · ら行', 'The や and ら rows', 'Filas や y ら'),
      cards: [
        {
          title: L('发音要点', 'How to say them', 'Cómo se pronuncian'),
          body: L(
            'や行只有 や ゆ よ 三个。ら行打字时输入 r，但不是卷舌音：舌尖在上齿龈轻轻一弹，听起来介于 l 和 d 之间。',
            'The や row has only や ゆ よ. The ら row is typed with "r", but it is not a curled r: the tongue taps once behind the teeth, somewhere between l and d.',
            'La fila や solo tiene や ゆ よ. La fila ら se escribe con «r» al teclear y suena como la r suave de «pero»: un toque rápido de la lengua.'
          )
        }
      ]
    },
    {
      type: 'kana',
      kana: 'わをん',
      title: L('わ · を · ん（和长得像的片假名）', 'わ, を, ん (and look-alike katakana)', 'わ, を, ん (y katakana parecidos)'),
      cards: [
        {
          title: L('发音要点', 'How to say them', 'Cómo se pronuncian'),
          body: L(
            'わ行只剩 わ 和 を：を 只当助词用，读 o，打字时输入 wo。ん 闭着嘴发“嗯”，独立占一拍。注意几组长得像的片假名：シ（shi）和 ツ（tsu），ソ（so）和 ン（n）。分辨方法：シ、ン 的最后一笔从下往上挑，ツ、ソ 从上往下撇。',
            'Only わ and を remain in the わ row: を is only used as a particle, read "o" and typed "wo". ん is a hummed "n" that takes a full beat. Watch the look-alike katakana: シ (shi) vs ツ (tsu), and ソ (so) vs ン (n). In シ and ン the last stroke goes up from the bottom; in ツ and ソ it comes down from the top.',
            'De la fila わ solo quedan わ y を: を solo se usa como partícula, se lee «o» y se teclea «wo». ん es una «n» nasal que ocupa un tiempo entero. Ojo con los katakana parecidos: シ (shi) y ツ (tsu), ソ (so) y ン (n). En シ y ン el último trazo sube desde abajo; en ツ y ソ baja desde arriba.'
          )
        }
      ]
    },
    {
      type: 'checkpoint',
      title: L('🏁 五十音检查站', '🏁 Full kana checkpoint', '🏁 Control de todos los kana'),
      cards: [
        {
          title: L('46 对假名全检查', 'All 46 kana pairs', 'Los 46 pares de kana'),
          body: L(
            '考全部 46 个平假名和 46 个片假名：听音选假名、看假名说读音、平片配对，以及学过的单词。答对 80% 才能进入下一区。',
            'A test of all 46 hiragana and 46 katakana: pick what you hear, say the reading, match the pairs, and the words you learned. 80% to enter the next zone.',
            'Un examen de los 46 hiragana y los 46 katakana: elige lo que oyes, di la lectura, empareja y las palabras aprendidas. 80 % para pasar a la siguiente zona.'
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
    { type: 'coming', title: L('ん · っ · 长音规则', 'ん, っ and long vowels', 'ん, っ y vocales largas') },
    { type: 'coming', title: L('🏁 假名大检查', '🏁 Kana checkpoint', '🏁 Control de kana') },
    { type: 'coming', title: L('第一批词：人与物', 'First words: people and things', 'Primeras palabras: personas y cosas') },
    { type: 'coming', title: L('人称代词总表', 'The pronoun table', 'La tabla de pronombres') },
    { type: 'coming', title: L('骨架 1：A は B です（拆解 · 替换 · 代词）', 'Skeleton 1: A は B です (parts, swaps, pronouns)', 'Esqueleto 1: A は B です (partes, cambios, pronombres)') },
    { type: 'coming', title: L('骨架 1：否定 · 时态 · 扩句 · 考试', 'Skeleton 1: negatives, tenses, expansion, test', 'Esqueleto 1: negación, tiempos, ampliación, examen') },
    { type: 'coming', title: L('骨架 7：疑问 か 和回答（拆解 · 替换 · 代词）', 'Skeleton 7: questions with か and answers', 'Esqueleto 7: preguntas con か y respuestas') },
    { type: 'coming', title: L('骨架 7：时态 · 扩句 · 考试', 'Skeleton 7: tenses, expansion, test', 'Esqueleto 7: tiempos, ampliación, examen') },
    { type: 'coming', title: L('骨架 2：の（拆解 · 替换 · 代词）', 'Skeleton 2: の (parts, swaps, pronouns)', 'Esqueleto 2: の (partes, cambios, pronombres)') },
    { type: 'coming', title: L('骨架 2：时态 · 扩句 · 考试', 'Skeleton 2: tenses, expansion, test', 'Esqueleto 2: tiempos, ampliación, examen') },
    { type: 'coming', title: L('🏁 检查站：名词句', '🏁 Checkpoint: noun sentences', '🏁 Control: frases nominales') },
    { type: 'coming', title: L('自我介绍：さん · ね · で', 'Introducing yourself: さん, ね, で', 'Presentarse: さん, ね, で') },
    { type: 'coming', title: L('骨架 8：形容词过去（拆解 · 替换 · 代词）', 'Skeleton 8: adjectives in the past', 'Esqueleto 8: adjetivos en pasado') },
    { type: 'coming', title: L('骨架 8：时态 · 扩句 · 考试', 'Skeleton 8: tenses, expansion, test', 'Esqueleto 8: tiempos, ampliación, examen') },
    { type: 'coming', title: L('🏆 棋盘①毕业考试', '🏆 Board 1 final test', '🏆 Examen final del tablero 1') },
  ]
};
