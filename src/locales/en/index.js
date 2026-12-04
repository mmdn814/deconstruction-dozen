// English native locale: UI text, content pack and word glosses (glosses/<target>/<theme>.txt).
import ui from './ui.js';
import zeroToOne from './content/zeroToOne.js';
import langMap from './content/langMap.js';
import sentences from './content/sentences.js';
import misc from './content/misc.js';

export default {
  meta: { code: 'en', name: 'English', speechLang: 'en-US', aiName: 'English', htmlLang: 'en', order: 2 },
  ui,
  content: { zeroToOne, langMap, sentences, ...misc }
};
