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
 }
];
