// Paquete de contenido en español · Portugués de Brasil como idioma que se aprende.
// Mismas reglas que los demás paquetes: los arreglos van por posición y los objetos por clave;
// solo los campos escritos sustituyen la base en chino. Las explicaciones comparan con el español.

const s = (lit, nat, mapping, trap, workplaceCn) => ({
  lit,
  nat,
  mapping: mapping.map(([enIdx, litIdx, natIdx]) => ({ enIdx, litIdx, natIdx })),
  trap,
  workplaceCn,
  cn: nat.join(' ')
});
// 第 4 项可选：替换中文的格子标签（如「词尾 -e」）
const items = (rows) => rows.map(([tip, sampleCn, sub, char]) => ({ tip, sampleCn, ...(sub ? { sub } : {}), ...(char ? { char } : {}) }));
const glosses = (list) => list.map((cn) => ({ cn }));
const pair = (list) => list.map((g) => [null, g]);

export default {
  zeroToOne: {
    subtitle: 'El mapa de sonidos del portugués de Brasil + vocales nasales, la r y las vocales abiertas / cerradas + familias de palabras',
    alphabetTitle: '🗺️ Todos los sonidos del portugués de Brasil (arriba: el sonido · abajo: una palabra de ejemplo)',
    phoneticCategories: [
      {
        name: '① 7 vocales orales + reducción (distingue é ó abiertas de ê ô cerradas)',
        desc: 'El portugués tiene dos vocales más que el español: la e y la o tienen una versión abierta y otra cerrada. En Brasil, la e y la o átonas al final se debilitan a i y u. Toca la fila de arriba para el sonido y la de abajo para la palabra:',
        items: items([
          ['«a» abierta, como en español', 'casa', '/a/'],
          ['Más abierta que la «e» española', 'café', '/ɛ/ (e abierta)'],
          ['«e» cerrada y corta', 'usted / tú', '/e/ (e cerrada)'],
          ['«i» como en español', 'vida', '/i/'],
          ['«o» muy abierta y redondeada', 'abuela', '/ɔ/ (o abierta)'],
          ['«o» cerrada, labios apretados', 'abuelo', '/o/ (o cerrada)'],
          ['«u» como en español', 'todo', '/u/'],
          ['La e átona final suena «i»', 'nombre', 'suena /i/', 'e final'],
          ['La o átona final suena «u»', 'libro', 'suena /u/', 'o final'],
          ['Dos vocales que se deslizan juntas', 'dinero', 'ei / ou']
        ])
      },
      {
        name: '② Vocales nasales: el sonido más típico del portugués (ã · ão · em · im · om · um)',
        desc: 'Con tilde ~, o con m / n al final de la sílaba, la vocal sale por la nariz y la n no se pronuncia (no es como «can» en español):',
        items: items([
          ['«a» por la nariz', 'hermana', '/ɐ̃/'],
          ['«a» nasal que se desliza a «u»', 'pan', '/ɐ̃w̃/'],
          ['«a» nasal que se desliza a «i»', 'madre', '/ɐ̃j̃/'],
          ['«o» nasal que se desliza a «i»', 'informaciones', '/õj̃/'],
          ['-em final: «ei» nasal', 'también', '/ẽj̃/'],
          ['«i» por la nariz', 'fin', '/ĩ/'],
          ['«o» por la nariz', 'sonido', '/õ/'],
          ['«u» por la nariz', 'algún', '/ũ/'],
          ['Como la ñ española', 'vino', '/ɲ/ (ñ)'],
          ['Como la ll de quien distingue ll / y (calle)', 'trabajo', '/ʎ/ (ll)']
        ])
      },
      {
        name: '③ 12 reglas de las consonantes del acento brasileño (lo que más cambia respecto al español)',
        desc: 'Esto es lo que hace que el portugués de Brasil suene brasileño. Con estas reglas puedes leer casi cualquier palabra:',
        items: items([
          ['La t ante i y e final suena «ch»', 'leche', 'suena «ch»'],
          ['La d ante i y e final suena como «y» en «yo» (rioplatense «ll»)', 'ciudad', 'suena «dy»'],
          ['Como una «j» suave, no vibrante', 'coche', 'suena «j» suave', 'r inicial / rr'],
          ['Entre vocales: un solo toque, como la r de «pero»', 'para', 'un toque', 'r intermedia'],
          ['«j» muy suave o casi muda', 'hablar', 'suave / muda', 'r final de sílaba'],
          ['Suena «u»: Brasil → «bra-SIU»', 'Brasil', 'suena «u»', 'l final de sílaba'],
          ['Como «sh» en inglés', 'llave', 'suena «sh»'],
          ['Como la «ll» rioplatense sonora («yo» en Buenos Aires)', 'gente; nosotros', 'suena «zh»'],
          ['La ç siempre suena «s»', 'azúcar', '/s/'],
          ['Una s entre vocales suena «z» sonora; ss suena «s»', 'mesa', '/z/', 's entre vocales'],
          ['Siempre muda, como en español', 'hotel', 'muda'],
          ['En que / qui, gue / gui la u no suena, como en español', 'queso', 'u muda']
        ])
      }
    ],
    soundClusters: [
      { title: '🎯 1. Del español al portugués: -ción se vuelve -ção', rule: 'Cambia -ción por -ção (plural -ções), con el acento al final y en nasal:', words: glosses(['información', 'estación', 'situación', 'atención', 'educación']) },
      { title: '🎯 2. La familia ti / de (la marca del acento brasileño)', rule: 'La t y la d ante i o e final suenan «ch» y «dy»:', words: glosses(['noche', 'tarde', 'día', 'equipo', 'verdad']) },
      { title: '🎯 3. La R de garganta (r inicial y rr suenan como «j» suave)', rule: 'La r al principio de palabra y la rr suenan como una «j» suave, no vibran como en español:', words: glosses(['Río; río', 'calle', 'coche', 'tierra', 'rápido']) },
      { title: '🎯 4. La familia nasal -ão', rule: '-ão es una de las terminaciones más comunes: de una «a» nasal a una «u»:', words: glosses(['no', 'pan', 'mano', 'hermano', 'avión']) },
      { title: '🎯 5. La L final suena «u»', rule: 'La l al final de sílaba no se pronuncia como en español: se convierte en «u»:', words: glosses(['Brasil', 'hotel', 'azul', 'difícil', 'papel']) },
      { title: '🎯 6. nh / lh (la ñ y la ll del español)', rule: 'nh suena como ñ; lh como la ll tradicional (lengua pegada al paladar):', words: glosses(['mañana', 'señor', 'vino', 'trabajo', 'mujer']) },
      { title: '🎯 7. Los tres infinitivos: -ar / -er / -ir', rule: 'Igual que en español; en Brasil la r final suele ser muy suave:', words: glosses(['hablar', 'comprar', 'comer', 'beber', 'partir']) },
      { title: '🎯 8. Del español al portugués: -dad se vuelve -dade', rule: 'Las palabras en -dad terminan en -dade en portugués, y suenan «DA-dyi»:', words: glosses(['ciudad', 'universidad', 'calidad', 'oportunidad', 'verdad']) }
    ],
    rules: [
      { title: 'é ó abiertas, ê ô cerradas', desc: 'El acento te dice cómo leer: ´ es abierta (café, avó), ^ es cerrada (você, avô). ¡avó es abuela y avô es abuelo!' },
      { title: 'Vocales nasales: el sonido sale por la nariz', desc: 'Con ~ (ã, õ), o con m / n al final de la sílaba (bem, sim, bom, um), la vocal es nasal y la m / n no se pronuncia.' },
      { title: 'ti / di y la R brasileñas', desc: 't y d ante i o e final suenan «ch» / «dy» (noite, cidade); la r inicial y la rr suenan como una «j» suave (Rio, carro).' },
      { title: 'l final = «u»; e / o finales débiles', desc: 'Brasil suena «bra-SIU»; la e átona final suena «i» (nome) y la o, «u» (livro).' }
    ],
    minimalPairs: [
      { tag: '1. ó abierta frente a ô cerrada', ipa1: '/aˈvɔ/ (abuela: boca abierta)', ipa2: '/aˈvo/ (abuelo: labios apretados)', tip: 'Solo cambia el acento: ´ abierta, ^ cerrada. ¡Si te equivocas, la abuela se vuelve abuelo!', sentenceCn: 'Mi abuela y mi abuelo viven juntos.' },
      { tag: '2. r del medio frente a rr de garganta', ipa1: '/ˈkaɾu/ (caro: un toque)', ipa2: '/ˈkahu/ (coche: «j» suave)', tip: 'La r simple es un toque como en «pero»; la rr brasileña es una «j» suave en la garganta, no vibra.', sentenceCn: 'Ese coche es muy caro.' },
      { tag: '3. Vocal oral frente a nasal', ipa1: '/la/ (allí: «la» normal)', ipa2: '/lɐ̃/ (lana: por la nariz)', tip: 'La tilde ~ hace la vocal nasal y cambia totalmente la palabra.', sentenceCn: 'La lana está allí, en la mesa.' },
      { tag: '4. El acento cambia la palabra', ipa1: '/ˈsabiɐ/ (sabia: acento al principio)', ipa2: '/sabiˈa/ (zorzal: acento al final)', tip: 'La tilde marca la sílaba fuerte; si la cambias, dices otra palabra.', sentenceCn: 'La niña sabia vio un zorzal.' },
      { tag: '5. s como /s/ o como /z/', ipa1: '/ˈkasɐ/ (caza: ç es s)', ipa2: '/ˈkazɐ/ (casa: s entre vocales es z)', tip: 'Una s entre vocales suena z sonora; para s se escribe ss o ç.', sentenceCn: 'Volvió de la caza a casa.' }
    ],
    legoWords: {
      verbs: glosses(['doy (dar)', 'quiero', 'necesito', 'tengo', 'voy / voy a', 'puedo', 'debo', 'comprar', 'comer', 'enviar', 'saber', 'ayudar']),
      nouns: glosses(['el dinero (m.)', 'el agua (f.)', 'el billete (f.)', 'el hotel (m.)', 'el baño (m.)', 'el informe (m.)', 'el cliente (m.)', 'la estación (f.)', 'la cuenta (f.)', 'la ayuda (f.)', 'hoy', 'mañana']),
      modifiers: glosses(['bueno / buena', 'listo / lista', 'caro / cara', 'barato / barata', 'gratis', 'urgente', 'muy', 'ahora', 'aquí', '¿dónde?', 'porque', 'pero'])
    }
  },

  langMap: {
    posters: [
      {
        title: 'La pronunciación del portugués de Brasil',
        note: 'El portugués casi se lee como se escribe, pero tiene vocales nasales y e / o abiertas y cerradas que el español no tiene. Toca una letra grande para oírla; toca la derecha para la palabra de ejemplo.',
        blocks: [null, { text: 'Dónde cae el acento' }, { rows: [[[null, 'termina en a / e / o (+s) o em: penúltima'], [null, 'termina en i / u / l / r / z…: última'], [null, 'tiene tilde o ~: donde está la marca']]] }]
      },
      {
        title: 'La frase portuguesa en un minuto',
        note: 'Las cajas de color son palabras; las grises con línea discontinua, palabras pequeñas como artículos y preposiciones. Toca una palabra para oírla; toca la traducción para oír la frase entera.',
        blocks: [
          {
            lines: [{ cn: 'Bebí cerveza.' }, { cn: 'Bebí una cerveza fría.' }, { cn: 'Bebí una cerveza fría con un amigo.' }, { cn: 'Bebí una cerveza fría con un amigo en el bar.' }, { cn: 'Bebí una cerveza fría con un amigo en el bar a las ocho.' }],
            foot: 'El orden es igual que en español. Diferencias: la preposición se une al artículo (em + o = no, a + as = às, de + o = do); «frío» se dice gelada para bebidas; en Brasil se usa mucho el pronombre Eu aunque no haga falta.'
          }
        ]
      },
      {
        title: 'Los verbos portugueses en una imagen',
        note: 'Igual que en español, el verbo cambia según quién hace la acción. En Brasil «tú» casi no se usa: se dice você, con el mismo verbo que «él», y vós ha desaparecido.',
        blocks: [
          { heads: ['presente', '-ar hablar', '-er comer', '-ir partir'], rows: [['infinitivo'], ['yo · eu'], ['tú · você'], ['él · ele'], ['nosotros · nós'], ['ellos · eles']] },
          { text: 'Los cuatro irregulares más comunes (presente)' },
          { heads: [null, 'ser', 'estar', 'ter (tener)', 'ir'], rows: [['yo · eu'], ['tú · você'], ['él · ele'], ['nosotros'], ['ellos']] },
          { text: 'Tiempos (con eu, «yo»)' },
          {
            heads: ['presente', 'pasado (hice)', 'pasado (solía)', 'futuro'],
            rows: [
              pair(['hablo', 'hablé', 'hablaba', 'voy a hablar']),
              pair(['como', 'comí', 'comía', 'voy a comer']),
              pair(['parto', 'partí', 'partía', 'voy a partir']),
              pair(['estoy comiendo', 'ya comí', 'no como', 'comeré (escrito)'])
            ]
          }
        ]
      },
      {
        title: 'Las piezas pequeñas del portugués',
        note: 'Palabras que aparecen en casi todas las frases.',
        blocks: [
          { text: 'Personas' },
          { rows: [pair(['yo', 'tú / usted', 'él', 'ella']), pair(['nosotros', 'nosotros (coloquial)', 'ustedes', 'ellos']), pair(['mi', 'tu / su', 'de él', 'nuestro'])] },
          { text: 'Los sustantivos son masculinos o femeninos y el artículo cambia' },
          { heads: [null, 'masc. singular', 'fem. singular', 'masc. plural', 'fem. plural'], rows: [['el / la'], ['un / una'], ['ej.', [null, 'el libro'], [null, 'la casa']], ['adjetivo', [null, 'rojo']]] },
          { text: 'Preposición + artículo = una palabra' },
          { heads: [null, '+ o', '+ a', '+ os', '+ as'] },
          { text: 'este / ese / aquel' },
          { heads: [null, 'cerca', 'medio', 'lejos'], rows: [['masc.', [null, 'este'], [null, 'ese'], [null, 'aquel']], ['fem.'], ['lugar', [null, 'aquí'], [null, 'ahí'], [null, 'allá']]] },
          { text: 'Palabras interrogativas' },
          { rows: [pair(['qué', 'quién', 'dónde', 'cuándo']), pair(['por qué', 'cómo', 'cuál', 'cuánto'])] }
        ]
      },
      {
        title: 'Las preposiciones de un vistazo',
        note: 'Las preposiciones van delante del sustantivo e indican lugar, tiempo, dirección y relación. La primera línea de cada una es su uso más común. Toca una palabra para oírla; toca la traducción para oír la frase.',
        blocks: [
          {
            items: [
              { rows: [['a (un lugar)', null, 'Voy a la escuela.'], ['a (una hora)', null, 'Almorzamos a las dos.']] },
              { rows: [['para (alguien)', null, 'Esto es para ti.'], ['a (lugar, coloquial)', null, 'Voy a casa.'], ['para (finalidad)', null, 'Estudio para aprender.']] },
              { rows: [['de (posesión)', null, 'El libro de Ana.'], ['de (origen)', null, 'Soy de China.'], ['de (contenido)', null, 'Un vaso de agua.']] },
              { rows: [['en', null, 'Estoy en casa.'], ['em + o = no', null, 'El libro está en el coche.'], ['en (mes, año)', null, 'Nací en mayo.']] },
              { rows: [['con (alguien)', null, 'Vivo con mi familia.'], ['con (algo)', null, 'Café con leche.']] },
              { rows: [['sin', null, 'Agua sin gas.']] },
              { rows: [['por (causa)', null, 'Gracias por la ayuda.'], ['por (lugar)', null, 'Paseo por el parque.']] },
              { rows: [['de / hasta', null, 'Trabajo de nueve a cinco.']] },
              { rows: [['sobre', null, 'El libro está sobre la mesa.'], ['sobre (tema)', null, 'Un libro sobre Brasil.']] },
              { rows: [['entre', null, 'Está entre el banco y el bar.']] },
              { rows: [['y', null, 'Pan y leche.'], ['pero', null, 'Es pequeño, pero es bueno.'], ['o', null, '¿Té o café?']] },
              { rows: [['no (antes del verbo)', null, 'No hablo portugués.']] }
            ]
          }
        ]
      }
    ]
  },

  core: {
    1: s(['la', 'manzana', 'es', 'roja'], ['La manzana', 'es', 'roja.'], [[0, 0, 0], [1, 1, 0], [2, 2, 1], [3, 3, 2]],
      'Como en español, maçã es femenino: artículo a y adjetivo en -a (vermelha). Ojo: «rojo» se dice vermelho; roxo en portugués es «morado».', 'El informe financiero está listo.'),
    2: s(['es', 'la', 'manzana', 'de + el', 'João'], ['Es', 'la manzana', 'de João.'], [[0, 0, 0], [1, 1, 1], [2, 2, 1], [3, 3, 2], [4, 4, 2]],
      'Igual que en español se usa «de», pero en Brasil los nombres llevan artículo y de + o se une: do João (de + a = da Maria).', 'Es la decisión final del cliente.'),
    3: s(['yo', 'doy', 'la', 'manzana', 'para', 'el', 'João'], ['Le doy', 'la manzana', 'a João.'], [[0, 0, null], [1, 1, 0], [2, 2, 1], [3, 3, 1], [4, 4, 2], [5, 5, null], [6, 6, 2]],
      'Diferencias con el español: no hace falta el pronombre le antes del verbo, y «a alguien» se dice para (pra en el habla): para o João.', 'Le envío el currículum actualizado a RR. HH.'),
    4: s(['nosotros', 'damos', 'la', 'manzana', 'para', 'él'], ['Le damos', 'la manzana.'], [[0, 0, null], [1, 1, 0], [2, 2, 1], [3, 3, 1], [4, 4, 0], [5, 5, 0]],
      'Donde el español diría «le damos», el portugués de Brasil dice damos … para ele, con «para + pronombre» detrás. También se oye a gente dá («nosotros damos», con verbo en tercera persona).', 'Les mostramos los datos del tercer trimestre.'),
    5: s(['él', 'la', 'da', 'para', 'el', 'João'], ['Se la da', 'a João.'], [[0, 0, null], [1, 1, 0], [2, 2, 0], [3, 3, 1], [4, 4, null], [5, 5, 1]],
      'No existe el «se la» español: el portugués pone solo el pronombre de objeto antes del verbo (a dá) y «a João» va detrás con para. En el habla, muchos brasileños lo omiten: Ele dá pro João.', 'Se lo reenvía al gerente.'),
    6: s(['ella', 'la', 'da', 'para', 'él'], ['Ella', 'se la da.'], [[0, 0, 0], [1, 1, 1], [2, 2, 1], [3, 3, 1], [4, 4, 1]],
      'En vez de juntar dos pronombres (se la), el portugués dice a dá para ele: «la» antes del verbo y «para él» después.', 'Él se lo entrega a ella.'),
    7: s(['la', 'manzana', 'es', '¿roja?'], ['¿Es roja', 'la manzana?'], [[0, 0, 1], [1, 1, 1], [2, 2, 0], [3, 3, 0]],
      'En portugués no hay signo de apertura ¿. La pregunta conserva el orden de la afirmación y solo sube la entonación al final.', '¿Está listo el contrato?'),
    8: s(['las', 'manzanas', 'son', 'rojas'], ['Las manzanas', 'son', 'rojas.'], [[0, 0, 0], [1, 1, 0], [2, 2, 1], [3, 3, 2]],
      'Igual que en español, todo pasa a plural. Fíjate en las formas: é → são (es → son) y maçã → maçãs.', 'Las nuevas funciones están activas.'),
    9: s(['yo', 'tengo', 'que', 'darla', 'a', 'él'], ['Tengo que', 'dársela.'], [[0, 0, null], [1, 1, 0], [2, 2, 0], [3, 3, 1], [4, 4, 1], [5, 5, 1]],
      '«ter que + infinitivo» es «tener que». El pronombre se une al infinitivo con guion y dar pierde la r: dá-la (en español «darla»). En el habla: dar pra ele.', 'Tengo que entregarlo hoy.'),
    10: s(['yo', 'quiero', 'darla', 'a', 'ella'], ['Quiero', 'dársela', 'a ella.'], [[0, 0, null], [1, 1, 0], [2, 2, 1], [3, 3, 2], [4, 4, 2]],
      'quero va seguido directamente del infinitivo, igual que en español.', 'Quiero presentárselo a ella.'),
    11: s(['yo', 'voy', 'darla', 'a', 'él', 'mañana'], ['Voy a', 'dársela', 'mañana.'], [[0, 0, null], [1, 1, 0], [2, 2, 1], [3, 3, 1], [4, 4, 1], [5, 5, 2]],
      'El futuro coloquial es «ir + infinitivo», ¡pero sin la «a» del español!: vou dar (no «vou a dar»). Es uno de los errores más típicos de los hispanohablantes.', 'Voy a enviárselo mañana.'),
    12: s(['yo', 'no', 'puedo', 'comer', 'la', 'manzana'], ['No puedo', 'comer', 'la manzana.'], [[0, 0, null], [1, 1, 0], [2, 2, 0], [3, 3, 1], [4, 4, 2], [5, 5, 2]],
      'La negación es igual que en español: não delante del verbo.', 'No puedo aceptar esta oferta.')
  },

  legoHints: ['el', 'contrato', 'informe', 'al', 'cliente', 'gerente', 'enviar', 'listo', 'hoy', 'mañana'],

  labels: {
    present: 'Presente',
    past: 'Pretérito perfecto simple',
    imperfect: 'Pretérito imperfecto',
    future: 'Futuro (ir + infinitivo, sin «a»)',
    progressive: 'Progresivo (estar + -ndo)',
    polite: 'Forma cortés (gostaria de)'
  },
  expandNote: 'Como en español, el adjetivo suele ir después del sustantivo (a maçã grande) y las oraciones se unen con que / porque.',
  drillNotes: {
    1: 'ser para lo que algo es (é vermelha); «ponerse rojo» se dice ficar (vai ficar vermelha). La negación es não delante del verbo; la pregunta no cambia el orden.',
    2: 'de + o = do (a maçã do João), de + a = da (a maçã da Maria): en Brasil los nombres llevan artículo.',
    3: 'dar: dou (doy) → dei (di) → vou dar (voy a dar, ¡sin «a»!) → estou dando (estoy dando). En el habla para se vuelve pra.',
    4: 'La terminación indica la persona: damos, demos (dimos). Ojo: el pretérito demos coincide con el presente español «demos».',
    5: 'El pronombre a («la») va delante del verbo conjugado: a dá, a deu; con infinitivo se une con guion: dá-la. No existe el «se la» español.',
    6: '«la» (a) delante del verbo y «para él» (para ele) detrás; nunca dos pronombres juntos.',
    7: 'Sin ¿ y sin inversión: solo se sube la entonación. Los interrogativos van al principio: De que cor…? Quando…?',
    8: 'Todo concuerda en plural, como en español: a maçã é vermelha → as maçãs são vermelhas.',
    9: 'ter que + infinitivo = tener que; «no tener que» es não ter que y «no deber», não dever. El pronombre se une al infinitivo: dá-la.',
    10: 'Igual que en español: quero / queria + infinitivo. La forma cortés es gostaria de (¡con de!), como «me gustaría».',
    11: 'Futuro coloquial: vou + infinitivo, sin la «a» del español (vou dar). El presente con amanhã también expresa futuro.',
    12: 'poder es irregular: posso → pude (él: pôde); el futuro es vou poder.'
  },
  drillExtra: {
    1: ['La manzana se está poniendo roja.', 'La manzana no se está poniendo roja.', '¿Se está poniendo roja la manzana?'],
    4: ['Le estamos dando la manzana.', 'No le estamos dando la manzana.', '¿Le estamos dando la manzana?']
  },
  labelFix: { 12: { 1: '+ inteira' } },
  xLabels: {
    基本句: 'frase base', '+ 形容词': '+ adjetivo', '+ 地点': '+ lugar', '+ 程度': '+ grado', '+ 原因从句': '+ oración causal', '+ 定语从句': '+ oración de relativo',
    '+ 时间地点': '+ tiempo y lugar', '+ 主句 Acho que': '+ oración principal Acho que', '+ 时间': '+ tiempo', '+ 最高级': '+ superlativo', '+ 范围': '+ ámbito',
    换成名词: 'con sustantivo', '+ 方式': '+ modo', '+ 地点时间': '+ lugar y tiempo', '+ 目的从句': '+ oración final', '+ 并列句': '+ oración coordinada', '+ 还': '+ todavía',
    '+ todas': '+ todas', '+ 并列形容词': '+ dos adjetivos', '+ 时间从句': '+ oración temporal', '+ 目的地': '+ destino', '+ 具体时间': '+ hora concreta',
    '+ 条件从句': '+ oración condicional', '+ inteira': '+ inteira', '+ 更长的从句': '+ oración más larga'
  },

  personas: [
    { name: '💼 Reunión de negocios en São Paulo (Rafael)', role: 'Un gerente de proyecto brasileño, cercano y directo', openingCn: '¡Hola! Qué bueno hablar contigo. Mira, vi los datos del proyecto. ¿El contrato final está listo para hoy?', scaffoldHint: 'Usa la frase 1 (Sim, o contrato está pronto) o la 11 (Eu vou enviá-lo amanhã)' },
    { name: '☕ Encuentro en un café de Río (Ana)', role: 'Una amiga diseñadora de Río muy conversadora', openingCn: '¡Qué sorpresa! ¡Siéntate aquí! Oye, ¿qué libro es ese que tienes en la mano? ¿Es el libro nuevo de João?', scaffoldHint: 'Usa la frase 2 (É o livro do João) o la 10 (Eu quero dá-lo a ela)' }
  ],

  ladderNotes: {
    l01: 'ser cambia con la persona: sou / é / somos / são (soy / es / somos / son); el sujeto se puede omitir, pero en Brasil se dice mucho.',
    l02: 'La ubicación va con estar: estou / está / estamos / estão.',
    l03: 'Tres distancias: este / esta, esse / essa (ese / esa), aquele / aquela (aquel / aquella); isto / isso para algo sin nombre (esto / eso).',
    l04: 'El plural suele añadir -s y todo concuerda, como en español.',
    l05: 'meu / minha concuerdan con lo poseído; «su (de él / ella)» se dice mejor dele / dela, detrás del sustantivo.',
    l06: 'Sin ¿: la pregunta mantiene el orden y sube la entonación; não va delante del verbo.',
    l07: 'Artículo y adjetivo concuerdan: o carro vermelho, a maçã vermelha. Ojo: vermelho es «rojo» y roxo, «morado».',
    l08: 'de se une al artículo: em cima da mesa (encima de la mesa), atrás do banco (detrás del banco).',
    l09: 'um / uma y dois / duas cambian según el género (¡«dos» también!); «cuántos» es quantos / quantas.',
    l10: 'ter = tener: tenho / tem / temos / têm; en Brasil «hay» también se dice tem.',
    l11: 'Como en español, las partes del cuerpo llevan artículo: Estou com dor de cabeça (me duele la cabeza), Lave as mãos.',
    l12: 'irmão es hermano e irmã, hermana; mais velho / mais nova = mayor / menor.',
    l13: 'El progresivo es como en español (estar + -ndo) y en Brasil se usa todavía más: Estou lendo.',
    l14: 'Tres momentos: vou + infinitivo (sin «a») → estou + -ndo → pretérito.',
    l15: '«a» un lugar es para o a; «de» se une al artículo (do, da); «de … a …» es de … até ….',
    l16: 'abrir / fechar (abrir / cerrar); para aparatos, ligar / desligar (encender / apagar). ¡Ojo: ligar también es «llamar por teléfono»!',
    l17: 'Que horas são? La una es singular (É uma hora), las demás plural (São … horas); «y media» es e meia.',
    l18: 'Los días laborables son segunda-feira (lunes) … sexta-feira (viernes); días y meses en minúscula.',
    l19: '«Tengo hambre / sed» se dice Estou com fome / Estou com sede (estoy con hambre).',
    l20: 'querer para cosas y acciones: Quero um café / Quero dormir; cortés: Eu gostaria de….',
    l21: 'gostar lleva de y el sujeto es la persona (al revés que «gustar»): Eu gosto de música = me gusta la música.',
    l22: 'saber para habilidades (Sei nadar), poder para permiso o posibilidad, y falar para idiomas.',
    l23: 'Comparación: mais … (do) que; superlativo o / a mais …; maior y menor como en español.',
    l24: 'El tiempo va con estar y fazer: Está quente (hace calor), Está frio (hace frío), Faz sol; llover: está chovendo.',
    l25: 'En Brasil la planta baja es térreo, «arriba» es lá em cima y el baño, banheiro.',
    l26: 'Con dependientes se usa você; para más cortesía, o senhor / a senhora.',
    l27: 'El medio de transporte va con de: de ônibus, de trem, de táxi (en español «en»).',
    l28: 'Empieza con Com licença o Por favor; «dónde está» suele ser Onde fica…?',
    l29: '«trabajar en» es trabalhar em; para la profesión: O que você faz?',
    l30: 'También hay muchos reflexivos: me levanto, me deito (me acuesto); en Brasil el pronombre va delante.',
    l31: 'El adjetivo concuerda con quien habla: cansado / cansada; los estados de ánimo van con estar.',
    l32: '«tener que» es ter que; «no hace falta» es não precisar; «deber» es dever (deveria, más suave).',
    l33: 'El pretérito: fui, vi, comprei (compré); ir y ser comparten formas, como en español.',
    l34: 'Apréndelas enteras. Los hombres dicen obrigado y las mujeres, obrigada.',
    l35: 'Los interrogativos portugueses no llevan tilde (salvo por quê al final): o que, quem, quando, onde, como.',
    l36: '«Hay» en Brasil se dice tem (há por escrito), igual en singular y plural: Tem um gato / Tem muitas pessoas.',
    l37: '«llevar puesto» es estar com o usar; «ponerse / quitarse» es colocar / tirar.',
    l38: 'Adverbios de frecuencia: sempre, normalmente, às vezes, nunca; suelen ir delante del verbo.',
    l39: 'Al conocer a alguien se dice Muito prazer; los brasileños saludan mucho con Oi o Tudo bem?',
    l40: 'Para proponer algo: Vamos…?; «nos vemos» es A gente se vê….'
  }
};
