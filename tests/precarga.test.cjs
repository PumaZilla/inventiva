'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

async function prueba() {
  const progreso = {};
  const intentos = [];
  let activas = 0;
  let maximo = 0;
  let fallo = true;
  const boton = {
    focus() {},
    addEventListener(tipo, reintentar) {
      assert.equal(tipo, 'click');
      assert.equal(this.hidden, false);
      assert.equal(progreso.value, 5);
      assert.equal(progreso.max, 6);
      fallo = false;
      reintentar();
    },
  };
  const elementos = {
    'chapter-loader': { setAttribute() {} },
    'loader-retry': boton,
    'loader-status': {},
    'loader-progress': progreso,
  };
  class Imagen {
    async decode() {
      intentos.push(this.src);
      maximo = Math.max(maximo, ++activas);
      await new Promise((resolve) => setImmediate(resolve));
      activas--;
      if (this.src === 'muelle' && fallo) throw new Error('Sin conexión');
    }
    removeAttribute() {}
  }
  const contexto = vm.createContext({
    Image: Imagen,
    document: { getElementById: (id) => elementos[id] },
    setTimeout,
    clearTimeout,
  });
  vm.runInContext(fs.readFileSync(__dirname + '/../compartido/precarga.js', 'utf8'), contexto);
  const imagenes = ['lonja', 'muelle', 'libro', 'escamas', 'sireno', 'lola'];
  await contexto.precargarImagenes([...imagenes, 'libro']);
  assert.deepEqual(intentos, [...imagenes, 'muelle']);
  assert.equal(maximo, 4);
  assert.equal(progreso.value, 6);
  assert.equal(boton.hidden, true);
  console.log('Precarga · concurrencia, progreso, deduplicación y reintento selectivo correctos');
}

prueba().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
