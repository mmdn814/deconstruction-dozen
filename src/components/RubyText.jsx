// 振假名：把「〔漢字|かな〕」显示成汉字上方带小字读音。其余文字原样显示。
import React from 'react';

export const RubyText = ({ text, rtClass = 'text-[0.5em] font-bold text-rose-600' }) => {
  const s = String(text ?? '');
  if (!s.includes('〔')) return s;
  const out = [];
  let last = 0;
  const re = /〔([^|〕]+)\|([^〕]+)〕/g;
  let m;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    out.push(
      <ruby key={m.index}>
        {m[1]}
        <rt className={rtClass}>{m[2]}</rt>
      </ruby>
    );
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return <>{out}</>;
};
