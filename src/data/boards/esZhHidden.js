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
  ])
};

export const ES_HIDDEN = { ...ES_PART1_HIDDEN, ...ES_PART2_HIDDEN };
