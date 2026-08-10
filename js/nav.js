// Menú hamburguesa
const boton = document.querySelector('.nav__hamburguesa');
const enlaces = document.querySelector('.nav__enlaces');
if (boton && enlaces) {
  boton.addEventListener('click', () => {
    const abierto = enlaces.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', abierto);
  });
  enlaces.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    enlaces.classList.remove('abierto');
    boton.setAttribute('aria-expanded', 'false');
  }));
}

// Sombra del header al hacer scroll
const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('con-scroll', window.scrollY > 10);
  });
}