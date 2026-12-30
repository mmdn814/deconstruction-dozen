// 英语飞行棋（中文母语版）的隐藏题：一个大关的格子全部过关后出现，选做，做完得一张特别明信片。
// 对话题：先听整段，再一句一句选出「我」该说的话。录音：对方 en-US-AndrewMultilingualNeural，我 en-US-AvaMultilingualNeural（scripts/hidden-audio.py）。
// 写作题：看意思拼句子；设置了 API Key 还可以自己写，AI 批改。键是大关的第一格（zone.from）。
// 为了和日语共用同一套界面，句子放在 ja 字段（这里是英语），意思只写中文。
const Z = (zh) => ({ zh });
const A = (ja, zh) => ({ who: 'a', ja, mean: Z(zh) });
const ME = (ja, zh, wrong) => ({ who: 'me', ja, mean: Z(zh), wrong });
const W = (zh, tiles, extra) => ({ mean: Z(zh), tiles, extra, spaced: true });

const dialog = (id, emoji, title, intro, lines) => ({ id, lang: 'en', type: 'dialog', emoji, title: Z(title), intro: Z(intro), lines });
const write = (id, emoji, title, intro, task, items) => ({ id, lang: 'en', type: 'write', emoji, title: Z(title), intro: Z(intro), task: Z(task), items });

export const EN_PART1_HIDDEN = {
  1: dialog('en-h1', '👋', '隐藏题 ①：初次见面', '你第一次见到汤姆。先听一遍整段对话，再一句一句选出你该说的话。', [
    A('Hi! I\'m Tom.', '你好！我是汤姆。'),
    ME('Hi, I\'m Li. Nice to meet you.', '你好，我是李。很高兴认识你。', ['Hi, I Li. Nice to meet you.', 'Hi, I\'m Li. Nice meet you.']),
    A('Nice to meet you too. Where are you from?', '我也很高兴认识你。你是哪里人？'),
    ME('I\'m from China.', '我来自中国。', ['I from China.', 'I\'m come from China.']),
    A('Welcome! How are you today?', '欢迎！你今天好吗？'),
    ME('I\'m fine, thank you.', '我很好，谢谢。', ['I\'m fine, thanks you.', 'I fine, thank you.'])
  ]),
  12: write('en-h2', '✍️', '隐藏题 ②：写自我介绍', '用学过的 be 动词句介绍自己。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的介绍，让 AI 批改。', '用英语写 3 句话介绍自己：你是谁、做什么工作、一样你的东西。', [
    W('我是学生。', ['I', 'am', 'a', 'student.'], ['is', 'an']),
    W('我的老师很亲切。', ['My', 'teacher', 'is', 'kind.'], ['are', 'me']),
    W('这是我的包。', ['This', 'is', 'my', 'bag.'], ['me', 'are'])
  ]),
  25: dialog('en-h3', '☕', '隐藏题 ③：在咖啡店', '你在咖啡店点咖啡。先听一遍，再选出你该说的话。', [
    A('Hi, what can I get for you?', '你好，要点什么？'),
    ME('Can I have a coffee, please?', '请给我一杯咖啡。', ['Can I has a coffee, please?', 'Can I have coffee a, please?']),
    A('Sure. Do you want milk?', '好的。要加牛奶吗？'),
    ME('Yes, please. Can I pay by card?', '要，谢谢。可以刷卡吗？', ['Yes, please. Can I pays by card?', 'Yes, please. I can pay by card?']),
    A('Of course. That\'s three dollars.', '当然。一共三美元。'),
    ME('Here you are. Thank you!', '给你。谢谢！', ['Here are you. Thank you!', 'Here you is. Thank you!'])
  ]),
  35: write('en-h4', '🗓️', '隐藏题 ④：昨天、今天、明天', '用学过的时态说说昨天、今天和明天。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的，让 AI 批改。', '用英语写 3 句话：昨天做了什么、现在在做什么、明天打算做什么。', [
    W('我昨天去了公园。', ['I', 'went', 'to', 'the', 'park', 'yesterday.'], ['go', 'goed']),
    W('我现在在学英语。', ['I', 'am', 'studying', 'English', 'now.'], ['study', 'is']),
    W('我明天要去见朋友。', ['I\'m', 'going', 'to', 'meet', 'a', 'friend', 'tomorrow.'], ['meeting', 'will'])
  ])
};

export const EN_PART2_HIDDEN = {
  43: dialog('en-h5', '🍽️', '隐藏题 ⑤：在餐厅点菜', '你和朋友去餐厅吃晚饭。先听一遍，再选出你该说的话。', [
    A('Good evening. Do you have a reservation?', '晚上好，您有预订吗？'),
    ME('Yes, a table for two under Li.', '有，两个人，名字是李。', ['Yes, a table for two on Li.', 'Yes, two table for Li.']),
    A('This way, please. Are you ready to order?', '这边请。可以点菜了吗？'),
    ME("I'd like the steak, medium, please.", '我要牛排，五分熟。', ["I'd like steak the, medium, please.", "I'd liking the steak, medium, please."]),
    A('Anything to drink?', '要喝点什么吗？'),
    ME('A glass of red wine, please.', '请给我一杯红酒。', ['A glass red wine, please.', 'A glasses of red wine, please.']),
    A("Here's your bill.", '这是您的账单。'),
    ME('Thank you. Keep the change.', '谢谢，不用找零了。', ['Thank you. Keep the changes.', 'Thank you. Keeping the change.'])
  ]),
  53: dialog('en-h6', '👕', '隐藏题 ⑥：买衣服', '你在服装店看中一件夹克。先听一遍，再选出你该说的话。', [
    A('Hi, can I help you?', '你好，需要帮忙吗？'),
    ME('Yes, can I try this jacket on?', '要，我可以试穿这件夹克吗？', ['Yes, can I try on this jacket it?', 'Yes, can I trying this jacket on?']),
    A("Sure, the fitting room is over there.", '当然，试衣间在那边。'),
    ME("It's a bit big. Do you have a size S?", '有点大。有 S 码吗？', ["It's a bit big. Does you have a size S?", "It's a bit big. Do you have size a S?"]),
    A('Here you are. How does it fit?', '给您。穿着合身吗？'),
    ME("It fits well. I'll take it.", '很合身。我就要这件。', ["It fit well. I'll take it.", "It fits well. I'll taking it."]),
    A("Great. That's forty dollars.", '好的，一共四十美元。'),
    ME('Can I pay in cash?', '可以付现金吗？', ['Can I pay on cash?', 'Can I paying in cash?'])
  ]),
  63: dialog('en-h7', '🚉', '隐藏题 ⑦：问路', '你在车站想去博物馆，问了一个路人。先听一遍，再选出你该说的话。', [
    A('Hi, are you lost?', '你好，你迷路了吗？'),
    ME('Yes. How do I get to the museum?', '是的。去博物馆怎么走？', ['Yes. How I get to the museum?', 'Yes. How do I getting to the museum?']),
    A('Go straight ahead and turn left at the traffic light.', '一直往前走，在红绿灯处左转。'),
    ME('Is it far from here?', '离这里远吗？', ['Is it far of here?', 'Does it far from here?']),
    A("No, it's about ten minutes on foot.", '不远，走路大约十分钟。'),
    ME('Can I take a bus?', '可以坐公交车吗？', ['Can I takes a bus?', 'Can I take bus a?']),
    A('Yes, the bus stop is over there.', '可以，公交站在那边。'),
    ME('Thank you so much!', '太谢谢你了！', ['Thank you so many!', 'Thanks you so much!'])
  ]),
  73: write('en-h8', '🏠', '隐藏题 ⑧：介绍我的房间', '用学过的词介绍你的房间。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的房间，让 AI 批改。', '用英语写 3 句话介绍你的房间或家：大小、里面有什么、附近有什么。', [
    W('我的房间很小，但很舒适。', ['My', 'room', 'is', 'small', 'but', 'cozy.'], ['are', 'and']),
    W('房间里有一张床和一张书桌。', ['There', 'is', 'a', 'bed', 'and', 'a', 'desk.'], ['are', 'an']),
    W('附近有一个公园。', ['There', 'is', 'a', 'park', 'nearby.'], ['have', 'are'])
  ]),
  83: dialog('en-h9', '🏥', '隐藏题 ⑨：看病', '你感冒了，去看医生。先听一遍，再选出你该说的话。', [
    A("What's the matter?", '怎么了？'),
    ME('I have a fever and a sore throat.', '我发烧，嗓子疼。', ['I have fever and sore a throat.', 'I has a fever and a sore throat.']),
    A('When did it start?', '什么时候开始的？'),
    ME('It started yesterday.', '昨天开始的。', ['It starts yesterday.', 'It start yesterday.']),
    A("Take this medicine three times a day after meals.", '这个药一天三次，饭后吃。'),
    ME('Can I go to work tomorrow?', '我明天可以去上班吗？', ['Can I going to work tomorrow?', 'Can I go to the work tomorrow?']),
    A("It's better to rest for two days.", '最好休息两天。'),
    ME('OK. Thank you, doctor.', '好的，谢谢医生。', ['OK. Thank you, doctors.', 'OK. Thanks you, doctor.'])
  ]),
  93: dialog('en-h10', '📞', '隐藏题 ⑩：打电话请病假', '你发烧了，早上给公司打电话。先听一遍，再选出你该说的话。', [
    A('Good morning, ABC Company.', '早上好，这里是 ABC 公司。'),
    ME('Hi, this is Li from sales. Can I speak to Mr. Brown?', '你好，我是销售部的李。可以请布朗先生接电话吗？', ['Hi, this is Li from sales. Can I speak Mr. Brown?', 'Hi, I am Li of sales. Can I speaking to Mr. Brown?']),
    A("I'm sorry, he's in a meeting right now.", '抱歉，他现在在开会。'),
    ME('Could you take a message?', '可以帮我留个言吗？', ['Could you take message a?', 'Could you takes a message?']),
    A('Of course.', '当然。'),
    ME("I have a fever, so I can't come to work today.", '我发烧了，所以今天不能来上班。', ["I have a fever, so I can't came to work today.", "I have a fever, so I don't can come to work today."]),
    A("I'm sorry to hear that. Get well soon.", '听到这个很难过，早日康复。'),
    ME('Thank you. Goodbye.', '谢谢，再见。', ['Thanks you. Goodbye.', 'Thank you. Good bye you.'])
  ]),
  103: write('en-h11', '📚', '隐藏题 ⑪：我为什么学英语', '说说你学英语的原因和方法。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的理由，让 AI 批改。', '用英语写 3–4 句话：你为什么学英语、怎么学、以后想做什么。', [
    W('我喜欢英语电影。', ['I', 'like', 'English', 'movies.'], ['likes', 'movie']),
    W('我每天学三十分钟英语。', ['I', 'study', 'English', 'for', 'thirty', 'minutes', 'every', 'day.'], ['studies', 'in']),
    W('我明年想去英国。', ['I', 'want', 'to', 'go', 'to', 'England', 'next', 'year.'], ['going', 'wants'])
  ]),
  113: dialog('en-h12', '🏨', '隐藏题 ⑫：酒店入住', '旅行时你到了酒店前台。先听一遍，再选出你该说的话。', [
    A('Good evening. How can I help you?', '晚上好，有什么可以帮您？'),
    ME('I have a reservation under the name Li.', '我有预订，名字是李。', ['I have reservation a under the name Li.', 'I has a reservation under the name Li.']),
    A('Yes, two nights in a double room.', '好的，大床房两晚。'),
    ME('What time is breakfast?', '早餐几点？', ['What time breakfast is?', 'What time does breakfast?']),
    A('From seven to ten.', '七点到十点。'),
    ME("What's the wifi password?", '无线网密码是什么？', ['What the wifi password is?', "What's wifi the password?"]),
    A("It's on your key card. Enjoy your stay.", '写在您的房卡上。祝您入住愉快。'),
    ME('Thank you very much.', '非常感谢。', ['Thank you very many.', 'Thanks you very much.'])
  ]),
  123: dialog('en-h13', '👮', '隐藏题 ⑬：去警察局报案', '你的包被偷了，你去警察局报案。先听一遍，再选出你该说的话。', [
    A('Good morning. How can I help you?', '早上好，有什么可以帮您？'),
    ME('Someone stole my bag.', '有人偷了我的包。', ['Someone stealed my bag.', 'Someone stolen my bag.']),
    A('Where did it happen?', '在哪里发生的？'),
    ME('It happened at the station this morning.', '今天早上在车站。', ['It happen at the station this morning.', 'It happened at the station at this morning.']),
    A('What was in the bag?', '包里有什么？'),
    ME('My wallet and my passport.', '我的钱包和护照。', ['Mine wallet and my passport.', 'My wallet and me passport.']),
    A('Please fill out this form.', '请填写这张表。'),
    ME('OK. Do you have a pen?', '好的。您有笔吗？', ['OK. Do you has a pen?', 'OK. Have you pen?'])
  ]),
  133: dialog('en-h14', '🎬', '隐藏题 ⑭：约朋友看电影', '朋友约你周末去看电影。先听一遍，再选出你该说的话。', [
    A('Are you free on Saturday?', '你星期六有空吗？'),
    ME("Yes, I'm free in the afternoon.", '有，下午有空。', ['Yes, I free in the afternoon.', "Yes, I'm free on the afternoon."]),
    A('Do you want to see a movie?', '想去看电影吗？'),
    ME('Sounds great! What time?', '好啊！几点？', ['Sound great! What time?', 'Sounds great! What times?']),
    A("How about two o'clock at the station?", '两点在车站怎么样？'),
    ME('Perfect. See you on Saturday!', '好，星期六见！', ['Perfect. See you in Saturday!', 'Perfect. See you at Saturday!']),
    A("Great, I'm looking forward to it.", '太好了，我很期待。'),
    ME('Me too!', '我也是！', ['Me neither!', 'I too!'])
  ]),
  143: write('en-h15', '👨‍👩‍👧', '隐藏题 ⑮：介绍我的家人', '用数字和学过的词介绍你的家人。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的家人，让 AI 批改。', '用英语写 3–4 句话介绍你的家人：几口人、都有谁、多大了。', [
    W('我家有四口人。', ['There', 'are', 'four', 'people', 'in', 'my', 'family.'], ['is', 'peoples']),
    W('我有一个哥哥。', ['I', 'have', 'an', 'older', 'brother.'], ['has', 'a']),
    W('他比我大三岁。', ['He', 'is', 'three', 'years', 'older', 'than', 'me.'], ['then', 'year'])
  ]),
  153: dialog('en-h16', '📖', '隐藏题 ⑯：在图书馆借书', '你第一次去图书馆借书。先听一遍，再选出你该说的话。', [
    A('Hi, can I help you?', '你好，需要帮忙吗？'),
    ME("I'm looking for books about English grammar.", '我在找关于英语语法的书。', ["I'm look for books about English grammar.", "I'm looking books for about English grammar."]),
    A("They're on the second floor.", '在二楼。'),
    ME('How many books can I borrow?', '我能借几本书？', ['How much books can I borrow?', 'How many books can I borrowing?']),
    A('Five books for two weeks.', '五本，可以借两周。'),
    ME("I'd like to get a library card.", '我想办一张借书卡。', ["I'd like get a library card.", "I like to getting a library card."]),
    A('Sure. Please fill out this form.', '好的，请填写这张表。'),
    ME('OK. Here you are.', '好的，给你。', ['OK. Here are you.', 'OK. Here you is.'])
  ]),
  163: write('en-h17', '🌤️', '隐藏题 ⑰：我的周末', '用动词的过去式说说你的周末。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的周末，让 AI 批改。', '用英语写 3–4 句话：周末做了什么、和谁一起、觉得怎么样。', [
    W('周末我见了一个朋友。', ['I', 'met', 'a', 'friend', 'on', 'the', 'weekend.'], ['meet', 'in']),
    W('我们一起吃了午饭。', ['We', 'had', 'lunch', 'together.'], ['have', 'ate']),
    W('非常开心。', ['It', 'was', 'a', 'lot', 'of', 'fun.'], ['were', 'funny'])
  ]),
  173: write('en-h18', '⭐', '隐藏题 ⑱：推荐一家店', '最后一道隐藏题：用形容词和副词推荐一家你喜欢的店。先按意思拼出 3 个句子；设置了 API Key 的话，还可以写你自己的推荐，让 AI 批改。', '用英语写 3–4 句话推荐一家店：在哪里、怎么样、为什么推荐。', [
    W('这家餐厅又便宜又好吃。', ['This', 'restaurant', 'is', 'cheap', 'and', 'delicious.'], ['are', 'cheaply']),
    W('店员非常友好。', ['The', 'staff', 'are', 'very', 'friendly.'], ['much', 'friend']),
    W('你一定要去试试。', ['You', 'should', 'definitely', 'try', 'it.'], ['tries', 'definite'])
  ])
};

export const EN_HIDDEN = { ...EN_PART1_HIDDEN, ...EN_PART2_HIDDEN };
