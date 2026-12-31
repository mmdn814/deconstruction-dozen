// 英语音标拆音素、西班牙语拆音节，用来在词卡上展示「拼读过程」。

// ---------- 英语：把音标拆成一个一个音素 ----------
const IPA_UNITS = ['tʃ', 'dʒ', 'eɪ', 'aɪ', 'ɔɪ', 'aʊ', 'oʊ', 'ɜːr', 'ər', 'iː', 'uː', 'ɑː', 'ɔː', 'ɜː'];
const IPA_VOWEL = /^[aeiouæɑɒɔəɛɜɪʊʌ]/;

/** @returns {{ k: string, hot?: boolean, gap?: boolean }[]} hot 表示重读音节的元音 */
export const splitIpa = (ipa) => {
  const s = String(ipa || '').split(',')[0].replace(/[/[\]()]/g, '').trim();
  if (!s) return [];
  const out = [];
  let stress = false;
  for (let i = 0; i < s.length; ) {
    const c = s[i];
    if (c === 'ˈ') {
      stress = true;
      i += 1;
    } else if (c === 'ˌ' || c === '.' || c === '-') {
      i += 1;
    } else if (c === ' ') {
      out.push({ k: '', gap: true });
      i += 1;
    } else {
      const unit = IPA_UNITS.find((u) => s.startsWith(u, i)) || c;
      const isVowel = IPA_VOWEL.test(unit);
      out.push({ k: unit, hot: isVowel && stress });
      if (isVowel) stress = false;
      i += unit.length;
    }
  }
  return out;
};

// ---------- 英语：把音标拆成音节（拼读时一个音节一个音节地读）----------
// 元音（含双元音）是音节核；两个元音之间的辅音尽量给后一个音节（英语允许的辅音组合才一起给）
const EN_ONSETS = new Set(['pl', 'pr', 'bl', 'br', 'tr', 'dr', 'kl', 'kr', 'gl', 'gr', 'ɡl', 'ɡr', 'fl', 'fr', 'θr', 'ʃr', 'sp', 'st', 'sk', 'sm', 'sn', 'sl', 'sw', 'tw', 'kw', 'dw', 'pj', 'bj', 'kj', 'fj', 'mj', 'nj', 'hj', 'vj', 'spr', 'str', 'skr', 'spl', 'skw']);
const enUnits = (ipa) => {
  const s = String(ipa || '').split(',')[0].replace(/[/[\]()]/g, '').trim();
  const out = [];
  let stress = false;
  let brk = false; // 音标里写了「.」：前后一定分开
  for (let i = 0; i < s.length; ) {
    const c = s[i];
    if (c === 'ˈ' || c === 'ˌ') {
      stress = stress || c === 'ˈ';
      brk = true;
      i += 1;
    } else if (c === '.' || c === '-') {
      brk = true;
      i += 1;
    } else if (c === ' ') {
      out.push({ gap: true });
      brk = false;
      i += 1;
    } else if (c === 'ː' || c === 'ʳ') {
      if (out.length) out[out.length - 1].t += c;
      i += 1;
    } else {
      const unit = IPA_UNITS.find((u) => s.startsWith(u, i)) || c;
      out.push({ t: unit, v: IPA_VOWEL.test(unit), stress, brk });
      stress = false;
      brk = false;
      i += unit.length;
    }
  }
  return out;
};
/** @returns {{ k: string, hot?: boolean, gap?: boolean }[]} 英语单词按音节拆开（显示音标），多个词之间用 gap 隔开 */
export const splitEnSyllables = (ipa) => {
  const units = enUnits(ipa);
  const words = [[]];
  units.forEach((u) => (u.gap ? words.push([]) : words[words.length - 1].push(u)));
  const out = [];
  words.forEach((w, wi) => {
    if (!w.length) return;
    if (wi > 0 && out.length) out.push({ k: '', gap: true });
    // 1) 找音节核：相邻的元音算一个核，除非中间写了分隔号
    const nuclei = [];
    w.forEach((u, i) => {
      if (!u.v) return;
      const prev = nuclei[nuclei.length - 1];
      if (prev && prev.end === i - 1 && !u.brk) prev.end = i;
      else nuclei.push({ start: i, end: i });
    });
    if (!nuclei.length) {
      out.push({ k: w.map((u) => u.t).join('') });
      return;
    }
    // 2) 两个核之间的辅音：有分隔号就按分隔号，否则尽量多给后一个音节
    const cuts = [0];
    for (let n = 1; n < nuclei.length; n += 1) {
      const a = nuclei[n - 1].end + 1;
      const b = nuclei[n].start;
      let cut = b;
      const marked = w.slice(a, b + 1).findIndex((u) => u.brk);
      if (marked >= 0) cut = a + marked;
      else if (b - a >= 2) {
        const cs = w.slice(a, b).map((u) => u.t);
        let keep = 1; // 留给后一个音节的辅音个数
        for (let k = Math.min(3, cs.length); k >= 2; k -= 1) if (EN_ONSETS.has(cs.slice(-k).join(''))) { keep = k; break; }
        cut = b - keep;
      } else if (b - a === 1) cut = a;
      cuts.push(cut);
    }
    cuts.push(w.length);
    for (let n = 0; n < nuclei.length; n += 1) {
      const seg = w.slice(cuts[n], cuts[n + 1]);
      out.push({ k: seg.map((u) => u.t).join(''), hot: seg.some((u) => u.stress) && nuclei.length > 1 });
    }
  });
  return out;
};

// ---------- 西班牙语：按规则拆音节并找出重音 ----------
const ES_STRONG = 'aeoáéóíú';
const ES_VOWELS = 'aeiouáéíóúü';
const ES_ACCENTED = 'áéíóú';
const ES_CLUSTERS = ['bl', 'br', 'cl', 'cr', 'dr', 'fl', 'fr', 'gl', 'gr', 'pl', 'pr', 'tr'];

// 葡语（巴西）：多了鼻元音 ã õ 和 â ê ô à；nh / lh / ss 是一个音；ão、ãe、õe 是双元音
const PT = {
  vowels: 'aeiouáéíóúâêôãõàü',
  strong: 'aeoáéóíúâêôãõà',
  accented: 'áéíóúâêôãõ',
  digraphs: ['ch', 'lh', 'nh', 'rr', 'ss']
};
const ES = { vowels: ES_VOWELS, strong: ES_STRONG, accented: ES_ACCENTED, digraphs: ['ch', 'll', 'rr'] };

const esUnits = (word, L = ES) => {
  const w = word.toLowerCase();
  const units = [];
  for (let i = 0; i < w.length; i += 1) {
    const two = w.slice(i, i + 2);
    const next = w[i + 2] || '';
    if (L === PT && 'ãõ'.includes(w[i - 1] || '') && 'eo'.includes(w[i])) {
      units.push({ t: word[i], v: true, weak: true }); // ão / ãe / õe 的后半是弱元音
    } else if (L.digraphs.includes(two)) {
      units.push({ t: word.slice(i, i + 2), v: false });
      i += 1;
    } else if (two === 'qu' || (two === 'gu' && 'eiéí'.includes(next))) {
      // qu / gu 里的 u 不发音，算作辅音的一部分
      units.push({ t: word.slice(i, i + 2), v: false });
      i += 1;
    } else if (L === ES && w[i] === 'y' && (i === w.length - 1 || !ES_VOWELS.includes(w[i + 1]))) {
      units.push({ t: word[i], v: true, weak: true }); // 词尾的 y 读作 i
    } else {
      units.push({ t: word[i], v: L.vowels.includes(w[i]), weak: 'iuü'.includes(w[i]) });
    }
  }
  return units;
};

const syllabify = (word, L) => {
  const units = esUnits(word, L);
  // 1) 把元音归成一个个音节核：两个强元音之间断开，其余连成双元音
  const groups = []; // { c: 辅音[], v: 元音[] }
  let pendingC = [];
  units.forEach((u) => {
    if (!u.v) {
      pendingC.push(u.t);
      return;
    }
    const last = groups[groups.length - 1];
    const lastV = last && pendingC.length === 0 ? last.vu[last.vu.length - 1] : null;
    const bothStrong = lastV && !lastV.weak && !u.weak;
    if (lastV && !bothStrong) {
      last.vu.push(u);
    } else {
      groups.push({ c: pendingC, vu: [u] });
      pendingC = [];
    }
  });
  if (!groups.length) return { syllables: [word], stress: 0 };
  const tail = pendingC;

  // 2) 把元音之间的辅音分给前后两个音节
  const syl = groups.map((g) => ({ head: [], nucleus: g.vu.map((x) => x.t).join(''), coda: [] }));
  syl[0].head = groups[0].c;
  for (let i = 1; i < groups.length; i += 1) {
    const cs = groups[i].c;
    const lastTwo = cs.slice(-2).join('').toLowerCase();
    let keep; // 留给前一个音节的辅音个数
    if (cs.length <= 1) keep = 0;
    else if (cs.length === 2) keep = ES_CLUSTERS.includes(lastTwo) ? 0 : 1;
    else keep = ES_CLUSTERS.includes(lastTwo) ? cs.length - 2 : cs.length - 1;
    syl[i - 1].coda = cs.slice(0, keep);
    syl[i].head = cs.slice(keep);
  }
  syl[syl.length - 1].coda = [...syl[syl.length - 1].coda, ...tail];
  const syllables = syl.map((x) => x.head.join('') + x.nucleus + x.coda.join(''));

  // 3) 重音：有符号听符号；否则元音 / n / s 结尾落在倒数第二个，其余落在最后一个
  let stress = syllables.findIndex((x) => [...x.toLowerCase()].some((ch) => L.accented.includes(ch)));
  if (stress < 0) {
    const lw = word.toLowerCase();
    const end = lw.slice(-1);
    // 西语：元音 / n / s 结尾 → 倒数第二个。葡语：a e o（加 s）、em、ens、am 结尾 → 倒数第二个，其余（i u l r z…）→ 最后一个
    const penult = L === PT ? /([aeo]s?|em|ens|am)$/.test(lw) : ES_VOWELS.includes(end) || end === 'n' || end === 's';
    stress = syllables.length === 1 ? 0 : penult ? syllables.length - 2 : syllables.length - 1;
  }
  return { syllables, stress };
};
export const syllabifyEsWord = (word) => syllabify(word, ES);
export const syllabifyPtWord = (word) => syllabify(word, PT);

// ---------- 德语：按书写拆音节，重音一般在第一个音节 ----------
// 元音组（aa ee oo ie ei ai eu äu au）算一个音节核；sch ch ck ph pf tz qu 这些辅音组合不拆开
const DE_VOWEL_GROUPS = ['eau', 'aa', 'ee', 'oo', 'ie', 'ei', 'ai', 'ey', 'ay', 'eu', 'äu', 'au', 'oi'];
// tz、ng、pf 在两个元音之间要分开（schmut·zig、Zun·ge、Ap·fel），所以不算一个整体；ck、ch、sch 照规则跟后一个音节（le·cker）
const DE_CONS_GROUPS = ['tsch', 'sch', 'ch', 'ck', 'ph', 'th', 'qu'];
const DE_ONSETS = ['schl', 'schm', 'schn', 'schr', 'schw', 'spr', 'str', 'pl', 'pr', 'bl', 'br', 'tr', 'dr', 'kl', 'kr', 'gl', 'gr', 'fl', 'fr', 'sp', 'st', 'zw', 'chr'];
const DE_VOWELS = 'aeiouäöüy';
const DE_UNSTRESSED = /^(be(?!tt|st)|ge(?!stern|ld|lb|rn|nau|gen)|ver|zer|ent|emp|miss|er(?!d|nst|st|nte|nt))(?=[^aeiouäöü])/i;
export const syllabifyDeWord = (word) => {
  const lw = word.toLowerCase();
  // un- 后面接元音时在前缀后断开（un·ab·hän·gig，不是 u·nab）
  if (/^un[aeiouäöü]/.test(lw) && lw.length > 5 && !/^uni/.test(lw)) {
    const rest = syllabifyDeWord(word.slice(2));
    return { syllables: [word.slice(0, 2), ...rest.syllables], stress: 0 };
  }
  const units = [];
  for (let i = 0; i < lw.length; ) {
    // -tion / -sion 里的 io 读成一个音节（Infor·ma·tion）
    const vg = DE_VOWELS.includes(lw[i]) && (lw.startsWith('ion', i) && 'ts'.includes(lw[i - 1]) ? 'io' : DE_VOWEL_GROUPS.find((g) => lw.startsWith(g, i)));
    const cg = !DE_VOWELS.includes(lw[i]) && DE_CONS_GROUPS.find((g) => lw.startsWith(g, i));
    const len = vg ? vg.length : cg ? cg.length : 1;
    units.push({ t: word.slice(i, i + len), v: DE_VOWELS.includes(lw[i]) });
    i += len;
  }
  // 元音后的 h 只表示长音，跟着前面的元音走（gehen → ge·hen 里第二个 h 在两个元音之间，照常归后一个音节）
  const groups = [];
  let pending = [];
  units.forEach((u) => {
    if (u.v) {
      groups.push({ c: pending, v: u.t });
      pending = [];
    } else pending.push(u.t);
  });
  if (!groups.length) return { syllables: [word], stress: 0 };
  const syl = groups.map((g) => ({ head: [], nucleus: g.v, coda: [] }));
  syl[0].head = groups[0].c;
  for (let i = 1; i < groups.length; i += 1) {
    const cs = groups[i].c;
    let keep = cs.length <= 1 ? 0 : cs.length - 1; // 留给前一个音节的辅音个数
    for (let k = Math.min(cs.length, 3); k >= 2; k -= 1) {
      // ng 是一个音（[ŋ]），后面的 g 不能和下一个辅音组成音节开头：hung·rig、Eng·lisch、ur·sprüng·lich
      if (cs[cs.length - k - 1]?.toLowerCase() === 'n' && cs[cs.length - k].toLowerCase() === 'g') continue;
      // tz 同理：Schmutz·wä·sche、Netz·werk（不是 schmut·zwä·sche）
      if (cs[cs.length - k - 1]?.toLowerCase() === 't' && cs[cs.length - k].toLowerCase() === 'z') continue;
      if (DE_ONSETS.includes(cs.slice(-k).join('').toLowerCase())) {
        keep = cs.length - k;
        break;
      }
    }
    syl[i - 1].coda = cs.slice(0, keep);
    syl[i].head = cs.slice(keep);
  }
  syl[syl.length - 1].coda = [...syl[syl.length - 1].coda, ...pending];
  const syllables = syl.map((x) => x.head.join('') + x.nucleus + x.coda.join(''));
  // 重音：一般在第一个音节；be- ge- ver- 等前缀不重读；-ieren、-ion、-tät、-ei 等外来词尾重读
  let stress = 0;
  const n = syllables.length;
  if (n > 1) {
    if (/ieren$/.test(lw)) stress = n - 2;
    else if (/(ion|tät|ei|ur|ent|ant|ist|[^ln]ie)$/.test(lw) && !/(ung|chen|lein)$/.test(lw)) stress = n - 1;
    else if (/[ln]ie$/.test(lw) && n > 2) stress = n - 2; // Familie、Linie：-ie 读轻音
    else if (/(ent|ant|ist|tät|ion)(en|e|in|s)$/.test(lw) && n > 2) stress = n - 2; // 外来词加复数 / 阴性词尾：Studenten、Polizisten
    else if (DE_UNSTRESSED.test(lw)) stress = 1;
    // 只有轻读 e 的词尾（-en -er -el -e -em -es）不会重读：geben、gehen、besser 的 ge / be 不是前缀
    const weak = (x) => /^[^aeiouäöüy]*e[^aeiouäöüy]*$/i.test(x) && /e([nrlms]|)$/i.test(x);
    if (stress === n - 1 && weak(syllables[n - 1])) stress = Math.max(0, n - 2);
    if (stress === 1 && n === 2 && weak(syllables[1])) stress = 0;
  }
  return { syllables, stress };
};

/** @returns {{ k: string, hot?: boolean, gap?: boolean }[]} 多个词之间用 gap 隔开 */
export const splitEsSyllables = (text, lang = 'es') => {
  const words = String(text || '').replace(/[¿?¡!.,…]/g, '').split(lang === 'de' ? /[\s/-]+/ : /[\s/]+/).filter(Boolean);
  const out = [];
  words.forEach((word, wi) => {
    if (wi > 0) out.push({ k: '', gap: true });
    const { syllables, stress } = (lang === 'pt' ? syllabifyPtWord : lang === 'de' ? syllabifyDeWord : syllabifyEsWord)(word);
    const mark = syllables.length > 1 || words.length === 1;
    syllables.forEach((k, i) => out.push({ k, hot: mark && i === stress }));
  });
  return out;
};

export const ES_STRONG_VOWELS = ES_STRONG;
