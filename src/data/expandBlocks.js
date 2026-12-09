// 「扩句」180 句的色块：EXPAND_BLOCKS[语言][金句编号][第几层]，顺序和 drills.js 里的 expand 一致。
// 写法：x(角色, 原文标记, '母语释义（用 | 分开）', 日语罗马字)
//   原文标记里 {文字:角色} 表示块里的修饰成分（带颜色下划线），[文字] 表示助词（红色下划线）。
//   释义顺序：学日语 中|英|西，学英语 中|日|西，学西语 中|英|日。
//   g(...) 是句子里省略掉的主语（虚线框，不算进原文）。

const ORDER = { ja: ['zh', 'en', 'es'], en: ['zh', 'ja', 'es'], es: ['zh', 'en', 'ja'] };
const maker = (lang) => {
  const gl = (s) => Object.fromEntries(s.split('|').map((v, i) => [ORDER[lang][i], v.trim()]));
  const x = (r, m, g, rd) => ({ r, m, g: gl(g), ...(rd ? { rd } : {}) });
  const g = (t, gloss) => ({ r: 'subj', m: t, g: gl(gloss), ghost: true });
  return { x, g };
};

// ---------- 日语 ----------
const J = maker('ja');
const jx = J.x;
const jWatashi = jx('topic', '私[は]', '我|I|yo', 'watashi wa');
const jGhostWatashi = J.g('（私は）', '我（省略）|I (left out)|yo (omitido)');
const jDesu = jx('be', 'です。', '是（礼貌）|is (polite)|es (cortés)', 'desu');
const jDesuKa = jx('be', 'です[か？]', '是……吗？|is it…?|¿es…?', 'desu ka');
const jAgemasu = (en, es) => jx('verb', 'あげます。', `给|${en}|${es}`, 'agemasu');
const jAkai = jx('comp', '赤い', '红的|red|roja', 'akai');
const jJohnNi = jx('recv', 'ジョン[に]', '给约翰|to John|a John', 'jon ni');
const jKareNi = jx('recv', '彼[に]', '给他|to him|a él', 'kare ni');
const jKanojoNi = jx('recv', '彼女[に]', '给她|to her|a ella', 'kanojo ni');
const jSoreO = jx('obj', 'それ[を]', '它|it|eso', 'sore o');
const jAkaiRingoO = jx('obj', '{赤い:attr}リンゴ[を]', '红苹果|the red apple|la manzana roja', 'akai ringo o');
const jMaiasa = jx('time', '毎朝', '每天早上|every morning|todas las mañanas', 'maiasa');
const jGakkou = jx('place', '学校[で]', '在学校|at school|en la escuela', 'gakkou de');
const jHakoBiggest = jx('obj', '{箱の中で:attr}{一番大きい:attr}リンゴ[を]', '箱子里最大的苹果|the biggest apple in the box|la manzana más grande de la caja', 'hako no naka de ichiban ookii ringo o');
const jSonoHonO = jx('obj', '{その:attr}本[を]', '那本书|that book|ese libro', 'sono hon o');
const jSugu = jx('adv', 'すぐ', '马上|right away|enseguida', 'sugu');
const jKanojoWa = jx('topic', '彼女[は]', '她|she|ella', 'kanojo wa');
const jTegamiO = jx('obj', '{その:attr}手紙[を]', '那封信|that letter|esa carta', 'sono tegami o');
const jWatashimasu = jx('verb', '渡します。', '交给|hands|entrega', 'watashimasu');
const jEgao = jx('adv', '笑顔[で]', '笑着|with a smile|con una sonrisa', 'egao de');
const jAkaiRingo = jx('comp', '{赤い:attr}リンゴ', '红苹果|a red apple|una manzana roja', 'akai ringo');
const jAomoriRingo = jx('comp', '{青森の:attr}{赤い:attr}リンゴ', '青森产的红苹果|a red apple from Aomori|una manzana roja de Aomori', 'aomori no akai ringo');
const jAkakatta = jx('comp', '赤かった', '红的（过去）|red (in the past)|roja (en pasado)', 'akakatta');
const jAmakuteAkakatta = jx('comp', '甘くて赤かった', '又甜又红（过去）|sweet and red (in the past)|dulce y roja (en pasado)', 'amakute akakatta');
const jNakereba = jx('aux', 'なければなりません。', '必须|must|tengo que', 'nakereba narimasen');
const jKagiO = jx('obj', '鍵[を]', '钥匙|the key|la llave', 'kagi o');
const jWatasa = jx('verb', '渡さ', '交给|hand over|entregar', 'watasa');
const jKyou = jx('time', '今日', '今天|today|hoy', 'kyou');
const jAge = jx('verb', 'あげ', '给|give|dar', 'age');
const jTaiDesu = jx('aux', 'たいです。', '想|want to|quiero', 'tai desu');
const jKonoHonO = jx('obj', '{この:attr}本[を]', '这本书|this book|este libro', 'kono hon o');
const jAshita = jx('time', '明日', '明天|tomorrow|mañana', 'ashita');
const jParty = jx('place', '{明日の:attr}パーティー[で]', '在明天的聚会上|at tomorrow\'s party|en la fiesta de mañana', 'ashita no paatii de');
const jTsumori = jx('aux', 'つもりです。', '打算|plan to|pienso', 'tsumori desu');
const jOkaneO = jx('obj', 'お金[を]', '钱|the money|el dinero', 'okane o');
const jWatasu = jx('verb', '渡す', '交给|hand over|entregar', 'watasu');
const jAshitaNoAsa = jx('time', '明日の朝、', '明天早上|tomorrow morning|mañana por la mañana', 'ashita no asa');
const jGinkou = jx('place', '銀行[で]', '在银行|at the bank|en el banco', 'ginkou de');
const jSonoRingoO = jx('obj', '{その:attr}リンゴ[を]', '那个苹果|that apple|esa manzana', 'sono ringo o');
const jZenbuWa = jx('adv', '全部[は]', '全部（は = 对比：全部的话就不行）|all of it (は = contrast)|entera (は = contraste)', 'zenbu wa');
const jTabe = jx('verb', '食べ', '吃|eat|comer', 'tabe');
const jRaremasen = jx('aux', 'られません。', '不能|can\'t|no puedo', 'raremasen');
const jIma = jx('time', '今', '现在|now|ahora', 'ima');

const ja = {
  1: [
    [jx('topic', 'リンゴ[は]', '苹果|the apple|la manzana', 'ringo wa'), jAkai, jDesu],
    [jx('topic', '{この:attr}リンゴ[は]', '这个苹果|this apple|esta manzana', 'kono ringo wa'), jAkai, jDesu],
    [jx('topic', '{テーブルの上の:attr}リンゴ[は]', '桌上的苹果|the apple on the table|la manzana de la mesa', 'teeburu no ue no ringo wa'), jAkai, jDesu],
    [
      jx('topic', '{テーブルの上の:attr}{大きい:attr}リンゴ[は]', '桌上的大苹果|the big apple on the table|la manzana grande de la mesa', 'teeburu no ue no ookii ringo wa'),
      jx('comp', '{とても:adv}赤い', '非常红|very red|muy roja', 'totemo akai'),
      jDesu
    ],
    [
      jx('topic', '{母が買った:attr}{大きい:attr}リンゴ[は]', '妈妈买的大苹果|the big apple my mother bought|la manzana grande que compró mi madre', 'haha ga katta ookii ringo wa'),
      jx('comp', '{とても:adv}赤い', '非常红|very red|muy roja', 'totemo akai'),
      jDesu
    ]
  ],
  2: [
    [jx('topic', 'それ[は]', '那个|that|eso', 'sore wa'), jx('attr', 'ジョン[の]', '约翰的|John\'s|de John', 'jon no'), jx('comp', 'リンゴ', '苹果|apple|manzana', 'ringo'), jDesu],
    [jx('topic', 'それ[は]', '那个|that|eso', 'sore wa'), jx('attr', 'ジョン[の]', '约翰的|John\'s|de John', 'jon no'), jx('comp', '{赤い:attr}リンゴ', '红苹果|red apple|manzana roja', 'akai ringo'), jDesu],
    [
      jx('topic', 'それ[は]', '那个|that|eso', 'sore wa'),
      jx('attr', 'ジョン[が]市場[で]買った', '约翰在市场买的|that John bought at the market|que John compró en el mercado', 'jon ga ichiba de katta'),
      jx('comp', 'リンゴ', '苹果|apple|manzana', 'ringo'),
      jDesu
    ],
    [
      jx('topic', 'それ[は]', '那个|that|eso', 'sore wa'),
      jx('attr', 'ジョン[が]{昨日:time}市場[で]買った', '约翰昨天在市场买的|that John bought at the market yesterday|que John compró ayer en el mercado', 'jon ga kinou ichiba de katta'),
      jx('comp', 'リンゴ', '苹果|apple|manzana', 'ringo'),
      jDesu
    ],
    [
      jGhostWatashi,
      jx('topic', 'それ[は]', '那个|that|eso', 'sore wa'),
      jx('attr', 'ジョン[が]{昨日:time}市場[で]買った', '约翰昨天在市场买的|that John bought at the market yesterday|que John compró ayer en el mercado', 'jon ga kinou ichiba de katta'),
      jx('comp', 'リンゴ', '苹果|apple|manzana', 'ringo'),
      jx('be', 'だ', '是（普通体）|is (plain form)|es (forma simple)', 'da'),
      jx('verb', '[と]思います。', '我想（と = 引出想的内容）|I think (と = quotes the thought)|creo (と = introduce lo que pienso)', 'to omoimasu')
    ]
  ],
  3: [
    [jWatashi, jJohnNi, jx('obj', 'リンゴ[を]', '苹果|the apple|la manzana', 'ringo o'), jAgemasu('give', 'doy')],
    [jWatashi, jJohnNi, jAkaiRingoO, jAgemasu('give', 'doy')],
    [jWatashi, jMaiasa, jJohnNi, jAkaiRingoO, jAgemasu('give', 'doy')],
    [jWatashi, jMaiasa, jGakkou, jJohnNi, jAkaiRingoO, jAgemasu('give', 'doy')],
    [
      jx('clause', 'ジョン[は]果物[が]好き[なので]、', '因为约翰喜欢水果|because John likes fruit|como a John le gusta la fruta', 'jon wa kudamono ga suki na node'),
      jWatashi,
      jMaiasa,
      jGakkou,
      jKareNi,
      jAkaiRingoO,
      jAgemasu('give', 'doy')
    ]
  ],
  4: [
    [jx('topic', '私たち[は]', '我们|we|nosotros', 'watashitachi wa'), jKareNi, jx('obj', 'リンゴ[を]', '苹果|the apple|la manzana', 'ringo o'), jAgemasu('give', 'damos')],
    [
      jx('topic', '私たち[は]', '我们|we|nosotros', 'watashitachi wa'),
      jKareNi,
      jx('obj', '{一番大きい:attr}リンゴ[を]', '最大的苹果|the biggest apple|la manzana más grande', 'ichiban ookii ringo o'),
      jAgemasu('give', 'damos')
    ],
    [jx('topic', '私たち[は]', '我们|we|nosotros', 'watashitachi wa'), jKareNi, jHakoBiggest, jAgemasu('give', 'damos')],
    [
      jx('time', '昼ご飯の後、', '午饭后|after lunch|después del almuerzo', 'hirugohan no ato'),
      jx('topic', '私たち[は]', '我们|we|nosotros', 'watashitachi wa'),
      jKareNi,
      jHakoBiggest,
      jAgemasu('give', 'damos')
    ],
    [
      jx('clause', '彼[が]手伝ってくれた[ので]、', '因为他帮了我们|because he helped us|porque nos ayudó', 'kare ga tetsudatte kureta node'),
      jx('topic', '私たち[は]', '我们|we|nosotros', 'watashitachi wa'),
      jKareNi,
      jx('obj', '{一番大きい:attr}リンゴ[を]', '最大的苹果|the biggest apple|la manzana más grande', 'ichiban ookii ringo o'),
      jAgemasu('give', 'damos')
    ]
  ],
  5: [
    [jx('topic', '彼[は]', '他|he|él', 'kare wa'), jSoreO, jJohnNi, jAgemasu('gives', 'da')],
    [jx('topic', '彼[は]', '他|he|él', 'kare wa'), jSonoHonO, jJohnNi, jAgemasu('gives', 'da')],
    [jx('topic', '彼[は]', '他|he|él', 'kare wa'), jSonoHonO, jSugu, jJohnNi, jAgemasu('gives', 'da')],
    [
      jx('topic', '彼[は]', '他|he|él', 'kare wa'),
      jx('time', '授業の前[に]、', '上课前|before class|antes de la clase', 'jugyou no mae ni'),
      jSonoHonO,
      jSugu,
      jJohnNi,
      jAgemasu('gives', 'da')
    ],
    [
      jx('clause', 'ジョン[が]読める[ように]、', '为了让约翰能读|so that John can read it|para que John pueda leerlo', 'jon ga yomeru you ni'),
      jx('topic', '彼[は]', '他|he|él', 'kare wa'),
      jx('time', '授業の前[に]', '上课前|before class|antes de la clase', 'jugyou no mae ni'),
      jSonoHonO,
      jJohnNi,
      jAgemasu('gives', 'da')
    ]
  ],
  6: [
    [jKanojoWa, jSoreO, jKareNi, jAgemasu('gives', 'da')],
    [jKanojoWa, jTegamiO, jKareNi, jWatashimasu],
    [jKanojoWa, jEgao, jTegamiO, jKareNi, jWatashimasu],
    [jKanojoWa, jx('place', '駅[で]、', '在车站|at the station|en la estación', 'eki de'), jEgao, jTegamiO, jKareNi, jWatashimasu],
    [
      jx('obj', '{彼女が駅で渡した:attr}手紙[を]、', '她在车站交给他的信|the letter she handed him at the station|la carta que ella le dio en la estación', 'kanojo ga eki de watashita tegami o'),
      jx('topic', '彼[は]', '他|he|él', 'kare wa'),
      jx('place', '電車の中[で]', '在电车里|on the train|en el tren', 'densha no naka de'),
      jx('verb', '読みます。', '读|reads|lee', 'yomimasu')
    ]
  ],
  7: [
    [jx('topic', 'それ[は]', '那个|that|eso', 'sore wa'), jx('comp', 'リンゴ', '苹果|an apple|una manzana', 'ringo'), jDesuKa],
    [jx('topic', 'それ[は]', '那个|that|eso', 'sore wa'), jAkaiRingo, jDesuKa],
    [jx('topic', '{箱の中にある:attr}の[は]', '箱子里的东西|the thing in the box|lo que hay en la caja', 'hako no naka ni aru no wa'), jAkaiRingo, jDesuKa],
    [jx('topic', '{箱の中にある:attr}の[は]', '箱子里的东西|the thing in the box|lo que hay en la caja', 'hako no naka ni aru no wa'), jAomoriRingo, jDesuKa],
    [jx('topic', '{あなたが昨日買った:attr}の[は]', '你昨天买的东西|the thing you bought yesterday|lo que compraste ayer', 'anata ga kinou katta no wa'), jAomoriRingo, jDesuKa]
  ],
  8: [
    [jx('topic', 'リンゴ[は]', '苹果|the apple|la manzana', 'ringo wa'), jAkakatta, jDesuKa],
    [jx('topic', '{その:attr}リンゴ[は]', '那个苹果|that apple|esa manzana', 'sono ringo wa'), jAkakatta, jDesuKa],
    [jx('topic', '{市場の:attr}リンゴ[は]', '市场的苹果|the apples at the market|las manzanas del mercado', 'ichiba no ringo wa'), jAkakatta, jDesuKa],
    [jx('topic', '{昨日の:attr}{市場の:attr}リンゴ[は]', '昨天市场的苹果|the apples at the market yesterday|las manzanas del mercado de ayer', 'kinou no ichiba no ringo wa'), jAmakuteAkakatta, jDesuKa],
    [
      jx('topic', '{あなたが昨日市場で見た:attr}リンゴ[は]、', '你昨天在市场看到的苹果|the apples you saw at the market yesterday|las manzanas que viste ayer en el mercado', 'anata ga kinou ichiba de mita ringo wa'),
      jAmakuteAkakatta,
      jDesuKa
    ]
  ],
  9: [
    [jWatashi, jSoreO, jKareNi, jAge, jNakereba],
    [jWatashi, jKagiO, jKareNi, jWatasa, jNakereba],
    [jWatashi, jKyou, jKagiO, jKareNi, jWatasa, jNakereba],
    [jx('clause', '彼[が]出かける前[に]、', '他出门之前|before he goes out|antes de que salga', 'kare ga dekakeru mae ni'), jWatashi, jKyou, jKagiO, jKareNi, jWatasa, jNakereba],
    [jx('clause', '彼[が]東京[に]行く前[に]、', '他去东京之前|before he goes to Tokyo|antes de que vaya a Tokio', 'kare ga toukyou ni iku mae ni'), jWatashi, jKyou, jKagiO, jKareNi, jWatasa, jNakereba]
  ],
  10: [
    [jWatashi, jKanojoNi, jSoreO, jAge, jTaiDesu],
    [jWatashi, jKanojoNi, jKonoHonO, jAge, jTaiDesu],
    [jWatashi, jAshita, jKanojoNi, jKonoHonO, jAge, jTaiDesu],
    [jWatashi, jParty, jKanojoNi, jKonoHonO, jAge, jTaiDesu],
    [
      jx('clause', '彼女[は]物語[が]好き[なので]、', '因为她喜欢故事|because she likes stories|como le gustan las historias', 'kanojo wa monogatari ga suki na node'),
      jGhostWatashi,
      jParty,
      jKonoHonO,
      jAge,
      jTaiDesu
    ]
  ],
  11: [
    [jWatashi, jAshita, jKareNi, jSoreO, jx('verb', 'あげる', '给|give|dar', 'ageru'), jTsumori],
    [jWatashi, jAshita, jKareNi, jOkaneO, jWatasu, jTsumori],
    [jWatashi, jAshitaNoAsa, jKareNi, jOkaneO, jWatasu, jTsumori],
    [jWatashi, jAshitaNoAsa, jGinkou, jKareNi, jOkaneO, jWatasu, jTsumori],
    [jx('clause', '彼[が]暇[なら]、', '如果他有空|if he is free|si está libre', 'kare ga hima nara'), jWatashi, jAshitaNoAsa, jGinkou, jKareNi, jOkaneO, jWatasu, jTsumori]
  ],
  12: [
    [jWatashi, jSonoRingoO, jTabe, jRaremasen],
    [jWatashi, jSonoRingoO, jZenbuWa, jTabe, jRaremasen],
    [jWatashi, jIma, jSonoRingoO, jZenbuWa, jTabe, jRaremasen],
    [jx('clause', 'お腹[が]いっぱい[なので]、', '因为吃饱了|because I\'m full|como estoy lleno', 'onaka ga ippai na node'), jGhostWatashi, jIma, jSonoRingoO, jZenbuWa, jTabe, jRaremasen],
    [
      jx('clause', '友達[と]昼ご飯[を]食べた[ばかりなので]、', '因为刚和朋友吃过午饭|because I just had lunch with friends|como acabo de almorzar con amigos', 'tomodachi to hirugohan o tabeta bakari na node'),
      jGhostWatashi,
      jIma,
      jSonoRingoO,
      jZenbuWa,
      jTabe,
      jRaremasen
    ]
  ]
};

// ---------- 英语 ----------
const E = maker('en');
const ex = E.x;
const eI = ex('subj', 'I', '我|私は|yo');
const eIs = ex('be', 'is', '是|です|es');
const eGive = ex('verb', 'give', '给|あげる|dar');
const eIt = ex('obj', 'it', '它|それを|lo / la');
const eToHim = ex('recv', 'to him', '给他|彼に|a él');
const eToHimDot = ex('recv', 'to him.', '给他|彼に|a él');
const eToHer = ex('recv', 'to her', '给她|彼女に|a ella');
const eJohn = ex('recv', 'John', '约翰（给谁）|ジョンに|a John');
const eRedApple = ex('obj', 'the {red:attr} apple', '那个红苹果|赤いりんごを|la manzana roja');
const eEveryMorning = ex('time', 'every morning', '每天早上|毎朝|todas las mañanas');
const eWe = ex('subj', 'We', '我们|私たちは|nosotros');
const eGiveWe = ex('verb', 'give', '给|あげる|damos');
const eHim = ex('recv', 'him', '他（给谁）|彼に|a él');
const eBiggestBox = ex('obj', 'the {biggest:attr} apple {from the box:attr}', '箱子里最大的苹果|箱の中で一番大きいりんごを|la manzana más grande de la caja');
const eHe = ex('subj', 'He', '他|彼は|él');
const eShe = ex('subj', 'She', '她|彼女は|ella');
const eGives = ex('verb', 'gives', '给（他她它后面加 -s）|あげる（三人称単数の -s）|da (-s de 3.ª persona)');
const eToJohn = ex('recv', 'to John', '给约翰|ジョンに|a John');
const eQuickly = ex('adv', 'quickly', '很快地|すぐに|rápidamente');
const eAtDoor = ex('place', 'at the door', '在门口|ドアのところで|en la puerta');
const eLetter = ex('obj', 'the letter', '那封信|その手紙を|la carta');
const eSmile = ex('adv', 'with a smile', '笑着|笑顔で|con una sonrisa');
const eIsQ = ex('be', 'Is', '是……吗？（放到最前面就是疑问）|ですか（文頭に出ると疑問）|¿es…? (delante = pregunta)');
const eBigApple = ex('subj', 'the {big:attr} apple', '那个大苹果|大きいりんごは|la manzana grande');
const eBigAppleBox = ex('subj', 'the {big:attr} apple {in the box:attr}', '箱子里那个大苹果|箱の中の大きいりんごは|la manzana grande de la caja');
const eStillRed = ex('comp', '{still:adv} red?', '还是红的|まだ赤い|todavía roja');
const eAllBasket = ex('subj', '{All:attr} the apples {in this basket:attr}', '这个篮子里的所有苹果|このかごのりんごは全部|todas las manzanas de esta cesta');
const eAre = ex('be', 'are', '是（复数用 are）|です（複数は are）|son');
const eMust = ex('aux', 'must', '必须|〜なければならない|debo');
const eKey = ex('obj', 'the key', '钥匙|鍵を|la llave');
const eToday = ex('time', 'today', '今天|今日|hoy');
const eWantTo = ex('aux', 'want to', '想|〜たい|quiero');
const eBook = ex('obj', 'this book', '这本书|この本を|este libro');
const eTomorrow = ex('time', 'tomorrow', '明天|明日|mañana');
const eIm = { ...ex('subj', "{I:subj}{'m:aux}", "我（'m = am）|私は（'m = am）|yo ('m = am)") };
const eGoingTo = ex('aux', 'going to', '打算|〜つもり|voy a');
const eMoney = ex('obj', 'the money', '钱|お金を|el dinero');
const eTomorrowMorning = ex('time', 'tomorrow morning', '明天早上|明日の朝|mañana por la mañana');
const eAtBank = ex('place', 'at the bank', '在银行|銀行で|en el banco');
const eCant = ex('aux', "can't", '不能|〜られない|no puedo');
const eEat = ex('verb', 'eat', '吃|食べる|comer');
const eWhole = ex('obj', 'the {whole:attr} apple', '一整个苹果|りんごを丸ごと|la manzana entera');

const en = {
  1: [
    [ex('subj', 'The apple', '这个苹果|そのりんごは|la manzana'), eIs, ex('comp', 'red.', '红的|赤い|roja')],
    [ex('subj', 'The {big:attr} apple', '那个大苹果|大きいりんごは|la manzana grande'), eIs, ex('comp', 'red.', '红的|赤い|roja')],
    [ex('subj', 'The {big:attr} apple {on the table:attr}', '桌上那个大苹果|テーブルの上の大きいりんごは|la manzana grande de la mesa'), eIs, ex('comp', 'red.', '红的|赤い|roja')],
    [ex('subj', 'The {big:attr} apple {on the table:attr}', '桌上那个大苹果|テーブルの上の大きいりんごは|la manzana grande de la mesa'), eIs, ex('comp', '{very:adv} red.', '非常红|とても赤い|muy roja')],
    [
      ex('subj', 'The {big:attr} apple {on the table:attr}', '桌上那个大苹果|テーブルの上の大きいりんごは|la manzana grande de la mesa'),
      eIs,
      ex('comp', '{very:adv} red', '非常红|とても赤い|muy roja'),
      ex('clause', 'because it is ripe.', '因为它熟了|熟しているので|porque está madura')
    ]
  ],
  2: [
    [ex('subj', 'It', '它|それは|eso'), eIs, ex('attr', "John's", '约翰的|ジョンの|de John'), ex('comp', 'apple.', '苹果|りんご|manzana')],
    [ex('subj', 'It', '它|それは|eso'), eIs, ex('attr', "John's", '约翰的|ジョンの|de John'), ex('comp', '{red:attr} apple.', '红苹果|赤いりんご|manzana roja')],
    [ex('subj', 'It', '它|それは|eso'), eIs, ex('comp', 'the {red:attr} apple', '那个红苹果|赤いりんご|la manzana roja'), ex('attr', 'that John bought.', '约翰买的（放在后面）|ジョンが買った（後ろに来る）|que John compró')],
    [
      ex('subj', 'It', '它|それは|eso'),
      eIs,
      ex('comp', 'the {red:attr} apple', '那个红苹果|赤いりんご|la manzana roja'),
      ex('attr', 'that John bought {at the market:place} {yesterday.:time}', '约翰昨天在市场买的|ジョンが昨日市場で買った|que John compró ayer en el mercado')
    ],
    [
      eI,
      ex('verb', 'think', '认为|〜と思う|creo'),
      ex('subj', 'it', '它|それは|eso'),
      eIs,
      ex('comp', 'the {red:attr} apple', '那个红苹果|赤いりんご|la manzana roja'),
      ex('attr', 'that John bought {at the market:place} {yesterday.:time}', '约翰昨天在市场买的|ジョンが昨日市場で買った|que John compró ayer en el mercado')
    ]
  ],
  3: [
    [eI, eGive, eJohn, ex('obj', 'the apple.', '这个苹果|そのりんごを|la manzana')],
    [eI, eGive, eJohn, ex('obj', 'the {red:attr} apple.', '那个红苹果|赤いりんごを|la manzana roja')],
    [eI, eGive, eJohn, eRedApple, ex('time', 'every morning.', '每天早上|毎朝|todas las mañanas')],
    [eI, eGive, eJohn, eRedApple, ex('place', 'at school', '在学校|学校で|en la escuela'), ex('time', 'every morning.', '每天早上|毎朝|todas las mañanas')],
    [eI, eGive, eJohn, eRedApple, ex('place', 'at school', '在学校|学校で|en la escuela'), eEveryMorning, ex('clause', 'because he likes fruit.', '因为他喜欢水果|彼は果物が好きなので|porque le gusta la fruta')]
  ],
  4: [
    [eWe, eGiveWe, eHim, ex('obj', 'the apple.', '这个苹果|そのりんごを|la manzana')],
    [eWe, eGiveWe, eHim, ex('obj', 'the {biggest:attr} apple.', '最大的苹果|一番大きいりんごを|la manzana más grande')],
    [eWe, eGiveWe, eHim, ex('obj', 'the {biggest:attr} apple {from the box.:attr}', '箱子里最大的苹果|箱の中で一番大きいりんごを|la manzana más grande de la caja')],
    [eWe, eGiveWe, eHim, eBiggestBox, ex('time', 'after lunch.', '午饭后|昼ご飯の後|después del almuerzo')],
    [eWe, eGiveWe, eHim, eBiggestBox, ex('time', 'after lunch', '午饭后|昼ご飯の後|después del almuerzo'), ex('clause', 'because he helped us.', '因为他帮了我们|彼が手伝ってくれたので|porque nos ayudó')]
  ],
  5: [
    [eHe, eGives, eIt, ex('recv', 'to John.', '给约翰|ジョンに|a John')],
    [eHe, eGives, eIt, eToJohn, ex('adv', 'quickly.', '很快地|すぐに|rápidamente')],
    [eHe, eGives, eIt, eToJohn, eQuickly, ex('place', 'at the door.', '在门口|ドアのところで|en la puerta')],
    [eHe, eGives, eIt, eToJohn, eQuickly, eAtDoor, ex('time', 'before class.', '上课前|授業の前に|antes de la clase')],
    [eHe, eGives, eIt, eToJohn, eAtDoor, ex('time', 'before class', '上课前|授業の前に|antes de la clase'), ex('clause', 'so that John can read it.', '好让约翰能看|ジョンが読めるように|para que John pueda leerlo')]
  ],
  6: [
    [eShe, eGives, eIt, eToHimDot],
    [eShe, eGives, eLetter, eToHimDot],
    [eShe, eGives, eLetter, eToHim, ex('adv', 'with a smile.', '笑着|笑顔で|con una sonrisa')],
    [eShe, eGives, eLetter, eToHim, eSmile, ex('place', 'at the station.', '在车站|駅で|en la estación')],
    [eShe, eGives, eLetter, eToHim, ex('place', 'at the station,', '在车站|駅で|en la estación'), ex('clause', 'and he reads it on the train.', '他在火车上读它|彼は電車の中でそれを読む|y él la lee en el tren')]
  ],
  7: [
    [eIsQ, ex('subj', 'the apple', '这个苹果|そのりんごは|la manzana'), ex('comp', 'red?', '红的|赤い|roja')],
    [eIsQ, eBigApple, ex('comp', 'red?', '红的|赤い|roja')],
    [eIsQ, eBigAppleBox, ex('comp', 'red?', '红的|赤い|roja')],
    [eIsQ, eBigAppleBox, eStillRed],
    [eIsQ, ex('subj', 'the {big:attr} apple {that you bought yesterday:attr}', '你昨天买的那个大苹果|あなたが昨日買った大きいりんごは|la manzana grande que compraste ayer'), eStillRed]
  ],
  8: [
    [ex('subj', 'The apples', '这些苹果|そのりんご（複数）は|las manzanas'), eAre, ex('comp', 'red.', '红的|赤い|rojas')],
    [ex('subj', '{All:attr} the apples', '所有的苹果|すべてのりんごは|todas las manzanas'), eAre, ex('comp', 'red.', '红的|赤い|rojas')],
    [eAllBasket, eAre, ex('comp', 'red.', '红的|赤い|rojas')],
    [eAllBasket, eAre, ex('comp', 'red and sweet.', '又红又甜|赤くて甘い|rojas y dulces')],
    [eAllBasket, eAre, ex('comp', 'red and sweet', '又红又甜|赤くて甘い|rojas y dulces'), ex('clause', 'because they grew in the sun.', '因为它们在阳光下长大|日なたで育ったので|porque crecieron al sol')]
  ],
  9: [
    [eI, eMust, eGive, eIt, eToHimDot],
    [eI, eMust, eGive, eKey, eToHimDot],
    [eI, eMust, eGive, eKey, eToHim, ex('time', 'today.', '今天|今日|hoy')],
    [eI, eMust, eGive, eKey, eToHim, eToday, ex('clause', 'before he leaves.', '他走之前|彼が出かける前に|antes de que se vaya')],
    [eI, eMust, eGive, eKey, eToHim, eToday, ex('clause', 'before he leaves for Tokyo.', '他去东京之前|彼が東京へ行く前に|antes de que se vaya a Tokio')]
  ],
  10: [
    [eI, eWantTo, eGive, eIt, ex('recv', 'to her.', '给她|彼女に|a ella')],
    [eI, eWantTo, eGive, eBook, ex('recv', 'to her.', '给她|彼女に|a ella')],
    [eI, eWantTo, eGive, eBook, eToHer, ex('time', 'tomorrow.', '明天|明日|mañana')],
    [eI, eWantTo, eGive, eBook, eToHer, eTomorrow, ex('place', 'at the party.', '在聚会上|パーティーで|en la fiesta')],
    [eI, eWantTo, eGive, eBook, eToHer, eTomorrow, ex('place', 'at the party', '在聚会上|パーティーで|en la fiesta'), ex('clause', 'because she loves stories.', '因为她喜欢故事|彼女は物語が大好きなので|porque le encantan las historias')]
  ],
  11: [
    [eIm, eGoingTo, eGive, eIt, eToHim, ex('time', 'tomorrow.', '明天|明日|mañana')],
    [eIm, eGoingTo, eGive, eMoney, eToHim, ex('time', 'tomorrow.', '明天|明日|mañana')],
    [eIm, eGoingTo, eGive, eMoney, eToHim, ex('time', 'tomorrow morning.', '明天早上|明日の朝|mañana por la mañana')],
    [eIm, eGoingTo, eGive, eMoney, eToHim, eTomorrowMorning, ex('place', 'at the bank.', '在银行|銀行で|en el banco')],
    [eIm, eGoingTo, eGive, eMoney, eToHim, eTomorrowMorning, eAtBank, ex('clause', 'if he is free.', '如果他有空|彼が暇なら|si está libre')]
  ],
  12: [
    [eI, eCant, eEat, ex('obj', 'the apple.', '这个苹果|そのりんごを|la manzana')],
    [eI, eCant, eEat, ex('obj', 'the {whole:attr} apple.', '一整个苹果|りんごを丸ごと|la manzana entera')],
    [eI, eCant, eEat, eWhole, ex('time', 'now.', '现在|今|ahora')],
    [eI, eCant, eEat, eWhole, ex('time', 'now', '现在|今|ahora'), ex('clause', "because {I'm:subj} full.", '因为我饱了|お腹がいっぱいなので|porque estoy lleno')],
    [eI, eCant, eEat, eWhole, ex('time', 'now', '现在|今|ahora'), ex('clause', 'because I just had lunch with my friends.', '因为我刚和朋友吃过午饭|友達と昼ご飯を食べたばかりなので|porque acabo de almorzar con mis amigos')]
  ]
};

// ---------- 西语 ----------
const S = maker('es');
const sx = S.x;
const sYo = (v) => S.g('(yo)', `我（省略：${v} 已经表示“我”）|I (left out: ${v} already means "I")|私は（省略：${v} が「私が」を表す）`);
const sEl = S.g('(él)', '他（省略）|he (left out)|彼は（省略）');
const sNos = S.g('(nosotros)', '我们（省略：damos 已经表示“我们”）|we (left out: damos already means "we")|私たちは（省略：damos が「私たちが」を表す）');
const sEso = S.g('(eso)', '它（省略）|it (left out)|それは（省略）');
const sEs = sx('be', 'es', '是|is|です');
const sEsCap = sx('be', 'Es', '是|is|です');
const sBigTable = sx('subj', 'La manzana {grande:attr} {de la mesa:attr}', '桌上的大苹果|the big apple on the table|テーブルの上の大きいりんごは');
const sLe = sx('recv', 'Le', '给他（代词，先说一遍）|to him (pronoun, said first)|彼に（代名詞を先に言う）');
const sLeLow = sx('recv', 'le', '给他（代词，先说一遍）|to him (pronoun, said first)|彼に（代名詞を先に言う）');
const sDoy = sx('verb', 'doy', '我给|I give|あげる（私が）');
const sRoja = sx('obj', 'la manzana {roja:attr}', '红苹果|the red apple|赤いりんごを');
const sAJuan = sx('recv', 'a Juan', '给胡安|to Juan|フアンに');
const sAJuanDot = sx('recv', 'a Juan.', '给胡安|to Juan|フアンに');
const sEscuela = sx('place', 'en la escuela', '在学校|at school|学校で');
const sTodas = sx('time', 'todas las mañanas', '每天早上|every morning|毎朝');
const sDamos = sx('verb', 'damos', '我们给|we give|あげる（私たちが）');
const sDa = sx('verb', 'da', '他给|he gives|あげる（彼が）');
const sLibro = sx('obj', 'el libro', '书|the book|本を');
const sElla = sx('subj', 'Ella', '她|she|彼女は');
const sDaElla = sx('verb', 'da', '给|gives|あげる');
const sCarta = sx('obj', 'la carta', '信|the letter|手紙を');
const sSonrisa = sx('adv', 'con una sonrisa', '笑着|with a smile|笑顔で');
const sEsQ = sx('be', '¿Es', '是……吗？|is…?|ですか');
const sSigue = sx('be', '¿Sigue', '还是……吗？（seguir = 继续）|is it still…? (seguir = to continue)|まだ〜ですか（seguir = 続く）');
const sRojaComp = sx('comp', 'roja', '红的|red|赤い');
const sCaja = sx('subj', 'la manzana {grande:attr} {de la caja?:attr}', '箱子里的大苹果|the big apple in the box|箱の中の大きいりんごは');
const sCesta = sx('subj', '{Todas:attr} las manzanas {de esta cesta:attr}', '这个篮子里的所有苹果|all the apples in this basket|このかごのりんごは全部');
const sSon = sx('be', 'son', '是（复数）|are|です（複数）');
const sDebo = sx('aux', 'Debo', '我必须|I must|〜なければならない（私が）');
const sDebo2 = sx('aux', 'debo', '我必须|I must|〜なければならない（私が）');
const sDarleHim = sx('verb', '{dar:verb}{le:recv}', '给他|give him|彼にあげる');
const sDarleHer = sx('verb', '{dar:verb}{le:recv}', '给她|give her|彼女にあげる');
const sLlave = sx('obj', 'la llave', '钥匙|the key|鍵を');
const sHoy = sx('time', 'Hoy', '今天|today|今日');
const sQuiero = sx('aux', 'Quiero', '我想|I want to|〜たい（私が）');
const sQuiero2 = sx('aux', 'quiero', '我想|I want to|〜たい（私が）');
const sEsteLibro = sx('obj', 'este libro', '这本书|this book|この本を');
const sManana = sx('time', 'Mañana', '明天|tomorrow|明日');
const sVoyA = sx('aux', 'Voy a', '我打算|I\'m going to|〜つもり（私が）');
const sVoyA2 = sx('aux', 'voy a', '我打算|I\'m going to|〜つもり（私が）');
const sDinero = sx('obj', 'el dinero', '钱|the money|お金を');
const sMananaPor = sx('time', 'mañana por la mañana', '明天上午|tomorrow morning|明日の朝');
const sNoPuedo = sx('aux', 'No puedo', '我不能|I can\'t|〜られない（私が）');
const sNoPuedo2 = sx('aux', 'no puedo', '我不能|I can\'t|〜られない（私が）');
const sComer = sx('verb', 'comer', '吃|eat|食べる');
const sToda = sx('obj', '{toda:attr} la manzana', '一整个苹果|the whole apple|りんごを丸ごと');
const sAhora = sx('time', 'Ahora', '现在|now|今');
const sDarsela = (zh, en, ja, t = 'dársela') => sx('verb', `{dár:verb}{se:recv}{la${t.endsWith('.') ? '.' : ''}:obj}`, `${zh}|${en}|${ja}`);

const es = {
  1: [
    [sx('subj', 'La manzana', '这个苹果|the apple|そのりんごは'), sEs, sx('comp', 'roja.', '红的（阴性）|red (feminine)|赤い（女性形）')],
    [sx('subj', 'La manzana {grande:attr}', '那个大苹果|the big apple|大きいりんごは'), sEs, sx('comp', 'roja.', '红的（阴性）|red (feminine)|赤い（女性形）')],
    [sBigTable, sEs, sx('comp', 'roja.', '红的（阴性）|red (feminine)|赤い（女性形）')],
    [sBigTable, sEs, sx('comp', '{muy:adv} roja.', '非常红|very red|とても赤い')],
    [sBigTable, sEs, sx('comp', '{muy:adv} roja', '非常红|very red|とても赤い'), sx('clause', 'porque está madura.', '因为它熟了|because it is ripe|熟しているので')]
  ],
  2: [
    [sEso, sEsCap, sx('comp', 'la manzana', '苹果|the apple|りんご'), sx('attr', 'de Juan.', '胡安的（放在后面）|Juan\'s (comes after)|フアンの（後ろに来る）')],
    [sEso, sEsCap, sx('comp', 'la manzana {roja:attr}', '红苹果|the red apple|赤いりんご'), sx('attr', 'de Juan.', '胡安的（放在后面）|Juan\'s (comes after)|フアンの（後ろに来る）')],
    [sEso, sEsCap, sx('comp', 'la manzana {roja:attr}', '红苹果|the red apple|赤いりんご'), sx('attr', 'que Juan compró.', '胡安买的|that Juan bought|フアンが買った')],
    [
      sEso,
      sEsCap,
      sx('comp', 'la manzana {roja:attr}', '红苹果|the red apple|赤いりんご'),
      sx('attr', 'que Juan compró {ayer:time} {en el mercado.:place}', '胡安昨天在市场买的|that Juan bought at the market yesterday|フアンが昨日市場で買った')
    ],
    [
      sYo('creo'),
      sx('verb', 'Creo {que:clause}', '我认为（que = 引出后面的话）|I think (que = that)|〜と思う（que = 〜と）'),
      sEs,
      sx('comp', 'la manzana {roja:attr}', '红苹果|the red apple|赤いりんご'),
      sx('attr', 'que Juan compró {ayer:time} {en el mercado.:place}', '胡安昨天在市场买的|that Juan bought at the market yesterday|フアンが昨日市場で買った')
    ]
  ],
  3: [
    [sYo('doy'), sLe, sDoy, sx('obj', 'la manzana', '这个苹果|the apple|りんごを'), sAJuanDot],
    [sYo('doy'), sLe, sDoy, sRoja, sAJuanDot],
    [sYo('doy'), sLe, sDoy, sRoja, sAJuan, sx('time', 'todas las mañanas.', '每天早上|every morning|毎朝')],
    [sYo('doy'), sLe, sDoy, sRoja, sAJuan, sEscuela, sx('time', 'todas las mañanas.', '每天早上|every morning|毎朝')],
    [sYo('doy'), sLe, sDoy, sRoja, sAJuan, sEscuela, sTodas, sx('clause', 'porque le gusta la fruta.', '因为他喜欢水果|because he likes fruit|彼は果物が好きなので')]
  ],
  4: [
    [sNos, sLe, sDamos, sx('obj', 'la manzana.', '这个苹果|the apple|りんごを')],
    [sNos, sLe, sDamos, sx('obj', 'la manzana {más grande.:attr}', '最大的苹果|the biggest apple|一番大きいりんごを')],
    [sNos, sLe, sDamos, sx('obj', 'la manzana {más grande:attr} {de la caja.:attr}', '箱子里最大的苹果|the biggest apple in the box|箱の中で一番大きいりんごを')],
    [
      sx('time', 'Después del almuerzo,', '午饭后|after lunch|昼ご飯の後'),
      sNos,
      sLeLow,
      sDamos,
      sx('obj', 'la manzana {más grande:attr} {de la caja.:attr}', '箱子里最大的苹果|the biggest apple in the box|箱の中で一番大きいりんごを')
    ],
    [
      sx('time', 'Después del almuerzo,', '午饭后|after lunch|昼ご飯の後'),
      sNos,
      sLeLow,
      sDamos,
      sx('obj', 'la manzana {más grande:attr}', '最大的苹果|the biggest apple|一番大きいりんごを'),
      sx('clause', 'porque nos ayudó.', '因为他帮了我们|because he helped us|彼が手伝ってくれたので')
    ]
  ],
  5: [
    [sEl, sx('recv', 'Se', '给他（le 在 la 前面变成 se）|to him (le becomes se before la)|彼に（la の前で le → se）'), sx('obj', 'la', '它（阴性，指苹果）|it (feminine: the apple)|それを（女性形）'), sDa, sAJuanDot],
    [sEl, sLe, sDa, sLibro, sAJuanDot],
    [sEl, sLe, sDa, sLibro, sAJuan, sx('adv', 'rápidamente.', '很快地|quickly|すぐに')],
    [sEl, sLe, sDa, sLibro, sAJuan, sx('place', 'en la puerta', '在门口|at the door|ドアのところで'), sx('time', 'antes de la clase.', '上课前|before class|授業の前に')],
    [sEl, sLe, sDa, sLibro, sAJuan, sx('time', 'antes de la clase', '上课前|before class|授業の前に'), sx('clause', 'para que pueda leerlo.', '好让他能读|so that he can read it|彼が読めるように')]
  ],
  6: [
    [sElla, sx('recv', 'se', '给他|to him|彼に'), sx('obj', 'la', '它（阴性）|it (feminine)|それを（女性形）'), sx('verb', 'da.', '给|gives|あげる')],
    [sElla, sLeLow, sDaElla, sx('obj', 'la carta.', '信|the letter|手紙を')],
    [sElla, sLeLow, sDaElla, sCarta, sx('adv', 'con una sonrisa.', '笑着|with a smile|笑顔で')],
    [sElla, sLeLow, sDaElla, sCarta, sSonrisa, sx('place', 'en la estación.', '在车站|at the station|駅で')],
    [sElla, sLeLow, sDaElla, sCarta, sx('place', 'en la estación,', '在车站|at the station|駅で'), sx('clause', 'y él la lee en el tren.', '他在火车上读它|and he reads it on the train|彼は電車の中でそれを読む')]
  ],
  7: [
    [sEsQ, sRojaComp, sx('subj', 'la manzana?', '这个苹果（主语放最后）|the apple (subject at the end)|そのりんごは（主語が最後）')],
    [sEsQ, sRojaComp, sx('subj', 'la manzana {grande?:attr}', '那个大苹果|the big apple|大きいりんごは')],
    [sEsQ, sRojaComp, sCaja],
    [sSigue, sRojaComp, sCaja],
    [sSigue, sRojaComp, sx('subj', 'la manzana {que compraste ayer?:attr}', '你昨天买的苹果|the apple you bought yesterday|あなたが昨日買ったりんごは')]
  ],
  8: [
    [sx('subj', 'Las manzanas', '这些苹果|the apples|そのりんご（複数）は'), sSon, sx('comp', 'rojas.', '红的（阴性复数）|red (feminine plural)|赤い（女性・複数）')],
    [sx('subj', '{Todas:attr} las manzanas', '所有的苹果|all the apples|すべてのりんごは'), sSon, sx('comp', 'rojas.', '红的（阴性复数）|red (feminine plural)|赤い（女性・複数）')],
    [sCesta, sSon, sx('comp', 'rojas.', '红的（阴性复数）|red (feminine plural)|赤い（女性・複数）')],
    [sCesta, sSon, sx('comp', 'rojas y dulces.', '又红又甜|red and sweet|赤くて甘い')],
    [sCesta, sSon, sx('comp', 'rojas y dulces', '又红又甜|red and sweet|赤くて甘い'), sx('clause', 'porque crecieron al sol.', '因为它们在阳光下长大|because they grew in the sun|日なたで育ったので')]
  ],
  9: [
    [sYo('debo'), sDebo, sDarsela('给他它（三合一：dar + se + la）', 'give it to him (one word: dar + se + la)', '彼にそれをあげる（一語：dar + se + la）', 'dársela.')],
    [sYo('debo'), sDebo, sDarleHim, sx('obj', 'la llave.', '钥匙|the key|鍵を')],
    [sHoy, sYo('debo'), sDebo2, sDarleHim, sx('obj', 'la llave.', '钥匙|the key|鍵を')],
    [sHoy, sYo('debo'), sDebo2, sDarleHim, sLlave, sx('clause', 'antes de que se vaya.', '他走之前|before he leaves|彼が出かける前に')],
    [sHoy, sYo('debo'), sDebo2, sDarleHim, sLlave, sx('clause', 'antes de que se vaya a Tokio.', '他去东京之前|before he leaves for Tokyo|彼が東京へ行く前に')]
  ],
  10: [
    [sYo('quiero'), sQuiero, sDarsela('给她它（三合一）', 'give it to her (one word)', '彼女にそれをあげる（一語）'), sx('recv', 'a ella.', '给她（说清楚是谁）|to her (makes clear who)|彼女に（誰かをはっきりさせる）')],
    [sYo('quiero'), sQuiero, sDarleHer, sx('obj', 'este libro.', '这本书|this book|この本を')],
    [sManana, sYo('quiero'), sQuiero2, sDarleHer, sx('obj', 'este libro.', '这本书|this book|この本を')],
    [sManana, sYo('quiero'), sQuiero2, sDarleHer, sEsteLibro, sx('place', 'en la fiesta.', '在聚会上|at the party|パーティーで')],
    [sManana, sYo('quiero'), sQuiero2, sDarleHer, sEsteLibro, sx('place', 'en la fiesta', '在聚会上|at the party|パーティーで'), sx('clause', 'porque le encantan las historias.', '因为她特别喜欢故事|because she loves stories|彼女は物語が大好きなので')]
  ],
  11: [
    [sYo('voy'), sVoyA, sDarsela('给他它（三合一）', 'give it to him (one word)', '彼にそれをあげる（一語）'), sx('time', 'mañana.', '明天|tomorrow|明日')],
    [sYo('voy'), sVoyA, sDarleHim, sDinero, sx('time', 'mañana.', '明天|tomorrow|明日')],
    [sYo('voy'), sVoyA, sDarleHim, sDinero, sx('time', 'mañana por la mañana.', '明天上午|tomorrow morning|明日の朝')],
    [sYo('voy'), sVoyA, sDarleHim, sDinero, sMananaPor, sx('place', 'en el banco.', '在银行|at the bank|銀行で')],
    [sx('clause', 'Si está libre,', '如果他有空|if he is free|彼が暇なら'), sYo('voy'), sVoyA2, sDarleHim, sDinero, sMananaPor, sx('place', 'en el banco.', '在银行|at the bank|銀行で')]
  ],
  12: [
    [sYo('puedo'), sNoPuedo, sComer, sx('obj', 'la manzana.', '这个苹果|the apple|りんごを')],
    [sYo('puedo'), sNoPuedo, sComer, sx('obj', '{toda:attr} la manzana.', '一整个苹果|the whole apple|りんごを丸ごと')],
    [sAhora, sYo('puedo'), sNoPuedo2, sComer, sx('obj', '{toda:attr} la manzana.', '一整个苹果|the whole apple|りんごを丸ごと')],
    [sAhora, sYo('puedo'), sNoPuedo2, sComer, sToda, sx('clause', 'porque estoy lleno.', '因为我饱了|because I\'m full|お腹がいっぱいなので')],
    [sAhora, sYo('puedo'), sNoPuedo2, sComer, sToda, sx('clause', 'porque acabo de almorzar con mis amigos.', '因为我刚和朋友吃过午饭|because I just had lunch with my friends|友達と昼ご飯を食べたばかりなので')]
  ]
};

export const EXPAND_BLOCKS = { ja, en, es };
export const expandBlocksFor = (lang, id, i) => EXPAND_BLOCKS[lang]?.[id]?.[i] || null;

/** 原文标记 → 片段：{文字:角色} 是带颜色的修饰成分，[文字] 是助词 */
export const parseMarkup = (m) => {
  const segs = [];
  const re = /\{([^{}:]+):([a-z]+)\}|\[([^\]]+)\]/g;
  let last = 0;
  let k;
  while ((k = re.exec(m))) {
    if (k.index > last) segs.push({ t: m.slice(last, k.index) });
    if (k[1] !== undefined) segs.push({ t: k[1], role: k[2] });
    else segs.push({ t: k[3], particle: true });
    last = re.lastIndex;
  }
  if (last < m.length) segs.push({ t: m.slice(last) });
  return segs;
};
export const plainOf = (m) => parseMarkup(m).map((s) => s.t).join('');
