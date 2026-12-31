// 德语飞行棋（中文母语版）的隐藏题：一个大关的格子全部过关后出现，选做，做完得一张特别明信片。
// 对话题：先听整段，再一句一句选出「我」该说的话。录音：对方 de-DE-FlorianMultilingualNeural，我 de-DE-SeraphinaMultilingualNeural（scripts/hidden-audio.py）。
// 写作题：看意思拼句子；设置了 API Key 还可以自己写，AI 批改。键是大关的第一格（zone.from）。
// 为了和日语共用同一套界面，句子放在 ja 字段（这里是德语），意思只写中文。
const Z = (zh) => ({ zh });
const A = (ja, zh) => ({ who: 'a', ja, mean: Z(zh) });
const ME = (ja, zh, wrong) => ({ who: 'me', ja, mean: Z(zh), wrong });
const W = (zh, tiles, extra) => ({ mean: Z(zh), tiles, extra, spaced: true });

const dialog = (id, emoji, title, intro, lines) => ({ id, lang: 'de', type: 'dialog', emoji, title: Z(title), intro: Z(intro), lines });
const write = (id, emoji, title, intro, task, items) => ({ id, lang: 'de', type: 'write', emoji, title: Z(title), intro: Z(intro), task: Z(task), items });

export const DE_PART1_HIDDEN = {
  1: dialog('de-h1', '👋', '隐藏题 ①：初次见面', '你第一次见到卢卡斯。先听一遍整段对话，再一句一句选出你该说的话。', [
    A('Hallo! Ich heiße Lukas.', '你好！我叫卢卡斯。'),
    ME('Hallo, ich heiße Li. Freut mich.', '你好，我叫李。很高兴认识你。', ['Hallo, ich heißt Li. Freut mich.', 'Hallo, ich heiße Li. Freue mich.']),
    A('Freut mich auch. Woher kommst du?', '我也很高兴认识你。你是哪里人？'),
    ME('Ich komme aus China.', '我来自中国。', ['Ich komme von China.', 'Ich kommt aus China.']),
    A('Herzlich willkommen! Wie geht es dir?', '欢迎！你好吗？'),
    ME('Gut, danke.', '很好，谢谢。', ['Gut, dankt.', 'Gute, danke.'])
  ]),
  12: write('de-h2', '✍️', '隐藏题 ②：写自我介绍', '用学过的 sein 句介绍自己。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的介绍，让 AI 批改。', '用德语写 3 句话介绍自己：你是谁、做什么工作、一样你的东西。', [
    W('我是学生。', ['Ich', 'bin', 'Student.'], ['ist', 'bist']),
    W('我的老师很亲切。', ['Meine', 'Lehrerin', 'ist', 'nett.'], ['sind', 'Mein']),
    W('这是我的包。', ['Das', 'ist', 'meine', 'Tasche.'], ['mein', 'sind'])
  ]),
  25: dialog('de-h3', '☕', '隐藏题 ③：在咖啡馆', '你在柏林的咖啡馆点咖啡。先听一遍，再选出你该说的话。', [
    A('Hallo, was darf es sein?', '你好，要点什么？'),
    ME('Einen Kaffee, bitte.', '请给我一杯咖啡。', ['Ein Kaffee, bitte.', 'Einen Kaffee, bitten.']),
    A('Mit Milch?', '加牛奶吗？'),
    ME('Ja, bitte. Kann ich mit Karte zahlen?', '要，谢谢。可以刷卡吗？', ['Ja, bitte. Kann ich mit Karte zahle?', 'Ja, bitte. Ich kann mit Karte zahlen?']),
    A('Natürlich. Das macht drei Euro.', '当然。一共三欧元。'),
    ME('Bitte schön. Danke!', '给您。谢谢！', ['Bitte schöne. Danke!', 'Bitten schön. Danke!'])
  ]),
  35: write('de-h4', '🗓️', '隐藏题 ④：昨天、今天、明天', '用学过的时态说说昨天、今天和明天。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的，让 AI 批改。', '用德语写 3 句话：昨天做了什么、现在在做什么、明天打算做什么。', [
    W('我昨天去了公园。', ['Gestern', 'bin', 'ich', 'in', 'den', 'Park', 'gegangen.'], ['habe', 'gehe']),
    W('我现在在学德语。', ['Jetzt', 'lerne', 'ich', 'Deutsch.'], ['lernt', 'bin']),
    W('我明天要去见一个朋友。', ['Morgen', 'treffe', 'ich', 'einen', 'Freund.'], ['trifft', 'ein'])
  ])
};

export const DE_PART2_HIDDEN = {
  43: dialog('de-h5', '🍽️', '隐藏题 ⑤：在餐厅点菜', '你和朋友去餐厅吃晚饭。先听一遍，再选出你该说的话。', [
    A('Guten Abend. Haben Sie reserviert?', '晚上好。有预订吗？'),
    ME('Ja, einen Tisch für zwei auf den Namen Li.', '有，两个人，名字是李。', ['Ja, einen Tisch für zwei auf dem Namen Li.', 'Ja, ein Tisch für zwei auf den Namen Li.']),
    A('Bitte hier entlang. Was möchten Sie bestellen?', '这边请。你们要点什么？'),
    ME('Für mich das Tagesgericht, bitte.', '我要今日特餐。', ['Für ich das Tagesgericht, bitte.', 'Für mich der Tagesgericht, bitte.']),
    A('Und zu trinken?', '喝点什么呢？'),
    ME('Ein Mineralwasser, bitte.', '请给我一瓶矿泉水。', ['Eine Mineralwasser, bitte.', 'Ein Mineralwasser, bitten.']),
    A('Sonst noch etwas?', '还要别的吗？'),
    ME('Nein, danke. Die Rechnung, bitte.', '不用了，谢谢。请结账。', ['Nein, danke. Der Rechnung, bitte.', 'Nein, danke. Das Rechnung, bitte.'])
  ]),
  53: dialog('de-h6', '👕', '隐藏题 ⑥：买衣服', '你在服装店看中一件夹克。先听一遍，再选出你该说的话。', [
    A('Hallo, kann ich Ihnen helfen?', '你好，需要帮忙吗？'),
    ME('Ja, haben Sie diese Jacke in Größe M?', '有，这件夹克有 M 码吗？', ['Ja, haben Sie dieser Jacke in Größe M?', 'Ja, hat Sie diese Jacke in Größe M?']),
    A('Ja, hier bitte.', '有的，给您。'),
    ME('Kann ich sie anprobieren?', '我可以试穿吗？', ['Kann ich sie anprobiere?', 'Kann ich ihr anprobieren?']),
    A('Natürlich, die Umkleidekabine ist dort.', '当然，试衣间在那边。'),
    ME('Sie passt gut. Was kostet sie?', '很合身。多少钱？', ['Sie passt gut. Was kostest sie?', 'Sie passen gut. Was kostet sie?']),
    A('Sechzig Euro. Heute gibt es zwanzig Prozent Rabatt.', '六十欧元。今天打八折。'),
    ME('Super! Ich nehme sie.', '太好了！我买了。', ['Super! Ich nimmt sie.', 'Super! Ich nehme ihr.'])
  ]),
  63: dialog('de-h7', '🚉', '隐藏题 ⑦：问路', '你在车站想去博物馆，问了一个路人。先听一遍，再选出你该说的话。', [
    A('Hallo, kann ich helfen?', '你好，需要帮忙吗？'),
    ME('Ja, bitte. Wie komme ich zum Museum?', '是的，麻烦了。去博物馆怎么走？', ['Ja, bitte. Wie komme ich zu Museum?', 'Ja, bitte. Wie kommt ich zum Museum?']),
    A('Gehen Sie geradeaus und an der Ampel rechts.', '一直往前走，在红绿灯处右转。'),
    ME('Ist es weit von hier?', '离这里远吗？', ['Ist es weit aus hier?', 'Es ist weit von hier?']),
    A('Nein, etwa zehn Minuten zu Fuß.', '不远，走路大概十分钟。'),
    ME('Kann ich auch mit dem Bus fahren?', '也可以坐公交去吗？', ['Kann ich auch mit den Bus fahren?', 'Kann ich auch mit dem Bus fahre?']),
    A('Ja, der Bus Nummer fünf hält vor dem Museum.', '可以，五路公交停在博物馆门口。'),
    ME('Vielen Dank!', '非常感谢！', ['Viele Dank!', 'Vielen Danke!'])
  ]),
  73: write('de-h8', '🏠', '隐藏题 ⑧：介绍我的房间', '用学过的词介绍你的房间。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的房间，让 AI 批改。', '用德语写 3 句话介绍你的房间或家：大小、里面有什么、附近有什么。', [
    W('我的房间很小，但很舒适。', ['Mein', 'Zimmer', 'ist', 'klein,', 'aber', 'gemütlich.'], ['Meine', 'sind']),
    W('窗户旁边有一张书桌。', ['Neben', 'dem', 'Fenster', 'steht', 'ein', 'Schreibtisch.'], ['den', 'eine']),
    W('我家附近有一个公园。', ['In', 'der', 'Nähe', 'gibt', 'es', 'einen', 'Park.'], ['ein', 'gebt'])
  ]),
  83: dialog('de-h9', '🏥', '隐藏题 ⑨：看病', '你感冒了，去看医生。先听一遍，再选出你该说的话。', [
    A('Guten Morgen. Was fehlt Ihnen?', '早上好。您哪里不舒服？'),
    ME('Ich habe Halsschmerzen und Fieber.', '我嗓子疼，还发烧。', ['Ich bin Halsschmerzen und Fieber.', 'Ich habe Halsschmerz und Fiebers.']),
    A('Seit wann?', '从什么时候开始的？'),
    ME('Seit gestern Abend.', '从昨天晚上开始。', ['Seit gestern am Abends.', 'Seit gesterns Abend.']),
    A('Das ist eine Erkältung. Nehmen Sie die Tabletten dreimal am Tag.', '是感冒。这个药一天吃三次。'),
    ME('Vor oder nach dem Essen?', '饭前还是饭后吃？', ['Vor oder nach den Essen?', 'Vor oder nach dem Esse?']),
    A('Nach dem Essen. Und ruhen Sie sich aus.', '饭后吃。还要好好休息。'),
    ME('Vielen Dank, Frau Doktor.', '非常感谢，医生。', ['Viele Dank, Frau Doktor.', 'Vielen Danke, Frau Doktor.'])
  ]),
  93: dialog('de-h10', '📞', '隐藏题 ⑩：打电话请病假', '你发烧了，早上给公司打电话。先听一遍，再选出你该说的话。', [
    A('Firma Sonne, guten Morgen.', '太阳公司，早上好。'),
    ME('Guten Morgen, hier ist Li aus dem Vertrieb.', '早上好，我是销售部的李。', ['Guten Morgen, hier bin Li aus dem Vertrieb.', 'Guten Morgen, hier ist Li aus der Vertrieb.']),
    A('Hallo Li. Was ist los?', '你好，李。怎么了？'),
    ME('Ich habe Fieber und kann heute nicht arbeiten.', '我发烧了，今天没法上班。', ['Ich habe Fieber und kann heute nicht arbeite.', 'Ich bin Fieber und kann heute nicht arbeiten.']),
    A('Oh, das tut mir leid. Haben Sie heute einen Termin?', '哎呀，真遗憾。你今天有约吗？'),
    ME('Ja, um zehn. Können Sie meinem Chef Bescheid sagen?', '有，十点。您能告诉我的上司吗？', ['Ja, um zehn. Können Sie mein Chef Bescheid sagen?', 'Ja, am zehn. Können Sie meinem Chef Bescheid sagen?']),
    A('Natürlich. Gute Besserung!', '当然。早日康复！'),
    ME('Danke. Bis morgen.', '谢谢。明天见。', ['Danke. Bis morgens.', 'Dank. Bis morgen.'])
  ]),
  103: write('de-h11', '📚', '隐藏题 ⑪：我为什么学德语', '说说你学德语的原因和方法。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的理由，让 AI 批改。', '用德语写 3–4 句话：你为什么学德语、怎么学、以后想做什么。', [
    W('我喜欢德国电影。', ['Ich', 'mag', 'deutsche', 'Filme.'], ['magst', 'deutschen']),
    W('我每天学三十分钟德语。', ['Ich', 'lerne', 'jeden', 'Tag', 'dreißig', 'Minuten', 'Deutsch.'], ['lernt', 'jede']),
    W('我明年想去德国。', ['Nächstes', 'Jahr', 'will', 'ich', 'nach', 'Deutschland', 'fahren.'], ['willst', 'in'])
  ]),
  113: dialog('de-h12', '🏨', '隐藏题 ⑫：酒店入住', '旅行时你到了酒店前台。先听一遍，再选出你该说的话。', [
    A('Guten Tag. Wie kann ich Ihnen helfen?', '您好，有什么可以帮您？'),
    ME('Ich habe eine Reservierung auf den Namen Li.', '我有预订，名字是李。', ['Ich habe ein Reservierung auf den Namen Li.', 'Ich habe eine Reservierung auf dem Namen Li.']),
    A('Ja, ein Doppelzimmer für zwei Nächte.', '好的，双人间两晚。'),
    ME('Wann gibt es Frühstück?', '早餐几点？', ['Wann gibt es das Frühstück gibt?', 'Wann gebt es Frühstück?']),
    A('Von sieben bis zehn Uhr.', '七点到十点。'),
    ME('Wie ist das WLAN-Passwort?', '无线网密码是什么？', ['Wie ist der WLAN-Passwort?', 'Wie sind das WLAN-Passwort?']),
    A('Es steht auf Ihrer Zimmerkarte. Einen schönen Aufenthalt!', '写在您的房卡上。祝您入住愉快！'),
    ME('Vielen Dank.', '非常感谢。', ['Viele Dank.', 'Vielen Danke.'])
  ]),
  123: dialog('de-h13', '👮', '隐藏题 ⑬：去警察局报案', '你的包被偷了，你去警察局报案。先听一遍，再选出你该说的话。', [
    A('Guten Morgen. Was ist passiert?', '早上好。发生什么事了？'),
    ME('Meine Tasche wurde gestohlen.', '我的包被偷了。', ['Meine Tasche wurde gestehlt.', 'Mein Tasche wurde gestohlen.']),
    A('Wo ist das passiert?', '在哪里发生的？'),
    ME('Heute Morgen am Bahnhof.', '今天早上在车站。', ['Heute Morgen im Bahnhof am.', 'Heute am Morgen am Bahnhofs.']),
    A('Was war in der Tasche?', '包里有什么？'),
    ME('Mein Portemonnaie und mein Pass.', '我的钱包和护照。', ['Meine Portemonnaie und mein Pass.', 'Mein Portemonnaie und meine Pass.']),
    A('Bitte füllen Sie dieses Formular aus.', '请填写这张表。'),
    ME('Okay. Haben Sie einen Kuli?', '好的。您有圆珠笔吗？', ['Okay. Haben Sie ein Kuli?', 'Okay. Hat Sie einen Kuli?'])
  ]),
  133: dialog('de-h14', '🎬', '隐藏题 ⑭：约朋友看电影', '朋友约你周末去看电影。先听一遍，再选出你该说的话。', [
    A('Hast du am Samstag Zeit?', '你星期六有空吗？'),
    ME('Ja, am Nachmittag habe ich Zeit.', '有，下午有空。', ['Ja, am Nachmittag ich habe Zeit.', 'Ja, im Nachmittag habe ich Zeit.']),
    A('Wollen wir ins Kino gehen?', '我们去看电影吧？'),
    ME('Gute Idee! Um wie viel Uhr?', '好主意！几点？', ['Gut Idee! Um wie viel Uhr?', 'Gute Idee! Um wie viele Uhr?']),
    A('Wie wäre es um fünf am Hauptbahnhof?', '五点在中央车站怎么样？'),
    ME('Perfekt. Bis Samstag!', '好，星期六见！', ['Perfekt. Bis am Samstag!', 'Perfekt. Bis Samstags!']),
    A('Super, ich freue mich!', '太好了，好期待！'),
    ME('Ich mich auch!', '我也是！', ['Ich mir auch!', 'Mich auch ich!'])
  ]),
  143: write('de-h15', '👨‍👩‍👧', '隐藏题 ⑮：介绍我的家人', '用数字和学过的词介绍你的家人。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的家人，让 AI 批改。', '用德语写 3–4 句话介绍你的家人：几口人、都有谁、多大了。', [
    W('我家有四口人。', ['Wir', 'sind', 'vier', 'Personen', 'in', 'der', 'Familie.'], ['seid', 'die']),
    W('我有一个哥哥。', ['Ich', 'habe', 'einen', 'älteren', 'Bruder.'], ['hast', 'ein']),
    W('他比我大三岁。', ['Er', 'ist', 'drei', 'Jahre', 'älter', 'als', 'ich.'], ['wie', 'mich'])
  ]),
  153: dialog('de-h16', '📖', '隐藏题 ⑯：在图书馆借书', '你第一次去图书馆借书。先听一遍，再选出你该说的话。', [
    A('Hallo, kann ich Ihnen helfen?', '你好，需要帮忙吗？'),
    ME('Ich suche Bücher über deutsche Grammatik.', '我在找德语语法的书。', ['Ich suche Bücher über deutschen Grammatik.', 'Ich sucht Bücher über deutsche Grammatik.']),
    A('Die sind im zweiten Stock.', '在二楼。'),
    ME('Wie viele Bücher kann ich ausleihen?', '我能借几本书？', ['Wie viel Bücher kann ich ausleihen?', 'Wie viele Bücher kann ich ausleihe?']),
    A('Fünf Bücher für drei Wochen.', '五本，可以借三周。'),
    ME('Ich möchte einen Bibliotheksausweis machen.', '我想办一张借书卡。', ['Ich möchte ein Bibliotheksausweis machen.', 'Ich möchtest einen Bibliotheksausweis machen.']),
    A('Gern. Füllen Sie bitte dieses Formular aus.', '好的，请填写这张表。'),
    ME('Okay. Bitte schön.', '好的，给您。', ['Okay. Bitte schöne.', 'Okay. Bitten schön.'])
  ]),
  163: write('de-h17', '🌤️', '隐藏题 ⑰：我的周末', '用完成时说说你的周末。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的周末，让 AI 批改。', '用德语写 3–4 句话：周末做了什么、和谁一起、觉得怎么样。', [
    W('周末我见了一个朋友。', ['Am', 'Wochenende', 'habe', 'ich', 'einen', 'Freund', 'getroffen.'], ['bin', 'getreffen']),
    W('我们一起吃了午饭。', ['Wir', 'haben', 'zusammen', 'zu', 'Mittag', 'gegessen.'], ['sind', 'geesst']),
    W('非常开心。', ['Es', 'hat', 'viel', 'Spaß', 'gemacht.'], ['ist', 'gemachen'])
  ]),
  173: write('de-h18', '⭐', '隐藏题 ⑱：推荐一家店', '最后一道隐藏题：用形容词和副词推荐一家你喜欢的店。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的推荐，让 AI 批改。', '用德语写 3–4 句话推荐一家店：在哪里、怎么样、为什么推荐。', [
    W('这家餐厅又便宜又好吃。', ['Das', 'Restaurant', 'ist', 'günstig', 'und', 'sehr', 'lecker.'], ['sind', 'Der']),
    W('服务员非常友好。', ['Die', 'Kellner', 'sind', 'sehr', 'freundlich.'], ['ist', 'freundliche']),
    W('你一定要去试试。', ['Du', 'musst', 'es', 'unbedingt', 'probieren.'], ['muss', 'probierst'])
  ])
};

export const DE_HIDDEN = { ...DE_PART1_HIDDEN, ...DE_PART2_HIDDEN };
