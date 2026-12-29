# Donde Los Chiquillos 2.0 — Carnicería y minimarket en Renca

Sitio web de una página para **Carnicería Donde Los Chiquillos 2.0** (Hércules 1131, Renca, Santiago de Chile).
Hecho a mano con HTML, CSS y JavaScript, sin frameworks ni librerías externas (solo la tipografía de Google Fonts).
Se publica gratis en GitHub + Cloudflare Workers.

- **Sitio en vivo:** https://donde-los-chiquillos-2-0.nicolaschavez189.workers.dev/
- **Repositorio:** https://github.com/nicolaschavez189-design/donde-los-chiquillos-web
- **WhatsApp de pedidos:** +56 9 8275 4409 → https://wa.me/56982754409

---

## Qué incluye

| Sección | Qué hace |
|---|---|
| Portada 3D | Título con los productos girando en una vitrina 3D (CSS 3D + puntero), tarjetas que reaccionan al mouse. Respeta "reducir movimiento". |
| Cinta de mensajes | Marquesina dorada con los puntos fuertes del local. |
| Catálogo "Precios de hoy" | 9 productos con foto, precio por kg, filtros (Todos / Vacuno / Cerdo), selector de kilos en pasos de 0,5 kg y botón Agregar. |
| Pedido para WhatsApp | Panel lateral con cantidades, total estimado, retiro o despacho, comuna, nombre y comentario. Arma el mensaje y abre WhatsApp con todo escrito. Recuerda el pedido en el navegador. |
| Despacho y retiro | Retiro en Hércules 1131; despacho con mínimo de $70.000 y recargo según comuna (se confirma por WhatsApp). |
| Quiénes somos | Historia real: ~7 meses abiertos, 3 personas, precios convenientes y cortes a gusto. |
| Ubicación | Dirección, horario 8:30 a 21:00, teléfono, mapa de Google y botón "Cómo llegar". |
| Preguntas frecuentes | 4 preguntas con respuestas (también marcadas como FAQPage para Google). |
| Pie de página | Datos de contacto y acceso al **Panel de precios**. |
| Botones flotantes | WhatsApp siempre visible y barra inferior "Ver mi pedido" en celular cuando hay productos. |
| Panel de precios | Modal para que el local cambie precios, marque agotados o cambie el mínimo de despacho, vea la vista previa y descargue un `productos.js` nuevo. |

## Archivos del sitio

```
index.html                 La página (textos, secciones, SEO y datos estructurados)
styles.css                 Todo el diseño, animaciones y diseño responsive
app.js                     Catálogo, filtros, pedido, WhatsApp, vitrina 3D y panel de precios
productos.js               ⭐ ÚNICO archivo con precios y disponibilidad (editable)
robots.txt                 Permisos para buscadores
sitemap.xml                Mapa del sitio para Google
assets/img/                Logo, fotos de productos y imagen para compartir (og.png)
README.md                  Este archivo
COMO-ACTUALIZAR-PRECIOS.md Guía paso a paso para el local
GUIA-GOOGLE-NEGOCIO.md     Guía y textos listos para Google Business Profile
_raw/ y _tools/            Material de trabajo (no se publica en la web)
.github/workflows/         Publicación automática a Cloudflare al subir cambios a GitHub
wrangler.toml              Configuración de Cloudflare Workers
```

## Cómo actualizar los precios

Está explicado paso a paso en [`COMO-ACTUALIZAR-PRECIOS.md`](COMO-ACTUALIZAR-PRECIOS.md).
Resumen: pie de página → **Panel de precios** → cambiar valores → **Descargar productos.js** → subir ese archivo a GitHub reemplazando el actual. En 1 a 3 minutos queda actualizado en la web.

## Cómo se publica (para quien mantenga el proyecto)

### GitHub

El repositorio tiene en la raíz únicamente los archivos del sitio y su documentación (sin `_raw`, `_tools` ni archivos internos de trabajo).
La rama principal es `main`.

### Cloudflare Workers (plan gratuito)

El sitio se sirve como **Worker con archivos estáticos** llamado `donde-los-chiquillos-2-0`, en la cuenta de Cloudflare de Nicolás:
https://donde-los-chiquillos-2-0.nicolaschavez189.workers.dev/

La publicación es automática: el repositorio incluye el flujo de GitHub Actions
`.github/workflows/deploy.yml`. Cada vez que se sube un cambio a `main` (por ejemplo,
`productos.js` con precios nuevos), GitHub:

1. arma una carpeta `dist/` solo con los archivos públicos (`index.html`, `styles.css`,
   `app.js`, `productos.js`, `robots.txt`, `sitemap.xml` y `assets/`);
2. ejecuta `wrangler deploy` usando `wrangler.toml`;
3. Cloudflare publica la versión nueva en 1 a 3 minutos.

Los datos de acceso a Cloudflare están guardados como **secretos cifrados** del repositorio
(`CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID`), no dentro de los archivos.
El resultado de cada publicación se ve en GitHub → pestaña **Actions**.

Para publicar a mano desde el computador (sin GitHub Actions) se puede usar Wrangler:
armar una carpeta con los archivos públicos y ejecutar `npx wrangler deploy` con un
`wrangler.toml` que apunte a esa carpeta.

## Datos que conviene confirmar con el cliente

- [ ] Los 9 precios son **por kilogramo** (se muestran así en la web).
- [ ] Categorías: Vacuno (Lomo liso, Asado carnicero, Posta rosada, Asiento, Cazuela) y Cerdo (Costillar con panceta, Pulpa de cerdo, Patas de chancho, Panita).
- [ ] Días de atención (la web solo dice "8:30 a 21:00", no se inventaron días).
- [ ] Rango de recargo por comuna y comunas cubiertas (por ahora la web dice "pequeño recargo según la comuna, se confirma por WhatsApp").
- [ ] Fotos reales del local, del equipo y de la fachada (las actuales son recortes de las promociones del cliente).
- [ ] Crear Facebook e Instagram más adelante y agregarlos al pie de página (hoy no existen, no hay enlaces).
- [ ] Precios de referencia al momento de publicar: Lomo liso $15.990 · Asado carnicero $10.990 · Posta rosada $12.000 · Asiento $14.990 · Cazuela $3.490 · Costillar con panceta $6.990 · Pulpa de cerdo $4.990 · Patas de chancho $3.290 · Panita $2.600.

## SEO y Google

- Título y descripción en español con comuna (Renca), dirección y tipo de negocio.
- Datos estructurados JSON-LD: `GroceryStore` + `OrderAction` (WhatsApp) y `FAQPage`.
- Open Graph y Twitter Card con imagen propia de 1200×630 (`assets/img/og.png`).
- `robots.txt`, `sitemap.xml`, URL canónica, idioma `es-CL`.
- Diseño mobile-first, HTML semántico, textos alternativos, foco visible, skip link y soporte de teclado en los paneles.
- Para aparecer en Google Maps y en el panel lateral de búsquedas hay que crear y verificar el **Perfil de Empresa en Google**: ver [`GUIA-GOOGLE-NEGOCIO.md`](GUIA-GOOGLE-NEGOCIO.md).

## Notas técnicas

- Sin backend ni base de datos: los pedidos llegan por WhatsApp, tal como pidió el cliente.
- El pedido se guarda solo en el navegador del cliente (`localStorage`) para no perderlo si cierra la página.
- El panel de precios no modifica la página pública por sí solo: genera el archivo para subirlo a GitHub.
- Las fotos de producto son recortes de las piezas promocionales entregadas por el cliente; se recomienda reemplazarlas por fotos propias más adelante.
- Tipografías: Fraunces (títulos) y Manrope (texto), cargadas desde Google Fonts con `display=swap`.
