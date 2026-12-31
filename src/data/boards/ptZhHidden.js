// 葡语（巴西）飞行棋（中文母语版）的隐藏题：一个大关的格子全部过关后出现，选做，做完得一张特别明信片。
// 对话题：先听整段，再一句一句选出「我」该说的话。录音：对方 pt-BR-AntonioNeural，我 pt-BR-FranciscaNeural（scripts/hidden-audio.py）。
// 写作题：看意思拼句子；设置了 API Key 还可以自己写，AI 批改。键是大关的第一格（zone.from）。
// 为了和日语共用同一套界面，句子放在 ja 字段（这里是葡语），意思只写中文。
const Z = (zh) => ({ zh });
const A = (ja, zh) => ({ who: 'a', ja, mean: Z(zh) });
const ME = (ja, zh, wrong) => ({ who: 'me', ja, mean: Z(zh), wrong });
const W = (zh, tiles, extra) => ({ mean: Z(zh), tiles, extra, spaced: true });

const dialog = (id, emoji, title, intro, lines) => ({ id, lang: 'pt', type: 'dialog', emoji, title: Z(title), intro: Z(intro), lines });
const write = (id, emoji, title, intro, task, items) => ({ id, lang: 'pt', type: 'write', emoji, title: Z(title), intro: Z(intro), task: Z(task), items });

export const PT_PART1_HIDDEN = {
  1: dialog('pt-h1', '👋', '隐藏题 ①：初次见面', '你第一次见到佩德罗。先听一遍整段对话，再一句一句选出你该说的话。', [
    A('Oi! Eu sou o Pedro.', '你好！我是佩德罗。'),
    ME('Oi, eu sou a Li. Muito prazer.', '你好，我是李。很高兴认识你。', ['Oi, eu é a Li. Muito prazer.', 'Oi, eu sou a Li. Muita prazer.']),
    A('O prazer é meu. De onde você é?', '我也很高兴认识你。你是哪里人？'),
    ME('Eu sou da China.', '我来自中国。', ['Eu estou da China.', 'Eu sou de a China.']),
    A('Seja bem-vinda! Tudo bem?', '欢迎！你好吗？'),
    ME('Tudo bem, obrigada.', '很好，谢谢。', ['Tudo bem, obrigada você.', 'Tudo bem, obrigadas.'])
  ]),
  12: write('pt-h2', '✍️', '隐藏题 ②：写自我介绍', '用学过的 ser 句介绍自己。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的介绍，让 AI 批改。', '用葡语写 3 句话介绍自己：你是谁、做什么工作、一样你的东西。', [
    W('我是学生。', ['Eu', 'sou', 'estudante.'], ['é', 'estou']),
    W('我的老师很亲切。', ['A', 'minha', 'professora', 'é', 'gentil.'], ['está', 'meu']),
    W('这是我的包。', ['Esta', 'é', 'a', 'minha', 'bolsa.'], ['está', 'meu'])
  ]),
  25: dialog('pt-h3', '☕', '隐藏题 ③：在咖啡馆', '你在圣保罗的咖啡馆点咖啡。先听一遍，再选出你该说的话。', [
    A('Oi, o que vai ser?', '你好，要点什么？'),
    ME('Um cafezinho, por favor.', '请给我一杯小咖啡。', ['Uma cafezinho, por favor.', 'Um cafezinho, para favor.']),
    A('Mais alguma coisa?', '还要别的吗？'),
    ME('Um pão de queijo. Posso pagar com cartão?', '一个奶酪面包。可以刷卡吗？', ['Um pão de queijo. Posso pago com cartão?', 'Um pão de queijo. Pode pagar eu com cartão?']),
    A('Claro. São dez reais.', '当然。一共十雷亚尔。'),
    ME('Aqui está. Obrigada!', '给您。谢谢！', ['Aqui é. Obrigada!', 'Aqui está. Obrigados!'])
  ]),
  35: write('pt-h4', '🗓️', '隐藏题 ④：昨天、今天、明天', '用学过的时态说说昨天、今天和明天。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的，让 AI 批改。', '用葡语写 3 句话：昨天做了什么、现在在做什么、明天打算做什么。', [
    W('我昨天去了公园。', ['Ontem', 'eu', 'fui', 'ao', 'parque.'], ['vou', 'ia']),
    W('我现在在学葡语。', ['Agora', 'estou', 'estudando', 'português.'], ['sou', 'estudo']),
    W('我明天要去见一个朋友。', ['Amanhã', 'vou', 'encontrar', 'um', 'amigo.'], ['vai', 'encontrando'])
  ])
};

export const PT_PART2_HIDDEN = {
  43: dialog('pt-h5', '🍽️', '隐藏题 ⑤：在餐厅点菜', '你和朋友去餐厅吃晚饭。先听一遍，再选出你该说的话。', [
    A('Boa noite. Vocês têm reserva?', '晚上好。有预订吗？'),
    ME('Sim, uma mesa para dois no nome de Li.', '有，两个人，名字是李。', ['Sim, uma mesa por dois no nome de Li.', 'Sim, um mesa para dois no nome de Li.']),
    A('Por aqui, por favor. O que vocês vão pedir?', '这边请。你们要点什么？'),
    ME('Para mim, o prato do dia, por favor.', '我要今日特餐。', ['Por mim, o prato do dia, por favor.', 'Para eu, o prato do dia, por favor.']),
    A('E para beber?', '喝点什么呢？'),
    ME('Um suco de laranja, por favor.', '请给我一杯橙汁。', ['Um suco do laranja, por favor.', 'Uma suco de laranja, por favor.']),
    A('Mais alguma coisa?', '还要别的吗？'),
    ME('Não, obrigada. A conta, por favor.', '不用了，谢谢。请结账。', ['Não, obrigada. O conta, por favor.', 'Não, obrigada. A conta, para favor.'])
  ]),
  53: dialog('pt-h6', '👕', '隐藏题 ⑥：买衣服', '你在服装店看中一件夹克。先听一遍，再选出你该说的话。', [
    A('Oi, posso ajudar?', '你好，需要帮忙吗？'),
    ME('Sim, vocês têm esta jaqueta no tamanho M?', '有，这件夹克有 M 码吗？', ['Sim, vocês tem esta jaqueta no tamanho M?', 'Sim, vocês têm este jaqueta no tamanho M?']),
    A('Temos, sim. Aqui está.', '有的，给你。'),
    ME('Posso experimentar?', '我可以试穿吗？', ['Posso experimento?', 'Pode experimentar eu?']),
    A('Claro, o provador fica ali.', '当然，试衣间在那边。'),
    ME('Ficou bem. Quanto custa?', '很合身。多少钱？', ['Ficou bom. Quanto custam?', 'Ficou bem. Quanto custa ela?']),
    A('Cento e vinte reais. Hoje tem vinte por cento de desconto.', '一百二十雷亚尔。今天打八折。'),
    ME('Que ótimo! Vou levar.', '太好了！我买了。', ['Que ótimo! Vou levo.', 'Que ótima! Vai levar.'])
  ]),
  63: dialog('pt-h7', '🚉', '隐藏题 ⑦：问路', '你在车站想去博物馆，问了一个路人。先听一遍，再选出你该说的话。', [
    A('Oi, precisa de ajuda?', '你好，需要帮忙吗？'),
    ME('Sim, por favor. Como chego ao museu?', '是的，麻烦了。去博物馆怎么走？', ['Sim, por favor. Como chego a o museu?', 'Sim, por favor. Como chegar eu ao museu?']),
    A('Siga em frente e vire à direita no semáforo.', '一直往前走，在红绿灯处右转。'),
    ME('É longe daqui?', '离这里远吗？', ['Está longe de aqui?', 'É longe por aqui?']),
    A('Não, são uns dez minutos a pé.', '不远，走路大概十分钟。'),
    ME('Posso ir de ônibus?', '可以坐公交去吗？', ['Posso ir com ônibus?', 'Posso vou de ônibus?']),
    A('Pode, o ônibus cinco para na frente do museu.', '可以，五路公交停在博物馆门口。'),
    ME('Muito obrigada!', '非常感谢！', ['Muita obrigada!', 'Muito obrigadas eu!'])
  ]),
  73: write('pt-h8', '🏠', '隐藏题 ⑧：介绍我的房间', '用学过的词介绍你的房间。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的房间，让 AI 批改。', '用葡语写 3 句话介绍你的房间或家：大小、里面有什么、附近有什么。', [
    W('我的房间很小，但很舒适。', ['O', 'meu', 'quarto', 'é', 'pequeno,', 'mas', 'aconchegante.'], ['está', 'pequena']),
    W('窗户旁边有一张书桌。', ['Tem', 'uma', 'escrivaninha', 'do', 'lado', 'da', 'janela.'], ['Está', 'um']),
    W('我家附近有一个公园。', ['Tem', 'um', 'parque', 'perto', 'da', 'minha', 'casa.'], ['está', 'uma'])
  ]),
  83: dialog('pt-h9', '🏥', '隐藏题 ⑨：看病', '你感冒了，去看医生。先听一遍，再选出你该说的话。', [
    A('Bom dia. O que você está sentindo?', '早上好。你哪里不舒服？'),
    ME('Estou com dor de garganta e febre.', '我嗓子疼，还发烧。', ['Sou com dor de garganta e febre.', 'Estou com dor da garganta e febre.']),
    A('Desde quando?', '从什么时候开始的？'),
    ME('Desde ontem à noite.', '从昨天晚上开始。', ['Desde ontem em noite.', 'Desde ontem a noites.']),
    A('É um resfriado. Tome este comprimido três vezes por dia.', '是感冒。这个药一天吃三次。'),
    ME('Antes ou depois de comer?', '饭前还是饭后吃？', ['Antes ou depois de como?', 'Antes ou depois comer de?']),
    A('Depois de comer. E descanse bastante.', '饭后吃。还要多休息。'),
    ME('Muito obrigada, doutora.', '非常感谢，医生。', ['Muita obrigada, doutora.', 'Muito obrigados, doutora.'])
  ]),
  93: dialog('pt-h10', '📞', '隐藏题 ⑩：打电话请病假', '你发烧了，早上给公司打电话。先听一遍，再选出你该说的话。', [
    A('Bom dia, empresa Sol, pois não?', '早上好，太阳公司，请讲。'),
    ME('Oi, aqui é a Li, do departamento de vendas.', '你好，我是销售部的李。', ['Oi, aqui está a Li, do departamento de vendas.', 'Oi, aqui é a Li, da departamento de vendas.']),
    A('Oi, Li. Tudo bem?', '你好，李。怎么了？'),
    ME('Estou com febre e hoje não posso ir trabalhar.', '我发烧了，今天没法去上班。', ['Estou com febre e hoje não posso vou trabalhar.', 'Sou com febre e hoje não posso ir trabalhar.']),
    A('Que pena. Você tem alguma reunião hoje?', '真遗憾。你今天有会吗？'),
    ME('Tenho, às dez. Você pode avisar o meu chefe?', '有，十点。你能告诉我的上司吗？', ['Tenho, às dez. Você pode avisa o meu chefe?', 'Tenho, nas dez. Você pode avisar meu o chefe?']),
    A('Claro. Melhoras!', '当然。早日康复！'),
    ME('Obrigada. Até amanhã.', '谢谢。明天见。', ['Obrigada. Até a amanhã.', 'Obrigadas. Até amanhã.'])
  ]),
  103: write('pt-h11', '📚', '隐藏题 ⑪：我为什么学葡语', '说说你学葡语的原因和方法。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的理由，让 AI 批改。', '用葡语写 3–4 句话：你为什么学葡语、怎么学、以后想做什么。', [
    W('我喜欢巴西音乐。', ['Eu', 'gosto', 'de', 'música', 'brasileira.'], ['gosta', 'brasileiro']),
    W('我每天学三十分钟葡语。', ['Estudo', 'português', 'trinta', 'minutos', 'por', 'dia.'], ['Estuda', 'todos']),
    W('我明年想去巴西。', ['Ano', 'que', 'vem', 'quero', 'ir', 'ao', 'Brasil.'], ['quer', 'no'])
  ]),
  113: dialog('pt-h12', '🏨', '隐藏题 ⑫：酒店入住', '旅行时你到了酒店前台。先听一遍，再选出你该说的话。', [
    A('Boa tarde. Em que posso ajudar?', '下午好，有什么可以帮您？'),
    ME('Tenho uma reserva no nome de Li.', '我有预订，名字是李。', ['Tenho um reserva no nome de Li.', 'Tenho uma reserva em nome a Li.']),
    A('Sim, um quarto duplo para duas noites.', '好的，双人间两晚。'),
    ME('Que horas é o café da manhã?', '早餐几点？', ['Que horas está o café da manhã?', 'Que hora a é o café da manhã?']),
    A('Das sete às dez.', '七点到十点。'),
    ME('Qual é a senha do wi-fi?', '无线网密码是什么？', ['Que é a senha do wi-fi?', 'Qual é a senha de o wi-fi?']),
    A('Está no cartão do quarto. Boa estadia!', '写在您的房卡上。祝您入住愉快！'),
    ME('Muito obrigada.', '非常感谢。', ['Muita obrigada.', 'Muito obrigadas.'])
  ]),
  123: dialog('pt-h13', '👮', '隐藏题 ⑬：去警察局报案', '你的包被偷了，你去警察局报案。先听一遍，再选出你该说的话。', [
    A('Bom dia. O que aconteceu?', '早上好。发生什么事了？'),
    ME('Roubaram a minha bolsa.', '我的包被偷了。', ['Roubou a minha bolsa eu.', 'Roubaram o minha bolsa.']),
    A('Onde aconteceu?', '在哪里发生的？'),
    ME('Na estação, hoje de manhã.', '今天早上在车站。', ['Na estação, hoje na manhã de.', 'Em a estação, hoje de manhã.']),
    A('O que tinha na bolsa?', '包里有什么？'),
    ME('A carteira e o passaporte.', '钱包和护照。', ['O carteira e o passaporte.', 'A carteira e a passaporte.']),
    A('Preencha este formulário, por favor.', '请填写这张表。'),
    ME('Tá bom. Você tem uma caneta?', '好的。你有笔吗？', ['Tá bom. Você tem um caneta?', 'Tá bom. Você têm uma caneta?'])
  ]),
  133: dialog('pt-h14', '🎬', '隐藏题 ⑭：约朋友看电影', '朋友约你周末去看电影。先听一遍，再选出你该说的话。', [
    A('Você está livre no sábado?', '你星期六有空吗？'),
    ME('Estou, sim. À tarde estou livre.', '有，下午有空。', ['Sou, sim. À tarde sou livre.', 'Estou, sim. Na tarde de estou livre.']),
    A('Quer ir ao cinema?', '想去看电影吗？'),
    ME('Que legal! Que horas?', '好啊！几点？', ['Que legal! Quais horas?', 'Que legais! Que horas?']),
    A('Que tal às cinco no shopping?', '五点在商场怎么样？'),
    ME('Perfeito. A gente se vê no sábado!', '好，星期六见！', ['Perfeito. A gente se vê em sábado!', 'Perfeito. A gente se vemos no sábado!']),
    A('Combinado. Mal posso esperar!', '说定了。好期待！'),
    ME('Eu também!', '我也是！', ['Eu também não!', 'Mim também!'])
  ]),
  143: write('pt-h15', '👨‍👩‍👧', '隐藏题 ⑮：介绍我的家人', '用数字和学过的词介绍你的家人。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的家人，让 AI 批改。', '用葡语写 3–4 句话介绍你的家人：几口人、都有谁、多大了。', [
    W('我家有四口人。', ['Na', 'minha', 'família', 'somos', 'quatro.'], ['são', 'quatros']),
    W('我有一个哥哥。', ['Tenho', 'um', 'irmão', 'mais', 'velho.'], ['Tem', 'uma']),
    W('他比我大三岁。', ['Ele', 'tem', 'três', 'anos', 'a', 'mais', 'que', 'eu.'], ['é', 'de'])
  ]),
  153: dialog('pt-h16', '📖', '隐藏题 ⑯：在图书馆借书', '你第一次去图书馆借书。先听一遍，再选出你该说的话。', [
    A('Oi, posso ajudar?', '你好，需要帮忙吗？'),
    ME('Estou procurando livros de gramática portuguesa.', '我在找葡语语法的书。', ['Estou procuro livros de gramática portuguesa.', 'Estou procurando livros de gramática português.']),
    A('Ficam no segundo andar.', '在二楼。'),
    ME('Quantos livros eu posso pegar emprestado?', '我能借几本书？', ['Quanto livros eu posso pegar emprestado?', 'Quantos livros eu pode pegar emprestado?']),
    A('Cinco livros, por duas semanas.', '五本，可以借两周。'),
    ME('Quero fazer a carteirinha da biblioteca.', '我想办一张借书卡。', ['Quero faço a carteirinha da biblioteca.', 'Quero fazer o carteirinha da biblioteca.']),
    A('Claro. Preencha este formulário, por favor.', '好的，请填写这张表。'),
    ME('Tá bom. Aqui está.', '好的，给你。', ['Tá bom. Aqui é.', 'Tá bom. Aqui estou.'])
  ]),
  163: write('pt-h17', '🌤️', '隐藏题 ⑰：我的周末', '用动词的过去时说说你的周末。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的周末，让 AI 批改。', '用葡语写 3–4 句话：周末做了什么、和谁一起、觉得怎么样。', [
    W('周末我见了一个朋友。', ['No', 'fim', 'de', 'semana', 'encontrei', 'um', 'amigo.'], ['encontro', 'em']),
    W('我们一起吃了午饭。', ['Almoçamos', 'juntos.'], ['Almoçou', 'junto']),
    W('非常开心。', ['Foi', 'muito', 'divertido.'], ['Era', 'muita'])
  ]),
  173: write('pt-h18', '⭐', '隐藏题 ⑱：推荐一家店', '最后一道隐藏题：用形容词和副词推荐一家你喜欢的店。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的推荐，让 AI 批改。', '用葡语写 3–4 句话推荐一家店：在哪里、怎么样、为什么推荐。', [
    W('这家餐厅又便宜又好吃。', ['Este', 'restaurante', 'é', 'barato', 'e', 'muito', 'gostoso.'], ['está', 'barata']),
    W('服务员非常友好。', ['Os', 'garçons', 'são', 'muito', 'simpáticos.'], ['estão', 'simpático']),
    W('你一定要去试试。', ['Você', 'tem', 'que', 'experimentar,', 'sem', 'dúvida.'], ['têm', 'experimenta'])
  ])
};

export const PT_HIDDEN = { ...PT_PART1_HIDDEN, ...PT_PART2_HIDDEN };
