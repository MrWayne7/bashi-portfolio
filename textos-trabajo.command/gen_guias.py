# -*- coding: utf-8 -*-
import re, os, json, sys, importlib.util
spec = importlib.util.spec_from_file_location("g", "textos-trabajo.command/gen_en.py")
g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)

def slugify(s):
    s = re.sub(r'[^a-z0-9\s-]', '', s.lower())
    return re.sub(r'\s+', '-', s.strip())

def build(molde, out_dir, es_path, data):
    h = open(molde, encoding='utf-8').read()
    es_url = 'https://studiobashi.com' + es_path
    en_url = 'https://studiobashi.com/en/guides/%s/' % data['slug']
    h = h.replace('<html lang="es">', '<html lang="en">').replace('og:locale" content="es_CO"', 'og:locale" content="en_US"')
    h = re.sub(r'(href|content)="https://studiobashi\.com' + re.escape(es_path) + '"', lambda m: '%s="%s"' % (m.group(1), en_url), h)
    h = h.replace('"url": "%s"' % es_url, '"url": "%s"' % en_url).replace('"inLanguage": "es"', '"inLanguage": "en"')
    hre = ('<link rel="alternate" hreflang="es" href="%s">\n<link rel="alternate" hreflang="en" href="%s">\n'
           '<link rel="alternate" hreflang="x-default" href="%s">\n') % (es_url, en_url, es_url)
    h = h.replace('<link rel="canonical"', hre + '<link rel="canonical"', 1)
    h = re.sub(r'<header class="top">.*?</header>', g.HEADER_EN.format(es=es_path), h, flags=re.S)
    h = re.sub(r'<footer.*?</footer>', lambda m: g.FOOTER_EN, h, flags=re.S)
    # head
    h = re.sub(r'<title>.*?</title>', '<title>%s</title>' % data['title'], h, count=1)
    h = re.sub(r'<meta property="og:title" content="[^"]*"', '<meta property="og:title" content="%s"' % data['title'], h, count=1)
    for pat in [r'<meta name="description" content="[^"]*"', r'<meta property="og:description" content="[^"]*"']:
        h = re.sub(pat, lambda m: m.group(0).split('content="')[0] + 'content="%s"' % data['meta'], h, count=1)
    h = re.sub(r'"description": "[^"]*"', '"description": "%s"' % data['meta'], h)
    h = re.sub(r'"headline": "[^"]*"', '"headline": "%s"' % data['title'].split(' | ')[0], h)
    h = re.sub(r'"name": "[^"]*"(?=, "url": "https://studiobashi.com/en/guides)', '"name": "%s"' % data['h1'], h)
    # cuerpo
    h = re.sub(r'<h1[^>]*>.*?</h1>', '<h1>%s</h1>' % data['h1'], h, count=1, flags=re.S)
    h = re.sub(r'<p class="lead">.*?</p>', '<p class="lead">%s</p>' % data['lead'], h, count=1, flags=re.S)
    toc = ''.join('<li><a href="#%s">%s</a></li>' % (slugify(s[0]), s[0]) for s in data['secciones'])
    h = re.sub(r'(<aside class="toc"><b>)[^<]*(</b><ol>).*?(</ol>)', lambda m: m.group(1) + 'In this guide' + m.group(2) + toc + m.group(3), h, count=1, flags=re.S)
    prose = ''.join('<h2 id="%s">%s</h2>%s' % (slugify(t), t, body) for t, body in data['secciones'])
    h = re.sub(r'(<div class="prose guia">).*?(</div>)', lambda m: m.group(1) + prose + m.group(2), h, count=1, flags=re.S)
    # estructurales
    REP = [('Saltar al contenido','Skip to content'), ('aria-label="Ruta"','aria-label="Breadcrumb"'),
           ('aria-label="Principal"','aria-label="Main"'), ('<a href="/">BASHI</a>','<a href="/en/">BASHI</a>'),
           ('<a href="/guias/">Guías</a>','<a href="/en/guides/">Guides</a>'),
           ('Guía ·','Guide ·'), ('min de lectura','min read'), ('por <a href="/sobre-mi/">','by <a href="/en/about/">'),
           ('<h2>Preguntas</h2>','<h2>Questions</h2>'), ('Servicios relacionados','Related services'),
           ('Escribir por WhatsApp','Message on WhatsApp'), ('href="/contacto/"','href="/en/contact/"'),
           ('href="/paquetes/"','href="/en/packages/"'), ('href="/cotizar/"','href="/en/contact/"'),
           ('href="/preguntas/"','href="/en/contact/"'), ('<h3>Para</h3>','<h3>For</h3>')]
    for a,b in REP: h = h.replace(a,b)
    h = re.sub(r'<a class="btn sm" href="https://wa\.me/[^"]*"', '<a class="btn sm" href="%s"' % data['cta_url'], h, count=1)
    h = re.sub(r'(<a class="btn sm" href="[^"]*"[^>]*>)[^<]*(</a>)', lambda m: m.group(1) + data['cta'] + m.group(2), h, count=1)
    h = re.sub(r'(wa\.me/573245026518\?text=)[^"]*', r'\1Hi%20BASHI%2C%20I%20read%20your%20guide%20and%20I%27d%20like%20a%20quote.', h)
    h = re.sub(r'href="/(servicios|guias|fotos|work|para|bogota)/[^"]*"', 'href="/en/services/"', h)
    os.makedirs(out_dir, exist_ok=True)
    open(out_dir + '/index.html', 'w', encoding='utf-8').write(h)
    return en_url

if __name__ == '__main__':
    guias = json.load(open(sys.argv[1], encoding='utf-8'))
    for d in guias:
        u = build(d['molde'], 'en/guides/%s' % d['slug'], d['es_path'], d)
        print('  ok', u)
