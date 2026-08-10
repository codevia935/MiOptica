# Óptica Visión Andina — Sitio web (demo)

Sitio **multi-página**: cada sección (Inicio, Sucursales, Servicios, Contacto)
es su propio archivo `.html` con su propio CSS, unidas por un mismo header y
footer. Construido en HTML, CSS y JavaScript puro — sin frameworks ni build
tools — listo para GitHub Pages.

## Estructura de archivos

```
optica-site/
├── index.html             → página de Inicio (hero + ojo animado)
├── sucursales.html        → página de Sucursales (las 3 sedes)
├── servicios.html         → página de Servicios
├── contacto.html          → página de Contacto (WhatsApp + formulario)
├── css/
│   ├── variables.css      → colores, tipografías, espaciados y la máscara del "botón-ojo" (tokens de marca, COMPARTIDO)
│   ├── base.css           → reset, botones-ojo, contenedor (COMPARTIDO)
│   ├── header.css         → navegación (COMPARTIDO)
│   ├── footer.css         → pie de página, redes sociales y botón flotante de WhatsApp (COMPARTIDO)
│   ├── inicio.css         → SOLO para index.html: hero + ojo animado grande
│   ├── sucursales.css     → SOLO para sucursales.html: tarjetas de las 3 sedes
│   ├── servicios.css      → SOLO para servicios.html: grilla de servicios
│   └── contacto.css       → SOLO para contacto.html: sección de contacto y formulario
└── js/
    ├── nav.js              → menú móvil, sombra de header, resalta la página activa (COMPARTIDO, en las 4 páginas)
    ├── scroll-reveal.js    → animación de aparición al hacer scroll (COMPARTIDO, en las 4 páginas)
    ├── eye-animation.js    → pupila que sigue el cursor + parpadeo del ojo del hero (SOLO index.html)
    └── contacto.js         → arma el link de WhatsApp con el formulario de contacto (SOLO contacto.html)
```

Cada página `<head>` carga: `variables.css` + `base.css` + `header.css` +
**su propio CSS de sección** + `footer.css`. Así, si mañana agregás una
quinta página, solo necesitas crear su propio archivo CSS sin tocar el resto.

## Los botones con forma de ojo

Todos los botones (`.boton`, los de cada sucursal, el flotante de WhatsApp)
usan una máscara SVG en forma de ojo/almendra definida una sola vez en
`css/variables.css` (`--mascara-ojo`) y reutilizada en todos los CSS. Al
pasar el mouse, el botón hace un pequeño "parpadeo" (se achica y se vuelve a
abrir). Si querés cambiar la forma del ojo, solo se edita esa variable.

## ⚠️ Datos de ejemplo que DEBES reemplazar

Este es un sitio de demostración. Busca los comentarios `TODO` y reemplaza:

1. **Número de WhatsApp**: aparece en 3 lugares:
   - `js/contacto.js` → constante `NUMERO_WHATSAPP`
   - `index.html` → todos los enlaces `https://wa.me/59170000000...`
   - Formato: código de país + número, sin espacios ni símbolos (ej. Bolivia: `591` + número).

2. **Nombre de la óptica y textos**: actualmente dice "Óptica Visión Andina" — cámbialo en `index.html` (título, header, hero, footer) por el nombre real.

3. **Direcciones y horarios de las 3 sucursales**: en la sección `<section id="sucursales">` de `index.html`, cada `<article class="sucursal">` tiene dirección, horario y especialidad de ejemplo.

4. **Enlaces de mapa**: los enlaces "Ver mapa" usan una búsqueda genérica de Google Maps. Reemplázalos por el enlace exacto de cada sucursal (ábrela en Google Maps → Compartir → Copiar enlace).

5. **Redes sociales**: en el `footer`, los enlaces de Facebook, TikTok e Instagram apuntan a las páginas genéricas — reemplázalos por las URLs reales de la óptica.

6. **Correo de contacto**: `info@opticavisionandina.com` en el footer.

## Cómo probarlo en tu computadora

No necesitas instalar nada. Dos opciones:

- **Más simple**: doble clic en `index.html` y se abre en el navegador; desde ahí navegás con el menú a las demás páginas (algunas animaciones de scroll pueden no cargar por restricciones del navegador al abrir archivos locales).
- **Recomendado**: con Python instalado, abre una terminal en la carpeta del proyecto y ejecuta:
  ```
  python3 -m http.server 8080
  ```
  Luego abre `http://localhost:8080` en el navegador.

## Cómo publicarlo en GitHub Pages

1. Crea un repositorio nuevo en GitHub (puede ser público o privado, pero Pages gratuito requiere que sea público en la mayoría de los planes).
2. Sube todo el contenido de esta carpeta (`index.html`, `css/`, `js/`) a la raíz del repositorio.
3. En GitHub, ve a **Settings → Pages**.
4. En "Source", elige la rama `main` (o `master`) y la carpeta `/ (root)`.
5. Guarda. GitHub te dará una URL del tipo `https://tu-usuario.github.io/nombre-repositorio/`.
6. Espera 1-2 minutos y el sitio estará en línea.

Cada vez que subas cambios (`git push`) a esa rama, el sitio se actualiza solo.

## Personalización rápida de colores

Todos los colores de marca están centralizados en `css/variables.css`, en las
variables `--color-naranja`, `--color-tinta`, `--color-crema`, etc. Cambiando
esos valores se actualiza todo el sitio de forma consistente.
