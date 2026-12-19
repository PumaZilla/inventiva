'use strict';
const assert = require('node:assert/strict');
const init = require('../capitulo2/vendor/sql-wasm-inline.js');
const { retos, abrirRegistros, evaluar, consultar } = require('../capitulo2/registro.js');

init()
  .then((SQL) => {
    const db = abrirRegistros(SQL);
    const comprobar = (n, texto) => evaluar(db, retos[n - 1], texto);
    const filas = [12, 12, 12, 4, 5, 7, 3, 3, 12, 12, 2, 3, 1];
    assert.equal(retos.length, filas.length);
    for (const [i, reto] of retos.entries()) {
      assert.equal(reto.base.split('|').length, 2, `Reto ${i + 1} sin hueco único`);
      assert.ok(reto.respuesta.trim(), `El reto ${i + 1} necesita una respuesta`);
      if (reto.opciones) assert.ok(reto.opciones.includes(reto.respuesta));
      const { acierto, resultado } = evaluar(db, reto, reto.respuesta);
      assert.ok(acierto, `Reto ${i + 1}`);
      assert.equal(resultado.values.length, filas[i]);
    }
    assert.equal(comprobar(1, 'hora').acierto, false);
    assert.equal(comprobar(1, '*').acierto, true);
    assert.equal(comprobar(6, '>=').acierto, false);
    assert.equal(comprobar(7, 'OR').acierto, false);
    assert.equal(comprobar(8, 'WHERE kg > 200 AND carga = ‘Merluza’;').acierto, true);
    assert.equal(comprobar(5, "'Merluza'").resultado.values.length, 5);
    for (const carga of ["'merluza'", "'MERLUZA'"]) {
      const intento = comprobar(5, carga);
      assert.equal(intento.acierto, false);
      assert.equal(intento.resultado.values.length, 0);
    }
    for (const palabra of ['KG', 'Kg', 'kG']) {
      assert.throws(() => comprobar(3, palabra), /mayusculas/);
    }
    for (const columna of ['Barco', 'HORA', 'Carga', 'KG', 'Muelle']) {
      assert.throws(() => consultar(db[0], `select ${columna} from entradas`), /mayusculas/);
    }
    assert.throws(() => consultar(db[0], 'select * from Entradas'), /mayusculas/);
    assert.equal(comprobar(10, 'desc').acierto, true);
    assert.equal(
      comprobar(13, "select * from entradas where carga='Merluza' and kg>200 order by hora asc limit 1")
        .acierto,
      true,
    );
    assert.equal(
      comprobar(13, "Select * FrOm entradas WhErE carga='Merluza' And kg>200 Order By hora Asc Limit 1")
        .acierto,
      true,
    );
    assert.throws(() => comprobar(5, "'merluza' COLLATE NOCASE"));
    assert.equal(consultar(db[0], "SELECT * FROM entradas WHERE barco = 'maruxía'").values.length, 0);
    assert.equal(comprobar(9, 'muelle').acierto, false);
    assert.equal(comprobar(10, 'ASC').acierto, false);
    assert.equal(comprobar(11, '1').acierto, false);
    assert.equal(comprobar(12, "WHERE kg > 200 AND carga='Merluza' ORDER BY hora").acierto, true);
    assert.equal(comprobar(13, "SELECT * FROM entradas WHERE barco = 'Maruxía'").acierto, false);
    assert.equal(
      comprobar(13, "SELECT * FROM entradas WHERE carga='Merluza' AND kg>200 LIMIT 1").acierto,
      false,
    );
    assert.deepEqual(comprobar(13, retos[12].respuesta).resultado.values, [
      ['Maruxía', '06:45', 'Merluza', 280, 4],
    ]);
    assert.throws(() => consultar(db[0], 'SELECT * FROM entradas; SELECT * FROM entradas'));
    assert.throws(() => consultar(db[0], 'DELETE FROM entradas'));
    for (const base of db) base.close();
    console.log('Lonja · 13 retos, filtros, orden, equivalencias y resultado final correctos');
  })
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
