/* /entregas/<slug> → muestra la galería privada (los datos se cargan por JS con la clave) */
export async function onRequest({ request, env }) {
  const r = await env.ASSETS.fetch(new Request(new URL("/entregas/", request.url)));
  return new Response(r.body, { status: r.status, headers: Object.assign(Object.fromEntries(r.headers), { "x-robots-tag": "noindex, nofollow", "cache-control": "no-store" }) });
}
