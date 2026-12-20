# -*- coding: utf-8 -*-
"""Genera /en/photos/<slug>/ a partir de /fotos/<slug>/.
Lo estructural se traduce con el mapa; lead, cuerpo, title y meta vienen de trad.json."""
import re, os, json, sys

CAT = {"Artistas y música":"Artists & music","Retrato y moda":"Portrait & fashion","Marcas y gastronomía":"Brands & food"}
CATSLUG = {"artistas":"artists","retrato":"portrait","marcas":"brands"}
CITY = {"Nueva York":"New York","Medellín":"Medellín","Miami":"Miami","Colombia":"Colombia"}

HEADER_EN = '''<header class="top"><div class="wrap">
<a class="wm" href="/en/" aria-label="BASHI">BASHI<span aria-hidden="true">_</span></a>
<nav class="nav" aria-label="Main"><a href="/en/work/">Work</a><a href="/en/services/">Services</a><a href="/en/about/">About</a><a href="/en/contact/">Contact</a></nav>
<a class="lang" href="{es}" hreflang="es" lang="es" aria-label="ES · Español">ES</a>
<a class="btn sm cta" href="https://wa.me/573245026518?text=Hi%20BASHI%2C%20I%20saw%20your%20photo%20gallery%20and%20I%27d%20like%20to%20book%20a%20session." target="_blank" rel="noopener">Message on WhatsApp</a>
</div></header>'''


FOOTER_EN = open('textos-trabajo.command/footer_en.html', encoding='utf-8').read()

def traducir_estructura(h, slug, es_url, en_url, meta_en, cat_en, city_en, n):
    # idioma y locale
    h = h.replace('<html lang="es">', '<html lang="en">')
    h = h.replace('og:locale" content="es_CO"', 'og:locale" content="en_US"')
    # urls
    h = h.replace('href="https://studiobashi.com/fotos/%s/"'%slug, 'href="%s"'%en_url)
    h = h.replace('content="https://studiobashi.com/fotos/%s/"'%slug, 'content="%s"'%en_url)
    h = h.replace('"url": "https://studiobashi.com/fotos/%s/"'%slug, '"url": "%s"'%en_url)
    h = h.replace('"inLanguage": "es"', '"inLanguage": "en"')
    # hreflang
    hre = ('<link rel="alternate" hreflang="es" href="%s">\n'
           '<link rel="alternate" hreflang="en" href="%s">\n'
           '<link rel="alternate" hreflang="x-default" href="%s">\n') % (es_url, en_url, es_url)
    h = h.replace('<link rel="canonical"', hre + '<link rel="canonical"', 1)
    # header
    h = re.sub(r'<header class="top">.*?</header>', HEADER_EN.format(es=es_url.replace('https://studiobashi.com','')), h, flags=re.S)
    # footer en ingles
    h = re.sub(r'<footer.*?</footer>', lambda m: FOOTER_EN, h, flags=re.S)
    # breadcrumb JSON-LD
    h = h.replace('"name": "Galería", "item": "https://studiobashi.com/fotos/"',
                  '"name": "Gallery", "item": "https://studiobashi.com/en/photos/"')
    for es_c, en_c in CAT.items():
        h = h.replace('"name": "%s", "item": "https://studiobashi.com/fotos/'%es_c,
                      '"name": "%s", "item": "https://studiobashi.com/en/photos/'%en_c)
    h = h.replace('"item": "https://studiobashi.com/"', '"item": "https://studiobashi.com/en/"')
    # enlace raiz del breadcrumb visible
    h = h.replace('<a href="/">BASHI</a>', '<a href="/en/">BASHI</a>')
    # textos estructurales
    rep = [
        ('Saltar al contenido','Skip to content'),
        ('© 2026 BASHI Studio · Todas las fotos son de mi autoría. Para usar alguna, <a href="/contacto/">escríbeme</a>.','© 2026 BASHI Studio · All photos are mine. To use any of them, <a href="/en/contact/">get in touch</a>.'),
        ('<a href="/fotos/">Todas las sesiones</a>','<a href="/en/photos/">All sessions</a>'),
        ('aria-label="Ruta"','aria-label="Breadcrumb"'),
        ('<a href="/fotos/">Galería</a>','<a href="/en/photos/">Gallery</a>'),
        ('aria-label="Principal"','aria-label="Main"'),
        ('Más de artistas y música','More from artists &amp; music'),
        ('Más de retrato y moda','More from portrait &amp; fashion'),
        ('Más de marcas y gastronomía','More from brands &amp; food'),
        ('¿Hacemos la tuya?','Want one like this?'),
        ('Ver toda la galería','See the full gallery'),
        ('Ver la galería','See the gallery'),
        ('Reservar sesión','Book a session'),
        ('Ver precios','See pricing'),
        ('Escribir por WhatsApp','Message on WhatsApp'),
        ('Anterior','Previous'),
        ('Siguiente','Next'),
        ('sesión de fotos de BASHI en Nueva York','photo session by BASHI in New York'),
        ('sesión de fotos de BASHI en','photo session by BASHI in'),
        ('Fotografía de BASHI.','Photography by BASHI.'),
        ('fotografía para artistas en','photography for artists in'),
        ('Nueva York','New York'),
        (' fotos<',' photos<'),
        ('&middot; Fotos en','· Photos in'),
    ]
    for a,b in rep: h = h.replace(a,b)
    for es_c, en_c in CAT.items():
        h = h.replace('>%s<'%es_c, '>%s<'%en_c.replace('&','&amp;'))
        h = h.replace('%s · '%es_c, '%s · '%en_c.replace('&','&amp;'))
    for k,v in CATSLUG.items():
        h = h.replace('href="/fotos/%s/"'%k, 'href="/en/photos/%s/"'%v)
        h = h.replace('https://studiobashi.com/fotos/%s/'%k, 'https://studiobashi.com/en/photos/%s/'%v)
    # enlaces entre sesiones
    h = re.sub(r'href="/fotos/([a-z0-9\-]+)/"', r'href="/en/photos/\1/"', h)
    # paquetes / servicios
    h = h.replace('href="/paquetes/#fotografia"','href="/en/services/photography/"')
    h = h.replace('href="/servicios/fotografia/"','href="/en/services/photography/"')
    # meta description
    h = re.sub(r'<meta name="description" content="[^"]*"', '<meta name="description" content="%s"'%meta_en, h, count=1)
    h = re.sub(r'<meta property="og:description" content="[^"]*"', '<meta property="og:description" content="%s"'%meta_en, h, count=1)
    h = re.sub(r'"description": "[^"]*"', '"description": "%s"'%meta_en, h)
    # linea meta visible
    h = re.sub(r'(class="meta"[^>]*>)[^<]+(</p>)', r'\g<1>%s · %s · %d photos\g<2>'%(cat_en, city_en, n), h)
    return h

def main(trad_path):
    trad = json.load(open(trad_path, encoding='utf-8'))
    hechos = 0
    for slug, t in trad.items():
        src = 'fotos/%s/index.html'%slug
        if not os.path.isfile(src): print('  no existe', slug); continue
        h = open(src, encoding='utf-8').read()
        es_url = 'https://studiobashi.com/fotos/%s/'%slug
        en_url = 'https://studiobashi.com/en/photos/%s/'%slug
        mm = re.search(r'class="meta"[^>]*>([^<]+)</p>', h)
        partes = [x.strip() for x in mm.group(1).split('·')] if mm else ['','','0 fotos']
        cat_en = CAT.get(partes[0], partes[0]).replace('&','&amp;')
        city_en = CITY.get(partes[1], partes[1])
        n = int(re.search(r'\d+', partes[2]).group()) if len(partes)>2 else 0
        h = traducir_estructura(h, slug, es_url, en_url, t['meta'], cat_en, city_en, n)
        # title / h1 / lead / cuerpo
        h = re.sub(r'<title>.*?</title>', '<title>%s</title>'%t['title'], h, count=1)
        h = re.sub(r'<meta property="og:title" content="[^"]*"', '<meta property="og:title" content="%s"'%t['title'], h, count=1)
        h = re.sub(r'<p class="lead">.*?</p>', '<p class="lead">%s</p>'%t['lead'], h, count=1, flags=re.S)
        parr = ''.join('<p>%s</p>'%x.strip() for x in t['body'].split('\n\n') if x.strip())
        h = re.sub(r'<section class="sec sesion-texto"><div class="wrap"[^>]*>.*?</div></section>',
                   '<section class="sec sesion-texto"><div class="wrap" style="max-width:720px">%s</div></section>'%parr,
                   h, count=1, flags=re.S)
        # alt text en ingles, construido desde el lead ingles de la sesion
        _cat = {'Artists &amp; music':('photography for artists','session with artists'),
                'Portrait &amp; fashion':('portrait photography','portrait session'),
                'Brands &amp; food':('brand photography','product and brand session')}
        _cl,_cs = _cat.get(cat_en,('photography','photo session'))
        _base = re.sub(r'\s+',' ',t['lead']).strip().rstrip('.')
        _tit = (re.findall(r'<h1[^>]*>(.*?)</h1>', h) or [slug])[0]
        _tit = re.sub('<[^>]+>','',_tit).strip()
        ALT_EN = ['%s. Photography by BASHI in %s.'%(_base, city_en),
                  '%s — %s in %s by BASHI.'%(_tit, _cs, city_en),
                  '%s. %s in %s.'%(_base, _cl.capitalize(), city_en)]
        ALT_EN = [re.sub(r'\s+',' ',x).replace('..','.').strip() for x in ALT_EN]
        _i=[0]
        def _rep(m):
            a=m.group(1); k=_i[0]; _i[0]+=1
            if k < 2: return m.group(0)          # los dos primeros son descripciones reales de la foto
            v=ALT_EN[(k-2)%len(ALT_EN)]
            return m.group(0).replace('alt="%s"'%a,'alt="%s"'%v.replace('"','&quot;'))
        h = re.sub(r'<img[^>]+alt="([^"]*)"', _rep, h)
        d = 'en/photos/%s'%slug
        os.makedirs(d, exist_ok=True)
        open(d+'/index.html','w',encoding='utf-8').write(h)
        hechos += 1
    print('paginas en ingles generadas:', hechos)

if __name__ == '__main__':
    main(sys.argv[1])
