// js/promociones.js
// Calcula el estado de cada promoción (vigente / próxima / finalizada)
// a partir de sus fechas data-inicio y data-fin (formato AAAA-MM-DD),
// arma el texto de vigencia, y maneja los filtros por categoría y el modal.

const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];

function formatearFecha(fechaISO) {
  const [anio, mes, dia] = fechaISO.split('-').map(Number);
  return `${dia} de ${MESES[mes - 1]}`;
}

function calcularEstado(inicioISO, finISO) {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const inicio = new Date(inicioISO + 'T00:00:00');
  const fin = new Date(finISO + 'T00:00:00');

  if (hoy < inicio) return 'proxima';
  if (hoy > fin) return 'finalizada';
  return 'vigente';
}

function textoEstado(estado, inicioISO, finISO) {
  if (estado === 'vigente') return 'Vigente ahora';
  if (estado === 'proxima') return `Empieza el ${formatearFecha(inicioISO)}`;
  return `Finalizó el ${formatearFecha(finISO)}`;
}

function textoVigencia(inicioISO, finISO) {
  return `Vigencia: ${formatearFecha(inicioISO)} — ${formatearFecha(finISO)}`;
}

// --- Pintar estado y vigencia en cada tarjeta ---
const tarjetas = document.querySelectorAll('.promo');
tarjetas.forEach(tarjeta => {
  const { inicio, fin } = tarjeta.dataset;
  const estado = calcularEstado(inicio, fin);
  tarjeta.dataset.estadoActual = estado;

  const badgeEstado = tarjeta.querySelector('[data-estado]');
  badgeEstado.textContent = textoEstado(estado, inicio, fin);

  const badgeVigencia = tarjeta.querySelector('[data-vigencia]');
  badgeVigencia.textContent = textoVigencia(inicio, fin);
});

// --- Filtros por categoría ---
const filtros = document.querySelectorAll('.promos__filtro');
const vacioMsg = document.getElementById('promos-vacio');

filtros.forEach(filtro => {
  filtro.addEventListener('click', () => {
    filtros.forEach(f => f.classList.remove('activo'));
    filtro.classList.add('activo');

    const categoria = filtro.dataset.filtro;
    let visibles = 0;

    tarjetas.forEach(tarjeta => {
      const coincide = categoria === 'todas' || tarjeta.dataset.categoria === categoria;
      tarjeta.style.display = coincide ? '' : 'none';
      if (coincide) visibles++;
    });

    vacioMsg.hidden = visibles > 0;
  });
});

// --- Modal de detalle ---
const modal = document.getElementById('promo-modal');
const cerrarBtn = document.getElementById('promo-modal-cerrar');
const modalImagen = document.getElementById('promo-modal-imagen');
const modalEstado = document.getElementById('promo-modal-estado');
const modalTitulo = document.getElementById('promo-modal-titulo');
const modalVigencia = document.getElementById('promo-modal-vigencia');
const modalDescripcion = document.getElementById('promo-modal-descripcion');
const modalDirigido = document.getElementById('promo-modal-dirigido');
const modalSucursales = document.getElementById('promo-modal-sucursales');
const modalWhatsapp = document.getElementById('promo-modal-whatsapp');

tarjetas.forEach(tarjeta => {
  tarjeta.addEventListener('click', () => {
    const { titulo, descripcion, dirigido, sucursales, whatsapp, inicio, fin, estadoActual } = tarjeta.dataset;
    const img = tarjeta.querySelector('img').src;

    modalImagen.src = img;
    modalImagen.alt = titulo;
    modalEstado.textContent = textoEstado(estadoActual, inicio, fin);
    modalTitulo.textContent = titulo;
    modalVigencia.textContent = textoVigencia(inicio, fin);
    modalDescripcion.textContent = descripcion;
    modalDirigido.textContent = dirigido;
    modalSucursales.textContent = sucursales;
    modalWhatsapp.href = whatsapp;

    modal.showModal();
  });
});

cerrarBtn.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
  const rect = modal.getBoundingClientRect();
  const dentro = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
  if (!dentro) modal.close();
});