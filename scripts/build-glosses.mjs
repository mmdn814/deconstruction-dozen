// 生成「单词释义（按学习者母语）」：src/data/glosses/<母语>/<要学的语言>/<主题>.txt，每行 `词|释义`。
// 目前自动生成的只有：英语母语 · 西语单词（英语释义直接取 scripts/wordsrc 的英语列）。
// 日语单词的英语释义是人工写的（src/data/glosses/en/ja/），这里只做格式和覆盖率检查。
// 用法：node scripts/build-glosses.mjs
import fs from 'fs';
import path from 'path';

const root = path.resolve('.');
const srcDir = path.join(root, 'scripts/wordsrc');
const outDir = path.join(root, 'src/data/glosses/en/es');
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

// 覆盖率检查：每个词表里的词都要有释义
for (const target of ['es', 'ja']) {
  const dir = path.join(root, 'src/data/glosses/en', target);
  if (!fs.existsSync(dir)) continue;
  let missing = 0;
  let count = 0;
  for (const file of fs.readdirSync(path.join(root, 'src/data/words', target)).filter((f) => f.endsWith('.txt'))) {
    const words = fs.readFileSync(path.join(root, 'src/data/words', target, file), 'utf8').split('\n').filter(Boolean).map((l) => l.split('|')[0].trim());
    const gfile = path.join(dir, file);
    const g = new Map(fs.existsSync(gfile) ? fs.readFileSync(gfile, 'utf8').split('\n').filter(Boolean).map((l) => l.split('|').map((x) => x.trim())) : []);
    for (const w of words) {
      count += 1;
      if (!g.get(w)) {
        missing += 1;
        if (missing <= 10) console.log(`  missing en/${target}/${file}: ${w}`);
      }
    }
  }
  console.log(`en/${target}: ${count - missing}/${count} words have an English gloss`);
}
