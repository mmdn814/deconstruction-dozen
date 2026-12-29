// 从 PDF 里取出文字（短文页上传用）。全部在浏览器里完成，文件不会上传到任何地方。
// pdf.js 比较大，只有用户真的选了 PDF 才加载。
// 扫描件（只有图片、没有文字层）取不出文字，返回 empty: true。

const MAX = 5000;

export const pdfToText = async (file, max = MAX) => {
  const [pdfjs, worker] = await Promise.all([import('pdfjs-dist/build/pdf.min.mjs'), import('pdfjs-dist/build/pdf.worker.min.mjs?url')]);
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const pages = [];
  let length = 0;
  for (let i = 1; i <= doc.numPages && length < max; i += 1) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    // 按行拼：hasEOL 表示这一块后面换行；日语、中文这类不用空格的文字，块之间不加空格
    let text = '';
    content.items.forEach((it) => {
      const s = it.str || '';
      const prev = text.slice(-1);
      const cjk = /[\u3040-\u30ff\u4e00-\u9fff]/;
      if (text && s && prev !== ' ' && prev !== '\n' && !(cjk.test(prev) && cjk.test(s[0]))) text += ' ';
      text += s;
      if (it.hasEOL) text += '\n';
    });
    pages.push(text);
    length += text.length;
  }
  let text = pages
    .join('\n\n')
    .replace(/(\p{L})-\n(\p{Ll})/gu, '$1$2') // 行尾断开的单词连回去：infor-\nmation → information
    .replace(/([^\n.!?。！？:：])\n(?!\n)/g, (m, c) => (/[\u3040-\u30ff\u4e00-\u9fff]/.test(c) ? c : `${c} `)) // 段落里的换行变成空格
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  const truncated = text.length > max || length >= max;
  if (text.length > max) text = text.slice(0, max);
  return { text, pages: doc.numPages, truncated, empty: !text.replace(/\s/g, '') };
};
