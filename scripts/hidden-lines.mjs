// 列出隐藏题对话和第二部分主题格的每一句（给 scripts/hidden-audio.py 录音用）：node scripts/hidden-lines.mjs > /tmp/hidden.json
import { JA_HIDDEN } from '../src/data/boards/jaHidden.js';
import { rubyReading } from '../src/data/boards/skeletons.js';
import { PART2_CHAPTERS } from '../src/data/boards/ja2Themes.js';
import { skeletonSlug } from '../src/lib/skeletonAudio.js';

const rows = [];
Object.values(JA_HIDDEN)
  .filter((c) => c.type === 'dialog')
  .forEach((c) => c.lines.forEach((l, i) => rows.push({ path: `hidden/ja/${c.id}_${i}.mp3`, who: l.who, say: rubyReading(l.ja) })));
// 主题格的句子：用整句的假名读（汉字不会读错）
PART2_CHAPTERS.forEach((ch) => ch.squares.forEach((sq) => sq.lines.forEach((l) => rows.push({ path: `lines/ja/${skeletonSlug(l.ja)}.mp3`, who: 'me', say: l.kana }))));
console.log(JSON.stringify(rows, null, 1));
