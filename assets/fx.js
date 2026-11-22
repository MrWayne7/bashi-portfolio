/* BASHI · efectos compartidos (v36): previews animados de los videos, aparición al hacer scroll.
   Sin librerías. Respeta "reducir movimiento". */
(function(){
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = window.matchMedia && matchMedia('(hover: none)').matches;
  var RX = /i\.ytimg\.com\/vi\/([\w-]{6,})\//;

  /* ---- previews: las miniaturas recorren 3 fotogramas del video ---- */
  function img(el){ var i = el.querySelector && el.querySelector('img'); return i && RX.test(i.src) && !i.closest('.yt') ? i : null; }
  function play(el){
    var i = img(el); if (!i || el._pv) return;
    var id = i.src.match(RX)[1], orig = i.getAttribute('data-orig') || i.src, k = 0;
    i.setAttribute('data-orig', orig);
    var frames = [1, 2, 3].map(function(n){ return 'https://i.ytimg.com/vi/' + id + '/hq' + n + '.jpg'; });
    frames.forEach(function(u){ var p = new Image(); p.src = u; });
    el.classList.add('pv-on');
    el._pv = setInterval(function(){ i.src = frames[k++ % frames.length]; }, 520);
  }
  function stop(el){
    if (!el._pv) return; clearInterval(el._pv); el._pv = null; el.classList.remove('pv-on');
    var i = el.querySelector('img[data-orig]'); if (i) i.src = i.getAttribute('data-orig');
  }
  var SEL = '.card, .tile, .site, .webcard';
  if (!reduce){
    if (!touch){
      document.addEventListener('pointerover', function(e){ var c = e.target.closest && e.target.closest(SEL); if (c) play(c); });
      document.addEventListener('pointerout', function(e){ var c = e.target.closest && e.target.closest(SEL); if (c && !c.contains(e.relatedTarget)) stop(c); });
    } else if ('IntersectionObserver' in window){
      /* en celular solo se anima la tarjeta más cercana al centro de la pantalla */
      var vis = new Set(), t = null;
      var elegir = function(){
        var mid = innerHeight / 2, best = null, d = 1e9;
        vis.forEach(function(c){ var r = c.getBoundingClientRect(), x = Math.abs(r.top + r.height / 2 - mid); if (x < d){ d = x; best = c; } });
        document.querySelectorAll('.pv-on').forEach(function(c){ if (c !== best) stop(c); });
        if (best) play(best);
      };
      var io = new IntersectionObserver(function(es){ es.forEach(function(x){ if (x.intersectionRatio > 0.85) vis.add(x.target); else { vis.delete(x.target); stop(x.target); } }); elegir(); }, { threshold: [0, 0.85, 1] });
      addEventListener('scroll', function(){ clearTimeout(t); t = setTimeout(elegir, 120); }, { passive: true });
      var watch = function(){ document.querySelectorAll(SEL).forEach(function(c){ if (!c._pvw && img(c)){ c._pvw = 1; io.observe(c); } }); };
      watch(); new MutationObserver(watch).observe(document.body, { childList: true, subtree: true });
    }
  }

  /* ---- aparición suave al hacer scroll (solo en páginas internas) ---- */
  if (!reduce && document.querySelector('header.top') && 'IntersectionObserver' in window){
    var items = document.querySelectorAll('.sec h2, .tile, .site, .inc > div, .steps li, .tst, .faq details, .opt');
    var ro = new IntersectionObserver(function(es){ es.forEach(function(x){ if (x.isIntersecting){ x.target.classList.add('rv-in'); ro.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function(el, n){
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight) return;
      el.classList.add('rv'); el.style.transitionDelay = ((n % 4) * 60) + 'ms'; ro.observe(el);
    });
  }
})();
