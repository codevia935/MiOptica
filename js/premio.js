// Abre el detalle de cada premio en un <dialog>.
// Para agregar la descripción de un premio nuevo, sumá su data-titulo
// como clave en el objeto DESCRIPCIONES de abajo.

const DESCRIPCIONES = {
  "Mejor Óptica de La Paz 2023":
    "Distinción anual de la Cámara de Comercio de La Paz a los comercios con mejor atención al cliente y trayectoria en su rubro. Se otorgó por nuestra atención personalizada en las tres sucursales y el bajo tiempo de entrega de lentes gracias al laboratorio propio.",
  "Sello de Calidad en Salud Visual":
    "Certificación del Colegio de Optómetras de Bolivia que evalúa la calidad clínica de los exámenes de vista, el estado del equipamiento y la formación continua del personal.",
  "Certificación en Lentes de Contacto Avanzados":
    "Programa de capacitación continua en adaptación de lentes de contacto para casos especiales (queratocono, astigmatismos altos), que renovamos todos los años desde 2019.",
};

const modal = document.getElementById('premio-modal');
const cerrarBtn = document.getElementById('premio-modal-cerrar');
const modalImagen = document.getElementById('premio-modal-imagen');
const modalTitulo = document.getElementById('premio-modal-titulo');
const modalEntidad = document.getElementById('premio-modal-entidad');
const modalFecha = document.getElementById('premio-modal-fecha');
const modalDescripcion = document.getElementById('premio-modal-descripcion');

document.querySelectorAll('.premio').forEach(boton => {
  boton.addEventListener('click', () => {
    const { imagen, titulo, entidad, fecha } = boton.dataset;
    modalImagen.src = imagen;
    modalImagen.alt = titulo;
    modalTitulo.textContent = titulo;
    modalEntidad.textContent = entidad;
    modalFecha.textContent = fecha;
    modalDescripcion.textContent = DESCRIPCIONES[titulo] || 'Más información próximamente.';
    modal.showModal();
  });
});

cerrarBtn.addEventListener('click', () => modal.close());

modal.addEventListener('click', (e) => {
  const rect = modal.getBoundingClientRect();
  const dentro = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
  if (!dentro) modal.close();
});