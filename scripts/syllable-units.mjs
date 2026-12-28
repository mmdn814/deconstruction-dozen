// 列出拼读要用的「分音节录音」：每个多音节单词一条，给 scripts/spell-audio.py 读。
// 输出 JSON：[{ lang, file, n, text }]
//   file：单词录音的文件名（分音节录音用同一个名字，放在 public/audio/spell/<语言>/）
//   n：音节个数（和单词卡上显示的一样，规则在 src/lib/spell.js）
//   text：交给语音合成的文字，音节之间用句号隔开，例如 "ne. ce. si. to."（用逗号的话，短音节常被连成一个词读）
// 英语不录分音节：英语的弱读音节单独念出来一定走样（information 的 fə），语音服务也不能按音标读，
// 所以英语拼读是把整词放慢读一遍再正常读一遍。英语这里只输出 { lang, file, n, word: true }，
// spell-audio.py 在整词录音里找音节之间的低谷，用来在慢读时高亮正在读的音节。
import fs from 'node:fs';
import { splitEnSyllables, splitEsSyllables } from '../src/lib/spell.js';

const index = JSON.parse(fs.readFileSync('src/data/wordAudioIndex.json', 'utf8'));
const clean = (w) => String(w || '').split('(')[0].split('（')[0].replace(/[.,!?;:"'~]/g, '').trim();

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
      if (lang === 'en') rows.push({ lang, file, n: units.length, word: true });
      else rows.push({ lang, file, n: units.length, text: `${units.map((u) => u.k.toLowerCase()).join('. ')}.` });
    }
  }
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) console.log(JSON.stringify(rows));
