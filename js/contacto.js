const NUMERO_WHATSAPP = "59172545552";

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("form-contacto");
  if (!formulario) return;

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nombre = formulario.nombre.value.trim();
    const sucursal = formulario.sucursal.value;
    let mensaje = formulario.mensaje.value.trim();

    if (!nombre || !mensaje) {
      formulario.reportValidity();
      return;
    }

    const terminaConPuntuacion = /[.?!]$/.test(mensaje);
    if (!terminaConPuntuacion) {
      mensaje += ".";
    }

    const mensajeUnido = mensaje.charAt(0).toLowerCase() + mensaje.slice(1);

    const texto =
      `Hola, soy ${nombre} Quisiera hacer una consulta sobre la sucursal ${sucursal}: ` +
      `${mensajeUnido}`;

    const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener");
  });
});