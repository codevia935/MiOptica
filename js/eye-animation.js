// ============================================
// ANIMACIÓN DEL OJO — elemento de firma del sitio
// La pupila sigue el cursor (o el dedo en mobile) dentro de un rango
// limitado, y el ojo parpadea cada cierto tiempo de forma aleatoria.
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  const ojo = document.getElementById("ojo-hero");
  if (!ojo) return;

  const pupila = ojo.querySelector(".pupila-hero");
  const parpadoSup = ojo.querySelector(".parpado-superior");
  const parpadoInf = ojo.querySelector(".parpado-inferior");
  const centro = { x: 210, y: 150 }; // centro del viewBox del SVG del ojo
  const rangoMovimiento = 14; // cuánto se puede mover la pupila (px en el viewBox)

  const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function moverPupila(clientX, clientY) {
    const rect = ojo.getBoundingClientRect();
    // Posición relativa del cursor respecto al centro del ojo, normalizada
    const relX = (clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    const distancia = Math.min(Math.hypot(relX, relY), 1);
    const angulo = Math.atan2(relY, relX);

    const x = centro.x + Math.cos(angulo) * rangoMovimiento * distancia;
    const y = centro.y + Math.sin(angulo) * rangoMovimiento * distancia * 0.6;

    pupila.setAttribute("cx", x.toFixed(1));
    pupila.setAttribute("cy", y.toFixed(1));
  }

  if (!prefiereMenosMovimiento) {
    window.addEventListener("pointermove", (e) => moverPupila(e.clientX, e.clientY));
  }

  // Parpadeo aleatorio (además del parpadeo automático definido en CSS del logo)
  function parpadear() {
    if (parpadoSup && parpadoInf) {
      parpadoSup.style.transition = "transform 0.12s ease";
      parpadoInf.style.transition = "transform 0.12s ease";
      parpadoSup.style.transform = "scaleY(1)";
      parpadoInf.style.transform = "scaleY(1)";
      setTimeout(() => {
        parpadoSup.style.transform = "scaleY(0)";
        parpadoInf.style.transform = "scaleY(0)";
      }, 120);
    }
    const siguiente = 2800 + Math.random() * 3200;
    setTimeout(parpadear, siguiente);
  }

  if (!prefiereMenosMovimiento) {
    setTimeout(parpadear, 1800);
  }
});
