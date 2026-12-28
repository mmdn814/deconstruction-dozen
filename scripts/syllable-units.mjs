// 列出拼读要用的「分音节录音」：每个多音节单词一条，给 scripts/spell-audio.py 读。
// 输出 JSON：[{ lang, file, n, text }]
//   file：单词录音的文件名（分音节录音用同一个名字，放在 public/audio/spell/<语言>/）
//   n：音节个数（和单词卡上显示的一样，规则在 src/lib/spell.js）
//   text：交给语音合成的文字，音节之间用句号隔开，例如 "ne. ce. si. to."（用逗号的话，短音节常被连成一个词读）
// 英语的拼写和读音对不上（information 拆开读成 ma、tion 就错了），所以英语按音标音节转写成
// 容易读对的拼法：/ɪn·fə·meɪ·ʃən/ → "in. fuh. may. shun."
import fs from 'node:fs';
import { splitEnSyllables, splitEsSyllables } from '../src/lib/spell.js';

const index = JSON.parse(fs.readFileSync('src/data/wordAudioIndex.json', 'utf8'));
const clean = (w) => String(w || '').split('(')[0].split('（')[0].replace(/[.,!?;:"'~]/g, '').trim();

// ---------- 英语：音标音节 → 读音拼写 ----------
const IPA = ['tʃ', 'dʒ', 'eɪ', 'aɪ', 'ɔɪ', 'aʊ', 'oʊ', 'əʊ', 'ɪə', 'eə', 'ʊə', 'ɜːr', 'ɜː', 'ər', 'iː', 'uː', 'ɑː', 'ɔː'];
const VOWEL = /^(eɪ|aɪ|ɔɪ|aʊ|oʊ|əʊ|ɪə|eə|ʊə|ɜːr|ɜː|ər|iː|uː|ɑː|ɔː|[aeiouæɑɒɔəɛɜɪʊʌ])/;
const CONS = { θ: 'th', ð: 'th', ʃ: 'sh', ʒ: 'zh', ŋ: 'ng', j: 'y', ɡ: 'g', tʃ: 'ch', dʒ: 'j', ɹ: 'r', ʔ: '' };
const tokens = (s) => {
  const out = [];
  for (let i = 0; i < s.length; ) {
    if ('ˈˌ.ː'.includes(s[i])) {
      i += 1;
      continue;
    }
    const t = IPA.find((u) => s.startsWith(u, i)) || s[i];
    out.push(t);
    i += t.length;
  }
  return out;
};
const vowelSpell = (v, onset, coda) => {
  const closed = coda.length > 0;
  switch (v) {
    case 'iː': case 'i': return 'ee';
    case 'ɪ': return closed ? 'i' : 'ih';
    case 'e': case 'ɛ': return closed ? 'e' : 'eh';
    case 'æ': case 'a': return closed ? 'a' : 'aa';
    case 'ʌ': case 'ə': return closed ? 'u' : 'uh';
    case 'ɒ': return closed ? 'o' : 'aw';
    case 'ɑː': case 'ɑ': return 'ah';
    case 'ɔː': case 'ɔ': return 'aw';
    case 'ʊ': case 'uː': case 'u': return 'oo';
    case 'ɜː': case 'ɜːr': case 'ər': case 'ɜ': return 'er';
    case 'eɪ': return 'ay';
    case 'aɪ': return !onset ? 'eye' : closed ? 'igh' : 'y';
    case 'ɔɪ': return 'oy';
    case 'aʊ': return 'ow';
    case 'oʊ': case 'əʊ': case 'o': return 'oh';
    case 'ɪə': return 'eer';
    case 'eə': return 'air';
    case 'ʊə': return 'oor';
    default: return v;
  }
};
export const respellIpaSyllable = (syl) => {
  const t = tokens(syl);
  const isV = (x) => VOWEL.test(x);
  const vs = t.map((x, i) => (isV(x) ? i : -1)).filter((i) => i >= 0);
  if (!vs.length) return t.map((x) => CONS[x] ?? x).join('');
  // 只有一个元音、后面只跟一个辅音的 aɪ：taɪm → tyme
  if (vs.length === 1 && t[vs[0]] === 'aɪ' && vs[0] > 0 && t.length - vs[0] - 1 === 1 && /^[ptkbdgfvszmnl]$/.test(CONS[t[vs[0] + 1]] ?? t[vs[0] + 1])) {
    return t.slice(0, vs[0]).map((x) => CONS[x] ?? x).join('') + 'y' + (CONS[t[vs[0] + 1]] ?? t[vs[0] + 1]) + 'e';
  }
  return t
    .map((x, i) => {
      if (!isV(x)) return CONS[x] ?? x;
      const closed = i + 1 < t.length && !isV(t[i + 1]);
      return vowelSpell(x, i > 0 ? 'x' : '', closed ? 'x' : '');
    })
    .join('');
};

const rows = [];
for (const lang of ['en', 'es', 'pt', 'de']) {
  const dir = `src/data/words/${lang}`;
  const seen = new Set();
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.txt'))) {
    for (const line of fs.readFileSync(`${dir}/${f}`, 'utf8').split('\n')) {
      if (!line.trim() || line.startsWith('#')) continue;
      const [w, r] = line.split('|');
      const key = clean(w);
      const file = index[lang]?.[key];
      if (!file || seen.has(file)) continue;
      seen.add(file);
      const units = (lang === 'en' ? splitEnSyllables(r) : splitEsSyllables(key, lang)).filter((u) => !u.gap);
      if (units.length < 2) continue;
      const parts = units.map((u) => (lang === 'en' ? respellIpaSyllable(u.k) : u.k.toLowerCase()));
      rows.push({ lang, file, n: units.length, text: `${parts.join('. ')}.` });
    }
  }
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) console.log(JSON.stringify(rows));
