// English content pack · Tense and expansion drills (Japanese, Spanish) and scenario personas.
// drills.<lang>.<id>.t: English for each row, in the same tense order as src/data/drills.js
// drills.<lang>.<id>.x: [label, English] for each expansion layer

const C = ' (casual)';

export default {
  drills: {
    labels: {
      ja: {
        present: 'Polite · present / future (～ます)',
        past: 'Polite · past (～ました)',
        plain: 'Plain · present (with friends)',
        plainPast: 'Plain · past (with friends)',
        progressive: 'Ongoing / not yet (～ています)',
        volitional: 'Suggestion (～ましょう)',
        plan: 'Plan (～つもり)'
      },
      es: {
        present: 'Present',
        past: 'Simple past (preterite)',
        imperfect: 'Imperfect (past states and habits)',
        future: 'Future (ir a + infinitive)',
        progressive: 'Progressive (estar + -ndo)',
        perfect: 'Present perfect (haber + participle)',
        polite: 'Polite (me gustaría)'
      }
    },
    forms: ['affirmative', 'negative', 'question'],
    customForms: {
      '肯定 / 提议': 'affirmative / suggestion',
      '否定 / 邀请': 'negative / invitation',
      '疑问 / 征求': 'question / offer',
      一般疑问: 'yes/no question',
      特殊疑问: 'wh- question',
      否定疑问: 'negative question',
      提问: 'question',
      肯定回答: 'yes answer',
      否定回答: 'no answer'
    },
    expandNote: {
      ja: 'In Japanese every modifier goes before the noun, so the sentence grows to the left, and the verb always stays last.',
      es: 'Spanish adjectives usually come after the noun (la manzana grande); clauses join on with que / porque.'
    },
    ja: {
      1: {
        note: 'い-adjectives change form themselves: 赤い → 赤くない → 赤かった → 赤くなかった. Add です to make them polite.',
        t: [
          ['The apple is red.', "The apple isn't red.", 'Is the apple red?'],
          ['The apple was red.', "The apple wasn't red.", 'Was the apple red?'],
          ['The apple is red.' + C, "The apple isn't red." + C, 'Is the apple red?' + C]
        ],
        x: [['base sentence', 'The apple is red.'], ['+ demonstrative', 'This apple is red.'], ['+ place', 'The apple on the table is red.'], ['+ adjective and degree', 'The big apple on the table is very red.'], ['+ modifying clause', 'The big apple my mother bought is very red.']]
      },
      2: {
        note: 'Noun sentences: です → でした; the negative is ではありません (in speech often じゃないです).',
        t: [
          ["That is John's apple.", "That isn't John's apple.", "Is that John's apple?"],
          ["That was John's apple.", "That wasn't John's apple.", "Was that John's apple?"],
          ["That's John's apple." + C, "That's not John's apple." + C, "Is that John's apple?" + C]
        ],
        x: [['base sentence', "That is John's apple."], ['+ adjective', "That is John's red apple."], ['+ modifying clause', 'That is the apple John bought at the market.'], ['+ time', 'That is the apple John bought at the market yesterday.'], ['+ と思います', 'I think that is the apple John bought at the market yesterday.']]
      },
      3: {
        note: 'Verb forms: あげます → あげません → あげました → あげませんでした. With friends use the plain forms: あげる / あげない / あげた / あげなかった.',
        t: [
          ['I (will) give John the apple.', "I don't give John the apple.", 'Shall I give John the apple?'],
          ['I gave John the apple.', "I didn't give John the apple.", 'Did you give John the apple?'],
          ['I give John the apple.' + C, "I won't give John the apple." + C, 'Will you give John the apple?' + C],
          ['I gave John the apple.' + C, "I didn't give John the apple." + C, 'Did you give John the apple?' + C]
        ],
        x: [['base sentence', 'I give John the apple.'], ['+ adjective', 'I give John a red apple.'], ['+ time', 'I give John a red apple every morning.'], ['+ place', 'I give John a red apple at school every morning.'], ['+ reason (～ので)', 'John likes fruit, so I give him a red apple at school every morning.']]
      },
      4: {
        note: '"Let\'s…" is ～ましょう; a softer invitation is the negative question ～ませんか.',
        t: [
          ['We give him the apple.', "We don't give him the apple.", 'Shall we give him the apple?'],
          ['We gave him the apple.', "We didn't give him the apple.", 'Did we give him the apple?'],
          ["Let's give him the apple.", "Why don't we give him the apple?", 'Shall we give him the apple?'],
          ['We gave him the apple.' + C, "We didn't give him the apple." + C, 'Did you give him the apple?' + C]
        ],
        x: [['base sentence', 'We give him the apple.'], ['+ superlative', 'We give him the biggest apple.'], ['+ scope', 'We give him the biggest apple in the box.'], ['+ time', 'After lunch, we give him the biggest apple in the box.'], ['+ reason (～ので)', 'He helped us, so we give him the biggest apple.']]
      },
      5: {
        note: '「まだ〜ていません」means "not yet"; to ask "already?" use 「もう〜ましたか」. 渡す means "hand over" and stresses that it reaches the person.',
        t: [
          ['He gives it to John.', "He doesn't give it to John.", 'Will he give it to John?'],
          ['He gave it to John.', "He didn't give it to John.", 'Did he give it to John?'],
          ['He is handing it to John now.', "He hasn't handed it to John yet.", 'Has he handed it to John yet?'],
          ['He gave it to John.' + C, "He didn't give it to John." + C, 'Did he give it to John?' + C]
        ],
        x: [['base sentence', 'He gives it to John.'], ['noun instead of "it"', 'He gives that book to John.'], ['+ manner', 'He gives that book to John right away.'], ['+ time', 'Before class, he gives that book to John right away.'], ['+ purpose (～ように)', 'He gives John that book before class so that John can read it.']]
      },
      6: {
        note: 'In casual speech は and を are often dropped and replaced by a pause: 彼女、それを彼にあげた？',
        t: [
          ['She gives it to him.', "She doesn't give it to him.", 'Will she give it to him?'],
          ['She gave it to him.', "She didn't give it to him.", 'Did she give it to him?'],
          ['She gave it to him.' + C, "She didn't give it to him." + C, 'Did she give it to him?' + C]
        ],
        x: [['base sentence', 'She gives it to him.'], ['noun instead of "it"', 'She hands that letter to him.'], ['+ manner', 'She hands him the letter with a smile.'], ['+ place', 'At the station, she hands him the letter with a smile.'], ['+ modifying clause', 'He reads the letter she gave him at the station on the train.']]
      },
      7: {
        note: 'In polite speech, add か at the end to ask a question; with friends, just raise your voice at the end without か.',
        t: [
          ['Is that an apple?', 'What is that?', "Isn't that an apple?"],
          ['Was that an apple?', 'What was that again?', "Wasn't that an apple?"],
          ['Is that an apple?' + C, "What's that?" + C, "Isn't that an apple?" + C]
        ],
        x: [['base sentence', 'Is that an apple?'], ['+ adjective', 'Is that a red apple?'], ['+ place', 'Is the thing in the box a red apple?'], ['+ origin', 'Is the thing in the box a red apple from Aomori?'], ['+ modifying clause', 'Is what you bought yesterday a red apple from Aomori?']]
      },
      8: {
        note: 'Repeat the adjective in your answer: it sounds more natural than just はい. With friends say うん / ううん.',
        t: [
          ['Was the apple red?', 'Yes, it was red.', "No, it wasn't red."],
          ['Is the apple red?', 'Yes, it is red.', "No, it isn't red."],
          ['Was the apple red?' + C, 'Yeah, it was red.', "No, it wasn't red." + C]
        ],
        x: [['base sentence', 'Was the apple red?'], ['+ demonstrative', 'Was that apple red?'], ['+ place', 'Were the apples at the market red?'], ['+ two adjectives', 'Were the apples at the market yesterday sweet and red?'], ['+ modifying clause', 'Were the apples you saw at the market yesterday sweet and red?']]
      },
      9: {
        note: '"Must" is 〜なければなりません, shortened to 〜なきゃ in speech; "don\'t have to" is 〜なくてもいい.',
        t: [
          ['I must give it to him.', "I don't have to give it to him.", 'Do I have to give it to him?'],
          ['I had to give it to him.', "I actually didn't have to give it to him.", 'Did I have to give it to him?'],
          ['I have to give it to him.' + C, "I don't need to give it to him." + C, 'Do I really have to give it to him?' + C]
        ],
        x: [['base sentence', 'I must give it to him.'], ['noun instead of "it"', 'I must hand the key to him.'], ['+ time', 'I must hand him the key today.'], ['+ time clause', 'I must hand him the key today before he goes out.'], ['+ destination', 'I must hand him the key today before he goes to Tokyo.']]
      },
      10: {
        note: '～たい changes like an い-adjective: たい → たくない → たかった → たくなかった.',
        t: [
          ['I want to give it to her.', "I don't want to give it to her.", 'Do you want to give it to her?'],
          ['I wanted to give it to her.', "I didn't want to give it to her.", 'Did you want to give it to her?'],
          ['I want to give it to her.' + C, "I don't want to give it to her." + C, 'Do you want to give it to her?' + C]
        ],
        x: [['base sentence', 'I want to give it to her.'], ['noun instead of "it"', 'I want to give this book to her.'], ['+ time', 'I want to give her this book tomorrow.'], ['+ place', "I want to give her this book at tomorrow's party."], ['+ reason (～ので)', "She likes stories, so I want to give her this book at tomorrow's party."]]
      },
      11: {
        note: 'Japanese has no separate future tense: the ます form covers both present and future, and time words like 明日 show which. 〜つもり means "plan to".',
        t: [
          ["I'm planning to give it to him tomorrow.", "I'm not planning to give it to him tomorrow.", 'Are you planning to give it to him tomorrow?'],
          ["I'll give it to him tomorrow.", "I won't give it to him tomorrow.", 'Will you give it to him tomorrow?'],
          ['I gave it to him yesterday.', "I didn't give it to him yesterday.", 'Did you give it to him yesterday?']
        ],
        x: [['base sentence', "I'm planning to give it to him tomorrow."], ['noun instead of "it"', "I'm planning to hand him the money tomorrow."], ['+ exact time', "I'm planning to hand him the money tomorrow morning."], ['+ place', "I'm planning to hand him the money at the bank tomorrow morning."], ['+ condition (～なら)', "If he's free, I'm planning to hand him the money at the bank tomorrow morning."]]
      },
      12: {
        note: 'Potential form: 食べる → 食べられる (can eat); negative 食べられない / 食べられません.',
        t: [
          ['I can eat that apple.', "I can't eat that apple.", 'Can you eat that apple?'],
          ['I was able to eat that apple.', "I couldn't eat that apple.", 'Were you able to eat that apple?'],
          ['I can eat that apple.' + C, "I can't eat that apple." + C, 'Can you eat that apple?' + C]
        ],
        x: [['base sentence', "I can't eat that apple."], ['+ all', "I can't eat all of that apple."], ['+ time', "I can't eat all of that apple now."], ['+ reason (～ので)', "I'm full, so I can't eat all of that apple now."], ['+ longer reason', "I just had lunch with friends, so I can't eat all of that apple now."]]
      }
    },
    es: {
      1: {
        note: 'Use ser for what something is by nature (es roja); use estar for states like "has turned red / is ripe" (va a estar roja). To make it negative, put no before the verb.',
        t: [
          ['The apple is red.', "The apple isn't red.", 'Is the apple red?'],
          ['The apple was red.', "The apple wasn't red.", 'Was the apple red?'],
          ['The apple will be red soon.', "The apple won't turn red.", 'Will the apple turn red?'],
          ['The apple has been red all week.', "The apple hasn't been red for long.", 'Has the apple been red for long?']
        ],
        x: [['base sentence', 'The apple is red.'], ['+ adjective', 'The big apple is red.'], ['+ place', 'The big apple on the table is red.'], ['+ degree', 'The big apple on the table is very red.'], ['+ reason clause', 'The big apple on the table is very red because it is ripe.']]
      },
      2: {
        note: 'Spanish has no \'s: use de for "of": la manzana de Juan.',
        t: [
          ["It's Juan's apple.", "It isn't Juan's apple.", "Is it Juan's apple?"],
          ["It was Juan's apple.", "It wasn't Juan's apple.", "Was it Juan's apple?"],
          ["It's going to be Juan's apple.", "It isn't going to be Juan's apple.", "Is it going to be Juan's apple?"]
        ],
        x: [['base sentence', "It's Juan's apple."], ['+ adjective', "It's Juan's red apple."], ['+ relative clause', "It's the red apple that Juan bought."], ['+ time and place', "It's the red apple that Juan bought at the market yesterday."], ['+ Creo que', "I think it's the red apple that Juan bought at the market yesterday."]]
      },
      3: {
        note: 'dar changes like this: doy (I give) → di (I gave) → he dado (I have given). le means "to him"; a Juan then makes it clear who, and having both is normal.',
        t: [
          ['I give the apple to Juan.', "I don't give the apple to Juan.", 'Shall I give the apple to Juan?'],
          ['I gave the apple to Juan.', "I didn't give the apple to Juan.", 'Did you give the apple to Juan?'],
          ["I'm going to give the apple to Juan.", "I'm not going to give the apple to Juan.", 'Are you going to give the apple to Juan?'],
          ["I'm giving the apple to Juan.", "I'm not giving the apple to Juan.", 'Are you giving the apple to Juan?'],
          ["I've given the apple to Juan.", "I haven't given the apple to Juan.", 'Have you given the apple to Juan?']
        ],
        x: [['base sentence', 'I give the apple to Juan.'], ['+ adjective', 'I give the red apple to Juan.'], ['+ time', 'I give the red apple to Juan every morning.'], ['+ place', 'I give the red apple to Juan at school every morning.'], ['+ reason clause', 'I give the red apple to Juan at school every morning because he likes fruit.']]
      },
      4: {
        note: 'The verb ending already shows the subject: damos = we give, dimos = we gave, so nosotros is usually dropped.',
        t: [
          ['We give him the apple.', "We don't give him the apple.", 'Shall we give him the apple?'],
          ['We gave him the apple.', "We didn't give him the apple.", 'Did we give him the apple?'],
          ["We're going to give him the apple.", "We're not going to give him the apple.", 'Are we going to give him the apple?'],
          ["We've given him the apple.", "We haven't given him the apple.", 'Have we given him the apple?']
        ],
        x: [['base sentence', 'We give him the apple.'], ['+ superlative', 'We give him the biggest apple.'], ['+ scope', 'We give him the biggest apple in the box.'], ['+ time', 'After lunch, we give him the biggest apple in the box.'], ['+ reason clause', 'After lunch, we give him the biggest apple because he helped us.']]
      },
      5: {
        note: 'When le and la meet, le becomes se: se la da (never "le la da"). Pronouns go before the conjugated verb.',
        t: [
          ['He gives it to Juan.', "He doesn't give it to Juan.", 'Does he give it to Juan?'],
          ['He gave it to Juan.', "He didn't give it to Juan.", 'Did he give it to Juan?'],
          ["He's going to give it to Juan.", "He's not going to give it to Juan.", 'Is he going to give it to Juan?'],
          ["He's giving it to Juan.", "He's not giving it to Juan.", 'Is he giving it to Juan?'],
          ["He's given it to Juan.", "He hasn't given it to Juan.", 'Has he given it to Juan?']
        ],
        x: [['base sentence', 'He gives it to Juan.'], ['noun instead of "it"', 'He gives the book to Juan.'], ['+ manner', 'He quickly gives the book to Juan.'], ['+ place and time', 'He gives the book to Juan at the door before class.'], ['+ purpose clause', 'He gives the book to Juan before class so that he can read it.']]
      },
      6: {
        note: 'In speech, questions often keep the normal word order and just rise in tone: ¿Ella se la dio?',
        t: [
          ['She gives it to him.', "She doesn't give it to him.", 'Does she give it to him?'],
          ['She gave it to him.', "She didn't give it to him.", 'Did she give it to him?'],
          ["She's going to give it to him.", "She's not going to give it to him.", 'Is she going to give it to him?'],
          ["She's given it to him.", "She hasn't given it to him.", 'Has she given it to him?']
        ],
        x: [['base sentence', 'She gives it to him.'], ['noun instead of "it"', 'She gives him the letter.'], ['+ manner', 'She gives him the letter with a smile.'], ['+ place', 'She gives him the letter with a smile at the station.'], ['+ second clause', 'She gives him the letter at the station, and he reads it on the train.']]
      },
      7: {
        note: 'Spanish questions need marks at both ends: ¿…? Question words such as qué and cuándo carry an accent.',
        t: [
          ['Is the apple red?', 'What color is the apple?', "Isn't the apple red?"],
          ['Was the apple red?', 'What color was the apple?', "Wasn't the apple red?"],
          ['Will the apple turn red?', 'When will the apple turn red?', "Won't the apple turn red?"]
        ],
        x: [['base sentence', 'Is the apple red?'], ['+ adjective', 'Is the big apple red?'], ['+ place', 'Is the big apple in the box red?'], ['+ still', 'Is the big apple in the box still red?'], ['+ relative clause', 'Is the apple you bought yesterday still red?']]
      },
      8: {
        note: 'In the plural, the article, noun, adjective and verb all change together: la manzana es roja → las manzanas son rojas.',
        t: [
          ['The apples are red.', "The apples aren't red.", 'Are the apples red?'],
          ['The apples were red.', "The apples weren't red.", 'Were the apples red?'],
          ['The apples are going to turn red.', "The apples aren't going to turn red.", 'Are the apples going to turn red?']
        ],
        x: [['base sentence', 'The apples are red.'], ['+ todas', 'All the apples are red.'], ['+ place', 'All the apples in this basket are red.'], ['+ two adjectives', 'All the apples in this basket are red and sweet.'], ['+ reason clause', 'All the apples in this basket are red and sweet because they grew in the sun.']]
      },
      9: {
        note: '"Don\'t have to" is no tengo que; no debo means "should not". Pronouns can attach to the infinitive: dar + se + la = dársela (note the accent).',
        t: [
          ['I must give it to him.', "I don't have to give it to him.", 'Do I have to give it to him?'],
          ['I had to give it to him.', "I didn't have to give it to him.", 'Did you have to give it to him?'],
          ["I'm going to have to give it to him.", "I'm not going to have to give it to him.", 'Are you going to have to give it to him?']
        ],
        x: [['base sentence', 'I must give it to him.'], ['noun instead of "it"', 'I must give him the key.'], ['+ time', 'I must give him the key today.'], ['+ time clause', 'I must give him the key today before he leaves.'], ['+ destination', 'I must give him the key today before he leaves for Tokyo.']]
      },
      10: {
        note: 'quiero is followed directly by an infinitive; to change the tense, only quiero changes (quiero → quería). Use me gustaría to sound more polite.',
        t: [
          ['I want to give it to her.', "I don't want to give it to her.", 'Do you want to give it to her?'],
          ['I wanted to give it to her.', "I didn't want to give it to her.", 'Did you want to give it to her?'],
          ["I'd like to give it to her.", "I wouldn't like to give it to her.", 'Would you like to give it to her?']
        ],
        x: [['base sentence', 'I want to give it to her.'], ['noun instead of "it"', 'I want to give her this book.'], ['+ time', 'I want to give her this book tomorrow.'], ['+ place', 'I want to give her this book at the party tomorrow.'], ['+ reason clause', 'I want to give her this book at the party tomorrow because she loves stories.']]
      },
      11: {
        note: 'In speech the most common future is ir a + infinitive; the present tense with mañana also expresses the future.',
        t: [
          ["I'm going to give it to him tomorrow.", "I'm not going to give it to him tomorrow.", 'Are you going to give it to him tomorrow?'],
          ["I'll give it to him tomorrow.", "I won't give it to him tomorrow.", 'Will you give it to him tomorrow?'],
          ['I gave it to him yesterday.', "I didn't give it to him yesterday.", 'Did you give it to him yesterday?']
        ],
        x: [['base sentence', "I'm going to give it to him tomorrow."], ['noun instead of "it"', "I'm going to give him the money tomorrow."], ['+ exact time', "I'm going to give him the money tomorrow morning."], ['+ place', "I'm going to give him the money at the bank tomorrow morning."], ['+ condition clause', "If he's free, I'm going to give him the money at the bank tomorrow morning."]]
      },
      12: {
        note: 'poder is irregular: puedo → pude; for the future use voy a poder.',
        t: [
          ['I can eat the apple.', "I can't eat the apple.", 'Can I eat the apple?'],
          ['I managed to eat the apple.', "I couldn't eat the apple.", 'Did you get to eat the apple?'],
          ["I'm going to be able to eat the apple.", "I'm not going to be able to eat the apple.", 'Are you going to be able to eat the apple?']
        ],
        x: [['base sentence', "I can't eat the apple."], ['+ toda', "I can't eat the whole apple."], ['+ time', "I can't eat the whole apple now."], ['+ reason clause', "I can't eat the whole apple now because I'm full."], ['+ longer clause', "I can't eat the whole apple now because I just had lunch with my friends."]]
      }
    }
  },

  personas: {
    ja: [
      {
        name: '💼 Tokyo business meeting (Manager Sato)',
        role: 'A courteous, meticulous manager at a Japanese partner company',
        openingCn: 'Thank you for your hard work! Thanks for the proposal the other day. By the way, is the new contract ready yet?',
        scaffoldHint: 'Use sentence 1 (はい、準備できています) or sentence 11 (明日送るつもりです)'
      },
      {
        name: '🍙 Japanese convenience store (clerk Kenta)',
        role: 'A friendly convenience store clerk in Tokyo',
        openingCn: 'Welcome! Would you like your bento heated? And do you need a plastic bag?',
        scaffoldHint: 'Use sentence 10 (温めたいです) or a polite reply (はい、お願いします)'
      }
    ],
    es: [
      {
        name: '💼 Business talk in Madrid (Carlos)',
        role: 'A direct, friendly Spanish project director',
        openingCn: 'Hi! Great to talk to you. Hey, I looked at the project data. Is the final contract ready for today?',
        scaffoldHint: 'Use sentence 1 (Sí, el contrato está listo) or sentence 11 (Voy a enviárselo mañana)'
      }
    ]
  },

  // 单词主题名（alt 是学英语、西语时显示的名字）
  themes: {
    greet: { name: 'Greetings and everyday phrases' },
    func: { name: 'Core function words' },
    numbers: { name: 'Numbers, money and counters' },
    time: { name: 'Time, dates and frequency' },
    people: { name: 'People and family' },
    body: { name: 'Body and feelings' },
    verbs1: { name: 'Common actions ① daily life' },
    verbs2: { name: 'Common actions ② movement and change' },
    verbs3: { name: 'Common actions ③ thinking and communicating' },
    adj: { name: 'Describing words' },
    adv: { name: 'Adverbs and connectors' },
    food: { name: 'Food and drink' },
    konbini: { name: 'Convenience stores, izakayas and eating out', alt: 'Restaurants, cafés and ordering' },
    shopping: { name: 'Shopping and money' },
    transit: { name: 'Trains, bullet trains and directions', alt: 'Getting around and directions' },
    places: { name: 'Cities and places' },
    home: { name: 'Renting and the home' },
    daily: { name: 'Toiletries and drugstore', alt: 'Toiletries and personal care' },
    clothes: { name: 'Clothes and colors' },
    health: { name: 'Doctors and medicine' },
    work: { name: 'At work' },
    school: { name: 'Study and language' },
    tech: { name: 'Phones, computers and the internet' },
    nature: { name: 'Weather, nature, plants and animals' },
    leisure: { name: 'Hobbies, travel and entertainment' },
    society: { name: 'Society, news and paperwork' },
    katakana: { name: 'Katakana loanwords' }
  }
};
