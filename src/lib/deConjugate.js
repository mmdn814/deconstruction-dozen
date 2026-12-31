// 德语动词变位：现在时（Präsens）和完成时（Perfekt，口语里说过去的事用它），六个人称。
// 覆盖规则动词、强变化动词（元音变化 fährt / gibt / sieht、不规则的第二分词）、-eln / -ern 动词、
// 可分动词（aufstehen → stehe auf / bin aufgestanden）、不可分前缀（verstehen → verstanden）、-ieren 动词、
// 完成时用 haben 还是 sein、反身动词（sich setzen → setze mich；sich vorstellen「想象」→ stelle mir vor），
// 以及「补足语 + 动词」的词组（Platz nehmen → nehme Platz / habe Platz genommen）。
// 用在德语飞行棋（中文母语版）动词格的变位练习。

export const PERSONS = ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'];
export const TENSES = { pres: '现在时', pret: '完成时（口语里的过去）' };
const REFL_ACC = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];
const REFL_DAT = ['mir', 'dir', 'sich', 'uns', 'euch', 'sich'];

// 完全不规则：现在时六个人称 + 第二分词
const FULL = {
  sein: { pres: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], pp: 'gewesen' },
  haben: { pres: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], pp: 'gehabt' },
  werden: { pres: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'], pp: 'geworden' },
  wissen: { pres: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'], pp: 'gewusst' }
};
// 强变化 / 混合变化动词：[du 的形式（没有元音变化就写 null）, er 的形式（null）, 第二分词]
const STRONG = {
  stehen: [null, null, 'gestanden'], gehen: [null, null, 'gegangen'], rennen: [null, null, 'gerannt'], springen: [null, null, 'gesprungen'],
  waschen: ['wäschst', 'wäscht', 'gewaschen'], ziehen: [null, null, 'gezogen'], halten: ['hältst', 'hält', 'gehalten'], nehmen: ['nimmst', 'nimmt', 'genommen'],
  kommen: [null, null, 'gekommen'], bringen: [null, null, 'gebracht'], tragen: ['trägst', 'trägt', 'getragen'], leihen: [null, null, 'geliehen'],
  geben: ['gibst', 'gibt', 'gegeben'], schließen: [null, null, 'geschlossen'], schieben: [null, null, 'geschoben'], schneiden: [null, null, 'geschnitten'],
  brechen: ['brichst', 'bricht', 'gebrochen'], singen: [null, null, 'gesungen'], rufen: [null, null, 'gerufen'], laden: ['lädst', 'lädt', 'geladen'],
  finden: [null, null, 'gefunden'], scheiden: [null, null, 'geschieden'], beginnen: [null, null, 'begonnen'], beißen: [null, null, 'gebissen'],
  werfen: ['wirfst', 'wirft', 'geworfen'], fangen: ['fängst', 'fängt', 'gefangen'], heben: [null, null, 'gehoben'], binden: [null, null, 'gebunden'],
  gießen: [null, null, 'gegossen'], braten: ['brätst', 'brät', 'gebraten'], backen: [null, null, 'gebacken'], riechen: [null, null, 'gerochen'],
  schreien: [null, null, 'geschrien'], essen: ['isst', 'isst', 'gegessen'], treten: ['trittst', 'tritt', 'getreten'], schlagen: ['schlägst', 'schlägt', 'geschlagen'],
  reiben: [null, null, 'gerieben'], biegen: [null, null, 'gebogen'], bleiben: [null, null, 'geblieben'], reiten: [null, null, 'geritten'],
  fliegen: [null, null, 'geflogen'], steigen: [null, null, 'gestiegen'], fallen: ['fällst', 'fällt', 'gefallen'], fliehen: [null, null, 'geflohen'],
  laufen: ['läufst', 'läuft', 'gelaufen'], wachsen: ['wächst', 'wächst', 'gewachsen'], scheinen: [null, null, 'geschienen'], schwinden: [null, null, 'geschwunden'],
  sterben: ['stirbst', 'stirbt', 'gestorben'], lieren: [null, null, 'geloren'], winnen: [null, null, 'gewonnen'], fließen: [null, null, 'geflossen'],
  treiben: [null, null, 'getrieben'], sinken: [null, null, 'gesunken'], brennen: [null, null, 'gebrannt'], schmelzen: ['schmilzt', 'schmilzt', 'geschmolzen'],
  frieren: [null, null, 'gefroren'], reißen: [null, null, 'gerissen'], hängen: [null, null, 'gehangen'], sehen: ['siehst', 'sieht', 'gesehen'],
  klingen: [null, null, 'geklungen'], weichen: [null, null, 'gewichen'], sitzen: [null, null, 'gesessen'], denken: [null, null, 'gedacht'],
  kennen: [null, null, 'gekannt'], greifen: [null, null, 'gegriffen'], raten: ['rätst', 'rät', 'geraten'], gleichen: [null, null, 'geglichen'],
  sprechen: ['sprichst', 'spricht', 'gesprochen'], bieten: [null, null, 'geboten'], schwören: [null, null, 'geschworen'], lügen: [null, null, 'gelogen'],
  trügen: [null, null, 'getrogen'], zeihen: [null, null, 'geziehen'], streiten: [null, null, 'gestritten'], empfehlen: ['empfiehlst', 'empfiehlt', 'empfohlen'],
  schreiben: [null, null, 'geschrieben'], weisen: [null, null, 'gewiesen'], leiden: [null, null, 'gelitten'], nießen: [null, null, 'genossen'],
  fahren: ['fährst', 'fährt', 'gefahren'], lesen: ['liest', 'liest', 'gelesen'], helfen: ['hilfst', 'hilft', 'geholfen'], treffen: ['triffst', 'trifft', 'getroffen'],
  schlafen: ['schläfst', 'schläft', 'geschlafen'], trinken: [null, null, 'getrunken'], liegen: [null, null, 'gelegen'], lassen: ['lässt', 'lässt', 'gelassen'],
  schaffen: [null, null, 'geschafft'], erschaffen: [null, null, 'erschaffen'], gewinnen: [null, null, 'gewonnen'], genießen: [null, null, 'genossen'],
  verlieren: [null, null, 'verloren'], vergessen: ['vergisst', 'vergisst', 'vergessen']
};
// 这些「看起来像强变化词根」的动词其实是规则变化（beantragen ≠ be + tragen）
const WEAK_FULL = new Set(['beantragen', 'schaffen', 'erschrecken', 'aufhängen', 'bereiten', 'vorbereiten']);
// 看起来像带不可分前缀、其实不是的（beten = 祈祷，分词 gebetet）
const NOT_INSEP = new Set(['beten', 'bellen', 'ernten', 'enden', 'erben']);
// 不可分前缀（分词不加 ge）
const INSEP = ['be', 'emp', 'ent', 'er', 'ge', 'miss', 'ver', 'zer'];
// über / unter / um / wider / wieder 可分也可不分：默认不可分，下面这些是可分的
const SEP_EXTRA = new Set(['umziehen', 'umsteigen', 'umrühren', 'wiederherstellen']);
// 可分前缀（长的放前面）
// 可分前缀放到句末时的写法（wiederherstellen → stelle wieder her）
const SEP_SHOW = { wiederher: 'wieder her' };
const SEP = ['auseinander', 'zusammen', 'wiederher', 'heraus', 'hinaus', 'hinein', 'hinauf', 'hinunter', 'zurück', 'vorbei', 'voran', 'weiter', 'spazieren', 'kennen', 'zurecht', 'statt', 'fest', 'frei', 'teil', 'groß', 'fern', 'los', 'hin', 'her', 'weg', 'ab', 'an', 'auf', 'aus', 'bei', 'ein', 'mit', 'nach', 'vor', 'zu', 'um'];
// 完成时用 sein 的（整条词表）
const SEIN = new Set(['zu Fuß gehen', 'rennen', 'springen', 'aufwachen', 'aufstehen', 'ins Bett gehen', 'einkaufen gehen', 'zurückkommen', 'zurückkehren', 'ankommen', 'weggehen', 'hinausgehen', 'hineingehen', 'hinaufgehen', 'hinuntergehen', 'vorbeigehen', 'abbiegen', 'folgen', 'umziehen', 'bleiben', 'verbleiben', 'reisen', 'reiten', 'fliegen', 'segeln', 'einsteigen', 'aussteigen', 'umsteigen', 'klettern', 'fallen', 'ausrutschen', 'fliehen', 'eilen', 'auseinandergehen', 'wachsen', 'schrumpfen', 'erscheinen', 'verschwinden', 'sterben', 'steigen', 'rollen', 'fließen', 'treiben', 'sinken', 'schmelzen', 'gefrieren', 'trocknen', 'nass werden', 'schmutzig werden', 'scheitern', 'übrig bleiben', 'vorankommen', 'zurückweichen', 'stehen bleiben', 'anwesend sein', 'gehen', 'kommen', 'laufen', 'fahren', 'sein', 'werden', 'geschehen']);
// 只用第三人称、或者变位很别扭的词组，不出题
const SKIP = new Set(['regnen', 'schneien', 'wehen', 'geschehen', 'geboren werden', 'fallen lassen', 'zu Ende gehen', 'träumen von', 'zeigen auf', 'Wert legen auf', 'so tun als ob']);
// 反身代词用第三格的（sich vorstellen「想象」）
const DAT_REFL = new Set(['sich vorstellen']);

const ENDS = ['e', 'st', 't', 'en', 't', 'en'];
// 词根后面要加 e 的（arbeit-e-st、öffn-e-t）：以 d / t 结尾，或者「辅音 + m / n」（不在 l、r、h 后）
const needsE = (stem) => /[dt]$/.test(stem) || (/[^aeiouäöülrmn][mn]$/.test(stem) && !/[aeiouäöü]h[mn]$/.test(stem));

/** 把动词拆成 { prefix（可分前缀）, core（去掉可分前缀的动词） } */
// 开头像可分前缀、其实不是的
const NOT_SEP = new Set(['antworten', 'beißen', 'analysieren', 'annoncieren']);
const splitSep = (inf) => {
  if (NOT_SEP.has(inf)) return { prefix: '', core: inf };
  if (/^(über|unter|wider|wieder|um)/.test(inf) && !SEP_EXTRA.has(inf)) return { prefix: '', core: inf };
  for (const p of SEP) if (inf.startsWith(p) && inf.length > p.length + 2) return { prefix: p, core: inf.slice(p.length) };
  return { prefix: '', core: inf };
};
const insepOf = (core) => (NOT_INSEP.has(core) ? '' : INSEP.find((p) => core.startsWith(p) && core.length >= p.length + 4) || (/^(über|unter|wider|wieder|um)/.test(core) ? core.match(/^(über|unter|wider|wieder|um)/)[1] : ''));
// 找强变化词根：core 本身，或者去掉不可分前缀以后
const strongOf = (core, inf = core) => {
  if (WEAK_FULL.has(core) || WEAK_FULL.has(inf)) return null;
  if (STRONG[core]) return { base: core, pre: '', data: STRONG[core] };
  const ip = insepOf(core);
  if (ip && STRONG[core.slice(ip.length)] && !WEAK_FULL.has(core)) return { base: core.slice(ip.length), pre: ip, data: STRONG[core.slice(ip.length)] };
  return null;
};
const fullOf = (core) => {
  if (FULL[core]) return { pre: '', data: FULL[core] };
  const ip = insepOf(core);
  if (ip && FULL[core.slice(ip.length)]) return { pre: ip, data: FULL[core.slice(ip.length)] };
  return null;
};

/** 单个动词的现在时（不带可分前缀）和第二分词（带前缀） */
const presentCore = (core, p, inf = core) => {
  const fl = fullOf(core);
  if (fl) return fl.pre + fl.data.pres[p];
  const st = strongOf(core, inf);
  if (st && p === 1 && st.data[0]) return st.pre + st.data[0];
  if (st && p === 2 && st.data[1]) return st.pre + st.data[1];
  // -eln / -ern
  const el = core.match(/^(.*)(el|er)n$/);
  if (el) {
    const s = el[1] + el[2];
    if (el[2] === 'el') return [el[1] + 'le', s + 'st', s + 't', s + 'n', s + 't', s + 'n'][p];
    return [s + 'e', s + 'st', s + 't', s + 'n', s + 't', s + 'n'][p];
  }
  const stem = core.replace(/en$|n$/, '');
  let end = ENDS[p];
  if (needsE(stem) && (end === 'st' || end === 't')) end = 'e' + end;
  if (p === 1 && /(s|ß|z|x)$/.test(stem)) end = 't';
  return stem + end;
};
const participle = (inf) => {
  const { prefix, core } = splitSep(inf);
  const fl = fullOf(core);
  if (fl) return prefix + (fl.pre ? fl.pre + fl.data.pp.replace(/^ge/, '') : fl.data.pp);
  const st = strongOf(core, inf);
  if (st) {
    const pp = st.data[2];
    if (st.base === core && /^(ge|be|er|ver|zer|ent|emp|miss)/.test(core) && !pp.startsWith('ge')) return prefix + pp;
    return prefix + (st.pre ? st.pre + pp.replace(/^ge/, '') : pp);
  }
  const ip = insepOf(core);
  const noGe = !!ip || /ieren$/.test(core);
  const el = core.match(/^(.*)(el|er)n$/);
  const stem = el ? el[1] + el[2] : core.replace(/en$|n$/, '');
  const t = needsE(stem) ? 'et' : 't';
  return prefix + (noGe ? '' : 'ge') + stem + t;
};

const strip = (w) => String(w).replace(/\s*\(.*?\)\s*/g, ' ').trim();

/** 词表里的一条 → { inf, refl: 'acc' | 'dat' | '', comp（放在动词后面的补足语）, key（整条，判断 sein / 跳过用） } */
export const parseVerb = (word) => {
  const w = strip(word);
  if (SKIP.has(w)) return null;
  let parts = w.split(' ');
  let refl = '';
  if (parts[0] === 'sich') {
    refl = DAT_REFL.has(w) ? 'dat' : 'acc';
    parts = parts.slice(1);
  }
  const inf = parts[parts.length - 1];
  if (!/^[a-zäöüß]+(en|ern|eln|n)$/.test(inf) || /^(dagegen|etwas)$/.test(inf)) return null;
  return { inf, refl, comp: parts.slice(0, -1).join(' '), key: w };
};

/** 整条的变位：现在时 stehe auf / setze mich / nehme Platz；完成时 bin aufgestanden / habe mich gesetzt / habe Platz genommen */
export const conjugate = (word, tense, p) => {
  const v = parseVerb(word);
  if (!v) return null;
  const r = v.refl === 'dat' ? REFL_DAT[p] : v.refl === 'acc' ? REFL_ACC[p] : '';
  if (tense === 'pres') {
    const { prefix, core } = splitSep(v.inf);
    return [presentCore(core, p, v.inf), r, v.comp, SEP_SHOW[prefix] || prefix].filter(Boolean).join(' ');
  }
  const aux = !v.refl && SEIN.has(v.key) ? FULL.sein.pres[p] : FULL.haben.pres[p];
  return [aux, r, v.comp, participle(v.inf)].filter(Boolean).join(' ');
};

export const canConjugate = (word) => !!parseVerb(word);

// ---------- 讲解卡上的变位表：本格挑一个动词，六个人称（现在时 → 完成时），每行一条录音 ----------
// 例子动词：优先选一个强变化（du 的元音变）、可分或用 sein 的，更能看出变化；没有就用第一个
const SAY = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];
const ZH = ['我', '你', '他 / 她 / 它', '我们', '你们', '他们 / 您'];
export const conjTable = (words) => {
  const verbs = words.filter(canConjugate);
  if (!verbs.length) return null;
  const interesting = (w) => {
    const v = parseVerb(w);
    const { prefix, core } = splitSep(v.inf);
    const st = strongOf(core, v.inf);
    return !!prefix || (st && st.data[0]) || SEIN.has(v.key);
  };
  const vowel = (w) => { const p = parseVerb(w); const { core } = splitSep(p.inf); const st = strongOf(core, p.inf); return !!(st && st.data[0]); };
  const v = verbs.find(vowel) || verbs.find(interesting) || verbs[0];
  return {
    verb: strip(v),
    rows: PERSONS.map((pn, i) => {
      const pres = conjugate(v, 'pres', i);
      const pret = conjugate(v, 'pret', i);
      return { text: `${pn}：${pres} → ${pret}`, say: `${SAY[i]} ${pres}. ${SAY[i]} ${pret}.`, zh: ZH[i] };
    })
  };
};

export const CONJ_INTRO =
  '德语动词按主语换词尾：现在时 ich -e、du -st、er / sie / es -t、wir -en、ihr -t、sie / Sie -en（arbeiten 这类在 -st、-t 前加 e：du arbeitest）。很多常用动词在 du 和 er 时变元音：fahren → du fährst、geben → er gibt、sehen → er sieht。可分动词把前缀放到句末：aufstehen → ich stehe auf。说过去的事，口语用完成时：haben / sein 的现在时 + 第二分词（machen → gemacht，sehen → gesehen，aufstehen → aufgestanden）；表示移动或状态变化的动词用 sein（ich bin gegangen），其他用 haben。带 sich 的动词把 mich / dich / sich / uns / euch / sich 放在动词后面。下面是本格这个动词的变位，箭头左边是现在时，右边是完成时，点一下听录音；考试会考本格动词的变位。';
