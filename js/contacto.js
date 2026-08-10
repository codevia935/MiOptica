// ============================================
// CONTACTO — arma un enlace de WhatsApp (wa.me) con los datos del formulario
// IMPORTANTE: reemplazar NUMERO_WHATSAPP más abajo por el número real
// de la propietaria, en formato internacional sin signos ni espacios.
// Ejemplo Bolivia: "59170000000"
// ============================================
const NUMERO_WHATSAPP = "59170000000"; // TODO: reemplazar por el número real

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("form-contacto");
  if (!formulario) return;

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nombre = formulario.nombre.value.trim();
    const sucursal = formulario.sucursal.value;
    const mensaje = formulario.mensaje.value.trim();

    if (!nombre || !mensaje) {
      formulario.reportValidity();
      return;
    }

    const texto =
      `Hola, soy ${nombre}. ` +
      `Quisiera hacer una consulta sobre la sucursal ${sucursal}. ` +
      `${mensaje}`;

    const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener");
  });
});

// Los botones de WhatsApp de cada sucursal y el flotante ya usan enlaces
// wa.me directos en el HTML, así que no necesitan JS adicional.
