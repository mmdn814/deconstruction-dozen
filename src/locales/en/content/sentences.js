// English content pack · The 12 core sentences (Japanese and Spanish), hover dictionary,
// substitution practice sentences and word-block hints.
// core: per target language and sentence id. mapping rows are [targetIdx, litIdx, natIdx].

const s = (lit, nat, mapping, trap, workplaceCn) => ({
  lit,
  nat,
  mapping: mapping.map(([enIdx, litIdx, natIdx]) => ({ enIdx, litIdx, natIdx })),
  trap,
  workplaceCn,
  cn: nat.join(' ')
});

export default {
  core: {
    ja: {
      1: s(['apple (topic)', 'red-is'], ['The apple', 'is', 'red.'], [[0, 0, 0], [1, 1, 1], [1, 1, 2]],
        'The particle は (read "wa") marks the topic, and the polite です always comes at the end. Japanese has no word for "the".',
        'The financial report is ready.'),
      2: s(['that (topic)', "John's", 'apple-is'], ['That', 'is', "John's", 'apple.'], [[0, 0, 0], [1, 1, 2], [2, 2, 1], [2, 2, 3]],
        'の works like English \'s: it joins two nouns to show who something belongs to.',
        "That is the client's final decision."),
      3: s(['I (topic)', 'to John', 'apple (object)', 'give'], ['I', 'give', 'the apple', 'to John.'], [[0, 0, 0], [1, 1, 3], [2, 2, 2], [3, 3, 1]],
        'Japanese word order is subject–object–verb: the verb あげます (give) must come last. に marks who receives, を marks the thing.',
        "I'm sending my résumé to HR."),
      4: s(['we (topic)', 'to him', 'apple (object)', 'give'], ['We', 'give', 'the apple', 'to him.'], [[0, 0, 0], [1, 1, 3], [2, 2, 2], [3, 3, 1]],
        'Japanese pronouns never change form (no he / him): the particle after them shows their role (彼に = to him, 彼は = he).',
        'We show them the data.'),
      5: s(['he (topic)', 'it (object)', 'to John', 'give'], ['He', 'gives', 'it', 'to John.'], [[0, 0, 0], [1, 1, 2], [2, 2, 3], [3, 3, 1]],
        'As long as を and に stay attached to the right words, "it" and "to John" can swap places without changing the meaning.',
        'She forwards it to the manager.'),
      6: s(['she (topic)', 'it (object)', 'to him', 'give'], ['She', 'gives', 'it', 'to him.'], [[0, 0, 0], [1, 1, 2], [2, 2, 3], [3, 3, 1]],
        'Japanese verbs never change for the subject: no "give" vs "gives". It is あげます for I, you, he and she.',
        'He hands it to her.'),
      7: s(['that (topic)', 'apple-is-?'], ['Is', 'that', 'an apple?'], [[0, 0, 1], [1, 1, 0], [1, 1, 2]],
        'Questions are easy: no change in word order as in English, just add か (ka) at the end.',
        'Is the contract ready?'),
      8: s(['apple (topic)', 'was red-?'], ['Was', 'the apple', 'red?'], [[0, 0, 1], [1, 1, 0], [1, 1, 2]],
        'Japanese adjectives have their own past tense: 赤い (is red) → 赤かった (was red). No "was" is needed.',
        "Was yesterday's meeting useful?"),
      9: s(['I (topic)', 'it (object)', 'to him', 'must give ("not giving won\'t do")'], ['I', 'must give', 'it', 'to him.'], [[0, 0, 0], [1, 1, 2], [2, 2, 3], [3, 3, 1]],
        'There is no separate word for "must": the verb ending becomes a double negative, ～なければなりません ("not doing it won\'t do").',
        'I have to submit it to him today.'),
      10: s(['I (topic)', 'to her', 'it (object)', 'want to give'], ['I', 'want to give', 'it', 'to her.'], [[0, 0, 0], [1, 1, 3], [2, 2, 2], [3, 3, 1]],
        '"Want to do" is not a separate verb: just change the verb ending to ～たいです.',
        'I want to propose it to her.'),
      11: s(['I (topic)', 'tomorrow', 'to him', 'it (object)', 'plan to give'], ["I'm going to give", 'it', 'to him', 'tomorrow.'], [[0, 0, 0], [1, 1, 3], [2, 2, 2], [3, 3, 1], [4, 4, 0]],
        'Time words like 明日 (tomorrow) usually come near the start. "Plan to" is the dictionary form + つもりです.',
        "I'm going to present it to them tomorrow."),
      12: s(['I (topic)', 'that apple (object)', "can't eat"], ['I', "can't eat", 'that apple.'], [[0, 0, 0], [1, 1, 2], [2, 2, 1]],
        '"Can\'t do" is packed into the verb ending: the potential negative ～られません.',
        "I can't accept this offer.")
    },
    es: {
      1: s(['the (f.)', 'apple (f.)', 'is', 'red (f.)'], ['The', 'apple', 'is', 'red.'], [[0, 0, 0], [1, 1, 1], [2, 2, 2], [3, 3, 3]],
        'Spanish nouns are masculine or feminine. manzana is feminine, so the article is la and the adjective ends in -a: roja.',
        'The financial report is ready.'),
      2: s(['(it) is', 'the', 'apple', 'of', 'Juan'], ["It's", "Juan's", 'apple.'], [[0, 0, 0], [1, 1, null], [2, 2, 2], [3, 3, 1], [4, 4, 1]],
        'Spanish has no \'s: you say "the apple of Juan" (la manzana de Juan). The subject "it" is usually dropped.',
        "It's the client's final decision."),
      3: s(['to him', 'I give', 'the', 'apple', 'to', 'Juan'], ['I', 'give', 'the apple', 'to Juan.'], [[0, 0, 3], [1, 1, 0], [1, 1, 1], [2, 2, 2], [3, 3, 2], [4, 4, 3], [5, 5, 3]],
        'Spanish usually puts le ("to him") before the verb even when "a Juan" is also there. It looks redundant, but it is normal.',
        "I'm sending the updated résumé to HR."),
      4: s(['to him', 'we give', 'the', 'apple'], ['We', 'give', 'him', 'the apple.'], [[0, 0, 2], [1, 1, 0], [1, 1, 1], [2, 2, 3], [3, 3, 3]],
        'The verb ending shows the subject: -mos in damos means "we", so nosotros is dropped. The pronoun le goes before the verb.',
        'We show them the Q3 data.'),
      5: s(['to him', 'it (f.)', 'he gives', 'to', 'Juan'], ['He', 'gives', 'it', 'to Juan.'], [[0, 0, 3], [1, 1, 2], [2, 2, 0], [2, 2, 1], [3, 3, 3], [4, 4, 3]],
        'When le ("to him") meets la ("it"), le changes to se to avoid "le la": se la da.',
        'She forwards it to the manager.'),
      6: s(['she', 'to him', 'it (f.)', 'gives'], ['She', 'gives', 'it', 'to him.'], [[0, 0, 0], [1, 1, 3], [2, 2, 2], [3, 3, 1]],
        'Spanish puts both pronouns, "to him" (se) and "it" (la), before the conjugated verb da.',
        'He hands it to her.'),
      7: s(['¿is', 'red', 'the', 'apple?'], ['Is', 'the apple', 'red?'], [[0, 0, 0], [1, 1, 2], [2, 2, 1], [3, 3, 1]],
        'Questions start with an upside-down ¿ and end with ?. The verb and the adjective often come before the subject.',
        'Is the contract ready?'),
      8: s(['the (f. pl.)', 'apples', 'are', 'red (f. pl.)'], ['The apples', 'are', 'red.'], [[0, 0, 0], [1, 1, 0], [2, 2, 1], [3, 3, 2]],
        'In the plural, four words change together: the article (las), the noun (manzanas), the verb (son) and the adjective (rojas).',
        'The new features are live.'),
      9: s(['I must', 'give-him-it (joined)'], ['I', 'must give', 'it', 'to him.'], [[0, 0, 0], [0, 0, 1], [1, 1, 1], [1, 1, 2], [1, 1, 3]],
        "Tim Ferriss's favorite test: after an infinitive like dar, the pronouns se and la can attach to its end: dar + se + la = dársela.",
        'I must hand it in today.'),
      10: s(['I want', 'give-her-it', 'to', 'her'], ['I', 'want to give', 'it', 'to her.'], [[0, 0, 0], [0, 0, 1], [1, 1, 1], [1, 1, 2], [2, 2, 3], [3, 3, 3]],
        'Quiero ("I want") is followed directly by the infinitive, with no "to". Adding a ella ("to her") makes clear who se refers to.',
        'I want to present it to her.'),
      11: s(['I go', 'to', 'give-him-it', 'tomorrow'], ["I'm going to", 'give', 'it', 'to him', 'tomorrow.'], [[0, 0, 0], [1, 1, 0], [2, 2, 1], [2, 2, 2], [2, 2, 3], [3, 3, 4]],
        'ir a + infinitive (Voy a…) works exactly like English "be going to".',
        "I'm going to send it to them tomorrow."),
      12: s(['not', 'I can', 'eat', 'the', 'apple'], ['I', "can't", 'eat', 'the', 'apple.'], [[0, 0, 1], [1, 1, 0], [1, 1, 1], [2, 2, 2], [3, 3, 3], [4, 4, 4]],
        'Negatives are simple: just put no right before the conjugated verb (puedo).',
        "I can't accept this offer.")
    }
  },

  // 悬停释义：键与 src/data/sentences.js 的 baseWordDict 相同
  wordDict: {
    'リンゴは': { pos: 'noun + particle', meaning: 'apple (は is read "wa" and marks the topic)' },
    '赤いです。': { pos: 'adjective + polite', meaning: 'is red (です makes it polite)' },
    'それは': { pos: 'pronoun + particle', meaning: 'that (topic)' },
    'ジョンの': { pos: 'noun + particle', meaning: "John's (の works like 's)" },
    'リンゴです。': { pos: 'noun + polite', meaning: 'is an apple' },
    '私は': { pos: 'pronoun + particle', meaning: 'I (topic)' },
    'ジョンに': { pos: 'noun + particle', meaning: 'to John (に marks who receives)' },
    'リンゴを': { pos: 'noun + particle', meaning: 'the apple (を, read "o", marks the object)' },
    'あげます。': { pos: 'verb, polite', meaning: 'give (the verb always comes last)' },
    '私たちは': { pos: 'pronoun + particle', meaning: 'we (topic)' },
    '彼に': { pos: 'pronoun + particle', meaning: 'to him (に marks who receives)' },
    '彼は': { pos: 'pronoun + particle', meaning: 'he (topic)' },
    'それを': { pos: 'pronoun + particle', meaning: 'it (を marks the object)' },
    '彼女は': { pos: 'pronoun + particle', meaning: 'she (topic)' },
    'リンゴですか？': { pos: 'noun + question', meaning: 'is it an apple? (か at the end makes a question)' },
    '赤かったですか？': { pos: 'past-tense question', meaning: 'was it red? (～かった is the past)' },
    'あげなければなりません。': { pos: 'obligation', meaning: 'must give (literally "not giving won\'t do")' },
    '彼女に': { pos: 'pronoun + particle', meaning: 'to her' },
    'あげたいです。': { pos: 'want-to form', meaning: 'want to give (verb stem + たい)' },
    '明日': { pos: 'time noun', meaning: 'tomorrow (time words usually come early)' },
    'あげるつもりです。': { pos: 'plan form', meaning: 'plan to give (dictionary form + つもり)' },
    '食べられません。': { pos: 'potential negative', meaning: "can't eat (～られません: not able to)" }
  },

  // 造句练习的句子（学习者用母语看到的版本），结构同 scenarioBatchesBySkeleton.default
  scenarioBatches: {
    work: [
      ["I'm going to send the revised proposal to the client tomorrow.", "I'm going to show the new product to the team next week.", 'I have to hand this financial report to the manager tomorrow.', "I'm going to send her the contract this afternoon.", "We can't accept this offer."],
      ['This budget report is ready.', "That is the client's final decision.", 'I must submit it to the director today.', 'Are you ready to sign this contract?', 'I want to show them the latest data.'],
      ['She forwarded the meeting notes to the boss.', 'These new features went live today.', "I'm going to report on this project to them tomorrow.", 'I sent my updated résumé to HR.', "We can't approve this plan because the budget isn't enough."]
    ],
    daily: [
      ["I'm going to give this book back to him tomorrow.", 'I want to send this photo to my mom.', "I'm going to buy a new phone this weekend.", "I can't eat this apple today.", "Is that John's new car?"],
      ['She handed me the keys.', 'We gave him the present.', 'I must tell her the news before tonight.', "This coffee is too hot. I can't drink it.", 'I want to visit him tomorrow.'],
      ['These strawberries are very fresh.', 'That is her umbrella.', 'Are you going to send him the package today?', 'I shared the cake I just bought with my friends.', "I really can't remember his name."]
    ],
    living: [
      ["I'm going to transfer the rent to the landlord tomorrow.", 'The courier handed me the package.', 'I have to buy some water at the supermarket today.', 'Where is the bathroom?', 'The key to this apartment is on the table.'],
      ['I want to ask my neighbor for a favor.', "I can't rent this apartment because it's too expensive.", "I'm going to the city office tomorrow to do the paperwork.", 'The clerk handed me the heated bento.', 'This bag of trash must go out tomorrow morning.'],
      ['Could you pass me the menu?', "These clothes are too small. I can't wear them.", 'I have to give the spare key to my roommate.', 'Dinner is ready.', "I'm going to clean my room this weekend."]
    ],
    travel: [
      ['I handed my passport to the customs officer.', 'Excuse me, where is the train station for the airport?', "I'm going to visit that museum tomorrow morning.", 'I want to buy two bullet train tickets to Tokyo.', 'Is breakfast free at this hotel?'],
      ['I must return the room key to the front desk.', 'The waiter brought us the bill.', "My flight was delayed, so I can't catch the last train today.", 'Those are our suitcases.', 'I want to send this postcard to her.'],
      ['These souvenirs are too expensive.', 'Could you show me the way to the station?', "I'm going to leave my luggage here after I check out tomorrow.", 'He handed his boarding pass to the gate agent.', "I can't eat spicy food."]
    ]
  },

  // 拼词块里额外的词：提示用母语
  legoHints: {
    ja: ['the contract (object)', 'the report (topic)', 'to the client', 'to the manager', 'send', 'show', 'today', 'tomorrow', 'is ready'],
    es: ['the (m.)', 'contract', 'report', 'to the', 'client', 'manager', 'to send', 'ready', 'today', 'tomorrow']
  }
};
