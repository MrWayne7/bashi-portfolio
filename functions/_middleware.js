// Manda bashi-portfolio.pages.dev al dominio propio.
//
// Por que existe: el 2026-12-20 bashi-portfolio.pages.dev respondia 200 con la
// misma portada que studiobashi.com, sin redireccion y sin X-Robots-Tag. En
// Clarity tenia 6 vistas propias en 30 dias, o sea que hay enlaces vivos
// apuntando ahi. Dos copias con la misma canonica es justo lo que Google
// descarta, y con 242 paginas "descubiertas sin indexar" no sobra ni una.
//
// Solo el host exacto de produccion. Las vistas previas de Pages
// (<hash>.bashi-portfolio.pages.dev) siguen abriendo normal, que es como se
// revisa un despliegue antes de mandarlo al dominio.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "bashi-portfolio.pages.dev") {
    url.hostname = "studiobashi.com";
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
