'use strict';

const LETTER_HTML =
  '<article class="cesar-letter"><p class="letter-date">Vigo, 14 de noviembre de 1893</p><p>Profesor Criptóbal:</p><p>Venga a Vigo con Lola. La baliza del puerto ha desaparecido y alguien está enviando órdenes con mi nombre. No sé en quién confiar.</p><p>En este sobre encontrará una pieza de latón. Guárdela: dos letras pueden señalar el camino.</p><p>Al llegar al Casco Vello, enfrente la <strong>A</strong> a la <strong>D</strong> y busque:</p><strong class="cipher">WDOOHU</strong><p>Pregunten allí por Clotilde Tic-Tac. Les contaré el resto cuando sea seguro.</p><p class="letter-signature">César</p></article>';
const dialogueLines = [
  {
    speaker: 'Lola Bitácora',
    text: '¡Mire la ría, profesor! Vigo es todavía más bonita que en los mapas. Aunque venir hasta Galicia por una carta misteriosa… eso sí que no estaba en nuestros planes.',
  },
  {
    speaker: 'Profesor Criptóbal',
    text: 'La escribió y firmó un tal César. Nos pide ayuda: ha desaparecido la baliza del puerto y alguien envía órdenes usando su nombre.',
  },
  {
    speaker: 'Lola Bitácora',
    text: 'Y dentro del sobre venía esto. Pesa lo suyo… tiene dos discos, letras por todas partes y una pequeña muesca. No parece una moneda de recuerdo.',
  },
  {
    speaker: 'Profesor Criptóbal',
    text: 'Todavía no sabemos para qué sirve. César escribió: «Al llegar al Casco Vello, enfrente la A a la D». Después dejó seis letras: WDOOHU.',
  },
  {
    speaker: 'Lola Bitácora',
    text: 'Voy a apoyar la maleta en ese banco. Saquemos la carta y la pieza. Quizá las letras no estén ahí de adorno.',
  },
  {
    speaker: 'Profesor Criptóbal',
    text: 'Buena idea. Acabamos de llegar a Vigo y ya tenemos un lugar que encontrar. Empecemos por leer con cuidado lo que nos ha escrito César.',
  },
];
const clockshopLines = [
  {
    speaker: 'Lola Bitácora',
    text: 'Aquí está: «Relojería Tic-Tac». Pero la puerta está cerrada… Profesor, este timbre tiene una ranura. ¡Parece que hay que introducir una contraseña!',
  },
  {
    speaker: 'Profesor Criptóbal',
    text: 'Qué recibimiento tan peculiar. Encima de la ranura pone «HASH MD5». Y debajo hay una placa con una sola palabra: «RELOJ».',
  },
  {
    speaker: 'Lola Bitácora',
    text: '¿Probamos con RELOJ? Aunque, si fuera tan fácil, la señora Tic-Tac podría haber dejado una llave debajo del felpudo.',
  },
  {
    speaker: 'Profesor Criptóbal',
    text: 'Creo que nos pide la huella de esa palabra. MD5 transforma un texto en una cadena de treinta y dos caracteres. No es como los discos de César: aquí no se descifra un mensaje.',
  },
  {
    speaker: 'Lola Bitácora',
    text: 'Entonces la palabra de la placa es la pista… RELOJ, en mayúsculas. ¡Esta relojera se toma muy en serio las visitas!',
  },
  {
    speaker: 'Profesor Criptóbal',
    text: 'Examinemos el timbre de cerca. Introduzcamos la contraseña en la ranura y pulsemos el botón. A ver si la señora Tic-Tac nos recibe.',
  },
];

const ARRIVAL =
  'Por fin, Vigo. Apenas hemos bajado del barco y ya tengo las botas mojadas. Espero que la carta de ese tal César justifique el viaje, Lola.';
const story = {
  arrival: [{ speaker: 'Profesor Criptóbal', text: ARRIVAL }, ...dialogueLines],
  'letter-solved': [
    {
      speaker: 'Lola Bitácora',
      text: '¡TALLER! Profesor, las letras dicen TALLER. César quiere que busquemos a Clotilde Tic-Tac.',
    },
    {
      speaker: 'Profesor Criptóbal',
      text: 'Muy bien, Lola. Aquellos relojes del escaparate parecen una buena pista. Acerquémonos a la tienda.',
    },
    {
      speaker: 'Lola Bitácora',
      text: 'Espero que la señora Tic-Tac tenga respuestas. Aunque, con ese apellido, seguramente solo tendrá tiempo.',
    },
  ],
  clockshop: clockshopLines,
  workshop: [
    {
      speaker: 'Señora Tic-Tac',
      text: 'Así que ustedes son los amigos de César… Pasen, pero no crean que voy a ayudar a cualquiera que sepa pulsar un timbre.',
    },
    {
      speaker: 'Profesor Criptóbal',
      text: 'Entiendo su cautela, señora Tic-Tac. ¿Cómo podemos ganarnos su confianza?',
    },
    {
      speaker: 'Señora Tic-Tac',
      text: 'Demostrando su inteligencia. Mi reloj de bolsillo se ha parado. Si consiguen arreglarlo, les ayudaré a encontrar a César.',
    },
    {
      speaker: 'Lola Bitácora',
      text: '¡Trato hecho! Aunque espero que no tengamos que esperar sentados a que vuelva a dar la hora…',
    },
    {
      speaker: 'Señora Tic-Tac',
      text: 'Le faltan tres engranajes. Cada uno está protegido por una palabra: la primera en binario, la segunda en octal y la tercera en hexadecimal.',
    },
    {
      speaker: 'Profesor Criptóbal',
      text: 'Distintas bases para escribir números. Y esos números representan letras, ¿verdad?',
    },
    {
      speaker: 'Señora Tic-Tac',
      text: 'Exacto. Cada grupo corresponde a una letra del código ASCII. Cada palabra correcta coloca un engranaje en su sitio.',
    },
    {
      speaker: 'Lola Bitácora',
      text: 'Tres palabras, tres piezas. Profesor, empecemos con los ceros y unos. ¡Vamos a devolverle el tic-tac!',
    },
  ],
  'clock-solved': [
    {
      speaker: 'Lola Bitácora',
      text: '¡Tic… tac… tic… tac! ¡Ha vuelto a funcionar! Los tres engranajes están en su sitio, señora Tic-Tac.',
    },
    {
      speaker: 'Señora Tic-Tac',
      text: 'Buen oído y buena cabeza. Han cumplido su parte, y yo cumpliré la mía: les ayudaré. César estuvo aquí antes de enviar aquella carta.',
    },
    {
      speaker: 'Profesor Criptóbal',
      text: 'Entonces escuchamos con atención. Cuéntenos qué ocurrió, señora Tic-Tac.',
    },
    {
      speaker: 'Señora Tic-Tac',
      text: 'César me dejó una caja. «Guárdala para la pareja de detectives que vendrá a Vigo», me dijo. Ahora sé que se refería a ustedes.',
    },
    {
      speaker: 'Lola Bitácora',
      text: '¡Qué antigua parece! Y mire esa cerradura, profesor: tiene cinco números. César no pensaba ponérnoslo fácil.',
    },
    {
      speaker: 'Señora Tic-Tac',
      text: 'También dejó esta nota doblada, junto a la caja. No la he leído; era para ustedes.',
    },
    {
      speaker: 'Profesor Criptóbal',
      text: 'Gracias, señora Tic-Tac. Lola, desdoblemos la nota. Veamos qué quiere contarnos César esta vez.',
    },
  ],
  'door-solved': [
    {
      speaker: 'Lola Bitácora',
      text: '¡Clic! ¿Lo ha oído, profesor? El cerrojo se ha soltado. ¡La huella era la contraseña!',
    },
    {
      speaker: 'Profesor Criptóbal',
      text: 'Bien pensado, Lola. Guarda la carta y la pieza de latón. Algo me dice que César todavía tiene mucho que contarnos.',
    },
    {
      speaker: 'Lola Bitácora',
      text: 'Ya están a buen recaudo. ¿Señora Tic-Tac? Somos el profesor Criptóbal y Lola Bitácora. ¡Nos envía César!',
    },
  ],
};
const BOX_CODE = '98765';
story['box-open'] = [
  {
    speaker: 'Lola Bitácora',
    text: '¡Clic! ¿Lo ha oído, profesor? La cerradura ha cedido. Espere… hay una nota dentro de la caja.',
  },
  {
    speaker: 'Profesor Criptóbal',
    text: 'Sácala con cuidado, Lola. Parece que César nos ha dejado el siguiente paso de nuestra investigación.',
  },
  {
    speaker: 'Lola Bitácora',
    text: 'Habla del profe Kike y de una estatua. Y debajo hay unos números… Acerquemos la nota para leerla bien.',
  },
];
