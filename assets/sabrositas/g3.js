/* Galería de Sabrositas: pestañas y visor. Los videos solo cargan al abrirlos. */
(function(){
  'use strict';
  var box = document.getElementById('sg'); if (!box) return;
  var en = document.documentElement.lang === 'en', TOPE = 24;
  var ps = [].slice.call(box.querySelectorAll('.sg-p')), tabs = box.querySelector('.sg-tabs');
  var hero = document.querySelector('.sg-hero .yt');
  box.classList.add('sg-js');

  /* ---- pestañas ---- */
  ps.forEach(function(p, n){
    var it = [].slice.call(p.querySelectorAll('.sg-i')), b = document.createElement('button');
    b.type = 'button'; b.id = 't-' + p.id; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', p.id);
    b.innerHTML = p.querySelector('h3').textContent + '<i>' + it.length + '</i>';
    b.onclick = function(){ ver(n); arriba(); history.replaceState(history.state, '', '#' + p.id); };
    tabs.appendChild(b); p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', b.id);
    if (it.length > TOPE + 6){
      it.slice(TOPE).forEach(function(a){ a.hidden = true; });
      var m = document.createElement('button'); m.type = 'button'; m.className = 'btn ghost sg-more';
      m.textContent = (en ? 'Show all ' : 'Ver las ') + it.length;
      m.onclick = function(){ it.slice(TOPE).forEach(function(a, k){ a.hidden = false; entra(a, k); }); m.remove(); it[TOPE].focus({ preventScroll: true }); };
      p.appendChild(m);
    }
  });
  tabs.setAttribute('role', 'tablist'); tabs.hidden = false;
  tabs.addEventListener('keydown', function(e){
    var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
    var k = [].indexOf.call(tabs.children, document.activeElement); if (k < 0) return;
    k = (k + d + ps.length) % ps.length; tabs.children[k].focus(); tabs.children[k].click();
  });
  /* las pestañas quedan fijas bajo el menú; al cambiar, la sección empieza desde arriba */
  var top = document.querySelector('header.top');
  function fija(){ tabs.style.top = (top.offsetHeight - 1) + 'px'; }
  function arriba(){
    var y = box.querySelector('.sg-p:not([hidden])').getBoundingClientRect().top - top.offsetHeight - tabs.offsetHeight - 16;
    if (y < 0) scrollBy({ top: y, behavior: 'instant' });
  }
  fija(); addEventListener('resize', fija);
  function entra(a, k){ a.classList.add('sg-in'); a.style.animationDelay = Math.min(k, 12) * 35 + 'ms'; }
  function ver(n, quieto){
    ps.forEach(function(p, k){
      p.hidden = k !== n; var b = tabs.children[k];
      b.setAttribute('aria-selected', k === n); b.tabIndex = k === n ? 0 : -1;
      if (k === n) tabs.scrollLeft = b.offsetLeft - tabs.offsetLeft - 24;
      if (k === n && !quieto) [].forEach.call(p.querySelectorAll('.sg-i:not([hidden])'), function(a, j){ a.classList.remove('sg-in'); void a.offsetWidth; entra(a, j); });
    });
  }
  var ini = ps.findIndex(function(p){ return '#' + p.id === location.hash; });
  ver(ini < 0 ? 0 : ini, true);

  /* ---- video destacado ---- */
  if (hero) hero.onclick = function(){
    var v = document.createElement('video'); v.src = hero.dataset.v; v.controls = v.playsInline = v.loop = true;
    v.setAttribute('aria-label', hero.getAttribute('aria-label')); hero.replaceWith(v); v.focus(); v.play().catch(function(){});
  };

  /* ---- visor ---- */
  if (!window.HTMLDialogElement) return;
  var d = document.createElement('dialog'), L = [], i = 0, foco, volver;
  function ic(p){ return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>'; }
  d.className = 'sg-v';
  d.innerHTML = '<div class="sg-b"><b lang="es" aria-live="polite"></b><i></i><button type="button" class="x" aria-label="' + (en ? 'Close' : 'Cerrar') + '">' + ic('M5 5l14 14M19 5L5 19') +
    '</button></div><div class="sg-s"><button type="button" class="pv" aria-label="' + (en ? 'Previous' : 'Anterior') + '">' + ic('M15 4l-8 8 8 8') +
    '</button><button type="button" class="nx" aria-label="' + (en ? 'Next' : 'Siguiente') + '">' + ic('M9 4l8 8-8 8') + '</button></div>';
  document.body.appendChild(d);
  var tit = d.querySelector('b'), num = d.querySelector('i'), s = d.querySelector('.sg-s');
  function limpia(){ [].forEach.call(s.querySelectorAll('img,video'), function(m){ if (m.pause){ m.pause(); m.removeAttribute('src'); m.load(); } m.remove(); }); }
  function pon(dir){
    limpia();
    var a = L[i], v = a.dataset.v, t = a.querySelector('img').alt, m = document.createElement(v ? 'video' : 'img');
    if (v){ m.controls = m.playsInline = m.loop = true; m.poster = v; m.setAttribute('aria-label', t); m.src = a.href; } else { m.alt = t; m.src = a.href; m.draggable = false; }
    if (dir) m.className = dir > 0 ? 'de' : 'iz';
    s.appendChild(m); if (v) m.play().catch(function(){});
    tit.textContent = t; num.textContent = (i + 1) + ' / ' + L.length;
    [1, -1].forEach(function(k){ var o = L[(i + k + L.length) % L.length]; new Image().src = o.dataset.v || o.href; });
  }
  function ir(k){ i = (i + k + L.length) % L.length; pon(k); }
  box.addEventListener('click', function(e){
    var a = e.target.closest('.sg-i'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); foco = a; L = [].slice.call(a.closest('.sg-p').querySelectorAll('.sg-i')); i = L.indexOf(a);
    var hv = document.querySelector('.sg-hero video'); if (hv) hv.pause();
    history.scrollRestoration = 'manual'; history.pushState({ sg: 1 }, ''); document.documentElement.style.overflow = 'hidden'; d.showModal(); pon(0);
  });
  d.querySelector('.x').onclick = function(){ d.close(); };
  d.querySelector('.pv').onclick = function(){ ir(-1); };
  d.querySelector('.nx').onclick = function(){ ir(1); };
  d.addEventListener('close', function(){
    limpia(); document.documentElement.style.overflow = '';
    var a = L[i] && !L[i].hidden ? L[i] : foco; if (a) a.focus({ preventScroll: false });
    var y = scrollY; volver = function(){ scrollTo({ top: y, behavior: 'instant' }); };
    if (history.state && history.state.sg) history.back();
  });
  addEventListener('popstate', function(){
    if (d.open) d.close();
    /* al cerrar, quedarse en la pieza y no saltar al inicio de la sección */
    setTimeout(function(){ if (volver) volver(); volver = null; history.scrollRestoration = 'auto'; }, 0);
  });
  d.addEventListener('keydown', function(e){
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft'){ e.preventDefault(); ir(e.key === 'ArrowRight' ? 1 : -1); }
  }, true);
  /* deslizar con el dedo; la franja de abajo queda libre para la barra del video */
  var x0 = null, y0;
  s.addEventListener('touchstart', function(e){
    var t = e.touches[0], r = s.getBoundingClientRect();
    x0 = e.touches.length > 1 || (L[i].dataset.v && t.clientY > r.bottom - 90) ? null : t.clientX; y0 = t.clientY;
  }, { passive: true });
  s.addEventListener('touchend', function(e){
    if (x0 === null || (window.visualViewport && visualViewport.scale > 1.05)) return;
    var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) ir(dx < 0 ? 1 : -1);
    else if (dy > 90 && dy > Math.abs(dx)) d.close();
  }, { passive: true });
})();
