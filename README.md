# Investigadores Inventiva

Una aventura gráfica en Vigo para enseñar informática en la ESO. Lola Bitácora y el profesor Criptóbal siguen el rastro de César entre la relojería y el puerto.

| Jugar | Qué se practica | Guía para docentes |
| --- | --- | --- |
| [1 · Llegada a la ciudad](https://inventiva.kike.wtf/capitulo1/) | Cifrado César, huellas digitales y representación de datos en distintas bases | [Recorrido y soluciones](docs/capitulo1.md) |
| [2 · El misterio del puerto](https://inventiva.kike.wtf/capitulo2/) | 13 retos de SQL para seleccionar columnas, filtrar, ordenar y limitar resultados | [Retos y funcionamiento](docs/capitulo2.md) |

## En clase

Cada alumno abre el enlace del capítulo en una pestaña nueva. No se necesitan cuentas. El capítulo 1 recuerda el avance en el navegador. El capítulo 2 mantiene la partida por pestaña y ejecuta SQL en una base de datos local de solo lectura. En un equipo compartido, evita duplicar la pestaña de otro alumno porque el navegador puede copiar su progreso inicial.

Al abrir un capítulo, la lupa muestra el progreso de carga de sus ilustraciones. Si la conexión se interrumpe, **Reintentar** descarga solo las imágenes pendientes. En el capítulo 1, la precarga elige las portadas según la orientación de la pantalla.

## Desarrollo local

Desde la raíz del repositorio, con Python 3 instalado, ejecuta

```sh
python3 -m http.server 4182 --bind 127.0.0.1
```

Abre el [capítulo 1](http://127.0.0.1:4182/capitulo1/) o el [capítulo 2](http://127.0.0.1:4182/capitulo2/). Los cambios se ven al recargar. El juego incluye las fuentes, las imágenes y SQLite.

## Organización

- `index.html` abre el capítulo 1 y conserva los parámetros y el fragmento del enlace.
- `capitulo1/` y `capitulo2/` tienen la misma estructura. Cada `historia.js` contiene los diálogos, `app.js` controla el juego y `style.css` define su aspecto.
- `capitulo2/registro.js` contiene los datos ficticios, las consultas y la evaluación de los retos.
- `compartido/` reúne los personajes y escenarios de ambos capítulos. Las ilustraciones exclusivas de cada uno están en su carpeta `assets/`. Consulta el [historial de ilustraciones](docs/ilustraciones.md).
- Las carpetas `vendor/` contienen las dependencias y sus licencias. El primer capítulo usa DM Sans y Libre Caslon Display de Fontsource 5.3.1. El segundo usa Kalam y sql.js 1.17.0.

## Pruebas y publicación

Con Node.js y Python 3, ejecuta desde la raíz

```sh
node tests/md5.test.cjs
node tests/lonja.test.cjs
node tests/precarga.test.cjs
python3 scripts/build_pages.py
```

El empaquetado valida los recursos y regenera `_site/`. Para jugar sin conexión, conserva juntas las carpetas de los capítulos y `compartido/` y abre el `index.html` del capítulo deseado.

[GitHub Actions](.github/workflows/pages.yml) comprueba el código, ejecuta las pruebas y publica `_site/` en [GitHub Pages](https://inventiva.kike.wtf/) con cada envío a `main`. El dominio personalizado se configura en Pages. El CNAME de `inventiva` apunta a `pumazilla.github.io`.
