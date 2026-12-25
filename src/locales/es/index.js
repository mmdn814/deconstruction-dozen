// Español (para hispanohablantes): textos de la interfaz, paquete de explicaciones y traducciones de palabras (glosses/<idioma>/<tema>.txt).
import ui from './ui.js';
import zeroToOne from './content/zeroToOne.js';
import langMap from './content/langMap.js';
import sentences from './content/sentences.js';
import misc from './content/misc.js';
import pt from './content/pt.js';
import ptDrills from './content/ptDrills.json';
import ladder from './content/ladder.js';

export default {
  meta: { code: 'es', name: 'Español', speechLang: 'es-ES', aiName: 'Spanish (español)', htmlLang: 'es', beta: true, order: 4 },
  ui,
  content: {
    zeroToOne: { ...zeroToOne, pt: pt.zeroToOne },
    langMap: { ...langMap, pt: pt.langMap },
    sentences: { ...sentences, core: { ...sentences.core, pt: pt.core }, legoHints: { ...sentences.legoHints, pt: pt.legoHints } },
    ladder,
    ...misc,
    // 巴西葡语：讲解、时态练习、场景人物和常用句子每课的提示（src/locales/<母语>/content/pt.js）
    drills: { ...misc.drills, pt: ptDrills, labels: { ...misc.drills.labels, pt: pt.labels }, expandNote: { ...misc.drills.expandNote, pt: pt.expandNote } },
    personas: { ...misc.personas, pt: pt.personas },
    ladderPt: pt.ladderNotes
  }
};
