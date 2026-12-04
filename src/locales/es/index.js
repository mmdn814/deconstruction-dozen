// Español (para hispanohablantes): textos de la interfaz, paquete de explicaciones y traducciones de palabras (glosses/<idioma>/<tema>.txt).
import ui from './ui.js';
import zeroToOne from './content/zeroToOne.js';
import langMap from './content/langMap.js';
import sentences from './content/sentences.js';
import misc from './content/misc.js';
import ladder from './content/ladder.js';

export default {
  meta: { code: 'es', name: 'Español', speechLang: 'es-ES', aiName: 'Spanish (español)', htmlLang: 'es', beta: true, order: 4 },
  ui,
  content: { zeroToOne, langMap, sentences, ladder, ...misc }
};
