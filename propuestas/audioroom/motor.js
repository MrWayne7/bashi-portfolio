/* Motor común de las portadas 3D. Cada tipo de negocio registra su escena con MOTOR(crear). */
window.MOTOR = function (crear) {
  'use strict';
  var C = window.CDC, T = window.THREE, K = window.PROP; if (!C || !T) return;
  var escena = C.escena, fin = document.getElementById('fin3d'), pista = document.getElementById('pista'), lienzo = document.createElement('canvas'), R;
  try { R = new T.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { addEventListener('resize', C.ajusta); return; }
  var movil = matchMedia('(max-width:820px)').matches || matchMedia('(pointer:coarse)').matches;
  R.setPixelRatio(Math.min(devicePixelRatio || 1, movil ? 1.6 : 1.75)); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.setClearColor(0, 0);
  var ALTO = 6, cam = new T.PerspectiveCamera(28, 1, .1, 80), S = new T.Scene(), F = new T.Scene();
  cam.position.z = ALTO / 2 / Math.tan(14 * Math.PI / 180);
  (function () { /* estudio para reflejos */
    var E = new T.Scene(), g = new T.BoxGeometry(1, 1, 1), caja = function (c, i, x, y, z, a, b) { var m = new T.Mesh(g, new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.scale.set(a, b, .1); m.lookAt(0, 0, 0); E.add(m); };
    var q = new T.Mesh(g, new T.MeshBasicMaterial({ color: K.tipo === 'mesa' ? 0x0d0b0a : 0x2b2826, side: T.BackSide })); q.scale.set(30, 30, 30); E.add(q);
    caja('#fff6e6', 9, -5, 8, 7, 9, 2.2); caja('#ffffff', 5, 9, 2, 5, 1.2, 9); caja('#ffe2b8', 3, -10, -2, 3, 1.500, 8); caja('#ffffff', 2.500, 0, -9, 6, 10, 1);
    var P = new T.PMREMGenerator(R), t = P.fromScene(E, .03).texture; S.environment = F.environment = t; P.dispose();
  })();
  [S, F].forEach(function (e) { var l = new T.DirectionalLight(0xfff4e4, 1.5); l.position.set(-4, 6, 8); e.add(l); });

  var M = { T: T, K: K, R: R, S: S, F: F, ALTO: ALTO, ANCHO: 10, MARG: 1.3, movil: movil, t: 0, raton: { x: 0, y: 0, dentro: false, vx: 0, vy: 0 }, ondas: [], tela: document.createElement('canvas') };
  M.color = function (c) { return new T.Color(c).convertSRGBToLinear(); };
  M.azar = (function (s) { return function () { s = s * 16807 % 2147483647; return s / 2147483647; }; })(7919);
  for (var i = 0; i < 8; i++) M.ondas.push(new T.Vector4(0, 0, -99, 0));
  var no = 0; M.onda = function (x, y, a) { M.ondas[no].set(x, y, M.t, a); no = (no + 1) % 8; };
  /* dibuja el nombre exactamente donde está el h1 */
  M.dibuja = function (fondo, tinta, extra) {
    var sp = C.ajusta(), b = escena.getBoundingClientRect(), k = Math.min(2, 2600 / (b.width * M.MARG)), w = b.width * M.MARG, h = b.height * M.MARG, x;
    M.tela.width = w * k; M.tela.height = h * k; x = M.tela.getContext('2d'); x.scale(k, k); x.fillStyle = fondo; x.fillRect(0, 0, w, h); if (extra) extra(x, w, h, b);
    x.fillStyle = tinta; x.textBaseline = 'alphabetic';
    sp.forEach(function (s) { var r = s.getBoundingClientRect(), fs = parseFloat(s.style.fontSize); x.font = fs + 'px "' + K.fuente + '"'; var m = x.measureText(s.textContent), as = m.fontBoundingBoxAscent || fs * .88, de = m.fontBoundingBoxDescent || fs * .3; x.fillText(s.textContent, r.left - b.left + w * (1 - 1 / M.MARG) / 2, r.top - b.top + (r.height - as - de) / 2 + as + h * (1 - 1 / M.MARG) / 2); });
    return M.tela;
  };
  /* texto a textura, para grabar el nombre en los objetos */
  M.letrero = function (t, w, h, col, tam) { var c = document.createElement('canvas'); c.width = w; c.height = h; var q = c.getContext('2d'); q.font = tam + 'px "' + K.fuente + '"'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = col; q.fillText(t, w / 2, h * .52, w * .96); var x = new T.CanvasTexture(c); x.encoding = T.sRGBEncoding; x.anisotropy = 8; return x; };
  M.GLSL_ONDAS = 'uniform vec4 uO[8];uniform float uT;float ondas(vec2 p){float h=0.;for(int i=0;i<8;i++){float e=uT-uO[i].z;if(e>0.&&e<3.){float d=distance(p,uO[i].xy);h+=uO[i].w*sin(d*5.-e*9.)*exp(-e*1.7)*exp(-pow((d-e*1.8)*1.1,2.));}}return h;}';

  var modo = 'silla', veS = true, veF = false, previo = 0, obj = crear(M);
  function tam() { var c = modo === 'silla' ? escena : fin, w = c.clientWidth, h = c.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (modo === 'silla') M.ANCHO = ALTO * w / h; }
  function arranca() { tam(); previo = innerWidth; M.t0 = M.t; obj.arma(); }
  function pon(m) { if (m === modo) return; modo = m; (m === 'silla' ? escena : fin).appendChild(lienzo); tam(); if (m === 'silla' && previo !== innerWidth) arranca(); }
  escena.insertBefore(lienzo, pista); arranca(); R.compile(S, cam); escena.classList.add('lista');
  setTimeout(function () { pista.hidden = false; }, 3000);

  var uso = false, ux = 0, uy = 0;
  function punto(e) { var b = escena.getBoundingClientRect(), r = M.raton, x = ((e.clientX - b.left) / b.width - .5) * M.ANCHO, y = (.5 - (e.clientY - b.top) / b.height) * ALTO; if (r.dentro) { r.vx = x - r.x; r.vy = y - r.y; } r.x = x; r.y = y; r.dentro = true; if (Math.hypot(x - ux, y - uy) > .5) { ux = x; uy = y; M.onda(x, y, 1); } if (!uso) { uso = true; setTimeout(function () { pista.classList.add('no'); }, 1800); try { clarity('event', 'uso_portada'); } catch (z) {} } }
  escena.addEventListener('pointermove', punto, { passive: true }); escena.addEventListener('pointerdown', punto, { passive: true });
  ['pointerleave', 'pointercancel'].forEach(function (n) { escena.addEventListener(n, function () { M.raton.dentro = false; }); }); escena.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') M.raton.dentro = false; });
  var gx = 0, gy = 0; addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { gx = e.clientX / innerWidth - .5; gy = e.clientY / innerHeight - .5; } }, { passive: true });
  var tid; addEventListener('resize', function () { clearTimeout(tid); tid = setTimeout(function () { if (innerWidth === previo) return; if (modo === 'silla') arranca(); else tam(); }, 180); });
  new IntersectionObserver(function (e) { veS = e[0].isIntersecting; if (veS) pon('silla'); }).observe(document.getElementById('silla'));
  new IntersectionObserver(function (e) { veF = e[0].isIntersecting; if (veF && !veS) pon('fin'); }, { rootMargin: '120px' }).observe(fin);
  var ult = performance.now();
  function cuadro(dt) {
    M.t += dt;
    if (modo === 'silla') { obj.paso(dt, M.t - M.t0); S.rotation.set((obj.rx || 0) + gy * .06, gx * .08, 0); R.render(S, cam); }
    else { var b = fin.getBoundingClientRect(), p = (innerHeight - b.top) / (innerHeight + b.height); obj.fin(p, Math.min(1, cam.aspect * 1.25), gx, gy); R.render(F, cam); }
  }
  (function vuelta(a) { requestAnimationFrame(vuelta); var dt = Math.min(.05, Math.max(0, ((a || ult) - ult) / 1000)); ult = a || ult; if (document.hidden || !(modo === 'silla' ? veS : veF)) return; cuadro(dt); })();
  C.estado = function () { var g = R.getContext(), a = performance.now(), p = new Uint8Array(4); for (var i = 0; i < 10; i++) cuadro(0); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, p); return { modo: modo, tri: R.info.render.triangles, ms: (performance.now() - a) / 10 }; };
};
