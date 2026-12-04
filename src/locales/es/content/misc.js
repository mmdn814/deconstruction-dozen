// Paquete en español · Tiempos y ampliaciones de las frases clave (inglés, japonés), personajes del juego de rol y nombres de temas
// drills.<idioma>.<n.º>.t: traducción de cada fila, en el mismo orden de tiempos que src/data/drills.js
// drills.<idioma>.<n.º>.x: [etiqueta, traducción] de cada capa de ampliación

const C = ' (informal)';

export default {
  drills: {
    labels: {
      en: {
        present: 'Presente simple',
        past: 'Pasado simple',
        future: 'Futuro (will)',
        going: 'Futuro (be going to)',
        progressive: 'Presente continuo',
        perfect: 'Presente perfecto'
      },
      ja: {
        present: 'Cortés · presente / futuro (～ます)',
        past: 'Cortés · pasado (～ました)',
        plain: 'Llano · presente (con amigos)',
        plainPast: 'Llano · pasado (con amigos)',
        progressive: 'En curso / todavía no (～ています)',
        volitional: 'Propuesta (～ましょう)',
        plan: 'Plan (～つもり)'
      }
    },
    forms: ['afirmativa', 'negativa', 'pregunta'],
    customForms: {
      '肯定 / 提议': 'afirmativa / propuesta',
      '否定 / 邀请': 'negativa / invitación',
      '疑问 / 征求': 'pregunta / ofrecimiento',
      一般疑问: 'pregunta de sí o no',
      特殊疑问: 'pregunta con interrogativo',
      否定疑问: 'pregunta negativa',
      提问: 'pregunta',
      肯定回答: 'respuesta: sí',
      否定回答: 'respuesta: no'
    },
    expandNote: {
      en: 'En inglés muchos modificadores van detrás del sustantivo (on the table, that my mother bought), pero el adjetivo simple va delante (the red apple), al revés que en español.',
      ja: 'En japonés todos los modificadores van delante del sustantivo, así que la frase crece hacia la izquierda, y el verbo siempre queda al final.'
    },
    en: {
      1: {
        note: 'El verbo be cambia con el tiempo: is → was → will be → has been. Para negar, basta con añadir not detrás.',
        t: [
          ['La manzana es roja.', 'La manzana no es roja.', '¿Es roja la manzana?'],
          ['La manzana era roja.', 'La manzana no era roja.', '¿Era roja la manzana?'],
          ['La manzana se pondrá roja.', 'La manzana no se pondrá roja.', '¿Se pondrá roja la manzana?'],
          ['La manzana lleva toda la semana roja.', 'La manzana no lleva mucho tiempo roja.', '¿Lleva mucho tiempo roja la manzana?']
        ],
        x: [['frase base', 'La manzana es roja.'], ['+ adjetivo', 'La manzana grande es roja.'], ['+ lugar', 'La manzana grande de la mesa es roja.'], ['+ grado', 'La manzana grande de la mesa es muy roja.'], ['+ oración de causa', 'La manzana grande de la mesa es muy roja porque está madura.']]
      },
      2: {
        note: "'s significa «de» y no cambia con el tiempo; solo cambian is / was / will be.",
        t: [
          ['Es la manzana de John.', 'No es la manzana de John.', '¿Es la manzana de John?'],
          ['Era la manzana de John.', 'No era la manzana de John.', '¿Era la manzana de John?'],
          ['Será la manzana de John.', 'No será la manzana de John.', '¿Será la manzana de John?']
        ],
        x: [['frase base', 'Es la manzana de John.'], ['+ adjetivo', 'Es la manzana roja de John.'], ['+ oración de relativo', 'Es la manzana roja que compró John.'], ['+ tiempo y lugar', 'Es la manzana roja que John compró ayer en el mercado.'], ['+ I think', 'Creo que es la manzana roja que John compró ayer en el mercado.']]
      },
      3: {
        note: 'give es irregular: give → gave → given. Para negar y preguntar se usa do / did, y el verbo vuelve al infinitivo.',
        t: [
          ['Le doy la manzana a John.', 'No le doy la manzana a John.', '¿Le doy la manzana a John?'],
          ['Le di la manzana a John.', 'No le di la manzana a John.', '¿Le di la manzana a John?'],
          ['Le daré la manzana a John.', 'No le daré la manzana a John.', '¿Quieres que le dé la manzana a John?'],
          ['Le estoy dando la manzana a John.', 'No le estoy dando la manzana a John.', '¿Le estoy dando la manzana a John?'],
          ['Ya le he dado la manzana a John.', 'Todavía no le he dado la manzana a John.', '¿Ya le he dado la manzana a John?']
        ],
        x: [['frase base', 'Le doy la manzana a John.'], ['+ adjetivo', 'Le doy la manzana roja a John.'], ['+ tiempo', 'Le doy la manzana roja a John todas las mañanas.'], ['+ lugar', 'Le doy la manzana roja a John en la escuela todas las mañanas.'], ['+ oración de causa', 'Le doy la manzana roja a John en la escuela todas las mañanas porque le gusta la fruta.']]
      },
      4: {
        note: 'him es la forma de objeto y no cambia con el tiempo; lo que cambia es give / gave / have given.',
        t: [
          ['Le damos la manzana.', 'No le damos la manzana.', '¿Le damos la manzana?'],
          ['Le dimos la manzana.', 'No le dimos la manzana.', '¿Le dimos la manzana?'],
          ['Le daremos la manzana.', 'No le daremos la manzana.', '¿Le damos la manzana o no?'],
          ['Le estamos dando la manzana.', 'No le estamos dando la manzana.', '¿Le vamos a dar la manzana?'],
          ['Ya le hemos dado la manzana.', 'Todavía no le hemos dado la manzana.', '¿Ya le hemos dado la manzana?']
        ],
        x: [['frase base', 'Le damos la manzana.'], ['+ superlativo', 'Le damos la manzana más grande.'], ['+ ámbito', 'Le damos la manzana más grande de la caja.'], ['+ tiempo', 'Después de comer, le damos la manzana más grande de la caja.'], ['+ oración de causa', 'Después de comer, le damos la manzana más grande de la caja porque nos ayudó.']]
      },
      5: {
        note: "La -s de tercera persona solo aparece en presente: gives. En cuanto usas doesn't / does, el verbo vuelve a give.",
        t: [
          ['Se lo da a John.', 'No se lo da a John.', '¿Se lo da a John?'],
          ['Se lo dio a John.', 'No se lo dio a John.', '¿Se lo dio a John?'],
          ['Se lo dará a John.', 'No se lo dará a John.', '¿Se lo dará a John?'],
          ['Se lo está dando a John.', 'No se lo está dando a John.', '¿Se lo está dando a John?'],
          ['Ya se lo ha dado a John.', 'Todavía no se lo ha dado a John.', '¿Ya se lo ha dado a John?']
        ],
        x: [['frase base', 'Se lo da a John.'], ['+ modo', 'Se lo da a John rápidamente.'], ['+ lugar', 'Se lo da a John rápidamente en la puerta.'], ['+ tiempo', 'Se lo da a John rápidamente en la puerta antes de clase.'], ['+ oración de finalidad', 'Se lo da a John en la puerta antes de clase para que pueda leerlo.']]
      },
      6: {
        note: 'El presente perfecto es has / have + participio. yet va al final de las negaciones y las preguntas: «todavía no» / «¿ya?».',
        t: [
          ['Ella se lo da.', 'Ella no se lo da.', '¿Ella se lo da?'],
          ['Ella se lo dio.', 'Ella no se lo dio.', '¿Ella se lo dio?'],
          ['Ella se lo dará.', 'Ella no se lo dará.', '¿Ella se lo dará?'],
          ['Ella se lo está dando.', 'Ella no se lo está dando.', '¿Ella se lo está dando?'],
          ['Ella ya se lo ha dado.', 'Ella todavía no se lo ha dado.', '¿Ella ya se lo ha dado?']
        ],
        x: [['frase base', 'Ella se lo da.'], ['sustantivo en vez de «lo»', 'Ella le da la carta.'], ['+ modo', 'Ella le da la carta con una sonrisa.'], ['+ lugar', 'Ella le da la carta con una sonrisa en la estación.'], ['+ oración coordinada', 'Ella le da la carta en la estación y él la lee en el tren.']]
      },
      7: {
        note: 'Las preguntas ponen is / was / will / has al principio; las palabras interrogativas (what, when, how long) van todavía antes.',
        t: [
          ['¿Es roja la manzana?', '¿De qué color es la manzana?', '¿No es roja la manzana?'],
          ['¿Era roja la manzana?', '¿De qué color era la manzana?', '¿No era roja la manzana?'],
          ['¿Se pondrá roja la manzana?', '¿Cuándo se pondrá roja la manzana?', '¿No se pondrá roja la manzana?'],
          ['¿Lleva mucho tiempo roja la manzana?', '¿Cuánto tiempo lleva roja la manzana?', '¿No lleva ya una semana roja la manzana?']
        ],
        x: [['frase base', '¿Es roja la manzana?'], ['+ adjetivo', '¿Es roja la manzana grande?'], ['+ lugar', '¿Es roja la manzana grande de la caja?'], ['+ still', '¿Sigue roja la manzana grande de la caja?'], ['+ oración de relativo', '¿Sigue roja la manzana grande que compraste ayer?']]
      },
      8: {
        note: 'Con sujeto plural: are / were / have been. will be es igual en singular y en plural.',
        t: [
          ['Las manzanas son rojas.', 'Las manzanas no son rojas.', '¿Son rojas las manzanas?'],
          ['Las manzanas eran rojas.', 'Las manzanas no eran rojas.', '¿Eran rojas las manzanas?'],
          ['Las manzanas se pondrán rojas.', 'Las manzanas no se pondrán rojas.', '¿Se pondrán rojas las manzanas?'],
          ['Las manzanas están rojas desde el lunes.', 'Las manzanas no llevan mucho tiempo rojas.', '¿Llevan mucho tiempo rojas las manzanas?']
        ],
        x: [['frase base', 'Las manzanas son rojas.'], ['+ all', 'Todas las manzanas son rojas.'], ['+ lugar', 'Todas las manzanas de esta cesta son rojas.'], ['+ dos adjetivos', 'Todas las manzanas de esta cesta son rojas y dulces.'], ['+ oración de causa', 'Todas las manzanas de esta cesta son rojas y dulces porque crecieron al sol.']]
      },
      9: {
        note: "must no tiene pasado ni futuro: se usa have to (had to / will have to). Ojo: must not es «prohibido»; «no hace falta» es don't have to.",
        t: [
          ['Debo dárselo.', 'No tengo que dárselo.', '¿Tengo que dárselo?'],
          ['Tuve que dárselo.', 'No tuve que dárselo.', '¿Tuve que dárselo?'],
          ['Tendré que dárselo.', 'No tendré que dárselo.', '¿Tendré que dárselo?']
        ],
        x: [['frase base', 'Debo dárselo.'], ['sustantivo en vez de «lo»', 'Debo darle la llave.'], ['+ tiempo', 'Debo darle la llave hoy.'], ['+ oración de tiempo', 'Debo darle la llave hoy antes de que se vaya.'], ['+ destino', 'Debo darle la llave hoy antes de que se vaya a Tokio.']]
      },
      10: {
        note: 'Después de want va to + infinitivo; al cambiar el tiempo solo cambia want, y to give queda igual. Para preguntar por los deseos de otro, el sujeto natural es you.',
        t: [
          ['Quiero dárselo a ella.', 'No quiero dárselo a ella.', '¿Quieres dárselo a ella?'],
          ['Quería dárselo a ella.', 'No quería dárselo a ella.', '¿Querías dárselo a ella?'],
          ['Siempre he querido dárselo a ella.', 'Nunca he querido dárselo a ella.', '¿Siempre has querido dárselo a ella?']
        ],
        x: [['frase base', 'Quiero dárselo a ella.'], ['sustantivo en vez de «lo»', 'Quiero darle este libro a ella.'], ['+ tiempo', 'Quiero darle este libro mañana.'], ['+ lugar', 'Quiero darle este libro mañana en la fiesta.'], ['+ oración de causa', 'Quiero darle este libro mañana en la fiesta porque le encantan las historias.']]
      },
      11: {
        note: 'Tres formas de hablar del futuro: be going to es un plan previo; will, una decisión del momento; el presente continuo, algo ya acordado.',
        t: [
          ['Voy a dárselo mañana.', 'No voy a dárselo mañana.', '¿Vas a dárselo mañana?'],
          ['Se lo daré mañana.', 'No se lo daré mañana.', '¿Se lo darás mañana?'],
          ['Se lo doy mañana (ya está acordado).', 'Mañana no se lo doy (ya está decidido).', '¿Se lo das mañana?'],
          ['Se lo di ayer.', 'No se lo di ayer.', '¿Se lo diste ayer?']
        ],
        x: [['frase base', 'Voy a dárselo mañana.'], ['sustantivo en vez de «lo»', 'Voy a darle el dinero mañana.'], ['+ hora concreta', 'Voy a darle el dinero mañana por la mañana.'], ['+ lugar', 'Voy a darle el dinero mañana por la mañana en el banco.'], ['+ oración condicional', 'Si está libre, voy a darle el dinero mañana por la mañana en el banco.']]
      },
      12: {
        note: 'El pasado de can es could; can no tiene futuro, así que se dice will be able to.',
        t: [
          ['Puedo comer la manzana.', 'No puedo comer la manzana.', '¿Puedo comer la manzana?'],
          ['Podía comer la manzana.', 'No pude comer la manzana.', '¿Pudiste comer la manzana?'],
          ['Podré comer la manzana.', 'No podré comer la manzana.', '¿Podrás comer la manzana?']
        ],
        x: [['frase base', 'No puedo comer la manzana.'], ['+ whole', 'No puedo comerme la manzana entera.'], ['+ tiempo', 'Ahora no puedo comerme la manzana entera.'], ['+ oración de causa', 'Ahora no puedo comerme la manzana entera porque estoy lleno.'], ['+ oración más larga', 'Ahora no puedo comerme la manzana entera porque acabo de comer con mis amigos.']]
      }
    },
    ja: {
      1: {
        note: 'Los adjetivos en い cambian de forma ellos solos: 赤い → 赤くない → 赤かった → 赤くなかった. Añade です para hacerlos corteses.',
        t: [
          ['La manzana es roja.', 'La manzana no es roja.', '¿Es roja la manzana?'],
          ['La manzana era roja.', 'La manzana no era roja.', '¿Era roja la manzana?'],
          ['La manzana es roja.' + C, 'La manzana no es roja.' + C, '¿Es roja la manzana?' + C]
        ],
        x: [['frase base', 'La manzana es roja.'], ['+ demostrativo', 'Esta manzana es roja.'], ['+ lugar', 'La manzana de la mesa es roja.'], ['+ adjetivo y grado', 'La manzana grande de la mesa es muy roja.'], ['+ oración que modifica', 'La manzana grande que compró mi madre es muy roja.']]
      },
      2: {
        note: 'Frases con sustantivo: です → でした; la negación es ではありません (al hablar, a menudo じゃないです).',
        t: [
          ['Esa es la manzana de John.', 'Esa no es la manzana de John.', '¿Esa es la manzana de John?'],
          ['Esa era la manzana de John.', 'Esa no era la manzana de John.', '¿Esa era la manzana de John?'],
          ['Esa es la manzana de John.' + C, 'Esa no es la manzana de John.' + C, '¿Esa es la manzana de John?' + C]
        ],
        x: [['frase base', 'Esa es la manzana de John.'], ['+ adjetivo', 'Esa es la manzana roja de John.'], ['+ oración que modifica', 'Esa es la manzana que John compró en el mercado.'], ['+ tiempo', 'Esa es la manzana que John compró ayer en el mercado.'], ['+ と思います', 'Creo que esa es la manzana que John compró ayer en el mercado.']]
      },
      3: {
        note: 'Formas del verbo: あげます → あげません → あげました → あげませんでした. Con amigos se usan las formas llanas: あげる / あげない / あげた / あげなかった.',
        t: [
          ['Le doy (le daré) la manzana a John.', 'No le doy la manzana a John.', '¿Le doy la manzana a John?'],
          ['Le di la manzana a John.', 'No le di la manzana a John.', '¿Le diste la manzana a John?'],
          ['Le doy la manzana a John.' + C, 'No le voy a dar la manzana a John.' + C, '¿Le vas a dar la manzana a John?' + C],
          ['Le di la manzana a John.' + C, 'No le di la manzana a John.' + C, '¿Le diste la manzana a John?' + C]
        ],
        x: [['frase base', 'Le doy la manzana a John.'], ['+ adjetivo', 'Le doy una manzana roja a John.'], ['+ tiempo', 'Le doy una manzana roja a John todas las mañanas.'], ['+ lugar', 'Le doy una manzana roja a John en la escuela todas las mañanas.'], ['+ causa (～ので)', 'A John le gusta la fruta, así que le doy una manzana roja en la escuela todas las mañanas.']]
      },
      4: {
        note: '«Vamos a…» es ～ましょう; una invitación más suave es la pregunta negativa ～ませんか.',
        t: [
          ['Le damos la manzana.', 'No le damos la manzana.', '¿Le damos la manzana?'],
          ['Le dimos la manzana.', 'No le dimos la manzana.', '¿Le dimos la manzana?'],
          ['Vamos a darle la manzana.', '¿Por qué no le damos la manzana?', '¿Le damos la manzana?'],
          ['Le dimos la manzana.' + C, 'No le dimos la manzana.' + C, '¿Le diste la manzana?' + C]
        ],
        x: [['frase base', 'Le damos la manzana.'], ['+ superlativo', 'Le damos la manzana más grande.'], ['+ ámbito', 'Le damos la manzana más grande de la caja.'], ['+ tiempo', 'Después de comer, le damos la manzana más grande de la caja.'], ['+ causa (～ので)', 'Nos ayudó, así que le damos la manzana más grande.']]
      },
      5: {
        note: '「まだ〜ていません」 significa «todavía no»; para preguntar «¿ya?» se usa 「もう〜ましたか」. 渡す es «entregar» y subraya que llega a la persona.',
        t: [
          ['Se lo da a John.', 'No se lo da a John.', '¿Se lo dará a John?'],
          ['Se lo dio a John.', 'No se lo dio a John.', '¿Se lo dio a John?'],
          ['Ahora se lo está entregando a John.', 'Todavía no se lo ha entregado a John.', '¿Ya se lo ha entregado a John?'],
          ['Se lo dio a John.' + C, 'No se lo dio a John.' + C, '¿Se lo dio a John?' + C]
        ],
        x: [['frase base', 'Se lo da a John.'], ['sustantivo en vez de «lo»', 'Le da ese libro a John.'], ['+ modo', 'Le da ese libro a John enseguida.'], ['+ tiempo', 'Antes de clase, le da ese libro a John enseguida.'], ['+ finalidad (～ように)', 'Le da ese libro a John antes de clase para que pueda leerlo.']]
      },
      6: {
        note: 'En el habla informal, は y を se suelen omitir y se sustituyen por una pausa: 彼女、それを彼にあげた？',
        t: [
          ['Ella se lo da.', 'Ella no se lo da.', '¿Ella se lo dará?'],
          ['Ella se lo dio.', 'Ella no se lo dio.', '¿Ella se lo dio?'],
          ['Ella se lo dio.' + C, 'Ella no se lo dio.' + C, '¿Ella se lo dio?' + C]
        ],
        x: [['frase base', 'Ella se lo da.'], ['sustantivo en vez de «lo»', 'Ella le entrega esa carta.'], ['+ modo', 'Ella le entrega la carta con una sonrisa.'], ['+ lugar', 'En la estación, ella le entrega la carta con una sonrisa.'], ['+ oración que modifica', 'Él lee en el tren la carta que ella le dio en la estación.']]
      },
      7: {
        note: 'En el habla cortés se añade か al final para preguntar; con amigos basta con subir la entonación al final, sin か.',
        t: [
          ['¿Eso es una manzana?', '¿Qué es eso?', '¿Eso no es una manzana?'],
          ['¿Eso era una manzana?', '¿Qué era eso?', '¿Eso no era una manzana?'],
          ['¿Eso es una manzana?' + C, '¿Qué es eso?' + C, '¿Eso no es una manzana?' + C]
        ],
        x: [['frase base', '¿Eso es una manzana?'], ['+ adjetivo', '¿Eso es una manzana roja?'], ['+ lugar', '¿Lo que hay en la caja es una manzana roja?'], ['+ origen', '¿Lo que hay en la caja es una manzana roja de Aomori?'], ['+ oración que modifica', '¿Lo que compraste ayer es una manzana roja de Aomori?']]
      },
      8: {
        note: 'Repite el adjetivo en la respuesta: suena más natural que un simple はい. Con amigos se dice うん / ううん.',
        t: [
          ['¿Era roja la manzana?', 'Sí, era roja.', 'No, no era roja.'],
          ['¿Es roja la manzana?', 'Sí, es roja.', 'No, no es roja.'],
          ['¿Era roja la manzana?' + C, 'Sí, era roja.' + C, 'No, no era roja.' + C]
        ],
        x: [['frase base', '¿Era roja la manzana?'], ['+ demostrativo', '¿Era roja esa manzana?'], ['+ lugar', '¿Eran rojas las manzanas del mercado?'], ['+ dos adjetivos', '¿Eran dulces y rojas las manzanas del mercado de ayer?'], ['+ oración que modifica', '¿Eran dulces y rojas las manzanas que viste ayer en el mercado?']]
      },
      9: {
        note: '«Deber» es 〜なければなりません, que al hablar se acorta a 〜なきゃ; «no hace falta» es 〜なくてもいい.',
        t: [
          ['Debo dárselo.', 'No tengo que dárselo.', '¿Tengo que dárselo?'],
          ['Tuve que dárselo.', 'En realidad no tenía que dárselo.', '¿Tuve que dárselo?'],
          ['Tengo que dárselo.' + C, 'No hace falta que se lo dé.' + C, '¿De verdad tengo que dárselo?' + C]
        ],
        x: [['frase base', 'Debo dárselo.'], ['sustantivo en vez de «lo»', 'Debo entregarle la llave.'], ['+ tiempo', 'Hoy debo entregarle la llave.'], ['+ oración de tiempo', 'Hoy debo entregarle la llave antes de que salga.'], ['+ destino', 'Hoy debo entregarle la llave antes de que se vaya a Tokio.']]
      },
      10: {
        note: '～たい cambia como un adjetivo en い: たい → たくない → たかった → たくなかった.',
        t: [
          ['Quiero dárselo a ella.', 'No quiero dárselo a ella.', '¿Quieres dárselo a ella?'],
          ['Quería dárselo a ella.', 'No quería dárselo a ella.', '¿Querías dárselo a ella?'],
          ['Quiero dárselo a ella.' + C, 'No quiero dárselo a ella.' + C, '¿Quieres dárselo a ella?' + C]
        ],
        x: [['frase base', 'Quiero dárselo a ella.'], ['sustantivo en vez de «lo»', 'Quiero darle este libro a ella.'], ['+ tiempo', 'Quiero darle este libro mañana.'], ['+ lugar', 'Quiero darle este libro en la fiesta de mañana.'], ['+ causa (～ので)', 'Le encantan las historias, así que quiero darle este libro en la fiesta de mañana.']]
      },
      11: {
        note: 'El japonés no tiene un futuro propio: la forma ます sirve para presente y futuro, y palabras como 明日 indican cuál es. 〜つもり significa «pensar hacer».',
        t: [
          ['Pienso dárselo mañana.', 'No pienso dárselo mañana.', '¿Piensas dárselo mañana?'],
          ['Se lo daré mañana.', 'No se lo daré mañana.', '¿Se lo darás mañana?'],
          ['Se lo di ayer.', 'No se lo di ayer.', '¿Se lo diste ayer?']
        ],
        x: [['frase base', 'Pienso dárselo mañana.'], ['sustantivo en vez de «lo»', 'Pienso entregarle el dinero mañana.'], ['+ hora concreta', 'Pienso entregarle el dinero mañana por la mañana.'], ['+ lugar', 'Pienso entregarle el dinero mañana por la mañana en el banco.'], ['+ condición (～なら)', 'Si está libre, pienso entregarle el dinero mañana por la mañana en el banco.']]
      },
      12: {
        note: 'Forma potencial: 食べる → 食べられる (poder comer); negativa: 食べられない / 食べられません.',
        t: [
          ['Puedo comer esa manzana.', 'No puedo comer esa manzana.', '¿Puedes comer esa manzana?'],
          ['Pude comer esa manzana.', 'No pude comer esa manzana.', '¿Pudiste comer esa manzana?'],
          ['Puedo comer esa manzana.' + C, 'No puedo comer esa manzana.' + C, '¿Puedes comer esa manzana?' + C]
        ],
        x: [['frase base', 'No puedo comer esa manzana.'], ['+ todo', 'No puedo comerme esa manzana entera.'], ['+ tiempo', 'Ahora no puedo comerme esa manzana entera.'], ['+ causa (～ので)', 'Estoy lleno, así que ahora no puedo comerme esa manzana entera.'], ['+ causa más larga', 'Acabo de comer con mis amigos, así que ahora no puedo comerme esa manzana entera.']]
      }
    }
  },

  personas: {
    en: [
      {
        name: '💼 Negociación comercial (Alex)',
        role: 'Director de compras de una empresa tecnológica norteamericana',
        openingCn: '¡Hola! Qué bien que pudimos hablar un momento. Mira, revisé su propuesta y, sinceramente, las funciones se ven sólidas. ¿Está listo hoy el contrato final para que lo revisemos?',
        scaffoldHint: "Usa la frase 1 (The contract is ready) o la 11 (I'm going to send it to you tomorrow)"
      },
      {
        name: '☕ Encuentro en la cafetería (Mia)',
        role: 'Una amiga diseñadora de Nueva York, simpática y habladora',
        openingCn: '¡Ay, hola! ¡Siéntate! No esperaba encontrarte aquí. Espera, ¿qué libro llevas en la mano? ¿Es la nueva novela de John?',
        scaffoldHint: "Usa la frase 2 (It is John's...) o la 10 (I want to give it to her)"
      }
    ],
    ja: [
      {
        name: '💼 Reunión de negocios en Tokio (director Sato)',
        role: 'Un director japonés amable y meticuloso de una empresa socia',
        openingCn: '¡Gracias por su trabajo! Y gracias por la propuesta del otro día. Por cierto, ¿ya está listo el nuevo contrato?',
        scaffoldHint: 'Usa la frase 1 (はい、準備できています) o la 11 (明日送るつもりです)'
      },
      {
        name: '🍙 Konbini japonés (dependiente Kenta)',
        role: 'Un dependiente amable de una tienda de conveniencia de Tokio',
        openingCn: '¡Bienvenido! ¿Le caliento el bento? ¿Y necesita una bolsa?',
        scaffoldHint: 'Usa la frase 10 (温めたいです) o una respuesta cortés (はい、お願いします)'
      }
    ]
  },

  // Nombres de los temas de palabras (alt es el nombre que se muestra al aprender inglés o español)
  themes: {
    greet: { name: 'Saludos y frases cotidianas' },
    func: { name: 'Palabras funcionales básicas' },
    numbers: { name: 'Números, dinero y contadores' },
    time: { name: 'Hora, fechas y frecuencia' },
    people: { name: 'Personas y familia' },
    body: { name: 'Cuerpo y sensaciones' },
    verbs1: { name: 'Acciones frecuentes ① vida diaria' },
    verbs2: { name: 'Acciones frecuentes ② movimiento y cambio' },
    verbs3: { name: 'Acciones frecuentes ③ pensar y comunicar' },
    adj: { name: 'Palabras para describir' },
    adv: { name: 'Adverbios y conectores' },
    food: { name: 'Comida y bebida' },
    konbini: { name: 'Konbini, izakaya y comer fuera', alt: 'Restaurantes, cafeterías y pedir' },
    shopping: { name: 'Compras y dinero' },
    transit: { name: 'Trenes, shinkansen y direcciones', alt: 'Transporte y direcciones' },
    places: { name: 'Ciudad y lugares' },
    home: { name: 'Alquiler y hogar' },
    daily: { name: 'Artículos de uso diario y droguería', alt: 'Artículos de uso diario e higiene' },
    clothes: { name: 'Ropa y colores' },
    health: { name: 'Médico y medicinas' },
    work: { name: 'En el trabajo' },
    school: { name: 'Estudio e idiomas' },
    tech: { name: 'Móvil, ordenador e internet' },
    nature: { name: 'Tiempo, naturaleza, plantas y animales' },
    leisure: { name: 'Aficiones, viajes y ocio' },
    society: { name: 'Sociedad, noticias y trámites' },
    katakana: { name: 'Préstamos en katakana' }
  }
};
