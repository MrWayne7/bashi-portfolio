/* El nombre armado con pelotas sobre la cancha. Caen, rebotan y se dejan mover como con la pala. */
MOTOR(function (M) {
  var T = M.T, K = M.K, bolas, sombras, piso, N = 0, B = null, rad = .1, MM = new T.Matrix4(), Q = new T.Quaternion(), DQ = new T.Quaternion(), eje = new T.Vector3(), P = new T.Vector3(), E = new T.Vector3();
  var fc = document.createElement('canvas'); fc.width = 256; fc.height = 128; (function () { var q = fc.getContext('2d'), i; q.fillStyle = '#fff'; q.fillRect(0, 0, 256, 128); for (i = 0; i < 2600; i++) { q.fillStyle = 'rgba(90,90,0,' + M.azar() * .16 + ')'; q.fillRect(M.azar() * 256, M.azar() * 128, 2, 2); } q.strokeStyle = '#fdfdf6'; q.lineWidth = 7; q.shadowColor = 'rgba(60,60,0,.5)'; q.shadowBlur = 3; q.beginPath(); for (i = 0; i <= 256; i += 4) q.lineTo(i, 64 + Math.sin(i / 256 * Math.PI * 4) * 34); q.stroke(); })();
  var ft = new T.CanvasTexture(fc); ft.encoding = T.sRGBEncoding; var mat = new T.MeshStandardMaterial({ map: ft, color: M.color(K.col.acento), roughness: .9, envMapIntensity: .55 });
  var sc = document.createElement('canvas'); sc.width = sc.height = 64; (function () { var q = sc.getContext('2d'), g = q.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = g; q.fillRect(0, 0, 64, 64); })();
  var ms = new T.MeshBasicMaterial({ map: new T.CanvasTexture(sc), transparent: true, depthWrite: false, toneMapped: false });
  var pala = new T.Group(); (function () { /* objeto final: pala con el nombre */
    var s = new T.Shape(); s.absellipse(0, .75, 1.180, 1.330, 0, Math.PI * 2); [-2, -1, 0, 1, 2].forEach(function (j) { for (var i = -3; i <= 3; i++) { var x = i * .27 + (j & 1 ? .135 : 0), y = .98 + j * .25; if (x * x / .72 + (y - .9) * (y - .9) / .62 < 1) { var h = new T.Path(); h.absarc(x, y, .058, 0, Math.PI * 2, true); s.holes.push(h); } } });
    var a = new T.MeshStandardMaterial({ color: M.color(K.col.acento), roughness: .4, metalness: .1, envMapIntensity: .6 }), n = new T.MeshStandardMaterial({ color: M.color('#1b1e22'), roughness: .5, metalness: .3 });
    var g = new T.ExtrudeGeometry(s, { depth: .26, bevelEnabled: true, bevelSize: .035, bevelThickness: .035, bevelSegments: 4, curveSegments: 40 }), m = new T.Mesh(g, a); m.position.z = -.13; pala.add(m);
    var ar = new T.Shape(); ar.absellipse(0, .75, 1.260, 1.410, 0, Math.PI * 2); var hu = new T.Path(); hu.absellipse(0, .75, 1.190, 1.340, 0, Math.PI * 2, true); ar.holes.push(hu); var am = new T.Mesh(new T.ExtrudeGeometry(ar, { depth: .3, bevelEnabled: true, bevelSize: .02, bevelThickness: .03, curveSegments: 60 }), n); am.position.z = -.15; pala.add(am);
    [-1, 1].forEach(function (d) { var b = new T.Mesh(new T.CylinderGeometry(.085, .085, 1, 16), n); b.position.set(d * .27, -.95, 0); b.rotation.z = d * -.46; pala.add(b); });
    var mg = new T.Mesh(new T.CylinderGeometry(.15, .17, 1.300, 24), n); mg.position.y = -1.950; pala.add(mg); for (var i = 0; i < 9; i++) { var an = new T.Mesh(new T.TorusGeometry(.163, .016, 8, 24), n); an.position.y = -1.42 - i * .13; an.rotation.x = Math.PI / 2 + .25; pala.add(an); }
    [1, -1].forEach(function (d) { var l = new T.Mesh(new T.PlaneGeometry(1.700, .3), new T.MeshBasicMaterial({ map: M.letrero(K.negocio.toUpperCase(), 1024, 180, K.col.t_acento, 110), transparent: true, toneMapped: false })); l.position.set(0, .06, d * .172); if (d < 0) l.rotation.y = Math.PI; pala.add(l); });
    M.F.add(pala);
    var bo = new T.Mesh(new T.SphereGeometry(.33, 40, 28), new T.MeshStandardMaterial({ map: ft, color: M.color('#d8e837'), roughness: .9, envMapIntensity: .55 })); pala.bola = bo; M.F.add(bo);
  })();
  return {
    rx: -.1,
    arma: function () {
      if (bolas) { M.S.remove(bolas, sombras, piso); bolas.geometry.dispose(); piso.material.map.dispose(); }
      var W = M.ANCHO * M.MARG, H = M.ALTO * M.MARG, tela = M.dibuja('#000', '#fff'), q = tela.getContext('2d'), w = tela.width, h = tela.height, d = q.getImageData(0, 0, w, h).data, i, area = 0; for (i = 0; i < d.length; i += 64) if (d[i] > 128) area++; area = area * 16 / (w * h) * W * H;
      var max = M.movil ? 900 : 1700, paso = Math.max(M.movil ? .085 : .115, Math.sqrt(area / max / .866)), casas = [], f = 0;
      for (var y = -H / 2; y < H / 2; y += paso * .866, f++) for (var x = -W / 2 + (f & 1 ? paso / 2 : 0); x < W / 2; x += paso) { var px = ((x / W + .5) * w | 0), py = ((.5 - y / H) * h | 0); if (d[(py * w + px) * 4] > 128) casas.push(x, y); }
      N = casas.length / 2; rad = paso * .52; B = new Float32Array(N * 7); for (i = 0; i < N; i++) { B[i * 7] = casas[i * 2]; B[i * 7 + 1] = casas[i * 2 + 1]; B[i * 7 + 2] = 4 + M.azar() * 3 + (casas[i * 2] / W + .5) * 5; }
      B.casa = casas; B.q = []; for (i = 0; i < N; i++) B.q.push(new T.Quaternion().setFromEuler(new T.Euler(M.azar() * 6, M.azar() * 6, 0)));
      bolas = new T.InstancedMesh(new T.SphereGeometry(rad, M.movil ? 14 : 18, M.movil ? 10 : 13), mat, N); sombras = new T.InstancedMesh(new T.PlaneGeometry(rad * 3.4, rad * 3.4), ms, N); bolas.frustumCulled = sombras.frustumCulled = false;
      M.dibuja(K.col.fondo, 'rgba(0,0,0,0)', function (x, w, h) { var i; for (i = 0; i < w * h / 26; i++) { x.fillStyle = 'rgba(' + (M.azar() > .5 ? '255,255,255' : '0,0,0') + ',.07)'; x.fillRect(M.azar() * w, M.azar() * h, 1.5, 3); } x.strokeStyle = 'rgba(255,255,255,.92)'; x.lineWidth = Math.max(4, h * .011); x.beginPath(); x.moveTo(0, h * .155); x.lineTo(w, h * .155); x.moveTo(w * .5, h * .155); x.lineTo(w * .5, h); x.stroke(); });
      var c = document.createElement('canvas'); c.width = M.tela.width; c.height = M.tela.height; c.getContext('2d').drawImage(M.tela, 0, 0); var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; piso = new T.Mesh(new T.PlaneGeometry(W, H), new T.MeshBasicMaterial({ map: t, toneMapped: false })); piso.position.z = -.02; M.S.add(piso, sombras, bolas); this.dormida = false;
    },
    paso: function (dt) {
      if (!dt) return; var r = M.raton, k = 1 - Math.exp(-dt * 2.600), i, o; r.vx *= .86; r.vy *= .86;
      for (i = 0; i < N; i++) {
        o = i * 7; var x = B[o], y = B[o + 1], z = B[o + 2], vx = B[o + 3], vy = B[o + 4], vz = B[o + 5];
        vz -= 13 * dt; z += vz * dt; if (z < rad) { z = rad; if (vz < -1.2) { vz *= -.52; vx += (M.azar() - .5) * .3; } else vz = 0; }
        if (r.dentro && z < 1) { var dx = x - r.x, dy = y - r.y, d2 = dx * dx + dy * dy, ra = M.movil ? .34 : .5; if (d2 < ra * ra) { var d = Math.sqrt(d2) || .01, f = (1 - d / ra); vx += dx / d * f * 46 * dt + r.vx * f * 9; vy += dy / d * f * 46 * dt + r.vy * f * 9; if (vz < .5) vz += f * 1.5; } }
        vx += (B.casa[i * 2] - x) * 16 * dt; vy += (B.casa[i * 2 + 1] - y) * 16 * dt; var fr = Math.exp(-dt * 3.6); vx *= fr; vy *= fr; x += vx * dt; y += vy * dt;
        var v = Math.hypot(vx, vy); if (v > .02) { eje.set(-vy / v, vx / v, 0); DQ.setFromAxisAngle(eje, v * dt / rad); B.q[i].premultiply(DQ).normalize(); }
        B[o] = x; B[o + 1] = y; B[o + 2] = z; B[o + 3] = vx; B[o + 4] = vy; B[o + 5] = vz;
        MM.compose(P.set(x, y, z), B.q[i], E.set(1, 1, 1)); bolas.setMatrixAt(i, MM); var al = 1 + z * .25; MM.makeScale(al, al, 1); MM.setPosition(x + z * .4 + rad * .3, y - z * .5 - rad * .4, 0); sombras.setMatrixAt(i, MM);
      }
      bolas.instanceMatrix.needsUpdate = sombras.instanceMatrix.needsUpdate = true;
    },
    fin: function (p, e, gx, gy) { pala.scale.setScalar(e * .92); pala.position.set(-.1 * e, .15, 0); pala.rotation.set(gy * .5 - .15, (p - .5) * 3 + Math.sin(M.t * .6) * .35 + gx, .32); var b = pala.bola, s = Math.abs(Math.sin(M.t * 1.9)); b.scale.setScalar(e); b.position.set(1.350 * e, -2.250 * e + s * 1.500 * e, .5); b.rotation.set(M.t * 2, M.t, 0); }
  };
});
