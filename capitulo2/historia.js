'use strict';

// Cada escena se sitúa justo antes del reto con este índice (o después del último).
const nombres = {
  lola: 'Lola Bitácora',
  profesor: 'Profesor Criptóbal',
  tic: 'Señora Tic-Tac',
  escamas: 'Señor Escamas',
};
const lugares = {
  taller: 'Relojería Tic-Tac',
  calle: 'Casco Vello',
  sireno: 'Puerta del Sol, al pie del Sireno',
  microfono: 'Compartimento y micrófono en la base del Sireno',
  abierto: 'Compartimento abierto con el libro de la lonja',
  mesa: 'Lonja de Vigo, mostrador de la balanza',
  lonja: 'Lonja de Vigo, libro abierto',
  muelle: 'Muelle 4',
};

const papeles = {
  reverso: {
    titulo: 'Lonja de Vigo · Recibo',
    texto: 'El Sireno escucha a quien le sabe hablar.',
  },
  recibo: {
    titulo: 'Lonja de Vigo · Recibo',
    texto:
      'Preguntad por la caja de latón en el puesto de SAR… Si quedan varios barcos, elegid el que llegó primero.',
  },
  orden: {
    titulo: 'Orden de recogida',
    texto: 'La caja de latón llegó en el barco con la carga más pesada. Id allí de inmediato.',
  },
};

const escenas = {
  0: [
    [
      'taller',
      'lola',
      'Señora Tic-Tac, ¿es normal que el reloj que arreglamos ayer dé cada campanada dos veces?',
    ],
    [
      'taller',
      'tic',
      '¡Ah! La primera da la hora. La segunda es para mi marido, que nunca escucha la primera.',
    ],
    [
      'taller',
      'lola',
      'Pues a mí me ha dado un susto… Casi se me cae la nota de César dentro de la caja otra vez.',
    ],
    ['taller', 'tic', '¿Y qué os decía la nota?'],
    [
      'taller',
      'lola',
      'Unas coordenadas y una palabra escondida. ¡PESCADO! El profe Kike nos confirmó que el punto del mapa está en la Puerta del Sol.',
    ],
    [
      'taller',
      'tic',
      '¡Anda! Cuando César me dejó la caja, se le cayó esto del bolsillo. Creí que era la cuenta de la cena.',
    ],
    ['taller', 'lola', 'Es un recibo de la lonja. Por detrás hay una frase de César…', 'reverso'],
    [
      'taller',
      'tic',
      'Guardadlo bien. Cuando lleguéis a la Puerta del Sol, mirad a los pies del Sireno. A César se le dan muy bien los escondites.',
    ],
    [
      'calle',
      'profesor',
      'Ayer llegamos a Vigo por la desaparición de una baliza. Hoy nos manda a buscar pescado un hombre al que ni siquiera conocemos.',
    ],
    [
      'calle',
      'lola',
      'Recuerde la carta, profesor. Alguien está enviando órdenes en nombre de César. Por eso nos dejó el disco de latón y todas esas pistas.',
    ],
    ['calle', 'profesor', 'Pues espero que la siguiente pista sea un desayuno.'],
    [
      'sireno',
      'lola',
      '¡La Puerta del Sol! Y ahí está el Sireno, justo donde indicaban las coordenadas de la caja.',
    ],
    ['sireno', 'profesor', 'Lola, acércate. ¿Ves esas dos bisagras en la base de la columna?'],
    [
      'microfono',
      'lola',
      '¡Anda! Parece que el Sireno tiene un compartimento secreto. Y esa rejilla… ¿es un micrófono?',
    ],
    [
      'microfono',
      'profesor',
      '¡Por eso decía César que el Sireno escucha! Probemos con la palabra secreta de la caja.',
    ],
    ['microfono', 'lola', 'A ver si se oye bien desde aquí… ¡PESCADO!'],
    ['microfono', 'profesor', '¡Clic! Se ha soltado el pestillo. Tira del asa, Lola.'],
    ['abierto', 'lola', '¡Hay un libro dentro! Lleva un ancla dorada en la cubierta.'],
    ['sireno', 'lola', 'Ya lo tengo, profesor. ¿Me ayuda con el cierre?', 'libro'],
    [
      'sireno',
      'profesor',
      'Tiene un cierre de latón. Está bloqueado. Y por más que busco, no veo dónde meter una llave.',
    ],
    ['sireno', 'escamas', '¡Eh, con cuidado! Si sigue tirando así, va a arrancarle el lomo.'],
    ['sireno', 'lola', '¿Sabe cómo se abre? ¿Y usted quién es?', null, 'escamas'],
    [
      'sireno',
      'escamas',
      'Me llaman el señor Escamas. Llevo el registro de la lonja. Le prometí a César que ayudaría a quien supiera abrir ese compartimento.',
    ],
    [
      'sireno',
      'escamas',
      'Dejadme el libro un momento. Hay que apretar las tapas y deslizar el botón de latón hacia el lomo. Así…',
    ],
    ['sireno', 'lola', '¡Ya está abierto! ¿Cómo sabía el truco?', null, 'escamas'],
    ['sireno', 'escamas', 'Lo puse yo. Mi madre estaba harta de que se me cayeran los recibos al agua.'],
    ['sireno', 'lola', '¿Por eso lleva un corazón en el brazo que dice «AMO A MAMÁ»?', null, 'escamas'],
    [
      'sireno',
      'escamas',
      'Eso fue porque olvidé su cumpleaños. Ahora me acuerdo cada vez que remo. Venid, en la lonja os enseñaré para qué sirve el libro.',
    ],
    [
      'mesa',
      'escamas',
      'Ponedlo aquí, al lado de la balanza. Con cuidado, que el tintero también es de mi madre.',
    ],
    [
      'lonja',
      'escamas',
      'A la derecha apunto las entradas de los barcos. Una fila por llegada. A la izquierda tenéis sitio para escribir las consultas.',
    ],
    [
      'lonja',
      'lola',
      'Aquí pone «SELECT» y luego «FROM entradas». ¿Por qué ha dejado un hueco en medio?',
      null,
      'escamas',
    ],
    [
      'lonja',
      'profesor',
      'Es SQL, un lenguaje para consultar datos. Después de SELECT eliges qué columnas quieres ver. El asterisco las pide todas. FROM indica la tabla.',
    ],
    [
      'lonja',
      'lola',
      'La caja puede estar en cualquier barco. Quiero ver todas las columnas. Voy a completar el hueco y pulsar el triángulo.',
    ],
  ],
  1: [
    ['lonja', 'lola', '¡Doce barcos! Para hacer la lista de sospechosos me basta con los nombres.'],
    [
      'lonja',
      'profesor',
      'En lugar del asterisco, elige solo la columna que contiene el nombre del barco.',
    ],
  ],
  2: [
    [
      'lonja',
      'profesor',
      'Una caja de latón pesa lo suyo. Añadamos otra columna a la lista. Las columnas se separan con una coma.',
    ],
    [
      'lonja',
      'lola',
      'Primero el nombre del barco y después los kilos. Ya he puesto la coma. ¿Importan las mayúsculas?',
    ],
    [
      'lonja',
      'escamas',
      'Puedes escribir SELECT o select. Pero en mi registro hay que copiar los nombres de las tablas y las columnas tal y como están escritos.',
      null,
      'escamas',
    ],
  ],
  3: [
    ['lonja', 'profesor', 'Doce barcos. Si interrogamos a cada capitán durante cinco minutos…'],
    ['lonja', 'lola', '…acabaremos cuando ya estén en alta mar. Déjeme ver ese recibo otra vez.'],
    [
      'lonja',
      'profesor',
      'Dale la vuelta. En el anverso, debajo de esa mancha de aceite, se lee «SAR…».',
      'recibo',
    ],
    ['lonja', 'lola', '¡Sardinas! Y aquí al lado pone «puesto de». Voy a preguntar a la vendedora.'],
    [
      'lonja',
      'profesor',
      'Mientras tanto, yo buscaré qué barcos trajeron sardinas. ¿Dónde habré dejado la lupa?',
    ],
    [
      'lonja',
      'lola',
      'En la mano, profesor. Y recuerde que para filtrar las filas se usa WHERE. Buscamos solo los barcos que trajeron sardinas.',
    ],
  ],
  4: [
    ['lonja', 'lola', '¡Profesor! La vendedora vio la caja, pero dice que venía entre merluzas.'],
    [
      'lonja',
      'profesor',
      'Cambiemos el pescado. Busca las entradas de merluza. Escribe la carga entre comillas simples, con las mismas mayúsculas y minúsculas que en la tabla.',
    ],
  ],
  5: [
    [
      'lonja',
      'lola',
      'Ahora entiendo por qué se reía la vendedora. «Puesto de sardinas» es donde estaba ella cuando vio la caja, no lo que llevaba el barco.',
    ],
    [
      'lonja',
      'profesor',
      'Así que vio cómo descargaban la caja entre las merluzas. Eso nos deja cinco barcos. ¿Recordaba algún nombre?',
    ],
    [
      'lonja',
      'lola',
      'No. Pero al pasar por la báscula oyó que el encargado gritaba «¡La pesa grande, que esto pasa de doscientos!».',
    ],
    ['lonja', 'escamas', '¿Y el Vagalume? Traía doscientos kilos justos. Mi madre compró la mitad.'],
    [
      'lonja',
      'lola',
      '¡Pasaba de doscientos! Veamos todas las cargas de más de 200 kilos, sean del pescado que sean.',
      null,
      'escamas',
    ],
  ],
  6: [
    ['lonja', 'lola', 'Se han colado sardinas y hasta un pulpo. Hay que juntar las dos pistas.'],
    [
      'lonja',
      'profesor',
      'AND exige que se cumplan las dos condiciones. Con OR basta una. Buscamos barcos con merluza y más de 200 kilos.',
    ],
  ],
  7: [
    [
      'lonja',
      'profesor',
      'Maruxía, Alba y Brétema. Voy a copiar los tres nombres en mi libreta. Sujétame la lupa, por favor.',
    ],
    ['lonja', 'lola', '¡El codo, profesor! ¡El tintero!'],
    ['lonja', 'escamas', '¡El tintero de mamá! Por favor, decidme que sigue entero.'],
    [
      'lonja',
      'lola',
      'Está entero. Se ha borrado la pregunta, pero mire la otra página. ¡Los datos de los barcos siguen ahí!',
      null,
      'escamas',
    ],
    [
      'lonja',
      'profesor',
      'Reconstruye el filtro desde WHERE. Merluza y más de 200 kilos. Yo me ocuparé de… quedarme muy quieto.',
    ],
  ],
  8: [
    [
      'lonja',
      'lola',
      '¡Los mismos tres! Pero el vigilante trajo los papeles mezclados. Quiero saber qué barco llegó primero de todos.',
    ],
    [
      'lonja',
      'profesor',
      'ORDER BY ordena por la columna que elijas. ASC va de menor a mayor. Ordena el registro entero por hora de llegada, desde la más temprana.',
    ],
  ],
  9: [
    [
      'lonja',
      'lola',
      'La Dorna llegó la primera. ¡Pero llevaba pulpo! ¿Y si la vendedora se ha equivocado?',
    ],
    [
      'lonja',
      'profesor',
      'O quizá hayamos hecho la pregunta equivocada. Un momento, Lola. Alguien acaba de deslizar un papel por debajo del libro.',
    ],
    ['lonja', 'lola', '¿Quién ha sido? ¡Eh! ¡El del abrigo azul!… Ya se ha perdido entre los puestos.'],
    ['lonja', 'profesor', 'Otra orden firmada por César. Y tiene la tinta fresca.', 'orden'],
    ['lonja', 'lola', '¿La carga más pesada? Apuesto a que es la de merluza.'],
    [
      'lonja',
      'profesor',
      'Yo diría que son sardinas. Ordenemos todos los barcos por kilos, de mayor a menor. En SQL, el orden descendente se escribe DESC.',
    ],
  ],
  10: [
    [
      'lonja',
      'lola',
      '¡Merluza! Vamos a comparar las dos cargas más pesadas con nuestra lista de sospechosos.',
    ],
    [
      'lonja',
      'profesor',
      'LIMIT indica cuántas filas se conservan al principio de la lista. Quedémonos solo con las dos primeras.',
    ],
  ],
  11: [
    ['lonja', 'profesor', 'La Brétema y la Esperanza. Según esa orden deberíamos ir a la Brétema.'],
    [
      'lonja',
      'lola',
      'Espere. La orden dice que la caja llegó en el barco más pesado. ¿Qué decía el recibo de la señora Tic-Tac?',
      'recibo',
    ],
    [
      'lonja',
      'profesor',
      '«Si quedan varios barcos, elegid el que llegó primero». ¡Y nosotros hemos ordenado los barcos por peso!',
    ],
    [
      'lonja',
      'lola',
      'Y fíjese en la firma de la orden. Está al revés. Alguien la ha calcado por el dorso del papel.',
      'orden',
    ],
    [
      'lonja',
      'profesor',
      'Si nos vamos a la Brétema, quien haya escrito esa orden podrá llevarse la caja tranquilamente.',
    ],
    [
      'lonja',
      'lola',
      'Volvamos a los tres barcos con merluza de más de doscientos kilos. Esta vez los quiero por hora de llegada.',
    ],
  ],
  12: [
    ['lonja', 'profesor', 'Ahora necesitamos únicamente los datos del primero de esos tres barcos.'],
    [
      'lonja',
      'lola',
      'Escribiré la consulta entera. Todas las columnas, merluza de más de 200 kilos, por hora de llegada y solo la primera fila.',
    ],
  ],
  13: [
    [
      'muelle',
      'lola',
      '¡El Maruxía, en el muelle cuatro! ¡Mire, profesor! De la grúa cuelga la caja de latón. ¡La hemos encontrado!',
    ],
    ['muelle', null, '¡Gracias por jugar al capítulo 2!'],
  ],
};
