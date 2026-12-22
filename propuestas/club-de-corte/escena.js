/* El nombre tapado de pelo y la máquina dorada de su capa que lo descubre.
   El pelo es una sola malla instanciada; el corte se anota por hebra (aCut = segundo en que cayó). */
(function () {
  'use strict';
  var C = window.CDC, T = window.THREE, K = window.PROP; if (!C || !T) return;
  var escena = C.escena, fin = document.getElementById('fin3d'), pista = document.getElementById('pista');
  var lienzo = document.createElement('canvas'), R;
  try { R = new T.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { addEventListener('resize', C.ajusta); return; }
  var movil = matchMedia('(max-width:820px)').matches || matchMedia('(pointer:coarse)').matches;
  R.setPixelRatio(Math.min(devicePixelRatio || 1, movil ? 1.6 : 1.75));
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  R.setClearColor(0, 0);

  var ALTO = 6, FOV = 28, cam = new T.PerspectiveCamera(FOV, 1, .1, 60), S = new T.Scene();
  cam.position.z = ALTO / 2 / Math.tan(FOV * Math.PI / 360);
  var ANCHO = 10, reloj = 0, azar = (function (s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })(109);

  /* estudio para los reflejos del metal */
  (function () {
    var E = new T.Scene(), g = new T.BoxGeometry(1, 1, 1);
    var caja = function (c, i, x, y, z, a, b, d) { var m = new T.Mesh(g, new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.scale.set(a, b, d); m.lookAt(0, 0, 0); E.add(m); };
    var cuarto = new T.Mesh(g, new T.MeshBasicMaterial({ color: 0x4a3a32, side: T.BackSide })); cuarto.scale.set(30, 30, 30); E.add(cuarto);
    caja('#fff6e6', 9, -5, 8, 7, 9, 2.2, .1); caja('#ffffff', 5, 9, 2, 5, 1.2, 9, .1); caja('#ffd9a0', 3, -10, -2, 3, 1.500, 8, .1); caja('#ffffff', 2.5, 0, -9, 6, 10, 1, .1); caja('#ffffff', 1.500, 0, 0, 12, 3, 12, .1);
    var P = new T.PMREMGenerator(R); S.environment = P.fromScene(E, .03).texture; P.dispose();
  })();
  var luz = new T.DirectionalLight(0xfff1dc, 1.6); luz.position.set(-4, 6, 8); S.add(luz);

  /* ---------- máquina ---------- */
  var maq = new T.Group(), dentro = new T.Group(); maq.add(dentro);
  (function () {
    var oro = new T.MeshStandardMaterial({ color: 0xf0b036, metalness: 1, roughness: .3, envMapIntensity: 1.5 });
    var negro = new T.MeshStandardMaterial({ color: 0x120e0f, metalness: .4, roughness: .42 });
    var acero = new T.MeshStandardMaterial({ color: 0xd9d6d2, metalness: 1, roughness: .2 });
    var perfil = function (e) {
      var s = new T.Shape(); s.moveTo(-.02, .5 * e);
      s.bezierCurveTo(-.5, .52 * e, -.8, .37 * e, -1.35, .36 * e); s.bezierCurveTo(-1.9, .35 * e, -2.15, .43 * e, -2.5, .4 * e);
      s.bezierCurveTo(-2.86, .37 * e, -2.86, -.37 * e, -2.5, -.4 * e); s.bezierCurveTo(-2.15, -.43 * e, -1.9, -.35 * e, -1.35, -.36 * e);
      s.bezierCurveTo(-.8, -.37 * e, -.5, -.52 * e, -.02, -.5 * e); s.closePath(); return s;
    };
    var ext = function (s, d, b) { return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b * .8, bevelSegments: 7, curveSegments: 28 }); };
    var pon = function (g, m, x, y, z) { var o = new T.Mesh(g, m); o.position.set(x || 0, y || 0, z || 0); dentro.add(o); return o; };
    pon(ext(perfil(1), .16, .05), negro, 0, 0, 0);
    pon(ext(perfil(.86), .1, .2), oro, -.09, 0, .24);
    var cuello = new T.Shape(); cuello.moveTo(-.06, .5); cuello.lineTo(.14, .57); cuello.lineTo(.14, -.57); cuello.lineTo(-.06, -.5); cuello.closePath();
    pon(ext(cuello, .16, .03), negro, 0, 0, .02);
    var hoja = new T.Shape(); hoja.moveTo(.1, .58); hoja.lineTo(.36, .6); hoja.lineTo(.36, -.6); hoja.lineTo(.1, -.58); hoja.closePath();
    pon(ext(hoja, .05, .015), acero, 0, 0, .13);
    var nd = 27, dg = new T.BoxGeometry(.17, .024, .05), dientes = new T.InstancedMesh(dg, acero, nd), M = new T.Matrix4();
    for (var i = 0; i < nd; i++) { M.setPosition(.45, -.58 + 1.16 * i / (nd - 1), .15); dientes.setMatrixAt(i, M); } dentro.add(dientes);
    [-.36, .36].forEach(function (y) { var c = pon(new T.CylinderGeometry(.05, .05, .05, 20), oro, .22, y, .21); c.rotation.x = Math.PI / 2; });
    pon(new T.BoxGeometry(.3, .34, .04), negro, -.36, .1, .53);
    var pal = new T.Shape(); pal.moveTo(0, .04); pal.lineTo(-.7, .055); pal.absarc(-.74, 0, .06, Math.PI / 2, Math.PI * 1.5, false); pal.lineTo(0, -.04); pal.closePath();
    var pl = pon(ext(pal, .04, .02), oro, -.04, -.53, .16); pl.rotation.z = .3;
    var gc = document.createElement('canvas'); gc.width = 1024; gc.height = 160; var q = gc.getContext('2d');
    q.font = '104px "' + K.fuente + '"'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = '#2a1206'; q.fillText(K.negocio.toUpperCase(), 512, 84, 1000);
    var gt = new T.CanvasTexture(gc); gt.anisotropy = 8;
    pon(new T.PlaneGeometry(1.5, .234), new T.MeshBasicMaterial({ map: gt, transparent: true, toneMapped: false, depthWrite: false }), -1.6, 0, .548).rotation.z = Math.PI;
  })();
  S.add(maq);

  /* sombra suave de la máquina */
  var sc = document.createElement('canvas'); sc.width = 256; sc.height = 128; (function () { var x = sc.getContext('2d'); x.filter = 'blur(14px)'; x.fillStyle = '#000'; x.fillRect(34, 36, 188, 56); })();
  var sombra = new T.Mesh(new T.PlaneGeometry(4.6, 2.2), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sc), transparent: true, opacity: .6, depthWrite: false, depthTest: false, toneMapped: false })); sombra.renderOrder = 2; S.add(sombra);

  /* ---------- cuero cabelludo con el nombre ---------- */
  var MARG = 1.24, tela = document.createElement('canvas'), tx = new T.CanvasTexture(tela); tx.anisotropy = 4;
  var mc = document.createElement('canvas'), mx = mc.getContext('2d'), mt = new T.CanvasTexture(mc); mt.generateMipmaps = false; mt.minFilter = T.LinearFilter;
  /* debajo del pelo hay una capa oscura; la máscara marca por dónde ya pasó la cuchilla */
  var piso = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({
    uniforms: { a: { value: tx }, m: { value: mt }, g: { value: 0 } },
    vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform sampler2D a,m;uniform float g;varying vec2 u;void main(){vec3 c=texture2D(a,u).rgb;float k=smoothstep(.25,.75,texture2D(m,u).r);gl_FragColor=vec4(mix(c,vec3(.045,.028,.027),(1.-k)*g),1.);}'
  })); S.add(piso);
  var MP = 90; /* pixeles de máscara por unidad */
  function borra(cx, cy, ang, largo, ancho) { mx.save(); mx.translate(cx * MP + mc.width / 2, mc.height / 2 - cy * MP); mx.rotate(-ang); mx.fillStyle = '#fff'; mx.fillRect(-largo * MP, -ancho * MP, largo * 2 * MP, ancho * 2 * MP); mx.restore(); mt.needsUpdate = true; }
  var lineas = [];
  function dibuja() {
    var spans = C.ajusta(), b = escena.getBoundingClientRect(), k = Math.min(2, 2600 / (b.width * MARG)), w = b.width * MARG, h = b.height * MARG, x, i;
    tela.width = w * k; tela.height = h * k; x = tela.getContext('2d'); x.scale(k, k);
    x.fillStyle = K.col.fondo; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(12,5,6,.34)'; x.lineWidth = 1; x.beginPath();
    for (i = 0; i < w * h / 34; i++) { var px = azar() * w, py = azar() * h; x.moveTo(px, py); x.lineTo(px + 1.7, py + 2.4); } x.stroke();
    x.fillStyle = K.col.acento; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; lineas = [];
    var ox = b.width * (MARG - 1) / 2, oy = b.height * (MARG - 1) / 2;
    spans.forEach(function (s) {
      var r = s.getBoundingClientRect(), fs = parseFloat(s.style.fontSize); x.font = fs + 'px "' + K.fuente + '"';
      var m = x.measureText(s.textContent), as = m.fontBoundingBoxAscent || fs * .88, de = m.fontBoundingBoxDescent || fs * .3;
      var base = r.top - b.top + (r.height - as - de) / 2 + as; x.fillText(s.textContent, r.left - b.left + ox, base + oy);
      var mitad = base - (m.actualBoundingBoxAscent || fs * .8) / 2;
      lineas.push({ y: (.5 - mitad / b.height) * ALTO, h: (m.actualBoundingBoxAscent || fs * .8) / b.height * ALTO });
    });
    tx.needsUpdate = true; mc.width = ANCHO * MARG * MP; mc.height = ALTO * MARG * MP; mx.fillStyle = '#000'; mx.fillRect(0, 0, mc.width, mc.height); mt.needsUpdate = true; piso.scale.set(ANCHO * MARG, ALTO * MARG, 1);
  }

  /* ---------- pelo ---------- */
  var pelo, N, raiz, corte, celdas, nx, ny, CEL = .22, x0, y0, U = { uT: { value: 0 }, uG: { value: 0 }, uM: { value: new T.Vector3(99, 99, 0) } };
  var mat = new T.ShaderMaterial({
    uniforms: U, side: T.DoubleSide,
    vertexShader: [
      'attribute vec4 aR;attribute vec4 aV;attribute float aCut;uniform float uT,uG;uniform vec3 uM;varying vec3 vT;varying float vt,vc;varying vec3 vP;',
      'void main(){float t=position.y;float edad=max(uT-aCut,0.);float vivo=smoothstep(0.,1.,uG*1.6-aV.w*.6);',
      'float a=aR.z+sin(uT*1.1+aR.x*1.4+aR.y*2.)*.07*t+aV.x*t*.4;float L=aR.w*vivo;',
      'vec2 d=vec2(cos(a),sin(a)),n=vec2(-d.y,d.x);float al=.3+.4*aV.y;',
      'vec2 lejos=aR.xy-uM.xy;float cerca=uM.z*exp(-dot(lejos,lejos)*1.4);',
      'vec3 p=vec3(d*L*(t-.2*t*t),L*al*sin(t*2.3)*.55);p.xy+=normalize(lejos+.001)*cerca*.3*t;p.z*=1.-cerca*.5;',
      'vec3 tg=normalize(vec3(d*(1.-.4*t),al*cos(t*2.3)*1.2));',
      'float g=.0088*(1.-t*t*.88)*(1.+aV.z*.5)*(edad>0.?1.25:1.);p.xy+=n*position.x*g;',
      'if(edad>0.){float s=(aV.w-.5)*13.*min(edad,1.6),c0=cos(s),s0=sin(s);vec3 m=vec3(d*L*.4,L*.2);p-=m;p.xy=mat2(c0,s0,-s0,c0)*p.xy;p*=1.-smoothstep(.55,1.15,edad);p+=m;',
      'p.xy+=vec2(aV.x*1.5,1.1+aV.y*1.3)*edad*.8;p.y-=3.6*edad*edad;p.z+=aV.z*.35*edad;if(edad>1.14)p=vec3(0.,0.,-90.);}',
      'p.xy+=aR.xy;vT=tg;vt=t;vc=aV.z;vec4 w=modelViewMatrix*vec4(p,1.);vP=p;gl_Position=projectionMatrix*w;}'].join('\n'),
    fragmentShader: [
      'varying vec3 vT;varying float vt,vc;varying vec3 vP;',
      'void main(){vec3 T=normalize(vT),L=normalize(vec3(-.45,.75,.8)),V=vec3(0.,0.,1.),H=normalize(L+V);',
      'float tl=dot(T,L),th=dot(T,H);float dif=sqrt(max(0.,1.-tl*tl));float s1=pow(sqrt(max(0.,1.-th*th)),46.),h2=th+.24;float s2=pow(sqrt(max(0.,1.-h2*h2)),16.);',
      'vec3 b=mix(vec3(.008,.005,.005),vec3(.058,.029,.021),vc*vc);vec3 c=b*(.25+dif*.95)*(.35+.9*vt);float br=.45+.55*sin(vP.x*1.3-vP.y*2.1+vc*1.2);c+=vec3(.80,.60,.44)*s1*.34*br*br*(.2+vt)*(.35+vc);c+=vec3(.36,.13,.08)*s2*.12*vt;',
      'gl_FragColor=vec4(pow(c,vec3(.62)),1.);}'].join('\n')
  });
  function siembra() {
    if (pelo) { S.remove(pelo); pelo.geometry.dispose(); }
    var W = ANCHO * 1.16, A = ALTO * 1.16; N = Math.round(Math.min(W * A * (movil ? 620 : 640), movil ? 13000 : 42000));
    var g = new T.InstancedBufferGeometry(), seg = 5, v = [], ix = [], i, j; g.instanceCount = N;
    for (i = 0; i <= seg; i++) { v.push(-1, i / seg, 0, 1, i / seg, 0); if (i < seg) { j = i * 2; ix.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); } }
    g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix);
    raiz = new Float32Array(N * 4); var va = new Float32Array(N * 4); corte = new Float32Array(N).fill(1e6);
    x0 = -W / 2; y0 = -A / 2; nx = Math.ceil(W / CEL); ny = Math.ceil(A / CEL); celdas = []; for (i = 0; i < nx * ny; i++) celdas.push([]);
    for (i = 0; i < N; i++) {
      var x = x0 + azar() * W, y = y0 + azar() * A, rx = x + 1.4, ry = y - 1.1;
      var remolino = Math.atan2(ry, rx) + 1.9, onda = Math.sin(x * .9 + y * .5) * .5 + Math.sin(y * 1.7 - x * .4) * .3;
      raiz.set([x, y, -.9 + onda + Math.sin(remolino) * .45 + (azar() - .5) * .26, (.55 + azar() * .6) * (movil ? .82 : 1)], i * 4);
      va.set([azar() * 2 - 1, azar(), azar(), azar()], i * 4);
      celdas[Math.min(ny - 1, (y - y0) / CEL | 0) * nx + Math.min(nx - 1, (x - x0) / CEL | 0)].push(i);
    }
    g.setAttribute('aR', new T.InstancedBufferAttribute(raiz, 4)); g.setAttribute('aV', new T.InstancedBufferAttribute(va, 4));
    var ac = new T.InstancedBufferAttribute(corte, 1); ac.setUsage(T.DynamicDrawUsage); g.setAttribute('aCut', ac);
    pelo = new T.Mesh(g, mat); pelo.frustumCulled = false; S.add(pelo);
  }
  function rapa(cx, cy, ang, largo, ancho) {
    borra(cx, cy, ang, largo, ancho); var r = Math.max(largo, ancho), c = Math.cos(ang), s = Math.sin(ang), hubo = 0;
    var a = Math.max(0, (cx - r - x0) / CEL | 0), b = Math.min(nx - 1, (cx + r - x0) / CEL | 0), d = Math.max(0, (cy - r - y0) / CEL | 0), e = Math.min(ny - 1, (cy + r - y0) / CEL | 0);
    for (var j = d; j <= e; j++) for (var i = a; i <= b; i++) {
      var L = celdas[j * nx + i]; for (var k = L.length - 1; k >= 0; k--) {
        var n = L[k], x = raiz[n * 4] - cx, y = raiz[n * 4 + 1] - cy;
        if (Math.abs(x * c + y * s) < largo && Math.abs(-x * s + y * c) < ancho) { corte[n] = reloj; L[k] = L[L.length - 1]; L.pop(); hubo++; }
      }
    }
    if (hubo) pelo.geometry.attributes.aCut.needsUpdate = true; return hubo;
  }
  function barre(yMundo) {
    var py = mc.height / 2 - yMundo * MP; mx.fillStyle = '#fff'; mx.fillRect(0, py, mc.width, mc.height); mt.needsUpdate = true;
    var tope = Math.min(ny - 1, Math.floor((yMundo - y0) / CEL)), h = 0;
    for (var j = 0; j <= tope; j++) for (var i = 0; i < nx; i++) { var L = celdas[j * nx + i]; while (L.length) { corte[L.pop()] = reloj + azar() * .12; h = 1; } }
    if (h) pelo.geometry.attributes.aCut.needsUpdate = true;
  }

  /* ---------- guion ---------- */
  var ruta = null, est = { x: -20, y: 0, a: 0, e: 1 }, meta = { x: 0, y: 0 }, mano = false, tInicio = 0, fase = 'crece', movio = false, ang = 0, modo = 'silla';
  function arma() {
    ruta = []; var t = 0, dir = 1;
    lineas.forEach(function (l) {
      var e = l.h * 1.16 / 1.16, m = ANCHO / 2 + e * 3; ruta.push({ t0: t, t1: t + 1.75, y: l.y, e: e, de: -m * dir, a: m * dir, dir: dir }); t += 1.5; dir = -dir;
    }); ruta.fin = t + .2;
  }
  function descanso() { var f = ruta[ruta.length - 1], e = movil ? .62 : .8; return { x: ANCHO / 2 - (movil ? .9 : 1.5) * e, y: movil ? -ALTO * .30 : -ALTO * .27, a: Math.PI - .35, e: e, dir: f.dir }; }
  function giraHacia(a, k) { var d = Math.atan2(Math.sin(a - est.a), Math.cos(a - est.a)); est.a += d * k; }

  function ajustaTam() {
    var c = modo === 'silla' ? escena : fin, w = c.clientWidth, h = c.clientHeight; if (!w || !h) return;
    R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (modo === 'silla') ANCHO = ALTO * w / h;
  }
  var anchoPrevio = 0;
  function arranca() {
    ajustaTam(); dibuja(); siembra(); arma(); anchoPrevio = innerWidth;
    tInicio = reloj; fase = 'crece'; piso.material.uniforms.g.value = U.uG.value = 0;
  }
  function pon(m) {
    if (m === modo) return; modo = m; (m === 'silla' ? escena : fin).appendChild(lienzo);
    var s = m === 'silla'; piso.visible = sombra.visible = s; pelo.visible = s; ajustaTam();
  }

  escena.insertBefore(lienzo, pista); arranca();
  escena.classList.add('lista');

  /* la mano: el mouse o el dedo toman la máquina */
  function punto(ev) {
    if (fase !== 'libre') return; var b = escena.getBoundingClientRect();
    var x = ((ev.clientX - b.left) / b.width - .5) * ANCHO, y = (.5 - (ev.clientY - b.top) / b.height) * ALTO;
    if (!mano && ev.pointerType !== 'mouse') { est.x = x + .8; est.y = y; }
    meta.x = x; meta.y = y; mano = true; if (!movio) { movio = true; setTimeout(function () { pista.classList.add('no'); }, 1400); try { window.clarity && clarity('event', 'uso_maquina'); } catch (e) {} }
  }
  escena.addEventListener('pointermove', punto, { passive: true }); escena.addEventListener('pointerdown', punto, { passive: true });
  escena.addEventListener('pointerleave', function () { mano = false; });
  escena.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') mano = false; });
  escena.addEventListener('pointercancel', function () { mano = false; });
  var ratX = 0, ratY = 0; addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { ratX = e.clientX / innerWidth - .5; ratY = e.clientY / innerHeight - .5; } }, { passive: true });

  var tid; addEventListener('resize', function () {
    clearTimeout(tid); tid = setTimeout(function () {
      if (innerWidth === anchoPrevio) return; /* la barra del navegador en el celular no reinicia nada */
      if (modo === 'silla') { arranca(); } else { ajustaTam(); anchoPrevio = 0; }
    }, 180);
  });

  var veSilla = true, veFin = false, intro = document.querySelector('.intro'), barrido = -99;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { veSilla = e[0].isIntersecting; if (veSilla) pon('silla'); }).observe(document.getElementById('silla'));
    new IntersectionObserver(function (e) { veFin = e[0].isIntersecting; if (veFin && !veSilla) pon('fin'); }, { rootMargin: '120px' }).observe(fin);
  }

  function pasoSilla(dt) {
    var t = reloj - tInicio, i, r;
    if (fase === 'crece') { piso.material.uniforms.g.value = U.uG.value = Math.min(1, t / 1.1); est.x = -99; if (t > 1.2) { fase = 'pasa'; tInicio = reloj; } }
    else if (fase === 'pasa') {
      for (i = 0; i < ruta.length; i++) { r = ruta[i]; if (t >= r.t0 && t < r.t1 && (i === ruta.length - 1 || t < ruta[i + 1].t0 + .05)) {
        var p = (t - r.t0) / (r.t1 - r.t0), q = p < .5 ? .5 - Math.pow(1 - 2 * p, 1.25) * .5 : .5 + Math.pow(2 * p - 1, 1.25) * .5, antes = est.x, x = r.de + (r.a - r.de) * q;
        est.y = r.y; est.e = r.e; est.a = r.dir > 0 ? 0 : Math.PI; if (Math.abs(antes) > 90 || (antes - r.de) * r.dir > (x - r.de) * r.dir) antes = r.de;
        var paso = .16 * r.e, n = Math.ceil(Math.abs(x - antes) / paso); for (var k = 1; k <= n; k++) rapa(antes + (x - antes) * k / n + .4 * r.e * r.dir, r.y, 0, .2 * r.e, .68 * r.e);
        est.x = x; break;
      } }
      if (t > ruta.fin) { fase = 'libre'; pista.hidden = false; var d = descanso(); est.x = d.x + 5; est.y = d.y; est.a = d.a; est.e = d.e; }
    } else {
      var d2 = descanso(), ob = mano ? { x: meta.x, y: meta.y } : d2, k1 = 1 - Math.exp(-dt * (mano ? 9 : 3)), ax = est.x, ay = est.y;
      est.x += (ob.x - est.x) * k1; est.y += (ob.y - est.y) * k1; est.e += ((mano ? (movil ? .62 : .72) : d2.e) - est.e) * (1 - Math.exp(-dt * 5));
      var vx = est.x - ax, vy = est.y - ay, v = Math.hypot(vx, vy);
      if (mano) { if (v > .012) giraHacia(Math.atan2(vy, vx), 1 - Math.exp(-dt * 8)); var m = Math.max(1, Math.ceil(v / .1)); for (i = 1; i <= m; i++) rapa(ax + vx * i / m, ay + vy * i / m, est.a, .2 * est.e, .6 * est.e); }
      else giraHacia(d2.a, 1 - Math.exp(-dt * 3));
    }
    /* el bloque que sube también rapa lo que toca */
    var b = escena.getBoundingClientRect(), borde = intro.getBoundingClientRect().top - 30; var yb = (.5 - (borde - b.top) / b.height) * ALTO + .12;
    if (fase === 'libre' && scrollY > 8 && yb > barrido) { barrido = yb; barre(yb); }
    var enLibre = fase === 'libre' && mano, zumba = Math.sin(reloj * 190) * .006, off = enLibre ? .42 : 0;
    maq.position.set(est.x - Math.cos(est.a) * off * est.e, est.y - Math.sin(est.a) * off * est.e + zumba, .34); maq.rotation.set(0, 0, est.a); maq.scale.setScalar(est.e);
    dentro.rotation.set(fase === 'libre' && !mano ? Math.sin(reloj * .9) * .1 - .2 : 0, .07, 0);
    sombra.position.set(maq.position.x - Math.cos(est.a) * 1.2 * est.e + .14, maq.position.y - Math.sin(est.a) * 1.2 * est.e - .3 * est.e, .02); sombra.rotation.z = est.a; sombra.scale.setScalar(est.e);
    U.uM.value.set(maq.position.x, maq.position.y, fase === 'crece' ? 0 : .5);
    var f = movil ? 0 : 1; S.rotation.set(ratY * .07 * f, ratX * .09 * f, 0);
  }
  function pasoFin() {
    var b = fin.getBoundingClientRect(), p = (innerHeight - b.top) / (innerHeight + b.height), an = cam.aspect;
    S.rotation.set(0, 0, 0); maq.position.set(0, 0, 0);
    maq.scale.setScalar(Math.min(1.46, an * 1.9)); maq.rotation.set(-.35 + ratY * .5, (p - .5) * 3.4 + Math.sin(reloj * .5) * .32 + ratX * .9, 0);
    dentro.rotation.set(0, 0, 0); if (!dentro._c) { dentro._c = 1; }
    dentro.rotation.z = Math.PI * .63; var c = 1.15; dentro.position.set(Math.cos(Math.PI * .63) * c, Math.sin(Math.PI * .63) * c, -.2);
  }

  var ult = performance.now();
  (function vuelta(ahora) {
    requestAnimationFrame(vuelta); var dt = Math.min(.05, Math.max(0, ((ahora || ult) - ult) / 1000)); ult = ahora || ult;
    if (document.hidden) return;
    if (modo === 'silla' ? !veSilla : !veFin) return;
    reloj += dt; U.uT.value = reloj;
    if (modo === 'silla') { dentro.position.set(0, 0, 0); pasoSilla(dt); } else pasoFin();
    R.render(S, cam);
  })();
  window.CDC.estado = function () { return { fase: fase, modo: modo, N: N, tri: R.info.render.triangles, ms: (function () { var g = R.getContext(), a = performance.now(), p = new Uint8Array(4); for (var i = 0; i < 10; i++) R.render(S, cam); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, p); return (performance.now() - a) / 10; })() }; };
})();
