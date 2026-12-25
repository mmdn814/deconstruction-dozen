// 巴西葡语「语言地图」。内容为本项目原创，目前只写中文。

const S = '主语';
const V = '谓语';
const O = '宾语';
const M = '修饰';
const W = '同伴';
const P = '地点';
const T = '时间';
const ART = '冠词';
const PREP = '介词';

export const MAP_PT = {
  lang: 'pt',
  posters: [
    {
      title: '巴西葡语发音',
      note: '葡语基本怎么写就怎么读，但比西语多了鼻元音和开口、闭口的 e / o。大字是字母，点它听单音；点右边听例词。',
      blocks: [
        { t: 'sounds', lang: 'pt' },
        { t: 'sub', text: '重音落在哪' },
        {
          t: 'table',
          tpl: '1fr 1fr 1fr',
          colTones: ['cyan', 'green', 'rose'],
          rows: [
            [['casa', 'a / e / o（加 s）、em 结尾：倒数第二'], ['falar', 'i / u / l / r / z 等结尾：最后一个'], ['café', '有重音符号或 ~：听符号的']],
            [['homem', 'HO-mem'], ['Brasil', 'bra-SIL'], ['irmã', 'ir-MÃ']]
          ]
        }
      ]
    },
    {
      title: '一分钟看懂葡语句子',
      note: '彩色是词，灰色虚线框是冠词和介词这类小词。点词读单个词，点中文读整句。',
      blocks: [
        {
          t: 'ladder',
          lines: [
            { parts: [[S, 'Eu'], [V, 'bebi'], [O, 'cerveja.']], cn: '我喝了啤酒。' },
            { parts: [[S, 'Eu'], [V, 'bebi'], [ART, 'uma'], [O, 'cerveja'], [M, 'gelada.']], cn: '我喝了一杯冰啤酒。' },
            { parts: [[S, 'Eu'], [V, 'bebi'], [ART, 'uma'], [O, 'cerveja'], [M, 'gelada'], [PREP, 'com'], [ART, 'um'], [W, 'amigo.']], cn: '我和一个朋友喝了冰啤酒。' },
            {
              parts: [[S, 'Eu'], [V, 'bebi'], [ART, 'uma'], [O, 'cerveja'], [M, 'gelada'], [PREP, 'com'], [ART, 'um'], [W, 'amigo'], [PREP, 'no'], [P, 'bar.']],
              cn: '我和一个朋友在酒吧喝了冰啤酒。'
            },
            {
              parts: [[S, 'Eu'], [V, 'bebi'], [ART, 'uma'], [O, 'cerveja'], [M, 'gelada'], [PREP, 'com'], [ART, 'um'], [W, 'amigo'], [PREP, 'no'], [P, 'bar'], [PREP, 'às'], [T, 'oito.']],
              cn: '我八点和一个朋友在酒吧喝了冰啤酒。'
            }
          ],
          foot: '顺序和中文、英语接近：谁 → 做 → 什么。不同点：形容词放在名词后面（cerveja gelada）；名词分阴阳性，冠词跟着变（um / uma）；介词常和冠词合成一个词（em + o = no，a + as = às）；动词词尾已经说明了是谁，所以 Eu 常常省掉。'
        }
      ]
    },
    {
      title: '一张图看懂葡语动词',
      note: '葡语动词按「谁做」变词尾。三类规则动词，各看一个就会一大片。巴西口语里“你”用 você，动词和“他”一样。',
      blocks: [
        {
          t: 'table',
          tpl: '3.6rem 1fr 1fr 1fr',
          heads: ['现在时', '-ar 说', '-er 吃', '-ir 分开'],
          headTones: ['gray', 'cyan', 'green', 'pink'],
          colTones: ['gray', 'cyan', 'green', 'pink'],
          small: true,
          rows: [
            ['原形', ['falar'], ['comer'], ['partir']],
            ['我 eu', ['falo'], ['como'], ['parto']],
            ['你 você', ['fala'], ['come'], ['parte']],
            ['他 ele', ['fala'], ['come'], ['parte']],
            ['我们 nós', ['falamos'], ['comemos'], ['partimos']],
            ['他们 eles', ['falam'], ['comem'], ['partem']]
          ]
        },
        { t: 'sub', text: '四个最常用的不规则动词（现在时）' },
        {
          t: 'table',
          tpl: '3.6rem repeat(4, 1fr)',
          heads: ['', 'ser 是', 'estar 在', 'ter 有', 'ir 去'],
          headTones: ['gray', 'rose', 'amber', 'sky', 'violet'],
          colTones: ['gray', 'rose', 'amber', 'sky', 'violet'],
          small: true,
          rows: [
            ['我 eu', ['sou'], ['estou'], ['tenho'], ['vou']],
            ['你 você', ['é'], ['está'], ['tem'], ['vai']],
            ['他 ele', ['é'], ['está'], ['tem'], ['vai']],
            ['我们', ['somos'], ['estamos'], ['temos'], ['vamos']],
            ['他们', ['são'], ['estão'], ['têm'], ['vão']]
          ]
        },
        { t: 'sub', text: '时态（以 eu 我 为例）' },
        {
          t: 'table',
          tpl: 'repeat(4, 1fr)',
          heads: ['现在', '过去（做了）', '过去（那时常）', '将来'],
          headTones: ['cyan', 'rose', 'amber', 'green'],
          colTones: ['cyan', 'rose', 'amber', 'green'],
          small: true,
          rows: [
            [['falo', '我说'], ['falei', '我说了'], ['falava', '我那时常说'], ['vou falar', '我要说']],
            [['como', '我吃'], ['comi', '我吃了'], ['comia', '我那时常吃'], ['vou comer', '我要吃']],
            [['parto', '我出发'], ['parti', '我出发了'], ['partia', '我那时常出发'], ['vou partir', '我要出发']],
            [['estou comendo', '我正在吃'], ['já comi', '我已经吃了'], ['não como', '我不吃'], ['comerei', '我将吃（书面）']]
          ]
        }
      ]
    },
    {
      title: '葡语的小零件',
      note: '每句话都会用到的词，数量不多。',
      blocks: [
        { t: 'sub', text: '人称' },
        {
          t: 'table',
          tpl: 'repeat(4, 1fr)',
          colTones: ['rose', 'amber', 'sky', 'violet'],
          rows: [
            [['eu', '我'], ['você', '你'], ['ele', '他'], ['ela', '她']],
            [['nós', '我们'], ['a gente', '我们（口语）'], ['vocês', '你们'], ['eles', '他们']],
            [['meu', '我的'], ['seu', '你的 / 他的'], ['dele', '他的'], ['nosso', '我们的']]
          ]
        },
        { t: 'sub', text: '名词分阴阳性，冠词跟着变' },
        {
          t: 'table',
          tpl: '2.6rem repeat(4, 1fr)',
          heads: ['', '阳性单数', '阴性单数', '阳性复数', '阴性复数'],
          headTones: ['gray', 'sky', 'pink', 'sky', 'pink'],
          colTones: ['gray', 'sky', 'pink', 'sky', 'pink'],
          small: true,
          rows: [
            ['那个', ['o'], ['a'], ['os'], ['as']],
            ['一个', ['um'], ['uma'], ['uns'], ['umas']],
            ['例', ['o livro', '书'], ['a casa', '房子'], ['os livros'], ['as casas']],
            ['形容词', ['vermelho', '红的'], ['vermelha'], ['vermelhos'], ['vermelhas']]
          ]
        },
        { t: 'sub', text: '介词 + 冠词 = 一个词' },
        {
          t: 'table',
          tpl: '2.6rem repeat(4, 1fr)',
          heads: ['', '+ o', '+ a', '+ os', '+ as'],
          headTones: ['gray', 'sky', 'pink', 'sky', 'pink'],
          colTones: ['gray', 'sky', 'pink', 'sky', 'pink'],
          small: true,
          rows: [
            ['de', ['do'], ['da'], ['dos'], ['das']],
            ['em', ['no'], ['na'], ['nos'], ['nas']],
            ['a', ['ao'], ['à'], ['aos'], ['às']],
            ['por', ['pelo'], ['pela'], ['pelos'], ['pelas']]
          ]
        },
        { t: 'sub', text: '这 / 那 / 那边' },
        {
          t: 'table',
          tpl: '2.6rem repeat(3, 1fr)',
          heads: ['', '近', '中', '远'],
          headTones: ['gray', 'sky', 'pink', 'green'],
          colTones: ['gray', 'sky', 'pink', 'green'],
          small: true,
          rows: [
            ['阳性', ['este', '这个'], ['esse', '那个'], ['aquele', '那边那个']],
            ['阴性', ['esta'], ['essa'], ['aquela']],
            ['地方', ['aqui', '这里'], ['aí', '那里'], ['lá', '那边']]
          ]
        },
        { t: 'sub', text: '疑问词' },
        {
          t: 'table',
          tpl: 'repeat(4, 1fr)',
          colTones: ['sky', 'pink', 'green', 'amber'],
          rows: [
            [['o que', '什么'], ['quem', '谁'], ['onde', '哪里'], ['quando', '什么时候']],
            [['por que', '为什么'], ['como', '怎么'], ['qual', '哪个'], ['quanto', '多少']]
          ]
        }
      ]
    },
    {
      title: '介词一览',
      note: '介词放在名词前面，说明地点、时间、方向和关系。每个介词第一行是最常用的意思。点词读单个词，点中文读整句。',
      blocks: [
        {
          t: 'usage',
          items: [
            { p: 'a', rows: [['去往', 'Vou à escola.', '我去学校。'], ['几点钟', 'Almoçamos às duas.', '我们两点吃午饭。']] },
            { p: 'para', rows: [['给、为了', 'Isto é para você.', '这是给你的。'], ['去往（口语）', 'Vou para casa.', '我回家。'], ['目的', 'Estudo para aprender.', '我学习是为了学会。']] },
            { p: 'de', rows: [['…的', 'O livro da Ana.', '安娜的书。'], ['从…来', 'Sou da China.', '我来自中国。'], ['材料、内容', 'Um copo de água.', '一杯水。']] },
            { p: 'em', rows: [['在…里 / 上', 'Estou em casa.', '我在家。'], ['em + o = no', 'O livro está no carro.', '书在车里。'], ['月份、年份', 'Nasci em maio.', '我五月出生。']] },
            { p: 'com', rows: [['和谁一起', 'Moro com a minha família.', '我和家人一起住。'], ['带着、用', 'Café com leite.', '加奶的咖啡。']] },
            { p: 'sem', rows: [['没有、不带', 'Água sem gás.', '不带气的水。']] },
            { p: 'por', rows: [['因为', 'Obrigado pela ajuda.', '谢谢你的帮助。'], ['经过、沿着', 'Passeio pelo parque.', '我在公园散步。']] },
            { p: 'de … até', rows: [['从 / 到', 'Trabalho das nove até as cinco.', '我从九点工作到五点。']] },
            { p: 'sobre', rows: [['在…上面', 'O livro está sobre a mesa.', '书在桌子上。'], ['关于', 'Um livro sobre o Brasil.', '一本关于巴西的书。']] },
            { p: 'entre', rows: [['在…之间', 'Fica entre o banco e o bar.', '它在银行和酒吧之间。']] },
            { p: 'e / mas / ou', rows: [['和', 'Pão e leite.', '面包和牛奶。'], ['但是', 'É pequeno, mas é bom.', '它小，但是好。'], ['或者', 'Chá ou café?', '茶还是咖啡？']] },
            { p: 'não', rows: [['不（放在动词前）', 'Não falo português.', '我不会说葡萄牙语。']] }
          ]
        }
      ]
    }
  ]
};
