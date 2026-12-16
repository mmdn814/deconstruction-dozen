// 英语棋盘①「30 天读懂英语」：规则和日语棋盘一样（讲 → 练 → 复习 → 考试，答对 80% 前进，考不过退回上一格）。
// 字母不单独学：发音集中在第 2–3 格（元音、辅音和清浊），重点放在单词、句子结构（骨架句）和时态（12 金句）。
// 文字按学习者母语写：{ zh, ja, es }（英语母语者不学英语）。
// 单词课只写英文单词：读音、释义（按母语）、录音和复习卡都从英语词库里自动取。
//
// 格子类型（和日语棋盘共用）：intro / lesson（groups 出听音、看词题，quiz 出概念题）/ skeleton（enSkeletons.js）
//   checkpoint（scope: 'words' 考单词，scope: 'skeleton' 考前面的骨架课）/ tense（12 金句的时态）/ final

const L = (zh, ja, es) => ({ zh, ja, es });
const ipa = (sym, zh, ja, es) => ({ w: `/${sym}/`, audio: `audio/ipa/${sym}_isolation.mp3`, gloss: L(zh, ja, es) });
// 辅音单独合成读不准（常带上元音），所以辅音播放以它开头的例词；ŋ 在词尾，只出看音标题
const cons = (sym, ex, zh, ja, es, extra = {}) => ({ w: `/${sym}/`, ex, gloss: L(zh, ja, es), ...extra });
const pair = (w, alt) => ({ w, alts: [alt] });
const words = (...ws) => ws.map((w) => ({ w }));

export const EN_BOARD_1 = {
  id: 'en-1',
  lang: 'en',
  title: L('棋盘①：30 天读懂英语', 'ボード①：30 日で英語が読める', 'Tablero 1: lee inglés en 30 días'),
  passRate: 0.8,
  zones: [
    { from: 1, to: 3, color: 'violet', name: L('认识英语和发音', '英語と発音', 'El inglés y sus sonidos') },
    { from: 4, to: 11, color: 'sky', name: L('第一批词和代词', '最初の単語と代名詞', 'Primeras palabras y pronombres') },
    { from: 12, to: 20, color: 'emerald', name: L('be 动词句', 'be 動詞の文', 'Frases con be') },
    { from: 21, to: 26, color: 'amber', name: L('动词句', '一般動詞の文', 'Frases con verbos') },
    { from: 27, to: 30, color: 'rose', name: L('时态（12 金句）', '時制（12 の基本文）', 'Tiempos (12 frases clave)') }
  ],
  squares: [
    {
      type: 'intro',
      title: L('认识英语', '英語を知ろう', 'Conoce el inglés'),
      objectives: [
        { id: 'letters', text: L('知道字母的「名字」和它在单词里的「发音」不一样', '文字の「名前」と単語の中での「音」は違うと知る', 'Saber que el «nombre» de una letra no es su sonido dentro de la palabra') },
        { id: 'order', text: L('知道英语的语序：主语 → 动词 → 宾语', '英語の語順（主語 → 動詞 → 目的語）を知る', 'Conocer el orden del inglés: sujeto → verbo → objeto') },
        { id: 'articles', text: L('认出冠词 a / an / the', '冠詞 a / an / the がわかる', 'Reconocer los artículos a / an / the') },
        { id: 'forms', text: L('知道英语的词会变形：is / are，give / gives', '英語の語は形が変わると知る（is / are、give / gives）', 'Saber que las palabras inglesas cambian de forma: is / are, give / gives') }
      ],
      cards: [
        {
          obj: 'letters',
          title: L('字母名 ≠ 发音', '文字の名前 ≠ 音', 'Nombre de la letra ≠ sonido'),
          body: L(
            '26 个字母你多半已经认识，但要注意：字母 A 的名字读 /eɪ/，在 cat 里却读 /æ/；字母 C 在 cat 里读 /k/，在 city 里读 /s/。英语拼写和发音不完全对应，所以每个单词都要听录音，看音标。',
            '26 文字はたぶん知っていますね。でも注意：A の名前は /eɪ/ ですが、cat の中では /æ/。C は cat では /k/、city では /s/。英語はつづりと発音が一致しないので、単語ごとに音声と発音記号を確かめましょう。',
            'Seguramente ya conoces las 26 letras, pero ojo: la A se llama /eɪ/ y en cat suena /æ/; la C suena /k/ en cat y /s/ en city. En inglés la escritura y el sonido no siempre coinciden, así que escucha cada palabra y mira su pronunciación.'
          ),
          examples: [{ word: 'cat', gloss: L('猫：a 读 /æ/', '猫：a は /æ/', 'gato: la a suena /æ/') }]
        },
        {
          obj: 'order',
          title: L('主语 → 动词 → 宾语', '主語 → 動詞 → 目的語', 'Sujeto → verbo → objeto'),
          body: L(
            '英语和中文一样是「谁 + 做什么 + 对什么」：I eat the apple（我吃苹果）。和日语不同，动词放在中间，不放在最后。',
            '英語は「だれが + どうする + 何を」の順：I eat the apple（私はりんごを食べる）。日本語と違って、動詞は最後ではなく真ん中に来ます。',
            'El inglés va «quién + hace + qué»: I eat the apple (como la manzana). Como en español, el verbo va en medio, pero el sujeto casi nunca se omite.'
          ),
          examples: [{ word: 'eat', gloss: L('吃：动词放在中间', '食べる：動詞は真ん中', 'comer: el verbo va en medio') }]
        },
        {
          obj: 'articles',
          title: L('a / an / the', 'a / an / the', 'a / an / the'),
          body: L(
            '名词前面常有冠词。a 和 an 是「一个」：元音开头用 an（an apple），其他用 a（a book）。the 是「这个、那个（双方都知道的）」。',
            '名詞の前にはよく冠詞がつきます。a と an は「1 つの」：母音で始まる語には an（an apple）、それ以外は a（a book）。the は「その（お互いにわかっている）」。',
            'Delante del nombre suele haber artículo. a y an son «un / una»: an antes de vocal (an apple) y a en los demás casos (a book). the es «el / la» (algo que ambos conocen).'
          ),
          examples: [{ word: 'apple', gloss: L('苹果：an apple', 'りんご：an apple', 'manzana: an apple') }]
        },
        {
          obj: 'forms',
          title: L('词会跟着人变', '語は人に合わせて変わる', 'Las palabras cambian con la persona'),
          body: L(
            '中文「是」从来不变，英语却要变：I am、he is、they are；我给是 I give，他给是 he gives（加 -s）。这是英语最常出错的地方，后面的骨架课会反复练。',
            '日本語の「です」は変わりませんが、英語は変わります：I am、he is、they are。「あげる」も I give、he gives（-s がつく）。英語でいちばん間違えやすいところなので、後の骨格レッスンでくり返し練習します。',
            'Como en español (soy / es / son), en inglés el verbo cambia: I am, he is, they are; I give, pero he gives (con -s). Es el error más común; lo practicarás mucho en los esqueletos.'
          ),
          examples: [{ word: 'give', gloss: L('给：he gives', 'あげる：he gives', 'dar: he gives') }]
        }
      ],
      quiz: [
        { obj: 'letters', q: L('cat 里的 a 读什么？', 'cat の a はどう読む？', '¿Cómo suena la a de cat?'), options: ['/æ/', '/eɪ/', '/ɑː/'], answer: '/æ/' },
        { obj: 'letters', q: L('英语的拼写和发音是一一对应的吗？', '英語のつづりと発音は 1 対 1 で対応している？', '¿En inglés la escritura y el sonido coinciden siempre?'), options: [L('不是，要听录音、看音标', 'いいえ、音声と発音記号で確かめる', 'No, hay que escuchar y mirar la pronunciación'), L('是，看字母就能读', 'はい、文字を見れば読める', 'Sí, basta con ver las letras')], answer: 0 },
        { obj: 'letters', q: L('字母 C 在 city 里读什么？', 'city の C はどう読む？', '¿Cómo suena la C en city?'), options: ['/s/', '/k/', '/tʃ/'], answer: '/s/' },
        { obj: 'order', q: L('英语句子的语序是？', '英語の文の語順は？', '¿Cuál es el orden de la frase inglesa?'), options: [L('主语 → 动词 → 宾语', '主語 → 動詞 → 目的語', 'sujeto → verbo → objeto'), L('主语 → 宾语 → 动词', '主語 → 目的語 → 動詞', 'sujeto → objeto → verbo'), L('动词 → 主语 → 宾语', '動詞 → 主語 → 目的語', 'verbo → sujeto → objeto')], answer: 0 },
        { obj: 'order', q: L('「我吃苹果」怎么排？', '「私はりんごを食べる」の英語の順番は？', '¿Cómo se ordena «yo como la manzana»?'), options: ['I eat the apple.', 'I the apple eat.', 'Eat I the apple.'], answer: 0 },
        { obj: 'articles', q: L('apple 前面用 a 还是 an？', 'apple の前は a？ an？', '¿Delante de apple va a o an?'), options: ['an', 'a', 'the a'], answer: 'an' },
        { obj: 'articles', q: L('book 前面用 a 还是 an？', 'book の前は a？ an？', '¿Delante de book va a o an?'), options: ['a', 'an'], answer: 'a' },
        { obj: 'articles', q: L('the 是什么意思？', 'the の意味は？', '¿Qué significa the?'), options: [L('这个、那个（双方都知道的）', 'その（お互いにわかっている）', 'el / la (algo que ambos conocen)'), L('一个', '1 つの', 'un / una'), L('很多', 'たくさん', 'muchos')], answer: 0 },
        { obj: 'forms', q: L('「他是」怎么说？', '「彼は〜です」は？', '¿Cómo se dice «él es»?'), options: ['he is', 'he am', 'he are'], answer: 'he is' },
        { obj: 'forms', q: L('「他给」怎么说？', '「彼はあげる」は？', '¿Cómo se dice «él da»?'), options: ['he gives', 'he give', 'he giving'], answer: 'he gives' },
        { obj: 'forms', q: L('「他们是」怎么说？', '「彼らは〜です」は？', '¿Cómo se dice «ellos son»?'), options: ['they are', 'they is', 'they am'], answer: 'they are' }
      ],
      perObjective: 2
    },
    {
      type: 'lesson',
      title: L('元音：长短要分清', '母音：長い・短いを聞き分ける', 'Vocales: cortas y largas'),
      objectives: [
        { id: 'short', text: L('听出 7 个短元音', '7 つの短い母音を聞き分ける', 'Oír las 7 vocales cortas') },
        { id: 'long', text: L('听出长元音和双元音', '長い母音と二重母音を聞き分ける', 'Oír las vocales largas y los diptongos') },
        { id: 'pairs', text: L('分辨 ship / sheep 这类只差一个元音的词', 'ship / sheep のように母音だけ違う語を聞き分ける', 'Distinguir palabras que solo cambian la vocal, como ship / sheep') }
      ],
      cards: [
        {
          obj: 'short',
          title: L('短元音：短促、放松', '短い母音：短く、力を抜いて', 'Vocales cortas: breves y relajadas'),
          body: L(
            '短元音发得又短又轻。最难的是 /æ/（cat，嘴张大、嘴角往两边拉）和 /ʌ/（cup，像轻轻的「啊」）。点每个音听一听。',
            '短い母音は短く軽く。いちばん難しいのは /æ/（cat：口を大きく開けて横に引く）と /ʌ/（cup：軽い「ア」）。1 つずつ聞いてみましょう。',
            'Las vocales cortas son breves y suaves. Las más difíciles son /æ/ (cat: boca muy abierta y estirada) y /ʌ/ (cup: una «a» corta y relajada). Escucha cada una.'
          )
        },
        {
          obj: 'long',
          title: L('长元音和双元音', '長い母音と二重母音', 'Vocales largas y diptongos'),
          body: L(
            '音标里的「ː」表示拉长：/iː/（see）比 /ɪ/（sit）长，嘴角也更往两边拉。双元音是从一个音滑到另一个音：/eɪ/（day）、/aɪ/（my）、/əʊ/（go）。',
            '発音記号の「ː」は長くのばす印：/iː/（see）は /ɪ/（sit）より長く、口も横に引きます。二重母音は 1 つの音から別の音へすべる：/eɪ/（day）、/aɪ/（my）、/əʊ/（go）。',
            'El signo «ː» alarga el sonido: /iː/ (see) es más larga que /ɪ/ (sit) y con la boca más estirada. Los diptongos se deslizan de un sonido a otro: /eɪ/ (day), /aɪ/ (my), /əʊ/ (go).'
          )
        },
        {
          obj: 'pairs',
          title: L('只差一个元音，意思就变', '母音が 1 つ違うだけで別の語', 'Una vocal cambia la palabra'),
          body: L(
            'ship（船）和 sheep（羊）、sit（坐）和 seat（座位）、cat（猫）和 cut（切）。多听几遍，再做听辨题。',
            'ship（船）と sheep（羊）、sit（座る）と seat（座席）、cat（猫）と cut（切る）。何度か聞いてから聞き分け問題に進みましょう。',
            'ship (barco) y sheep (oveja), sit (sentarse) y seat (asiento), cat (gato) y cut (cortar). Escúchalas varias veces antes de practicar.'
          ),
          examples: [{ word: 'ship' }, { word: 'sheep' }]
        }
      ],
      groups: {
        short: [
          ipa('æ', 'cat 的 a', 'cat の a', 'la a de cat'),
          ipa('e', 'bed 的 e', 'bed の e', 'la e de bed'),
          ipa('ɪ', 'sit 的 i', 'sit の i', 'la i de sit'),
          ipa('ɒ', 'hot 的 o', 'hot の o', 'la o de hot'),
          ipa('ʌ', 'cup 的 u', 'cup の u', 'la u de cup'),
          ipa('ʊ', 'book 的 oo', 'book の oo', 'la oo de book'),
          ipa('ə', 'about 的 a（弱读）', 'about の a（弱い音）', 'la a de about (débil)')
        ],
        long: [
          ipa('iː', 'see 的 ee', 'see の ee', 'la ee de see'),
          ipa('uː', 'food 的 oo', 'food の oo', 'la oo de food'),
          ipa('ɑː', 'car 的 ar', 'car の ar', 'la ar de car'),
          ipa('ɔː', 'door 的 oor', 'door の oor', 'la oor de door'),
          ipa('ɜː', 'bird 的 ir', 'bird の ir', 'la ir de bird'),
          ipa('eɪ', 'day 的 ay', 'day の ay', 'la ay de day'),
          ipa('aɪ', 'my 的 y', 'my の y', 'la y de my'),
          ipa('ɔɪ', 'boy 的 oy', 'boy の oy', 'la oy de boy'),
          ipa('aʊ', 'now 的 ow', 'now の ow', 'la ow de now'),
          ipa('əʊ', 'go 的 o', 'go の o', 'la o de go')
        ],
        pairs: [pair('ship', 'sheep'), pair('sheep', 'ship'), pair('sit', 'seat'), pair('seat', 'sit'), pair('cat', 'cut'), pair('cut', 'cat'), pair('bed', 'bad'), pair('bad', 'bed'), pair('hat', 'hot'), pair('hot', 'hat')]
      },
      perObjective: 3
    },
    {
      type: 'lesson',
      title: L('辅音：清音和浊音', '子音：無声音と有声音', 'Consonantes: sordas y sonoras'),
      objectives: [
        { id: 'voiced', text: L('分清 8 对清音和浊音（p / b、t / d……）', '無声音と有声音の 8 組（p / b、t / d…）を聞き分ける', 'Distinguir las 8 parejas sorda / sonora (p / b, t / d…)') },
        { id: 'others', text: L('发对 th、r、l、w、ng 这些难音', 'th、r、l、w、ng など難しい音を知る', 'Conocer sonidos difíciles: th, r, l, w, ng') },
        { id: 'pairs', text: L('分辨 pig / big、light / right 这类词', 'pig / big、light / right のような語を聞き分ける', 'Distinguir palabras como pig / big y light / right') }
      ],
      cards: [
        {
          obj: 'voiced',
          title: L('清音和浊音：摸摸喉咙', '無声音と有声音：のどに手を当てて', 'Sordas y sonoras: toca tu garganta'),
          body: L(
            '把手放在喉咙上：发 /p/、/t/、/k/、/f/、/s/ 喉咙不振动，是清音；发 /b/、/d/、/g/、/v/、/z/ 喉咙振动，是浊音。每一对口型一样，只差振不振动。',
            'のどに手を当てて：/p/ /t/ /k/ /f/ /s/ はのどがふるえない無声音、/b/ /d/ /g/ /v/ /z/ はふるえる有声音。各組は口の形が同じで、ふるえるかどうかだけが違います。',
            'Pon la mano en la garganta: con /p/ /t/ /k/ /f/ /s/ no vibra (sordas); con /b/ /d/ /g/ /v/ /z/ vibra (sonoras). Cada pareja tiene la misma posición de la boca; solo cambia la vibración.'
          ),
          examples: [{ word: 'pen', gloss: L('pen：开头是 /p/（清）', 'pen：最初は /p/（無声）', 'pen: empieza por /p/ (sorda)') }, { word: 'bed', gloss: L('bed：开头是 /b/（浊）', 'bed：最初は /b/（有声）', 'bed: empieza por /b/ (sonora)') }]
        },
        {
          obj: 'others',
          title: L('th、r、l、w、ng', 'th、r、l、w、ng', 'th, r, l, w, ng'),
          body: L(
            'th：舌尖轻轻放在上下牙中间吹气，/θ/（think）不振动，/ð/（this）振动。r：舌头往后卷，不碰上颚；l：舌尖顶住上牙后面。w：嘴唇圆起来往前推。ng /ŋ/：像「嗯」，舌根顶住。',
            'th：舌先を上下の歯の間に軽くはさんで息を出す。/θ/（think）はふるえない、/ð/（this）はふるえる。r：舌を後ろに丸め、上あごにつけない。l：舌先を上の歯の裏につける。w：唇を丸めて前に。ng /ŋ/：「ン」のように舌の奥をつける。',
            'th: pon la punta de la lengua entre los dientes y sopla; /θ/ (think) sin vibrar, /ð/ (this) vibrando. r: la lengua hacia atrás sin tocar el paladar; l: la punta detrás de los dientes. w: labios redondos hacia delante. ng /ŋ/: como la n de «tengo».'
          )
        },
        {
          obj: 'pairs',
          title: L('听辨：只差一个辅音', '聞き分け：子音が 1 つ違う', 'Distinguir: cambia una consonante'),
          body: L(
            'pig（猪）和 big（大）、sink（水槽）和 think（想）、light（光）和 right（对的）。',
            'pig（ぶた）と big（大きい）、sink（流し）と think（考える）、light（光）と right（正しい）。',
            'pig (cerdo) y big (grande), sink (fregadero) y think (pensar), light (luz) y right (correcto).'
          ),
          examples: [{ word: 'light' }, { word: 'right' }]
        }
      ],
      groups: {
        voiced: [
          cons('p', 'pen', 'pen 的 p（清）', 'pen の p（無声）', 'la p de pen (sorda)'),
          cons('b', 'bed', 'bed 的 b（浊）', 'bed の b（有声）', 'la b de bed (sonora)'),
          cons('t', 'ten', 'ten 的 t（清）', 'ten の t（無声）', 'la t de ten (sorda)'),
          cons('d', 'dog', 'dog 的 d（浊）', 'dog の d（有声）', 'la d de dog (sonora)'),
          cons('k', 'cat', 'cat 的 c（清）', 'cat の c（無声）', 'la c de cat (sorda)'),
          cons('g', 'go', 'go 的 g（浊）', 'go の g（有声）', 'la g de go (sonora)'),
          cons('f', 'fish', 'fish 的 f（清）', 'fish の f（無声）', 'la f de fish (sorda)'),
          cons('v', 'very', 'very 的 v（浊）', 'very の v（有声）', 'la v de very (sonora)'),
          cons('s', 'see', 'see 的 s（清）', 'see の s（無声）', 'la s de see (sorda)'),
          cons('z', 'zoo', 'zoo 的 z（浊）', 'zoo の z（有声）', 'la z de zoo (sonora)')
        ],
        others: [
          cons('θ', 'think', 'think 的 th（清）', 'think の th（無声）', 'la th de think (sorda)'),
          cons('ð', 'this', 'this 的 th（浊）', 'this の th（有声）', 'la th de this (sonora)'),
          cons('r', 'red', 'red 的 r', 'red の r', 'la r de red'),
          cons('l', 'light', 'light 的 l', 'light の l', 'la l de light'),
          cons('w', 'wet', 'wet 的 w', 'wet の w', 'la w de wet'),
          cons('ŋ', 'sing', 'sing 的 ng', 'sing の ng', 'la ng de sing', { noListen: true }),
          cons('ʃ', 'ship', 'ship 的 sh', 'ship の sh', 'la sh de ship'),
          cons('tʃ', 'chair', 'chair 的 ch', 'chair の ch', 'la ch de chair')
        ],
        pairs: [pair('pig', 'big'), pair('big', 'pig'), pair('sink', 'think'), pair('think', 'sink'), pair('light', 'right'), pair('right', 'light')]
      },
      perObjective: 3
    },
    {
      type: 'lesson',
      title: L('寒暄 · 自我介绍 · 数字', 'あいさつ・自己紹介・数字', 'Saludos, presentarse y números'),
      objectives: [
        { id: 'greet', text: L('会说 9 句日常寒暄', '毎日のあいさつ 9 つが言える', 'Decir 9 saludos de todos los días') },
        { id: 'intro', text: L('会做最简单的自我介绍', 'かんたんな自己紹介ができる', 'Presentarte de forma sencilla') },
        { id: 'numbers', text: L('听懂、读懂 1 到 10', '1 から 10 を聞いて読める', 'Oír y leer del 1 al 10') }
      ],
      cards: [
        {
          obj: 'greet',
          title: L('每天都用的寒暄', '毎日使うあいさつ', 'Saludos de todos los días'),
          body: L('点每句听一听。please（请）、sorry（对不起）、excuse me（打扰一下）用得非常多。', '1 つずつ聞いてみましょう。please（どうぞ／お願い）、sorry（ごめんなさい）、excuse me（すみません）はとてもよく使います。', 'Escucha cada uno. please (por favor), sorry (perdón) y excuse me (disculpe) se usan muchísimo.')
        },
        {
          obj: 'intro',
          title: L('自我介绍', '自己紹介', 'Presentarse'),
          body: L(
            'Hello, my name is Li.（你好，我叫小李。）Nice to meet you.（很高兴认识你。）问别人：What\'s your name?（你叫什么名字？）How are you?（你好吗？）回答：I\'m fine.（我很好。）',
            'Hello, my name is Li.（こんにちは、リーです。）Nice to meet you.（はじめまして。）相手に：What\'s your name?（お名前は？）How are you?（お元気ですか？）答え：I\'m fine.（元気です。）',
            'Hello, my name is Li. (Hola, me llamo Li.) Nice to meet you. (Encantado.) Para preguntar: What\'s your name? (¿Cómo te llamas?) How are you? (¿Cómo estás?) Respuesta: I\'m fine. (Estoy bien.)'
          )
        },
        {
          obj: 'numbers',
          title: L('one 到 ten', 'one から ten', 'De one a ten'),
          body: L('注意 three 的 th（舌头放在牙齿中间）和 seven 的 v（上牙轻碰下唇）。', 'three の th（舌を歯の間に）と seven の v（上の歯で下唇に軽くふれる）に注意。', 'Ojo con la th de three (lengua entre los dientes) y la v de seven (dientes sobre el labio inferior).')
        }
      ],
      groups: {
        greet: words('hello', 'good morning', 'goodbye', 'thank you', 'please', 'sorry', 'excuse me', 'yes', 'no'),
        intro: words('nice to meet you', 'my name is', "what's your name", 'how are you', "I'm fine"),
        numbers: words('one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten')
      },
      perObjective: 3
    },
    {
      type: 'lesson',
      title: L('人和家人', '人と家族', 'Personas y familia'),
      objectives: [
        { id: 'people', text: L('认识 8 个表示人的词', '人を表す 8 語がわかる', 'Conocer 8 palabras de personas') },
        { id: 'family', text: L('认识 8 个家人的称呼', '家族の呼び方 8 つがわかる', 'Conocer 8 palabras de la familia') }
      ],
      cards: [
        { obj: 'people', title: L('人', '人', 'Personas'), body: L('点每个词听一听。注意 woman 读 /ˈwʊmən/，复数 women 读 /ˈwɪmɪn/。', '1 つずつ聞いてみましょう。woman は /ˈwʊmən/、複数形 women は /ˈwɪmɪn/ と読みます。', 'Escucha cada palabra. woman se lee /ˈwʊmən/ y su plural women, /ˈwɪmɪn/.') },
        { obj: 'family', title: L('家人', '家族', 'La familia'), body: L('英语不分哥哥弟弟、姐姐妹妹：brother 都是兄弟，sister 都是姐妹。', '英語では兄と弟、姉と妹を区別しません：brother は兄弟、sister は姉妹。', 'brother es hermano (mayor o menor) y sister es hermana.') }
      ],
      groups: {
        people: words('man', 'woman', 'boy', 'girl', 'baby', 'friend', 'teacher', 'student'),
        family: words('father', 'mother', 'brother', 'sister', 'grandfather', 'grandmother', 'son', 'daughter')
      },
      perObjective: 4
    },
    {
      type: 'lesson',
      title: L('身边的东西：a / an', '身の回りの物：a / an', 'Objetos: a / an'),
      objectives: [
        { id: 'things', text: L('认识 10 样身边的东西', '身の回りの物 10 個がわかる', 'Conocer 10 objetos cotidianos') },
        { id: 'article', text: L('会用 a 和 an', 'a と an を使い分ける', 'Usar a y an') }
      ],
      cards: [
        { obj: 'things', title: L('身边的东西', '身の回りの物', 'Objetos cotidianos'), body: L('点每个词听一听。', '1 つずつ聞いてみましょう。', 'Escucha cada palabra.') },
        {
          obj: 'article',
          title: L('a 还是 an？看发音', 'a か an か：音で決める', '¿a o an? Depende del sonido'),
          body: L('后面的词以元音的音开头用 an：an apple、an egg、an umbrella；以辅音开头用 a：a book、a car、a key。', '次の語が母音の音で始まるなら an：an apple、an egg、an umbrella。子音なら a：a book、a car、a key。', 'Si la palabra siguiente empieza por sonido vocálico, an: an apple, an egg, an umbrella; si empieza por consonante, a: a book, a car, a key.')
        }
      ],
      groups: { things: words('book', 'bag', 'pen', 'phone', 'key', 'umbrella', 'car', 'chair', 'table', 'egg') },
      quiz: [
        { obj: 'article', q: L('哪个是对的？', '正しいのはどれ？', '¿Cuál es correcta?'), options: ['an umbrella', 'a umbrella'], answer: 0 },
        { obj: 'article', q: L('哪个是对的？', '正しいのはどれ？', '¿Cuál es correcta?'), options: ['a book', 'an book'], answer: 0 },
        { obj: 'article', q: L('哪个是对的？', '正しいのはどれ？', '¿Cuál es correcta?'), options: ['an egg', 'a egg'], answer: 0 },
        { obj: 'article', q: L('哪个是对的？', '正しいのはどれ？', '¿Cuál es correcta?'), options: ['a car', 'an car'], answer: 0 },
        { obj: 'article', q: L('什么时候用 an？', 'an を使うのはいつ？', '¿Cuándo se usa an?'), options: [L('后面的词以元音的音开头', '次の語が母音の音で始まるとき', 'Cuando la palabra siguiente empieza por sonido vocálico'), L('后面是复数', '後ろが複数のとき', 'Cuando lo que sigue es plural'), L('后面是人', '後ろが人のとき', 'Cuando lo que sigue es una persona')], answer: 0 },
        { obj: 'article', q: L('哪个是对的？', '正しいのはどれ？', '¿Cuál es correcta?'), options: ['a key', 'an key'], answer: 0 }
      ],
      perObjective: 4
    },
    {
      type: 'lesson',
      title: L('形容词和颜色', '形容詞と色', 'Adjetivos y colores'),
      objectives: [
        { id: 'adj', text: L('认识 12 个常用形容词', 'よく使う形容詞 12 個がわかる', 'Conocer 12 adjetivos frecuentes') },
        { id: 'colors', text: L('认识 6 种颜色', '6 つの色がわかる', 'Conocer 6 colores') }
      ],
      cards: [
        { obj: 'adj', title: L('常用形容词', 'よく使う形容詞', 'Adjetivos frecuentes'), body: L('英语形容词不变形：a big car、big cars 都是 big（不像西语要分阴阳性和单复数）。', '英語の形容詞は形が変わりません：a big car も big cars も big のまま。', 'En inglés el adjetivo no cambia: a big car, big cars. No hay género ni plural.') },
        { obj: 'colors', title: L('颜色', '色', 'Colores'), body: L('颜色词放在名词前面：a red apple（一个红苹果）。', '色は名詞の前に置きます：a red apple（赤いりんご）。', 'El color va antes del nombre: a red apple (una manzana roja).') }
      ],
      groups: {
        adj: words('new', 'old', 'good', 'hot', 'cold', 'happy', 'sad', 'busy', 'kind', 'expensive', 'cheap', 'big'),
        colors: words('red', 'blue', 'green', 'white', 'black', 'yellow')
      },
      perObjective: 4
    },
    {
      type: 'lesson',
      title: L('吃的喝的', '食べ物と飲み物', 'Comida y bebida'),
      objectives: [
        { id: 'food', text: L('认识 7 种吃的', '食べ物 7 つがわかる', 'Conocer 7 comidas') },
        { id: 'drink', text: L('认识 4 种喝的', '飲み物 4 つがわかる', 'Conocer 4 bebidas') }
      ],
      cards: [
        { obj: 'food', title: L('吃的', '食べ物', 'Comida'), body: L('bread（面包）、rice（米饭）、water（水）这类不能数的东西不加 a。', 'bread（パン）、rice（ごはん）、water（水）のような数えられない物には a をつけません。', 'Cosas que no se cuentan, como bread (pan), rice (arroz) y water (agua), no llevan a.') },
        { obj: 'drink', title: L('喝的', '飲み物', 'Bebida'), body: L('点每个词听一听。', '1 つずつ聞いてみましょう。', 'Escucha cada palabra.') }
      ],
      groups: {
        food: words('apple', 'orange', 'banana', 'bread', 'rice', 'meat', 'fish'),
        drink: words('water', 'milk', 'coffee', 'tea')
      },
      perObjective: 4
    },
    {
      type: 'lesson',
      title: L('常用动词', 'よく使う動詞', 'Verbos frecuentes'),
      objectives: [{ id: 'verbs', text: L('认识 12 个最常用的动词', 'いちばんよく使う動詞 12 個がわかる', 'Conocer los 12 verbos más usados') }],
      cards: [
        {
          obj: 'verbs',
          title: L('动作', '動作', 'Acciones'),
          body: L('这些是动词原形。说「他 / 她 / 它」做某事时要加 -s：he eats、she likes（第 21 格会专门练）。', 'これは動詞の原形です。he / she / it が主語のときは -s がつきます：he eats、she likes（21 マス目で練習します）。', 'Son los infinitivos. Con he / she / it se añade -s: he eats, she likes (lo practicarás en la casilla 21).')
        }
      ],
      groups: { verbs: words('eat', 'drink', 'read', 'write', 'go', 'come', 'buy', 'give', 'see', 'like', 'want', 'have') },
      perObjective: 8
    },
    {
      type: 'lesson',
      title: L('人称代词总表', '人称代名詞の表', 'La tabla de pronombres'),
      objectives: [
        { id: 'subject', text: L('认识主格：I、you、he、she、it、we、they', '主格がわかる：I、you、he、she、it、we、they', 'Conocer los pronombres sujeto: I, you, he, she, it, we, they') },
        { id: 'object', text: L('认识宾格：me、him、her、us、them', '目的格がわかる：me、him、her、us、them', 'Conocer los pronombres objeto: me, him, her, us, them') },
        { id: 'possessive', text: L('认识所有格：my、your、his、her、our、their', '所有格がわかる：my、your、his、her、our、their', 'Conocer los posesivos: my, your, his, her, our, their') },
        { id: 'use', text: L('知道什么时候用哪一种', 'どの形をいつ使うかわかる', 'Saber cuándo usar cada forma') }
      ],
      cards: [
        {
          obj: 'subject',
          title: L('主格：做事的人', '主格：する人', 'Sujeto: quien hace'),
          body: L('放在动词前面：I eat、she reads。I 永远大写。', '動詞の前：I eat、she reads。I はいつも大文字。', 'Va antes del verbo: I eat, she reads. I siempre en mayúscula.')
        },
        {
          obj: 'object',
          title: L('宾格：被做的人', '目的格：される人', 'Objeto: quien recibe'),
          body: L('放在动词或 to 后面：give it to him（不说 to he）。中文「他」不变，英语要变：he → him。', '動詞や to の後ろ：give it to him（to he とは言わない）。日本語の「彼」は変わりませんが、英語は he → him。', 'Va después del verbo o de to: give it to him (no to he). he → him.')
        },
        {
          obj: 'possessive',
          title: L('所有格：谁的', '所有格：だれの', 'Posesivo: de quién'),
          body: L('放在名词前面：my book（我的书）、their car（他们的车）。注意 her 既是宾格又是所有格。', '名詞の前：my book（私の本）、their car（彼らの車）。her は目的格と所有格の両方。', 'Va antes del nombre: my book, their car. her sirve de objeto y de posesivo.')
        },
        {
          obj: 'use',
          title: L('三种形式一起看', '3 つの形をまとめて', 'Las tres formas juntas'),
          body: L('I / me / my，he / him / his，she / her / her，we / us / our，they / them / their。you 和 it 主格宾格一样。', 'I / me / my、he / him / his、she / her / her、we / us / our、they / them / their。you と it は主格と目的格が同じ。', 'I / me / my, he / him / his, she / her / her, we / us / our, they / them / their. you e it no cambian como sujeto u objeto.')
        }
      ],
      groups: {
        subject: words('I', 'you', 'he', 'she', 'it', 'we', 'they'),
        object: words('me', 'him', 'her', 'us', 'them'),
        possessive: words('my', 'your', 'his', 'our', 'their')
      },
      quiz: [
        { obj: 'use', q: L('「给他」怎么说？', '「彼に」は？', '¿Cómo se dice «a él» (dárselo a él)?'), options: ['to him', 'to he', 'to his'], answer: 'to him' },
        { obj: 'use', q: L('「我的书」怎么说？', '「私の本」は？', '¿Cómo se dice «mi libro»?'), options: ['my book', 'me book', 'I book'], answer: 'my book' },
        { obj: 'use', q: L('哪句对？', '正しい文は？', '¿Cuál es correcta?'), options: ['She likes him.', 'Her likes he.', 'She likes he.'], answer: 0 },
        { obj: 'use', q: L('「他们的车」怎么说？', '「彼らの車」は？', '¿Cómo se dice «su coche (de ellos)»?'), options: ['their car', 'them car', 'they car'], answer: 'their car' },
        { obj: 'use', q: L('哪句对？', '正しい文は？', '¿Cuál es correcta?'), options: ['We see them.', 'Us see they.', 'We see they.'], answer: 0 },
        { obj: 'use', q: L('I 要大写吗？', 'I は大文字？', '¿I va en mayúscula?'), options: [L('永远大写', 'いつも大文字', 'Siempre'), L('只在句首大写', '文頭だけ', 'Solo al principio de la frase')], answer: 0 }
      ],
      perObjective: 3
    },
    {
      type: 'checkpoint',
      scope: 'words',
      from: 3,
      title: L('🏁 单词检查站', '🏁 単語チェック', '🏁 Control de palabras'),
      cards: [
        {
          title: L('前面学过的单词', 'これまでの単語', 'Las palabras de hasta ahora'),
          body: L(
            '考第 4–10 格学过的单词和代词：听音选词、看词选意思。答对 80% 才能进入 be 动词句。',
            '4〜10 マス目の単語と代名詞のテスト：聞いて選ぶ、見て意味を選ぶ。80% で be 動詞の文に進めます。',
            'Examen de las palabras y pronombres de las casillas 4 a 10: oír y elegir, ver y elegir el significado. 80 % para pasar a las frases con be.'
          )
        }
      ],
      quizSize: 15
    },
    {
      type: 'skeleton',
      skel: 'en1',
      part: 'A',
      title: L('骨架 1：A is B（拆解 · 替换 · 代词）', '骨格 1：A is B（分解・入れ替え・代名詞）', 'Esqueleto 1: A is B (partes, cambios, pronombres)'),
      cards: [
        {
          obj: 'parts',
          title: L('主语 + be + 形容词', '主語 + be + 形容詞', 'Sujeto + be + adjetivo'),
          body: L(
            '「A is B」= A 是 / 很 B。中文说「他很开心」不用「是」，英语一定要有 be：He is happy，不能说 He happy。',
            '「A is B」＝A は B です。英語では be が必ず必要：He is happy（He happy とは言えない）。',
            '«A is B» = A es / está B. En inglés el verbo be es obligatorio: He is happy, nunca He happy.'
          ),
          blocksOf: [{ c: { A: 'he', B: 'happy' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('换代词，be 跟着变', '代名詞を替えると be も変わる', 'Cambia el pronombre y cambia be'),
          body: L('I → am；he / she / it → is；you / we / they → are。东西是单数用 is：The car is new。', 'I → am、he / she / it → is、you / we / they → are。物が 1 つなら is：The car is new。', 'I → am; he / she / it → is; you / we / they → are. Una cosa en singular lleva is: The car is new.'),
          blocksOf: [
            { c: { A: 'i', B: 'busy' }, form: 'pos' },
            { c: { A: 'they', B: 'sad' }, form: 'pos' },
            { c: { A: 'car', B: 'new' }, form: 'pos' }
          ]
        },
        {
          obj: 'build',
          title: L('动手换词造句', '入れ替えて文を作る', 'Construye frases'),
          body: L('至少造对 5 个不同的句子再进入练习。', '違う文を 5 つ以上正しく作ってから練習へ。', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 'en1',
      part: 'B',
      title: L('骨架 1：否定 · 过去 · 扩句', '骨格 1：否定・過去・拡張', 'Esqueleto 1: negación, pasado, ampliación'),
      words: words('very', 'today'),
      cards: [
        {
          obj: 'forms',
          title: L('否定和过去：只改 be', '否定と過去：be だけを変える', 'Negación y pasado: solo cambia be'),
          body: L(
            '否定在 be 后面加 not：is not = isn\'t，are not = aren\'t，am not。过去：am / is → was，are → were。',
            '否定は be の後ろに not：is not = isn\'t、are not = aren\'t、am not。過去：am / is → was、are → were。',
            'Negación: not después de be: is not = isn\'t, are not = aren\'t, am not. Pasado: am / is → was, are → were.'
          ),
          blocksOf: [
            { c: { A: 'she', B: 'busy' }, form: 'neg' },
            { c: { A: 'we', B: 'happy' }, form: 'past' },
            { c: { A: 'apple', B: 'expensive' }, form: 'pastNeg' }
          ]
        },
        {
          obj: 'expand',
          title: L('扩句：very、today、名词前的形容词', '拡張：very、today、名詞の前の形容詞', 'Ampliar: very, today y adjetivos delante del nombre'),
          body: L('very 放在形容词前：very happy。today 一般放句尾。形容词描述名词时放在名词前：the new car。', 'very は形容詞の前：very happy。today はふつう文末。名詞を説明する形容詞は名詞の前：the new car。', 'very va antes del adjetivo: very happy. today suele ir al final. Un adjetivo que describe al nombre va delante: the new car.')
        },
        {
          obj: 'build',
          title: L('换词造句（否定 · 过去）', '入れ替えて作文（否定・過去）', 'Construye frases (negación, pasado)'),
          body: L('至少造对 5 个不同的句子再进入练习。', '違う文を 5 つ以上正しく作ってから練習へ。', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 'en7',
      part: 'A',
      title: L('骨架 7：Is A B?（问句和回答）', '骨格 7：Is A B?（疑問文と答え）', 'Esqueleto 7: Is A B? (preguntas y respuestas)'),
      cards: [
        {
          obj: 'parts',
          title: L('把 be 提到最前面', 'be を文頭に出す', 'be pasa al principio'),
          body: L('He is happy. → Is he happy? 句尾用问号。不加 do：不能说 Does he happy?', 'He is happy. → Is he happy? 文末は「?」。do は使わない：Does he happy? とは言わない。', 'He is happy. → Is he happy? Con signo de interrogación al final. Sin do: nunca Does he happy?'),
          blocksOf: [{ c: { A: 'he', B: 'happy' }, form: 'q' }]
        },
        {
          obj: 'answer',
          title: L('简短回答，人称要换', '短く答える：人称を替える', 'Respuesta corta: cambia la persona'),
          body: L('Are you busy? → Yes, I am. / No, I\'m not.（问 you 答 I）。Is it new? → Yes, it is. / No, it isn\'t.', 'Are you busy? → Yes, I am. / No, I\'m not.（you で聞かれたら I で答える）。Is it new? → Yes, it is. / No, it isn\'t.', 'Are you busy? → Yes, I am. / No, I\'m not. (te preguntan con you y respondes con I). Is it new? → Yes, it is. / No, it isn\'t.')
        },
        {
          obj: 'pron',
          title: L('换人来问', '人を替えて聞く', 'Pregunta por otras personas'),
          body: L('Am I…? Is she…? Are they…? be 跟着主语变。', 'Am I…? Is she…? Are they…? be は主語に合わせて変わる。', 'Am I…? Is she…? Are they…? be cambia con el sujeto.'),
          blocksOf: [{ c: { A: 'they', B: 'busy' }, form: 'q' }]
        },
        {
          obj: 'build',
          title: L('动手换词造问句', '入れ替えて疑問文を作る', 'Construye preguntas'),
          body: L('至少造对 5 个不同的问句再进入练习。', '違う疑問文を 5 つ以上正しく作ってから練習へ。', 'Construye al menos 5 preguntas correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 'en7',
      part: 'B',
      title: L('骨架 7：过去问句 · 否定问句 · 扩句', '骨格 7：過去・否定の疑問文・拡張', 'Esqueleto 7: preguntas en pasado, negativas, ampliación'),
      words: words('too', 'now'),
      cards: [
        {
          obj: 'forms',
          title: L('三种问法', '3 つの聞き方', 'Tres formas de preguntar'),
          body: L('Is he busy?（现在）Was he busy?（过去）Isn\'t he busy?（不是……吗？）', 'Is he busy?（現在）Was he busy?（過去）Isn\'t he busy?（〜ではないの？）', 'Is he busy? (presente) Was he busy? (pasado) Isn\'t he busy? (¿no está…?)'),
          blocksOf: [
            { c: { A: 'you', B: 'sad' }, form: 'pastQ' },
            { c: { A: 'car', B: 'red' }, form: 'negQ' }
          ]
        },
        {
          obj: 'expand',
          title: L('扩句：too、now、very', '拡張：too、now、very', 'Ampliar: too, now, very'),
          body: L('Are you happy too?（你也开心吗？）Is he busy now?（他现在忙吗？）', 'Are you happy too?（あなたもうれしい？）Is he busy now?（彼は今忙しい？）', 'Are you happy too? (¿Tú también estás feliz?) Is he busy now? (¿Está ocupado ahora?)')
        },
        {
          obj: 'build',
          title: L('换词造问句（带时态）', '入れ替えて疑問文（時制つき）', 'Construye preguntas (con tiempos)'),
          body: L('至少造对 5 个不同的问句再进入练习。', '違う疑問文を 5 つ以上正しく作ってから練習へ。', 'Construye al menos 5 preguntas correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 'en2',
      part: 'A',
      title: L("骨架 2：my / John's（谁的）", "骨格 2：my / John's（だれの）", "Esqueleto 2: my / John's (de quién)"),
      cards: [
        {
          obj: 'parts',
          title: L("所有格放在名词前面", '所有格は名詞の前', 'El posesivo va delante del nombre'),
          body: L("This is my book.（这是我的书。）It is John's book.（这是约翰的书。）人名后面加 's 表示「……的」，顺序和中文一样。", "This is my book.（これは私の本です。）It is John's book.（それはジョンの本です。）名前に 's をつけると「〜の」。日本語と同じ順番です。", "This is my book. (Este es mi libro.) It is John's book. (Es el libro de John.) 's después del nombre significa «de»; el orden es al revés que en español."),
          blocksOf: [{ c: { A: 'this', B: 'my', C: 'book' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('换主人：my → her', '持ち主を替える：my → her', 'Cambia el dueño: my → her'),
          body: L('用所有格，不用主格：my（不是 I）、her（不是 she）。', '所有格を使う：my（I ではない）、her（she ではない）。', 'Usa el posesivo, no el sujeto: my (no I), her (no she).'),
          blocksOf: [{ c: { A: 'that', B: 'her', C: 'umbrella' }, form: 'pos' }]
        },
        {
          obj: 'build',
          title: L('动手换词造句', '入れ替えて文を作る', 'Construye frases'),
          body: L('至少造对 5 个不同的句子再进入练习。', '違う文を 5 つ以上正しく作ってから練習へ。', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 'en2',
      part: 'B',
      title: L('骨架 2：否定 · 疑问 · 扩句', '骨格 2：否定・疑問・拡張', 'Esqueleto 2: negación, pregunta, ampliación'),
      words: words('whose'),
      cards: [
        {
          obj: 'forms',
          title: L("isn't 和 Is…?", "isn't と Is…?", "isn't y Is…?"),
          body: L("This isn't my book.（这不是我的书。）Is this your bag?（这是你的包吗？）", "This isn't my book.（これは私の本ではありません。）Is this your bag?（これはあなたのかばんですか？）", "This isn't my book. (Este no es mi libro.) Is this your bag? (¿Este es tu bolso?)"),
          blocksOf: [{ c: { A: 'this', B: 'your', C: 'bag' }, form: 'q' }]
        },
        {
          obj: 'expand',
          title: L('扩句：形容词、Whose、too', '拡張：形容詞、Whose、too', 'Ampliar: adjetivo, Whose, too'),
          body: L('my new book（我的新书）。问「谁的？」：Whose bag is it?', 'my new book（私の新しい本）。「だれの？」は Whose bag is it?', 'my new book (mi libro nuevo). Para preguntar «¿de quién?»: Whose bag is it?')
        },
        {
          obj: 'build',
          title: L('换词造句（否定 · 疑问）', '入れ替えて作文（否定・疑問）', 'Construye frases (negación, pregunta)'),
          body: L('至少造对 5 个不同的句子再进入练习。', '違う文を 5 つ以上正しく作ってから練習へ。', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 'en8',
      part: 'A',
      title: L('骨架 8：复数 The apples are red', '骨格 8：複数 The apples are red', 'Esqueleto 8: plural The apples are red'),
      cards: [
        {
          obj: 'parts',
          title: L('名词加 -s，be 用 are', '名詞に -s、be は are', 'Nombre + -s, be pasa a are'),
          body: L('一个以上：apple → apples，is → are。this → these（这些），that → those（那些）。', '2 つ以上なら：apple → apples、is → are。this → these、that → those。', 'Más de uno: apple → apples, is → are. this → these, that → those.'),
          blocksOf: [{ c: { D: 'the', N: 'apples', B: 'red' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('these 和 those', 'these と those', 'these y those'),
          body: L('these books（这些书，离我近），those books（那些书，离我远）。', 'these books（この本、近く）、those books（あの本、遠く）。', 'these books (estos libros, cerca), those books (esos libros, lejos).'),
          blocksOf: [{ c: { D: 'those', N: 'cars', B: 'expensive' }, form: 'pos' }]
        },
        {
          obj: 'build',
          title: L('动手换词造句', '入れ替えて文を作る', 'Construye frases'),
          body: L('至少造对 5 个不同的句子再进入练习。', '違う文を 5 つ以上正しく作ってから練習へ。', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 'en8',
      part: 'B',
      title: L('骨架 8：否定 · 过去 · 疑问 · 扩句', '骨格 8：否定・過去・疑問・拡張', 'Esqueleto 8: negación, pasado, pregunta, ampliación'),
      words: words('all'),
      cards: [
        {
          obj: 'forms',
          title: L("aren't、were、Are…?", "aren't、were、Are…?", "aren't, were, Are…?"),
          body: L("The books aren't new.（书不是新的。）The cars were expensive.（那些车当时很贵。）Are these apples red?", "The books aren't new.（本は新しくない。）The cars were expensive.（車は高かった。）Are these apples red?", "The books aren't new. (Los libros no son nuevos.) The cars were expensive. (Los coches eran caros.) Are these apples red?"),
          blocksOf: [{ c: { D: 'these', N: 'bags', B: 'small' }, form: 'past' }]
        },
        {
          obj: 'expand',
          title: L('扩句：all、地点、very', '拡張：all、場所、very', 'Ampliar: all, lugar, very'),
          body: L('All the apples are red.（所有苹果都是红的。）The books on the table are new.（桌上的书是新的：地点放在名词后面。）', 'All the apples are red.（りんごは全部赤い。）The books on the table are new.（テーブルの上の本は新しい：場所は名詞の後ろ。）', 'All the apples are red. (Todas las manzanas son rojas.) The books on the table are new. (El lugar va después del nombre.)')
        },
        {
          obj: 'build',
          title: L('换词造句（带时态）', '入れ替えて作文（時制つき）', 'Construye frases (con tiempos)'),
          body: L('至少造对 5 个不同的句子再进入练习。', '違う文を 5 つ以上正しく作ってから練習へ。', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'checkpoint',
      scope: 'skeleton',
      from: 11,
      title: L('🏁 检查站：be 动词句', '🏁 チェック：be 動詞の文', '🏁 Control: frases con be'),
      cards: [
        {
          title: L('四个 be 骨架一起考', '4 つの be の骨格をまとめて', 'Los cuatro esqueletos con be'),
          body: L('骨架 1、7、2、8 混在一起考 15 题。答对 80% 才能进入动词句。', '骨格 1・7・2・8 のミックスで 15 問。80% で一般動詞の文へ。', '15 preguntas que mezclan los esqueletos 1, 7, 2 y 8. 80 % para pasar a las frases con verbos.')
        }
      ],
      quizSize: 15
    },
    {
      type: 'skeleton',
      skel: 'en3',
      part: 'A',
      title: L('骨架 3：I give John the apple（一般现在时）', '骨格 3：I give John the apple（現在形）', 'Esqueleto 3: I give John the apple (presente)'),
      cards: [
        {
          obj: 'parts',
          title: L('谁 + 给 + 谁 + 什么', 'だれが + あげる + だれに + 何を', 'Quién + da + a quién + qué'),
          body: L('I give John the apple. 给谁（John）放在给什么（the apple）前面，不用 to。', 'I give John the apple. 「だれに」（John）を「何を」（the apple）の前に置く。to は要らない。', 'I give John the apple. «A quién» (John) va antes de «qué» (the apple), sin to.'),
          blocksOf: [{ c: { A: 'i', R: 'john', T: 'apple' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('he / she / it 后面动词加 -s', 'he / she / it のとき動詞に -s', 'Con he / she / it el verbo lleva -s'),
          body: L('I give，you give，we give，they give，但 he gives、she gives。这个 -s 是英语最容易忘的地方。', 'I give、you give、we give、they give、でも he gives、she gives。この -s がいちばん忘れやすい。', 'I give, you give, we give, they give, pero he gives, she gives. Esa -s es lo que más se olvida.'),
          blocksOf: [{ c: { A: 'she', R: 'mary', T: 'book' }, form: 'pos' }]
        },
        {
          obj: 'build',
          title: L('动手换词造句', '入れ替えて文を作る', 'Construye frases'),
          body: L('至少造对 5 个不同的句子再进入练习。', '違う文を 5 つ以上正しく作ってから練習へ。', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 'en3',
      part: 'B',
      title: L("骨架 3：don't / doesn't · 过去 gave · 疑问 Do…?", "骨格 3：don't / doesn't・過去 gave・疑問 Do…?", "Esqueleto 3: don't / doesn't, pasado gave, pregunta Do…?"),
      words: words('every day'),
      cards: [
        {
          obj: 'forms',
          title: L('否定和疑问要借 do / does', '否定と疑問は do / does を使う', 'Negación y pregunta con do / does'),
          body: L(
            "否定：I don't give，he doesn't give（doesn't 后面的动词不加 -s）。疑问：Do you give…? Does he give…? 过去不分人：gave（give 是不规则动词）。",
            "否定：I don't give、he doesn't give（doesn't の後ろの動詞に -s はつかない）。疑問：Do you give…? Does he give…? 過去は人に関係なく gave（不規則動詞）。",
            "Negación: I don't give, he doesn't give (tras doesn't el verbo va sin -s). Pregunta: Do you give…? Does he give…? Pasado para todos: gave (verbo irregular)."
          ),
          blocksOf: [
            { c: { A: 'he', R: 'teacher', T: 'money' }, form: 'neg' },
            { c: { A: 'they', R: 'john', T: 'key' }, form: 'q' },
            { c: { A: 'we', R: 'mother', T: 'apple' }, form: 'past' }
          ]
        },
        {
          obj: 'expand',
          title: L('扩句：every morning、地点、形容词', '拡張：every morning、場所、形容詞', 'Ampliar: every morning, lugar, adjetivo'),
          body: L('时间和地点一般放在句尾：I give John the apple every morning. She gives Mary a book at school.', '時間や場所はふつう文末：I give John the apple every morning. She gives Mary a book at school.', 'El tiempo y el lugar suelen ir al final: I give John the apple every morning. She gives Mary a book at school.')
        },
        {
          obj: 'build',
          title: L('换词造句（否定 · 过去 · 疑问）', '入れ替えて作文（否定・過去・疑問）', 'Construye frases (negación, pasado, pregunta)'),
          body: L('至少造对 5 个不同的句子再进入练习。', '違う文を 5 つ以上正しく作ってから練習へ。', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 'en5',
      part: 'A',
      title: L('骨架 5：give it to him（宾格代词）', '骨格 5：give it to him（目的格）', 'Esqueleto 5: give it to him (pronombres objeto)'),
      cards: [
        {
          obj: 'parts',
          title: L('it + to + 宾格', 'it + to + 目的格', 'it + to + pronombre objeto'),
          body: L('He gives it to John. 东西是 it（代词）时，用 give it to …，不说 give John it。', 'He gives it to John. 物が it（代名詞）のときは give it to … と言い、give John it とは言わない。', 'He gives it to John. Cuando la cosa es it, se dice give it to …, no give John it.'),
          blocksOf: [{ c: { A: 'he', O: 'she' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('to 后面用宾格', 'to の後ろは目的格', 'Después de to, pronombre objeto'),
          body: L('to me、to you、to him、to her、to us、to them。不能说 to he、to she。', 'to me、to you、to him、to her、to us、to them。to he、to she とは言わない。', 'to me, to you, to him, to her, to us, to them. Nunca to he ni to she.'),
          blocksOf: [{ c: { A: 'they', O: 'i' }, form: 'pos' }]
        },
        {
          obj: 'build',
          title: L('动手换词造句', '入れ替えて文を作る', 'Construye frases'),
          body: L('至少造对 5 个不同的句子再进入练习。', '違う文を 5 つ以上正しく作ってから練習へ。', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 'en5',
      part: 'B',
      title: L('骨架 5：否定 · 过去 · 疑问 · 扩句', '骨格 5：否定・過去・疑問・拡張', 'Esqueleto 5: negación, pasado, pregunta, ampliación'),
      words: words('tomorrow'),
      cards: [
        {
          obj: 'forms',
          title: L('和骨架 3 一样借 do / does', '骨格 3 と同じく do / does', 'Igual que el esqueleto 3: do / does'),
          body: L("She doesn't give it to him. 过去用 gave：They gave it to us. 疑问：Do you give it to her?", "She doesn't give it to him. 過去は gave：They gave it to us. 疑問：Do you give it to her?", "She doesn't give it to him. Pasado con gave: They gave it to us. Pregunta: Do you give it to her?"),
          blocksOf: [{ c: { A: 'she', O: 'he' }, form: 'neg' }]
        },
        {
          obj: 'expand',
          title: L('扩句：right away、tomorrow、具体的东西', '拡張：right away、tomorrow、具体的な物', 'Ampliar: right away, tomorrow, algo concreto'),
          body: L('He gives it to me right away.（他马上给我。）把 it 换成具体的东西：They give the key to us.', 'He gives it to me right away.（すぐにくれる。）it を具体的な物に：They give the key to us.', 'He gives it to me right away. (Me lo da enseguida.) Cambia it por algo concreto: They give the key to us.')
        },
        {
          obj: 'build',
          title: L('换词造句（带时态）', '入れ替えて作文（時制つき）', 'Construye frases (con tiempos)'),
          body: L('至少造对 5 个不同的句子再进入练习。', '違う文を 5 つ以上正しく作ってから練習へ。', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 'en9',
      part: 'A',
      title: L('骨架 9：can / must / want to + 动词', '骨格 9：can / must / want to + 動詞', 'Esqueleto 9: can / must / want to + verbo'),
      cards: [
        {
          obj: 'parts',
          title: L('情态 + 动词原形', '助動詞 + 動詞の原形', 'Modal + infinitivo'),
          body: L('I can eat the apple.（能）I must go home.（必须）I want to buy the car.（想）can、must 后面直接接动词原形，不加 to，也不加 -s。', 'I can eat the apple.（できる）I must go home.（しなければならない）I want to buy the car.（したい）can・must の後ろは動詞の原形。to も -s もつけない。', 'I can eat the apple. (poder) I must go home. (deber) I want to buy the car. (querer) Tras can y must va el verbo sin to y sin -s.'),
          blocksOf: [{ c: { A: 'i', M: 'can', V: 'eat' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('换人：can 不变，want 要变', '人を替える：can は同じ、want は変わる', 'Cambia la persona: can no cambia, want sí'),
          body: L('he can（不加 -s），但 he wants to。', 'he can（-s なし）、でも he wants to。', 'he can (sin -s), pero he wants to.'),
          blocksOf: [{ c: { A: 'she', M: 'want', V: 'read' }, form: 'pos' }]
        },
        {
          obj: 'build',
          title: L('动手换词造句', '入れ替えて文を作る', 'Construye frases'),
          body: L('至少造对 5 个不同的句子再进入练习。', '違う文を 5 つ以上正しく作ってから練習へ。', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'skeleton',
      skel: 'en9',
      part: 'B',
      title: L("骨架 9：can't / mustn't · 疑问 · 扩句", "骨格 9：can't / mustn't・疑問・拡張", "Esqueleto 9: can't / mustn't, pregunta, ampliación"),
      words: words('because'),
      cards: [
        {
          obj: 'forms',
          title: L('否定和疑问', '否定と疑問', 'Negación y pregunta'),
          body: L("can't（不能），mustn't（不可以），don't / doesn't want to（不想）。疑问：Can you…? Must I…? Do you want to…?", "can't（できない）、mustn't（してはいけない）、don't / doesn't want to（したくない）。疑問：Can you…? Must I…? Do you want to…?", "can't (no poder), mustn't (no deber), don't / doesn't want to (no querer). Preguntas: Can you…? Must I…? Do you want to…?"),
          blocksOf: [
            { c: { A: 'we', M: 'can', V: 'buy' }, form: 'neg' },
            { c: { A: 'he', M: 'want', V: 'go' }, form: 'q' }
          ]
        },
        {
          obj: 'expand',
          title: L('扩句：now、today、because', '拡張：now、today、because', 'Ampliar: now, today, because'),
          body: L('She wants to eat the apple because she is hungry.（because 引出原因，放在后面。）', 'She wants to eat the apple because she is hungry.（because のあとに理由。）', 'She wants to eat the apple because she is hungry. (because introduce la causa, al final.)')
        },
        {
          obj: 'build',
          title: L('换词造句（否定 · 疑问）', '入れ替えて作文（否定・疑問）', 'Construye frases (negación, pregunta)'),
          body: L('至少造对 5 个不同的句子再进入练习。', '違う文を 5 つ以上正しく作ってから練習へ。', 'Construye al menos 5 frases correctas distintas antes de practicar.')
        }
      ]
    },
    {
      type: 'tense',
      tenses: ['present', 'past', 'future', 'going'],
      title: L('时态①：现在 · 过去 · 将来（12 金句）', '時制①：現在・過去・未来（12 の基本文）', 'Tiempos 1: presente, pasado, futuro (12 frases)'),
      cards: [
        {
          obj: 'name',
          title: L('三个时间，动词怎么变', '3 つの時、動詞はどう変わる', 'Tres momentos: cómo cambia el verbo'),
          body: L(
            '一般现在：I give（经常、事实）。一般过去：I gave（已经发生）。将来：I will give（会、将要），或 I am going to give（打算、计划好的）。点每句听一听。',
            '現在形：I give（いつも・事実）。過去形：I gave（もう起きた）。未来：I will give（〜するだろう）、I am going to give（〜するつもり、予定）。1 文ずつ聞いてみましょう。',
            'Presente: I give (habitual, hechos). Pasado: I gave (ya ocurrió). Futuro: I will give (daré) o I am going to give (voy a dar, algo planeado). Escucha cada frase.'
          ),
          tenseOf: { id: 3, tenses: ['present', 'past', 'future'] }
        },
        {
          obj: 'build',
          title: L('be 动词的三个时间', 'be 動詞の 3 つの時', 'Los tres tiempos de be'),
          body: L('The apple is red → was red → will be red。will 后面永远是原形 be。', 'The apple is red → was red → will be red。will の後ろはいつも原形の be。', 'The apple is red → was red → will be red. Tras will siempre va be.'),
          tenseOf: { id: 1, tenses: ['present', 'past', 'future'] }
        },
        {
          obj: 'listen',
          title: L('听出时态', '時制を聞き分ける', 'Oír el tiempo'),
          body: L('听动词：give / gave / will give，还有 going to。先听这几句，再做听力题。', '動詞を聞く：give / gave / will give、そして going to。この文を聞いてから聞き取り問題へ。', 'Escucha el verbo: give / gave / will give y going to. Escucha estas frases antes de las preguntas.'),
          tenseOf: { id: 11, tenses: ['going', 'future', 'past'] }
        }
      ],
      perObjective: 3
    },
    {
      type: 'tense',
      tenses: ['present', 'progressive', 'perfect', 'past'],
      title: L('时态②：进行时 · 完成时（12 金句）', '時制②：進行形・完了形（12 の基本文）', 'Tiempos 2: progresivo y perfecto (12 frases)'),
      cards: [
        {
          obj: 'name',
          title: L('正在做 / 已经做了', '〜している / もう〜した', 'Estar haciendo / haber hecho'),
          body: L(
            '现在进行时：am / is / are + -ing，正在做：I am giving。现在完成时：have / has + 过去分词，已经做了、和现在有关：I have given（give → gave → given）。',
            '現在進行形：am / is / are + -ing、今している：I am giving。現在完了形：have / has + 過去分詞、もうした（今に関係がある）：I have given（give → gave → given）。',
            'Presente progresivo: am / is / are + -ing, está pasando: I am giving. Presente perfecto: have / has + participio, ya ha pasado y afecta al ahora: I have given (give → gave → given).'
          ),
          tenseOf: { id: 3, tenses: ['progressive', 'perfect'] }
        },
        {
          obj: 'build',
          title: L('过去时和完成时的区别', '過去形と完了形の違い', 'Pasado o perfecto'),
          body: L('He gave it to John（过去某个时候给了）和 He has given it to John（已经给了，现在在约翰手上）。主语是 he / she 用 has。', 'He gave it to John（過去のある時にあげた）と He has given it to John（もうあげて、今ジョンが持っている）。he / she には has。', 'He gave it to John (se lo dio en un momento pasado) y He has given it to John (ya se lo ha dado; ahora lo tiene John). Con he / she, has.'),
          tenseOf: { id: 5, tenses: ['past', 'perfect', 'progressive'] }
        },
        {
          obj: 'listen',
          title: L('听出 -ing 和 have', '-ing と have を聞き取る', 'Oír -ing y have'),
          body: L('听到 -ing 是进行时，听到 have / has 是完成时。', '-ing が聞こえたら進行形、have / has なら完了形。', 'Si oyes -ing es progresivo; si oyes have / has, perfecto.'),
          tenseOf: { id: 6, tenses: ['progressive', 'perfect'] }
        }
      ],
      perObjective: 3
    },
    {
      type: 'tense',
      tenses: ['present', 'past', 'future', 'going', 'progressive', 'perfect'],
      title: L('🏁 时态检查站（12 金句）', '🏁 時制チェック（12 の基本文）', '🏁 Control de tiempos (12 frases)'),
      cards: [
        {
          title: L('六种时态一起考', '6 つの時制をまとめて', 'Los seis tiempos juntos'),
          body: L('12 金句的六种时态混在一起考 15 题：说出时态、看意思选句子、听句子选时态。答对 80% 才能参加毕业考试。', '12 の基本文の 6 つの時制から 15 問：時制を答える、意味から文を選ぶ、聞いて選ぶ。80% で卒業テストへ。', '15 preguntas sobre los seis tiempos de las 12 frases: nombrar el tiempo, elegir la frase por su significado y por el oído. 80 % para el examen final.')
        }
      ],
      perObjective: 5
    },
    {
      type: 'final',
      title: L('🏆 棋盘①毕业考试', '🏆 ボード①卒業テスト', '🏆 Examen final del tablero 1'),
      cards: [
        {
          title: L('毕业考试', '卒業テスト', 'Examen final'),
          body: L(
            '20 题，覆盖整个棋盘：单词、代词、7 个骨架句和 12 金句的时态。答对 80%（16 题）就毕业了！',
            '20 問でボード全体から出題：単語、代名詞、7 つの骨格、12 の基本文の時制。80%（16 問）で卒業！',
            '20 preguntas de todo el tablero: palabras, pronombres, los 7 esqueletos y los tiempos de las 12 frases. ¡Con un 80 % (16) te gradúas!'
          )
        }
      ],
      quizSize: 20
    }
  ]
};
