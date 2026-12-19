'use strict';

const entradas = [
  ['Aurora', '07:30', 'Sardina', 350, 2],
  ['Maruxía', '06:45', 'Merluza', 280, 4],
  ['Esperanza', '09:00', 'Sardina', 400, 1],
  ['Carmen', '07:15', 'Pulpo', 120, 3],
  ['Vagalume', '06:20', 'Merluza', 200, 1],
  ['Alba', '08:10', 'Merluza', 330, 2],
  ['Dorna', '05:40', 'Pulpo', 225, 4],
  ['Estrela', '07:50', 'Sardina', 160, 3],
  ['Brétema', '07:05', 'Merluza', 450, 3],
  ['Gaviota', '05:55', 'Merluza', 95, 1],
  ['Ronsel', '08:45', 'Pulpo', 185, 2],
  ['Faro', '06:10', 'Sardina', 310, 4],
];

const todo = 'SELECT * FROM entradas';
const pista = "WHERE carga = 'Merluza' AND kg > 200";
const orden = 'ORDER BY hora ASC';
// El carácter | marca la parte que completa el alumno. El resto queda fijo.
const retos = [
  { base: 'SELECT | FROM entradas', respuesta: '*', opciones: ['hora', '*', 'kg'] },
  { base: 'SELECT | FROM entradas', respuesta: 'barco', opciones: ['hora', 'barco', 'carga'] },
  { base: 'SELECT barco, | FROM entradas', respuesta: 'kg' },
  { base: todo + "\n| carga = 'Sardina'", respuesta: 'WHERE', opciones: ['FROM', 'WHERE', 'SELECT'] },
  { base: todo + '\nWHERE carga = |', respuesta: "'Merluza'" },
  { base: todo + '\nWHERE kg | 200', respuesta: '>', opciones: ['<', '>=', '=', '>'] },
  { base: todo + "\nWHERE carga = 'Merluza'\n| kg > 200", respuesta: 'AND', opciones: ['OR', 'AND'] },
  { base: todo + '\n|', respuesta: pista, lineas: 4 },
  { base: todo + '\nORDER BY | ASC', respuesta: 'hora', opciones: ['kg', 'muelle', 'hora'] },
  { base: todo + '\nORDER BY kg |', respuesta: 'DESC', opciones: ['ASC', 'DESC'] },
  { base: todo + '\nORDER BY kg DESC\nLIMIT |', respuesta: '2' },
  { base: todo + '\n|', respuesta: pista + '\n' + orden, lineas: 6 },
  { base: '|', respuesta: todo + '\n' + pista + '\n' + orden + '\nLIMIT 1', lineas: 8 },
];

function crearRegistro(SQL, filas) {
  const db = new SQL.Database();
  db.run('CREATE TABLE entradas (barco TEXT, hora TEXT, carga TEXT, kg INTEGER, muelle INTEGER)');
  for (const fila of filas) db.run('INSERT INTO entradas VALUES (?, ?, ?, ?, ?)', fila);
  db.run('PRAGMA query_only = ON');
  return db;
}

function consulta(reto, texto) {
  return reto.base
    .replace('|', () => texto.trim().replace(/[‘’]/g, "'"))
    .trim()
    .replace(/;$/, '')
    .trim();
}

// Solo los nombres del registro tienen grafía obligatoria. SQLite interpreta las palabras clave.
const nombresRegistro = new Set(['entradas', 'barco', 'hora', 'carga', 'kg', 'muelle']);

function comprobarEscritura(sql) {
  // Los valores entre comillas los compara SQLite tal como se escribieron.
  const estructura = sql.replace(/'(?:''|[^'])*'/g, "''");
  for (const palabra of estructura.match(/[a-z_][a-z_0-9]*/gi) || []) {
    const nombre = palabra.toLowerCase();
    if (nombre === 'collate' || nombre === 'like') throw new Error('formato');
    if (nombresRegistro.has(nombre) && palabra !== nombre) throw new Error('mayusculas');
  }
}

function consultar(db, sql) {
  // Limitar las consultas a la gramática de lectura de este taller.
  if (
    !/^select\s/i.test(sql) ||
    !/^[\w\s,*'<>=.áéíóúñü]+$/i.test(sql) ||
    /\b(select|join|union|intersect|except|cross|with|pragma)\b/i.test(sql.slice(6)) ||
    !/\bfrom\s+entradas(?=\s|$)/i.test(sql) ||
    /\bfrom\b[^,]*,/i.test(sql)
  ) {
    throw new Error('formato');
  }
  comprobarEscritura(sql);
  const [resultado] = db.exec(sql);
  return resultado || { columns: [], values: [] };
}

function coincide(a, b, ordenado) {
  if (a.columns.join() !== b.columns.join()) return false;
  function filas(r) {
    const lista = r.values.map((f) => JSON.stringify(f));
    return JSON.stringify(ordenado ? lista : lista.sort());
  }
  return filas(a) === filas(b);
}

function evaluar(registros, reto, texto) {
  const sql = consulta(reto, texto);
  const objetivo = consulta(reto, reto.respuesta);
  const ordenado = objetivo.includes('ORDER BY');
  // Un segundo registro comprueba que la consulta sigue funcionando con otros barcos.
  const resultado = consultar(registros[0], sql);
  const esperado = consultar(registros[0], objetivo);
  const acierto =
    coincide(resultado, esperado, ordenado) &&
    coincide(consultar(registros[1], sql), consultar(registros[1], objetivo), ordenado);
  return { resultado, esperado, acierto };
}

function abrirRegistros(SQL) {
  const otras = [...entradas].reverse().concat([
    ['Norte', '05:00', 'Merluza', 201, 2],
    ['Sur', '05:15', 'Sardina', 200, 3],
    ['Lúa', '09:15', 'Merluza', 199, 4],
    ['Sol', '08:20', 'Merluza', 510, 1],
  ]);
  return [crearRegistro(SQL, entradas), crearRegistro(SQL, otras)];
}

if (typeof module !== 'undefined')
  module.exports = { retos, abrirRegistros, evaluar, consultar, consulta };
