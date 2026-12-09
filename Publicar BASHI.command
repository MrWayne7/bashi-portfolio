#!/bin/zsh
cd "${0:A:h}"
echo ""
echo "=== Publicando studiobashi.com ==="
echo ""
git add -A
git commit -q -m "Actualización $(date '+%Y-%m-%d %H:%M')

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01D32Prikza1tgpymBhhrrxm" && echo "Cambios guardados en git."
git push -q origin main && echo "Subido a GitHub." || echo "Aviso: no se pudo subir a GitHub (la web igual se publica)."
TMP="$(mktemp -d)/bashi"
mkdir -p "$TMP"
rsync -a --exclude ".git" --exclude ".wrangler" --exclude ".DS_Store" --exclude "*.command" --exclude "limpieza-worker" --exclude ".gitignore" --exclude ".indexnow-key" ./ "$TMP/"
cd "$TMP"
npx --yes wrangler pages deploy . --project-name=bashi-portfolio --branch=main --commit-dirty=true
STATUS=$?

if [ $STATUS -eq 0 ]; then
  cd "${0:A:h}"
  /usr/bin/python3 - <<'PY'
import re, json, urllib.request
urls = re.findall(r"<loc>(https://studiobashi\.com/[^<]*)</loc>", open("sitemap.xml").read())
body = json.dumps({"host": "studiobashi.com", "key": "b7a3e1c94f2d4a6c8e05d1f3a9c2b748", "keyLocation": "https://studiobashi.com/b7a3e1c94f2d4a6c8e05d1f3a9c2b748.txt", "urlList": urls}).encode()
req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body, headers={"Content-Type": "application/json; charset=utf-8"})
try:
    r = urllib.request.urlopen(req, timeout=20)
    print("IndexNow: avisadas", len(urls), "páginas a Bing y buscadores (respuesta", r.status, ")")
except Exception as e:
    print("IndexNow: no se pudo avisar ahora (", e, ")")
PY
fi
echo ""
if [ $STATUS -eq 0 ]; then
  echo "=== LISTO: la web está en línea en https://studiobashi.com ==="
else
  echo "=== ERROR al publicar. Toma una captura de esta ventana y mándasela a Claude. ==="
fi
echo ""
