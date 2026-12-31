// 葡语（巴西）动词变位：现在时和过去时（pretérito perfeito）。
// 巴西日常说 você / vocês，动词形式和 ele / eles 一样，所以只有四种形式：eu、você·ele·ela、nós、vocês·eles·elas（不教 tu、vós）。
// 覆盖规则动词、常见不规则动词、词根变化（sinto、durmo、subo → sobe）、拼写变化（conheço、protejo、fiquei、paguei、comecei）和自反动词（巴西口语放在动词前：eu me levanto）。
// 用在葡语飞行棋（中文母语版）动词格的变位练习；词组（pôr a mesa、dar de comer）变第一个动词，后面原样保留。

export const PERSONS = ['eu', 'você / ele / ela', 'nós', 'vocês / eles / elas'];
export const TENSES = { pres: '现在时', pret: '过去时' };
const REFL = ['me', 'se', 'nos', 'se'];

// 整个变位不规则的动词（eu / ele / nós / eles）
const FULL = {
  ser: { pres: ['sou', 'é', 'somos', 'são'], pret: ['fui', 'foi', 'fomos', 'foram'] },
  ir: { pres: ['vou', 'vai', 'vamos', 'vão'], pret: ['fui', 'foi', 'fomos', 'foram'] },
  estar: { pres: ['estou', 'está', 'estamos', 'estão'], pret: ['estive', 'esteve', 'estivemos', 'estiveram'] },
  ter: { pres: ['tenho', 'tem', 'temos', 'têm'], pret: ['tive', 'teve', 'tivemos', 'tiveram'] },
  haver: { pres: ['hei', 'há', 'havemos', 'hão'], pret: ['houve', 'houve', 'houvemos', 'houveram'] },
  fazer: { pres: ['faço', 'faz', 'fazemos', 'fazem'], pret: ['fiz', 'fez', 'fizemos', 'fizeram'] },
  dizer: { pres: ['digo', 'diz', 'dizemos', 'dizem'], pret: ['disse', 'disse', 'dissemos', 'disseram'] },
  trazer: { pres: ['trago', 'traz', 'trazemos', 'trazem'], pret: ['trouxe', 'trouxe', 'trouxemos', 'trouxeram'] },
  poder: { pres: ['posso', 'pode', 'podemos', 'podem'], pret: ['pude', 'pôde', 'pudemos', 'puderam'] },
  querer: { pres: ['quero', 'quer', 'queremos', 'querem'], pret: ['quis', 'quis', 'quisemos', 'quiseram'] },
  saber: { pres: ['sei', 'sabe', 'sabemos', 'sabem'], pret: ['soube', 'soube', 'soubemos', 'souberam'] },
  caber: { pres: ['caibo', 'cabe', 'cabemos', 'cabem'], pret: ['coube', 'coube', 'coubemos', 'couberam'] },
  pôr: { pres: ['ponho', 'põe', 'pomos', 'põem'], pret: ['pus', 'pôs', 'pusemos', 'puseram'] },
  ver: { pres: ['vejo', 'vê', 'vemos', 'veem'], pret: ['vi', 'viu', 'vimos', 'viram'] },
  vir: { pres: ['venho', 'vem', 'vimos', 'vêm'], pret: ['vim', 'veio', 'viemos', 'vieram'] },
  dar: { pres: ['dou', 'dá', 'damos', 'dão'], pret: ['dei', 'deu', 'demos', 'deram'] },
  ler: { pres: ['leio', 'lê', 'lemos', 'leem'], pret: ['li', 'leu', 'lemos', 'leram'] },
  crer: { pres: ['creio', 'crê', 'cremos', 'creem'], pret: ['cri', 'creu', 'cremos', 'creram'] },
  rir: { pres: ['rio', 'ri', 'rimos', 'riem'], pret: ['ri', 'riu', 'rimos', 'riram'] },
  sorrir: { pres: ['sorrio', 'sorri', 'sorrimos', 'sorriem'], pret: ['sorri', 'sorriu', 'sorrimos', 'sorriram'] },
  valer: { pres: ['valho', 'vale', 'valemos', 'valem'] },
  ouvir: { pres: ['ouço', 'ouve', 'ouvimos', 'ouvem'] },
  pedir: { pres: ['peço', 'pede', 'pedimos', 'pedem'] },
  medir: { pres: ['meço', 'mede', 'medimos', 'medem'] },
  perder: { pres: ['perco', 'perde', 'perdemos', 'perdem'] },
  subir: { pres: ['subo', 'sobe', 'subimos', 'sobem'] },
  fugir: { pres: ['fujo', 'foge', 'fugimos', 'fogem'] },
  dormir: { pres: ['durmo', 'dorme', 'dormimos', 'dormem'] },
  cobrir: { pres: ['cubro', 'cobre', 'cobrimos', 'cobrem'] },
  descobrir: { pres: ['descubro', 'descobre', 'descobrimos', 'descobrem'] },
  tossir: { pres: ['tusso', 'tosse', 'tossimos', 'tossem'] },
  construir: { pres: ['construo', 'constrói', 'construímos', 'constroem'] },
  destruir: { pres: ['destruo', 'destrói', 'destruímos', 'destroem'] },
  odiar: { pres: ['odeio', 'odeia', 'odiamos', 'odeiam'] },
  progredir: { pres: ['progrido', 'progride', 'progredimos', 'progridem'] },
  agredir: { pres: ['agrido', 'agride', 'agredimos', 'agridem'] },
  despedir: { pres: ['despeço', 'despede', 'despedimos', 'despedem'] },
  impedir: { pres: ['impeço', 'impede', 'impedimos', 'impedem'] },
  proibir: { pres: ['proíbo', 'proíbe', 'proibimos', 'proíbem'] },
  reunir: { pres: ['reúno', 'reúne', 'reunimos', 'reúnem'] }
};
// 现在时 eu 的 o → u（engolir → engulo，engole）
const O_U = ['engolir', 'encobrir'];
// 现在时 ele / eles 的 u → o（sacudir → sacode，sacodem）
const U_O = ['sacudir', 'acudir', 'consumir', 'sumir', 'cuspir'];
// 带前缀的复合动词：按词根动词变（propor = pro + pôr，conter = con + ter）
const COMPOUND = [
  ['pôr', ['propor', 'supor', 'compor', 'dispor', 'repor', 'expor', 'impor', 'opor']],
  ['ter', ['conter', 'manter', 'obter', 'deter', 'reter', 'entreter']],
  ['fazer', ['desfazer', 'refazer', 'satisfazer']],
  ['vir', ['convir', 'intervir', 'provir']],
  ['ver', ['rever', 'prever']],
  ['dizer', ['desdizer', 'predizer']]
];
// 复合动词加了前缀后，单音节形式的重音要变（tem → contém，têm → contêm，põe 不变）
const COMPOUND_FIX = { tem: 'tém', vem: 'vém' };
const baseOf = (inf) => {
  for (const [base, list] of COMPOUND) if (list.includes(inf)) return { base, prefix: inf.slice(0, inf.length - (base === 'pôr' ? 3 : base.length)) };
  return { base: inf, prefix: '' };
};
// 现在时只有 eu 的词根元音变：e → i（sentir → sinto）
const E_I = ['sentir', 'servir', 'preferir', 'repetir', 'vestir', 'seguir', 'conseguir', 'perseguir', 'mentir', 'divertir', 'competir', 'advertir', 'ferir', 'sugerir', 'refletir', 'investir', 'conferir', 'digerir', 'despir', 'consentir', 'convergir'];

const ENDS = {
  ar: { pres: ['o', 'a', 'amos', 'am'], pret: ['ei', 'ou', 'amos', 'aram'] },
  er: { pres: ['o', 'e', 'emos', 'em'], pret: ['i', 'eu', 'emos', 'eram'] },
  ir: { pres: ['o', 'e', 'imos', 'em'], pret: ['i', 'iu', 'imos', 'iram'] }
};
const changeLast = (stem, from, to) => {
  const i = stem.lastIndexOf(from);
  return i < 0 ? stem : stem.slice(0, i) + to + stem.slice(i + from.length);
};

/** 单个动词（原形，不带 -se）的变位；p：0 eu、1 você/ele/ela、2 nós、3 vocês/eles/elas */
export const conjugateVerb = (inf, tense, p) => {
  const { base, prefix } = baseOf(inf);
  const full = FULL[base]?.[tense];
  if (full) {
    const f = full[p];
    return prefix + (prefix && COMPOUND_FIX[f] ? COMPOUND_FIX[f] : f);
  }
  const m = base.match(/^(.*)(ar|er|ir)$/);
  if (!m) return null;
  const [, stem, cls] = m;
  const end = ENDS[cls][tense][p];
  if (tense === 'pres') {
    // -air（sair、cair）：saio / sai / saímos / saem
    if (/air$/.test(base)) return [stem + 'io', stem + 'i', stem + 'ímos', stem + 'em'][p].replace(/^/, prefix);
    // -uir（incluir、possuir）：incluo / inclui / incluímos / incluem
    if (/uir$/.test(base) && !/guir$/.test(base)) return prefix + [stem + 'o', stem + 'i', stem + 'ímos', stem + 'em'][p];
    // -ear（passear、pentear）：passeio / passeia / passeamos / passeiam
    if (/ear$/.test(base) && p !== 2) return prefix + stem + 'i' + end;
    // -oer（doer、moer）：dói
    if (/oer$/.test(base)) return prefix + [stem + 'o', stem + 'i', stem + 'emos', stem + 'em'][p].replace(/oi$/, 'ói');
    if ((p === 1 || p === 3) && U_O.includes(base)) return prefix + changeLast(stem, 'u', 'o') + end;
    if (p === 0) {
      let s = stem;
      if (E_I.includes(base)) s = changeLast(s, 'e', 'i');
      if (O_U.includes(base)) s = changeLast(s, 'o', 'u');
      if (/guir$/.test(base)) return prefix + s.slice(0, -1) + 'o';
      if (/cer$|cir$/.test(base)) return prefix + s.slice(0, -1) + 'ço';
      if (/g(er|ir)$/.test(base)) return prefix + s.slice(0, -1) + 'jo';
      return prefix + s + 'o';
    }
    return prefix + stem + end;
  }
  // 过去时
  if (/air$/.test(base)) return prefix + [stem + 'í', stem + 'iu', stem + 'ímos', stem + 'íram'][p];
  if (/uir$/.test(base) && !/guir$/.test(base)) return prefix + [stem + 'í', stem + 'iu', stem + 'ímos', stem + 'íram'][p];
  if (p === 0 && cls === 'ar') {
    if (/c$/.test(stem)) return prefix + stem.slice(0, -1) + 'quei';
    if (/g$/.test(stem)) return prefix + stem + 'uei';
    if (/ç$/.test(stem)) return prefix + stem.slice(0, -1) + 'cei';
  }
  return prefix + stem + end;
};

const strip = (w) => String(w).replace(/\s*\(.*?\)\s*/g, ' ').trim();
// 只有第三人称的动词、意思不完整的词组，不出变位题
const SKIP = new Set(['chover', 'nevar', 'doer', 'acontecer', 'esperar que', 'ter a intenção', 'fazer lembrar', 'tem', 'dói aqui', 'não funciona']);

/** 词表里的一条（可能带 -se、带后面的词）→ { inf, refl, rest }；不能变位的返回 null */
export const parseVerb = (word) => {
  const w = strip(word);
  if (SKIP.has(w)) return null;
  const parts = w.split(' ');
  const head = parts[0] || '';
  const m = head.match(/^([a-záéíóúâêôãõç]*?(ar|er|ir|or|ôr))(-se)?$/);
  if (!m) return null;
  return { inf: m[1], refl: !!m[3], rest: parts.slice(1).join(' ') };
};

/** 整条的变位，例如 levantar-se → me levanto，pôr a mesa → ponho a mesa */
export const conjugate = (word, tense, p) => {
  const v = parseVerb(word);
  if (!v) return null;
  const f = conjugateVerb(v.inf, tense, p);
  if (!f) return null;
  return [v.refl ? REFL[p] : '', f, v.rest].filter(Boolean).join(' ');
};

export const canConjugate = (word) => !!parseVerb(word);

// ---------- 讲解卡上的变位表：本格挑一个动词，四个人称（现在时 → 过去时），每行一条录音 ----------
const regularEu = (w) => strip(w).split(' ')[0].replace(/-se$/, '').replace(/(ar|er|ir)$/, 'o');
const SAY_PRONOUN = ['eu', 'ele', 'nós', 'eles'];
const ZH_PERSON = ['我', '你 / 他 / 她', '我们', '你们 / 他们 / 她们'];
export const conjTable = (words) => {
  const verbs = words.filter(canConjugate);
  if (!verbs.length) return null;
  const v = verbs.find((w) => !conjugate(w, 'pres', 0).replace(/^me /, '').startsWith(regularEu(w))) || verbs[0];
  return {
    verb: strip(v),
    rows: PERSONS.map((p, i) => {
      const pres = conjugate(v, 'pres', i);
      const pret = conjugate(v, 'pret', i);
      return { text: `${p}：${pres} → ${pret}`, say: `${SAY_PRONOUN[i]} ${pres}. ${SAY_PRONOUN[i]} ${pret}.`, zh: ZH_PERSON[i] };
    })
  };
};

export const CONJ_INTRO =
  '葡语动词要按主语换词尾。巴西日常说 você（你）和 vocês（你们），动词形式和 ele / eles 一样，所以只要记四种：eu、você / ele / ela、nós、vocês / eles / elas。规则动词：-ar 现在时是 -o / -a / -amos / -am，过去时是 -ei / -ou / -amos / -aram；-er 现在时是 -o / -e / -emos / -em，过去时是 -i / -eu / -emos / -eram；-ir 现在时是 -o / -e / -imos / -em，过去时是 -i / -iu / -imos / -iram。很多常用动词不规则（ter → tenho、fazer → fiz），有的只有 eu 变词根（sentir → sinto、dormir → durmo）。带 -se 的动词，巴西口语把 me / se / nos / se 放在动词前面。下面是本格这个动词的变位，箭头左边是现在时，右边是过去时，点一下听录音；考试会考本格动词的变位。';
