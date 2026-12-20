import json,re,sys,os
lote=json.load(open(sys.argv[1],encoding='utf-8'))
ok=fallo=ya=0
for slug,txt in lote.items():
    p=os.path.join('fotos',slug,'index.html')
    if not os.path.isfile(p): print("  NO EXISTE",slug); fallo+=1; continue
    h=open(p,encoding='utf-8').read()
    if 'class="sesion-texto"' in h: ya+=1; continue
    parr="".join("<p>%s</p>"%x.strip() for x in txt.split("\n\n") if x.strip())
    bloque='<section class="sec sesion-texto"><div class="wrap" style="max-width:720px">%s</div></section>\n'%parr
    # va despues de la galeria, antes del primer <h2>
    m=re.search(r'<section[^>]*>\s*<div class="wrap">\s*<h2',h)
    if not m: print("  SIN PUNTO DE INSERCION",slug); fallo+=1; continue
    h=h[:m.start()]+bloque+h[m.start():]
    open(p,'w',encoding='utf-8').write(h); ok+=1
print(f"insertados: {ok} | ya tenian: {ya} | fallos: {fallo}")
