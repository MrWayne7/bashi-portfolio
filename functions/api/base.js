/* Cloudflare Pages Function -> /api/base
   Entrega los datos base del panel SOLO con la clave correcta.

   Por que existe: enter() en admin.html bajaba base-videos.json y
   base-pricing.json directamente y abria el panel pasara lo que pasara,
   asi que cualquier texto servia de clave y el tarifario se podia
   descargar sin entrar. Ahora el servidor es quien decide. */
import { json, isAdmin } from "./_util.js";
import { VIDEOS, PRICING } from "./_datos-base.js";

export async function onRequest({ request, env }) {
  if (request.method !== "GET") return json({ error: "Metodo no permitido" }, 405);
  if (!env.ADMIN_PASS) return json({ error: "ADMIN_PASS no configurada en el servidor" }, 500);
  if (!isAdmin(request, env)) return json({ error: "Clave incorrecta" }, 401);
  return json({ videos: VIDEOS, pricing: PRICING });
}
