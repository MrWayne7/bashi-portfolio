#!/bin/zsh
# Activar entregas.command · v40 · se corre UNA sola vez
# Crea el almacenamiento de entregas en Cloudflare R2 y publica la web con el sistema nuevo.

cd "${0:A:h}"
echo ""
echo "=== ACTIVANDO ENTREGAS PRIVADAS · BASHI ==="
echo ""
OUT="$(npx --yes wrangler r2 bucket create bashi-entregas 2>&1)"
if print -r -- "$OUT" | grep -qi "already exists\|ya existe\|Created bucket"; then
  echo "Almacenamiento bashi-entregas listo."
else
  echo "$OUT"
  echo ""
  echo "Cloudflare todavía no tiene R2 activado en tu cuenta."
  echo "Te abro la página: entra a R2, toca 'Purchase R2' / 'Activar' (plan gratis, pide un medio de pago pero no cobra dentro de los 10 GB)."
  echo "Cuando termines, vuelve a abrir este archivo."
  open "https://dash.cloudflare.com/?to=/:account/r2/overview"
  exit 1
fi
npx --yes wrangler r2 bucket lifecycle add bashi-entregas limpieza-120-dias --expire-days 120 -y >/dev/null 2>&1 && echo "Limpieza automática: cualquier archivo con más de 120 días se borra solo."
echo ""
echo "Publicando la web con el sistema de entregas…"
"./Publicar BASHI.command"
echo ""
echo "Ahora ya puedes usar Entregar BASHI.command (o el panel → Entregas)."
echo ""
