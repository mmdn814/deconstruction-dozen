// Paquete en español · Las 12 frases clave (inglés y japonés), diccionario al pasar el cursor,
// frases para practicar «Construir» y pistas de los bloques.
// core: por idioma y número de frase. Cada fila de mapping es [posición en el idioma, posición literal, posición en la traducción].
// La traducción (nat) sigue el orden del español, así las líneas muestran dónde cambia el orden.

const s = (lit, nat, mapping, trap, workplaceCn) => ({
  lit,
  nat,
  mapping: mapping.map(([enIdx, litIdx, natIdx]) => ({ enIdx, litIdx, natIdx })),
  trap,
  workplaceCn,
  cn: nat.join(' ')
});

export default {
  core: {
    en: {
      1: s(['el / la', 'manzana', 'es', 'roja'], ['La', 'manzana', 'es', 'roja.'], [[0, 0, 0], [1, 1, 1], [2, 2, 2], [3, 3, 3]],
        'Como en español, el inglés necesita el verbo «es» (is). Pero el adjetivo no cambia nunca: red sirve para masculino, femenino y plural.',
        'El informe financiero está listo.'),
      2: s(['ello', 'es', 'de John', 'manzana'], ['Es', 'la manzana', 'de John.'], [[0, 0, 0], [1, 1, 0], [2, 2, 2], [3, 3, 1]],
        "En inglés el sujeto it no se omite nunca. Y el dueño va delante con 's: John's apple = «la manzana de John».",
        'Es la decisión final del cliente.'),
      3: s(['yo', 'doy', 'John', 'la', 'manzana'], ['Le', 'doy', 'la manzana', 'a John.'], [[0, 0, 1], [1, 1, 1], [2, 2, 0], [2, 2, 3], [3, 3, 2], [4, 4, 2]],
        'En inglés no se repite el «le»: verbo + persona + cosa (give John the apple), sin «a». Y el sujeto I siempre se dice.',
        'Le envío a Recursos Humanos el currículum actualizado.'),
      4: s(['nosotros', 'damos', 'a él', 'la', 'manzana'], ['Le', 'damos', 'la manzana.'], [[0, 0, 1], [1, 1, 1], [2, 2, 0], [3, 3, 2], [4, 4, 2]],
        'El pronombre cambia de forma según su función: he (él, sujeto) → him (a él / le, objeto). Y va detrás del verbo, no delante como «le».',
        'Les mostramos los datos del tercer trimestre.'),
      5: s(['él', 'da', 'lo / la', 'a', 'John'], ['Se', 'lo', 'da', 'a John.'], [[0, 0, 2], [1, 1, 2], [2, 2, 1], [3, 3, 3], [4, 4, 0], [4, 4, 3]],
        'Con he / she / it en presente, el verbo lleva -s (gives). Y si lo que das es it, se dice give it to + persona.',
        'Se lo reenvía al gerente.'),
      6: s(['ella', 'da', 'lo / la', 'a', 'él'], ['Ella', 'se', 'lo', 'da.'], [[0, 0, 0], [1, 1, 3], [2, 2, 2], [3, 3, 1], [4, 4, 1]],
        'En inglés los pronombres van detrás del verbo (gives it to him), al revés que en español (se lo da).',
        'Él se lo entrega a ella.'),
      7: s(['¿es', 'la', 'manzana', 'roja?'], ['¿Es', 'roja', 'la', 'manzana?'], [[0, 0, 0], [1, 1, 2], [2, 2, 3], [3, 3, 1]],
        'En inglés la pregunta se forma poniendo el verbo (is) delante del sujeto; no basta con la entonación. Además, en inglés no existe el signo ¿.',
        '¿Está listo el contrato?'),
      8: s(['las', 'manzanas', 'son', 'rojas'], ['Las', 'manzanas', 'son', 'rojas.'], [[0, 0, 0], [1, 1, 1], [2, 2, 2], [3, 3, 3]],
        'En plural solo cambian el sustantivo (apples) y el verbo (are). El artículo the y el adjetivo red no cambian nunca.',
        'Las nuevas funciones están activas.'),
      9: s(['yo', 'debo', 'dar', 'lo / la', 'a', 'él'], ['Debo', 'dárselo.'], [[0, 0, 0], [1, 1, 0], [2, 2, 1], [3, 3, 1], [4, 4, 1], [5, 5, 1]],
        'Después de must va el verbo en infinitivo sin to, y must no cambia nunca con la persona (he must, no «he musts»).',
        'Debo entregárselo hoy.'),
      10: s(['yo', 'quiero', '(para)', 'dar', 'lo / la', 'a', 'ella'], ['Quiero', 'dárselo', 'a ella.'], [[0, 0, 0], [1, 1, 0], [2, 2, null], [3, 3, 1], [4, 4, 1], [5, 5, 2], [6, 6, 2]],
        'En español «quiero dar» va sin nada en medio; en inglés hace falta to: want to give.',
        'Quiero presentárselo a ella.'),
      11: s(['yo estoy', 'yendo', 'a', 'dar', 'lo / la', 'a', 'él', 'mañana'], ['Voy a', 'dárselo', 'mañana.'], [[0, 0, 0], [1, 1, 0], [2, 2, 0], [3, 3, 1], [4, 4, 1], [5, 5, 1], [6, 6, 1], [7, 7, 2]],
        "be going to funciona igual que «ir a + infinitivo»: I'm going to = voy a.",
        'Voy a presentárselo mañana.'),
      12: s(['yo', 'no puedo', 'comer', 'la', 'manzana'], ['No', 'puedo', 'comer', 'la', 'manzana.'], [[0, 0, 1], [1, 1, 0], [1, 1, 1], [2, 2, 2], [3, 3, 3], [4, 4, 4]],
        "El not va pegado al verbo auxiliar (can't, don't), no delante del verbo como el «no» español.",
        'No puedo aceptar esta oferta.')
    },
    ja: {
      1: s(['manzana (tema)', 'roja-es'], ['La manzana', 'es', 'roja.'], [[0, 0, 0], [1, 1, 1], [1, 1, 2]],
        'La partícula は (se lee «wa») marca el tema, y el cortés です va siempre al final. El japonés no tiene artículos ni género.',
        'El informe financiero está listo.'),
      2: s(['eso (tema)', 'de John', 'manzana-es'], ['Esa', 'es', 'la manzana', 'de John.'], [[0, 0, 0], [1, 1, 3], [2, 2, 1], [2, 2, 2]],
        'の funciona al revés que «de»: ジョンのリンゴ = «la manzana de John». El dueño va primero.',
        'Es la decisión final del cliente.'),
      3: s(['yo (tema)', 'a John', 'manzana (objeto)', 'doy'], ['Yo', 'le doy', 'la manzana', 'a John.'], [[0, 0, 0], [1, 1, 3], [2, 2, 2], [3, 3, 1]],
        'El orden japonés es sujeto–objeto–verbo: el verbo あげます (dar) va al final. に marca quién recibe y を marca la cosa.',
        'Le envío mi currículum a Recursos Humanos.'),
      4: s(['nosotros (tema)', 'a él', 'manzana (objeto)', 'damos'], ['Nosotros', 'le damos', 'la manzana', 'a él.'], [[0, 0, 0], [1, 1, 3], [2, 2, 2], [3, 3, 1]],
        'Los pronombres japoneses no cambian de forma: la partícula de detrás indica su función (彼に = a él, 彼は = él).',
        'Les mostramos los datos.'),
      5: s(['él (tema)', 'eso (objeto)', 'a John', 'da'], ['Él', 'se lo', 'da', 'a John.'], [[0, 0, 0], [1, 1, 1], [2, 2, 3], [3, 3, 2]],
        'Mientras を y に vayan pegadas a su palabra, «eso» y «a John» pueden cambiar de lugar sin cambiar el significado.',
        'Ella se lo reenvía al gerente.'),
      6: s(['ella (tema)', 'eso (objeto)', 'a él', 'da'], ['Ella', 'se lo', 'da', 'a él.'], [[0, 0, 0], [1, 1, 1], [2, 2, 3], [3, 3, 2]],
        'Los verbos japoneses no cambian según el sujeto: あげます sirve para yo, tú, él y ella. No hay conjugación por persona.',
        'Él se lo entrega a ella.'),
      7: s(['eso (tema)', 'manzana-es-?'], ['¿Es', 'eso', 'una manzana?'], [[0, 0, 1], [1, 1, 0], [1, 1, 2]],
        'Las preguntas son fáciles: sin cambiar el orden, basta con añadir か (ka) al final. か hace el papel de los signos ¿?',
        '¿Está listo el contrato?'),
      8: s(['manzana (tema)', 'era roja-?'], ['¿Era', 'roja', 'la manzana?'], [[0, 0, 2], [1, 1, 0], [1, 1, 1]],
        'Los adjetivos japoneses tienen su propio pasado: 赤い (es roja) → 赤かった (era roja). No hace falta un verbo «ser».',
        '¿Fue útil la reunión de ayer?'),
      9: s(['yo (tema)', 'eso (objeto)', 'a él', 'debo dar («no dar no vale»)'], ['Yo', 'debo', 'dárselo', 'a él.'], [[0, 0, 0], [1, 1, 2], [2, 2, 3], [3, 3, 1], [3, 3, 2]],
        'No hay una palabra para «deber»: el final del verbo se vuelve una doble negación, ～なければなりません («no hacerlo no vale»).',
        'Tengo que entregárselo hoy.'),
      10: s(['yo (tema)', 'a ella', 'eso (objeto)', 'quiero dar'], ['Yo', 'quiero', 'dárselo', 'a ella.'], [[0, 0, 0], [1, 1, 3], [2, 2, 2], [3, 3, 1], [3, 3, 2]],
        '«Querer hacer» no es otro verbo: basta con cambiar el final del verbo a ～たいです.',
        'Quiero proponérselo a ella.'),
      11: s(['yo (tema)', 'mañana', 'a él', 'eso (objeto)', 'pienso dar'], ['Yo', 'voy a', 'dárselo', 'a él', 'mañana.'], [[0, 0, 0], [1, 1, 4], [2, 2, 3], [3, 3, 2], [4, 4, 1], [4, 4, 2]],
        'Las palabras de tiempo como 明日 (mañana) suelen ir al principio. «Pensar hacer» es la forma de diccionario + つもりです.',
        'Mañana voy a presentárselo a ellos.'),
      12: s(['yo (tema)', 'esa manzana (objeto)', 'no puedo comer'], ['Yo', 'no puedo', 'comer', 'esa manzana.'], [[0, 0, 0], [1, 1, 3], [2, 2, 1], [2, 2, 2]],
        '«No poder» va dentro del final del verbo: el potencial negativo ～られません.',
        'No puedo aceptar esta oferta.')
    }
  },

  // Diccionario al pasar el cursor: mismas claves que baseWordDict en src/data/sentences.js
  wordDict: {
    the: { pos: 'artículo', meaning: 'el / la / los / las (algo que ya conocemos)' },
    apple: { pos: 'sustantivo', meaning: 'manzana' },
    is: { pos: 'verbo be', meaning: 'es / está (con he / she / it)' },
    red: { pos: 'adjetivo', meaning: 'rojo, roja (no cambia nunca)' },
    it: { pos: 'pronombre', meaning: 'ello / lo, la (una cosa ya mencionada)' },
    "john's": { pos: 'posesivo', meaning: "de John (sustantivo + 's indica el dueño)" },
    i: { pos: 'pronombre', meaning: 'yo (siempre en mayúscula)' },
    give: { pos: 'verbo', meaning: 'dar, entregar' },
    john: { pos: 'nombre propio', meaning: 'John (aquí, quien recibe)' },
    we: { pos: 'pronombre', meaning: 'nosotros (sujeto)' },
    him: { pos: 'pronombre', meaning: 'a él / le / lo (objeto)' },
    he: { pos: 'pronombre', meaning: 'él (sujeto)' },
    gives: { pos: 'verbo', meaning: 'da (con he / she / it se añade -s)' },
    to: { pos: 'preposición / infinitivo', meaning: 'a (dirección), o une dos verbos (want to give)' },
    she: { pos: 'pronombre', meaning: 'ella (sujeto)' },
    her: { pos: 'pronombre', meaning: 'a ella / la / le / su' },
    must: { pos: 'verbo modal', meaning: 'deber, tener que (después, verbo sin to)' },
    want: { pos: 'verbo', meaning: 'querer (want to + verbo = querer hacer)' },
    "i'm": { pos: 'contracción', meaning: 'yo soy / yo estoy (I am)' },
    going: { pos: 'gerundio', meaning: 'be going to = ir a (un plan)' },
    tomorrow: { pos: 'adverbio', meaning: 'mañana (suele ir al final de la frase)' },
    "can't": { pos: 'verbo modal', meaning: 'no puedo / no puede (cannot)' },
    eat: { pos: 'verbo', meaning: 'comer (después de can, sin to)' },
    'リンゴは': { pos: 'sustantivo + partícula', meaning: 'manzana (は se lee «wa» y marca el tema)' },
    '赤いです。': { pos: 'adjetivo + cortés', meaning: 'es roja (です la hace cortés)' },
    'それは': { pos: 'pronombre + partícula', meaning: 'eso (tema)' },
    'ジョンの': { pos: 'sustantivo + partícula', meaning: 'de John (の une dos sustantivos)' },
    'リンゴです。': { pos: 'sustantivo + cortés', meaning: 'es una manzana' },
    '私は': { pos: 'pronombre + partícula', meaning: 'yo (tema)' },
    'ジョンに': { pos: 'sustantivo + partícula', meaning: 'a John (に marca quién recibe)' },
    'リンゴを': { pos: 'sustantivo + partícula', meaning: 'la manzana (を, se lee «o», marca el objeto)' },
    'あげます。': { pos: 'verbo, cortés', meaning: 'dar (el verbo siempre va al final)' },
    '私たちは': { pos: 'pronombre + partícula', meaning: 'nosotros (tema)' },
    '彼に': { pos: 'pronombre + partícula', meaning: 'a él (に marca quién recibe)' },
    '彼は': { pos: 'pronombre + partícula', meaning: 'él (tema)' },
    'それを': { pos: 'pronombre + partícula', meaning: 'eso (を marca el objeto)' },
    '彼女は': { pos: 'pronombre + partícula', meaning: 'ella (tema)' },
    'リンゴですか？': { pos: 'sustantivo + pregunta', meaning: '¿es una manzana? (か al final forma la pregunta)' },
    '赤かったですか？': { pos: 'pregunta en pasado', meaning: '¿era roja? (～かった es el pasado)' },
    'あげなければなりません。': { pos: 'obligación', meaning: 'debo dar (literalmente «no dar no vale»)' },
    '彼女に': { pos: 'pronombre + partícula', meaning: 'a ella' },
    'あげたいです。': { pos: 'forma de deseo', meaning: 'quiero dar (raíz del verbo + たい)' },
    '明日': { pos: 'sustantivo de tiempo', meaning: 'mañana (las palabras de tiempo suelen ir al principio)' },
    'あげるつもりです。': { pos: 'forma de plan', meaning: 'pienso dar (forma de diccionario + つもり)' },
    '食べられません。': { pos: 'potencial negativo', meaning: 'no puedo comer (～られません: no poder)' }
  },

  // Frases para practicar «Construir» (las que el estudiante ve en su lengua); misma forma que scenarioBatchesBySkeleton.default
  scenarioBatches: {
    work: [
      ['Mañana pienso enviar la propuesta corregida al cliente.', 'La semana que viene voy a mostrar el nuevo producto al equipo.', 'Mañana tengo que entregar este informe financiero al gerente.', 'Esta tarde pienso enviarle el contrato a ella.', 'No podemos aceptar esta oferta.'],
      ['Este informe de presupuesto ya está listo.', 'Esa es la decisión final del cliente.', 'Tengo que entregárselo hoy mismo al director.', '¿Estás listo para firmar este contrato?', 'Quiero mostrarles los datos más recientes.'],
      ['Ella le reenvió el acta de la reunión al jefe.', 'Estas nuevas funciones se activaron hoy.', 'Mañana pienso informarles sobre este proyecto.', 'Envié mi currículum actualizado a Recursos Humanos.', 'No podemos aprobar este plan porque no hay presupuesto suficiente.']
    ],
    daily: [
      ['Mañana pienso devolverle este libro.', 'Quiero enviarle esta foto a mi madre.', 'Este fin de semana voy a comprar un móvil nuevo.', 'Hoy no puedo comerme esta manzana.', '¿Es ese el coche nuevo de John?'],
      ['Ella me dio las llaves.', 'Le dimos el regalo a él.', 'Tengo que contarle la noticia antes de esta noche.', 'Este café está demasiado caliente; no puedo beberlo.', 'Quiero visitarlo mañana.'],
      ['Estas fresas están muy frescas.', 'Ese es el paraguas de ella.', '¿Vas a enviarle el paquete hoy?', 'Compartí con mis amigos el pastel que acababa de comprar.', 'De verdad no me acuerdo de su nombre.']
    ],
    living: [
      ['Mañana pienso transferirle el alquiler al casero.', 'El repartidor me entregó el paquete.', 'Hoy tengo que comprar agua en el supermercado.', '¿Dónde está el baño?', 'La llave de este piso está sobre la mesa.'],
      ['Quiero pedirle un favor a mi vecino.', 'No puedo alquilar este piso porque es demasiado caro.', 'Mañana pienso ir al ayuntamiento a hacer los trámites.', 'El dependiente me dio el bento ya calentado.', 'Esta bolsa de basura hay que sacarla mañana por la mañana.'],
      ['¿Me pasas la carta?', 'Esta ropa es demasiado pequeña; no me cabe.', 'Tengo que darle la llave de repuesto a mi compañero de piso.', 'La cena ya está lista.', 'Este fin de semana pienso limpiar mi habitación.']
    ],
    travel: [
      ['Le di mi pasaporte al agente de aduanas.', 'Perdone, ¿dónde está la estación de tren al aeropuerto?', 'Mañana por la mañana pienso visitar ese museo.', 'Quiero comprar dos billetes de tren bala a Tokio.', '¿El desayuno de este hotel es gratis?'],
      ['Tengo que devolver la tarjeta de la habitación en recepción.', 'El camarero nos trajo la cuenta.', 'Como el vuelo se retrasó, hoy no llego al último tren.', 'Esas son nuestras maletas.', 'Quiero enviarle esta postal a ella.'],
      ['Estos recuerdos son demasiado caros.', '¿Me puede indicar el camino a la estación?', 'Mañana, después de dejar el hotel, pienso dejar aquí mi equipaje.', 'Él le dio su tarjeta de embarque al agente.', 'No puedo comer comida picante.']
    ]
  },

  // Palabras extra de los bloques: pistas en la lengua del estudiante
  legoHints: {
    en: ['el / la (concreto)', 'contrato', 'informe', 'cliente', 'gerente', 'enviar', 'mostrar', 'listo', 'hoy', 'mañana'],
    ja: ['el contrato (objeto)', 'el informe (tema)', 'al cliente', 'al gerente', 'envío', 'muestro', 'hoy', 'mañana', 'está listo']
  }
};
