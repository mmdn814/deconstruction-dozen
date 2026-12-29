// 列出隐藏题对话的每一句（给 scripts/hidden-audio.py 录音用）：node scripts/hidden-lines.mjs > /tmp/hidden.json
import { JA_HIDDEN } from '../src/data/boards/jaHidden.js';
import { rubyReading } from '../src/data/boards/skeletons.js';

const rows = [];
Object.values(JA_HIDDEN)
  .filter((c) => c.type === 'dialog')
  .forEach((c) => c.lines.forEach((l, i) => rows.push({ file: `${c.id}_${i}.mp3`, who: l.who, say: rubyReading(l.ja) })));
console.log(JSON.stringify(rows, null, 1));
