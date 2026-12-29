// Worker de Cloudflare para la web de Donde Los Chiquillos 2.0.
//
// La web son archivos estáticos (HTML, CSS, JS, fotos). La única parte "viva"
// es el archivo de precios: cuando alguien pide /productos.js, el Worker lo lee
// desde el repositorio de GitHub para que el local pueda cambiar los precios
// editando productos.js en GitHub, sin tocar nada más.
//
// Orden de búsqueda:
//   1. API de GitHub (siempre al día; usa el secreto GITHUB_TOKEN del Worker).
//   2. Si la API falla o el token venciera: raw.githubusercontent.com (puede
//      demorar hasta 5 minutos en reflejar un cambio).
//   3. Si GitHub no responde: la última copia local publicada (respaldo).

const REPO = "nicolaschavez189-design/donde-los-chiquillos-web";
const RUTA = "productos.js";
const API_GITHUB = "https://api.github.com/repos/" + REPO + "/contents/" + RUTA + "?ref=main";
const RAW_GITHUB = "https://raw.githubusercontent.com/" + REPO + "/main/" + RUTA;

// Verificación mínima: que el texto sea el archivo de precios y no una página de error.
function esArchivoDePrecios(texto) {
  return typeof texto === "string" && texto.includes("window.CHIGUILLOS") && texto.includes("productos");
}

async function desdeApiGitHub(env) {
  if (!env.GITHUB_TOKEN) return null;
  try {
    const r = await fetch(API_GITHUB, {
      headers: {
        Authorization: "Bearer " + env.GITHUB_TOKEN,
        Accept: "application/vnd.github.raw+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "DondeLosChiquillos-Web",
      },
    });
    if (!r.ok) return null;
    const texto = await r.text();
    return esArchivoDePrecios(texto) ? texto : null;
  } catch (error) {
    return null;
  }
}

async function desdeRawGitHub() {
  try {
    // Un valor distinto por minuto evita servir una copia vieja de más de un minuto.
    const r = await fetch(RAW_GITHUB + "?m=" + Math.floor(Date.now() / 60000), {
      headers: { "User-Agent": "DondeLosChiquillos-Web", "Cache-Control": "no-cache" },
    });
    if (!r.ok) return null;
    const texto = await r.text();
    return esArchivoDePrecios(texto) ? texto : null;
  } catch (error) {
    return null;
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/productos.js" && (request.method === "GET" || request.method === "HEAD")) {
      const texto = (await desdeApiGitHub(env)) || (await desdeRawGitHub());
      if (texto) {
        return new Response(request.method === "HEAD" ? null : texto, {
          status: 200,
          headers: {
            "content-type": "text/javascript; charset=utf-8",
            // El navegador puede guardar como máximo 30 segundos: un cambio en GitHub
            // se ve casi de inmediato al recargar.
            "cache-control": "public, max-age=30",
            "x-precios-desde": "github",
          },
        });
      }
    }

    // Todo lo demás (y el respaldo de productos.js si GitHub no responde) son los archivos estáticos.
    return env.ASSETS.fetch(request);
  },
};
