// 生成并检查「单词释义（按学习者母语）」：src/locales/<母语>/glosses/<要学的语言>/<主题>.txt，每行 `词|释义`。
//
// 英语和西语单词共用 scripts/wordsrc/<主题>.txt（每行 `英语|西语|中文`），所以有三份可以自动生成：
//   en/es：西语单词的英语释义 = 英语列
//   es/en：英语单词的西语释义 = 西语列
//   ja/es：西语单词的日语释义 = 同一行英语单词的日语释义（src/locales/ja/glosses/en/，人工写）
// 人工写的：en/ja（日语单词的英语释义）、ja/en（英语单词的日语释义）、es/ja（日语单词的西语释义）。
// 用法：node scripts/build-glosses.mjs
import fs from 'fs';
import path from 'path';

const root = path.resolve('.');
const srcDir = path.join(root, 'scripts/wordsrc');
const localeDir = (native, target) => path.join(root, 'src/locales', native, 'glosses', target);
const cleanEn = (en) => en.replace(/\s*\((n|v|adj|adv)\.\)\s*$/, '');
const readGloss = (file) =>
  fs.existsSync(file)
    ? new Map(fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => {
        const k = l.indexOf('|');
        return [l.slice(0, k).trim(), l.slice(k + 1).trim()];
      }))
    : null;

const totals = { 'en/es': 0, 'es/en': 0, 'ja/es': 0 };
for (const file of fs.readdirSync(srcDir).filter((f) => f.endsWith('.txt')).sort()) {
  const rows = fs.readFileSync(path.join(srcDir, file), 'utf8').split('\n').filter((l) => l.trim()).map((l) => l.split('|').map((x) => x.trim()));
  const jaOfEn = readGloss(path.join(localeDir('ja', 'en'), file));
  const out = { 'en/es': [], 'es/en': [], 'ja/es': [] };
  const seenEs = new Set();
  const seenEn = new Set();
  for (const [en, es] of rows) {
    if (!seenEs.has(es)) {
      seenEs.add(es);
      out['en/es'].push(`${es}|${cleanEn(en)}`);
      if (jaOfEn?.get(en)) out['ja/es'].push(`${es}|${jaOfEn.get(en)}`);
    }
    if (!seenEn.has(en)) {
      seenEn.add(en);
      out['es/en'].push(`${en}|${es}`);
    }
  }
  for (const [key, lines] of Object.entries(out)) {
    if (!lines.length) continue;
    const [native, target] = key.split('/');
    fs.mkdirSync(localeDir(native, target), { recursive: true });
    fs.writeFileSync(path.join(localeDir(native, target), file), lines.join('\n') + '\n');
    totals[key] += lines.length;
  }
}
console.log(Object.entries(totals).map(([k, n]) => `${k}: ${n} glosses generated`).join(', '));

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
