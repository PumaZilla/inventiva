# Capítulo 2 · El misterio del puerto

## Los 13 retos de la lonja

- Retos 1 a 3. Explorar la tabla y elegir columnas con SELECT y FROM.
- Retos 4 a 8. Filtrar texto y números con WHERE y combinar pistas con AND.
- Retos 9 a 11. Ordenar con ORDER BY, ASC y DESC y recortar con LIMIT.
- Retos 12 y 13. Reconstruir la consulta para localizar el barco que transportó la caja de latón.

El registro usa datos ficticios y SQLite en memoria con sql.js 1.17.0, incluido en `capitulo2/vendor/` con su licencia. El taller acepta consultas SELECT sencillas sobre la tabla entradas. Compara los resultados con los de una consulta de referencia en dos conjuntos de datos para admitir diferentes soluciones y detectar respuestas que solo acierten por casualidad. Las palabras clave admiten cualquier combinación de mayúsculas y minúsculas, como `SELECT`, `Select` o `select`. El registro de Escamas exige copiar exactamente los nombres de la tabla y las columnas, como `entradas` y `kg`. Los valores se comparan respetando las mayúsculas y minúsculas de los datos.

En clase, cada alumno abre el enlace en una pestaña nueva. Cada página crea sus propias bases de datos de solo lectura y ejecuta las consultas en el dispositivo. El progreso y los borradores se guardan por pestaña en `sessionStorage` con la clave `inventiva-lonja-v2`. Se conservan al recargar si el navegador permite ese almacenamiento. Para cambiar de alumno en el mismo ordenador, abrir el enlace en una pestaña nueva. Duplicar una pestaña o restaurar una cerrada puede copiar el estado inicial. No se importa la partida compartida de la versión anterior. Tras resolver la última consulta, Lola localiza la caja en el muelle cuatro. El capítulo se cierra con «¡Gracias por jugar al capítulo 2!» y permite revisar la consulta o iniciar una partida nueva.

Para comprobar los ejercicios, ejecutar `node tests/lonja.test.cjs`.

## Historia y navegación

La partida comienza en la relojería y sigue por el Casco Vello hasta el Sireno en la Puerta del Sol. En el reverso del recibo, César ha escrito «El Sireno escucha a quien le sabe hablar». Lola dice la palabra de la caja ante el micrófono. La puerta se desbloquea y dentro encuentran el libro. El señor Escamas abre el cierre de latón y les acompaña a la lonja.

Cada ejercicio empieza con una conversación de `capitulo2/historia.js`. Los personajes dan la información necesaria antes de abrir la libreta. Los 13 retos dejan una parte de la consulta para completar, empezando por la selección de columnas. La página derecha abre siempre en la tabla de entradas. El resultado solo se calcula al pulsar el triángulo. Al repetir un reto superado, el hueco vuelve a estar vacío. Solo «Ver mi consulta» en el desenlace recupera la última solución de forma explícita. Una consulta válida muestra sus filas aunque la respuesta sea incorrecta. Los errores de SQL aparecen en la misma página. La flecha de vuelta permite releer la conversación sin perder el borrador.

El índice de cada escena indica cuántos retos la preceden. El cuarto campo opcional de cada intervención muestra el recibo, la orden firmada o el libro recogido. El quinto permite mantener a Escamas en pantalla durante las respuestas de Lola. La fuente manuscrita Kalam se incluye localmente en `capitulo2/vendor/` con su licencia.
