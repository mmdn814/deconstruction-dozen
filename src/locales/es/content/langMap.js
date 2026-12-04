// Paquete en español · Mapa del idioma (láminas de la vista general)
// en: se superpone a MAP_EN de src/data/langMapEn.js
// ja: se superpone a las exportaciones de src/data/langMapJa.js
// Los arrays se emparejan por posición; null conserva el valor original.

const cn = (list) => list.map((x) => ({ cn: x }));
const pair = (list) => list.map((x) => (x === null ? null : [null, x]));
const label = (name, glossList) => [name, ...pair(glossList)];

export default {
  en: {
    posters: [
      {
        title: 'Los 44 sonidos del inglés',
        note: 'En inglés la escritura y la pronunciación no coinciden, así que conviene aprender el AFI. Los símbolos grandes en rojo y negro son los sonidos: tócalos para oírlos; toca la derecha para oír una palabra de ejemplo.',
        blocks: [null]
      },
      {
        title: 'Las frases inglesas en un minuto',
        note: 'Los bloques de color son palabras; los recuadros grises punteados son palabras pequeñas como artículos y preposiciones. Toca una palabra para oírla, o la traducción para oír la frase entera.',
        blocks: [
          {
            lines: [
              { cn: 'Bebí cerveza.' },
              { cn: 'Bebí cerveza fría.' },
              { cn: 'Bebí cerveza fría con un amigo.' },
              { cn: 'Bebí cerveza fría con un amigo en el bar.' },
              { cn: 'Bebí cerveza fría con un amigo en el bar a las 8 de la noche.' }
            ],
            foot: 'El orden es fijo: quién → hace → qué → con quién → dónde → cuándo. Diferencias con el español: el sujeto (I) nunca se omite; el adjetivo va delante del sustantivo (cold beer, no «beer cold»); y el verbo casi no cambia de terminación según la persona.'
          }
        ]
      },
      {
        title: 'Los tiempos del inglés en una lámina',
        note: 'Léelo en horizontal: las cinco formas de un mismo verbo. Los cuatro primeros son regulares; los cuatro últimos son irregulares y hay que aprenderlos aparte.',
        blocks: [
          {
            heads: ['infinitivo', 'él / ella (presente)', 'gerundio (-ing)', 'pasado', 'participio'],
            rows: pair(['trabajar', 'jugar', 'querer', 'estudiar', 'ir', 'comer', 'ver', 'tener']).map((g) => [g])
          },
          { text: 'Nueve tiempos frecuentes (con eat)' },
          {
            heads: [null, 'simple', 'continuo (estar + -ndo)', 'perfecto (ya)'],
            rows: [
              label('pasado', ['comí', 'estaba comiendo', 'había comido']),
              label('presente', ['como (costumbre)', 'estoy comiendo', 'he comido']),
              label('futuro', ['comeré', 'estaré comiendo', 'habré comido'])
            ]
          },
          { text: 'Negación y pregunta: con la ayuda de do' },
          {
            heads: [null, 'afirmativa', 'negativa', 'pregunta'],
            rows: [
              label('presente', ['como', 'no como', '¿comes?']),
              label('él / ella', ['él come', 'él no come', '¿come él?']),
              label('pasado', ['comí', 'no comí', '¿comiste?'])
            ]
          }
        ]
      },
      {
        title: 'Las piezas pequeñas del inglés',
        note: 'Palabras que aparecen en casi todas las frases. No son muchas.',
        blocks: [
          { text: 'Pronombres (cuatro formas)' },
          {
            heads: [null, 'sujeto', 'objeto', 'posesivo (mi…)', 'posesivo (el mío…)'],
            rows: [['yo'], ['tú'], ['él'], ['ella'], ['ello (cosas)'], ['nosotros'], ['ellos']]
          },
          { text: 'El verbo be (ser / estar)' },
          { rows: [['presente'], ['pasado']] },
          { text: 'Este / ese y los artículos' },
          {
            rows: [
              pair(['este', 'ese', 'estos', 'esos']),
              pair(['un, una (antes de consonante)', 'un, una (antes de vocal)', 'el, la (uno concreto)', 'aquí / allí'])
            ]
          },
          { text: 'Palabras interrogativas' },
          {
            rows: [
              pair(['qué', 'quién', 'dónde', 'cuándo']),
              pair(['por qué', 'cómo', 'cuál', 'de quién']),
              pair(['cuánto (precio)', 'cuántos', 'cuánto tiempo', 'con qué frecuencia'])
            ]
          }
        ]
      },
      {
        title: 'Las preposiciones de un vistazo',
        note: 'Las preposiciones van delante del sustantivo e indican lugar, tiempo, dirección y relación. La primera línea de cada una es su significado más común. Toca una palabra para oírla, o la traducción para oír la frase entera.',
        blocks: [
          {
            items: [
              { rows: [['dentro de', null, 'La manzana está en la caja.'], ['meses, años', null, 'Nací en mayo.'], ['ciudades, países', null, 'Ella vive en Tokio.']] },
              { rows: [['encima de', null, 'El libro está sobre la mesa.'], ['días, fechas', null, 'Nos vemos el lunes.']] },
              { rows: [['en (un punto)', null, 'Estoy en la estación.'], ['a (la hora)', null, 'Comemos a las siete.']] },
              { rows: [['a (destino)', null, 'Voy a la escuela.'], ['a (alguien)', null, 'Dámelo.']] },
              { rows: [['de (origen)', null, 'Soy de China.'], ['desde', null, 'Trabajo de nueve a cinco.']] },
              { rows: [['con (alguien)', null, 'Vivo con mi familia.'], ['con (algo)', null, 'Escribe con un bolígrafo.']] },
              { rows: [['para', null, 'Esto es para ti.'], ['durante (tiempo)', null, 'Esperé una hora.']] },
              { rows: [['de', null, 'Una taza de té.'], ['de (entre varios)', null, 'Uno de mis amigos.']] },
              { rows: [['en (transporte)', null, 'Voy en autobús.'], ['para (un plazo)', null, 'Termínalo para el viernes.']] },
              { rows: [['sobre, acerca de', null, 'Háblame de eso.'], ['más o menos', null, 'Tarda más o menos una hora.']] },
              { rows: [['antes / después', null, 'Lávate las manos antes de comer.'], ['después', null, 'Llámame después del trabajo.']] },
              { rows: [['y', null, 'Pan y leche.'], ['pero', null, 'Es pequeño pero bueno.'], ['o', null, '¿Té o café?']] }
            ]
          }
        ]
      }
    ]
  },

  ja: {
    KANA_TABLES: [{ title: 'Kana básicos (46)' }, { title: 'Kana sonoros (con dos rayitas o un circulito)' }],
    SENTENCE_PARTS: [
      { pNote: 'marca «de quién / de qué hablamos»', cn: 'yo' },
      { pNote: 'marca un momento', cn: 'a las 8 de la noche' },
      { pNote: 'marca dónde ocurre la acción', cn: 'en la taberna' },
      { pNote: 'marca «junto con quién»', cn: 'con un amigo' },
      { cn: 'fría' },
      { pNote: 'marca el objeto de la acción', cn: 'cerveza' },
      { cn: 'bebí' }
    ],
    SENTENCE_RULES: [
      'El verbo siempre va al final.',
      'Cada parte va seguida de una partícula que indica qué función cumple en la frase.',
      'Como las partículas marcan las funciones, las partes del medio se pueden mover sin cambiar el significado.',
      'Lo que describe algo va justo delante, al revés que en español (cerveza fría → «fría cerveza»).'
    ],
    SPECIAL_SOUNDS: [
      { name: 'Vocales largas', rule: 'Mantén la vocal un tiempo más. En katakana se escribe «ー».', pairs: [{ aCn: 'tía', bCn: 'abuela' }, { aCn: 'edificio', bCn: 'cerveza' }] },
      { name: 'La っ pequeña', rule: 'La っ pequeña no suena: haz una pausa de un tiempo y luego di el sonido siguiente.', pairs: [{ aCn: 'ven (por favor)', bCn: 'sello (de correos)' }, { aCn: 'cuesta', bCn: 'escritor' }] },
      { name: 'La nasal ん', rule: 'Un sonido nasal que ocupa un tiempo entero por sí solo; no se funde con el sonido anterior.', pairs: [{ aCn: 'incendio', bCn: 'kanji' }, { aCn: 'vela (de barco)', bCn: 'libro' }] }
    ],
    PARTICLES: [
      { core: 'de quién / de qué hablamos (tema)', main: { cn: 'Soy estudiante.' }, more: [['contraste', { cn: 'Como carne. Pescado no como.' }]] },
      { core: 'quién lo hace / qué hay (sujeto)', main: { cn: 'Está lloviendo.' }, more: [['lo que te gusta, quieres o puedes', { cn: 'Me gusta la música.' }], ['pero', { cn: 'Es caro, pero lo compro.' }]] },
      { core: 'el objeto de la acción', main: { cn: 'Bebo agua.' }, more: [['el lugar del que sales', { cn: 'Salgo de casa.' }], ['el lugar por el que pasas', { cn: 'Camino por el parque.' }]] },
      { core: 'a dónde / a qué hora / a quién', main: { cn: 'Me levanto a las 7.' }, more: [['destino', { cn: 'Voy a la escuela.' }], ['dónde está algo', { cn: 'Hay un gato en la habitación.' }], ['la persona a la que se lo haces', { cn: 'Llamo a un amigo.' }]] },
      { core: 'dónde ocurre / con qué', main: { cn: 'Espero en la estación.' }, more: [['herramienta; medio', { cn: 'Voy en autobús.' }], ['motivo', { cn: 'Falto hoy por un resfriado.' }], ['ámbito; total', { cn: 'En total son 1000 yenes.' }]] },
      { core: 'hacia (dirección)', main: { cn: 'Voy a Tokio.' } },
      { core: 'y (lista / juntos)', main: { cn: 'Compro pan y leche.' }, more: [['junto con', { cn: 'Salgo con amigos.' }], ['citar lo que se dijo', { cn: 'Dijo que iría.' }]] },
      { core: 'de (posesión)', main: { cn: 'Es mi libro.' }, more: [['qué tipo de', { cn: 'Es profesora de japonés.' }], ['en lugar de un sustantivo («el… »)', { cn: 'El rojo, por favor.' }]] },
      { core: 'también', main: { cn: 'Yo también voy.' }, more: [['(con negación) nadie / nada', { cn: 'No hay nadie.' }]] },
      { core: 'desde… / porque', main: { cn: 'Trabajo desde las 9.' }, more: [['motivo', { cn: 'Estoy cansado, así que voy a descansar.' }]] },
      { core: 'hasta…', main: { cn: 'Camino hasta la estación.' }, more: [['periodo de tiempo', { cn: 'Trabajo de 9 a 5.' }]] },
      { core: 'marca de pregunta (al final de la frase)', main: { cn: '¿Qué es esto?' }, more: [['o', { cn: 'Bebo café o té.' }]] }
    ],
    VERB_FORMS: [
      { name: 'Forma de diccionario', hint: 'como aparece en el diccionario' },
      { name: 'Forma cortés', hint: '～ます, con gente con la que no tienes confianza' },
      { name: '-ndo / estado', hint: '～ている' },
      { name: 'Pasado', hint: '～た, hice' },
      { name: 'Negativo', hint: '～ない, no hago' }
    ],
    VERBS: [
      { cn: 'comer', group: 'verbo -ru', glosses: ['comer', 'comer (cortés)', 'comiendo', 'comí', 'no como'] },
      { cn: 'ver', group: 'verbo -ru', glosses: ['ver', 'ver (cortés)', 'viendo; mirando', 'vi', 'no veo'] },
      { cn: 'escribir', group: 'verbo -u', glosses: ['escribir', 'escribir (cortés)', 'escribiendo', 'escribí', 'no escribo'] },
      { cn: 'beber', group: 'verbo -u', glosses: ['beber', 'beber (cortés)', 'bebiendo', 'bebí', 'no bebo'] },
      { cn: 'comprar', group: 'verbo -u', glosses: ['comprar', 'comprar (cortés)', 'comprando', 'compré', 'no compro'] },
      { cn: 'ir', group: 'verbo -u', glosses: ['ir', 'ir (cortés)', 'ha ido (está allí)', 'fui', 'no voy'] },
      { cn: 'hacer', group: 'irregular', glosses: ['hacer', 'hacer (cortés)', 'haciendo', 'hice', 'no hago'] },
      { cn: 'venir', group: 'irregular', glosses: ['venir', 'venir (cortés)', 'ha venido (está aquí)', 'vine', 'no vengo'] }
    ],
    VERB_NOTES: [
      'Los verbos -ru son los más fáciles: quita la る final y añade ます / た / ない.',
      'Los verbos -u cambian su último sonido (書く → 書きます → 書かない), y el pasado tiene cambios de sonido (書いた, 飲んだ, 買った).',
      'Solo hay dos verbos irregulares, する y 来る: apréndelos aparte.',
      'El japonés no tiene un futuro propio: la forma de diccionario y la cortés sirven para costumbres y para lo que vas a hacer.',
      '「行っている」「来ている」no significan «está yendo / está viniendo», sino «ha ido (y está allí)» / «ha venido».'
    ],
    POLITE_GRID: {
      cols: ['presente / futuro', 'pasado'],
      rows: [
        { name: 'afirmativo', cells: [[null, null, 'como'], [null, null, 'comí']] },
        { name: 'negativo', cells: [[null, null, 'no como'], [null, null, 'no comí']] }
      ]
    },
    ADJ_GRIDS: [
      { title: 'adjetivos en い', cells: [[null, null, 'es caro'], [null, null, 'no es caro'], [null, null, 'era caro'], [null, null, 'no era caro']] },
      { title: 'adjetivos en な', cells: [[null, null, 'es tranquilo'], [null, null, 'no es tranquilo'], [null, null, 'era tranquilo'], [null, null, 'no era tranquilo']] },
      { title: 'sustantivos', cells: [[null, null, 'es estudiante'], [null, null, 'no es estudiante'], [null, null, 'era estudiante'], [null, null, 'no era estudiante']] }
    ],
    PRONOUNS: [
      { title: 'yo', items: cn(['yo (neutro)', 'yo (hombres, suave)', 'yo (hombres, informal)', 'nosotros']) },
      { title: 'tú', items: cn(['tú (poco usado; se usa el nombre)', 'tú (a iguales o menores)', 'nombre + さん']) },
      { title: 'él / ella', items: cn(['él', 'ella', 'esa persona', 'esa persona (cortés)']) }
    ],
    KOSOADO: {
      heads: ['こ (cerca de mí)', 'そ (cerca de ti)', 'あ (lejos de los dos)', 'ど (pregunta)'],
      rows: [
        { name: 'cosa', cells: cn(['esto', 'eso', 'aquello', 'cuál']) },
        { name: '+ sustantivo', cells: cn(['este …', 'ese …', 'aquel …', 'qué …']) },
        { name: 'lugar', cells: cn(['aquí', 'ahí', 'allí', 'dónde']) },
        { name: 'dirección', cells: cn(['por aquí', 'por ahí', 'por allí', 'por dónde']) }
      ]
    },
    QUESTION_WORDS: cn(['qué', 'quién', 'dónde', 'cuándo', 'cuál', 'cómo', 'por qué', 'por qué (formal)', 'cuánto (precio)', 'cuántos / cuántos años', 'cuánto tiempo / qué distancia', 'qué tipo de'])
  }
};
