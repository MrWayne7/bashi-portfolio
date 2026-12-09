/* v40 · ENTREGAS PRIVADAS A CLIENTES
   Archivos (fotos/videos) en R2 → binding ENTREGAS (bucket "bashi-entregas")
   Datos de cada entrega en KV → BASHI_KV, clave "ent:<slug>"

   Cliente (con cookie después de poner la clave):
     GET  /api/ent/<slug>                 datos de la galería (o 401 si falta la clave)
     POST /api/ent/<slug>/login           { pass }
     GET  /api/ent/<slug>/o/<archivo>     original   (?dl=1 → descarga)
     GET  /api/ent/<slug>/t/<archivo>     miniatura
     POST /api/ent/<slug>/fav             { n, on }
     POST /api/ent/<slug>/listo           avisa que descargó todo → se programa el borrado

   Admin (header x-admin-pass):
     GET    /api/ent                        lista de entregas (y limpia las vencidas)
     POST   /api/ent                        crear { titulo, cliente, pass, dias, tras }
     GET    /api/ent/<slug>                 todo, incluida la clave
     PUT    /api/ent/<slug>/up/o/<archivo>  subir original (cuerpo = archivo, < 100 MB)
     PUT    /api/ent/<slug>/up/t/<archivo>  subir miniatura jpg
     POST   /api/ent/<slug>/archivos        { files:[{n,s,k,t}] } agrega/actualiza la lista
     POST   /api/ent/<slug>/ajustes         { dias, pass, titulo, cliente, tras }
     DELETE /api/ent/<slug>                 borra archivos y datos
*/
import { json, cut, isAdmin, token, body, limite } from "../_util.js";

const DIA = 86400000;
const enc = new TextEncoder();
const hex = b => Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, "0")).join("");
const K = slug => "ent:" + slug;
const vencida = e => Date.now() > Date.parse(e.vence);
const dias = (v, d, max) => Math.min(max || 120, Math.max(1, parseInt(v, 10) || d));

const slugify = s => cut(s, 80).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
const nombre = s => cut(s, 160).replace(/[\/\\]/g, "-").replace(/^\.+/, "");
const tipoDe = n => /\.(mp4|mov|m4v|webm)$/i.test(n) ? "vid" : "img";

async function hmac(env, s) {
  const k = await crypto.subtle.importKey("raw", enc.encode("ent:" + (env.ENT_SECRET || env.ADMIN_PASS || "bashi")),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, enc.encode(s)));
}
async function leer(env, slug) { const v = await env.BASHI_KV.get(K(slug)); return v ? JSON.parse(v) : null; }
async function guardar(env, e) {
  /* el registro se autodestruye en KV 30 días después de vencer (por si nadie la vuelve a abrir) */
  const exp = Math.max(Math.floor(Date.now() / 1000) + 600, Math.floor((Date.parse(e.vence) + 30 * DIA) / 1000));
  await env.BASHI_KV.put(K(e.slug), JSON.stringify(e), { expiration: exp });
}
async function borrar(env, slug) {
  let cursor;
  do {
    const r = await env.ENTREGAS.list({ prefix: slug + "/", cursor, limit: 1000 });
    if (r.objects.length) await env.ENTREGAS.delete(r.objects.map(o => o.key));
    cursor = r.truncated ? r.cursor : null;
  } while (cursor);
  await env.BASHI_KV.delete(K(slug));
}
const firma = (env, e, exp) => hmac(env, e.slug + "." + exp + "." + e.pass);
async function conClave(request, env, e) {
  const m = (request.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)ent_" + e.slug + "=(\\d+)\\.([0-9a-f]{64})"));
  return !!m && +m[1] > Date.now() && m[2] === await firma(env, e, m[1]);
}
const vista = e => ({
  slug: e.slug, titulo: e.titulo, cliente: e.cliente, creada: e.creada, vence: e.vence,
  tras: e.tras, descargada: e.descargada || null, favs: e.favs || [], files: e.files || []
});
const resumen = e => ({
  slug: e.slug, titulo: e.titulo, cliente: e.cliente, pass: e.pass, creada: e.creada, vence: e.vence,
  tras: e.tras, descargada: e.descargada || null, favs: e.favs || [], n: (e.files || []).length,
  bytes: (e.files || []).reduce((a, f) => a + (f.s || 0), 0), vistas: e.vistas || 0
});

async function archivo(request, env, e, tipo, n) {
  const f = (e.files || []).find(x => x.n === n);
  if (!f) return json({ error: "No existe ese archivo." }, 404);
  if (tipo === "t" && !f.t) tipo = "o";
  const key = e.slug + "/" + tipo + "/" + n + (tipo === "t" ? ".jpg" : "");
  const rango = tipo === "o" ? request.headers.get("range") : null;
  let obj;
  try {
    obj = request.method === "HEAD" ? await env.ENTREGAS.head(key)
      : await env.ENTREGAS.get(key, rango ? { range: request.headers } : undefined);
  } catch (err) { obj = await env.ENTREGAS.get(key); }
  if (!obj) return json({ error: "Archivo no encontrado." }, 404);
  const h = new Headers();
  obj.writeHttpMetadata(h);
  h.set("etag", obj.httpEtag);
  h.set("cache-control", "private, max-age=86400");
  h.set("accept-ranges", "bytes");
  h.set("x-robots-tag", "noindex, nofollow");
  if (new URL(request.url).searchParams.has("dl"))
    h.set("content-disposition", "attachment; filename*=UTF-8''" + encodeURIComponent(n));
  if (!obj.body) { h.set("content-length", String(obj.size)); return new Response(null, { headers: h }); }
  if (rango && obj.range) {
    const r = obj.range;
    const off = "suffix" in r ? obj.size - r.suffix : (r.offset || 0);
    const len = "suffix" in r ? r.suffix : (r.length != null ? r.length : obj.size - off);
    h.set("content-range", "bytes " + off + "-" + (off + len - 1) + "/" + obj.size);
    h.set("content-length", String(len));
    return new Response(obj.body, { status: 206, headers: h });
  }
  h.set("content-length", String(obj.size));
  return new Response(obj.body, { headers: h });
}

async function crear(request, env) {
  const b = await body(request);
  const titulo = cut(b.titulo, 80);
  if (!titulo) return json({ error: "Falta el nombre de la entrega." }, 400);
  let slug = slugify(b.slug || titulo) || token(6);
  if (await leer(env, slug)) slug = slug + "-" + token(4);
  const ahora = Date.now();
  const e = {
    slug, titulo, cliente: cut(b.cliente, 80),
    pass: cut(b.pass, 40) || token(6).toUpperCase(),
    creada: new Date(ahora).toISOString(),
    vence: new Date(ahora + dias(b.dias, 3, 90) * DIA).toISOString(),
    tras: b.tras === 0 || b.tras === "0" ? 0 : dias(b.tras, 7, 60),
    files: [], favs: [], vistas: 0
  };
  await guardar(env, e);
  return json({ ok: true, entrega: resumen(e) });
}

async function listar(ctx) {
  const { env } = ctx;
  const out = []; let cursor;
  do {
    const r = await env.BASHI_KV.list({ prefix: "ent:", cursor });
    for (const k of r.keys) {
      const e = await leer(env, k.name.slice(4));
      if (!e) continue;
      if (vencida(e)) { ctx.waitUntil(borrar(env, e.slug)); continue; }
      out.push(resumen(e));
    }
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor);
  out.sort((a, b) => b.creada.localeCompare(a.creada));
  return json({ ok: true, entregas: out });
}

export async function onRequest(ctx) {
  const { request, env } = ctx;
  if (!env.ENTREGAS || !env.BASHI_KV) return json({ error: "Falta conectar el almacenamiento de entregas (R2)." }, 500);
  const url = new URL(request.url);
  const seg = url.pathname.replace(/^\/api\/ent\/?/, "").split("/").filter(Boolean)
    .map(s => { try { return decodeURIComponent(s); } catch (err) { return s; } });
  const M = request.method;
  const admin = isAdmin(request, env);

  try {
    if (!seg.length) {
      if (!admin) return json({ error: "No autorizado." }, 401);
      if (M === "GET") return listar(ctx);
      if (M === "POST") return crear(request, env);
      return json({ error: "Método no permitido." }, 405);
    }

    const slug = slugify(seg[0]);
    const act = seg[1] || "";
    const e = await leer(env, slug);
    if (!e) return json({ error: "Esta entrega no existe o ya fue retirada." }, 404);
    if (vencida(e)) {
      ctx.waitUntil(borrar(env, slug));
      return json({ error: "Esta entrega ya venció y sus archivos fueron retirados.", vencida: true }, 410);
    }

    /* ---------- ADMIN ---------- */
    if (admin) {
      if (M === "DELETE" && !act) { await borrar(env, slug); return json({ ok: true }); }
      if (M === "PUT" && act === "up" && (seg[2] === "o" || seg[2] === "t") && seg[3]) {
        const n = nombre(seg.slice(3).join("/"));
        const key = slug + "/" + seg[2] + "/" + n + (seg[2] === "t" ? ".jpg" : "");
        const ct = seg[2] === "t" ? "image/jpeg" : (request.headers.get("content-type") || "application/octet-stream");
        await env.ENTREGAS.put(key, request.body, { httpMetadata: { contentType: ct } });
        return json({ ok: true, key });
      }
      if (M === "POST" && act === "archivos") {
        const b = await body(request);
        const files = e.files || [];
        for (const f of (Array.isArray(b.files) ? b.files : []).slice(0, 3000)) {
          const n = nombre(f.n); if (!n) continue;
          const nuevo = { n, s: Math.max(0, +f.s || 0), k: f.k === "vid" || f.k === "img" ? f.k : tipoDe(n), t: !!f.t };
          const i = files.findIndex(x => x.n === n);
          if (i >= 0) files[i] = nuevo; else files.push(nuevo);
        }
        files.sort((a, b) => a.n.localeCompare(b.n, "es", { numeric: true }));
        e.files = files;
        await guardar(env, e);
        return json({ ok: true, entrega: resumen(e) });
      }
      if (M === "POST" && act === "ajustes") {
        const b = await body(request);
        if (b.dias) e.vence = new Date(Math.max(Date.now(), Date.parse(e.vence)) + dias(b.dias, 7) * DIA).toISOString();
        /* v46 · fija el vencimiento a N días desde hoy (sirve para acortar, no solo alargar) */
        if (b.vence_dias) e.vence = new Date(Date.now() + dias(b.vence_dias, 3, 90) * DIA).toISOString();
        if (b.pass) e.pass = cut(b.pass, 40);
        if (b.titulo) e.titulo = cut(b.titulo, 80);
        if (b.cliente != null) e.cliente = cut(b.cliente, 80);
        if (b.tras != null) e.tras = b.tras === 0 || b.tras === "0" ? 0 : dias(b.tras, 7, 60);
        if (b.reabrir) e.descargada = null;
        await guardar(env, e);
        return json({ ok: true, entrega: resumen(e) });
      }
      if (M === "GET" && !act) return json({ ok: true, entrega: Object.assign(vista(e), { pass: e.pass }) });
    }

    /* ---------- CLIENTE ---------- */
    if (M === "POST" && act === "login") {
      if (!(await limite(env.BASHI_KV, request, "ent", 25)))
        return json({ error: "Demasiados intentos. Prueba de nuevo en una hora." }, 429);
      const b = await body(request);
      const ok = String(b.pass || "").trim().toUpperCase() === String(e.pass).trim().toUpperCase();
      if (!ok) return json({ error: "Clave incorrecta." }, 403);
      const exp = String(Date.parse(e.vence));
      const val = exp + "." + await firma(env, e, exp);
      e.vistas = (e.vistas || 0) + 1;
      ctx.waitUntil(guardar(env, e));
      const maxAge = Math.max(60, Math.floor((Date.parse(e.vence) - Date.now()) / 1000));
      return new Response(JSON.stringify({ ok: true }), {
        headers: {
          "content-type": "application/json; charset=utf-8", "cache-control": "no-store",
          "set-cookie": "ent_" + slug + "=" + val + "; Path=/; Max-Age=" + maxAge + "; HttpOnly; Secure; SameSite=Lax"
        }
      });
    }

    const dentro = await conClave(request, env, e);
    if (!dentro) {
      if (M === "GET" && !act) return json({ necesitaClave: true, titulo: e.titulo, cliente: e.cliente }, 401);
      return json({ error: "Necesitas la clave de esta entrega." }, 401);
    }

    if ((M === "GET" || M === "HEAD") && (act === "o" || act === "t") && seg[2])
      return archivo(request, env, e, act, nombre(seg.slice(2).join("/")));
    if (M === "GET" && !act) return json({ ok: true, entrega: vista(e) });
    if (M === "POST" && act === "fav") {
      const b = await body(request);
      const n = nombre(b.n);
      if (!(e.files || []).some(f => f.n === n)) return json({ error: "No existe ese archivo." }, 404);
      const favs = new Set(e.favs || []);
      if (b.on) favs.add(n); else favs.delete(n);
      e.favs = [...favs];
      await guardar(env, e);
      return json({ ok: true, favs: e.favs });
    }
    if (M === "POST" && act === "listo") {
      if (!e.descargada) {
        e.descargada = new Date().toISOString();
        if (e.tras) {
          const limiteBorrado = Date.now() + e.tras * DIA;
          if (limiteBorrado < Date.parse(e.vence)) e.vence = new Date(limiteBorrado).toISOString();
        }
        await guardar(env, e);
      }
      return json({ ok: true, entrega: vista(e) });
    }
    return json({ error: "Ruta no encontrada." }, 404);
  } catch (err) {
    return json({ error: "Error interno: " + (err && err.message || err) }, 500);
  }
}
