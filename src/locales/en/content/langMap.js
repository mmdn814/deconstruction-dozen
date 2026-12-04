// English content pack · Language map (overview posters)
// ja: overlays the named exports of src/data/langMapJa.js
// es: overlays MAP_ES in src/data/langMapEs.js
// Arrays match by index; null keeps the original value.

const cn = (list) => list.map((x) => ({ cn: x }));
const pair = (list) => list.map((x) => (x === null ? null : [null, x]));

export default {
  ja: {
    KANA_TABLES: [{ title: 'Basic kana (46)' }, { title: 'Voiced kana (add two dots or a small circle)' }],
    SENTENCE_PARTS: [
      { pNote: 'marks "who / what we are talking about"', cn: 'I' },
      { pNote: 'marks a point in time', cn: 'at 8 pm' },
      { pNote: 'marks where the action happens', cn: 'at the izakaya' },
      { pNote: 'marks "together with whom"', cn: 'with a friend' },
      { cn: 'cold' },
      { pNote: 'marks the object of the action', cn: 'beer' },
      { cn: 'drank' }
    ],
    SENTENCE_RULES: [
      'The verb always comes at the very end.',
      'Each part is followed by a particle that says what role it plays in the sentence.',
      'Because the particles mark the roles, the middle parts can move around without changing the meaning.',
      'Words that describe something come right before it, like English adjectives (and unlike English "that…" clauses).'
    ],
    SPECIAL_SOUNDS: [
      { name: 'Long vowels', rule: 'Hold the vowel for one extra beat. In katakana it is written "ー".', pairs: [{ aCn: 'aunt', bCn: 'grandmother' }, { aCn: 'building', bCn: 'beer' }] },
      { name: 'The small っ', rule: 'The small っ is silent: pause for one beat, then say the next sound.', pairs: [{ aCn: 'come (please)', bCn: 'postage stamp' }, { aCn: 'slope', bCn: 'writer' }] },
      { name: 'The nasal ん', rule: 'A nasal sound that takes a full beat on its own; it does not merge with the sound before it.', pairs: [{ aCn: 'fire (disaster)', bCn: 'kanji' }, { aCn: 'sail', bCn: 'book' }] }
    ],
    PARTICLES: [
      { core: 'who / what we are talking about (topic)', main: { cn: 'I am a student.' }, more: [['contrast', { cn: "I eat meat. I don't eat fish." }]] },
      { core: 'who does it / what exists (subject)', main: { cn: "It's raining." }, more: [['what you like, want or can do', { cn: 'I like music.' }], ['but', { cn: "It's expensive, but I'll buy it." }]] },
      { core: 'the object of an action', main: { cn: 'I drink water.' }, more: [['the place you leave', { cn: 'I leave home.' }], ['the place you pass through', { cn: 'I walk through the park.' }]] },
      { core: 'to where / at what time / to whom', main: { cn: 'I get up at 7.' }, more: [['destination', { cn: 'I go to school.' }], ['where something is', { cn: 'There is a cat in the room.' }], ['the person you do it to', { cn: 'I call a friend.' }]] },
      { core: 'where it happens / what you use', main: { cn: 'I wait at the station.' }, more: [['tool; means', { cn: 'I go by bus.' }], ['reason', { cn: "I'm taking the day off because of a cold." }], ['scope; total', { cn: "It's 1,000 yen in total." }]] },
      { core: 'toward (direction)', main: { cn: 'I go to Tokyo.' } },
      { core: 'and (listing / together)', main: { cn: 'I buy bread and milk.' }, more: [['together with', { cn: 'I hang out with friends.' }], ['quoting what was said', { cn: 'He said he would go.' }]] },
      { core: "'s / of", main: { cn: "It's my book." }, more: [['describing what kind', { cn: "She's a Japanese teacher." }], ['instead of a noun ("the … one")', { cn: 'The red one, please.' }]] },
      { core: 'also; too', main: { cn: "I'm going too." }, more: [['(with a negative) no one / nothing', { cn: 'Nobody is here.' }]] },
      { core: 'from… / because', main: { cn: 'I work from 9.' }, more: [['reason', { cn: "I'm tired, so I'll rest." }]] },
      { core: 'until… / as far as', main: { cn: 'I walk to the station.' }, more: [['time range', { cn: 'I work from 9 to 5.' }]] },
      { core: 'question marker (at the end of a sentence)', main: { cn: 'What is this?' }, more: [['or', { cn: 'I drink coffee or tea.' }]] }
    ],
    VERB_FORMS: [
      { name: 'Dictionary form', hint: 'how it appears in a dictionary' },
      { name: 'Polite form', hint: '～ます, used with people you are not close to' },
      { name: '-ing / state', hint: '～ている' },
      { name: 'Past', hint: '～た, did' },
      { name: 'Negative', hint: '～ない, does not' }
    ],
    VERBS: [
      { cn: 'eat', group: 'ru-verb', glosses: ['eat', 'eat (polite)', 'eating', 'ate', "don't eat"] },
      { cn: 'see', group: 'ru-verb', glosses: ['see', 'see (polite)', 'seeing; watching', 'saw', "don't see"] },
      { cn: 'write', group: 'u-verb', glosses: ['write', 'write (polite)', 'writing', 'wrote', "don't write"] },
      { cn: 'drink', group: 'u-verb', glosses: ['drink', 'drink (polite)', 'drinking', 'drank', "don't drink"] },
      { cn: 'buy', group: 'u-verb', glosses: ['buy', 'buy (polite)', 'buying', 'bought', "don't buy"] },
      { cn: 'go', group: 'u-verb', glosses: ['go', 'go (polite)', 'has gone (is there)', 'went', "don't go"] },
      { cn: 'do', group: 'irregular', glosses: ['do', 'do (polite)', 'doing', 'did', "don't do"] },
      { cn: 'come', group: 'irregular', glosses: ['come', 'come (polite)', 'has come (is here)', 'came', "don't come"] }
    ],
    VERB_NOTES: [
      'Ru-verbs are the easiest: drop the final る and add ます / た / ない.',
      'U-verbs change their last sound (書く → 書きます → 書かない), and the past form has sound changes (書いた, 飲んだ, 買った).',
      'There are only two irregular verbs, する and 来る: learn them separately.',
      'Japanese has no separate future tense: the dictionary and polite forms cover both habits and things you will do.',
      '「行っている」「来ている」do not mean "is going / is coming": they mean "has gone (and is there)" / "has come".'
    ],
    POLITE_GRID: {
      cols: ['present / future', 'past'],
      rows: [
        { name: 'affirmative', cells: [[null, null, 'eat'], [null, null, 'ate']] },
        { name: 'negative', cells: [[null, null, "don't eat"], [null, null, "didn't eat"]] }
      ]
    },
    ADJ_GRIDS: [
      { title: 'い-adjectives', cells: [[null, null, 'expensive'], [null, null, 'not expensive'], [null, null, 'was expensive'], [null, null, "wasn't expensive"]] },
      { title: 'な-adjectives', cells: [[null, null, 'quiet'], [null, null, 'not quiet'], [null, null, 'was quiet'], [null, null, "wasn't quiet"]] },
      { title: 'nouns', cells: [[null, null, 'is a student'], [null, null, "isn't a student"], [null, null, 'was a student'], [null, null, "wasn't a student"]] }
    ],
    PRONOUNS: [
      { title: 'I', items: cn(['I (neutral)', 'I (men, soft)', 'I (men, casual)', 'we']) },
      { title: 'you', items: cn(['you (rare; people use names)', 'you (to equals or juniors)', 'name + さん']) },
      { title: 'he / she', items: cn(['he', 'she', 'that person', 'that person (polite)']) }
    ],
    KOSOADO: {
      heads: ['こ (near me)', 'そ (near you)', 'あ (far from both)', 'ど (question)'],
      rows: [
        { name: 'thing', cells: cn(['this', 'that', 'that (over there)', 'which']) },
        { name: '+ noun', cells: cn(['this …', 'that …', 'that … (over there)', 'which …']) },
        { name: 'place', cells: cn(['here', 'there', 'over there', 'where']) },
        { name: 'direction', cells: cn(['this way', 'that way', 'that way (far)', 'which way']) }
      ]
    },
    QUESTION_WORDS: cn(['what', 'who', 'where', 'when', 'which', 'how', 'why', 'why (formal)', 'how much', 'how many / how old', 'how long / how far', 'what kind of'])
  },

  es: {
    posters: [
      {
        title: 'Spanish pronunciation',
        note: 'Spanish is read exactly as it is written: learn this page and you can read any word. Tap a big letter to hear it; tap the right side for an example word.',
        blocks: [
          null,
          { text: 'Where the stress falls' },
          { rows: [[[null, 'ends in a vowel / n / s: second to last'], [null, 'ends in another consonant: last'], [null, 'has an accent mark: follow the mark']]] }
        ]
      },
      {
        title: 'Spanish sentences in one minute',
        note: 'Colored boxes are words; dashed gray boxes are small words like articles and prepositions. Tap a word to hear it; tap the translation to hear the whole sentence.',
        blocks: [
          {
            lines: [
              { cn: 'I drank beer.' },
              { cn: 'I drank a cold beer.' },
              { cn: 'I drank a cold beer with a friend.' },
              { cn: 'I drank a cold beer with a friend at the bar.' },
              { cn: 'I drank a cold beer with a friend at the bar at eight.' }
            ],
            foot: 'The order is close to English: who → does → what. Three differences: adjectives come after the noun (cerveza fría); nouns are masculine or feminine and the article changes with them (un / una); the verb ending already tells you who, so the subject Yo is often dropped.'
          }
        ]
      },
      {
        title: 'Spanish verbs in one picture',
        note: 'Spanish verbs change their ending for "who does it". There are three regular groups: learn one of each and you know hundreds.',
        blocks: [
          { heads: ['present', '-ar speak', '-er eat', '-ir live'], rows: [['infinitive'], ['I · yo'], ['you · tú'], ['he · él'], ['we'], ['you all'], ['they']] },
          { text: 'The four most common irregular verbs (present)' },
          { heads: [null, 'ser to be', 'estar to be (state, place)', 'tener to have', 'ir to go'], rows: [['I · yo'], ['you · tú'], ['he · él'], ['we'], ['they']] },
          { text: 'Tenses (with yo, "I")' },
          {
            heads: ['present', 'past (did)', 'past (used to)', 'future'],
            rows: [
              pair(['I speak', 'I spoke', 'I used to speak', 'I will speak']),
              pair(['I eat', 'I ate', 'I used to eat', 'I will eat']),
              pair(['I live', 'I lived', 'I used to live', 'I will live']),
              pair(["I'm going to eat (most common future)", 'I have eaten', 'I am eating', "I don't eat"])
            ]
          }
        ]
      },
      {
        title: 'Spanish building blocks',
        note: 'Small words you will use in almost every sentence.',
        blocks: [
          { text: 'People' },
          {
            rows: [
              pair(['I', 'you', 'he', 'she']),
              pair(['you (formal)', 'we', 'you all (Spain)', 'they']),
              pair(['my', 'your', 'his / her', 'our'])
            ]
          },
          { text: 'Nouns are masculine or feminine; the article changes with them' },
          {
            heads: [null, 'masc. singular', 'fem. singular', 'masc. plural', 'fem. plural'],
            rows: [['the'], ['a / some'], ['e.g.', [null, 'book'], [null, 'house']], ['adjective', [null, 'red']]]
          },
          { text: 'this / that / that over there' },
          {
            heads: [null, 'near', 'middle', 'far'],
            rows: [['masc.', [null, 'this'], [null, 'that'], [null, 'that (over there)']], ['fem.'], ['place', [null, 'here'], [null, 'there'], [null, 'over there']]]
          },
          { text: 'Question words (all have an accent mark)' },
          { rows: [pair(['what', 'who', 'where', 'when']), pair(['why', 'how', 'which', 'how much'])] }
        ]
      },
      {
        title: 'Prepositions at a glance',
        note: 'Prepositions go before a noun and show place, time, direction and relationships. The first line of each is its most common meaning. Tap a word to hear it; tap the translation to hear the sentence.',
        blocks: [
          {
            items: [
              { rows: [['to (a place)', null, 'I go to school.'], ['at (a time)', null, 'We eat at two.'], ['to (a person)', null, 'I call my mother.']] },
              { rows: [["of; 's", null, "Ana's book."], ['from', null, "I'm from China."], ['made of; containing', null, 'A glass of water.']] },
              { rows: [['in / on', null, "I'm at home."], ['by (transport)', null, 'I go by train.'], ['in (month, year)', null, 'I was born in May.']] },
              { rows: [['with (someone)', null, 'I live with my family.'], ['with (something)', null, 'Coffee with milk.']] },
              { rows: [['without', null, 'Still water (without gas).']] },
              { rows: [['for; because of', null, 'Thanks for your help.'], ['through; along', null, 'I walk through the park.'], ['during (part of day)', null, 'I work in the morning.']] },
              { rows: [['for (someone)', null, 'This is for you.'], ['in order to', null, 'I study in order to learn.']] },
              { rows: [['from / until', null, 'I work from nine to five.']] },
              { rows: [['on (top of)', null, 'The book is on the table.'], ['about', null, 'A book about Spain.']] },
              { rows: [['between', null, "It's between the bank and the bar."]] },
              { rows: [['and', null, 'Bread and milk.'], ['but', null, "It's small but good."], ['or', null, 'Tea or coffee?']] },
              { rows: [['not (before the verb)', null, "I don't speak Spanish."]] }
            ]
          }
        ]
      }
    ]
  }
};
