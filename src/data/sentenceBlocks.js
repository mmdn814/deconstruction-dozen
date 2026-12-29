// 12 金句的「色块」拆解：每个块是一个意群（短语），标明它在句子里的角色。
// 同一个角色在三种语言里用同一种颜色，切换语言时能直接看到语序怎么变。
//
// 块的格式：{ r: 角色, t: 原文, rd?: 读音（日语罗马字）, g: 母语释义, p?: 块末尾的助词,
//            ghost?: 省略掉的成分（虚线显示）, parts?: [[原文片段, 角色], ...]（一个词里合了几个成分） }
// 释义按学习者母语写：学日语 {zh,en,es}，学英语 {zh,ja,es}，学西语 {zh,en,ja}。
//
// 角色：topic 主题 · subj 主语 · verb 动词 · be 系动词 · obj 宾语 · recv 间接宾语（给谁）
//       comp 表语 · attr 定语（谁的） · aux 情态（能/想/必须/打算） · time 时间

export const BLOCK_ROLES = ['topic', 'subj', 'verb', 'be', 'obj', 'recv', 'comp', 'attr', 'aux', 'time'];

const J = (zh, en, es) => ({ zh, en, es });
const E = (zh, ja, es) => ({ zh, ja, es });
const S = (zh, en, ja) => ({ zh, en, ja });
const b = (r, t, g, extra = {}) => ({ r, t, g, ...extra });

// ---------- 日语 ----------
const jTopic = {
  watashi: b('topic', '私は', J('我（は = 主题）', 'I (は = topic)', 'yo (は = tema)'), { rd: 'watashi wa', p: 'は' }),
  ringo: b('topic', 'リンゴは', J('苹果（は = 主题）', 'the apple (は = topic)', 'la manzana (は = tema)'), { rd: 'ringo wa', p: 'は' }),
  sore: b('topic', 'それは', J('那个（は = 主题）', 'that (は = topic)', 'eso (は = tema)'), { rd: 'sore wa', p: 'は' })
};
const jObjSore = b('obj', 'それを', J('它（を = 对象）', 'it (を = object)', 'eso (を = objeto)'), { rd: 'sore o', p: 'を' });
const jRecv = (t, rd, zh, en, es) => b('recv', t, J(`${zh}（に = 给谁）`, `${en} (に = to whom)`, `${es} (に = a quién)`), { rd, p: 'に' });
const jDesu = b('be', 'です。', J('是（礼貌）', 'is (polite)', 'es (cortés)'), { rd: 'desu' });
const jDesuKa = b('be', 'ですか？', J('是……吗？（か = 疑问）', 'is it…? (か = question)', '¿es…? (か = pregunta)'), { rd: 'desu ka', p: 'か？' });
const jAgemasu = (en = 'give', es = 'doy') => b('verb', 'あげます。', J('给', en, es), { rd: 'agemasu' });

const ja = {
  1: [jTopic.ringo, b('comp', '赤い', J('红的', 'red', 'roja'), { rd: 'akai' }), jDesu],
  2: [jTopic.sore, b('attr', 'ジョンの', J('约翰的（の = 的）', "John's (の = 's)", 'de John (の = de)'), { rd: 'jon no', p: 'の' }), b('comp', 'リンゴ', J('苹果', 'apple', 'manzana'), { rd: 'ringo' }), jDesu],
  3: [
    jTopic.watashi,
    jRecv('ジョンに', 'jon ni', '给约翰', 'to John', 'a John'),
    b('obj', 'リンゴを', J('苹果（を = 对象）', 'the apple (を = object)', 'la manzana (を = objeto)'), { rd: 'ringo o', p: 'を' }),
    jAgemasu()
  ],
  4: [
    b('topic', '私たちは', J('我们（は = 主题）', 'we (は = topic)', 'nosotros (は = tema)'), { rd: 'watashitachi wa', p: 'は' }),
    jRecv('彼に', 'kare ni', '给他', 'to him', 'a él'),
    b('obj', 'リンゴを', J('苹果（を = 对象）', 'the apple (を = object)', 'la manzana (を = objeto)'), { rd: 'ringo o', p: 'を' }),
    jAgemasu('give', 'damos')
  ],
  5: [
    b('topic', '彼は', J('他（は = 主题）', 'he (は = topic)', 'él (は = tema)'), { rd: 'kare wa', p: 'は' }),
    jObjSore,
    jRecv('ジョンに', 'jon ni', '给约翰', 'to John', 'a John'),
    jAgemasu('gives', 'da')
  ],
  6: [
    b('topic', '彼女は', J('她（は = 主题）', 'she (は = topic)', 'ella (は = tema)'), { rd: 'kanojo wa', p: 'は' }),
    jObjSore,
    jRecv('彼に', 'kare ni', '给他', 'to him', 'a él'),
    jAgemasu('gives', 'da')
  ],
  7: [jTopic.sore, b('comp', 'リンゴ', J('苹果', 'an apple', 'una manzana'), { rd: 'ringo' }), jDesuKa],
  8: [jTopic.ringo, b('comp', '赤かった', J('红的（过去：かった）', 'red, in the past (かった = past)', 'roja, en pasado (かった = pasado)'), { rd: 'akakatta' }), jDesuKa],
  9: [
    jTopic.watashi,
    jObjSore,
    jRecv('彼に', 'kare ni', '给他', 'to him', 'a él'),
    b('verb', 'あげ', J('给', 'give', 'dar'), { rd: 'age' }),
    b('aux', 'なければなりません。', J('必须（字面：不……不行）', 'must (literally: not doing it is not OK)', 'tengo que (literal: no hacerlo no vale)'), { rd: 'nakereba narimasen' })
  ],
  10: [
    jTopic.watashi,
    jRecv('彼女に', 'kanojo ni', '给她', 'to her', 'a ella'),
    jObjSore,
    b('verb', 'あげ', J('给', 'give', 'dar'), { rd: 'age' }),
    b('aux', 'たいです。', J('想', 'want to', 'quiero'), { rd: 'tai desu' })
  ],
  11: [
    jTopic.watashi,
    b('time', '明日', J('明天', 'tomorrow', 'mañana'), { rd: 'ashita' }),
    jRecv('彼に', 'kare ni', '给他', 'to him', 'a él'),
    jObjSore,
    b('verb', 'あげる', J('给', 'give', 'dar'), { rd: 'ageru' }),
    b('aux', 'つもりです。', J('打算', 'plan to', 'pienso'), { rd: 'tsumori desu' })
  ],
  12: [
    jTopic.watashi,
    b('obj', 'そのリンゴを', J('那个苹果（を = 对象）', 'that apple (を = object)', 'esa manzana (を = objeto)'), { rd: 'sono ringo o', p: 'を' }),
    b('verb', '食べ', J('吃', 'eat', 'comer'), { rd: 'tabe' }),
    b('aux', 'られません。', J('不能', "can't", 'no puedo'), { rd: 'raremasen' })
  ]
};

// ---------- 英语 ----------
const eI = b('subj', 'I', E('我', '私は', 'yo'));
const eIt = b('obj', 'it', E('它', 'それを', 'lo / la'));
const eApple = b('obj', 'the apple.', E('这个苹果', 'そのりんごを', 'la manzana'));
const eToHim = b('recv', 'to him.', E('给他', '彼に', 'a él'));
const eGive = b('verb', 'give', E('给', 'あげる', 'dar'));
const eIs = b('be', 'is', E('是', 'です', 'es'));

const en = {
  1: [b('subj', 'The apple', E('这个苹果', 'そのりんごは', 'la manzana')), eIs, b('comp', 'red.', E('红的', '赤い', 'roja'))],
  2: [b('subj', 'It', E('它', 'それは', 'eso')), eIs, b('attr', "John's", E('约翰的', 'ジョンの', 'de John')), b('comp', 'apple.', E('苹果', 'りんご', 'manzana'))],
  3: [eI, b('verb', 'give', E('给', 'あげる', 'doy')), b('recv', 'John', E('约翰（给谁）', 'ジョンに', 'a John')), eApple],
  4: [b('subj', 'We', E('我们', '私たちは', 'nosotros')), b('verb', 'give', E('给', 'あげる', 'damos')), b('recv', 'him', E('他（给谁）', '彼に', 'a él')), eApple],
  5: [b('subj', 'He', E('他', '彼は', 'él')), b('verb', 'gives', E('给（他她它后面加 -s）', 'あげる（三人称単数の -s）', 'da (-s de 3.ª persona)')), eIt, b('recv', 'to John.', E('给约翰', 'ジョンに', 'a John'))],
  6: [b('subj', 'She', E('她', '彼女は', 'ella')), b('verb', 'gives', E('给（他她它后面加 -s）', 'あげる（三人称単数の -s）', 'da (-s de 3.ª persona)')), eIt, eToHim],
  7: [b('be', 'Is', E('是……吗？（放到最前面就是疑问）', 'ですか（文頭に出ると疑問）', '¿es…? (delante = pregunta)')), b('subj', 'the apple', E('这个苹果', 'そのりんごは', 'la manzana')), b('comp', 'red?', E('红的', '赤い', 'roja'))],
  8: [b('subj', 'The apples', E('这些苹果', 'そのりんご（複数）は', 'las manzanas')), b('be', 'are', E('是（复数用 are）', 'です（複数は are）', 'son')), b('comp', 'red.', E('红的', '赤い', 'rojas'))],
  9: [eI, b('aux', 'must', E('必须', '〜なければならない', 'debo')), eGive, eIt, eToHim],
  10: [eI, b('aux', 'want to', E('想', '〜たい', 'quiero')), eGive, eIt, b('recv', 'to her.', E('给她', '彼女に', 'a ella'))],
  11: [
    b('subj', "I'm", E("我（'m = am）", "私は（'m = am）", "yo ('m = am)"), { parts: [['I', 'subj'], ["'m", 'aux']] }),
    b('aux', 'going to', E('打算', '〜つもり', 'voy a')),
    eGive,
    eIt,
    b('recv', 'to him', E('给他', '彼に', 'a él')),
    b('time', 'tomorrow.', E('明天', '明日', 'mañana'))
  ],
  12: [eI, b('aux', "can't", E('不能', '〜られない', 'no puedo')), b('verb', 'eat', E('吃', '食べる', 'comer')), eApple]
};

// ---------- 西语 ----------
const ghost = (t, zh, en, ja) => b('subj', t, S(zh, en, ja), { ghost: true });
const sYo = (verb) => ghost('(yo)', `我（省略：${verb} 已经表示“我”）`, `I (left out: ${verb} already means "I")`, `私（省略：${verb} が「私が」を表す）`);
const sManzana = b('obj', 'la manzana.', S('这个苹果', 'the apple', 'そのりんごを'));
const sDarsela = (zh, en, ja, t = 'dársela') => b('verb', t, S(zh, en, ja), { parts: [['dár', 'verb'], ['se', 'recv'], ['la', 'obj']] });

const es = {
  1: [b('subj', 'La manzana', S('这个苹果', 'the apple', 'そのりんごは')), b('be', 'es', S('是', 'is', 'です')), b('comp', 'roja.', S('红的（阴性）', 'red (feminine)', '赤い（女性形）'))],
  2: [
    ghost('(eso)', '它（省略）', 'it (left out)', 'それは（省略）'),
    b('be', 'Es', S('是', 'is', 'です')),
    b('comp', 'la manzana', S('苹果', 'the apple', 'りんご')),
    b('attr', 'de Juan.', S('胡安的（放在后面）', "Juan's (comes after)", 'フアンの（後ろに来る）'))
  ],
  3: [
    sYo('doy'),
    b('recv', 'Le', S('给他（代词，先说一遍）', 'to him (pronoun, said first)', '彼に（代名詞を先に言う）')),
    b('verb', 'doy', S('我给', 'I give', 'あげる（私が）')),
    b('obj', 'la manzana', S('这个苹果', 'the apple', 'そのりんごを')),
    b('recv', 'a Juan.', S('给胡安', 'to Juan', 'フアンに'))
  ],
  4: [
    ghost('(nosotros)', '我们（省略：damos 已经表示“我们”）', 'we (left out: damos already means "we")', '私たちは（省略：damos が「私たちが」を表す）'),
    b('recv', 'Le', S('给他', 'to him', '彼に')),
    b('verb', 'damos', S('我们给', 'we give', 'あげる（私たちが）')),
    sManzana
  ],
  5: [
    ghost('(él)', '他（省略）', 'he (left out)', '彼は（省略）'),
    b('recv', 'Se', S('给他（le 在 la 前面变成 se）', 'to him (le becomes se before la)', '彼に（la の前で le → se）')),
    b('obj', 'la', S('它（阴性，指苹果）', 'it (feminine: the apple)', 'それを（女性形）')),
    b('verb', 'da', S('他给', 'he gives', 'あげる（彼が）')),
    b('recv', 'a Juan.', S('给胡安', 'to Juan', 'フアンに'))
  ],
  6: [
    b('subj', 'Ella', S('她', 'she', '彼女は')),
    b('recv', 'se', S('给他', 'to him', '彼に')),
    b('obj', 'la', S('它（阴性）', 'it (feminine)', 'それを（女性形）')),
    b('verb', 'da.', S('给', 'gives', 'あげる'))
  ],
  7: [b('be', '¿Es', S('是……吗？', 'is…?', 'ですか')), b('comp', 'roja', S('红的', 'red', '赤い')), b('subj', 'la manzana?', S('这个苹果（主语可以放最后）', 'the apple (the subject can go last)', 'そのりんごは（主語は最後でもいい）'))],
  8: [b('subj', 'Las manzanas', S('这些苹果', 'the apples', 'そのりんご（複数）は')), b('be', 'son', S('是（复数）', 'are', 'です（複数）')), b('comp', 'rojas.', S('红的（阴性复数）', 'red (feminine plural)', '赤い（女性・複数）'))],
  9: [sYo('debo'), b('aux', 'Debo', S('我必须', 'I must', '〜なければならない（私が）')), sDarsela('给他它（三合一：dar + se + la）', 'give it to him (one word: dar + se + la)', '彼にそれをあげる（一語：dar + se + la）', 'dársela.')],
  10: [
    sYo('quiero'),
    b('aux', 'Quiero', S('我想', 'I want to', '〜たい（私が）')),
    sDarsela('给她它（三合一）', 'give it to her (one word)', '彼女にそれをあげる（一語）'),
    b('recv', 'a ella.', S('给她（说清楚是谁）', 'to her (makes clear who)', '彼女に（誰かをはっきりさせる）'))
  ],
  11: [
    sYo('voy'),
    b('aux', 'Voy a', S('我打算', "I'm going to", '〜つもり（私が）')),
    sDarsela('给他它（三合一）', 'give it to him (one word)', '彼にそれをあげる（一語）'),
    b('time', 'mañana.', S('明天', 'tomorrow', '明日'))
  ],
  12: [sYo('puedo'), b('aux', 'No puedo', S('我不能', "I can't", '〜られない（私が）')), b('verb', 'comer', S('吃', 'eat', '食べる')), sManzana]
};

// ---------- 葡语（巴西）：释义写给中 / 英 / 日 / 西四种母语 ----------
const P = (zh, en, ja, es) => ({ zh, en, ja, es });
const pApple = b('obj', 'a maçã', P('这个苹果', 'the apple', 'そのりんごを', 'la manzana'));
const pDaLa = (zh, en, ja, es, t = 'dá-la') => b('verb', t, P(zh, en, ja, es), { parts: [['dá', 'verb'], ['-la', 'obj']] });
const pEu = b('subj', 'Eu', P('我', 'I', '私は', 'yo'));
const pRecv = (t, zh, en, ja, es) => b('recv', t, P(zh, en, ja, es));

const pt = {
  1: [b('subj', 'A maçã', P('这个苹果（阴性）', 'the apple (feminine)', 'そのりんごは（女性）', 'la manzana')), b('be', 'é', P('是', 'is', 'です', 'es')), b('comp', 'vermelha.', P('红的（阴性）', 'red (feminine)', '赤い（女性形）', 'roja'))],
  2: [
    b('subj', '(isso)', P('它（省略）', 'it (left out)', 'それは（省略）', '(eso, se omite)'), { ghost: true }),
    b('be', 'É', P('是', 'is', 'です', 'es')),
    b('comp', 'a maçã', P('苹果', 'the apple', 'りんご', 'la manzana')),
    b('attr', 'do João.', P('若昂的（de + o，放在后面）', "João's (de + o, comes after)", 'ジョアンの（de + o、後ろに来る）', 'de João (de + o = do)'))
  ],
  3: [pEu, b('verb', 'dou', P('给', 'give', 'あげる', 'doy')), pApple, pRecv('para o João.', '给若昂（para = 给）', 'to João (para = to)', 'ジョアンに（para ＝〜に）', 'a João (para = a)')],
  4: [b('subj', 'Nós', P('我们（可以省略：damos 已经表示“我们”）', 'we (can be dropped: damos already means "we")', '私たちは（省略できる：damos が「私たち」を表す）', 'nosotros (se puede omitir)')), b('verb', 'damos', P('给', 'give', 'あげる', 'damos')), pApple, pRecv('para ele.', '给他', 'to him', '彼に', 'a él (le)')],
  5: [b('subj', 'Ele', P('他', 'he', '彼は', 'él')), b('obj', 'a', P('它（阴性，指苹果，放在动词前）', 'it (feminine: the apple; before the verb)', 'それを（女性：りんご。動詞の前）', 'la (antes del verbo)')), b('verb', 'dá', P('给', 'gives', 'あげる', 'da')), pRecv('para o João.', '给若昂', 'to João', 'ジョアンに', 'a João')],
  6: [b('subj', 'Ela', P('她', 'she', '彼女は', 'ella')), b('obj', 'a', P('它（阴性）', 'it (feminine)', 'それを（女性）', 'la')), b('verb', 'dá', P('给', 'gives', 'あげる', 'da')), pRecv('para ele.', '给他', 'to him', '彼に', 'a él')],
  7: [b('subj', 'A maçã', P('这个苹果', 'the apple', 'そのりんごは', 'la manzana')), b('be', 'é', P('是', 'is', 'です', 'es')), b('comp', 'vermelha?', P('红的吗？（语序不变，句尾升调）', 'red? (same order, rising voice)', '赤いですか？（語順はそのまま、文末を上げる）', '¿roja? (mismo orden, entonación)'))],
  8: [b('subj', 'As maçãs', P('这些苹果', 'the apples', 'そのりんご（複数）は', 'las manzanas')), b('be', 'são', P('是（复数）', 'are', 'です（複数）', 'son')), b('comp', 'vermelhas.', P('红的（阴性复数）', 'red (feminine plural)', '赤い（女性・複数）', 'rojas'))],
  9: [pEu, b('aux', 'tenho que', P('必须（ter que）', 'have to (ter que)', '〜なければならない（ter que）', 'tengo que')), pDaLa('给它（dar + a → dá-la）', 'give it (dar + a → dá-la)', 'それをあげる（dar + a → dá-la）', 'darla (dar + a → dá-la)'), pRecv('a ele.', '给他', 'to him', '彼に', 'a él')],
  10: [pEu, b('aux', 'quero', P('想', 'want to', '〜たい', 'quiero')), pDaLa('给它', 'give it', 'それをあげる', 'darla'), pRecv('a ela.', '给她', 'to her', '彼女に', 'a ella')],
  11: [pEu, b('aux', 'vou', P('打算（ir + 原形）', "'m going to (ir + infinitive)", '〜つもり（ir + 原形）', 'voy a (¡sin «a»!)')), pDaLa('给它', 'give it', 'それをあげる', 'darla'), pRecv('a ele', '给他', 'to him', '彼に', 'a él'), b('time', 'amanhã.', P('明天', 'tomorrow', '明日', 'mañana'))],
  12: [pEu, b('aux', 'não posso', P('不能', "can't", '〜られない', 'no puedo')), b('verb', 'comer', P('吃', 'eat', '食べる', 'comer')), b('obj', 'a maçã.', P('这个苹果', 'the apple', 'そのりんごを', 'la manzana'))]
};

// ---------- 德语：释义写给中 / 英 / 日 / 西四种母语 ----------
const dIch = b('subj', 'Ich', P('我', 'I', '私は', 'yo'));
const dIhn = b('obj', 'ihn', P('它（阳性宾格，指苹果）', 'it (masculine accusative: the apple)', 'それを（男性・対格：りんご）', 'lo (masculino, acusativo)'));
const dGeben = b('verb', 'geben.', P('给（原形放在句末）', 'give (infinitive goes last)', 'あげる（不定形は文末）', 'dar (el infinitivo va al final)'));
const dApfel = b('obj', 'den Apfel.', P('这个苹果（宾格：der → den）', 'the apple (accusative: der → den)', 'そのりんごを（対格：der → den）', 'la manzana (acusativo: der → den)'));

const de = {
  1: [b('subj', 'Der Apfel', P('这个苹果（阳性 der）', 'the apple (masculine der)', 'そのりんごは（男性 der）', 'la manzana (masculino der)')), b('be', 'ist', P('是', 'is', 'です', 'es')), b('comp', 'rot.', P('红的（放在 ist 后面不加词尾）', 'red (no ending after ist)', '赤い（ist の後ろは語尾なし）', 'roja (sin terminación tras ist)'))],
  2: [b('subj', 'Das', P('那', 'that', 'それは', 'eso')), b('be', 'ist', P('是', 'is', 'です', 'es')), b('attr', 'Johanns', P('约翰的（-s，放在前面）', "Johann's (-s, comes first)", 'ヨハンの（-s、前に置く）', 'de Johann (-s, va delante)')), b('comp', 'Apfel.', P('苹果', 'apple', 'りんご', 'manzana'))],
  3: [dIch, b('verb', 'gebe', P('给（第二位）', 'give (second place)', 'あげる（2 番目）', 'doy (segunda posición)')), b('recv', 'Johann', P('给约翰（与格：给谁）', 'to Johann (dative: to whom)', 'ヨハンに（与格：だれに）', 'a Johann (dativo)')), dApfel],
  4: [b('subj', 'Wir', P('我们', 'we', '私たちは', 'nosotros')), b('verb', 'geben', P('给', 'give', 'あげる', 'damos')), b('recv', 'ihm', P('给他（与格）', 'to him (dative)', '彼に（与格）', 'le (dativo)')), dApfel],
  5: [b('subj', 'Er', P('他', 'he', '彼は', 'él')), b('verb', 'gibt', P('给（er 用 gibt）', 'gives (gibt with er)', 'あげる（er なら gibt）', 'da (con er: gibt)')), dIhn, b('recv', 'Johann.', P('给约翰', 'to Johann', 'ヨハンに', 'a Johann'))],
  6: [b('subj', 'Sie', P('她', 'she', '彼女は', 'ella')), b('verb', 'gibt', P('给', 'gives', 'あげる', 'da')), dIhn, b('recv', 'ihm.', P('给他（两个代词：宾格在前）', 'to him (two pronouns: accusative first)', '彼に（代名詞 2 つ：対格が先）', 'a él (dos pronombres: primero el acusativo)'))],
  7: [b('be', 'Ist', P('是……吗？（动词放句首）', 'is…? (verb goes first)', '〜ですか？（動詞が文頭）', '¿es…? (el verbo va primero)')), b('subj', 'der Apfel', P('这个苹果', 'the apple', 'そのりんごは', 'la manzana')), b('comp', 'rot?', P('红的', 'red', '赤い', 'roja'))],
  8: [b('subj', 'Die Äpfel', P('这些苹果（复数一律用 die）', 'the apples (plural always die)', 'そのりんご（複数は必ず die）', 'las manzanas (el plural siempre es die)')), b('be', 'sind', P('是（复数）', 'are', 'です（複数）', 'son')), b('comp', 'rot.', P('红的', 'red', '赤い', 'rojas'))],
  9: [dIch, b('aux', 'muss', P('必须（第二位）', 'must (second place)', '〜なければならない（2 番目）', 'debo (segunda posición)')), dIhn, b('recv', 'ihm', P('给他', 'to him', '彼に', 'a él')), dGeben],
  10: [dIch, b('aux', 'will', P('想要（不是“将要”！）', 'want to (not "will"!)', '〜たい（「〜だろう」ではない）', 'quiero (¡no es futuro!)')), dIhn, b('recv', 'ihr', P('给她', 'to her', '彼女に', 'a ella')), dGeben],
  11: [dIch, b('aux', 'werde', P('将要（werden + 原形）', 'will (werden + infinitive)', '〜するつもり（werden + 不定形）', 'voy a (werden + infinitivo)')), dIhn, b('recv', 'ihm', P('给他', 'to him', '彼に', 'a él')), b('time', 'morgen', P('明天（放在中间）', 'tomorrow (goes in the middle)', '明日（真ん中に置く）', 'mañana (va en medio)')), dGeben],
  12: [dIch, b('aux', 'kann', P('能', 'can', '〜できる', 'puedo')), b('obj', 'den Apfel', P('这个苹果', 'the apple', 'そのりんごを', 'la manzana')), b('aux', 'nicht', P('不（放在后面、原形前）', 'not (late, before the infinitive)', '〜ない（後ろ、不定形の前）', 'no (al final, antes del infinitivo)')), b('verb', 'essen.', P('吃（原形放最后）', 'eat (infinitive last)', '食べる（不定形は最後）', 'comer (infinitivo al final)'))]
};

export const SENTENCE_BLOCKS = { ja, en, es, pt, de };
export const blocksFor = (lang, id) => SENTENCE_BLOCKS[lang]?.[id] || null;
