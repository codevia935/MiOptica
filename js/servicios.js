// js/servicios.js
const modal = document.getElementById('servicio-modal');
const cerrarBtn = document.getElementById('servicio-modal-cerrar');
const modalImagen = document.getElementById('servicio-modal-imagen');
const modalTitulo = document.getElementById('servicio-modal-titulo');
const modalQueEs = document.getElementById('servicio-modal-que-es');
const modalPasos = document.getElementById('servicio-modal-pasos');
const modalVentajas = document.getElementById('servicio-modal-ventajas');
const modalWhatsapp = document.getElementById('servicio-modal-whatsapp');

document.querySelectorAll('.servicio').forEach(tarjeta => {
  tarjeta.addEventListener('click', () => {
    const { titulo, queEs, como, ventajas, whatsapp } = tarjeta.dataset;
    const img = tarjeta.querySelector('img').src;

    modalImagen.src = img;
    modalImagen.alt = titulo;
    modalTitulo.textContent = titulo;
    modalQueEs.textContent = queEs;
    modalWhatsapp.href = whatsapp;

    modalPasos.innerHTML = '';
    como.split('|').forEach(paso => {
      const li = document.createElement('li');
      li.textContent = paso;
      modalPasos.appendChild(li);
    });

    modalVentajas.innerHTML = '';
    ventajas.split('|').forEach(ventaja => {
      const li = document.createElement('li');
      li.innerHTML = `<svg><use href="#icon-check"/></svg><span></span>`;
      li.querySelector('span').textContent = ventaja;
      modalVentajas.appendChild(li);
    });

    modal.showModal();
  });
});

cerrarBtn.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
  const rect = modal.getBoundingClientRect();
  const dentro = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
  if (!dentro) modal.close();
});