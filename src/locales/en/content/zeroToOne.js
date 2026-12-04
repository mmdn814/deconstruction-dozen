// English content pack · Pronunciation step (Japanese and Spanish as target languages)
// Mirrors src/data/zeroToOne.js: arrays are matched by index, objects by key, and only the
// listed fields replace the Chinese originals. Tips are written for English speakers.

const items = (rows) => rows.map(([tip, sampleCn, sub]) => (sub ? { tip, sampleCn, sub } : { tip, sampleCn }));
const glosses = (list) => list.map((cn) => ({ cn }));

export default {
  ja: {
    subtitle: 'The full kana chart (basic, voiced, combined) + long/short and small-っ contrasts + sound families',
    alphabetTitle: '🗺️ The complete Japanese kana chart (top: hear the kana · bottom: hear an example word)',
    phoneticCategories: [
      {
        name: '① Basic kana (46: 5 vowels × 10 rows)',
        desc: 'The foundation of Japanese. Each row is a consonant + a / i / u / e / o. Tap the top line for the sound, the bottom line for an example word:',
        items: items([
          ['Like the "a" in "father"', 'morning'],
          ['Like the "ee" in "see", but short', 'now'],
          ['A short "oo" with relaxed, unrounded lips', 'sea'],
          ['Like the "e" in "pet"', 'station'],
          ['Like the "o" in "go", without the glide', 'money'],
          ['"ka" as in "car" (no r)', 'umbrella'],
          ['"kee", short; looks a bit like a key', 'ticket'],
          ['"ku", lips relaxed; shaped like "<"', 'car'],
          ['"ke" as in "kept"', 'this morning'],
          ['"ko" as in "coat", short', 'this one'],
          ['"sa" as in "sat"', 'fish'],
          ['"shi" like "she", short', 'documents'],
          ['"su"; the u is often almost silent', 'sushi'],
          ['"se" as in "set"', 'world'],
          ['"so" as in "soap", short', 'that one'],
          ['"ta" as in "top" (British)', 'expensive; tall'],
          ['"chi" like "cheese", short', 'near'],
          ['"tsu" like the end of "cats"', 'desk'],
          ['"te" as in "ten"', 'letter'],
          ['"to" as in "toe", short', 'clock'],
          ['"na" as in "not" (British)', 'summer'],
          ['"ni" like "knee", short', 'meat'],
          ['"nu" with relaxed lips', 'dog'],
          ['"ne" as in "net"', 'cat'],
          ['"no"; also the particle "of"', 'drink'],
          ['"ha"; read "wa" when it is the topic particle', 'flower', 'ha (particle: wa)'],
          ['"hi" as in "he", short', 'person'],
          ['A soft "f/h": blow gently, lips not touching teeth', 'winter'],
          ['"he"; read "e" when it is the direction particle', 'room', 'he (particle: e)'],
          ['"ho" as in "hot" (British)', 'hotel'],
          ['"ma" as in "mama"', 'town'],
          ['"mi" like "me", short', 'water'],
          ['"mu" with relaxed lips', 'free (of charge)'],
          ['"me" as in "met"', 'glasses'],
          ['"mo"; also means "also"', 'thing'],
          ['"ya" as in "yacht"', 'cheap'],
          ['Empty slot in the ya-row: reuse い', 'now'],
          ['"yu" as in "you"', 'snow'],
          ['Empty slot in the ya-row: reuse え', 'station'],
          ['"yo" as in "yoga"', 'night'],
          ['A light tap of the tongue, between r, l and d', 'next year'],
          ['Tongue tap + "ee"', 'apple'],
          ['Tongue tap + "u"; common verb ending', 'rule'],
          ['Tongue tap + "e"', 'history'],
          ['Tongue tap + "o"', 'six (6)'],
          ['"wa" as in "water"', 'I; me'],
          ['Only used as the object particle; sounds exactly like お (o)', 'water (as object)'],
          ['A nasal "n" that takes a full beat on its own', 'Japan', 'n (its own beat)']
        ])
      },
      {
        name: '② Voiced kana (25: add ゛ or ゜ to the top right)',
        desc: 'Just remember the pattern: か(k)→が(g), さ(s)→ざ(z), た(t)→だ(d), は(h)→ば(b) / ぱ(p).',
        items: items([
          ['か voiced: k → g', 'school'],
          ['き voiced: ki → gi', 'key'],
          ['く voiced: ku → gu', 'right away'],
          ['け voiced: ke → ge', 'healthy; energetic'],
          ['こ voiced: ko → go', 'rice; meal'],
          ['さ voiced: s → z', 'magazine'],
          ['し voiced: "ji" as in "jeep"', 'time'],
          ['す voiced: "zu" as in "zoo", short', 'water'],
          ['せ voiced: se → ze', 'all'],
          ['そ voiced: so → zo', 'family'],
          ['た voiced: t → d', "it's OK"],
          ['Sounds exactly the same as じ', 'to shrink'],
          ['Sounds exactly the same as ず', 'to continue'],
          ['て voiced: te → de', 'train'],
          ['と voiced: to → do', 'where'],
          ['は voiced: h → b', 'dinner'],
          ['ひ voiced: hi → bi', 'hospital'],
          ['ふ voiced: fu → bu', 'culture'],
          ['へ voiced: he → be', 'convenient'],
          ['ほ voiced: ho → bo', 'I; me (boys/men)'],
          ['The small circle makes a "p"', 'bread'],
          ['"p" + "i"', 'sparkling'],
          ['"p" + "u"', 'present; gift'],
          ['"p" + "e"', 'pen'],
          ['"p" + "o"', 'mailbox']
        ])
      },
      {
        name: '③ Combined kana and special beats (i-row kana + small ゃ/ゅ/ょ = 1 beat)',
        desc: 'When a small ゃ/ゅ/ょ follows, the two kana blend into one beat. Add the pause っ and the long-vowel mark ー and you have every Japanese sound:',
        items: [
          ...items([
            ['き + small ya/yu/yo, said as one beat', 'today'],
            ['し + small ya/yu/yo, said as one beat', 'photo'],
            ['ち + small ya/yu/yo, said as one beat', 'tea'],
            ['に + small ya/yu/yo, said as one beat', 'milk'],
            ['ひ + small ya/yu/yo, said as one beat', 'one hundred (100)'],
            ['み + small ya/yu/yo, said as one beat', 'family name'],
            ['り + small ya/yu/yo, said as one beat', 'trip; travel'],
            ['ぎ + small ya/yu/yo, said as one beat', 'bank'],
            ['じ + small ya/yu/yo, said as one beat', 'preparation'],
            ['び/ぴ + small ya/yu/yo, said as one beat', 'hospital']
          ]),
          { char: 'っ (pause)', sub: 'hold for 1 beat', tip: 'Stop for one beat, then release the next consonant (e.g. きって, stamp)', sampleCn: 'postage stamp' },
          { char: 'ー (long)', sub: 'stretch for 1 beat', tip: 'Hold the previous vowel for twice as long (e.g. コーヒー, coffee)', sampleCn: 'coffee' }
        ]
      }
    ],
    soundClusters: [
      {
        title: '🎯 1. English speaker shortcut: katakana loanwords with long vowels',
        rule: 'Many everyday words are English words written in katakana. The "ー" stretches a vowel for one extra beat:',
        words: [
          { w: 'コーヒー', pron: 'koo-hii', cn: 'coffee' },
          { w: 'ケーキ', pron: 'kee-ki', cn: 'cake' },
          { w: 'スーパー', pron: 'suu-paa', cn: 'supermarket' },
          { w: 'コンピューター', pron: 'kon-pyuu-taa', cn: 'computer' },
          { w: 'エレベーター', pron: 'e-re-bee-taa', cn: 'elevator' }
        ]
      },
      {
        title: '🎯 2. Katakana loanwords: extra vowels after consonants',
        rule: 'Japanese syllables end in a vowel (or ん), so English consonant clusters get extra vowels. Say every beat:',
        words: [
          { w: 'テスト', pron: 'te-su-to', cn: 'test' },
          { w: 'ベッド', pron: 'bed-do', cn: 'bed' },
          { w: 'タクシー', pron: 'ta-ku-shii', cn: 'taxi' },
          { w: 'ドリンク', pron: 'do-rin-ku', cn: 'drink' },
          { w: 'クラス', pron: 'ku-ra-su', cn: 'class' }
        ]
      },
      {
        title: '🎯 3. Katakana loanwords: English -l / -r endings become ル (ru)',
        rule: 'English words ending in -l, -r or -le end in ル in katakana. Say them aloud and you will recognize the English word:',
        words: glosses(['hotel', 'beer', 'rule', 'table', 'email'])
      },
      {
        title: '🎯 4. The small っ: pause, then release',
        rule: 'When you see a small っ, hold your breath for one full beat, then release the next consonant:',
        words: glosses(['ticket', 'postage stamp', 'magazine', 'school', 'one minute'])
      },
      {
        title: '🎯 5. Combined sounds: しゃ / ちょう / りょ',
        rule: 'A full-size kana + small ゃ/ゅ/ょ must be squeezed into a single beat, never two:',
        words: glosses(['train', 'photo', 'company', 'trip; travel', 'documents'])
      },
      {
        title: '🎯 6. Voiced sounds: が / ざ / だ / ば / ぱ',
        rule: 'Two dots mean your vocal cords vibrate; the small circle makes a "p":',
        words: glosses(['key', 'water', 'telephone', 'bag', 'bread'])
      },
      {
        title: '🎯 7. Polite verbs ending in ～ます (-masu)',
        rule: 'The most useful polite verb forms all end in ます. Read the whole set:',
        words: glosses(['to go (行く)', 'to see (見る)', 'to eat (食べる)', 'to drink (飲む)', 'to buy (買う)'])
      },
      {
        title: '🎯 8. い-adjectives ending in ～い (-i)',
        rule: 'Most Japanese adjectives end in い. Put them before a noun, or add です to end a sentence:',
        words: glosses(['expensive; tall', 'cheap', 'delicious', 'new', 'busy'])
      }
    ],
    rules: [
      { title: 'Five vowels for everything (a i u e o)', desc: 'Every kana is built on あ(a) い(i) う(u) え(e) お(o). Keep them short and pure, never gliding like English "go" or "day".' },
      { title: 'Every beat is the same length (mora timing)', desc: 'Each kana takes exactly one beat. The long mark ー, the pause っ and the nasal ん each take a full beat too.' },
      { title: 'Particles は and を are read differently', desc: 'は as the topic particle is read "wa", not "ha"; を as the object particle is read "o".' },
      { title: 'The verb always comes last', desc: 'However long the sentence, the main verb (buy, go, give, eat) is the very last word.' }
    ],
    minimalPairs: [
      { tag: '1. Short vs long vowel (one beat changes the generation)', ipa1: 'obasan (aunt, 4 beats)', ipa2: 'obaasan (grandmother, 5 beats)', tip: 'Hold the "a" one beat longer and an aunt becomes a grandmother. Never shorten long vowels.', sentenceCn: 'There is an aunt and a grandmother over there.' },
      { tag: '2. No pause vs the small っ', ipa1: 'kite (come, 2 smooth beats)', ipa2: 'kitte (stamp, 1-beat pause in the middle)', tip: 'At a small っ, get your mouth ready for the next consonant and hold your breath for one beat.', sentenceCn: 'Please come here and give me the stamps.' },
      { tag: '3. Plain vs voiced (the two dots ゛)', ipa1: 'kaki (persimmon, voiceless)', ipa2: 'kagi (key, voiced)', tip: 'The two dots ゛ mean a voiced sound: your vocal cords should clearly vibrate.', sentenceCn: 'The key and the persimmon are on the table.' },
      { tag: '4. Without vs with ん', ipa1: 'kago (basket, 2 beats)', ipa2: 'kango (nursing, 3 beats)', tip: 'ん also takes a full beat of its own.', sentenceCn: 'There is a nursing book in the basket.' },
      { tag: '5. Katakana short vs long ー', ipa1: 'biru (building, 2 beats)', ipa2: 'biiru (beer, 3 beats)', tip: 'When ordering beer in Japan, hold the ー for a full beat, or the waiter will hear "building"!', sentenceCn: 'We drink cold beer in this building.' },
      { tag: '6. Uncle vs grandfather (long i)', ipa1: 'ojisan (uncle, 4 beats)', ipa2: 'ojiisan (grandfather, 5 beats)', tip: 'An い after an i-sound kana makes the "i" twice as long.', sentenceCn: 'My uncle and grandfather are both well.' },
      { tag: '7. Here vs high school (long o)', ipa1: 'koko (here, 2 beats)', ipa2: 'koukou (high school, 4 beats)', tip: 'After an o-sound kana, う is not read "u": it stretches the "o" for one more beat.', sentenceCn: 'This is my high school.' },
      { tag: '8. Slope vs writer (さか vs さっか)', ipa1: 'saka (slope, 2 beats)', ipa2: 'sakka (writer, 3 beats with a pause)', tip: 'さっか has a clear one-beat pause in the middle.', sentenceCn: 'A famous writer lives on that slope.' },
      { tag: '9. Voiceless vs voiced at the start (weather vs electricity)', ipa1: 'tenki (weather, voiceless t)', ipa2: 'denki (electricity; light, voiced d)', tip: 'Japanese "t" is lighter than English "t"; for "d" the vocal cords vibrate from the very start.', sentenceCn: "The weather is nice today, so I'll turn off the light." },
      { tag: '10. Small ょ vs big よ (hospital vs beauty salon)', ipa1: 'byouin (hospital, small ょ blends)', ipa2: 'biyouin (beauty salon, big よ is its own beat)', tip: 'Small ょ blends with び into "byo"; big よ is read separately: bi-yo-u-in. Don\'t walk into the wrong door!', sentenceCn: 'There is a beauty salon next to the hospital.' }
    ],
    legoWords: {
      verbs: glosses(['give', 'go', 'eat', 'buy', 'see; watch', 'send', 'understand', 'do', 'there is (things)', 'please give me…', 'help', 'drink']),
      nouns: glosses(['I; me', 'this', 'water', 'money', 'station', 'hotel', 'toilet', 'smartphone', 'documents; report', 'today', 'tomorrow', 'now']),
      modifiers: [
        ...glosses(['good', 'expensive; tall', 'cheap', 'delicious', "OK; it's fine", 'free (of charge)', 'very', 'where', 'how much']),
        { w: 'は (particle)', cn: 'topic marker ("as for…")' },
        { w: 'を (particle)', cn: 'object marker' },
        { w: 'に (particle)', cn: 'to / for (target)' }
      ]
    }
  },

  es: {
    subtitle: 'All 27 letters + special spellings + trilled r and stress contrasts + word families',
    alphabetTitle: '🗺️ The complete Spanish sound chart (top: hear the letter · bottom: hear an example word)',
    phoneticCategories: [
      {
        name: '① 5 constant vowels + diphthongs (half of Spanish pronunciation)',
        desc: 'Spanish vowels never change and never weaken like the English "uh". Tap the top line for the pure vowel, the bottom line for an example word:',
        items: items([
          ['Open "a" as in "father"', 'water', '/a/'],
          ['"e" as in "pet"', 'that', '/e/'],
          ['Always "ee" as in "see"', 'island', '/i/'],
          ['Rounded "o", no glide as in English "go"', 'hello', '/o/'],
          ['"oo" as in "food" (silent in que/gue)', 'one (1)', '/u/'],
          ['i glides quickly into a / e', 'I want', 'ya / ye'],
          ['i glides quickly into o / u', 'price', 'yo / yu'],
          ['u glides quickly into a / e', 'good', 'wa / we'],
          ['a / e glide into i', 'air', 'eye / ay'],
          ['a / e glide into u', 'car', 'ow / eh-oo']
        ])
      },
      {
        name: '② 12 special consonants and letter pairs (the heart of Spanish spelling)',
        desc: 'These 12 are the only places where Spanish differs from what an English reader expects. Learn them and you can read any Spanish word aloud:',
        items: [
          ...items([
          ['Called "hache"; always silent, like air (hotel → "otel")', 'hotel', 'hache (always silent!)'],
          ['Called "jota"; a throaty "h", like Scottish "loch"', 'Juan (a name)', 'jota (/x/, throaty h)'],
          ['Called "eñe"; like "ny" in "canyon"', 'tomorrow; morning', 'eñe (/ɲ/, "ny")'],
          ['Called "doble ele" or "elle"; not an l, sounds like the "y" in "yes"', 'she', 'doble ele (/ʝ/)'],
          ['Called "doble erre"; a rolled r, the tongue trills several times', 'dog', 'doble erre (rolled /r/)'],
          ]),
          { char: 'R r (single)', sub: 'erre (/ɾ/, one tap)', tip: 'Called "erre"; a single r in a word is one quick tap, like the tt in American "water"', sampleCn: 'but' },
          ...items([
          ['Before a / o / u: a hard "k" (ca, co, cu)', 'house; home', '/k/'],
          ['Before e / i: "th" in Spain, "s" in Latin America (ce, ci)', 'dinner', '/θ/ or /s/'],
          ['Before a / o / u: a hard "g" as in "go" (ga, go, gu)', 'cat', '/ɡ/'],
          ['Before e / i: the same throaty sound as J (ge, gi)', 'people', '/x/ (throaty h)'],
          ['The u is silent: just "ke" / "kee"', 'cheese'],
          ['The u is silent: "ge" / "gee" with a hard g', 'guide; guidebook']
          ])
        ]
      },
      {
        name: '③ Regular consonants (mostly as an English speaker expects)',
        desc: 'B and V sound exactly the same in Spanish, and P / T / K have no puff of air after them:',
        items: items([
          ['Letter names "be" and "uve"; they sound exactly alike', 'wine'],
          ['Called "che"; like "ch" in "chat"', 'boy; guy', 'che (/tʃ/)'],
          ['Called "de"; a soft "th" (as in "this") between vowels', 'where'],
          ['Called "efe"; like English "f"', 'photo'],
          ['Called "ele"; a clear "l", tongue on the ridge behind the teeth', 'ready'],
          ['Called "eme" and "ene"; like English m and n', 'hand'],
          ['Called "pe"; no puff of air, softer than English "p"', 'potato', 'pe (/p/, no puff)'],
          ['Called "ese"; a clear "s"', 'yes'],
          ['Called "te"; tongue on the teeth, no puff of air', 'all; everything', 'te (/t/, no puff)'],
          ['Called "zeta"; "th" in Spain, "s" in Latin America', 'shoe', 'zeta (/θ/ or /s/)']
        ])
      }
    ],
    soundClusters: [
      {
        title: '🎯 1. English to Spanish: -tion becomes -ción',
        rule: 'Change English -tion to Spanish -ción and stress the last syllable: hundreds of free words.',
        words: glosses(['station', 'room', 'information', 'reservation', 'situation'])
      },
      {
        title: '🎯 2. The silent H (treat it as air)',
        rule: 'Spanish H is always silent: just read the vowel after it.',
        words: glosses(['hello', 'hotel', 'today', 'hour; time', 'to do; to make'])
      },
      {
        title: '🎯 3. The throaty J and G (before e / i)',
        rule: 'The letter j and the pairs ge / gi all make a throaty "h", like Scottish "loch":',
        words: glosses(['boss', 'Thursday', 'work; job', 'people', 'manager'])
      },
      {
        title: '🎯 4. Ñ and double LL',
        rule: 'ñ sounds like "ny" in "canyon"; ll sounds like the "y" in "yes":',
        words: glosses(['tomorrow; morning', 'bathroom', 'Spanish', 'street', 'chicken'])
      },
      {
        title: '🎯 5. Silent U in QU / GU + e, i',
        rule: 'In que / qui the u is never pronounced: just "ke" / "kee":',
        words: glosses(['I want', 'cheese', 'here', 'package', 'guide; guidebook'])
      },
      {
        title: '🎯 6. The three verb endings: -ar / -er / -ir',
        rule: 'Every Spanish infinitive ends in one of these. The final r is a single quick tap:',
        words: glosses(['to buy', 'to speak', 'to eat', 'to drink', 'to live'])
      },
      {
        title: '🎯 7. Gender endings: -o (masculine) / -a (feminine)',
        rule: 'Read them in pairs and feel the last vowel switch:',
        words: glosses(['red', 'ready', 'expensive', 'cheap', 'good'])
      },
      {
        title: '🎯 8. English -ty becomes -dad',
        rule: 'English nouns ending in -ty (city, university) often become -dad in Spanish (feminine nouns):',
        words: glosses(['city', 'university', 'quality', 'opportunity', 'truth; true'])
      }
    ],
    rules: [
      { title: 'Read every word as it is written (5 fixed vowels)', desc: 'a / e / i / o / u always make exactly one sound. There is no weak "uh" like in English.' },
      { title: 'Silent H and throaty J', desc: 'h is always silent (Hola → "ola"); j is a throaty "h", like Scottish "loch" (Juan → "hwan").' },
      { title: 'Ñ and double LL', desc: 'ñ is "ny" as in "canyon" (mañana); ll is like the "y" in "yes" (ella → "e-ya").' },
      { title: 'See the gender from the ending', desc: 'Nouns ending in -o are almost always masculine (use el); nouns ending in -a are almost always feminine (use la).' }
    ],
    minimalPairs: [
      { tag: '1. Single tap r vs rolled rr', ipa1: '/ˈpe.ɾo/ (but: one quick tap)', ipa2: '/ˈpe.ro/ (dog: a rolled trill)', tip: 'A single r is like the quick "tt" in American "water"; rr needs air to make the tongue trill.', sentenceCn: 'The dog is big, but very good.' },
      { tag: '2. The written accent changes meaning and tense', ipa1: '/ˈa.βlo/ (I speak: stress at the start)', ipa2: '/a.ˈβlo/ (he spoke: stress at the end)', tip: 'Stress the syllable with the accent mark ´, or you change the person and the tense!', sentenceCn: 'I speak today because he spoke yesterday.' },
      { tag: '3. n vs ñ', ipa1: '/ˈu.na/ (a; one: plain n)', ipa2: '/ˈu.ɲa/ (fingernail: "ny")', tip: 'For ñ, press the middle of your tongue to the roof of your mouth, like "n" and "y" together.', sentenceCn: 'I have a broken fingernail.' },
      { tag: '4. Throaty j vs hard g', ipa1: '/ˈxe.fe/ (boss: throaty h)', ipa2: '/ˈɡa.to/ (cat: hard g)', tip: 'Spanish j and ge / gi come from deep in the throat.', sentenceCn: 'My boss has a white cat.' },
      { tag: '5. Masculine -o vs feminine -a', ipa1: '/ˈro.xo/ (red, masculine)', ipa2: '/ˈro.xa/ (red, feminine)', tip: 'Adjectives change their ending to -o or -a to match the noun.', sentenceCn: 'The car is red and the apple is red.' },
      { tag: '6. Expensive vs car (caro vs carro)', ipa1: '/ˈka.ɾo/ (expensive: one tap)', ipa2: '/ˈka.ro/ (car: rolled rr)', tip: 'When buying a car, keep caro (expensive) and carro (car) apart!', sentenceCn: 'This new car is very expensive.' },
      { tag: '7. Potato vs dad (stress)', ipa1: '/ˈpa.pa/ (potato: stress first)', ipa2: '/pa.ˈpa/ (dad: stress last)', tip: 'Forget to stress the last syllable and your dad (papá) becomes a potato (papa)!', sentenceCn: 'My dad wants to eat a potato.' },
      { tag: '8. Double ll vs single l', ipa1: '/ˈpo.ʝo/ (chicken: "po-yo")', ipa2: '/ˈpo.lo/ (polo shirt: "po-lo")', tip: 'When ordering chicken (pollo), say "y", not "l".', sentenceCn: 'We eat chicken in polo shirts.' },
      { tag: '9. p vs b', ipa1: '/ˈpe.so/ (peso; weight: p)', ipa2: '/ˈbe.so/ (kiss: b)', tip: 'Spanish p has no puff of air; it differs from b only by the vocal cords.', sentenceCn: 'I give you a kiss and a peso.' },
      { tag: '10. Monkey vs hair bow (mono vs moño)', ipa1: '/ˈmo.no/ (monkey; cute: n)', ipa2: '/ˈmo.ɲo/ (bun; bow: ñ)', tip: 'Practice n vs ñ once more: lift the middle of your tongue.', sentenceCn: 'The little monkey wears a red bow.' }
    ],
    legoWords: {
      verbs: glosses(['I give (dar)', 'I want', 'I need', 'I have', 'I go; I am going to', 'I can', 'I must', 'to buy', 'to eat', 'to send', 'to know', 'to help']),
      nouns: glosses(['money (m.)', 'water', 'ticket (m.)', 'hotel (m.)', 'bathroom (m.)', 'report (m.)', 'client (m.)', 'station (f.)', 'bill; check (f.)', 'help (f.)', 'today', 'tomorrow']),
      modifiers: glosses(['good', 'ready', 'expensive', 'cheap', 'free (of charge)', 'urgent', 'very', 'now', 'here', 'where?', 'because', 'but'])
    }
  }
};
