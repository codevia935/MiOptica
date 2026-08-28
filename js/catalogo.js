(function () {
  "use strict";

  const RUTA_JSON = "catalogo/productos.json";

  const elGrid = document.getElementById("catalogo-grid");
  const elTabs = document.getElementById("catalogo-tabs");
  const elBuscador = document.getElementById("catalogo-buscador");
  const elCategoria = document.getElementById("catalogo-categoria");
  const elResultados = document.getElementById("catalogo-resultados");
  const elVacio = document.getElementById("catalogo-vacio");
  const elCargando = document.getElementById("catalogo-cargando");
  const elError = document.getElementById("catalogo-error");
  const elLimpiar = document.getElementById("catalogo-limpiar");

  const modal = document.getElementById("producto-modal");
  const modalCerrar = document.getElementById("producto-modal-cerrar");
  const modalImg = document.getElementById("producto-modal-img");
  const modalCategoria = document.getElementById("producto-modal-categoria");
  const modalNombre = document.getElementById("producto-modal-nombre");
  const modalMarca = document.getElementById("producto-modal-marca");
  const modalDescripcion = document.getElementById("producto-modal-descripcion");
  const modalPrecio = document.getElementById("producto-modal-precio");
  const modalSucursales = document.getElementById("producto-modal-sucursales");
  const modalWhatsapp = document.getElementById("producto-modal-whatsapp");

  const NUMERO_WHATSAPP = "59172545552";

  let datos = { sucursales: [] };
  // Mapa: id_producto -> { producto, sucursales: [nombres] }
  let productosUnicos = new Map();

  let estado = {
    sucursal: "todas",
    categoria: "todas",
    busqueda: ""
  };

  const paramsUrl = new URLSearchParams(window.location.search);
  const sucursalInicial = paramsUrl.get("sucursal");

  function formatearPrecio(precio) {
    if (precio === null || precio === undefined || precio === "") return "Consultar precio";
    const numero = Number(precio);
    if (Number.isNaN(numero)) return "Consultar precio";
    return "Bs " + numero.toLocaleString("es-BO", { minimumFractionDigits: 0 });
  }

  function construirProductosUnicos() {
    productosUnicos = new Map();
    datos.sucursales.forEach((sucursal) => {
      (sucursal.productos || []).forEach((producto) => {
        if (!productosUnicos.has(producto.id)) {
          productosUnicos.set(producto.id, {
            producto: producto,
            sucursales: []
          });
        }
        productosUnicos.get(producto.id).sucursales.push({
          id: sucursal.id,
          nombre: sucursal.nombre
        });
      });
    });
  }

  function construirTabsSucursales() {
    datos.sucursales.forEach((sucursal) => {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "catalogo__tab";
      boton.textContent = sucursal.nombre;
      boton.setAttribute("role", "tab");
      boton.setAttribute("aria-selected", "false");
      boton.dataset.sucursal = String(sucursal.id);
      boton.addEventListener("click", () => {
        estado.sucursal = String(sucursal.id);
        actualizarTabsActivas();
        renderizar();
      });
      elTabs.appendChild(boton);
    });

    const botonTodas = elTabs.querySelector('[data-sucursal="todas"]');
    botonTodas.addEventListener("click", () => {
      estado.sucursal = "todas";
      actualizarTabsActivas();
      renderizar();
    });

    if (sucursalInicial) {
      const existe = datos.sucursales.some((s) => String(s.id) === String(sucursalInicial));
      if (existe) {
        estado.sucursal = String(sucursalInicial);
      }
    }
    actualizarTabsActivas();
  }

  function actualizarTabsActivas() {
    const botones = elTabs.querySelectorAll(".catalogo__tab");
    botones.forEach((boton) => {
      const activo = boton.dataset.sucursal === estado.sucursal;
      boton.classList.toggle("activo", activo);
      boton.setAttribute("aria-selected", activo ? "true" : "false");
    });
  }

  function construirCategorias() {
    const categorias = new Set();
    productosUnicos.forEach((entrada) => {
      if (entrada.producto.categoria) categorias.add(entrada.producto.categoria);
    });
    Array.from(categorias).sort().forEach((categoria) => {
      const opcion = document.createElement("option");
      opcion.value = categoria;
      opcion.textContent = categoria;
      elCategoria.appendChild(opcion);
    });
  }

  function obtenerProductosFiltrados() {
    const termino = estado.busqueda.trim().toLowerCase();

    let lista = Array.from(productosUnicos.values());

    if (estado.sucursal !== "todas") {
      lista = lista.filter((entrada) =>
        entrada.sucursales.some((s) => String(s.id) === estado.sucursal)
      );
    }

    if (estado.categoria !== "todas") {
      lista = lista.filter((entrada) => entrada.producto.categoria === estado.categoria);
    }

    if (termino) {
      lista = lista.filter((entrada) => {
        const p = entrada.producto;
        const texto = [p.nombre, p.marca, p.modelo, p.color]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return texto.includes(termino);
      });
    }

    return lista;
  }

  function crearTarjetaProducto(entrada) {
    const p = entrada.producto;

    const tarjeta = document.createElement("button");
    tarjeta.type = "button";
    tarjeta.className = "producto";

    const foto = document.createElement("div");
    foto.className = "producto__foto";

    if (p.categoria) {
      const badge = document.createElement("span");
      badge.className = "producto__categoria";
      badge.textContent = p.categoria;
      foto.appendChild(badge);
    }

    if (p.imagen) {
      const img = document.createElement("img");
      img.src = p.imagen;
      img.alt = p.nombre || "Producto";
      img.loading = "lazy";
      foto.appendChild(img);
    } else {
      foto.classList.add("producto__foto--sin-imagen");
      foto.textContent = "Sin imagen disponible";
    }

    const cuerpo = document.createElement("div");
    cuerpo.className = "producto__cuerpo";

    if (p.marca) {
      const marca = document.createElement("span");
      marca.className = "producto__marca";
      marca.textContent = p.marca;
      cuerpo.appendChild(marca);
    }

    const nombre = document.createElement("h3");
    nombre.className = "producto__nombre";
    nombre.textContent = p.nombre || "Producto sin nombre";
    cuerpo.appendChild(nombre);

    const precio = document.createElement("span");
    precio.className = "producto__precio";
    precio.textContent = formatearPrecio(p.precio);
    cuerpo.appendChild(precio);

    const chipSucursales = document.createElement("span");
    chipSucursales.className = "producto__stock-chip";
    chipSucursales.textContent =
      entrada.sucursales.length === 1
        ? "Disponible en " + entrada.sucursales[0].nombre
        : "Disponible en " + entrada.sucursales.length + " sucursales";
    cuerpo.appendChild(chipSucursales);

    tarjeta.appendChild(foto);
    tarjeta.appendChild(cuerpo);

    tarjeta.addEventListener("click", () => abrirModalProducto(entrada));

    return tarjeta;
  }

  function renderizar() {
    elGrid.innerHTML = "";
    const filtrados = obtenerProductosFiltrados();

    elResultados.textContent =
      filtrados.length === 1
        ? "1 producto encontrado"
        : filtrados.length + " productos encontrados";

    if (filtrados.length === 0) {
      elVacio.hidden = false;
      elGrid.hidden = true;
      return;
    }

    elVacio.hidden = true;
    elGrid.hidden = false;

    const fragmento = document.createDocumentFragment();
    filtrados.forEach((entrada) => fragmento.appendChild(crearTarjetaProducto(entrada)));
    elGrid.appendChild(fragmento);
  }

  function abrirModalProducto(entrada) {
    const p = entrada.producto;

    modalImg.src = p.imagen || "";
    modalImg.alt = p.nombre || "Producto";
    modalCategoria.textContent = p.categoria || "";
    modalNombre.textContent = p.nombre || "Producto sin nombre";
    modalMarca.textContent = [p.marca, p.modelo].filter(Boolean).join(" · ");
    modalDescripcion.textContent = p.descripcion || "";
    modalPrecio.textContent = formatearPrecio(p.precio);

    modalSucursales.innerHTML = "";
    entrada.sucursales.forEach((sucursal) => {
      const span = document.createElement("span");
      span.textContent = sucursal.nombre;
      modalSucursales.appendChild(span);
    });

    const mensaje = encodeURIComponent(
      "Hola, quisiera consultar disponibilidad de: " + (p.nombre || "este producto")
    );
    modalWhatsapp.href = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + mensaje;

    modal.showModal();
  }

  function inicializarEventos() {
    elBuscador.addEventListener("input", (evento) => {
      estado.busqueda = evento.target.value;
      renderizar();
    });

    elCategoria.addEventListener("change", (evento) => {
      estado.categoria = evento.target.value;
      renderizar();
    });

    elLimpiar.addEventListener("click", () => {
      estado.sucursal = "todas";
      estado.categoria = "todas";
      estado.busqueda = "";
      elBuscador.value = "";
      elCategoria.value = "todas";
      actualizarTabsActivas();
      renderizar();
    });

    modalCerrar.addEventListener("click", () => modal.close());
    modal.addEventListener("click", (evento) => {
      if (evento.target === modal) modal.close();
    });
  }

  async function iniciar() {
    inicializarEventos();

    try {
      const respuesta = await fetch(RUTA_JSON, { cache: "no-store" });
      if (!respuesta.ok) throw new Error("No se pudo cargar " + RUTA_JSON);

      datos = await respuesta.json();

      construirProductosUnicos();
      construirTabsSucursales();
      construirCategorias();

      elCargando.hidden = true;
      renderizar();
    } catch (error) {
      console.error("[CATALOGO]", error);
      elCargando.hidden = true;
      elError.hidden = false;
    }
  }

  document.addEventListener("DOMContentLoaded", iniciar);
})();