// 色块悬停讲解：每种角色是做什么的，以及日语助词的说明。按学习者母语写 { zh, en, ja, es }。

export const ROLE_NOTES = {
  topic: {
    zh: '主题：这句话要说的是谁或什么。日语用 は 把它标出来，放在句子开头。',
    en: 'Topic: who or what the sentence is about. Japanese marks it with は and puts it first.',
    ja: '主題：この文が何について話しているか。日本語では は で示し、文の初めに置きます。',
    es: 'Tema: de quién o de qué habla la frase. El japonés lo marca con は y lo pone al principio.'
  },
  subj: {
    zh: '主语：做动作的人，或者被描述的东西。',
    en: 'Subject: the one who does the action, or the thing being described.',
    ja: '主語：動作をする人、または説明されるもの。',
    es: 'Sujeto: quien hace la acción, o la cosa que se describe.'
  },
  verb: {
    zh: '动词：表示动作，比如给、吃、去、读。',
    en: 'Verb: the action, such as give, eat, go or read.',
    ja: '動詞：動作を表します（あげる、食べる、行く、読む など）。',
    es: 'Verbo: la acción, como dar, comer, ir o leer.'
  },
  be: {
    zh: '系动词：意思是“是”，把主语和后面的说明连起来。',
    en: 'Linking verb: means "is"; it links the subject to what is said about it.',
    ja: '繋辞：「〜だ／です」の意味で、主語とその説明をつなぎます。',
    es: 'Verbo copulativo: significa «es»; une el sujeto con lo que se dice de él.'
  },
  obj: {
    zh: '宾语：动作作用的对象，比如给“什么”、吃“什么”。',
    en: 'Object: what the action is done to, such as what you give or eat.',
    ja: '目的語：動作の対象（何をあげるか、何を食べるか）。',
    es: 'Objeto directo: lo que recibe la acción, como qué das o qué comes.'
  },
  recv: {
    zh: '间接宾语：东西给了谁，或者动作是对着谁做的。',
    en: 'Indirect object: who receives something, or who the action is aimed at.',
    ja: '間接目的語：だれに渡すか、だれに向けた動作か。',
    es: 'Objeto indirecto: quién recibe algo, o a quién va dirigida la acción.'
  },
  comp: {
    zh: '表语：说明主语是什么或者怎么样，和“是”一起用。',
    en: 'Complement: says what the subject is or what it is like; it goes with "is".',
    ja: '補語：主語が何か、どんなようすかを説明します。「です／だ」と一緒に使います。',
    es: 'Atributo: dice qué es el sujeto o cómo es; va con «ser».'
  },
  attr: {
    zh: '定语：修饰名词，说明“谁的、哪个、什么样的”。',
    en: 'Modifier: describes a noun: whose, which one or what kind.',
    ja: '修飾語：名詞を詳しくします（だれの、どの、どんな）。',
    es: 'Complemento del nombre: describe un sustantivo: de quién, cuál o de qué tipo.'
  },
  aux: {
    zh: '情态：给动词加上“能、想、必须、打算”这类意思。',
    en: 'Mood: adds meanings like can, want to, must or plan to to the verb.',
    ja: '助動詞：動詞に「できる・したい・しなければならない・つもり」などの意味を加えます。',
    es: 'Modal: añade al verbo ideas como poder, querer, deber o pensar hacer.'
  },
  time: {
    zh: '时间：动作什么时候发生。',
    en: 'Time: when the action happens.',
    ja: '時間：動作がいつ起こるか。',
    es: 'Tiempo: cuándo ocurre la acción.'
  },
  place: {
    zh: '地点：动作在哪里发生。',
    en: 'Place: where the action happens.',
    ja: '場所：動作がどこで起こるか。',
    es: 'Lugar: dónde ocurre la acción.'
  },
  adv: {
    zh: '状语：说明动作怎么做，或者到什么程度（很快、笑着、非常）。',
    en: 'Adverb: how the action is done, or how much (quickly, with a smile, very).',
    ja: '副詞：動作のしかたや程度（すぐ、笑顔で、とても）。',
    es: 'Adverbio: cómo se hace la acción o en qué grado (rápido, con una sonrisa, muy).'
  },
  clause: {
    zh: '从句：一个小句子，交代原因、条件或者时间（因为……、如果……、……之前）。',
    en: 'Clause: a small sentence inside the sentence that gives a reason, condition or time (because…, if…, before…).',
    ja: '節：文の中の小さな文で、理由・条件・時を表します（〜ので、〜なら、〜前に）。',
    es: 'Oración subordinada: una frase dentro de la frase que da una causa, una condición o un momento (porque…, si…, antes de…).'
  }
};

// 日语助词（学日语的人才会看到，所以不写 ja）
export const PARTICLE_NOTES = {
  は: { zh: 'は 当助词读 wa：标出主题（这句话在说谁 / 什么）。', en: 'は is read "wa" as a particle: it marks the topic.', es: 'は se lee «wa» como partícula: marca el tema.' },
  が: { zh: 'が（ga）：标出主语，常用在小句子里，或者强调“是谁”。', en: 'が (ga) marks the subject, often inside a smaller clause or to stress "who".', es: 'が (ga) marca el sujeto, a menudo dentro de una oración pequeña o para destacar «quién».' },
  を: { zh: 'を 当助词读 o：标出宾语（动作的对象）。', en: 'を is read "o": it marks the object of the action.', es: 'を se lee «o»: marca el objeto de la acción.' },
  に: { zh: 'に（ni）：给谁、到哪里、在什么时间。', en: 'に (ni): to whom, to where, or at what time.', es: 'に (ni): a quién, a dónde o a qué hora.' },
  で: { zh: 'で（de）：动作发生的地点，或者用什么方式。', en: 'で (de): where the action happens, or by what means.', es: 'で (de): dónde ocurre la acción o con qué medio.' },
  の: { zh: 'の（no）：相当于“的”，把两个名词连起来。', en: "の (no): like 's / of; it joins two nouns.", es: 'の (no): como «de»; une dos sustantivos.' },
  と: { zh: 'と（to）：和……一起；也用来引出想的、说的内容。', en: 'と (to): "with / and"; it also introduces what you think or say.', es: 'と (to): «con / y»; también introduce lo que piensas o dices.' },
  か: { zh: 'か（ka）：放在句尾表示疑问，相当于“吗”。', en: 'か (ka) at the end turns the sentence into a question.', es: 'か (ka) al final convierte la frase en pregunta.' },
  なので: { zh: 'なので（na node）：因为……，所以。', en: 'なので (na node): because…, so.', es: 'なので (na node): como… / porque…' },
  ので: { zh: 'ので（node）：因为……，所以。', en: 'ので (node): because…, so.', es: 'ので (node): como… / porque…' },
  ばかりなので: { zh: 'ばかり（bakari）= 刚刚；なので = 因为。合起来：因为刚刚……', en: 'ばかり (bakari) = just now; なので = because. Together: because I just…', es: 'ばかり (bakari) = acabar de; なので = porque. Juntos: porque acabo de…' },
  なら: { zh: 'なら（nara）：如果……的话。', en: 'なら (nara): if…', es: 'なら (nara): si…' },
  ように: { zh: 'ように（you ni）：为了让……能够……', en: 'ように (you ni): so that…', es: 'ように (you ni): para que…' }
};
export const particleKey = (p) => String(p || '').replace(/[？?、。]/g, '');
