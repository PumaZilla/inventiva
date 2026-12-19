'use strict';

// Las rutas de Image son relativas al HTML del capítulo, igual que las de sus fondos.
async function precargarImagenes(rutas) {
  const panel = document.getElementById('chapter-loader');
  const estado = document.getElementById('loader-status');
  const progreso = document.getElementById('loader-progress');
  const boton = document.getElementById('loader-retry');
  const pendientes = new Set(rutas);
  progreso.max = pendientes.size;
  progreso.value = 0;

  async function cargar(ruta) {
    const imagen = new Image();
    imagen.src = ruta;
    let temporizador;
    try {
      const limite = new Promise((_, rechazar) => {
        temporizador = setTimeout(() => rechazar(new Error('Tiempo agotado')), 45000);
      });
      // Esperar también a la decodificación evita mostrar una escena a medio dibujar.
      await Promise.race([imagen.decode(), limite]);
      pendientes.delete(ruta);
      progreso.value++;
    } catch {
      imagen.removeAttribute('src');
    } finally {
      clearTimeout(temporizador);
    }
  }

  while (pendientes.size) {
    panel.setAttribute('aria-busy', 'true');
    estado.textContent = 'Siguiendo el rastro de César…';
    boton.hidden = true;
    const cola = [...pendientes];
    // Limitar las descargas simultáneas cuando toda la clase entra a la vez.
    async function descargar() {
      while (cola.length) await cargar(cola.shift());
    }
    await Promise.all(Array.from({ length: 4 }, descargar));
    panel.setAttribute('aria-busy', 'false');
    if (!pendientes.size) break;

    estado.textContent = 'Faltan imágenes. Comprueba tu conexión y vuelve a intentarlo.';
    boton.hidden = false;
    boton.focus();
    await new Promise((continuar) => boton.addEventListener('click', continuar, { once: true }));
  }
}
