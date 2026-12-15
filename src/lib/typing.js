// 日文输入法练习：罗马字 → 假名（和电脑、手机上的日文输入法一样的打法）。
// 规则：nn = ん（后面是 な行 以外的辅音时一个 n 也行；こんにちは 要打 konnnichiha），辅音打两遍 = っ，「-」= ー，「,」「.」「?」= 、。？
// 同一个假名常有几种打法（し = shi / si，つ = tsu / tu），都接受。

const BASE = {
  a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お',
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ', ca: 'か', cu: 'く', co: 'こ',
  ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
  sa: 'さ', si: 'し', shi: 'し', su: 'す', se: 'せ', so: 'そ',
  za: 'ざ', zi: 'じ', ji: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
  ta: 'た', ti: 'ち', chi: 'ち', tu: 'つ', tsu: 'つ', te: 'て', to: 'と',
  da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
  na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
  ha: 'は', hi: 'ひ', hu: 'ふ', fu: 'ふ', he: 'へ', ho: 'ほ',
  ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
  pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
  ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
  ya: 'や', yu: 'ゆ', yo: 'よ',
  ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
  wa: 'わ', wo: 'を', wi: 'うぃ', we: 'うぇ',
  fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ',
  she: 'しぇ', je: 'じぇ', che: 'ちぇ', thi: 'てぃ', dhi: 'でぃ',
  xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', la: 'ぁ', li: 'ぃ', lu: 'ぅ', le: 'ぇ', lo: 'ぉ',
  xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ',
  xtu: 'っ', ltu: 'っ', xtsu: 'っ', ltsu: 'っ', xwa: 'ゎ', lwa: 'ゎ'
};
// 拗音：き + ゃ → kya
const YOON = { k: 'き', g: 'ぎ', s: 'し', z: 'じ', j: 'じ', t: 'ち', c: 'ち', d: 'ぢ', n: 'に', h: 'ひ', b: 'び', p: 'ぴ', m: 'み', r: 'り' };
const SMALL = { a: 'ゃ', u: 'ゅ', o: 'ょ' };
Object.entries(YOON).forEach(([c, k]) => {
  Object.entries(SMALL).forEach(([v, s]) => {
    BASE[`${c}y${v}`] = k + s;
  });
});
['a', 'u', 'o'].forEach((v) => {
  BASE[`sh${v}`] = 'し' + SMALL[v];
  BASE[`ch${v}`] = 'ち' + SMALL[v];
  BASE[`j${v}`] = 'じ' + SMALL[v];
});
const PUNCT = { '-': 'ー', ',': '、', '.': '。', '?': '？', '!': '！' };
const PREFIX = new Set();
Object.keys(BASE).forEach((k) => {
  for (let i = 1; i < k.length; i++) PREFIX.add(k.slice(0, i));
});
const VOWEL = /[aiueo]/;

/** 罗马字 → 假名。返回 { kana: 已经转好的部分, pending: 还没打完的字母 } */
export const romajiToKana = (input) => {
  const s = String(input || '').toLowerCase();
  let out = '';
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (!/[a-z'\-,.?!]/.test(c)) {
      // 已经是假名（比如用了真正的日文输入法）或空格：原样保留，空格忽略
      if (c !== ' ') out += c;
      i += 1;
      continue;
    }
    if (PUNCT[c]) {
      out += PUNCT[c];
      i += 1;
      continue;
    }
    if (c === 'n') {
      const n1 = s[i + 1];
      if (n1 === undefined) return { kana: out, pending: 'n' };
      if (n1 === "'") {
        out += 'ん';
        i += 2;
        continue;
      }
      if (n1 === 'n') {
        // 和真实的输入法一样：nn 直接变成 ん（所以 こんにちは 要打 konnnichiha）
        out += 'ん';
        i += 2;
        continue;
      }
      if (!VOWEL.test(n1) && n1 !== 'y') {
        out += 'ん';
        i += 1;
        continue;
      }
    }
    // 辅音打两遍 = っ（kk、tt、ss…，以及 tch）
    if (c === s[i + 1] && /[bcdfghjklmpqrstvwxyz]/.test(c)) {
      out += 'っ';
      i += 1;
      continue;
    }
    if (c === 't' && s[i + 1] === 'c' && s[i + 2] === 'h') {
      out += 'っ';
      i += 1;
      continue;
    }
    let hit = false;
    for (let len = 4; len >= 1; len--) {
      const k = s.slice(i, i + len);
      if (k.length === len && BASE[k]) {
        out += BASE[k];
        i += len;
        hit = true;
        break;
      }
    }
    if (hit) continue;
    const rest = s.slice(i);
    if (PREFIX.has(rest)) return { kana: out, pending: rest };
    // 打不出假名的字母：原样留着，让学习者看到哪里错了
    out += c;
    i += 1;
  }
  return { kana: out, pending: '' };
};

export const toHira = (s) => String(s || '').replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
export const toKataStr = (s) => String(s || '').replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));

// 假名 → 推荐打法（提示用）：助词按写法打（は ha、を wo、へ he）
const PREFERRED = {};
Object.entries(BASE).forEach(([r, k]) => {
  if (!PREFERRED[k] || r.length < PREFERRED[k].length) PREFERRED[k] = r;
});
Object.assign(PREFERRED, { し: 'shi', ち: 'chi', つ: 'tsu', ふ: 'fu', じ: 'ji', を: 'wo', ぢ: 'di', づ: 'du', か: 'ka', く: 'ku', こ: 'ko' });
['a', 'u', 'o'].forEach((v) => {
  PREFERRED['し' + SMALL[v]] = `sh${v}`;
  PREFERRED['ち' + SMALL[v]] = `ch${v}`;
  PREFERRED['じ' + SMALL[v]] = `j${v}`;
});
const REV_PUNCT = Object.fromEntries(Object.entries(PUNCT).map(([a, b]) => [b, a]));
export const kanaToTyping = (kana) => {
  const s = toHira(kana);
  const units = [];
  for (let i = 0; i < s.length; ) {
    const two = s.slice(i, i + 2);
    if (PREFERRED[two]) {
      units.push(PREFERRED[two]);
      i += 2;
    } else {
      units.push(s[i]);
      i += 1;
    }
  }
  return units
    .map((u, i) => {
      if (u === 'っ') {
        const next = units[i + 1];
        const r = next && (PREFERRED[next] || next);
        return r && /^[a-z]/.test(r) ? r[0] : 'xtu';
      }
      if (u === 'ん') {
        // 后面是辅音（y 除外）时打一个 n 就够了；后面是元音、y 或者在最后，要打 nn
        const next = units[i + 1];
        const r = next && (PREFERRED[next] || next);
        return r && /^[bcdfghjkmprstvwz]/.test(r) ? 'n' : 'nn';
      }
      if (REV_PUNCT[u]) return REV_PUNCT[u];
      return PREFERRED[u] || u;
    })
    .join('');
};

/**
 * 检查打到哪里了。target 是要打出的读音（可以有片假名、标点）。
 * 返回 { shown: 要显示的假名（按目标的平 / 片假名写法）, ok: 到目前为止都对, done: 打完了, at: 第一个错的位置 }
 */
export const checkTyping = (raw, target) => {
  const { kana, pending } = romajiToKana(raw);
  const want = toHira(target);
  const got = toHira(kana);
  // 照着目标的写法显示：目标那一位是片假名，就显示片假名
  const shown = [...got].map((ch, i) => (/[ァ-ヶー]/.test(target[i] || '') && ch !== 'ー' ? toKataStr(ch) : ch)).join('');
  let at = -1;
  for (let i = 0; i < got.length; i++) {
    if (got[i] !== want[i]) {
      at = i;
      break;
    }
  }
  const ok = at < 0 && got.length <= want.length;
  // 最后一个字是 ん 时，只打一个 n 也算打完（输入法里按回车就确定了）
  const done = ok && ((got === want && !pending) || (pending === 'n' && got + 'ん' === want));
  return { shown, pending, ok, done, at };
};
