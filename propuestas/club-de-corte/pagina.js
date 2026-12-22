(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var lento = document.documentElement.classList.contains('quieto');
  var RUTA = '/propuestas/club-de-corte';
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

  /* guías de la máquina: un diente grueso por reel, uno delgado por foto */
  $$('.guia').forEach(function (s) {
    var r = +s.dataset.r, f = +s.dataset.f, A = 600, alto = f ? 330 : 120, h = '', i, x;
    s.setAttribute('viewBox', '0 0 ' + A + ' ' + alto);
    h += '<path d="M0 0H' + A + 'V34H0z" fill="currentColor"/>';
    if (f) {
      var g = f / r, paso = (A - 5) / (r + f - 1);
      for (i = 0; i < r + f; i++) {
        x = i * paso; var esReel = i % (g + 1) === 0;
        h += '<rect class="d" x="' + x + '" y="30" width="' + (esReel ? 17 : 5) + '" height="' + (esReel ? alto - 30 : alto * .52) + '" rx="' + (esReel ? 8 : 2.500) + '" fill="currentColor"/>';
      }
    } else {
      var p = (A - 17) / (r - 1);
      for (i = 0; i < r; i++) h += '<rect class="d" x="' + (i * p) + '" y="30" width="17" height="' + (alto - 30) + '" rx="8" fill="currentColor"/>';
    }
    s.innerHTML = h;
    s._d = $$('.d', s);
  });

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
      poste.style.transform = 'translateY(' + ((-r.top * .22) % 117) + 'px)';
    }
    for (i = 0; i < tajos.length; i++) { b = tajos[i].getBoundingClientRect(); if (b.top < H + 100 && b.bottom > -100) tajos[i].style.setProperty('--k', 1 - suave((H - b.top) / (H * .48))); }
    for (i = 0; i < rapas.length; i++) { b = rapas[i].parentNode.getBoundingClientRect(); if (b.top < H * 1.2) { q = peine(tope((H * .98 - b.top) / (H * .8), 0, 1)); rapas[i].style.clipPath = q; } }
    for (i = 0; i < guias.length; i++) {
      b = guias[i].getBoundingClientRect(); if (b.top > H || b.bottom < 0) continue;
      q = (H - b.top) / (H * .55);
      guias[i]._d.forEach(function (d, j, L) { d.style.transformOrigin = '0 30px'; d.style.transform = 'scaleY(' + suave(q * 1.7 - j / L.length * .7) + ')'; });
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

  /* nombre ajustado al ancho */
  var escena = $('#escena'), nombre = $('#nombre');
  function ajusta() {
    var ancho = escena.clientWidth, alto = escena.clientHeight, largo = ancho > 820 && ancho > alto * 1.25;
    var lineas = largo ? ['CLUB DE', 'CORTE'] : ['CLUB', 'DE', 'CORTE'];
    nombre.innerHTML = lineas.map(function (l) { return '<span aria-hidden="true">' + l + '</span>'; }).join('');
    var util = ancho * (largo ? .93 : .9), sp = $$('span', nombre), tam = [], suma = 0;
    sp.forEach(function (s) { s.style.fontSize = '100px'; });
    sp.forEach(function (s, i) { tam[i] = 100 * util / s.getBoundingClientRect().width; });
    if (!largo) tam[1] = tam[2];
    tam.forEach(function (t) { suma += t * .9; });
    var k = Math.min(1, alto * .86 / suma);
    sp.forEach(function (s, i) { s.style.fontSize = tam[i] * k + 'px'; });
    return sp;
  }
  window.CDC = { ajusta: ajusta, lento: lento, escena: escena, nombre: nombre };

  function carga(u) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { if (!escena.classList.contains('lista')) ajusta(); });
  ajusta();
  var letra = document.fonts && document.fonts.load ? Promise.race([document.fonts.load('100px "Dela Gothic One"', 'CLUB DE CORTE'), new Promise(function (r) { setTimeout(r, 3500); })]) : Promise.resolve();
  letra.then(function () {
    ajusta();
    if (lento) { addEventListener('resize', ajusta); return; }
    return new Promise(function (r) { requestAnimationFrame(function () { setTimeout(r, 60); }); })
      .then(function () { return carga('/3d/js/three.min.js'); })
      .then(function () { return carga('escena.js?v=1'); });
  }).catch(function () { addEventListener('resize', ajusta); });

  /* medición */
  addEventListener('error', function () { evento('error_js'); });
  if (location.hostname === 'studiobashi.com') addEventListener('load', function () { setTimeout(function () {
    (function (c, l, a, r, i, t, y) { c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); }; t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i; y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y); })(window, document, 'clarity', 'script', 'zk09zm4urf');
  }, 1500); });
})();
