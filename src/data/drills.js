// 12 金句的「变时态」和「扩句」练习。全部为本项目原创，按每种语言自己的 12 句来写。
//
// 结构：DRILLS[语言][句子编号] = {
//   tenses: [[时态key, [[句子, 中文, (日语假名)], ...否定, ...疑问]], ...],
//   forms: ['肯定', '否定', '疑问']   // 可选，三行的标签，不写就用默认
//   note: '这一句变时态时要注意的地方',
//   expand: [[这一层加了什么, 句子, 中文, (日语假名)], ...]
// }
// 音频文件名：public/audio/drills/<语言>/<key>.mp3，key 见 drillKey()。
// 音频来源记录在 drills-audio.json，读取见 drillAudio.js。

export const TENSE_LABELS = {
  en: {
    present: '一般现在时',
    past: '一般过去时',
    future: '将来时（will）',
    going: '将来时（be going to）',
    progressive: '现在进行时',
    perfect: '现在完成时'
  },
  ja: {
    present: '礼貌体 · 现在/将来（〜ます）',
    past: '礼貌体 · 过去（〜ました）',
    plain: '普通体 · 现在（对朋友说）',
    plainPast: '普通体 · 过去（对朋友说）',
    progressive: '正在 / 还没（〜ています）',
    volitional: '提议（〜ましょう）',
    plan: '打算（〜つもり）'
  },
  es: {
    present: '现在时',
    past: '简单过去时',
    imperfect: '过去未完成时（描述过去的状态）',
    future: '将来（ir a + 原形）',
    progressive: '进行时（estar + -ndo）',
    perfect: '现在完成时（haber + 过去分词）',
    polite: '礼貌说法（me gustaría）'
  },
  pt: {
    present: '现在时',
    past: '简单过去时',
    imperfect: '过去未完成时（描述过去的状态）',
    future: '将来（ir + 原形）',
    progressive: '进行时（estar + -ndo）',
    polite: '礼貌说法（gostaria de）'
  },
  de: {
    present: '现在时',
    perfect: '现在完成时（haben + 过去分词，口语说过去）',
    praeteritum: '过去时（war / musste / konnte）',
    future: '将来时（werden + 原形）',
    should: '应该（sollte）',
    polite: '客气说法（möchte）'
  }
};

export const DEFAULT_FORMS = ['肯定', '否定', '疑问'];

export const EXPAND_NOTE = {
  en: '英语修饰语大多放在名词后面（on the table、that my mother bought），句子往右边长。',
  ja: '日语所有修饰语都放在名词前面，句子往左边长，动词永远在最后。',
  es: '西语形容词一般放在名词后面（la manzana grande），从句用 que / porque 接在后面。',
  pt: '葡语形容词一般放在名词后面（a maçã grande），从句用 que / porque 接在后面。',
  de: '德语形容词放在名词前面，还要加词尾（der rote Apfel）；weil、dass 这些从句里，动词跑到最后（…, weil er reif ist）。'
};

export const drillKey = (lang, id, kind, a, b) =>
  kind === 't' ? `${lang}_${id}_t_${a}_${b}` : `${lang}_${id}_x_${a}`;

export const DRILLS = {
  en: {
    1: {
      tenses: [
        ['present', [['The apple is red.', '苹果是红的。'], ["The apple isn't red.", '苹果不是红的。'], ['Is the apple red?', '苹果是红的吗？']]],
        ['past', [['The apple was red.', '苹果以前是红的。'], ["The apple wasn't red.", '苹果以前不是红的。'], ['Was the apple red?', '苹果以前是红的吗？']]],
        ['future', [['The apple will be red.', '苹果会变红的。'], ["The apple won't be red.", '苹果不会变红。'], ['Will the apple be red?', '苹果会变红吗？']]],
        ['perfect', [['The apple has been red all week.', '这个苹果一整周都是红的。'], ["The apple hasn't been red for long.", '苹果红了没多久。'], ['Has the apple been red for long?', '苹果红了很久了吗？']]]
      ],
      note: 'be 动词跟着时态变：is → was → will be → has been。否定直接在后面加 not。',
      expand: [
        ['基本句', 'The apple is red.', '苹果是红的。'],
        ['+ 形容词', 'The big apple is red.', '那个大苹果是红的。'],
        ['+ 地点', 'The big apple on the table is red.', '桌上那个大苹果是红的。'],
        ['+ 程度', 'The big apple on the table is very red.', '桌上那个大苹果非常红。'],
        ['+ 原因从句', 'The big apple on the table is very red because it is ripe.', '桌上那个大苹果非常红，因为它熟了。']
      ]
    },
    2: {
      tenses: [
        ['present', [["It is John's apple.", '那是约翰的苹果。'], ["It isn't John's apple.", '那不是约翰的苹果。'], ["Is it John's apple?", '那是约翰的苹果吗？']]],
        ['past', [["It was John's apple.", '那以前是约翰的苹果。'], ["It wasn't John's apple.", '那以前不是约翰的苹果。'], ["Was it John's apple?", '那以前是约翰的苹果吗？']]],
        ['future', [["It will be John's apple.", '那会是约翰的苹果。'], ["It won't be John's apple.", '那不会是约翰的苹果。'], ["Will it be John's apple?", '那会是约翰的苹果吗？']]]
      ],
      note: "'s 表示“…的”，不随时态变化，变的只有 is / was / will be。",
      expand: [
        ['基本句', "It is John's apple.", '那是约翰的苹果。'],
        ['+ 形容词', "It is John's red apple.", '那是约翰的红苹果。'],
        ['+ 定语从句', 'It is the red apple that John bought.', '那是约翰买的红苹果。'],
        ['+ 时间地点', 'It is the red apple that John bought at the market yesterday.', '那是约翰昨天在市场买的红苹果。'],
        ['+ 主句 I think', 'I think it is the red apple that John bought at the market yesterday.', '我想那是约翰昨天在市场买的红苹果。']
      ]
    },
    3: {
      tenses: [
        ['present', [['I give John the apple.', '我把苹果给约翰。'], ["I don't give John the apple.", '我不把苹果给约翰。'], ['Do I give John the apple?', '我要把苹果给约翰吗？']]],
        ['past', [['I gave John the apple.', '我把苹果给了约翰。'], ["I didn't give John the apple.", '我没把苹果给约翰。'], ['Did I give John the apple?', '我把苹果给约翰了吗？']]],
        ['future', [['I will give John the apple.', '我会把苹果给约翰。'], ["I won't give John the apple.", '我不会把苹果给约翰。'], ['Shall I give John the apple?', '要我把苹果给约翰吗？']]],
        ['progressive', [['I am giving John the apple.', '我正在把苹果给约翰。'], ["I'm not giving John the apple.", '我没在把苹果给约翰。'], ['Am I giving John the apple?', '我是在把苹果给约翰吗？']]],
        ['perfect', [['I have given John the apple.', '我已经把苹果给约翰了。'], ["I haven't given John the apple yet.", '我还没把苹果给约翰。'], ['Have I given John the apple?', '我已经把苹果给约翰了吗？']]]
      ],
      note: 'give 是不规则动词：give → gave → given。否定和疑问借助 do / did，动词回到原形。',
      expand: [
        ['基本句', 'I give John the apple.', '我把苹果给约翰。'],
        ['+ 形容词', 'I give John the red apple.', '我把红苹果给约翰。'],
        ['+ 时间', 'I give John the red apple every morning.', '我每天早上把红苹果给约翰。'],
        ['+ 地点', 'I give John the red apple at school every morning.', '我每天早上在学校把红苹果给约翰。'],
        ['+ 原因从句', 'I give John the red apple at school every morning because he likes fruit.', '我每天早上在学校把红苹果给约翰，因为他喜欢水果。']
      ]
    },
    4: {
      tenses: [
        ['present', [['We give him the apple.', '我们把苹果给他。'], ["We don't give him the apple.", '我们不把苹果给他。'], ['Do we give him the apple?', '我们要把苹果给他吗？']]],
        ['past', [['We gave him the apple.', '我们把苹果给了他。'], ["We didn't give him the apple.", '我们没把苹果给他。'], ['Did we give him the apple?', '我们把苹果给他了吗？']]],
        ['future', [['We will give him the apple.', '我们会把苹果给他。'], ["We won't give him the apple.", '我们不会把苹果给他。'], ['Shall we give him the apple?', '我们要不要把苹果给他？']]],
        ['progressive', [['We are giving him the apple.', '我们正在把苹果给他。'], ["We aren't giving him the apple.", '我们没在把苹果给他。'], ['Are we giving him the apple?', '我们是要把苹果给他吗？']]],
        ['perfect', [['We have given him the apple.', '我们已经把苹果给他了。'], ["We haven't given him the apple yet.", '我们还没把苹果给他。'], ['Have we given him the apple yet?', '我们把苹果给他了吗？']]]
      ],
      note: 'him 是宾格，不管什么时态都不变；变的是 give / gave / have given。',
      expand: [
        ['基本句', 'We give him the apple.', '我们把苹果给他。'],
        ['+ 最高级', 'We give him the biggest apple.', '我们把最大的苹果给他。'],
        ['+ 范围', 'We give him the biggest apple from the box.', '我们把箱子里最大的苹果给他。'],
        ['+ 时间', 'We give him the biggest apple from the box after lunch.', '午饭后我们把箱子里最大的苹果给他。'],
        ['+ 原因从句', 'We give him the biggest apple from the box after lunch because he helped us.', '午饭后我们把箱子里最大的苹果给他，因为他帮了我们。']
      ]
    },
    5: {
      tenses: [
        ['present', [['He gives it to John.', '他把它给约翰。'], ["He doesn't give it to John.", '他不把它给约翰。'], ['Does he give it to John?', '他会把它给约翰吗？']]],
        ['past', [['He gave it to John.', '他把它给了约翰。'], ["He didn't give it to John.", '他没把它给约翰。'], ['Did he give it to John?', '他把它给约翰了吗？']]],
        ['future', [['He will give it to John.', '他会把它给约翰。'], ["He won't give it to John.", '他不会把它给约翰。'], ['Will he give it to John?', '他会把它给约翰吗？']]],
        ['progressive', [['He is giving it to John.', '他正在把它交给约翰。'], ["He isn't giving it to John.", '他没在把它交给约翰。'], ['Is he giving it to John?', '他正在把它交给约翰吗？']]],
        ['perfect', [['He has given it to John.', '他已经把它给约翰了。'], ["He hasn't given it to John yet.", '他还没把它给约翰。'], ['Has he given it to John yet?', '他已经把它给约翰了吗？']]]
      ],
      note: '第三人称单数只在一般现在时加 -s：gives；一用 doesn\'t / does，动词就回到原形 give。',
      expand: [
        ['基本句', 'He gives it to John.', '他把它给约翰。'],
        ['+ 方式', 'He gives it to John quickly.', '他很快把它交给约翰。'],
        ['+ 地点', 'He gives it to John quickly at the door.', '他在门口很快把它交给约翰。'],
        ['+ 时间', 'He gives it to John quickly at the door before class.', '上课前他在门口很快把它交给约翰。'],
        ['+ 目的从句', 'He gives it to John at the door before class so that John can read it.', '上课前他在门口把它交给约翰，好让约翰能看。']
      ]
    },
    6: {
      tenses: [
        ['present', [['She gives it to him.', '她把它给他。'], ["She doesn't give it to him.", '她不把它给他。'], ['Does she give it to him?', '她会把它给他吗？']]],
        ['past', [['She gave it to him.', '她把它给了他。'], ["She didn't give it to him.", '她没把它给他。'], ['Did she give it to him?', '她把它给他了吗？']]],
        ['future', [['She will give it to him.', '她会把它给他。'], ["She won't give it to him.", '她不会把它给他。'], ['Will she give it to him?', '她会把它给他吗？']]],
        ['progressive', [['She is giving it to him.', '她正在把它交给他。'], ["She isn't giving it to him.", '她没在把它交给他。'], ['Is she giving it to him?', '她正在把它交给他吗？']]],
        ['perfect', [['She has given it to him.', '她已经把它给他了。'], ["She hasn't given it to him yet.", '她还没把它给他。'], ['Has she given it to him yet?', '她把它给他了吗？']]]
      ],
      note: '现在完成时用 has / have + 过去分词；yet 放在否定句和疑问句句尾，表示“还没 / 了吗”。',
      expand: [
        ['基本句', 'She gives it to him.', '她把它给他。'],
        ['换成名词', 'She gives the letter to him.', '她把那封信给他。'],
        ['+ 方式', 'She gives the letter to him with a smile.', '她笑着把那封信给他。'],
        ['+ 地点', 'She gives the letter to him with a smile at the station.', '她在车站笑着把那封信给他。'],
        ['+ 并列句', 'She gives the letter to him at the station, and he reads it on the train.', '她在车站把信给他，他在火车上读。']
      ]
    },
    7: {
      forms: ['一般疑问', '特殊疑问', '否定疑问'],
      tenses: [
        ['present', [['Is the apple red?', '苹果是红的吗？'], ['What color is the apple?', '苹果是什么颜色的？'], ["Isn't the apple red?", '苹果不是红的吗？']]],
        ['past', [['Was the apple red?', '苹果以前是红的吗？'], ['What color was the apple?', '苹果以前是什么颜色？'], ["Wasn't the apple red?", '苹果以前不是红的吗？']]],
        ['future', [['Will the apple be red?', '苹果会变红吗？'], ['When will the apple be red?', '苹果什么时候会变红？'], ["Won't the apple be red?", '苹果不会变红吗？']]],
        ['perfect', [['Has the apple been red for long?', '苹果红了很久了吗？'], ['How long has the apple been red?', '苹果红了多久了？'], ["Hasn't the apple been red for a week?", '苹果不是已经红了一周了吗？']]]
      ],
      note: '疑问句把 is / was / will / has 提到最前面；特殊疑问词（what、when、how long）再放在它前面。',
      expand: [
        ['基本句', 'Is the apple red?', '苹果是红的吗？'],
        ['+ 形容词', 'Is the big apple red?', '那个大苹果是红的吗？'],
        ['+ 地点', 'Is the big apple in the box red?', '箱子里那个大苹果是红的吗？'],
        ['+ still', 'Is the big apple in the box still red?', '箱子里那个大苹果还是红的吗？'],
        ['+ 定语从句', 'Is the big apple that you bought yesterday still red?', '你昨天买的那个大苹果还是红的吗？']
      ]
    },
    8: {
      tenses: [
        ['present', [['The apples are red.', '这些苹果是红的。'], ["The apples aren't red.", '这些苹果不是红的。'], ['Are the apples red?', '这些苹果是红的吗？']]],
        ['past', [['The apples were red.', '这些苹果以前是红的。'], ["The apples weren't red.", '这些苹果以前不是红的。'], ['Were the apples red?', '这些苹果以前是红的吗？']]],
        ['future', [['The apples will be red.', '这些苹果会变红。'], ["The apples won't be red.", '这些苹果不会变红。'], ['Will the apples be red?', '这些苹果会变红吗？']]],
        ['perfect', [['The apples have been red since Monday.', '这些苹果从星期一就红了。'], ["The apples haven't been red for long.", '这些苹果红了没多久。'], ['Have the apples been red for long?', '这些苹果红了很久了吗？']]]
      ],
      note: '复数主语：are / were / have been。will be 不分单复数。',
      expand: [
        ['基本句', 'The apples are red.', '这些苹果是红的。'],
        ['+ all', 'All the apples are red.', '所有的苹果都是红的。'],
        ['+ 地点', 'All the apples in this basket are red.', '这个篮子里的苹果都是红的。'],
        ['+ 并列形容词', 'All the apples in this basket are red and sweet.', '这个篮子里的苹果都又红又甜。'],
        ['+ 原因从句', 'All the apples in this basket are red and sweet because they grew in the sun.', '这个篮子里的苹果都又红又甜，因为它们是在阳光下长大的。']
      ]
    },
    9: {
      tenses: [
        ['present', [['I must give it to him.', '我必须把它给他。'], ["I don't have to give it to him.", '我不必把它给他。'], ['Do I have to give it to him?', '我必须把它给他吗？']]],
        ['past', [['I had to give it to him.', '我当时不得不把它给他。'], ["I didn't have to give it to him.", '我当时不必把它给他。'], ['Did I have to give it to him?', '我当时必须把它给他吗？']]],
        ['future', [['I will have to give it to him.', '我到时候得把它给他。'], ["I won't have to give it to him.", '我到时候不用把它给他。'], ['Will I have to give it to him?', '我到时候得把它给他吗？']]]
      ],
      note: 'must 没有过去式和将来式，要换成 have to：had to / will have to。注意 must not 是“禁止”，“不必”要说 don\'t have to。',
      expand: [
        ['基本句', 'I must give it to him.', '我必须把它给他。'],
        ['换成名词', 'I must give the key to him.', '我必须把钥匙给他。'],
        ['+ 时间', 'I must give the key to him today.', '我今天必须把钥匙给他。'],
        ['+ 时间从句', 'I must give the key to him today before he leaves.', '他走之前，我今天必须把钥匙给他。'],
        ['+ 目的地', 'I must give the key to him today before he leaves for Tokyo.', '他去东京之前，我今天必须把钥匙给他。']
      ]
    },
    10: {
      tenses: [
        ['present', [['I want to give it to her.', '我想把它给她。'], ["I don't want to give it to her.", '我不想把它给她。'], ['Do you want to give it to her?', '你想把它给她吗？']]],
        ['past', [['I wanted to give it to her.', '我当时想把它给她。'], ["I didn't want to give it to her.", '我当时不想把它给她。'], ['Did you want to give it to her?', '你当时想把它给她吗？']]],
        ['perfect', [['I have always wanted to give it to her.', '我一直都想把它给她。'], ['I have never wanted to give it to her.', '我从来都不想把它给她。'], ['Have you always wanted to give it to her?', '你一直都想把它给她吗？']]]
      ],
      note: 'want 后面接 to + 动词原形；变时态只变 want，后面的 to give 不动。问别人的想法时主语换成 you 更自然。',
      expand: [
        ['基本句', 'I want to give it to her.', '我想把它给她。'],
        ['换成名词', 'I want to give this book to her.', '我想把这本书给她。'],
        ['+ 时间', 'I want to give this book to her tomorrow.', '我想明天把这本书给她。'],
        ['+ 地点', 'I want to give this book to her tomorrow at the party.', '我想明天在聚会上把这本书给她。'],
        ['+ 原因从句', 'I want to give this book to her tomorrow at the party because she loves stories.', '我想明天在聚会上把这本书给她，因为她喜欢故事。']
      ]
    },
    11: {
      tenses: [
        ['going', [["I'm going to give it to him tomorrow.", '我明天打算把它给他。'], ["I'm not going to give it to him tomorrow.", '我明天不打算把它给他。'], ['Are you going to give it to him tomorrow?', '你明天打算把它给他吗？']]],
        ['future', [["I'll give it to him tomorrow.", '我明天会把它给他。'], ["I won't give it to him tomorrow.", '我明天不会把它给他。'], ['Will you give it to him tomorrow?', '你明天会把它给他吗？']]],
        ['progressive', [["I'm giving it to him tomorrow.", '我明天就把它给他（已经约好了）。'], ["I'm not giving it to him tomorrow.", '我明天不给他（已经定了）。'], ['Are you giving it to him tomorrow?', '你明天给他吗？']]],
        ['past', [['I gave it to him yesterday.', '我昨天把它给他了。'], ["I didn't give it to him yesterday.", '我昨天没把它给他。'], ['Did you give it to him yesterday?', '你昨天把它给他了吗？']]]
      ],
      note: '三种说将来的方式：be going to 是早有打算；will 多是临时决定；现在进行时用于已经安排好的事。',
      expand: [
        ['基本句', "I'm going to give it to him tomorrow.", '我明天打算把它给他。'],
        ['换成名词', "I'm going to give the money to him tomorrow.", '我明天打算把钱给他。'],
        ['+ 具体时间', "I'm going to give the money to him tomorrow morning.", '我打算明天上午把钱给他。'],
        ['+ 地点', "I'm going to give the money to him tomorrow morning at the bank.", '我打算明天上午在银行把钱给他。'],
        ['+ 条件从句', "I'm going to give the money to him tomorrow morning at the bank if he is free.", '如果他有空，我打算明天上午在银行把钱给他。']
      ]
    },
    12: {
      tenses: [
        ['present', [['I can eat the apple.', '我能吃这个苹果。'], ["I can't eat the apple.", '我不能吃这个苹果。'], ['Can I eat the apple?', '我能吃这个苹果吗？']]],
        ['past', [['I could eat the apple.', '我当时能吃这个苹果。'], ["I couldn't eat the apple.", '我当时吃不了这个苹果。'], ['Could you eat the apple?', '你当时吃得了那个苹果吗？']]],
        ['future', [['I will be able to eat the apple.', '我到时候就能吃这个苹果了。'], ["I won't be able to eat the apple.", '我到时候吃不了这个苹果。'], ['Will you be able to eat the apple?', '你到时候能吃这个苹果吗？']]]
      ],
      note: 'can 的过去式是 could；can 没有将来形式，要说 will be able to。',
      expand: [
        ['基本句', "I can't eat the apple.", '我不能吃这个苹果。'],
        ['+ whole', "I can't eat the whole apple.", '我吃不了一整个苹果。'],
        ['+ 时间', "I can't eat the whole apple now.", '我现在吃不了一整个苹果。'],
        ['+ 原因从句', "I can't eat the whole apple now because I'm full.", '我现在吃不了一整个苹果，因为我饱了。'],
        ['+ 更长的从句', "I can't eat the whole apple now because I just had lunch with my friends.", '我现在吃不了一整个苹果，因为我刚和朋友吃过午饭。']
      ]
    }
  },

  ja: {
    1: {
      tenses: [
        ['present', [['リンゴは赤いです。', '苹果是红的。', 'リンゴはあかいです。'], ['リンゴは赤くないです。', '苹果不是红的。', 'リンゴはあかくないです。'], ['リンゴは赤いですか？', '苹果是红的吗？', 'リンゴはあかいですか？']]],
        ['past', [['リンゴは赤かったです。', '苹果以前是红的。', 'リンゴはあかかったです。'], ['リンゴは赤くなかったです。', '苹果以前不是红的。', 'リンゴはあかくなかったです。'], ['リンゴは赤かったですか？', '苹果以前是红的吗？', 'リンゴはあかかったですか？']]],
        ['plain', [['リンゴは赤い。', '苹果是红的。', 'リンゴはあかい。'], ['リンゴは赤くない。', '苹果不是红的。', 'リンゴはあかくない。'], ['リンゴ、赤い？', '苹果红吗？', 'リンゴ、あかい？']]]
      ],
      note: 'い形容词自己变形：赤い → 赤くない → 赤かった → 赤くなかった。礼貌体在后面加です。',
      expand: [
        ['基本句', 'リンゴは赤いです。', '苹果是红的。', 'リンゴはあかいです。'],
        ['+ 指示词', 'このリンゴは赤いです。', '这个苹果是红的。', 'このリンゴはあかいです。'],
        ['+ 地点', 'テーブルの上のリンゴは赤いです。', '桌上的苹果是红的。', 'テーブルのうえのリンゴはあかいです。'],
        ['+ 形容词和程度', 'テーブルの上の大きいリンゴはとても赤いです。', '桌上的大苹果非常红。', 'テーブルのうえのおおきいリンゴはとてもあかいです。'],
        ['+ 修饰从句', '母が買った大きいリンゴはとても赤いです。', '妈妈买的大苹果非常红。', 'ははがかったおおきいリンゴはとてもあかいです。']
      ]
    },
    2: {
      tenses: [
        ['present', [['それはジョンのリンゴです。', '那是约翰的苹果。', 'それはジョンのリンゴです。'], ['それはジョンのリンゴではありません。', '那不是约翰的苹果。', 'それはジョンのリンゴではありません。'], ['それはジョンのリンゴですか？', '那是约翰的苹果吗？', 'それはジョンのリンゴですか？']]],
        ['past', [['それはジョンのリンゴでした。', '那以前是约翰的苹果。', 'それはジョンのリンゴでした。'], ['それはジョンのリンゴではありませんでした。', '那以前不是约翰的苹果。', 'それはジョンのリンゴではありませんでした。'], ['それはジョンのリンゴでしたか？', '那以前是约翰的苹果吗？', 'それはジョンのリンゴでしたか？']]],
        ['plain', [['それはジョンのリンゴだ。', '那是约翰的苹果。', 'それはジョンのリンゴだ。'], ['それはジョンのリンゴじゃない。', '那不是约翰的苹果。', 'それはジョンのリンゴじゃない。'], ['それ、ジョンのリンゴ？', '那是约翰的苹果吗？', 'それ、ジョンのリンゴ？']]]
      ],
      note: '名词句：です → でした；否定是 ではありません（口语常说 じゃないです）。',
      expand: [
        ['基本句', 'それはジョンのリンゴです。', '那是约翰的苹果。', 'それはジョンのリンゴです。'],
        ['+ 形容词', 'それはジョンの赤いリンゴです。', '那是约翰的红苹果。', 'それはジョンのあかいリンゴです。'],
        ['+ 修饰从句', 'それはジョンが市場で買ったリンゴです。', '那是约翰在市场买的苹果。', 'それはジョンがいちばでかったリンゴです。'],
        ['+ 时间', 'それはジョンが昨日市場で買ったリンゴです。', '那是约翰昨天在市场买的苹果。', 'それはジョンがきのういちばでかったリンゴです。'],
        ['+ と思います', 'それはジョンが昨日市場で買ったリンゴだと思います。', '我想那是约翰昨天在市场买的苹果。', 'それはジョンがきのういちばでかったリンゴだとおもいます。']
      ]
    },
    3: {
      tenses: [
        ['present', [['私はジョンにリンゴをあげます。', '我（会）把苹果给约翰。', 'わたしはジョンにリンゴをあげます。'], ['私はジョンにリンゴをあげません。', '我不把苹果给约翰。', 'わたしはジョンにリンゴをあげません。'], ['ジョンにリンゴをあげますか？', '要把苹果给约翰吗？', 'ジョンにリンゴをあげますか？']]],
        ['past', [['私はジョンにリンゴをあげました。', '我把苹果给了约翰。', 'わたしはジョンにリンゴをあげました。'], ['私はジョンにリンゴをあげませんでした。', '我没把苹果给约翰。', 'わたしはジョンにリンゴをあげませんでした。'], ['ジョンにリンゴをあげましたか？', '把苹果给约翰了吗？', 'ジョンにリンゴをあげましたか？']]],
        ['plain', [['ジョンにリンゴをあげる。', '我把苹果给约翰。', 'ジョンにリンゴをあげる。'], ['ジョンにリンゴをあげない。', '我不把苹果给约翰。', 'ジョンにリンゴをあげない。'], ['ジョンにリンゴ、あげる？', '要把苹果给约翰吗？', 'ジョンにリンゴ、あげる？']]],
        ['plainPast', [['ジョンにリンゴをあげた。', '我把苹果给约翰了。', 'ジョンにリンゴをあげた。'], ['ジョンにリンゴをあげなかった。', '我没把苹果给约翰。', 'ジョンにリンゴをあげなかった。'], ['ジョンにリンゴ、あげた？', '把苹果给约翰了吗？', 'ジョンにリンゴ、あげた？']]]
      ],
      note: '动词变形：あげます → あげません → あげました → あげませんでした。对朋友说用普通体：あげる / あげない / あげた / あげなかった。',
      expand: [
        ['基本句', '私はジョンにリンゴをあげます。', '我把苹果给约翰。', 'わたしはジョンにリンゴをあげます。'],
        ['+ 形容词', '私はジョンに赤いリンゴをあげます。', '我把红苹果给约翰。', 'わたしはジョンにあかいリンゴをあげます。'],
        ['+ 时间', '私は毎朝ジョンに赤いリンゴをあげます。', '我每天早上把红苹果给约翰。', 'わたしはまいあさジョンにあかいリンゴをあげます。'],
        ['+ 地点', '私は毎朝学校でジョンに赤いリンゴをあげます。', '我每天早上在学校把红苹果给约翰。', 'わたしはまいあさがっこうでジョンにあかいリンゴをあげます。'],
        ['+ 原因（〜ので）', 'ジョンは果物が好きなので、私は毎朝学校で彼に赤いリンゴをあげます。', '约翰喜欢水果，所以我每天早上在学校给他红苹果。', 'ジョンはくだものがすきなので、わたしはまいあさがっこうでかれにあかいリンゴをあげます。']
      ]
    },
    4: {
      tenses: [
        ['present', [['私たちは彼にリンゴをあげます。', '我们把苹果给他。', 'わたしたちはかれにリンゴをあげます。'], ['私たちは彼にリンゴをあげません。', '我们不把苹果给他。', 'わたしたちはかれにリンゴをあげません。'], ['彼にリンゴをあげますか？', '要把苹果给他吗？', 'かれにリンゴをあげますか？']]],
        ['past', [['私たちは彼にリンゴをあげました。', '我们把苹果给了他。', 'わたしたちはかれにリンゴをあげました。'], ['私たちは彼にリンゴをあげませんでした。', '我们没把苹果给他。', 'わたしたちはかれにリンゴをあげませんでした。'], ['彼にリンゴをあげましたか？', '把苹果给他了吗？', 'かれにリンゴをあげましたか？']]],
        ['volitional', [['彼にリンゴをあげましょう。', '我们把苹果给他吧。', 'かれにリンゴをあげましょう。'], ['彼にリンゴをあげませんか？', '要不要把苹果给他？', 'かれにリンゴをあげませんか？'], ['彼にリンゴをあげましょうか？', '我们把苹果给他好吗？', 'かれにリンゴをあげましょうか？']]],
        ['plainPast', [['彼にリンゴをあげた。', '我们把苹果给他了。', 'かれにリンゴをあげた。'], ['彼にリンゴをあげなかった。', '我们没把苹果给他。', 'かれにリンゴをあげなかった。'], ['彼にリンゴ、あげた？', '把苹果给他了吗？', 'かれにリンゴ、あげた？']]]
      ],
      forms: ['肯定 / 提议', '否定 / 邀请', '疑问 / 征求'],
      note: '“我们一起…吧”用 〜ましょう；更客气的邀请用否定疑问 〜ませんか。',
      expand: [
        ['基本句', '私たちは彼にリンゴをあげます。', '我们把苹果给他。', 'わたしたちはかれにリンゴをあげます。'],
        ['+ 最高级', '私たちは彼に一番大きいリンゴをあげます。', '我们把最大的苹果给他。', 'わたしたちはかれにいちばんおおきいリンゴをあげます。'],
        ['+ 范围', '私たちは彼に箱の中で一番大きいリンゴをあげます。', '我们把箱子里最大的苹果给他。', 'わたしたちはかれにはこのなかでいちばんおおきいリンゴをあげます。'],
        ['+ 时间', '昼ご飯の後、私たちは彼に箱の中で一番大きいリンゴをあげます。', '午饭后，我们把箱子里最大的苹果给他。', 'ひるごはんのあと、わたしたちはかれにはこのなかでいちばんおおきいリンゴをあげます。'],
        ['+ 原因（〜ので）', '彼が手伝ってくれたので、私たちは彼に一番大きいリンゴをあげます。', '因为他帮了我们，我们把最大的苹果给他。', 'かれがてつだってくれたので、わたしたちはかれにいちばんおおきいリンゴをあげます。']
      ]
    },
    5: {
      tenses: [
        ['present', [['彼はそれをジョンにあげます。', '他把它给约翰。', 'かれはそれをジョンにあげます。'], ['彼はそれをジョンにあげません。', '他不把它给约翰。', 'かれはそれをジョンにあげません。'], ['彼はそれをジョンにあげますか？', '他会把它给约翰吗？', 'かれはそれをジョンにあげますか？']]],
        ['past', [['彼はそれをジョンにあげました。', '他把它给了约翰。', 'かれはそれをジョンにあげました。'], ['彼はそれをジョンにあげませんでした。', '他没把它给约翰。', 'かれはそれをジョンにあげませんでした。'], ['彼はそれをジョンにあげましたか？', '他把它给约翰了吗？', 'かれはそれをジョンにあげましたか？']]],
        ['progressive', [['彼は今それをジョンに渡しています。', '他正在把它交给约翰。', 'かれはいまそれをジョンにわたしています。'], ['彼はまだそれをジョンに渡していません。', '他还没把它交给约翰。', 'かれはまだそれをジョンにわたしていません。'], ['彼はもうそれをジョンに渡しましたか？', '他已经把它交给约翰了吗？', 'かれはもうそれをジョンにわたしましたか？']]],
        ['plainPast', [['彼はそれをジョンにあげた。', '他把它给约翰了。', 'かれはそれをジョンにあげた。'], ['彼はそれをジョンにあげなかった。', '他没把它给约翰。', 'かれはそれをジョンにあげなかった。'], ['彼、それをジョンにあげた？', '他把它给约翰了吗？', 'かれ、それをジョンにあげた？']]]
      ],
      note: '「まだ〜ていません」= 还没做；问“已经做了吗”用「もう〜ましたか」。渡す 是“递交”，比 あげる 更强调交到手上。',
      expand: [
        ['基本句', '彼はそれをジョンにあげます。', '他把它给约翰。', 'かれはそれをジョンにあげます。'],
        ['换成名词', '彼はその本をジョンにあげます。', '他把那本书给约翰。', 'かれはそのほんをジョンにあげます。'],
        ['+ 方式', '彼はその本をすぐジョンにあげます。', '他马上把那本书给约翰。', 'かれはそのほんをすぐジョンにあげます。'],
        ['+ 时间', '彼は授業の前に、その本をすぐジョンにあげます。', '上课前，他马上把那本书给约翰。', 'かれはじゅぎょうのまえに、そのほんをすぐジョンにあげます。'],
        ['+ 目的（〜ように）', 'ジョンが読めるように、彼は授業の前にその本をジョンにあげます。', '为了让约翰能读，他上课前把那本书给约翰。', 'ジョンがよめるように、かれはじゅぎょうのまえにそのほんをジョンにあげます。']
      ]
    },
    6: {
      tenses: [
        ['present', [['彼女はそれを彼にあげます。', '她把它给他。', 'かのじょはそれをかれにあげます。'], ['彼女はそれを彼にあげません。', '她不把它给他。', 'かのじょはそれをかれにあげません。'], ['彼女はそれを彼にあげますか？', '她会把它给他吗？', 'かのじょはそれをかれにあげますか？']]],
        ['past', [['彼女はそれを彼にあげました。', '她把它给了他。', 'かのじょはそれをかれにあげました。'], ['彼女はそれを彼にあげませんでした。', '她没把它给他。', 'かのじょはそれをかれにあげませんでした。'], ['彼女はそれを彼にあげましたか？', '她把它给他了吗？', 'かのじょはそれをかれにあげましたか？']]],
        ['plainPast', [['彼女はそれを彼にあげた。', '她把它给他了。', 'かのじょはそれをかれにあげた。'], ['彼女はそれを彼にあげなかった。', '她没把它给他。', 'かのじょはそれをかれにあげなかった。'], ['彼女、それを彼にあげた？', '她把它给他了吗？', 'かのじょ、それをかれにあげた？']]]
      ],
      note: '口语普通体常省略助词「は」「を」，用停顿代替：彼女、それを彼にあげた？',
      expand: [
        ['基本句', '彼女はそれを彼にあげます。', '她把它给他。', 'かのじょはそれをかれにあげます。'],
        ['换成名词', '彼女はその手紙を彼に渡します。', '她把那封信交给他。', 'かのじょはそのてがみをかれにわたします。'],
        ['+ 方式', '彼女は笑顔でその手紙を彼に渡します。', '她笑着把那封信交给他。', 'かのじょはえがおでそのてがみをかれにわたします。'],
        ['+ 地点', '彼女は駅で、笑顔でその手紙を彼に渡します。', '她在车站笑着把那封信交给他。', 'かのじょはえきで、えがおでそのてがみをかれにわたします。'],
        ['+ 修饰从句', '彼女が駅で渡した手紙を、彼は電車の中で読みます。', '她在车站交给他的信，他在电车里读。', 'かのじょがえきでわたしたてがみを、かれはでんしゃのなかでよみます。']
      ]
    },
    7: {
      forms: ['一般疑问', '特殊疑问', '否定疑问'],
      tenses: [
        ['present', [['それはリンゴですか？', '那是苹果吗？', 'それはリンゴですか？'], ['それは何ですか？', '那是什么？', 'それはなんですか？'], ['それはリンゴではありませんか？', '那不是苹果吗？', 'それはリンゴではありませんか？']]],
        ['past', [['それはリンゴでしたか？', '那（之前）是苹果吗？', 'それはリンゴでしたか？'], ['それは何でしたか？', '那是什么来着？', 'それはなんでしたか？'], ['それはリンゴではありませんでしたか？', '那不是苹果吗？', 'それはリンゴではありませんでしたか？']]],
        ['plain', [['それ、リンゴ？', '那是苹果吗？', 'それ、リンゴ？'], ['それ、何？', '那是啥？', 'それ、なに？'], ['それ、リンゴじゃない？', '那不是苹果吗？', 'それ、リンゴじゃない？']]]
      ],
      note: '礼貌体句尾加「か」就是疑问；对朋友说直接用升调，不加か。',
      expand: [
        ['基本句', 'それはリンゴですか？', '那是苹果吗？', 'それはリンゴですか？'],
        ['+ 形容词', 'それは赤いリンゴですか？', '那是红苹果吗？', 'それはあかいリンゴですか？'],
        ['+ 地点', '箱の中にあるのは赤いリンゴですか？', '箱子里的是红苹果吗？', 'はこのなかにあるのはあかいリンゴですか？'],
        ['+ 产地', '箱の中にあるのは青森の赤いリンゴですか？', '箱子里的是青森产的红苹果吗？', 'はこのなかにあるのはあおもりのあかいリンゴですか？'],
        ['+ 修饰从句', 'あなたが昨日買ったのは青森の赤いリンゴですか？', '你昨天买的是青森产的红苹果吗？', 'あなたがきのうかったのはあおもりのあかいリンゴですか？']
      ]
    },
    8: {
      forms: ['提问', '肯定回答', '否定回答'],
      tenses: [
        ['past', [['リンゴは赤かったですか？', '苹果（当时）是红的吗？', 'リンゴはあかかったですか？'], ['はい、赤かったです。', '是的，是红的。', 'はい、あかかったです。'], ['いいえ、赤くなかったです。', '不，不是红的。', 'いいえ、あかくなかったです。']]],
        ['present', [['リンゴは赤いですか？', '苹果是红的吗？', 'リンゴはあかいですか？'], ['はい、赤いです。', '是的，是红的。', 'はい、あかいです。'], ['いいえ、赤くないです。', '不，不是红的。', 'いいえ、あかくないです。']]],
        ['plainPast', [['リンゴ、赤かった？', '苹果红吗？（过去）', 'リンゴ、あかかった？'], ['うん、赤かった。', '嗯，是红的。', 'うん、あかかった。'], ['ううん、赤くなかった。', '不，不红。', 'ううん、あかくなかった。']]]
      ],
      note: '回答时把形容词原样重复，比只说「はい」更自然。对朋友说用「うん / ううん」。',
      expand: [
        ['基本句', 'リンゴは赤かったですか？', '苹果是红的吗？', 'リンゴはあかかったですか？'],
        ['+ 指示词', 'そのリンゴは赤かったですか？', '那个苹果是红的吗？', 'そのリンゴはあかかったですか？'],
        ['+ 地点', '市場のリンゴは赤かったですか？', '市场的苹果是红的吗？', 'いちばのリンゴはあかかったですか？'],
        ['+ 并列形容词', '昨日の市場のリンゴは甘くて赤かったですか？', '昨天市场的苹果又甜又红吗？', 'きのうのいちばのリンゴはあまくてあかかったですか？'],
        ['+ 修饰从句', 'あなたが昨日市場で見たリンゴは、甘くて赤かったですか？', '你昨天在市场看到的苹果又甜又红吗？', 'あなたがきのういちばでみたリンゴは、あまくてあかかったですか？']
      ]
    },
    9: {
      tenses: [
        ['present', [['私はそれを彼にあげなければなりません。', '我必须把它给他。', 'わたしはそれをかれにあげなければなりません。'], ['私はそれを彼にあげなくてもいいです。', '我不必把它给他。', 'わたしはそれをかれにあげなくてもいいです。'], ['それを彼にあげなければなりませんか？', '必须把它给他吗？', 'それをかれにあげなければなりませんか？']]],
        ['past', [['私はそれを彼にあげなければなりませんでした。', '我当时不得不把它给他。', 'わたしはそれをかれにあげなければなりませんでした。'], ['私はそれを彼にあげなくてもよかったです。', '我当时其实不必把它给他。', 'わたしはそれをかれにあげなくてもよかったです。'], ['それを彼にあげなければなりませんでしたか？', '当时必须把它给他吗？', 'それをかれにあげなければなりませんでしたか？']]],
        ['plain', [['それを彼にあげなきゃ。', '我得把它给他。', 'それをかれにあげなきゃ。'], ['それを彼にあげなくてもいい。', '不用把它给他。', 'それをかれにあげなくてもいい。'], ['それ、彼にあげなきゃだめ？', '那个非得给他吗？', 'それ、かれにあげなきゃだめ？']]]
      ],
      note: '必须 =「〜なければなりません」，口语缩成「〜なきゃ」；“不必”是「〜なくてもいい」。',
      expand: [
        ['基本句', '私はそれを彼にあげなければなりません。', '我必须把它给他。', 'わたしはそれをかれにあげなければなりません。'],
        ['换成名词', '私は鍵を彼に渡さなければなりません。', '我必须把钥匙交给他。', 'わたしはかぎをかれにわたさなければなりません。'],
        ['+ 时间', '私は今日鍵を彼に渡さなければなりません。', '我今天必须把钥匙交给他。', 'わたしはきょうかぎをかれにわたさなければなりません。'],
        ['+ 时间从句', '彼が出かける前に、私は今日鍵を彼に渡さなければなりません。', '他出门之前，我今天必须把钥匙交给他。', 'かれがでかけるまえに、わたしはきょうかぎをかれにわたさなければなりません。'],
        ['+ 目的地', '彼が東京に行く前に、私は今日鍵を彼に渡さなければなりません。', '他去东京之前，我今天必须把钥匙交给他。', 'かれがとうきょうにいくまえに、わたしはきょうかぎをかれにわたさなければなりません。']
      ]
    },
    10: {
      tenses: [
        ['present', [['私は彼女にそれをあげたいです。', '我想把它给她。', 'わたしはかのじょにそれをあげたいです。'], ['私は彼女にそれをあげたくないです。', '我不想把它给她。', 'わたしはかのじょにそれをあげたくないです。'], ['彼女にそれをあげたいですか？', '你想把它给她吗？', 'かのじょにそれをあげたいですか？']]],
        ['past', [['私は彼女にそれをあげたかったです。', '我当时想把它给她。', 'わたしはかのじょにそれをあげたかったです。'], ['私は彼女にそれをあげたくなかったです。', '我当时不想把它给她。', 'わたしはかのじょにそれをあげたくなかったです。'], ['彼女にそれをあげたかったですか？', '你当时想把它给她吗？', 'かのじょにそれをあげたかったですか？']]],
        ['plain', [['彼女にそれをあげたい。', '我想把它给她。', 'かのじょにそれをあげたい。'], ['彼女にそれをあげたくない。', '我不想把它给她。', 'かのじょにそれをあげたくない。'], ['彼女にそれ、あげたい？', '想把它给她吗？', 'かのじょにそれ、あげたい？']]]
      ],
      note: '「〜たい」的变形和い形容词一样：たい → たくない → たかった → たくなかった。',
      expand: [
        ['基本句', '私は彼女にそれをあげたいです。', '我想把它给她。', 'わたしはかのじょにそれをあげたいです。'],
        ['换成名词', '私は彼女にこの本をあげたいです。', '我想把这本书给她。', 'わたしはかのじょにこのほんをあげたいです。'],
        ['+ 时间', '私は明日彼女にこの本をあげたいです。', '我想明天把这本书给她。', 'わたしはあしたかのじょにこのほんをあげたいです。'],
        ['+ 地点', '私は明日のパーティーで彼女にこの本をあげたいです。', '我想在明天的聚会上把这本书给她。', 'わたしはあしたのパーティーでかのじょにこのほんをあげたいです。'],
        ['+ 原因（〜ので）', '彼女は物語が好きなので、明日のパーティーでこの本をあげたいです。', '她喜欢故事，所以我想在明天的聚会上把这本书送给她。', 'かのじょはものがたりがすきなので、あしたのパーティーでこのほんをあげたいです。']
      ]
    },
    11: {
      tenses: [
        ['plan', [['私は明日彼にそれをあげるつもりです。', '我明天打算把它给他。', 'わたしはあしたかれにそれをあげるつもりです。'], ['私は明日彼にそれをあげるつもりはありません。', '我明天不打算把它给他。', 'わたしはあしたかれにそれをあげるつもりはありません。'], ['明日彼にそれをあげるつもりですか？', '你明天打算把它给他吗？', 'あしたかれにそれをあげるつもりですか？']]],
        ['present', [['明日彼にそれをあげます。', '我明天把它给他。', 'あしたかれにそれをあげます。'], ['明日彼にそれをあげません。', '我明天不把它给他。', 'あしたかれにそれをあげません。'], ['明日彼にそれをあげますか？', '你明天把它给他吗？', 'あしたかれにそれをあげますか？']]],
        ['past', [['昨日彼にそれをあげました。', '我昨天把它给他了。', 'きのうかれにそれをあげました。'], ['昨日彼にそれをあげませんでした。', '我昨天没把它给他。', 'きのうかれにそれをあげませんでした。'], ['昨日彼にそれをあげましたか？', '你昨天把它给他了吗？', 'きのうかれにそれをあげましたか？']]]
      ],
      note: '日语没有专门的将来时：ます形既表示现在也表示将来，靠「明日」这样的时间词区分；「〜つもり」表示打算。',
      expand: [
        ['基本句', '私は明日彼にそれをあげるつもりです。', '我明天打算把它给他。', 'わたしはあしたかれにそれをあげるつもりです。'],
        ['换成名词', '私は明日彼にお金を渡すつもりです。', '我打算明天把钱交给他。', 'わたしはあしたかれにおかねをわたすつもりです。'],
        ['+ 具体时间', '私は明日の朝、彼にお金を渡すつもりです。', '我打算明天早上把钱交给他。', 'わたしはあしたのあさ、かれにおかねをわたすつもりです。'],
        ['+ 地点', '私は明日の朝、銀行で彼にお金を渡すつもりです。', '我打算明天早上在银行把钱交给他。', 'わたしはあしたのあさ、ぎんこうでかれにおかねをわたすつもりです。'],
        ['+ 条件（〜なら）', '彼が暇なら、私は明日の朝、銀行で彼にお金を渡すつもりです。', '如果他有空，我打算明天早上在银行把钱交给他。', 'かれがひまなら、わたしはあしたのあさ、ぎんこうでかれにおかねをわたすつもりです。']
      ]
    },
    12: {
      tenses: [
        ['present', [['私はそのリンゴを食べられます。', '我能吃那个苹果。', 'わたしはそのリンゴをたべられます。'], ['私はそのリンゴを食べられません。', '我不能吃那个苹果。', 'わたしはそのリンゴをたべられません。'], ['そのリンゴを食べられますか？', '你能吃那个苹果吗？', 'そのリンゴをたべられますか？']]],
        ['past', [['私はそのリンゴを食べられました。', '那个苹果我吃得下。（过去）', 'わたしはそのリンゴをたべられました。'], ['私はそのリンゴを食べられませんでした。', '那个苹果我当时吃不下。', 'わたしはそのリンゴをたべられませんでした。'], ['そのリンゴを食べられましたか？', '那个苹果你吃得下吗？（过去）', 'そのリンゴをたべられましたか？']]],
        ['plain', [['そのリンゴ、食べられる。', '那个苹果我能吃。', 'そのリンゴ、たべられる。'], ['そのリンゴ、食べられない。', '那个苹果我吃不了。', 'そのリンゴ、たべられない。'], ['そのリンゴ、食べられる？', '那个苹果你能吃吗？', 'そのリンゴ、たべられる？']]]
      ],
      note: '能力形：食べる → 食べられる（能吃）；否定 食べられない / 食べられません。',
      expand: [
        ['基本句', '私はそのリンゴを食べられません。', '我不能吃那个苹果。', 'わたしはそのリンゴをたべられません。'],
        ['+ 全部', '私はそのリンゴを全部は食べられません。', '那个苹果我吃不完。', 'わたしはそのリンゴをぜんぶはたべられません。'],
        ['+ 时间', '私は今そのリンゴを全部は食べられません。', '那个苹果我现在吃不完。', 'わたしはいまそのリンゴをぜんぶはたべられません。'],
        ['+ 原因（〜ので）', 'お腹がいっぱいなので、今そのリンゴを全部は食べられません。', '我吃饱了，所以现在吃不完那个苹果。', 'おなかがいっぱいなので、いまそのリンゴをぜんぶはたべられません。'],
        ['+ 更长的原因', '友達と昼ご飯を食べたばかりなので、今そのリンゴを全部は食べられません。', '我刚和朋友吃过午饭，所以现在吃不完那个苹果。', 'ともだちとひるごはんをたべたばかりなので、いまそのリンゴをぜんぶはたべられません。']
      ]
    }
  },

  es: {
    1: {
      tenses: [
        ['present', [['La manzana es roja.', '苹果是红的。'], ['La manzana no es roja.', '苹果不是红的。'], ['¿Es roja la manzana?', '苹果是红的吗？']]],
        ['imperfect', [['La manzana era roja.', '苹果以前是红的。'], ['La manzana no era roja.', '苹果以前不是红的。'], ['¿Era roja la manzana?', '苹果以前是红的吗？']]],
        ['future', [['La manzana va a estar roja pronto.', '苹果很快就会红了。'], ['La manzana no va a estar roja.', '苹果不会变红。'], ['¿Va a estar roja la manzana?', '苹果会变红吗？']]],
        ['perfect', [['La manzana ha estado roja toda la semana.', '苹果一整周都是红的。'], ['La manzana no ha estado roja mucho tiempo.', '苹果红了没多久。'], ['¿Ha estado roja mucho tiempo la manzana?', '苹果红了很久了吗？']]]
      ],
      note: '颜色是本来的样子用 ser（es roja）；“变红了、熟了”这种状态常用 estar（va a estar roja）。否定只要在动词前加 no。',
      expand: [
        ['基本句', 'La manzana es roja.', '苹果是红的。'],
        ['+ 形容词', 'La manzana grande es roja.', '那个大苹果是红的。'],
        ['+ 地点', 'La manzana grande de la mesa es roja.', '桌上的大苹果是红的。'],
        ['+ 程度', 'La manzana grande de la mesa es muy roja.', '桌上的大苹果非常红。'],
        ['+ 原因从句', 'La manzana grande de la mesa es muy roja porque está madura.', '桌上的大苹果非常红，因为它熟了。']
      ]
    },
    2: {
      tenses: [
        ['present', [['Es la manzana de Juan.', '那是胡安的苹果。'], ['No es la manzana de Juan.', '那不是胡安的苹果。'], ['¿Es la manzana de Juan?', '那是胡安的苹果吗？']]],
        ['imperfect', [['Era la manzana de Juan.', '那以前是胡安的苹果。'], ['No era la manzana de Juan.', '那以前不是胡安的苹果。'], ['¿Era la manzana de Juan?', '那以前是胡安的苹果吗？']]],
        ['future', [['Va a ser la manzana de Juan.', '那会是胡安的苹果。'], ['No va a ser la manzana de Juan.', '那不会是胡安的苹果。'], ['¿Va a ser la manzana de Juan?', '那会是胡安的苹果吗？']]]
      ],
      note: "西语没有 's，用 de 表示“…的”：la manzana de Juan。",
      expand: [
        ['基本句', 'Es la manzana de Juan.', '那是胡安的苹果。'],
        ['+ 形容词', 'Es la manzana roja de Juan.', '那是胡安的红苹果。'],
        ['+ 定语从句', 'Es la manzana roja que Juan compró.', '那是胡安买的红苹果。'],
        ['+ 时间地点', 'Es la manzana roja que Juan compró ayer en el mercado.', '那是胡安昨天在市场买的红苹果。'],
        ['+ 主句 Creo que', 'Creo que es la manzana roja que Juan compró ayer en el mercado.', '我想那是胡安昨天在市场买的红苹果。']
      ]
    },
    3: {
      tenses: [
        ['present', [['Le doy la manzana a Juan.', '我把苹果给胡安。'], ['No le doy la manzana a Juan.', '我不把苹果给胡安。'], ['¿Le doy la manzana a Juan?', '我要把苹果给胡安吗？']]],
        ['past', [['Le di la manzana a Juan.', '我把苹果给了胡安。'], ['No le di la manzana a Juan.', '我没把苹果给胡安。'], ['¿Le diste la manzana a Juan?', '你把苹果给胡安了吗？']]],
        ['future', [['Le voy a dar la manzana a Juan.', '我要把苹果给胡安。'], ['No le voy a dar la manzana a Juan.', '我不会把苹果给胡安。'], ['¿Le vas a dar la manzana a Juan?', '你要把苹果给胡安吗？']]],
        ['progressive', [['Le estoy dando la manzana a Juan.', '我正在把苹果给胡安。'], ['No le estoy dando la manzana a Juan.', '我没在把苹果给胡安。'], ['¿Le estás dando la manzana a Juan?', '你正在把苹果给胡安吗？']]],
        ['perfect', [['Le he dado la manzana a Juan.', '我已经把苹果给胡安了。'], ['No le he dado la manzana a Juan.', '我还没把苹果给胡安。'], ['¿Le has dado la manzana a Juan?', '你把苹果给胡安了吗？']]]
      ],
      note: 'dar 的变化：doy（我给）→ di（我给了）→ he dado（我已经给了）。le 指“给他”，后面的 a Juan 把“他”说清楚，两个同时出现很正常。',
      expand: [
        ['基本句', 'Le doy la manzana a Juan.', '我把苹果给胡安。'],
        ['+ 形容词', 'Le doy la manzana roja a Juan.', '我把红苹果给胡安。'],
        ['+ 时间', 'Le doy la manzana roja a Juan todas las mañanas.', '我每天早上把红苹果给胡安。'],
        ['+ 地点', 'Le doy la manzana roja a Juan en la escuela todas las mañanas.', '我每天早上在学校把红苹果给胡安。'],
        ['+ 原因从句', 'Le doy la manzana roja a Juan en la escuela todas las mañanas porque le gusta la fruta.', '我每天早上在学校把红苹果给胡安，因为他喜欢水果。']
      ]
    },
    4: {
      tenses: [
        ['present', [['Le damos la manzana.', '我们把苹果给他。'], ['No le damos la manzana.', '我们不把苹果给他。'], ['¿Le damos la manzana?', '我们把苹果给他吗？']]],
        ['past', [['Le dimos la manzana.', '我们把苹果给了他。'], ['No le dimos la manzana.', '我们没把苹果给他。'], ['¿Le dimos la manzana?', '我们把苹果给他了吗？']]],
        ['future', [['Le vamos a dar la manzana.', '我们要把苹果给他。'], ['No le vamos a dar la manzana.', '我们不会把苹果给他。'], ['¿Le vamos a dar la manzana?', '我们要把苹果给他吗？']]],
        ['perfect', [['Le hemos dado la manzana.', '我们已经把苹果给他了。'], ['No le hemos dado la manzana.', '我们还没把苹果给他。'], ['¿Le hemos dado la manzana?', '我们把苹果给他了吗？']]]
      ],
      note: '动词词尾就说明了主语：damos = 我们给，dimos = 我们给了，所以 nosotros 一般省略。',
      expand: [
        ['基本句', 'Le damos la manzana.', '我们把苹果给他。'],
        ['+ 最高级', 'Le damos la manzana más grande.', '我们把最大的苹果给他。'],
        ['+ 范围', 'Le damos la manzana más grande de la caja.', '我们把箱子里最大的苹果给他。'],
        ['+ 时间', 'Después del almuerzo, le damos la manzana más grande de la caja.', '午饭后，我们把箱子里最大的苹果给他。'],
        ['+ 原因从句', 'Después del almuerzo, le damos la manzana más grande porque nos ayudó.', '午饭后我们把最大的苹果给他，因为他帮了我们。']
      ]
    },
    5: {
      tenses: [
        ['present', [['Se la da a Juan.', '他把它给胡安。'], ['No se la da a Juan.', '他不把它给胡安。'], ['¿Se la da a Juan?', '他会把它给胡安吗？']]],
        ['past', [['Se la dio a Juan.', '他把它给了胡安。'], ['No se la dio a Juan.', '他没把它给胡安。'], ['¿Se la dio a Juan?', '他把它给胡安了吗？']]],
        ['future', [['Se la va a dar a Juan.', '他要把它给胡安。'], ['No se la va a dar a Juan.', '他不会把它给胡安。'], ['¿Se la va a dar a Juan?', '他要把它给胡安吗？']]],
        ['progressive', [['Se la está dando a Juan.', '他正在把它交给胡安。'], ['No se la está dando a Juan.', '他没在把它交给胡安。'], ['¿Se la está dando a Juan?', '他正在把它交给胡安吗？']]],
        ['perfect', [['Se la ha dado a Juan.', '他已经把它给胡安了。'], ['No se la ha dado a Juan.', '他还没把它给胡安。'], ['¿Se la ha dado a Juan?', '他把它给胡安了吗？']]]
      ],
      note: 'le 和 la 连在一起时，le 要变成 se：se la da（不能说 le la da）。代词放在变位动词前面。',
      expand: [
        ['基本句', 'Se la da a Juan.', '他把它给胡安。'],
        ['换成名词', 'Le da el libro a Juan.', '他把书给胡安。'],
        ['+ 方式', 'Le da el libro a Juan rápidamente.', '他很快把书交给胡安。'],
        ['+ 地点时间', 'Le da el libro a Juan en la puerta antes de la clase.', '上课前他在门口把书交给胡安。'],
        ['+ 目的从句', 'Le da el libro a Juan antes de la clase para que pueda leerlo.', '上课前他把书交给胡安，好让他能读。']
      ]
    },
    6: {
      tenses: [
        ['present', [['Ella se la da.', '她把它给他。'], ['Ella no se la da.', '她不把它给他。'], ['¿Ella se la da?', '她会把它给他吗？']]],
        ['past', [['Ella se la dio.', '她把它给了他。'], ['Ella no se la dio.', '她没把它给他。'], ['¿Ella se la dio?', '她把它给他了吗？']]],
        ['future', [['Ella se la va a dar.', '她要把它给他。'], ['Ella no se la va a dar.', '她不会把它给他。'], ['¿Ella se la va a dar?', '她要把它给他吗？']]],
        ['perfect', [['Ella se la ha dado.', '她已经把它给他了。'], ['Ella no se la ha dado.', '她还没把它给他。'], ['¿Ella se la ha dado?', '她把它给他了吗？']]]
      ],
      note: '口语里疑问句常常不倒装，只靠升调：¿Ella se la dio?',
      expand: [
        ['基本句', 'Ella se la da.', '她把它给他。'],
        ['换成名词', 'Ella le da la carta.', '她把信给他。'],
        ['+ 方式', 'Ella le da la carta con una sonrisa.', '她笑着把信给他。'],
        ['+ 地点', 'Ella le da la carta con una sonrisa en la estación.', '她在车站笑着把信给他。'],
        ['+ 并列句', 'Ella le da la carta en la estación, y él la lee en el tren.', '她在车站把信给他，他在火车上读。']
      ]
    },
    7: {
      forms: ['一般疑问', '特殊疑问', '否定疑问'],
      tenses: [
        ['present', [['¿Es roja la manzana?', '苹果是红的吗？'], ['¿De qué color es la manzana?', '苹果是什么颜色？'], ['¿No es roja la manzana?', '苹果不是红的吗？']]],
        ['imperfect', [['¿Era roja la manzana?', '苹果以前是红的吗？'], ['¿De qué color era la manzana?', '苹果以前是什么颜色？'], ['¿No era roja la manzana?', '苹果以前不是红的吗？']]],
        ['future', [['¿Va a estar roja la manzana?', '苹果会变红吗？'], ['¿Cuándo va a estar roja la manzana?', '苹果什么时候会变红？'], ['¿No va a estar roja la manzana?', '苹果不会变红吗？']]]
      ],
      note: '西语疑问句前后都要有问号：¿…?；疑问词 qué、cuándo 都带重音符号。',
      expand: [
        ['基本句', '¿Es roja la manzana?', '苹果是红的吗？'],
        ['+ 形容词', '¿Es roja la manzana grande?', '那个大苹果是红的吗？'],
        ['+ 地点', '¿Es roja la manzana grande de la caja?', '箱子里的大苹果是红的吗？'],
        ['+ 还', '¿Sigue roja la manzana grande de la caja?', '箱子里的大苹果还是红的吗？'],
        ['+ 定语从句', '¿Sigue roja la manzana que compraste ayer?', '你昨天买的苹果还是红的吗？']
      ]
    },
    8: {
      tenses: [
        ['present', [['Las manzanas son rojas.', '这些苹果是红的。'], ['Las manzanas no son rojas.', '这些苹果不是红的。'], ['¿Son rojas las manzanas?', '这些苹果是红的吗？']]],
        ['imperfect', [['Las manzanas eran rojas.', '这些苹果以前是红的。'], ['Las manzanas no eran rojas.', '这些苹果以前不是红的。'], ['¿Eran rojas las manzanas?', '这些苹果以前是红的吗？']]],
        ['future', [['Las manzanas van a estar rojas.', '这些苹果会变红。'], ['Las manzanas no van a estar rojas.', '这些苹果不会变红。'], ['¿Van a estar rojas las manzanas?', '这些苹果会变红吗？']]]
      ],
      note: '复数时冠词、名词、形容词、动词全部一起变：la manzana es roja → las manzanas son rojas。',
      expand: [
        ['基本句', 'Las manzanas son rojas.', '这些苹果是红的。'],
        ['+ todas', 'Todas las manzanas son rojas.', '所有的苹果都是红的。'],
        ['+ 地点', 'Todas las manzanas de esta cesta son rojas.', '这个篮子里的苹果都是红的。'],
        ['+ 并列形容词', 'Todas las manzanas de esta cesta son rojas y dulces.', '这个篮子里的苹果都又红又甜。'],
        ['+ 原因从句', 'Todas las manzanas de esta cesta son rojas y dulces porque crecieron al sol.', '这个篮子里的苹果都又红又甜，因为它们是在阳光下长大的。']
      ]
    },
    9: {
      tenses: [
        ['present', [['Debo dársela.', '我必须把它给他。'], ['No tengo que dársela.', '我不必把它给他。'], ['¿Tengo que dársela?', '我必须把它给他吗？']]],
        ['past', [['Tuve que dársela.', '我当时不得不把它给他。'], ['No tuve que dársela.', '我当时不必把它给他。'], ['¿Tuviste que dársela?', '你当时必须把它给他吗？']]],
        ['future', [['Voy a tener que dársela.', '我到时候得把它给他。'], ['No voy a tener que dársela.', '我到时候不用把它给他。'], ['¿Vas a tener que dársela?', '你到时候得把它给他吗？']]]
      ],
      note: '“不必”要说 no tengo que；no debo 是“不应该”。代词可以粘在动词原形后面：dar + se + la = dársela（注意加重音符号）。',
      expand: [
        ['基本句', 'Debo dársela.', '我必须把它给他。'],
        ['换成名词', 'Debo darle la llave.', '我必须把钥匙给他。'],
        ['+ 时间', 'Hoy debo darle la llave.', '我今天必须把钥匙给他。'],
        ['+ 时间从句', 'Hoy debo darle la llave antes de que se vaya.', '他走之前，我今天必须把钥匙给他。'],
        ['+ 目的地', 'Hoy debo darle la llave antes de que se vaya a Tokio.', '他去东京之前，我今天必须把钥匙给他。']
      ]
    },
    10: {
      tenses: [
        ['present', [['Quiero dársela a ella.', '我想把它给她。'], ['No quiero dársela a ella.', '我不想把它给她。'], ['¿Quieres dársela a ella?', '你想把它给她吗？']]],
        ['imperfect', [['Quería dársela a ella.', '我当时想把它给她。'], ['No quería dársela a ella.', '我当时不想把它给她。'], ['¿Querías dársela a ella?', '你当时想把它给她吗？']]],
        ['polite', [['Me gustaría dársela a ella.', '我想把它给她（更礼貌）。'], ['No me gustaría dársela a ella.', '我不太想把它给她。'], ['¿Te gustaría dársela a ella?', '你想不想把它给她？']]]
      ],
      note: 'quiero 后面直接接动词原形，变时态只变 quiero → quería。说得更客气用 me gustaría。',
      expand: [
        ['基本句', 'Quiero dársela a ella.', '我想把它给她。'],
        ['换成名词', 'Quiero darle este libro.', '我想把这本书给她。'],
        ['+ 时间', 'Mañana quiero darle este libro.', '我想明天把这本书给她。'],
        ['+ 地点', 'Mañana quiero darle este libro en la fiesta.', '我想明天在聚会上把这本书给她。'],
        ['+ 原因从句', 'Mañana quiero darle este libro en la fiesta porque le encantan las historias.', '我想明天在聚会上把这本书给她，因为她特别喜欢故事。']
      ]
    },
    11: {
      tenses: [
        ['future', [['Voy a dársela mañana.', '我明天要把它给他。'], ['No voy a dársela mañana.', '我明天不打算把它给他。'], ['¿Vas a dársela mañana?', '你明天要把它给他吗？']]],
        ['present', [['Se la doy mañana.', '我明天把它给他。'], ['No se la doy mañana.', '我明天不给他。'], ['¿Se la das mañana?', '你明天把它给他吗？']]],
        ['past', [['Se la di ayer.', '我昨天把它给他了。'], ['No se la di ayer.', '我昨天没把它给他。'], ['¿Se la diste ayer?', '你昨天把它给他了吗？']]]
      ],
      note: '口语里最常用 ir a + 动词原形 表示将来；现在时加上 mañana 也能表示将来。',
      expand: [
        ['基本句', 'Voy a dársela mañana.', '我明天要把它给他。'],
        ['换成名词', 'Voy a darle el dinero mañana.', '我明天要把钱给他。'],
        ['+ 具体时间', 'Voy a darle el dinero mañana por la mañana.', '我明天上午要把钱给他。'],
        ['+ 地点', 'Voy a darle el dinero mañana por la mañana en el banco.', '我明天上午要在银行把钱给他。'],
        ['+ 条件从句', 'Si está libre, voy a darle el dinero mañana por la mañana en el banco.', '如果他有空，我明天上午要在银行把钱给他。']
      ]
    },
    12: {
      tenses: [
        ['present', [['Puedo comer la manzana.', '我能吃这个苹果。'], ['No puedo comer la manzana.', '我不能吃这个苹果。'], ['¿Puedo comer la manzana?', '我能吃这个苹果吗？']]],
        ['past', [['Pude comer la manzana.', '我（终于）吃上了那个苹果。'], ['No pude comer la manzana.', '我当时没能吃那个苹果。'], ['¿Pudiste comer la manzana?', '你吃上那个苹果了吗？']]],
        ['future', [['Voy a poder comer la manzana.', '我到时候就能吃这个苹果了。'], ['No voy a poder comer la manzana.', '我到时候吃不了这个苹果。'], ['¿Vas a poder comer la manzana?', '你到时候能吃这个苹果吗？']]]
      ],
      note: 'poder 是不规则动词：puedo → pude；将来用 voy a poder。',
      expand: [
        ['基本句', 'No puedo comer la manzana.', '我不能吃这个苹果。'],
        ['+ toda', 'No puedo comer toda la manzana.', '我吃不了一整个苹果。'],
        ['+ 时间', 'Ahora no puedo comer toda la manzana.', '我现在吃不了一整个苹果。'],
        ['+ 原因从句', 'Ahora no puedo comer toda la manzana porque estoy lleno.', '我现在吃不了一整个苹果，因为我饱了。'],
        ['+ 更长的从句', 'Ahora no puedo comer toda la manzana porque acabo de almorzar con mis amigos.', '我现在吃不了一整个苹果，因为我刚和朋友吃过午饭。']
      ]
    }
  },
  pt: {
    1: {
      tenses: [
        ['present', [['A maçã é vermelha.', '苹果是红的。'], ['A maçã não é vermelha.', '苹果不是红的。'], ['A maçã é vermelha?', '苹果是红的吗？']]],
        ['imperfect', [['A maçã era vermelha.', '苹果以前是红的。'], ['A maçã não era vermelha.', '苹果以前不是红的。'], ['A maçã era vermelha?', '苹果以前是红的吗？']]],
        ['future', [['A maçã vai ficar vermelha logo.', '苹果很快就会红了。'], ['A maçã não vai ficar vermelha.', '苹果不会变红。'], ['A maçã vai ficar vermelha?', '苹果会变红吗？']]],
        ['progressive', [['A maçã está ficando vermelha.', '苹果正在变红。'], ['A maçã não está ficando vermelha.', '苹果没在变红。'], ['A maçã está ficando vermelha?', '苹果正在变红吗？']]]
      ],
      note: '本来的样子用 ser（é vermelha）；“变红”用 ficar（vai ficar vermelha）。否定只要在动词前加 não；问句语序不变，句尾升调。',
      expand: [
        ['基本句', 'A maçã é vermelha.', '苹果是红的。'],
        ['+ 形容词', 'A maçã grande é vermelha.', '那个大苹果是红的。'],
        ['+ 地点', 'A maçã grande da mesa é vermelha.', '桌上的大苹果是红的。'],
        ['+ 程度', 'A maçã grande da mesa é muito vermelha.', '桌上的大苹果非常红。'],
        ['+ 原因从句', 'A maçã grande da mesa é muito vermelha porque está madura.', '桌上的大苹果非常红，因为它熟了。']
      ]
    },
    2: {
      tenses: [
        ['present', [['É a maçã do João.', '那是若昂的苹果。'], ['Não é a maçã do João.', '那不是若昂的苹果。'], ['É a maçã do João?', '那是若昂的苹果吗？']]],
        ['imperfect', [['Era a maçã do João.', '那以前是若昂的苹果。'], ['Não era a maçã do João.', '那以前不是若昂的苹果。'], ['Era a maçã do João?', '那以前是若昂的苹果吗？']]],
        ['future', [['Vai ser a maçã do João.', '那会是若昂的苹果。'], ['Não vai ser a maçã do João.', '那不会是若昂的苹果。'], ['Vai ser a maçã do João?', '那会是若昂的苹果吗？']]]
      ],
      note: '葡语用 de 表示“…的”：de + o = do（a maçã do João），de + a = da（a maçã da Maria）。',
      expand: [
        ['基本句', 'É a maçã do João.', '那是若昂的苹果。'],
        ['+ 形容词', 'É a maçã vermelha do João.', '那是若昂的红苹果。'],
        ['+ 定语从句', 'É a maçã vermelha que o João comprou.', '那是若昂买的红苹果。'],
        ['+ 时间地点', 'É a maçã vermelha que o João comprou ontem na feira.', '那是若昂昨天在集市买的红苹果。'],
        ['+ 主句 Acho que', 'Acho que é a maçã vermelha que o João comprou ontem na feira.', '我想那是若昂昨天在集市买的红苹果。']
      ]
    },
    3: {
      tenses: [
        ['present', [['Eu dou a maçã para o João.', '我把苹果给若昂。'], ['Eu não dou a maçã para o João.', '我不把苹果给若昂。'], ['Eu dou a maçã para o João?', '我要把苹果给若昂吗？']]],
        ['past', [['Eu dei a maçã para o João.', '我把苹果给了若昂。'], ['Eu não dei a maçã para o João.', '我没把苹果给若昂。'], ['Você deu a maçã para o João?', '你把苹果给若昂了吗？']]],
        ['future', [['Eu vou dar a maçã para o João.', '我要把苹果给若昂。'], ['Eu não vou dar a maçã para o João.', '我不会把苹果给若昂。'], ['Você vai dar a maçã para o João?', '你要把苹果给若昂吗？']]],
        ['progressive', [['Eu estou dando a maçã para o João.', '我正在把苹果给若昂。'], ['Eu não estou dando a maçã para o João.', '我没在把苹果给若昂。'], ['Você está dando a maçã para o João?', '你正在把苹果给若昂吗？']]]
      ],
      note: 'dar 的变化：dou（我给）→ dei（我给了）→ vou dar（我要给）→ estou dando（我正在给）。巴西口语里 para 常说成 pra。',
      expand: [
        ['基本句', 'Eu dou a maçã para o João.', '我把苹果给若昂。'],
        ['+ 形容词', 'Eu dou a maçã vermelha para o João.', '我把红苹果给若昂。'],
        ['+ 时间', 'Eu dou a maçã vermelha para o João todas as manhãs.', '我每天早上把红苹果给若昂。'],
        ['+ 地点', 'Eu dou a maçã vermelha para o João na escola todas as manhãs.', '我每天早上在学校把红苹果给若昂。'],
        ['+ 原因从句', 'Eu dou a maçã vermelha para o João na escola todas as manhãs porque ele gosta de fruta.', '我每天早上在学校把红苹果给若昂，因为他喜欢水果。']
      ]
    },
    4: {
      tenses: [
        ['present', [['Nós damos a maçã para ele.', '我们把苹果给他。'], ['Nós não damos a maçã para ele.', '我们不把苹果给他。'], ['Nós damos a maçã para ele?', '我们把苹果给他吗？']]],
        ['past', [['Nós demos a maçã para ele.', '我们把苹果给了他。'], ['Nós não demos a maçã para ele.', '我们没把苹果给他。'], ['Nós demos a maçã para ele?', '我们把苹果给他了吗？']]],
        ['future', [['Nós vamos dar a maçã para ele.', '我们要把苹果给他。'], ['Nós não vamos dar a maçã para ele.', '我们不会把苹果给他。'], ['Nós vamos dar a maçã para ele?', '我们要把苹果给他吗？']]],
        ['progressive', [['Nós estamos dando a maçã para ele.', '我们正在把苹果给他。'], ['Nós não estamos dando a maçã para ele.', '我们没在把苹果给他。'], ['Nós estamos dando a maçã para ele?', '我们正在把苹果给他吗？']]]
      ],
      note: '动词词尾就说明了主语：damos = 我们给，demos = 我们给了，所以 nós 常常省略。口语也说 a gente dá。',
      expand: [
        ['基本句', 'Nós damos a maçã para ele.', '我们把苹果给他。'],
        ['+ 最高级', 'Nós damos a maior maçã para ele.', '我们把最大的苹果给他。'],
        ['+ 范围', 'Nós damos a maior maçã da caixa para ele.', '我们把箱子里最大的苹果给他。'],
        ['+ 时间', 'Depois do almoço, nós damos a maior maçã da caixa para ele.', '午饭后，我们把箱子里最大的苹果给他。'],
        ['+ 原因从句', 'Depois do almoço, nós damos a maior maçã para ele porque ele nos ajudou.', '午饭后我们把最大的苹果给他，因为他帮了我们。']
      ]
    },
    5: {
      tenses: [
        ['present', [['Ele a dá para o João.', '他把它给若昂。'], ['Ele não a dá para o João.', '他不把它给若昂。'], ['Ele a dá para o João?', '他会把它给若昂吗？']]],
        ['past', [['Ele a deu para o João.', '他把它给了若昂。'], ['Ele não a deu para o João.', '他没把它给若昂。'], ['Ele a deu para o João?', '他把它给若昂了吗？']]],
        ['future', [['Ele vai dá-la para o João.', '他要把它给若昂。'], ['Ele não vai dá-la para o João.', '他不会把它给若昂。'], ['Ele vai dá-la para o João?', '他要把它给若昂吗？']]]
      ],
      note: '代词 a（它）放在变位动词前面：a dá、a deu；接在原形后面时 dar 去掉 r：dá-la。口语里常直接省掉“它”：Ele dá pro João。',
      expand: [
        ['基本句', 'Ele a dá para o João.', '他把它给若昂。'],
        ['换成名词', 'Ele dá o livro para o João.', '他把书给若昂。'],
        ['+ 方式', 'Ele dá o livro para o João rapidamente.', '他很快把书交给若昂。'],
        ['+ 地点时间', 'Ele dá o livro para o João na porta antes da aula.', '上课前他在门口把书交给若昂。'],
        ['+ 目的从句', 'Ele dá o livro para o João antes da aula para que ele possa lê-lo.', '上课前他把书交给若昂，好让他能读。']
      ]
    },
    6: {
      tenses: [
        ['present', [['Ela a dá para ele.', '她把它给他。'], ['Ela não a dá para ele.', '她不把它给他。'], ['Ela a dá para ele?', '她会把它给他吗？']]],
        ['past', [['Ela a deu para ele.', '她把它给了他。'], ['Ela não a deu para ele.', '她没把它给他。'], ['Ela a deu para ele?', '她把它给他了吗？']]],
        ['future', [['Ela vai dá-la para ele.', '她要把它给他。'], ['Ela não vai dá-la para ele.', '她不会把它给他。'], ['Ela vai dá-la para ele?', '她要把它给他吗？']]]
      ],
      note: '“它”用 a 放在动词前，“给他”用 para ele 放在后面，两个代词不叠在一起。',
      expand: [
        ['基本句', 'Ela a dá para ele.', '她把它给他。'],
        ['换成名词', 'Ela dá a carta para ele.', '她把信给他。'],
        ['+ 方式', 'Ela dá a carta para ele com um sorriso.', '她笑着把信给他。'],
        ['+ 地点', 'Ela dá a carta para ele com um sorriso na estação.', '她在车站笑着把信给他。'],
        ['+ 并列句', 'Ela dá a carta para ele na estação, e ele a lê no trem.', '她在车站把信给他，他在火车上读。']
      ]
    },
    7: {
      forms: ['一般疑问', '特殊疑问', '否定疑问'],
      tenses: [
        ['present', [['A maçã é vermelha?', '苹果是红的吗？'], ['De que cor é a maçã?', '苹果是什么颜色？'], ['A maçã não é vermelha?', '苹果不是红的吗？']]],
        ['imperfect', [['A maçã era vermelha?', '苹果以前是红的吗？'], ['De que cor era a maçã?', '苹果以前是什么颜色？'], ['A maçã não era vermelha?', '苹果以前不是红的吗？']]],
        ['future', [['A maçã vai ficar vermelha?', '苹果会变红吗？'], ['Quando a maçã vai ficar vermelha?', '苹果什么时候会变红？'], ['A maçã não vai ficar vermelha?', '苹果不会变红吗？']]]
      ],
      note: '巴西葡语问句一般不倒装，只把句尾语调升高；疑问词放在最前面：De que cor…? Quando…?',
      expand: [
        ['基本句', 'A maçã é vermelha?', '苹果是红的吗？'],
        ['+ 形容词', 'A maçã grande é vermelha?', '那个大苹果是红的吗？'],
        ['+ 地点', 'A maçã grande da caixa é vermelha?', '箱子里的大苹果是红的吗？'],
        ['+ 还', 'A maçã grande da caixa ainda está vermelha?', '箱子里的大苹果还是红的吗？'],
        ['+ 定语从句', 'A maçã que você comprou ontem ainda está vermelha?', '你昨天买的苹果还是红的吗？']
      ]
    },
    8: {
      tenses: [
        ['present', [['As maçãs são vermelhas.', '这些苹果是红的。'], ['As maçãs não são vermelhas.', '这些苹果不是红的。'], ['As maçãs são vermelhas?', '这些苹果是红的吗？']]],
        ['imperfect', [['As maçãs eram vermelhas.', '这些苹果以前是红的。'], ['As maçãs não eram vermelhas.', '这些苹果以前不是红的。'], ['As maçãs eram vermelhas?', '这些苹果以前是红的吗？']]],
        ['future', [['As maçãs vão ficar vermelhas.', '这些苹果会变红。'], ['As maçãs não vão ficar vermelhas.', '这些苹果不会变红。'], ['As maçãs vão ficar vermelhas?', '这些苹果会变红吗？']]]
      ],
      note: '复数时冠词、名词、形容词、动词全部一起变：a maçã é vermelha → as maçãs são vermelhas。',
      expand: [
        ['基本句', 'As maçãs são vermelhas.', '这些苹果是红的。'],
        ['+ todas', 'Todas as maçãs são vermelhas.', '所有的苹果都是红的。'],
        ['+ 地点', 'Todas as maçãs desta cesta são vermelhas.', '这个篮子里的苹果都是红的。'],
        ['+ 并列形容词', 'Todas as maçãs desta cesta são vermelhas e doces.', '这个篮子里的苹果都又红又甜。'],
        ['+ 原因从句', 'Todas as maçãs desta cesta são vermelhas e doces porque cresceram no sol.', '这个篮子里的苹果都又红又甜，因为它们是在阳光下长大的。']
      ]
    },
    9: {
      tenses: [
        ['present', [['Eu tenho que dá-la a ele.', '我必须把它给他。'], ['Eu não tenho que dá-la a ele.', '我不必把它给他。'], ['Eu tenho que dá-la a ele?', '我必须把它给他吗？']]],
        ['past', [['Eu tive que dá-la a ele.', '我当时不得不把它给他。'], ['Eu não tive que dá-la a ele.', '我当时不必把它给他。'], ['Você teve que dá-la a ele?', '你当时必须把它给他吗？']]],
        ['future', [['Eu vou ter que dá-la a ele.', '我到时候得把它给他。'], ['Eu não vou ter que dá-la a ele.', '我到时候不用把它给他。'], ['Você vai ter que dá-la a ele?', '你到时候得把它给他吗？']]]
      ],
      note: 'ter que + 原形 = 必须；“不必”是 não ter que，“不应该”是 não dever。代词接在原形后面：dar + a = dá-la。',
      expand: [
        ['基本句', 'Eu tenho que dá-la a ele.', '我必须把它给他。'],
        ['换成名词', 'Eu tenho que dar a chave para ele.', '我必须把钥匙给他。'],
        ['+ 时间', 'Hoje eu tenho que dar a chave para ele.', '我今天必须把钥匙给他。'],
        ['+ 时间从句', 'Hoje eu tenho que dar a chave para ele antes que ele vá embora.', '他走之前，我今天必须把钥匙给他。'],
        ['+ 目的地', 'Hoje eu tenho que dar a chave para ele antes que ele vá para Tóquio.', '他去东京之前，我今天必须把钥匙给他。']
      ]
    },
    10: {
      tenses: [
        ['present', [['Eu quero dá-la a ela.', '我想把它给她。'], ['Eu não quero dá-la a ela.', '我不想把它给她。'], ['Você quer dá-la a ela?', '你想把它给她吗？']]],
        ['imperfect', [['Eu queria dá-la a ela.', '我当时想把它给她。'], ['Eu não queria dá-la a ela.', '我当时不想把它给她。'], ['Você queria dá-la a ela?', '你当时想把它给她吗？']]],
        ['polite', [['Eu gostaria de dá-la a ela.', '我想把它给她（更礼貌）。'], ['Eu não gostaria de dá-la a ela.', '我不太想把它给她。'], ['Você gostaria de dá-la a ela?', '你想不想把它给她？']]]
      ],
      note: 'quero 后面直接接动词原形，变时态只变 quero → queria。说得更客气用 gostaria de + 原形（注意要加 de）。',
      expand: [
        ['基本句', 'Eu quero dá-la a ela.', '我想把它给她。'],
        ['换成名词', 'Eu quero dar este livro para ela.', '我想把这本书给她。'],
        ['+ 时间', 'Amanhã eu quero dar este livro para ela.', '我想明天把这本书给她。'],
        ['+ 地点', 'Amanhã eu quero dar este livro para ela na festa.', '我想明天在聚会上把这本书给她。'],
        ['+ 原因从句', 'Amanhã eu quero dar este livro para ela na festa porque ela adora histórias.', '我想明天在聚会上把这本书给她，因为她特别喜欢故事。']
      ]
    },
    11: {
      tenses: [
        ['future', [['Eu vou dá-la a ele amanhã.', '我明天要把它给他。'], ['Eu não vou dá-la a ele amanhã.', '我明天不打算把它给他。'], ['Você vai dá-la a ele amanhã?', '你明天要把它给他吗？']]],
        ['present', [['Eu a dou a ele amanhã.', '我明天把它给他。'], ['Eu não a dou a ele amanhã.', '我明天不给他。'], ['Você a dá a ele amanhã?', '你明天把它给他吗？']]],
        ['past', [['Eu a dei a ele ontem.', '我昨天把它给他了。'], ['Eu não a dei a ele ontem.', '我昨天没把它给他。'], ['Você a deu a ele ontem?', '你昨天把它给他了吗？']]]
      ],
      note: '口语里最常用 ir + 动词原形 表示将来（vou dar，中间不加 a）；现在时加上 amanhã 也能表示将来。',
      expand: [
        ['基本句', 'Eu vou dá-la a ele amanhã.', '我明天要把它给他。'],
        ['换成名词', 'Eu vou dar o dinheiro para ele amanhã.', '我明天要把钱给他。'],
        ['+ 具体时间', 'Eu vou dar o dinheiro para ele amanhã de manhã.', '我明天上午要把钱给他。'],
        ['+ 地点', 'Eu vou dar o dinheiro para ele amanhã de manhã no banco.', '我明天上午要在银行把钱给他。'],
        ['+ 条件从句', 'Se ele estiver livre, eu vou dar o dinheiro para ele amanhã de manhã no banco.', '如果他有空，我明天上午要在银行把钱给他。']
      ]
    },
    12: {
      tenses: [
        ['present', [['Eu posso comer a maçã.', '我能吃这个苹果。'], ['Eu não posso comer a maçã.', '我不能吃这个苹果。'], ['Eu posso comer a maçã?', '我能吃这个苹果吗？']]],
        ['past', [['Eu pude comer a maçã.', '我（终于）吃上了那个苹果。'], ['Eu não pude comer a maçã.', '我当时没能吃那个苹果。'], ['Você pôde comer a maçã?', '你吃上那个苹果了吗？']]],
        ['future', [['Eu vou poder comer a maçã.', '我到时候就能吃这个苹果了。'], ['Eu não vou poder comer a maçã.', '我到时候吃不了这个苹果。'], ['Você vai poder comer a maçã?', '你到时候能吃这个苹果吗？']]]
      ],
      note: 'poder 是不规则动词：posso → pude（他是 pôde）；将来用 vou poder。',
      expand: [
        ['基本句', 'Eu não posso comer a maçã.', '我不能吃这个苹果。'],
        ['+ inteira', 'Eu não posso comer a maçã inteira.', '我吃不了一整个苹果。'],
        ['+ 时间', 'Agora eu não posso comer a maçã inteira.', '我现在吃不了一整个苹果。'],
        ['+ 原因从句', 'Agora eu não posso comer a maçã inteira porque estou cheio.', '我现在吃不了一整个苹果，因为我饱了。'],
        ['+ 更长的从句', 'Agora eu não posso comer a maçã inteira porque acabei de almoçar com meus amigos.', '我现在吃不了一整个苹果，因为我刚和朋友吃过午饭。']
      ]
    }
  },
  de: {
    1: {
      tenses: [
        ['present', [['Der Apfel ist rot.', '苹果是红的。'], ['Der Apfel ist nicht rot.', '苹果不是红的。'], ['Ist der Apfel rot?', '苹果是红的吗？']]],
        ['praeteritum', [['Der Apfel war rot.', '苹果以前是红的。'], ['Der Apfel war nicht rot.', '苹果以前不是红的。'], ['War der Apfel rot?', '苹果以前是红的吗？']]],
        ['future', [['Der Apfel wird bald rot.', '苹果很快就会红了。'], ['Der Apfel wird nicht rot.', '苹果不会变红。'], ['Wird der Apfel rot?', '苹果会变红吗？']]]
      ],
      note: '本来的样子用 sein（ist / war）；“变红”用 werden（wird rot）。否定把 nicht 放在形容词前面；问句把动词放到句首。',
      expand: [
        ['基本句', 'Der Apfel ist rot.', '苹果是红的。'],
        ['+ 形容词', 'Der große Apfel ist rot.', '那个大苹果是红的。'],
        ['+ 地点', 'Der große Apfel auf dem Tisch ist rot.', '桌上的大苹果是红的。'],
        ['+ 程度', 'Der große Apfel auf dem Tisch ist sehr rot.', '桌上的大苹果非常红。'],
        ['+ 原因从句', 'Der große Apfel auf dem Tisch ist sehr rot, weil er reif ist.', '桌上的大苹果非常红，因为它熟了。']
      ]
    },
    2: {
      tenses: [
        ['present', [['Das ist Johanns Apfel.', '那是约翰的苹果。'], ['Das ist nicht Johanns Apfel.', '那不是约翰的苹果。'], ['Ist das Johanns Apfel?', '那是约翰的苹果吗？']]],
        ['praeteritum', [['Das war Johanns Apfel.', '那以前是约翰的苹果。'], ['Das war nicht Johanns Apfel.', '那以前不是约翰的苹果。'], ['War das Johanns Apfel?', '那以前是约翰的苹果吗？']]],
        ['future', [['Das wird Johanns Apfel sein.', '那大概是约翰的苹果。'], ['Das wird nicht Johanns Apfel sein.', '那大概不是约翰的苹果。'], ['Wird das Johanns Apfel sein?', '那会是约翰的苹果吗？']]]
      ],
      note: '“谁的”：人名加 -s 放在名词前面（Johanns Apfel），也可以说 der Apfel von Johann。werden + sein 在这里表示推测：“大概是”。',
      expand: [
        ['基本句', 'Das ist Johanns Apfel.', '那是约翰的苹果。'],
        ['+ 形容词', 'Das ist Johanns roter Apfel.', '那是约翰的红苹果。'],
        ['+ 定语从句', 'Das ist der rote Apfel, den Johann gekauft hat.', '那是约翰买的红苹果。'],
        ['+ 时间地点', 'Das ist der rote Apfel, den Johann gestern auf dem Markt gekauft hat.', '那是约翰昨天在市场买的红苹果。'],
        ['+ 主句 Ich glaube', 'Ich glaube, das ist der rote Apfel, den Johann gestern auf dem Markt gekauft hat.', '我想那是约翰昨天在市场买的红苹果。']
      ]
    },
    3: {
      tenses: [
        ['present', [['Ich gebe Johann den Apfel.', '我把苹果给约翰。'], ['Ich gebe Johann den Apfel nicht.', '我不把苹果给约翰。'], ['Gibst du Johann den Apfel?', '你把苹果给约翰吗？']]],
        ['perfect', [['Ich habe Johann den Apfel gegeben.', '我把苹果给了约翰。'], ['Ich habe Johann den Apfel nicht gegeben.', '我没把苹果给约翰。'], ['Hast du Johann den Apfel gegeben?', '你把苹果给约翰了吗？']]],
        ['future', [['Ich werde Johann den Apfel geben.', '我要把苹果给约翰。'], ['Ich werde Johann den Apfel nicht geben.', '我不会把苹果给约翰。'], ['Wirst du Johann den Apfel geben?', '你要把苹果给约翰吗？']]]
      ],
      note: '口语里说过去的事用现在完成时：haben + 过去分词，gegeben 放在最后。nicht 放在句子最后（Ich gebe ihm den Apfel nicht）。',
      expand: [
        ['基本句', 'Ich gebe Johann den Apfel.', '我把苹果给约翰。'],
        ['+ 形容词', 'Ich gebe Johann den roten Apfel.', '我把红苹果给约翰。'],
        ['+ 时间', 'Ich gebe Johann jeden Morgen den roten Apfel.', '我每天早上把红苹果给约翰。'],
        ['+ 地点', 'Ich gebe Johann jeden Morgen in der Schule den roten Apfel.', '我每天早上在学校把红苹果给约翰。'],
        ['+ 原因从句', 'Ich gebe Johann jeden Morgen in der Schule den roten Apfel, weil er gern Obst isst.', '我每天早上在学校把红苹果给约翰，因为他喜欢吃水果。']
      ]
    },
    4: {
      tenses: [
        ['present', [['Wir geben ihm den Apfel.', '我们把苹果给他。'], ['Wir geben ihm den Apfel nicht.', '我们不把苹果给他。'], ['Geben wir ihm den Apfel?', '我们要把苹果给他吗？']]],
        ['perfect', [['Wir haben ihm den Apfel gegeben.', '我们把苹果给了他。'], ['Wir haben ihm den Apfel nicht gegeben.', '我们没把苹果给他。'], ['Haben wir ihm den Apfel gegeben?', '我们把苹果给他了吗？']]],
        ['future', [['Wir werden ihm den Apfel geben.', '我们要把苹果给他。'], ['Wir werden ihm den Apfel nicht geben.', '我们不会把苹果给他。'], ['Werden wir ihm den Apfel geben?', '我们会把苹果给他吗？']]]
      ],
      note: 'geben 跟着主语变：ich gebe、du gibst、er gibt、wir geben、ihr gebt、sie geben。du 和 er 的 e 变成 i。',
      expand: [
        ['基本句', 'Wir geben ihm den Apfel.', '我们把苹果给他。'],
        ['+ 最高级', 'Wir geben ihm den größten Apfel.', '我们把最大的苹果给他。'],
        ['+ 范围', 'Wir geben ihm den größten Apfel aus der Kiste.', '我们把箱子里最大的苹果给他。'],
        ['+ 时间（动词仍在第二位）', 'Nach dem Mittagessen geben wir ihm den größten Apfel aus der Kiste.', '午饭后，我们把箱子里最大的苹果给他。'],
        ['+ 原因从句', 'Nach dem Mittagessen geben wir ihm den größten Apfel, weil er uns geholfen hat.', '午饭后我们把最大的苹果给他，因为他帮了我们。']
      ]
    },
    5: {
      tenses: [
        ['present', [['Er gibt ihn Johann.', '他把它给约翰。'], ['Er gibt ihn Johann nicht.', '他不把它给约翰。'], ['Gibt er ihn Johann?', '他把它给约翰吗？']]],
        ['perfect', [['Er hat ihn Johann gegeben.', '他把它给了约翰。'], ['Er hat ihn Johann nicht gegeben.', '他没把它给约翰。'], ['Hat er ihn Johann gegeben?', '他把它给约翰了吗？']]],
        ['future', [['Er wird ihn Johann geben.', '他会把它给约翰。'], ['Er wird ihn Johann nicht geben.', '他不会把它给约翰。'], ['Wird er ihn Johann geben?', '他会把它给约翰吗？']]]
      ],
      note: '“它”要看名词的性：der Apfel → ihn，die Birne → sie，das Buch → es。代词宾语放在名词前面。',
      expand: [
        ['基本句', 'Er gibt ihn Johann.', '他把它给约翰。'],
        ['换成名词', 'Er gibt Johann den Schlüssel.', '他把钥匙给约翰。'],
        ['+ 时间', 'Er gibt Johann heute den Schlüssel.', '他今天把钥匙给约翰。'],
        ['+ 地点', 'Er gibt Johann heute im Büro den Schlüssel.', '他今天在办公室把钥匙给约翰。'],
        ['+ 目的从句', 'Er gibt Johann heute im Büro den Schlüssel, damit er die Tür öffnen kann.', '他今天在办公室把钥匙给约翰，好让他能开门。']
      ]
    },
    6: {
      tenses: [
        ['present', [['Sie gibt ihn ihm.', '她把它给他。'], ['Sie gibt ihn ihm nicht.', '她不把它给他。'], ['Gibt sie ihn ihm?', '她把它给他吗？']]],
        ['perfect', [['Sie hat ihn ihm gegeben.', '她把它给了他。'], ['Sie hat ihn ihm nicht gegeben.', '她没把它给他。'], ['Hat sie ihn ihm gegeben?', '她把它给他了吗？']]],
        ['future', [['Sie wird ihn ihm geben.', '她会把它给他。'], ['Sie wird ihn ihm nicht geben.', '她不会把它给他。'], ['Wird sie ihn ihm geben?', '她会把它给他吗？']]]
      ],
      note: '两个代词：宾格（ihn 它）在前，与格（ihm 给他）在后。sie 既是“她”也是“他们”，看动词：sie gibt（她）/ sie geben（他们）。',
      expand: [
        ['基本句', 'Sie gibt ihn ihm.', '她把它给他。'],
        ['+ 副词', 'Sie gibt ihn ihm sofort.', '她马上把它给他。'],
        ['+ 时间', 'Sie gibt ihn ihm sofort nach dem Treffen.', '会议一结束她就把它给他。'],
        ['换成名词', 'Sie gibt ihrem Chef sofort nach dem Treffen den Bericht.', '会议一结束她就把报告给她的老板。'],
        ['+ 原因从句', 'Sie gibt ihrem Chef sofort nach dem Treffen den Bericht, weil er ihn braucht.', '会议一结束她就把报告给老板，因为他需要它。']
      ]
    },
    7: {
      forms: ['一般疑问', '特殊疑问', '否定疑问'],
      tenses: [
        ['present', [['Ist der Apfel rot?', '苹果是红的吗？'], ['Welche Farbe hat der Apfel?', '苹果是什么颜色的？'], ['Ist der Apfel nicht rot?', '苹果不是红的吗？']]],
        ['praeteritum', [['War der Apfel rot?', '苹果以前是红的吗？'], ['Welche Farbe hatte der Apfel?', '苹果以前是什么颜色？'], ['War der Apfel nicht rot?', '苹果以前不是红的吗？']]],
        ['future', [['Wird der Apfel rot?', '苹果会变红吗？'], ['Wann wird der Apfel rot?', '苹果什么时候会变红？'], ['Wird der Apfel nicht rot?', '苹果不会变红吗？']]]
      ],
      note: '一般疑问句把动词放在句首；特殊疑问词（welche、wann）放在最前面，动词紧跟在后。回答否定问句“不，是红的”要说 Doch!',
      expand: [
        ['基本句', 'Ist der Apfel rot?', '苹果是红的吗？'],
        ['+ 时间', 'Ist der Apfel jetzt rot?', '苹果现在红了吗？'],
        ['+ 程度', 'Ist der Apfel jetzt sehr rot?', '苹果现在很红了吗？'],
        ['+ 疑问词', 'Warum ist der Apfel jetzt so rot?', '苹果现在为什么这么红？'],
        ['+ 间接问句（动词到最后）', 'Weißt du, warum der Apfel jetzt so rot ist?', '你知道苹果现在为什么这么红吗？']
      ]
    },
    8: {
      tenses: [
        ['present', [['Die Äpfel sind rot.', '这些苹果是红的。'], ['Die Äpfel sind nicht rot.', '这些苹果不是红的。'], ['Sind die Äpfel rot?', '这些苹果是红的吗？']]],
        ['praeteritum', [['Die Äpfel waren rot.', '这些苹果以前是红的。'], ['Die Äpfel waren nicht rot.', '这些苹果以前不是红的。'], ['Waren die Äpfel rot?', '这些苹果以前是红的吗？']]],
        ['future', [['Die Äpfel werden bald rot.', '这些苹果很快就会红了。'], ['Die Äpfel werden nicht rot.', '这些苹果不会变红。'], ['Werden die Äpfel rot?', '这些苹果会变红吗？']]]
      ],
      note: '复数：冠词 die，动词 sind / waren / werden。Apfel 的复数 Äpfel 只加变音点，名词复数要一个一个记。',
      expand: [
        ['基本句', 'Die Äpfel sind rot.', '这些苹果是红的。'],
        ['+ 全部', 'Alle Äpfel sind rot.', '所有苹果都是红的。'],
        ['+ 地点', 'Alle Äpfel auf dem Tisch sind rot.', '桌上所有的苹果都是红的。'],
        ['+ 程度', 'Alle Äpfel auf dem Tisch sind sehr rot.', '桌上所有的苹果都非常红。'],
        ['+ 原因从句', 'Alle Äpfel auf dem Tisch sind sehr rot, weil sie reif sind.', '桌上所有的苹果都非常红，因为它们熟了。']
      ]
    },
    9: {
      tenses: [
        ['present', [['Ich muss ihn ihm geben.', '我必须把它给他。'], ['Ich muss ihn ihm nicht geben.', '我不必把它给他。'], ['Muss ich ihn ihm geben?', '我必须把它给他吗？']]],
        ['praeteritum', [['Ich musste ihn ihm geben.', '我当时必须把它给他。'], ['Ich musste ihn ihm nicht geben.', '我当时不必把它给他。'], ['Musstest du ihn ihm geben?', '你当时必须把它给他吗？']]],
        ['should', [['Ich sollte ihn ihm geben.', '我应该把它给他。'], ['Ich sollte ihn ihm nicht geben.', '我不应该把它给他。'], ['Sollte ich ihn ihm geben?', '我应该把它给他吗？']]]
      ],
      note: '情态动词说过去一般用过去时 musste。注意 nicht müssen 是“不必”，不是“不准”（不准是 nicht dürfen）。',
      expand: [
        ['基本句', 'Ich muss ihn ihm geben.', '我必须把它给他。'],
        ['换成名词', 'Ich muss Johann das Geld geben.', '我必须把钱给约翰。'],
        ['+ 时间', 'Ich muss Johann heute das Geld geben.', '我今天必须把钱给约翰。'],
        ['+ 原因从句', 'Ich muss Johann heute das Geld geben, weil ich es ihm versprochen habe.', '我今天必须把钱给约翰，因为我答应过他。'],
        ['+ 更长的从句', 'Ich muss Johann heute das Geld geben, weil ich es ihm letzte Woche versprochen habe.', '我今天必须把钱给约翰，因为我上周答应过他。']
      ]
    },
    10: {
      tenses: [
        ['present', [['Ich will ihn ihr geben.', '我想把它给她。'], ['Ich will ihn ihr nicht geben.', '我不想把它给她。'], ['Willst du ihn ihr geben?', '你想把它给她吗？']]],
        ['praeteritum', [['Ich wollte ihn ihr geben.', '我当时想把它给她。'], ['Ich wollte ihn ihr nicht geben.', '我当时不想把它给她。'], ['Wolltest du ihn ihr geben?', '你当时想把它给她吗？']]],
        ['polite', [['Ich möchte ihn ihr geben.', '我想把它给她（客气）。'], ['Ich möchte ihn ihr nicht geben.', '我不想把它给她（客气）。'], ['Möchtest du ihn ihr geben?', '你想把它给她吗（客气）？']]]
      ],
      note: 'will = 想要（很直接），möchte = 想要（客气）；wollte 是过去：我当时想。',
      expand: [
        ['基本句', 'Ich will ihn ihr geben.', '我想把它给她。'],
        ['换成名词', 'Ich will Maria ein Geschenk geben.', '我想给玛丽亚一个礼物。'],
        ['+ 形容词', 'Ich will Maria ein kleines Geschenk geben.', '我想给玛丽亚一个小礼物。'],
        ['+ 时间', 'Ich will Maria zum Geburtstag ein kleines Geschenk geben.', '我想在玛丽亚生日时给她一个小礼物。'],
        ['+ 原因从句', 'Ich will Maria zum Geburtstag ein kleines Geschenk geben, weil sie mir oft hilft.', '我想在玛丽亚生日时给她一个小礼物，因为她经常帮我。']
      ]
    },
    11: {
      tenses: [
        ['future', [['Ich werde ihn ihm morgen geben.', '我明天要把它给他。'], ['Ich werde ihn ihm morgen nicht geben.', '我明天不会把它给他。'], ['Wirst du ihn ihm morgen geben?', '你明天会把它给他吗？']]],
        ['present', [['Ich gebe ihn ihm morgen.', '我明天把它给他。'], ['Ich gebe ihn ihm morgen nicht.', '我明天不把它给他。'], ['Gibst du ihn ihm morgen?', '你明天把它给他吗？']]],
        ['perfect', [['Ich habe ihn ihm gestern gegeben.', '我昨天把它给他了。'], ['Ich habe ihn ihm gestern nicht gegeben.', '我昨天没把它给他。'], ['Hast du ihn ihm gestern gegeben?', '你昨天把它给他了吗？']]]
      ],
      note: '德语说将来，很多时候直接用现在时加时间词（Ich gebe ihn ihm morgen）；werden + 原形更正式，或表示决心、推测。',
      expand: [
        ['基本句', 'Ich werde ihn ihm morgen geben.', '我明天要把它给他。'],
        ['换成名词', 'Ich werde ihm morgen das Geld geben.', '我明天要把钱给他。'],
        ['+ 具体时间', 'Ich werde ihm morgen früh das Geld geben.', '我明天上午要把钱给他。'],
        ['+ 地点', 'Ich werde ihm morgen früh in der Bank das Geld geben.', '我明天上午要在银行把钱给他。'],
        ['+ 条件从句', 'Wenn er Zeit hat, werde ich ihm morgen früh in der Bank das Geld geben.', '如果他有空，我明天上午要在银行把钱给他。']
      ]
    },
    12: {
      tenses: [
        ['present', [['Ich kann den Apfel essen.', '我能吃这个苹果。'], ['Ich kann den Apfel nicht essen.', '我不能吃这个苹果。'], ['Kann ich den Apfel essen?', '我能吃这个苹果吗？']]],
        ['praeteritum', [['Ich konnte den Apfel essen.', '我当时能吃那个苹果。'], ['Ich konnte den Apfel nicht essen.', '我当时没能吃那个苹果。'], ['Konntest du den Apfel essen?', '你当时吃得了那个苹果吗？']]],
        ['future', [['Ich werde den Apfel essen können.', '我到时候就能吃这个苹果了。'], ['Ich werde den Apfel nicht essen können.', '我到时候吃不了这个苹果。'], ['Wirst du den Apfel essen können?', '你到时候能吃这个苹果吗？']]]
      ],
      note: 'können 的过去是 konnte。将来时两个原形连在一起放最后：essen können。',
      expand: [
        ['基本句', 'Ich kann den Apfel nicht essen.', '我不能吃这个苹果。'],
        ['+ ganz', 'Ich kann den ganzen Apfel nicht essen.', '我吃不了一整个苹果。'],
        ['+ 时间（动词仍在第二位）', 'Jetzt kann ich den ganzen Apfel nicht essen.', '我现在吃不了一整个苹果。'],
        ['+ 原因从句', 'Jetzt kann ich den ganzen Apfel nicht essen, weil ich satt bin.', '我现在吃不了一整个苹果，因为我饱了。'],
        ['+ 更长的从句', 'Jetzt kann ich den ganzen Apfel nicht essen, weil ich gerade mit meinen Freunden zu Mittag gegessen habe.', '我现在吃不了一整个苹果，因为我刚和朋友吃过午饭。']
      ]
    }
  }
};

// 展开成扁平列表：给页面和音频脚本、磨耳朵播放器共用
export const flattenDrills = (lang, id) => {
  const d = DRILLS[lang]?.[id];
  if (!d) return { tenses: [], expand: [] };
  const forms = d.forms || DEFAULT_FORMS;
  const tenses = d.tenses.map(([tense, rows]) => ({
    tense,
    label: TENSE_LABELS[lang][tense] || tense,
    rows: rows.map(([text, zh, kana], i) => ({ key: drillKey(lang, id, 't', tense, i), form: forms[i], text, zh, kana }))
  }));
  const expand = d.expand.map(([label, text, zh, kana], i) => ({ key: drillKey(lang, id, 'x', i), label, text, zh, kana }));
  return { tenses, expand, note: d.note };
};

// 日语 12 金句的假名读音（注音用）
export const CORE_KANA_JA = {
  1: 'リンゴはあかいです。',
  2: 'それはジョンのリンゴです。',
  3: 'わたしはジョンにリンゴをあげます。',
  4: 'わたしたちはかれにリンゴをあげます。',
  5: 'かれはそれをジョンにあげます。',
  6: 'かのじょはそれをかれにあげます。',
  7: 'それはリンゴですか？',
  8: 'リンゴはあかかったですか？',
  9: 'わたしはそれをかれにあげなければなりません。',
  10: 'わたしはかのじょにそれをあげたいです。',
  11: 'わたしはあしたかれにそれをあげるつもりです。',
  12: 'わたしはそのリンゴをたべられません。'
};
