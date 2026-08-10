// js/laboratorio.js
const modal = document.getElementById('trat-modal');
const cerrarBtn = document.getElementById('trat-modal-cerrar');
const modalImagen = document.getElementById('trat-modal-imagen');
const modalTitulo = document.getElementById('trat-modal-titulo');
const modalSirve = document.getElementById('trat-modal-sirve');
const modalBeneficios = document.getElementById('trat-modal-beneficios');
const modalMateriales = document.getElementById('trat-modal-materiales');
const modalVentajas = document.getElementById('trat-modal-ventajas');

function llenarLista(elemento, texto) {
  elemento.innerHTML = '';
  texto.split('|').forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    elemento.appendChild(li);
  });
}

document.querySelectorAll('.trat').forEach(tarjeta => {
  tarjeta.addEventListener('click', () => {
    const { titulo, sirve, beneficios, materiales, ventajas } = tarjeta.dataset;
    const img = tarjeta.querySelector('img').src;

    modalImagen.src = img;
    modalImagen.alt = titulo;
    modalTitulo.textContent = titulo;
    modalSirve.textContent = sirve;

    llenarLista(modalBeneficios, beneficios);
    llenarLista(modalMateriales, materiales);
    llenarLista(modalVentajas, ventajas);

    modal.showModal();
  });
});

cerrarBtn.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
  const rect = modal.getBoundingClientRect();
  const dentro = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
  if (!dentro) modal.close();
});