'use strict';

const $ = (selector) => document.querySelector(selector);
// La versión anterior compartía el progreso entre pestañas. No importar ese guardado.
const clave = 'inventiva-lonja-v2';
let registros,
  tabla,
  ultimo,
  resuelto = false;
function partidaNueva() {
  return { actual: 0, superados: 0, borradores: {}, ultimaConsulta: null, escena: 0, frase: 0 };
}
let estado = partidaNueva();
try {
  const copia = JSON.parse(sessionStorage.getItem(clave));
  if (
    Number.isInteger(copia?.actual) &&
    Number.isInteger(copia.superados) &&
    copia.actual >= 0 &&
    copia.actual <= copia.superados &&
    copia.actual < retos.length &&
    copia.superados <= retos.length &&
    copia.borradores
  ) {
    estado = copia;
    // Las partidas guardadas durante el antiguo desenlace terminan en el agradecimiento.
    if (estado.escena === retos.length && estado.frase > 0)
      estado.frase = escenas[retos.length].length - 1;
    if (estado.escena !== null && !escenas[estado.escena]?.[estado.frase]) {
      estado.escena = 0;
      estado.frase = 0;
    }
  }
} catch {}
function guardar() {
  try {
    sessionStorage.setItem(clave, JSON.stringify(estado));
  } catch {}
}

function mostrarTabla(esResultado) {
  const datos = esResultado ? ultimo : tabla;
  $('#all').setAttribute('aria-pressed', !esResultado);
  $('#result').setAttribute('aria-pressed', esResultado);
  $('#result').disabled = !ultimo;
  $('#mark').textContent = esResultado ? (resuelto ? '✓' : '×') : '';
  $('#mark').className = resuelto ? 'correct' : 'error';
  $('#mark').setAttribute(
    'aria-label',
    esResultado ? (resuelto ? 'Correcto' : 'Resultado incorrecto') : '',
  );
  $('#feedback').hidden = !datos.error && datos.values.length > 0;
  $('#feedback').textContent = datos.error || (datos.values.length ? '' : '0 filas');
  $('.scroll').hidden = !datos.values.length;
  $('thead').replaceChildren();
  $('tbody').replaceChildren();
  if (!datos.values.length) return;
  const cabecera = $('thead').insertRow();
  for (const nombre of datos.columns) {
    const th = document.createElement('th');
    th.textContent = nombre;
    th.scope = 'col';
    cabecera.append(th);
  }
  for (const fila of datos.values) {
    const row = $('tbody').insertRow();
    for (const valor of fila) row.insertCell().textContent = valor;
  }
  $('.scroll').scrollLeft = 0;
  $('.scroll').scrollTop = 0;
}

function cambiarAccion(correcto) {
  resuelto = correcto;
  const nombre = correcto ? 'Continuar' : 'Ejecutar';
  $('#run').title = nombre;
  $('#run').setAttribute('aria-label', nombre);
  $('#run').classList.toggle('solved', correcto);
}

function editar() {
  estado.borradores[estado.actual] = $('#answer').value;
  guardar();
  cambiarAccion(false);
  if (ultimo) {
    ultimo = null;
    mostrarTabla(false);
  }
}

function render() {
  document.body.classList.remove('story-mode');
  const i = estado.actual,
    reto = retos[i];
  const [antes, despues] = reto.base.split('|');
  $('#sql').replaceChildren(antes);
  const el = document.createElement(reto.opciones ? 'select' : reto.lineas ? 'textarea' : 'input');
  el.id = 'answer';
  el.setAttribute('aria-label', 'Completa la consulta SQL');
  el.setAttribute('autocapitalize', 'off');
  el.setAttribute('autocorrect', 'off');
  el.autocomplete = 'off';
  el.spellcheck = false;
  if (reto.opciones) {
    el.add(new Option('', ''));
    for (const op of reto.opciones) el.add(new Option(op, op));
    el.style.width = Math.max(...reto.opciones.map((op) => op.length)) * 0.62 + 1.3 + 'em';
  } else {
    el.maxLength = reto.lineas ? 240 : 30;
    if (reto.lineas) {
      el.rows = reto.lineas;
      el.placeholder = ' ';
    } else el.style.width = (reto.respuesta.length > 3 ? 5.3 : 2.4) + 'em';
  }
  el.value = estado.borradores[i] || '';
  el.addEventListener('input', editar);
  $('#sql').append(el, despues);
  $('#run').disabled = false;
  cambiarAccion(false);
  ultimo = null;
  mostrarTabla(false);
}

function errorSQL(error) {
  const message = error.message;
  if (message === 'mayusculas') return 'Error · Revisa las mayúsculas y minúsculas';
  if (message.includes('no such column:'))
    return 'Error · Columna desconocida «' + message.split(': ')[1] + '»';
  if (message.includes('unrecognized token')) return 'Error · Texto no reconocido';
  if (message.includes('incomplete input')) return 'Error · Consulta incompleta';
  return 'Error de sintaxis';
}

function ejecutar() {
  const i = estado.actual,
    reto = retos[i];
  const texto = $('#answer').value;
  let correcto = false;
  if (!texto.trim()) {
    ultimo = { values: [], error: 'Error · Consulta incompleta' };
  } else {
    try {
      const { acierto, resultado } = evaluar(registros, reto, texto);
      ultimo = resultado;
      correcto = acierto;
    } catch (error) {
      ultimo = { values: [], error: errorSQL(error) };
    }
  }
  if (correcto) {
    delete estado.borradores[i];
    if (i === retos.length - 1) estado.ultimaConsulta = texto;
    estado.superados = Math.max(estado.superados, i + 1);
    guardar();
  }
  cambiarAccion(correcto);
  mostrarTabla(true);
}

function ir(actual) {
  estado.actual = actual;
  estado.escena = null;
  guardar();
  render();
  window.scrollTo(0, 0);
}

function narrar(indice, frase) {
  const [lugar, habla, texto, objeto, invitado] = escenas[indice][frase];
  estado.escena = indice;
  estado.frase = frase;
  guardar();
  document.body.classList.add('story-mode');
  $('#story').dataset.place = lugar;
  $('#story').setAttribute('aria-label', lugares[lugar]);
  const fin = indice === retos.length && frase === escenas[indice].length - 1;
  $('#ending').hidden = !fin;
  $('#next').hidden = fin;
  $('#speaker').hidden = fin;
  $('#speaker').textContent = nombres[habla] || '';
  $('#line').textContent = texto;
  $('#previous').disabled = indice === 0 && frase === 0;
  const derecha = invitado || (habla === 'escamas' ? 'escamas' : lugar === 'taller' ? 'tic' : 'lola');
  for (const [lado, persona] of [
    ['left', derecha === 'lola' ? 'profesor' : 'lola'],
    ['right', derecha],
  ]) {
    const actor = $('#' + lado);
    actor.dataset.persona = persona;
    actor.classList.toggle('speaking', habla === persona);
    actor.classList.toggle('thinking', habla === persona && /¿|…|extraño|Silencio/.test(texto));
  }
  $('#discovery').hidden = objeto !== 'libro';
  const papel = papeles[objeto];
  $('#evidence').hidden = !papel;
  if (papel) {
    $('#evidence').classList.toggle('forged', objeto === 'orden');
    $('#paper-title').textContent = papel.titulo;
    $('#paper-text').textContent = papel.texto;
  }
  const ultimo = frase === escenas[indice].length - 1;
  const accion = indice === 0 ? 'Abrir el registro' : 'Volver al registro';
  $('#next').setAttribute('aria-label', ultimo ? accion : 'Continuar');
  $('#line').scrollTop = 0;
  window.scrollTo(0, 0);
}
$('#discovery').addEventListener('animationend', (event) => {
  if (event.target === $('#discovery')) $('#discovery').hidden = true;
});

function avanzar() {
  const i = estado.actual + 1;
  if (escenas[i]) narrar(i, 0);
  else ir(i);
}
$('#next').onclick = () => {
  const { escena, frase } = estado;
  if (frase + 1 < escenas[escena].length) return narrar(escena, frase + 1);
  if (escena < retos.length) ir(escena);
};
$('#previous').onclick = () => {
  if (estado.frase) narrar(estado.escena, estado.frase - 1);
  else if (estado.escena > 0) ir(estado.escena - 1);
};
$('#full').hidden = !document.fullscreenEnabled;
$('#full').onclick = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen();
};
$('#form').onsubmit = (event) => {
  event.preventDefault();
  if (!resuelto) return ejecutar();
  avanzar();
};
$('#all').onclick = () => mostrarTabla(false);
$('#result').onclick = () => mostrarTabla(true);
$('#back').onclick = () => {
  const i = estado.actual;
  if (escenas[i]) narrar(i, escenas[i].length - 1);
  else ir(i - 1);
};
$('#review').onclick = () => {
  ir(retos.length - 1);
  if (estado.ultimaConsulta) $('#answer').value = estado.ultimaConsulta;
};
$('#again').onclick = () => {
  estado = partidaNueva();
  narrar(0, 0);
};

// Incluye los fondos definidos en CSS y los objetos que aparecen sobre el escenario.
const imagenes = [
  '../compartido/relojeria-interior.webp',
  '../compartido/lola-gestos.webp',
  '../compartido/clotilde-gestos.webp',
  '../compartido/vigo-casco-vello.webp',
  '../compartido/criptobal-gestos.webp',
  'assets/sireno.webp',
  'assets/microfono.webp',
  'assets/abierto.webp',
  'assets/libro.webp',
  'assets/escamas.webp',
  'assets/lonja.webp',
  'assets/lonja-libro.webp',
  'assets/muelle.webp',
];

async function iniciar() {
  const carga = precargarImagenes(imagenes);
  try {
    const SQL = await initSqlJs();
    registros = abrirRegistros(SQL);
    tabla = consultar(registros[0], todo);
  } catch {
    await carga;
    $('#loader-status').textContent = 'No se ha podido abrir el registro de la lonja.';
    $('#loader-retry').hidden = false;
    $('#loader-retry').onclick = () => location.reload();
    return;
  }
  await carga;
  $('#story').hidden = false;
  if (estado.escena === null) render();
  else narrar(estado.escena, estado.frase);
  $('#chapter-loader').hidden = true;
}
iniciar();
