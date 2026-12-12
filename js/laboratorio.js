// js/laboratorio.js
const modal = document.getElementById('trat-modal');
const cerrarBtn = document.getElementById('trat-modal-cerrar');
const modalScroll = document.getElementById('trat-modal-scroll');
const modalImagen = document.getElementById('trat-modal-imagen');
const modalIcono = document.getElementById('trat-modal-icono');
const modalCategoria = document.getElementById('trat-modal-categoria');
const modalTitulo = document.getElementById('trat-modal-titulo');
const modalSirve = document.getElementById('trat-modal-sirve');
const modalBeneficios = document.getElementById('trat-modal-beneficios');
const modalMateriales = document.getElementById('trat-modal-materiales');
const modalVentajas = document.getElementById('trat-modal-ventajas');
const modalWa = document.getElementById('trat-modal-wa');

const WHATSAPP = '59170000000'; // cambiar por el número real

/* Llena una <ul> a partir de un texto separado por "|".
   conCheck = true agrega el ícono de check de color delante de cada línea. */
function llenarLista(elemento, texto = '', conCheck = false) {
  elemento.innerHTML = '';
  texto.split('|').map(t => t.trim()).filter(Boolean).forEach(item => {
    const li = document.createElement('li');
    if (conCheck) {
      li.innerHTML = '<svg aria-hidden="true"><use href="#icon-check"/></svg><span></span>';
      li.querySelector('span').textContent = item;
    } else {
      li.textContent = item;
    }
    elemento.appendChild(li);
  });
}

document.querySelectorAll('.trat').forEach(tarjeta => {
  const foto = tarjeta.querySelector('.trat__foto');

  /* ---------- Abrir detalle ---------- */
  tarjeta.addEventListener('click', () => {
    const d = tarjeta.dataset;
    const portada = tarjeta.querySelector('img').src;

    // Imagen de cabecera propia; si no existe, usa la portada
    modalImagen.src = d.cabecera || portada;
    modalImagen.alt = d.titulo;

    // Color del tratamiento
    const acento = tarjeta.style.getPropertyValue('--acento');
    if (acento) modal.style.setProperty('--acento', acento);

    modalIcono.setAttribute('href', '#' + (d.icono || 'icon-eye'));
    modalCategoria.textContent = d.categoria || '';
    modalCategoria.hidden = !d.categoria;
    modalTitulo.textContent = d.titulo;
    modalSirve.textContent = d.sirve;

    llenarLista(modalBeneficios, d.beneficios, true);
    llenarLista(modalMateriales, d.materiales, false);
    llenarLista(modalVentajas, d.ventajas, true);

    modalWa.href = `https://wa.me/${WHATSAPP}?text=` +
      encodeURIComponent(`Hola, quisiera consultar por el tratamiento: ${d.titulo}`);

    modalScroll.scrollTop = 0;
    modal.showModal();
  });

  /* ---------- Inclinación 3D + brillo (solo con mouse) ---------- */
  tarjeta.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = foto.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;   // 0 a 1
    const y = (e.clientY - r.top) / r.height;   // 0 a 1
    foto.style.setProperty('--ry', ((x - 0.5) * 10).toFixed(2) + 'deg');
    foto.style.setProperty('--rx', ((0.5 - y) * 8).toFixed(2) + 'deg');
    foto.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
    foto.style.setProperty('--my', (y * 100).toFixed(1) + '%');
  });
  tarjeta.addEventListener('pointerleave', () => {
    foto.style.setProperty('--rx', '0deg');
    foto.style.setProperty('--ry', '0deg');
  });
});

/* ---------- Cerrar ---------- */
cerrarBtn.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
  const rect = modal.getBoundingClientRect();
  const dentro = e.clientX >= rect.left && e.clientX <= rect.right &&
                 e.clientY >= rect.top && e.clientY <= rect.bottom;
  if (!dentro) modal.close();
});