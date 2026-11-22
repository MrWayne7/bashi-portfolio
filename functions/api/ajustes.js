/* /api/ajustes — ajustes generales. GET público {resena}. POST panel (x-admin-pass) {resena}. */
import { json, url, isAdmin, body } from "./_util.js";
export async function onRequest({ request, env }) {
  const KV = env.BASHI_KV; if (!KV) return json({ resena: "" });
  let a = {}; try { a = JSON.parse((await KV.get("ajustes")) || "{}"); } catch (e) {}
  if (request.method === "GET") return json({ resena: a.resena || "" });
  if (request.method !== "POST" || !isAdmin(request, env)) return json({ error: "No autorizado" }, 401);
  const b = await body(request);
  a.resena = url(b.resena);
  await KV.put("ajustes", JSON.stringify(a));
  return json({ ok: true, resena: a.resena });
}
