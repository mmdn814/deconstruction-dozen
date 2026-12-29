// 日语棋盘①「30 天读懂日语」：每格一课，按「讲 → 练 → 复习 → 考试」走，考试答对 80% 才能前进，
// 考不过退回上一格（复习版）。文字按学习者母语写：{ zh, en, es }（日语母语者不学日语）。
//
// 格子类型：
//   intro      认识日语（讲解 + 概念题）
//   kana       学新假名（kana 是本课新学的假名：字符串，或数组——拗音两个字算一个）
//   checkpoint 检查站：考到目前为止学过的全部假名；scope: 'skeleton' 时考前面的骨架课
//   vocab / lesson  按目标讲和考：groups 里的词出听音 / 看词题，quiz 里的题出概念题
//   skeleton   骨架课（skeletons.js）：A = 拆解 + 换词造句 + 代词，B = 时态 + 扩句；都要先换词造对 5 句
//   final      毕业考试
//
// 骨架课的过关规则：换词造句至少 5 个不同的正确句子；人称代词有专课（第 19 格），
// 每个骨架课里也要练代词换位。

const L = (zh, en, es) => ({ zh, en, es });

export const SKELETON_RULES = { minSubstitutions: 5 };

import { buildPart1, PART1_ZONES, OLD_TO_NEW } from './ja1Part1.js';
import { JA_HIDDEN } from './jaHidden.js';
import { buildPart2 } from './ja2Part2.js';

export const JA_BOARD_1 = {
  id: 'ja-1',
  lang: 'ja',
  // v2：一格之内题目不重复、由易到难（见 board.js 的 freshQuestions）
  v2: true,
  title: L('日语：五十音 + 12 个骨架句 + 主题词', 'Japanese: kana, the 12 skeletons and theme words', 'Japonés: kana, los 12 esqueletos y vocabulario por temas'),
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
    {
      type: 'kana',
      kana: ['が', 'ぎ', 'ぐ', 'げ', 'ご', 'ざ', 'じ', 'ず', 'ぜ', 'ぞ', 'だ', 'ぢ', 'づ', 'で', 'ど', 'ば', 'び', 'ぶ', 'べ', 'ぼ', 'ぱ', 'ぴ', 'ぷ', 'ぺ', 'ぽ'],
      title: L('浊音 · 半浊音', 'Voiced sounds: ゛ and ゜', 'Sonidos sonoros: ゛ y ゜'),
      cards: [
        {
          title: L('两个小点、一个小圈', 'Two dots and a small circle', 'Dos puntos y un circulito'),
          body: L(
            '在假名右上角加两个小点「゛」，清音就变成浊音：か行 k → が行 g，さ行 s → ざ行 z，た行 t → だ行 d，は行 h → ば行 b。加一个小圈「゜」只有 は行 能用：h → ぱ行 p。片假名的加法完全一样（カ → ガ，ハ → パ）。注意：ぢ 和 じ、づ 和 ず 读音一样，ぢ、づ 很少用，打字时分别输入 di、du。',
            'Add two small dots「゛」to the top right of a kana and it becomes voiced: か-row k → が-row g, さ s → ざ z, た t → だ d, は h → ば b. A small circle「゜」only goes on the は row: h → ぱ-row p. Katakana works the same way (カ → ガ, ハ → パ). Note: ぢ sounds like じ and づ like ず; ぢ and づ are rare, and you type them as di and du.',
            'Si añades dos puntitos「゛」arriba a la derecha, el kana se vuelve sonoro: fila か k → が g, さ s → ざ z, た t → だ d, は h → ば b. Un circulito「゜」solo va en la fila は: h → ぱ p. El katakana funciona igual (カ → ガ, ハ → パ). Ojo: ぢ suena como じ y づ como ず; ぢ y づ son raros y se teclean di y du.'
          )
        }
      ]
    },
    {
      type: 'kana',
      kana: ['きゃ', 'きゅ', 'きょ', 'しゃ', 'しゅ', 'しょ', 'ちゃ', 'ちゅ', 'ちょ', 'にゃ', 'にゅ', 'にょ', 'ひゃ', 'ひゅ', 'ひょ', 'みゃ', 'みゅ', 'みょ', 'りゃ', 'りゅ', 'りょ', 'ぎゃ', 'ぎゅ', 'ぎょ', 'じゃ', 'じゅ', 'じょ', 'びゃ', 'びゅ', 'びょ', 'ぴゃ', 'ぴゅ', 'ぴょ'],
      title: L('拗音：小ゃ ゅ ょ', 'Combined sounds: small ゃ ゅ ょ', 'Sonidos combinados: ゃ ゅ ょ pequeñas'),
      cards: [
        {
          title: L('两个字，一拍', 'Two letters, one beat', 'Dos letras, un tiempo'),
          body: L(
            'い段的假名（き し ち に ひ み り ぎ じ び ぴ）后面跟一个写得小小的 ゃ ゅ ょ，两个字合成一个音、只占一拍：き + ゃ = きゃ（kya）。一定要写小：きや 是两拍（ki-ya），きゃ 是一拍。片假名一样：キャ、シュ、チョ。一共 33 个，这一格全部练到。',
            'A kana from the i-column (き し ち に ひ み り ぎ じ び ぴ) followed by a small ゃ ゅ ょ makes one sound and takes one beat: き + ゃ = きゃ (kya). Write it small: きや is two beats (ki-ya), きゃ is one. Katakana is the same: キャ, シュ, チョ. There are 33 in all, and this square practises every one.',
            'Un kana de la columna i (き し ち に ひ み り ぎ じ び ぴ) seguido de ゃ ゅ ょ pequeñas forma un solo sonido y ocupa un tiempo: き + ゃ = きゃ (kya). Escríbela pequeña: きや son dos tiempos (ki-ya), きゃ es uno. En katakana igual: キャ, シュ, チョ. Son 33 en total y en esta casilla se practican todas.'
          )
        }
      ]
    },
    {
      type: 'lesson',
      chars: 'っー',
      title: L('ん · っ · 长音：拍子要数准', 'ん, っ and long vowels: count the beats', 'ん, っ y vocales largas: cuenta los tiempos'),
      objectives: [
        { id: 'sokuon', text: L('听出小っ：停一拍再发后面的音', 'Hear the small っ: a one-beat pause before the next sound', 'Oír la っ pequeña: una pausa de un tiempo') },
        { id: 'long', text: L('听出长音：元音拉长一拍（片假名写 ー）', 'Hear long vowels: the vowel lasts one more beat (ー in katakana)', 'Oír las vocales largas: la vocal dura un tiempo más (ー en katakana)') },
        { id: 'rules', text: L('说出 ん、っ、ー 各占几拍，以及打字时怎么输入', 'Say how many beats ん, っ and ー take, and how to type them', 'Decir cuántos tiempos ocupan ん, っ y ー, y cómo se teclean') }
      ],
      cards: [
        {
          obj: 'sokuon',
          title: L('小っ：停一拍', 'Small っ: pause for one beat', 'っ pequeña: pausa de un tiempo'),
          body: L(
            '小小的 っ 不发音，但要停一拍，然后用力发后面的辅音：きて（ki-te，2 拍）和 きって（ki-t-te，3 拍）意思完全不同（来 / 邮票）。打字时把后面的辅音打两遍：kitte。',
            'The small っ has no sound of its own, but you pause for one beat and then hit the next consonant: きて (ki-te, 2 beats) and きって (ki-t-te, 3 beats) are different words. To type it, double the next consonant: kitte.',
            'La っ pequeña no suena, pero haces una pausa de un tiempo y luego marcas la consonante siguiente: きて (ki-te, 2 tiempos) y きって (ki-t-te, 3 tiempos) son palabras distintas. Para teclearla, duplica la consonante siguiente: kitte.'
          ),
          examples: [
            { word: 'きって', gloss: L('邮票（3 拍）', 'stamp (3 beats)', 'sello (3 tiempos)') },
            { word: 'がっこう', gloss: L('学校（4 拍）', 'school (4 beats)', 'escuela (4 tiempos)') }
          ]
        },
        {
          obj: 'long',
          title: L('长音：拉长一拍', 'Long vowels: one more beat', 'Vocales largas: un tiempo más'),
          body: L(
            '元音拉长也算一拍。平假名用 あ い う え お 来写长音（おばあさん、がっこう 里的 う），片假名用一条横线 ー（コーヒー、ケーキ）。少了这一拍，意思就变：ビール（啤酒）和 ビル（大楼），おばあさん（奶奶）和 おばさん（阿姨）。打字时 ー 用减号键「-」。',
            'A stretched vowel counts as a beat too. Hiragana writes it with あ い う え お (the う in がっこう), katakana with a bar ー (コーヒー, ケーキ). Drop the beat and the word changes: ビール (beer) vs ビル (building), おばあさん (grandmother) vs おばさん (aunt). Type ー with the minus key「-」.',
            'Alargar una vocal también cuenta como un tiempo. En hiragana se escribe con あ い う え お (la う de がっこう), en katakana con una raya ー (コーヒー, ケーキ). Si quitas el tiempo, cambia la palabra: ビール (cerveza) y ビル (edificio), おばあさん (abuela) y おばさん (tía). La ー se teclea con la tecla de guion「-」.'
          ),
          examples: [
            { word: 'ビール', gloss: L('啤酒（3 拍）', 'beer (3 beats)', 'cerveza (3 tiempos)') },
            { word: 'ビル', gloss: L('大楼（2 拍）', 'building (2 beats)', 'edificio (2 tiempos)') }
          ]
        },
        {
          obj: 'rules',
          title: L('ん 也是完整的一拍', 'ん is a full beat too', 'ん también es un tiempo completo'),
          body: L(
            'ん 不能单独开头，但它自己占完整的一拍：みかん 是 mi-ka-n 三拍。打字时 ん 输入 nn（后面是辅音时一个 n 也行）。总结：ん、っ、ー 和普通假名一样，各占一拍。',
            'ん never starts a word, but it takes a full beat on its own: みかん is mi-ka-n, three beats. Type ん as nn (a single n works before a consonant). In short: ん, っ and ー each take one beat, like any other kana.',
            'ん nunca empieza una palabra, pero ocupa un tiempo completo: みかん es mi-ka-n, tres tiempos. Se teclea nn (basta una n antes de consonante). En resumen: ん, っ y ー ocupan un tiempo cada uno, como cualquier kana.'
          ),
          examples: [{ word: 'みかん', gloss: L('橘子（3 拍）', 'mandarin orange (3 beats)', 'mandarina (3 tiempos)') }]
        }
      ],
      groups: {
        sokuon: [
          { w: 'きって', gloss: L('邮票', 'stamp', 'sello'), alts: ['きて'] },
          { w: 'がっこう', gloss: L('学校', 'school', 'escuela'), alts: ['がこう'] },
          { w: 'ざっし', gloss: L('杂志', 'magazine', 'revista'), alts: ['ざし'] },
          { w: 'ちょっと', gloss: L('一点儿', 'a little', 'un poco'), alts: ['ちょと'] },
          { w: 'もっと', gloss: L('更', 'more', 'más'), alts: ['もと'] },
          { w: 'きっぷ', gloss: L('车票', 'ticket', 'billete'), alts: ['きぷ'] }
        ],
        long: [
          { w: 'コーヒー', gloss: L('咖啡', 'coffee', 'café'), alts: ['コヒー', 'コーヒ'] },
          { w: 'ビール', gloss: L('啤酒', 'beer', 'cerveza'), alts: ['ビル'] },
          { w: 'ビル', gloss: L('大楼', 'building', 'edificio'), alts: ['ビール'] },
          { w: 'おばあさん', gloss: L('奶奶', 'grandmother', 'abuela'), alts: ['おばさん'] },
          { w: 'おばさん', gloss: L('阿姨', 'aunt', 'tía'), alts: ['おばあさん'] },
          { w: 'おじいさん', gloss: L('爷爷', 'grandfather', 'abuelo'), alts: ['おじさん'] },
          { w: 'ケーキ', gloss: L('蛋糕', 'cake', 'pastel'), alts: ['ケキ'] },
          { w: 'スーパー', gloss: L('超市', 'supermarket', 'supermercado'), alts: ['スパー'] }
        ]
      },
      quiz: [
        { obj: 'rules', q: L('小っ 占几拍？', 'How many beats does the small っ take?', '¿Cuántos tiempos ocupa la っ pequeña?'), options: [L('不占', 'none', 'ninguno'), L('一拍', 'one', 'uno'), L('两拍', 'two', 'dos')], answer: 1 },
        { obj: 'rules', q: L('「きって」打字时怎么输入？', 'How do you type きって?', '¿Cómo se teclea きって?'), options: ['kitte', 'kite', 'kiltute'], answer: 'kitte' },
        { obj: 'rules', q: L('片假名的长音用什么符号？', 'Which mark shows a long vowel in katakana?', '¿Qué signo marca la vocal larga en katakana?'), options: ['ー', 'っ', '゛'], answer: 'ー' },
        { obj: 'rules', q: L('「みかん」有几拍？', 'How many beats does みかん have?', '¿Cuántos tiempos tiene みかん?'), options: ['2', '3', '4'], answer: '3' },
        { obj: 'rules', q: L('ん 打字时一般输入什么？', 'How do you usually type ん?', '¿Cómo se teclea normalmente ん?'), options: ['nn', 'm', 'nu'], answer: 'nn' },
        { obj: 'rules', q: L('「がっこう」有几拍？', 'How many beats does がっこう have?', '¿Cuántos tiempos tiene がっこう?'), options: ['3', '4', '5'], answer: '4' },
        { obj: 'rules', q: L('「ちょっと」有几拍？', 'How many beats does ちょっと have?', '¿Cuántos tiempos tiene ちょっと?'), options: ['2', '3', '4'], answer: '3' },
        { obj: 'rules', q: L('「コーヒー」有几拍？', 'How many beats does コーヒー have?', '¿Cuántos tiempos tiene コーヒー?'), options: ['2', '3', '4'], answer: '4' },
        { obj: 'rules', q: L('「きって」和「きて」意思一样吗？', 'Do きって and きて mean the same?', '¿きって y きて significan lo mismo?'), options: [L('不一样，多一拍意思就变', 'no, one extra beat changes the word', 'no, un tiempo más cambia la palabra'), L('一样', 'yes', 'sí')], answer: 0 },
        { obj: 'rules', q: L('「スーパー」里的「ー」表示什么？', 'What does ー in スーパー mean?', '¿Qué indica ー en スーパー?'), options: [L('前一个音拉长一拍', 'the sound before lasts one more beat', 'el sonido anterior dura un tiempo más'), L('停顿一下', 'a short pause', 'una pausa'), L('鼻音', 'a nasal sound', 'un sonido nasal')], answer: 0 },
        { obj: 'rules', q: L('「ん」会出现在词的开头吗？', 'Can ん start a word?', '¿Puede ん empezar una palabra?'), options: [L('几乎不会', 'almost never', 'casi nunca'), L('经常', 'often', 'a menudo')], answer: 0 }
      ],
      perObjective: 3
    },
    {
      type: 'checkpoint',
      title: L('🏁 假名大检查', '🏁 Kana checkpoint', '🏁 Control de kana'),
      cards: [
        {
          title: L('全部假名大检查', 'All the kana so far', 'Todos los kana hasta ahora'),
          body: L(
            '考到目前为止学过的全部假名：清音、浊音、半浊音和拗音，平假名和片假名都考，再加上学过的单词。答对 80% 才能进入下一区。',
            'A test of every kana so far: basic, voiced and combined sounds, in hiragana and katakana, plus the words you learned. 80% to enter the next zone.',
            'Un examen de todos los kana hasta ahora: básicos, sonoros y combinados, en hiragana y katakana, más las palabras aprendidas. 80 % para pasar a la siguiente zona.'
          )
        }
      ],
      quizSize: 15
    },
    {
      type: 'lesson',
      title: L('第一批词：人与物', 'First words: people and things', 'Primeras palabras: personas y cosas'),
      objectives: [
        { id: 'people', text: L('听懂、读懂 8 个表示人和身份的词', 'Hear and read 8 words for people and jobs', 'Oír y leer 8 palabras de personas y profesiones') },
        { id: 'things', text: L('听懂、读懂 6 个身边的东西', 'Hear and read 6 everyday things', 'Oír y leer 6 objetos cotidianos') },
        { id: 'kosoa', text: L('分清 これ、それ、あれ、どれ（这、那、那边、哪个）', 'Tell これ, それ, あれ and どれ apart (this, that, that over there, which)', 'Distinguir これ, それ, あれ y どれ (esto, eso, aquello, cuál)') }
      ],
      cards: [
        {
          obj: 'people',
          title: L('人和身份', 'People and jobs', 'Personas y profesiones'),
          body: L(
            '汉字上方的小字是读音（振假名）。人 读 ひと，加在国名后面读 じん：日本人（にほんじん）、中国人（ちゅうごくじん）。点每个词听一听。',
            'The small kana above a kanji is its reading (furigana). 人 is read ひと on its own and じん after a country: 日本人 (にほんじん), 中国人 (ちゅうごくじん). Tap each word to hear it.',
            'Los kana pequeños sobre un kanji son su lectura (furigana). 人 se lee ひと solo y じん después de un país: 日本人 (にほんじん), 中国人 (ちゅうごくじん). Toca cada palabra para oírla.'
          )
        },
        {
          obj: 'things',
          title: L('身边的东西', 'Everyday things', 'Objetos cotidianos'),
          body: L(
            'かばん、ペン 没有常用汉字，直接用假名写；本、傘、車、時計 平时写汉字，上方标读音。',
            'かばん and ペン are written in kana; 本, 傘, 車 and 時計 are usually written in kanji, with the reading above.',
            'かばん y ペン se escriben en kana; 本, 傘, 車 y 時計 se suelen escribir en kanji, con la lectura encima.'
          )
        },
        {
          obj: 'kosoa',
          title: L('こ · そ · あ · ど', 'ko · so · a · do', 'ko · so · a · do'),
          body: L(
            'これ = 离我近的东西（这个），それ = 离你近的（那个），あれ = 离我们俩都远的（那边那个），どれ = 哪一个。こ そ あ ど 这一套以后会反复出现：この、その、あの、どの 后面要接名词。',
            'これ = something near me (this), それ = near you (that), あれ = far from both of us (that over there), どれ = which one. You will meet ko-so-a-do again and again: この, その, あの, どの go before a noun.',
            'これ = algo cerca de mí (esto), それ = cerca de ti (eso), あれ = lejos de los dos (aquello), どれ = cuál. Verás ko-so-a-do muchas veces: この, その, あの, どの van delante de un sustantivo.'
          )
        }
      ],
      groups: {
        people: [
          { w: '学生', kana: 'がくせい', gloss: L('学生', 'student', 'estudiante') },
          { w: '先生', kana: 'せんせい', gloss: L('老师', 'teacher', 'profesor') },
          { w: '会社員', kana: 'かいしゃいん', gloss: L('公司职员', 'office worker', 'empleado de empresa') },
          { w: '医者', kana: 'いしゃ', gloss: L('医生', 'doctor', 'médico') },
          { w: '日本人', kana: 'にほんじん', gloss: L('日本人', 'Japanese person', 'japonés') },
          { w: '中国人', kana: 'ちゅうごくじん', gloss: L('中国人', 'Chinese person', 'chino') },
          { w: '友達', kana: 'ともだち', gloss: L('朋友', 'friend', 'amigo') },
          { w: '人', kana: 'ひと', gloss: L('人', 'person', 'persona') },
          { w: '留学生', kana: 'りゅうがくせい', gloss: L('留学生', 'international student', 'estudiante extranjero') },
          { w: '店員', kana: 'てんいん', gloss: L('店员', 'shop clerk', 'dependiente') },
          { w: '看護師', kana: 'かんごし', gloss: L('护士', 'nurse', 'enfermero') },
          { w: '母', kana: 'はは', gloss: L('（我的）妈妈', '(my) mother', '(mi) madre') },
          { w: '父', kana: 'ちち', gloss: L('（我的）爸爸', '(my) father', '(mi) padre') }
        ],
        things: [
          { w: '本', kana: 'ほん', gloss: L('书', 'book', 'libro') },
          { w: 'かばん', gloss: L('包', 'bag', 'bolso') },
          { w: 'ペン', gloss: L('笔', 'pen', 'bolígrafo') },
          { w: '傘', kana: 'かさ', gloss: L('伞', 'umbrella', 'paraguas') },
          { w: '車', kana: 'くるま', gloss: L('车', 'car', 'coche') },
          { w: '時計', kana: 'とけい', gloss: L('表', 'watch', 'reloj') },
          { w: 'スマホ', gloss: L('智能手机', 'smartphone', 'móvil') },
          { w: '財布', kana: 'さいふ', gloss: L('钱包', 'wallet', 'cartera') },
          { w: '鍵', kana: 'かぎ', gloss: L('钥匙', 'key', 'llave') },
          { w: '切符', kana: 'きっぷ', gloss: L('车票', 'ticket', 'billete') },
          { w: 'パソコン', gloss: L('电脑', 'computer', 'ordenador') }
        ],
        kosoa: [
          { w: 'これ', gloss: L('这个（离我近）', 'this (near me)', 'esto (cerca de mí)') },
          { w: 'それ', gloss: L('那个（离你近）', 'that (near you)', 'eso (cerca de ti)') },
          { w: 'あれ', gloss: L('那边那个（都远）', 'that over there', 'aquello (lejos)') },
          { w: 'どれ', gloss: L('哪一个', 'which one', 'cuál') }
        ]
      },
      perObjective: 3
    },
    {
      type: 'lesson',
      title: L('人称代词总表', 'The pronoun table', 'La tabla de pronombres'),
      objectives: [
        { id: 'single', text: L('认出 私、あなた、彼、彼女（我、你、他、她）', 'Recognise 私, あなた, 彼 and 彼女 (I, you, he, she)', 'Reconocer 私, あなた, 彼 y 彼女 (yo, tú, él, ella)') },
        { id: 'plural', text: L('认出 私たち、彼ら（我们、他们），知道复数怎么加', 'Recognise 私たち and 彼ら (we, they) and how plurals are made', 'Reconocer 私たち y 彼ら (nosotros, ellos) y cómo se forma el plural') },
        { id: 'use', text: L('知道日语代词的用法：不变形，靠助词表示角色', 'Know how Japanese pronouns work: they never change form; particles show the role', 'Saber cómo funcionan los pronombres japoneses: no cambian de forma; las partículas marcan la función') }
      ],
      cards: [
        {
          obj: 'single',
          title: L('单数：我 · 你 · 他 · 她', 'Singular: I, you, he, she', 'Singular: yo, tú, él, ella'),
          body: L(
            '私（わたし）我，あなた 你，彼（かれ）他，彼女（かのじょ）她。日语里很少直接叫别人「あなた」，知道名字时一般说「名字 + さん」（第 27 格会学）。',
            '私 (わたし) I, あなた you, 彼 (かれ) he, 彼女 (かのじょ) she. Japanese people rarely say あなた to someone whose name they know; they use the name + さん (square 27).',
            '私 (わたし) yo, あなた tú, 彼 (かれ) él, 彼女 (かのじょ) ella. Los japoneses casi no dicen あなた a alguien cuyo nombre saben; usan el nombre + さん (casilla 27).'
          )
        },
        {
          obj: 'plural',
          title: L('复数：加 たち 或 ら', 'Plural: add たち or ら', 'Plural: añade たち o ら'),
          body: L(
            '私 + たち = 私たち（我们），彼 + ら = 彼ら（他们）。名词一般不分单复数：学生 可以是一个学生，也可以是几个学生。',
            '私 + たち = 私たち (we), 彼 + ら = 彼ら (they). Nouns usually have no plural: 学生 can be one student or several.',
            '私 + たち = 私たち (nosotros), 彼 + ら = 彼ら (ellos). Los sustantivos no suelen tener plural: 学生 puede ser un estudiante o varios.'
          )
        },
        {
          obj: 'use',
          title: L('代词不变形，助词说了算', 'Pronouns never change; particles decide', 'Los pronombres no cambian; deciden las partículas'),
          body: L(
            '中文和日语一样，「他」不变形；英语 he / him、西语 él / lo 要变。日语里靠后面的助词说明角色：彼は（他，主题）、彼に（给他）、彼の（他的）。',
            'Unlike English he / him or Spanish él / lo, a Japanese pronoun never changes. The particle after it gives the role: 彼は (he, topic), 彼に (to him), 彼の (his).',
            'A diferencia de he / him en inglés o él / lo en español, el pronombre japonés no cambia. La partícula que sigue indica la función: 彼は (él, tema), 彼に (a él), 彼の (de él).'
          )
        }
      ],
      groups: {
        single: [
          { w: '私', kana: 'わたし', gloss: L('我', 'I', 'yo') },
          { w: 'あなた', gloss: L('你', 'you', 'tú') },
          { w: '彼', kana: 'かれ', gloss: L('他', 'he', 'él') },
          { w: '彼女', kana: 'かのじょ', gloss: L('她', 'she', 'ella') }
        ],
        plural: [
          { w: '私たち', kana: 'わたしたち', gloss: L('我们', 'we', 'nosotros') },
          { w: '彼ら', kana: 'かれら', gloss: L('他们', 'they', 'ellos') }
        ]
      },
      quiz: [
        { obj: 'use', q: L('「彼に」是什么意思？', 'What does 彼に mean?', '¿Qué significa 彼に?'), options: [L('给他', 'to him', 'a él'), L('他的', 'his', 'de él'), L('他（主题）', 'he (topic)', 'él (tema)')], answer: 0 },
        { obj: 'use', q: L('「彼の」是什么意思？', 'What does 彼の mean?', '¿Qué significa 彼の?'), options: [L('他的', 'his', 'de él'), L('给他', 'to him', 'a él'), L('他们', 'they', 'ellos')], answer: 0 },
        { obj: 'use', q: L('日语代词用在不同位置时会变形吗？', 'Does a Japanese pronoun change form in different positions?', '¿Cambia de forma un pronombre japonés según su posición?'), options: [L('不变，靠助词', 'no, particles show the role', 'no, lo indican las partículas'), L('会变，像 he / him', 'yes, like he / him', 'sí, como él / lo')], answer: 0 },
        { obj: 'use', q: L('知道对方名字时，一般怎么称呼？', 'How do you usually address someone whose name you know?', '¿Cómo te diriges normalmente a alguien cuyo nombre sabes?'), options: [L('名字 + さん', 'name + さん', 'nombre + さん'), L('あなた', 'あなた', 'あなた'), L('彼', '彼', '彼')], answer: 0 },
        { obj: 'plural', q: L('「我们」怎么说？', 'How do you say "we"?', '¿Cómo se dice «nosotros»?'), options: ['私たち', '私ら', 'あなたたち'], answer: '私たち' },
        { obj: 'plural', q: L('「学生」可以指几个人？', 'How many people can 学生 mean?', '¿A cuántas personas puede referirse 学生?'), options: [L('一个或几个都行', 'one or several', 'uno o varios'), L('只能一个', 'only one', 'solo uno')], answer: 0 },
        { obj: 'plural', q: L('「他们」怎么说？', 'How do you say "they"?', '¿Cómo se dice «ellos»?'), options: ['〔彼|かれ〕ら', '〔彼|かれ〕たち', '〔彼女|かのじょ〕'], answer: '〔彼|かれ〕ら' },
        { obj: 'plural', q: L('「学生たち」是什么意思？', 'What does 学生たち mean?', '¿Qué significa 学生たち?'), options: [L('学生们', 'students', 'estudiantes'), L('一个学生', 'one student', 'un estudiante'), L('学生的', "a student's", 'del estudiante')], answer: 0 },
        { obj: 'use', q: L('「〔彼女|かのじょ〕のかばん」是什么意思？', 'What does 彼女のかばん mean?', '¿Qué significa 彼女のかばん?'), options: [L('她的包', 'her bag', 'su bolso (de ella)'), L('给她包', 'give her a bag', 'darle un bolso'), L('她是包', 'she is a bag', 'ella es un bolso')], answer: 0 },
        { obj: 'use', q: L('「〔私|わたし〕に」是什么意思？', 'What does 私に mean?', '¿Qué significa 私に?'), options: [L('给我', 'to me', 'a mí'), L('我的', 'my', 'mi'), L('我（主题）', 'I (topic)', 'yo (tema)')], answer: 0 },
        { obj: 'use', q: L('跟老师说话时，一般用「あなた」叫老师吗？', 'When talking to a teacher, do you call them あなた?', 'Al hablar con un profesor, ¿le llamas あなた?'), options: [L('不用，叫「先生」或「名字 + さん」', 'no, use 先生 or name + さん', 'no, usa 先生 o nombre + さん'), L('用', 'yes', 'sí')], answer: 0 }
      ],
      perObjective: 3
    },
    {
      type: 'skeleton',
      skel: 's1',
      part: 'A',
      title: L('骨架 1：A は B です（拆解 · 替换 · 代词）', 'Skeleton 1: A は B です (parts, swaps, pronouns)', 'Esqueleto 1: A は B です (partes, cambios, pronombres)'),
      cards: [
        {
          obj: 'parts',
          title: L('拆开看：主题 + は + 表语 + です', 'Take it apart: topic + は + complement + です', 'Por partes: tema + は + atributo + です'),
          body: L(
            '「A は B です」= A 是 B。A 是主题（说谁），は 读 wa；B 是表语（是什么）；です 放在最后，相当于礼貌的「是」。日语没有 a / the，也不分单复数。',
            '"A は B です" = A is B. A is the topic (who we talk about) and は is read wa; B is the complement (what A is); です comes last and is a polite "is". Japanese has no a / the and no plural.',
            '«A は B です» = A es B. A es el tema (de quién hablamos) y は se lee wa; B es el atributo (qué es A); です va al final y es un «es» cortés. El japonés no tiene artículos ni plural.'
          ),
          blocksOf: [{ c: { A: 'watashi', B: 'gakusei' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('换代词：只换 A，句子其他部分不动', 'Swap the pronoun: change A, keep the rest', 'Cambia el pronombre: cambia A, lo demás igual'),
          body: L(
            '把 A 换成不同的人，は 和 です 都不用变：日语的 です 不像英语 am / is / are、西语 soy / es / somos 那样跟着人变。',
            'Put a different person in A; は and です stay the same. Unlike English am / is / are or Spanish soy / es / somos, です never changes with the person.',
            'Pon otra persona en A; は y です no cambian. A diferencia de am / is / are o soy / es / somos, です nunca cambia según la persona.'
          ),
          blocksOf: [
            { c: { A: 'kanojo', B: 'sensei' }, form: 'pos' },
            { c: { A: 'watashitachi', B: 'gakusei' }, form: 'pos' }
          ]
        },
        {
          obj: 'build',
          title: L('动手换词造句', 'Build sentences by swapping words', 'Construye frases cambiando palabras'),
          body: L(
            '下一步是换词造句：看意思，按顺序点积木拼出日语句子。至少造对 5 个不同的句子才能进入练习。',
            'Next you build sentences: read the meaning and tap the blocks in order to make the Japanese sentence. Build at least 5 different correct sentences to move on to practice.',
            'Ahora construyes frases: lee el significado y toca los bloques en orden para formar la frase en japonés. Construye al menos 5 frases correctas distintas para pasar a la práctica.'
          )
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 's1',
      part: 'B',
      title: L('骨架 1：否定 · 时态 · 扩句 · 考试', 'Skeleton 1: negatives, tenses, expansion, test', 'Esqueleto 1: negación, tiempos, ampliación, examen'),
      words: [
        { w: '大学', kana: 'だいがく', gloss: L('大学', 'university', 'universidad') },
        { w: '日本語', kana: 'にほんご', gloss: L('日语', 'Japanese (language)', 'japonés (idioma)') },
        { w: '今', kana: 'いま', gloss: L('现在', 'now', 'ahora') }
      ],
      cards: [
        {
          obj: 'forms',
          title: L('只换句尾：四种说法', 'Change only the ending: four forms', 'Solo cambia el final: cuatro formas'),
          body: L(
            'です（是）→ じゃありません（不是）→ でした（以前是）→ じゃありませんでした（以前不是）。主题和表语都不动，只换最后一块。',
            'です (is) → じゃありません (is not) → でした (was) → じゃありませんでした (was not). The topic and complement stay; only the last block changes.',
            'です (es) → じゃありません (no es) → でした (era) → じゃありませんでした (no era). El tema y el atributo no cambian; solo cambia el último bloque.'
          ),
          blocksOf: [
            { c: { A: 'kare', B: 'isha' }, form: 'neg' },
            { c: { A: 'kare', B: 'isha' }, form: 'past' },
            { c: { A: 'kare', B: 'isha' }, form: 'pastNeg' }
          ]
        },
        {
          obj: 'expand',
          title: L('扩句：修饰的词放在名词前面', 'Expand: modifiers go before the noun', 'Amplía: los modificadores van antes del sustantivo'),
          body: L(
            '想说「大学生」「日语老师」，就把 大学の、日本語の 放在名词前面。想说「也」，用 も 代替 は：私も学生です。',
            'For "university student" or "Japanese teacher", put 大学の or 日本語の before the noun. For "also", も replaces は: 私も学生です.',
            'Para «estudiante universitario» o «profesor de japonés», pon 大学の o 日本語の antes del sustantivo. Para «también», も sustituye a は: 私も学生です.'
          ),
          sentences: [
            { ja: '〔私|わたし〕は〔大学|だいがく〕の〔学生|がくせい〕です。', g: L('我是大学生。', 'I am a university student.', 'Soy estudiante universitario.') },
            { ja: '〔私|わたし〕も〔学生|がくせい〕です。', g: L('我也是学生。', 'I am a student too.', 'Yo también soy estudiante.') }
          ]
        },
        {
          obj: 'build',
          title: L('换词造句（带时态）', 'Build sentences (with tenses)', 'Construye frases (con tiempos)'),
          body: L(
            '这次的句子会用到否定和过去。至少造对 5 个不同的句子再进入练习。',
            'This time the sentences use the negative and the past. Build at least 5 different correct sentences before practice.',
            'Esta vez las frases usan la negación y el pasado. Construye al menos 5 frases correctas distintas antes de practicar.'
          )
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 's7',
      part: 'A',
      title: L('骨架 7：疑问 か 和回答（拆解 · 替换 · 代词）', 'Skeleton 7: questions with か and answers', 'Esqueleto 7: preguntas con か y respuestas'),
      cards: [
        {
          obj: 'parts',
          title: L('句尾加 か 就是问句', 'Add か at the end to ask', 'Añade か al final para preguntar'),
          body: L(
            '陈述句后面加 か，语序完全不变：彼は先生です → 彼は先生ですか？（他是老师吗？）。不像英语要把 is 提到前面。',
            'Add か to the end of a statement; the word order stays the same: 彼は先生です → 彼は先生ですか？ (Is he a teacher?). No need to move "is" to the front as in English.',
            'Añade か al final de la frase; el orden no cambia: 彼は先生です → 彼は先生ですか？ (¿Él es profesor?). No hay que mover el verbo como en inglés.'
          ),
          blocksOf: [{ c: { A: 'kare', B: 'sensei' }, form: 'q' }]
        },
        {
          obj: 'answer',
          title: L('回答：はい / いいえ，人称要换', 'Answering: はい / いいえ, and swap the person', 'Responder: はい / いいえ, y cambia la persona'),
          body: L(
            '是：はい、そうです。不是：いいえ、ちがいます。也可以说完整句。注意人称要换：问「あなたは学生ですか？」，答「はい、私は学生です」，不能说「あなたは」。',
            'Yes: はい、そうです. No: いいえ、ちがいます. You can also answer with a full sentence, but swap the person: to "あなたは学生ですか？" answer "はい、私は学生です", not "あなたは".',
            'Sí: はい、そうです. No: いいえ、ちがいます. También puedes responder con la frase completa, pero cambia la persona: a «あなたは学生ですか？» se responde «はい、私は学生です», no «あなたは».'
          ),
          sentences: [
            { ja: 'あなたは〔学生|がくせい〕ですか？', g: L('你是学生吗？', 'Are you a student?', '¿Eres estudiante?') },
            { ja: 'はい、〔私|わたし〕は〔学生|がくせい〕です。', g: L('是的，我是学生。', 'Yes, I am a student.', 'Sí, soy estudiante.') },
            { ja: 'いいえ、ちがいます。', g: L('不，不是。', 'No, I am not.', 'No, no lo soy.') }
          ]
        },
        {
          obj: 'pron',
          title: L('换代词来问', 'Ask about different people', 'Pregunta por distintas personas'),
          body: L(
            '问别人也是只换 A：彼女は医者ですか？ 彼らは学生ですか？',
            'To ask about someone else, change only A: 彼女は医者ですか？ 彼らは学生ですか？',
            'Para preguntar por otra persona, cambia solo A: 彼女は医者ですか？ 彼らは学生ですか？'
          ),
          blocksOf: [{ c: { A: 'karera', B: 'gakusei' }, form: 'q' }]
        },
        {
          obj: 'build',
          title: L('动手换词造问句', 'Build questions by swapping words', 'Construye preguntas cambiando palabras'),
          body: L('至少造对 5 个不同的问句再进入练习。', 'Build at least 5 different correct questions before practice.', 'Construye al menos 5 preguntas correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 's7',
      part: 'B',
      title: L('骨架 7：时态 · 扩句 · 考试', 'Skeleton 7: tenses, expansion, test', 'Esqueleto 7: tiempos, ampliación, examen'),
      cards: [
        {
          obj: 'forms',
          title: L('三种问法', 'Three ways to ask', 'Tres formas de preguntar'),
          body: L(
            'ですか（是……吗？）、でしたか（以前是……吗？）、じゃありませんか（不是……吗？）。问的方法都一样：句尾加 か。',
            'ですか (is…?), でしたか (was…?), じゃありませんか (isn\'t…?). It is always the same trick: add か at the end.',
            'ですか (¿es…?), でしたか (¿era…?), じゃありませんか (¿no es…?). Siempre igual: añade か al final.'
          ),
          blocksOf: [
            { c: { A: 'anata', B: 'kaishain' }, form: 'pastQ' },
            { c: { A: 'kanojo', B: 'nihonjin' }, form: 'negQ' }
          ]
        },
        {
          obj: 'expand',
          title: L('扩句：也 · 大学的 · 那个人', 'Expand: also, university, that person', 'Amplía: también, universidad, esa persona'),
          body: L(
            'あなたも学生ですか？（你也是学生吗？）あなたは大学の学生ですか？ あの人は先生ですか？（那个人是老师吗？）',
            'あなたも学生ですか？ (Are you a student too?) あなたは大学の学生ですか？ あの人は先生ですか？ (Is that person a teacher?)',
            'あなたも学生ですか？ (¿Tú también eres estudiante?) あなたは大学の学生ですか？ あの人は先生ですか？ (¿Esa persona es profesora?)'
          )
        },
        {
          obj: 'build',
          title: L('换词造问句（带时态）', 'Build questions (with tenses)', 'Construye preguntas (con tiempos)'),
          body: L('至少造对 5 个不同的问句再进入练习。', 'Build at least 5 different correct questions before practice.', 'Construye al menos 5 preguntas correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 's2',
      part: 'A',
      title: L('骨架 2：の（拆解 · 替换 · 代词）', 'Skeleton 2: の (parts, swaps, pronouns)', 'Esqueleto 2: の (partes, cambios, pronombres)'),
      cards: [
        {
          obj: 'parts',
          title: L('B の C = B 的 C', 'B の C = B\'s C', 'B の C = el C de B'),
          body: L(
            'の 把两个名词连起来，前面的修饰后面的，和中文「的」一样：私の本（我的书）。顺序和英语 my book 一样，和西语 el libro de mí 相反。',
            'の joins two nouns, and the first describes the second, like English \'s: 私の本 (my book). Spanish puts it the other way round: el libro de ...',
            'の une dos sustantivos y el primero describe al segundo: 私の本 (mi libro). El orden es al revés que en español «el libro de...»: primero el dueño, luego la cosa.'
          ),
          blocksOf: [{ c: { A: 'kore', B: 'watashi', C: 'hon' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('换主人：私の → 彼女の', 'Swap the owner: 私の → 彼女の', 'Cambia el dueño: 私の → 彼女の'),
          body: L(
            '代词后面加 の 就是「谁的」：私の 我的，あなたの 你的，彼の 他的，彼女の 她的。代词本身不变形（不像英语 I → my）。',
            'Add の to a pronoun to show the owner: 私の my, あなたの your, 彼の his, 彼女の her. The pronoun itself never changes (unlike English I → my).',
            'Añade の al pronombre para indicar el dueño: 私の mi, あなたの tu, 彼の su (de él), 彼女の su (de ella). El pronombre no cambia.'
          ),
          blocksOf: [
            { c: { A: 'sore', B: 'kanojo', C: 'kasa' }, form: 'pos' },
            { c: { A: 'are', B: 'sensei', C: 'kuruma' }, form: 'pos' }
          ]
        },
        {
          obj: 'build',
          title: L('动手换词造句', 'Build sentences by swapping words', 'Construye frases cambiando palabras'),
          body: L('至少造对 5 个不同的句子再进入练习。', 'Build at least 5 different correct sentences before practice.', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 's2',
      part: 'B',
      title: L('骨架 2：时态 · 扩句 · 考试', 'Skeleton 2: forms, expansion, test', 'Esqueleto 2: formas, ampliación, examen'),
      words: [{ w: 'だれ', gloss: L('谁', 'who', 'quién') }],
      cards: [
        {
          obj: 'forms',
          title: L('否定和疑问', 'Negative and question', 'Negación y pregunta'),
          body: L(
            '和骨架 1 一样只换句尾：これは私の本じゃありません（这不是我的书）、これは私の本ですか？（这是我的书吗？）。',
            'As in skeleton 1, only the ending changes: これは私の本じゃありません (This is not my book), これは私の本ですか？ (Is this my book?).',
            'Como en el esqueleto 1, solo cambia el final: これは私の本じゃありません (Esto no es mi libro), これは私の本ですか？ (¿Esto es mi libro?).'
          ),
          blocksOf: [{ c: { A: 'kore', B: 'watashi', C: 'hon' }, form: 'neg' }]
        },
        {
          obj: 'expand',
          title: L('扩句：也 · 日语的 · 谁的', 'Expand: also, Japanese, whose', 'Amplía: también, de japonés, de quién'),
          body: L(
            'これも私の本です（这也是我的书）。それは日本語の本です（那是日语书）。问「谁的」：これはだれの本ですか？',
            'これも私の本です (This is my book too). それは日本語の本です (That is a Japanese book). To ask "whose": これはだれの本ですか？',
            'これも私の本です (Esto también es mi libro). それは日本語の本です (Eso es un libro de japonés). Para preguntar «de quién»: これはだれの本ですか？'
          )
        },
        {
          obj: 'build',
          title: L('换词造句（否定 · 疑问）', 'Build sentences (negative, question)', 'Construye frases (negación, pregunta)'),
          body: L('至少造对 5 个不同的句子再进入练习。', 'Build at least 5 different correct sentences before practice.', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'checkpoint',
      scope: 'skeleton',
      from: 19,
      title: L('🏁 检查站：名词句', '🏁 Checkpoint: noun sentences', '🏁 Control: frases nominales'),
      cards: [
        {
          title: L('三个骨架一起考', 'All three skeletons', 'Los tres esqueletos'),
          body: L(
            '骨架 1（A は B です）、骨架 7（问句和回答）、骨架 2（の）混在一起考 15 题：拆解、造句、换代词、时态和扩句。答对 80% 才能继续。',
            '15 questions mixing skeleton 1 (A は B です), skeleton 7 (questions and answers) and skeleton 2 (の): parts, building, pronouns, forms and expansion. 80% to move on.',
            '15 preguntas que mezclan el esqueleto 1 (A は B です), el 7 (preguntas y respuestas) y el 2 (の): partes, construcción, pronombres, formas y ampliación. 80 % para seguir.'
          )
        }
      ],
      quizSize: 15
    },
    {
      type: 'lesson',
      title: L('自我介绍：さん · ね · で', 'Introducing yourself: さん, ね, で', 'Presentarse: さん, ね, で'),
      objectives: [
        { id: 'greet', text: L('会说 はじめまして 和 どうぞよろしくおねがいします', 'Say はじめまして and どうぞよろしくおねがいします', 'Decir はじめまして y どうぞよろしくおねがいします') },
        { id: 'san', text: L('知道 さん 加在别人名字后面，不能加在自己名字后面', 'Know that さん goes after other people\'s names, never your own', 'Saber que さん va detrás del nombre de otros, nunca del tuyo') },
        { id: 'ne', text: L('听懂句尾的 ね（……吧、……呢）', 'Understand ね at the end (…right? / isn\'t it?)', 'Entender ね al final (¿verdad?)') },
        { id: 'de', text: L('用 で 把两句名词句连起来', 'Join two noun sentences with で', 'Unir dos frases nominales con で') }
      ],
      cards: [
        {
          obj: 'greet',
          title: L('第一次见面', 'Meeting someone for the first time', 'Al conocer a alguien'),
          body: L(
            'はじめまして（初次见面）→ 私は〇〇です（我是〇〇）→ どうぞよろしくおねがいします（请多关照）。这三句是固定搭配，先整句记住。',
            'はじめまして (nice to meet you) → 私は〇〇です (I am …) → どうぞよろしくおねがいします (I look forward to knowing you). Learn these three as set phrases.',
            'はじめまして (encantado) → 私は〇〇です (soy …) → どうぞよろしくおねがいします (un placer conocerte). Apréndelas como frases hechas.'
          ),
          sentences: [
            { ja: 'はじめまして。', g: L('初次见面。', 'Nice to meet you.', 'Encantado.') },
            { ja: '〔私|わたし〕はリーです。〔中国人|ちゅうごくじん〕です。', g: L('我是小李。我是中国人。', 'I am Li. I am Chinese.', 'Soy Li. Soy chino.') },
            { ja: 'どうぞよろしくおねがいします。', g: L('请多关照。', 'I look forward to knowing you.', 'Un placer conocerte.') }
          ]
        },
        {
          obj: 'san',
          title: L('さん：别人的名字后面', 'さん: after other people\'s names', 'さん: detrás del nombre de otros'),
          body: L(
            '叫别人时在名字后面加 さん，相当于「先生 / 女士」，男女都能用：田中さん。说自己时绝对不加：私は田中です，不能说「私は田中さんです」。',
            'Add さん after someone else\'s name, like Mr. / Ms., for anyone: 田中さん. Never add it to your own name: 私は田中です, not 私は田中さんです.',
            'Añade さん detrás del nombre de otra persona, como «señor / señora», para cualquiera: 田中さん. Nunca con tu propio nombre: 私は田中です, no 私は田中さんです.'
          ),
          sentences: [{ ja: '〔田中|たなか〕さんは〔先生|せんせい〕です。', g: L('田中先生（女士）是老师。', 'Mr./Ms. Tanaka is a teacher.', 'El señor / la señora Tanaka es profesor(a).') }]
        },
        {
          obj: 'ne',
          title: L('ね：找对方认同', 'ね: asking the other person to agree', 'ね: buscar que el otro esté de acuerdo'),
          body: L(
            '句尾加 ね，语气变软，有「……吧、……呢」的意思，希望对方同意：リーさんは中国人ですね（小李是中国人吧）。',
            'ね at the end softens the sentence and asks for agreement, like "…, right?": リーさんは中国人ですね (Li, you are Chinese, right?).',
            'ね al final suaviza la frase y busca acuerdo, como «…, ¿verdad?»: リーさんは中国人ですね (Li, eres chino, ¿verdad?).'
          ),
          sentences: [{ ja: 'リーさんは〔中国人|ちゅうごくじん〕ですね。', g: L('小李是中国人吧。', 'Li, you are Chinese, right?', 'Li, eres chino, ¿verdad?') }]
        },
        {
          obj: 'de',
          title: L('で：连接两句', 'で: joining two sentences', 'で: unir dos frases'),
          body: L(
            '两句名词句可以用 で 连起来，前一句的 です 换成 で：私は学生です。中国人です。→ 私は学生で、中国人です（我是学生，是中国人）。',
            'Join two noun sentences with で: the first です becomes で. 私は学生です。中国人です。→ 私は学生で、中国人です (I am a student and I am Chinese).',
            'Une dos frases nominales con で: el primer です se convierte en で. 私は学生です。中国人です。→ 私は学生で、中国人です (Soy estudiante y soy chino).'
          ),
          sentences: [{ ja: '〔私|わたし〕は〔学生|がくせい〕で、〔中国人|ちゅうごくじん〕です。', g: L('我是学生，是中国人。', 'I am a student and I am Chinese.', 'Soy estudiante y soy chino.') }]
        }
      ],
      quiz: [
        { obj: 'greet', q: L('第一次见面先说什么？', 'What do you say first when you meet someone?', '¿Qué dices primero al conocer a alguien?'), options: ['はじめまして', 'さようなら', 'すみません'], answer: 'はじめまして' },
        { obj: 'greet', q: L('自我介绍最后一般说什么？', 'What do you usually say at the end of an introduction?', '¿Qué se suele decir al final de una presentación?'), options: ['どうぞよろしくおねがいします', 'いただきます', 'おやすみなさい'], answer: 'どうぞよろしくおねがいします' },
        { obj: 'greet', q: L('「はじめまして」是什么意思？', 'What does はじめまして mean?', '¿Qué significa はじめまして?'), options: [L('初次见面', 'nice to meet you', 'encantado'), L('谢谢', 'thank you', 'gracias'), L('再见', 'goodbye', 'adiós')], answer: 0 },
        { obj: 'san', q: L('自我介绍时，哪一句是对的？', 'Which is correct when introducing yourself?', '¿Cuál es correcta al presentarte?'), options: ['〔私|わたし〕は〔田中|たなか〕です。', '〔私|わたし〕は〔田中|たなか〕さんです。'], answer: 0 },
        { obj: 'san', q: L('さん 可以用在谁身上？', 'Who can you use さん for?', '¿Con quién puedes usar さん?'), options: [L('别人，男女都行', 'other people, men or women', 'otras personas, hombres o mujeres'), L('只有男性', 'men only', 'solo hombres'), L('自己', 'yourself', 'contigo mismo')], answer: 0 },
        { obj: 'san', q: L('叫老师田中，怎么说？', 'How do you refer to your teacher Tanaka?', '¿Cómo te refieres a tu profesor Tanaka?'), options: ['〔田中|たなか〕さん', '〔田中|たなか〕', 'あなた'], answer: 0 },
        { obj: 'ne', q: L('「リーさんは中国人ですね」的 ね 表示什么？', 'What does ね add in リーさんは中国人ですね?', '¿Qué añade ね en リーさんは中国人ですね?'), options: [L('希望对方认同（……吧）', 'asks for agreement (…, right?)', 'busca acuerdo (¿verdad?)'), L('否定', 'negative', 'negación'), L('过去', 'past', 'pasado')], answer: 0 },
        { obj: 'ne', q: L('ね 放在句子的哪里？', 'Where does ね go?', '¿Dónde va ね?'), options: [L('句尾', 'at the end', 'al final'), L('句首', 'at the start', 'al principio'), L('主题后面', 'after the topic', 'después del tema')], answer: 0 },
        { obj: 'de', q: L('「我是学生，是中国人」怎么说？', 'How do you say "I am a student and I am Chinese"?', '¿Cómo se dice «soy estudiante y soy chino»?'), options: ['〔私|わたし〕は〔学生|がくせい〕で、〔中国人|ちゅうごくじん〕です。', '〔私|わたし〕は〔学生|がくせい〕です、〔中国人|ちゅうごくじん〕で。', '〔私|わたし〕は〔学生|がくせい〕と〔中国人|ちゅうごくじん〕です。'], answer: 0 },
        { obj: 'de', q: L('用 で 连接时，前一句的哪个词变成 で？', 'When joining with で, which word in the first sentence becomes で?', 'Al unir con で, ¿qué palabra de la primera frase se convierte en で?'), options: ['です', 'は', 'か'], answer: 'です' },
        { obj: 'de', q: L('「我是公司职员，是日本人」怎么说？', 'How do you say "I am an office worker and Japanese"?', '¿Cómo se dice «soy empleado y japonés»?'), options: ['〔会社員|かいしゃいん〕で、〔日本人|にほんじん〕です。', '〔会社員|かいしゃいん〕です、〔日本人|にほんじん〕で。', '〔会社員|かいしゃいん〕と〔日本人|にほんじん〕です。'], answer: 0 },
        { obj: 'de', q: L('这里的 で 是什么作用？', 'What does で do here?', '¿Qué hace で aquí?'), options: [L('连接两句：是……，也是……', 'joins two sentences: …, and …', 'une dos frases: …, y …'), L('表示地点「在」', 'marks a place ("at")', 'indica lugar («en»)'), L('表示否定', 'makes it negative', 'niega')], answer: 0 },
        { obj: 'greet', q: L('「どうぞよろしくおねがいします」是什么意思？', 'What does どうぞよろしくおねがいします mean?', '¿Qué significa どうぞよろしくおねがいします?'), options: [L('请多关照', 'nice to meet you / please treat me well', 'encantado / cuento contigo'), L('没关系', "it's fine", 'no pasa nada'), L('我吃好了', "I've finished eating", 'ya he comido')], answer: 0 },
        { obj: 'greet', q: L('说自己的名字，哪一句对？', 'Which is right when saying your own name?', '¿Cuál es correcta al decir tu nombre?'), options: ['〔私|わたし〕はリーです。', '〔私|わたし〕はリーさんです。', 'リーは〔私|わたし〕です。'], answer: 0 },
        { obj: 'san', q: L('「〔田中|たなか〕さん」可以指谁？', 'Who can 田中さん refer to?', '¿A quién puede referirse 田中さん?'), options: [L('田中先生或田中女士', 'Mr. or Ms. Tanaka', 'el señor o la señora Tanaka'), L('只能是男的', 'only a man', 'solo un hombre'), L('田中自己说自己', 'Tanaka talking about himself', 'Tanaka hablando de sí mismo')], answer: 0 },
        { obj: 'san', q: L('叫别人的名字时，日语通常加什么？', 'What do you usually add to other people\'s names?', '¿Qué se suele añadir al nombre de otra persona?'), options: ['さん', 'ね', 'で'], answer: 'さん' },
        { obj: 'ne', q: L('「いい〔天気|てんき〕ですね」是什么意思？', 'What does いい天気ですね mean?', '¿Qué significa いい天気ですね?'), options: [L('天气真好啊', 'nice weather, isn\'t it', 'qué buen tiempo, ¿verdad?'), L('天气好吗？', 'is the weather good?', '¿hace buen tiempo?'), L('天气不好', 'the weather is bad', 'hace mal tiempo')], answer: 0 },
        { obj: 'ne', q: L('想确认「你是学生吧？」，句尾加什么？', 'To check "you are a student, right?", what goes at the end?', 'Para confirmar «eres estudiante, ¿verdad?», ¿qué va al final?'), options: ['ね', 'か', 'で'], answer: 'ね' }
      ],
      perObjective: 2
    },
    {
      type: 'skeleton',
      skel: 's8',
      part: 'A',
      title: L('骨架 8：形容词过去（拆解 · 替换 · 代词）', 'Skeleton 8: adjectives in the past', 'Esqueleto 8: adjetivos en pasado'),
      words: [
        { w: '天気', kana: 'てんき', gloss: L('天气', 'weather', 'tiempo, clima') },
        { w: '部屋', kana: 'へや', gloss: L('房间', 'room', 'habitación') },
        { w: '駅', kana: 'えき', gloss: L('车站', 'station', 'estación') },
        { w: '仕事', kana: 'しごと', gloss: L('工作', 'work', 'trabajo') },
        { w: 'ホテル', gloss: L('酒店', 'hotel', 'hotel') },
        { w: '旅行', kana: 'りょこう', gloss: L('旅行', 'trip', 'viaje') },
        { w: 'コーヒー', gloss: L('咖啡', 'coffee', 'café') },
        { w: '店', kana: 'みせ', gloss: L('店', 'shop', 'tienda') },
        { w: '忙しい', kana: 'いそがしい', gloss: L('忙的', 'busy', 'ocupado') },
        { w: '新しい', kana: 'あたらしい', gloss: L('新的', 'new', 'nuevo') },
        { w: '古い', kana: 'ふるい', gloss: L('旧的', 'old', 'viejo') },
        { w: '近い', kana: 'ちかい', gloss: L('近的', 'near', 'cercano') },
        { w: '遠い', kana: 'とおい', gloss: L('远的', 'far', 'lejano') },
        { w: '広い', kana: 'ひろい', gloss: L('宽敞的', 'spacious', 'amplio') },
        { w: '狭い', kana: 'せまい', gloss: L('狭小的', 'cramped', 'estrecho') },
        { w: '映画', kana: 'えいが', gloss: L('电影', 'movie', 'película') },
        { w: 'テスト', gloss: L('考试', 'test', 'examen') },
        { w: 'ラーメン', gloss: L('拉面', 'ramen', 'ramen') },
        { w: '赤い', kana: 'あかい', gloss: L('红的', 'red', 'rojo') },
        { w: '大きい', kana: 'おおきい', gloss: L('大的', 'big', 'grande') },
        { w: '安い', kana: 'やすい', gloss: L('便宜的', 'cheap', 'barato') },
        { w: '高い', kana: 'たかい', gloss: L('贵的', 'expensive', 'caro') },
        { w: 'おいしい', gloss: L('好吃的', 'delicious', 'rico') },
        { w: '寒い', kana: 'さむい', gloss: L('冷的', 'cold', 'frío') },
        { w: '暑い', kana: 'あつい', gloss: L('热的', 'hot', 'caluroso') },
        { w: '楽しい', kana: 'たのしい', gloss: L('开心、有意思', 'fun', 'divertido') },
        { w: '難しい', kana: 'むずかしい', gloss: L('难的', 'difficult', 'difícil') }
      ],
      cards: [
        {
          obj: 'parts',
          title: L('形容词自己变过去', 'The adjective itself goes into the past', 'El adjetivo mismo pasa al pasado'),
          body: L(
            'い形容词（结尾是 い 的形容词）要变过去时，去掉最后的 い 加 かった：赤い → 赤かった。です 不变，只表示礼貌。常见错误：赤いでした、赤いかった 都不对。',
            'For i-adjectives (ending in い), drop the final い and add かった to make the past: 赤い → 赤かった. です stays as it is, only for politeness. Common mistakes: 赤いでした and 赤いかった are both wrong.',
            'Para los adjetivos en い, quita la い final y añade かった para el pasado: 赤い → 赤かった. です no cambia; solo es cortesía. Errores comunes: 赤いでした y 赤いかった están mal.'
          ),
          blocksOf: [
            { c: { A: 'ringo', B: 'akai' }, form: 'pos' },
            { c: { A: 'ringo', B: 'akai' }, form: 'past' }
          ]
        },
        {
          obj: 'pron',
          title: L('换主题：これ · それ', 'Swap the topic: これ, それ', 'Cambia el tema: これ, それ'),
          body: L(
            '主题也可以用指示代词：これは高かったです（这个很贵）、それはおいしかったです（那个很好吃）。',
            'The topic can be a demonstrative too: これは高かったです (This was expensive), それはおいしかったです (That was delicious).',
            'El tema también puede ser un demostrativo: これは高かったです (Esto era caro), それはおいしかったです (Eso estaba rico).'
          ),
          blocksOf: [{ c: { A: 'kore', B: 'takai' }, form: 'past' }]
        },
        {
          obj: 'build',
          title: L('动手换词造句', 'Build sentences by swapping words', 'Construye frases cambiando palabras'),
          body: L('至少造对 5 个不同的句子再进入练习。', 'Build at least 5 different correct sentences before practice.', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 's8',
      part: 'B',
      title: L('骨架 8：否定 · 时态 · 扩句 · 考试', 'Skeleton 8: negatives, tenses, expansion, test', 'Esqueleto 8: negación, tiempos, ampliación, examen'),
      words: [
        { w: '昨日', kana: 'きのう', gloss: L('昨天', 'yesterday', 'ayer') },
        { w: 'とても', gloss: L('非常', 'very', 'muy') }
      ],
      cards: [
        {
          obj: 'forms',
          title: L('五种说法', 'Five forms', 'Cinco formas'),
          body: L(
            '赤いです（红）→ 赤くないです（不红）→ 赤かったです（当时红）→ 赤くなかったです（当时不红）→ 赤かったですか？（当时红吗？）。变的都是形容词本身，です 只表示礼貌。',
            '赤いです (is red) → 赤くないです (is not red) → 赤かったです (was red) → 赤くなかったです (was not red) → 赤かったですか？ (was it red?). The adjective itself changes; です only adds politeness.',
            '赤いです (es roja) → 赤くないです (no es roja) → 赤かったです (era roja) → 赤くなかったです (no era roja) → 赤かったですか？ (¿era roja?). Cambia el adjetivo; です solo añade cortesía.'
          ),
          blocksOf: [
            { c: { A: 'tesuto', B: 'muzukashii' }, form: 'neg' },
            { c: { A: 'tesuto', B: 'muzukashii' }, form: 'pastNeg' }
          ]
        },
        {
          obj: 'expand',
          title: L('扩句：昨天的 · 非常 · 又……又……', 'Expand: yesterday\'s, very, and', 'Amplía: de ayer, muy, y'),
          body: L(
            '昨日のテストは難しかったです（昨天的考试很难）。映画はとても楽しかったです（电影非常有意思）。两个形容词连起来，前一个 い 变 くて：大きくて赤かったです（又大又红）。',
            '昨日のテストは難しかったです (Yesterday\'s test was difficult). 映画はとても楽しかったです (The movie was very fun). To join two adjectives, the first い becomes くて: 大きくて赤かったです (big and red).',
            '昨日のテストは難しかったです (El examen de ayer fue difícil). 映画はとても楽しかったです (La película fue muy divertida). Para unir dos adjetivos, la い del primero pasa a くて: 大きくて赤かったです (grande y roja).'
          )
        },
        {
          obj: 'build',
          title: L('换词造句（带时态）', 'Build sentences (with tenses)', 'Construye frases (con tiempos)'),
          body: L('至少造对 5 个不同的句子再进入练习。', 'Build at least 5 different correct sentences before practice.', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'final',
      title: L('🏆 棋盘①毕业考试', '🏆 Board 1 final test', '🏆 Examen final del tablero 1'),
      cards: [
        {
          title: L('毕业考试', 'Final test', 'Examen final'),
          body: L(
            '20 题，覆盖整个棋盘：假名（听、读、平片配对）、学过的单词，以及 4 个骨架句的拆解、造句、代词和时态。答对 80%（16 题）就毕业了！',
            '20 questions covering the whole board: kana (listening, reading, matching), the words you learned, and the parts, building, pronouns and forms of the 4 skeletons. Get 80% (16) to graduate!',
            '20 preguntas sobre todo el tablero: kana (oír, leer, emparejar), las palabras aprendidas y las partes, construcción, pronombres y formas de los 4 esqueletos. ¡Con un 80 % (16) te gradúas!'
          )
        }
      ],
      quizSize: 20
    }
  ]
};

// 第一部分 62 格：在原来 30 格上加新课（见 ja1Part1.js）；version 2 的进度按 OLD_TO_NEW 从旧的 30 格搬过来
JA_BOARD_1.squares = buildPart1(JA_BOARD_1.squares);
JA_BOARD_1.zones = PART1_ZONES;
// 第二部分（主题扩词）接在第 62 格后面
{
  const part2 = buildPart2(JA_BOARD_1.squares.length);
  JA_BOARD_1.squares = [...JA_BOARD_1.squares, ...part2.squares];
  JA_BOARD_1.zones = [...PART1_ZONES, ...part2.zones];
}
JA_BOARD_1.version = 2;
JA_BOARD_1.migrate = OLD_TO_NEW;
// 每个大关的隐藏题（键是大关的第一格）
JA_BOARD_1.hidden = JA_HIDDEN;
