/* bashi-limpieza · v46
   Corre solo cada hora (cron de Cloudflare) y borra de verdad las entregas vencidas:
   los archivos en R2 (bashi-entregas) y su registro en KV ("ent:<slug>").
   También borra archivos huérfanos (sin entrega viva) con más de 1 día. */
const DIA = 86400000;

async function borrarPrefijo(env, prefix) {
  let cursor, n = 0;
  do {
    const r = await env.ENTREGAS.list({ prefix, cursor, limit: 1000 });
    if (r.objects.length) { await env.ENTREGAS.delete(r.objects.map(o => o.key)); n += r.objects.length; }
    cursor = r.truncated ? r.cursor : null;
  } while (cursor);
  return n;
}

async function barrer(env) {
  const vivas = new Set();
  let cursor, borradas = 0, archivos = 0;
  do {
    const r = await env.BASHI_KV.list({ prefix: "ent:", cursor });
    for (const k of r.keys) {
      const slug = k.name.slice(4);
      let e = null;
      try { e = JSON.parse(await env.BASHI_KV.get(k.name)); } catch (err) {}
      if (!e || !e.vence) { vivas.add(slug); continue; }
      if (Date.now() > Date.parse(e.vence)) {
        archivos += await borrarPrefijo(env, slug + "/");
        await env.BASHI_KV.delete(k.name);
        borradas++;
      } else vivas.add(slug);
    }
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor);

  /* huérfanos: carpetas en R2 sin entrega viva, solo si sus archivos tienen más de 1 día */
  cursor = undefined;
  do {
    const r = await env.ENTREGAS.list({ delimiter: "/", cursor, limit: 1000 });
    for (const p of r.delimitedPrefixes || []) {
      if (vivas.has(p.slice(0, -1))) continue;
      let c2;
      do {
        const l = await env.ENTREGAS.list({ prefix: p, cursor: c2, limit: 1000 });
        const viejos = l.objects.filter(o => Date.now() - o.uploaded.getTime() > DIA).map(o => o.key);
        if (viejos.length) { await env.ENTREGAS.delete(viejos); archivos += viejos.length; }
        c2 = l.truncated ? l.cursor : null;
      } while (c2);
    }
    cursor = r.truncated ? r.cursor : null;
  } while (cursor);

  console.log("limpieza: " + borradas + " entregas vencidas, " + archivos + " archivos borrados");
}

export default {
  async scheduled(event, env, ctx) { ctx.waitUntil(barrer(env)); },
  async fetch() { return new Response("bashi-limpieza", { status: 200 }); }
};
