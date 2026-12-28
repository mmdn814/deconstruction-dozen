// 列出每个单词录音该切成几个音节（拼读用），给 scripts/syllable-cuts.py 读。
// 输出 JSON：[{ lang, file, n }]；拆音节的规则和单词卡上显示的一样（src/lib/spell.js）。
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
      const units = lang === 'en' ? splitEnSyllables(r) : splitEsSyllables(key, lang);
      const n = units.filter((u) => !u.gap).length;
      if (n > 1) rows.push({ lang, file, n });
    }
  }
}
console.log(JSON.stringify(rows));
