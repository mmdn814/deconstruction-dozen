// Paquete en español · Paso de sonidos (idiomas que se aprenden: inglés y japonés)
// Igual que src/data/zeroToOne.js: los arrays se emparejan por posición y los objetos por clave;
// solo los campos escritos aquí sustituyen al original en chino. Los consejos están pensados para hispanohablantes.

const items = (rows) => rows.map(([tip, sampleCn, sub]) => (sub ? { tip, sampleCn, sub } : { tip, sampleCn }));
const withChar = (rows) => rows.map(([char, tip, sampleCn, sub]) => (sub ? { char, tip, sampleCn, sub } : { char, tip, sampleCn }));
const glosses = (list) => list.map((cn) => ({ cn }));

export default {
  en: {
    subtitle: 'Tabla de los 44 fonemas en AFI + pares mínimos que se confunden + familias de palabras',
    alphabetTitle: '🗺️ Los 44 sonidos del inglés en AFI y la fonética de la escritura (arriba: el sonido · abajo: una palabra de ejemplo)',
    phoneticCategories: [
      {
        name: '① Vocales simples (12: largas y cortas)',
        desc: 'Vocales en las que la boca no cambia de forma. El inglés tiene 12 donde el español tiene 5: la duración y la apertura cambian el significado. Arriba, el sonido solo; abajo, la palabra de ejemplo y la versión lenta:',
        items: items([
          ['Una «i» larga, con los labios estirados en sonrisa', 'oveja'],
          ['Una «i» corta y relajada, a medio camino de la «e»', 'barco'],
          ['Parecida a la «e» española, boca abierta un dedo', 'cama'],
          ['Entre «a» y «e» a la vez: abre mucho la boca y baja la mandíbula', 'manzana', 'a (entre a y e)'],
          ['Una «er» larga con la punta de la lengua un poco curvada, sin tocar nada', 'pájaro'],
          ['La vocal más frecuente: una «a» neutra y relajada, sin fuerza', 'acerca de', 'a / o / e (sin acento)'],
          ['Una «a» corta y firme, con la boca poco abierta', 'taza'],
          ['Una «a» larga y profunda, boca muy abierta', 'coche'],
          ['Una «o» larga con los labios redondeados', 'puerta'],
          ['Una «o» corta y redonda (en EE. UU. suena casi como «a»)', 'caliente'],
          ['Una «u» larga con los labios redondos y adelantados', 'comida'],
          ['Una «u» corta y relajada', 'libro']
        ])
      },
      {
        name: '② Diptongos (8: deslizar de una vocal a otra)',
        desc: 'Se pasa suavemente de la primera vocal a la segunda. Arriba, el diptongo solo; abajo, la palabra de ejemplo:',
        items: items([
          ['De «e» a «i», como en «rey» (el nombre de la letra A)', 'tomar; llevar'],
          ['De «a» a «i», como en «hay» (el nombre de la letra I)', 'tiempo'],
          ['De «o» a «i», como en «hoy»', 'niño'],
          ['De «a» a «u», como en «causa»', 'ahora'],
          ['De una «o» neutra a «u» (el nombre de la letra O)', 'ir'],
          ['De «i» a una «a» neutra', 'aquí'],
          ['De «e» a una «a» neutra', 'dónde'],
          ['De «u» a una «a» neutra', 'seguro']
        ])
      },
      {
        name: '③ Consonantes en pares sordas / sonoras (16: misma boca, solo cambian las cuerdas vocales)',
        desc: 'En cada par la boca está exactamente igual. La sorda de la izquierda es solo aire (sin vocal detrás); la sonora de la derecha añade la vibración de las cuerdas vocales:',
        items: withChar([
          ['/p/ (sorda)', 'Cierra los labios y suelta una explosión con soplo de aire (más aire que la p española)', 'pagar'],
          ['/b/ (sonora)', 'Labios juntos y explosión con vibración. En inglés b y v son sonidos distintos', 'comprar'],
          ['/t/ (sorda)', 'Punta de la lengua en el borde detrás de los dientes (no en los dientes), con soplo de aire', 'té'],
          ['/d/ (sonora)', 'Misma posición, con vibración; nunca la «d» suave de «nada»', 'día'],
          ['/k/ (sorda)', 'Parte de atrás de la lengua contra el paladar, con soplo de aire', 'llave'],
          ['/ɡ/ (sonora)', 'Misma posición, con vibración', 'dar'],
          ['/f/ (sorda)', 'Dientes de arriba sobre el labio de abajo, solo aire', 'gratis'],
          ['/v/ (sonora)', 'Misma posición que la f, pero con vibración (¡no es una b!)', 'muy'],
          ['/θ/ (sorda)', 'La punta de la lengua entre los dientes, solo aire: como la «z» de España', 'pensar', 'th (sorda)'],
          ['/ð/ (sonora)', 'La misma posición con vibración, como la «d» de «nada» pero con la lengua entre los dientes', 'esto', 'th (sonora)'],
          ['/s/ (sorda)', 'Una «s» clara (al principio de palabra, sin añadir «e»: «speak», no «espeak»)', 'ver'],
          ['/z/ (sonora)', 'Una «s» con vibración, como un zumbido de abeja', 'zoológico'],
          ['/ʃ/ (sorda)', 'Labios un poco hacia fuera, como cuando pides silencio: «shhh»', 'ella'],
          ['/ʒ/ (sonora)', 'El mismo «shhh» con vibración, como la «ll» rioplatense', 'decisión'],
          ['/tʃ/ (sorda)', 'Como la «ch» española, corta', 'barato'],
          ['/dʒ/ (sonora)', 'Una «ch» con vibración, como «ye» enfática en «¡yo!»', 'trabajo']
        ])
      },
      {
        name: '④ Nasales, laterales y semivocales (8)',
        desc: 'Consonantes clave para que el inglés suene enlazado y los finales de palabra suenen naturales:',
        items: items([
          ['Labios cerrados, el sonido sale por la nariz', 'dinero'],
          ['Punta de la lengua en el borde detrás de los dientes, sonido nasal', 'necesitar'],
          ['La parte de atrás de la lengua toca el paladar, como en «tengo»; no añadas «g» al final', 'cosa'],
          ['Aire suave desde la garganta, mucho más suave que la «j» española', 'ayudar'],
          ['Punta de la lengua en el borde de arriba; al final de palabra, más oscura', 'sentir'],
          ['La punta de la lengua se curva hacia arriba sin tocar nada: nunca vibra como la «r» española', 'rojo'],
          ['Labios redondos hacia fuera que se abren rápido, como «hu» en «huevo»', 'querer'],
          ['Como la «i» de «hielo», sin llegar a ser «ll»', 'sí']
        ])
      }
    ],
    soundClusters: [
      { title: '🎯 1. La familia del diptongo /aɪ/ (-ight)', rule: 'En esta combinación la gh nunca se pronuncia: lee la primera y podrás leer todas.', words: glosses(['luz; ligero', 'correcto; derecha', 'noche', 'vuelo', 'brillante']) },
      { title: '🎯 2. La /iː/ larga (-ea- / -ee-)', rule: 'Estira los labios en sonrisa y alarga bien el sonido:', words: glosses(['comer', 'equipo', 'asiento', 'irse; dejar', 'barato']) },
      { title: '🎯 3. La /æ/ de boca grande (-at / -ap / -an)', rule: 'Abre la boca dos dedos, baja bien la mandíbula y di «a» y «e» a la vez:', words: glosses(['manzana', 'plan', 'efectivo', 'mapa', 'atrás; volver']) },
      { title: '🎯 4. El diptongo /eɪ/ (a_e / -ay)', rule: 'Desliza de /e/ a /ɪ/, como en «rey»; no la dejes en una «e» plana:', words: glosses(['tomar; coger', 'hacer', 'tarde; con retraso', 'pagar', 'esperar']) },
      { title: '🎯 5. La /ɜːr/ larga con la lengua curvada (-ir / -ur / -or)', rule: 'Curva un poco la punta de la lengua hacia arriba, sin tocar el paladar:', words: glosses(['trabajo; trabajar', 'primero', 'girar; turno', 'aprender', 'temprano']) },
      { title: '🎯 6. La th con la lengua entre los dientes: /θ/ y /ð/', rule: 'Saca la punta de la lengua entre los dientes: solo aire (sorda) o con vibración (sonora):', words: glosses(['pensar (sorda)', 'agradecer (sorda)', 'tres (sorda)', 'esto (sonora)', 'ellos; los (sonora)']) },
      { title: '🎯 7. La nasal /ŋ/ (-ing / -nk)', rule: 'La parte de atrás de la lengua toca el paladar y el aire sale por la nariz; no añadas «g» al final:', words: glosses(['cosa', 'traer', 'reunión', 'banco', 'beber; bebida']) },
      { title: '🎯 8. La terminación -tion (/ʃən/), muy frecuente en el trabajo', rule: 'En las palabras en -tion, el acento cae siempre en la vocal justo antes:', words: glosses(['estación', 'opción', 'acción', 'decisión', 'información']) }
    ],
    rules: [
      { title: 'El acento lo decide todo (stress)', desc: 'El inglés marca el ritmo con las sílabas acentuadas: las fuertes son claras y largas, y las débiles se reducen a una /ə/ neutra (about, today). En español cada vocal suena entera; en inglés, no.' },
      { title: 'No añadas «e» delante de s + consonante', desc: 'Spain, speak, student empiezan directamente con «s»: nunca «espain», «espeak» ni «estudent».' },
      { title: 'Enlaza consonante + vocal', desc: 'Cuando una palabra acaba en consonante y la siguiente empieza por vocal, se pronuncian juntas: give it → gi-vit.' },
      { title: 'B y V, S y Z son sonidos distintos', desc: 'En inglés la v se hace con los dientes sobre el labio (very ≠ berry) y la z vibra (zoo ≠ Sue). La th (think, this) va con la lengua entre los dientes.' }
    ],
    minimalPairs: [
      { tag: '1. /iː/ larga vs /ɪ/ corta', ipa1: '/ʃiːp/ (oveja: larga, en sonrisa)', ipa2: '/ʃɪp/ (barco: corta y relajada)', tip: 'No es solo la duración: la /ɪ/ es una «i» relajada, casi «e». El español tiene una sola «i»; el inglés, dos.', sentenceCn: 'La oveja está en el barco grande.' },
      { tag: '2. /θ/ con la lengua entre los dientes vs /s/', ipa1: '/θɪŋk/ (pensar: lengua entre los dientes)', ipa2: '/sɪŋk/ (hundirse: dientes cerrados)', tip: 'Es la «z» de España: lengua entre los dientes y solo aire. En Latinoamérica conviene practicarla aparte.', sentenceCn: 'Creo que el barco se va a hundir.' },
      { tag: '3. Apertura de la boca: /æ/ vs /e/', ipa1: '/bæd/ (malo: boca abierta dos dedos)', ipa2: '/bed/ (cama: un dedo)', tip: 'Para /æ/ baja bien la mandíbula y estira las comisuras: entre «a» y «e».', sentenceCn: 'Esta cama vieja no está mal.' },
      { tag: '4. /v/ con dientes y labio vs /w/ con labios', ipa1: '/vest/ (chaleco: dientes sobre el labio)', ipa2: '/west/ (oeste: labios redondos)', tip: 'En inglés la v no es una b: apoya los dientes de arriba en el labio de abajo y haz vibrar las cuerdas vocales.', sentenceCn: 'Llevaba un chaleco nuevo en el oeste.' },
      { tag: '5. Final sonoro /v/ vs sordo /f/', ipa1: '/liːv/ (irse: vocal un poco más larga)', ipa2: '/liːf/ (hoja: vocal un poco más corta)', tip: 'Una consonante sonora al final alarga un poco la vocal anterior.', sentenceCn: 'No dejes aquí la hoja verde.' },
      { tag: '6. /uː/ larga vs /ʊ/ corta', ipa1: '/puːl/ (piscina: labios hacia fuera, larga)', ipa2: '/pʊl/ (tirar: corta y relajada)', tip: 'Para /uː/ redondea y adelanta los labios; para /ʊ/ relájalos y hazla corta.', sentenceCn: 'No lo tires a la piscina.' },
      { tag: '7. /l/ vs /r/ inglesa', ipa1: '/laɪt/ (luz: lengua en el borde de arriba)', ipa2: '/raɪt/ (derecha: lengua curvada sin tocar)', tip: 'La r inglesa no vibra nunca: curva la punta de la lengua hacia atrás sin tocar el paladar y redondea un poco los labios.', sentenceCn: 'Enciende la luz a tu derecha.' },
      { tag: '8. /ɜːr/ con lengua curvada vs /ɔː/ redonda', ipa1: '/wɜːrk/ (trabajar: lengua curvada)', ipa2: '/wɔːk/ (caminar: boca redonda y abierta)', tip: 'work suena «uérk» con la lengua curvada; walk, «uók» sin curvar la lengua.', sentenceCn: 'Hoy voy caminando al trabajo.' },
      { tag: '9. /n/ vs /ŋ/', ipa1: '/θɪn/ (delgado: lengua delante)', ipa2: '/θɪŋ/ (cosa: lengua atrás)', tip: '/ŋ/ es la «n» de «tengo» sin la «g»: la parte de atrás de la lengua sube al paladar.', sentenceCn: 'Este libro delgado es algo bueno.' },
      { tag: '10. /ð/ con la lengua entre los dientes vs /d/', ipa1: '/ðeɪ/ (ellos: lengua entre los dientes, con vibración)', ipa2: '/deɪ/ (día: la lengua golpea el borde)', tip: 'they / the / this: la lengua asoma entre los dientes. No digas «dey».', sentenceCn: 'Trabajan duro todos los días.' }
    ],
    legoWords: {
      verbs: glosses(['dar; entregar', 'querer', 'necesitar', 'tener; tomar', 'ir', 'llevar; tomar (transporte)', 'comprar', 'comer', 'enviar', 'mostrar', 'saber; conocer', 'ayudar']),
      nouns: glosses(['dinero; efectivo', 'agua', 'billete; boleto', 'hotel', 'móvil; teléfono', 'informe; documento', 'tiempo; hora', 'cliente', 'estación', 'baño', 'hoy', 'mañana']),
      modifiers: glosses(['bueno', 'listo; preparado', 'caro', 'barato', 'urgente', 'gratis; libre', 'muy', 'ahora', 'aquí', 'dónde', 'porque', 'pero'])
    }
  },

  ja: {
    subtitle: 'La tabla completa de kana (básicos, sonoros, combinados) + vocales largas/cortas y la pausa っ + familias de sonidos',
    alphabetTitle: '🗺️ La tabla completa de kana del japonés (arriba: el kana · abajo: una palabra de ejemplo)',
    phoneticCategories: [
      {
        name: '① Kana básicos (46: 5 vocales × 10 filas)',
        desc: 'La base del japonés. Cada fila es una consonante + a / i / u / e / o, y las vocales son casi iguales que las del español. Toca la línea de arriba para el sonido y la de abajo para la palabra de ejemplo:',
        items: items([
          ['Como la «a» española', 'mañana (la parte del día)'],
          ['Como la «i» española, corta', 'ahora'],
          ['Una «u» con los labios relajados, sin redondear', 'mar'],
          ['Como la «e» española', 'estación (de tren)'],
          ['Como la «o» española', 'dinero'],
          ['«ka» como en «casa»', 'paraguas'],
          ['«ki» como en «kilo»', 'billete'],
          ['«ku», labios relajados; tiene forma de «<»', 'coche'],
          ['«ke» como en «queso»', 'esta mañana'],
          ['«ko» como en «cosa»', 'esto (de aquí)'],
          ['«sa» como en «sala»', 'pescado'],
          ['«shi», como el «sh» de «show»', 'documentos'],
          ['«su»; la u casi no se oye', 'sushi'],
          ['«se» como en «sello»', 'mundo'],
          ['«so» como en «sopa»', 'eso (de ahí)'],
          ['«ta» como en «taza»', 'caro; alto'],
          ['«chi» como en «chico»', 'cerca'],
          ['«tsu», como el final de «tsunami»', 'mesa; escritorio'],
          ['«te» como en «tela»', 'carta'],
          ['«to» como en «toro»', 'reloj'],
          ['«na» como en «nada»', 'verano'],
          ['«ni» como en «nido»', 'carne'],
          ['«nu» con los labios relajados', 'perro'],
          ['«ne» como en «negro»', 'gato'],
          ['«no»; también es la partícula «de»', 'beber'],
          ['«ja» suave (aspirada, no la jota fuerte); se lee «wa» cuando es la partícula de tema', 'flor', 'ha (partícula: wa)'],
          ['«ji» suave, aspirada', 'persona'],
          ['Una «f» muy suave: soplas sin que los dientes toquen el labio', 'invierno'],
          ['«je» suave; se lee «e» cuando es la partícula de dirección', 'habitación', 'he (partícula: e)'],
          ['«jo» suave, aspirada', 'hotel'],
          ['«ma» como en «mamá»', 'ciudad'],
          ['«mi» como en «mito»', 'agua'],
          ['«mu» con los labios relajados', 'gratis'],
          ['«me» como en «mesa»', 'gafas'],
          ['«mo»; también significa «también»', 'cosa'],
          ['«ya» como en «yate»', 'barato'],
          ['Hueco en la fila ya: se usa い', 'ahora'],
          ['«yu» como en «yuca»', 'nieve'],
          ['Hueco en la fila ya: se usa え', 'estación (de tren)'],
          ['«yo» como en «yoga»', 'noche'],
          ['Un toque rápido de la lengua, como la «r» suave de «pero»', 'el año que viene'],
          ['Toque de lengua + «i», como en «mira»', 'manzana'],
          ['Toque de lengua + «u»; final de verbo muy común', 'regla'],
          ['Toque de lengua + «e», como en «pera»', 'historia'],
          ['Toque de lengua + «o», como en «toro» suave', 'seis (6)'],
          ['«wa», como «gua» en «agua» pero suave', 'yo'],
          ['Solo se usa como partícula de objeto; suena igual que お (o)', 'agua (como objeto)'],
          ['Una «n» nasal que ocupa un tiempo entero ella sola', 'Japón', 'n (su propio tiempo)']
        ])
      },
      {
        name: '② Kana sonoros (25: se añade ゛ o ゜ arriba a la derecha)',
        desc: 'Solo recuerda el patrón: か(k)→が(g), さ(s)→ざ(z), た(t)→だ(d), は(h)→ば(b) / ぱ(p).',
        items: items([
          ['か sonora: k → g', 'escuela'],
          ['き sonora: ki → gui', 'llave'],
          ['く sonora: ku → gu', 'enseguida'],
          ['け sonora: ke → gue', 'sano; con energía'],
          ['こ sonora: ko → go', 'arroz; comida'],
          ['さ sonora: s → z (una «s» que vibra)', 'revista'],
          ['し sonora: «yi» enfática, como «ll» de «llave» en Argentina pero más corta', 'tiempo; hora'],
          ['す sonora: «zu», una «s» que vibra', 'agua'],
          ['せ sonora: se → ze', 'todo'],
          ['そ sonora: so → zo', 'familia'],
          ['た sonora: t → d', 'está bien'],
          ['Suena exactamente igual que じ', 'encogerse'],
          ['Suena exactamente igual que ず', 'continuar'],
          ['て sonora: te → de', 'tren'],
          ['と sonora: to → do', 'dónde'],
          ['は sonora: h → b', 'cena'],
          ['ひ sonora: hi → bi', 'hospital'],
          ['ふ sonora: fu → bu', 'cultura'],
          ['へ sonora: he → be', 'práctico'],
          ['ほ sonora: ho → bo', 'yo (chicos y hombres)'],
          ['El circulito la convierte en «p»', 'pan'],
          ['«p» + «i»', 'brillante'],
          ['«p» + «u»', 'regalo'],
          ['«p» + «e»', 'bolígrafo'],
          ['«p» + «o»', 'buzón']
        ])
      },
      {
        name: '③ Kana combinados y tiempos especiales (kana de la fila i + ゃ/ゅ/ょ pequeños = 1 tiempo)',
        desc: 'Cuando detrás viene una ゃ/ゅ/ょ pequeña, los dos kana se funden en un solo tiempo. Añade la pausa っ y la marca de vocal larga ー y ya tienes todos los sonidos del japonés:',
        items: [
          ...items([
            ['き + ya/yu/yo pequeña, en un solo tiempo', 'hoy'],
            ['し + ya/yu/yo pequeña, en un solo tiempo', 'foto'],
            ['ち + ya/yu/yo pequeña, en un solo tiempo', 'té'],
            ['に + ya/yu/yo pequeña: suena como «ñ» (にゃ = ña)', 'leche'],
            ['ひ + ya/yu/yo pequeña, en un solo tiempo', 'cien (100)'],
            ['み + ya/yu/yo pequeña, en un solo tiempo', 'apellido'],
            ['り + ya/yu/yo pequeña, en un solo tiempo', 'viaje'],
            ['ぎ + ya/yu/yo pequeña, en un solo tiempo', 'banco'],
            ['じ + ya/yu/yo pequeña, en un solo tiempo', 'preparación'],
            ['び/ぴ + ya/yu/yo pequeña, en un solo tiempo', 'hospital']
          ]),
          { char: 'っ (pausa)', sub: 'para 1 tiempo', tip: 'Detente un tiempo y luego suelta la consonante siguiente (p. ej. きって, sello)', sampleCn: 'sello (de correos)' },
          { char: 'ー (larga)', sub: 'alarga 1 tiempo', tip: 'Mantén la vocal anterior el doble de tiempo (p. ej. コーヒー, café)', sampleCn: 'café' }
        ]
      }
    ],
    soundClusters: [
      {
        title: '🎯 1. Un atajo: palabras prestadas en katakana con vocal larga',
        rule: 'Muchas palabras cotidianas vienen del inglés y se escriben en katakana. La «ー» alarga la vocal un tiempo más:',
        words: [
          { w: 'コーヒー', pron: 'koo-hii', cn: 'café' },
          { w: 'ケーキ', pron: 'kee-ki', cn: 'pastel' },
          { w: 'スーパー', pron: 'suu-paa', cn: 'supermercado' },
          { w: 'コンピューター', pron: 'kon-pyuu-taa', cn: 'ordenador; computadora' },
          { w: 'エレベーター', pron: 'e-re-bee-taa', cn: 'ascensor' }
        ]
      },
      {
        title: '🎯 2. Préstamos en katakana: vocales añadidas tras las consonantes',
        rule: 'Las sílabas japonesas terminan en vocal (o en ん), así que los grupos de consonantes reciben vocales extra. Pronuncia cada tiempo:',
        words: [
          { w: 'テスト', pron: 'te-su-to', cn: 'examen; prueba' },
          { w: 'ベッド', pron: 'bed-do', cn: 'cama' },
          { w: 'タクシー', pron: 'ta-ku-shii', cn: 'taxi' },
          { w: 'ドリンク', pron: 'do-rin-ku', cn: 'bebida' },
          { w: 'クラス', pron: 'ku-ra-su', cn: 'clase' }
        ]
      },
      {
        title: '🎯 3. Préstamos en katakana: los finales -l / -r del inglés se vuelven ル (ru)',
        rule: 'Las palabras inglesas que acaban en -l, -r o -le terminan en ル en katakana. Léelas en voz alta y reconocerás la palabra:',
        words: glosses(['hotel', 'cerveza', 'regla', 'mesa', 'correo electrónico'])
      },
      {
        title: '🎯 4. La っ pequeña: pausa y suelta',
        rule: 'Cuando veas una っ pequeña, contén el aire un tiempo entero y luego suelta la consonante siguiente:',
        words: glosses(['billete', 'sello (de correos)', 'revista', 'escuela', 'un minuto'])
      },
      {
        title: '🎯 5. Sonidos combinados: しゃ / ちょう / りょ',
        rule: 'Un kana normal + ゃ/ゅ/ょ pequeña se dice en un solo tiempo, nunca en dos:',
        words: glosses(['tren', 'foto', 'empresa', 'viaje', 'documentos'])
      },
      {
        title: '🎯 6. Sonidos sonoros: が / ざ / だ / ば / ぱ',
        rule: 'Las dos rayitas hacen vibrar las cuerdas vocales; el circulito da una «p»:',
        words: glosses(['llave', 'agua', 'teléfono', 'bolso', 'pan'])
      },
      {
        title: '🎯 7. Verbos corteses en ～ます (-masu)',
        rule: 'Las formas corteses más útiles terminan todas en ます. Lee el grupo entero:',
        words: glosses(['ir (行く)', 'ver (見る)', 'comer (食べる)', 'beber (飲む)', 'comprar (買う)'])
      },
      {
        title: '🎯 8. Adjetivos en ～い (-i)',
        rule: 'La mayoría de los adjetivos japoneses terminan en い. Ponlos delante del sustantivo o añade です para cerrar la frase:',
        words: glosses(['caro; alto', 'barato', 'rico (de sabor)', 'nuevo', 'ocupado'])
      }
    ],
    rules: [
      { title: 'Cinco vocales para todo (a i u e o)', desc: 'Todos los kana se basan en あ(a) い(i) う(u) え(e) お(o), casi iguales que las vocales del español. Una gran ventaja para los hispanohablantes.' },
      { title: 'Todos los tiempos duran lo mismo (moras)', desc: 'Cada kana dura exactamente un tiempo. La marca larga ー, la pausa っ y la nasal ん también ocupan un tiempo entero. El japonés no tiene sílaba tónica fuerte como el español.' },
      { title: 'Las partículas は y を se leen distinto', desc: 'は como partícula de tema se lee «wa», no «ha»; を como partícula de objeto se lee «o».' },
      { title: 'El verbo siempre va al final', desc: 'Por larga que sea la frase, el verbo principal (comprar, ir, dar, comer) es la última palabra.' }
    ],
    minimalPairs: [
      { tag: '1. Vocal corta vs larga (un tiempo cambia de generación)', ipa1: 'obasan (tía, 4 tiempos)', ipa2: 'obaasan (abuela, 5 tiempos)', tip: 'Alarga la «a» un tiempo y la tía se convierte en abuela. Nunca acortes las vocales largas.', sentenceCn: 'Allí hay una tía y una abuela.' },
      { tag: '2. Sin pausa vs con っ pequeña', ipa1: 'kite (ven, 2 tiempos seguidos)', ipa2: 'kitte (sello, pausa de 1 tiempo en medio)', tip: 'En la っ pequeña, prepara la boca para la consonante siguiente y contén el aire un tiempo.', sentenceCn: 'Ven aquí y dame los sellos, por favor.' },
      { tag: '3. Sorda vs sonora (las dos rayitas ゛)', ipa1: 'kaki (caqui, sorda)', ipa2: 'kagi (llave, sonora)', tip: 'Las rayitas ゛ indican sonido sonoro: las cuerdas vocales tienen que vibrar claramente.', sentenceCn: 'La llave y el caqui están en la mesa.' },
      { tag: '4. Sin ん vs con ん', ipa1: 'kago (cesta, 2 tiempos)', ipa2: 'kango (enfermería, 3 tiempos)', tip: 'ん también ocupa un tiempo entero ella sola.', sentenceCn: 'En la cesta hay un libro de enfermería.' },
      { tag: '5. Katakana corta vs larga ー', ipa1: 'biru (edificio, 2 tiempos)', ipa2: 'biiru (cerveza, 3 tiempos)', tip: 'Al pedir cerveza en Japón, mantén la ー un tiempo entero o el camarero oirá «edificio».', sentenceCn: 'Bebemos cerveza fría en este edificio.' },
      { tag: '6. Tío vs abuelo (i larga)', ipa1: 'ojisan (tío, 4 tiempos)', ipa2: 'ojiisan (abuelo, 5 tiempos)', tip: 'Una い detrás de un kana con «i» hace la «i» el doble de larga.', sentenceCn: 'Mi tío y mi abuelo están bien.' },
      { tag: '7. Aquí vs instituto (o larga)', ipa1: 'koko (aquí, 2 tiempos)', ipa2: 'koukou (instituto, 4 tiempos)', tip: 'Detrás de un kana con «o», う no se lee «u»: alarga la «o» un tiempo más.', sentenceCn: 'Este es mi instituto.' },
      { tag: '8. Cuesta vs escritor (さか vs さっか)', ipa1: 'saka (cuesta, 2 tiempos)', ipa2: 'sakka (escritor, 3 tiempos con pausa)', tip: 'さっか tiene una pausa clara de un tiempo en medio.', sentenceCn: 'En esa cuesta vive un escritor famoso.' },
      { tag: '9. Sorda vs sonora al principio (tiempo vs electricidad)', ipa1: 'tenki (el tiempo, t sorda)', ipa2: 'denki (electricidad; luz, d sonora)', tip: 'La «d» japonesa es firme, no la «d» suave de «nada».', sentenceCn: 'Hoy hace buen tiempo, así que apago la luz.' },
      { tag: '10. ょ pequeña vs よ grande (hospital vs peluquería)', ipa1: 'byouin (hospital, la ょ pequeña se funde)', ipa2: 'biyouin (peluquería, la よ grande es otro tiempo)', tip: 'La ょ pequeña se funde con び en «byo»; la よ grande se lee aparte: bi-yo-u-in. ¡No entres por la puerta equivocada!', sentenceCn: 'Al lado del hospital hay una peluquería.' }
    ],
    legoWords: {
      verbs: glosses(['dar', 'ir', 'comer', 'comprar', 'ver; mirar', 'enviar', 'entender', 'hacer', 'haber; estar (cosas)', 'deme…, por favor', 'ayudar', 'beber']),
      nouns: glosses(['yo', 'esto', 'agua', 'dinero', 'estación (de tren)', 'hotel', 'baño', 'móvil', 'documentos; informe', 'hoy', 'mañana', 'ahora']),
      modifiers: [
        ...glosses(['bueno', 'caro; alto', 'barato', 'rico (de sabor)', 'está bien', 'gratis', 'muy', 'dónde', 'cuánto (precio)']),
        { w: 'は (partícula)', cn: 'marca el tema («en cuanto a…»)' },
        { w: 'を (partícula)', cn: 'marca el objeto' },
        { w: 'に (partícula)', cn: 'a / para (destino)' }
      ]
    }
  }
};
