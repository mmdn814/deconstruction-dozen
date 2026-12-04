// 生成并检查「单词释义（按学习者母语）」：src/locales/<母语>/glosses/<要学的语言>/<主题>.txt，每行 `词|释义`。
// 目前自动生成的只有：英语母语 · 西语单词（英语释义直接取 scripts/wordsrc 的英语列）。
// 日语单词的英语释义是人工写的（src/locales/en/glosses/ja/），这里只做格式和覆盖率检查。
// 用法：node scripts/build-glosses.mjs
import fs from 'fs';
import path from 'path';

const root = path.resolve('.');
const srcDir = path.join(root, 'scripts/wordsrc');
const outDir = path.join(root, 'src/locales/en/glosses/es');
fs.mkdirSync(outDir, { recursive: true });

let total = 0;
for (const file of fs.readdirSync(srcDir).filter((f) => f.endsWith('.txt')).sort()) {
  const seen = new Set();
  const lines = [];
  for (const line of fs.readFileSync(path.join(srcDir, file), 'utf8').split('\n')) {
    if (!line.trim()) continue;
    const [en, es] = line.split('|').map((x) => x.trim());
    if (seen.has(es)) continue;
    seen.add(es);
    lines.push(`${es}|${en.replace(/\s*\((n|v|adj|adv)\.\)\s*$/, '')}`);
  }
  fs.writeFileSync(path.join(outDir, file), lines.join('\n') + '\n');
  total += lines.length;
}
console.log(`en/es: ${total} glosses`);

// 覆盖率检查：每种母语、每门要学的语言，词表里的每个词都要有释义，并且行号对齐
const localesDir = path.join(root, 'src/locales');
for (const native of fs.readdirSync(localesDir).sort()) {
  const gdir = path.join(localesDir, native, 'glosses');
  if (!fs.existsSync(gdir)) continue;
  for (const target of fs.readdirSync(gdir).sort()) {
    let missing = 0;
    let misaligned = 0;
    let count = 0;
    const wdir = path.join(root, 'src/data/words', target);
    for (const file of fs.readdirSync(wdir).filter((f) => f.endsWith('.txt'))) {
      const words = fs.readFileSync(path.join(wdir, file), 'utf8').split('\n').filter(Boolean).map((l) => l.split('|')[0].trim());
      const gfile = path.join(gdir, target, file);
      const rows = fs.existsSync(gfile) ? fs.readFileSync(gfile, 'utf8').split('\n').filter(Boolean).map((l) => {
        const k = l.indexOf('|');
        return [l.slice(0, k).trim(), l.slice(k + 1).trim()];
      }) : [];
      const g = new Map(rows);
      words.forEach((w, i) => {
        count += 1;
        if (!g.get(w)) {
          missing += 1;
          if (missing <= 10) console.log(`  missing ${native}/${target}/${file}: ${w}`);
        } else if (rows[i]?.[0] !== w) {
          misaligned += 1;
          if (misaligned <= 5) console.log(`  line ${i + 1} not aligned ${native}/${target}/${file}: ${w}`);
        }
      });
    }
    console.log(`${native}/${target}: ${count - missing}/${count} words have a gloss${misaligned ? `, ${misaligned} lines out of order` : ''}`);
  }
}
