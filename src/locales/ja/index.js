// 日本語（母語が日本語の学習者向け）：画面の文言、解説パック、単語の訳（glosses/<学ぶ言語>/<テーマ>.txt）。
import ui from './ui.js';
import zeroToOne from './content/zeroToOne.js';
import langMap from './content/langMap.js';
import sentences from './content/sentences.js';
import misc from './content/misc.js';
import ladder from './content/ladder.js';

export default {
  meta: { code: 'ja', name: '日本語', speechLang: 'ja-JP', aiName: 'Japanese (日本語)', htmlLang: 'ja', paren: ['（', '、', '）'], beta: true, order: 3 },
  ui,
  content: { zeroToOne, langMap, sentences, ladder, ...misc }
};
