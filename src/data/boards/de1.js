// 德语棋盘①「30 天读懂德语」：规则和其他棋盘一样（讲 → 练 → 复习 → 考试，答对 80% 前进，考不过退回上一格）。
// 发音占第 2–3 格（长短元音、变音 ä ö ü 和双元音；ch / sch / st / z / w 这些辅音），重点放在单词、
// 句子结构（骨架句：sein、问句倒装、mein / meine、复数、geben 的与格和宾格、两个代词的顺序、情态动词 + 原形放句末）
// 和时态（12 金句）。
// 文字目前只写中文：{ zh }。单词课只写德语单词：释义、录音和复习卡都从德语词库里自动取。

const L = (zh) => ({ zh });
const vowel = (sym, cat, i, zh) => ({ w: `/${sym}/`, audio: `audio/phonemes/de/${cat}_${i}.mp3`, gloss: L(zh) });
const cons = (sym, ex, zh) => ({ w: `/${sym}/`, ex, gloss: L(zh) });
const pair = (w, alt, zh) => ({ w, alts: [alt], gloss: L(zh) });
const words = (...ws) => ws.map((w) => ({ w }));
const BUILD = { obj: 'build', title: L('动手换词造句'), body: L('至少造对 5 个不同的句子再进入练习。') };
const BUILD_Q = { obj: 'build', title: L('动手换词造问句'), body: L('至少造对 5 个不同的问句再进入练习。') };
const BUILD_B = (what) => ({ obj: 'build', title: L(`换词造句（${what}）`), body: L('至少造对 5 个不同的句子再进入练习。') });

export const DE_BOARD_1 = {
  id: 'de-1',
  lang: 'de',
  title: L('棋盘①：30 天读懂德语'),
  passRate: 0.8,
  zones: [
    { from: 1, to: 3, color: 'violet', name: L('认识德语和发音') },
    { from: 4, to: 11, color: 'sky', name: L('第一批词和代词') },
    { from: 12, to: 20, color: 'emerald', name: L('sein 句（是 / 很）') },
    { from: 21, to: 26, color: 'amber', name: L('动词句') },
    { from: 27, to: 30, color: 'rose', name: L('时态（12 金句）') }
  ],
  squares: [
    {
      type: 'intro',
      title: L('认识德语'),
      objectives: [
        { id: 'letters', text: L('知道德语基本「怎么写就怎么读」，ä ö ü ß 是德语特有的字母') },
        { id: 'order', text: L('知道德语的动词放在第二位，名词第一个字母大写') },
        { id: 'gender', text: L('知道名词分阳性（der）、阴性（die）和中性（das）') },
        { id: 'forms', text: L('知道动词跟着人变：bin / ist / sind') }
      ],
      cards: [
        {
          obj: 'letters',
          title: L('看着字母就能读'),
          body: L('德语的拼写和发音大体对应，学会规则就能读出大多数单词。比英语多四个字母：ä、ö、ü（变音）和 ß（读 s）。最容易读错的是 ei 读「爱」、ie 读「衣」，w 读 v，z 读「次」。'),
          examples: [{ word: 'danke', gloss: L('谢谢：词尾 e 读轻「呃」') }]
        },
        {
          obj: 'order',
          title: L('动词放在第二位，名词大写'),
          body: L('德语的陈述句里，变位的动词一定放在第二个位置：Ich esse den Apfel（我吃苹果）。把时间放到句首，主语就跑到动词后面：Heute esse ich den Apfel。另外，所有名词的第一个字母都大写：der Apfel。'),
          examples: [{ word: 'essen', gloss: L('吃：ich esse（我吃）') }]
        },
        {
          obj: 'gender',
          title: L('三种性：der、die、das'),
          body: L('每个名词都有「性」：der Tisch（桌子，阳性），die Lampe（灯，阴性），das Buch（书，中性）。性没有简单的规律，要连冠词一起记。复数一律用 die：die Bücher。'),
          examples: [{ word: 'das Buch', gloss: L('书：中性') }]
        },
        {
          obj: 'forms',
          title: L('动词跟着人变'),
          body: L('中文「是」从来不变，德语却要变：ich bin、du bist、er / sie ist、wir sind、sie sind。普通动词也一样：ich gebe、du gibst、er gibt。这是德语最重要的规则，后面的骨架课会反复练。'),
          examples: [{ word: 'haben', gloss: L('有：ich habe（我有）') }]
        }
      ],
      quiz: [
        { obj: 'letters', q: L('德语的拼写和发音对应吗？'), options: [L('大体对应，学会规则就能读'), L('完全不对应，每个词都要死记')], answer: 0 },
        { obj: 'letters', q: L('mein 里的 ei 怎么读？'), options: [L('像「爱」'), L('像「诶衣」'), L('像「衣」')], answer: 0 },
        { obj: 'letters', q: L('Wasser 的 W 读什么？'), options: [L('像英语 v'), L('像英语 w'), L('不发音')], answer: 0 },
        { obj: 'order', q: L('「我吃苹果」怎么排？'), options: ['Ich esse den Apfel.', 'Ich den Apfel esse.', 'Esse ich Apfel den.'], answer: 0 },
        { obj: 'order', q: L('把 heute（今天）放到句首，哪个对？'), options: ['Heute esse ich den Apfel.', 'Heute ich esse den Apfel.', 'Heute ich den Apfel esse.'], answer: 0 },
        { obj: 'gender', q: L('Buch 前面用哪个冠词？'), options: ['das', 'der', 'die'], answer: 'das' },
        { obj: 'gender', q: L('复数「这些书」用哪个冠词？'), options: ['die Bücher', 'das Bücher', 'der Bücher'], answer: 'die Bücher' },
        { obj: 'gender', q: L('德语名词怎么写？'), options: [L('第一个字母大写'), L('全部小写')], answer: 0 },
        { obj: 'forms', q: L('「他是」怎么说？'), options: ['er ist', 'er bin', 'er sind'], answer: 'er ist' },
        { obj: 'forms', q: L('「我是」怎么说？'), options: ['ich bin', 'ich ist', 'ich sind'], answer: 'ich bin' },
        { obj: 'forms', q: L('「我们是」怎么说？'), options: ['wir sind', 'wir ist', 'wir bin'], answer: 'wir sind' }
      ],
      perObjective: 2
    },
    {
      type: 'lesson',
      title: L('长短元音和变音 ä ö ü'),
      objectives: [
        { id: 'vowels', text: L('听出长元音和短元音') },
        { id: 'umlaut', text: L('读对 ä、ö、ü 和 ei、ie、eu、au') },
        { id: 'pairs', text: L('分辨 Stadt / Staat、schon / schön 这类词') }
      ],
      cards: [
        {
          obj: 'vowels',
          title: L('长音和短音'),
          body: L('德语元音分长短：元音后面只跟一个辅音、写了 h 或双写（aa、ee），一般读长音（Name、Bahn、Tee）；后面跟两个辅音一般读短音（Mann、Bett）。点每个音听一听。')
        },
        {
          obj: 'umlaut',
          title: L('变音和双元音'),
          body: L('ö 是舌头说「诶」、嘴唇圆成「哦」；ü 就是拼音的 ü。ei 读「爱」，ie 读「衣」，eu / äu 读「奥伊」，au 读「奥」。'),
          examples: [{ word: 'schön', gloss: L('漂亮的') }, { word: 'Freund', gloss: L('朋友') }]
        },
        {
          obj: 'pairs',
          title: L('长短、变音不同，意思就变'),
          body: L('Stadt（城市，短 a）和 Staat（国家，长 a）；schon（已经）和 schön（漂亮）；Wein（葡萄酒，ei 读「爱」）和 Wien（维也纳，ie 读「衣」）。多听几遍再做听辨题。'),
          examples: [{ word: 'Wein', gloss: L('葡萄酒') }, { word: 'Wien', gloss: L('维也纳') }]
        }
      ],
      groups: {
        vowels: [
          vowel('aː', 'de_vowels', 0, '长 a（Name）'),
          vowel('a', 'de_vowels', 1, '短 a（Stadt）'),
          vowel('eː', 'de_vowels', 2, '长 e（Tee）'),
          vowel('ɛ', 'de_vowels', 3, '短 e（Geld）'),
          vowel('iː', 'de_vowels', 4, '长 i / ie（Bier）'),
          vowel('oː', 'de_vowels', 6, '长 o（groß）'),
          vowel('uː', 'de_vowels', 8, '长 u（gut）')
        ],
        umlaut: [
          vowel('ɛː', 'de_umlaut', 0, 'ä：开口「哎」（Käse）'),
          vowel('øː', 'de_umlaut', 1, 'ö：圆唇「诶」（schön）'),
          vowel('yː', 'de_umlaut', 3, 'ü：拼音 ü（Tür）'),
          vowel('aɪ', 'de_umlaut', 5, 'ei：读「爱」（Wein）'),
          vowel('ɔʏ', 'de_umlaut', 7, 'eu / äu：读「奥伊」（Freund）'),
          vowel('aʊ', 'de_umlaut', 8, 'au：读「奥」（Frau）')
        ],
        pairs: [
          pair('Stadt', 'Staat', '城市（短 a）'),
          pair('Staat', 'Stadt', '国家（长 aa）'),
          pair('schon', 'schön', '已经（o）'),
          pair('schön', 'schon', '漂亮（ö）'),
          pair('Wein', 'Wien', '葡萄酒（ei 读「爱」）'),
          pair('Wien', 'Wein', '维也纳（ie 读「衣」）')
        ]
      },
      perObjective: 3
    },
    {
      type: 'lesson',
      title: L('德语的辅音：ch、sch、st、z、w'),
      objectives: [
        { id: 'special', text: L('读对 ch、sch、词首 sp / st、z、w、v、j') },
        { id: 'ch', text: L('分清 ich 的「希」和 ach 的「喝」') },
        { id: 'pairs', text: L('分辨 Kirche / Kuchen、Mutter / Mütter 这类词') },
        { id: 'rules', text: L('知道词尾 b d g 变清音、元音后的 h 不读、ß 读 s') }
      ],
      cards: [
        {
          obj: 'special',
          title: L('和英语最不一样的几个音'),
          body: L('sch 像英语 sh（Tisch）；词首的 sp / st 读「师普 / 师特」（Stadt）；z 读「次」（Zeit）；w 读英语的 v（Wasser）；v 一般读 f（Vater）；j 读「呀」的声母（ja）；元音前的 s 读 z（sagen）。'),
          examples: [{ word: 'Zeit', gloss: L('时间：z 读「次」') }, { word: 'Wasser', gloss: L('水：w 读 v') }]
        },
        {
          obj: 'ch',
          title: L('ch 有两种读法'),
          body: L('a、o、u、au 后面的 ch：喉咙里的「喝」（Buch、Nacht）。其他位置的 ch：舌面贴近上颚，轻轻的「希」（ich、Milch）。r 在元音前是喉咙里的小舌音，在词尾读成轻「啊」（hier、Lehrer）。'),
          examples: [{ word: 'ich', gloss: L('我：ch 读「希」') }, { word: 'Buch', gloss: L('书：ch 读「喝」') }]
        },
        {
          obj: 'pairs',
          title: L('听辨：只差一个音'),
          body: L('Kirche（教堂，ch 读「希」）和 Kuchen（蛋糕，ch 读「喝」）；Mutter（妈妈，u）和 Mütter（妈妈们，ü）。'),
          examples: [{ word: 'Kirche' }, { word: 'Kuchen' }]
        },
        {
          obj: 'rules',
          title: L('三条小规则'),
          body: L('词尾的 b、d、g 读成 p、t、k（Tag 读「塔克」，Hund 读「混特」）；元音后面的 h 不读，只表示长音（gehen、Bahn）；ß 就是两个 s（Straße）。'),
          examples: [{ word: 'Straße', gloss: L('街道：ß 读 s') }]
        }
      ],
      groups: {
        special: [
          cons('ʃ', 'Tisch', 'sch：像 sh（Tisch）'),
          cons('ʃt', 'Stadt', '词首 st：读「师特」（Stadt）'),
          cons('ʃp', 'sprechen', '词首 sp：读「师普」（sprechen）'),
          cons('ts', 'Zeit', 'z：读「次」（Zeit）'),
          cons('v', 'Wasser', 'w：读 v（Wasser）'),
          cons('f', 'Vater', 'v：读 f（Vater）'),
          cons('j', 'Jahr', 'j：读「呀」的声母（Jahr）'),
          cons('z', 'sagen', '元音前的 s：读 z（sagen）')
        ],
        ch: [cons('ç', 'ich', 'ich 的 ch：轻「希」（ich）'), cons('x', 'Buch', 'ach 的 ch：喉音「喝」（Buch）'), cons('ʁ', 'rot', 'r：喉咙里的小舌音（rot）')],
        pairs: [pair('Kirche', 'Kuchen', '教堂（ch 读「希」）'), pair('Kuchen', 'Kirche', '蛋糕（ch 读「喝」）'), pair('Mutter', 'Mütter', '妈妈（u）'), pair('Mütter', 'Mutter', '妈妈们（ü）')]
      },
      quiz: [
        { obj: 'rules', q: L('Tag 词尾的 g 读什么？'), options: [L('像 k'), L('像 g'), L('不读')], answer: 0 },
        { obj: 'rules', q: L('gehen 中间的 h 读吗？'), options: [L('不读，只表示前面是长音'), L('读成「喝」')], answer: 0 },
        { obj: 'rules', q: L('ß 读什么？'), options: ['/s/', '/b/', '/z/'], answer: '/s/' },
        { obj: 'rules', q: L('Stadt 开头的 st 读什么？'), options: [L('「师特」'), L('「斯特」')], answer: 0 },
        { obj: 'rules', q: L('Zeit 的 z 读什么？'), options: [L('像「次」'), L('像英语 z')], answer: 0 },
        { obj: 'rules', q: L('Vater 的 V 读什么？'), options: ['/f/', '/v/', '/w/'], answer: '/f/' }
      ],
      perObjective: 3
    },
    {
      type: 'lesson',
      title: L('寒暄 · 自我介绍 · 数字'),
      objectives: [
        { id: 'greet', text: L('会说 9 句日常寒暄') },
        { id: 'intro', text: L('会做最简单的自我介绍') },
        { id: 'numbers', text: L('听懂、读懂 1 到 10') }
      ],
      cards: [
        { obj: 'greet', title: L('每天都用的寒暄'), body: L('点每句听一听。guten Morgen 用到上午，白天用 guten Tag，晚上用 guten Abend。对陌生人说「打扰一下」用 entschuldigen Sie。') },
        {
          obj: 'intro',
          title: L('自我介绍'),
          body: L('Hallo, ich heiße Li.（你好，我叫小李。）Freut mich.（很高兴认识你。）问别人：Wie heißt du?（你叫什么名字？）Wie geht es dir?（你好吗？）回答：Mir geht es gut.（我很好。）')
        },
        { obj: 'numbers', title: L('eins 到 zehn'), body: L('注意 zwei 的 z 读「次」，drei 的 ei 读「爱」，vier 的 v 读 f、ie 读「衣」，sieben 的 s 读 z。') }
      ],
      groups: {
        greet: words('hallo', 'guten Morgen', 'guten Tag', 'guten Abend', 'tschüss', 'danke', 'bitte', 'Entschuldigung', 'entschuldigen Sie'),
        intro: words('freut mich', 'ich heiße', 'wie heißt du', 'wie geht es dir', 'mir geht es gut'),
        numbers: words('eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn')
      },
      perObjective: 3
    },
    {
      type: 'lesson',
      title: L('人和家人'),
      objectives: [
        { id: 'people', text: L('认识 8 个表示人的词') },
        { id: 'family', text: L('认识 8 个家人的称呼') }
      ],
      cards: [
        { obj: 'people', title: L('人'), body: L('表示人的词，性一般跟着人走：der Mann（男人）、die Frau（女人）。但 das Mädchen（女孩）和 das Kind（孩子）是中性。') },
        { obj: 'family', title: L('家人'), body: L('der Vater / die Mutter（爸爸 / 妈妈），der Bruder / die Schwester（兄弟 / 姐妹）。复数 die Eltern = 父母。') }
      ],
      groups: {
        people: words('der Mann', 'die Frau', 'der Junge', 'das Mädchen', 'das Kind', 'der Freund', 'der Lehrer', 'der Student'),
        family: words('der Vater', 'die Mutter', 'der Bruder', 'die Schwester', 'der Großvater', 'die Großmutter', 'der Sohn', 'die Tochter')
      },
      perObjective: 4
    },
    {
      type: 'lesson',
      title: L('身边的东西：der / die / das'),
      objectives: [
        { id: 'things', text: L('认识 10 样身边的东西') },
        { id: 'article', text: L('会用 der / die / das 和 ein / eine') }
      ],
      cards: [
        { obj: 'things', title: L('身边的东西'), body: L('点每个词听一听，连 der / die / das 一起记。') },
        { obj: 'article', title: L('der / die / das，ein / eine'), body: L('der / die / das =「这个、那个」（特指），ein / eine =「一个」。阳性和中性用 ein（ein Tisch、ein Buch），阴性用 eine（eine Lampe）。复数没有「一个」，冠词一律 die。') }
      ],
      groups: { things: words('das Buch', 'die Handtasche', 'der Kugelschreiber', 'das Handy', 'der Schlüssel', 'der Regenschirm', 'das Auto', 'der Stuhl', 'der Tisch', 'das Haus') },
      quiz: [
        { obj: 'article', q: L('哪个是对的？'), options: ['eine Lampe', 'ein Lampe'], answer: 0 },
        { obj: 'article', q: L('哪个是对的？'), options: ['ein Buch', 'eine Buch'], answer: 0 },
        { obj: 'article', q: L('哪个是对的？'), options: ['der Tisch', 'die Tisch'], answer: 0 },
        { obj: 'article', q: L('哪个是对的？'), options: ['die Autos', 'das Autos'], answer: 0 },
        { obj: 'article', q: L('ein / eine 是什么意思？'), options: [L('一个'), L('这个（特指）'), L('很多')], answer: 0 },
        { obj: 'article', q: L('哪个是对的？'), options: ['ein Schlüssel', 'eine Schlüssel'], answer: 0 }
      ],
      perObjective: 4
    },
    {
      type: 'lesson',
      title: L('形容词和颜色'),
      objectives: [
        { id: 'adj', text: L('认识 12 个常用形容词') },
        { id: 'colors', text: L('认识 6 种颜色') },
        { id: 'agree', text: L('知道形容词放在名词前面要加词尾') }
      ],
      cards: [
        { obj: 'adj', title: L('常用形容词'), body: L('词典里写的是不加词尾的形式，放在 ist 后面就用这个形式：Das Auto ist neu。') },
        { obj: 'colors', title: L('颜色'), body: L('Der Apfel ist rot.（苹果是红的。）放在名词前面要加词尾：der rote Apfel。') },
        {
          obj: 'agree',
          title: L('形容词的两种位置'),
          body: L('放在 sein 后面：不加词尾（Das Haus ist groß）。放在名词前面：要加词尾（das große Haus、der rote Apfel、die neue Lampe）。词尾的完整规则比较多，先记住 der / die / das 后面加 -e。')
        }
      ],
      groups: {
        adj: words('gut', 'schlecht', 'groß (Ding)', 'klein (Ding)', 'neu', 'alt', 'teuer', 'billig (adj.)', 'jung', 'nett', 'schön (Ding)', 'hässlich'),
        colors: words('rot', 'blau', 'grün', 'weiß', 'schwarz', 'gelb')
      },
      quiz: [
        { obj: 'agree', q: L('「房子很大」怎么说？'), options: ['Das Haus ist groß.', 'Das Haus ist große.', 'Das große ist Haus.'], answer: 'Das Haus ist groß.' },
        { obj: 'agree', q: L('「红苹果」怎么说？'), options: ['der rote Apfel', 'der Apfel rote', 'der rot Apfel'], answer: 'der rote Apfel' },
        { obj: 'agree', q: L('「新灯」怎么说？'), options: ['die neue Lampe', 'die Lampe neue', 'die neu Lampe'], answer: 'die neue Lampe' },
        { obj: 'agree', q: L('形容词描述名词时放在哪里？'), options: [L('名词前面'), L('名词后面')], answer: 0 },
        { obj: 'agree', q: L('「车是蓝色的」怎么说？'), options: ['Das Auto ist blau.', 'Das Auto ist blaue.', 'Das blau Auto ist.'], answer: 'Das Auto ist blau.' }
      ],
      perObjective: 4
    },
    {
      type: 'lesson',
      title: L('吃的喝的'),
      objectives: [
        { id: 'food', text: L('认识 8 种吃的') },
        { id: 'drink', text: L('认识 4 种喝的') }
      ],
      cards: [
        { obj: 'food', title: L('吃的'), body: L('点每个词听一听，连 der / die / das 一起记。注意 das Brot（面包）和 das Ei（鸡蛋，ei 读「爱」）。') },
        { obj: 'drink', title: L('喝的'), body: L('das Wasser 的 W 读 v；点饮料时常说 Ein Wasser, bitte.（请来一杯水。）') }
      ],
      groups: {
        food: words('der Apfel', 'die Orange', 'die Banane', 'das Brot', 'der Reis', 'das Fleisch', 'der Fisch', 'das Ei'),
        drink: words('das Wasser', 'die Milch', 'der Kaffee', 'der Tee')
      },
      perObjective: 4
    },
    {
      type: 'lesson',
      title: L('常用动词'),
      objectives: [{ id: 'verbs', text: L('认识 12 个最常用的动词') }],
      cards: [
        {
          obj: 'verbs',
          title: L('动词原形：-en 结尾'),
          body: L('德语动词原形几乎都以 -en 结尾：machen、essen、gehen。用的时候要按人变位：ich esse（我吃）、er isst（他吃）。后面的骨架课会练 geben（给）的变位。')
        }
      ],
      groups: { verbs: words('essen', 'trinken', 'lesen', 'schreiben', 'gehen', 'kommen', 'kaufen', 'geben', 'sehen', 'machen', 'haben', 'sprechen') },
      perObjective: 8
    },
    {
      type: 'lesson',
      title: L('人称代词总表'),
      objectives: [
        { id: 'subject', text: L('认识主格：ich、du、er、sie、es、wir、ihr') },
        { id: 'object', text: L('认识宾格：mich、ihn、uns') },
        { id: 'possessive', text: L('认识所有格：mein、dein、sein、unser') },
        { id: 'use', text: L('知道「给我」是 mir，「它」要看名词的性') }
      ],
      cards: [
        {
          obj: 'subject',
          title: L('主格：做事的人'),
          body: L('ich（我）、du（你）、er（他）、sie（她）、es（它）、wir（我们）、ihr（你们）、sie（他们）。对陌生人说「您」用大写的 Sie，动词和「他们」一样：Sie sind。')
        },
        {
          obj: 'object',
          title: L('宾格：动作的对象'),
          body: L('「我」做宾语变成 mich，「他」变成 ihn，「我们」变成 uns：Er sieht mich（他看见我）。「它」要看名词的性：der Apfel → ihn，die Lampe → sie，das Buch → es。')
        },
        {
          obj: 'possessive',
          title: L('所有格：谁的'),
          body: L('mein、dein、sein、unser 放在名词前面，阴性名词要加 -e：mein Buch、meine Lampe。「她的」是 ihr / ihre。')
        },
        {
          obj: 'use',
          title: L('给谁：mir、dir、ihm'),
          body: L('「给我」是 mir（与格），不说 mich；其他人：dir（给你）、ihm（给他）、ihr（给她）、uns（给我们）、ihnen（给他们）。Er gibt mir das Buch.（他把书给我。）')
        }
      ],
      groups: {
        subject: words('ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr'),
        object: words('mich', 'ihn', 'uns'),
        possessive: words('mein', 'dein', 'unser')
      },
      quiz: [
        { obj: 'use', q: L('「他把书给我」怎么说？'), options: ['Er gibt mir das Buch.', 'Er gibt mich das Buch.', 'Er gibt ich das Buch.'], answer: 'Er gibt mir das Buch.' },
        { obj: 'use', q: L('「它（灯，die Lampe）」用哪个？'), options: ['sie', 'ihn', 'es'], answer: 'sie' },
        { obj: 'use', q: L('「它（苹果，der Apfel）」做宾语用哪个？'), options: ['ihn', 'es', 'sie'], answer: 'ihn' },
        { obj: 'use', q: L('「我的灯」怎么说？'), options: ['meine Lampe', 'mein Lampe', 'ich Lampe'], answer: 'meine Lampe' },
        { obj: 'use', q: L('「我们的房子（das Haus）」怎么说？'), options: ['unser Haus', 'unsere Haus', 'wir Haus'], answer: 'unser Haus' },
        { obj: 'use', q: L('Wir sind Studenten. 是谁？'), options: [L('我们'), L('他们'), L('你们')], answer: 0 },
        { obj: 'use', q: L('对陌生人说「您」用哪个？'), options: ['Sie', 'du', 'ihr'], answer: 'Sie' }
      ],
      perObjective: 3
    },
    {
      type: 'checkpoint',
      scope: 'words',
      from: 3,
      title: L('🏁 单词检查站'),
      cards: [{ title: L('前面学过的单词'), body: L('考第 4–10 格学过的单词和代词：听音选词、看词选意思。答对 80% 才能进入 sein 句。') }],
      quizSize: 15
    },
    {
      type: 'skeleton',
      skel: 'de1',
      part: 'A',
      title: L('骨架 1：A ist B（拆解 · 替换 · 代词）'),
      cards: [
        {
          obj: 'parts',
          title: L('主语 + sein + 形容词'),
          body: L('「A ist B」= A 是 / 很 B。中文说「她很高」不用「是」，德语一定要有 sein：Sie ist groß，不能说 Sie groß。形容词放在 ist 后面不加词尾。'),
          blocksOf: [{ c: { A: 'sie', B: 'grossP' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('换人：sein 跟着变'),
          body: L('ich bin、du bist、er / sie ist、wir sind、sie sind。形容词不变：Er ist groß，Sie ist groß，Wir sind groß。东西也一样：Das Haus ist neu。'),
          blocksOf: [
            { c: { A: 'ich', B: 'jung' }, form: 'pos' },
            { c: { A: 'wir', B: 'nett' }, form: 'pos' },
            { c: { A: 'haus', B: 'neu' }, form: 'pos' }
          ]
        },
        BUILD
      ]
    },
    {
      type: 'skeleton',
      skel: 'de1',
      part: 'B',
      title: L('骨架 1：否定 · 过去 · 扩句'),
      words: [{ w: 'sehr', gloss: L('非常') }, { w: 'auch' }],
      cards: [
        {
          obj: 'forms',
          title: L('否定加 nicht，过去用 war'),
          body: L('否定：nicht 放在形容词前面：Das ist nicht teuer。过去（描述以前的样子）：bin / ist → war，bist → warst，sind → waren。'),
          blocksOf: [
            { c: { A: 'sie', B: 'kleinP' }, form: 'neg' },
            { c: { A: 'wir', B: 'jung' }, form: 'past' },
            { c: { A: 'auto', B: 'teuer' }, form: 'pastNeg' }
          ]
        },
        { obj: 'expand', title: L('扩句：sehr、auch、名词前的形容词'), body: L('sehr 放在形容词前：sehr groß。auch 放在动词后：Ich bin auch groß。形容词描述名词时放在前面并加词尾：das rote Auto。') },
        BUILD_B('否定 · 过去')
      ]
    },
    {
      type: 'skeleton',
      skel: 'de7',
      part: 'A',
      title: L('骨架 7：Ist A B?（问句和回答）'),
      cards: [
        {
          obj: 'parts',
          title: L('动词放到句首'),
          body: L('Sie ist groß. → Ist sie groß? 德语的是非问句把动词放到最前面，主语跟在后面，句尾语调上扬。'),
          blocksOf: [{ c: { A: 'sie', B: 'grossP' }, form: 'q' }]
        },
        {
          obj: 'answer',
          title: L('回答：Ja / Nein，人称要换'),
          body: L('Bist du groß? → Ja, ich bin groß. / Nein, ich bin nicht groß.（问 du 答 ich）。问东西时回答用代词：Ist das Auto neu? → Ja, es ist neu。'),
        },
        {
          obj: 'pron',
          title: L('换人来问'),
          body: L('Bin ich…? Bist du…? Sind sie…? 动词跟着主语变，只是放到了句首。'),
          blocksOf: [{ c: { A: 'siePl', B: 'nett' }, form: 'q' }]
        },
        BUILD_Q
      ]
    },
    {
      type: 'skeleton',
      skel: 'de7',
      part: 'B',
      title: L('骨架 7：过去问句 · 否定问句 · 扩句'),
      words: words('jetzt'),
      cards: [
        {
          obj: 'forms',
          title: L('三种问法'),
          body: L('Ist es teuer?（现在）War es teuer?（过去）Ist es nicht teuer?（不是……吗？回答「是的，很贵」要说 Doch!）'),
          blocksOf: [
            { c: { A: 'du', B: 'grossP' }, form: 'pastQ' },
            { c: { A: 'auto', B: 'rot' }, form: 'negQ' }
          ]
        },
        { obj: 'expand', title: L('扩句：jetzt、sehr、auch'), body: L('Ist das Auto jetzt teuer?（那辆车现在贵吗？）Bist du sehr groß?（你个子很高吗？）') },
        { ...BUILD_Q, title: L('换词造问句（带时态）') }
      ]
    },
    {
      type: 'skeleton',
      skel: 'de2',
      part: 'A',
      title: L('骨架 2：Das ist mein Buch / Johanns Buch（谁的）'),
      cards: [
        {
          obj: 'parts',
          title: L('「谁的」都放在名词前面'),
          body: L('Das ist mein Buch.（这是我的书。）Das ist Johanns Buch.（这是约翰的书：人名加 -s，放在前面，没有撇号。）不能说 Das ist Johann Buch。'),
          blocksOf: [
            { c: { A: 'das', B: 'mein', C: 'buch' }, form: 'pos' },
            { c: { A: 'es', B: 'johann', C: 'auto' }, form: 'pos' }
          ]
        },
        {
          obj: 'pron',
          title: L('跟着东西变：mein / meine'),
          body: L('阳性、中性：mein Tisch、mein Buch；阴性：meine Tasche、meine Lampe。dein / deine、sein / seine、unser / unsere 都一样。Das ist 本身不变。'),
          blocksOf: [
            { c: { A: 'das', B: 'unser', C: 'lampe' }, form: 'pos' },
            { c: { A: 'das', B: 'sein', C: 'schluessel' }, form: 'pos' }
          ]
        },
        BUILD
      ]
    },
    {
      type: 'skeleton',
      skel: 'de2',
      part: 'B',
      title: L('骨架 2：否定 · 疑问 · 扩句'),
      words: words('wessen'),
      cards: [
        {
          obj: 'forms',
          title: L('ist nicht 和 Ist das …?'),
          body: L('Das ist nicht mein Buch.（这不是我的书。）Ist das deine Tasche?（这是你的包吗？动词放句首。）'),
          blocksOf: [{ c: { A: 'das', B: 'dein', C: 'tasche' }, form: 'q' }]
        },
        { obj: 'expand', title: L('扩句：形容词、Wem gehört …?、auch'), body: L('mein neues Buch（我的新书：形容词放在名词前面，加词尾）。问「谁的？」：Wem gehört das Auto?') },
        BUILD_B('否定 · 疑问')
      ]
    },
    {
      type: 'skeleton',
      skel: 'de8',
      part: 'A',
      title: L('骨架 8：复数 Die Äpfel sind rot'),
      cards: [
        {
          obj: 'parts',
          title: L('冠词、名词、动词变复数'),
          body: L('一个以上：der Apfel → die Äpfel，ist → sind。复数冠词一律是 die；名词的复数要一个一个记（Apfel → Äpfel，Buch → Bücher，Auto → Autos）。形容词放在 sind 后面不变。'),
          blocksOf: [{ c: { D: 'die', N: 'aepfel', B: 'rot' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('diese、meine 也一样'),
          body: L('diese Bücher（这些书），meine Häuser（我的房子）。复数不分阴阳性，词尾都是 -e。'),
          blocksOf: [{ c: { D: 'diese', N: 'autos', B: 'teuer' }, form: 'pos' }]
        },
        BUILD
      ]
    },
    {
      type: 'skeleton',
      skel: 'de8',
      part: 'B',
      title: L('骨架 8：否定 · 过去 · 疑问 · 扩句'),
      words: words('alle'),
      cards: [
        {
          obj: 'forms',
          title: L('sind nicht、waren、Sind …?'),
          body: L('Die Bücher sind nicht neu.（书不是新的。）Die Autos waren teuer.（那些车以前很贵。）Sind die Äpfel rot?'),
          blocksOf: [{ c: { D: 'diese', N: 'haeuser', B: 'klein' }, form: 'past' }]
        },
        { obj: 'expand', title: L('扩句：alle、地点、sehr'), body: L('Alle Äpfel sind rot.（所有苹果都是红的。）Die Bücher auf dem Tisch sind neu.（桌上的书是新的：地点放在名词后面。）') },
        BUILD_B('带时态')
      ]
    },
    {
      type: 'checkpoint',
      scope: 'skeleton',
      from: 11,
      title: L('🏁 检查站：sein 句'),
      cards: [{ title: L('四个 sein 骨架一起考'), body: L('骨架 1、7、2、8 混在一起考 15 题。答对 80% 才能进入动词句。') }],
      quizSize: 15
    },
    {
      type: 'skeleton',
      skel: 'de3',
      part: 'A',
      title: L('骨架 3：Ich gebe Johann den Apfel（geben 的变位）'),
      cards: [
        {
          obj: 'parts',
          title: L('谁 + 给 + 给谁 + 什么'),
          body: L('Ich gebe Johann den Apfel. 两个都是名词时，「给谁」（与格）在前，「给什么」（宾格）在后。der Apfel 做宾语变成 den Apfel；der Lehrer 做「给谁」变成 dem Lehrer，meine Mutter 变成 meiner Mutter。'),
          blocksOf: [{ c: { A: 'ich', R: 'johann', T: 'apfel' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('geben 跟着人变'),
          body: L('ich gebe、du gibst、er / sie gibt、wir geben、sie geben。du 和 er / sie 的 e 变成 i。'),
          blocksOf: [{ c: { A: 'sie', R: 'maria', T: 'buch' }, form: 'pos' }]
        },
        BUILD
      ]
    },
    {
      type: 'skeleton',
      skel: 'de3',
      part: 'B',
      title: L('骨架 3：否定 · 完成时 · 疑问'),
      words: words('jeden Tag'),
      cards: [
        {
          obj: 'forms',
          title: L('nicht 放在最后，完成时 habe … gegeben'),
          body: L('否定：Ich gebe ihm den Apfel nicht（nicht 放在句末）。疑问：动词放句首：Gibst du …? 过去（口语）：habe / hast / hat + … + gegeben，gegeben 放在最后。'),
          blocksOf: [
            { c: { A: 'er', R: 'lehrer', T: 'geld' }, form: 'neg' },
            { c: { A: 'du', R: 'johann', T: 'schluessel' }, form: 'q' },
            { c: { A: 'wir', R: 'mutter', T: 'apfel' }, form: 'past' }
          ]
        },
        { obj: 'expand', title: L('扩句：jeden Morgen、heute 放句首、形容词'), body: L('时间放在动词后面：Ich gebe Johann jeden Morgen den Apfel. 把时间放到句首，动词还是第二位：Heute gibt sie Maria das Buch.') },
        BUILD_B('否定 · 过去 · 疑问')
      ]
    },
    {
      type: 'skeleton',
      skel: 'de5',
      part: 'A',
      title: L('骨架 5：Er gibt ihn mir（两个代词）'),
      cards: [
        {
          obj: 'parts',
          title: L('「它」在前，「给谁」在后'),
          body: L('东西换成代词时，「它」（宾格）放在「给谁」（与格）前面：Er gibt ihn mir.（他把它给我。）和两个名词时的顺序正好相反。'),
          blocksOf: [{ c: { A: 'er', O: 'ich', T: 'apfel' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('「它」看性，「给谁」用与格'),
          body: L('「它」：der Apfel → ihn，die Tasche → sie，das Buch → es。「给谁」：mir、dir、ihm、ihr、uns、ihnen（不说 mich、dich）。'),
          blocksOf: [
            { c: { A: 'sie', O: 'er', T: 'buch' }, form: 'pos' },
            { c: { A: 'siePl', O: 'wir', T: 'tasche' }, form: 'pos' }
          ]
        },
        BUILD
      ]
    },
    {
      type: 'skeleton',
      skel: 'de5',
      part: 'B',
      title: L('骨架 5：否定 · 完成时 · 疑问 · 扩句'),
      words: words('morgen'),
      cards: [
        {
          obj: 'forms',
          title: L('nicht 放在最后'),
          body: L('Sie gibt es ihm nicht.（她不把它给他。）完成时：Sie haben ihn uns gegeben. 疑问：Gibst du ihn mir?'),
          blocksOf: [{ c: { A: 'sie', O: 'er', T: 'schluessel' }, form: 'neg' }]
        },
        { obj: 'expand', title: L('扩句：sofort、morgen、具体的东西'), body: L('Er gibt ihn mir sofort.（他马上把它给我。）把「它」换回具体的东西，「给谁」就回到前面：Sie geben uns den Schlüssel。') },
        BUILD_B('带时态')
      ]
    },
    {
      type: 'skeleton',
      skel: 'de9',
      part: 'A',
      title: L('骨架 9：können / wollen / müssen / werden + 动词'),
      cards: [
        {
          obj: 'parts',
          title: L('情态动词第二位，原形放最后'),
          body: L('Ich kann den Apfel essen.（能）Ich will das Buch lesen.（想）Ich muss nach Hause gehen.（必须）Ich werde das Auto kaufen.（将要）只有情态动词变位、放在第二位，后面的动词保持原形，放在句子最后。'),
          blocksOf: [{ c: { A: 'ich', M: 'koennen', V: 'essen' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('换人：只变情态动词'),
          body: L('ich will、du willst、er / sie will、wir wollen、sie wollen + … + 原形。注意 ich 和 er 的形式一样：ich kann / er kann。'),
          blocksOf: [{ c: { A: 'sie', M: 'wollen', V: 'lesen' }, form: 'pos' }]
        },
        BUILD
      ]
    },
    {
      type: 'skeleton',
      skel: 'de9',
      part: 'B',
      title: L('骨架 9：否定 · 疑问 · 扩句'),
      words: words('weil', 'heute'),
      cards: [
        {
          obj: 'forms',
          title: L('nicht 放在原形前面'),
          body: L('Ich kann den Apfel nicht essen（不能）、ich will nicht（不想）、ich muss nicht（不必）、ich werde nicht（不会）。疑问：情态动词放句首：Kannst du …? Willst du …?'),
          blocksOf: [
            { c: { A: 'wir', M: 'koennen', V: 'kaufen' }, form: 'neg' },
            { c: { A: 'er', M: 'wollen', V: 'gehen' }, form: 'q' }
          ]
        },
        { obj: 'expand', title: L('扩句：jetzt、heute、weil'), body: L('Sie will den Apfel essen, weil sie Hunger hat.（weil 引出原因，从句里的动词 hat 放到最后。）') },
        BUILD_B('否定 · 疑问')
      ]
    },
    {
      type: 'tense',
      tenses: ['present', 'perfect', 'praeteritum', 'future'],
      title: L('时态①：现在 · 过去 · 将来（12 金句）'),
      cards: [
        {
          obj: 'name',
          title: L('三个时间，动词怎么变'),
          body: L('现在时：gebe（经常、事实）。现在完成时：habe … gegeben（口语里说过去的事）。将来：werde … geben（werden + 原形）。点每句听一听。'),
          tenseOf: { id: 3, tenses: ['present', 'perfect', 'future'] }
        },
        {
          obj: 'build',
          title: L('sein 的过去：war'),
          body: L('Der Apfel ist rot → war rot（sein、haben 和情态动词说过去常用过去时）→ wird rot（werden：变成）。'),
          tenseOf: { id: 1, tenses: ['present', 'praeteritum', 'future'] }
        },
        {
          obj: 'listen',
          title: L('听出时态'),
          body: L('听动词：gebe / habe … gegeben / werde … geben。先听这几句，再做听力题。'),
          tenseOf: { id: 11, tenses: ['future', 'present', 'perfect'] }
        }
      ],
      perObjective: 3
    },
    {
      type: 'tense',
      tenses: ['present', 'praeteritum', 'should', 'polite'],
      title: L('时态②：情态动词的过去 · 应该 · 客气说法（12 金句）'),
      cards: [
        {
          obj: 'name',
          title: L('情态动词的过去：musste、konnte、wollte'),
          body: L('情态动词说过去一般用过去时：muss → musste，kann → konnte，will → wollte。原形还是放在最后。'),
          tenseOf: { id: 12, tenses: ['present', 'praeteritum'] }
        },
        {
          obj: 'build',
          title: L('客气地说：möchte'),
          body: L('Ich will…（我要）说得更客气是 Ich möchte…（我想……）。点菜、买东西时都用 möchte。'),
          tenseOf: { id: 10, tenses: ['present', 'polite'] }
        },
        {
          obj: 'listen',
          title: L('听出 muss 和 sollte'),
          body: L('听到 muss 是「必须」，sollte 是「应该」（建议），musste 是「当时必须」。'),
          tenseOf: { id: 9, tenses: ['present', 'praeteritum', 'should'] }
        }
      ],
      perObjective: 3
    },
    {
      type: 'tense',
      tenses: ['present', 'perfect', 'praeteritum', 'future', 'should', 'polite'],
      title: L('🏁 时态检查站（12 金句）'),
      cards: [{ title: L('六种说法一起考'), body: L('12 金句的六种时态和说法混在一起考 15 题：说出时态、看意思选句子、听句子选时态。答对 80% 才能参加毕业考试。') }],
      perObjective: 5
    },
    {
      type: 'final',
      title: L('🏆 棋盘①毕业考试'),
      cards: [{ title: L('毕业考试'), body: L('20 题，覆盖整个棋盘：单词、代词、7 个骨架句和 12 金句的时态。答对 80%（16 题）就毕业了！') }],
      quizSize: 20
    }
  ]
};
