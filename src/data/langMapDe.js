// 德语「语言地图」。内容为本项目原创，目前只写中文。

const S = '主语';
const V = '谓语';
const O = '宾语';
const M = '修饰';
const W = '同伴';
const P = '地点';
const T = '时间';
const ART = '冠词';
const PREP = '介词';

export const MAP_DE = {
  lang: 'de',
  posters: [
    {
      title: '德语发音',
      note: '德语基本怎么写就怎么读。要注意的是长短元音、变音 ä ö ü，以及 ei 读“爱”、ie 读“衣”。大字是字母，点它听单音；点右边听例词。',
      blocks: [
        { t: 'sounds', lang: 'de' },
        { t: 'sub', text: '重音落在哪' },
        {
          t: 'table',
          tpl: '1fr 1fr 1fr',
          colTones: ['cyan', 'green', 'rose'],
          rows: [
            [['Name', '一般在第一个音节'], ['verstehen', 'be- ge- ver- 等前缀不重读'], ['Universität', '-tät、-ion、-ieren 等外来词尾重读']],
            [['Fenster', 'FENS-ter'], ['bekommen', 'be-KOM-men'], ['Information', 'in-for-ma-TION']]
          ]
        }
      ]
    },
    {
      title: '一分钟看懂德语句子',
      note: '彩色是词，灰色虚线框是冠词和介词这类小词。点词读单个词，点中文读整句。',
      blocks: [
        {
          t: 'ladder',
          lines: [
            { parts: [[S, 'Ich'], [V, 'habe'], [O, 'Bier'], [V, 'getrunken.']], cn: '我喝了啤酒。' },
            { parts: [[S, 'Ich'], [V, 'habe'], [M, 'kaltes'], [O, 'Bier'], [V, 'getrunken.']], cn: '我喝了冰啤酒。' },
            { parts: [[S, 'Ich'], [V, 'habe'], [PREP, 'mit'], [ART, 'einem'], [W, 'Freund'], [M, 'kaltes'], [O, 'Bier'], [V, 'getrunken.']], cn: '我和一个朋友喝了冰啤酒。' },
            {
              parts: [[S, 'Ich'], [V, 'habe'], [PREP, 'mit'], [ART, 'einem'], [W, 'Freund'], [PREP, 'in'], [ART, 'der'], [P, 'Bar'], [M, 'kaltes'], [O, 'Bier'], [V, 'getrunken.']],
              cn: '我和一个朋友在酒吧喝了冰啤酒。'
            },
            {
              parts: [[S, 'Ich'], [V, 'habe'], [PREP, 'um'], [T, 'acht'], [PREP, 'mit'], [ART, 'einem'], [W, 'Freund'], [PREP, 'in'], [ART, 'der'], [P, 'Bar'], [M, 'kaltes'], [O, 'Bier'], [V, 'getrunken.']],
              cn: '我八点和一个朋友在酒吧喝了冰啤酒。'
            }
          ],
          foot: '德语的动词像一个框：变位的 habe 放在第二位，过去分词 getrunken 放在句子最后，其他内容都夹在中间。夹在中间的顺序一般是 时间 → 和谁 / 怎么样 → 地点（um acht → mit einem Freund → in der Bar）。形容词放在名词前面，还要加词尾（kaltes Bier）。'
        }
      ]
    },
    {
      title: '一张图看懂德语动词',
      note: '德语动词按「谁做」变词尾，原形几乎都以 -en 结尾。Sie（大写）是“您”，动词和“他们”一样。',
      blocks: [
        {
          t: 'table',
          tpl: '3.6rem 1fr 1fr 1fr',
          heads: ['现在时', '规则 做', '词干带 t 工作', 'e → i 说'],
          headTones: ['gray', 'cyan', 'green', 'pink'],
          colTones: ['gray', 'cyan', 'green', 'pink'],
          small: true,
          rows: [
            ['原形', ['machen'], ['arbeiten'], ['sprechen']],
            ['我 ich', ['mache'], ['arbeite'], ['spreche']],
            ['你 du', ['machst'], ['arbeitest'], ['sprichst']],
            ['他 er', ['macht'], ['arbeitet'], ['spricht']],
            ['我们 wir', ['machen'], ['arbeiten'], ['sprechen']],
            ['你们 ihr', ['macht'], ['arbeitet'], ['sprecht']],
            ['他们 sie', ['machen'], ['arbeiten'], ['sprechen']]
          ]
        },
        { t: 'sub', text: '四个最常用的不规则动词（现在时）' },
        {
          t: 'table',
          tpl: '3.6rem repeat(4, 1fr)',
          heads: ['', 'sein 是', 'haben 有', 'werden 变成', 'können 能'],
          headTones: ['gray', 'rose', 'amber', 'sky', 'violet'],
          colTones: ['gray', 'rose', 'amber', 'sky', 'violet'],
          small: true,
          rows: [
            ['我 ich', ['bin'], ['habe'], ['werde'], ['kann']],
            ['你 du', ['bist'], ['hast'], ['wirst'], ['kannst']],
            ['他 er', ['ist'], ['hat'], ['wird'], ['kann']],
            ['我们', ['sind'], ['haben'], ['werden'], ['können']],
            ['他们', ['sind'], ['haben'], ['werden'], ['können']]
          ]
        },
        { t: 'sub', text: '时态（以 ich 我 为例）' },
        {
          t: 'table',
          tpl: 'repeat(4, 1fr)',
          heads: ['现在', '完成（口语说过去）', '过去（书面）', '将来'],
          headTones: ['cyan', 'rose', 'amber', 'green'],
          colTones: ['cyan', 'rose', 'amber', 'green'],
          small: true,
          rows: [
            [['ich mache', '我做'], ['ich habe gemacht', '我做了'], ['ich machte', '我做了（书面）'], ['ich werde machen', '我要做']],
            [['ich esse', '我吃'], ['ich habe gegessen', '我吃了'], ['ich aß', '我吃了（书面）'], ['ich werde essen', '我要吃']],
            [['ich fahre', '我开车 / 去'], ['ich bin gefahren', '我去了（移动用 sein）'], ['ich fuhr', '我去了（书面）'], ['ich werde fahren', '我要去']],
            [['ich bin', '我是'], ['ich bin gewesen', '我曾经是'], ['ich war', '我那时是（口语也常用）'], ['ich werde sein', '我将是']]
          ]
        }
      ]
    },
    {
      title: '德语的小零件',
      note: '每句话都会用到的词，数量不多。德语最难的一点是冠词跟着「格」变，下面第二张表要多看几遍。',
      blocks: [
        { t: 'sub', text: '人称' },
        {
          t: 'table',
          tpl: 'repeat(4, 1fr)',
          colTones: ['rose', 'amber', 'sky', 'violet'],
          rows: [
            [['ich', '我'], ['du', '你'], ['er', '他'], ['sie', '她']],
            [['wir', '我们'], ['ihr', '你们'], ['sie', '他们'], ['Sie', '您（大写）']],
            [['mein', '我的'], ['dein', '你的'], ['sein', '他的'], ['unser', '我们的']]
          ]
        },
        { t: 'sub', text: '三种性、四个格：冠词跟着变' },
        {
          t: 'table',
          tpl: '4.2rem repeat(4, 1fr)',
          heads: ['', '阳性', '阴性', '中性', '复数'],
          headTones: ['gray', 'sky', 'pink', 'green', 'amber'],
          colTones: ['gray', 'sky', 'pink', 'green', 'amber'],
          small: true,
          rows: [
            ['谁（主格）', ['der'], ['die'], ['das'], ['die']],
            ['什么（宾格）', ['den'], ['die'], ['das'], ['die']],
            ['给谁（与格）', ['dem'], ['der'], ['dem'], ['den']],
            ['一个', ['ein'], ['eine'], ['ein'], ['（没有）']],
            ['例', ['der Tisch', '桌子'], ['die Lampe', '灯'], ['das Buch', '书'], ['die Bücher', '书（复数）']]
          ]
        },
        { t: 'sub', text: '介词 + 冠词 = 一个词' },
        {
          t: 'table',
          tpl: 'repeat(4, 1fr)',
          colTones: ['sky', 'pink', 'green', 'amber'],
          rows: [
            [['im', 'in + dem'], ['am', 'an + dem'], ['ins', 'in + das'], ['zum', 'zu + dem']],
            [['zur', 'zu + der'], ['vom', 'von + dem'], ['beim', 'bei + dem'], ['ans', 'an + das']]
          ]
        },
        { t: 'sub', text: '这 / 那 / 这里 / 那里' },
        {
          t: 'table',
          tpl: '2.6rem repeat(3, 1fr)',
          heads: ['', '阳性', '阴性', '中性'],
          headTones: ['gray', 'sky', 'pink', 'green'],
          colTones: ['gray', 'sky', 'pink', 'green'],
          small: true,
          rows: [
            ['这个', ['dieser'], ['diese'], ['dieses']],
            ['地方', ['hier', '这里'], ['da', '那里'], ['dort', '那边']]
          ]
        },
        { t: 'sub', text: '疑问词（都以 w 开头）' },
        {
          t: 'table',
          tpl: 'repeat(4, 1fr)',
          colTones: ['sky', 'pink', 'green', 'amber'],
          rows: [
            [['was', '什么'], ['wer', '谁'], ['wo', '哪里'], ['wann', '什么时候']],
            [['warum', '为什么'], ['wie', '怎么'], ['welcher', '哪个'], ['wie viel', '多少']]
          ]
        }
      ]
    },
    {
      title: '介词一览',
      note: '介词放在名词前面，说明地点、时间、方向和关系。介词后面的名词要用宾格或与格，先跟着例句记。点词读单个词，点中文读整句。',
      blocks: [
        {
          t: 'usage',
          items: [
            { p: 'in', rows: [['在…里面', 'Ich bin im Büro.', '我在办公室。'], ['去…里面（宾格）', 'Ich gehe ins Kino.', '我去电影院。'], ['月份、季节', 'Ich habe im Mai Geburtstag.', '我五月过生日。']] },
            { p: 'an', rows: [['在…旁边 / 边上', 'Das Bild hängt an der Wand.', '画挂在墙上。'], ['星期几、日期', 'Am Montag arbeite ich.', '星期一我上班。']] },
            { p: 'auf', rows: [['在…上面', 'Das Buch liegt auf dem Tisch.', '书在桌子上。'], ['用某种语言', 'Sag es auf Deutsch.', '用德语说。']] },
            { p: 'mit', rows: [['和谁一起', 'Ich wohne mit meiner Familie.', '我和家人一起住。'], ['用、乘坐', 'Ich fahre mit dem Bus.', '我坐公交车去。']] },
            { p: 'nach', rows: [['去（城市、国家）', 'Ich fliege nach Berlin.', '我飞去柏林。'], ['在…之后', 'Nach dem Essen trinke ich Kaffee.', '饭后我喝咖啡。'], ['回家', 'Ich gehe nach Hause.', '我回家。']] },
            { p: 'zu', rows: [['去（人、地方）', 'Ich gehe zum Arzt.', '我去看医生。'], ['在家', 'Ich bin zu Hause.', '我在家。']] },
            { p: 'aus / von', rows: [['来自', 'Ich komme aus China.', '我来自中国。'], ['…的、从…', 'Das ist ein Geschenk von Anna.', '这是安娜送的礼物。']] },
            { p: 'bei', rows: [['在某人那里', 'Ich wohne bei meinen Eltern.', '我住在父母家。'], ['在…公司工作', 'Er arbeitet bei Siemens.', '他在西门子工作。']] },
            { p: 'für / ohne', rows: [['给、为了', 'Das ist für dich.', '这是给你的。'], ['没有', 'Kaffee ohne Zucker.', '不加糖的咖啡。']] },
            { p: 'um', rows: [['几点', 'Wir essen um zwölf.', '我们十二点吃饭。'], ['围绕', 'Wir sitzen um den Tisch.', '我们围着桌子坐。']] },
            { p: 'und / aber / oder', rows: [['和', 'Brot und Milch.', '面包和牛奶。'], ['但是', 'Es ist klein, aber gut.', '它小，但是好。'], ['或者', 'Tee oder Kaffee?', '茶还是咖啡？']] },
            { p: 'nicht / kein', rows: [['不（动词、形容词）', 'Ich spreche nicht gut Deutsch.', '我德语说得不好。'], ['没有（名词）', 'Ich habe kein Auto.', '我没有车。']] }
          ]
        }
      ]
    }
  ]
};
