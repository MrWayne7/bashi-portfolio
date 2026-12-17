#!/usr/bin/env python3
"""Arma el catalogo de /fotos para la galeria de BASHI.

Lee fotos/img/<sesion>/*.webp y escribe fotos/catalogo.json con, por sesion,
sus fotos y el tamano real de cada una. El tamano importa: sin width y height
declarados el navegador no reserva el hueco y la pagina salta (CLS).

Lee las dimensiones del propio WebP, sin librerias: los tres formatos del
contenedor RIFF (VP8 con bitstream simple, VP8L sin perdida, VP8X extendido)
guardan el tamano en sitios distintos.

Uso:  python3 _seo-fotos-build.py
"""
import json, re, struct
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
IMG = RAIZ / "fotos" / "img"

def tam_webp(p: Path):
    try:
        d = p.open("rb").read(40)
    except OSError:
        return None
    if d[:4] != b"RIFF" or d[8:12] != b"WEBP":
        return None
    f = d[12:16]
    try:
        if f == b"VP8 ":
            w, h = struct.unpack("<HH", d[26:30])
            return (w & 0x3FFF, h & 0x3FFF)
        if f == b"VP8L":
            b = struct.unpack("<I", d[21:25])[0]
            return ((b & 0x3FFF) + 1, ((b >> 14) & 0x3FFF) + 1)
        if f == b"VP8X":
            w = d[24] | d[25] << 8 | d[26] << 16
            h = d[27] | d[28] << 8 | d[29] << 16
            return (w + 1, h + 1)
    except (struct.error, IndexError):
        return None
    return None

def bonito(slug):
    return re.sub(r"[-_]+", " ", slug).strip().title()

sesiones = []
for carpeta in sorted(p for p in IMG.iterdir() if p.is_dir()):
    # Las variantes -640 son la version chica de la misma foto: no son fotos
    # aparte. Se guardan como "chica" de su original.
    todas = sorted(carpeta.glob("*.webp"))
    grandes = [p for p in todas if not p.stem.endswith("-640")]
    chicas = {p.stem[:-4] for p in todas if p.stem.endswith("-640")}
    fotos = []
    for p in grandes:
        t = tam_webp(p)
        fotos.append({
            "src": f"/fotos/img/{carpeta.name}/{p.name}",
            "mini": f"/fotos/img/{carpeta.name}/{p.stem}-640.webp" if p.stem in chicas else None,
            "w": t[0] if t else None,
            "h": t[1] if t else None,
            "kb": round(p.stat().st_size / 1024),
            "alt": bonito(p.stem),
        })
    if fotos:
        sesiones.append({"slug": carpeta.name, "titulo": bonito(carpeta.name),
                         "n": len(fotos), "fotos": fotos})

salida = {"sesiones": sesiones,
          "total_fotos": sum(s["n"] for s in sesiones),
          "total_sesiones": len(sesiones)}

# --- indice ligero, con varias portadas por sesion ---
#
# La galeria baraja en cada visita: el orden de las sesiones, que foto hace de
# portada y cual abre el hero. Por eso el indice no lleva UNA portada sino
# hasta seis, repartidas a lo largo de la sesion (no las seis primeras, que
# suelen ser la misma toma repetida). Con 111 sesiones y seis portadas, la
# probabilidad de ver dos veces la misma pagina es practicamente cero, y el
# indice sigue pesando poco porque solo van las rutas, no el catalogo entero.
def reparte(fotos, k):
    if len(fotos) <= k:
        return fotos
    paso = len(fotos) / k
    return [fotos[int(i * paso)] for i in range(k)]

# Formato compacto a proposito: con claves largas y rutas completas el indice
# se iba a 108 KB, y esto lo carga todo el mundo al abrir. Guardando solo el
# nombre del archivo (la carpeta es el slug y las rutas se arman en el
# navegador) baja a un tercio. Cada portada es [nombre, ancho, alto].
indice = []
for s in sesiones:
    con_mini = [f for f in s["fotos"] if f["mini"]] or s["fotos"]
    portadas = []
    for f in reparte(con_mini, 6):
        nombre = f["src"].rsplit("/", 1)[-1][:-5]   # sin ".webp"
        portadas.append([nombre, f["w"], f["h"]])
    indice.append({"s": s["slug"], "t": s["titulo"], "n": s["n"], "p": portadas})

# Candidatas a hero: verticales y de las mejor conservadas del archivo, porque
# son las unicas que aguantan verse a pantalla completa. bpp = bytes por pixel;
# por debajo de 0,06 se ven bloques.
heroes = []
for s in sesiones:
    for f in s["fotos"]:
        if not (f["w"] and f["h"]):
            continue
        bpp = f["kb"] * 1024 / (f["w"] * f["h"])
        if f["h"] > f["w"] * 1.15 and bpp >= 0.09 and f["kb"] <= 170:
            heroes.append({"src": f["src"], "w": f["w"], "h": f["h"],
                           "alt": f["alt"], "bpp": round(bpp, 3)})
heroes.sort(key=lambda x: -x["bpp"])
heroes = heroes[:14]

idx = RAIZ / "fotos" / "indice.json"
idx.write_text(json.dumps({"base": "/fotos/img/", "sesiones": indice, "heroes": heroes},
                          ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(f"indice.json: {idx.stat().st_size // 1024} KB, {len(indice)} sesiones, "
      f"{sum(len(s['p']) for s in indice)} portadas, {len(heroes)} heroes")
destino = RAIZ / "fotos" / "catalogo.json"
destino.write_text(json.dumps(salida, ensure_ascii=False), encoding="utf-8")
print(f"{salida['total_sesiones']} sesiones, {salida['total_fotos']} fotos grandes")
print(f"catalogo.json: {destino.stat().st_size // 1024} KB")
sin = sum(1 for s in sesiones for f in s["fotos"] if not f["w"])
print(f"sin dimensiones leidas: {sin}")
pesadas = sorted((f for s in sesiones for f in s["fotos"]), key=lambda f: -f["kb"])[:5]
print("mas pesadas:", [(f["src"].split("/")[-1][:30], f["kb"]) for f in pesadas])

# --- inyectar las candidatas de hero en la pagina ---
# El hero se elige al azar en el navegador, pero la lista va escrita dentro del
# HTML: si hubiera que esperar un fetch para saber que imagen es el hero, el
# LCP se iria por las nubes.
import re as _re
pagina = RAIZ / "galeria" / "index.html"
if pagina.is_file():
    html = pagina.read_text(encoding="utf-8")
    compacto = json.dumps([{"src": h["src"], "w": h["w"], "h": h["h"], "alt": h["alt"]}
                           for h in heroes], ensure_ascii=False, separators=(",", ":"))
    nuevo_html, n = _re.subn(r"/\*HEROES_INICIO\*/.*?/\*HEROES_FIN\*/",
                             "/*HEROES_INICIO*/" + compacto.replace("\\", "\\\\") + "/*HEROES_FIN*/",
                             html, flags=_re.S)
    if n:
        pagina.write_text(nuevo_html, encoding="utf-8")
        print(f"galeria/index.html: {len(heroes)} heroes inyectados")
    else:
        print("OJO: no encontre los marcadores HEROES_INICIO/FIN en galeria/index.html")
