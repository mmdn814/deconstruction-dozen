// 日语飞行棋第一部分的隐藏题：一个大关的格子全部过关后出现，选做，做完得一张特别明信片。
// 对话题：先听整段，再一句一句选出「我」该说的话（不需要 API Key）。录音：scripts/hidden-audio.py。
// 写作题：看意思拼句子（不需要 API Key）；设置了 API Key 还可以自己写，AI 批改。
// 振假名标记：〔漢字|かな〕。键是大关的第一格（zone.from）。

const L = (zh, en, es) => ({ zh, en, es });
const R = (t, k) => `〔${t}|${k}〕`;
// 对话里的一句：who 是 'a'（对方）或 'me'（我）；me 的句子带两个错误选项
const A = (ja, mean) => ({ who: 'a', ja, mean });
const ME = (ja, mean, wrong) => ({ who: 'me', ja, mean, wrong });

export const JA_HIDDEN = {
  1: {
    id: 'ja-h1',
    type: 'dialog',
    emoji: '👋',
    title: L('隐藏题 ①：初次见面', 'Hidden challenge ①: Nice to meet you', 'Reto oculto ①: Encantado'),
    intro: L('你第一次见到田中先生。先听一遍整段对话，再一句一句选出你该说的话。', 'You meet Mr. Tanaka for the first time. Listen to the whole conversation, then choose what you should say, line by line.', 'Conoces al señor Tanaka. Escucha toda la conversación y luego elige qué decir, frase por frase.'),
    lines: [
      A('こんにちは。', L('你好。', 'Hello.', 'Hola.')),
      ME('こんにちは。', L('你好。', 'Hello.', 'Hola.'), ['おやすみなさい。', 'いただきます。']),
      A('はじめまして。たなかです。', L('初次见面，我是田中。', "Nice to meet you. I'm Tanaka.", 'Encantado. Soy Tanaka.')),
      ME('はじめまして。リーです。', L('初次见面，我是李。', "Nice to meet you. I'm Li.", 'Encantado. Soy Li.'), ['さようなら。リーです。', 'ありがとう。たなかです。']),
      A('よろしくおねがいします。', L('请多关照。', 'Pleased to meet you.', 'Mucho gusto.')),
      ME('よろしくおねがいします。', L('请多关照。', 'Pleased to meet you.', 'Mucho gusto.'), ['ごちそうさまでした。', 'いいえ、ちがいます。'])
    ]
  },
  13: {
    id: 'ja-h2',
    type: 'dialog',
    emoji: '🏪',
    title: L('隐藏题 ②：在便利店', 'Hidden challenge ②: At the convenience store', 'Reto oculto ②: En la tienda'),
    intro: L('你在便利店看到一个不认识的东西。先听一遍，再选出你该说的话。', "You see something you don't know at a convenience store. Listen first, then choose what to say.", 'Ves algo que no conoces en una tienda. Escucha primero y luego elige qué decir.'),
    lines: [
      A('いらっしゃいませ。', L('欢迎光临。', 'Welcome!', '¡Bienvenido!')),
      ME('すみません、これはなんですか？', L('不好意思，这是什么？', 'Excuse me, what is this?', 'Perdone, ¿qué es esto?'), ['すみません、これはわたしです。', 'すみません、なんはこれですか？']),
      A('それはコーヒーです。', L('那是咖啡。', "That's coffee.", 'Eso es café.')),
      ME('じゃあ、コーヒーとパン、おねがいします。', L('那就要咖啡和面包。', "Then coffee and bread, please.", 'Entonces, café y pan, por favor.'), ['じゃあ、コーヒーはパンです。', 'じゃあ、はじめまして、コーヒーです。']),
      A('ありがとうございます。', L('谢谢惠顾。', 'Thank you.', 'Gracias.')),
      ME('どうも。', L('谢谢。', 'Thanks.', 'Gracias.'), ['いただきます。', 'おはようございます。'])
    ]
  },
  23: {
    id: 'ja-h3',
    type: 'write',
    emoji: '✍️',
    title: L('隐藏题 ③：写自我介绍', 'Hidden challenge ③: Introduce yourself', 'Reto oculto ③: Preséntate'),
    intro: L('用学过的名词句介绍自己。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的介绍，让 AI 批改。', 'Introduce yourself with the noun sentences you learned. First build 3 sentences from their meaning; with an API key you can also write your own and get AI feedback.', 'Preséntate con las frases nominales que aprendiste. Primero forma 3 frases a partir del significado; con una clave de API también puedes escribir la tuya y recibir correcciones de la IA.'),
    task: L('写 3 句话介绍自己：你是谁（名字）、你是哪国人或做什么工作、一样你的东西。', 'Write 3 sentences about yourself: your name, your nationality or job, and something of yours.', 'Escribe 3 frases sobre ti: tu nombre, tu nacionalidad o trabajo y algo tuyo.'),
    items: [
      { mean: L('我是学生。', 'I am a student.', 'Soy estudiante.'), tiles: [R('私', 'わたし'), 'は', R('学生', 'がくせい'), 'です。'], extra: ['を', R('先生', 'せんせい'), 'ですか？'] },
      { mean: L('我不是日本人。', 'I am not Japanese.', 'No soy japonés.'), tiles: [R('私', 'わたし'), 'は', R('日本人', 'にほんじん'), 'じゃありません。'], extra: ['が', R('中国人', 'ちゅうごくじん'), 'です。'] },
      { mean: L('这是我的书。', 'This is my book.', 'Este es mi libro.'), tiles: ['これ', 'は', R('私', 'わたし'), 'の', R('本', 'ほん'), 'です。'], extra: ['を', 'あなた', R('傘', 'かさ')] }
    ]
  },
  34: {
    id: 'ja-h4',
    type: 'dialog',
    emoji: '🎂',
    title: L('隐藏题 ④：生日聚会', 'Hidden challenge ④: The birthday party', 'Reto oculto ④: La fiesta de cumpleaños'),
    intro: L('同事问你昨天的生日聚会怎么样。先听一遍，再选出你该说的话。', "A colleague asks about yesterday's birthday party. Listen first, then choose what to say.", 'Un compañero te pregunta por la fiesta de ayer. Escucha primero y luego elige qué decir.'),
    lines: [
      A(`${R('昨日', 'きのう')}の${R('誕生日', 'たんじょうび')}パーティーは${R('楽', 'たの')}しかったですか？`, L('昨天的生日聚会开心吗？', "Was yesterday's birthday party fun?", '¿Fue divertida la fiesta de ayer?')),
      ME(`はい、とても${R('楽', 'たの')}しかったです。`, L('嗯，非常开心。', 'Yes, it was a lot of fun.', 'Sí, fue muy divertida.'), [`はい、とても${R('楽', 'たの')}しいでした。`, `はい、とても${R('楽', 'たの')}しいかったです。`]),
      A(`${R('何', 'なに')}をあげましたか？`, L('你送了什么？', 'What did you give?', '¿Qué regalaste?')),
      ME(`${R('友達', 'ともだち')}に${R('花', 'はな')}をあげました。`, L('我送了朋友花。', 'I gave my friend flowers.', 'Le regalé flores a mi amigo.'), [`${R('友達', 'ともだち')}を${R('花', 'はな')}にあげました。`, `${R('友達', 'ともだち')}に${R('花', 'はな')}をあげます。`]),
      A(`いいですね。${R('私', 'わたし')}は${R('本', 'ほん')}をあげました。`, L('真好。我送了书。', 'Nice. I gave a book.', 'Qué bien. Yo regalé un libro.')),
      ME(`その${R('本', 'ほん')}は${R('高', 'たか')}かったですか？`, L('那本书贵吗？', 'Was the book expensive?', '¿El libro fue caro?'), [`その${R('本', 'ほん')}は${R('高', 'たか')}いかったですか？`, `その${R('本', 'ほん')}を${R('高', 'たか')}かったですか？`])
    ]
  },
  44: {
    id: 'ja-h5',
    type: 'dialog',
    emoji: '🖊️',
    title: L('隐藏题 ⑤：借东西', 'Hidden challenge ⑤: Lending things', 'Reto oculto ⑤: Prestar cosas'),
    intro: L('朋友想借你的笔，还问起一本书。先听一遍，再选出你该说的话。', 'A friend wants to borrow your pen and asks about a book. Listen first, then choose what to say.', 'Un amigo quiere tu bolígrafo y pregunta por un libro. Escucha primero y luego elige qué decir.'),
    lines: [
      A(`そのペン、${R('私', 'わたし')}に${R('貸', 'か')}してくれますか？`, L('那支笔能借给我吗？', 'Could you lend me that pen?', '¿Me prestas ese bolígrafo?')),
      ME('はい、どうぞ。', L('好，给你。', 'Sure, here you go.', 'Sí, toma.'), [`はい、${R('貸', 'か')}しません。`, 'いいえ、どうぞ。']),
      A(`ありがとう。あ、この${R('本', 'ほん')}は${R('田中', 'たなか')}さんのですか？`, L('谢谢。啊，这本书是田中的吗？', "Thanks. Oh, is this book Mr. Tanaka's?", 'Gracias. Ah, ¿este libro es del señor Tanaka?')),
      ME(`はい。それを${R('田中', 'たなか')}さんに${R('渡', 'わた')}してください。`, L('对。请把它交给田中。', 'Yes. Please give it to Mr. Tanaka.', 'Sí. Por favor, dáselo al señor Tanaka.'), [`はい。それを${R('田中', 'たなか')}さんを${R('渡', 'わた')}してください。`, `はい。${R('田中', 'たなか')}さんはそれに${R('渡', 'わた')}してください。`]),
      A(`わかりました。${R('明日', 'あした')}${R('渡', 'わた')}します。`, L('好的，我明天交给他。', "OK, I'll give it to him tomorrow.", 'Vale, se lo doy mañana.')),
      ME('よろしくおねがいします。', L('拜托了。', 'Thanks, I appreciate it.', 'Te lo agradezco.'), ['いただきます。', 'はじめまして。'])
    ]
  },
  52: {
    id: 'ja-h6',
    type: 'write',
    emoji: '🗓️',
    title: L('隐藏题 ⑥：我的计划', 'Hidden challenge ⑥: My plans', 'Reto oculto ⑥: Mis planes'),
    intro: L('用「想要、打算、必须」说说你的计划。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的计划，让 AI 批改。', 'Talk about your plans with want to, going to and must. First build 3 sentences; with an API key you can also write your own and get AI feedback.', 'Habla de tus planes con querer, ir a y tener que. Primero forma 3 frases; con una clave de API también puedes escribir los tuyos y recibir correcciones de la IA.'),
    task: L('写 3–4 句话：你想做什么、打算什么时候做、必须先做什么。', 'Write 3–4 sentences: what you want to do, when you are going to do it, and what you must do first.', 'Escribe 3–4 frases: qué quieres hacer, cuándo lo vas a hacer y qué tienes que hacer antes.'),
    items: [
      { mean: L('我想在日本吃寿司。', 'I want to eat sushi in Japan.', 'Quiero comer sushi en Japón.'), tiles: [R('私', 'わたし'), 'は', R('日本', 'にほん'), 'で', 'すし', 'を', `${R('食', 'た')}べたいです。`], extra: ['に', `${R('食', 'た')}べるたいです。`] },
      { mean: L('我打算明天学日语。', "I'm going to study Japanese tomorrow.", 'Mañana voy a estudiar japonés.'), tiles: [R('私', 'わたし'), 'は', R('明日', 'あした'), R('日本語', 'にほんご'), 'を', `${R('勉強', 'べんきょう')}するつもりです。`], extra: ['に', `${R('勉強', 'べんきょう')}しつもりです。`] },
      { mean: L('我必须写信。', 'I have to write a letter.', 'Tengo que escribir una carta.'), tiles: [R('私', 'わたし'), 'は', R('手紙', 'てがみ'), 'を', `${R('書', 'か')}かなければなりません。`], extra: ['が', `${R('書', 'か')}きなければなりません。`] }
    ]
  },
  63: {
    id: 'ja-h7',
    type: 'dialog',
    emoji: '🏮',
    title: L('隐藏题 ⑦：在居酒屋点菜', 'Hidden challenge ⑦: Ordering at an izakaya', 'Reto oculto ⑦: Pedir en una izakaya'),
    intro: L('你和朋友两个人去居酒屋。先听一遍，再选出你该说的话。', 'You and a friend go to an izakaya. Listen first, then choose what to say.', 'Vas a una izakaya con un amigo. Escucha primero y luego elige qué decir.'),
    lines: [
      A(`いらっしゃいませ！${R('何名様', 'なんめいさま')}ですか？`, L('欢迎光临！几位？', 'Welcome! How many people?', '¡Bienvenidos! ¿Cuántas personas?')),
      ME(`${R('二人', 'ふたり')}です。`, L('两个人。', 'Two.', 'Dos.'), [`${R('二', 'ふた')}つです。`, `${R('二人', 'ふたり')}ですか？`]),
      A(`こちらへどうぞ。お${R('飲', 'の')}み${R('物', 'もの')}は？`, L('这边请。喝点什么？', 'This way, please. Something to drink?', 'Por aquí. ¿Qué van a beber?')),
      ME(`とりあえず${R('生', 'なま')}ビールを${R('二', 'ふた')}つ。`, L('先来两杯生啤。', 'Two draft beers to start.', 'Para empezar, dos cañas.'), [`とりあえず${R('生', 'なま')}ビールを${R('二人', 'ふたり')}。`, `とりあえず${R('生', 'なま')}ビールが${R('二', 'ふた')}つですか。`]),
      A(`はい。お${R('料理', 'りょうり')}は？`, L('好的。要什么菜？', 'Sure. And to eat?', 'Muy bien. ¿Y de comer?')),
      ME(`${R('枝豆', 'えだまめ')}と${R('焼', 'や')}き${R('鳥', 'とり')}をお${R('願', 'ねが')}いします。`, L('请给我毛豆和烤鸡肉串。', 'Edamame and yakitori, please.', 'Edamame y yakitori, por favor.'), [`${R('枝豆', 'えだまめ')}と${R('焼', 'や')}き${R('鳥', 'とり')}はお${R('願', 'ねが')}いします。`, `${R('枝豆', 'えだまめ')}を${R('焼', 'や')}き${R('鳥', 'とり')}にお${R('願', 'ねが')}いします。`]),
      A(`ほかに${R('何', 'なに')}かいかがですか？`, L('还要点别的吗？', 'Anything else?', '¿Algo más?')),
      ME(`じゃあ、${R('唐揚', 'からあ')}げも${R('一', 'ひと')}つください。`, L('那再来一份炸鸡块。', 'Then one karaage too, please.', 'Entonces también un karaage, por favor.'), [`じゃあ、${R('唐揚', 'からあ')}げも${R('一人', 'ひとり')}ください。`, `じゃあ、${R('唐揚', 'からあ')}げを${R('一', 'ひと')}つもください。`])
    ]
  },
  73: {
    id: 'ja-h8',
    type: 'dialog',
    emoji: '👕',
    title: L('隐藏题 ⑧：买衣服', 'Hidden challenge ⑧: Buying clothes', 'Reto oculto ⑧: Comprar ropa'),
    intro: L('你在服装店看中一件衬衫。先听一遍，再选出你该说的话。', 'You like a shirt in a clothes shop. Listen first, then choose what to say.', 'Te gusta una camisa en una tienda de ropa. Escucha primero y luego elige qué decir.'),
    lines: [
      A('いらっしゃいませ。', L('欢迎光临。', 'Welcome.', 'Bienvenido.')),
      ME(`すみません、このシャツ、${R('試着', 'しちゃく')}できますか？`, L('不好意思，这件衬衫可以试穿吗？', 'Excuse me, can I try on this shirt?', 'Perdone, ¿puedo probarme esta camisa?'), [`すみません、このシャツ、${R('試着', 'しちゃく')}しますか？`, `すみません、このシャツを${R('試着室', 'しちゃくしつ')}ですか？`]),
      A(`はい、${R('試着室', 'しちゃくしつ')}はあちらです。`, L('可以，试衣间在那边。', 'Yes, the fitting room is over there.', 'Sí, el probador está por allí.')),
      ME(`ちょっと${R('大', 'おお')}きいです。Sサイズはありますか？`, L('有点大。有小号吗？', "It's a bit big. Do you have a small?", 'Me queda un poco grande. ¿Tiene talla S?'), [`ちょっと${R('大', 'おお')}きいです。Sサイズがいますか？`, `ちょっと${R('大', 'おお')}きかったです。Sサイズでした。`]),
      A('はい、こちらはいかがですか？', L('有的，这件怎么样？', 'Yes, how about this one?', 'Sí, ¿qué tal esta?')),
      ME('ちょうどいいです。これをください。', L('正合适。我要这件。', "It's just right. I'll take it.", 'Me queda perfecta. Me la llevo.'), ['ちょうどいいです。これをくれます。', 'ちょうどいいでした。これをください。']),
      A(`ありがとうございます。お${R('支払', 'しはら')}いは？`, L('谢谢。怎么付款？', 'Thank you. How would you like to pay?', 'Gracias. ¿Cómo va a pagar?')),
      ME(`カードでお${R('願', 'ねが')}いします。`, L('刷卡。', 'By card, please.', 'Con tarjeta, por favor.'), [`カードにお${R('願', 'ねが')}いします。`, `カードをお${R('願', 'ねが')}いですか。`])
    ]
  },
  83: {
    id: 'ja-h9',
    type: 'dialog',
    emoji: '🚉',
    title: L('隐藏题 ⑨：问路坐电车', 'Hidden challenge ⑨: Asking the way to the train', 'Reto oculto ⑨: Preguntar cómo ir en tren'),
    intro: L('你在车站不知道怎么去京都站，问了站务员。先听一遍，再选出你该说的话。', "At the station you don't know how to get to Kyoto Station, so you ask a member of staff. Listen first, then choose what to say.", 'En la estación no sabes cómo ir a la estación de Kioto y preguntas a un empleado. Escucha primero y luego elige qué decir.'),
    lines: [
      A('どうしましたか？', L('怎么了？', 'Can I help you?', '¿Le puedo ayudar?')),
      ME(`すみません、${R('京都駅', 'きょうとえき')}はどう${R('行', 'い')}きますか？`, L('不好意思，京都站怎么去？', 'Excuse me, how do I get to Kyoto Station?', 'Perdone, ¿cómo voy a la estación de Kioto?'), [`すみません、${R('京都駅', 'きょうとえき')}はどこ${R('行', 'い')}きましたか？`, `すみません、${R('京都駅', 'きょうとえき')}をどうですか？`]),
      A(`${R('二番線', 'にばんせん')}の${R('電車', 'でんしゃ')}に${R('乗', 'の')}って、${R('次', 'つぎ')}の${R('駅', 'えき')}で${R('乗', 'の')}り${R('換', 'か')}えてください。`, L('坐二号站台的电车，在下一站换乘。', 'Take the train from platform 2 and change at the next station.', 'Coja el tren del andén 2 y cambie en la próxima estación.')),
      ME(`${R('次', 'つぎ')}の${R('駅', 'えき')}ですね。${R('何分', 'なんぷん')}ぐらいかかりますか？`, L('下一站对吧。大概要几分钟？', 'The next station, right. About how many minutes does it take?', 'La próxima, ¿verdad? ¿Cuántos minutos se tarda más o menos?'), [`${R('次', 'つぎ')}の${R('駅', 'えき')}ですね。${R('何分', 'なんぷん')}ぐらいかかりましたか？`, `${R('次', 'つぎ')}の${R('駅', 'えき')}をですね。${R('何分', 'なんぷん')}にかかりますか？`]),
      A(`${R('二十分', 'にじゅっぷん')}ぐらいです。`, L('大约二十分钟。', 'About twenty minutes.', 'Unos veinte minutos.')),
      ME(`${R('切符', 'きっぷ')}はどこで${R('買', 'か')}えますか？`, L('票在哪里能买？', 'Where can I buy a ticket?', '¿Dónde puedo comprar el billete?'), [`${R('切符', 'きっぷ')}はどこが${R('買', 'か')}えますか？`, `${R('切符', 'きっぷ')}をどこで${R('買', 'か')}いましたか？`]),
      A(`あちらの${R('券売機', 'けんばいき')}で${R('買', 'か')}えますよ。`, L('在那边的售票机就能买。', 'You can buy one at the ticket machine over there.', 'Puede comprarlo en la máquina de allí.')),
      ME(`ありがとうございます。${R('助', 'たす')}かりました。`, L('谢谢，帮大忙了。', 'Thank you, that really helps.', 'Gracias, me ha ayudado mucho.'), [`いただきます。${R('助', 'たす')}かりました。`, `ありがとうございます。${R('迷', 'まよ')}いました。`])
    ]
  },
  93: {
    id: 'ja-h10',
    type: 'write',
    emoji: '🏠',
    title: L('隐藏题 ⑩：介绍我的房间', 'Hidden challenge ⑩: My room', 'Reto oculto ⑩: Mi habitación'),
    intro: L('用学过的词介绍你的房间。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的房间，让 AI 批改。', 'Describe your room with the words you learned. First build 3 sentences; with an API key you can also write about your own room and get AI feedback.', 'Describe tu habitación con las palabras aprendidas. Primero forma 3 frases; con una clave de API también puedes escribir sobre la tuya y recibir correcciones de la IA.'),
    task: L('写 3 句话介绍你的房间或家：大小、里面有什么、附近有什么。', 'Write 3 sentences about your room or home: its size, what is in it, and what is nearby.', 'Escribe 3 frases sobre tu habitación o casa: el tamaño, qué hay dentro y qué hay cerca.'),
    items: [
      { mean: L('我的房间很小。', 'My room is small.', 'Mi habitación es pequeña.'), tiles: [R('私', 'わたし'), 'の', R('部屋', 'へや'), 'は', `${R('狭', 'せま')}いです。`], extra: ['が', `${R('狭', 'せま')}いでした。`] },
      { mean: L('房间里有床和书桌。', 'There is a bed and a desk in the room.', 'En la habitación hay una cama y un escritorio.'), tiles: [R('部屋', 'へや'), 'に', 'ベッド', 'と', R('机', 'つくえ'), 'が', 'あります。'], extra: ['を', 'います。'] },
      { mean: L('附近有车站和便利店。', 'There is a station and a convenience store nearby.', 'Cerca hay una estación y una tienda.'), tiles: [`${R('近', 'ちか')}く`, 'に', R('駅', 'えき'), 'と', 'コンビニ', 'が', 'あります。'], extra: ['で', 'います。'] }
    ]
  },
  103: {
    id: 'ja-h11',
    type: 'dialog',
    emoji: '🏥',
    title: L('隐藏题 ⑪：看病', 'Hidden challenge ⑪: Seeing a doctor', 'Reto oculto ⑪: Ir al médico'),
    intro: L('你感冒了，去医院看医生。先听一遍，再选出你该说的话。', 'You have a cold and see a doctor. Listen first, then choose what to say.', 'Estás resfriado y vas al médico. Escucha primero y luego elige qué decir.'),
    lines: [
      A('どうしましたか？', L('怎么了？', "What's the matter?", '¿Qué le pasa?')),
      ME(`${R('昨日', 'きのう')}から${R('熱', 'ねつ')}があって、${R('頭', 'あたま')}が${R('痛', 'いた')}いです。`, L('从昨天开始发烧，头疼。', "I've had a fever since yesterday and my head hurts.", 'Tengo fiebre desde ayer y me duele la cabeza.'), [`${R('昨日', 'きのう')}から${R('熱', 'ねつ')}がいて、${R('頭', 'あたま')}が${R('痛', 'いた')}いです。`, `${R('昨日', 'きのう')}から${R('熱', 'ねつ')}があって、${R('頭', 'あたま')}が${R('痛', 'いた')}いでした。`]),
      A(`${R('咳', 'せき')}は${R('出', 'で')}ますか？`, L('咳嗽吗？', 'Do you have a cough?', '¿Tiene tos?')),
      ME(`はい、${R('少', 'すこ')}し${R('出', 'で')}ます。`, L('有，咳一点。', 'Yes, a little.', 'Sí, un poco.'), [`いいえ、${R('少', 'すこ')}し${R('出', 'で')}ます。`, `はい、${R('少', 'すこ')}しです${R('出', 'で')}ます。`]),
      A(`${R('薬', 'くすり')}を${R('出', 'だ')}しますね。${R('一日三回', 'いちにちさんかい')}、${R('食後', 'しょくご')}に${R('飲', 'の')}んでください。`, L('给你开药。一天三次，饭后吃。', "I'll give you some medicine. Take it three times a day after meals.", 'Le doy un medicamento. Tómelo tres veces al día después de comer.')),
      ME(`わかりました。お${R('風呂', 'ふろ')}に${R('入', 'はい')}ってもいいですか？`, L('知道了。可以洗澡吗？', 'I see. Can I take a bath?', 'Entendido. ¿Puedo bañarme?'), [`わかりました。お${R('風呂', 'ふろ')}を${R('入', 'はい')}ってもいいですか？`, `わかりました。お${R('風呂', 'ふろ')}に${R('入', 'はい')}ってもいいでしたか？`]),
      A(`${R('今日', 'きょう')}はやめてください。ゆっくり${R('休', 'やす')}んでくださいね。`, L('今天先别洗。好好休息哦。', 'Not today, please. Get plenty of rest.', 'Hoy mejor no. Descanse bien.')),
      ME('ありがとうございました。', L('谢谢医生。', 'Thank you very much.', 'Muchas gracias.'), ['いただきます。', `お${R('待', 'ま')}たせしました。`])
    ]
  },
  113: {
    id: 'ja-h12',
    type: 'dialog',
    emoji: '📞',
    title: L('隐藏题 ⑫：打电话请病假', 'Hidden challenge ⑫: Calling in sick', 'Reto oculto ⑫: Llamar para avisar de que estás enfermo'),
    intro: L('你发烧了，早上给公司打电话。先听一遍，再选出你该说的话。', 'You have a fever and call your company in the morning. Listen first, then choose what to say.', 'Tienes fiebre y llamas a la empresa por la mañana. Escucha primero y luego elige qué decir.'),
    lines: [
      A(`はい、${R('田中商事', 'たなかしょうじ')}です。`, L('您好，这里是田中商事。', 'Hello, Tanaka Trading.', 'Tanaka Comercial, dígame.')),
      ME(`おはようございます。${R('営業部', 'えいぎょうぶ')}のリーです。${R('部長', 'ぶちょう')}をお${R('願', 'ねが')}いします。`, L('早上好，我是销售部的李。请找一下部长。', "Good morning, this is Li from sales. May I speak to the manager?", 'Buenos días, soy Li, de ventas. ¿Puede pasarme con el director?'), [`おはようございます。${R('営業部', 'えいぎょうぶ')}のリーです。${R('部長', 'ぶちょう')}がお${R('願', 'ねが')}いします。`, `おはようございます。${R('営業部', 'えいぎょうぶ')}のリーでした。${R('部長', 'ぶちょう')}をお${R('願', 'ねが')}いします。`]),
      A(`${R('部長', 'ぶちょう')}は${R('今', 'いま')}、${R('会議中', 'かいぎちゅう')}です。`, L('部长现在在开会。', 'The manager is in a meeting right now.', 'El director está en una reunión ahora.')),
      ME(`では、${R('伝言', 'でんごん')}をお${R('願', 'ねが')}いできますか？`, L('那可以帮我留个言吗？', 'Then could you take a message?', 'Entonces, ¿puede darle un recado?'), [`では、${R('伝言', 'でんごん')}がお${R('願', 'ねが')}いできますか？`, `では、${R('伝言', 'でんごん')}をお${R('願', 'ねが')}いしましたか？`]),
      A('はい、どうぞ。', L('好的，请说。', 'Of course, go ahead.', 'Claro, dígame.')),
      ME(`${R('熱', 'ねつ')}があるので、${R('今日', 'きょう')}は${R('休', 'やす')}みます。`, L('我发烧了，今天请假。', "I have a fever, so I'll take today off.", 'Tengo fiebre, así que hoy no iré.'), [`${R('熱', 'ねつ')}がいるので、${R('今日', 'きょう')}は${R('休', 'やす')}みます。`, `${R('熱', 'ねつ')}があるので、${R('今日', 'きょう')}を${R('休', 'やす')}みました。`]),
      A(`わかりました。お${R('大事', 'だいじ')}に。`, L('知道了，请保重。', 'Understood. Take care.', 'Entendido. Que se mejore.')),
      ME(`よろしくお${R('願', 'ねが')}いいたします。`, L('拜托了。', 'Thank you, I appreciate it.', 'Se lo agradezco.'), ['いただきます。', 'おかえりなさい。'])
    ]
  },
  123: {
    id: 'ja-h13',
    type: 'write',
    emoji: '📚',
    title: L('隐藏题 ⑬：我为什么学日语', 'Hidden challenge ⑬: Why I learn Japanese', 'Reto oculto ⑬: Por qué aprendo japonés'),
    intro: L('说说你学日语的原因和方法。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的理由，让 AI 批改。', 'Say why and how you learn Japanese. First build 3 sentences; with an API key you can also write your own reasons and get AI feedback.', 'Explica por qué y cómo aprendes japonés. Primero forma 3 frases; con una clave de API también puedes escribir tus motivos y recibir correcciones de la IA.'),
    task: L('写 3–4 句话：你为什么学日语、怎么学、以后想做什么。', 'Write 3–4 sentences: why you learn Japanese, how you study, and what you want to do later.', 'Escribe 3–4 frases: por qué aprendes japonés, cómo estudias y qué quieres hacer después.'),
    items: [
      { mean: L('我喜欢日本的动画。', 'I like Japanese anime.', 'Me gusta el anime japonés.'), tiles: [R('私', 'わたし'), 'は', R('日本', 'にほん'), 'の', 'アニメ', 'が', `${R('好', 'す')}きです。`], extra: ['を', 'に'] },
      { mean: L('我每天学习三十分钟日语。', 'I study Japanese for thirty minutes every day.', 'Estudio japonés treinta minutos al día.'), tiles: [R('私', 'わたし'), 'は', R('毎日', 'まいにち'), R('三十分', 'さんじゅっぷん'), R('日本語', 'にほんご'), 'を', `${R('勉強', 'べんきょう')}します。`], extra: ['に', `${R('勉強', 'べんきょう')}しますか？`] },
      { mean: L('我明年想在日本工作。', 'I want to work in Japan next year.', 'El año que viene quiero trabajar en Japón.'), tiles: [R('私', 'わたし'), 'は', `${R('来年', 'らいねん')}、`, R('日本', 'にほん'), 'で', `${R('働', 'はたら')}きたいです。`], extra: ['に', `${R('働', 'はたら')}くたいです。`] }
    ]
  },
  133: {
    id: 'ja-h14',
    type: 'dialog',
    emoji: '🏨',
    title: L('隐藏题 ⑭：酒店入住', 'Hidden challenge ⑭: Checking in at a hotel', 'Reto oculto ⑭: Registrarse en el hotel'),
    intro: L('旅行时你到了酒店前台。先听一遍，再选出你该说的话。', 'On a trip, you arrive at the hotel front desk. Listen first, then choose what to say.', 'De viaje, llegas a la recepción del hotel. Escucha primero y luego elige qué decir.'),
    lines: [
      A('いらっしゃいませ。', L('欢迎光临。', 'Welcome.', 'Bienvenido.')),
      ME(`チェックインをお${R('願', 'ねが')}いします。${R('予約', 'よやく')}したリーです。`, L('我要办入住。我是预约了的李。', "I'd like to check in. I'm Li; I have a reservation.", 'Quiero registrarme. Soy Li, tengo una reserva.'), [`チェックインがお${R('願', 'ねが')}いします。${R('予約', 'よやく')}したリーです。`, `チェックアウトをお${R('願', 'ねが')}いします。${R('予約', 'よやく')}しますリーです。`]),
      A(`リー${R('様', 'さま')}ですね。${R('二泊', 'にはく')}、ツインのお${R('部屋', 'へや')}ですね。`, L('李先生/女士对吧。两晚，双床房。', 'Mr or Ms Li, yes. Two nights in a twin room.', 'Sr. o Sra. Li, ¿verdad? Dos noches en habitación doble.')),
      ME(`はい、そうです。${R('朝食', 'ちょうしょく')}は${R('何時', 'なんじ')}からですか？`, L('对。早餐几点开始？', "That's right. What time is breakfast from?", 'Sí. ¿A qué hora empieza el desayuno?'), [`はい、そうです。${R('朝食', 'ちょうしょく')}を${R('何時', 'なんじ')}からですか？`, `いいえ、そうです。${R('朝食', 'ちょうしょく')}は${R('何時', 'なんじ')}からですか？`]),
      A(`${R('七時', 'しちじ')}から${R('十時', 'じゅうじ')}までです。`, L('七点到十点。', 'From seven to ten.', 'De siete a diez.')),
      ME(`Wi-Fiのパスワードを${R('教', 'おし')}えてください。`, L('请告诉我无线网密码。', 'Could you tell me the Wi-Fi password?', '¿Me dice la contraseña del wifi?'), [`Wi-Fiのパスワードが${R('教', 'おし')}えてください。`, `Wi-Fiのパスワードを${R('教', 'おし')}えましたください。`]),
      A('こちらです。ごゆっくりどうぞ。', L('在这里。请好好休息。', 'Here it is. Enjoy your stay.', 'Aquí tiene. Que disfrute de su estancia.')),
      ME('ありがとうございます。', L('谢谢。', 'Thank you.', 'Gracias.'), ['いただきます。', `お${R('待', 'ま')}たせしました。`])
    ]
  },
  143: {
    id: 'ja-h15',
    type: 'dialog',
    emoji: '🏢',
    title: L('隐藏题 ⑮：在区政府办手续', 'Hidden challenge ⑮: Paperwork at the ward office', 'Reto oculto ⑮: Trámites en la oficina del distrito'),
    intro: L('你刚搬家，去区政府交迁入申报。先听一遍，再选出你该说的话。', "You've just moved and go to the ward office to file a moving-in notice. Listen first, then choose what to say.", 'Te acabas de mudar y vas a la oficina del distrito a empadronarte. Escucha primero y luego elige qué decir.'),
    lines: [
      A(`${R('次', 'つぎ')}の${R('方', 'かた')}、どうぞ。`, L('下一位，请。', 'Next, please.', 'El siguiente, por favor.')),
      ME(`${R('引', 'ひ')}っ${R('越', 'こ')}したので、${R('転入届', 'てんにゅうとどけ')}を${R('出', 'だ')}したいです。`, L('我搬家了，想交迁入申报。', "I've moved, so I'd like to file a moving-in notice.", 'Me he mudado y quiero empadronarme.'), [`${R('引', 'ひ')}っ${R('越', 'こ')}したので、${R('転入届', 'てんにゅうとどけ')}を${R('出', 'だ')}すたいです。`, `${R('引', 'ひ')}っ${R('越', 'こ')}したので、${R('転入届', 'てんにゅうとどけ')}が${R('出', 'だ')}したいでした。`]),
      A(`${R('在留', 'ざいりゅう')}カードはありますか？`, L('有在留卡吗？', 'Do you have your residence card?', '¿Tiene la tarjeta de residencia?')),
      ME('はい、これです。', L('有，这个。', 'Yes, here it is.', 'Sí, aquí está.'), ['いいえ、これです。', 'はい、これでした。']),
      A(`では、この${R('申込書', 'もうしこみしょ')}に${R('記入', 'きにゅう')}してください。`, L('那么请填写这张申请表。', 'Then please fill in this form.', 'Entonces rellene este formulario, por favor.')),
      ME(`すみません、ここは${R('何', 'なに')}を${R('書', 'か')}きますか？`, L('不好意思，这里写什么？', 'Excuse me, what do I write here?', 'Perdone, ¿qué escribo aquí?'), [`すみません、ここは${R('何', 'なに')}が${R('書', 'か')}きますか？`, `すみません、ここを${R('何', 'なに')}は${R('書', 'か')}きますか？`]),
      A(`${R('新', 'あたら')}しい${R('住所', 'じゅうしょ')}と${R('電話番号', 'でんわばんごう')}を${R('書', 'か')}いてください。`, L('请写新住址和电话号码。', 'Please write your new address and phone number.', 'Escriba su nueva dirección y su número de teléfono.')),
      ME('わかりました。ありがとうございます。', L('明白了，谢谢。', 'I see. Thank you.', 'Entendido. Gracias.'), ['いただきます。', 'わかりました。ごちそうさまでした。'])
    ]
  },
  153: {
    id: 'ja-h16',
    type: 'dialog',
    emoji: '🎬',
    title: L('隐藏题 ⑯：约朋友看电影', 'Hidden challenge ⑯: Making plans with a friend', 'Reto oculto ⑯: Quedar con un amigo'),
    intro: L('朋友约你周末去看电影。先听一遍，再选出你该说的话。', 'A friend invites you to a film at the weekend. Listen first, then choose what to say.', 'Un amigo te invita al cine el fin de semana. Escucha primero y luego elige qué decir.'),
    lines: [
      A(`${R('今度', 'こんど')}の${R('土曜日', 'どようび')}は${R('暇', 'ひま')}ですか？`, L('这周六有空吗？', 'Are you free this Saturday?', '¿Estás libre este sábado?')),
      ME(`はい、${R('午後', 'ごご')}なら${R('大丈夫', 'だいじょうぶ')}です。`, L('有，下午的话没问题。', 'Yes, the afternoon is fine.', 'Sí, por la tarde me va bien.'), [`いいえ、${R('午後', 'ごご')}なら${R('大丈夫', 'だいじょうぶ')}です。`, `はい、${R('午後', 'ごご')}なら${R('大丈夫', 'だいじょうぶ')}でした。`]),
      A(`じゃあ、${R('一緒', 'いっしょ')}に${R('映画', 'えいが')}を${R('見', 'み')}ませんか？`, L('那一起去看电影吧？', 'Then shall we see a film together?', 'Entonces, ¿vemos una película juntos?')),
      ME(`いいですね。${R('何時', 'なんじ')}に${R('会', 'あ')}いますか？`, L('好啊。几点见？', 'Sounds good. What time shall we meet?', 'Buena idea. ¿A qué hora quedamos?'), [`いいですね。${R('何時', 'なんじ')}を${R('会', 'あ')}いますか？`, `いいですね。${R('何時', 'なんじ')}に${R('会', 'あ')}いましたか？`]),
      A(`${R('二時', 'にじ')}に${R('駅', 'えき')}の${R('前', 'まえ')}はどうですか？`, L('两点在车站前面怎么样？', 'How about two o\'clock in front of the station?', '¿Qué tal a las dos delante de la estación?')),
      ME(`${R('大丈夫', 'だいじょうぶ')}です。じゃあ、${R('土曜日', 'どようび')}に。`, L('没问题。那周六见。', "That's fine. See you on Saturday, then.", 'Perfecto. Hasta el sábado, entonces.'), [`${R('大丈夫', 'だいじょうぶ')}でした。じゃあ、${R('土曜日', 'どようび')}を。`, `${R('大丈夫', 'だいじょうぶ')}です。じゃあ、${R('日曜日', 'にちようび')}でした。`]),
      A(`${R('楽', 'たの')}しみにしています。`, L('我很期待。', "I'm looking forward to it.", 'Tengo muchas ganas.')),
      ME(`${R('私', 'わたし')}もです。またね！`, L('我也是。回头见！', 'Me too. See you!', '¡Yo también! ¡Hasta luego!'), [`${R('私', 'わたし')}をです。またね！`, `${R('私', 'わたし')}もです。いただきます！`])
    ]
  },
  163: {
    id: 'ja-h17',
    type: 'write',
    emoji: '👨‍👩‍👧',
    title: L('隐藏题 ⑰：介绍我的家人', 'Hidden challenge ⑰: My family', 'Reto oculto ⑰: Mi familia'),
    intro: L('用数字和量词介绍你的家人。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的家人，让 AI 批改。', 'Describe your family with numbers and counters. First build 3 sentences; with an API key you can also write about your own family and get AI feedback.', 'Describe a tu familia con números y contadores. Primero forma 3 frases; con una clave de API también puedes escribir sobre la tuya y recibir correcciones de la IA.'),
    task: L('写 3–4 句话介绍你的家人：几口人、都有谁、多大了。', 'Write 3–4 sentences about your family: how many people, who they are, and how old they are.', 'Escribe 3–4 frases sobre tu familia: cuántos sois, quiénes son y qué edad tienen.'),
    items: [
      { mean: L('我家有四口人。', 'There are four people in my family.', 'Somos cuatro en mi familia.'), tiles: [R('私', 'わたし'), 'の', R('家族', 'かぞく'), 'は', R('四人', 'よにん'), 'です。'], extra: ['を', `${R('四', 'よっ')}つ`] },
      { mean: L('我有一个哥哥。', 'I have one older brother.', 'Tengo un hermano mayor.'), tiles: [R('兄', 'あに'), 'が', R('一人', 'ひとり'), 'います。'], extra: ['を', 'あります。'] },
      { mean: L('哥哥比我大三岁。', 'My brother is three years older than me.', 'Mi hermano es tres años mayor que yo.'), tiles: [R('兄', 'あに'), 'は', R('私', 'わたし'), 'より', R('三歳', 'さんさい'), `${R('上', 'うえ')}です。`], extra: ['から', `${R('三', 'みっ')}つ`] }
    ]
  },
  173: {
    id: 'ja-h18',
    type: 'dialog',
    emoji: '📖',
    title: L('隐藏题 ⑱：在图书馆借书', 'Hidden challenge ⑱: Borrowing books at the library', 'Reto oculto ⑱: Sacar libros de la biblioteca'),
    intro: L('你第一次去图书馆借书。先听一遍，再选出你该说的话。', 'You go to the library to borrow books for the first time. Listen first, then choose what to say.', 'Vas por primera vez a la biblioteca a sacar libros. Escucha primero y luego elige qué decir.'),
    lines: [
      A(`${R('何', 'なに')}かお${R('探', 'さが')}しですか？`, L('在找什么吗？', 'Are you looking for something?', '¿Busca algo?')),
      ME(`${R('日本', 'にほん')}の${R('歴史', 'れきし')}の${R('本', 'ほん')}を${R('探', 'さが')}しています。`, L('我在找日本历史的书。', "I'm looking for books on Japanese history.", 'Busco libros de historia de Japón.'), [`${R('日本', 'にほん')}の${R('歴史', 'れきし')}の${R('本', 'ほん')}が${R('探', 'さが')}しています。`, `${R('日本', 'にほん')}の${R('歴史', 'れきし')}の${R('本', 'ほん')}を${R('探', 'さが')}すています。`]),
      A(`それなら、${R('二階', 'にかい')}にありますよ。`, L('那样的话，在二楼。', "Then they're on the next floor up.", 'Entonces están en el piso de arriba.')),
      ME(`${R('何冊', 'なんさつ')}${R('借', 'か')}りられますか？`, L('能借几本？', 'How many can I borrow?', '¿Cuántos puedo sacar?'), [`${R('何冊', 'なんさつ')}${R('借', 'か')}りるられますか？`, `${R('何冊', 'なんさつ')}${R('借', 'か')}りられましたか？`]),
      A(`${R('五冊', 'ごさつ')}まで${R('借', 'か')}りられます。${R('二週間', 'にしゅうかん')}で${R('返', 'かえ')}してください。`, L('最多五本，请两周内归还。', 'Up to five. Please return them within two weeks.', 'Hasta cinco. Devuélvalos en dos semanas.')),
      ME(`わかりました。カードを${R('作', 'つく')}りたいです。`, L('知道了。我想办一张卡。', "I see. I'd like to get a library card.", 'Entendido. Quiero hacerme el carné.'), [`わかりました。カードを${R('作', 'つく')}るたいです。`, `わかりました。カードが${R('作', 'つく')}りたいでした。`]),
      A(`では、この${R('紙', 'かみ')}に${R('名前', 'なまえ')}と${R('住所', 'じゅうしょ')}を${R('書', 'か')}いてください。`, L('那请在这张纸上写名字和地址。', 'Then please write your name and address on this form.', 'Entonces escriba su nombre y dirección en esta hoja.')),
      ME(`はい、${R('書', 'か')}きます。`, L('好的，我写。', "OK, I'll fill it in.", 'Vale, lo relleno.'), [`いいえ、${R('書', 'か')}きます。`, `はい、${R('書', 'か')}くます。`])
    ]
  },
  183: {
    id: 'ja-h19',
    type: 'write',
    emoji: '🌤️',
    title: L('隐藏题 ⑲：我的周末', 'Hidden challenge ⑲: My weekend', 'Reto oculto ⑲: Mi fin de semana'),
    intro: L('用动词的过去形说说你的周末。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的周末，让 AI 批改。', 'Talk about your weekend with past-tense verbs. First build 3 sentences; with an API key you can also write about your own weekend and get AI feedback.', 'Cuenta tu fin de semana con verbos en pasado. Primero forma 3 frases; con una clave de API también puedes escribir sobre el tuyo y recibir correcciones de la IA.'),
    task: L('写 3–4 句话：周末做了什么、和谁一起、觉得怎么样。', 'Write 3–4 sentences: what you did at the weekend, who with, and how it was.', 'Escribe 3–4 frases: qué hiciste el fin de semana, con quién y qué tal fue.'),
    items: [
      { mean: L('周末我和朋友见了面。', 'At the weekend I met a friend.', 'El fin de semana quedé con un amigo.'), tiles: [R('週末', 'しゅうまつ'), 'は', R('友達', 'ともだち'), 'に', `${R('会', 'あ')}いました。`], extra: ['を', `${R('会', 'あ')}います。`] },
      { mean: L('我们一起吃了饭。', 'We had a meal together.', 'Comimos juntos.'), tiles: [`${R('一緒', 'いっしょ')}に`, R('ご飯', 'ごはん'), 'を', `${R('食', 'た')}べました。`], extra: ['が', `${R('食', 'た')}べたです。`] },
      { mean: L('非常开心。', 'It was a lot of fun.', 'Fue muy divertido.'), tiles: ['とても', `${R('楽', 'たの')}しかったです。`], extra: [`${R('楽', 'たの')}しいでした。`, 'を'] }
    ]
  },
  193: {
    id: 'ja-h20',
    type: 'write',
    emoji: '⭐',
    title: L('隐藏题 ⑳：推荐一家店', 'Hidden challenge ⑳: A shop I recommend', 'Reto oculto ⑳: Una tienda que recomiendo'),
    intro: L('最后一道隐藏题：用形容词和副词推荐一家你喜欢的店。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的推荐，让 AI 批改。', 'The last hidden challenge: recommend a shop you like, using adjectives and adverbs. First build 3 sentences; with an API key you can also write your own recommendation and get AI feedback.', 'El último reto oculto: recomienda una tienda que te guste con adjetivos y adverbios. Primero forma 3 frases; con una clave de API también puedes escribir la tuya y recibir correcciones de la IA.'),
    task: L('写 3–4 句话推荐一家店：在哪里、怎么样、为什么推荐。', 'Write 3–4 sentences recommending a shop: where it is, what it is like, and why you recommend it.', 'Escribe 3–4 frases recomendando una tienda: dónde está, cómo es y por qué la recomiendas.'),
    items: [
      { mean: L('这家店又便宜又好吃。', 'This place is cheap and the food is good.', 'Este sitio es barato y la comida está rica.'), tiles: ['この', R('店', 'みせ'), 'は', `${R('安', 'やす')}くて`, 'おいしいです。'], extra: [`${R('安', 'やす')}いで`, 'を'] },
      { mean: L('店员非常亲切。', 'The staff are very kind.', 'Los empleados son muy amables.'), tiles: [R('店員', 'てんいん'), 'さんは', 'とても', `${R('親切', 'しんせつ')}です。`], extra: ['を', `${R('親切', 'しんせつ')}いです。`] },
      { mean: L('一定要去一次。', 'You should definitely go once.', 'Tienes que ir alguna vez.'), tiles: ['ぜひ', R('一度', 'いちど'), `${R('行', 'い')}ってみてください。`], extra: [`${R('行', 'い')}くみてください。`, 'を'] }
    ]
  }
};

/** 对话句的录音地址 */
export const hiddenAudio = (id, i, lang = 'ja') => `/audio/hidden/${lang}/${id}_${i}.mp3`;
