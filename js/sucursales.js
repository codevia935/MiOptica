// js/sucursales.js
const modalSuc = document.getElementById('sucursal-modal');
const cerrarSucBtn = document.getElementById('sucursal-modal-cerrar');
const sucIframe = document.getElementById('sucursal-modal-iframe');
const sucTitulo = document.getElementById('sucursal-modal-titulo');
const sucDireccion = document.getElementById('sucursal-modal-direccion');
const sucHorario = document.getElementById('sucursal-modal-horario');
const sucTratamientos = document.getElementById('sucursal-modal-tratamientos');
const sucWhatsapp = document.getElementById('sucursal-modal-whatsapp');
const sucEnlaceMapa = document.getElementById('sucursal-modal-enlace-mapa');

document.querySelectorAll('.sucursal').forEach(boton => {
  boton.addEventListener('click', () => {
    const { nombre, direccion, horario, tratamientos, whatsapp, mapa, mapaEnlace } = boton.dataset;

    sucTitulo.textContent = nombre;
    sucDireccion.textContent = direccion;
    sucHorario.textContent = horario;
    sucWhatsapp.href = whatsapp;
    sucEnlaceMapa.href = mapaEnlace;

    sucTratamientos.innerHTML = '';
    tratamientos.split('|').forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      sucTratamientos.appendChild(li);
    });

    // El mapa recién carga cuando se abre el modal (mejor rendimiento)
    sucIframe.src = mapa;
    modalSuc.showModal();
  });
});

cerrarSucBtn.addEventListener('click', () => modalSuc.close());

modalSuc.addEventListener('click', (e) => {
  const rect = modalSuc.getBoundingClientRect();
  const dentro = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
  if (!dentro) modalSuc.close();
});

// Al cerrar, se quita el src del iframe para que no siga cargando el mapa de fondo
modalSuc.addEventListener('close', () => { sucIframe.src = ''; });