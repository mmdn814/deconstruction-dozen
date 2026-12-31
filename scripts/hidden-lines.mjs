// 列出隐藏题对话和第二部分主题格的每一句（给 scripts/hidden-audio.py 录音用）：node scripts/hidden-lines.mjs > /tmp/hidden.json
import { JA_HIDDEN } from '../src/data/boards/jaHidden.js';
import { rubyReading } from '../src/data/boards/skeletons.js';
import { PART2_CHAPTERS } from '../src/data/boards/ja2Themes.js';
import { EN_HIDDEN } from '../src/data/boards/enZhHidden.js';
import { EN_PART2_CHAPTERS } from '../src/data/boards/enZhThemes.js';
import { ES_HIDDEN } from '../src/data/boards/esZhHidden.js';
import { ES_PART2_CHAPTERS } from '../src/data/boards/esZhThemes.js';
import { conjTable } from '../src/lib/esConjugate.js';
import { conjTable as ptConjTable } from '../src/lib/ptConjugate.js';
import { PT_HIDDEN } from '../src/data/boards/ptZhHidden.js';
import { PT_PART2_CHAPTERS } from '../src/data/boards/ptZhThemes.js';
import { DE_HIDDEN } from '../src/data/boards/deZhHidden.js';
import { DE_PART2_CHAPTERS } from '../src/data/boards/deZhThemes.js';
import { conjTable as deConjTable } from '../src/lib/deConjugate.js';
import { caseTable } from '../src/lib/deCase.js';
import { skeletonSlug } from '../src/lib/skeletonAudio.js';

const rows = [];
Object.values(JA_HIDDEN)
  .filter((c) => c.type === 'dialog')
  .forEach((c) => c.lines.forEach((l, i) => rows.push({ path: `hidden/ja/${c.id}_${i}.mp3`, who: l.who, say: rubyReading(l.ja) })));
// 主题格的句子：用整句的假名读（汉字不会读错）
PART2_CHAPTERS.forEach((ch) => ch.squares.forEach((sq) => sq.lines.forEach((l) => rows.push({ path: `lines/ja/${skeletonSlug(l.ja)}.mp3`, who: 'me', say: l.kana }))));
// 英语（中文母语版）：隐藏题对话和主题格句子
Object.values(EN_HIDDEN)
  .filter((c) => c.type === 'dialog')
  .forEach((c) => c.lines.forEach((l, i) => rows.push({ path: `hidden/en/${c.id}_${i}.mp3`, who: l.who, say: l.ja, lang: 'en' })));
EN_PART2_CHAPTERS.forEach((ch) => ch.squares.forEach((sq) => sq.lines.forEach((l) => rows.push({ path: `lines/en/${skeletonSlug(l.en)}.mp3`, who: 'me', say: l.en, lang: 'en' }))));
// 西语（中文母语版）：隐藏题对话和主题格句子
Object.values(ES_HIDDEN)
  .filter((c) => c.type === 'dialog')
  .forEach((c) => c.lines.forEach((l, i) => rows.push({ path: `hidden/es/${c.id}_${i}.mp3`, who: l.who, say: l.ja, lang: 'es' })));
ES_PART2_CHAPTERS.forEach((ch) => ch.squares.forEach((sq) => sq.lines.forEach((l) => rows.push({ path: `lines/es/${skeletonSlug(l.es)}.mp3`, who: 'me', say: l.es, lang: 'es' }))));
// 西语动词格讲解卡上的变位表（每行：现在时 + 过去时）
ES_PART2_CHAPTERS.forEach((ch) => ch.squares.filter((sq) => sq.conj).forEach((sq) => conjTable(sq.words)?.rows.forEach((r) => rows.push({ path: `lines/es/${skeletonSlug(r.say)}.mp3`, who: 'me', say: r.say, lang: 'es' }))));
// 葡语（中文母语版）：隐藏题对话和主题格句子
Object.values(PT_HIDDEN)
  .filter((c) => c.type === 'dialog')
  .forEach((c) => c.lines.forEach((l, i) => rows.push({ path: `hidden/pt/${c.id}_${i}.mp3`, who: l.who, say: l.ja, lang: 'pt' })));
PT_PART2_CHAPTERS.forEach((ch) => ch.squares.forEach((sq) => sq.lines.forEach((l) => rows.push({ path: `lines/pt/${skeletonSlug(l.pt)}.mp3`, who: 'me', say: l.pt, lang: 'pt' }))));
PT_PART2_CHAPTERS.forEach((ch) => ch.squares.filter((sq) => sq.conj).forEach((sq) => ptConjTable(sq.words)?.rows.forEach((r) => rows.push({ path: `lines/pt/${skeletonSlug(r.say)}.mp3`, who: 'me', say: r.say, lang: 'pt' }))));
// 德语（中文母语版）：隐藏题对话和主题格句子
Object.values(DE_HIDDEN)
  .filter((c) => c.type === 'dialog')
  .forEach((c) => c.lines.forEach((l, i) => rows.push({ path: `hidden/de/${c.id}_${i}.mp3`, who: l.who, say: l.ja, lang: 'de' })));
DE_PART2_CHAPTERS.forEach((ch) => ch.squares.forEach((sq) => sq.lines.forEach((l) => rows.push({ path: `lines/de/${skeletonSlug(l.de)}.mp3`, who: 'me', say: l.de, lang: 'de' }))));
// 德语动词格的变位表、名词格的格变化表
DE_PART2_CHAPTERS.forEach((ch) => ch.squares.forEach((sq) => {
  if (sq.conj) deConjTable(sq.words)?.rows.forEach((r) => rows.push({ path: `lines/de/${skeletonSlug(r.say)}.mp3`, who: 'me', say: r.say, lang: 'de' }));
  if (sq.caseNouns?.length >= 4) caseTable(sq.caseNouns)?.rows.forEach((r) => rows.push({ path: `lines/de/${skeletonSlug(r.say)}.mp3`, who: 'me', say: r.say, lang: 'de' }));
}));
console.log(JSON.stringify(rows, null, 1));
