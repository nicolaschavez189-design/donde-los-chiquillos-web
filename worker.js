// Worker de Cloudflare para la web de Donde Los Chiquillos 2.0.
//
// La web son archivos estáticos (HTML, CSS, JS, fotos). La única parte "viva"
// es el archivo de precios: cuando alguien pide /productos.js, el Worker lo
// busca en GitHub (rama main del repositorio) para que el local pueda cambiar
// los precios editando ese archivo en GitHub, sin tocar nada más.
// Si GitHub no responde, se entrega la última copia local publicada.

const GH_PRECIOS =
  "https://raw.githubusercontent.com/nicolaschavez189-design/donde-los-chiquillos-web/main/productos.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/productos.js" && (request.method === "GET" || request.method === "HEAD")) {
      // Un valor distinto por minuto: permite que el cambio se vea en 1-2 minutos
      // sin castigar a GitHub con una consulta por cada visita.
      const minuto = Math.floor(Date.now() / 60000);
      try {
        const respuesta = await fetch(GH_PRECIOS + "?m=" + minuto, {
          headers: { "User-Agent": "DondeLosChiquillos-Web" },
          cf: { cacheEverything: true, cacheTtl: 45 },
        });
        if (respuesta.ok) {
          const cuerpo = await respuesta.text();
          // Verificación mínima: que sea el archivo de precios y no una página de error.
          if (cuerpo.includes("window.CHIGUILLOS") && cuerpo.includes("productos")) {
            return new Response(request.method === "HEAD" ? null : cuerpo, {
              status: 200,
              headers: {
                "content-type": "text/javascript; charset=utf-8",
                "cache-control": "public, max-age=30, s-maxage=30",
                "x-precios-desde": "github",
              },
            });
          }
        }
      } catch (error) {
        // GitHub no disponible: seguimos con la copia local que está más abajo.
      }
    }

    // Todo lo demás (y el respaldo de productos.js) son los archivos estáticos.
    return env.ASSETS.fetch(request);
  },
};
