// 列出英语、西语、葡语、德语、日语棋盘骨架能造出来的全部句子（换词句、是非问句的正确回答、扩句的前后两句）。
//   node scripts/skeleton-sentences.mjs          输出 JSON：[{ lang, skel, text, slug }]
//   node scripts/skeleton-sentences.mjs --check  检查每句都有录音、没有多余的文件
import { existsSync, readdirSync } from 'node:fs';
import { EN_SKELETONS } from '../src/data/boards/enSkeletons.js';
import { ES_SKELETONS } from '../src/data/boards/esSkeletons.js';
import { PT_SKELETONS } from '../src/data/boards/ptSkeletons.js';
import { DE_SKELETONS } from '../src/data/boards/deSkeletons.js';
import { SKELETONS as JA_SKELETONS, answerOptions as jaAnswerOptions, rubyReading } from '../src/data/boards/skeletons.js';
import { skeletonSlug } from '../src/lib/skeletonAudio.js';

// 固定种子的随机数：骨架只提供随机抽词，抽 6 万次足够把几百种组合抽全
const seeded = (a) => () => {
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const rows = [];
for (const [lang, skeletons] of [['en', EN_SKELETONS], ['es', ES_SKELETONS], ['pt', PT_SKELETONS], ['de', DE_SKELETONS], ['ja', JA_SKELETONS]]) {
  const rng = seeded(1);
  const seen = new Map();
  // 只是振假名标法不同的同一句（〔送り|おくり〕ます / 〔送ります|おくります〕）算一句，用同一个录音
  const plainSeen = new Set();
  const plainOf = (x) => String(x).replace(/〔([^|〕]+)\|[^〕]+〕/g, '$1');
  const add = (text, skel) => {
    if (seen.has(text) || plainSeen.has(plainOf(text))) return;
    plainSeen.add(plainOf(text));
    seen.set(text, skel);
  };
  for (const s of Object.values(skeletons)) {
    const forms = [...new Set(Object.values(s.forms).flat())];
    for (let i = 0; i < 60000; i++) {
      const c = s.combo(rng);
      forms.forEach((f) => { const x = s.make(c, f); add(x.text ?? x.ja, s.id); });
      if (s.answers) [true, false].forEach((yes) => add((s.answerOptions || jaAnswerOptions)(c, yes, rng).correct, s.id));
    }
    s.expansions.forEach((e) => [e.base, e.good].forEach((x) => add(x, s.id)));
  }
  const slugs = new Map();
  for (const [text, skel] of [...seen].sort((a, b) => (a[0] < b[0] ? -1 : 1))) {
    const slug = skeletonSlug(text);
    if (slugs.has(slug)) throw new Error(`文件名重复：${slugs.get(slug)} / ${text}`);
    slugs.set(slug, text);
    // 日语：文字里有振假名标记〔漢字|かな〕，合成时用假名读，免得汉字读错
    rows.push({ lang, skel, text, slug, say: lang === 'ja' ? rubyReading(text) : text });
  }
}
if (process.argv.includes('--check')) {
  let bad = 0;
  for (const lang of ['en', 'es', 'pt', 'de', 'ja']) {
    const dir = new URL(`../public/audio/skeletons/${lang}/`, import.meta.url);
    const want = new Set(rows.filter((r) => r.lang === lang).map((r) => `${r.slug}.mp3`));
    const have = new Set(existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.mp3')) : []);
    const missing = [...want].filter((f) => !have.has(f));
    const extra = [...have].filter((f) => !want.has(f));
    bad += missing.length + extra.length;
    console.log(`${lang}：应有 ${want.size}，缺 ${missing.length}，多余 ${extra.length}`, missing.slice(0, 5), extra.slice(0, 5));
  }
  process.exitCode = bad ? 1 : 0;
} else console.log(JSON.stringify(rows));
