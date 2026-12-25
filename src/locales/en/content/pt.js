// English content pack · Brazilian Portuguese as the target language.
// Same overlay rules as the other packs: arrays by index, objects by key; only listed fields replace the Chinese base.
// drills.t / drills.x are generated from the Spanish drills (the Portuguese sentences mirror them); see DRILLS below.

const s = (lit, nat, mapping, trap, workplaceCn) => ({
  lit,
  nat,
  mapping: mapping.map(([enIdx, litIdx, natIdx]) => ({ enIdx, litIdx, natIdx })),
  trap,
  workplaceCn,
  cn: nat.join(' ')
});
// 第 4 项可选：替换中文的格子标签（如「词尾 -e」）
const items = (rows) => rows.map(([tip, sampleCn, sub, char]) => ({ tip, sampleCn, ...(sub ? { sub } : {}), ...(char ? { char } : {}) }));
const glosses = (list) => list.map((cn) => ({ cn }));
const pair = (list) => list.map((g) => [null, g]);

export default {
  zeroToOne: {
    subtitle: 'The Brazilian Portuguese sound chart + nasal vowels, r and open / closed vowel contrasts + word families',
    alphabetTitle: '🗺️ The complete Brazilian Portuguese sound chart (top: hear the sound · bottom: hear an example word)',
    phoneticCategories: [
      {
        name: '① 7 oral vowels + reduction (tell open é ó from closed ê ô)',
        desc: 'Portuguese has two more vowels than Spanish: e and o each have an open and a closed sound. In Brazil, unstressed e and o at the end of a word weaken to i and u. Tap the top line for the sound, the bottom line for an example word:',
        items: items([
          ['Open "a" as in "father"', 'house', '/a/'],
          ['Wider than "e" in "bed"', 'coffee', '/ɛ/ (open e)'],
          ['A short, tight "e" as in "they" (no glide)', 'you', '/e/ (closed e)'],
          ['"ee" as in "see"', 'life', '/i/'],
          ['Wide, rounded "o" as in "law"', 'grandma', '/ɔ/ (open o)'],
          ['Tight, rounded "o" (no glide)', 'grandpa', '/o/ (closed o)'],
          ['"oo" as in "food"', 'everything', '/u/'],
          ['Unstressed final e sounds like "ee"', 'name', 'sounds /i/', 'final -e'],
          ['Unstressed final o sounds like "oo"', 'book', 'sounds /u/', 'final -o'],
          ['Two vowels gliding together', 'money', 'ay / oh']
        ])
      },
      {
        name: '② Nasal vowels: the signature sound of Portuguese (ã · ão · em · im · om · um)',
        desc: 'With a tilde ~, or with m / n closing the syllable, the vowel goes through the nose, like French "on", and the n itself is not pronounced:',
        items: items([
          ['"a" through the nose', 'sister', '/ɐ̃/'],
          ['Nasal "a" gliding into "oo"', 'bread', '/ɐ̃w̃/'],
          ['Nasal "a" gliding into "ee"', 'mother', '/ɐ̃j̃/'],
          ['Nasal "o" gliding into "ee"', 'information (pl.)', '/õj̃/'],
          ['Final -em: a nasal "ay"', 'too; also', '/ẽj̃/'],
          ['"ee" through the nose', 'end', '/ĩ/'],
          ['"o" through the nose', 'sound', '/õ/'],
          ['"oo" through the nose', 'some', '/ũ/'],
          ['Like "ny" in "canyon" (Spanish ñ)', 'wine', '/ɲ/ (ny)'],
          ['Like "lli" in "million"', 'work', '/ʎ/ (ly)']
        ])
      },
      {
        name: '③ 12 consonant rules of the Brazilian accent (where it differs most from Spanish)',
        desc: 'These make Brazilian Portuguese sound Brazilian. Learn them and you can read almost any word aloud:',
        items: items([
          ['t before i and final e sounds like "ch"', 'milk', 'sounds "ch"'],
          ['d before i and final e sounds like "j" in "jeep"', 'city', 'sounds "j"'],
          ['Like English "h", not a trill', 'car', 'sounds "h"', 'initial r / rr'],
          ['Between vowels: one quick tap, like "tt" in American "water"', 'for; to', 'one tap', 'middle r'],
          ['Light "h" or almost silent', 'to speak', 'light h / silent', 'syllable-final r'],
          ['Sounds like "w": Brasil → "bra-ZEEW"', 'Brazil', 'sounds "w"', 'syllable-final l'],
          ['Like English "sh"', 'key', 'sounds "sh"'],
          ['Like "s" in "measure"', 'people; we', 'sounds "zh"'],
          ['ç is always "s"', 'sugar', '/s/'],
          ['A single s between vowels is "z"; ss is "s"', 'table', '/z/', 's between vowels'],
          ['Always silent', 'hotel', 'silent'],
          ['The u in que / qui, gue / gui is usually silent', 'cheese', 'u silent']
        ])
      }
    ],
    soundClusters: [
      { title: '🎯 1. English to Portuguese: -tion becomes -ção', rule: 'Change English -tion to -ção (plural -ções), stress the last syllable and make it nasal:', words: glosses(['information', 'station', 'situation', 'attention', 'education']) },
      { title: '🎯 2. The ti / di family (the mark of the Brazilian accent)', rule: 't and d before i or a final e sound like "ch" and "j":', words: glosses(['night', 'afternoon; late', 'day', 'team', 'truth; true']) },
      { title: '🎯 3. The throaty R (initial r and rr sound like "h")', rule: 'An r at the start of a word and a double rr sound like English "h", not a Spanish trill:', words: glosses(['Rio; river', 'street', 'car', 'land; earth', 'fast']) },
      { title: '🎯 4. The nasal -ão family', rule: '-ão is one of the most common endings: glide from a nasal "a" to "oo":', words: glosses(['no; not', 'bread', 'hand', 'brother', 'plane']) },
      { title: '🎯 5. Final L sounds like "w"', rule: 'An l at the end of a syllable is not rolled: it becomes "w":', words: glosses(['Brazil', 'hotel', 'blue', 'difficult', 'paper']) },
      { title: '🎯 6. nh / lh (Spanish ñ / ll)', rule: 'nh is "ny"; lh is "ly", with the tongue flat against the roof of the mouth:', words: glosses(['tomorrow', 'sir; Mr.', 'wine', 'work', 'woman']) },
      { title: '🎯 7. The three verb endings: -ar / -er / -ir', rule: 'Portuguese infinitives end in one of these; in Brazil the final r is often very light:', words: glosses(['to speak', 'to buy', 'to eat', 'to drink', 'to leave']) },
      { title: '🎯 8. English -ty becomes -dade', rule: 'English nouns in -ty become -dade (feminine), ending in "DAH-jee":', words: glosses(['city', 'university', 'quality', 'opportunity', 'truth']) }
    ],
    rules: [
      { title: 'Open é ó, closed ê ô', desc: 'The accent tells you how to say it: ´ is open (café, avó), ^ is closed (você, avô). avó is grandma, avô is grandpa!' },
      { title: 'Nasal vowels go through the nose', desc: 'With ~ (ã, õ), or with m / n closing the syllable (bem, sim, bom, um), the vowel is nasal and the m / n is not pronounced.' },
      { title: 'Brazilian ti / di and R', desc: 't and d before i or a final e sound "ch" / "j" (noite, cidade); an initial r and rr sound like "h" (Rio, carro).' },
      { title: 'Final l is "w"; final e / o weaken', desc: 'Brasil sounds like "bra-ZEEW"; an unstressed final e sounds "ee" (nome) and o sounds "oo" (livro).' }
    ],
    minimalPairs: [
      { tag: '1. Open ó vs closed ô', ipa1: '/aˈvɔ/ (grandma: mouth wide)', ipa2: '/aˈvo/ (grandpa: lips tight)', tip: 'One mark apart: ´ is open, ^ is closed. Get it wrong and grandma becomes grandpa!', sentenceCn: 'My grandma and my grandpa live together.' },
      { tag: '2. Middle r vs throaty rr', ipa1: '/ˈkaɾu/ (expensive: one tap)', ipa2: '/ˈkahu/ (car: an "h")', tip: 'A single r is a quick tap; rr in Brazil is a light "h" in the throat.', sentenceCn: 'That car is very expensive.' },
      { tag: '3. Oral vs nasal vowel', ipa1: '/la/ (there: plain "la")', ipa2: '/lɐ̃/ (wool: through the nose)', tip: 'The tilde ~ makes the vowel nasal and changes the word completely.', sentenceCn: 'The wool is over there on the table.' },
      { tag: '4. Stress changes the word', ipa1: '/ˈsabiɐ/ (wise: stress first)', ipa2: '/sabiˈa/ (song thrush: stress last)', tip: 'The accent mark shows the stressed syllable; stress the wrong one and you say another word.', sentenceCn: 'The wise girl saw a thrush.' },
      { tag: '5. s as /s/ or /z/', ipa1: '/ˈkasɐ/ (hunt: ç is s)', ipa2: '/ˈkazɐ/ (house: s between vowels is z)', tip: 'A single s between vowels is z; for s you write ss or ç.', sentenceCn: 'He came back from the hunt to his house.' }
    ],
    legoWords: {
      verbs: glosses(['I give (dar)', 'I want', 'I need', 'I have', 'I go; I am going to', 'I can', 'I must', 'to buy', 'to eat', 'to send', 'to know', 'to help']),
      nouns: glosses(['money (m.)', 'water (f.)', 'ticket (f.)', 'hotel (m.)', 'bathroom (m.)', 'report (m.)', 'client (m.)', 'station (f.)', 'bill; check (f.)', 'help (f.)', 'today', 'tomorrow']),
      modifiers: glosses(['good', 'ready', 'expensive', 'cheap', 'free (of charge)', 'urgent', 'very', 'now', 'here', 'where?', 'because', 'but'])
    }
  },

  langMap: {
    posters: [
      {
        title: 'Brazilian Portuguese pronunciation',
        note: 'Portuguese is mostly read as written, but it has nasal vowels and open / closed e and o that Spanish lacks. Tap a big letter to hear it; tap the right side for an example word.',
        blocks: [null, { text: 'Where the stress falls' }, { rows: [[[null, 'ends in a / e / o (+s) or em: second to last'], [null, 'ends in i / u / l / r / z…: last'], [null, 'has an accent or ~: follow the mark']]] }]
      },
      {
        title: 'Portuguese sentences in one minute',
        note: 'Colored boxes are words; dashed gray boxes are small words like articles and prepositions. Tap a word to hear it; tap the translation to hear the whole sentence.',
        blocks: [
          {
            lines: [{ cn: 'I drank beer.' }, { cn: 'I drank a cold beer.' }, { cn: 'I drank a cold beer with a friend.' }, { cn: 'I drank a cold beer with a friend at the bar.' }, { cn: 'I drank a cold beer with a friend at the bar at eight.' }],
            foot: 'The order is close to English: who → does → what. Differences: adjectives come after the noun (cerveja gelada); nouns are masculine or feminine and the article changes (um / uma); prepositions merge with articles (em + o = no, a + as = às); the verb ending shows who, so Eu is often dropped.'
          }
        ]
      },
      {
        title: 'Portuguese verbs in one picture',
        note: 'Portuguese verbs change their ending for "who does it". Learn one of each regular group and you know hundreds. In Brazil "you" is você, which takes the same verb as "he".',
        blocks: [
          { heads: ['present', '-ar speak', '-er eat', '-ir leave'], rows: [['infinitive'], ['I · eu'], ['you · você'], ['he · ele'], ['we · nós'], ['they · eles']] },
          { text: 'The four most common irregular verbs (present)' },
          { heads: [null, 'ser to be', 'estar to be (state, place)', 'ter to have', 'ir to go'], rows: [['I · eu'], ['you · você'], ['he · ele'], ['we'], ['they']] },
          { text: 'Tenses (with eu, "I")' },
          {
            heads: ['present', 'past (did)', 'past (used to)', 'future'],
            rows: [
              pair(['I speak', 'I spoke', 'I used to speak', "I'm going to speak"]),
              pair(['I eat', 'I ate', 'I used to eat', "I'm going to eat"]),
              pair(['I leave', 'I left', 'I used to leave', "I'm going to leave"]),
              pair(['I am eating', 'I have already eaten', "I don't eat", 'I will eat (formal)'])
            ]
          }
        ]
      },
      {
        title: 'Portuguese building blocks',
        note: 'Small words you will use in almost every sentence.',
        blocks: [
          { text: 'People' },
          { rows: [pair(['I', 'you', 'he', 'she']), pair(['we', 'we (casual)', 'you all', 'they']), pair(['my', 'your / his', 'his', 'our'])] },
          { text: 'Nouns are masculine or feminine; the article changes with them' },
          { heads: [null, 'masc. singular', 'fem. singular', 'masc. plural', 'fem. plural'], rows: [['the'], ['a / some'], ['e.g.', [null, 'book'], [null, 'house']], ['adjective', [null, 'red']]] },
          { text: 'Preposition + article = one word' },
          { heads: [null, '+ o', '+ a', '+ os', '+ as'] },
          { text: 'this / that / that over there' },
          { heads: [null, 'near', 'middle', 'far'], rows: [['masc.', [null, 'this'], [null, 'that'], [null, 'that (over there)']], ['fem.'], ['place', [null, 'here'], [null, 'there'], [null, 'over there']]] },
          { text: 'Question words' },
          { rows: [pair(['what', 'who', 'where', 'when']), pair(['why', 'how', 'which', 'how much'])] }
        ]
      },
      {
        title: 'Prepositions at a glance',
        note: 'Prepositions go before a noun and show place, time, direction and relationships. The first line of each is its most common meaning. Tap a word to hear it; tap the translation to hear the sentence.',
        blocks: [
          {
            items: [
              { rows: [['to (a place)', null, 'I go to school.'], ['at (a time)', null, 'We have lunch at two.']] },
              { rows: [['for; to (someone)', null, 'This is for you.'], ['to (a place, casual)', null, "I'm going home."], ['in order to', null, 'I study in order to learn.']] },
              { rows: [["of; 's", null, "Ana's book."], ['from', null, "I'm from China."], ['made of; containing', null, 'A glass of water.']] },
              { rows: [['in / on', null, "I'm at home."], ['em + o = no', null, 'The book is in the car.'], ['in (month, year)', null, 'I was born in May.']] },
              { rows: [['with (someone)', null, 'I live with my family.'], ['with (something)', null, 'Coffee with milk.']] },
              { rows: [['without', null, 'Still water (without gas).']] },
              { rows: [['for; because of', null, 'Thanks for the help.'], ['through; along', null, 'I walk through the park.']] },
              { rows: [['from / until', null, 'I work from nine to five.']] },
              { rows: [['on (top of)', null, 'The book is on the table.'], ['about', null, 'A book about Brazil.']] },
              { rows: [['between', null, "It's between the bank and the bar."]] },
              { rows: [['and', null, 'Bread and milk.'], ['but', null, "It's small, but it's good."], ['or', null, 'Tea or coffee?']] },
              { rows: [['not (before the verb)', null, "I don't speak Portuguese."]] }
            ]
          }
        ]
      }
    ]
  },

  core: {
    1: s(['the (f.)', 'apple (f.)', 'is', 'red (f.)'], ['The apple', 'is', 'red.'], [[0, 0, 0], [1, 1, 0], [2, 2, 1], [3, 3, 2]],
      'Portuguese nouns are masculine or feminine. maçã is feminine, so the article is a and the adjective ends in -a: vermelha.', 'The financial report is ready.'),
    2: s(['(it) is', 'the', 'apple', 'of the (de + o)', 'João'], ["It's", "João's", 'apple.'], [[0, 0, 0], [1, 1, null], [2, 2, 2], [3, 3, 1], [4, 4, 1]],
      "Portuguese has no 's: you say \"the apple of João\". de merges with the article before the name: de + o = do (do João), de + a = da (da Maria). The subject \"it\" is dropped.", "It's the client's final decision."),
    3: s(['I', 'give', 'the', 'apple', 'to', '(article)', 'João'], ['I', 'give', 'the apple', 'to João.'], [[0, 0, 0], [1, 1, 1], [2, 2, 2], [3, 3, 2], [4, 4, 3], [5, 5, null], [6, 6, 3]],
      'In Brazil "to someone" is para (often pra in speech), and names often take an article: o João. Unlike Spanish, no extra le before the verb.', "I'm sending the updated résumé to HR."),
    4: s(['we', 'give', 'the', 'apple', 'to', 'him'], ['We', 'give', 'the apple', 'to him.'], [[0, 0, 0], [1, 1, 1], [2, 2, 2], [3, 3, 2], [4, 4, 3], [5, 5, 3]],
      'The ending -mos in damos already means "we", so nós can be dropped. Brazilians also say a gente dá ("we give", with a third-person verb).', 'We show them the Q3 data.'),
    5: s(['he', 'it (f.)', 'gives', 'to', '(article)', 'João'], ['He', 'gives', 'it', 'to João.'], [[0, 0, 0], [1, 1, 2], [2, 2, 1], [3, 3, 3], [4, 4, null], [5, 5, 3]],
      'The object pronoun a ("it", for the feminine maçã) goes before the verb in Brazil: Ele a dá. In speech Brazilians often just drop "it": Ele dá pro João.', 'She forwards it to the manager.'),
    6: s(['she', 'it (f.)', 'gives', 'to', 'him'], ['She', 'gives', 'it', 'to him.'], [[0, 0, 0], [1, 1, 2], [2, 2, 1], [3, 3, 3], [4, 4, 3]],
      'Unlike Spanish (se la), Portuguese does not stack two pronouns: "it" (a) goes before the verb and "to him" (para ele) comes after.', 'He hands it to her.'),
    7: s(['the', 'apple', 'is', 'red?'], ['Is', 'the apple', 'red?'], [[0, 0, null], [1, 1, 1], [2, 2, 0], [3, 3, 2]],
      'Brazilian questions usually keep the word order of a statement and just raise the voice at the end. There is no upside-down ¿ as in Spanish.', 'Is the contract ready?'),
    8: s(['the (f. pl.)', 'apples', 'are', 'red (f. pl.)'], ['The apples', 'are', 'red.'], [[0, 0, 0], [1, 1, 0], [2, 2, 1], [3, 3, 2]],
      'In the plural four words change together: the article (as), the noun (maçãs), the verb (são) and the adjective (vermelhas). Note é → são.', 'The new features are live.'),
    9: s(['I', 'have', 'to (que)', 'give-it', 'to', 'him'], ['I', 'have to give', 'it', 'to him.'], [[0, 0, 0], [1, 1, 1], [2, 2, 1], [3, 3, 1], [3, 3, 2], [4, 4, 3], [5, 5, 3]],
      '"ter que + infinitive" means "have to". When a pronoun attaches to an infinitive, dar drops its r, takes an accent and a hyphen: dá-la. In speech: dar pra ele.', 'I have to hand it in today.'),
    10: s(['I', 'want', 'give-it', 'to', 'her'], ['I', 'want to give', 'it', 'to her.'], [[0, 0, 0], [1, 1, 1], [2, 2, 1], [2, 2, 2], [3, 3, 3], [4, 4, 3]],
      'quero ("I want") is followed directly by the infinitive, with nothing in between.', 'I want to present it to her.'),
    11: s(['I', 'go (will)', 'give-it', 'to', 'him', 'tomorrow'], ['I', "'m going to give", 'it', 'to him', 'tomorrow.'], [[0, 0, 0], [1, 1, 1], [2, 2, 1], [2, 2, 2], [3, 3, 3], [4, 4, 3], [5, 5, 4]],
      '"ir + infinitive" is the everyday future: vou dar = I\'m going to give. Compared with Spanish voy a dar, Portuguese has no a in between.', "I'm going to send it tomorrow."),
    12: s(['I', 'not', 'can', 'eat', 'the', 'apple'], ['I', "can't", 'eat', 'the apple.'], [[0, 0, 0], [1, 1, 1], [2, 2, 1], [3, 3, 2], [4, 4, 3], [5, 5, 3]],
      'Negation is simple: put não before the verb.', "I can't accept this offer.")
  },

  legoHints: ['the (m.)', 'contract', 'report', 'to the', 'client', 'manager', 'to send', 'ready', 'today', 'tomorrow'],

  labels: {
    present: 'Present',
    past: 'Simple past (preterite)',
    imperfect: 'Imperfect (past states and habits)',
    future: 'Future (ir + infinitive)',
    progressive: 'Progressive (estar + -ndo)',
    polite: 'Polite (gostaria de)'
  },
  expandNote: 'Portuguese adjectives usually come after the noun (a maçã grande); clauses follow with que / porque.',
  drillNotes: {
    1: 'Use ser for what something is by nature (é vermelha); "turning red" uses ficar (vai ficar vermelha). For a negative, put não before the verb; questions keep the same order with a rising voice.',
    2: 'Portuguese uses de for "of": de + o = do (a maçã do João), de + a = da (a maçã da Maria).',
    3: 'dar changes: dou (I give) → dei (I gave) → vou dar (I\'m going to give) → estou dando (I\'m giving). In speech para often becomes pra.',
    4: 'The verb ending shows the subject: damos = we give, demos = we gave, so nós is often dropped. People also say a gente dá.',
    5: 'The pronoun a ("it") goes before the conjugated verb: a dá, a deu; after an infinitive dar drops its r: dá-la. In speech "it" is often dropped: Ele dá pro João.',
    6: '"It" (a) goes before the verb and "to him" (para ele) after it; the two pronouns are not stacked.',
    7: 'Brazilian questions are not inverted; just raise your voice at the end. Question words go first: De que cor…? Quando…?',
    8: 'In the plural the article, noun, adjective and verb all change: a maçã é vermelha → as maçãs são vermelhas.',
    9: 'ter que + infinitive = have to; "don\'t have to" is não ter que, "shouldn\'t" is não dever. Pronouns attach to the infinitive: dar + a = dá-la.',
    10: 'quero is followed directly by the infinitive; only quero → queria changes for the past. To be more polite, use gostaria de + infinitive (note the de).',
    11: 'In speech the future is usually ir + infinitive (vou dar, no a in between); the present plus amanhã can also mean the future.',
    12: 'poder is irregular: posso → pude (he: pôde); the future is vou poder.'
  },
  drillExtra: {
    1: ['The apple is turning red.', "The apple isn't turning red.", 'Is the apple turning red?'],
    4: ['We are giving him the apple.', "We aren't giving him the apple.", 'Are we giving him the apple?']
  },
  labelFix: { 12: { 1: '+ inteira' } },

  personas: [
    { name: '💼 Business talk in São Paulo (Rafael)', role: 'A warm, direct Brazilian project manager', openingCn: "Hi! Great to talk to you. Look, I checked the project data. Is the final contract ready for today?", scaffoldHint: 'Use sentence 1 (Sim, o contrato está pronto) or sentence 11 (Eu vou enviá-lo amanhã)' },
    { name: '☕ Running into a friend at a Rio café (Ana)', role: 'A chatty designer friend from Rio', openingCn: "Wow, what a surprise! Sit here! Hey, what's that book in your hand? Is it João's new book?", scaffoldHint: 'Use sentence 2 (É o livro do João) or sentence 10 (Eu quero dá-lo a ela)' }
  ],

  ladderNotes: {
    l01: 'ser changes with the person: sou / é / somos / são; the subject is often dropped.',
    l02: 'Location uses estar: estou / está / estamos / estão.',
    l03: 'Three distances: este / esta (this), esse / essa (that), aquele / aquela (that over there); isto / isso for something you can\'t name.',
    l04: 'Plurals usually add -s; articles, demonstratives, adjectives and verbs change too.',
    l05: 'meu / minha agree with the thing owned; "his / her" is usually dele / dela, after the noun.',
    l06: 'Questions keep the statement order with a rising voice; não goes before the verb.',
    l07: 'Articles and adjectives agree with the noun: o carro vermelho, a maçã vermelha; colors come after the noun.',
    l08: 'Place words are often followed by de, which merges with the article: em cima da mesa (de + a), atrás do banco (de + o).',
    l09: 'um / uma and dois / duas have masculine and feminine forms; "how many" is quantos / quantas.',
    l10: 'ter = to have: tenho / tem / temos / têm; in Brazil "there is" is also often tem.',
    l11: 'Body parts usually take the article, not "my": Estou com dor de cabeça (I have a headache), Lave as mãos (wash your hands).',
    l12: 'irmão is brother and irmã is sister; add mais velho / mais nova for older / younger.',
    l13: 'The progressive is estar + -ando / -endo / -indo, and Brazilians use it a lot: Estou lendo (I\'m reading).',
    l14: 'Three moments of one action: vou + infinitive (about to) → estou + -ndo (doing) → simple past (done).',
    l15: '"to" a place is para or a; "from" is de (do, da); "from … to …" is de … até ….',
    l16: 'open / close is abrir / fechar; for devices use ligar / desligar (switch on / off).',
    l17: 'Asking the time: Que horas são? One o\'clock is singular (É uma hora), the rest plural (São … horas); "half past" is e meia.',
    l18: 'Monday to Friday are segunda-feira ("second day") to sexta-feira; days and months are lowercase.',
    l19: '"I\'m hungry / thirsty" is Estou com fome / Estou com sede ("I am with hunger").',
    l20: 'Wanting a thing or to do something both use querer: Quero um café / Quero dormir; more politely, Eu gostaria de….',
    l21: 'gostar needs de: Eu gosto de música; de + o = do (Eu gosto do azul).',
    l22: 'A skill uses saber: Sei nadar; "can / may" uses poder; for speaking a language just use falar.',
    l23: 'Comparisons: mais … (do) que; "the most" is o / a mais …; note maior (bigger) and menor (smaller).',
    l24: 'Weather often uses estar and fazer: Está quente (it\'s hot), Está frio (it\'s cold), Faz sol (it\'s sunny); rain is está chovendo.',
    l25: 'In Brazil the ground floor is térreo, "upstairs" is lá em cima and the bathroom is banheiro.',
    l26: 'In Brazil you can use você with shop staff too; for extra politeness add o senhor / a senhora.',
    l27: 'Transport uses de: de ônibus, de trem, de táxi.',
    l28: 'Start with Com licença or Por favor; "where is" is usually Onde fica…?',
    l29: '"to work at" is trabalhar em: Trabalho em um banco; ask a job with O que você faz?',
    l30: 'Portuguese has many reflexive verbs: me levanto, me deito; in Brazil me goes before the verb.',
    l31: 'Adjectives match the speaker: cansado (male) / cansada (female); moods usually take estar.',
    l32: '"have to" is ter que + infinitive; "don\'t need to" is não precisar; "should" is dever (deveria is softer).',
    l33: 'The simple past is the workhorse: fui (I went), vi (I saw), comprei (I bought); ir and ser share the same past forms.',
    l34: 'Learn these whole. Men say obrigado, women say obrigada.',
    l35: 'Portuguese question words have no accent (except por quê at the end): o que, quem, quando, onde, como.',
    l36: '"There is / are" in Brazil is usually tem (há in writing), for singular and plural alike: Tem um gato / Tem muitas pessoas.',
    l37: '"wearing" is estar com or usar; "put on / take off" is colocar / tirar.',
    l38: 'Frequency words: sempre (always), normalmente (usually), às vezes (sometimes), nunca (never), usually before the verb.',
    l39: 'On first meeting say Muito prazer; Brazilians often greet with Oi or Tudo bem?',
    l40: 'Invitations often use Vamos…? ("shall we…?"); "see you" is A gente se vê….'
  }
};
