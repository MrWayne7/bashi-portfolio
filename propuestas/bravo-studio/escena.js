/* Estudios con sets: cada foto se vuelve un cuarto con fondo, piso y paredes, y una onda de sonido pasa de uno a otro. Sin librerías. */
(function () {
  'use strict';
  var K = window.PROP, L = K.sets, doc = document.documentElement, escena = document.getElementById('escena'), pista = document.getElementById('pista'), viaje = document.getElementById('viaje'), tramo = document.getElementById('tramo'), via = document.getElementById('viaje3d'), fin = document.getElementById('fin3d'), subs = [].slice.call(document.querySelectorAll('.sets li'));
  var lz = document.createElement('canvas'), g = lz.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!g) { doc.classList.remove('v3d'); return; }
  var movil = matchMedia('(max-width:820px)').matches || matchMedia('(pointer:coarse)').matches, DPR = Math.min(devicePixelRatio || 1, 1.6), N = L.length;
  var VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  var FS = 'precision highp float;varying vec2 v;uniform sampler2D A,B,T;uniform vec4 cA,cB,mA,mB;uniform vec3 rA,rB;uniform vec2 R,P;uniform float uT,uM,uE,uN,uC;uniform vec3 oro;' +
  /* c: paredes de la foto, m: cámara x,y,z y paneo, r: proporción y zoom */
  'vec3 cuarto(sampler2D t,vec4 c,vec4 m,vec3 r){float f=.78,a=R.x/R.y;float S=max(1.,r.x/a)*r.y;vec2 q=(v-.5)*vec2(1.,1./a)/S+vec2(m.w,r.z);vec3 o=vec3(m.xyz),d=normalize(vec3(q/f,-1.));' +
  'float X=(d.x>0.?c.z:c.x)/f,Y=(d.y>0.?c.y:c.w)/f;float tx=(X-o.x)/d.x,ty=(Y-o.y)/d.y,tz=(-1.-o.z)/d.z;tx=tx>0.?tx:99.;ty=ty>0.?ty:99.;vec3 h=o+d*min(tz,min(tx,ty));' +
  'vec2 u=h.xy/max(.12,-h.z)*f;u=vec2(u.x+.5,u.y*r.x+.5);vec2 e=smoothstep(-.10,0.,u)*smoothstep(-.10,0.,1.-u);return texture2D(t,clamp(u,.002,.998)).rgb*mix(.25,1.,e.x*e.y);}' +
  'float az(float n){return fract(sin(n*127.1)*43758.5453);}float ru(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(az(i),az(i+1.),f);}' +
  'void main(){vec2 w=v;float x=w.x*uN,i=floor(x),s=fract(x),y=abs(w.y-.5)*2.,cx=(i+.5)/uN;vec3 k;' +
  'float voz=.16+.84*pow(ru(i*.43-uT*2.6)*.6+ru(i*1.31+uT*4.1)*.4,1.25);' +
  'if(uM<.5){float env=mix(.5,1.,pow(sin(3.1416*cx),.6)),raton=P.x<0.?0.:exp(-pow((cx-P.x)*5.,2.));float h=max(.006,uE*env*mix(voz*1.25,1.25,raton*.85));float b=step(abs(s-.5),.36)*step(y,h);vec3 c=cuarto(A,cA,mA,rA);k=mix(vec3(.031,.035,.043),c,b);k=mix(k,oro,(1.-smoothstep(.02,.16,uE))*step(y,.008));}' +
  'else if(uM<1.5){vec3 a=cuarto(A,cA,mA,rA);k=a;if(uE>0.){float h=uE*uE*(1.6+0.*voz)*mix(voz,1.,uE);float b=step(abs(s-.5),mix(.34,.5,smoothstep(.72,.98,uE)))*step(y,h);k=mix(a*mix(1.,.22,smoothstep(0.,.55,uE)),cuarto(B,cB,mB,rB),b);}}' +
  'else{float h=.42+.5*pow(.5+.5*sin(uT*1.1+i*1.9)*cos(uT*.7+i*.8),1.2);if(P.x>=0.)h=mix(h,1.,exp(-pow((cx-P.x)*6.,2.)));float b=step(abs(s-.5),.43)*step(y,h);float A2=R.x/R.y/uN/.86;vec2 u=vec2((s-.5)/.86*A2/uC+.5,w.y);vec2 cel=vec2(mod(i,3.),floor(i/3.));u=(cel+vec2(u.x,1.-u.y))/3.;k=mix(vec3(.031,.035,.043),texture2D(T,u).rgb*1.08,b);}' +
  'gl_FragColor=vec4(k,1.);}';
  function com(t, s) { var o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(o)); return o; }
  var pr = g.createProgram(); g.attachShader(pr, com(g.VERTEX_SHADER, VS)); g.attachShader(pr, com(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr);
  if (!g.getProgramParameter(pr, g.LINK_STATUS)) { doc.classList.remove('v3d'); return; }
  g.useProgram(pr); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); var ap = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(ap); g.vertexAttribPointer(ap, 2, g.FLOAT, false, 0, 0);
  var U = {}; ['A', 'B', 'T', 'cA', 'cB', 'mA', 'mB', 'rA', 'rB', 'R', 'P', 'uT', 'uM', 'uE', 'uN', 'uC', 'oro'].forEach(function (n) { U[n] = g.getUniformLocation(pr, n); });
  g.uniform1i(U.A, 0); g.uniform1i(U.B, 1); g.uniform1i(U.T, 2); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true);
  var oro = parseInt(K.col.acento.slice(1), 16); g.uniform3f(U.oro, (oro >> 16) / 255, (oro >> 8 & 255) / 255, (oro & 255) / 255);
  function textura(src) { var t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, src); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); return t; }
  /* un solo contexto; cada parte de la página recibe una copia del cuadro */
  function parte(caja, antes) { var c = document.createElement('canvas'); caja.insertBefore(c, antes || caja.firstChild); return { caja: caja, c: c, x: c.getContext('2d', { alpha: false }), rx: -1 }; }
  var P = [parte(escena), parte(via), parte(fin)], mosaico = document.createElement('canvas'), mq = mosaico.getContext('2d'), tex = [], atlas; mosaico.width = 1536; mosaico.height = 1536;
  function mide() { P.forEach(function (p) { p.w = Math.round(p.caja.clientWidth * DPR); p.h = Math.round(p.caja.clientHeight * DPR); if (p.c.width !== p.w || p.c.height !== p.h) { p.c.width = p.w; p.c.height = p.h; } }); var w = Math.max(P[0].w, P[1].w, P[2].w), h = Math.max(P[0].h, P[1].h, P[2].h); if (lz.width !== w || lz.height !== h) { lz.width = w; lz.height = h; } }
  function sube(i) {
    return new Promise(function (ok, no) { var im = new Image(); im.decoding = 'async'; im.onload = function () { ok(im); }; im.onerror = no; im.src = L[i].src; }).then(function (im) {
      g.activeTexture(g.TEXTURE3); tex[i] = textura(im); L[i].r = im.naturalWidth / im.naturalHeight;
      var a = im.naturalWidth, b = im.naturalHeight, l = Math.min(a, b); mq.drawImage(im, (a - l) * (.5 + (L[i].foco[0] || 0)), (b - l) * .4, l, l, i % 3 * 512, (i / 3 | 0) * 512, 512, 512);
      if (i === N - 1) { g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false); g.activeTexture(g.TEXTURE2); atlas = textura(mosaico); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); }
    });
  }
  var vista = 0, t = 0, gx = 0, gy = 0, sx = 0, sy = 0, act = -1, uso = false;
  addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { gx = e.clientX / innerWidth - .5; gy = e.clientY / innerHeight - .5; } }, { passive: true });
  P.forEach(function (p, i) { p.caja.addEventListener('pointermove', function (e) { var b = p.caja.getBoundingClientRect(); p.rx = (e.clientX - b.left) / b.width; if (!i && !uso) { uso = true; setTimeout(function () { pista.classList.add('no'); }, 1500); try { clarity('event', 'uso_portada'); } catch (z) {} } }, { passive: true }); ['pointerleave', 'pointerup', 'pointercancel'].forEach(function (n) { p.caja.addEventListener(n, function (e) { if (n === 'pointerleave' || e.pointerType !== 'mouse') p.rx = -1; }); }); });
  function pone(l, i, q) { /* q: 0 al entrar al cuarto, 1 al salir */
    var s = L[i], par = i % 2 ? -1 : 1, pan = movil ? .11 : .025; g.activeTexture(g['TEXTURE' + (l === 'A' ? 0 : 1)]); g.bindTexture(g.TEXTURE_2D, tex[i]);
    g.uniform4f(U['c' + l], s.caja[0] - .5, (.5 - s.caja[1]) / s.r, s.caja[2] - .5, (.5 - s.caja[3]) / s.r);
    g.uniform4f(U['m' + l], par * (q - .5) * .11 + sx * .13, -sy * .06, .06 - q * .30, par * (q - .5) * pan + (s.foco[0] || 0)); var p = P[l === 'A' && vista === 0 ? 0 : 1], a = p.w / p.h, z = 1.15, S = Math.max(1, s.r / a) * z, hol = Math.max(0, (1 / s.r - 1 / a / S) / 2 - .03), fy = s.foco[1] || 0;
    g.uniform3f(U['r' + l], s.r, z, Math.max(-hol, Math.min(hol, fy)));
  }
  function dibuja(p) { g.viewport(0, 0, p.w, p.h); g.uniform2f(U.R, p.w, p.h); g.uniform2f(U.P, p.rx, 0); g.uniform1f(U.uT, t); g.drawArrays(g.TRIANGLES, 0, 3); p.x.drawImage(lz, 0, lz.height - p.h, p.w, p.h, 0, 0, p.w, p.h); }
  function s01(v) { v = v < 0 ? 0 : v > 1 ? 1 : v; return v * v * (3 - 2 * v); }
  function silla() { var T = 5.4, a = Math.max(0, t - .5), n = Math.floor(a / T), f = a - n * T; n %= N; while (n && !tex[n]) n--; pone('A', n, f / T); g.uniform1f(U.uM, 0); g.uniform1f(U.uE, t < .5 ? 0 : s01(f / .9) * (1 - s01((f - T + .5) / .5))); g.uniform1f(U.uN, movil ? 25 : 61); dibuja(P[0]); }
  function recorre() {
    var b = tramo.getBoundingClientRect(), q = Math.min(1, Math.max(0, -b.top / (b.height - innerHeight))) * (N - .02), i = Math.floor(q), f = q - i, j = Math.min(N - 1, i + 1), e = i < N - 1 ? Math.max(0, (f - .62) / .38) : 0; if (!tex[i]) return; if (!tex[j]) e = 0;
    pone('A', i, f * .8 + .2 * (i > 0)); if (e) pone('B', j, 0 + .2 * e); g.uniform1f(U.uM, 1); g.uniform1f(U.uE, e); g.uniform1f(U.uN, movil ? 25 : 61); dibuja(P[1]);
    var k = e > .55 ? j : i; if (k !== act) { if (subs[act]) subs[act].classList.remove('on'); subs[act = k].classList.add('on'); }
  }
  function remata() { if (!atlas) return; g.uniform1f(U.uM, 2); g.uniform1f(U.uN, N); g.uniform1f(U.uC, 1); dibuja(P[2]); }
  var hace = [silla, recorre, remata], ult = 0, modos = ['silla', 'viaje', 'fin'], modo = '';
  function cuadro() { P.forEach(function (p, i) { var b = p.caja.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) { modo = modos[i]; vista = i; hace[i](); } }); }
  function vuelta(a) { requestAnimationFrame(vuelta); if (document.hidden) return; var dt = Math.min(.05, (a - ult) / 1000); ult = a; t += dt; var k = Math.min(1, dt * 5); sx += (gx - sx) * k; sy += (gy - sy) * k; cuadro(); }
  lz.addEventListener('webglcontextlost', function () { doc.classList.remove('v3d'); });
  mide(); if (window.ResizeObserver) { var ro = new ResizeObserver(mide); P.forEach(function (p) { ro.observe(p.caja); }); } else addEventListener('resize', mide);
  addEventListener('resize', window.CDC.ajusta);
  sube(0).then(function () {
    escena.classList.add('lista'); requestAnimationFrame(function (a) { ult = a; vuelta(a); }); setTimeout(function () { pista.hidden = false; }, 3000);
    window.CDC.estado = function () { var a = performance.now(), p = new Uint8Array(4); for (var i = 0; i < 10; i++) cuadro(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, p); return { modo: modo, sets: tex.filter(Boolean).length, gl: g.getError(), ms: (performance.now() - a) / 10 }; };
    var c = Promise.resolve(); L.slice(1).forEach(function (_, i) { c = c.then(function () { return sube(i + 1); }); }); return c;
  }).catch(function () { if (!tex[0]) doc.classList.remove('v3d'); });
})();
