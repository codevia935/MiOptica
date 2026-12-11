

const DESCRIPCIONES = {
  "Premio Esculapio – Máximo Reconocimiento a la Salud en Bolivia":
    "El Premio Esculapio es el máximo galardón de reconocimiento al mérito, la excelencia, la ética y la trayectoria en el ámbito de la salud en Bolivia. Otorgado anualmente desde 2020, distingue a profesionales, instituciones y organizaciones que contribuyen significativamente al bienestar y la salud de la población boliviana. Mi Óptica se enorgullece de ser la única óptica en Bolivia en recibir esta importante distinción, un reconocimiento que refleja nuestro compromiso con la excelencia, la calidad de atención, la responsabilidad profesional y la vocación de servicio. Este logro reafirma nuestra dedicación a brindar soluciones ópticas de calidad y a contribuir al cuidado de la salud visual de todos nuestros pacientes.",
  "Premio Emprende y Conecta":
    "La Comunidad Águilas otorgó este reconocimiento a Mónica Gabriel Molina por su destacada participación como panelista en el conversatorio «Emprende y Conecta», realizado en Cochabamba el 29 de noviembre de 2024. Esta distinción resalta su trayectoria empresarial, visión innovadora y capacidad de liderazgo, así como su valioso aporte al fortalecimiento del ecosistema emprendedor. Su experiencia, perseverancia y espíritu innovador constituyen una fuente de inspiración para nuevos emprendedores, promoviendo el intercambio de conocimientos, la generación de oportunidades y el desarrollo de iniciativas empresariales.",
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