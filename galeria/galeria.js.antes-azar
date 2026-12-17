/* Galeria de BASHI — scroll suave, tira horizontal y visor.
 *
 * Calidad: la primera version pintaba todo con las versiones -640 y se veian
 * pixeladas en pantallas grandes. Ahora cada <img> lleva srcset con la mini y
 * la grande, y el visor SIEMPRE carga la grande (la mini solo se ve borrosa
 * medio segundo mientras llega, como marcador de posicion).
 */
(function(){
  "use strict";
  var ev = function(n){ try{ if(window.clarity) clarity("event", n); }catch(e){} };
  var $  = function(s){ return document.querySelector(s); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var sesiones = [], catalogo = null, actual = null, idx = 0, lenis = null;
  var grande = function(u){ return u ? u.replace("-640.webp", ".webp") : u; };

  /* ---------- tarjetas ---------- */
  function tarjeta(s, enRejilla){
    var b = document.createElement("button");
    b.className = "card"; b.type = "button";
    b.setAttribute("aria-label", "Abrir la sesión " + s.titulo + ", " + s.n + " fotos");
    var img = document.createElement("img");
    var g = grande(s.portada);
    img.src = g;
    img.srcset = s.portada + " 640w, " + g + " " + (s.w || 1000) + "w";
    img.sizes = enRejilla ? "(max-width:640px) 45vw, 220px" : "(max-width:640px) 62vw, 42vh";
    img.width = s.w || 1000; img.height = s.h || 1500;
    img.loading = "lazy"; img.decoding = "async"; img.alt = s.titulo;
    var cap = document.createElement("figcaption");
    var t = document.createElement("span"); t.textContent = s.titulo;
    var n = document.createElement("em");   n.textContent = s.n;
    cap.appendChild(t); cap.appendChild(n);
    b.appendChild(img); b.appendChild(cap);
    b.addEventListener("click", function(){ abrir(s.slug); });
    return b;
  }

  function pintaRejilla(lista){
    var g = $("#rejilla"); g.innerHTML = "";
    $("#vacio").hidden = lista.length > 0;
    var frag = document.createDocumentFragment();
    lista.forEach(function(s){ frag.appendChild(tarjeta(s, true)); });
    g.appendChild(frag);
  }

  /* ---------- datos ---------- */
  fetch("/fotos/indice.json").then(function(r){ return r.json(); }).then(function(d){
    sesiones = d.sesiones || [];
    var tira = $("#tira-in"), frag = document.createDocumentFragment();
    sesiones.forEach(function(s){ frag.appendChild(tarjeta(s, false)); });
    tira.appendChild(frag);
    pintaRejilla(sesiones);
    var tot = sesiones.reduce(function(a,s){ return a + s.n; }, 0);
    var fmt = tot.toLocaleString("es-CO");
    $("#barra-n").textContent = fmt;
    $("#barra-s").textContent = sesiones.length;
    $("#conteo").innerHTML = sesiones.length + " sesiones<br>" + fmt + " fotos";
    $("#tira-n").textContent = sesiones.length + " sesiones · desliza";
    arranca();
  }).catch(function(){
    $("#vacio").hidden = false;
    $("#vacio").textContent = "No pude cargar el archivo. Recarga la página.";
    quitaCargador();
  });

  $("#buscar").addEventListener("input", function(){
    var q = this.value.trim().toLowerCase();
    pintaRejilla(q ? sesiones.filter(function(s){
      return s.titulo.toLowerCase().indexOf(q) >= 0 || s.slug.indexOf(q) >= 0;
    }) : sesiones);
    if(window.ScrollTrigger) ScrollTrigger.refresh();
  });

  /* ---------- cargador ---------- */
  function quitaCargador(){
    var l = $("#load"); if(!l) return;
    l.classList.add("fuera");
    setTimeout(function(){ l.remove(); if(lenis) lenis.start(); }, 700);
  }

  /* ---------- movimiento ---------- */
  function arranca(){
    var hero = $(".hero-img");
    var listo = hero.complete ? Promise.resolve() : new Promise(function(r){ hero.onload = hero.onerror = r; });
    var tope = new Promise(function(r){ setTimeout(r, 6000); });

    if(!reduce && window.gsap && window.ScrollTrigger){
      gsap.registerPlugin(ScrollTrigger);

      if(window.Lenis){
        lenis = new Lenis({ lerp: .09 });
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(function(t){ lenis.raf(t * 1000); });
        gsap.ticker.lagSmoothing(0);
        lenis.stop();
      }

      // El titulo entra letra por letra.
      var h1 = $("#titulo"), txt = h1.textContent; h1.textContent = "";
      var chars = txt.split("").map(function(c){
        var s = document.createElement("span"); s.className = "ch"; s.textContent = c; h1.appendChild(s); return s;
      });
      gsap.from(chars, { yPercent: 108, duration: 1.1, ease: "expo.out", stagger: .05, delay: .15 });

      // Hero con parallax al salir.
      gsap.to("#hero-wrap", {
        yPercent: 14, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true }
      });

      // La foto de foco crece de 38vmin a pantalla completa, con la seccion fija.
      gsap.fromTo("#foco-fig", { width: "38vmin" }, {
        width: "100vw", ease: "none",
        scrollTrigger: { trigger: "#foco", start: "top top", end: "+=130%", pin: true, scrub: 1, invalidateOnRefresh: true }
      });

      // La tira: el scroll vertical la mueve en horizontal.
      var tira = $("#tira-in");
      var dist = function(){ return Math.max(0, tira.scrollWidth - innerWidth + 40); };
      gsap.to(tira, {
        x: function(){ return -dist(); }, ease: "none",
        scrollTrigger: {
          trigger: "#tira", start: "top top",
          end: function(){ return "+=" + dist(); },
          pin: true, scrub: 1, invalidateOnRefresh: true
        }
      });
    } else if(reduce){
      // Sin movimiento: la tira se desliza con el dedo y ya.
      $("#tira").style.height = "auto";
      $("#tira-in").style.position = "static";
      $("#tira-in").style.overflowX = "auto";
      $("#tira").style.overflow = "auto";
    }

    Promise.race([listo, tope]).then(function(){
      var n = { v: 0 }, el = $("#load-n");
      if(reduce || !window.gsap){ quitaCargador(); return; }
      gsap.to(n, { v: 99, duration: .7, ease: "power2.out",
        onUpdate: function(){ el.textContent = String(Math.round(n.v)).padStart(2, "0"); },
        onComplete: quitaCargador });
    });

    // Enlaces internos con el scroll suave.
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener("click", function(e){
        var t = document.querySelector(a.getAttribute("href")); if(!t) return;
        e.preventDefault();
        if(lenis) lenis.scrollTo(t, { duration: 1.4 }); else t.scrollIntoView();
      });
    });
  }

  /* ---------- visor ---------- */
  function abrir(slug){
    ev("galeria_sesion");
    var seguir = function(){
      actual = (catalogo.sesiones || []).filter(function(s){ return s.slug === slug; })[0];
      if(!actual) return;
      idx = 0; muestra();
      $("#visor").classList.add("abierto");
      document.body.style.overflow = "hidden";
      if(lenis) lenis.stop();
    };
    if(catalogo) return seguir();
    fetch("/fotos/catalogo.json").then(function(r){ return r.json(); })
      .then(function(d){ catalogo = d; seguir(); }).catch(function(){});
  }

  function muestra(){
    if(!actual) return;
    var f = actual.fotos[idx], img = $("#v-img");
    if(f.w && f.h){ img.width = f.w; img.height = f.h; }
    img.alt = f.alt || actual.titulo;
    // La mini aparece borrosa mientras llega la grande, que es la que se queda.
    img.classList.add("cargando");
    img.src = f.mini || f.src;
    var full = new Image();
    full.onload = function(){ img.src = f.src; img.classList.remove("cargando"); };
    full.src = f.src;
    $("#v-titulo").textContent = actual.titulo;
    $("#v-pos").textContent = (idx + 1) + " / " + actual.fotos.length;
    var sig = actual.fotos[idx + 1];
    if(sig){ var p = new Image(); p.src = sig.src; }
  }
  function mover(d){
    if(!actual) return;
    idx = (idx + d + actual.fotos.length) % actual.fotos.length;
    muestra(); ev("galeria_foto");
  }
  function cerrar(){
    $("#visor").classList.remove("abierto");
    document.body.style.overflow = "";
    if(lenis) lenis.start();
  }

  $("#v-next").addEventListener("click", function(){ mover(1); });
  $("#v-prev").addEventListener("click", function(){ mover(-1); });
  $("#v-cerrar").addEventListener("click", cerrar);
  document.addEventListener("keydown", function(e){
    if(!$("#visor").classList.contains("abierto")) return;
    if(e.key === "Escape") cerrar();
    if(e.key === "ArrowRight") mover(1);
    if(e.key === "ArrowLeft") mover(-1);
  });
  var x0 = null;
  $("#visor").addEventListener("touchstart", function(e){ x0 = e.touches[0].clientX; }, {passive:true});
  $("#visor").addEventListener("touchend", function(e){
    if(x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if(Math.abs(dx) > 45) mover(dx < 0 ? 1 : -1);
    x0 = null;
  }, {passive:true});

  $("#cta-barra").addEventListener("click", function(){ ev("galeria_cotizar_barra"); });
  $("#cta-visor").addEventListener("click", function(){ ev("galeria_cotizar_visor"); });

  var m50 = false, m90 = false;
  addEventListener("scroll", function(){
    var h = document.documentElement;
    var p = (h.scrollTop + innerHeight) / h.scrollHeight * 100;
    if(!m50 && p >= 50){ m50 = true; ev("scroll_50"); }
    if(!m90 && p >= 90){ m90 = true; ev("scroll_90"); }
  }, {passive:true});
  ev("galeria_inicio");
})();
