#!/bin/zsh
# Entregar BASHI.command · v40
# Sube una carpeta de fotos/videos a studiobashi.com/entregas/<cliente> con link + clave.
# Doble clic y arrastra la carpeta, o desde la terminal: ./Entregar\ BASHI.command "/ruta/a/la/carpeta"

cd "${0:A:h}"
setopt extended_glob null_glob
SITE="${BASHI_SITE:-https://studiobashi.com}"
BUCKET="bashi-entregas"
PY=/usr/bin/python3
[ -x "$PY" ] || PY=python3

echo ""
echo "=== NUEVA ENTREGA · BASHI STUDIO ==="
echo ""

ADMIN="$(security find-generic-password -s bashi-panel -a admin -w 2>/dev/null)"
for intento in 1 2 3; do
  if [ -z "$ADMIN" ]; then
    read -rs "ADMIN?Clave de tu panel BASHI (la misma de studiobashi.com/admin; no se ve al escribir): "
    echo ""
  fi
  CODE="$(curl -sS -o /dev/null -w '%{http_code}' "$SITE/api/ent" -H "x-admin-pass: $ADMIN")"
  if [ "$CODE" = "200" ]; then
    security add-generic-password -s bashi-panel -a admin -w "$ADMIN" -U >/dev/null 2>&1
    echo "Clave del panel correcta."
    break
  fi
  security delete-generic-password -s bashi-panel -a admin >/dev/null 2>&1
  ADMIN=""
  if [ "$CODE" = "401" ]; then
    echo "Esa no es la clave del panel (intento $intento de 3)."
  else
    echo "El servidor respondió $CODE. Revisa tu internet."
  fi
done
if [ -z "$ADMIN" ]; then
  echo "No pude entrar al panel. Revisa tu clave en studiobashi.com/admin y vuelve a intentar."
  exit 1
fi
echo ""

DIR="$1"
if [ -z "$DIR" ]; then
  echo "Arrastra aquí la carpeta con las fotos y videos, y pulsa Enter:"
  read -r DIR
fi
DIR="$(printf '%s' "$DIR" | sed -e 's/[[:space:]]*$//')"
DIR="${(Q)DIR}"
DIR="${DIR%/}"
if [ ! -d "$DIR" ]; then
  echo "No encontré esa carpeta: $DIR"
  exit 1
fi

FILES=("$DIR"/*.(#i)(jpg|jpeg|png|heic|tif|tiff|webp|mp4|mov|m4v)(.Nn))
COUNT=${#FILES}
if [ $COUNT -eq 0 ]; then
  echo "La carpeta no tiene fotos ni videos (jpg, png, heic, mp4, mov…)."
  exit 1
fi
TOTAL="$(du -ch "${FILES[@]}" | tail -1 | cut -f1 | tr -d ' ')"
echo "Encontré $COUNT archivos ($TOTAL)."
echo ""

DEF="${DIR:t}"
DEF="${DEF% [Ee][Xx][Pp][Oo][Rr][Tt]}"
TIT="$ENT_TITULO"; CLI="$ENT_CLIENTE"; DIAS="$ENT_DIAS"; CLAVE="$ENT_CLAVE"
[ -z "$TIT" ] && read -r "TIT?Nombre de la entrega [$DEF]: "
TIT="${TIT:-$DEF}"
(( ${+ENT_CLIENTE} )) || read -r "CLI?Cliente (opcional, Enter para saltar): "
[ -z "$DIAS" ] && read -r "DIAS?Días disponible [15]: "
[ -z "$CLAVE" ] && read -r "CLAVE?Clave (Enter = automática): "
echo "Entrega: $TIT · ${DIAS:-15} días · clave ${CLAVE:-automática}"

BODY="$($PY -c 'import json,sys;a=sys.argv;print(json.dumps({"titulo":a[1],"cliente":a[2],"dias":int(a[3]) if a[3].isdigit() else 15,"pass":a[4]}))' "$TIT" "$CLI" "$DIAS" "$CLAVE")"
RES="$(curl -sS -X POST "$SITE/api/ent" -H "x-admin-pass: $ADMIN" -H "content-type: application/json" --data-binary "$BODY")"
SLUG="$(print -r -- "$RES" | $PY -c 'import json,sys
try:
  o=json.load(sys.stdin)
except Exception:
  sys.exit(1)
print(o["entrega"]["slug"]) if o.get("ok") else sys.exit(1)' 2>/dev/null)"
if [ -z "$SLUG" ]; then
  echo ""
  echo "No se pudo crear la entrega. Respuesta del servidor:"
  echo "$RES"
  if print -r -- "$RES" | grep -q "No autorizado"; then
    security delete-generic-password -s bashi-panel -a admin >/dev/null 2>&1
    echo "La clave del panel no coincide. Vuelve a abrir este archivo y escríbela de nuevo."
  fi
  exit 1
fi

echo ""
echo "Subiendo a $SITE/entregas/$SLUG"
echo ""
TMP="$(mktemp -d)"
LIST="$TMP/files.jsonl"
: > "$LIST"
i=0
FALLOS=()
for f in "${FILES[@]}"; do
  i=$((i+1))
  n="${f:t}"
  q="$($PY -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' "$n")"
  size=$(stat -f%z "$f")
  mime="$(file -b --mime-type "$f")"
  k=img
  case "${n:l}" in
    *.mp4|*.mov|*.m4v) k=vid ;;
  esac
  printf "  [%d/%d] %s … " $i $COUNT "$n"

  t=0
  rm -f "$TMP/t.jpg"
  if [ $k = img ]; then
    sips -s format jpeg -s formatOptions 80 -Z 900 "$f" --out "$TMP/t.jpg" >/dev/null 2>&1 && t=1
  elif command -v ffmpeg >/dev/null 2>&1; then
    ffmpeg -loglevel error -y -ss 1 -i "$f" -frames:v 1 -vf "scale='min(900,iw)':-2" "$TMP/t.jpg" >/dev/null 2>&1 && t=1
  fi

  if [ $size -lt 95000000 ]; then
    code="$(curl -sS -o /dev/null -w '%{http_code}' -T "$f" "$SITE/api/ent/$SLUG/up/o/$q" -H "x-admin-pass: $ADMIN" -H "content-type: $mime")"
  elif [ $size -lt 300000000 ]; then
    npx --yes wrangler r2 object put "$BUCKET/$SLUG/o/$n" --file "$f" --content-type "$mime" --remote >/dev/null 2>&1 && code=200 || code=500
  else
    code=413
  fi

  if [ "$code" = "200" ]; then
    if [ $t = 1 ]; then
      curl -sS -o /dev/null -T "$TMP/t.jpg" "$SITE/api/ent/$SLUG/up/t/$q" -H "x-admin-pass: $ADMIN" -H "content-type: image/jpeg" || t=0
    fi
    $PY -c 'import json,sys;print(json.dumps({"n":sys.argv[1],"s":int(sys.argv[2]),"k":sys.argv[3],"t":sys.argv[4]=="1"}))' "$n" "$size" "$k" "$t" >> "$LIST"
    echo "✓"
  elif [ "$code" = "413" ]; then
    echo "✗ pesa más de 300 MB (por ahora no se puede por aquí)"
    FALLOS+=("$n")
  else
    echo "✗ error $code"
    FALLOS+=("$n")
  fi
done

FIN="$($PY -c 'import json,sys;print(json.dumps({"files":[json.loads(l) for l in open(sys.argv[1]) if l.strip()]}))' "$LIST" | curl -sS -X POST "$SITE/api/ent/$SLUG/archivos" -H "x-admin-pass: $ADMIN" -H "content-type: application/json" --data-binary @-)"
rm -rf "$TMP"

MSG="$(print -r -- "$FIN" | $PY -c 'import json,sys,datetime
o=json.load(sys.stdin)["entrega"]
d=datetime.datetime.fromisoformat(o["vence"].replace("Z","+00:00")).astimezone()
dias=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"][d.weekday()]
mes=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"][d.month-1]
site=sys.argv[1]
print("¡Hola "+(o["cliente"] or o["titulo"])+"! 📸 Ya están listas sus fotos de BASHI Studio.\n\nEntren aquí: "+site+"/entregas/"+o["slug"]+"\nClave: "+o["pass"]+"\n\nEstán disponibles hasta el "+dias+" "+str(d.day)+" de "+mes+". Pueden marcar sus favoritas ♡ y descargar todo en calidad original.")' "$SITE" 2>/dev/null)"

echo ""
if [ -z "$MSG" ]; then
  echo "=== Se subieron los archivos, pero no pude confirmar la lista. Abre el panel → Entregas. ==="
  echo "$FIN"
  exit 1
fi
echo "=== LISTO ==="
echo ""
echo "$MSG"
echo ""
if [ ${#FALLOS} -gt 0 ]; then
  echo "Ojo, no se subieron ${#FALLOS}: ${(j:, :)FALLOS}"
  echo ""
fi
print -r -- "$MSG" | pbcopy && echo "(El mensaje ya está copiado: pégalo en WhatsApp.)"
open "$SITE/entregas/$SLUG" >/dev/null 2>&1
echo ""
