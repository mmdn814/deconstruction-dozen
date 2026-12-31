// 西语动词变位：现在时和简单过去时（indefinido），六个人称（西班牙用 vosotros）。
// 覆盖规则动词、常见不规则动词、词根变化（e→ie、o→ue、e→i、u→ue）、拼写变化（-zco、-yo、g→j、-car/-gar/-zar）和自反动词（me levanto）。
// 用在西语飞行棋（中文母语版）动词格的变位练习；词表里的词组（dar de comer、estar de acuerdo）变第一个动词，后面原样保留。

export const PERSONS = ['yo', 'tú', 'él / ella', 'nosotros', 'vosotros', 'ellos / ellas'];
export const TENSES = { pres: '现在时', pret: '过去时' };
const REFL = ['me', 'te', 'se', 'nos', 'os', 'se'];

// 整个变位都不规则的动词（现在时 / 过去时）
const FULL = {
  ser: { pres: ['soy', 'eres', 'es', 'somos', 'sois', 'son'], pret: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'] },
  ir: { pres: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], pret: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'] },
  estar: { pres: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'] },
  dar: { pres: ['doy', 'das', 'da', 'damos', 'dais', 'dan'], pret: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'] },
  ver: { pres: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'], pret: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'] },
  haber: { pres: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'] },
  oír: { pres: ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'], pret: ['oí', 'oíste', 'oyó', 'oímos', 'oísteis', 'oyeron'] },
  oler: { pres: ['huelo', 'hueles', 'huele', 'olemos', 'oléis', 'huelen'] },
  freír: { pres: ['frío', 'fríes', 'fríe', 'freímos', 'freís', 'fríen'], pret: ['freí', 'freíste', 'frio', 'freímos', 'freísteis', 'frieron'] },
  reír: { pres: ['río', 'ríes', 'ríe', 'reímos', 'reís', 'ríen'], pret: ['reí', 'reíste', 'rio', 'reímos', 'reísteis', 'rieron'] },
  caber: { pres: ['quepo', 'cabes', 'cabe', 'cabemos', 'cabéis', 'caben'] },
  saber: { pres: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'] },
  decir: { pres: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'] },
  tener: { pres: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'] },
  venir: { pres: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'] },
  caer: { pres: ['caigo', 'caes', 'cae', 'caemos', 'caéis', 'caen'], pret: ['caí', 'caíste', 'cayó', 'caímos', 'caísteis', 'cayeron'] },
  traer: { pres: ['traigo', 'traes', 'trae', 'traemos', 'traéis', 'traen'] },
  reunir: { pres: ['reúno', 'reúnes', 'reúne', 'reunimos', 'reunís', 'reúnen'] },
  prohibir: { pres: ['prohíbo', 'prohíbes', 'prohíbe', 'prohibimos', 'prohibís', 'prohíben'] }
};
// 现在时只有 yo 不规则
const YO = { hacer: 'hago', poner: 'pongo', salir: 'salgo', valer: 'valgo', caber: 'quepo', convencer: 'convenzo' };
// 过去时的不规则词根（-e, -iste, -o, -imos, -isteis, -ieron）
const PRET_STEM = { estar: 'estuv', tener: 'tuv', poder: 'pud', poner: 'pus', saber: 'sup', caber: 'cup', hacer: 'hic', querer: 'quis', venir: 'vin', andar: 'anduv', haber: 'hub', decir: 'dij', traer: 'traj', conducir: 'conduj', traducir: 'traduj', producir: 'produj' };
// 词根变化（现在时）：e→ie、o→ue、e→i；-ir 动词的过去时第三人称也变（e→i、o→u）
const IE = ['cerrar', 'comenzar', 'empezar', 'despertar', 'calentar', 'pensar', 'perder', 'entender', 'defender', 'encender', 'querer', 'preferir', 'sugerir', 'mentir', 'advertir', 'sentir', 'divertir', 'arrepentir', 'hervir', 'recomendar', 'sentar', 'apretar', 'regar', 'negar', 'nevar', 'extender', 'verter', 'convertir', 'atender', 'descender', 'ascender', 'entender', 'tener', 'venir'];
const UE = ['acostar', 'almorzar', 'colgar', 'contar', 'costar', 'dormir', 'encontrar', 'mostrar', 'mover', 'morir', 'poder', 'probar', 'comprobar', 'recordar', 'rodar', 'soltar', 'sonar', 'soñar', 'volar', 'volver', 'devolver', 'resolver', 'envolver', 'llover', 'morder', 'esforzar', 'remover', 'demostrar'];
const EI = ['pedir', 'repetir', 'servir', 'seguir', 'conseguir', 'perseguir', 'vestir', 'corregir', 'elegir', 'rendir', 'competir', 'despedir', 'medir'];
const IR_PRET_E = ['preferir', 'sugerir', 'mentir', 'advertir', 'sentir', 'divertir', 'arrepentir', 'hervir', 'convertir', ...EI];
const IR_PRET_O = ['dormir', 'morir'];
// -iar / -uar 动词里重音落在 í / ú 的
const ACC_I = ['enviar', 'confiar', 'enfriar', 'vaciar', 'criar', 'desafiar', 'guiar', 'variar'];
const ACC_U = ['continuar', 'actuar', 'evaluar'];
// 带前缀的复合动词：按词根动词变（contener = con + tener）
const COMPOUND = [
  ['tener', ['contener', 'detener', 'sostener', 'mantener', 'obtener', 'retener']],
  ['poner', ['proponer', 'suponer', 'componer', 'disponer', 'oponer']],
  ['hacer', ['deshacer', 'rehacer']],
  ['venir', ['convenir', 'prevenir']],
  ['traer', ['distraer', 'atraer']],
  ['volver', ['devolver', 'envolver']],
  ['decir', ['predecir']]
];
const baseOf = (inf) => {
  for (const [base, list] of COMPOUND) if (list.includes(inf)) return { base, prefix: inf.slice(0, inf.length - base.length) };
  return { base: inf, prefix: '' };
};

const ENDS = {
  ar: { pres: ['o', 'as', 'a', 'amos', 'áis', 'an'], pret: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'] },
  er: { pres: ['o', 'es', 'e', 'emos', 'éis', 'en'], pret: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'] },
  ir: { pres: ['o', 'es', 'e', 'imos', 'ís', 'en'], pret: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'] }
};
const VOWEL = /[aeiouáéíóú]/;
// 把词根里最后一个 e / o / u 换掉（e→ie 等）
const changeStem = (stem, from, to) => {
  const i = stem.lastIndexOf(from);
  return i < 0 ? stem : stem.slice(0, i) + to + stem.slice(i + from.length);
};

// 按 RAE 现行规则，单音节的形式不加重音（crie、crio、flui）
const MONO = { 'crié': 'crie', 'crió': 'crio', 'fluí': 'flui', 'fié': 'fie', 'fió': 'fio', 'guié': 'guie', 'guió': 'guio' };

/** 单个动词（原形，不带 se）的变位；不是 -ar/-er/-ir 结尾的返回 null */
export const conjugateVerb = (inf, tense, p) => {
  const f = conjugateRaw(inf, tense, p);
  return f && (MONO[f] || f);
};
const conjugateRaw = (inf, tense, p) => {
  const { base, prefix } = baseOf(inf);
  const full = FULL[base]?.[tense];
  if (full) {
    let f = full[p];
    // 复合动词加了前缀后重音会变（detener → detienes 不变；sostener 同理），这里的几个都不受影响
    return prefix + f;
  }
  const m = base.match(/^(.*)(ar|er|ir|ír)$/);
  if (!m) return null;
  let [, stem, cls] = m;
  if (cls === 'ír') cls = 'ir';
  const end = ENDS[cls][tense][p];
  if (tense === 'pres') {
    if (p === 0 && YO[base]) return prefix + YO[base];
    if (p === 0 && base === 'tener') return prefix + 'tengo';
    let s = stem;
    const boot = p !== 3 && p !== 4; // 词根变化只在 yo、tú、él、ellos
    if (boot && base === 'jugar') s = 'jueg';
    else if (boot && IE.includes(base)) s = changeStem(stem, 'e', 'ie');
    else if (boot && UE.includes(base)) s = changeStem(stem, 'o', 'ue');
    else if (boot && EI.includes(base)) s = changeStem(stem, 'e', 'i');
    if (boot && ACC_I.includes(base)) s = stem.slice(0, -1) + 'í';
    if (boot && ACC_U.includes(base)) s = stem.slice(0, -1) + 'ú';
    // -uir（construir）：除了 nosotros / vosotros 都加 y
    if (/uir$/.test(base) && !/guir$/.test(base) && p !== 3 && p !== 4) return prefix + s + 'y' + end;
    if (p === 0) {
      if (/[aeiou]cer$|[aeiou]cir$/.test(base) && base !== 'decir' && base !== 'hacer' && base !== 'mecer') return prefix + s.slice(0, -1) + 'zco';
      if (/guir$/.test(base)) return prefix + s.slice(0, -1) + 'o';
      if (/[gG](er|ir)$/.test(base)) return prefix + s.slice(0, -1) + 'jo';
      if (/cer$/.test(base)) return prefix + s.slice(0, -1) + 'zo';
    }
    return prefix + s + end;
  }
  // 过去时
  const irr = PRET_STEM[base];
  if (irr) {
    const j = /j$/.test(irr);
    const ends = ['e', 'iste', base === 'hacer' ? 'o' : 'o', 'imos', 'isteis', j ? 'eron' : 'ieron'];
    let st = irr;
    if (base === 'hacer' && p === 2) st = 'hiz';
    return prefix + st + ends[p];
  }
  let s = stem;
  if (p === 0 && cls === 'ar') {
    if (/c$/.test(s)) s = s.slice(0, -1) + 'qu';
    else if (/g$/.test(s)) s = s + 'u';
    else if (/z$/.test(s)) s = s.slice(0, -1) + 'c';
  }
  if ((p === 2 || p === 5) && cls === 'ir') {
    if (IR_PRET_E.includes(base)) s = changeStem(stem, 'e', 'i');
    if (IR_PRET_O.includes(base)) s = changeStem(stem, 'o', 'u');
  }
  // 词根以元音结尾的 -er / -ir（creer、leer、construir）：第三人称用 y，其他加重音
  if (cls !== 'ar' && VOWEL.test(s.slice(-1)) && !/(gu|qu)$/.test(s)) {
    if (p === 2) return prefix + s + 'yó';
    if (p === 5) return prefix + s + 'yeron';
    if (!/u$/.test(s)) return prefix + s + ['í', 'íste', '', 'ímos', 'ísteis', ''][p];
  }
  return prefix + s + end;
};

const strip = (w) => String(w).replace(/\s*\(.*?\)\s*/g, ' ').trim();
// 天气动词等只有第三人称，不出变位题
const SKIP = new Set(['llover', 'nevar', 'hacer recordar', 'esperar que', 'tener la intención']);

/** 词表里的一条（可能带 se、带后面的词）→ { inf, refl, rest, neg }；不能变位的返回 null */
export const parseVerb = (word) => {
  const w = strip(word);
  if (SKIP.has(w)) return null;
  const parts = w.split(' ');
  let neg = false;
  if (parts[0] === 'no') {
    neg = true;
    parts.shift();
  }
  const head = parts[0] || '';
  const m = head.match(/^([a-záéíóúñ]*?(ar|er|ir|ír))(se)?$/);
  if (!m) return null;
  return { inf: m[1], refl: !!m[3], rest: parts.slice(1).join(' '), neg };
};

/** 整条的变位，例如 levantarse → me levanto，dar de comer → doy de comer */
export const conjugate = (word, tense, p) => {
  const v = parseVerb(word);
  if (!v) return null;
  const f = conjugateVerb(v.inf, tense, p);
  if (!f) return null;
  return [v.neg ? 'no' : '', v.refl ? REFL[p] : '', f, v.rest].filter(Boolean).join(' ');
};

export const canConjugate = (word) => !!parseVerb(word);

// ---------- 讲解卡上的变位表：本格挑一个动词，六个人称（现在时 → 过去时），每行一条录音 ----------
// 例子动词：优先选一个不规则的（现在时 yo 不是「原形去词尾 + o」），更能看出变化；没有就用第一个
const regularYo = (w) => strip(w).split(' ')[0].replace(/se$/, '').replace(/(ar|er|ir|ír)$/, 'o');
const SAY_PRONOUN = ['yo', 'tú', 'él', 'nosotros', 'vosotros', 'ellos'];
const ZH_PERSON = ['我', '你', '他 / 她 / 您', '我们', '你们', '他们 / 她们 / 您们'];
export const conjTable = (words) => {
  const verbs = words.filter(canConjugate);
  if (!verbs.length) return null;
  const v = verbs.find((w) => !conjugate(w, 'pres', 0).replace(/^(no |me )/g, '').startsWith(regularYo(w))) || verbs[0];
  return {
    verb: strip(v),
    rows: PERSONS.map((p, i) => {
      const pres = conjugate(v, 'pres', i);
      const pret = conjugate(v, 'pret', i);
      // 录音：先读现在时，再读过去时（带主语），例如「yo salgo. yo salí.」
      return { text: `${p}：${pres} → ${pret}`, say: `${SAY_PRONOUN[i]} ${pres}. ${SAY_PRONOUN[i]} ${pret}.`, zh: ZH_PERSON[i] };
    })
  };
};

export const CONJ_INTRO =
  '西语动词要按主语换词尾。规则动词：-ar 现在时是 -o / -as / -a / -amos / -áis / -an，过去时是 -é / -aste / -ó / -amos / -asteis / -aron；-er 和 -ir 现在时是 -o / -es / -e / -emos（-imos）/ -éis（-ís）/ -en，过去时是 -í / -iste / -ió / -imos / -isteis / -ieron。很多常用动词不规则（tener → tengo、hacer → hice），有的会变词根（pensar → pienso、pedir → pido）。带 se 的动词把 me / te / se / nos / os / se 放在前面。下面是本格这个动词的变位，箭头左边是现在时，右边是过去时，点一下听录音；考试会考本格动词的变位。';
