// 日语飞行棋第二部分（主题扩词）：每个大关 9 个主题格 + 1 个单词检查站。
// 每格：词表（3000 词里按主题顺序分的一段，去掉第一部分教过的）+ 6 个生活句子 + 相关的阶梯课。
// 规划见 docs/ja-board-plan.md。句子的振假名由 alignRuby 按读音自动标。
export const PART2_CHAPTERS = [
 {
  "key": "eat",
  "color": "emerald",
  "name": {
   "zh": "⑦ 吃饭",
   "en": "⑦ Eating",
   "es": "⑦ Comer"
  },
  "squares": [
   {
    "title": {
     "zh": "食材：肉、鱼、蔬菜",
     "en": "Ingredients: meat, fish, vegetables",
     "es": "Ingredientes: carne, pescado, verdura"
    },
    "ladder": [],
    "words": [
     "食べ物",
     "飲み物",
     "朝食",
     "昼食",
     "食事",
     "料理",
     "米",
     "麺",
     "牛肉",
     "豚肉",
     "鶏肉",
     "魚",
     "卵",
     "野菜",
     "果物",
     "豆腐",
     "納豆",
     "味噌",
     "海苔",
     "わかめ",
     "きのこ",
     "じゃがいも",
     "玉ねぎ",
     "人参",
     "大根"
    ],
    "lines": [
     {
      "ja": "朝食は何を食べますか？",
      "kana": "ちょうしょくはなにをたべますか？",
      "zh": "早餐吃什么？",
      "en": "What do you eat for breakfast?",
      "es": "¿Qué desayunas?"
     },
     {
      "ja": "私は毎朝、卵と納豆を食べます。",
      "kana": "わたしはまいあさ、たまごとなっとうをたべます。",
      "zh": "我每天早上吃鸡蛋和纳豆。",
      "en": "I eat eggs and natto every morning.",
      "es": "Todas las mañanas como huevos y natto."
     },
     {
      "ja": "牛肉と豚肉と鶏肉、どれが好きですか？",
      "kana": "ぎゅうにくとぶたにくととりにく、どれがすきですか？",
      "zh": "牛肉、猪肉和鸡肉，你喜欢哪个？",
      "en": "Beef, pork or chicken: which do you like?",
      "es": "Ternera, cerdo o pollo: ¿cuál te gusta?"
     },
     {
      "ja": "野菜と果物を毎日食べなければなりません。",
      "kana": "やさいとくだものをまいにちたべなければなりません。",
      "zh": "每天都必须吃蔬菜和水果。",
      "en": "You have to eat vegetables and fruit every day.",
      "es": "Hay que comer verdura y fruta todos los días."
     },
     {
      "ja": "味噌汁に豆腐とわかめを入れます。",
      "kana": "みそしるにとうふとわかめをいれます。",
      "zh": "味噌汤里放豆腐和裙带菜。",
      "en": "I put tofu and wakame in miso soup.",
      "es": "Pongo tofu y wakame en la sopa de miso."
     },
     {
      "ja": "この料理は玉ねぎと人参とじゃがいもで作ります。",
      "kana": "このりょうりはたまねぎとにんじんとじゃがいもでつくります。",
      "zh": "这道菜用洋葱、胡萝卜和土豆做。",
      "en": "This dish is made with onions, carrots and potatoes.",
      "es": "Este plato se hace con cebolla, zanahoria y patata."
     }
    ]
   },
   {
    "title": {
     "zh": "蔬菜、水果和海鲜",
     "en": "Vegetables, fruit and seafood",
     "es": "Verdura, fruta y marisco"
    },
    "ladder": [],
    "words": [
     "きゅうり",
     "なす",
     "ねぎ",
     "レタス",
     "トマト",
     "ピーマン",
     "ほうれん草",
     "かぼちゃ",
     "もやし",
     "にんにく",
     "しょうが",
     "みかん",
     "バナナ",
     "いちご",
     "ぶどう",
     "桃",
     "梨",
     "すいか",
     "メロン",
     "レモン",
     "いか",
     "たこ",
     "貝",
     "まぐろ",
     "サーモン"
    ],
    "lines": [
     {
      "ja": "トマトとレタスのサラダをください。",
      "kana": "トマトとレタスのサラダをください。",
      "zh": "请给我番茄生菜沙拉。",
      "en": "A tomato and lettuce salad, please.",
      "es": "Una ensalada de tomate y lechuga, por favor."
     },
     {
      "ja": "ピーマンはあまり好きじゃありません。",
      "kana": "ピーマンはあまりすきじゃありません。",
      "zh": "我不太喜欢青椒。",
      "en": "I don't really like green peppers.",
      "es": "No me gustan mucho los pimientos."
     },
     {
      "ja": "夏はすいかとメロンがおいしいです。",
      "kana": "なつはすいかとメロンがおいしいです。",
      "zh": "夏天西瓜和哈密瓜很好吃。",
      "en": "Watermelon and melon are delicious in summer.",
      "es": "En verano la sandía y el melón están ricos."
     },
     {
      "ja": "いちごとバナナを買いたいです。",
      "kana": "いちごとバナナをかいたいです。",
      "zh": "我想买草莓和香蕉。",
      "en": "I want to buy strawberries and bananas.",
      "es": "Quiero comprar fresas y plátanos."
     },
     {
      "ja": "まぐろとサーモンのお寿司が好きです。",
      "kana": "まぐろとサーモンのおすしがすきです。",
      "zh": "我喜欢金枪鱼和三文鱼的寿司。",
      "en": "I like tuna and salmon sushi.",
      "es": "Me gusta el sushi de atún y salmón."
     },
     {
      "ja": "たこといかは食べられません。",
      "kana": "たこといかはたべられません。",
      "zh": "我不能吃章鱼和鱿鱼。",
      "en": "I can't eat octopus or squid.",
      "es": "No puedo comer pulpo ni calamar."
     }
    ]
   },
   {
    "title": {
     "zh": "饮料和调味料",
     "en": "Drinks and seasonings",
     "es": "Bebidas y condimentos"
    },
    "ladder": [],
    "words": [
     "ソーセージ",
     "チーズ",
     "バター",
     "ヨーグルト",
     "お湯",
     "緑茶",
     "紅茶",
     "麦茶",
     "コーラ",
     "お酒",
     "ワイン",
     "日本酒",
     "氷",
     "砂糖",
     "塩",
     "醤油",
     "酢",
     "油",
     "こしょう",
     "ソース",
     "ケチャップ",
     "マヨネーズ",
     "わさび",
     "だし",
     "匂い"
    ],
    "lines": [
     {
      "ja": "紅茶とコーヒー、どちらがいいですか？",
      "kana": "こうちゃとコーヒー、どちらがいいですか？",
      "zh": "红茶和咖啡，要哪个？",
      "en": "Black tea or coffee, which would you like?",
      "es": "¿Té o café, qué prefieres?"
     },
     {
      "ja": "緑茶をお願いします。",
      "kana": "りょくちゃをおねがいします。",
      "zh": "请给我绿茶。",
      "en": "Green tea, please.",
      "es": "Té verde, por favor."
     },
     {
      "ja": "氷なしでコーラをください。",
      "kana": "こおりなしでコーラをください。",
      "zh": "请给我不加冰的可乐。",
      "en": "A cola without ice, please.",
      "es": "Una cola sin hielo, por favor."
     },
     {
      "ja": "日本酒とワイン、どちらが好きですか？",
      "kana": "にほんしゅとワイン、どちらがすきですか？",
      "zh": "日本酒和葡萄酒，你喜欢哪个？",
      "en": "Do you prefer sake or wine?",
      "es": "¿Te gusta más el sake o el vino?"
     },
     {
      "ja": "醤油と砂糖と塩を少し入れてください。",
      "kana": "しょうゆとさとうとしおをすこしいれてください。",
      "zh": "请放一点酱油、糖和盐。",
      "en": "Please add a little soy sauce, sugar and salt.",
      "es": "Pon un poco de salsa de soja, azúcar y sal."
     },
     {
      "ja": "わさびは大丈夫ですか？",
      "kana": "わさびはだいじょうぶですか？",
      "zh": "芥末可以吗？",
      "en": "Is wasabi OK for you?",
      "es": "¿Te va bien el wasabi?"
     }
    ]
   },
   {
    "title": {
     "zh": "日本料理和常见菜",
     "en": "Japanese dishes and everyday food",
     "es": "Platos japoneses y comida diaria"
    },
    "ladder": [],
    "words": [
     "スープ",
     "味噌汁",
     "カレー",
     "うどん",
     "そば",
     "パスタ",
     "寿司",
     "刺身",
     "天ぷら",
     "とんかつ",
     "焼き肉",
     "焼き魚",
     "唐揚げ",
     "餃子",
     "おにぎり",
     "弁当",
     "丼",
     "牛丼",
     "お好み焼き",
     "たこ焼き",
     "鍋",
     "おでん",
     "ハンバーガー",
     "ピザ",
     "サンドイッチ"
    ],
    "lines": [
     {
      "ja": "お昼はカレーかうどんにします。",
      "kana": "おひるはカレーかうどんにします。",
      "zh": "午饭吃咖喱或者乌冬面。",
      "en": "For lunch I'll have curry or udon.",
      "es": "Para comer tomaré curry o udon."
     },
     {
      "ja": "天ぷらそばを一つください。",
      "kana": "てんぷらそばをひとつください。",
      "zh": "请给我一份天妇罗荞麦面。",
      "en": "One tempura soba, please.",
      "es": "Un soba con tempura, por favor."
     },
     {
      "ja": "刺身は生の魚です。",
      "kana": "さしみはなまのさかなです。",
      "zh": "刺身是生鱼片。",
      "en": "Sashimi is raw fish.",
      "es": "El sashimi es pescado crudo."
     },
     {
      "ja": "コンビニでおにぎりとお弁当を買いました。",
      "kana": "コンビニでおにぎりとおべんとうをかいました。",
      "zh": "在便利店买了饭团和便当。",
      "en": "I bought rice balls and a bento at the convenience store.",
      "es": "Compré onigiri y un bento en la tienda."
     },
     {
      "ja": "大阪でたこ焼きとお好み焼きを食べたいです。",
      "kana": "おおさかでたこやきとおこのみやきをたべたいです。",
      "zh": "我想在大阪吃章鱼烧和大阪烧。",
      "en": "I want to eat takoyaki and okonomiyaki in Osaka.",
      "es": "Quiero comer takoyaki y okonomiyaki en Osaka."
     },
     {
      "ja": "冬はおでんや鍋がおいしいです。",
      "kana": "ふゆはおでんやなべがおいしいです。",
      "zh": "冬天关东煮和火锅很好吃。",
      "en": "Oden and hot pot are delicious in winter.",
      "es": "En invierno el oden y el nabe están ricos."
     }
    ]
   },
   {
    "title": {
     "zh": "甜点和去哪儿吃",
     "en": "Sweets and places to eat",
     "es": "Dulces y sitios para comer"
    },
    "ladder": [],
    "words": [
     "ステーキ",
     "オムライス",
     "チョコレート",
     "クッキー",
     "プリン",
     "団子",
     "餅",
     "せんべい",
     "ポテト",
     "デザート",
     "おやつ",
     "食欲",
     "空腹",
     "栄養",
     "材料",
     "生",
     "冷凍",
     "賞味期限",
     "居酒屋",
     "食堂",
     "喫茶店",
     "カフェ",
     "ファミレス",
     "定食屋",
     "屋台"
    ],
    "lines": [
     {
      "ja": "デザートはプリンにします。",
      "kana": "デザートはプリンにします。",
      "zh": "甜点我要布丁。",
      "en": "I'll have pudding for dessert.",
      "es": "De postre tomaré flan."
     },
     {
      "ja": "おやつにせんべいを食べました。",
      "kana": "おやつにせんべいをたべました。",
      "zh": "下午点心吃了仙贝。",
      "en": "I had rice crackers as a snack.",
      "es": "De merienda comí galletas de arroz."
     },
     {
      "ja": "この牛乳の賞味期限はいつですか？",
      "kana": "このぎゅうにゅうのしょうみきげんはいつですか？",
      "zh": "这个牛奶的保质期是什么时候？",
      "en": "When is this milk's best-before date?",
      "es": "¿Cuándo caduca esta leche?"
     },
     {
      "ja": "駅の近くに安い定食屋があります。",
      "kana": "えきのちかくにやすいていしょくやがあります。",
      "zh": "车站附近有一家便宜的套餐店。",
      "en": "There's a cheap set-meal restaurant near the station.",
      "es": "Cerca de la estación hay un restaurante de menús barato."
     },
     {
      "ja": "喫茶店でコーヒーを飲みましょう。",
      "kana": "きっさてんでコーヒーをのみましょう。",
      "zh": "我们去咖啡馆喝咖啡吧。",
      "en": "Let's have coffee at a café.",
      "es": "Tomemos un café en una cafetería."
     },
     {
      "ja": "今日はあまり食欲がありません。",
      "kana": "きょうはあまりしょくよくがありません。",
      "zh": "今天不太有食欲。",
      "en": "I don't have much appetite today.",
      "es": "Hoy no tengo mucho apetito."
     }
    ]
   },
   {
    "title": {
     "zh": "在餐厅点餐",
     "en": "Ordering at a restaurant",
     "es": "Pedir en un restaurante"
    },
    "ladder": [
     "l34"
    ],
    "words": [
     "バー",
     "メニュー",
     "注文",
     "お勧め",
     "定食",
     "セット",
     "単品",
     "大盛り",
     "並盛り",
     "小盛り",
     "おかわり",
     "持ち帰り",
     "テイクアウト",
     "店内",
     "席",
     "禁煙席",
     "喫煙",
     "カウンター",
     "個室",
     "満席",
     "予約",
     "お会計",
     "会計",
     "割り勘",
     "別々"
    ],
    "lines": [
     {
      "ja": "すみません、メニューをお願いします。",
      "kana": "すみません、メニューをおねがいします。",
      "zh": "不好意思，请给我菜单。",
      "en": "Excuse me, the menu, please.",
      "es": "Perdone, la carta, por favor."
     },
     {
      "ja": "お勧めは何ですか？",
      "kana": "おすすめはなんですか？",
      "zh": "有什么推荐的？",
      "en": "What do you recommend?",
      "es": "¿Qué me recomienda?"
     },
     {
      "ja": "この定食を一つと、ビールを二つください。",
      "kana": "このていしょくをひとつと、ビールをふたつください。",
      "zh": "请给我一份这个套餐和两杯啤酒。",
      "en": "One of this set meal and two beers, please.",
      "es": "Un menú de este y dos cervezas, por favor."
     },
     {
      "ja": "ご飯は大盛りにできますか？",
      "kana": "ごはんはおおもりにできますか？",
      "zh": "米饭可以要大份吗？",
      "en": "Can I have a large serving of rice?",
      "es": "¿Puede ser ración grande de arroz?"
     },
     {
      "ja": "持ち帰りでお願いします。",
      "kana": "もちかえりでおねがいします。",
      "zh": "我要外带。",
      "en": "To take away, please.",
      "es": "Para llevar, por favor."
     },
     {
      "ja": "すみません、七時に二人で予約しました。",
      "kana": "すみません、しちじにふたりでよやくしました。",
      "zh": "不好意思，我预约了七点两位。",
      "en": "Excuse me, I booked a table for two at seven.",
      "es": "Perdone, reservé para dos a las siete."
     }
    ]
   },
   {
    "title": {
     "zh": "结账、餐具和饮品",
     "en": "Paying, tableware and drinks",
     "es": "Pagar, cubiertos y bebidas"
    },
    "ladder": [],
    "words": [
     "ご馳走",
     "おつり",
     "レシート",
     "領収書",
     "レジ",
     "袋",
     "レジ袋",
     "スプーン",
     "フォーク",
     "ナイフ",
     "ストロー",
     "お皿",
     "茶碗",
     "コップ",
     "グラス",
     "おしぼり",
     "お冷",
     "お通し",
     "飲み放題",
     "食べ放題",
     "生ビール",
     "とりあえず",
     "ハイボール",
     "サワー",
     "焼酎"
    ],
    "lines": [
     {
      "ja": "お会計をお願いします。",
      "kana": "おかいけいをおねがいします。",
      "zh": "请结账。",
      "en": "The bill, please.",
      "es": "La cuenta, por favor."
     },
     {
      "ja": "カードで払えますか？",
      "kana": "カードではらえますか？",
      "zh": "可以刷卡吗？",
      "en": "Can I pay by card?",
      "es": "¿Puedo pagar con tarjeta?"
     },
     {
      "ja": "レシートはいりません。",
      "kana": "レシートはいりません。",
      "zh": "不要小票。",
      "en": "I don't need the receipt.",
      "es": "No necesito el ticket."
     },
     {
      "ja": "フォークとスプーンをください。",
      "kana": "フォークとスプーンをください。",
      "zh": "请给我叉子和勺子。",
      "en": "A fork and a spoon, please.",
      "es": "Un tenedor y una cuchara, por favor."
     },
     {
      "ja": "とりあえず生ビールを三つ！",
      "kana": "とりあえずなまビールをみっつ！",
      "zh": "先来三杯生啤！",
      "en": "Three draft beers to start!",
      "es": "¡Para empezar, tres cañas!"
     },
     {
      "ja": "この店は飲み放題がありますか？",
      "kana": "このみせはのみほうだいがありますか？",
      "zh": "这家店有畅饮吗？",
      "en": "Does this place have all-you-can-drink?",
      "es": "¿Este local tiene barra libre?"
     }
    ]
   },
   {
    "title": {
     "zh": "居酒屋和便利店付款",
     "en": "The izakaya and paying at the convenience store",
     "es": "La izakaya y pagar en la tienda"
    },
    "ladder": [],
    "words": [
     "梅酒",
     "ウーロン茶",
     "ソフトドリンク",
     "おつまみ",
     "枝豆",
     "焼き鳥",
     "串",
     "揚げ物",
     "漬物",
     "冷奴",
     "卵焼き",
     "締め",
     "二次会",
     "飲み会",
     "温めますか",
     "ポイントカード",
     "電子マネー",
     "現金",
     "カード",
     "払い",
     "一括",
     "年齢確認",
     "肉まん",
     "カップ麺",
     "ホットスナック"
    ],
    "lines": [
     {
      "ja": "枝豆と焼き鳥をお願いします。",
      "kana": "えだまめとやきとりをおねがいします。",
      "zh": "请给我毛豆和烤鸡肉串。",
      "en": "Edamame and yakitori, please.",
      "es": "Edamame y yakitori, por favor."
     },
     {
      "ja": "私はお酒が飲めないので、ウーロン茶にします。",
      "kana": "わたしはおさけがのめないので、ウーロンちゃにします。",
      "zh": "我不能喝酒，所以要乌龙茶。",
      "en": "I can't drink alcohol, so I'll have oolong tea.",
      "es": "No puedo beber alcohol, así que tomaré té oolong."
     },
     {
      "ja": "今夜は会社の飲み会があります。",
      "kana": "こんやはかいしゃののみかいがあります。",
      "zh": "今晚有公司的酒会。",
      "en": "There's a work drinking party tonight.",
      "es": "Esta noche hay una cena de empresa."
     },
     {
      "ja": "お弁当、温めますか？",
      "kana": "おべんとう、あたためますか？",
      "zh": "便当要加热吗？",
      "en": "Shall I heat up your bento?",
      "es": "¿Le caliento el bento?"
     },
     {
      "ja": "現金で払います。",
      "kana": "げんきんではらいます。",
      "zh": "我用现金付。",
      "en": "I'll pay in cash.",
      "es": "Pago en efectivo."
     },
     {
      "ja": "肉まんを一つください。",
      "kana": "にくまんをひとつください。",
      "zh": "请给我一个肉包子。",
      "en": "One meat bun, please.",
      "es": "Un bollo de carne, por favor."
     }
    ]
   },
   {
    "title": {
     "zh": "便利店里的东西",
     "en": "Things at the convenience store",
     "es": "Cosas de la tienda"
    },
    "ladder": [],
    "words": [
     "総菜",
     "飲料",
     "瓶",
     "ペットボトル",
     "紙パック",
     "雑誌",
     "切手",
     "コピー機",
     "ATM",
     "お手洗い",
     "営業中",
     "準備中",
     "二十四時間",
     "ラストオーダー",
     "辛口",
     "甘口",
     "熱燗",
     "冷や"
    ],
    "lines": [
     {
      "ja": "すみません、お手洗いはどこですか？",
      "kana": "すみません、おてあらいはどこですか？",
      "zh": "不好意思，洗手间在哪里？",
      "en": "Excuse me, where is the restroom?",
      "es": "Perdone, ¿dónde está el baño?"
     },
     {
      "ja": "このコンビニは二十四時間営業です。",
      "kana": "このコンビニはにじゅうよじかんえいぎょうです。",
      "zh": "这家便利店二十四小时营业。",
      "en": "This convenience store is open 24 hours.",
      "es": "Esta tienda abre las 24 horas."
     },
     {
      "ja": "ATMはありますか？",
      "kana": "エーティーエムはありますか？",
      "zh": "有取款机吗？",
      "en": "Is there an ATM?",
      "es": "¿Hay un cajero?"
     },
     {
      "ja": "切手と雑誌を買いました。",
      "kana": "きってとざっしをかいました。",
      "zh": "买了邮票和杂志。",
      "en": "I bought stamps and a magazine.",
      "es": "Compré sellos y una revista."
     },
     {
      "ja": "お店は今、準備中です。",
      "kana": "おみせはいま、じゅんびちゅうです。",
      "zh": "店里现在在准备中，还没开门。",
      "en": "The shop isn't open yet.",
      "es": "La tienda aún no ha abierto."
     },
     {
      "ja": "ラストオーダーは何時ですか？",
      "kana": "ラストオーダーはなんじですか？",
      "zh": "最后点餐是几点？",
      "en": "What time is last order?",
      "es": "¿A qué hora es el último pedido?"
     }
    ]
   }
  ]
 },
 {
  "key": "shop",
  "color": "amber",
  "name": {
   "zh": "⑧ 购物",
   "en": "⑧ Shopping",
   "es": "⑧ Compras"
  },
  "squares": [
   {
    "title": {
     "zh": "各种商店",
     "en": "Kinds of shops",
     "es": "Tipos de tiendas"
    },
    "ladder": [],
    "words": [
     "買い物",
     "お店",
     "デパート",
     "商店街",
     "市場",
     "売り場",
     "百円ショップ",
     "薬局",
     "ドラッグストア",
     "本屋",
     "花屋",
     "パン屋",
     "八百屋",
     "肉屋",
     "魚屋",
     "電気屋",
     "自動販売機",
     "値段",
     "価格",
     "料金"
    ],
    "lines": [
     {
      "ja": "デパートで買い物をします。",
      "kana": "デパートでかいものをします。",
      "zh": "在百货商场购物。",
      "en": "I go shopping at the department store.",
      "es": "Compro en los grandes almacenes."
     },
     {
      "ja": "駅の前に花屋とパン屋があります。",
      "kana": "えきのまえにはなやとパンやがあります。",
      "zh": "车站前面有花店和面包店。",
      "en": "There's a florist and a bakery in front of the station.",
      "es": "Delante de la estación hay una floristería y una panadería."
     },
     {
      "ja": "薬局はどこですか？",
      "kana": "やっきょくはどこですか？",
      "zh": "药店在哪里？",
      "en": "Where is the pharmacy?",
      "es": "¿Dónde está la farmacia?"
     },
     {
      "ja": "百円ショップは安くて便利です。",
      "kana": "ひゃくえんショップはやすくてべんりです。",
      "zh": "百元店又便宜又方便。",
      "en": "100-yen shops are cheap and handy.",
      "es": "Las tiendas de 100 yenes son baratas y prácticas."
     },
     {
      "ja": "自動販売機で水を買いました。",
      "kana": "じどうはんばいきでみずをかいました。",
      "zh": "在自动售货机买了水。",
      "en": "I bought water from a vending machine.",
      "es": "Compré agua en una máquina expendedora."
     },
     {
      "ja": "この本の値段はいくらですか？",
      "kana": "このほんのねだんはいくらですか？",
      "zh": "这本书多少钱？",
      "en": "How much is this book?",
      "es": "¿Cuánto cuesta este libro?"
     }
    ]
   },
   {
    "title": {
     "zh": "价格、税和打折",
     "en": "Prices, tax and discounts",
     "es": "Precios, impuestos y descuentos"
    },
    "ladder": [
     "l26",
     "l09"
    ],
    "words": [
     "代金",
     "税金",
     "消費税",
     "税込み",
     "税抜き",
     "免税",
     "無料",
     "有料",
     "割引",
     "半額",
     "セール",
     "特売",
     "お得",
     "安売り",
     "値引き",
     "クーポン",
     "ポイント",
     "小銭",
     "お札",
     "硬貨"
    ],
    "lines": [
     {
      "ja": "これは税込みですか？",
      "kana": "これはぜいこみですか？",
      "zh": "这个含税吗？",
      "en": "Does this include tax?",
      "es": "¿Esto lleva el impuesto incluido?"
     },
     {
      "ja": "今日はセールで、全部半額です。",
      "kana": "きょうはセールで、ぜんぶはんがくです。",
      "zh": "今天促销，全部半价。",
      "en": "There's a sale today: everything is half price.",
      "es": "Hoy hay rebajas: todo a mitad de precio."
     },
     {
      "ja": "このクーポンは使えますか？",
      "kana": "このクーポンはつかえますか？",
      "zh": "这张优惠券能用吗？",
      "en": "Can I use this coupon?",
      "es": "¿Puedo usar este cupón?"
     },
     {
      "ja": "免税できますか？",
      "kana": "めんぜいできますか？",
      "zh": "可以免税吗？",
      "en": "Can I get it tax-free?",
      "es": "¿Puede ser libre de impuestos?"
     },
     {
      "ja": "袋は有料です。",
      "kana": "ふくろはゆうりょうです。",
      "zh": "袋子要收费。",
      "en": "Bags cost extra.",
      "es": "Las bolsas se cobran."
     },
     {
      "ja": "小銭がありません。",
      "kana": "こぜにがありません。",
      "zh": "我没有零钱。",
      "en": "I don't have any small change.",
      "es": "No tengo cambio."
     }
    ]
   },
   {
    "title": {
     "zh": "付款、钱和商品",
     "en": "Paying, money and goods",
     "es": "Pagar, dinero y productos"
    },
    "ladder": [],
    "words": [
     "クレジットカード",
     "支払い",
     "現金払い",
     "両替",
     "口座",
     "通帳",
     "貯金",
     "給料",
     "収入",
     "借金",
     "節約",
     "無駄遣い",
     "商品",
     "品物",
     "製品",
     "新品",
     "中古",
     "在庫",
     "売り切れ",
     "品切れ"
    ],
    "lines": [
     {
      "ja": "クレジットカードで払います。",
      "kana": "クレジットカードではらいます。",
      "zh": "我用信用卡付。",
      "en": "I'll pay by credit card.",
      "es": "Pago con tarjeta de crédito."
     },
     {
      "ja": "空港で両替しました。",
      "kana": "くうこうでりょうがえしました。",
      "zh": "在机场换了钱。",
      "en": "I changed money at the airport.",
      "es": "Cambié dinero en el aeropuerto."
     },
     {
      "ja": "毎月少し貯金しています。",
      "kana": "まいつきすこしちょきんしています。",
      "zh": "我每个月存一点钱。",
      "en": "I save a little every month.",
      "es": "Ahorro un poco cada mes."
     },
     {
      "ja": "このパソコンは中古ですが、まだ新しいです。",
      "kana": "このパソコンはちゅうこですが、まだあたらしいです。",
      "zh": "这台电脑是二手的，但还很新。",
      "en": "This computer is second-hand, but still new.",
      "es": "Este ordenador es de segunda mano, pero aún está nuevo."
     },
     {
      "ja": "すみません、この商品は売り切れです。",
      "kana": "すみません、このしょうひんはうりきれです。",
      "zh": "对不起，这个商品卖完了。",
      "en": "Sorry, this item is sold out.",
      "es": "Lo siento, este artículo está agotado."
     },
     {
      "ja": "無駄遣いをしないで、節約します。",
      "kana": "むだづかいをしないで、せつやくします。",
      "zh": "不乱花钱，要节约。",
      "en": "I won't waste money; I'll save.",
      "es": "No malgasto: ahorro."
     }
    ]
   },
   {
    "title": {
     "zh": "尺寸、退换和礼物",
     "en": "Sizes, returns and presents",
     "es": "Tallas, devoluciones y regalos"
    },
    "ladder": [],
    "words": [
     "人気商品",
     "限定",
     "見本",
     "サイズ",
     "種類",
     "形",
     "大きさ",
     "重さ",
     "長さ",
     "試着室",
     "返品",
     "交換",
     "保証",
     "包装",
     "プレゼント",
     "お土産",
     "贈り物",
     "ギフト",
     "紙袋",
     "かご"
    ],
    "lines": [
     {
      "ja": "もう少し大きいサイズはありますか？",
      "kana": "もうすこしおおきいサイズはありますか？",
      "zh": "有大一点的尺寸吗？",
      "en": "Do you have a slightly bigger size?",
      "es": "¿Tiene una talla un poco más grande?"
     },
     {
      "ja": "試着室はどこですか？",
      "kana": "しちゃくしつはどこですか？",
      "zh": "试衣间在哪里？",
      "en": "Where is the fitting room?",
      "es": "¿Dónde está el probador?"
     },
     {
      "ja": "これを返品できますか？",
      "kana": "これをへんぴんできますか？",
      "zh": "这个可以退货吗？",
      "en": "Can I return this?",
      "es": "¿Puedo devolver esto?"
     },
     {
      "ja": "プレゼント用に包装してください。",
      "kana": "プレゼントようにほうそうしてください。",
      "zh": "请包装成礼物。",
      "en": "Please gift-wrap it.",
      "es": "Envuélvalo para regalo, por favor."
     },
     {
      "ja": "家族にお土産を買いたいです。",
      "kana": "かぞくにおみやげをかいたいです。",
      "zh": "我想给家人买伴手礼。",
      "en": "I want to buy souvenirs for my family.",
      "es": "Quiero comprar recuerdos para mi familia."
     },
     {
      "ja": "この限定のお菓子は人気です。",
      "kana": "このげんていのおかしはにんきです。",
      "zh": "这个限定的点心很受欢迎。",
      "en": "These limited-edition sweets are popular.",
      "es": "Estos dulces de edición limitada son populares."
     }
    ]
   },
   {
    "title": {
     "zh": "商场设施和网购",
     "en": "Store facilities and online shopping",
     "es": "Instalaciones de la tienda y compras en línea"
    },
    "ladder": [],
    "words": [
     "カート",
     "エスカレーター",
     "エレベーター",
     "入口",
     "出口",
     "営業時間",
     "開店",
     "閉店",
     "定休日",
     "通販",
     "送料",
     "配達",
     "宅配便",
     "荷物",
     "届け先",
     "着払い",
     "受け取り",
     "サービス",
     "安物",
     "高級"
    ],
    "lines": [
     {
      "ja": "エレベーターはあちらです。",
      "kana": "エレベーターはあちらです。",
      "zh": "电梯在那边。",
      "en": "The elevator is over there.",
      "es": "El ascensor está por allí."
     },
     {
      "ja": "出口はどこですか？",
      "kana": "でぐちはどこですか？",
      "zh": "出口在哪里？",
      "en": "Where is the exit?",
      "es": "¿Dónde está la salida?"
     },
     {
      "ja": "営業時間は十時から八時までです。",
      "kana": "えいぎょうじかんはじゅうじからはちじまでです。",
      "zh": "营业时间是十点到八点。",
      "en": "Opening hours are from ten to eight.",
      "es": "El horario es de diez a ocho."
     },
     {
      "ja": "水曜日は定休日です。",
      "kana": "すいようびはていきゅうびです。",
      "zh": "星期三是固定休息日。",
      "en": "Wednesday is the regular closing day.",
      "es": "Los miércoles cierra."
     },
     {
      "ja": "通販でかばんを買いました。送料は無料でした。",
      "kana": "つうはんでかばんをかいました。そうりょうはむりょうでした。",
      "zh": "在网上买了包，运费免费。",
      "en": "I bought a bag online. Shipping was free.",
      "es": "Compré un bolso por internet. El envío fue gratis."
     },
     {
      "ja": "明日、荷物が届きます。",
      "kana": "あした、にもつがとどきます。",
      "zh": "明天包裹会到。",
      "en": "My package arrives tomorrow.",
      "es": "Mañana llega mi paquete."
     }
    ]
   },
   {
    "title": {
     "zh": "衣服：上衣和裤子",
     "en": "Clothes: tops and trousers",
     "es": "Ropa: prendas de arriba y pantalones"
    },
    "ladder": [
     "l37"
    ],
    "words": [
     "ブランド",
     "服",
     "洋服",
     "着物",
     "浴衣",
     "制服",
     "スーツ",
     "Tシャツ",
     "ワイシャツ",
     "ブラウス",
     "セーター",
     "パーカー",
     "ジャケット",
     "コート",
     "上着",
     "下着",
     "パジャマ",
     "ズボン",
     "パンツ",
     "ジーンズ"
    ],
    "lines": [
     {
      "ja": "今日は暑いので、Tシャツを着ます。",
      "kana": "きょうはあついので、Tシャツをきます。",
      "zh": "今天很热，所以穿 T 恤。",
      "en": "It's hot today, so I'll wear a T-shirt.",
      "es": "Hoy hace calor, así que me pongo una camiseta."
     },
     {
      "ja": "寒いから、コートとセーターを着てください。",
      "kana": "さむいから、コートとセーターをきてください。",
      "zh": "天冷，请穿上大衣和毛衣。",
      "en": "It's cold, so wear a coat and a sweater.",
      "es": "Hace frío: ponte el abrigo y un jersey."
     },
     {
      "ja": "会社にはスーツで行きます。",
      "kana": "かいしゃにはスーツでいきます。",
      "zh": "我穿西装去公司。",
      "en": "I go to work in a suit.",
      "es": "Voy a la oficina con traje."
     },
     {
      "ja": "夏祭りで浴衣を着たいです。",
      "kana": "なつまつりでゆかたをきたいです。",
      "zh": "我想在夏日祭穿浴衣。",
      "en": "I want to wear a yukata at the summer festival.",
      "es": "Quiero ponerme un yukata en el festival de verano."
     },
     {
      "ja": "このジーンズは少し長いです。",
      "kana": "このジーンズはすこしながいです。",
      "zh": "这条牛仔裤有点长。",
      "en": "These jeans are a bit long.",
      "es": "Estos vaqueros son un poco largos."
     },
     {
      "ja": "パジャマに着替えて寝ます。",
      "kana": "パジャマにきがえてねます。",
      "zh": "换上睡衣睡觉。",
      "en": "I change into pajamas and go to bed.",
      "es": "Me pongo el pijama y me acuesto."
     }
    ]
   },
   {
    "title": {
     "zh": "裙子、鞋和饰品",
     "en": "Skirts, shoes and accessories",
     "es": "Faldas, zapatos y accesorios"
    },
    "ladder": [],
    "words": [
     "スカート",
     "ドレス",
     "水着",
     "靴",
     "靴下",
     "スニーカー",
     "サンダル",
     "ブーツ",
     "スリッパ",
     "ハイヒール",
     "手袋",
     "マフラー",
     "ネクタイ",
     "ベルト",
     "指輪",
     "ネックレス",
     "ピアス",
     "腕時計",
     "アクセサリー",
     "袖"
    ],
    "lines": [
     {
      "ja": "新しい靴を買いたいです。",
      "kana": "あたらしいくつをかいたいです。",
      "zh": "我想买新鞋。",
      "en": "I want to buy new shoes.",
      "es": "Quiero comprar zapatos nuevos."
     },
     {
      "ja": "家の中ではスリッパを履きます。",
      "kana": "いえのなかではスリッパをはきます。",
      "zh": "在家里穿拖鞋。",
      "en": "At home I wear slippers.",
      "es": "En casa llevo zapatillas."
     },
     {
      "ja": "冬は手袋とマフラーが必要です。",
      "kana": "ふゆはてぶくろとマフラーがひつようです。",
      "zh": "冬天需要手套和围巾。",
      "en": "In winter you need gloves and a scarf.",
      "es": "En invierno hacen falta guantes y bufanda."
     },
     {
      "ja": "このネックレスは母へのプレゼントです。",
      "kana": "このネックレスはははへのプレゼントです。",
      "zh": "这条项链是给妈妈的礼物。",
      "en": "This necklace is a present for my mother.",
      "es": "Este collar es un regalo para mi madre."
     },
     {
      "ja": "ネクタイをしてください。",
      "kana": "ネクタイをしてください。",
      "zh": "请系上领带。",
      "en": "Please wear a tie.",
      "es": "Póngase corbata, por favor."
     },
     {
      "ja": "この腕時計は父にもらいました。",
      "kana": "このうでどけいはちちにもらいました。",
      "zh": "这块手表是爸爸给我的。",
      "en": "My father gave me this watch.",
      "es": "Este reloj me lo regaló mi padre."
     }
    ]
   },
   {
    "title": {
     "zh": "布料、花纹和颜色",
     "en": "Fabric, patterns and colours",
     "es": "Tejido, estampados y colores"
    },
    "ladder": [],
    "words": [
     "襟",
     "長袖",
     "半袖",
     "生地",
     "綿",
     "革",
     "ウール",
     "柄",
     "無地",
     "デザイン",
     "ファッション",
     "流行",
     "似合う",
     "着替える",
     "黒",
     "黄色",
     "茶色",
     "紫",
     "灰色",
     "ピンク"
    ],
    "lines": [
     {
      "ja": "このシャツは綿ですか？",
      "kana": "このシャツはめんですか？",
      "zh": "这件衬衫是棉的吗？",
      "en": "Is this shirt cotton?",
      "es": "¿Esta camisa es de algodón?"
     },
     {
      "ja": "無地のほうがいいです。",
      "kana": "むじのほうがいいです。",
      "zh": "纯色的比较好。",
      "en": "I prefer plain ones.",
      "es": "Prefiero liso."
     },
     {
      "ja": "その色、よく似合いますね。",
      "kana": "そのいろ、よくにあいますね。",
      "zh": "那个颜色很适合你呢。",
      "en": "That colour really suits you.",
      "es": "Ese color te queda muy bien."
     },
     {
      "ja": "黒と茶色、どちらがいいですか？",
      "kana": "くろとちゃいろ、どちらがいいですか？",
      "zh": "黑色和棕色，哪个好？",
      "en": "Black or brown, which is better?",
      "es": "¿Negro o marrón, cuál es mejor?"
     },
     {
      "ja": "半袖と長袖、どちらにしますか？",
      "kana": "はんそでとながそで、どちらにしますか？",
      "zh": "短袖和长袖，要哪个？",
      "en": "Short sleeves or long sleeves?",
      "es": "¿Manga corta o manga larga?"
     },
     {
      "ja": "革のベルトを探しています。",
      "kana": "かわのベルトをさがしています。",
      "zh": "我在找皮腰带。",
      "en": "I'm looking for a leather belt.",
      "es": "Busco un cinturón de cuero."
     }
    ]
   },
   {
    "title": {
     "zh": "更多颜色和尺码",
     "en": "More colours and sizes",
     "es": "Más colores y tallas"
    },
    "ladder": [],
    "words": [
     "オレンジ",
     "グレー",
     "ベージュ",
     "金色",
     "銀色",
     "紺",
     "水色",
     "茶色い",
     "きつい",
     "緩い",
     "だぶだぶ",
     "Sサイズ",
     "Mサイズ",
     "Lサイズ"
    ],
    "lines": [
     {
      "ja": "Mサイズはありますか？",
      "kana": "Mサイズはありますか？",
      "zh": "有中号吗？",
      "en": "Do you have a medium?",
      "es": "¿Tiene talla M?"
     },
     {
      "ja": "このズボンはちょっときついです。",
      "kana": "このズボンはちょっときついです。",
      "zh": "这条裤子有点紧。",
      "en": "These trousers are a bit tight.",
      "es": "Estos pantalones me aprietan un poco."
     },
     {
      "ja": "少し緩いので、Sサイズをください。",
      "kana": "すこしゆるいので、Sサイズをください。",
      "zh": "有点松，请给我小号。",
      "en": "It's a bit loose, so a small, please.",
      "es": "Me queda un poco ancho; una S, por favor."
     },
     {
      "ja": "紺のセーターとグレーのコートを買いました。",
      "kana": "こんのセーターとグレーのコートをかいました。",
      "zh": "买了藏青色毛衣和灰色大衣。",
      "en": "I bought a navy sweater and a grey coat.",
      "es": "Compré un jersey azul marino y un abrigo gris."
     },
     {
      "ja": "水色のシャツがいいです。",
      "kana": "みずいろのシャツがいいです。",
      "zh": "我想要浅蓝色的衬衫。",
      "en": "I'd like the light blue shirt.",
      "es": "Me gusta la camisa azul claro."
     },
     {
      "ja": "オレンジとベージュ、どちらが好きですか？",
      "kana": "オレンジとベージュ、どちらがすきですか？",
      "zh": "橙色和米色，你喜欢哪个？",
      "en": "Orange or beige, which do you like?",
      "es": "¿Naranja o beige, cuál te gusta?"
     }
    ]
   }
  ]
 },
 {
  "key": "go",
  "color": "sky",
  "name": {
   "zh": "⑨ 出行",
   "en": "⑨ Getting around",
   "es": "⑨ Desplazarse"
  },
  "squares": [
   {
    "title": {
     "zh": "电车、新干线和车票",
     "en": "Trains, the shinkansen and tickets",
     "es": "Trenes, shinkansen y billetes"
    },
    "ladder": [
     "l27"
    ],
    "words": [
     "電車",
     "地下鉄",
     "新幹線",
     "自動車",
     "自転車",
     "バイク",
     "飛行機",
     "船",
     "港",
     "バス停",
     "乗り場",
     "ホーム",
     "番線",
     "改札",
     "乗車券",
     "特急券",
     "定期券",
     "回数券",
     "券売機",
     "窓口",
     "みどりの窓口",
     "ICカード",
     "チャージ",
     "運賃",
     "片道"
    ],
    "lines": [
     {
      "ja": "新幹線で京都に行きます。",
      "kana": "しんかんせんできょうとにいきます。",
      "zh": "坐新干线去京都。",
      "en": "I'm going to Kyoto by shinkansen.",
      "es": "Voy a Kioto en shinkansen."
     },
     {
      "ja": "地下鉄の乗り場はどこですか？",
      "kana": "ちかてつののりばはどこですか？",
      "zh": "地铁乘车处在哪里？",
      "en": "Where do I catch the subway?",
      "es": "¿Dónde se coge el metro?"
     },
     {
      "ja": "毎朝、自転車で駅まで行きます。",
      "kana": "まいあさ、じてんしゃでえきまでいきます。",
      "zh": "每天早上骑自行车去车站。",
      "en": "Every morning I cycle to the station.",
      "es": "Todas las mañanas voy en bici a la estación."
     },
     {
      "ja": "京都まで片道いくらですか？",
      "kana": "きょうとまでかたみちいくらですか？",
      "zh": "到京都单程多少钱？",
      "en": "How much is a one-way ticket to Kyoto?",
      "es": "¿Cuánto cuesta un billete de ida a Kioto?"
     },
     {
      "ja": "ICカードにチャージしたいです。",
      "kana": "アイシーカードにチャージしたいです。",
      "zh": "我想给交通卡充值。",
      "en": "I'd like to top up my IC card.",
      "es": "Quiero recargar mi tarjeta IC."
     },
     {
      "ja": "二番線のホームはどこですか？",
      "kana": "にばんせんのホームはどこですか？",
      "zh": "二号站台在哪里？",
      "en": "Where is platform 2?",
      "es": "¿Dónde está el andén 2?"
     }
    ]
   },
   {
    "title": {
     "zh": "座位、车次和时刻",
     "en": "Seats, train types and times",
     "es": "Asientos, tipos de tren y horarios"
    },
    "ladder": [
     "l17"
    ],
    "words": [
     "往復",
     "指定席",
     "自由席",
     "グリーン車",
     "各駅停車",
     "快速",
     "急行",
     "特急",
     "始発",
     "終電",
     "終点",
     "次の駅",
     "乗り換え",
     "方面",
     "行き",
     "上り",
     "下り",
     "路線",
     "路線図",
     "時刻表",
     "出発",
     "到着",
     "発車",
     "停車",
     "通過"
    ],
    "lines": [
     {
      "ja": "指定席を一枚お願いします。",
      "kana": "していせきをいちまいおねがいします。",
      "zh": "请给我一张指定座位票。",
      "en": "One reserved seat, please.",
      "es": "Un asiento reservado, por favor."
     },
     {
      "ja": "この電車は各駅停車ですか？",
      "kana": "このでんしゃはかくえきていしゃですか？",
      "zh": "这趟电车每站都停吗？",
      "en": "Does this train stop at every station?",
      "es": "¿Este tren para en todas las estaciones?"
     },
     {
      "ja": "次の駅で乗り換えます。",
      "kana": "つぎのえきでのりかえます。",
      "zh": "在下一站换乘。",
      "en": "I change trains at the next station.",
      "es": "Cambio de tren en la próxima estación."
     },
     {
      "ja": "終電は何時ですか？",
      "kana": "しゅうでんはなんじですか？",
      "zh": "末班电车是几点？",
      "en": "What time is the last train?",
      "es": "¿A qué hora sale el último tren?"
     },
     {
      "ja": "時刻表を見てください。",
      "kana": "じこくひょうをみてください。",
      "zh": "请看时刻表。",
      "en": "Please look at the timetable.",
      "es": "Mire el horario, por favor."
     },
     {
      "ja": "飛行機は十時に到着します。",
      "kana": "ひこうきはじゅうじにとうちゃくします。",
      "zh": "飞机十点到达。",
      "en": "The plane arrives at ten.",
      "es": "El avión llega a las diez."
     }
    ]
   },
   {
    "title": {
     "zh": "晚点、道路和路口",
     "en": "Delays, roads and crossings",
     "es": "Retrasos, calles y cruces"
    },
    "ladder": [],
    "words": [
     "遅延",
     "運休",
     "事故",
     "満員",
     "混雑",
     "優先席",
     "女性専用車",
     "車内",
     "忘れ物",
     "道",
     "道路",
     "通り",
     "交差点",
     "信号",
     "横断歩道",
     "角",
     "橋",
     "坂",
     "トンネル",
     "高速道路",
     "駐車場",
     "ガソリンスタンド",
     "地図",
     "方向",
     "東"
    ],
    "lines": [
     {
      "ja": "電車が遅延しています。",
      "kana": "でんしゃがちえんしています。",
      "zh": "电车晚点了。",
      "en": "The train is delayed.",
      "es": "El tren va con retraso."
     },
     {
      "ja": "朝の電車はいつも満員です。",
      "kana": "あさのでんしゃはいつもまんいんです。",
      "zh": "早上的电车总是满员。",
      "en": "Morning trains are always packed.",
      "es": "Los trenes de la mañana siempre van llenos."
     },
     {
      "ja": "電車に忘れ物をしました。",
      "kana": "でんしゃにわすれものをしました。",
      "zh": "我把东西忘在电车上了。",
      "en": "I left something on the train.",
      "es": "Me dejé algo en el tren."
     },
     {
      "ja": "次の交差点を右に曲がってください。",
      "kana": "つぎのこうさてんをみぎにまがってください。",
      "zh": "请在下一个十字路口右转。",
      "en": "Please turn right at the next intersection.",
      "es": "Gire a la derecha en el próximo cruce."
     },
     {
      "ja": "信号の前で待っています。",
      "kana": "しんごうのまえでまっています。",
      "zh": "我在红绿灯前面等着。",
      "en": "I'm waiting in front of the traffic light.",
      "es": "Estoy esperando delante del semáforo."
     },
     {
      "ja": "駐車場はありますか？",
      "kana": "ちゅうしゃじょうはありますか？",
      "zh": "有停车场吗？",
      "en": "Is there a parking lot?",
      "es": "¿Hay aparcamiento?"
     }
    ]
   },
   {
    "title": {
     "zh": "问路：方向和怎么走",
     "en": "Asking the way: directions",
     "es": "Preguntar el camino: direcciones"
    },
    "ladder": [
     "l28"
    ],
    "words": [
     "西",
     "南",
     "北",
     "東口",
     "西口",
     "南口",
     "北口",
     "中央口",
     "まっすぐ行く",
     "右に曲がる",
     "左に曲がる",
     "突き当たり",
     "手前",
     "先",
     "向かい",
     "途中",
     "近道",
     "遠回り",
     "歩いて",
     "距離",
     "目的地",
     "行き方",
     "道に迷う",
     "案内",
     "案内所"
    ],
    "lines": [
     {
      "ja": "東口を出て、まっすぐ行ってください。",
      "kana": "ひがしぐちをでて、まっすぐいってください。",
      "zh": "从东口出去，一直走。",
      "en": "Leave by the east exit and go straight.",
      "es": "Sal por la salida este y sigue recto."
     },
     {
      "ja": "突き当たりを左に曲がります。",
      "kana": "つきあたりをひだりにまがります。",
      "zh": "走到尽头左转。",
      "en": "At the end of the road, turn left.",
      "es": "Al final, gire a la izquierda."
     },
     {
      "ja": "郵便局は銀行の向かいです。",
      "kana": "ゆうびんきょくはぎんこうのむかいです。",
      "zh": "邮局在银行对面。",
      "en": "The post office is opposite the bank.",
      "es": "Correos está enfrente del banco."
     },
     {
      "ja": "駅まで歩いて十分です。",
      "kana": "えきまであるいてじゅっぷんです。",
      "zh": "走到车站十分钟。",
      "en": "It's a ten-minute walk to the station.",
      "es": "A la estación son diez minutos a pie."
     },
     {
      "ja": "すみません、道に迷いました。",
      "kana": "すみません、みちにまよいました。",
      "zh": "不好意思，我迷路了。",
      "en": "Excuse me, I'm lost.",
      "es": "Perdone, me he perdido."
     },
     {
      "ja": "案内所はどこですか？",
      "kana": "あんないじょはどこですか？",
      "zh": "问询处在哪里？",
      "en": "Where is the information desk?",
      "es": "¿Dónde está la oficina de información?"
     }
    ]
   },
   {
    "title": {
     "zh": "开车、机场和行李",
     "en": "Driving, the airport and luggage",
     "es": "Conducir, el aeropuerto y el equipaje"
    },
    "ladder": [],
    "words": [
     "交通",
     "渋滞",
     "免許",
     "運転",
     "シートベルト",
     "レンタカー",
     "乗客",
     "車掌",
     "搭乗",
     "搭乗口",
     "便",
     "国際線",
     "国内線",
     "ビザ",
     "入国",
     "出国",
     "税関",
     "手荷物",
     "スーツケース",
     "ロッカー",
     "コインロッカー",
     "場所",
     "町",
     "街",
     "都市"
    ],
    "lines": [
     {
      "ja": "道路が渋滞しています。",
      "kana": "どうろがじゅうたいしています。",
      "zh": "路上堵车了。",
      "en": "The road is jammed.",
      "es": "Hay atasco en la carretera."
     },
     {
      "ja": "シートベルトをしてください。",
      "kana": "シートベルトをしてください。",
      "zh": "请系好安全带。",
      "en": "Please fasten your seatbelt.",
      "es": "Abróchese el cinturón, por favor."
     },
     {
      "ja": "沖縄でレンタカーを借りたいです。",
      "kana": "おきなわでレンタカーをかりたいです。",
      "zh": "我想在冲绳租车。",
      "en": "I want to rent a car in Okinawa.",
      "es": "Quiero alquilar un coche en Okinawa."
     },
     {
      "ja": "搭乗口は何番ですか？",
      "kana": "とうじょうぐちはなんばんですか？",
      "zh": "登机口是几号？",
      "en": "What number is the boarding gate?",
      "es": "¿Qué número es la puerta de embarque?"
     },
     {
      "ja": "スーツケースをコインロッカーに入れます。",
      "kana": "スーツケースをコインロッカーにいれます。",
      "zh": "把行李箱放进投币储物柜。",
      "en": "I'll put my suitcase in a coin locker.",
      "es": "Meto la maleta en una taquilla."
     },
     {
      "ja": "この町は静かでいいです。",
      "kana": "このまちはしずかでいいです。",
      "zh": "这个城镇很安静，很好。",
      "en": "This town is quiet and nice.",
      "es": "Este pueblo es tranquilo y agradable."
     }
    ]
   },
   {
    "title": {
     "zh": "城市、乡下和地区",
     "en": "City, countryside and regions",
     "es": "Ciudad, campo y regiones"
    },
    "ladder": [
     "l02"
    ],
    "words": [
     "都会",
     "田舎",
     "村",
     "市",
     "県",
     "都",
     "区",
     "国内",
     "海外",
     "外国",
     "京都",
     "北海道",
     "沖縄",
     "アメリカ",
     "韓国",
     "ヨーロッパ",
     "アジア",
     "世界",
     "中心",
     "郊外",
     "地方",
     "地域",
     "周り",
     "辺",
     "建物"
    ],
    "lines": [
     {
      "ja": "私は田舎より都会が好きです。",
      "kana": "わたしはいなかよりとかいがすきです。",
      "zh": "比起乡下我更喜欢大城市。",
      "en": "I prefer the city to the countryside.",
      "es": "Prefiero la ciudad al campo."
     },
     {
      "ja": "夏休みに北海道へ行きました。",
      "kana": "なつやすみにほっかいどうへいきました。",
      "zh": "暑假去了北海道。",
      "en": "I went to Hokkaido in the summer holidays.",
      "es": "En vacaciones de verano fui a Hokkaido."
     },
     {
      "ja": "海外旅行は初めてです。",
      "kana": "かいがいりょこうははじめてです。",
      "zh": "这是我第一次出国旅行。",
      "en": "It's my first trip abroad.",
      "es": "Es mi primer viaje al extranjero."
     },
     {
      "ja": "韓国とアメリカに友達がいます。",
      "kana": "かんこくとアメリカにともだちがいます。",
      "zh": "我在韩国和美国有朋友。",
      "en": "I have friends in Korea and the US.",
      "es": "Tengo amigos en Corea y en Estados Unidos."
     },
     {
      "ja": "この辺にコンビニはありますか？",
      "kana": "このへんにコンビニはありますか？",
      "zh": "这附近有便利店吗？",
      "en": "Is there a convenience store around here?",
      "es": "¿Hay una tienda por aquí?"
     },
     {
      "ja": "あの建物は何ですか？",
      "kana": "あのたてものはなんですか？",
      "zh": "那栋建筑是什么？",
      "en": "What is that building?",
      "es": "¿Qué es ese edificio?"
     }
    ]
   },
   {
    "title": {
     "zh": "医院、派出所和公共场所",
     "en": "Hospitals, police boxes and public places",
     "es": "Hospitales, comisarías y lugares públicos"
    },
    "ladder": [],
    "words": [
     "マンション",
     "病院",
     "郵便局",
     "交番",
     "警察署",
     "消防署",
     "市役所",
     "区役所",
     "大使館",
     "図書館",
     "美術館",
     "博物館",
     "映画館",
     "広場",
     "動物園",
     "水族館",
     "遊園地",
     "神社",
     "お寺",
     "教会",
     "城",
     "温泉",
     "銭湯",
     "旅館",
     "ジム"
    ],
    "lines": [
     {
      "ja": "病院はどこですか？",
      "kana": "びょういんはどこですか？",
      "zh": "医院在哪里？",
      "en": "Where is the hospital?",
      "es": "¿Dónde está el hospital?"
     },
     {
      "ja": "財布を落としました。交番はどこですか？",
      "kana": "さいふをおとしました。こうばんはどこですか？",
      "zh": "我丢了钱包。派出所在哪里？",
      "en": "I've lost my wallet. Where is the police box?",
      "es": "He perdido la cartera. ¿Dónde está la comisaría?"
     },
     {
      "ja": "週末は図書館で勉強します。",
      "kana": "しゅうまつはとしょかんでべんきょうします。",
      "zh": "周末在图书馆学习。",
      "en": "I study at the library on weekends.",
      "es": "Los fines de semana estudio en la biblioteca."
     },
     {
      "ja": "子どもと動物園に行きたいです。",
      "kana": "こどもとどうぶつえんにいきたいです。",
      "zh": "我想和孩子去动物园。",
      "en": "I want to go to the zoo with my kids.",
      "es": "Quiero ir al zoo con mis hijos."
     },
     {
      "ja": "京都でお寺と神社を見ました。",
      "kana": "きょうとでおてらとじんじゃをみました。",
      "zh": "在京都看了寺庙和神社。",
      "en": "I saw temples and shrines in Kyoto.",
      "es": "En Kioto vi templos y santuarios."
     },
     {
      "ja": "温泉のある旅館に泊まりたいです。",
      "kana": "おんせんのあるりょかんにとまりたいです。",
      "zh": "我想住有温泉的日式旅馆。",
      "en": "I want to stay at a ryokan with a hot spring.",
      "es": "Quiero alojarme en un ryokan con aguas termales."
     }
    ]
   },
   {
    "title": {
     "zh": "楼里的地方和景点",
     "en": "Inside buildings and sights",
     "es": "Dentro de los edificios y lugares turísticos"
    },
    "ladder": [],
    "words": [
     "プール",
     "美容院",
     "床屋",
     "クリーニング屋",
     "コインランドリー",
     "工場",
     "事務所",
     "会場",
     "受付",
     "ロビー",
     "階段",
     "廊下",
     "屋上",
     "地下",
     "一階建て",
     "非常口",
     "喫煙所",
     "駐輪場",
     "売店",
     "観光地",
     "名所",
     "景色",
     "眺め",
     "山",
     "湖"
    ],
    "lines": [
     {
      "ja": "美容院を予約しました。",
      "kana": "びよういんをよやくしました。",
      "zh": "我预约了美发店。",
      "en": "I booked a hair salon.",
      "es": "He reservado en la peluquería."
     },
     {
      "ja": "受付は一階です。",
      "kana": "うけつけはいっかいです。",
      "zh": "前台在一楼。",
      "en": "Reception is on the ground floor.",
      "es": "La recepción está en la planta baja."
     },
     {
      "ja": "エレベーターがないので、階段を使います。",
      "kana": "エレベーターがないので、かいだんをつかいます。",
      "zh": "没有电梯，所以走楼梯。",
      "en": "There's no elevator, so I take the stairs.",
      "es": "No hay ascensor, así que uso las escaleras."
     },
     {
      "ja": "非常口はあちらです。",
      "kana": "ひじょうぐちはあちらです。",
      "zh": "紧急出口在那边。",
      "en": "The emergency exit is over there.",
      "es": "La salida de emergencia está por allí."
     },
     {
      "ja": "ここから山の景色がきれいです。",
      "kana": "ここからやまのけしきがきれいです。",
      "zh": "从这里看，山景很美。",
      "en": "The mountain view from here is beautiful.",
      "es": "Desde aquí la vista de la montaña es preciosa."
     },
     {
      "ja": "有名な観光地に行きました。",
      "kana": "ゆうめいなかんこうちにいきました。",
      "zh": "去了有名的旅游景点。",
      "en": "I went to a famous tourist spot.",
      "es": "Fui a un lugar turístico famoso."
     }
    ]
   },
   {
    "title": {
     "zh": "大自然和故乡",
     "en": "Nature and hometown",
     "es": "La naturaleza y el pueblo natal"
    },
    "ladder": [],
    "words": [
     "島",
     "森",
     "林",
     "畑",
     "田んぼ",
     "庭",
     "海岸",
     "浜",
     "谷",
     "ここら辺",
     "どこにも",
     "あちこち",
     "全国",
     "国際",
     "現地",
     "地元",
     "故郷"
    ],
    "lines": [
     {
      "ja": "島の海岸はとてもきれいでした。",
      "kana": "しまのかいがんはとてもきれいでした。",
      "zh": "岛上的海岸非常漂亮。",
      "en": "The island's coast was very beautiful.",
      "es": "La costa de la isla era preciosa."
     },
     {
      "ja": "祖父は畑で野菜を作っています。",
      "kana": "そふははたけでやさいをつくっています。",
      "zh": "祖父在地里种菜。",
      "en": "My grandfather grows vegetables in his field.",
      "es": "Mi abuelo cultiva verduras en su huerto."
     },
     {
      "ja": "家の庭に花があります。",
      "kana": "いえのにわにはながあります。",
      "zh": "家里的院子里有花。",
      "en": "There are flowers in our garden.",
      "es": "Hay flores en el jardín de casa."
     },
     {
      "ja": "ここら辺は静かです。",
      "kana": "ここらへんはしずかです。",
      "zh": "这一带很安静。",
      "en": "It's quiet around here.",
      "es": "Por aquí es tranquilo."
     },
     {
      "ja": "日曜日はどこにも行きませんでした。",
      "kana": "にちようびはどこにもいきませんでした。",
      "zh": "星期天哪里也没去。",
      "en": "I didn't go anywhere on Sunday.",
      "es": "El domingo no fui a ningún sitio."
     },
     {
      "ja": "私の故郷は小さい町です。",
      "kana": "わたしのふるさとはちいさいまちです。",
      "zh": "我的故乡是个小镇。",
      "en": "My hometown is a small town.",
      "es": "Mi pueblo natal es una ciudad pequeña."
     }
    ]
   }
  ]
 },
 {
  "key": "home",
  "color": "violet",
  "name": {
   "zh": "⑩ 住",
   "en": "⑩ Home",
   "es": "⑩ La casa"
  },
  "squares": [
   {
    "title": {
     "zh": "租房",
     "en": "Renting a flat",
     "es": "Alquilar un piso"
    },
    "ladder": [],
    "words": [
     "一戸建て",
     "賃貸",
     "不動産屋",
     "物件",
     "間取り",
     "ワンルーム",
     "家賃",
     "敷金",
     "礼金",
     "管理費",
     "共益費",
     "更新",
     "契約",
     "契約書",
     "保証人",
     "入居",
     "退去",
     "引っ越し",
     "内見",
     "築年数",
     "駅近",
     "日当たり",
     "南向き"
    ],
    "lines": [
     {
      "ja": "駅近のワンルームを探しています。",
      "kana": "えきちかのワンルームをさがしています。",
      "zh": "我在找离车站近的单间。",
      "en": "I'm looking for a studio near the station.",
      "es": "Busco un estudio cerca de la estación."
     },
     {
      "ja": "家賃はいくらですか？",
      "kana": "やちんはいくらですか？",
      "zh": "房租多少钱？",
      "en": "How much is the rent?",
      "es": "¿Cuánto es el alquiler?"
     },
     {
      "ja": "不動産屋で物件を見ました。",
      "kana": "ふどうさんやでぶっけんをみました。",
      "zh": "在房产中介看了房源。",
      "en": "I looked at flats at the estate agent.",
      "es": "Vi pisos en la inmobiliaria."
     },
     {
      "ja": "敷金と礼金はいりますか？",
      "kana": "しききんとれいきんはいりますか？",
      "zh": "需要押金和礼金吗？",
      "en": "Do I need to pay a deposit and key money?",
      "es": "¿Hace falta fianza y dinero de llave?"
     },
     {
      "ja": "来月、引っ越しをします。",
      "kana": "らいげつ、ひっこしをします。",
      "zh": "下个月搬家。",
      "en": "I'm moving next month.",
      "es": "El mes que viene me mudo."
     },
     {
      "ja": "この部屋は南向きで、日当たりがいいです。",
      "kana": "このへやはみなみむきで、ひあたりがいいです。",
      "zh": "这个房间朝南，采光好。",
      "en": "This room faces south and gets lots of sun.",
      "es": "Esta habitación da al sur y tiene mucha luz."
     }
    ]
   },
   {
    "title": {
     "zh": "房间和家具",
     "en": "Rooms and furniture",
     "es": "Habitaciones y muebles"
    },
    "ladder": [
     "l10"
    ],
    "words": [
     "キッチン",
     "お風呂",
     "浴室",
     "洗面所",
     "ベランダ",
     "押し入れ",
     "クローゼット",
     "畳",
     "和室",
     "洋室",
     "床",
     "天井",
     "戸",
     "カーテン",
     "机",
     "布団",
     "毛布",
     "枕",
     "棚",
     "本棚",
     "引き出し",
     "たんす",
     "鏡"
    ],
    "lines": [
     {
      "ja": "キッチンとお風呂は別々ですか？",
      "kana": "キッチンとおふろはべつべつですか？",
      "zh": "厨房和浴室是分开的吗？",
      "en": "Are the kitchen and bathroom separate?",
      "es": "¿La cocina y el baño están separados?"
     },
     {
      "ja": "ベランダで洗濯物を干します。",
      "kana": "ベランダでせんたくものをほします。",
      "zh": "在阳台晾衣服。",
      "en": "I hang the laundry on the balcony.",
      "es": "Tiendo la ropa en el balcón."
     },
     {
      "ja": "和室に布団を敷いて寝ます。",
      "kana": "わしつにふとんをしいてねます。",
      "zh": "在日式房间铺被褥睡觉。",
      "en": "I lay out a futon in the tatami room and sleep.",
      "es": "Duermo en un futón en la habitación de tatami."
     },
     {
      "ja": "本棚に本がたくさんあります。",
      "kana": "ほんだなにほんがたくさんあります。",
      "zh": "书架上有很多书。",
      "en": "There are many books on the bookshelf.",
      "es": "Hay muchos libros en la estantería."
     },
     {
      "ja": "カーテンを閉めてください。",
      "kana": "カーテンをしめてください。",
      "zh": "请拉上窗帘。",
      "en": "Please close the curtains.",
      "es": "Cierra las cortinas, por favor."
     },
     {
      "ja": "鍵は机の引き出しの中です。",
      "kana": "かぎはつくえのひきだしのなかです。",
      "zh": "钥匙在桌子的抽屉里。",
      "en": "The key is in the desk drawer.",
      "es": "La llave está en el cajón del escritorio."
     }
    ]
   },
   {
    "title": {
     "zh": "家电和水电费",
     "en": "Appliances and bills",
     "es": "Electrodomésticos y facturas"
    },
    "ladder": [],
    "words": [
     "電気",
     "電灯",
     "スイッチ",
     "コンセント",
     "電池",
     "家電",
     "冷蔵庫",
     "電子レンジ",
     "炊飯器",
     "洗濯機",
     "掃除機",
     "エアコン",
     "暖房",
     "冷房",
     "扇風機",
     "ストーブ",
     "ドライヤー",
     "アイロン",
     "水道",
     "光熱費",
     "電気代",
     "水道代",
     "ガス代"
    ],
    "lines": [
     {
      "ja": "電気をつけてください。",
      "kana": "でんきをつけてください。",
      "zh": "请开灯。",
      "en": "Please turn on the light.",
      "es": "Enciende la luz, por favor."
     },
     {
      "ja": "冷蔵庫に牛乳があります。",
      "kana": "れいぞうこにぎゅうにゅうがあります。",
      "zh": "冰箱里有牛奶。",
      "en": "There's milk in the fridge.",
      "es": "Hay leche en la nevera."
     },
     {
      "ja": "電子レンジで温めます。",
      "kana": "でんしレンジであたためます。",
      "zh": "用微波炉加热。",
      "en": "I heat it up in the microwave.",
      "es": "Lo caliento en el microondas."
     },
     {
      "ja": "暑いので、エアコンをつけましょう。",
      "kana": "あついので、エアコンをつけましょう。",
      "zh": "好热，开空调吧。",
      "en": "It's hot, so let's turn on the air conditioner.",
      "es": "Hace calor: encendamos el aire acondicionado."
     },
     {
      "ja": "洗濯機が壊れました。",
      "kana": "せんたくきがこわれました。",
      "zh": "洗衣机坏了。",
      "en": "The washing machine broke.",
      "es": "Se ha roto la lavadora."
     },
     {
      "ja": "今月は電気代が高かったです。",
      "kana": "こんげつはでんきだいがたかかったです。",
      "zh": "这个月电费很贵。",
      "en": "The electricity bill was high this month.",
      "es": "Este mes la factura de la luz fue cara."
     }
    ]
   },
   {
    "title": {
     "zh": "倒垃圾和做家务",
     "en": "Garbage and housework",
     "es": "La basura y las tareas de casa"
    },
    "ladder": [
     "l18",
     "l38"
    ],
    "words": [
     "ごみ",
     "ごみ箱",
     "ごみ袋",
     "燃えるごみ",
     "燃えないごみ",
     "資源ごみ",
     "粗大ごみ",
     "分別",
     "収集日",
     "掃除",
     "洗濯",
     "洗濯物",
     "干す",
     "畳む",
     "家事",
     "留守",
     "騒音",
     "隣人",
     "管理人",
     "郵便受け",
     "インターホン",
     "オートロック",
     "合鍵"
    ],
    "lines": [
     {
      "ja": "燃えるごみは月曜日と木曜日です。",
      "kana": "もえるごみはげつようびともくようびです。",
      "zh": "可燃垃圾在星期一和星期四扔。",
      "en": "Burnable garbage goes out on Mondays and Thursdays.",
      "es": "La basura combustible se saca los lunes y jueves."
     },
     {
      "ja": "ごみはちゃんと分別してください。",
      "kana": "ごみはちゃんとぶんべつしてください。",
      "zh": "垃圾请好好分类。",
      "en": "Please sort your garbage properly.",
      "es": "Separe bien la basura, por favor."
     },
     {
      "ja": "週末に掃除と洗濯をします。",
      "kana": "しゅうまつにそうじとせんたくをします。",
      "zh": "周末打扫和洗衣服。",
      "en": "I clean and do laundry on weekends.",
      "es": "Los fines de semana limpio y hago la colada."
     },
     {
      "ja": "洗濯物を畳んでください。",
      "kana": "せんたくものをたたんでください。",
      "zh": "请把洗好的衣服叠起来。",
      "en": "Please fold the laundry.",
      "es": "Dobla la ropa, por favor."
     },
     {
      "ja": "隣の部屋の騒音がうるさいです。",
      "kana": "となりのへやのそうおんがうるさいです。",
      "zh": "隔壁房间的噪音很吵。",
      "en": "The noise from next door is loud.",
      "es": "El ruido del piso de al lado molesta."
     },
     {
      "ja": "合鍵を作りたいです。",
      "kana": "あいかぎをつくりたいです。",
      "zh": "我想配一把备用钥匙。",
      "en": "I want to have a spare key made.",
      "es": "Quiero hacer una copia de la llave."
     }
    ]
   },
   {
    "title": {
     "zh": "出问题了和洗漱用品",
     "en": "Problems at home and toiletries",
     "es": "Averías y artículos de aseo"
    },
    "ladder": [],
    "words": [
     "水漏れ",
     "故障",
     "修理",
     "停電",
     "火事",
     "地震",
     "避難",
     "非常用",
     "生活",
     "暮らし",
     "一人暮らし",
     "実家",
     "日用品",
     "石鹸",
     "ハンドソープ",
     "ボディソープ",
     "シャンプー",
     "リンス",
     "洗剤",
     "柔軟剤",
     "歯ブラシ",
     "歯磨き粉",
     "タオル"
    ],
    "lines": [
     {
      "ja": "トイレが故障しています。",
      "kana": "トイレがこしょうしています。",
      "zh": "厕所坏了。",
      "en": "The toilet is broken.",
      "es": "El baño está averiado."
     },
     {
      "ja": "管理人さんに修理をお願いしました。",
      "kana": "かんりにんさんにしゅうりをおねがいしました。",
      "zh": "请管理员来修了。",
      "en": "I asked the building manager to fix it.",
      "es": "Le pedí al encargado que lo arreglara."
     },
     {
      "ja": "昨日の夜、地震がありました。",
      "kana": "きのうのよる、じしんがありました。",
      "zh": "昨天晚上有地震。",
      "en": "There was an earthquake last night.",
      "es": "Anoche hubo un terremoto."
     },
     {
      "ja": "東京で一人暮らしをしています。",
      "kana": "とうきょうでひとりぐらしをしています。",
      "zh": "我在东京一个人住。",
      "en": "I live alone in Tokyo.",
      "es": "Vivo solo en Tokio."
     },
     {
      "ja": "シャンプーと石鹸を買わなければなりません。",
      "kana": "シャンプーとせっけんをかわなければなりません。",
      "zh": "必须买洗发水和肥皂。",
      "en": "I have to buy shampoo and soap.",
      "es": "Tengo que comprar champú y jabón."
     },
     {
      "ja": "新しい歯ブラシとタオルをください。",
      "kana": "あたらしいはブラシとタオルをください。",
      "zh": "请给我新牙刷和毛巾。",
      "en": "A new toothbrush and a towel, please.",
      "es": "Un cepillo de dientes nuevo y una toalla, por favor."
     }
    ]
   },
   {
    "title": {
     "zh": "纸巾、口罩和化妆品",
     "en": "Tissues, masks and cosmetics",
     "es": "Pañuelos, mascarillas y cosméticos"
    },
    "ladder": [],
    "words": [
     "バスタオル",
     "ティッシュ",
     "トイレットペーパー",
     "ウェットティッシュ",
     "ハンカチ",
     "マスク",
     "綿棒",
     "爪切り",
     "かみそり",
     "くし",
     "ブラシ",
     "化粧品",
     "化粧水",
     "乳液",
     "クリーム",
     "日焼け止め",
     "洗顔料",
     "クレンジング",
     "パック",
     "口紅",
     "リップクリーム",
     "ファンデーション",
     "マスカラ"
    ],
    "lines": [
     {
      "ja": "ティッシュとトイレットペーパーがありません。",
      "kana": "ティッシュとトイレットペーパーがありません。",
      "zh": "没有纸巾和卫生纸了。",
      "en": "We're out of tissues and toilet paper.",
      "es": "No quedan pañuelos ni papel higiénico."
     },
     {
      "ja": "風邪なので、マスクをしています。",
      "kana": "かぜなので、マスクをしています。",
      "zh": "感冒了，所以戴着口罩。",
      "en": "I have a cold, so I'm wearing a mask.",
      "es": "Estoy resfriado, así que llevo mascarilla."
     },
     {
      "ja": "夏は日焼け止めが必要です。",
      "kana": "なつはひやけどめがひつようです。",
      "zh": "夏天需要防晒霜。",
      "en": "You need sunscreen in summer.",
      "es": "En verano hace falta protector solar."
     },
     {
      "ja": "化粧品売り場は一階です。",
      "kana": "けしょうひんうりばはいっかいです。",
      "zh": "化妆品柜台在一楼。",
      "en": "Cosmetics are on the ground floor.",
      "es": "La perfumería está en la planta baja."
     },
     {
      "ja": "爪切りを貸してください。",
      "kana": "つめきりをかしてください。",
      "zh": "请借我指甲刀。",
      "en": "Could you lend me nail clippers?",
      "es": "¿Me prestas el cortaúñas?"
     },
     {
      "ja": "母に口紅をプレゼントしました。",
      "kana": "ははにくちべにをプレゼントしました。",
      "zh": "送了妈妈口红。",
      "en": "I gave my mother a lipstick.",
      "es": "Le regalé un pintalabios a mi madre."
     }
    ]
   },
   {
    "title": {
     "zh": "药妆店和厨房用品",
     "en": "The drugstore and kitchen goods",
     "es": "La droguería y la cocina"
    },
    "ladder": [],
    "words": [
     "香水",
     "ハンドクリーム",
     "目薬",
     "湿布",
     "絆創膏",
     "サプリメント",
     "ビタミン",
     "コンタクトレンズ",
     "眼鏡",
     "生理用品",
     "おむつ",
     "虫よけ",
     "リュック",
     "水筒",
     "弁当箱",
     "ラップ",
     "アルミホイル",
     "スポンジ",
     "ふきん",
     "雑巾",
     "ほうき",
     "バケツ",
     "ハンガー"
    ],
    "lines": [
     {
      "ja": "目薬はどこにありますか？",
      "kana": "めぐすりはどこにありますか？",
      "zh": "眼药水在哪里？",
      "en": "Where are the eye drops?",
      "es": "¿Dónde están las gotas para los ojos?"
     },
     {
      "ja": "指を切ったので、絆創膏をください。",
      "kana": "ゆびをきったので、ばんそうこうをください。",
      "zh": "我切到手指了，请给我创可贴。",
      "en": "I cut my finger; a plaster, please.",
      "es": "Me he cortado el dedo; una tirita, por favor."
     },
     {
      "ja": "私は眼鏡をかけています。",
      "kana": "わたしはめがねをかけています。",
      "zh": "我戴着眼镜。",
      "en": "I wear glasses.",
      "es": "Llevo gafas."
     },
     {
      "ja": "リュックに水筒と弁当箱を入れます。",
      "kana": "リュックにすいとうとべんとうばこをいれます。",
      "zh": "把水壶和便当盒放进双肩包。",
      "en": "I put a water bottle and a lunch box in my backpack.",
      "es": "Meto la cantimplora y la fiambrera en la mochila."
     },
     {
      "ja": "ラップをかけて、冷蔵庫に入れてください。",
      "kana": "ラップをかけて、れいぞうこにいれてください。",
      "zh": "盖上保鲜膜，放进冰箱。",
      "en": "Cover it with cling film and put it in the fridge.",
      "es": "Tápalo con film y mételo en la nevera."
     },
     {
      "ja": "ハンガーが足りません。",
      "kana": "ハンガーがたりません。",
      "zh": "衣架不够。",
      "en": "There aren't enough hangers.",
      "es": "No hay suficientes perchas."
     }
    ]
   },
   {
    "title": {
     "zh": "厨具和文具",
     "en": "Kitchen tools and stationery",
     "es": "Utensilios de cocina y papelería"
    },
    "ladder": [],
    "words": [
     "洗濯ばさみ",
     "包丁",
     "まな板",
     "フライパン",
     "やかん",
     "お椀",
     "缶切り",
     "栓抜き",
     "ライター",
     "ろうそく",
     "電球",
     "延長コード",
     "充電器",
     "はさみ",
     "カッター",
     "のり",
     "テープ",
     "ひも",
     "輪ゴム",
     "針",
     "ボタン",
     "鉛筆",
     "ボールペン"
    ],
    "lines": [
     {
      "ja": "包丁とまな板を使います。",
      "kana": "ほうちょうとまないたをつかいます。",
      "zh": "用菜刀和砧板。",
      "en": "I use a knife and a cutting board.",
      "es": "Uso un cuchillo y una tabla de cortar."
     },
     {
      "ja": "フライパンで卵を焼きます。",
      "kana": "フライパンでたまごをやきます。",
      "zh": "用平底锅煎鸡蛋。",
      "en": "I fry an egg in a frying pan.",
      "es": "Frío un huevo en la sartén."
     },
     {
      "ja": "スマホの充電器を忘れました。",
      "kana": "スマホのじゅうでんきをわすれました。",
      "zh": "我忘带手机充电器了。",
      "en": "I forgot my phone charger.",
      "es": "Se me olvidó el cargador del móvil."
     },
     {
      "ja": "はさみとテープはありますか？",
      "kana": "はさみとテープはありますか？",
      "zh": "有剪刀和胶带吗？",
      "en": "Do you have scissors and tape?",
      "es": "¿Tienes tijeras y celo?"
     },
     {
      "ja": "ボールペンで名前を書いてください。",
      "kana": "ボールペンでなまえをかいてください。",
      "zh": "请用圆珠笔写名字。",
      "en": "Please write your name in ballpoint pen.",
      "es": "Escriba su nombre con bolígrafo, por favor."
     },
     {
      "ja": "電球が切れました。",
      "kana": "でんきゅうがきれました。",
      "zh": "灯泡坏了。",
      "en": "The light bulb has burned out.",
      "es": "Se ha fundido la bombilla."
     }
    ]
   },
   {
    "title": {
     "zh": "文具和小东西",
     "en": "Stationery and small things",
     "es": "Papelería y cosas pequeñas"
    },
    "ladder": [],
    "words": [
     "消しゴム",
     "ノート",
     "手帳",
     "紙",
     "封筒",
     "はがき",
     "印鑑",
     "はんこ",
     "名刺",
     "道具",
     "おもちゃ",
     "人形",
     "花瓶",
     "灰皿",
     "うちわ"
    ],
    "lines": [
     {
      "ja": "ノートと消しゴムを買いました。",
      "kana": "ノートとけしゴムをかいました。",
      "zh": "买了笔记本和橡皮。",
      "en": "I bought a notebook and an eraser.",
      "es": "Compré un cuaderno y una goma."
     },
     {
      "ja": "この封筒に切手を貼ってください。",
      "kana": "このふうとうにきってをはってください。",
      "zh": "请在这个信封上贴邮票。",
      "en": "Please put a stamp on this envelope.",
      "es": "Ponga un sello en este sobre, por favor."
     },
     {
      "ja": "ここにはんこをお願いします。",
      "kana": "ここにはんこをおねがいします。",
      "zh": "请在这里盖章。",
      "en": "Your seal here, please.",
      "es": "Ponga su sello aquí, por favor."
     },
     {
      "ja": "これは私の名刺です。",
      "kana": "これはわたしのめいしです。",
      "zh": "这是我的名片。",
      "en": "This is my business card.",
      "es": "Esta es mi tarjeta de visita."
     },
     {
      "ja": "子どもにおもちゃを買いました。",
      "kana": "こどもにおもちゃをかいました。",
      "zh": "给孩子买了玩具。",
      "en": "I bought a toy for my child.",
      "es": "Le compré un juguete a mi hijo."
     },
     {
      "ja": "旅行先から友達にはがきを送りました。",
      "kana": "りょこうさきからともだちにはがきをおくりました。",
      "zh": "从旅行地给朋友寄了明信片。",
      "en": "I sent a postcard to a friend from my trip.",
      "es": "Le envié una postal a un amigo desde el viaje."
     }
    ]
   }
  ]
 },
 {
  "key": "body",
  "color": "rose",
  "name": {
   "zh": "⑪ 身体与健康",
   "en": "⑪ Body and health",
   "es": "⑪ Cuerpo y salud"
  },
  "squares": [
   {
    "title": {
     "zh": "身体部位",
     "en": "Parts of the body",
     "es": "Partes del cuerpo"
    },
    "ladder": [
     "l11"
    ],
    "words": [
     "体",
     "頭",
     "顔",
     "耳",
     "鼻",
     "口",
     "舌",
     "唇",
     "首",
     "肩",
     "胸",
     "背中",
     "腰",
     "手",
     "指",
     "爪",
     "膝",
     "肌",
     "骨"
    ],
    "lines": [
     {
      "ja": "頭が痛いです。",
      "kana": "あたまがいたいです。",
      "zh": "我头疼。",
      "en": "I have a headache.",
      "es": "Me duele la cabeza."
     },
     {
      "ja": "昨日から肩と腰が痛いです。",
      "kana": "きのうからかたとこしがいたいです。",
      "zh": "从昨天开始肩膀和腰疼。",
      "en": "My shoulders and lower back have hurt since yesterday.",
      "es": "Me duelen los hombros y la espalda desde ayer."
     },
     {
      "ja": "手を洗ってから食べましょう。",
      "kana": "てをあらってからたべましょう。",
      "zh": "洗了手再吃吧。",
      "en": "Let's wash our hands before eating.",
      "es": "Lavémonos las manos antes de comer."
     },
     {
      "ja": "彼女は顔が小さいです。",
      "kana": "かのじょはかおがちいさいです。",
      "zh": "她脸很小。",
      "en": "She has a small face.",
      "es": "Ella tiene la cara pequeña."
     },
     {
      "ja": "走ったので、膝が痛くなりました。",
      "kana": "はしったので、ひざがいたくなりました。",
      "zh": "因为跑步，膝盖疼了。",
      "en": "My knee started hurting because I ran.",
      "es": "Me empezó a doler la rodilla porque corrí."
     },
     {
      "ja": "冬は肌が乾燥します。",
      "kana": "ふゆははだがかんそうします。",
      "zh": "冬天皮肤干燥。",
      "en": "My skin gets dry in winter.",
      "es": "En invierno se me seca la piel."
     }
    ]
   },
   {
    "title": {
     "zh": "身体感觉和健康",
     "en": "How you feel and your health",
     "es": "Cómo te sientes y la salud"
    },
    "ladder": [],
    "words": [
     "血",
     "心臓",
     "胃",
     "声",
     "涙",
     "力",
     "身長",
     "体重",
     "心",
     "気持ち",
     "気分",
     "気",
     "感じ",
     "元気",
     "健康",
     "疲れる",
     "眠い",
     "痛い",
     "かゆい"
    ],
    "lines": [
     {
      "ja": "今日は気分がいいです。",
      "kana": "きょうはきぶんがいいです。",
      "zh": "今天心情很好。",
      "en": "I feel good today.",
      "es": "Hoy me siento bien."
     },
     {
      "ja": "毎日とても疲れます。",
      "kana": "まいにちとてもつかれます。",
      "zh": "每天都很累。",
      "en": "I get very tired every day.",
      "es": "Todos los días me canso mucho."
     },
     {
      "ja": "昨日あまり寝なかったので、眠いです。",
      "kana": "きのうあまりねなかったので、ねむいです。",
      "zh": "昨天没怎么睡，所以很困。",
      "en": "I didn't sleep much last night, so I'm sleepy.",
      "es": "Anoche dormí poco, así que tengo sueño."
     },
     {
      "ja": "蚊に刺されて、かゆいです。",
      "kana": "かにさされて、かゆいです。",
      "zh": "被蚊子咬了，好痒。",
      "en": "I got bitten by a mosquito and it itches.",
      "es": "Me ha picado un mosquito y me pica."
     },
     {
      "ja": "健康のために、毎朝歩いています。",
      "kana": "けんこうのために、まいあさあるいています。",
      "zh": "为了健康，每天早上走路。",
      "en": "I walk every morning for my health.",
      "es": "Camino todas las mañanas por salud."
     },
     {
      "ja": "身長は百七十センチです。",
      "kana": "しんちょうはひゃくななじゅっセンチです。",
      "zh": "身高一百七十厘米。",
      "en": "I'm 170 centimetres tall.",
      "es": "Mido 170 centímetros."
     }
    ]
   },
   {
    "title": {
     "zh": "心情",
     "en": "Feelings",
     "es": "Sentimientos"
    },
    "ladder": [],
    "words": [
     "苦しい",
     "嬉しい",
     "寂しい",
     "恥ずかしい",
     "面白い",
     "つまらない",
     "幸せ",
     "安心",
     "不安",
     "緊張",
     "びっくり",
     "驚く",
     "怒る",
     "笑う",
     "泣く",
     "喜ぶ",
     "困る",
     "悩む",
     "感じる"
    ],
    "lines": [
     {
      "ja": "合格して、とても嬉しいです。",
      "kana": "ごうかくして、とてもうれしいです。",
      "zh": "考上了，非常高兴。",
      "en": "I passed, and I'm very happy.",
      "es": "He aprobado y estoy muy contento."
     },
     {
      "ja": "家族に会えなくて、寂しいです。",
      "kana": "かぞくにあえなくて、さびしいです。",
      "zh": "见不到家人，很寂寞。",
      "en": "I miss my family.",
      "es": "Echo de menos a mi familia."
     },
     {
      "ja": "この映画は面白かったです。",
      "kana": "このえいがはおもしろかったです。",
      "zh": "这部电影很有意思。",
      "en": "This movie was interesting.",
      "es": "Esta película fue interesante."
     },
     {
      "ja": "面接の前はいつも緊張します。",
      "kana": "めんせつのまえはいつもきんちょうします。",
      "zh": "面试前总是很紧张。",
      "en": "I always get nervous before interviews.",
      "es": "Siempre me pongo nervioso antes de una entrevista."
     },
     {
      "ja": "道がわからなくて、困りました。",
      "kana": "みちがわからなくて、こまりました。",
      "zh": "不认识路，很为难。",
      "en": "I didn't know the way and didn't know what to do.",
      "es": "No sabía el camino y no sabía qué hacer."
     },
     {
      "ja": "赤ちゃんが笑っています。",
      "kana": "あかちゃんがわらっています。",
      "zh": "宝宝在笑。",
      "en": "The baby is smiling.",
      "es": "El bebé está sonriendo."
     }
    ]
   },
   {
    "title": {
     "zh": "习惯、兴趣和性格",
     "en": "Getting used to things, interests and personality",
     "es": "Costumbres, intereses y carácter"
    },
    "ladder": [],
    "words": [
     "慣れる",
     "我慢",
     "興味",
     "夢",
     "希望",
     "恋",
     "気になる",
     "気に入る",
     "お腹が空く",
     "喉が渇く",
     "太る",
     "痩せる",
     "強い",
     "弱い",
     "背が低い",
     "姿",
     "様子",
     "性格",
     "笑顔"
    ],
    "lines": [
     {
      "ja": "日本の生活に慣れました。",
      "kana": "にほんのせいかつになれました。",
      "zh": "习惯了日本的生活。",
      "en": "I've got used to life in Japan.",
      "es": "Ya me he acostumbrado a la vida en Japón."
     },
     {
      "ja": "日本の文化に興味があります。",
      "kana": "にほんのぶんかにきょうみがあります。",
      "zh": "我对日本文化感兴趣。",
      "en": "I'm interested in Japanese culture.",
      "es": "Me interesa la cultura japonesa."
     },
     {
      "ja": "私の夢は日本で働くことです。",
      "kana": "わたしのゆめはにほんではたらくことです。",
      "zh": "我的梦想是在日本工作。",
      "en": "My dream is to work in Japan.",
      "es": "Mi sueño es trabajar en Japón."
     },
     {
      "ja": "このかばん、とても気に入りました。",
      "kana": "このかばん、とてもきにいりました。",
      "zh": "这个包我很喜欢。",
      "en": "I really like this bag.",
      "es": "Este bolso me encanta."
     },
     {
      "ja": "最近、少し太りました。",
      "kana": "さいきん、すこしふとりました。",
      "zh": "最近稍微胖了。",
      "en": "I've put on a little weight recently.",
      "es": "Últimamente he engordado un poco."
     },
     {
      "ja": "彼は明るい性格です。",
      "kana": "かれはあかるいせいかくです。",
      "zh": "他性格开朗。",
      "en": "He has a cheerful personality.",
      "es": "Tiene un carácter alegre."
     }
    ]
   },
   {
    "title": {
     "zh": "生病：感冒、发烧和受伤",
     "en": "Getting sick: colds, fever and injuries",
     "es": "Enfermar: resfriados, fiebre y heridas"
    },
    "ladder": [],
    "words": [
     "ストレス",
     "リラックス",
     "ダイエット",
     "病気",
     "風邪",
     "熱",
     "咳",
     "鼻水",
     "くしゃみ",
     "頭痛",
     "腹痛",
     "下痢",
     "便秘",
     "吐き気",
     "めまい",
     "寒気",
     "痛み",
     "怪我",
     "傷"
    ],
    "lines": [
     {
      "ja": "仕事のストレスが多いです。",
      "kana": "しごとのストレスがおおいです。",
      "zh": "工作压力很大。",
      "en": "I have a lot of stress at work.",
      "es": "Tengo mucho estrés en el trabajo."
     },
     {
      "ja": "風邪をひきました。",
      "kana": "かぜをひきました。",
      "zh": "我感冒了。",
      "en": "I've caught a cold.",
      "es": "Me he resfriado."
     },
     {
      "ja": "熱が三十八度あります。",
      "kana": "ねつがさんじゅうはちどあります。",
      "zh": "发烧三十八度。",
      "en": "I have a temperature of 38 degrees.",
      "es": "Tengo 38 de fiebre."
     },
     {
      "ja": "咳と鼻水が止まりません。",
      "kana": "せきとはなみずがとまりません。",
      "zh": "咳嗽和鼻涕止不住。",
      "en": "My cough and runny nose won't stop.",
      "es": "No se me quitan la tos ni los mocos."
     },
     {
      "ja": "朝から頭痛とめまいがします。",
      "kana": "あさからずつうとめまいがします。",
      "zh": "从早上开始头疼头晕。",
      "en": "I've had a headache and dizziness since morning.",
      "es": "Desde esta mañana tengo dolor de cabeza y mareo."
     },
     {
      "ja": "料理中に手に怪我をしました。",
      "kana": "りょうりちゅうにてにけがをしました。",
      "zh": "做饭时手受伤了。",
      "en": "I hurt my hand while cooking.",
      "es": "Me hice daño en la mano cocinando."
     }
    ]
   },
   {
    "title": {
     "zh": "过敏、身体状况和检查",
     "en": "Allergies, how you feel and medical tests",
     "es": "Alergias, cómo te encuentras y pruebas"
    },
    "ladder": [],
    "words": [
     "火傷",
     "骨折",
     "虫歯",
     "アレルギー",
     "花粉症",
     "インフルエンザ",
     "ウイルス",
     "感染",
     "症状",
     "具合",
     "体調",
     "調子",
     "体温",
     "体温計",
     "血圧",
     "診察",
     "検査",
     "注射",
     "手術"
    ],
    "lines": [
     {
      "ja": "虫歯が痛いです。",
      "kana": "むしばがいたいです。",
      "zh": "蛀牙疼。",
      "en": "My cavity hurts.",
      "es": "Me duele la caries."
     },
     {
      "ja": "私は卵のアレルギーがあります。",
      "kana": "わたしはたまごのアレルギーがあります。",
      "zh": "我对鸡蛋过敏。",
      "en": "I'm allergic to eggs.",
      "es": "Tengo alergia al huevo."
     },
     {
      "ja": "春は花粉症でつらいです。",
      "kana": "はるはかふんしょうでつらいです。",
      "zh": "春天花粉症很难受。",
      "en": "Hay fever makes spring hard for me.",
      "es": "En primavera lo paso mal por la alergia al polen."
     },
     {
      "ja": "体調はどうですか？",
      "kana": "たいちょうはどうですか？",
      "zh": "身体状况怎么样？",
      "en": "How are you feeling?",
      "es": "¿Cómo te encuentras?"
     },
     {
      "ja": "体温を測ってください。",
      "kana": "たいおんをはかってください。",
      "zh": "请量一下体温。",
      "en": "Please take your temperature.",
      "es": "Tómese la temperatura, por favor."
     },
     {
      "ja": "来週、病院で検査があります。",
      "kana": "らいしゅう、びょういんでけんさがあります。",
      "zh": "下周在医院有检查。",
      "en": "I have a test at the hospital next week.",
      "es": "La semana que viene tengo una prueba en el hospital."
     }
    ]
   },
   {
    "title": {
     "zh": "住院和吃药",
     "en": "Hospital stays and medicine",
     "es": "Ingresos y medicamentos"
    },
    "ladder": [],
    "words": [
     "入院",
     "退院",
     "治療",
     "予防",
     "ワクチン",
     "薬",
     "風邪薬",
     "痛み止め",
     "胃薬",
     "解熱剤",
     "錠剤",
     "粉薬",
     "塗り薬",
     "処方箋",
     "副作用",
     "食後",
     "食前",
     "一日三回",
     "保険証"
    ],
    "lines": [
     {
      "ja": "父は先週から入院しています。",
      "kana": "ちちはせんしゅうからにゅういんしています。",
      "zh": "爸爸从上周开始住院。",
      "en": "My father has been in hospital since last week.",
      "es": "Mi padre está ingresado desde la semana pasada."
     },
     {
      "ja": "この薬は一日三回、食後に飲んでください。",
      "kana": "このくすりはいちにちさんかい、しょくごにのんでください。",
      "zh": "这个药一天三次，饭后吃。",
      "en": "Take this medicine three times a day after meals.",
      "es": "Tome este medicamento tres veces al día después de comer."
     },
     {
      "ja": "風邪薬はありますか？",
      "kana": "かぜぐすりはありますか？",
      "zh": "有感冒药吗？",
      "en": "Do you have cold medicine?",
      "es": "¿Tiene medicina para el resfriado?"
     },
     {
      "ja": "痛み止めをください。",
      "kana": "いたみどめをください。",
      "zh": "请给我止痛药。",
      "en": "Painkillers, please.",
      "es": "Un analgésico, por favor."
     },
     {
      "ja": "保険証を持ってきてください。",
      "kana": "ほけんしょうをもってきてください。",
      "zh": "请带上医保卡。",
      "en": "Please bring your health insurance card.",
      "es": "Traiga su tarjeta del seguro médico."
     },
     {
      "ja": "処方箋を薬局に出します。",
      "kana": "しょほうせんをやっきょくにだします。",
      "zh": "把处方交给药店。",
      "en": "I hand the prescription in at the pharmacy.",
      "es": "Entrego la receta en la farmacia."
     }
    ]
   },
   {
    "title": {
     "zh": "在医院：科室和急救",
     "en": "At the hospital: departments and emergencies",
     "es": "En el hospital: especialidades y urgencias"
    },
    "ladder": [],
    "words": [
     "健康保険",
     "診察券",
     "問診票",
     "待合室",
     "内科",
     "外科",
     "歯科",
     "歯医者",
     "眼科",
     "耳鼻科",
     "皮膚科",
     "小児科",
     "産婦人科",
     "整形外科",
     "救急車",
     "救急",
     "患者",
     "お見舞い",
     "休養"
    ],
    "lines": [
     {
      "ja": "この問診票に書いてください。",
      "kana": "このもんしんひょうにかいてください。",
      "zh": "请填这张问诊表。",
      "en": "Please fill in this medical questionnaire.",
      "es": "Rellene este cuestionario, por favor."
     },
     {
      "ja": "待合室で少しお待ちください。",
      "kana": "まちあいしつですこしおまちください。",
      "zh": "请在候诊室稍等。",
      "en": "Please wait a moment in the waiting room.",
      "es": "Espere un momento en la sala de espera."
     },
     {
      "ja": "歯が痛いので、歯医者に行きます。",
      "kana": "はがいたいので、はいしゃにいきます。",
      "zh": "牙疼，所以去看牙医。",
      "en": "My tooth hurts, so I'm going to the dentist.",
      "es": "Me duele una muela, así que voy al dentista."
     },
     {
      "ja": "目がかゆいので、眼科に行きました。",
      "kana": "めがかゆいので、がんかにいきました。",
      "zh": "眼睛痒，去了眼科。",
      "en": "My eyes itched, so I went to an eye doctor.",
      "es": "Me picaban los ojos y fui al oftalmólogo."
     },
     {
      "ja": "救急車を呼んでください！",
      "kana": "きゅうきゅうしゃをよんでください！",
      "zh": "请叫救护车！",
      "en": "Call an ambulance!",
      "es": "¡Llamen a una ambulancia!"
     },
     {
      "ja": "友達のお見舞いに行きました。",
      "kana": "ともだちのおみまいにいきました。",
      "zh": "去探望了朋友。",
      "en": "I went to visit a friend in hospital.",
      "es": "Fui a visitar a un amigo al hospital."
     }
    ]
   },
   {
    "title": {
     "zh": "睡眠、酸痛和体检",
     "en": "Sleep, aches and health checks",
     "es": "Sueño, dolores y chequeos"
    },
    "ladder": [],
    "words": [
     "睡眠",
     "寝不足",
     "疲れ",
     "肩こり",
     "腰痛",
     "妊娠",
     "障害",
     "命",
     "死",
     "がん",
     "糖尿病",
     "うつ病",
     "健康診断",
     "吐く",
     "腫れる",
     "咳が出る",
     "熱がある",
     "気分が悪い"
    ],
    "lines": [
     {
      "ja": "最近、寝不足です。",
      "kana": "さいきん、ねぶそくです。",
      "zh": "最近睡眠不足。",
      "en": "I haven't been getting enough sleep lately.",
      "es": "Últimamente duermo poco."
     },
     {
      "ja": "パソコンの仕事で肩こりがひどいです。",
      "kana": "パソコンのしごとでかたこりがひどいです。",
      "zh": "因为电脑工作，肩膀酸痛得厉害。",
      "en": "My shoulders are very stiff from computer work.",
      "es": "Tengo los hombros muy cargados de trabajar con el ordenador."
     },
     {
      "ja": "会社で毎年健康診断があります。",
      "kana": "かいしゃでまいとしけんこうしんだんがあります。",
      "zh": "公司每年都有体检。",
      "en": "My company has a health check every year.",
      "es": "En la empresa hay un chequeo médico cada año."
     },
     {
      "ja": "気分が悪いので、少し休みます。",
      "kana": "きぶんがわるいので、すこしやすみます。",
      "zh": "不舒服，休息一下。",
      "en": "I feel unwell, so I'll rest a little.",
      "es": "Me encuentro mal, así que voy a descansar un poco."
     },
     {
      "ja": "足が腫れています。",
      "kana": "あしがはれています。",
      "zh": "脚肿了。",
      "en": "My foot is swollen.",
      "es": "Tengo el pie hinchado."
     },
     {
      "ja": "睡眠は健康に大切です。",
      "kana": "すいみんはけんこうにたいせつです。",
      "zh": "睡眠对健康很重要。",
      "en": "Sleep is important for your health.",
      "es": "Dormir es importante para la salud."
     }
    ]
   }
  ]
 },
 {
  "key": "work",
  "color": "emerald",
  "name": {
   "zh": "⑫ 工作",
   "en": "⑫ Work",
   "es": "⑫ Trabajo"
  },
  "squares": [
   {
    "title": {
     "zh": "公司和工作方式",
     "en": "Companies and kinds of jobs",
     "es": "Empresas y tipos de trabajo"
    },
    "ladder": [
     "l29"
    ],
    "words": [
     "職場",
     "オフィス",
     "企業",
     "本社",
     "支店",
     "部署",
     "営業",
     "人事",
     "経理",
     "総務",
     "社員",
     "正社員",
     "アルバイト",
     "バイト",
     "パート",
     "派遣"
    ],
    "lines": [
     {
      "ja": "私は東京の本社で働いています。",
      "kana": "わたしはとうきょうのほんしゃではたらいています。",
      "zh": "我在东京总公司工作。",
      "en": "I work at the head office in Tokyo.",
      "es": "Trabajo en la sede central de Tokio."
     },
     {
      "ja": "営業部の田中です。",
      "kana": "えいぎょうぶのたなかです。",
      "zh": "我是销售部的田中。",
      "en": "I'm Tanaka from the sales department.",
      "es": "Soy Tanaka, del departamento de ventas."
     },
     {
      "ja": "学生のとき、コンビニでアルバイトをしました。",
      "kana": "がくせいのとき、コンビニでアルバイトをしました。",
      "zh": "学生时代在便利店打过工。",
      "en": "As a student I worked part-time at a convenience store.",
      "es": "De estudiante trabajé a media jornada en una tienda."
     },
     {
      "ja": "来月から正社員になります。",
      "kana": "らいげつからせいしゃいんになります。",
      "zh": "下个月开始成为正式员工。",
      "en": "I become a full-time employee next month.",
      "es": "El mes que viene paso a ser empleado fijo."
     },
     {
      "ja": "新しいオフィスはとても広いです。",
      "kana": "あたらしいオフィスはとてもひろいです。",
      "zh": "新办公室很宽敞。",
      "en": "The new office is very spacious.",
      "es": "La nueva oficina es muy amplia."
     },
     {
      "ja": "人事の担当者に連絡します。",
      "kana": "じんじのたんとうしゃにれんらくします。",
      "zh": "我联系人事负责人。",
      "en": "I'll contact the person in charge in HR.",
      "es": "Me pondré en contacto con el responsable de personal."
     }
    ]
   },
   {
    "title": {
     "zh": "同事和会议",
     "en": "Colleagues and meetings",
     "es": "Compañeros y reuniones"
    },
    "ladder": [],
    "words": [
     "上司",
     "部下",
     "同僚",
     "先輩",
     "後輩",
     "部長",
     "課長",
     "係長",
     "担当",
     "担当者",
     "新人",
     "取引先",
     "お客様",
     "会議",
     "会議室",
     "打ち合わせ"
    ],
    "lines": [
     {
      "ja": "上司に相談しました。",
      "kana": "じょうしにそうだんしました。",
      "zh": "和上司商量了。",
      "en": "I talked it over with my boss.",
      "es": "Lo consulté con mi jefe."
     },
     {
      "ja": "同僚と昼ご飯を食べます。",
      "kana": "どうりょうとひるごはんをたべます。",
      "zh": "和同事吃午饭。",
      "en": "I have lunch with my colleagues.",
      "es": "Como con mis compañeros."
     },
     {
      "ja": "部長は今、会議中です。",
      "kana": "ぶちょうはいま、かいぎちゅうです。",
      "zh": "部长现在在开会。",
      "en": "The manager is in a meeting now.",
      "es": "El director está en una reunión."
     },
     {
      "ja": "会議は三時から会議室であります。",
      "kana": "かいぎはさんじからかいぎしつであります。",
      "zh": "会议三点开始，在会议室开。",
      "en": "The meeting is at three in the meeting room.",
      "es": "La reunión es a las tres en la sala de reuniones."
     },
     {
      "ja": "明日、取引先と打ち合わせがあります。",
      "kana": "あした、とりひきさきとうちあわせがあります。",
      "zh": "明天和客户有碰头会。",
      "en": "I have a meeting with a client tomorrow.",
      "es": "Mañana tengo una reunión con un cliente."
     },
     {
      "ja": "先輩にいろいろ教えてもらいました。",
      "kana": "せんぱいにいろいろおしえてもらいました。",
      "zh": "前辈教了我很多。",
      "en": "A senior colleague taught me a lot.",
      "es": "Un compañero veterano me enseñó muchas cosas."
     }
    ]
   },
   {
    "title": {
     "zh": "资料、汇报和联系",
     "en": "Documents, reports and keeping in touch",
     "es": "Documentos, informes y contacto"
    },
    "ladder": [],
    "words": [
     "ミーティング",
     "プレゼン",
     "資料",
     "書類",
     "報告書",
     "企画",
     "計画",
     "提案",
     "報告",
     "連絡",
     "相談",
     "確認",
     "指示",
     "依頼",
     "返事",
     "返信"
    ],
    "lines": [
     {
      "ja": "明日のプレゼンの資料を作っています。",
      "kana": "あしたのプレゼンのしりょうをつくっています。",
      "zh": "我在做明天汇报的资料。",
      "en": "I'm preparing the materials for tomorrow's presentation.",
      "es": "Estoy preparando el material de la presentación de mañana."
     },
     {
      "ja": "この書類を確認してください。",
      "kana": "このしょるいをかくにんしてください。",
      "zh": "请确认这份文件。",
      "en": "Please check this document.",
      "es": "Revise este documento, por favor."
     },
     {
      "ja": "報告書は金曜日までに出します。",
      "kana": "ほうこくしょはきんようびまでにだします。",
      "zh": "报告书星期五前交。",
      "en": "I'll hand in the report by Friday.",
      "es": "Entregaré el informe antes del viernes."
     },
     {
      "ja": "わかったら、すぐ連絡します。",
      "kana": "わかったら、すぐれんらくします。",
      "zh": "知道了马上联系你。",
      "en": "I'll contact you as soon as I know.",
      "es": "En cuanto lo sepa, te aviso."
     },
     {
      "ja": "メールの返事がまだ来ません。",
      "kana": "メールのへんじがまだきません。",
      "zh": "邮件的回复还没来。",
      "en": "The reply to my email hasn't come yet.",
      "es": "Todavía no ha llegado la respuesta al correo."
     },
     {
      "ja": "新しい企画を提案しました。",
      "kana": "あたらしいきかくをていあんしました。",
      "zh": "提出了新的企划。",
      "en": "I proposed a new project plan.",
      "es": "Propuse un nuevo proyecto."
     }
    ]
   },
   {
    "title": {
     "zh": "截止日期、预算和结果",
     "en": "Deadlines, budgets and results",
     "es": "Plazos, presupuestos y resultados"
    },
    "ladder": [],
    "words": [
     "締め切り",
     "納期",
     "予算",
     "見積もり",
     "請求書",
     "売上",
     "利益",
     "目標",
     "成果",
     "結果",
     "原因",
     "課題",
     "対応",
     "対策",
     "改善",
     "進捗"
    ],
    "lines": [
     {
      "ja": "締め切りは来週の月曜日です。",
      "kana": "しめきりはらいしゅうのげつようびです。",
      "zh": "截止日期是下周一。",
      "en": "The deadline is next Monday.",
      "es": "La fecha límite es el lunes que viene."
     },
     {
      "ja": "予算が足りません。",
      "kana": "よさんがたりません。",
      "zh": "预算不够。",
      "en": "The budget isn't enough.",
      "es": "No hay suficiente presupuesto."
     },
     {
      "ja": "見積もりをお願いします。",
      "kana": "みつもりをおねがいします。",
      "zh": "请给我报价。",
      "en": "Could you give me a quote?",
      "es": "¿Me puede dar un presupuesto?"
     },
     {
      "ja": "今月の売上は目標より多かったです。",
      "kana": "こんげつのうりあげはもくひょうよりおおかったです。",
      "zh": "这个月的销售额比目标多。",
      "en": "This month's sales were above target.",
      "es": "Las ventas de este mes superaron el objetivo."
     },
     {
      "ja": "問題の原因を調べています。",
      "kana": "もんだいのげんいんをしらべています。",
      "zh": "正在调查问题的原因。",
      "en": "I'm looking into the cause of the problem.",
      "es": "Estoy investigando la causa del problema."
     },
     {
      "ja": "結果はあとでお知らせします。",
      "kana": "けっかはあとでおしらせします。",
      "zh": "结果稍后通知您。",
      "en": "I'll let you know the results later.",
      "es": "Le comunicaré los resultados más tarde."
     }
    ]
   },
   {
    "title": {
     "zh": "上下班、加班和出差",
     "en": "Commuting, overtime and business trips",
     "es": "Ir al trabajo, horas extra y viajes de negocios"
    },
    "ladder": [],
    "words": [
     "状況",
     "予定表",
     "スケジュール",
     "出勤",
     "退勤",
     "通勤",
     "残業",
     "出張",
     "休暇",
     "有給",
     "早退",
     "遅刻",
     "欠勤",
     "在宅勤務",
     "テレワーク",
     "就職"
    ],
    "lines": [
     {
      "ja": "毎日電車で通勤しています。",
      "kana": "まいにちでんしゃでつうきんしています。",
      "zh": "每天坐电车通勤。",
      "en": "I commute by train every day.",
      "es": "Voy al trabajo en tren todos los días."
     },
     {
      "ja": "今日は残業があります。",
      "kana": "きょうはざんぎょうがあります。",
      "zh": "今天要加班。",
      "en": "I have overtime today.",
      "es": "Hoy tengo que hacer horas extra."
     },
     {
      "ja": "来週、大阪に出張します。",
      "kana": "らいしゅう、おおさかにしゅっちょうします。",
      "zh": "下周去大阪出差。",
      "en": "I'm going on a business trip to Osaka next week.",
      "es": "La semana que viene voy de viaje de negocios a Osaka."
     },
     {
      "ja": "電車が遅れて、遅刻しました。",
      "kana": "でんしゃがおくれて、ちこくしました。",
      "zh": "电车晚点，我迟到了。",
      "en": "The train was late, so I was late.",
      "es": "El tren se retrasó y llegué tarde."
     },
     {
      "ja": "体調が悪いので、早退します。",
      "kana": "たいちょうがわるいので、そうたいします。",
      "zh": "身体不舒服，早退。",
      "en": "I'm not feeling well, so I'm leaving early.",
      "es": "No me encuentro bien, así que me voy antes."
     },
     {
      "ja": "週に二日は在宅勤務です。",
      "kana": "しゅうにふつかはざいたくきんむです。",
      "zh": "每周两天居家办公。",
      "en": "I work from home two days a week.",
      "es": "Teletrabajo dos días a la semana."
     }
    ]
   },
   {
    "title": {
     "zh": "找工作和换工作",
     "en": "Looking for and changing jobs",
     "es": "Buscar y cambiar de trabajo"
    },
    "ladder": [],
    "words": [
     "転職",
     "退職",
     "面接",
     "履歴書",
     "採用",
     "研修",
     "経験",
     "能力",
     "責任",
     "役割",
     "立場",
     "ボーナス",
     "時給",
     "月給",
     "交通費",
     "経費"
    ],
    "lines": [
     {
      "ja": "来月、転職します。",
      "kana": "らいげつ、てんしょくします。",
      "zh": "下个月跳槽。",
      "en": "I'm changing jobs next month.",
      "es": "El mes que viene cambio de trabajo."
     },
     {
      "ja": "明日は面接があります。",
      "kana": "あしたはめんせつがあります。",
      "zh": "明天有面试。",
      "en": "I have an interview tomorrow.",
      "es": "Mañana tengo una entrevista."
     },
     {
      "ja": "履歴書を送りました。",
      "kana": "りれきしょをおくりました。",
      "zh": "寄了简历。",
      "en": "I sent my résumé.",
      "es": "Envié mi currículum."
     },
     {
      "ja": "新人は一か月研修があります。",
      "kana": "しんじんはいっかげつけんしゅうがあります。",
      "zh": "新人有一个月的培训。",
      "en": "New staff have a month of training.",
      "es": "Los nuevos tienen un mes de formación."
     },
     {
      "ja": "この仕事の経験があります。",
      "kana": "このしごとのけいけんがあります。",
      "zh": "我有这份工作的经验。",
      "en": "I have experience in this kind of work.",
      "es": "Tengo experiencia en este trabajo."
     },
     {
      "ja": "ボーナスで新しいパソコンを買いました。",
      "kana": "ボーナスであたらしいパソコンをかいました。",
      "zh": "用奖金买了新电脑。",
      "en": "I bought a new computer with my bonus.",
      "es": "Me compré un ordenador nuevo con la paga extra."
     }
    ]
   },
   {
    "title": {
     "zh": "办公室里的事和打电话",
     "en": "Office tasks and phone calls",
     "es": "Tareas de oficina y llamadas"
    },
    "ladder": [],
    "words": [
     "署名",
     "印刷",
     "コピー",
     "ファイル",
     "データ",
     "添付",
     "件名",
     "宛先",
     "内線",
     "伝言",
     "不在",
     "外出中",
     "会議中",
     "至急",
     "念のため",
     "お世話になっております"
    ],
    "lines": [
     {
      "ja": "この資料を十部コピーしてください。",
      "kana": "このしりょうをじゅうぶコピーしてください。",
      "zh": "请把这份资料复印十份。",
      "en": "Please make ten copies of this document.",
      "es": "Haga diez copias de este documento, por favor."
     },
     {
      "ja": "メールにファイルを添付しました。",
      "kana": "メールにファイルをてんぷしました。",
      "zh": "邮件里附上了文件。",
      "en": "I attached the file to the email.",
      "es": "Adjunté el archivo al correo."
     },
     {
      "ja": "田中は今、外出中です。",
      "kana": "たなかはいま、がいしゅつちゅうです。",
      "zh": "田中现在外出了。",
      "en": "Tanaka is out at the moment.",
      "es": "Tanaka ha salido en este momento."
     },
     {
      "ja": "伝言をお願いできますか？",
      "kana": "でんごんをおねがいできますか？",
      "zh": "可以帮我留个言吗？",
      "en": "Could you take a message?",
      "es": "¿Puede darle un recado?"
     },
     {
      "ja": "至急、確認してください。",
      "kana": "しきゅう、かくにんしてください。",
      "zh": "请尽快确认。",
      "en": "Please check this urgently.",
      "es": "Compruébelo urgentemente, por favor."
     },
     {
      "ja": "いつもお世話になっております。",
      "kana": "いつもおせわになっております。",
      "zh": "一直承蒙关照。",
      "en": "Thank you for your continued support.",
      "es": "Gracias por su apoyo constante."
     }
    ]
   },
   {
    "title": {
     "zh": "商务用语和团队",
     "en": "Business phrases and teams",
     "es": "Frases de negocios y equipos"
    },
    "ladder": [],
    "words": [
     "よろしくお願いいたします",
     "申し訳ありません",
     "かしこまりました",
     "承知しました",
     "お待たせしました",
     "恐れ入ります",
     "ご確認ください",
     "ご連絡ください",
     "お手数ですが",
     "少々",
     "弊社",
     "御社",
     "契約社員",
     "プロジェクト",
     "チーム",
     "リーダー"
    ],
    "lines": [
     {
      "ja": "お待たせしました。",
      "kana": "おまたせしました。",
      "zh": "让您久等了。",
      "en": "Sorry to keep you waiting.",
      "es": "Disculpe la espera."
     },
     {
      "ja": "申し訳ありません。明日までにお送りします。",
      "kana": "もうしわけありません。あしたまでにおおくりします。",
      "zh": "非常抱歉，明天之前给您发过去。",
      "en": "I'm very sorry. I'll send it by tomorrow.",
      "es": "Lo siento mucho. Se lo enviaré mañana."
     },
     {
      "ja": "かしこまりました。少々お待ちください。",
      "kana": "かしこまりました。しょうしょうおまちください。",
      "zh": "明白了，请稍等。",
      "en": "Certainly. One moment, please.",
      "es": "Por supuesto. Un momento, por favor."
     },
     {
      "ja": "お手数ですが、ご確認ください。",
      "kana": "おてすうですが、ごかくにんください。",
      "zh": "麻烦您，请确认一下。",
      "en": "Sorry to trouble you, but please check.",
      "es": "Disculpe la molestia; revíselo, por favor."
     },
     {
      "ja": "新しいプロジェクトのリーダーになりました。",
      "kana": "あたらしいプロジェクトのリーダーになりました。",
      "zh": "成了新项目的负责人。",
      "en": "I became the leader of a new project.",
      "es": "Me han nombrado responsable de un nuevo proyecto."
     },
     {
      "ja": "このチームはみんな仲がいいです。",
      "kana": "このチームはみんななかがいいです。",
      "zh": "这个团队大家关系都很好。",
      "en": "Everyone in this team gets along well.",
      "es": "En este equipo todos se llevan bien."
     }
    ]
   },
   {
    "title": {
     "zh": "商业和经济",
     "en": "Business and the economy",
     "es": "Negocios y economía"
    },
    "ladder": [],
    "words": [
     "マネージャー",
     "ビジネス",
     "産業",
     "経済",
     "貿易",
     "輸出",
     "輸入",
     "生産",
     "販売",
     "開発",
     "技術",
     "品質",
     "競争",
     "成功",
     "失敗"
    ],
    "lines": [
     {
      "ja": "この会社は車を輸出しています。",
      "kana": "このかいしゃはくるまをゆしゅつしています。",
      "zh": "这家公司出口汽车。",
      "en": "This company exports cars.",
      "es": "Esta empresa exporta coches."
     },
     {
      "ja": "私は新しいアプリを開発しています。",
      "kana": "わたしはあたらしいアプリをかいはつしています。",
      "zh": "我在开发新的应用。",
      "en": "I'm developing a new app.",
      "es": "Estoy desarrollando una nueva aplicación."
     },
     {
      "ja": "日本の技術はすごいです。",
      "kana": "にほんのぎじゅつはすごいです。",
      "zh": "日本的技术很厉害。",
      "en": "Japanese technology is amazing.",
      "es": "La tecnología japonesa es impresionante."
     },
     {
      "ja": "品質がいちばん大切です。",
      "kana": "ひんしつがいちばんたいせつです。",
      "zh": "质量最重要。",
      "en": "Quality is the most important thing.",
      "es": "La calidad es lo más importante."
     },
     {
      "ja": "失敗しても、またがんばりましょう。",
      "kana": "しっぱいしても、またがんばりましょう。",
      "zh": "就算失败了，也再加油吧。",
      "en": "Even if we fail, let's try again.",
      "es": "Aunque fallemos, volvamos a intentarlo."
     },
     {
      "ja": "プロジェクトは成功しました。",
      "kana": "プロジェクトはせいこうしました。",
      "zh": "项目成功了。",
      "en": "The project was a success.",
      "es": "El proyecto fue un éxito."
     }
    ]
   }
  ]
 },
 {
  "key": "study",
  "color": "amber",
  "name": {
   "zh": "⑬ 学习与网络",
   "en": "⑬ Study and the internet",
   "es": "⑬ Estudios e internet"
  },
  "squares": [
   {
    "title": {
     "zh": "学校、上课和考试",
     "en": "School, classes and exams",
     "es": "La escuela, las clases y los exámenes"
    },
    "ladder": [
     "l04"
    ],
    "words": [
     "勉強",
     "学習",
     "教育",
     "小学校",
     "中学校",
     "高校",
     "大学院",
     "専門学校",
     "日本語学校",
     "幼稚園",
     "保育園",
     "教室",
     "授業",
     "講義",
     "クラス",
     "宿題",
     "試験",
     "受験",
     "合格",
     "不合格"
    ],
    "lines": [
     {
      "ja": "弟は高校生で、妹は中学校に通っています。",
      "kana": "おとうとはこうこうせいで、いもうとはちゅうがっこうにかよっています。",
      "zh": "弟弟是高中生，妹妹在上初中。",
      "en": "My younger brother is in high school and my sister goes to junior high.",
      "es": "Mi hermano está en el instituto y mi hermana va a secundaria."
     },
     {
      "ja": "日本語学校で日本語を勉強しています。",
      "kana": "にほんごがっこうでにほんごをべんきょうしています。",
      "zh": "我在日语学校学日语。",
      "en": "I study Japanese at a Japanese language school.",
      "es": "Estudio japonés en una escuela de japonés."
     },
     {
      "ja": "授業は九時に始まります。",
      "kana": "じゅぎょうはくじにはじまります。",
      "zh": "课九点开始。",
      "en": "Class starts at nine.",
      "es": "La clase empieza a las nueve."
     },
     {
      "ja": "今日は宿題がたくさんあります。",
      "kana": "きょうはしゅくだいがたくさんあります。",
      "zh": "今天作业很多。",
      "en": "I have a lot of homework today.",
      "es": "Hoy tengo muchos deberes."
     },
     {
      "ja": "来月、日本語の試験を受けます。",
      "kana": "らいげつ、にほんごのしけんをうけます。",
      "zh": "下个月参加日语考试。",
      "en": "I'm taking a Japanese exam next month.",
      "es": "El mes que viene me presento a un examen de japonés."
     },
     {
      "ja": "大学院に合格しました。",
      "kana": "だいがくいんにごうかくしました。",
      "zh": "考上了研究生院。",
      "en": "I got into graduate school.",
      "es": "Me han admitido en el posgrado."
     }
    ]
   },
   {
    "title": {
     "zh": "成绩、练习和留学",
     "en": "Grades, practice and studying abroad",
     "es": "Notas, práctica y estudiar en el extranjero"
    },
    "ladder": [],
    "words": [
     "成績",
     "点",
     "満点",
     "質問",
     "答え",
     "問い",
     "練習",
     "復習",
     "予習",
     "暗記",
     "研究",
     "論文",
     "レポート",
     "発表",
     "卒業",
     "入学",
     "留学",
     "生徒",
     "大学生",
     "高校生"
    ],
    "lines": [
     {
      "ja": "今学期は成績がよかったです。",
      "kana": "こんがっきはせいせきがよかったです。",
      "zh": "这学期成绩很好。",
      "en": "My grades were good this term.",
      "es": "Este trimestre saqué buenas notas."
     },
     {
      "ja": "テストで満点を取りました。",
      "kana": "テストでまんてんをとりました。",
      "zh": "考试得了满分。",
      "en": "I got full marks on the test.",
      "es": "Saqué la máxima nota en el examen."
     },
     {
      "ja": "先生、質問があります。",
      "kana": "せんせい、しつもんがあります。",
      "zh": "老师，我有问题。",
      "en": "Teacher, I have a question.",
      "es": "Profesor, tengo una pregunta."
     },
     {
      "ja": "毎日三十分、漢字を練習します。",
      "kana": "まいにちさんじゅっぷん、かんじをれんしゅうします。",
      "zh": "每天练习三十分钟汉字。",
      "en": "I practise kanji for thirty minutes every day.",
      "es": "Practico kanji treinta minutos al día."
     },
     {
      "ja": "授業の前に予習して、後で復習します。",
      "kana": "じゅぎょうのまえによしゅうして、あとでふくしゅうします。",
      "zh": "上课前预习，课后复习。",
      "en": "I prepare before class and review afterwards.",
      "es": "Preparo antes de clase y repaso después."
     },
     {
      "ja": "来年、日本に留学したいです。",
      "kana": "らいねん、にほんにりゅうがくしたいです。",
      "zh": "我明年想去日本留学。",
      "en": "I want to study abroad in Japan next year.",
      "es": "El año que viene quiero estudiar en Japón."
     }
    ]
   },
   {
    "title": {
     "zh": "老师、教材和语言",
     "en": "Teachers, textbooks and language",
     "es": "Profesores, libros de texto y lengua"
    },
    "ladder": [],
    "words": [
     "教師",
     "教授",
     "同級生",
     "クラスメート",
     "学年",
     "学期",
     "時間割",
     "出席",
     "欠席",
     "教科書",
     "参考書",
     "辞書",
     "小説",
     "漫画",
     "文",
     "文章",
     "文法",
     "単語",
     "言語",
     "発音"
    ],
    "lines": [
     {
      "ja": "田中先生は大学の教授です。",
      "kana": "たなかせんせいはだいがくのきょうじゅです。",
      "zh": "田中老师是大学教授。",
      "en": "Professor Tanaka teaches at a university.",
      "es": "El profesor Tanaka es catedrático de universidad."
     },
     {
      "ja": "今日は風邪で授業を欠席しました。",
      "kana": "きょうはかぜでじゅぎょうをけっせきしました。",
      "zh": "今天感冒了，没去上课。",
      "en": "I missed class today because of a cold.",
      "es": "Hoy falté a clase por un resfriado."
     },
     {
      "ja": "わからない言葉は辞書で調べます。",
      "kana": "わからないことばはじしょでしらべます。",
      "zh": "不懂的词查词典。",
      "en": "I look up words I don't know in the dictionary.",
      "es": "Busco en el diccionario las palabras que no sé."
     },
     {
      "ja": "日本の漫画が大好きです。",
      "kana": "にほんのまんががだいすきです。",
      "zh": "我非常喜欢日本漫画。",
      "en": "I love Japanese manga.",
      "es": "Me encanta el manga japonés."
     },
     {
      "ja": "日本語の文法は難しいですが、面白いです。",
      "kana": "にほんごのぶんぽうはむずかしいですが、おもしろいです。",
      "zh": "日语语法很难，但很有意思。",
      "en": "Japanese grammar is hard, but interesting.",
      "es": "La gramática japonesa es difícil, pero interesante."
     },
     {
      "ja": "毎日新しい単語を十個覚えます。",
      "kana": "まいにちあたらしいたんごをじゅっこおぼえます。",
      "zh": "每天记十个新单词。",
      "en": "I learn ten new words every day.",
      "es": "Aprendo diez palabras nuevas cada día."
     }
    ]
   },
   {
    "title": {
     "zh": "文字、会话和科目",
     "en": "Writing, conversation and school subjects",
     "es": "Escritura, conversación y asignaturas"
    },
    "ladder": [],
    "words": [
     "漢字",
     "ひらがな",
     "ローマ字",
     "文字",
     "字",
     "読み方",
     "書き方",
     "使い方",
     "会話",
     "作文",
     "翻訳",
     "通訳",
     "敬語",
     "方言",
     "中国語",
     "外国語",
     "母語",
     "科目",
     "数学",
     "国語"
    ],
    "lines": [
     {
      "ja": "この漢字の読み方を教えてください。",
      "kana": "このかんじのよみかたをおしえてください。",
      "zh": "请告诉我这个汉字的读法。",
      "en": "Please tell me how to read this kanji.",
      "es": "Dime cómo se lee este kanji."
     },
     {
      "ja": "名前をローマ字で書いてください。",
      "kana": "なまえをローマじでかいてください。",
      "zh": "请用罗马字写名字。",
      "en": "Please write your name in roman letters.",
      "es": "Escriba su nombre en letras latinas."
     },
     {
      "ja": "このアプリの使い方がわかりません。",
      "kana": "このアプリのつかいかたがわかりません。",
      "zh": "我不知道这个应用怎么用。",
      "en": "I don't know how to use this app.",
      "es": "No sé cómo usar esta aplicación."
     },
     {
      "ja": "日本語の会話の練習をしたいです。",
      "kana": "にほんごのかいわのれんしゅうをしたいです。",
      "zh": "我想练习日语会话。",
      "en": "I want to practise Japanese conversation.",
      "es": "Quiero practicar conversación en japonés."
     },
     {
      "ja": "敬語はまだ難しいです。",
      "kana": "けいごはまだむずかしいです。",
      "zh": "敬语还是很难。",
      "en": "Honorific language is still hard for me.",
      "es": "El lenguaje honorífico todavía me cuesta."
     },
     {
      "ja": "私は数学が苦手です。",
      "kana": "わたしはすうがくがにがてです。",
      "zh": "我不擅长数学。",
      "en": "I'm bad at maths.",
      "es": "Se me dan mal las matemáticas."
     }
    ]
   },
   {
    "title": {
     "zh": "学科、知识和水平",
     "en": "Subjects, knowledge and levels",
     "es": "Materias, conocimientos y niveles"
    },
    "ladder": [],
    "words": [
     "理科",
     "科学",
     "歴史",
     "地理",
     "社会",
     "美術",
     "体育",
     "文化",
     "知識",
     "常識",
     "情報",
     "説明",
     "例",
     "内容",
     "方法",
     "理由",
     "目的",
     "基本",
     "初級",
     "中級"
    ],
    "lines": [
     {
      "ja": "日本の歴史に興味があります。",
      "kana": "にほんのれきしにきょうみがあります。",
      "zh": "我对日本历史感兴趣。",
      "en": "I'm interested in Japanese history.",
      "es": "Me interesa la historia de Japón."
     },
     {
      "ja": "体育の時間にサッカーをしました。",
      "kana": "たいいくのじかんにサッカーをしました。",
      "zh": "体育课踢了足球。",
      "en": "We played football in PE.",
      "es": "En educación física jugamos al fútbol."
     },
     {
      "ja": "もう少しわかりやすく説明してください。",
      "kana": "もうすこしわかりやすくせつめいしてください。",
      "zh": "请解释得再简单易懂一点。",
      "en": "Please explain it a little more simply.",
      "es": "Explíquelo un poco más claro, por favor."
     },
     {
      "ja": "例を一つ見せてください。",
      "kana": "れいをひとつみせてください。",
      "zh": "请给我看一个例子。",
      "en": "Please show me an example.",
      "es": "Enséñeme un ejemplo, por favor."
     },
     {
      "ja": "日本に来た理由は何ですか？",
      "kana": "にほんにきたりゆうはなんですか？",
      "zh": "你来日本的理由是什么？",
      "en": "Why did you come to Japan?",
      "es": "¿Por qué viniste a Japón?"
     },
     {
      "ja": "私は初級のクラスです。",
      "kana": "わたしはしょきゅうのクラスです。",
      "zh": "我在初级班。",
      "en": "I'm in the beginner class.",
      "es": "Estoy en la clase de nivel inicial."
     }
    ]
   },
   {
    "title": {
     "zh": "学费、社团和手机电脑",
     "en": "School fees, clubs and devices",
     "es": "Matrícula, clubes y aparatos"
    },
    "ladder": [],
    "words": [
     "上級",
     "レベル",
     "黒板",
     "学費",
     "奨学金",
     "部活",
     "携帯電話",
     "スマートフォン",
     "ノートパソコン",
     "タブレット",
     "画面",
     "キーボード",
     "マウス",
     "プリンター",
     "カメラ",
     "イヤホン",
     "充電",
     "バッテリー",
     "電源",
     "インターネット"
    ],
    "lines": [
     {
      "ja": "レベルに合ったクラスに入りたいです。",
      "kana": "レベルにあったクラスにはいりたいです。",
      "zh": "我想进适合自己水平的班。",
      "en": "I want to join a class at my level.",
      "es": "Quiero entrar en una clase de mi nivel."
     },
     {
      "ja": "奨学金で大学に行っています。",
      "kana": "しょうがくきんでだいがくにいっています。",
      "zh": "我靠奖学金上大学。",
      "en": "I'm going to university on a scholarship.",
      "es": "Voy a la universidad con una beca."
     },
     {
      "ja": "高校のときは部活でテニスをしていました。",
      "kana": "こうこうのときはぶかつでテニスをしていました。",
      "zh": "高中时在社团打网球。",
      "en": "In high school I played tennis in a club.",
      "es": "En el instituto jugaba al tenis en un club."
     },
     {
      "ja": "スマホの画面が割れました。",
      "kana": "スマホのがめんがわれました。",
      "zh": "手机屏幕碎了。",
      "en": "My phone screen cracked.",
      "es": "Se me rompió la pantalla del móvil."
     },
     {
      "ja": "イヤホンで音楽を聞きます。",
      "kana": "イヤホンでおんがくをききます。",
      "zh": "用耳机听音乐。",
      "en": "I listen to music with earphones.",
      "es": "Escucho música con auriculares."
     },
     {
      "ja": "バッテリーがもうすぐなくなります。",
      "kana": "バッテリーがもうすぐなくなります。",
      "zh": "电池快没电了。",
      "en": "My battery is about to run out.",
      "es": "Me queda poca batería."
     }
    ]
   },
   {
    "title": {
     "zh": "上网、账号和密码",
     "en": "Going online, accounts and passwords",
     "es": "Internet, cuentas y contraseñas"
    },
    "ladder": [],
    "words": [
     "ネット",
     "Wi-Fi",
     "回線",
     "通信",
     "電波",
     "圏外",
     "ホームページ",
     "アプリ",
     "システム",
     "アカウント",
     "パスワード",
     "暗証番号",
     "ログイン",
     "登録",
     "設定",
     "検索",
     "入力",
     "保存",
     "削除",
     "送信"
    ],
    "lines": [
     {
      "ja": "このホテルはWi-Fiが使えますか？",
      "kana": "このホテルはWi-Fiがつかえますか？",
      "zh": "这家酒店能用无线网吗？",
      "en": "Can I use Wi-Fi at this hotel?",
      "es": "¿En este hotel hay wifi?"
     },
     {
      "ja": "ここは圏外です。",
      "kana": "ここはけんがいです。",
      "zh": "这里没有信号。",
      "en": "There's no signal here.",
      "es": "Aquí no hay cobertura."
     },
     {
      "ja": "パスワードを忘れました。",
      "kana": "パスワードをわすれました。",
      "zh": "我忘了密码。",
      "en": "I forgot my password.",
      "es": "He olvidado la contraseña."
     },
     {
      "ja": "アカウントを登録してください。",
      "kana": "アカウントをとうろくしてください。",
      "zh": "请注册账号。",
      "en": "Please register an account.",
      "es": "Regístrese con una cuenta, por favor."
     },
     {
      "ja": "ネットで店を検索しました。",
      "kana": "ネットでみせをけんさくしました。",
      "zh": "在网上搜了店。",
      "en": "I searched for the shop online.",
      "es": "Busqué la tienda en internet."
     },
     {
      "ja": "写真を保存しました。",
      "kana": "しゃしんをほぞんしました。",
      "zh": "保存了照片。",
      "en": "I saved the photo.",
      "es": "Guardé la foto."
     }
    ]
   },
   {
    "title": {
     "zh": "下载、消息和视频",
     "en": "Downloads, messages and videos",
     "es": "Descargas, mensajes y vídeos"
    },
    "ladder": [],
    "words": [
     "受信",
     "ダウンロード",
     "アップロード",
     "インストール",
     "アップデート",
     "再起動",
     "クリック",
     "タップ",
     "メッセージ",
     "メールアドレス",
     "通話",
     "着信",
     "留守番電話",
     "通知",
     "動画",
     "画像",
     "音声",
     "ビデオ",
     "SNS",
     "ライン"
    ],
    "lines": [
     {
      "ja": "このアプリをダウンロードしてください。",
      "kana": "このアプリをダウンロードしてください。",
      "zh": "请下载这个应用。",
      "en": "Please download this app.",
      "es": "Descargue esta aplicación, por favor."
     },
     {
      "ja": "パソコンを再起動しました。",
      "kana": "パソコンをさいきどうしました。",
      "zh": "重启了电脑。",
      "en": "I restarted the computer.",
      "es": "Reinicié el ordenador."
     },
     {
      "ja": "ラインでメッセージを送ります。",
      "kana": "ラインでメッセージをおくります。",
      "zh": "用 LINE 发消息。",
      "en": "I'll send a message on LINE.",
      "es": "Te mando un mensaje por LINE."
     },
     {
      "ja": "メールアドレスを教えてください。",
      "kana": "メールアドレスをおしえてください。",
      "zh": "请告诉我你的邮箱地址。",
      "en": "Please tell me your email address.",
      "es": "Dime tu correo electrónico."
     },
     {
      "ja": "母から着信がありました。",
      "kana": "ははからちゃくしんがありました。",
      "zh": "妈妈打来了电话。",
      "en": "I had a call from my mother.",
      "es": "Tuve una llamada de mi madre."
     },
     {
      "ja": "週末は動画を見て過ごしました。",
      "kana": "しゅうまつはどうがをみてすごしました。",
      "zh": "周末看视频度过了。",
      "en": "I spent the weekend watching videos.",
      "es": "Pasé el fin de semana viendo vídeos."
     }
    ]
   },
   {
    "title": {
     "zh": "社交网络、二维码和机器",
     "en": "Social media, QR codes and machines",
     "es": "Redes sociales, códigos QR y máquinas"
    },
    "ladder": [],
    "words": [
     "投稿",
     "コメント",
     "フォロー",
     "ブログ",
     "オンライン",
     "リンク",
     "QRコード",
     "ウイルス対策",
     "エラー",
     "バグ",
     "容量",
     "機能",
     "操作",
     "機械",
     "ロボット",
     "AI",
     "デジタル",
     "料金プラン",
     "SIMカード",
     "最新型"
    ],
    "lines": [
     {
      "ja": "旅行の写真をSNSに投稿しました。",
      "kana": "りょこうのしゃしんをSNSにとうこうしました。",
      "zh": "把旅行照片发到了社交网络上。",
      "en": "I posted my travel photos on social media.",
      "es": "Publiqué las fotos del viaje en las redes."
     },
     {
      "ja": "この店はQRコードで払えます。",
      "kana": "このみせはQRコードではらえます。",
      "zh": "这家店可以扫二维码付款。",
      "en": "You can pay by QR code at this shop.",
      "es": "En esta tienda se puede pagar con código QR."
     },
     {
      "ja": "授業はオンラインです。",
      "kana": "じゅぎょうはオンラインです。",
      "zh": "课是线上的。",
      "en": "Classes are online.",
      "es": "Las clases son en línea."
     },
     {
      "ja": "エラーが出て、アプリが使えません。",
      "kana": "エラーがでて、アプリがつかえません。",
      "zh": "出错了，应用用不了。",
      "en": "There's an error and the app won't work.",
      "es": "Sale un error y no puedo usar la aplicación."
     },
     {
      "ja": "スマホの容量がいっぱいです。",
      "kana": "スマホのようりょうがいっぱいです。",
      "zh": "手机容量满了。",
      "en": "My phone's storage is full.",
      "es": "El móvil tiene la memoria llena."
     },
     {
      "ja": "この機械の操作は簡単です。",
      "kana": "このきかいのそうさはかんたんです。",
      "zh": "这台机器操作很简单。",
      "en": "This machine is easy to operate.",
      "es": "Esta máquina es fácil de usar."
     }
    ]
   }
  ]
 },
 {
  "key": "fun",
  "color": "sky",
  "name": {
   "zh": "⑭ 兴趣与旅行",
   "en": "⑭ Hobbies and travel",
   "es": "⑭ Aficiones y viajes"
  },
  "squares": [
   {
    "title": {
     "zh": "旅行和住酒店",
     "en": "Travel and staying at hotels",
     "es": "Viajar y alojarse en hoteles"
    },
    "ladder": [],
    "words": [
     "趣味",
     "遊び",
     "観光",
     "旅",
     "海外旅行",
     "日帰り",
     "一泊",
     "宿泊",
     "チェックイン",
     "チェックアウト",
     "フロント",
     "シングル",
     "ダブル",
     "ツイン",
     "朝食付き",
     "空室",
     "満室",
     "キャンセル",
     "ツアー",
     "ガイド"
    ],
    "lines": [
     {
      "ja": "私の趣味は旅行です。",
      "kana": "わたしのしゅみはりょこうです。",
      "zh": "我的爱好是旅行。",
      "en": "My hobby is travelling.",
      "es": "Mi afición es viajar."
     },
     {
      "ja": "京都へ日帰りで行きました。",
      "kana": "きょうとへひがえりでいきました。",
      "zh": "当天来回去了京都。",
      "en": "I went to Kyoto on a day trip.",
      "es": "Fui a Kioto en una excursión de un día."
     },
     {
      "ja": "チェックインは何時からですか？",
      "kana": "チェックインはなんじからですか？",
      "zh": "几点可以入住？",
      "en": "What time is check-in?",
      "es": "¿A partir de qué hora es el check-in?"
     },
     {
      "ja": "朝食付きのツインをお願いします。",
      "kana": "ちょうしょくつきのツインをおねがいします。",
      "zh": "请给我含早餐的双床房。",
      "en": "A twin room with breakfast, please.",
      "es": "Una habitación doble con desayuno, por favor."
     },
     {
      "ja": "今日は満室です。",
      "kana": "きょうはまんしつです。",
      "zh": "今天满房了。",
      "en": "We're fully booked today.",
      "es": "Hoy está completo."
     },
     {
      "ja": "予約をキャンセルしたいです。",
      "kana": "よやくをキャンセルしたいです。",
      "zh": "我想取消预约。",
      "en": "I'd like to cancel my reservation.",
      "es": "Quiero cancelar la reserva."
     }
    ]
   },
   {
    "title": {
     "zh": "门票、活动和节目",
     "en": "Tickets, events and shows",
     "es": "Entradas, eventos y programas"
    },
    "ladder": [],
    "words": [
     "ガイドブック",
     "入場料",
     "入場券",
     "チケット",
     "記念",
     "記念写真",
     "撮影",
     "撮影禁止",
     "露天風呂",
     "祭り",
     "花火",
     "イベント",
     "コンサート",
     "ライブ",
     "ドラマ",
     "アニメ",
     "番組",
     "ニュース",
     "ゲーム",
     "曲"
    ],
    "lines": [
     {
      "ja": "入場料はいくらですか？",
      "kana": "にゅうじょうりょうはいくらですか？",
      "zh": "门票多少钱？",
      "en": "How much is admission?",
      "es": "¿Cuánto cuesta la entrada?"
     },
     {
      "ja": "ここは撮影禁止です。",
      "kana": "ここはさつえいきんしです。",
      "zh": "这里禁止拍照。",
      "en": "Photography isn't allowed here.",
      "es": "Aquí no se pueden hacer fotos."
     },
     {
      "ja": "夏祭りで花火を見ました。",
      "kana": "なつまつりではなびをみました。",
      "zh": "在夏日祭看了烟花。",
      "en": "I watched fireworks at the summer festival.",
      "es": "Vi fuegos artificiales en el festival de verano."
     },
     {
      "ja": "来月、好きな歌手のコンサートに行きます。",
      "kana": "らいげつ、すきなかしゅのコンサートにいきます。",
      "zh": "下个月去喜欢的歌手的演唱会。",
      "en": "Next month I'm going to my favourite singer's concert.",
      "es": "El mes que viene voy al concierto de mi cantante favorito."
     },
     {
      "ja": "日本のアニメで日本語を勉強しました。",
      "kana": "にほんのアニメでにほんごをべんきょうしました。",
      "zh": "我通过日本动画学了日语。",
      "en": "I learned Japanese from anime.",
      "es": "Aprendí japonés con el anime."
     },
     {
      "ja": "毎晩ニュースを見ます。",
      "kana": "まいばんニュースをみます。",
      "zh": "我每天晚上看新闻。",
      "en": "I watch the news every evening.",
      "es": "Veo las noticias todas las noches."
     }
    ]
   },
   {
    "title": {
     "zh": "音乐、艺术和运动比赛",
     "en": "Music, art and sports",
     "es": "Música, arte y deportes"
    },
    "ladder": [],
    "words": [
     "カラオケ",
     "ダンス",
     "ピアノ",
     "ギター",
     "楽器",
     "絵画",
     "芸術",
     "作品",
     "展覧会",
     "運動",
     "試合",
     "選手",
     "野球",
     "バスケットボール",
     "バレーボール",
     "卓球",
     "水泳",
     "柔道",
     "相撲",
     "マラソン"
    ],
    "lines": [
     {
      "ja": "友達とカラオケに行きましょう。",
      "kana": "ともだちとカラオケにいきましょう。",
      "zh": "和朋友去唱卡拉 OK 吧。",
      "en": "Let's go to karaoke with our friends.",
      "es": "Vamos al karaoke con los amigos."
     },
     {
      "ja": "子どものとき、ピアノを習っていました。",
      "kana": "こどものとき、ピアノをならっていました。",
      "zh": "小时候学过钢琴。",
      "en": "I took piano lessons as a child.",
      "es": "De pequeño daba clases de piano."
     },
     {
      "ja": "週末、美術館で展覧会を見ました。",
      "kana": "しゅうまつ、びじゅつかんでてんらんかいをみました。",
      "zh": "周末在美术馆看了展览。",
      "en": "I saw an exhibition at the art museum at the weekend.",
      "es": "El fin de semana vi una exposición en el museo de arte."
     },
     {
      "ja": "毎日少し運動しています。",
      "kana": "まいにちすこしうんどうしています。",
      "zh": "我每天做一点运动。",
      "en": "I exercise a little every day.",
      "es": "Hago un poco de ejercicio cada día."
     },
     {
      "ja": "野球の試合を見に行きました。",
      "kana": "やきゅうのしあいをみにいきました。",
      "zh": "去看了棒球比赛。",
      "en": "I went to see a baseball game.",
      "es": "Fui a ver un partido de béisbol."
     },
     {
      "ja": "東京で相撲を見たいです。",
      "kana": "とうきょうですもうをみたいです。",
      "zh": "我想在东京看相扑。",
      "en": "I want to see sumo in Tokyo.",
      "es": "Quiero ver sumo en Tokio."
     }
    ]
   },
   {
    "title": {
     "zh": "户外活动和休闲",
     "en": "Outdoor activities and free time",
     "es": "Actividades al aire libre y tiempo libre"
    },
    "ladder": [],
    "words": [
     "ジョギング",
     "ヨガ",
     "スキー",
     "登山",
     "ハイキング",
     "キャンプ",
     "釣り",
     "ドライブ",
     "散歩",
     "デート",
     "休憩",
     "昼寝",
     "思い出",
     "優勝",
     "応援",
     "ルール",
     "ファン",
     "人気者",
     "俳優",
     "作家"
    ],
    "lines": [
     {
      "ja": "毎朝、公園でジョギングをしています。",
      "kana": "まいあさ、こうえんでジョギングをしています。",
      "zh": "每天早上在公园慢跑。",
      "en": "I jog in the park every morning.",
      "es": "Hago footing en el parque todas las mañanas."
     },
     {
      "ja": "冬は北海道でスキーをします。",
      "kana": "ふゆはほっかいどうでスキーをします。",
      "zh": "冬天在北海道滑雪。",
      "en": "In winter I ski in Hokkaido.",
      "es": "En invierno esquío en Hokkaido."
     },
     {
      "ja": "夏休みに家族とキャンプに行きました。",
      "kana": "なつやすみにかぞくとキャンプにいきました。",
      "zh": "暑假和家人去露营了。",
      "en": "I went camping with my family in the summer holidays.",
      "es": "En vacaciones de verano fui de acampada con mi familia."
     },
     {
      "ja": "少し休憩しましょう。",
      "kana": "すこしきゅうけいしましょう。",
      "zh": "休息一会儿吧。",
      "en": "Let's take a short break.",
      "es": "Hagamos un pequeño descanso."
     },
     {
      "ja": "日本旅行はいい思い出になりました。",
      "kana": "にほんりょこうはいいおもいでになりました。",
      "zh": "日本旅行成了美好的回忆。",
      "en": "The trip to Japan became a great memory.",
      "es": "El viaje a Japón se convirtió en un buen recuerdo."
     },
     {
      "ja": "好きなチームを応援しています。",
      "kana": "すきなチームをおうえんしています。",
      "zh": "我在给喜欢的队伍加油。",
      "en": "I'm cheering for my favourite team.",
      "es": "Animo a mi equipo favorito."
     }
    ]
   },
   {
    "title": {
     "zh": "传统文化和天气",
     "en": "Traditional culture and the weather",
     "es": "Cultura tradicional y el tiempo"
    },
    "ladder": [],
    "words": [
     "監督",
     "主人公",
     "物語",
     "冗談",
     "茶道",
     "生け花",
     "書道",
     "折り紙",
     "将棋",
     "占い",
     "宝くじ",
     "天気予報",
     "晴れ",
     "曇り",
     "雨",
     "風",
     "台風",
     "雷",
     "嵐",
     "霧"
    ],
    "lines": [
     {
      "ja": "この映画の監督は有名です。",
      "kana": "このえいがのかんとくはゆうめいです。",
      "zh": "这部电影的导演很有名。",
      "en": "The director of this film is famous.",
      "es": "El director de esta película es famoso."
     },
     {
      "ja": "冗談ですよ。",
      "kana": "じょうだんですよ。",
      "zh": "开玩笑的啦。",
      "en": "I'm only joking.",
      "es": "Es broma."
     },
     {
      "ja": "京都で茶道を体験しました。",
      "kana": "きょうとでさどうをたいけんしました。",
      "zh": "在京都体验了茶道。",
      "en": "I tried a tea ceremony in Kyoto.",
      "es": "Probé la ceremonia del té en Kioto."
     },
     {
      "ja": "天気予報によると、明日は雨です。",
      "kana": "てんきよほうによると、あしたはあめです。",
      "zh": "天气预报说明天下雨。",
      "en": "According to the forecast, it will rain tomorrow.",
      "es": "Según el pronóstico, mañana lloverá."
     },
     {
      "ja": "今日は晴れのち曇りです。",
      "kana": "きょうははれのちくもりです。",
      "zh": "今天晴转阴。",
      "en": "Today will be sunny, then cloudy.",
      "es": "Hoy estará soleado y luego nublado."
     },
     {
      "ja": "台風が来るので、気をつけてください。",
      "kana": "たいふうがくるので、きをつけてください。",
      "zh": "台风要来了，请注意安全。",
      "en": "A typhoon is coming, so please be careful.",
      "es": "Viene un tifón, así que tened cuidado."
     }
    ]
   },
   {
    "title": {
     "zh": "雨季、气温和天空",
     "en": "The rainy season, temperature and the sky",
     "es": "La temporada de lluvias, la temperatura y el cielo"
    },
    "ladder": [],
    "words": [
     "虹",
     "大雨",
     "梅雨",
     "夕立",
     "気温",
     "温度",
     "湿度",
     "気候",
     "蒸し暑い",
     "雲",
     "太陽",
     "星",
     "宇宙",
     "地球",
     "光",
     "影",
     "空気",
     "火",
     "煙",
     "土"
    ],
    "lines": [
     {
      "ja": "雨の後に虹が出ました。",
      "kana": "あめのあとににじがでました。",
      "zh": "雨后出了彩虹。",
      "en": "A rainbow came out after the rain.",
      "es": "Salió un arcoíris después de la lluvia."
     },
     {
      "ja": "六月は梅雨で、毎日雨です。",
      "kana": "ろくがつはつゆで、まいにちあめです。",
      "zh": "六月是梅雨季，天天下雨。",
      "en": "June is the rainy season, so it rains every day.",
      "es": "Junio es la temporada de lluvias y llueve todos los días."
     },
     {
      "ja": "日本の夏は蒸し暑いです。",
      "kana": "にほんのなつはむしあついです。",
      "zh": "日本的夏天很闷热。",
      "en": "Japanese summers are hot and humid.",
      "es": "Los veranos en Japón son húmedos y calurosos."
     },
     {
      "ja": "今日の気温は三十五度です。",
      "kana": "きょうのきおんはさんじゅうごどです。",
      "zh": "今天气温三十五度。",
      "en": "Today's temperature is 35 degrees.",
      "es": "Hoy estamos a 35 grados."
     },
     {
      "ja": "夜、空に星がたくさん見えました。",
      "kana": "よる、そらにほしがたくさんみえました。",
      "zh": "晚上天空能看到很多星星。",
      "en": "At night I could see lots of stars in the sky.",
      "es": "Por la noche se veían muchas estrellas."
     },
     {
      "ja": "山の空気はきれいです。",
      "kana": "やまのくうきはきれいです。",
      "zh": "山里的空气很清新。",
      "en": "The mountain air is clean.",
      "es": "El aire de la montaña es limpio."
     }
    ]
   },
   {
    "title": {
     "zh": "植物和赏花",
     "en": "Plants and flower viewing",
     "es": "Plantas y contemplar flores"
    },
    "ladder": [],
    "words": [
     "砂",
     "波",
     "自然",
     "環境",
     "植物",
     "木",
     "葉",
     "根",
     "種",
     "実",
     "桜",
     "松",
     "竹",
     "紅葉",
     "花見",
     "豚",
     "羊",
     "鶏",
     "猿",
     "熊"
    ],
    "lines": [
     {
      "ja": "自然を大切にしましょう。",
      "kana": "しぜんをたいせつにしましょう。",
      "zh": "爱护大自然吧。",
      "en": "Let's take care of nature.",
      "es": "Cuidemos la naturaleza."
     },
     {
      "ja": "春になると、桜が咲きます。",
      "kana": "はるになると、さくらがさきます。",
      "zh": "一到春天，樱花就开了。",
      "en": "When spring comes, the cherry blossoms bloom.",
      "es": "Cuando llega la primavera, florecen los cerezos."
     },
     {
      "ja": "週末、友達と花見をしました。",
      "kana": "しゅうまつ、ともだちとはなみをしました。",
      "zh": "周末和朋友赏了樱花。",
      "en": "I went cherry-blossom viewing with friends at the weekend.",
      "es": "El fin de semana fui a ver los cerezos con amigos."
     },
     {
      "ja": "秋の紅葉はとてもきれいです。",
      "kana": "あきのこうようはとてもきれいです。",
      "zh": "秋天的红叶很美。",
      "en": "The autumn leaves are very beautiful.",
      "es": "Las hojas de otoño son preciosas."
     },
     {
      "ja": "庭に木を植えました。",
      "kana": "にわにきをうえました。",
      "zh": "在院子里种了树。",
      "en": "I planted a tree in the garden.",
      "es": "Planté un árbol en el jardín."
     },
     {
      "ja": "奈良には鹿がたくさんいます。",
      "kana": "ならにはしかがたくさんいます。",
      "zh": "奈良有很多鹿。",
      "en": "There are lots of deer in Nara.",
      "es": "En Nara hay muchos ciervos."
     }
    ]
   },
   {
    "title": {
     "zh": "动物和宠物",
     "en": "Animals and pets",
     "es": "Animales y mascotas"
    },
    "ladder": [],
    "words": [
     "鹿",
     "狐",
     "うさぎ",
     "ねずみ",
     "象",
     "ライオン",
     "虎",
     "パンダ",
     "蛇",
     "かえる",
     "亀",
     "虫",
     "蚊",
     "蜂",
     "蝶",
     "ゴキブリ",
     "くも",
     "ペット",
     "鳴く",
     "咲く"
    ],
    "lines": [
     {
      "ja": "動物園でパンダを見ました。",
      "kana": "どうぶつえんでパンダをみました。",
      "zh": "在动物园看了熊猫。",
      "en": "I saw pandas at the zoo.",
      "es": "Vi pandas en el zoo."
     },
     {
      "ja": "子どものころ、うさぎを飼っていました。",
      "kana": "こどものころ、うさぎをかっていました。",
      "zh": "小时候养过兔子。",
      "en": "I had a rabbit when I was a child.",
      "es": "De pequeño tenía un conejo."
     },
     {
      "ja": "夏は虫が多いです。",
      "kana": "なつはむしがおおいです。",
      "zh": "夏天虫子很多。",
      "en": "There are lots of insects in summer.",
      "es": "En verano hay muchos insectos."
     },
     {
      "ja": "部屋にゴキブリがいます！",
      "kana": "へやにゴキブリがいます！",
      "zh": "房间里有蟑螂！",
      "en": "There's a cockroach in the room!",
      "es": "¡Hay una cucaracha en la habitación!"
     },
     {
      "ja": "ペットを飼っていますか？",
      "kana": "ペットをかっていますか？",
      "zh": "你养宠物吗？",
      "en": "Do you have a pet?",
      "es": "¿Tienes mascota?"
     },
     {
      "ja": "庭で鳥が鳴いています。",
      "kana": "にわでとりがないています。",
      "zh": "院子里鸟在叫。",
      "en": "Birds are singing in the garden.",
      "es": "Los pájaros cantan en el jardín."
     }
    ]
   },
   {
    "title": {
     "zh": "季节变化、灾害和材料",
     "en": "Seasons, disasters and materials",
     "es": "Estaciones, desastres y materiales"
    },
    "ladder": [],
    "words": [
     "枯れる",
     "散る",
     "暑さ",
     "寒さ",
     "災害",
     "津波",
     "洪水",
     "警報",
     "注意報",
     "エネルギー",
     "資源",
     "ガラス",
     "金属",
     "鉄",
     "銀",
     "プラスチック"
    ],
    "lines": [
     {
      "ja": "花が枯れてしまいました。",
      "kana": "はながかれてしまいました。",
      "zh": "花枯了。",
      "en": "The flowers have withered.",
      "es": "Las flores se han marchitado."
     },
     {
      "ja": "今年の夏の暑さは大変です。",
      "kana": "ことしのなつのあつさはたいへんです。",
      "zh": "今年夏天热得厉害。",
      "en": "The heat this summer is terrible.",
      "es": "El calor de este verano es terrible."
     },
     {
      "ja": "地震のあとは津波に注意してください。",
      "kana": "じしんのあとはつなみにちゅういしてください。",
      "zh": "地震后请注意海啸。",
      "en": "After an earthquake, watch out for tsunamis.",
      "es": "Después de un terremoto, cuidado con los tsunamis."
     },
     {
      "ja": "大雨の警報が出ています。",
      "kana": "おおあめのけいほうがでています。",
      "zh": "发布了大雨警报。",
      "en": "There's a heavy rain warning.",
      "es": "Hay una alerta por lluvias fuertes."
     },
     {
      "ja": "エネルギーを節約しましょう。",
      "kana": "エネルギーをせつやくしましょう。",
      "zh": "节约能源吧。",
      "en": "Let's save energy.",
      "es": "Ahorremos energía."
     },
     {
      "ja": "このコップはガラスです。",
      "kana": "このコップはガラスです。",
      "zh": "这个杯子是玻璃的。",
      "en": "This cup is made of glass.",
      "es": "Este vaso es de cristal."
     }
    ]
   }
  ]
 },
 {
  "key": "society",
  "color": "rose",
  "name": {
   "zh": "⑮ 社会与手续",
   "en": "⑮ Society and paperwork",
   "es": "⑮ Sociedad y trámites"
  },
  "squares": [
   {
    "title": {
     "zh": "政治、法律和犯罪",
     "en": "Politics, law and crime",
     "es": "Política, ley y delincuencia"
    },
    "ladder": [],
    "words": [
     "政治",
     "政府",
     "法律",
     "規則",
     "決まり",
     "制度",
     "権利",
     "義務",
     "選挙",
     "首相",
     "大統領",
     "国民",
     "市民",
     "人口",
     "平和",
     "戦争",
     "事件",
     "犯罪",
     "泥棒",
     "詐欺",
     "警察"
    ],
    "lines": [
     {
      "ja": "来月、選挙があります。",
      "kana": "らいげつ、せんきょがあります。",
      "zh": "下个月有选举。",
      "en": "There's an election next month.",
      "es": "El mes que viene hay elecciones."
     },
     {
      "ja": "日本の人口は減っています。",
      "kana": "にほんのじんこうはへっています。",
      "zh": "日本的人口在减少。",
      "en": "Japan's population is shrinking.",
      "es": "La población de Japón está disminuyendo."
     },
     {
      "ja": "規則を守ってください。",
      "kana": "きそくをまもってください。",
      "zh": "请遵守规则。",
      "en": "Please follow the rules.",
      "es": "Respete las normas, por favor."
     },
     {
      "ja": "世界の平和が一番大切です。",
      "kana": "せかいのへいわがいちばんたいせつです。",
      "zh": "世界和平最重要。",
      "en": "World peace is the most important thing.",
      "es": "La paz mundial es lo más importante."
     },
     {
      "ja": "駅で泥棒に財布を盗まれました。",
      "kana": "えきでどろぼうにさいふをぬすまれました。",
      "zh": "在车站钱包被小偷偷了。",
      "en": "A thief stole my wallet at the station.",
      "es": "Un ladrón me robó la cartera en la estación."
     },
     {
      "ja": "電話の詐欺に気をつけてください。",
      "kana": "でんわのさぎにきをつけてください。",
      "zh": "请小心电话诈骗。",
      "en": "Watch out for phone scams.",
      "es": "Cuidado con las estafas telefónicas."
     }
    ]
   },
   {
    "title": {
     "zh": "新闻、意见和经济",
     "en": "News, opinions and the economy",
     "es": "Noticias, opiniones y economía"
    },
    "ladder": [],
    "words": [
     "裁判",
     "逮捕",
     "被害",
     "記事",
     "報道",
     "放送",
     "話題",
     "噂",
     "意見",
     "考え",
     "事実",
     "真実",
     "秘密",
     "影響",
     "変化",
     "発展",
     "増加",
     "減少",
     "物価",
     "景気",
     "円安"
    ],
    "lines": [
     {
      "ja": "この記事を読みましたか？",
      "kana": "このきじをよみましたか？",
      "zh": "你看了这篇报道吗？",
      "en": "Did you read this article?",
      "es": "¿Has leído este artículo?"
     },
     {
      "ja": "あなたの意見を聞かせてください。",
      "kana": "あなたのいけんをきかせてください。",
      "zh": "请说说你的意见。",
      "en": "Please tell me your opinion.",
      "es": "Dime tu opinión, por favor."
     },
     {
      "ja": "これは二人の秘密です。",
      "kana": "これはふたりのひみつです。",
      "zh": "这是我们俩的秘密。",
      "en": "This is our secret.",
      "es": "Esto es un secreto entre los dos."
     },
     {
      "ja": "最近、物価が上がっています。",
      "kana": "さいきん、ぶっかがあがっています。",
      "zh": "最近物价在上涨。",
      "en": "Prices have been going up recently.",
      "es": "Últimamente están subiendo los precios."
     },
     {
      "ja": "円安で旅行者が増えました。",
      "kana": "えんやすでりょこうしゃがふえました。",
      "zh": "因为日元贬值，游客增加了。",
      "en": "The weak yen has brought more tourists.",
      "es": "Con el yen débil han aumentado los turistas."
     },
     {
      "ja": "インターネットは生活に大きな影響があります。",
      "kana": "インターネットはせいかつにおおきなえいきょうがあります。",
      "zh": "互联网对生活影响很大。",
      "en": "The internet has a big influence on our lives.",
      "es": "Internet tiene una gran influencia en la vida."
     }
    ]
   },
   {
    "title": {
     "zh": "保险、手续和申请",
     "en": "Insurance, paperwork and applications",
     "es": "Seguros, trámites y solicitudes"
    },
    "ladder": [],
    "words": [
     "円高",
     "株",
     "投資",
     "年金",
     "保険",
     "福祉",
     "少子化",
     "高齢化",
     "手続き",
     "申請",
     "申し込み",
     "申込書",
     "届け",
     "記入",
     "提出",
     "証明書",
     "身分証明書",
     "在留カード",
     "マイナンバー",
     "住民票",
     "転入届"
    ],
    "lines": [
     {
      "ja": "年金と保険のことがよくわかりません。",
      "kana": "ねんきんとほけんのことがよくわかりません。",
      "zh": "养老金和保险的事我不太懂。",
      "en": "I don't really understand pensions and insurance.",
      "es": "No entiendo bien lo de las pensiones y los seguros."
     },
     {
      "ja": "区役所で手続きをしました。",
      "kana": "くやくしょでてつづきをしました。",
      "zh": "在区政府办了手续。",
      "en": "I did the paperwork at the ward office.",
      "es": "Hice los trámites en la oficina del distrito."
     },
     {
      "ja": "この申込書に記入してください。",
      "kana": "このもうしこみしょにきにゅうしてください。",
      "zh": "请填写这张申请表。",
      "en": "Please fill in this application form.",
      "es": "Rellene este formulario de solicitud, por favor."
     },
     {
      "ja": "書類は金曜日までに提出してください。",
      "kana": "しょるいはきんようびまでにていしゅつしてください。",
      "zh": "文件请在星期五前提交。",
      "en": "Please submit the documents by Friday.",
      "es": "Entregue los documentos antes del viernes."
     },
     {
      "ja": "身分証明書を見せてください。",
      "kana": "みぶんしょうめいしょをみせてください。",
      "zh": "请出示身份证件。",
      "en": "Please show your ID.",
      "es": "Enséñeme su documento de identidad, por favor."
     },
     {
      "ja": "引っ越したら、転入届を出します。",
      "kana": "ひっこしたら、てんにゅうとどけをだします。",
      "zh": "搬家后要交迁入申报。",
      "en": "After moving, you submit a moving-in notice.",
      "es": "Después de mudarte, presentas el aviso de empadronamiento."
     }
    ]
   },
   {
    "title": {
     "zh": "证件、期限和邮政",
     "en": "Documents, expiry dates and mail",
     "es": "Documentos, plazos y correo"
    },
    "ladder": [],
    "words": [
     "転出届",
     "国民健康保険",
     "在留資格",
     "入国管理局",
     "期限",
     "有効",
     "無効",
     "再発行",
     "発行",
     "本人確認",
     "個人情報",
     "生年月日",
     "氏名",
     "連絡先",
     "郵便番号",
     "郵便",
     "書留",
     "速達",
     "不在票",
     "再配達",
     "振り込み"
    ],
    "lines": [
     {
      "ja": "在留カードの期限を確認してください。",
      "kana": "ざいりゅうカードのきげんをかくにんしてください。",
      "zh": "请确认在留卡的期限。",
      "en": "Please check the expiry date on your residence card.",
      "es": "Compruebe la fecha de caducidad de su tarjeta de residencia."
     },
     {
      "ja": "このチケットは今日まで有効です。",
      "kana": "このチケットはきょうまでゆうこうです。",
      "zh": "这张票今天之前有效。",
      "en": "This ticket is valid until today.",
      "es": "Esta entrada es válida hasta hoy."
     },
     {
      "ja": "カードをなくしたので、再発行をお願いします。",
      "kana": "カードをなくしたので、さいはっこうをおねがいします。",
      "zh": "卡丢了，请帮我补办。",
      "en": "I lost my card, so I'd like a new one issued.",
      "es": "He perdido la tarjeta; quiero que me la vuelvan a emitir."
     },
     {
      "ja": "ここに氏名と生年月日を書いてください。",
      "kana": "ここにしめいとせいねんがっぴをかいてください。",
      "zh": "请在这里写姓名和出生年月日。",
      "en": "Please write your name and date of birth here.",
      "es": "Escriba aquí su nombre y fecha de nacimiento."
     },
     {
      "ja": "郵便番号がわかりません。",
      "kana": "ゆうびんばんごうがわかりません。",
      "zh": "我不知道邮编。",
      "en": "I don't know the postcode.",
      "es": "No sé el código postal."
     },
     {
      "ja": "不在票があったので、再配達をお願いしました。",
      "kana": "ふざいひょうがあったので、さいはいたつをおねがいしました。",
      "zh": "有未投递通知单，所以申请了再次配送。",
      "en": "There was a missed-delivery slip, so I asked for redelivery.",
      "es": "Había un aviso de ausencia, así que pedí otra entrega."
     }
    ]
   },
   {
    "title": {
     "zh": "银行、禁止和习惯",
     "en": "Banking, rules and customs",
     "es": "El banco, prohibiciones y costumbres"
    },
    "ladder": [],
    "words": [
     "引き落とし",
     "手数料",
     "残高",
     "預金",
     "送金",
     "納税",
     "確定申告",
     "罰金",
     "違反",
     "禁止",
     "許可",
     "注意",
     "危険物",
     "立入禁止",
     "禁煙",
     "マナー",
     "習慣",
     "伝統",
     "宗教",
     "ボランティア",
     "団体"
    ],
    "lines": [
     {
      "ja": "家賃は引き落としです。",
      "kana": "やちんはひきおとしです。",
      "zh": "房租是自动扣款。",
      "en": "The rent is paid by direct debit.",
      "es": "El alquiler se paga por domiciliación."
     },
     {
      "ja": "ATMの手数料はいくらですか？",
      "kana": "ATMのてすうりょうはいくらですか？",
      "zh": "取款机手续费多少钱？",
      "en": "How much is the ATM fee?",
      "es": "¿Cuánto es la comisión del cajero?"
     },
     {
      "ja": "ここは駐車禁止です。",
      "kana": "ここはちゅうしゃきんしです。",
      "zh": "这里禁止停车。",
      "en": "No parking here.",
      "es": "Aquí está prohibido aparcar."
     },
     {
      "ja": "電車の中では電話をしないのがマナーです。",
      "kana": "でんしゃのなかではでんわをしないのがマナーです。",
      "zh": "在电车里不打电话是礼仪。",
      "en": "It's good manners not to talk on the phone on trains.",
      "es": "En el tren es de buena educación no hablar por teléfono."
     },
     {
      "ja": "日本の習慣に慣れてきました。",
      "kana": "にほんのしゅうかんになれてきました。",
      "zh": "渐渐习惯了日本的风俗。",
      "en": "I'm getting used to Japanese customs.",
      "es": "Me estoy acostumbrando a las costumbres japonesas."
     },
     {
      "ja": "週末はボランティアをしています。",
      "kana": "しゅうまつはボランティアをしています。",
      "zh": "周末做志愿者。",
      "en": "I volunteer on weekends.",
      "es": "Los fines de semana hago voluntariado."
     }
    ]
   },
   {
    "title": {
     "zh": "团体和常用外来语（一）",
     "en": "Organisations and common loanwords (1)",
     "es": "Organizaciones y préstamos frecuentes (1)"
    },
    "ladder": [],
    "words": [
     "組織",
     "会員",
     "代表",
     "世の中",
     "時代",
     "アイデア",
     "アドバイス",
     "アナウンス",
     "アンケート",
     "イメージ",
     "インタビュー",
     "エンジン",
     "オープン",
     "カバー",
     "カロリー",
     "キャンペーン",
     "クラブ",
     "グループ",
     "ケース",
     "コース",
     "コミュニケーション"
    ],
    "lines": [
     {
      "ja": "彼はテニスクラブの会員です。",
      "kana": "かれはテニスクラブのかいいんです。",
      "zh": "他是网球俱乐部的会员。",
      "en": "He's a member of a tennis club.",
      "es": "Es socio de un club de tenis."
     },
     {
      "ja": "いいアイデアですね！",
      "kana": "いいアイデアですね！",
      "zh": "好主意！",
      "en": "That's a good idea!",
      "es": "¡Buena idea!"
     },
     {
      "ja": "先生にアドバイスをもらいました。",
      "kana": "せんせいにアドバイスをもらいました。",
      "zh": "得到了老师的建议。",
      "en": "I got some advice from my teacher.",
      "es": "Mi profesor me dio un consejo."
     },
     {
      "ja": "簡単なアンケートにご協力ください。",
      "kana": "かんたんなアンケートにごきょうりょくください。",
      "zh": "请协助填写一份简单的问卷。",
      "en": "Please help us with a short survey.",
      "es": "Por favor, colabore con una breve encuesta."
     },
     {
      "ja": "グループで話し合いましょう。",
      "kana": "グループではなしあいましょう。",
      "zh": "分组讨论吧。",
      "en": "Let's discuss it in groups.",
      "es": "Hablémoslo en grupos."
     },
     {
      "ja": "コミュニケーションは大切です。",
      "kana": "コミュニケーションはたいせつです。",
      "zh": "沟通很重要。",
      "en": "Communication is important.",
      "es": "La comunicación es importante."
     }
    ]
   },
   {
    "title": {
     "zh": "常用外来语（二）",
     "en": "Common loanwords (2)",
     "es": "Préstamos frecuentes (2)"
    },
    "ladder": [],
    "words": [
     "コンクール",
     "コントロール",
     "サンプル",
     "シーズン",
     "シリーズ",
     "シンプル",
     "スタート",
     "スタイル",
     "スピード",
     "スペース",
     "スムーズ",
     "セキュリティ",
     "センター",
     "ゼミ",
     "タイプ",
     "タイミング",
     "タイトル",
     "ダメージ",
     "チャンス",
     "チェック",
     "テーマ"
    ],
    "lines": [
     {
      "ja": "これは大きなチャンスです。",
      "kana": "これはおおきなチャンスです。",
      "zh": "这是个大好机会。",
      "en": "This is a great opportunity.",
      "es": "Es una gran oportunidad."
     },
     {
      "ja": "もう一度チェックしてください。",
      "kana": "もういちどチェックしてください。",
      "zh": "请再检查一遍。",
      "en": "Please check it once more.",
      "es": "Revíselo otra vez, por favor."
     },
     {
      "ja": "今日のテーマは日本の食文化です。",
      "kana": "きょうのテーマはにほんのしょくぶんかです。",
      "zh": "今天的主题是日本的饮食文化。",
      "en": "Today's theme is Japanese food culture.",
      "es": "El tema de hoy es la cultura gastronómica japonesa."
     },
     {
      "ja": "シンプルなデザインが好きです。",
      "kana": "シンプルなデザインがすきです。",
      "zh": "我喜欢简洁的设计。",
      "en": "I like simple designs.",
      "es": "Me gustan los diseños sencillos."
     },
     {
      "ja": "仕事はスムーズに進んでいます。",
      "kana": "しごとはスムーズにすすんでいます。",
      "zh": "工作进展顺利。",
      "en": "Work is going smoothly.",
      "es": "El trabajo va sobre ruedas."
     },
     {
      "ja": "スピードを出さないでください。",
      "kana": "スピードをださないでください。",
      "zh": "请不要开太快。",
      "en": "Please don't speed.",
      "es": "No corra demasiado, por favor."
     }
    ]
   },
   {
    "title": {
     "zh": "常用外来语（三）",
     "en": "Common loanwords (3)",
     "es": "Préstamos frecuentes (3)"
    },
    "ladder": [],
    "words": [
     "テクニック",
     "トップ",
     "トラブル",
     "トレーニング",
     "ドキュメント",
     "ニーズ",
     "ネットワーク",
     "バランス",
     "パターン",
     "パワー",
     "ヒント",
     "ピーク",
     "ファイト",
     "プラス",
     "マイナス",
     "プラン",
     "プロ",
     "ベスト",
     "ペース",
     "ボリューム",
     "ポスター"
    ],
    "lines": [
     {
      "ja": "トラブルがあったら、すぐ連絡してください。",
      "kana": "トラブルがあったら、すぐれんらくしてください。",
      "zh": "有麻烦请马上联系。",
      "en": "If there's any trouble, contact me right away.",
      "es": "Si hay algún problema, avíseme enseguida."
     },
     {
      "ja": "毎日トレーニングをしています。",
      "kana": "まいにちトレーニングをしています。",
      "zh": "每天都在训练。",
      "en": "I train every day.",
      "es": "Entreno todos los días."
     },
     {
      "ja": "仕事と生活のバランスが大切です。",
      "kana": "しごととせいかつのバランスがたいせつです。",
      "zh": "工作和生活的平衡很重要。",
      "en": "Work-life balance is important.",
      "es": "Es importante el equilibrio entre trabajo y vida."
     },
     {
      "ja": "ヒントをください。",
      "kana": "ヒントをください。",
      "zh": "请给点提示。",
      "en": "Give me a hint, please.",
      "es": "Dame una pista, por favor."
     },
     {
      "ja": "自分のペースで勉強しましょう。",
      "kana": "じぶんのペースでべんきょうしましょう。",
      "zh": "按自己的节奏学习吧。",
      "en": "Let's study at our own pace.",
      "es": "Estudiemos a nuestro ritmo."
     },
     {
      "ja": "テレビのボリュームを下げてください。",
      "kana": "テレビのボリュームをさげてください。",
      "zh": "请把电视音量调小。",
      "en": "Please turn down the TV volume.",
      "es": "Baja el volumen de la tele, por favor."
     }
    ]
   },
   {
    "title": {
     "zh": "常用外来语（四）",
     "en": "Common loanwords (4)",
     "es": "Préstamos frecuentes (4)"
    },
    "ladder": [],
    "words": [
     "マーク",
     "マニュアル",
     "メモ",
     "メリット",
     "デメリット",
     "メンバー",
     "モデル",
     "ユーモア",
     "ラッシュ",
     "ランチ",
     "リサイクル",
     "リスク",
     "リスト",
     "リズム",
     "レンタル",
     "ロック"
    ],
    "lines": [
     {
      "ja": "大事なことはメモしてください。",
      "kana": "だいじなことはメモしてください。",
      "zh": "重要的事请记下来。",
      "en": "Please make a note of important things.",
      "es": "Apunte las cosas importantes."
     },
     {
      "ja": "この方法のメリットとデメリットは何ですか？",
      "kana": "このほうほうのメリットとデメリットはなんですか？",
      "zh": "这个方法的优缺点是什么？",
      "en": "What are the pros and cons of this method?",
      "es": "¿Cuáles son las ventajas y desventajas de este método?"
     },
     {
      "ja": "チームのメンバーは五人です。",
      "kana": "チームのメンバーはごにんです。",
      "zh": "团队成员有五个人。",
      "en": "There are five members on the team.",
      "es": "El equipo tiene cinco miembros."
     },
     {
      "ja": "朝のラッシュは大変です。",
      "kana": "あさのラッシュはたいへんです。",
      "zh": "早高峰很辛苦。",
      "en": "The morning rush hour is tough.",
      "es": "La hora punta de la mañana es dura."
     },
     {
      "ja": "ペットボトルはリサイクルします。",
      "kana": "ペットボトルはリサイクルします。",
      "zh": "塑料瓶要回收。",
      "en": "We recycle plastic bottles.",
      "es": "Las botellas de plástico se reciclan."
     },
     {
      "ja": "買い物リストを作りました。",
      "kana": "かいものリストをつくりました。",
      "zh": "做了购物清单。",
      "en": "I made a shopping list.",
      "es": "Hice una lista de la compra."
     }
    ]
   }
  ]
 },
 {
  "key": "people",
  "color": "amber",
  "name": {
   "zh": "⑯ 人物和时间",
   "en": "⑯ People and time",
   "es": "⑯ Personas y tiempo"
  },
  "squares": [
   {
    "title": {
     "zh": "家人",
     "en": "Family",
     "es": "La familia"
    },
    "ladder": [],
    "words": [
     "家族",
     "親",
     "お父さん",
     "お母さん",
     "弟",
     "妹",
     "お兄さん",
     "姉妹",
     "おじさん",
     "夫",
     "妻",
     "主人",
     "奥さん",
     "夫婦",
     "子供",
     "息子",
     "娘",
     "赤ちゃん",
     "孫",
     "いとこ",
     "親戚",
     "男",
     "女",
     "女の人",
     "男の子",
     "女の子",
     "男性"
    ],
    "lines": [
     {
      "ja": "私は四人家族です。",
      "kana": "わたしはよにんかぞくです。",
      "zh": "我家四口人。",
      "en": "There are four people in my family.",
      "es": "Somos cuatro en mi familia."
     },
     {
      "ja": "弟と妹がいます。",
      "kana": "おとうとといもうとがいます。",
      "zh": "我有弟弟和妹妹。",
      "en": "I have a younger brother and a younger sister.",
      "es": "Tengo un hermano menor y una hermana menor."
     },
     {
      "ja": "お父さんはお元気ですか？",
      "kana": "おとうさんはおげんきですか？",
      "zh": "你爸爸身体好吗？",
      "en": "How is your father?",
      "es": "¿Cómo está tu padre?"
     },
     {
      "ja": "夫は会社員です。",
      "kana": "おっとはかいしゃいんです。",
      "zh": "我丈夫是公司职员。",
      "en": "My husband is an office worker.",
      "es": "Mi marido es oficinista."
     },
     {
      "ja": "息子は五歳で、娘は三歳です。",
      "kana": "むすこはごさいで、むすめはさんさいです。",
      "zh": "儿子五岁，女儿三岁。",
      "en": "My son is five and my daughter is three.",
      "es": "Mi hijo tiene cinco años y mi hija tres."
     },
     {
      "ja": "あの男の子は田中さんの子供です。",
      "kana": "あのおとこのこはたなかさんのこどもです。",
      "zh": "那个男孩是田中的孩子。",
      "en": "That boy is Mr. Tanaka's child.",
      "es": "Ese niño es hijo del señor Tanaka."
     }
    ]
   },
   {
    "title": {
     "zh": "各种人和个人信息",
     "en": "People and personal details",
     "es": "Personas y datos personales"
    },
    "ladder": [],
    "words": [
     "女性",
     "大人",
     "若者",
     "お年寄り",
     "友人",
     "親友",
     "恋人",
     "彼氏",
     "知り合い",
     "仲間",
     "相手",
     "他人",
     "外国人",
     "お客さん",
     "警察官",
     "駅員",
     "運転手",
     "社長",
     "店長",
     "大家",
     "隣の人",
     "近所",
     "苗字",
     "年齢",
     "性別",
     "出身",
     "国"
    ],
    "lines": [
     {
      "ja": "大人は千円、子供は五百円です。",
      "kana": "おとなはせんえん、こどもはごひゃくえんです。",
      "zh": "大人一千日元，孩子五百日元。",
      "en": "Adults are 1,000 yen and children 500 yen.",
      "es": "Los adultos pagan 1.000 yenes y los niños 500."
     },
     {
      "ja": "彼氏とデートに行きます。",
      "kana": "かれしとデートにいきます。",
      "zh": "和男朋友去约会。",
      "en": "I'm going on a date with my boyfriend.",
      "es": "Voy a una cita con mi novio."
     },
     {
      "ja": "駅員さんに道を聞きました。",
      "kana": "えきいんさんにみちをききました。",
      "zh": "向车站工作人员问了路。",
      "en": "I asked a station employee for directions.",
      "es": "Le pregunté el camino a un empleado de la estación."
     },
     {
      "ja": "大家さんに家賃を払います。",
      "kana": "おおやさんにやちんをはらいます。",
      "zh": "把房租付给房东。",
      "en": "I pay the rent to my landlord.",
      "es": "Le pago el alquiler al casero."
     },
     {
      "ja": "ご出身はどちらですか？",
      "kana": "ごしゅっしんはどちらですか？",
      "zh": "您是哪里人？",
      "en": "Where are you from?",
      "es": "¿De dónde es usted?"
     },
     {
      "ja": "ここに名前と年齢を書いてください。",
      "kana": "ここになまえとねんれいをかいてください。",
      "zh": "请在这里写名字和年龄。",
      "en": "Please write your name and age here.",
      "es": "Escriba aquí su nombre y su edad."
     }
    ]
   },
   {
    "title": {
     "zh": "结婚、大家和一天的时段",
     "en": "Marriage, everyone and times of day",
     "es": "Matrimonio, todos y momentos del día"
    },
    "ladder": [],
    "words": [
     "国籍",
     "独身",
     "結婚",
     "離婚",
     "さん",
     "ちゃん",
     "君",
     "様",
     "氏",
     "方",
     "たち",
     "皆",
     "全員",
     "人々",
     "人間",
     "本人",
     "お互い",
     "一人で",
     "二人で",
     "関係",
     "明後日",
     "一昨日",
     "今晩",
     "昼",
     "夕方",
     "晩",
     "夜中"
    ],
    "lines": [
     {
      "ja": "姉は去年結婚しました。",
      "kana": "あねはきょねんけっこんしました。",
      "zh": "姐姐去年结婚了。",
      "en": "My older sister got married last year.",
      "es": "Mi hermana mayor se casó el año pasado."
     },
     {
      "ja": "私はまだ独身です。",
      "kana": "わたしはまだどくしんです。",
      "zh": "我还是单身。",
      "en": "I'm still single.",
      "es": "Todavía estoy soltero."
     },
     {
      "ja": "みんなで写真を撮りましょう。",
      "kana": "みんなでしゃしんをとりましょう。",
      "zh": "大家一起拍照吧。",
      "en": "Let's all take a photo together.",
      "es": "Hagámonos una foto todos juntos."
     },
     {
      "ja": "全員そろいましたか？",
      "kana": "ぜんいんそろいましたか？",
      "zh": "人都到齐了吗？",
      "en": "Is everyone here?",
      "es": "¿Estamos todos?"
     },
     {
      "ja": "明後日、友達と二人で旅行します。",
      "kana": "あさって、ともだちとふたりでりょこうします。",
      "zh": "后天和朋友两个人去旅行。",
      "en": "The day after tomorrow, a friend and I are going on a trip.",
      "es": "Pasado mañana me voy de viaje con un amigo."
     },
     {
      "ja": "夕方から雨が降ります。",
      "kana": "ゆうがたからあめがふります。",
      "zh": "傍晚开始下雨。",
      "en": "It will rain from the evening.",
      "es": "Lloverá a partir de la tarde."
     }
    ]
   },
   {
    "title": {
     "zh": "星期、月份和年",
     "en": "Days, months and years",
     "es": "Días, meses y años"
    },
    "ladder": [],
    "words": [
     "午前",
     "午後",
     "毎晩",
     "今週",
     "先週",
     "毎週",
     "平日",
     "今月",
     "来月",
     "先月",
     "毎月",
     "今年",
     "来年",
     "去年",
     "毎年",
     "何曜日",
     "一月",
     "二月",
     "三月",
     "四月",
     "五月",
     "六月",
     "七月",
     "八月",
     "九月",
     "十月",
     "十一月"
    ],
    "lines": [
     {
      "ja": "今日は何曜日ですか？",
      "kana": "きょうはなんようびですか？",
      "zh": "今天星期几？",
      "en": "What day is it today?",
      "es": "¿Qué día es hoy?"
     },
     {
      "ja": "午後三時に会いましょう。",
      "kana": "ごごさんじにあいましょう。",
      "zh": "下午三点见吧。",
      "en": "Let's meet at 3 p.m.",
      "es": "Quedemos a las tres de la tarde."
     },
     {
      "ja": "先週、京都に行きました。",
      "kana": "せんしゅう、きょうとにいきました。",
      "zh": "上周去了京都。",
      "en": "I went to Kyoto last week.",
      "es": "La semana pasada fui a Kioto."
     },
     {
      "ja": "平日は忙しいです。",
      "kana": "へいじつはいそがしいです。",
      "zh": "工作日很忙。",
      "en": "I'm busy on weekdays.",
      "es": "Entre semana estoy ocupado."
     },
     {
      "ja": "私の誕生日は四月です。",
      "kana": "わたしのたんじょうびはしがつです。",
      "zh": "我的生日在四月。",
      "en": "My birthday is in April.",
      "es": "Mi cumpleaños es en abril."
     },
     {
      "ja": "毎年、八月に国に帰ります。",
      "kana": "まいとし、はちがつにくににかえります。",
      "zh": "每年八月回国。",
      "en": "Every year I go back to my country in August.",
      "es": "Cada año vuelvo a mi país en agosto."
     }
    ]
   },
   {
    "title": {
     "zh": "日期和钟点",
     "en": "Dates and clock times",
     "es": "Fechas y horas"
    },
    "ladder": [],
    "words": [
     "十二月",
     "何月",
     "一日",
     "二日",
     "三日",
     "四日",
     "五日",
     "六日",
     "七日",
     "八日",
     "九日",
     "十日",
     "二十日",
     "何日",
     "一時",
     "四時",
     "九時",
     "時",
     "分",
     "秒",
     "一時間",
     "何分",
     "十分",
     "日",
     "週",
     "月",
     "年"
    ],
    "lines": [
     {
      "ja": "今日は何月何日ですか？",
      "kana": "きょうはなんがつなんにちですか？",
      "zh": "今天几月几号？",
      "en": "What's the date today?",
      "es": "¿A qué fecha estamos hoy?"
     },
     {
      "ja": "三月三日はひな祭りです。",
      "kana": "さんがつみっかはひなまつりです。",
      "zh": "三月三日是女儿节。",
      "en": "March 3rd is the Doll Festival.",
      "es": "El 3 de marzo es el Festival de las Muñecas."
     },
     {
      "ja": "二十日に給料が入ります。",
      "kana": "はつかにきゅうりょうがはいります。",
      "zh": "二十号发工资。",
      "en": "I get paid on the 20th.",
      "es": "Cobro el día 20."
     },
     {
      "ja": "会議は九時からです。",
      "kana": "かいぎはくじからです。",
      "zh": "会议九点开始。",
      "en": "The meeting starts at nine.",
      "es": "La reunión empieza a las nueve."
     },
     {
      "ja": "駅まで十分ぐらいかかります。",
      "kana": "えきまでじゅっぷんぐらいかかります。",
      "zh": "到车站大约十分钟。",
      "en": "It takes about ten minutes to the station.",
      "es": "A la estación se tarda unos diez minutos."
     },
     {
      "ja": "一時間に一本バスがあります。",
      "kana": "いちじかんにいっぽんバスがあります。",
      "zh": "一小时有一班公交。",
      "en": "There's one bus an hour.",
      "es": "Hay un autobús cada hora."
     }
    ]
   },
   {
    "title": {
     "zh": "季节、假期和过去未来",
     "en": "Seasons, holidays, past and future",
     "es": "Estaciones, vacaciones, pasado y futuro"
    },
    "ladder": [],
    "words": [
     "週間",
     "か月",
     "年間",
     "春",
     "夏",
     "冬",
     "季節",
     "休み",
     "休日",
     "祝日",
     "夏休み",
     "正月",
     "カレンダー",
     "予定",
     "約束",
     "時刻",
     "日付",
     "最近",
     "昔",
     "将来",
     "未来",
     "過去",
     "現在",
     "さっき",
     "この前",
     "この間",
     "今から"
    ],
    "lines": [
     {
      "ja": "夏休みは何をしますか？",
      "kana": "なつやすみはなにをしますか？",
      "zh": "暑假做什么？",
      "en": "What will you do in the summer holidays?",
      "es": "¿Qué harás en las vacaciones de verano?"
     },
     {
      "ja": "お正月は家族と過ごします。",
      "kana": "おしょうがつはかぞくとすごします。",
      "zh": "新年和家人一起过。",
      "en": "I spend New Year with my family.",
      "es": "El Año Nuevo lo paso con mi familia."
     },
     {
      "ja": "明日の予定を教えてください。",
      "kana": "あしたのよていをおしえてください。",
      "zh": "请告诉我明天的安排。",
      "en": "Please tell me your plans for tomorrow.",
      "es": "Dime qué planes tienes para mañana."
     },
     {
      "ja": "友達と約束があります。",
      "kana": "ともだちとやくそくがあります。",
      "zh": "我和朋友有约。",
      "en": "I've made plans with a friend.",
      "es": "He quedado con un amigo."
     },
     {
      "ja": "最近、寒くなりました。",
      "kana": "さいきん、さむくなりました。",
      "zh": "最近变冷了。",
      "en": "It's got cold recently.",
      "es": "Últimamente hace más frío."
     },
     {
      "ja": "さっき電話がありました。",
      "kana": "さっきでんわがありました。",
      "zh": "刚才有电话来。",
      "en": "There was a phone call just now.",
      "es": "Hace un momento hubo una llamada."
     }
    ]
   },
   {
    "title": {
     "zh": "时间副词和打招呼",
     "en": "Time words and greetings",
     "es": "Palabras de tiempo y saludos"
    },
    "ladder": [],
    "words": [
     "すぐ",
     "もうすぐ",
     "やっと",
     "まだ",
     "もう",
     "ずっと",
     "しばらく",
     "たまに",
     "時々",
     "よく",
     "いつでも",
     "初めて",
     "早い",
     "遅い",
     "間に合う",
     "遅れる",
     "おはよう",
     "おやすみ",
     "じゃあね",
     "またね",
     "また明日",
     "どうも",
     "どういたしまして",
     "ごめん",
     "ごめんなさい",
     "失礼します",
     "ううん"
    ],
    "lines": [
     {
      "ja": "すぐ行きます。",
      "kana": "すぐいきます。",
      "zh": "马上就去。",
      "en": "I'll be right there.",
      "es": "Voy enseguida."
     },
     {
      "ja": "もうすぐ夏休みです。",
      "kana": "もうすぐなつやすみです。",
      "zh": "快放暑假了。",
      "en": "The summer holidays are coming soon.",
      "es": "Pronto llegan las vacaciones de verano."
     },
     {
      "ja": "やっと宿題が終わりました。",
      "kana": "やっとしゅくだいがおわりました。",
      "zh": "作业终于做完了。",
      "en": "I finally finished my homework.",
      "es": "Por fin terminé los deberes."
     },
     {
      "ja": "時々、日本の映画を見ます。",
      "kana": "ときどき、にほんのえいがをみます。",
      "zh": "有时看日本电影。",
      "en": "I sometimes watch Japanese films.",
      "es": "A veces veo películas japonesas."
     },
     {
      "ja": "急いで！会議に間に合いません。",
      "kana": "いそいで！かいぎにまにあいません。",
      "zh": "快点！要赶不上会议了。",
      "en": "Hurry! We won't make the meeting.",
      "es": "¡Date prisa! No llegamos a la reunión."
     },
     {
      "ja": "遅れて、ごめんなさい。",
      "kana": "おくれて、ごめんなさい。",
      "zh": "来晚了，对不起。",
      "en": "Sorry I'm late.",
      "es": "Perdón por llegar tarde."
     }
    ]
   },
   {
    "title": {
     "zh": "日常寒暄",
     "en": "Everyday greetings",
     "es": "Saludos cotidianos"
    },
    "ladder": [],
    "words": [
     "そうですか",
     "そうですね",
     "分かりました",
     "分かりません",
     "知りません",
     "いいです",
     "結構です",
     "もちろん",
     "なるほど",
     "本当",
     "初めまして",
     "よろしく",
     "よろしくお願いします",
     "こちらこそ",
     "久しぶり",
     "お久しぶりです",
     "いただきます",
     "ごちそうさま",
     "ごちそうさまでした",
     "いってきます",
     "いってらっしゃい",
     "ただいま",
     "おかえり",
     "おかえりなさい",
     "お邪魔します",
     "いらっしゃいませ",
     "いらっしゃい"
    ],
    "lines": [
     {
      "ja": "そうですか。知りませんでした。",
      "kana": "そうですか。しりませんでした。",
      "zh": "是吗，我不知道。",
      "en": "Really? I didn't know.",
      "es": "¿Ah, sí? No lo sabía."
     },
     {
      "ja": "もちろん、いいですよ。",
      "kana": "もちろん、いいですよ。",
      "zh": "当然可以。",
      "en": "Of course, that's fine.",
      "es": "Claro, no hay problema."
     },
     {
      "ja": "お久しぶりです。お元気でしたか？",
      "kana": "おひさしぶりです。おげんきでしたか？",
      "zh": "好久不见，你还好吗？",
      "en": "Long time no see. How have you been?",
      "es": "Cuánto tiempo. ¿Cómo has estado?"
     },
     {
      "ja": "「いただきます」と言ってから食べます。",
      "kana": "「いただきます」といってからたべます。",
      "zh": "说完“我开动了”再吃。",
      "en": "We say \"itadakimasu\" before eating.",
      "es": "Decimos «itadakimasu» antes de comer."
     },
     {
      "ja": "行ってきます！",
      "kana": "いってきます！",
      "zh": "我出门了！",
      "en": "I'm off!",
      "es": "¡Me voy!"
     },
     {
      "ja": "ただいま。おかえりなさい。",
      "kana": "ただいま。おかえりなさい。",
      "zh": "我回来了。——欢迎回来。",
      "en": "I'm home. — Welcome back.",
      "es": "Ya estoy en casa. — Bienvenido."
     }
    ]
   },
   {
    "title": {
     "zh": "祝福和口头语",
     "en": "Good wishes and everyday expressions",
     "es": "Felicitaciones y expresiones"
    },
    "ladder": [],
    "words": [
     "お疲れ様",
     "お疲れ様です",
     "お先に",
     "お大事に",
     "おめでとう",
     "おめでとうございます",
     "乾杯",
     "頑張って",
     "頑張ります",
     "どうぞよろしく",
     "ちょっと待って",
     "少々お待ちください",
     "もう一度",
     "お願い",
     "助けて",
     "もしもし",
     "あのう",
     "ええと",
     "さあ",
     "へえ",
     "やった",
     "残念"
    ],
    "lines": [
     {
      "ja": "今日もお疲れ様でした。",
      "kana": "きょうもおつかれさまでした。",
      "zh": "今天也辛苦了。",
      "en": "Thanks for your hard work today.",
      "es": "Buen trabajo hoy también."
     },
     {
      "ja": "お先に失礼します。",
      "kana": "おさきにしつれいします。",
      "zh": "我先走了。",
      "en": "I'll be leaving first.",
      "es": "Me voy ya, con permiso."
     },
     {
      "ja": "お誕生日おめでとうございます！",
      "kana": "おたんじょうびおめでとうございます！",
      "zh": "生日快乐！",
      "en": "Happy birthday!",
      "es": "¡Feliz cumpleaños!"
     },
     {
      "ja": "みんなで乾杯しましょう！",
      "kana": "みんなでかんぱいしましょう！",
      "zh": "大家一起干杯吧！",
      "en": "Let's all make a toast!",
      "es": "¡Brindemos todos!"
     },
     {
      "ja": "もしもし、田中です。",
      "kana": "もしもし、たなかです。",
      "zh": "喂，我是田中。",
      "en": "Hello, this is Tanaka.",
      "es": "¿Diga? Soy Tanaka."
     },
     {
      "ja": "試合に負けて、残念でした。",
      "kana": "しあいにまけて、ざんねんでした。",
      "zh": "比赛输了，很遗憾。",
      "en": "It's a shame we lost the match.",
      "es": "Fue una pena perder el partido."
     }
    ]
   }
  ]
 },
 {
  "key": "basic",
  "color": "violet",
  "name": {
   "zh": "⑰ 数字和常用小词",
   "en": "⑰ Numbers and small words",
   "es": "⑰ Números y palabras básicas"
  },
  "squares": [
   {
    "title": {
     "zh": "数字和个数",
     "en": "Numbers and counting",
     "es": "Números y contar"
    },
    "ladder": [],
    "words": [
     "零",
     "ゼロ",
     "十一",
     "十二",
     "二十",
     "三十",
     "四十",
     "五十",
     "百",
     "三百",
     "六百",
     "八百",
     "千",
     "三千",
     "八千",
     "一万",
     "十万",
     "百万",
     "億",
     "一つ",
     "三つ",
     "四つ",
     "五つ",
     "六つ"
    ],
    "lines": [
     {
      "ja": "この時計は三万円でした。",
      "kana": "このとけいはさんまんえんでした。",
      "zh": "这块表三万日元。",
      "en": "This watch cost 30,000 yen.",
      "es": "Este reloj costó 30.000 yenes."
     },
     {
      "ja": "東京の人口は千四百万人です。",
      "kana": "とうきょうのじんこうはせんよんひゃくまんにんです。",
      "zh": "东京人口一千四百万。",
      "en": "Tokyo's population is 14 million.",
      "es": "Tokio tiene 14 millones de habitantes."
     },
     {
      "ja": "りんごを三つください。",
      "kana": "りんごをみっつください。",
      "zh": "请给我三个苹果。",
      "en": "Three apples, please.",
      "es": "Tres manzanas, por favor."
     },
     {
      "ja": "部屋番号は八百五です。",
      "kana": "へやばんごうははっぴゃくごです。",
      "zh": "房间号是八零五。",
      "en": "The room number is 805.",
      "es": "El número de habitación es el 805."
     },
     {
      "ja": "試験は百点でした。",
      "kana": "しけんはひゃくてんでした。",
      "zh": "考试考了一百分。",
      "en": "I got 100 points on the exam.",
      "es": "Saqué 100 puntos en el examen."
     },
     {
      "ja": "ゼロから日本語を始めました。",
      "kana": "ゼロからにほんごをはじめました。",
      "zh": "我从零开始学日语。",
      "en": "I started Japanese from zero.",
      "es": "Empecé japonés desde cero."
     }
    ]
   },
   {
    "title": {
     "zh": "量词（一）",
     "en": "Counters (1)",
     "es": "Contadores (1)"
    },
    "ladder": [],
    "words": [
     "七つ",
     "八つ",
     "九つ",
     "二人",
     "三人",
     "一個",
     "一枚",
     "一本",
     "一杯",
     "一冊",
     "一台",
     "一匹",
     "一回",
     "一度",
     "一番",
     "一円",
     "百円",
     "千円",
     "一万円",
     "ドル",
     "元",
     "番号",
     "数",
     "数字"
    ],
    "lines": [
     {
      "ja": "卵を六つ買いました。",
      "kana": "たまごをむっつかいました。",
      "zh": "买了六个鸡蛋。",
      "en": "I bought six eggs.",
      "es": "Compré seis huevos."
     },
     {
      "ja": "三人で来ました。",
      "kana": "さんにんできました。",
      "zh": "三个人一起来的。",
      "en": "Three of us came.",
      "es": "Hemos venido tres."
     },
     {
      "ja": "ビールを一杯飲みました。",
      "kana": "ビールをいっぱいのみました。",
      "zh": "喝了一杯啤酒。",
      "en": "I had a glass of beer.",
      "es": "Me tomé una cerveza."
     },
     {
      "ja": "本を二冊借りました。",
      "kana": "ほんをにさつかりました。",
      "zh": "借了两本书。",
      "en": "I borrowed two books.",
      "es": "Tomé prestados dos libros."
     },
     {
      "ja": "切手を三枚ください。",
      "kana": "きってをさんまいください。",
      "zh": "请给我三张邮票。",
      "en": "Three stamps, please.",
      "es": "Tres sellos, por favor."
     },
     {
      "ja": "もう一度言ってください。",
      "kana": "もういちどいってください。",
      "zh": "请再说一遍。",
      "en": "Please say that again.",
      "es": "Repítalo, por favor."
     }
    ]
   },
   {
    "title": {
     "zh": "量词（二）和单位",
     "en": "Counters (2) and units",
     "es": "Contadores (2) y unidades"
    },
    "ladder": [],
    "words": [
     "番",
     "号",
     "個",
     "枚",
     "冊",
     "台",
     "匹",
     "回",
     "階",
     "倍",
     "半",
     "パーセント",
     "グラム",
     "メートル",
     "リットル",
     "ページ",
     "何個",
     "何枚",
     "何本",
     "何回",
     "何階",
     "何番",
     "何歳",
     "多い"
    ],
    "lines": [
     {
      "ja": "事務所は三階です。",
      "kana": "じむしょはさんがいです。",
      "zh": "办公室在三楼。",
      "en": "The office is on the third floor.",
      "es": "La oficina está en la tercera planta."
     },
     {
      "ja": "二時半に会いましょう。",
      "kana": "にじはんにあいましょう。",
      "zh": "两点半见吧。",
      "en": "Let's meet at half past two.",
      "es": "Quedemos a las dos y media."
     },
     {
      "ja": "今日はセールで三十パーセント引きです。",
      "kana": "きょうはセールでさんじゅっパーセントびきです。",
      "zh": "今天促销打七折。",
      "en": "There's a sale today: 30 percent off.",
      "es": "Hoy hay rebajas: un 30 % de descuento."
     },
     {
      "ja": "牛肉を三百グラムください。",
      "kana": "ぎゅうにくをさんびゃくグラムください。",
      "zh": "请给我三百克牛肉。",
      "en": "300 grams of beef, please.",
      "es": "300 gramos de ternera, por favor."
     },
     {
      "ja": "教科書の二十ページを開いてください。",
      "kana": "きょうかしょのにじゅっページをひらいてください。",
      "zh": "请打开教科书第二十页。",
      "en": "Please open your textbook to page 20.",
      "es": "Abran el libro por la página 20."
     },
     {
      "ja": "京都は人が多いです。",
      "kana": "きょうとはひとがおおいです。",
      "zh": "京都人很多。",
      "en": "Kyoto is crowded.",
      "es": "En Kioto hay mucha gente."
     }
    ]
   },
   {
    "title": {
     "zh": "顺序和人称",
     "en": "Order and pronouns",
     "es": "Orden y pronombres"
    },
    "ladder": [],
    "words": [
     "少ない",
     "全部で",
     "両方",
     "最初",
     "最後",
     "次",
     "一つ目",
     "二番目",
     "合計",
     "計算",
     "足す",
     "引く",
     "僕",
     "俺",
     "君",
     "みんな",
     "皆さん",
     "自分",
     "誰",
     "誰か",
     "誰も",
     "この",
     "その",
     "どの"
    ],
    "lines": [
     {
      "ja": "この町は店が少ないです。",
      "kana": "このまちはみせがすくないです。",
      "zh": "这个镇上店很少。",
      "en": "There aren't many shops in this town.",
      "es": "En este pueblo hay pocas tiendas."
     },
     {
      "ja": "全部でいくらですか？",
      "kana": "ぜんぶでいくらですか？",
      "zh": "一共多少钱？",
      "en": "How much is it altogether?",
      "es": "¿Cuánto es en total?"
     },
     {
      "ja": "最初は難しかったですが、今は楽しいです。",
      "kana": "さいしょはむずかしかったですが、いまはたのしいです。",
      "zh": "一开始很难，现在很开心。",
      "en": "It was hard at first, but now it's fun.",
      "es": "Al principio fue difícil, pero ahora es divertido."
     },
     {
      "ja": "次の信号を左です。",
      "kana": "つぎのしんごうをひだりです。",
      "zh": "下个红绿灯左转。",
      "en": "Turn left at the next light.",
      "es": "En el próximo semáforo, a la izquierda."
     },
     {
      "ja": "僕は自分で料理を作ります。",
      "kana": "ぼくはじぶんでりょうりをつくります。",
      "zh": "我自己做饭。",
      "en": "I cook for myself.",
      "es": "Cocino yo mismo."
     },
     {
      "ja": "誰か手伝ってください！",
      "kana": "だれかてつだってください！",
      "zh": "谁来帮帮我！",
      "en": "Somebody help me, please!",
      "es": "¡Que alguien me ayude!"
     }
    ]
   },
   {
    "title": {
     "zh": "这、那、哪和疑问词",
     "en": "This, that, which and question words",
     "es": "Este, ese, cuál e interrogativos"
    },
    "ladder": [],
    "words": [
     "ここ",
     "そこ",
     "あそこ",
     "どこ",
     "どこか",
     "こちら",
     "そちら",
     "あちら",
     "どちら",
     "こっち",
     "そっち",
     "あっち",
     "どっち",
     "こんな",
     "そんな",
     "あんな",
     "どんな",
     "こう",
     "そう",
     "どう",
     "何",
     "何か",
     "何も",
     "何でも"
    ],
    "lines": [
     {
      "ja": "トイレはどこですか？",
      "kana": "トイレはどこですか？",
      "zh": "厕所在哪里？",
      "en": "Where is the toilet?",
      "es": "¿Dónde está el baño?"
     },
     {
      "ja": "こちらへどうぞ。",
      "kana": "こちらへどうぞ。",
      "zh": "这边请。",
      "en": "This way, please.",
      "es": "Por aquí, por favor."
     },
     {
      "ja": "どちらがいいですか？",
      "kana": "どちらがいいですか？",
      "zh": "哪个好？",
      "en": "Which one is better?",
      "es": "¿Cuál es mejor?"
     },
     {
      "ja": "どんな音楽が好きですか？",
      "kana": "どんなおんがくがすきですか？",
      "zh": "你喜欢什么样的音乐？",
      "en": "What kind of music do you like?",
      "es": "¿Qué tipo de música te gusta?"
     },
     {
      "ja": "そんなことはありません。",
      "kana": "そんなことはありません。",
      "zh": "没有那回事。",
      "en": "That's not true at all.",
      "es": "No es así en absoluto."
     },
     {
      "ja": "何か飲みますか？",
      "kana": "なにかのみますか？",
      "zh": "要喝点什么吗？",
      "en": "Would you like something to drink?",
      "es": "¿Quieres beber algo?"
     }
    ]
   },
   {
    "title": {
     "zh": "疑问词和助词",
     "en": "Question words and particles",
     "es": "Interrogativos y partículas"
    },
    "ladder": [],
    "words": [
     "いつも",
     "いつか",
     "いくつ",
     "いくら",
     "どうして",
     "なぜ",
     "なんで",
     "どうやって",
     "どのくらい",
     "は",
     "が",
     "を",
     "に",
     "へ",
     "で",
     "と",
     "も",
     "の",
     "か",
     "ね",
     "よ",
     "や",
     "から",
     "まで"
    ],
    "lines": [
     {
      "ja": "どうして日本語を勉強していますか？",
      "kana": "どうしてにほんごをべんきょうしていますか？",
      "zh": "你为什么学日语？",
      "en": "Why are you studying Japanese?",
      "es": "¿Por qué estudias japonés?"
     },
     {
      "ja": "駅までどうやって行きますか？",
      "kana": "えきまでどうやっていきますか？",
      "zh": "怎么去车站？",
      "en": "How do I get to the station?",
      "es": "¿Cómo se va a la estación?"
     },
     {
      "ja": "どのくらいかかりますか？",
      "kana": "どのくらいかかりますか？",
      "zh": "要多长时间？",
      "en": "How long does it take?",
      "es": "¿Cuánto se tarda?"
     },
     {
      "ja": "お子さんはおいくつですか？",
      "kana": "おこさんはおいくつですか？",
      "zh": "您的孩子几岁了？",
      "en": "How old is your child?",
      "es": "¿Cuántos años tiene su hijo?"
     },
     {
      "ja": "家から会社まで一時間です。",
      "kana": "いえからかいしゃまでいちじかんです。",
      "zh": "从家到公司一个小时。",
      "en": "It's an hour from home to the office.",
      "es": "De casa a la oficina hay una hora."
     },
     {
      "ja": "いつか日本に住みたいです。",
      "kana": "いつかにほんにすみたいです。",
      "zh": "我希望有一天能住在日本。",
      "en": "I want to live in Japan someday.",
      "es": "Algún día quiero vivir en Japón."
     }
    ]
   },
   {
    "title": {
     "zh": "比较和连接词",
     "en": "Comparisons and linking words",
     "es": "Comparaciones y conectores"
    },
    "ladder": [],
    "words": [
     "より",
     "だけ",
     "しか",
     "など",
     "くらい",
     "ほど",
     "ながら",
     "ば",
     "でも",
     "けど",
     "けれども",
     "のに",
     "ので",
     "だから",
     "それで",
     "そして",
     "それから",
     "しかし",
     "または",
     "それとも",
     "もし",
     "たとえば",
     "つまり",
     "ところで"
    ],
    "lines": [
     {
      "ja": "東京は大阪より大きいです。",
      "kana": "とうきょうはおおさかよりおおきいです。",
      "zh": "东京比大阪大。",
      "en": "Tokyo is bigger than Osaka.",
      "es": "Tokio es más grande que Osaka."
     },
     {
      "ja": "千円しかありません。",
      "kana": "せんえんしかありません。",
      "zh": "只有一千日元。",
      "en": "I only have 1,000 yen.",
      "es": "Solo tengo 1.000 yenes."
     },
     {
      "ja": "音楽を聞きながら勉強します。",
      "kana": "おんがくをききながらべんきょうします。",
      "zh": "边听音乐边学习。",
      "en": "I study while listening to music.",
      "es": "Estudio escuchando música."
     },
     {
      "ja": "雨なので、家にいます。",
      "kana": "あめなので、いえにいます。",
      "zh": "因为下雨，待在家里。",
      "en": "It's raining, so I'm staying home.",
      "es": "Como llueve, me quedo en casa."
     },
     {
      "ja": "晩ご飯を食べて、それからお風呂に入ります。",
      "kana": "ばんごはんをたべて、それからおふろにはいります。",
      "zh": "吃完晚饭，然后洗澡。",
      "en": "I have dinner, and then take a bath.",
      "es": "Ceno y luego me baño."
     },
     {
      "ja": "もし時間があったら、一緒に行きましょう。",
      "kana": "もしじかんがあったら、いっしょにいきましょう。",
      "zh": "如果有时间，一起去吧。",
      "en": "If you have time, let's go together.",
      "es": "Si tienes tiempo, vamos juntos."
     }
    ]
   },
   {
    "title": {
     "zh": "语法小词",
     "en": "Small grammar words",
     "es": "Palabras gramaticales"
    },
    "ladder": [],
    "words": [
     "では",
     "じゃあ",
     "です",
     "だ",
     "ます",
     "ません",
     "でした",
     "ました",
     "ない",
     "する",
     "なる",
     "できる",
     "こと",
     "もの",
     "ところ",
     "時",
     "ため",
     "よう",
     "はず",
     "つもり",
     "方",
     "方",
     "物",
     "事"
    ],
    "lines": [
     {
      "ja": "では、始めましょう。",
      "kana": "では、はじめましょう。",
      "zh": "那么，开始吧。",
      "en": "Well then, let's begin.",
      "es": "Bueno, empecemos."
     },
     {
      "ja": "日本語を話すことができます。",
      "kana": "にほんごをはなすことができます。",
      "zh": "我会说日语。",
      "en": "I can speak Japanese.",
      "es": "Sé hablar japonés."
     },
     {
      "ja": "好きなものは何ですか？",
      "kana": "すきなものはなんですか？",
      "zh": "你喜欢什么？",
      "en": "What things do you like?",
      "es": "¿Qué cosas te gustan?"
     },
     {
      "ja": "静かなところに住みたいです。",
      "kana": "しずかなところにすみたいです。",
      "zh": "我想住在安静的地方。",
      "en": "I want to live somewhere quiet.",
      "es": "Quiero vivir en un sitio tranquilo."
     },
     {
      "ja": "彼はもう来るはずです。",
      "kana": "かれはもうくるはずです。",
      "zh": "他应该快来了。",
      "en": "He should be here any minute.",
      "es": "Ya debería estar al llegar."
     },
     {
      "ja": "健康のために野菜を食べます。",
      "kana": "けんこうのためにやさいをたべます。",
      "zh": "为了健康吃蔬菜。",
      "en": "I eat vegetables for my health.",
      "es": "Como verdura por salud."
     }
    ]
   },
   {
    "title": {
     "zh": "方位和数量",
     "en": "Positions and amounts",
     "es": "Posiciones y cantidades"
    },
    "ladder": [],
    "words": [
     "所",
     "中",
     "外",
     "下",
     "前",
     "後ろ",
     "右",
     "左",
     "隣",
     "近く",
     "間",
     "横",
     "向こう",
     "全部",
     "全て",
     "半分",
     "他",
     "同じ",
     "別",
     "以上",
     "以外"
    ],
    "lines": [
     {
      "ja": "かばんの中に財布があります。",
      "kana": "かばんのなかにさいふがあります。",
      "zh": "包里有钱包。",
      "en": "My wallet is in the bag.",
      "es": "La cartera está en el bolso."
     },
     {
      "ja": "銀行の隣にコンビニがあります。",
      "kana": "ぎんこうのとなりにコンビニがあります。",
      "zh": "银行旁边有便利店。",
      "en": "There's a convenience store next to the bank.",
      "es": "Al lado del banco hay una tienda."
     },
     {
      "ja": "駅の前で待っています。",
      "kana": "えきのまえでまっています。",
      "zh": "在车站前面等着。",
      "en": "I'm waiting in front of the station.",
      "es": "Te espero delante de la estación."
     },
     {
      "ja": "ケーキを半分食べました。",
      "kana": "ケーキをはんぶんたべました。",
      "zh": "吃了一半蛋糕。",
      "en": "I ate half the cake.",
      "es": "Me comí la mitad del pastel."
     },
     {
      "ja": "私も同じものをください。",
      "kana": "わたしもおなじものをください。",
      "zh": "我也要一样的。",
      "en": "I'll have the same, please.",
      "es": "Para mí lo mismo, por favor."
     },
     {
      "ja": "日曜日以外は営業しています。",
      "kana": "にちようびいがいはえいぎょうしています。",
      "zh": "除了星期天都营业。",
      "en": "We're open every day except Sunday.",
      "es": "Abrimos todos los días menos el domingo."
     }
    ]
   }
  ]
 },
 {
  "key": "verbs1",
  "color": "emerald",
  "name": {
   "zh": "⑱ 动词（一）",
   "en": "⑱ Verbs (1)",
   "es": "⑱ Verbos (1)"
  },
  "squares": [
   {
    "title": {
     "zh": "日常动作：起床、穿脱、放进拿出",
     "en": "Daily actions: getting up, dressing, putting in and out",
     "es": "Acciones diarias: levantarse, vestirse, meter y sacar"
    },
    "ladder": [],
    "words": [
     "聞く",
     "話す",
     "使う",
     "起きる",
     "立つ",
     "走る",
     "泳ぐ",
     "遊ぶ",
     "休む",
     "洗う",
     "着る",
     "脱ぐ",
     "かぶる",
     "かける",
     "入れる",
     "出す",
     "つける",
     "切る",
     "貼る",
     "塗る"
    ],
    "lines": [
     {
      "ja": "毎朝六時に起きます。",
      "kana": "まいあさろくじにおきます。",
      "zh": "每天早上六点起床。",
      "en": "I get up at six every morning.",
      "es": "Me levanto a las seis todas las mañanas."
     },
     {
      "ja": "寒いので、コートを着ます。",
      "kana": "さむいので、コートをきます。",
      "zh": "冷，所以穿大衣。",
      "en": "It's cold, so I'll put on a coat.",
      "es": "Hace frío, así que me pongo el abrigo."
     },
     {
      "ja": "家に入るときは靴を脱ぎます。",
      "kana": "いえにはいるときはくつをぬぎます。",
      "zh": "进家门时脱鞋。",
      "en": "We take our shoes off when we go into a house.",
      "es": "Al entrar en casa nos quitamos los zapatos."
     },
     {
      "ja": "プールで泳ぎたいです。",
      "kana": "プールでおよぎたいです。",
      "zh": "想在游泳池游泳。",
      "en": "I want to swim in the pool.",
      "es": "Quiero nadar en la piscina."
     },
     {
      "ja": "窓を開けてもいいですか？",
      "kana": "まどをあけてもいいですか？",
      "zh": "可以开窗吗？",
      "en": "May I open the window?",
      "es": "¿Puedo abrir la ventana?"
     },
     {
      "ja": "疲れたので、少し休みます。",
      "kana": "つかれたので、すこしやすみます。",
      "zh": "累了，休息一下。",
      "en": "I'm tired, so I'll rest a bit.",
      "es": "Estoy cansado, así que descanso un poco."
     }
    ]
   },
   {
    "title": {
     "zh": "等、借还、开始和结束",
     "en": "Waiting, borrowing, starting and finishing",
     "es": "Esperar, pedir prestado, empezar y terminar"
    },
    "ladder": [],
    "words": [
     "拭く",
     "出る",
     "待つ",
     "呼ぶ",
     "もらう",
     "くれる",
     "借りる",
     "返す",
     "届ける",
     "受け取る",
     "選ぶ",
     "決める",
     "始める",
     "終わる",
     "続ける",
     "やめる",
     "止める",
     "助ける",
     "習う",
     "覚える"
    ],
    "lines": [
     {
      "ja": "少し待ってください。",
      "kana": "すこしまってください。",
      "zh": "请稍等一下。",
      "en": "Please wait a moment.",
      "es": "Espera un momento, por favor."
     },
     {
      "ja": "図書館で本を借りました。",
      "kana": "としょかんでほんをかりました。",
      "zh": "在图书馆借了书。",
      "en": "I borrowed a book from the library.",
      "es": "Saqué un libro de la biblioteca."
     },
     {
      "ja": "明日までに本を返してください。",
      "kana": "あしたまでにほんをかえしてください。",
      "zh": "请明天之前把书还回来。",
      "en": "Please return the book by tomorrow.",
      "es": "Devuelve el libro antes de mañana, por favor."
     },
     {
      "ja": "授業は四時に終わります。",
      "kana": "じゅぎょうはよじにおわります。",
      "zh": "课四点结束。",
      "en": "Class ends at four.",
      "es": "La clase termina a las cuatro."
     },
     {
      "ja": "たばこをやめました。",
      "kana": "たばこをやめました。",
      "zh": "戒烟了。",
      "en": "I quit smoking.",
      "es": "Dejé de fumar."
     },
     {
      "ja": "新しい単語をなかなか覚えられません。",
      "kana": "あたらしいたんごをなかなかおぼえられません。",
      "zh": "新单词怎么也记不住。",
      "en": "I just can't remember new words.",
      "es": "Me cuesta mucho memorizar palabras nuevas."
     }
    ]
   },
   {
    "title": {
     "zh": "找、查和准备",
     "en": "Looking for, looking up and getting ready",
     "es": "Buscar, consultar y preparar"
    },
    "ladder": [],
    "words": [
     "探す",
     "見つける",
     "調べる",
     "試す",
     "比べる",
     "数える",
     "並ぶ",
     "並べる",
     "片付ける",
     "洗濯する",
     "料理する",
     "買い物する",
     "散歩する",
     "運動する",
     "練習する",
     "仕事する",
     "連絡する",
     "予約する",
     "注文する",
     "準備する"
    ],
    "lines": [
     {
      "ja": "鍵を探していますが、見つかりません。",
      "kana": "かぎをさがしていますが、みつかりません。",
      "zh": "在找钥匙，可是找不到。",
      "en": "I'm looking for my key, but I can't find it.",
      "es": "Estoy buscando la llave, pero no la encuentro."
     },
     {
      "ja": "わからない言葉をネットで調べました。",
      "kana": "わからないことばをネットでしらべました。",
      "zh": "在网上查了不懂的词。",
      "en": "I looked up the words I didn't know online.",
      "es": "Busqué en internet las palabras que no sabía."
     },
     {
      "ja": "人気の店なので、たくさんの人が並んでいます。",
      "kana": "にんきのみせなので、たくさんのひとがならんでいます。",
      "zh": "是热门店，很多人在排队。",
      "en": "It's a popular shop, so lots of people are queuing.",
      "es": "Es una tienda popular y hay mucha gente haciendo cola."
     },
     {
      "ja": "部屋を片付けてください。",
      "kana": "へやをかたづけてください。",
      "zh": "请把房间收拾一下。",
      "en": "Please tidy your room.",
      "es": "Ordena tu habitación, por favor."
     },
     {
      "ja": "毎日ピアノを練習しています。",
      "kana": "まいにちピアノをれんしゅうしています。",
      "zh": "每天练钢琴。",
      "en": "I practise the piano every day.",
      "es": "Practico el piano todos los días."
     },
     {
      "ja": "旅行の準備はできましたか？",
      "kana": "りょこうのじゅんびはできましたか？",
      "zh": "旅行准备好了吗？",
      "en": "Are you ready for the trip?",
      "es": "¿Tienes listo el viaje?"
     }
    ]
   },
   {
    "title": {
     "zh": "介绍、参加和出发",
     "en": "Introducing, joining and setting off",
     "es": "Presentar, participar y salir"
    },
    "ladder": [],
    "words": [
     "用意する",
     "確認する",
     "説明する",
     "質問する",
     "相談する",
     "紹介する",
     "案内する",
     "招待する",
     "利用する",
     "参加する",
     "出席する",
     "出発する",
     "到着する",
     "結婚する",
     "卒業する",
     "入学する",
     "旅行する",
     "見物する",
     "食事する",
     "心配する",
     "安心する"
    ],
    "lines": [
     {
      "ja": "友達を紹介します。",
      "kana": "ともだちをしょうかいします。",
      "zh": "我来介绍我的朋友。",
      "en": "Let me introduce my friend.",
      "es": "Te presento a mi amigo."
     },
     {
      "ja": "町を案内しましょうか？",
      "kana": "まちをあんないしましょうか？",
      "zh": "我带你逛逛城里吧？",
      "en": "Shall I show you around town?",
      "es": "¿Te enseño la ciudad?"
     },
     {
      "ja": "明日のパーティーに参加しますか？",
      "kana": "あしたのパーティーにさんかしますか？",
      "zh": "你参加明天的聚会吗？",
      "en": "Are you coming to tomorrow's party?",
      "es": "¿Vas a ir a la fiesta de mañana?"
     },
     {
      "ja": "飛行機は八時に出発します。",
      "kana": "ひこうきははちじにしゅっぱつします。",
      "zh": "飞机八点出发。",
      "en": "The plane leaves at eight.",
      "es": "El avión sale a las ocho."
     },
     {
      "ja": "来年の三月に大学を卒業します。",
      "kana": "らいねんのさんがつにだいがくをそつぎょうします。",
      "zh": "明年三月大学毕业。",
      "en": "I graduate from university next March.",
      "es": "Me gradúo en marzo del año que viene."
     },
     {
      "ja": "心配しないでください。",
      "kana": "しんぱいしないでください。",
      "zh": "请别担心。",
      "en": "Please don't worry.",
      "es": "No te preocupes."
     }
    ]
   },
   {
    "title": {
     "zh": "打招呼、拍照和扔东西",
     "en": "Greeting, taking photos and throwing away",
     "es": "Saludar, hacer fotos y tirar cosas"
    },
    "ladder": [],
    "words": [
     "失礼する",
     "挨拶する",
     "返事する",
     "注意する",
     "世話する",
     "修理する",
     "用事",
     "撮る",
     "歌う",
     "踊る",
     "弾く",
     "描く",
     "噛む",
     "触る",
     "抱く",
     "捨てる",
     "拾う",
     "包む",
     "結ぶ",
     "飾る"
    ],
    "lines": [
     {
      "ja": "毎朝、近所の人に挨拶します。",
      "kana": "まいあさ、きんじょのひとにあいさつします。",
      "zh": "每天早上和邻居打招呼。",
      "en": "I greet my neighbours every morning.",
      "es": "Todas las mañanas saludo a los vecinos."
     },
     {
      "ja": "犬の世話をしています。",
      "kana": "いぬのせわをしています。",
      "zh": "我在照顾狗。",
      "en": "I'm looking after the dog.",
      "es": "Estoy cuidando al perro."
     },
     {
      "ja": "写真を撮ってもいいですか？",
      "kana": "しゃしんをとってもいいですか？",
      "zh": "可以拍照吗？",
      "en": "May I take a photo?",
      "es": "¿Puedo hacer una foto?"
     },
     {
      "ja": "カラオケで歌を歌いました。",
      "kana": "カラオケでうたをうたいました。",
      "zh": "在卡拉 OK 唱了歌。",
      "en": "I sang songs at karaoke.",
      "es": "Canté canciones en el karaoke."
     },
     {
      "ja": "ごみはここに捨ててください。",
      "kana": "ごみはここにすててください。",
      "zh": "垃圾请扔在这里。",
      "en": "Please throw your rubbish away here.",
      "es": "Tire la basura aquí, por favor."
     },
     {
      "ja": "プレゼントをきれいな紙で包みました。",
      "kana": "プレゼントをきれいなかみでつつみました。",
      "zh": "用漂亮的纸包了礼物。",
      "en": "I wrapped the present in nice paper.",
      "es": "Envolví el regalo con un papel bonito."
     }
    ]
   },
   {
    "title": {
     "zh": "做饭和出行动作",
     "en": "Cooking and getting around",
     "es": "Cocinar y desplazarse"
    },
    "ladder": [],
    "words": [
     "育てる",
     "植える",
     "焼く",
     "煮る",
     "沸かす",
     "冷やす",
     "温める",
     "混ぜる",
     "戻る",
     "着く",
     "通る",
     "渡る",
     "曲がる",
     "進む",
     "止まる",
     "泊まる",
     "乗る",
     "降りる",
     "乗り換える",
     "登る"
    ],
    "lines": [
     {
      "ja": "母は庭で花を育てています。",
      "kana": "はははにわではなをそだてています。",
      "zh": "妈妈在院子里养花。",
      "en": "My mother grows flowers in the garden.",
      "es": "Mi madre cultiva flores en el jardín."
     },
     {
      "ja": "魚を焼いて、野菜を煮ます。",
      "kana": "さかなをやいて、やさいをにます。",
      "zh": "烤鱼，炖蔬菜。",
      "en": "I grill the fish and simmer the vegetables.",
      "es": "Aso el pescado y cuezo la verdura."
     },
     {
      "ja": "お湯を沸かしてください。",
      "kana": "おゆをわかしてください。",
      "zh": "请烧点开水。",
      "en": "Please boil some water.",
      "es": "Hierve agua, por favor."
     },
     {
      "ja": "駅に着いたら、電話してください。",
      "kana": "えきについたら、でんわしてください。",
      "zh": "到车站了请给我打电话。",
      "en": "Call me when you get to the station.",
      "es": "Llámame cuando llegues a la estación."
     },
     {
      "ja": "橋を渡って、右に曲がります。",
      "kana": "はしをわたって、みぎにまがります。",
      "zh": "过桥后右转。",
      "en": "Cross the bridge and turn right.",
      "es": "Cruza el puente y gira a la derecha."
     },
     {
      "ja": "次の駅で降ります。",
      "kana": "つぎのえきでおります。",
      "zh": "在下一站下车。",
      "en": "I get off at the next station.",
      "es": "Me bajo en la próxima estación."
     }
    ]
   },
   {
    "title": {
     "zh": "上下、摔倒和接送",
     "en": "Up and down, falling, meeting and seeing off",
     "es": "Subir y bajar, caerse, recibir y despedir"
    },
    "ladder": [],
    "words": [
     "上がる",
     "下がる",
     "上げる",
     "下げる",
     "飛ぶ",
     "落ちる",
     "落とす",
     "倒れる",
     "転ぶ",
     "滑る",
     "逃げる",
     "追う",
     "迷う",
     "寄る",
     "通う",
     "出かける",
     "迎える",
     "見送る",
     "連れる",
     "運ぶ"
    ],
    "lines": [
     {
      "ja": "階段を上がって、二階に行きます。",
      "kana": "かいだんをあがって、にかいにいきます。",
      "zh": "上楼梯去二楼。",
      "en": "I go up the stairs to the next floor.",
      "es": "Subo las escaleras al piso de arriba."
     },
     {
      "ja": "熱が下がりました。",
      "kana": "ねつがさがりました。",
      "zh": "退烧了。",
      "en": "My fever has gone down.",
      "es": "Me ha bajado la fiebre."
     },
     {
      "ja": "雪の道で転びました。",
      "kana": "ゆきのみちでころびました。",
      "zh": "在雪地上摔倒了。",
      "en": "I fell over on the snowy road.",
      "es": "Me caí en la calle nevada."
     },
     {
      "ja": "帰りにスーパーに寄ります。",
      "kana": "かえりにスーパーによります。",
      "zh": "回家路上顺便去超市。",
      "en": "I'll stop by the supermarket on the way home.",
      "es": "A la vuelta paso por el súper."
     },
     {
      "ja": "空港まで友達を迎えに行きます。",
      "kana": "くうこうまでともだちをむかえにいきます。",
      "zh": "去机场接朋友。",
      "en": "I'm going to the airport to pick up a friend.",
      "es": "Voy al aeropuerto a recoger a un amigo."
     },
     {
      "ja": "この荷物を運んでください。",
      "kana": "このにもつをはこんでください。",
      "zh": "请把这个行李搬过去。",
      "en": "Please carry this luggage.",
      "es": "Lleve este equipaje, por favor."
     }
    ]
   },
   {
    "title": {
     "zh": "移动、变化和增减",
     "en": "Moving, changing, increasing and decreasing",
     "es": "Moverse, cambiar, aumentar y disminuir"
    },
    "ladder": [],
    "words": [
     "動く",
     "動かす",
     "回る",
     "回す",
     "移る",
     "引っ越す",
     "離れる",
     "近づく",
     "集まる",
     "集める",
     "別れる",
     "変わる",
     "変える",
     "代わる",
     "増える",
     "増やす",
     "減る",
     "減らす",
     "始まる",
     "続く"
    ],
    "lines": [
     {
      "ja": "来月、大阪に引っ越します。",
      "kana": "らいげつ、おおさかにひっこします。",
      "zh": "下个月搬到大阪。",
      "en": "I'm moving to Osaka next month.",
      "es": "El mes que viene me mudo a Osaka."
     },
     {
      "ja": "駅の前に人が集まっています。",
      "kana": "えきのまえにひとがあつまっています。",
      "zh": "车站前聚集了很多人。",
      "en": "People are gathering in front of the station.",
      "es": "Hay gente reunida delante de la estación."
     },
     {
      "ja": "子どものとき、切手を集めていました。",
      "kana": "こどものとき、きってをあつめていました。",
      "zh": "小时候集过邮票。",
      "en": "I collected stamps as a child.",
      "es": "De pequeño coleccionaba sellos."
     },
     {
      "ja": "町はずいぶん変わりました。",
      "kana": "まちはずいぶんかわりました。",
      "zh": "城里变化很大。",
      "en": "The town has changed a lot.",
      "es": "La ciudad ha cambiado mucho."
     },
     {
      "ja": "外国人の観光客が増えています。",
      "kana": "がいこくじんのかんこうきゃくがふえています。",
      "zh": "外国游客在增加。",
      "en": "The number of foreign tourists is increasing.",
      "es": "Están aumentando los turistas extranjeros."
     },
     {
      "ja": "夏休みが始まりました。",
      "kana": "なつやすみがはじまりました。",
      "zh": "暑假开始了。",
      "en": "The summer holidays have begun.",
      "es": "Han empezado las vacaciones de verano."
     }
    ]
   },
   {
    "title": {
     "zh": "剩下、出生、发生和弄坏",
     "en": "Leftovers, being born, happening and breaking",
     "es": "Sobrar, nacer, ocurrir y romper"
    },
    "ladder": [],
    "words": [
     "残る",
     "残す",
     "無くなる",
     "無くす",
     "消える",
     "現れる",
     "生まれる",
     "死ぬ",
     "亡くなる",
     "生きる",
     "育つ",
     "起こる",
     "起こす",
     "閉じる",
     "付く",
     "壊れる",
     "壊す",
     "割れる",
     "割る",
     "折れる",
     "折る"
    ],
    "lines": [
     {
      "ja": "ご飯が少し残りました。",
      "kana": "ごはんがすこしのこりました。",
      "zh": "饭剩了一点。",
      "en": "There's a little rice left over.",
      "es": "Ha sobrado un poco de arroz."
     },
     {
      "ja": "パスポートを無くしてしまいました。",
      "kana": "パスポートをなくしてしまいました。",
      "zh": "我把护照弄丢了。",
      "en": "I've lost my passport.",
      "es": "He perdido el pasaporte."
     },
     {
      "ja": "私は大阪で生まれました。",
      "kana": "わたしはおおさかでうまれました。",
      "zh": "我出生在大阪。",
      "en": "I was born in Osaka.",
      "es": "Nací en Osaka."
     },
     {
      "ja": "昨日、駅で事故が起こりました。",
      "kana": "きのう、えきでじこがおこりました。",
      "zh": "昨天车站发生了事故。",
      "en": "There was an accident at the station yesterday.",
      "es": "Ayer hubo un accidente en la estación."
     },
     {
      "ja": "明日は六時に起こしてください。",
      "kana": "あしたはろくじにおこしてください。",
      "zh": "明天请六点叫醒我。",
      "en": "Please wake me at six tomorrow.",
      "es": "Despiértame a las seis mañana, por favor."
     },
     {
      "ja": "コップを落として、割ってしまいました。",
      "kana": "コップをおとして、わってしまいました。",
      "zh": "杯子掉了，摔碎了。",
      "en": "I dropped a glass and it broke.",
      "es": "Se me cayó un vaso y se rompió."
     }
    ]
   }
  ]
 },
 {
  "key": "verbs2",
  "color": "rose",
  "name": {
   "zh": "⑲ 动词（二）",
   "en": "⑲ Verbs (2)",
   "es": "⑲ Verbos (2)"
  },
  "squares": [
   {
    "title": {
     "zh": "东西的变化和天气",
     "en": "How things change and the weather",
     "es": "Cambios en las cosas y el tiempo"
    },
    "ladder": [],
    "words": [
     "破れる",
     "切れる",
     "汚れる",
     "濡れる",
     "乾く",
     "冷える",
     "温まる",
     "焼ける",
     "沸く",
     "溶ける",
     "凍る",
     "燃える",
     "曇る",
     "晴れる",
     "降る",
     "止む",
     "吹く",
     "光る",
     "鳴る",
     "揺れる"
    ],
    "lines": [
     {
      "ja": "シャツが汚れました。",
      "kana": "シャツがよごれました。",
      "zh": "衬衫脏了。",
      "en": "My shirt got dirty.",
      "es": "Se me ha manchado la camisa."
     },
     {
      "ja": "雨で服が濡れました。",
      "kana": "あめでふくがぬれました。",
      "zh": "衣服被雨淋湿了。",
      "en": "My clothes got wet in the rain.",
      "es": "Se me mojó la ropa con la lluvia."
     },
     {
      "ja": "洗濯物がもう乾きました。",
      "kana": "せんたくものがもうかわきました。",
      "zh": "洗的衣服已经干了。",
      "en": "The laundry is already dry.",
      "es": "La ropa ya está seca."
     },
     {
      "ja": "氷が溶けました。",
      "kana": "こおりがとけました。",
      "zh": "冰化了。",
      "en": "The ice has melted.",
      "es": "Se ha derretido el hielo."
     },
     {
      "ja": "雨が止みましたね。",
      "kana": "あめがやみましたね。",
      "zh": "雨停了呢。",
      "en": "The rain has stopped.",
      "es": "Ha parado de llover."
     },
     {
      "ja": "地震で家が揺れました。",
      "kana": "じしんでいえがゆれました。",
      "zh": "地震时房子摇晃了。",
      "en": "The house shook in the earthquake.",
      "es": "La casa tembló con el terremoto."
     }
    ]
   },
   {
    "title": {
     "zh": "流动、够不够和弄错",
     "en": "Flowing, having enough and getting it wrong",
     "es": "Fluir, alcanzar y equivocarse"
    },
    "ladder": [],
    "words": [
     "流れる",
     "流す",
     "浮かぶ",
     "沈む",
     "伸びる",
     "伸ばす",
     "縮む",
     "広がる",
     "広げる",
     "重なる",
     "揃う",
     "足りる",
     "余る",
     "過ぎる",
     "経つ",
     "間違える",
     "間違う",
     "合う",
     "似る",
     "違う"
    ],
    "lines": [
     {
      "ja": "この川はきれいな水が流れています。",
      "kana": "このかわはきれいなみずがながれています。",
      "zh": "这条河里流着清澈的水。",
      "en": "Clear water flows in this river.",
      "es": "Por este río corre agua limpia."
     },
     {
      "ja": "いいアイデアが浮かびました。",
      "kana": "いいアイデアがうかびました。",
      "zh": "想到了一个好主意。",
      "en": "A good idea came to me.",
      "es": "Se me ocurrió una buena idea."
     },
     {
      "ja": "髪が伸びました。",
      "kana": "かみがのびました。",
      "zh": "头发长长了。",
      "en": "My hair has grown.",
      "es": "Me ha crecido el pelo."
     },
     {
      "ja": "お金が足りません。",
      "kana": "おかねがたりません。",
      "zh": "钱不够。",
      "en": "I don't have enough money.",
      "es": "No me alcanza el dinero."
     },
     {
      "ja": "日本に来て、一年が経ちました。",
      "kana": "にほんにきて、いちねんがたちました。",
      "zh": "来日本已经一年了。",
      "en": "It's been a year since I came to Japan.",
      "es": "Ha pasado un año desde que vine a Japón."
     },
     {
      "ja": "すみません、番号を間違えました。",
      "kana": "すみません、ばんごうをまちがえました。",
      "zh": "对不起，我弄错号码了。",
      "en": "Sorry, I got the number wrong.",
      "es": "Perdone, me he equivocado de número."
     }
    ]
   },
   {
    "title": {
     "zh": "定下来、找到和修好",
     "en": "Being decided, found and fixed",
     "es": "Decidirse, encontrarse y arreglarse"
    },
    "ladder": [],
    "words": [
     "決まる",
     "見つかる",
     "分かれる",
     "込む",
     "済む",
     "片付く",
     "直る",
     "直す",
     "治る",
     "治す",
     "出来上がる",
     "届く",
     "受ける",
     "当たる",
     "ぶつかる",
     "触れる",
     "要る",
     "思う",
     "考える",
     "知る"
    ],
    "lines": [
     {
      "ja": "旅行の日にちが決まりました。",
      "kana": "りょこうのひにちがきまりました。",
      "zh": "旅行的日子定下来了。",
      "en": "The date for the trip has been decided.",
      "es": "Ya está decidida la fecha del viaje."
     },
     {
      "ja": "なくした鍵が見つかりました。",
      "kana": "なくしたかぎがみつかりました。",
      "zh": "丢的钥匙找到了。",
      "en": "I found the key I lost.",
      "es": "Ha aparecido la llave que perdí."
     },
     {
      "ja": "朝の電車はとても込んでいます。",
      "kana": "あさのでんしゃはとてもこんでいます。",
      "zh": "早上的电车很挤。",
      "en": "Morning trains are very crowded.",
      "es": "Los trenes de la mañana van muy llenos."
     },
     {
      "ja": "自転車を直してもらいました。",
      "kana": "じてんしゃをなおしてもらいました。",
      "zh": "请人把自行车修好了。",
      "en": "I had my bike fixed.",
      "es": "Me arreglaron la bici."
     },
     {
      "ja": "風邪が治りました。",
      "kana": "かぜがなおりました。",
      "zh": "感冒好了。",
      "en": "My cold is better.",
      "es": "Se me ha curado el resfriado."
     },
     {
      "ja": "パスポートは要りますか？",
      "kana": "パスポートはいりますか？",
      "zh": "需要护照吗？",
      "en": "Do I need my passport?",
      "es": "¿Hace falta el pasaporte?"
     }
    ]
   },
   {
    "title": {
     "zh": "懂、想起、赞成和经历",
     "en": "Understanding, remembering, agreeing and experiencing",
     "es": "Entender, recordar, estar de acuerdo y vivir"
    },
    "ladder": [],
    "words": [
     "分かる",
     "信じる",
     "疑う",
     "思い出す",
     "気づく",
     "気をつける",
     "願う",
     "望む",
     "祈る",
     "期待する",
     "想像する",
     "理解する",
     "判断する",
     "反対する",
     "賛成する",
     "比較する",
     "経験する",
     "成功する",
     "失敗する",
     "努力する"
    ],
    "lines": [
     {
      "ja": "日本語が少し分かります。",
      "kana": "にほんごがすこしわかります。",
      "zh": "我懂一点日语。",
      "en": "I understand a little Japanese.",
      "es": "Entiendo un poco de japonés."
     },
     {
      "ja": "あの人の名前が思い出せません。",
      "kana": "あのひとのなまえがおもいだせません。",
      "zh": "想不起那个人的名字。",
      "en": "I can't remember that person's name.",
      "es": "No me acuerdo de cómo se llama esa persona."
     },
     {
      "ja": "車に気をつけてください。",
      "kana": "くるまにきをつけてください。",
      "zh": "请小心车。",
      "en": "Watch out for cars.",
      "es": "Cuidado con los coches."
     },
     {
      "ja": "私はその意見に賛成です。",
      "kana": "わたしはそのいけんにさんせいです。",
      "zh": "我赞成那个意见。",
      "en": "I agree with that opinion.",
      "es": "Estoy de acuerdo con esa opinión."
     },
     {
      "ja": "日本でいろいろな経験をしました。",
      "kana": "にほんでいろいろなけいけんをしました。",
      "zh": "在日本有了各种经历。",
      "en": "I've had many experiences in Japan.",
      "es": "En Japón he vivido muchas experiencias."
     },
     {
      "ja": "試験に失敗しましたが、また努力します。",
      "kana": "しけんにしっぱいしましたが、またどりょくします。",
      "zh": "考试没考好，但我会再努力。",
      "en": "I failed the exam, but I'll keep trying.",
      "es": "Suspendí el examen, pero seguiré esforzándome."
     }
    ]
   },
   {
    "title": {
     "zh": "加油、回答、拜托和约定",
     "en": "Trying hard, answering, asking and promising",
     "es": "Esforzarse, responder, pedir y prometer"
    },
    "ladder": [],
    "words": [
     "頑張る",
     "挑戦する",
     "諦める",
     "伝える",
     "答える",
     "尋ねる",
     "訪ねる",
     "頼む",
     "断る",
     "謝る",
     "許す",
     "褒める",
     "叱る",
     "誘う",
     "勧める",
     "知らせる",
     "約束する",
     "守る",
     "破る",
     "騙す"
    ],
    "lines": [
     {
      "ja": "最後まで頑張ります。",
      "kana": "さいごまでがんばります。",
      "zh": "我会坚持到最后。",
      "en": "I'll keep going to the end.",
      "es": "Me esforzaré hasta el final."
     },
     {
      "ja": "先生の質問に答えてください。",
      "kana": "せんせいのしつもんにこたえてください。",
      "zh": "请回答老师的问题。",
      "en": "Please answer the teacher's question.",
      "es": "Responde a la pregunta del profesor."
     },
     {
      "ja": "友達に手伝いを頼みました。",
      "kana": "ともだちにてつだいをたのみました。",
      "zh": "请朋友帮忙了。",
      "en": "I asked a friend to help.",
      "es": "Le pedí ayuda a un amigo."
     },
     {
      "ja": "彼に謝りたいです。",
      "kana": "かれにあやまりたいです。",
      "zh": "我想向他道歉。",
      "en": "I want to apologise to him.",
      "es": "Quiero pedirle perdón."
     },
     {
      "ja": "友達を映画に誘いました。",
      "kana": "ともだちをえいがにさそいました。",
      "zh": "约了朋友去看电影。",
      "en": "I invited a friend to a film.",
      "es": "Invité a un amigo al cine."
     },
     {
      "ja": "約束を守ってください。",
      "kana": "やくそくをまもってください。",
      "zh": "请遵守约定。",
      "en": "Please keep your promise.",
      "es": "Cumple tu promesa, por favor."
     }
    ]
   },
   {
    "title": {
     "zh": "商量、翻译和交往",
     "en": "Discussing, translating and relationships",
     "es": "Hablar, traducir y relacionarse"
    },
    "ladder": [],
    "words": [
     "話し合う",
     "しゃべる",
     "叫ぶ",
     "黙る",
     "通じる",
     "訳す",
     "翻訳する",
     "通訳する",
     "発音する",
     "表す",
     "示す",
     "指す",
     "呼びかける",
     "付き合う",
     "仲良くする",
     "喧嘩する",
     "いじめる",
     "笑わせる",
     "驚かす",
     "感謝する"
    ],
    "lines": [
     {
      "ja": "みんなで話し合って決めましょう。",
      "kana": "みんなではなしあってきめましょう。",
      "zh": "大家商量着决定吧。",
      "en": "Let's talk it over and decide together.",
      "es": "Hablémoslo entre todos y decidamos."
     },
     {
      "ja": "英語が通じなくて、困りました。",
      "kana": "えいごがつうじなくて、こまりました。",
      "zh": "英语不通，很为难。",
      "en": "People didn't understand my English, so I was stuck.",
      "es": "No me entendían en inglés y no sabía qué hacer."
     },
     {
      "ja": "この文を日本語に訳してください。",
      "kana": "このぶんをにほんごにやくしてください。",
      "zh": "请把这句话翻译成日语。",
      "en": "Please translate this sentence into Japanese.",
      "es": "Traduce esta frase al japonés, por favor."
     },
     {
      "ja": "地図で駅を指してください。",
      "kana": "ちずでえきをさしてください。",
      "zh": "请在地图上指出车站。",
      "en": "Please point to the station on the map.",
      "es": "Señala la estación en el mapa, por favor."
     },
     {
      "ja": "二人は三年付き合っています。",
      "kana": "ふたりはさんねんつきあっています。",
      "zh": "两人交往三年了。",
      "en": "The two of them have been going out for three years.",
      "es": "Llevan tres años saliendo."
     },
     {
      "ja": "手伝ってくれて、感謝しています。",
      "kana": "てつだってくれて、かんしゃしています。",
      "zh": "谢谢你帮忙。",
      "en": "I'm grateful for your help.",
      "es": "Te agradezco la ayuda."
     }
    ]
   },
   {
    "title": {
     "zh": "尊敬、输赢、计划和解决",
     "en": "Respect, winning, plans and solutions",
     "es": "Respeto, ganar, planes y soluciones"
    },
    "ladder": [],
    "words": [
     "尊敬する",
     "遠慮する",
     "応援する",
     "協力する",
     "競争する",
     "勝つ",
     "負ける",
     "戦う",
     "選択する",
     "決定する",
     "計画する",
     "予想する",
     "予定する",
     "希望する",
     "目指す",
     "進める",
     "中止する",
     "変更する",
     "完成する",
     "実行する",
     "解決する"
    ],
    "lines": [
     {
      "ja": "私は父を尊敬しています。",
      "kana": "わたしはちちをそんけいしています。",
      "zh": "我尊敬我爸爸。",
      "en": "I respect my father.",
      "es": "Admiro a mi padre."
     },
     {
      "ja": "遠慮しないで、たくさん食べてください。",
      "kana": "えんりょしないで、たくさんたべてください。",
      "zh": "别客气，多吃点。",
      "en": "Don't be shy — eat as much as you like.",
      "es": "No te cortes, come mucho."
     },
     {
      "ja": "昨日の試合はうちのチームが勝ちました。",
      "kana": "きのうのしあいはうちのチームがかちました。",
      "zh": "昨天的比赛我们队赢了。",
      "en": "Our team won yesterday's match.",
      "es": "Ayer ganó nuestro equipo."
     },
     {
      "ja": "夏休みに旅行を計画しています。",
      "kana": "なつやすみにりょこうをけいかくしています。",
      "zh": "在计划暑假旅行。",
      "en": "I'm planning a trip for the summer holidays.",
      "es": "Estoy planeando un viaje para las vacaciones."
     },
     {
      "ja": "雨で試合が中止になりました。",
      "kana": "あめでしあいがちゅうしになりました。",
      "zh": "因为下雨，比赛取消了。",
      "en": "The match was cancelled because of rain.",
      "es": "Se suspendió el partido por la lluvia."
     },
     {
      "ja": "問題はもう解決しました。",
      "kana": "もんだいはもうかいけつしました。",
      "zh": "问题已经解决了。",
      "en": "The problem has already been solved.",
      "es": "El problema ya está resuelto."
     }
    ]
   },
   {
    "title": {
     "zh": "发表、研究和满意",
     "en": "Presenting, research and satisfaction",
     "es": "Presentar, investigar y estar satisfecho"
    },
    "ladder": [],
    "words": [
     "発見する",
     "発表する",
     "研究する",
     "調査する",
     "検討する",
     "提案する",
     "報告する",
     "許可する",
     "禁止する",
     "命令する",
     "指示する",
     "依頼する",
     "要求する",
     "主張する",
     "議論する",
     "会話する",
     "表現する",
     "意味する",
     "感動する",
     "満足する"
    ],
    "lines": [
     {
      "ja": "明日、会議で発表します。",
      "kana": "あした、かいぎではっぴょうします。",
      "zh": "明天在会上发表。",
      "en": "I'm presenting at the meeting tomorrow.",
      "es": "Mañana presento en la reunión."
     },
     {
      "ja": "大学で日本の文化を研究しています。",
      "kana": "だいがくでにほんのぶんかをけんきゅうしています。",
      "zh": "在大学研究日本文化。",
      "en": "I research Japanese culture at university.",
      "es": "Investigo la cultura japonesa en la universidad."
     },
     {
      "ja": "結果を上司に報告しました。",
      "kana": "けっかをじょうしにほうこくしました。",
      "zh": "把结果汇报给了上司。",
      "en": "I reported the results to my boss.",
      "es": "Informé a mi jefe de los resultados."
     },
     {
      "ja": "この言葉はどういう意味ですか？",
      "kana": "このことばはどういういみですか？",
      "zh": "这个词是什么意思？",
      "en": "What does this word mean?",
      "es": "¿Qué significa esta palabra?"
     },
     {
      "ja": "日本語で会話するのは楽しいです。",
      "kana": "にほんごでかいわするのはたのしいです。",
      "zh": "用日语对话很开心。",
      "en": "Talking in Japanese is fun.",
      "es": "Es divertido conversar en japonés."
     },
     {
      "ja": "この結果に満足しています。",
      "kana": "このけっかにまんぞくしています。",
      "zh": "我对这个结果很满意。",
      "en": "I'm satisfied with this result.",
      "es": "Estoy satisfecho con este resultado."
     }
    ]
   },
   {
    "title": {
     "zh": "后悔、生活、享受和有用",
     "en": "Regret, living, enjoying and being useful",
     "es": "Arrepentirse, vivir, disfrutar y ser útil"
    },
    "ladder": [],
    "words": [
     "後悔する",
     "反省する",
     "迷惑する",
     "苦労する",
     "成長する",
     "生活する",
     "暮らす",
     "過ごす",
     "楽しむ",
     "味わう",
     "感心する",
     "注目する",
     "集中する",
     "確かめる",
     "認める",
     "受け入れる",
     "任せる",
     "役に立つ",
     "気を使う",
     "やる"
    ],
    "lines": [
     {
      "ja": "もっと勉強すればよかったと後悔しています。",
      "kana": "もっとべんきょうすればよかったとこうかいしています。",
      "zh": "后悔要是多学一点就好了。",
      "en": "I regret not studying more.",
      "es": "Me arrepiento de no haber estudiado más."
     },
     {
      "ja": "日本で一人で暮らしています。",
      "kana": "にほんでひとりでくらしています。",
      "zh": "我一个人在日本生活。",
      "en": "I live on my own in Japan.",
      "es": "Vivo solo en Japón."
     },
     {
      "ja": "週末は家族と過ごします。",
      "kana": "しゅうまつはかぞくとすごします。",
      "zh": "周末和家人一起过。",
      "en": "I spend weekends with my family.",
      "es": "Los fines de semana los paso con mi familia."
     },
     {
      "ja": "日本の旅行を楽しんでください。",
      "kana": "にほんのりょこうをたのしんでください。",
      "zh": "请好好享受日本之旅。",
      "en": "Enjoy your trip to Japan.",
      "es": "Disfruta del viaje por Japón."
     },
     {
      "ja": "勉強に集中できません。",
      "kana": "べんきょうにしゅうちゅうできません。",
      "zh": "没法集中精力学习。",
      "en": "I can't concentrate on studying.",
      "es": "No consigo concentrarme en el estudio."
     },
     {
      "ja": "この辞書はとても役に立ちます。",
      "kana": "このじしょはとてもやくにたちます。",
      "zh": "这本词典很有用。",
      "en": "This dictionary is very useful.",
      "es": "Este diccionario es muy útil."
     }
    ]
   }
  ]
 },
 {
  "key": "adj",
  "color": "amber",
  "name": {
   "zh": "⑳ 形容词和副词",
   "en": "⑳ Adjectives and adverbs",
   "es": "⑳ Adjetivos y adverbios"
  },
  "squares": [
   {
    "title": {
     "zh": "味道、温度和感觉",
     "en": "Taste, temperature and impressions",
     "es": "Sabor, temperatura e impresiones"
    },
    "ladder": [],
    "words": [
     "良い",
     "悪い",
     "低い",
     "太い",
     "細い",
     "厚い",
     "薄い",
     "重い",
     "軽い",
     "速い",
     "熱い",
     "冷たい",
     "暖かい",
     "涼しい",
     "明るい",
     "暗い",
     "うるさい",
     "静か",
     "賑やか",
     "綺麗",
     "汚い",
     "美しい",
     "可愛い",
     "かっこいい",
     "素敵",
     "まずい",
     "甘い",
     "辛い",
     "苦い",
     "酸っぱい"
    ],
    "lines": [
     {
      "ja": "このかばんは軽くて便利です。",
      "kana": "このかばんはかるくてべんりです。",
      "zh": "这个包又轻又方便。",
      "en": "This bag is light and handy.",
      "es": "Este bolso es ligero y práctico."
     },
     {
      "ja": "冷たい水をください。",
      "kana": "つめたいみずをください。",
      "zh": "请给我冷水。",
      "en": "Cold water, please.",
      "es": "Agua fría, por favor."
     },
     {
      "ja": "今日は暖かくて、気持ちがいいです。",
      "kana": "きょうはあたたかくて、きもちがいいです。",
      "zh": "今天很暖和，很舒服。",
      "en": "It's warm and pleasant today.",
      "es": "Hoy hace un tiempo templado y agradable."
     },
     {
      "ja": "この部屋は明るくて静かです。",
      "kana": "このへやはあかるくてしずかです。",
      "zh": "这个房间又亮又安静。",
      "en": "This room is bright and quiet.",
      "es": "Esta habitación es luminosa y tranquila."
     },
     {
      "ja": "夜の東京はとても賑やかです。",
      "kana": "よるのとうきょうはとてもにぎやかです。",
      "zh": "晚上的东京很热闹。",
      "en": "Tokyo is very lively at night.",
      "es": "Tokio es muy animado de noche."
     },
     {
      "ja": "このケーキは甘すぎます。",
      "kana": "このケーキはあますぎます。",
      "zh": "这个蛋糕太甜了。",
      "en": "This cake is too sweet.",
      "es": "Este pastel es demasiado dulce."
     }
    ]
   },
   {
    "title": {
     "zh": "简单、方便、危险和特别",
     "en": "Easy, convenient, dangerous and special",
     "es": "Fácil, práctico, peligroso y especial"
    },
    "ladder": [],
    "words": [
     "しょっぱい",
     "濃い",
     "硬い",
     "柔らかい",
     "丸い",
     "四角い",
     "深い",
     "浅い",
     "易しい",
     "優しい",
     "簡単",
     "複雑",
     "便利",
     "不便",
     "暇",
     "大変",
     "楽",
     "大切",
     "大事",
     "重要",
     "危ない",
     "危険",
     "安全",
     "丈夫",
     "大丈夫",
     "正しい",
     "変",
     "おかしい",
     "普通",
     "特別"
    ],
    "lines": [
     {
      "ja": "このスープは少ししょっぱいです。",
      "kana": "このスープはすこししょっぱいです。",
      "zh": "这个汤有点咸。",
      "en": "This soup is a little salty.",
      "es": "Esta sopa está un poco salada."
     },
     {
      "ja": "この問題は易しいです。",
      "kana": "このもんだいはやさしいです。",
      "zh": "这道题很简单。",
      "en": "This question is easy.",
      "es": "Esta pregunta es fácil."
     },
     {
      "ja": "駅から近くて便利です。",
      "kana": "えきからちかくてべんりです。",
      "zh": "离车站近，很方便。",
      "en": "It's close to the station and convenient.",
      "es": "Está cerca de la estación y es práctico."
     },
     {
      "ja": "仕事は大変ですが、楽しいです。",
      "kana": "しごとはたいへんですが、たのしいです。",
      "zh": "工作很辛苦，但很开心。",
      "en": "Work is hard, but fun.",
      "es": "El trabajo es duro, pero divertido."
     },
     {
      "ja": "夜、一人で歩くのは危ないです。",
      "kana": "よる、ひとりであるくのはあぶないです。",
      "zh": "晚上一个人走路很危险。",
      "en": "It's dangerous to walk alone at night.",
      "es": "Es peligroso caminar solo de noche."
     },
     {
      "ja": "今日は特別な日です。",
      "kana": "きょうはとくべつなひです。",
      "zh": "今天是特别的日子。",
      "en": "Today is a special day.",
      "es": "Hoy es un día especial."
     }
    ]
   },
   {
    "title": {
     "zh": "性格、擅长和少见",
     "en": "Personality, skills and rare things",
     "es": "Carácter, habilidades y cosas raras"
    },
    "ladder": [],
    "words": [
     "有名",
     "人気",
     "親切",
     "丁寧",
     "真面目",
     "正直",
     "上手",
     "下手",
     "得意",
     "苦手",
     "立派",
     "偉い",
     "賢い",
     "厳しい",
     "詳しい",
     "珍しい",
     "素晴らしい",
     "ひどい",
     "すごい",
     "すばやい",
     "眩しい",
     "懐かしい",
     "羨ましい",
     "うまい",
     "足りない",
     "少しずつ",
     "無理",
     "駄目",
     "色々",
     "様々"
    ],
    "lines": [
     {
      "ja": "店員さんはとても親切でした。",
      "kana": "てんいんさんはとてもしんせつでした。",
      "zh": "店员很亲切。",
      "en": "The shop assistant was very kind.",
      "es": "El dependiente fue muy amable."
     },
     {
      "ja": "日本語が上手ですね。",
      "kana": "にほんごがじょうずですね。",
      "zh": "你日语说得真好。",
      "en": "Your Japanese is very good.",
      "es": "Hablas muy bien japonés."
     },
     {
      "ja": "私は料理が得意です。",
      "kana": "わたしはりょうりがとくいです。",
      "zh": "我擅长做菜。",
      "en": "I'm good at cooking.",
      "es": "Se me da bien cocinar."
     },
     {
      "ja": "この地方の料理は珍しいです。",
      "kana": "このちほうのりょうりはめずらしいです。",
      "zh": "这个地方的菜很少见。",
      "en": "The food of this region is unusual.",
      "es": "La comida de esta región es poco común."
     },
     {
      "ja": "昔の写真を見て、懐かしくなりました。",
      "kana": "むかしのしゃしんをみて、なつかしくなりました。",
      "zh": "看了以前的照片，很怀念。",
      "en": "Looking at old photos made me nostalgic.",
      "es": "Al ver fotos antiguas me entró nostalgia."
     },
     {
      "ja": "無理しないでください。",
      "kana": "むりしないでください。",
      "zh": "请别勉强自己。",
      "en": "Don't push yourself too hard.",
      "es": "No te esfuerces demasiado."
     }
    ]
   },
   {
    "title": {
     "zh": "足够、最好、干净和麻烦",
     "en": "Enough, the best, clean and troublesome",
     "es": "Suficiente, lo mejor, limpio y molesto"
    },
    "ladder": [],
    "words": [
     "自由",
     "十分",
     "完全",
     "確か",
     "本当に",
     "同様",
     "逆",
     "反対",
     "最高",
     "最低",
     "最新",
     "最大",
     "新鮮",
     "清潔",
     "快適",
     "豊か",
     "貧しい",
     "幸運",
     "不思議",
     "失礼",
     "迷惑",
     "面倒",
     "邪魔",
     "素直",
     "熱心",
     "穏やか",
     "派手",
     "地味",
     "おしゃれ",
     "盛ん"
    ],
    "lines": [
     {
      "ja": "時間は十分あります。",
      "kana": "じかんはじゅうぶんあります。",
      "zh": "时间很充足。",
      "en": "There's plenty of time.",
      "es": "Hay tiempo de sobra."
     },
     {
      "ja": "今日の天気は最高です。",
      "kana": "きょうのてんきはさいこうです。",
      "zh": "今天天气好极了。",
      "en": "The weather today is perfect.",
      "es": "Hoy hace un tiempo estupendo."
     },
     {
      "ja": "新鮮な魚が食べたいです。",
      "kana": "しんせんなさかながたべたいです。",
      "zh": "我想吃新鲜的鱼。",
      "en": "I want to eat fresh fish.",
      "es": "Quiero comer pescado fresco."
     },
     {
      "ja": "このホテルは清潔で快適です。",
      "kana": "このホテルはせいけつでかいてきです。",
      "zh": "这家酒店干净舒适。",
      "en": "This hotel is clean and comfortable.",
      "es": "Este hotel es limpio y cómodo."
     },
     {
      "ja": "迷惑をかけて、すみません。",
      "kana": "めいわくをかけて、すみません。",
      "zh": "给您添麻烦了，对不起。",
      "en": "Sorry for the trouble.",
      "es": "Perdón por las molestias."
     },
     {
      "ja": "彼女はいつもおしゃれです。",
      "kana": "かのじょはいつもおしゃれです。",
      "zh": "她总是很时髦。",
      "en": "She's always stylish.",
      "es": "Ella siempre va muy elegante."
     }
    ]
   },
   {
    "title": {
     "zh": "急、具体、正好和程度",
     "en": "Urgent, specific, just right and degree",
     "es": "Urgente, concreto, justo y grado"
    },
    "ladder": [],
    "words": [
     "急",
     "単純",
     "具体的",
     "基本的",
     "一般的",
     "積極的",
     "国際的",
     "伝統的",
     "可能",
     "不可能",
     "適当",
     "正確",
     "明らか",
     "主な",
     "大型",
     "小型",
     "空っぽ",
     "ぴったり",
     "そっくり",
     "ばらばら",
     "まっすぐ",
     "ゆっくり",
     "すごく",
     "非常に",
     "かなり",
     "結構",
     "なかなか",
     "あまり",
     "全然",
     "全く"
    ],
    "lines": [
     {
      "ja": "急な用事ができました。",
      "kana": "きゅうなようじができました。",
      "zh": "突然有急事了。",
      "en": "Something urgent has come up.",
      "es": "Me ha surgido algo urgente."
     },
     {
      "ja": "もっと具体的に話してください。",
      "kana": "もっとぐたいてきにはなしてください。",
      "zh": "请说得更具体一点。",
      "en": "Please be more specific.",
      "es": "Sea más concreto, por favor."
     },
     {
      "ja": "このサイズがぴったりです。",
      "kana": "このサイズがぴったりです。",
      "zh": "这个尺寸正合适。",
      "en": "This size fits perfectly.",
      "es": "Esta talla me queda perfecta."
     },
     {
      "ja": "ゆっくり話してください。",
      "kana": "ゆっくりはなしてください。",
      "zh": "请说慢一点。",
      "en": "Please speak slowly.",
      "es": "Hable despacio, por favor."
     },
     {
      "ja": "今日はかなり寒いです。",
      "kana": "きょうはかなりさむいです。",
      "zh": "今天相当冷。",
      "en": "It's quite cold today.",
      "es": "Hoy hace bastante frío."
     },
     {
      "ja": "刺身は全然食べられません。",
      "kana": "さしみはぜんぜんたべられません。",
      "zh": "我完全不能吃生鱼片。",
      "en": "I can't eat sashimi at all.",
      "es": "No puedo comer sashimi para nada."
     }
    ]
   },
   {
    "title": {
     "zh": "大概、一定、首先和渐渐",
     "en": "Probably, surely, first and gradually",
     "es": "Probablemente, seguro, primero y poco a poco"
    },
    "ladder": [],
    "words": [
     "ほとんど",
     "だいたい",
     "たぶん",
     "きっと",
     "必ず",
     "絶対",
     "おそらく",
     "もしかして",
     "もしかしたら",
     "やはり",
     "やっぱり",
     "実は",
     "本当は",
     "特に",
     "主に",
     "例えば",
     "まず",
     "次に",
     "最後に",
     "最初に",
     "先に",
     "後から",
     "今すぐ",
     "さっそく",
     "急に",
     "突然",
     "だんだん",
     "どんどん",
     "ますます",
     "少しも"
    ],
    "lines": [
     {
      "ja": "宿題はほとんど終わりました。",
      "kana": "しゅくだいはほとんどおわりました。",
      "zh": "作业差不多做完了。",
      "en": "I've almost finished my homework.",
      "es": "Casi he terminado los deberes."
     },
     {
      "ja": "明日はたぶん雨です。",
      "kana": "あしたはたぶんあめです。",
      "zh": "明天大概下雨。",
      "en": "It will probably rain tomorrow.",
      "es": "Mañana probablemente lloverá."
     },
     {
      "ja": "きっと大丈夫ですよ。",
      "kana": "きっとだいじょうぶですよ。",
      "zh": "一定没问题的。",
      "en": "I'm sure it'll be fine.",
      "es": "Seguro que todo irá bien."
     },
     {
      "ja": "実は、来月結婚します。",
      "kana": "じつは、らいげつけっこんします。",
      "zh": "其实我下个月结婚。",
      "en": "Actually, I'm getting married next month.",
      "es": "La verdad es que me caso el mes que viene."
     },
     {
      "ja": "まず手を洗ってください。",
      "kana": "まずてをあらってください。",
      "zh": "首先请洗手。",
      "en": "First, please wash your hands.",
      "es": "Primero, lávate las manos."
     },
     {
      "ja": "日本語がだんだん分かってきました。",
      "kana": "にほんごがだんだんわかってきました。",
      "zh": "渐渐能听懂日语了。",
      "en": "I'm gradually starting to understand Japanese.",
      "es": "Poco a poco voy entendiendo el japonés."
     }
    ]
   },
   {
    "title": {
     "zh": "好好地、清楚、一定要和差不多",
     "en": "Properly, clearly, by all means and about time",
     "es": "Bien, claramente, sin falta y ya es hora"
    },
    "ladder": [],
    "words": [
     "ちっとも",
     "もう少し",
     "もう一つ",
     "また",
     "まだまだ",
     "もっとも",
     "さらに",
     "ずいぶん",
     "だいぶ",
     "たっぷり",
     "しっかり",
     "ちゃんと",
     "きちんと",
     "はっきり",
     "ぜひ",
     "なるべく",
     "できるだけ",
     "一生懸命",
     "わざわざ",
     "せっかく",
     "ついに",
     "とうとう",
     "結局",
     "やがて",
     "そろそろ",
     "いよいよ",
     "たった今",
     "ちょうど",
     "ほぼ",
     "およそ"
    ],
    "lines": [
     {
      "ja": "もう少し安いのはありますか？",
      "kana": "もうすこしやすいのはありますか？",
      "zh": "有再便宜一点的吗？",
      "en": "Do you have anything a bit cheaper?",
      "es": "¿Tiene algo un poco más barato?"
     },
     {
      "ja": "ちゃんと朝ご飯を食べてください。",
      "kana": "ちゃんとあさごはんをたべてください。",
      "zh": "请好好吃早饭。",
      "en": "Make sure you eat breakfast properly.",
      "es": "Desayuna bien, por favor."
     },
     {
      "ja": "はっきり言ってください。",
      "kana": "はっきりいってください。",
      "zh": "请说清楚。",
      "en": "Please say it clearly.",
      "es": "Dígalo claramente, por favor."
     },
     {
      "ja": "ぜひ遊びに来てください。",
      "kana": "ぜひあそびにきてください。",
      "zh": "一定要来玩啊。",
      "en": "Please do come and visit.",
      "es": "Ven a visitarnos sin falta."
     },
     {
      "ja": "一生懸命勉強しています。",
      "kana": "いっしょうけんめいべんきょうしています。",
      "zh": "我在拼命学习。",
      "en": "I'm studying as hard as I can.",
      "es": "Estudio con todas mis fuerzas."
     },
     {
      "ja": "そろそろ帰りましょう。",
      "kana": "そろそろかえりましょう。",
      "zh": "差不多该回去了。",
      "en": "It's about time we went home.",
      "es": "Ya es hora de irnos."
     }
    ]
   },
   {
    "title": {
     "zh": "一般、确实、简直和总之",
     "en": "Usually, certainly, just like and anyway",
     "es": "Normalmente, ciertamente, como y en cualquier caso"
    },
    "ladder": [],
    "words": [
     "少なくとも",
     "せめて",
     "互いに",
     "別々に",
     "一緒",
     "自然に",
     "自由に",
     "簡単に",
     "たいてい",
     "ふだん",
     "初めに",
     "同時に",
     "ついでに",
     "代わりに",
     "確かに",
     "まるで",
     "なんとなく",
     "とにかく",
     "つい",
     "うっかり",
     "ぐっすり",
     "のんびり",
     "にこにこ",
     "どきどき",
     "わくわく",
     "ぺらぺら",
     "そのまま",
     "このまま",
     "そのうち",
     "それでも"
    ],
    "lines": [
     {
      "ja": "たいてい七時に家を出ます。",
      "kana": "たいていしちじにいえをでます。",
      "zh": "我一般七点出门。",
      "en": "I usually leave home at seven.",
      "es": "Normalmente salgo de casa a las siete."
     },
     {
      "ja": "確かに、そのとおりです。",
      "kana": "たしかに、そのとおりです。",
      "zh": "确实如此。",
      "en": "That's certainly true.",
      "es": "Es cierto, tienes razón."
     },
     {
      "ja": "まるで夢みたいです。",
      "kana": "まるでゆめみたいです。",
      "zh": "简直像做梦一样。",
      "en": "It's just like a dream.",
      "es": "Parece un sueño."
     },
     {
      "ja": "とにかく行ってみましょう。",
      "kana": "とにかくいってみましょう。",
      "zh": "总之先去看看吧。",
      "en": "Anyway, let's go and see.",
      "es": "En cualquier caso, vamos a ver."
     },
     {
      "ja": "昨日はぐっすり寝ました。",
      "kana": "きのうはぐっすりねました。",
      "zh": "昨晚睡得很香。",
      "en": "I slept soundly last night.",
      "es": "Anoche dormí profundamente."
     },
     {
      "ja": "明日の旅行が楽しみで、わくわくしています。",
      "kana": "あしたのりょこうがたのしみで、わくわくしています。",
      "zh": "很期待明天的旅行，好兴奋。",
      "en": "I'm excited about tomorrow's trip.",
      "es": "Estoy emocionado con el viaje de mañana."
     }
    ]
   },
   {
    "title": {
     "zh": "连接和强调",
     "en": "Linking and emphasis",
     "es": "Conectar y enfatizar"
    },
    "ladder": [],
    "words": [
     "それなら",
     "それに",
     "その上",
     "すると",
     "ところが",
     "ただ",
     "ただし",
     "なお",
     "要するに",
     "したがって",
     "なぜなら",
     "というのは",
     "ですから",
     "だって",
     "あるいは",
     "および",
     "かつ",
     "一方",
     "逆に",
     "たとえ",
     "もしも",
     "いくら何でも",
     "どうしても",
     "どんなに",
     "いつまでも",
     "どこでも",
     "誰でも"
    ],
    "lines": [
     {
      "ja": "それなら、明日にしましょう。",
      "kana": "それなら、あしたにしましょう。",
      "zh": "那样的话，就定明天吧。",
      "en": "In that case, let's make it tomorrow.",
      "es": "Entonces, dejémoslo para mañana."
     },
     {
      "ja": "安くて、それにおいしいです。",
      "kana": "やすくて、それにおいしいです。",
      "zh": "便宜，而且好吃。",
      "en": "It's cheap, and delicious too.",
      "es": "Es barato y además está rico."
     },
     {
      "ja": "急いで行きました。ところが、店は閉まっていました。",
      "kana": "いそいでいきました。ところが、みせはしまっていました。",
      "zh": "我赶过去了，可是店已经关门了。",
      "en": "I hurried there, but the shop was closed.",
      "es": "Fui corriendo, pero la tienda estaba cerrada."
     },
     {
      "ja": "どうしても日本に行きたいです。",
      "kana": "どうしてもにほんにいきたいです。",
      "zh": "无论如何都想去日本。",
      "en": "I really want to go to Japan, no matter what.",
      "es": "Quiero ir a Japón como sea."
     },
     {
      "ja": "この本は誰でも読めます。",
      "kana": "このほんはだれでもよめます。",
      "zh": "这本书谁都能看懂。",
      "en": "Anyone can read this book.",
      "es": "Cualquiera puede leer este libro."
     },
     {
      "ja": "いつまでも元気でいてください。",
      "kana": "いつまでもげんきでいてください。",
      "zh": "祝你永远健康。",
      "en": "Please stay well always.",
      "es": "Que sigas siempre con salud."
     }
    ]
   }
  ]
 }
];
