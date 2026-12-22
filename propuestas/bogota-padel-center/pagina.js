(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var lento = document.documentElement.classList.contains('quieto');
  var K = window.PROP, RUTA = '/propuestas/' + K.slug;
  var tope = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var suave = function (v) { v = tope(v, 0, 1); return v * v * (3 - 2 * v); };
  var evento = function (n) { try { window.clarity && window.clarity('event', n); } catch (e) {} };

  /* WhatsApp */
  $$('[data-wa]').forEach(function (a) {
    a.href = 'https://wa.me/573245026518?text=' + encodeURIComponent(a.dataset.wa);
    a.target = '_blank'; a.rel = 'noopener';
    a.addEventListener('click', function () {
      evento('clic_whatsapp');
      try { fetch('/api/track', { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ e: 'whatsapp', p: RUTA }) }); } catch (e) {}
    });
  });

  /* escala de 20: cada pieza llena es un reel */
  var DIBUJO = {
    barberia: function (i, si) { return '<rect class="' + (si ? 'd' : '') + '" x="' + (i * 30 + 6) + '" y="22" width="16" height="' + (si ? 98 : 16) + '" rx="8" fill="currentColor"/>'; },
    musica: function (i, si) { var h = si ? 50 + 66 * Math.abs(Math.sin(i * 1.7 + 1)) : 8; return '<rect class="' + (si ? 'd' : '') + '" x="' + (i * 30 + 4) + '" y="' + (120 - h) + '" width="22" height="' + h + '" fill="currentColor"/>'; },
    estudio: function (i, si) { var h = si ? 46 + 74 * Math.abs(Math.sin(i * 2.1 + .8)) : 6; return '<rect class="' + (si ? 'd' : '') + '" x="' + (i * 30 + 5) + '" y="' + (60 - h / 2) + '" width="20" height="' + h + '" fill="currentColor"/>'; },
    padel: function (i, si) { var x = i % 10 * 60 + 30, y = i < 10 ? 30 : 90; return '<g class="' + (si ? 'd' : '') + '"><circle cx="' + x + '" cy="' + y + '" r="24" fill="' + (si ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" opacity="' + (si ? 1 : .3) + '"/>' + (si ? '<path d="M' + (x - 19) + ' ' + (y - 14) + 'Q' + x + ' ' + y + ' ' + (x - 19) + ' ' + (y + 14) + 'M' + (x + 19) + ' ' + (y - 14) + 'Q' + x + ' ' + y + ' ' + (x + 19) + ' ' + (y + 14) + '" fill="none" stroke="var(--papel)" stroke-width="3"/>' : '') + '</g>'; },
    mesa: function (i, si) { var x = i % 10 * 60 + 30, y = i < 10 ? 30 : 90; return '<g class="' + (si ? 'd' : '') + '"><circle cx="' + x + '" cy="' + y + '" r="25" fill="' + (si ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" opacity="' + (si ? 1 : .3) + '"/><circle cx="' + x + '" cy="' + y + '" r="16" fill="none" stroke="' + (si ? 'var(--papel)' : 'currentColor') + '" stroke-width="2" opacity="' + (si ? 1 : .3) + '"/></g>'; }
  };
  $$('.guia').forEach(function (s) { var h = K.tipo === 'barberia' ? '<path d="M0 0H600V26H0z" fill="currentColor"/>' : ''; for (var i = 0; i < 20; i++) h += DIBUJO[K.tipo](i, i < +s.dataset.r); s.setAttribute('viewBox', '0 0 600 120'); s.innerHTML = h; s._d = $$('.d', s); });

  /* movimiento atado al scroll */
  var prisma = $('#prisma'), caras = $$('.cara'), ideas = $('#ideas'), poste = $('#poste');
  var tajos = $$('.tajo'), rapas = $$('.rapa'), guias = $$('.guia'), H = innerHeight, pend = false, m50 = 0, m90 = 0;
  function peine(p) {
    if (p >= 1) return 'none';
    var n = 13, b = p * 112 - 12, o = '0% 0%,', i, y0, a = 100 / n;
    for (i = 0; i < n; i++) { y0 = i * a; o += (b + 9) + '% ' + y0 + '%,' + (b + 9) + '% ' + (y0 + a * .55) + '%,' + b + '% ' + (y0 + a * .55) + '%,' + b + '% ' + (y0 + a) + '%,'; }
    return 'polygon(' + o + '0% 100%)';
  }
  function pinta() {
    pend = false;
    var r = ideas.getBoundingClientRect(), i, b, q;
    if (r.top < H && r.bottom > 0) {
      var t = tope(-r.top / (r.height - H), 0, 1) * 3.6 - .3, base = Math.floor(tope(t, 0, 2.999)), giro = base + suave((tope(t, 0, 3) - base - .22) / .56);
      prisma.style.setProperty('--ry', (-giro * 90 - (tope(t, -.3, 3.3) - giro) * 9) + 'deg');
      prisma.style.setProperty('--rx', (Math.sin(giro * Math.PI) * 4) + 'deg');
      for (i = 0; i < 4; i++) caras[i].style.setProperty('--s', tope(Math.abs(i - giro) * .72, 0, .72));
      if (poste) poste.style.transform = 'translateY(' + ((-r.top * .22) % 117) + 'px)';
    }
    for (i = 0; i < tajos.length; i++) { b = tajos[i].getBoundingClientRect(); if (b.top < H + 100 && b.bottom > -100) tajos[i].style.setProperty('--k', 1 - suave((H - b.top) / (H * .48))); }
    for (i = 0; i < rapas.length; i++) { b = rapas[i].parentNode.getBoundingClientRect(); if (b.top < H * 1.2) { q = peine(tope((H * .98 - b.top) / (H * .8), 0, 1)); rapas[i].style.clipPath = q; } }
    for (i = 0; i < guias.length; i++) {
      b = guias[i].getBoundingClientRect(); if (b.top > H || b.bottom < 0) continue;
      q = (H - b.top) / (H * .55);
      guias[i]._d.forEach(function (d, j, L) { var e = suave(q * 1.7 - j / L.length * .7); if (K.tipo === 'barberia') { d.style.transformOrigin = '0 26px'; d.style.transform = 'scaleY(' + e + ')'; } else { d.style.transformBox = 'fill-box'; d.style.transformOrigin = K.tipo === 'estudio' ? '50% 50%' : '50% 100%'; d.style.transform = K.tipo === 'musica' || K.tipo === 'estudio' ? 'scaleY(' + e + ')' : 'scale(' + e + ')'; } });
    }
    var tot = (scrollY + H) / document.documentElement.scrollHeight;
    if (!m50 && tot > .5) { m50 = 1; evento('scroll_50'); }
    if (!m90 && tot > .9) { m90 = 1; evento('scroll_90'); }
  }
  function pide() { if (!pend) { pend = true; requestAnimationFrame(pinta); } }
  if (!lento) { addEventListener('scroll', pide, { passive: true }); addEventListener('resize', function () { H = innerHeight; pide(); }); pinta(); }

  if (lento) {
    var mv = $('#mover'); mv.hidden = false;
    mv.addEventListener('click', function () { try { localStorage.setItem('cdc-mov', '1'); } catch (e) {} location.href = location.pathname + '?movimiento=1'; });
  }

  /* cada título de idea crece hasta donde le quepa en su cara */
  function cabe() {
    $$('.cara').forEach(function (c) {
      var h = $('h3', c), p = $('p', c), W = c.offsetWidth, util = W * .85, t = W * .22, i;
      for (i = 0; i < 24; i++) { h.style.fontSize = t + 'px'; if (h.scrollWidth <= util + 1 && h.offsetHeight < c.offsetHeight * .36 && h.offsetHeight + p.offsetHeight < c.offsetHeight * .84) break; t *= .94; }
    });
    /* sin movimiento se ven las cuatro juntas: todas al tamaño de la más chica */
    if (document.documentElement.classList.contains('quieto')) {
      var h3 = $$('.cara h3'), m = Math.min.apply(0, h3.map(function (h) { return parseFloat(h.style.fontSize); }));
      h3.forEach(function (h) { h.style.fontSize = m + 'px'; });
    }
  }
  cabe(); addEventListener('resize', cabe); if (document.fonts && document.fonts.ready) document.fonts.ready.then(cabe);

  /* nombre ajustado al ancho */
  var escena = $('#escena'), nombre = $('#nombre');
  function ajusta() {
    var ancho = escena.clientWidth, alto = escena.clientHeight, largo = ancho > 820 && ancho > alto * 1.25;
    /* prueba todas las formas de partir el nombre y se queda con la que más llena la portada */
    var util = ancho * (largo ? .93 : .9), pal = K.nombre.toUpperCase().split(/\s+/), n = pal.length, mejor = null, W = {};
    var mide = function (t) { if (!W[t]) { var e = document.createElement('span'); e.style.cssText = 'position:absolute;visibility:hidden;font-size:100px;display:inline-block'; e.textContent = t; nombre.appendChild(e); W[t] = e.getBoundingClientRect().width || 1; } return W[t]; };
    var prueba = function (L) {
      var tam = L.map(function (t) { return 100 * util / mide(t); }), min = Math.min.apply(0, tam), suma = 0, area = 0;
      tam = tam.map(function (t) { return Math.min(t, min * 1.45); }); tam.forEach(function (t) { suma += t * .9; });
      var k = Math.min(1, alto * (/[ÁÉÍÓÚÑÜ]/.test(L[0]) ? .78 : .86) / suma); L.forEach(function (t, i) { area += Math.pow(tam[i] * k, 1.35) * t.length; }); 
      if (!mejor || area > mejor.area) mejor = { L: L, tam: tam, k: k, area: area };
    };
    nombre.innerHTML = '';
    if (K.lineas && (largo || !K.lineas_celular)) prueba(K.lineas); else if (K.lineas_celular && !largo) prueba(K.lineas_celular);
    else for (var m = 0; m < 1 << (n - 1); m++) { var L = [pal[0]]; for (var i = 1; i < n; i++) { if (m >> (i - 1) & 1) L.push(pal[i]); else L[L.length - 1] += ' ' + pal[i]; } if (L.length <= 4) prueba(L); }
    nombre.innerHTML = ''; nombre.style.paddingTop = /[ÁÉÍÓÚÑÜ]/.test(mejor.L[0]) ? '5svh' : '';
    var sp = mejor.L.map(function (t, i) { var e = document.createElement('span'); e.setAttribute('aria-hidden', 'true'); e.textContent = t; e.style.fontSize = mejor.tam[i] * mejor.k + 'px'; nombre.appendChild(e); return e; });
    return sp;
  }
  window.CDC = { ajusta: ajusta, lento: lento, escena: escena, nombre: nombre };

  function carga(u) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { if (!escena.classList.contains('lista')) ajusta(); });
  ajusta();
  var letra = document.fonts && document.fonts.load ? Promise.race([document.fonts.load('100px "' + K.fuente + '"', K.nombre), new Promise(function (r) { setTimeout(r, 3500); })]) : Promise.resolve();
  letra.then(function () {
    ajusta();
    if (lento) { addEventListener('resize', ajusta); return; }
    return new Promise(function (r) { requestAnimationFrame(function () { setTimeout(r, 60); }); })
      .then(function () { return K.tipo === 'estudio' ? 0 : carga('/3d/js/three.min.js'); })
      .then(function () { return K.tipo === 'barberia' || K.tipo === 'estudio' ? 0 : carga('motor.js?v=' + K.v); }).then(function () { return carga('escena.js?v=' + K.v); });
  }).catch(function () { document.documentElement.classList.remove('v3d'); addEventListener('resize', ajusta); });

  /* medición */
  addEventListener('error', function () { evento('error_js'); });
  if (location.hostname === 'studiobashi.com') addEventListener('load', function () { setTimeout(function () {
    (function (c, l, a, r, i, t, y) { c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); }; t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i; y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y); })(window, document, 'clarity', 'script', 'zk09zm4urf');
  }, 1500); });
})();
