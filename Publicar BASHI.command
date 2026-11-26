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
rsync -a --exclude ".git" --exclude ".wrangler" --exclude ".DS_Store" --exclude "*.command" --exclude ".gitignore" ./ "$TMP/"
cd "$TMP"
npx --yes wrangler pages deploy . --project-name=bashi-portfolio --branch=main --commit-dirty=true
STATUS=$?
echo ""
if [ $STATUS -eq 0 ]; then
  echo "=== LISTO: la web está en línea en https://studiobashi.com ==="
else
  echo "=== ERROR al publicar. Toma una captura de esta ventana y mándasela a Claude. ==="
fi
echo ""
