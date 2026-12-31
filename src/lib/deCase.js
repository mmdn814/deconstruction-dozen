// 德语名词的格变化：第一格（Nominativ）、第四格（Akkusativ）、第三格（Dativ）、第二格（Genitiv），定冠词和不定冠词，单数。
// 覆盖：三种性的冠词变化；弱变化阳性名词（der Student → den / dem / des Studenten，der Herr → den Herrn）；
// 混合变化（der Name → des Namens，das Herz → dem Herzen / des Herzens）；第二格的 -s / -es（des Tisches、des Autos、des Ergebnisses）。
// 只练单数名词：复数和形容词变来的名词（der Angestellte）在生成棋盘时已经排除（见 gen_de 里的 caseNouns）。

export const CASES = [
  { id: 'nom', name: '第一格（主格）', hint: '做主语，比如 Das ist …' },
  { id: 'akk', name: '第四格（宾格）', hint: '做宾语，比如 Ich sehe …' },
  { id: 'dat', name: '第三格（与格）', hint: '比如 mit … / Ich gebe … etwas' },
  { id: 'gen', name: '第二格（属格）', hint: '表示「……的」，比如 wegen …' }
];
const DEF = { m: ['der', 'den', 'dem', 'des'], f: ['die', 'die', 'der', 'der'], n: ['das', 'das', 'dem', 'des'] };
const INDEF = { m: ['ein', 'einen', 'einem', 'eines'], f: ['eine', 'eine', 'einer', 'einer'], n: ['ein', 'ein', 'einem', 'eines'] };
const GENDER = { der: 'm', die: 'f', das: 'n' };

// 弱变化阳性名词（第四、三、二格加 -n / -en）：以 -e 结尾的阳性名词，加上这些
const WEAK = new Set(['Mensch', 'Student', 'Präsident', 'Tourist', 'Polizist', 'Journalist', 'Pilot', 'Soldat', 'Patient', 'Assistent', 'Praktikant', 'Elefant', 'Bär', 'Herr', 'Nachbar', 'Bauer', 'Prinz', 'Held', 'Fotograf', 'Architekt', 'Kandidat', 'Kamerad', 'Komponist', 'Pianist', 'Spezialist', 'Lieferant', 'Demonstrant', 'Produzent', 'Agent', 'Diplomat']);
// 以 -e 结尾、但不是弱变化的阳性名词（多是外来词）
const NOT_WEAK = new Set(['Käse', 'Milchshake', 'Kundenservice', 'Service', 'Strichcode', 'Code', 'Charme', 'Cache']);
// 单音节的英语外来词第二格只加 -s（des Jobs，不是 des Jobes）
const LOAN = new Set(['Job', 'Link', 'Chip', 'Team', 'Song', 'Club', 'Bug', 'Blog', 'Post', 'Chat', 'Shop', 'Hit', 'Star', 'Trend', 'Test', 'Snack', 'Toast', 'Drink', 'Sound', 'Look', 'Cent', 'Clown', 'Boss', 'Fan', 'Park', 'Film', 'Sport', 'Code', 'Bonus', 'Streik', 'Chef']);
// 混合变化：第四、三格 -n，第二格 -ns
const MIXED = { Name: 'Namen', Gedanke: 'Gedanken', Buchstabe: 'Buchstaben', Glaube: 'Glauben', Wille: 'Willen', Friede: 'Frieden', Funke: 'Funken' };

const vowelGroups = (w) => (w.toLowerCase().match(/(aa|ee|oo|ie|ei|ai|au|äu|eu|[aeiouäöüy])/g) || []).length;

/** 名词本身在各格的形式（不带冠词）：[第一格, 第四格, 第三格, 第二格] */
const nounForms = (noun, g) => {
  if (g === 'f') return [noun, noun, noun, noun];
  if (g === 'n' && noun === 'Herz') return ['Herz', 'Herz', 'Herzen', 'Herzens'];
  // 混合变化（也包括复合词：der Vorname → des Vornamens）
  const mx = Object.keys(MIXED).find((k) => noun === k || (noun.endsWith(k.toLowerCase()) && noun.length > k.length));
  if (g === 'm' && mx) return [noun, noun + 'n', noun + 'n', noun + 'ns'];
  if (g === 'm' && !NOT_WEAK.has(noun) && (WEAK.has(noun) || (/e$/.test(noun) && !/ee$/.test(noun)))) {
    const w = noun === 'Herr' ? 'Herrn' : /(e|er|ar)$/.test(noun) ? noun + 'n' : noun + 'en';
    return [noun, w, w, w];
  }
  let gen;
  if (/nis$/.test(noun) || (/[^aeiouäöü]is$/.test(noun) && vowelGroups(noun) > 1)) gen = noun + 'ses';
  else if (/[^aeiouäöü]us$/.test(noun) && vowelGroups(noun) === 1) gen = noun + 'ses';
  else if (/us$/.test(noun) && vowelGroups(noun) > 1) gen = noun; // des Tourismus、des Virus
  else if (LOAN.has(noun)) gen = noun + 's';
  else if (/(s|ß|x|z|sch)$/.test(noun)) gen = noun + 'es';
  else if (/[aeiouäöüy]$/i.test(noun) || /é$/.test(noun)) gen = noun + 's';
  else if (/(en|el|er|chen|lein|ling|um|ismus)$/.test(noun)) gen = noun + 's';
  else if (vowelGroups(noun) === 1) gen = noun + 'es';
  else gen = noun + 's';
  return [noun, noun, noun, gen];
};

/** 「der Tisch」→ { art, g, noun }；不是「冠词 + 一个名词」的返回 null */
export const parseNoun = (word) => {
  const w = String(word).replace(/\s*\(.*?\)\s*/g, ' ').trim();
  const m = w.match(/^(der|die|das) ([A-ZÄÖÜ][a-zäöüßé-]+)$/);
  return m ? { art: m[1], g: GENDER[m[1]], noun: m[2] } : null;
};

/** 一个名词在某个格（0–3）、定冠词 / 不定冠词下的形式，例如 dem Tisch、einem Studenten */
export const decline = (word, c, definite = true) => {
  const n = parseNoun(word);
  if (!n) return null;
  const art = (definite ? DEF : INDEF)[n.g][c];
  return `${art} ${nounForms(n.noun, n.g)[c]}`;
};

/** 干扰项：同一个名词配上别的冠词（加上名词本身的几种词尾形式） */
export const distractors = (word, c, definite = true) => {
  const n = parseNoun(word);
  const right = decline(word, c, definite);
  const arts = definite ? ['der', 'die', 'das', 'den', 'dem', 'des'] : ['ein', 'eine', 'einen', 'einem', 'einer', 'eines'];
  const forms = [...new Set(nounForms(n.noun, n.g))];
  const out = [];
  arts.forEach((a) => forms.forEach((f) => out.push(`${a} ${f}`)));
  return [...new Set(out)].filter((x) => x !== right);
};

// ---------- 讲解卡上的格变化表：本格挑一个名词（优先阳性，变化最多），四个格，每行一条录音 ----------
export const caseTable = (nouns) => {
  const list = nouns.filter(parseNoun);
  if (!list.length) return null;
  const pick = list.find((w) => parseNoun(w).g === 'm') || list.find((w) => parseNoun(w).g === 'n') || list[0];
  return {
    noun: pick.replace(/\s*\(.*?\)\s*/g, ' ').trim(),
    rows: CASES.map((cs, i) => {
      const d = decline(pick, i, true);
      const e = decline(pick, i, false);
      return { text: `${cs.name}：${d} · ${e}`, say: `${d}. ${e}.`, zh: cs.hint };
    })
  };
};

export const CASE_INTRO =
  '德语名词有三种性：阳性 der、阴性 die、中性 das。名词在句子里的作用不同，冠词就要变，这叫「格」。第一格（主格）做主语；第四格（宾格）做宾语（Ich sehe den Tisch）；第三格（与格）用在 mit、bei、von 这些介词后面，或者表示「给谁」（Ich gebe dem Mann das Buch）；第二格（属格）表示「……的」（das Auto des Mannes），口语里常用 von + 第三格代替。冠词变化表：阳性 der / den / dem / des，阴性 die / die / der / der，中性 das / das / dem / des；不定冠词 ein / einen / einem / eines，eine / eine / einer / einer，ein / ein / einem / eines。阳性、中性名词的第二格要加 -s 或 -es；der Student、der Junge 这类弱变化名词除了第一格都加 -en / -n。下面是本格一个名词的四个格（左边定冠词，右边不定冠词），点一下听录音；考试会考本格名词的格变化。';
