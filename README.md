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
worker.js                  Worker de Cloudflare: entrega /productos.js leído desde GitHub
wrangler.toml              Configuración de Cloudflare Workers
```

## Cómo actualizar los precios

Está explicado paso a paso en [`COMO-ACTUALIZAR-PRECIOS.md`](COMO-ACTUALIZAR-PRECIOS.md).
Resumen: pie de página → **Panel de precios** → cambiar valores → **Descargar productos.js** → subir ese archivo a GitHub reemplazando el actual. En menos de un minuto queda actualizado en la web.

## Cómo se publica (para quien mantenga el proyecto)

### GitHub

El repositorio tiene en la raíz únicamente los archivos del sitio y su documentación (sin `_raw`, `_tools` ni archivos internos de trabajo).
La rama principal es `main`.

### Cloudflare Workers (plan gratuito)

El sitio se sirve como **Worker con archivos estáticos** llamado `donde-los-chiquillos-2-0`, en la cuenta de Cloudflare de Nicolás:
https://donde-los-chiquillos-2-0.nicolaschavez189.workers.dev/

### Cómo se actualizan los precios (automático)

La web pública pide el archivo de precios a la dirección `https://donde-los-chiquillos-2-0.nicolaschavez189.workers.dev/productos.js`.
Esa dirección la atiende `worker.js`, que **lee `productos.js` directamente desde GitHub**
usando la API de GitHub (secreto `GITHUB_TOKEN` del Worker). Lo que se guarde en el archivo
`productos.js` del repositorio (rama `main`) se ve en la web **al instante** al recargar
(el navegador guarda la copia anterior como máximo 30 segundos).

Por eso, cuando el local sube `productos.js` a GitHub, la web muestra los precios nuevos
en menos de un minuto, sin volver a publicar ni tocar Cloudflare.

Respaldos: si la API de GitHub fallara o el token venciera, el Worker lee `raw.githubusercontent.com`
(puede demorar hasta 5 minutos). Si GitHub no responde, entrega la última copia local publicada.
Ojo: el `GITHUB_TOKEN` guardado en el Worker vence el **23-03-2027**; cuando se acerque esa fecha
hay que crear un token nuevo (permiso solo de lectura de contenido del repositorio) y actualizar
el secreto con `wrangler secret put GITHUB_TOKEN`.

Los demás archivos (diseño, textos, fotos, `index.html`, `styles.css`, `app.js`) sí son estáticos:
si se cambian, hay que volver a desplegar el Worker. Para eso se arma una carpeta con los archivos
públicos + `worker.js` + `wrangler.toml` (ver configuración más abajo) y se ejecuta `wrangler deploy`
con un token de Cloudflare que tenga permiso "Workers Scripts: Edit".

Configuración usada: ver `wrangler.toml` (directorio `.` con binding `ASSETS` y
`run_worker_first = ["/productos.js"]`) y `.assetsignore`, que deja fuera de la web a
`worker.js`, `wrangler.toml`, la documentación, `_raw/` y `_tools/`.

```bash
# desde la raíz del proyecto, con Wrangler instalado y CLOUDFLARE_API_TOKEN en el entorno
wrangler deploy
```

Ojo: en este repositorio la carpeta que se publica es la raíz (los archivos del sitio están ahí).
En la publicación inicial se usó una carpeta `public/` temporal equivalente.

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
