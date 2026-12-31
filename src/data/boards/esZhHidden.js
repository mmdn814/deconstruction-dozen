// 西语飞行棋（中文母语版）的隐藏题：一个大关的格子全部过关后出现，选做，做完得一张特别明信片。
// 对话题：先听整段，再一句一句选出「我」该说的话。录音：对方 es-ES-AlvaroNeural，我 es-ES-ElviraNeural（scripts/hidden-audio.py）。
// 写作题：看意思拼句子；设置了 API Key 还可以自己写，AI 批改。键是大关的第一格（zone.from）。
// 为了和日语共用同一套界面，句子放在 ja 字段（这里是西语），意思只写中文。
const Z = (zh) => ({ zh });
const A = (ja, zh) => ({ who: 'a', ja, mean: Z(zh) });
const ME = (ja, zh, wrong) => ({ who: 'me', ja, mean: Z(zh), wrong });
const W = (zh, tiles, extra) => ({ mean: Z(zh), tiles, extra, spaced: true });

const dialog = (id, emoji, title, intro, lines) => ({ id, lang: 'es', type: 'dialog', emoji, title: Z(title), intro: Z(intro), lines });
const write = (id, emoji, title, intro, task, items) => ({ id, lang: 'es', type: 'write', emoji, title: Z(title), intro: Z(intro), task: Z(task), items });

export const ES_PART1_HIDDEN = {
  1: dialog('es-h1', '👋', '隐藏题 ①：初次见面', '你第一次见到卡洛斯。先听一遍整段对话，再一句一句选出你该说的话。', [
    A('¡Hola! Me llamo Carlos.', '你好！我叫卡洛斯。'),
    ME('Hola, me llamo Li. Encantada.', '你好，我叫李。很高兴认识你。', ['Hola, me llama Li. Encantada.', 'Hola, yo llamo Li. Encantada.']),
    A('Encantado. ¿De dónde eres?', '很高兴认识你。你是哪里人？'),
    ME('Soy de China.', '我来自中国。', ['Estoy de China.', 'Soy en China.']),
    A('¡Bienvenida! ¿Qué tal?', '欢迎！你好吗？'),
    ME('Muy bien, gracias.', '很好，谢谢。', ['Muy bueno, gracias.', 'Mucho bien, gracias.'])
  ]),
  12: write('es-h2', '✍️', '隐藏题 ②：写自我介绍', '用学过的 ser 句介绍自己。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的介绍，让 AI 批改。', '用西语写 3 句话介绍自己：你是谁、做什么工作、一样你的东西。', [
    W('我是学生。', ['Soy', 'estudiante.'], ['Es', 'Estoy']),
    W('我的老师很亲切。', ['Mi', 'profesora', 'es', 'amable.'], ['está', 'son']),
    W('这是我的包。', ['Este', 'es', 'mi', 'bolso.'], ['mía', 'está'])
  ]),
  25: dialog('es-h3', '☕', '隐藏题 ③：在咖啡馆', '你在马德里的咖啡馆点咖啡。先听一遍，再选出你该说的话。', [
    A('Hola, ¿qué te pongo?', '你好，要点什么？'),
    ME('Un café con leche, por favor.', '请给我一杯拿铁。', ['Uno café con leche, por favor.', 'Un café de leche, por favor.']),
    A('Muy bien. ¿Algo más?', '好的。还要别的吗？'),
    ME('Sí, una tostada. ¿Puedo pagar con tarjeta?', '要，一份吐司。可以刷卡吗？', ['Sí, una tostada. ¿Puedo pago con tarjeta?', 'Sí, una tostada. ¿Puede pagar yo con tarjeta?']),
    A('Claro. Son tres euros.', '当然。一共三欧元。'),
    ME('Aquí tiene. ¡Gracias!', '给您。谢谢！', ['Aquí tienes usted. ¡Gracias!', 'Aquí tiene. ¡Gracia!'])
  ]),
  35: write('es-h4', '🗓️', '隐藏题 ④：昨天、今天、明天', '用学过的时态说说昨天、今天和明天。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的，让 AI 批改。', '用西语写 3 句话：昨天做了什么、现在在做什么、明天打算做什么。', [
    W('我昨天去了公园。', ['Ayer', 'fui', 'al', 'parque.'], ['voy', 'iba']),
    W('我现在在学西语。', ['Ahora', 'estoy', 'estudiando', 'español.'], ['soy', 'estudio']),
    W('我明天要去见一个朋友。', ['Mañana', 'voy', 'a', 'ver', 'a', 'un', 'amigo.'], ['vas', 'viendo'])
  ])
};

export const ES_PART2_HIDDEN = {
  43: dialog('es-h5', '🍽️', '隐藏题 ⑤：在餐厅点菜', '你和朋友去餐厅吃晚饭。先听一遍，再选出你该说的话。', [
    A('Buenas noches. ¿Tienen reserva?', '晚上好。有预订吗？'),
    ME('Sí, una mesa para dos a nombre de Li.', '有，两个人，名字是李。', ['Sí, una mesa por dos a nombre de Li.', 'Sí, un mesa para dos a nombre de Li.']),
    A('Por aquí, por favor. ¿Qué van a tomar?', '这边请。你们要点什么？'),
    ME('Para mí, el menú del día, por favor.', '我要今日套餐。', ['Por mí, el menú del día, por favor.', 'Para yo, el menú del día, por favor.']),
    A('¿Y para beber?', '喝点什么呢？'),
    ME('Agua sin gas, por favor.', '请给我普通水。', ['Agua sin gas, para favor.', 'Agua de sin gas, por favor.']),
    A('¿Algo más?', '还要别的吗？'),
    ME('No, gracias. La cuenta, por favor.', '不用了，谢谢。请结账。', ['No, gracias. El cuenta, por favor.', 'No, gracia. La cuenta, por favor.'])
  ]),
  53: dialog('es-h6', '👕', '隐藏题 ⑥：买衣服', '你在服装店看中一件夹克。先听一遍，再选出你该说的话。', [
    A('Hola, ¿te puedo ayudar?', '你好，需要帮忙吗？'),
    ME('Sí, ¿tienen esta chaqueta en talla mediana?', '有，这件夹克有中号吗？', ['Sí, ¿tienen esta chaqueta en talla medio?', 'Sí, ¿tiene estas chaqueta en talla mediana?']),
    A('Sí, aquí la tienes.', '有，给你。'),
    ME('¿Me la puedo probar?', '我可以试穿吗？', ['¿Me lo puedo probar?', '¿Puedo me la probar?']),
    A('Claro, el probador está allí.', '当然，试衣间在那边。'),
    ME('Me queda bien. ¿Cuánto cuesta?', '很合身。多少钱？', ['Me queda bueno. ¿Cuánto cuesta?', 'Me queda bien. ¿Cuánto cuestan ella?']),
    A('Cuarenta euros. Hoy tiene un veinte por ciento de descuento.', '四十欧元。今天打八折。'),
    ME('¡Qué bien! Me la llevo.', '太好了！我买了。', ['¡Qué bien! Me lo llevo.', '¡Qué bueno! La me llevo.'])
  ]),
  63: dialog('es-h7', '🚉', '隐藏题 ⑦：问路', '你在车站想去博物馆，问了一个路人。先听一遍，再选出你该说的话。', [
    A('Hola, ¿te ayudo?', '你好，需要帮忙吗？'),
    ME('Sí, por favor. ¿Cómo llego al museo?', '是的，麻烦了。去博物馆怎么走？', ['Sí, por favor. ¿Cómo llego a el museo?', 'Sí, por favor. ¿Cómo llegar yo al museo?']),
    A('Sigue todo recto y gira a la derecha en el semáforo.', '一直往前走，在红绿灯处右转。'),
    ME('¿Está lejos de aquí?', '离这里远吗？', ['¿Es lejos de aquí?', '¿Está lejos por aquí?']),
    A('No, son unos diez minutos andando.', '不远，走路大概十分钟。'),
    ME('¿Puedo ir en autobús?', '可以坐公交去吗？', ['¿Puedo ir con autobús?', '¿Puedo voy en autobús?']),
    A('Sí, el autobús número cinco para delante del museo.', '可以，五路公交停在博物馆门口。'),
    ME('¡Muchas gracias!', '非常感谢！', ['¡Muchos gracias!', '¡Mucha gracias!'])
  ]),
  73: write('es-h8', '🏠', '隐藏题 ⑧：介绍我的房间', '用学过的词介绍你的房间。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的房间，让 AI 批改。', '用西语写 3 句话介绍你的房间或家：大小、里面有什么、附近有什么。', [
    W('我的房间很小，但很舒适。', ['Mi', 'habitación', 'es', 'pequeña', 'pero', 'acogedora.'], ['está', 'pequeño']),
    W('窗户旁边有一张书桌。', ['Hay', 'un', 'escritorio', 'al', 'lado', 'de', 'la', 'ventana.'], ['Está', 'del']),
    W('我家附近有一个公园。', ['Cerca', 'de', 'mi', 'casa', 'hay', 'un', 'parque.'], ['está', 'una'])
  ]),
  83: dialog('es-h9', '🏥', '隐藏题 ⑨：看病', '你感冒了，去看医生。先听一遍，再选出你该说的话。', [
    A('Buenos días. ¿Qué le pasa?', '早上好。您哪里不舒服？'),
    ME('Me duele la garganta y tengo fiebre.', '我嗓子疼，还发烧。', ['Me duelen la garganta y tengo fiebre.', 'Me duele la garganta y estoy fiebre.']),
    A('¿Desde cuándo?', '从什么时候开始的？'),
    ME('Desde ayer por la noche.', '从昨天晚上开始。', ['Desde ayer por noche.', 'Desde ayer en noche.']),
    A('Es un resfriado. Tómese esta pastilla tres veces al día.', '是感冒。这个药一天吃三次。'),
    ME('¿Antes o después de comer?', '饭前还是饭后吃？', ['¿Antes o después de come?', '¿Antes o después comer de?']),
    A('Después de comer. Y descanse mucho.', '饭后吃。还要多休息。'),
    ME('Muchas gracias, doctora.', '非常感谢，医生。', ['Muchos gracias, doctora.', 'Mucho gracias, doctora.'])
  ]),
  93: dialog('es-h10', '📞', '隐藏题 ⑩：打电话请病假', '你发烧了，早上给公司打电话。先听一遍，再选出你该说的话。', [
    A('Buenos días, empresa Sol, ¿dígame?', '早上好，太阳公司，请讲。'),
    ME('Hola, soy Li, del departamento de ventas.', '你好，我是销售部的李。', ['Hola, estoy Li, del departamento de ventas.', 'Hola, soy Li, de la departamento de ventas.']),
    A('Hola, Li. ¿Qué tal?', '你好，李。怎么了？'),
    ME('Tengo fiebre y hoy no puedo ir a trabajar.', '我发烧了，今天没法去上班。', ['Tengo fiebre y hoy no puedo voy a trabajar.', 'Estoy fiebre y hoy no puedo ir a trabajar.']),
    A('Vaya, lo siento. ¿Tienes alguna reunión hoy?', '哎呀，真遗憾。你今天有会吗？'),
    ME('Sí, a las diez. ¿Puede avisar a mi jefe?', '有，十点。您能告诉我的上司吗？', ['Sí, a las diez. ¿Puede avisa a mi jefe?', 'Sí, en las diez. ¿Puede avisar mi jefe a?']),
    A('Claro. Que te mejores.', '当然。早日康复。'),
    ME('Gracias. Hasta mañana.', '谢谢。明天见。', ['Gracias. Hasta la mañana.', 'Gracia. Hasta mañana.'])
  ]),
  103: write('es-h11', '📚', '隐藏题 ⑪：我为什么学西语', '说说你学西语的原因和方法。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的理由，让 AI 批改。', '用西语写 3–4 句话：你为什么学西语、怎么学、以后想做什么。', [
    W('我喜欢西班牙电影。', ['Me', 'gustan', 'las', 'películas', 'españolas.'], ['gusta', 'españoles']),
    W('我每天学三十分钟西语。', ['Estudio', 'español', 'treinta', 'minutos', 'cada', 'día.'], ['Estudia', 'todos']),
    W('我明年想去西班牙。', ['El', 'año', 'que', 'viene', 'quiero', 'ir', 'a', 'España.'], ['quiere', 'en'])
  ]),
  113: dialog('es-h12', '🏨', '隐藏题 ⑫：酒店入住', '旅行时你到了酒店前台。先听一遍，再选出你该说的话。', [
    A('Buenas tardes. ¿En qué puedo ayudarle?', '下午好，有什么可以帮您？'),
    ME('Tengo una reserva a nombre de Li.', '我有预订，名字是李。', ['Tengo un reserva a nombre de Li.', 'Tengo una reserva en nombre a Li.']),
    A('Sí, una habitación doble para dos noches.', '好的，双人间两晚。'),
    ME('¿A qué hora es el desayuno?', '早餐几点？', ['¿A qué hora está el desayuno?', '¿Qué hora a es el desayuno?']),
    A('De siete a diez.', '七点到十点。'),
    ME('¿Cuál es la contraseña del wifi?', '无线网密码是什么？', ['¿Qué es la contraseña del wifi?', '¿Cuál es la contraseña de el wifi?']),
    A('Está en la tarjeta de la habitación. ¡Que disfrute de su estancia!', '写在您的房卡上。祝您入住愉快！'),
    ME('Muchas gracias.', '非常感谢。', ['Muchas gracia.', 'Mucha gracias.'])
  ]),
  123: dialog('es-h13', '👮', '隐藏题 ⑬：去警察局报案', '你的包被偷了，你去警察局报案。先听一遍，再选出你该说的话。', [
    A('Buenos días. ¿Qué le ha pasado?', '早上好。发生什么事了？'),
    ME('Me han robado el bolso.', '我的包被偷了。', ['Me han robada el bolso.', 'Me ha robado el bolso yo.']),
    A('¿Dónde ha ocurrido?', '在哪里发生的？'),
    ME('En la estación, esta mañana.', '今天早上在车站。', ['En la estación, esta la mañana.', 'A la estación, en esta mañana.']),
    A('¿Qué llevaba en el bolso?', '包里有什么？'),
    ME('La cartera y el pasaporte.', '钱包和护照。', ['El cartera y el pasaporte.', 'La cartera y la pasaporte.']),
    A('Rellene este formulario, por favor.', '请填写这张表。'),
    ME('Vale. ¿Tiene un bolígrafo?', '好的。您有笔吗？', ['Vale. ¿Tiene una bolígrafo?', 'Vale. ¿Tienes usted un bolígrafo?'])
  ]),
  133: dialog('es-h14', '🎬', '隐藏题 ⑭：约朋友看电影', '朋友约你周末去看电影。先听一遍，再选出你该说的话。', [
    A('¿Estás libre el sábado?', '你星期六有空吗？'),
    ME('Sí, estoy libre por la tarde.', '有，下午有空。', ['Sí, soy libre por la tarde.', 'Sí, estoy libre en la tarde de.']),
    A('¿Quieres ir al cine?', '想去看电影吗？'),
    ME('¡Genial! ¿A qué hora?', '好啊！几点？', ['¡Genial! ¿En qué hora?', '¡Genial! ¿A qué horas es?']),
    A('¿Qué tal a las cinco en la plaza?', '五点在广场怎么样？'),
    ME('Perfecto. ¡Nos vemos el sábado!', '好，星期六见！', ['Perfecto. ¡Nos vemos en sábado!', 'Perfecto. ¡Nos ven el sábado!']),
    A('Vale, ¡qué ganas!', '好，好期待！'),
    ME('¡Yo también!', '我也是！', ['¡Yo tampoco!', '¡Mí también!'])
  ]),
  143: write('es-h15', '👨‍👩‍👧', '隐藏题 ⑮：介绍我的家人', '用数字和学过的词介绍你的家人。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的家人，让 AI 批改。', '用西语写 3–4 句话介绍你的家人：几口人、都有谁、多大了。', [
    W('我家有四口人。', ['En', 'mi', 'familia', 'somos', 'cuatro.'], ['son', 'cuatros']),
    W('我有一个哥哥。', ['Tengo', 'un', 'hermano', 'mayor.'], ['Tiene', 'una']),
    W('他比我大三岁。', ['Tiene', 'tres', 'años', 'más', 'que', 'yo.'], ['Es', 'de'])
  ]),
  153: dialog('es-h16', '📖', '隐藏题 ⑯：在图书馆借书', '你第一次去图书馆借书。先听一遍，再选出你该说的话。', [
    A('Hola, ¿te puedo ayudar?', '你好，需要帮忙吗？'),
    ME('Busco libros de gramática española.', '我在找西语语法的书。', ['Busco libros de gramática español.', 'Buscando libros de gramática española.']),
    A('Están en la segunda planta.', '在二楼。'),
    ME('¿Cuántos libros puedo llevarme?', '我能借几本书？', ['¿Cuánto libros puedo llevarme?', '¿Cuántos libros puedo llevarme yo me?']),
    A('Cinco libros, durante dos semanas.', '五本，可以借两周。'),
    ME('Quiero hacerme el carné de la biblioteca.', '我想办一张借书卡。', ['Quiero hacer me el carné de la biblioteca.', 'Quiero hacerme la carné de la biblioteca.']),
    A('Claro. Rellena este formulario, por favor.', '好的，请填写这张表。'),
    ME('Vale. Aquí tienes.', '好的，给你。', ['Vale. Aquí tengo.', 'Vale. Aquí tienes tú él.'])
  ]),
  163: write('es-h17', '🌤️', '隐藏题 ⑰：我的周末', '用动词的过去时说说你的周末。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的周末，让 AI 批改。', '用西语写 3–4 句话：周末做了什么、和谁一起、觉得怎么样。', [
    W('周末我见了一个朋友。', ['El', 'fin', 'de', 'semana', 'vi', 'a', 'un', 'amigo.'], ['veo', 'con']),
    W('我们一起吃了午饭。', ['Comimos', 'juntos.'], ['Comemos', 'junto']),
    W('非常开心。', ['Fue', 'muy', 'divertido.'], ['Era', 'mucho'])
  ]),
  173: write('es-h18', '⭐', '隐藏题 ⑱：推荐一家店', '最后一道隐藏题：用形容词和副词推荐一家你喜欢的店。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的推荐，让 AI 批改。', '用西语写 3–4 句话推荐一家店：在哪里、怎么样、为什么推荐。', [
    W('这家餐厅又便宜又好吃。', ['Este', 'restaurante', 'es', 'barato', 'y', 'muy', 'rico.'], ['está', 'barata']),
    W('店员非常友好。', ['Los', 'camareros', 'son', 'muy', 'amables.'], ['están', 'amable']),
    W('你一定要去试试。', ['Tienes', 'que', 'probarlo', 'sin', 'duda.'], ['Tiene', 'probar'])
  ])
};

export const ES_HIDDEN = { ...ES_PART1_HIDDEN, ...ES_PART2_HIDDEN };
