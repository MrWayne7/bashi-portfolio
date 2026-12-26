/* Pared de espuma acústica: cientos de bloques que se mueven como un ecualizador y muestran el nombre. */
MOTOR(function (M) {
  var T = M.T, K = M.K, U = { uT: { value: 0 }, uO: { value: M.ondas }, uE: { value: 0 }, uX: { value: null }, uTam: { value: new T.Vector2() }, uC: { value: .1 }, uR: { value: new T.Vector3() } }, malla, tx;
  var mat = new T.ShaderMaterial({ uniforms: U,
    vertexShader: 'attribute vec2 aP;attribute float aZ;uniform float uE,uC;uniform vec3 uR;varying vec3 vN;varying vec2 vU;varying float vH;uniform vec2 uTam;' + M.GLSL_ONDAS +
      'void main(){float col=floor(aP.x/uC/4.);float eq=.5+.5*sin(uT*(1.6+mod(col*7.3,3.1)*.5)+col*2.1);float banda=smoothstep(eq*3.4-.6,eq*3.4-1.1,abs(aP.y));' +
      'float h=.05+aZ*.05+banda*.2+ondas(aP)*.42+uR.z*.5*exp(-dot(aP-uR.xy,aP-uR.xy)*1.6);h=max(h,.02);float en=smoothstep(0.,1.,uE*2.2-aZ*.5-(aP.x/uTam.x+.5)*.7);h=mix(-1.6,h,en);' +
      'vec3 p=position;p.xy*=uC*.94;p.z=p.z>.0?h:-.6;p.xy+=aP;vN=normal;vU=(aP+position.xy*uC*.94)/uTam+.5;vH=h;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader: 'uniform sampler2D uX;varying vec3 vN;varying vec2 vU;varying float vH;void main(){vec3 c=texture2D(uX,vU).rgb;vec3 L=normalize(vec3(-.5,.7,.75));float d=max(dot(normalize(vN),L),0.);float l=vN.z>.5?.72+clamp(vH,-.1,.7)*.75:.16+d*.55;gl_FragColor=vec4(c*l,1.);}' });
  /* objeto final: un vinilo con el nombre en la etiqueta */
  var disco = new T.Group(); (function () {
    var c = document.createElement('canvas'); c.width = c.height = 1024; var q = c.getContext('2d'), i; q.fillStyle = '#0b0b0c'; q.fillRect(0, 0, 1024, 1024);
    for (i = 190; i < 505; i += 2.500) { q.strokeStyle = 'rgba(255,255,255,' + (.03 + .1 * Math.pow(M.azar(), 3) + (i % 80 < 3 ? .16 : 0)) + ')'; q.lineWidth = 1.2; q.beginPath(); q.arc(512, 512, i, 0, 7); q.stroke(); }
    /* brillo en dos cuñas, como el vinilo de verdad */
    for (i = 0; i < 2; i++) { q.save(); q.translate(512, 512); q.rotate(i * Math.PI + .6); for (var a = -24; a < 24; a++) { q.fillStyle = 'rgba(255,255,255,' + .011 * (24 - Math.abs(a)) / 2.4 + ')'; q.beginPath(); q.moveTo(0, 0); q.arc(0, 0, 505, a * .016, a * .016 + .017); q.fill(); } q.restore(); }
    q.fillStyle = K.col.acento; q.beginPath(); q.arc(512, 512, 178, 0, 7); q.fill(); q.fillStyle = K.col.t_acento; q.textAlign = 'center'; var s = 60; do { q.font = s + 'px "' + K.fuente + '"'; s -= 2; } while (q.measureText(K.negocio.toUpperCase()).width > 296 && s > 14); q.fillText(K.negocio.toUpperCase(), 512, 446);
    q.font = '22px sans-serif'; q.fillText('33 RPM', 512, 622); q.fillStyle = '#000'; q.beginPath(); q.arc(512, 512, 13, 0, 7); q.fill();
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; var cara = new T.MeshStandardMaterial({ map: t, roughness: .4, metalness: .1, envMapIntensity: .55 }), canto = new T.MeshStandardMaterial({ color: 0x0b0b0c, roughness: .3 });
    var m = new T.Mesh(new T.CylinderGeometry(2.250, 2.250, .07, 128), [canto, cara, cara]); m.rotation.x = Math.PI / 2; m.rotation.order = 'ZXY'; disco.add(m); disco.m = m; M.F.add(disco);
  })();
  return {
    rx: -.12,
    arma: function () {
      if (malla) { M.S.remove(malla); malla.geometry.dispose(); }
      if (tx) tx.dispose(); tx = new T.CanvasTexture(M.dibuja(K.col.fondo, K.col.acento)); tx.anisotropy = 8; U.uX.value = tx;
      var W = M.ANCHO * M.MARG, H = M.ALTO * M.MARG, c = U.uC.value = M.movil ? .125 : .15, nx = Math.ceil(W / c), ny = Math.ceil(H / c), n = nx * ny, p = new Float32Array(n * 2), z = new Float32Array(n), i, g = new T.InstancedBufferGeometry(), b = new T.BoxGeometry(1, 1, 1);
      for (i = 0; i < n; i++) { p[i * 2] = (i % nx - (nx - 1) / 2) * c; p[i * 2 + 1] = ((i / nx | 0) - (ny - 1) / 2) * c; z[i] = M.azar(); }
      g.index = b.index; g.attributes.position = b.attributes.position; g.attributes.normal = b.attributes.normal; g.setAttribute('aP', new T.InstancedBufferAttribute(p, 2)); g.setAttribute('aZ', new T.InstancedBufferAttribute(z, 1)); g.instanceCount = n;
      U.uTam.value.set(W, H); malla = new T.Mesh(g, mat); malla.frustumCulled = false; malla.position.z = -.15; M.S.add(malla);
    },
    paso: function (dt, t) { U.uT.value = M.t; U.uE.value = Math.min(1.1, t / 1.7); var r = M.raton; U.uR.value.set(r.x, r.y, U.uR.value.z + ((r.dentro ? 1 : 0) - U.uR.value.z) * Math.min(1, dt * 6)); if (t > 2 && (t % 2.4) < dt && !r.dentro) M.onda((M.azar() - .5) * M.ANCHO, (M.azar() - .5) * 3, .7); },
    fin: function (p, e, gx, gy) { disco.scale.setScalar(e); disco.rotation.set(-.55 + gy * .5 + (1 - p) * .5, .45 + gx * .7, 0); disco.m.rotation.y = M.t * 1.2 + p * 5; }
  };
});
