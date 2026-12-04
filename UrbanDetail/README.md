# Urban Detail

Sitio web de **Urban Detail**, car detail premium en Monte Cristo, Córdoba.
HTML, CSS y JavaScript sin dependencias ni build: se puede abrir con cualquier servidor estático.

## Estructura

```
UrbanDetail/
├── pages/          Inicio, Contacto y Trabajos (.html)
├── styles/         base.css + estilos por página
├── js/             config.js, main.js, contacto.js, trabajos.js
└── assets/         imágenes, favicon y logo (SVG inline)
```

## Cómo verlo localmente

Desde la raíz del proyecto:

```bash
npx serve .
# o
python -m http.server 4173
```

Luego abrí `http://localhost:4173/pages/index.html`.

> Abrir los `.html` con doble clic también funciona, pero las rutas relativas y el mapa se comportan mejor con un servidor local.

## Datos de contacto (importante)

Todos los enlaces de WhatsApp, Instagram y Google Maps se generan desde `js/config.js`.
Instagram ya está configurado. Falta reemplazar el WhatsApp de ejemplo por el real:

```js
window.UD_CONFIG = {
  whatsappNumber: "5493612123511", // ⚠️ cambio obligatorio
  instagramUrl: "https://www.instagram.com/urbandetailmtc_/", // ✅ configurado
  mapsUrl: "https://maps.app.goo.gl/z9tDgaJqhRSxro4r9",
  mapEmbedUrl: "https://www.google.com/maps?q=...&output=embed",
  defaultWhatsappMessage: "¡Hola Urban Detail! Quiero consultar por un turno."
};
```

- **WhatsApp:** formato internacional, sin `+`, espacios ni guiones. Ejemplo Argentina: `5493511234567`.
- **Instagram:** URL completa del perfil.
- **Mapa:** `mapsUrl` abre la ficha; `mapEmbedUrl` es el iframe. Si cambia la ubicación, actualizá ambos.

El formulario de contacto no usa backend: valida los campos y abre WhatsApp con el mensaje ya armado.

## Precios

Los valores y la descripción de cada plan están en `pages/index.html`, dentro de cada
`<article class="plan" ...>`:

```html
<article class="plan" data-plan="basico"
         data-auto="25000" data-suv="30000" data-pickup="35000">
```

- `data-auto`, `data-suv` y `data-pickup` son los precios de cada categoría.
- `data-price` es el número visible; `data-price-label` muestra la categoría.
- Las pestañas Autos / SUVs / Pick Ups se encargan de actualizar todo con animación.

## Trabajos y fotos antes/después

La galería se genera desde el array `works` en `js/trabajos.js`. Para sumar un trabajo,
copiá un objeto y cambiá sus datos:

```js
{
  id: "mi-trabajo",
  title: "Pulido espejo",
  category: "pulido",          // lavado | pulido | proteccion | full
  tag: "Pulido",
  vehicle: "BMW Serie 5",
  time: "1 día",
  description: "Resumen corto para la tarjeta.",
  details: "Texto completo que aparece en el detalle.",
  before: "../assets/img/antes.jpg",
  after: "../assets/img/despues.jpg"
}
```

Colocá las fotos en `assets/img/` usando la misma proporción (idealmente 4:3) para que el
comparador se vea parejo. Mientras no haya fotos reales, las tarjetas usan la misma imagen
con un filtro de "antes"; reemplazá `before` por la foto real cuando la tengas.

## Personalización visual

- **Colores, tipografía, botones y navbar:** `styles/base.css` (variables al inicio).
- **Inicio:** `styles/home.css`.
- **Trabajos:** `styles/trabajos.css`.
- **Contacto:** `styles/contacto.css`.
- **Logo:** SVG inline en cada página (navbar y footer). El wordmark usa Montserrat.

El acento principal es magenta `#e20066` sobre fondo blanco. Los cambios de color se hacen
en las variables `--magenta` y derivadas de `base.css`.

## Accesibilidad y movimiento

- Navegación por teclado, foco visible, `aria-*` en menú, pestañas, filtros y comparadores.
- Los comparadores responden a flechas, Home y End además del arrastre.
- `prefers-reduced-motion` desactiva animaciones y reveals.

## Pendientes antes de publicar

1. Reemplazar `whatsappNumber` en `js/config.js` por el número real.
2. Reemplazar las fotos de referencia por trabajos reales (antes y después).
3. Verificar la dirección exacta y el iframe del mapa.
4. Publicar en un hosting estático (Netlify, Vercel, GitHub Pages, etc.).
