// ⌨️ 输入法打字练习的题库（日语）。一级一级来：单词 → 特殊音 → 助词 → 寒暄 → 汉字转换 → 整句。
// 每一项：t 写法（可以带振假名标记 〔漢字|かな〕），r 要打出的读音，g 意思（按母语），
// cands 汉字转换的候选（第一个是正确的，显示时会打乱）。
const L = (zh, en, es) => ({ zh, en, es });

export const TYPING_LEVELS = [
  {
    id: 'basic',
    name: L('清音单词', 'Basic words', 'Palabras básicas'),
    tip: L(
      '每个假名打它的罗马字：か = ka，し 打 shi 或 si，つ 打 tsu 或 tu，ふ 打 fu 或 hu。打出来的假名对了会变绿。',
      'Type each kana as its romaji: か = ka, し = shi or si, つ = tsu or tu, ふ = fu or hu. Correct kana turn green.',
      'Teclea cada kana con su rōmaji: か = ka, し = shi o si, つ = tsu o tu, ふ = fu o hu. Los kana correctos se ponen verdes.'
    ),
    items: [
      { t: 'あい', g: L('爱', 'love', 'amor') },
      { t: 'いえ', g: L('家', 'house', 'casa') },
      { t: 'あき', g: L('秋天', 'autumn', 'otoño') },
      { t: 'えき', g: L('车站', 'station', 'estación') },
      { t: 'かさ', g: L('伞', 'umbrella', 'paraguas') },
      { t: 'すし', g: L('寿司', 'sushi', 'sushi') },
      { t: 'くち', g: L('嘴', 'mouth', 'boca') },
      { t: 'なつ', g: L('夏天', 'summer', 'verano') },
      { t: 'ねこ', g: L('猫', 'cat', 'gato') },
      { t: 'はな', g: L('花', 'flower', 'flor') },
      { t: 'ひと', g: L('人', 'person', 'persona') },
      { t: 'ふね', g: L('船', 'boat', 'barco') },
      { t: 'みみ', g: L('耳朵', 'ear', 'oreja') },
      { t: 'やま', g: L('山', 'mountain', 'montaña') },
      { t: 'ゆき', g: L('雪', 'snow', 'nieve') },
      { t: 'さかな', g: L('鱼', 'fish', 'pez') }
    ]
  },
  {
    id: 'special',
    name: L('浊音 · 拗音 · っ ん ー', 'Voiced, combined, っ ん ー', 'Sonoros, combinados, っ ん ー'),
    tip: L(
      'が = ga，ぱ = pa；拗音打三个字母：きょ = kyo，しゃ = sha，ちゃ = cha；小っ 把后面的辅音打两遍：きって = kitte；ん 打 nn；长音 ー 按减号键「-」。',
      'が = ga, ぱ = pa; combined sounds take three letters: きょ = kyo, しゃ = sha, ちゃ = cha; for a small っ, double the next consonant: きって = kitte; type ん as nn; the long mark ー is the minus key「-」.',
      'が = ga, ぱ = pa; los combinados llevan tres letras: きょ = kyo, しゃ = sha, ちゃ = cha; para la っ pequeña duplica la consonante: きって = kitte; ん se teclea nn; la raya ー es la tecla de guion «-».'
    ),
    items: [
      { t: 'かぞく', g: L('家人', 'family', 'familia') },
      { t: 'がっこう', g: L('学校', 'school', 'escuela') },
      { t: 'きって', g: L('邮票', 'stamp', 'sello') },
      { t: 'ちょっと', g: L('一点儿', 'a little', 'un poco') },
      { t: 'きょう', g: L('今天', 'today', 'hoy') },
      { t: 'しゃしん', g: L('照片', 'photo', 'foto') },
      { t: 'でんしゃ', g: L('电车', 'train', 'tren') },
      { t: 'ぎゅうにゅう', g: L('牛奶', 'milk', 'leche') },
      { t: 'みかん', g: L('橘子', 'mandarin orange', 'mandarina') },
      { t: 'コーヒー', g: L('咖啡', 'coffee', 'café') },
      { t: 'ケーキ', g: L('蛋糕', 'cake', 'pastel') },
      { t: 'ラーメン', g: L('拉面', 'ramen', 'ramen') }
    ]
  },
  {
    id: 'particles',
    name: L('助词的打法', 'Typing particles', 'Teclear partículas'),
    tip: L(
      '助词按写法打，不按读音：は 读 wa 但打 ha，を 读 o 但打 wo，へ 读 e 但打 he。',
      'Particles are typed as written, not as pronounced: は sounds wa but is typed ha, を sounds o but is typed wo, へ sounds e but is typed he.',
      'Las partículas se teclean como se escriben, no como suenan: は suena wa pero se teclea ha, を suena o pero se teclea wo, へ suena e pero se teclea he.'
    ),
    items: [
      { t: 'わたしは', g: L('我（主题）', 'I (topic)', 'yo (tema)') },
      { t: 'これは', g: L('这个（主题）', 'this (topic)', 'esto (tema)') },
      { t: 'ほんを', g: L('书（宾语）', 'the book (object)', 'el libro (objeto)') },
      { t: 'みずをのみます', g: L('喝水', 'I drink water', 'bebo agua') },
      { t: 'がっこうへいきます', g: L('去学校', 'I go to school', 'voy a la escuela') },
      { t: 'えきへいきます', g: L('去车站', 'I go to the station', 'voy a la estación') }
    ]
  },
  {
    id: 'greetings',
    name: L('寒暄短语', 'Greetings', 'Saludos'),
    tip: L(
      'こんにちは、こんばんは 最后的 は 也是助词，打 ha。注意：真实的输入法里 nn 会直接变成 ん，所以 こんにちは 要打 konnnichiha（三个 n），只打两个 n 会变成「こんいちは」。',
      'The final は in こんにちは and こんばんは is a particle too, so type ha. Watch out: in a real IME nn turns straight into ん, so こんにちは is typed konnnichiha (three n\'s); with two n\'s you get こんいちは.',
      'La は final de こんにちは y こんばんは también es partícula: teclea ha. Ojo: en un teclado japonés real nn se convierte enseguida en ん, así que こんにちは se teclea konnnichiha (tres n); con dos n sale こんいちは.'
    ),
    items: [
      { t: 'ありがとう', g: L('谢谢', 'thank you', 'gracias') },
      { t: 'こんにちは', g: L('你好（白天）', 'hello', 'hola') },
      { t: 'こんばんは', g: L('晚上好', 'good evening', 'buenas noches') },
      { t: 'おはようございます', g: L('早上好', 'good morning', 'buenos días') },
      { t: 'すみません', g: L('不好意思 / 对不起', 'excuse me / sorry', 'perdone') },
      { t: 'はじめまして', g: L('初次见面', 'nice to meet you', 'encantado') },
      { t: 'さようなら', g: L('再见', 'goodbye', 'adiós') },
      { t: 'いただきます', g: L('我开动了（饭前）', 'let\'s eat (before a meal)', 'que aproveche (antes de comer)') },
      { t: 'おやすみなさい', g: L('晚安', 'good night', 'buenas noches (al dormir)') }
    ]
  },
  {
    id: 'kanji',
    name: L('汉字转换', 'Kanji conversion', 'Conversión a kanji'),
    tip: L(
      '先打读音，再按空格（或点「转换」）出候选，从里面选意思对的汉字。同一个读音常常有好几个汉字，要看意思选。',
      'Type the reading, then press space (or tap Convert) to see candidates and pick the kanji with the right meaning. One reading often has several kanji, so choose by meaning.',
      'Teclea la lectura, pulsa espacio (o «Convertir») para ver candidatos y elige el kanji con el significado correcto. Una lectura suele tener varios kanji: elige por el significado.'
    ),
    items: [
      { t: '〔私|わたし〕', g: L('我', 'I', 'yo'), cands: ['私', '渡し', 'わたし'] },
      { t: '〔学生|がくせい〕', g: L('学生', 'student', 'estudiante'), cands: ['学生', '学制', 'がくせい'] },
      { t: '〔先生|せんせい〕', g: L('老师', 'teacher', 'profesor'), cands: ['先生', '宣誓', '先制'] },
      { t: '〔日本|にほん〕', g: L('日本', 'Japan', 'Japón'), cands: ['日本', '二本', 'にほん'] },
      { t: '〔本|ほん〕', g: L('书', 'book', 'libro'), cands: ['本', '翻', 'ほん'] },
      { t: '〔今日|きょう〕', g: L('今天', 'today', 'hoy'), cands: ['今日', '京', '強'] },
      { t: '〔天気|てんき〕', g: L('天气', 'weather', 'tiempo (clima)'), cands: ['天気', '転機', '天機'] },
      { t: '〔時計|とけい〕', g: L('表', 'watch', 'reloj'), cands: ['時計', '徒刑', 'とけい'] },
      { t: '〔車|くるま〕', g: L('车', 'car', 'coche'), cands: ['車', 'くるま', 'クルマ'] }
    ]
  },
  {
    id: 'sentences',
    name: L('整句', 'Whole sentences', 'Frases completas'),
    tip: L(
      '整句一口气打完，标点也要打：「。」按句号键「.」，「？」按问号键「?」，「、」按逗号键「,」。打完按空格转换成汉字。',
      'Type the whole sentence, punctuation too: 。 is the full-stop key「.」, ？ is「?」and 、 is「,」. Then press space to convert to kanji.',
      'Teclea la frase entera, con la puntuación: 。 es la tecla del punto «.», ？ es «?» y 、 es «,». Luego pulsa espacio para convertir a kanji.'
    ),
    items: [
      { t: '〔私|わたし〕は〔学生|がくせい〕です。', g: L('我是学生。', 'I am a student.', 'Soy estudiante.') },
      { t: 'これは〔私|わたし〕の〔本|ほん〕です。', g: L('这是我的书。', 'This is my book.', 'Esto es mi libro.') },
      { t: 'あなたは〔先生|せんせい〕ですか？', g: L('你是老师吗？', 'Are you a teacher?', '¿Eres profesor?') },
      { t: '〔天気|てんき〕は〔寒|さむ〕かったです。', g: L('天气很冷。', 'The weather was cold.', 'Hacía frío.') },
      { t: 'はじめまして、どうぞよろしく。', g: L('初次见面，请多关照。', 'Nice to meet you.', 'Encantado de conocerte.') },
      { t: '〔私|わたし〕は〔中国人|ちゅうごくじん〕で、〔学生|がくせい〕です。', g: L('我是中国人，是学生。', 'I am Chinese and a student.', 'Soy chino y estudiante.') }
    ]
  }
];

/** 读音：把振假名标记换成读音 */
export const readingOf = (t) => String(t).replace(/〔[^|〕]+\|([^〕]+)〕/g, '$1');
/** 写法：去掉振假名标记 */
export const writtenOf = (t) => String(t).replace(/〔([^|〕]+)\|[^〕]+〕/g, '$1');
