// ============================================
// SCROLL REVEAL — anima la entrada de elementos con la clase .reveal
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  const elementos = document.querySelectorAll(".reveal");
  if (!elementos.length) return;

  const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefiereMenosMovimiento) {
    elementos.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada, indice) => {
        if (entrada.isIntersecting) {
          const retraso = (indice % 4) * 80; // pequeño escalonado entre tarjetas vecinas
          setTimeout(() => entrada.target.classList.add("visible"), retraso);
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  elementos.forEach((el) => observador.observe(el));
});
