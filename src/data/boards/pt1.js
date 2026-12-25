// 葡语（巴西）棋盘①「30 天读懂葡语」：规则和其他棋盘一样（讲 → 练 → 复习 → 考试，答对 80% 前进，考不过退回上一格）。
// 发音占第 2–3 格（口元音、鼻元音和重音；巴西口音的辅音和 r / rr），重点放在单词、
// 句子结构（骨架句：ser、阴阳性和单复数、dar 的变位、宾语代词放在动词前）和时态（12 金句）。
// 文字按中文写，英 / 日 / 西译文在 pt1Text.js 里按中文原文查表（L 会自动带上）。
// 单词课只写葡语单词：释义、录音和复习卡都从葡语词库里自动取。
import { PT1_TEXT } from './pt1Text.js';

const L = (zh) => ({ zh, ...(PT1_TEXT[zh] || {}) });
const vowel = (sym, cat, i, zh) => ({ w: `/${sym}/`, audio: `audio/phonemes/pt/${cat}_${i}.mp3`, gloss: L(zh) });
const cons = (sym, ex, zh) => ({ w: `/${sym}/`, ex, gloss: L(zh) });
const pair = (w, alt, zh) => ({ w, alts: [alt], gloss: L(zh) });
const words = (...ws) => ws.map((w) => ({ w }));
const BUILD = { obj: 'build', title: L('动手换词造句'), body: L('至少造对 5 个不同的句子再进入练习。') };
const BUILD_Q = { obj: 'build', title: L('动手换词造问句'), body: L('至少造对 5 个不同的问句再进入练习。') };
const BUILD_B = (what) => {
  const w = PT1_TEXT[what] || {};
  return {
    obj: 'build',
    title: { zh: `换词造句（${what}）`, en: `Build sentences (${w.en})`, ja: `入れ替えて作文（${w.ja}）`, es: `Construye frases (${w.es})` },
    body: L('至少造对 5 个不同的句子再进入练习。')
  };
};

export const PT_BOARD_1 = {
  id: 'pt-1',
  lang: 'pt',
  title: L('棋盘①：30 天读懂葡语'),
  passRate: 0.8,
  zones: [
    { from: 1, to: 3, color: 'violet', name: L('认识葡语和发音') },
    { from: 4, to: 11, color: 'sky', name: L('第一批词和代词') },
    { from: 12, to: 20, color: 'emerald', name: L('ser 句（是 / 很）') },
    { from: 21, to: 26, color: 'amber', name: L('动词句') },
    { from: 27, to: 30, color: 'rose', name: L('时态（12 金句）') }
  ],
  squares: [
    {
      type: 'intro',
      title: L('认识葡语'),
      objectives: [
        { id: 'letters', text: L('知道葡语基本「怎么写就怎么读」，重音符号和 ~ 很重要') },
        { id: 'order', text: L('知道葡语的语序，以及主语常常省略') },
        { id: 'gender', text: L('知道名词分阳性（o）和阴性（a）') },
        { id: 'forms', text: L('知道动词跟着人变：sou / é / somos / são') }
      ],
      cards: [
        {
          obj: 'letters',
          title: L('看着字母就能读'),
          body: L('葡语的拼写和发音大体对应，学会规则就能读出大多数单词。比西语多两样：鼻元音（ã、õ、词尾 -m）和开口 / 闭口的 é ê、ó ô。巴西还有自己的口音：ti / di 读「七 / 吉」，词首 r 读「喝」。'),
          examples: [{ word: 'obrigado', gloss: L('谢谢：词尾 o 读 u') }]
        },
        {
          obj: 'order',
          title: L('主语 → 动词 → 宾语，主语常省略'),
          body: L('葡语和中文一样是「谁 + 做什么 + 对什么」：Eu como a maçã（我吃苹果）。动词词尾已经说明了是谁，所以 Eu 常常不说：Como a maçã 也是「我吃苹果」。'),
          examples: [{ word: 'comer', gloss: L('吃：eu como（我吃）') }]
        },
        {
          obj: 'gender',
          title: L('阳性 o，阴性 a'),
          body: L('每个名词都有「性」：o livro（书，阳性），a casa（房子，阴性）。一般 -o 结尾是阳性，-a 结尾是阴性。形容词也要跟着变：o livro novo，a casa nova。'),
          examples: [{ word: 'a casa', gloss: L('房子：阴性') }]
        },
        {
          obj: 'forms',
          title: L('动词跟着人变'),
          body: L('中文「是」从来不变，葡语却要变：eu sou、você é、ele é、nós somos、eles são。巴西口语里「你」用 você，动词和「他」一样。这是葡语最重要的规则，后面的骨架课会反复练。'),
          examples: [{ word: 'ter', gloss: L('有：eu tenho（我有）') }]
        }
      ],
      quiz: [
        { obj: 'letters', q: L('葡语的拼写和发音对应吗？'), options: [L('大体对应，学会规则就能读'), L('完全不对应，每个词都要死记')], answer: 0 },
        { obj: 'letters', q: L('pão 里的 ã 怎么读？'), options: [L('带鼻音'), L('和普通的 a 一样')], answer: 0 },
        { obj: 'letters', q: L('巴西口音里 dia 的 d 读什么？'), options: [L('像「吉」'), L('像「的」'), L('不发音')], answer: 0 },
        { obj: 'order', q: L('「我吃苹果」怎么排？'), options: ['Eu como a maçã.', 'Eu a maçã como.', 'Como eu maçã a.'], answer: 0 },
        { obj: 'order', q: L('Como a maçã. 是谁在吃？'), options: [L('我（动词词尾 -o 说明了）'), L('看不出来'), L('他')], answer: 0 },
        { obj: 'gender', q: L('casa 是阳性还是阴性？'), options: [L('阴性：a casa'), L('阳性：o casa')], answer: 0 },
        { obj: 'gender', q: L('livro 前面用什么？'), options: ['o', 'a'], answer: 'o' },
        { obj: 'gender', q: L('「新房子」怎么说？'), options: ['a casa nova', 'a casa novo', 'o casa nova'], answer: 'a casa nova' },
        { obj: 'forms', q: L('「他是」怎么说？'), options: ['ele é', 'ele sou', 'ele são'], answer: 'ele é' },
        { obj: 'forms', q: L('「我是」怎么说？'), options: ['eu sou', 'eu é', 'eu somos'], answer: 'eu sou' },
        { obj: 'forms', q: L('「他们是」怎么说？'), options: ['eles são', 'eles é', 'eles somos'], answer: 'eles são' }
      ],
      perObjective: 2
    },
    {
      type: 'lesson',
      title: L('元音、鼻元音和重音'),
      objectives: [
        { id: 'vowels', text: L('听出 7 个口元音（开口 é ó，闭口 ê ô）') },
        { id: 'nasal', text: L('听出鼻元音 ã、ão、em、im、om、um') },
        { id: 'pairs', text: L('分辨 avó / avô、sábia / sabiá 这类词') }
      ],
      cards: [
        {
          obj: 'vowels',
          title: L('7 个口元音'),
          body: L('a、i、u 和中文差不多。e 和 o 各有两种：é ó 是开口（嘴张大），ê ô 是闭口（嘴唇收紧）。另外，词尾不重读的 e 读 i（nome），o 读 u（livro）。点每个音听一听。')
        },
        {
          obj: 'nasal',
          title: L('鼻元音：声音从鼻子出来'),
          body: L('看到 ~（ã、õ），或者 m / n 在音节末尾（bem、sim、bom、um），元音就要带鼻音，m / n 本身不读出来。最常见的是 -ão：não、pão。'),
          examples: [{ word: 'pão', gloss: L('面包') }, { word: 'mãe', gloss: L('妈妈') }]
        },
        {
          obj: 'pairs',
          title: L('差一个符号，意思就变'),
          body: L('avó（奶奶，开口）和 avô（爷爷，闭口）；sábia（聪明的，重音在前）和 sabiá（画眉鸟，重音在后）。多听几遍再做听辨题。'),
          examples: [{ word: 'avó', gloss: L('奶奶 / 外婆') }, { word: 'avô', gloss: L('爷爷 / 外公') }]
        }
      ],
      groups: {
        vowels: [
          vowel('a', 'pt_vowels', 0, 'casa 的 a'),
          vowel('ɛ', 'pt_vowels', 1, 'é：开口（café）'),
          vowel('e', 'pt_vowels', 2, 'ê：闭口（você）'),
          vowel('i', 'pt_vowels', 3, 'vida 的 i'),
          vowel('ɔ', 'pt_vowels', 4, 'ó：开口（avó）'),
          vowel('o', 'pt_vowels', 5, 'ô：闭口（avô）'),
          vowel('u', 'pt_vowels', 6, 'tudo 的 u')
        ],
        nasal: [
          vowel('ɐ̃', 'pt_nasal', 0, 'ã：鼻音「昂」（irmã）'),
          vowel('ɐ̃w̃', 'pt_nasal', 1, 'ão：「昂」滑向「乌」（pão）'),
          vowel('ẽj̃', 'pt_nasal', 4, 'em：词尾读「恩衣」（também）'),
          vowel('ĩ', 'pt_nasal', 5, 'im：鼻音「因」（sim）'),
          vowel('õ', 'pt_nasal', 6, 'om：鼻音「嗡」（bom）'),
          vowel('ũ', 'pt_nasal', 7, 'um：鼻音「乌恩」（um）')
        ],
        pairs: [
          pair('avó', 'avô', '奶奶（开口 ó）'),
          pair('avô', 'avó', '爷爷（闭口 ô）'),
          pair('sábia', 'sabiá', '聪明的（重音在前）'),
          pair('sabiá', 'sábia', '画眉鸟（重音在后）')
        ]
      },
      perObjective: 3
    },
    {
      type: 'lesson',
      title: L('巴西口音的辅音和 r / rr'),
      objectives: [
        { id: 'special', text: L('读对 ti / di、lh / nh、ch、j、ç 这些音') },
        { id: 'r', text: L('分清中间的 r（弹一下）和词首 r / rr（喉音「喝」）') },
        { id: 'pairs', text: L('分辨 caro / carro、caça / casa 这类词') },
        { id: 'rules', text: L('知道 h 不发音、词尾 l 读「乌」、元音间 s 读 z') }
      ],
      cards: [
        {
          obj: 'special',
          title: L('最有巴西味的几个音'),
          body: L('ti、di 和词尾的 te、de 读「七、吉」（leite、cidade）；lh 像「粒」，nh 像「尼」（trabalho、vinho）；ch / x 像英语 sh（chave）；j / ge gi 像英语 measure 里的 s（gente）；ç 永远读 s（açúcar）。'),
          examples: [{ word: 'cidade', gloss: L('城市：de 读「吉」') }, { word: 'chave', gloss: L('钥匙：ch 读 sh') }]
        },
        {
          obj: 'r',
          title: L('r 有两种读法'),
          body: L('两个元音中间的单个 r：舌尖轻弹一下（caro、para）。词首的 r 和双写 rr：巴西读成喉咙里的「喝」，不打舌（Rio、carro）。词尾的 r 常常很轻（falar）。'),
          examples: [{ word: 'carro', gloss: L('车：rr 读「喝」') }]
        },
        {
          obj: 'pairs',
          title: L('听辨：只差一个辅音'),
          body: L('caro（贵）和 carro（车）；caça（打猎，ç 读 s）和 casa（房子，s 读 z）。'),
          examples: [{ word: 'caro' }, { word: 'carro' }]
        },
        {
          obj: 'rules',
          title: L('三条小规则'),
          body: L('h 永远不发音（hotel）；音节末尾的 l 读「乌」（Brasil 读「布拉焦乌」）；两个元音中间的单个 s 读 z（mesa），想读 s 要写 ss 或 ç。'),
          examples: [{ word: 'Brasil', gloss: L('巴西：词尾 l 读「乌」') }]
        }
      ],
      groups: {
        special: [
          cons('tʃ', 'leite', 'ti / te：读「七」（leite）'),
          cons('dʒ', 'cidade', 'di / de：读「吉」（cidade）'),
          cons('ʎ', 'trabalho', 'lh：像「粒」（trabalho）'),
          cons('ɲ', 'vinho', 'nh：像「尼」（vinho）'),
          cons('ʃ', 'chave', 'ch / x：像 sh（chave）'),
          cons('ʒ', 'gente', 'j / ge gi：像 measure 的 s（gente）'),
          cons('s', 'açúcar', 'ç / ce ci：读 s（açúcar）'),
          cons('z', 'mesa', '元音间的 s：读 z（mesa）')
        ],
        r: [cons('ɾ', 'caro', '中间的 r：舌尖弹一下（caro）'), cons('h', 'carro', '词首 r / rr：喉音「喝」（carro）'), cons('w', 'Brasil', '词尾 l：读「乌」（Brasil）')],
        pairs: [pair('caro', 'carro', '贵（单个 r）'), pair('carro', 'caro', '车（rr）'), pair('caça', 'casa', '打猎（ç 读 s）'), pair('casa', 'caça', '房子（s 读 z）')]
      },
      quiz: [
        { obj: 'rules', q: L('hotel 的 h 读吗？'), options: [L('不读'), L('读')], answer: 0 },
        { obj: 'rules', q: L('Brasil 词尾的 l 读什么？'), options: [L('像「乌」'), L('像「了」'), L('不读')], answer: 0 },
        { obj: 'rules', q: L('mesa 的 s 读什么？'), options: ['/z/', '/s/', '/ʃ/'], answer: '/z/' },
        { obj: 'rules', q: L('想在两个元音之间读 /s/，要写成？'), options: [L('ss 或 ç'), L('单个 s'), 'z'], answer: 0 },
        { obj: 'rules', q: L('leite 词尾的 te 读什么？'), options: [L('像「七」'), L('像「特」')], answer: 0 },
        { obj: 'rules', q: L('ç 读什么？'), options: ['/s/', '/k/', '/tʃ/'], answer: '/s/' }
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
        { obj: 'greet', title: L('每天都用的寒暄'), body: L('点每句听一听。男生说 obrigado，女生说 obrigada（谢谢）。bom dia 用到中午，晚上用 boa noite。') },
        {
          obj: 'intro',
          title: L('自我介绍'),
          body: L('Olá, eu me chamo Li.（你好，我叫小李。）Muito prazer.（很高兴认识你。）问别人：Como você se chama?（你叫什么名字？）Como vai você?（你好吗？）回答：Estou bem.（我很好。）')
        },
        { obj: 'numbers', title: L('um 到 dez'), body: L('注意 um / uma（一）和 dois / duas（二）分阴阳性：um livro，uma casa。seis 的 s、sete 的 te（读「七」）。') }
      ],
      groups: {
        greet: words('olá', 'bom dia', 'boa noite', 'tchau', 'obrigado', 'de nada', 'por favor', 'desculpa', 'com licença'),
        intro: words('muito prazer', 'eu me chamo', 'como você se chama', 'como vai você', 'estou bem'),
        numbers: words('um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez')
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
        { obj: 'people', title: L('人'), body: L('男的用 -o / o，女的用 -a / a：o menino（男孩）、a menina（女孩）。') },
        { obj: 'family', title: L('家人'), body: L('o avô（爷爷，闭口 ô）和 a avó（奶奶，开口 ó）只差一个符号。阳性复数可以指男女都有：os pais = 父母。') }
      ],
      groups: {
        people: words('o homem', 'a mulher', 'o menino', 'a menina', 'a criança', 'o amigo', 'o professor', 'o estudante'),
        family: words('o pai', 'a mãe', 'o irmão', 'a irmã', 'o avô', 'a avó', 'o filho', 'a filha')
      },
      perObjective: 4
    },
    {
      type: 'lesson',
      title: L('身边的东西：o / a'),
      objectives: [
        { id: 'things', text: L('认识 10 样身边的东西') },
        { id: 'article', text: L('会用 o / a 和 um / uma') }
      ],
      cards: [
        { obj: 'things', title: L('身边的东西'), body: L('点每个词听一听，连 o / a 一起记。') },
        { obj: 'article', title: L('o / a，um / uma'), body: L('o / a =「这个、那个」（特指），um / uma =「一个」。阳性 o livro → um livro，阴性 a mesa → uma mesa。复数：os livros、as mesas。') }
      ],
      groups: { things: words('o livro', 'a bolsa', 'a caneta', 'o celular', 'a chave', 'o guarda-chuva', 'o carro', 'a cadeira', 'a mesa', 'a casa') },
      quiz: [
        { obj: 'article', q: L('哪个是对的？'), options: ['uma mesa', 'um mesa'], answer: 0 },
        { obj: 'article', q: L('哪个是对的？'), options: ['um livro', 'uma livro'], answer: 0 },
        { obj: 'article', q: L('哪个是对的？'), options: ['a cadeira', 'o cadeira'], answer: 0 },
        { obj: 'article', q: L('哪个是对的？'), options: ['os carros', 'as carros'], answer: 0 },
        { obj: 'article', q: L('um / uma 是什么意思？'), options: [L('一个'), L('这个（特指）'), L('很多')], answer: 0 },
        { obj: 'article', q: L('哪个是对的？'), options: ['uma chave', 'um chave'], answer: 0 }
      ],
      perObjective: 4
    },
    {
      type: 'lesson',
      title: L('形容词和颜色'),
      objectives: [
        { id: 'adj', text: L('认识 12 个常用形容词') },
        { id: 'colors', text: L('认识 6 种颜色') },
        { id: 'agree', text: L('形容词跟着名词变阴阳性和单复数') }
      ],
      cards: [
        { obj: 'adj', title: L('常用形容词'), body: L('词典里写的是阳性单数（-o）。') },
        { obj: 'colors', title: L('颜色'), body: L('颜色放在名词后面：a maçã vermelha（红苹果）。') },
        {
          obj: 'agree',
          title: L('形容词要「配对」'),
          body: L('-o 结尾的形容词有四种形式：o carro vermelho、a casa vermelha、os carros vermelhos、as casas vermelhas。-e、-m 或辅音结尾的不分阴阳，只变复数：grande → grandes，jovem → jovens，azul → azuis。')
        }
      ],
      groups: {
        adj: words('bom', 'mau', 'grande', 'pequeno', 'novo', 'velho', 'caro', 'barato', 'alto', 'baixo', 'jovem', 'simpático'),
        colors: words('vermelho', 'azul', 'verde', 'branco', 'preto', 'amarelo')
      },
      quiz: [
        { obj: 'agree', q: L('「红房子」怎么说？'), options: ['a casa vermelha', 'a casa vermelho', 'a vermelha casa'], answer: 'a casa vermelha' },
        { obj: 'agree', q: L('「新书（复数）」怎么说？'), options: ['os livros novos', 'os livros novo', 'os livros novas'], answer: 'os livros novos' },
        { obj: 'agree', q: L('「大房子（复数）」怎么说？'), options: ['as casas grandes', 'as casas granda', 'as casas grande'], answer: 'as casas grandes' },
        { obj: 'agree', q: L('形容词一般放在哪里？'), options: [L('名词后面'), L('名词前面')], answer: 0 },
        { obj: 'agree', q: L('「蓝色的车」怎么说？'), options: ['o carro azul', 'o carro azula', 'o azul carro'], answer: 'o carro azul' }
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
        { obj: 'food', title: L('吃的'), body: L('点每个词听一听，连 o / a 一起记。注意 pão（面包）的鼻音 -ão。') },
        { obj: 'drink', title: L('喝的'), body: L('巴西说 café 时常常指小杯的黑咖啡；加奶是 café com leite。') }
      ],
      groups: {
        food: words('a maçã', 'a laranja', 'a banana', 'o pão', 'o arroz', 'a carne', 'o peixe', 'o ovo'),
        drink: words('a água', 'o leite', 'o café', 'o chá')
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
          title: L('动词原形：-ar、-er、-ir'),
          body: L('葡语动词原形都以 -ar、-er、-ir 结尾：falar、comer、partir。用的时候要按人变位：eu como（我吃）、ele come（他吃）。后面的骨架课会练 dar（给）的变位。')
        }
      ],
      groups: { verbs: words('comer', 'beber', 'ler', 'escrever', 'ir', 'vir', 'comprar', 'dar', 'ver', 'querer', 'ter', 'falar') },
      perObjective: 8
    },
    {
      type: 'lesson',
      title: L('人称代词总表'),
      objectives: [
        { id: 'subject', text: L('认识主格：eu、você、ele、ela、nós、eles、vocês') },
        { id: 'object', text: L('认识宾格：me、nos，以及 o / a（它）') },
        { id: 'possessive', text: L('认识所有格：meu、seu、nosso、deles') },
        { id: 'use', text: L('知道它们放在哪里，para 后面用 mim') }
      ],
      cards: [
        {
          obj: 'subject',
          title: L('主格：做事的人'),
          body: L('巴西口语里「你」用 você，「你们」用 vocês，动词和「他 / 他们」一样：você é、vocês são。口语里「我们」还常说 a gente。因为动词已经说明了是谁，主格常常省略。')
        },
        {
          obj: 'object',
          title: L('宾格：放在动词前面'),
          body: L('巴西习惯把宾格代词放在动词前面：Ele me dá（他给我）、Ela o compra（她买它）。o 指阳性的东西，a 指阴性的东西。')
        },
        {
          obj: 'possessive',
          title: L('所有格：谁的'),
          body: L('meu、seu、nosso 放在名词前面，还要配阴阳：meu livro、minha casa。「他的、他们的」常用 dele、deles，放在名词后面：o carro dele（他的车）。')
        },
        {
          obj: 'use',
          title: L('para 后面用 mim'),
          body: L('「给我」说 para mim，不说 para eu；其他人照常：para você、para ele、para nós。')
        }
      ],
      groups: {
        subject: words('eu', 'você', 'ele', 'ela', 'nós', 'eles', 'vocês'),
        object: words('me', 'nos'),
        possessive: words('meu', 'seu', 'nosso', 'deles')
      },
      quiz: [
        { obj: 'use', q: L('「她买它（书）」怎么说？'), options: ['Ela o compra.', 'Ela compra o.', 'Ela a compra o.'], answer: 'Ela o compra.' },
        { obj: 'use', q: L('「它（钥匙，阴性）」用哪个？'), options: ['a', 'o'], answer: 'a' },
        { obj: 'use', q: L('「给我」怎么说？'), options: ['para mim', 'para eu', 'para me'], answer: 'para mim' },
        { obj: 'use', q: L('「我的房子」怎么说？'), options: ['minha casa', 'meu casa', 'eu casa'], answer: 'minha casa' },
        { obj: 'use', q: L('「他的车」怎么说？'), options: ['o carro dele', 'o dele carro', 'o carro ele'], answer: 'o carro dele' },
        { obj: 'use', q: L('Somos estudantes. 是谁？'), options: [L('我们（somos 说明了）'), L('他们'), L('看不出来')], answer: 0 },
        { obj: 'use', q: L('巴西口语里「你」最常用？'), options: ['você', 'tu', 'vós'], answer: 'você' }
      ],
      perObjective: 3
    },
    {
      type: 'checkpoint',
      scope: 'words',
      from: 3,
      title: L('🏁 单词检查站'),
      cards: [{ title: L('前面学过的单词'), body: L('考第 4–10 格学过的单词和代词：听音选词、看词选意思。答对 80% 才能进入 ser 句。') }],
      quizSize: 15
    },
    {
      type: 'skeleton',
      skel: 'pt1',
      part: 'A',
      title: L('骨架 1：A é B（拆解 · 替换 · 代词）'),
      cards: [
        {
          obj: 'parts',
          title: L('主语 + ser + 形容词'),
          body: L('「A é B」= A 是 / 很 B。中文说「她很高」不用「是」，葡语一定要有 ser：Ela é alta，不能说 Ela alta。'),
          blocksOf: [{ c: { A: 'ela', B: 'alto' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('换人：ser 和形容词都跟着变'),
          body: L('eu sou、você é、ele / ela é、nós somos、eles são。形容词也要配：Ele é alto，Ela é alta，Nós somos altos。东西也一样：A casa é nova。'),
          blocksOf: [
            { c: { A: 'eu', B: 'jovem' }, form: 'pos' },
            { c: { A: 'nos', B: 'simpatico' }, form: 'pos' },
            { c: { A: 'casa', B: 'novo' }, form: 'pos' }
          ]
        },
        BUILD
      ]
    },
    {
      type: 'skeleton',
      skel: 'pt1',
      part: 'B',
      title: L('骨架 1：否定 · 过去 · 扩句'),
      words: [{ w: 'muito', gloss: L('非常') }, { w: 'também' }],
      cards: [
        {
          obj: 'forms',
          title: L('否定加 não，过去用 era'),
          body: L('否定：在动词前面加 não：Não é caro。过去（描述以前的样子）：sou / é → era，somos → éramos，são → eram。'),
          blocksOf: [
            { c: { A: 'ela', B: 'baixo' }, form: 'neg' },
            { c: { A: 'nos', B: 'jovem' }, form: 'past' },
            { c: { A: 'carro', B: 'caro' }, form: 'pastNeg' }
          ]
        },
        { obj: 'expand', title: L('扩句：muito、também、名词后的形容词'), body: L('muito 放在形容词前：muito alta。também 放在动词前：Eu também sou alto。形容词描述名词时放在后面：o carro vermelho。') },
        BUILD_B('否定 · 过去')
      ]
    },
    {
      type: 'skeleton',
      skel: 'pt7',
      part: 'A',
      title: L('骨架 7：A é B?（问句和回答）'),
      cards: [
        {
          obj: 'parts',
          title: L('语序不变，句尾升调'),
          body: L('Ela é alta. → Ela é alta? 巴西葡语的问句一般不倒装，也不加倒问号 ¿，只把句尾的语调升高。'),
          blocksOf: [{ c: { A: 'ela', B: 'alto' }, form: 'q' }]
        },
        {
          obj: 'answer',
          title: L('回答：Sim / Não，人称要换'),
          body: L('Você é alto? → Sim, sou alto. / Não, não sou alto.（问 você 答 eu，主语一般省略）。否定回答有两个 não：第一个是「不」，第二个是「不是」。')
        },
        {
          obj: 'pron',
          title: L('换人来问'),
          body: L('Eu sou…? Você é…? Eles são…? ser 和形容词都跟着主语变。'),
          blocksOf: [{ c: { A: 'eles', B: 'simpatico' }, form: 'q' }]
        },
        BUILD_Q
      ]
    },
    {
      type: 'skeleton',
      skel: 'pt7',
      part: 'B',
      title: L('骨架 7：过去问句 · 否定问句 · 扩句'),
      words: words('agora'),
      cards: [
        {
          obj: 'forms',
          title: L('三种问法'),
          body: L('É caro?（现在）Era caro?（过去）Não é caro?（不是……吗？）'),
          blocksOf: [
            { c: { A: 'voce', B: 'alto' }, form: 'pastQ' },
            { c: { A: 'carro', B: 'vermelho' }, form: 'negQ' }
          ]
        },
        { obj: 'expand', title: L('扩句：agora、muito、também'), body: L('O carro é caro agora?（那辆车现在贵吗？）Você é muito alto?（你个子很高吗？）') },
        { ...BUILD_Q, title: L('换词造问句（带时态）') }
      ]
    },
    {
      type: 'skeleton',
      skel: 'pt2',
      part: 'A',
      title: L('骨架 2：meu livro / o livro do João（谁的）'),
      cards: [
        {
          obj: 'parts',
          title: L('meu 在前，do João 在后'),
          body: L('Este é meu livro.（这是我的书。）É o livro do João.（这是若昂的书：「若昂的」放在后面，de + o = do。）不能说 João livro。'),
          blocksOf: [
            { c: { A: 'este', B: 'meu', C: 'livro' }, form: 'pos' },
            { c: { A: 'it', B: 'joao', C: 'carro' }, form: 'pos' }
          ]
        },
        {
          obj: 'pron',
          title: L('跟着东西变阴阳：este / esta、meu / minha'),
          body: L('阳性：este livro、meu carro；阴性：esta casa、minha mesa。「他的」常说 dele，放在后面：a chave dele。'),
          blocksOf: [
            { c: { A: 'este', B: 'nosso', C: 'casa' }, form: 'pos' },
            { c: { A: 'esse', B: 'dele', C: 'chave' }, form: 'pos' }
          ]
        },
        BUILD
      ]
    },
    {
      type: 'skeleton',
      skel: 'pt2',
      part: 'B',
      title: L('骨架 2：否定 · 疑问 · 扩句'),
      words: words('de quem'),
      cards: [
        {
          obj: 'forms',
          title: L('não é 和 …?'),
          body: L('Este não é meu livro.（这不是我的书。）Esta é sua chave?（这是你的钥匙吗？）'),
          blocksOf: [{ c: { A: 'este', B: 'seu', C: 'chave' }, form: 'q' }]
        },
        { obj: 'expand', title: L('扩句：形容词、De quem?、também'), body: L('meu livro novo（我的新书：形容词放最后）。问「谁的？」：De quem é o carro?') },
        BUILD_B('否定 · 疑问')
      ]
    },
    {
      type: 'skeleton',
      skel: 'pt8',
      part: 'A',
      title: L('骨架 8：复数 As maçãs são vermelhas'),
      cards: [
        {
          obj: 'parts',
          title: L('全部变复数'),
          body: L('一个以上：a maçã → as maçãs，é → são，vermelha → vermelhas。冠词、名词、动词、形容词都要变。'),
          blocksOf: [{ c: { D: 'os', N: 'macas', B: 'vermelho' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('estes / estas，esses / essas'),
          body: L('estes livros（这些书），essas casas（那些房子）。这些词也要配阴阳。'),
          blocksOf: [{ c: { D: 'esses', N: 'carros', B: 'caro' }, form: 'pos' }]
        },
        BUILD
      ]
    },
    {
      type: 'skeleton',
      skel: 'pt8',
      part: 'B',
      title: L('骨架 8：否定 · 过去 · 疑问 · 扩句'),
      words: words('todos'),
      cards: [
        {
          obj: 'forms',
          title: L('não são、eram、…?'),
          body: L('Os livros não são novos.（书不是新的。）Os carros eram caros.（那些车以前很贵。）As maçãs são vermelhas?'),
          blocksOf: [{ c: { D: 'estes', N: 'casas', B: 'pequeno' }, form: 'past' }]
        },
        { obj: 'expand', title: L('扩句：todos、地点、muito'), body: L('Todas as maçãs são vermelhas.（所有苹果都是红的。）Os livros da mesa são novos.（桌上的书是新的：地点放在名词后面，de + a = da。）') },
        BUILD_B('带时态')
      ]
    },
    {
      type: 'checkpoint',
      scope: 'skeleton',
      from: 11,
      title: L('🏁 检查站：ser 句'),
      cards: [{ title: L('四个 ser 骨架一起考'), body: L('骨架 1、7、2、8 混在一起考 15 题。答对 80% 才能进入动词句。') }],
      quizSize: 15
    },
    {
      type: 'skeleton',
      skel: 'pt3',
      part: 'A',
      title: L('骨架 3：Eu dou a maçã para o João（dar 的变位）'),
      cards: [
        {
          obj: 'parts',
          title: L('谁 + 给 + 什么 + para 谁'),
          body: L('Eu dou a maçã para o João. 给谁用 para（口语常说成 pra），放在最后；人名前常加冠词 o / a。和西语不同，不用在动词前再加 le。'),
          blocksOf: [{ c: { A: 'eu', R: 'joao', T: 'maca' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('dar 跟着人变'),
          body: L('eu dou、você / ele / ela dá、nós damos、eles dão。'),
          blocksOf: [{ c: { A: 'ela', R: 'maria', T: 'livro' }, form: 'pos' }]
        },
        BUILD
      ]
    },
    {
      type: 'skeleton',
      skel: 'pt3',
      part: 'B',
      title: L('骨架 3：否定 · 过去 dei / deu · 疑问'),
      words: words('todos os dias'),
      cards: [
        {
          obj: 'forms',
          title: L('não 放在动词前面'),
          body: L('否定：Eu não dou…（不说 Eu dou não）。疑问：语序不变，加问号、句尾升调：Você dá…? 过去：eu dei、você / ele deu、nós demos、eles deram。'),
          blocksOf: [
            { c: { A: 'ele', R: 'professor', T: 'dinheiro' }, form: 'neg' },
            { c: { A: 'voce', R: 'joao', T: 'chave' }, form: 'q' },
            { c: { A: 'nos', R: 'mae', T: 'maca' }, form: 'past' }
          ]
        },
        { obj: 'expand', title: L('扩句：todos os dias、地点、形容词'), body: L('时间和地点一般放在句尾：Eu dou a maçã para o João todos os dias. Ela dá um livro para a Maria na escola.') },
        BUILD_B('否定 · 过去 · 疑问')
      ]
    },
    {
      type: 'skeleton',
      skel: 'pt5',
      part: 'A',
      title: L('骨架 5：Ele a dá para mim（代词放在动词前）'),
      cards: [
        {
          obj: 'parts',
          title: L('「它」放在动词前面'),
          body: L('东西换成代词时，巴西习惯把 o / a 放在动词前面：Ele a dá para mim.（他把它给我。）不说 Ele dá a para mim。o 指阳性的东西，a 指阴性的东西。'),
          blocksOf: [{ c: { A: 'ele', O: 'eu', T: 'maca' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('para mim，para você，para ele'),
          body: L('「给我」是 para mim（不说 para eu），其他人照常：para você、para ele、para nós、para eles。口语里巴西人也常干脆省掉「它」：Ele dá pra mim。'),
          blocksOf: [
            { c: { A: 'ela', O: 'ele', T: 'livro' }, form: 'pos' },
            { c: { A: 'eles', O: 'nos', T: 'chave' }, form: 'pos' }
          ]
        },
        BUILD
      ]
    },
    {
      type: 'skeleton',
      skel: 'pt5',
      part: 'B',
      title: L('骨架 5：否定 · 过去 · 疑问 · 扩句'),
      words: words('amanhã'),
      cards: [
        {
          obj: 'forms',
          title: L('não 放在代词前面'),
          body: L('Ela não o dá para ele.（她不把它给他。）过去：Eles a deram para nós. 疑问：Você o dá para mim?'),
          blocksOf: [{ c: { A: 'ela', O: 'ele', T: 'dinheiro' }, form: 'neg' }]
        },
        { obj: 'expand', title: L('扩句：logo、amanhã、具体的东西'), body: L('Ele o dá para mim logo.（他马上把它给我。）把 a 换回具体的东西，它就回到动词后面：Eles dão a chave para nós。') },
        BUILD_B('带时态')
      ]
    },
    {
      type: 'skeleton',
      skel: 'pt9',
      part: 'A',
      title: L('骨架 9：poder / querer / ter que / ir + 动词'),
      cards: [
        {
          obj: 'parts',
          title: L('变位的情态 + 动词原形'),
          body: L('Posso comer a maçã.（能）Quero ler o livro.（想）Tenho que ir para casa.（必须）Vou comprar o carro.（打算）只有前面的词变位，后面的动词保持原形；ter 后面要加 que，ir 后面什么都不加（不像西语 voy a）。'),
          blocksOf: [{ c: { A: 'eu', M: 'poder', V: 'comer' }, form: 'pos' }]
        },
        {
          obj: 'pron',
          title: L('换人：只变第一个动词'),
          body: L('eu quero、você / ela quer、nós queremos、eles querem + 原形。'),
          blocksOf: [{ c: { A: 'ela', M: 'querer', V: 'ler' }, form: 'pos' }]
        },
        BUILD
      ]
    },
    {
      type: 'skeleton',
      skel: 'pt9',
      part: 'B',
      title: L('骨架 9：否定 · 疑问 · 扩句'),
      words: words('porque', 'hoje'),
      cards: [
        {
          obj: 'forms',
          title: L('não 放在第一个动词前'),
          body: L('Não posso（不能）、não quero（不想）、não tenho que（不必）、não vou（不打算）。疑问：Você pode…? Você quer…?'),
          blocksOf: [
            { c: { A: 'nos', M: 'poder', V: 'comprar' }, form: 'neg' },
            { c: { A: 'ele', M: 'querer', V: 'ir' }, form: 'q' }
          ]
        },
        { obj: 'expand', title: L('扩句：agora、hoje、porque'), body: L('Ela quer comer a maçã porque está com fome.（porque 引出原因，放在后面。）') },
        BUILD_B('否定 · 疑问')
      ]
    },
    {
      type: 'tense',
      tenses: ['present', 'past', 'imperfect', 'future'],
      title: L('时态①：现在 · 过去 · 将来（12 金句）'),
      cards: [
        {
          obj: 'name',
          title: L('三个时间，动词怎么变'),
          body: L('现在时：dou（经常、事实）。简单过去时：dei（某个时候做完了）。将来：vou dar（ir + 原形，打算、将要）。点每句听一听。'),
          tenseOf: { id: 3, tenses: ['present', 'past', 'future'] }
        },
        {
          obj: 'build',
          title: L('ser 的过去：era（描述以前的样子）'),
          body: L('A maçã é vermelha → era vermelha（过去未完成时，描述过去的状态）→ vai ficar vermelha。'),
          tenseOf: { id: 1, tenses: ['present', 'imperfect', 'future'] }
        },
        {
          obj: 'listen',
          title: L('听出时态'),
          body: L('听动词：dou / dei / vou dar。先听这几句，再做听力题。'),
          tenseOf: { id: 11, tenses: ['future', 'present', 'past'] }
        }
      ],
      perObjective: 3
    },
    {
      type: 'tense',
      tenses: ['present', 'progressive', 'past', 'polite'],
      title: L('时态②：进行时 · 礼貌说法（12 金句）'),
      cards: [
        {
          obj: 'name',
          title: L('正在做：estar + -ndo'),
          body: L('进行时：estar + -ando / -endo，表示正在做：Eu estou dando…（我正在给）。巴西口语非常爱用进行时。'),
          tenseOf: { id: 3, tenses: ['present', 'progressive'] }
        },
        {
          obj: 'build',
          title: L('客气地说：gostaria de'),
          body: L('Eu quero…（我想要）说得更客气是 Eu gostaria de…（我想……，注意要加 de）。'),
          tenseOf: { id: 10, tenses: ['present', 'polite'] }
        },
        {
          obj: 'listen',
          title: L('听出 estou 和 dei'),
          body: L('听到 estou / está / estamos + -ndo 是进行时，听到 dei / demos 是过去。'),
          tenseOf: { id: 4, tenses: ['past', 'progressive'] }
        }
      ],
      perObjective: 3
    },
    {
      type: 'tense',
      tenses: ['present', 'past', 'imperfect', 'future', 'progressive', 'polite'],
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
