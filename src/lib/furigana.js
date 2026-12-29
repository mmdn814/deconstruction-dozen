// 整句的假名读音 → 只标在汉字上的振假名：私は学生です + わたしはがくせいです → 〔私|わたし〕は〔学生|がくせい〕です
// 做法：把句子切成「汉字段」和「其他（假名、标点）段」，其他段按原样在读音里找，汉字段取中间的读音。
// 对不上（读音和句子不一致）时，退回整句标读音。
const KANJI = /[\u3400-\u9fff\u3005々〆ヶ]/;
const toHira = (s) => s.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const alignRuby = (ja, kana) => {
  if (!kana || kana === ja) return ja;
  if (!KANJI.test(ja)) return ja;
  const runs = [];
  for (const ch of ja) {
    const k = KANJI.test(ch);
    if (runs.length && runs[runs.length - 1].k === k) runs[runs.length - 1].t += ch;
    else runs.push({ k, t: ch });
  }
  const pattern = runs.map((r) => (r.k ? '(.+?)' : `(${esc(toHira(r.t))})`)).join('');
  const m = new RegExp(`^${pattern}$`).exec(toHira(kana));
  if (!m) return `〔${ja}|${kana}〕`;
  return runs.map((r, i) => (r.k ? `〔${r.t}|${m[i + 1]}〕` : r.t)).join('');
};
