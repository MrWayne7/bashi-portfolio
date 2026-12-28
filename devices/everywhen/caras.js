// Tres caras del sinte, a tamano real (1120 x 169). Solo dibujo que tambien existe en jsui: circulos, lineas, curvas,
// rectangulos y letras de color plano. La profundidad se calcula aqui, no hay WebGL ni filtros.
// Todo lo que se mueve sale del motor. v = [nota, volumen, escalera, qr, qi, fila, segundos desde la medicion, socia, cuanto, vida, voz]
(function (G) {
  const TAU = 6.283185;
  // cada tema trae sus colores: fondo, elementos (oscuro, claro, lejos, medio), chispa de OBSERVE, letras, perillas
  const TEMA = {
    ondas: { AZ: '#35b4e8', TIN: '#0a1a24', BL: '#ffffff', HON: '#1478a6', MED: '#0f4a68', CH: '#ff4a1c', APA: '#2b5468', PTO: '#6fa3b8', TXT: '#0a1a24', PER: '#0a1a24', LIN: '#ffffff', PUP: '#ffffff', PUT: '#0a1a24', SEL: '#ffffff', GHO: '#ffffff', LUZ: '#ffffff', PAG: ['#35b4e8', '#0a1a24'] },
    mar: { AZ: '#cdeee2', TIN: '#04211f', BL: '#ffffff', HON: '#2f9c8a', MED: '#17665c', CH: '#ff2466', APA: '#2c5c56', PTO: '#79b8ab', TXT: '#04211f', PER: '#04211f', LIN: '#ffffff', PUP: '#ffffff', PUT: '#04211f', SEL: '#ffffff', GHO: '#5cc2ac', LUZ: '#ffffff', PAG: ['#1f9f8b', '#021312'] },
    atomo: { AZ: '#0f0e13', TIN: '#fff0d4', BL: '#ff7417', HON: '#5b2b17', MED: '#a2491c', CH: '#d9ff3d', APA: '#cdbb9b', PTO: '#a8977b', TXT: '#fff0d4', PER: '#fff0d4', LIN: '#17120e', PUP: '#17120e', PUT: '#fff0d4', SEL: '#0f0e13', GHO: '#ff7417', LUZ: '#ff7417', PAG: ['#ff7417', '#17120e'] },
    hilos: { AZ: '#ff4d2e', TIN: '#1d0a08', BL: '#fff3e2', HON: '#c12c10', MED: '#7d1a08', CH: '#8ffbff', APA: '#6b2a20', PTO: '#c98a7c', TXT: '#1d0a08', PER: '#1d0a08', LIN: '#fff3e2', PUP: '#fff3e2', PUT: '#1d0a08', SEL: '#fff3e2', GHO: '#fff3e2', LUZ: '#fff3e2', PAG: ['#ff4d2e', '#1d0a08'] } };
  let AZ, TIN, BL, HON, MED, CH, APA, PTO, TXT, PER, LIN, PUP, PUT, SEL, GHO, LUZ;
  const viste = c => ({ AZ, TIN, BL, HON, MED, CH, APA, PTO, TXT, PER, LIN, PUP, PUT, SEL, GHO, LUZ } = TEMA[c]);
  const FT = '"Instrument Sans", sans-serif';
  let T = 0, nombre = 'Everywhen', S = null, antR = 0, tRet = 9, luz = 0, desen = 0;
  const marcas = new Map(), vivo = { nube: 0, sube: 0, pulso: 0, tunel: 0, mide: 9 };
  const alt = nt => Math.max(0, Math.min(1, (nt - 40) / 66));
  let sem = 11; const az = () => (sem = (sem * 16807) % 2147483647) / 2147483647;

  // lee el motor una vez por cuadro
  function lee(est, P, dt, razon) {
    T += dt; const V = [], C = []; let nu = 0, su = 0, tu = 0, wt = 0; vivo.mide = 9;
    for (const v of est.v) {
      const g = Math.min(1, v[1] * 1.5), k = v[10], ant = marcas.get(k), p = [], ph = [], nt = []; let s = 0, m = 0;
      for (let n = 0; n < 8; n++) { p[n] = v[3][n] ** 2 + v[4][n] ** 2; ph[n] = Math.atan2(v[4][n], v[3][n]); nt[n] = v[0] + 12 * Math.log2(razon[v[5] * 8 + n]); s += p[n] * n / 7; if (p[n] > p[m]) m = n; }
      const o = { g, p, ph, nt, qr: v[3], qi: v[4], sube: (1 - v[2]) / 2, ed: v[6], k, m };
      if (P.obsdiv > 0 && ant != null && v[6] < ant - .001 && g > .02) C.push(o);
      marcas.set(k, v[6]); if (g < .006) continue; V.push(o);
      nu += s * g; su += o.sube * g; wt += g; vivo.mide = Math.min(vivo.mide, v[6]); if (v[7] >= 0) tu = Math.max(tu, v[8]);
    }
    const q = 1 - Math.exp(-dt * 14), e = est.e == null ? 1 : est.e, a = (k, x, f) => vivo[k] += ((wt ? x : 0) - vivo[k]) * Math.min(1, q * f);
    a('nube', nu / wt, 1); a('sube', su / wt, 1); a('pulso', Math.min(1, e / 2), 1.7); a('tunel', tu, 1);
    luz += ((wt ? 1 : 0) - luz) * (1 - Math.exp(-dt * 5)); tRet += dt; const ret = wt > 0 && est.r < antR - .4; if (ret) tRet = 0; antR = est.r;
    return S = { V, C, e: 1 + (e - 1) * Math.min(1, P.dissolve * 1.4), dt, P, suena: wt > 0, ret, r: est.r };
  }
  const lote = () => []; // x, y, radio
  // en Live cuesta menos: los chicos son cuadros de un solo trazo, los grandes circulos sueltos
  function puntos(g, l, col) {
    if (!l.length) return; g.fillStyle = col; g.beginPath(); let hay = 0;
    for (let i = 0; i < l.length; i += 3) { const r = l[i + 2]; if (r < 1.4) { g.rect(l[i] - r * .9, l[i + 1] - r * .9, r * 1.8, r * 1.8); hay = 1; } } if (hay) g.fill();
    for (let i = 0; i < l.length; i += 3) if (l[i + 2] >= 1.4) { g.beginPath(); g.arc(l[i], l[i + 1], l[i + 2], 0, TAU); g.fill(); }
  }
  const disco = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); };
  const aro = (g, x, y, rx, ry, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.stroke(); };
  const raya = (g, x, y, a, b, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(a, b); g.stroke(); };
  let golpes = [];

  // ---------- MAR ----------
  // capas de papel de lejos a cerca: cada una tapa a la anterior, asi hay profundidad de verdad
  const HOR = 58, CAP = 10, PX = 22, NX = Math.ceil(884 / PX) + 1, ZS = [], RB = 700, onR = new Float32Array(RB), HM = [], YM = [], FO = [];
  for (let j = 0; j < CAP; j++) { ZS.push(8.5 * Math.pow(1.02 / 8.5, j / (CAP - 1))); HM.push(new Float32Array(NX)); YM.push(new Float32Array(NX)); }
  const TONO = ['#a9e2d2', '#8ed6c4', '#74c9b5', '#5cbaa5', '#48aa96', '#389a87', '#2b8a78', '#217a6a', '#196a5c', '#135a4f', '#0f4c43', '#0b3f38', '#09342f', '#072b27', '#062522', '#05211f', '#04211f'];
  function mar(g, C) {
    const F = []; for (const h of HM) h.fill(0);
    for (const v of S.V) for (let i = 0; i < 8; i++) { const a = Math.sqrt(v.p[i]) * v.g; if (a > .06) F.push([a, v, i]); }
    F.sort((a, b) => b[0] - a[0]); if (F.length > 9) F.length = 9;
    const lug = (nt, i) => [270 + alt(nt) * 600, 1.7 + ((i * 3) % 8) * .33];
    const cada = f => { for (let j = 0; j < CAP; j++) { const z = ZS[j], h = HM[j]; for (let c = 0; c < NX; c++) h[c] += f((240 + c * PX - 560) * z, z); } };
    for (const [a, v, i] of F) {
      const [sx, z] = lug(v.nt[i], i), X = (sx - 560) * z, L = 420 * Math.pow(2, (56 - v.nt[i]) / 34), fr = 50 + v.ed * 1500, w = TAU * .75 * T - v.ph[i], am = a * (.5 + .5 * S.e) * (1 + v.sube * S.P.climb * .8);
      const tope = Math.min(RB, Math.ceil((fr + 110) / 4)); for (let q = 0; q < tope; q++) { const d = q * 4, b = d > fr ? 1 - (d - fr) / 110 : 1; onR[q] = am * b * Math.cos(TAU * d / L - w) * Math.exp(-d / 1000) / Math.sqrt(1 + d / 260); }
      cada((x, zz) => { const dx = x - X, dz = (zz - z) * 210, q = Math.sqrt(dx * dx + dz * dz) / 4 | 0; return q < tope ? onR[q] : 0; });
    }
    if (tRet < 1.6) { const c = tRet * 1500, f = 1.3 * Math.exp(-tRet * 1.3); cada((x, z) => { const dz = (z - 2.6) * 210, d = (Math.sqrt(x * x + dz * dz) - c) / 170; return d * d < 6 ? f * Math.exp(-d * d) : 0; }); }
    for (const v of S.C) if (!golpes.length || golpes[golpes.length - 1].t > .05) { const [x, z] = lug(v.nt[v.m], v.m); golpes.push({ x, z, t: 0 }); }
    golpes = golpes.filter(o => (o.t += S.dt) < .9);
    const salto = o => { const y = HOR + 104 / o.z, f = Math.exp(-o.t * 4.5), al = Math.min(1, o.t * 14) * f * 96 / Math.sqrt(o.z), n = 12, l = lote(), R = o.t * 420 / o.z + 8; aro(g, o.x, y, R, R * .2, 3.4 * f, BL); for (let i = 0; i < n; i++) l.push(o.x, y - al * i / (n - 1), (1.2 + 4.2 * Math.pow(i / (n - 1), 2)) * (.35 + f)); if (o.t < .24) raya(g, C.obs[0], C.obs[1] + 30, o.x, y - al, 4 * f * f, CH); puntos(g, l, CH); };
    const esp = lote();
    for (let j = 0; j < CAP; j++) {
      const z = ZS[j], h = HM[j], Y = YM[j]; FO[j] = 170; let hondo = 0;
      for (let c = 0; c < NX; c++) { const x = 240 + c * PX, h0 = h[c] + .09 * Math.sin((x - 560) * z * .008 + T * .7 + j) * Math.sin(j * 1.3 - T * .45), k = h0 / (1 + Math.abs(h0) * .4); Y[c] = Math.max(HOR - 34 + j, HOR + (104 - k * 82) / z); h[c] = k; if (Y[c] > hondo) hondo = Y[c]; }
      if (j) FO[j - 1] = Math.min(170, hondo + 2); // cada capa solo se pinta hasta donde la tapa la siguiente
    }
    for (let j = 0; j < CAP; j++) {
      const z = ZS[j], h = HM[j], Y = YM[j];
      const linea = () => { g.moveTo(240, Y[0]); for (let c = 1; c < NX - 1; c++) { const x = 240 + c * PX; g.quadraticCurveTo(x, Y[c], x + PX / 2, (Y[c] + Y[c + 1]) / 2); } g.lineTo(1124, Y[NX - 1]); };
      g.fillStyle = TONO[Math.round(j * 1.6)]; g.beginPath(); linea(); g.lineTo(1124, FO[j]); g.lineTo(240, FO[j]); g.fill();
      g.strokeStyle = j < 4 ? '#e4f8f1' : j < 7 ? '#9fe0d0' : '#5cc2ac'; g.lineWidth = .7 + 1.2 / z; g.beginPath(); linea(); g.stroke();
      esp.length = 0; for (let c = j & 1; c < NX; c += 2) { const x = 240 + c * PX, luna = Math.abs(x - 560) < 26 + 60 / z; if (h[c] > (luna ? .1 : .3)) esp.push(x, Y[c], Math.min(4, (.6 + 2.4 / z) * (.35 + h[c]))); } puntos(g, esp, BL);
      for (const o of golpes) if (o.z <= z && o.z > (ZS[j + 1] || 0)) salto(o);
    }
  }

  // ---------- ATOMO ----------
  const NP = 430, PA = []; for (let i = 0; i < NP; i++) PA.push({ u: (i + .5) / NP, b: az(), c: az() + az() - 1, d: az() + az() - 1, x: 540, y: 80, z: 0, s: .9 + az() * 1.2 }); PA.sort((a, b) => a.b - b.b); PA.forEach((p, i) => p.u = ((i * 0.618034) % 1));
  function atomo(g, C) {
    const [cx, cy] = C.obs, tot = [], dt = S.dt; let W = 0;
    for (const v of S.V) for (let n = 0; n < 8; n++) { const w = v.p[n] * v.g; if (w > .004) { W += w; tot.push([W, v, n]); } }
    const at = lote(), ab = lote(), fr = lote(), fb = lote(), kI = 1 - Math.exp(-dt * 5), usa = W ? .82 : 0;
    for (const p of PA) {
      let x, y, z, k = kI, osc = 0;
      if (W && p.b * 7.31 % 1 < usa) {
        const q = p.u * W; let j = 0; while (j < tot.length - 1 && tot[j][0] < q) j++; const [, v, n] = tot[j], m = n + 1, gi = v.k % 2 ? -1 : 1;
        const th = p.b * TAU, abre = S.P.obsdiv > 0 ? Math.min(1, v.ed * 2.4 + .05) : 1, fc = v.k * 1.9 + n * 2.4 + T * .5 * gi;
        const f = fc + ((th - (.86 / m) * Math.sin(m * th)) - Math.PI) * abre, R = (66 + n * 49) * (1 + (S.e - 1) * .16) + p.c * 13 * (.3 + .7 * abre), t = (v.k - 2.5) * .055 * (1 + .25 * Math.sin(T * .4 + v.k));
        const X = R * Math.cos(f), Z = Math.sin(f), Y = R * Z * .235 + p.d * (4 + 9 * abre) - S.P.climb * v.sube * 44 * Math.cos(m * f) * .7; x = cx + X * Math.cos(t) - Y * Math.sin(t); y = cy + X * Math.sin(t) + Y; z = Z; osc = Math.cos(m * f + v.ph[n] - T * 2.2);
        k = 1 - Math.exp(-dt * (v.ed < .12 && S.P.obsdiv ? 34 : 13));
      } else { const f = p.b * TAU + T * .12 * (1 + p.s), R = 70 + 420 * p.u; z = Math.sin(f); x = cx + R * Math.cos(f); y = cy + R * z * .17 + p.d * 16; osc = p.s - 1; }
      p.x += (x - p.x) * k; p.y += (y - p.y) * k; p.z += (z - p.z) * k;
      if (p.y < 2 || p.y > 167 || p.x < 240 || p.x > 846 || (p.z >= 0 && ((p.x - cx) ** 2 + (p.y - cy) ** 2 < 21 * 21 || (Math.abs(p.x - cx) < 36 && p.y > cy + 38 && p.y < cy + 58)))) continue; const r = p.s * (1.05 + (p.z + 1) * (W ? 1.15 : .6)) * Math.min(1, (p.x - 236) / 50, (850 - p.x) / 40);
      if (p.z < 0) (p.z < -.45 ? at : ab).push(p.x, p.y, r); else (osc > 0 ? fb : fr).push(p.x, p.y, r);
    }
    for (const v of S.C) if (!golpes.length || golpes[golpes.length - 1].t > .05) { const n = v.m, f = v.k * 1.9 + n * 2.4 + T * .5 * (v.k % 2 ? -1 : 1), R = 66 + n * 49; golpes.push({ x: cx + R * Math.cos(f), y: cy + R * Math.sin(f) * .235 + R * Math.cos(f) * (v.k - 2.5) * .055, z: Math.sin(f), t: 0 }); }
    golpes = golpes.filter(o => (o.t += dt) < .7);
    puntos(g, at, HON); puntos(g, ab, MED); if (tRet < 1.1) { const f = 1 - tRet / 1.1; aro(g, cx, cy, 40 + tRet * 235, (40 + tRet * 235) * .235, 9 * f * f, BL); }
    const choque = d => { for (const o of golpes) if ((o.z < 0) === d) { const f = Math.exp(-o.t * 7); if (o.t < .25) raya(g, cx, cy, o.x, o.y, 4 * f, CH); aro(g, o.x, o.y, 8 + o.t * 260, (8 + o.t * 260) * .3, 4 * f, BL); disco(g, o.x, o.y, 3 + 11 * f, CH); } };
    choque(true); return () => { puntos(g, fr, TIN); puntos(g, fb, BL); choque(false); };
  }

  // ---------- HILOS ----------
  const NH = 27, NF = 72, HX = 372, HY = []; for (let i = 0; i < NF; i++) { HY.push(new Float32Array(NH)); for (let k = 0; k < NH; k++) HY[i][k] = 8 + 153 * k / (NH - 1); }
  let hh = 0, tot = 0, fase = 0, acum = 0, cuentas = []; const yh = nt => 157 - alt(nt) * 146;
  function hilos(g, C) {
    const W = S.V.reduce((a, v) => a + v.g, 0), Vs = [...S.V].sort((a, b) => b.nt[0] - a.nt[0]), des = new Float32Array(NH); acum += S.dt; let k = 0, ac = 0;
    for (const v of Vs) { ac += v.g; const hasta = Math.round(ac / W * NH), n0 = k, N = hasta - k; let s = 0; const cd = v.p.map(p => s += p);
      for (; k < hasta; k++) { const u = 1 - (k - n0 + .5) / N; let n = 0; while (n < 7 && cd[n] / s < u) n++; const f = (cd[n] / s - u) / Math.max(1e-6, v.p[n] / s), an = (4 + 58 * (1 - v.p[n])) * (.5 + .5 * S.e);
        des[k] = yh(v.nt[n]) + (f - .5) * an + S.P.climb * v.sube * 11 * Math.sin(T * 34 + k * .35) * (k % 3 ? .35 : 1); } }
    const golpe = S.C.length > 0, vel = golpe ? 1 : 1 - Math.exp(-S.dt * 16);
    // cada paso guarda como estaban los caminos; ese recuerdo es el que corre por la cara
    const paso = 1 / 30; fase = acum / paso; let act = HY[hh];
    if (fase >= 1) { const s = Math.min(3, Math.floor(fase)); for (let q = 0; q < s; q++) { const sig = (hh + 1) % NF; HY[sig].set(HY[hh]); hh = sig; tot++; } acum -= Math.floor(fase) * paso; fase = acum / paso; act = HY[hh]; for (const c of cuentas) c.n += s; }
    for (let i = 0; i < NH; i++) { const y = W > .02 ? des[i] : 8 + 153 * i / (NH - 1) + 5 * Math.sin(T * .9 + i * .23) + 3 * Math.sin(T * .53 - i * .5); act[i] += (Math.max(3, Math.min(166, y)) - act[i]) * (W > .02 ? vel : 1 - Math.exp(-S.dt * 3)); }
    for (const v of S.C) if (!cuentas.length || cuentas[0].n > 2) cuentas.unshift({ n: 0, y: yh(v.nt[v.m]), c: 1 }); if (S.ret && S.V.length) cuentas.unshift({ n: 0, y: yh(S.V[0].nt[0]), c: 0 }); cuentas = cuentas.filter(c => c.n < NF - 3);
    const pasa = (x, y) => { const t = Math.max(0, Math.min(1, (x - 785) / 62)), s = t * t * (3 - 2 * t); return y + (90.5 + (y - 84) * .085 - y) * s; }; const SX = 760 / (NF - 4), traza = (sel, col, w) => {
      g.strokeStyle = col; g.lineWidth = w; const A = tot % 7; // puntos fijos en el recuerdo, para que la curva corra sin temblar
      for (let i = 0; i < NH; i++) { if (!sel(i)) continue; let x0 = C.obs[0], y0 = C.obs[1] + (i / NH - .5) * 60; g.beginPath(); g.moveTo(x0, y0);
        for (let f = 0; f < NF - 2; f = f === 0 ? (A || 7) : f + 7) { const x = HX + (f + fase * (f ? 1 : 0)) * SX, y = pasa(x, HY[(hh - f + NF * 2) % NF][i]), m = (x0 + x) / 2; g.bezierCurveTo(m, y0, m, y, x, y); x0 = x; y0 = y; } g.lineTo(1122, y0); g.stroke(); } };
    traza(i => i % 5 === 2, HON, 3.4); traza(i => i % 5 !== 2 && i % 5 !== 4, TIN, 1.9); traza(i => i % 5 === 4, BL, 2.5);
    for (const c of cuentas) { const x = HX + (c.n + fase) * SX, f = Math.exp(-c.n / 5), y = pasa(x, c.y); if (c.c) { if (c.n < 5) raya(g, C.obs[0], C.obs[1], x, y, 5 * f, CH); disco(g, x, y, 3.4 + 7 * f, CH); } else { aro(g, x, y, 7 + 16 * f, 7 + 16 * f, 2.4, BL); disco(g, x, y, 3.4, BL); } }
  }

  // ---------- ONDAS ----------
  const SP = 10.8, COL = 56, FIL = 13, OX = 240, OY = 8, RM = 640, AN = COL * 2 + 60, DIST = new Uint16Array(AN * 60), DEC = new Float32Array(RM), re = new Float32Array(COL * FIL), im = new Float32Array(COL * FIL), hist = new Float32Array(128).fill(1), rR = new Float32Array(RM), rI = new Float32Array(RM); let hi = 0, pilas = {};
  for (let y = 0; y < 60; y++) for (let x = 0; x < AN; x++) DIST[y * AN + x] = Math.min(RM - 1, Math.round(Math.hypot(x, y) * SP / 2)); for (let q = 0; q < RM; q++) DEC[q] = Math.exp(-q / 150) / Math.sqrt(1 + q / 14);
  const pxo = nt => 262 + alt(nt) * 424;
  function ondas(g, C) {
    const [KX, KY, KD] = C.obs, KR = KD / 2, dt = S.dt; re.fill(0); im.fill(0); hi = (hi + 1) & 127; hist[hi] = S.e; const F = [];
    for (const v of S.V) for (let n = 0; n < 8; n++) { const a = Math.sqrt(v.p[n]) * v.g; if (a > .05) F.push([a, v, n]); } F.sort((a, b) => b[0] - a[0]); if (F.length > 10) F.length = 10;
    const pc = 330 * Math.max(.02, dt), yv = v => 100 - v.sube * S.P.climb * 70;
    for (const [, v, n] of F) {
      const L = Math.max(24, Math.min(64, 44 * Math.pow(2, (60 - v.nt[n]) / 30))), K = TAU / L, w = TAU * .95 * T, fr = 10 + v.ed * 330, tope = Math.min(RM, Math.ceil(fr + 16)), qr = v.qr[n] * v.g, qi = v.qi[n] * v.g;
      for (let q = 0; q < tope; q++) { const a = DEC[q] * (q > fr ? 1 - (q - fr) / 16 : 1) * hist[(hi - Math.min(126, (q / pc) | 0)) & 127], c = Math.cos(K * q - w), s = Math.sin(K * q - w); rR[q] = a * (qr * c - qi * s); rI[q] = a * (qr * s + qi * c); }
      const sx = Math.round((pxo(v.nt[n]) - OX) / SP * 2), sy = Math.round((yv(v) - OY) / SP * 2); for (let j = 0, i = 0; j < FIL; j++) { const b = Math.abs(j * 2 - sy) * AN; for (let c = 0; c < COL; c++, i++) { const q = DIST[b + Math.abs(c * 2 - sx)]; if (q < tope) { re[i] += rR[q]; im[i] += rI[q]; } } }
    }
    const ink = lote(), bla = lote();
    for (let j = 0, i = 0; j < FIL; j++) for (let c = 0; c < COL; c++, i++) { const R = re[i], x = OX + c * SP, y = OY + j * SP; if ((x - KX) ** 2 + (y - KY) ** 2 < (KR + 7) ** 2 || (y > 124 && Math.abs(x - KX) < 40)) continue; const a = Math.sqrt(R * R * .8 + im[i] * im[i] * .2) * 2.1, q = (.95 + .25 * Math.sin(c * .31 + T * .9) * Math.sin(j * .5 - T * .6) + 5.7 * a / (a + .55)) * Math.min(1, c / 5 + .15, (COL - c) / 7); if (q > .3) (R < 0 && a > .22 ? bla : ink).push(x, y, Math.min(5.5, q)); }
    puntos(g, ink, TIN); puntos(g, bla, BL); g.fillStyle = TIN; g.fillRect(OX, 148, 444, 1);
    for (const v of S.C) { const x = pxo(v.nt[v.m]), c = Math.round((x - OX) / SP); (pilas[c] = pilas[c] || []).push(0); if (pilas[c].length > 4) pilas[c].shift(); golpes = [{ x, y: yv(v), t: 0 }]; }
    for (const c in pilas) { const l = pilas[c]; for (let k = 0; k < l.length; k++) l[k] += dt; while (l.length && l[0] > 7) l.shift(); if (!l.length) { delete pilas[c]; continue; } l.forEach((e, k) => disco(g, OX + c * SP, 152.6 + k * 4.2, 1.9 * Math.min(1, (7 - e) / 1.2), e < .12 ? CH : TIN)); }
    golpes = golpes.filter(o => (o.t += dt) < .3); for (const o of golpes) { const f = Math.exp(-o.t * 11); raya(g, KX, KY, o.x, o.y, 2.6 * f, CH); disco(g, o.x, o.y, 3 + 8 * f, CH); }
  }

  // ---------- controles, dibujados dentro del campo ----------
  let ficha = 0; const placa = (g, x, y, w, h) => { g.fillStyle = ficha === 1 ? TIN : AZ; g.fillRect(x - w / 2, y, w, h); };
  function perilla(g, x, y, R, n, viva, nom, val) {
    const A = 2.356, G4 = 4.712, a = A + n * G4, gr = viva != null;
    g.font = `600 ${gr ? 11 : 9.5}px ${FT}`; placa(g, x, y + R + 1, g.measureText(nom).width + 6, 24); disco(g, x, y, R + 2.5, AZ); disco(g, x, y, R, PER);
    if (gr) { g.lineWidth = 3; g.strokeStyle = APA; g.beginPath(); g.arc(x, y, R - 4, A, A + G4); g.stroke(); if (n * viva > .004) { g.strokeStyle = gr && ficha !== 2 ? LIN : BL; g.beginPath(); g.arc(x, y, R - 4, A, A + G4 * n * viva); g.stroke(); } }
    const r0 = R * (gr ? .12 : .3), r1 = gr ? R - 7.5 : R * .86; raya(g, x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, gr ? 2.6 : 2.2, LIN);
    g.fillStyle = ficha === 1 ? BL : TXT; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(nom, x, y + R + 11); g.font = `500 9.5px ${FT}`; g.fillText(val, x, y + R + 21.5);
  }
  function ojo(g, C, i, n, txt) {
    const [x, y, d] = C.obs, R = d / 2, A = 2.356, on = S.suena; disco(g, x, y, R + 2, AZ); disco(g, x, y, R, PER);
    if (on) { g.strokeStyle = ficha === 2 ? BL : LIN; g.lineWidth = 2.6; g.beginPath(); g.arc(x, y, R - 3.2, -1.5708, -1.5708 + TAU * S.r); g.stroke(); }
    for (let j = 0; j < n; j++) { const q = A + j / (n - 1) * 4.712; disco(g, x + Math.cos(q) * (R - 11), y + Math.sin(q) * (R - 11), j === i ? 4.6 : 1.7, j === i ? CH : PTO); }
    const ab = i === 0 ? 1 : Math.min(1, vivo.mide * 4), pr = on ? R * (.4 + .14 * ab) : R * .46; disco(g, x, y, Math.max(17.5, pr), on && (i > 5 || (i > 0 && vivo.mide < .07)) ? CH : PUP);
    g.fillStyle = on && (i > 5 || (i > 0 && vivo.mide < .07)) ? '#14100e' : PUT; g.font = `700 12px ${FT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, x, y + .5);
    g.font = `700 12px ${FT}`; g.textBaseline = 'alphabetic'; placa(g, x, y + R + 2, 64, 15); g.fillStyle = ficha === 1 ? BL : TXT; g.fillText('OBSERVE', x, y + R + 13);
  }
  function letras(g, P, ops, preset) {
    desen += (vivo.nube * (P.obsdiv > 0 ? Math.min(1, vivo.mide * 5) : 1) - desen) * .3; const d = desen * 10; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = '800 25px Syne, sans-serif';
    if (d > .3) { g.globalAlpha = .6; g.fillStyle = GHO; g.fillText(nombre, 14 + d * Math.cos(T * 2.1), 31 + d * .4 * Math.sin(T * 1.7)); g.fillText(nombre, 14 - d * Math.cos(T * 1.6 + 1), 31 - d * .4 * Math.sin(T * 2.3)); g.globalAlpha = 1; } g.fillStyle = TXT; g.fillText(nombre, 14, 31);
    for (const o of ops) { g.font = `600 9.5px ${FT}`; g.fillStyle = TXT; g.fillText(o.tit, 15, o.y + 9); g.font = `600 10.5px ${FT}`; for (const [v, t, dx] of o.l) { const on = P[o.k] === v; if (on) { g.fillStyle = TXT; g.fillRect(10 + dx, o.y + 13, g.measureText(t).width + 10, 17); } g.fillStyle = on ? SEL : TXT; g.fillText(t, 15 + dx, o.y + 25); } }
    g.fillStyle = TXT; g.font = `600 11.5px ${FT}`; g.textAlign = 'center'; g.fillText(preset, 80, 154); g.font = `600 17px ${FT}`; g.fillText('‹', 18, 155); g.fillText('›', 138, 155);
  }
  const MAC = [854, 922, 990, 1058].map(x => [x, 37, 46]), CHI = [850, 904, 958, 1012, 1066].map(x => [x, 114, 30]);
  const VER = { ondas: { obs: [752, 70, 112], mira: 560, fn: ondas }, mar: { obs: [560, 50, 88], mira: 540, fn: mar }, atomo: { obs: [540, 78, 78], mira: 540, fn: atomo }, hilos: { obs: [318, 76, 104], mira: 440, fn: hilos } };
  const LIS = ['ondas', 'mar', 'atomo', 'hilos'], IX = [168, 188, 208, 228];
  function simbolos(g, cual) {
    LIS.forEach((c, i) => { const x = IX[i], y = 150, on = c === cual; if (on) { g.fillStyle = TXT; g.fillRect(x - 9, y - 9, 18, 18); } g.strokeStyle = on ? SEL : TXT; g.lineWidth = 1.4; g.beginPath();
      if (i === 0) { for (const q of [2, 5.6]) { g.moveTo(x + q, y); g.arc(x, y, q, 0, TAU); } } else if (i === 1) { for (const q of [-3.5, 0, 3.5]) { g.moveTo(x - 6, y + q); g.bezierCurveTo(x - 2, y + q - 4, x + 2, y + q + 4, x + 6, y + q); } } else if (i === 2) { g.ellipse(x, y, 6.4, 2.6, -.5, 0, TAU); g.moveTo(x + 1.6, y); g.arc(x, y, 1.6, 0, TAU); } else for (const q of [-5, 0, 5]) { g.moveTo(x - 6, y + q); g.bezierCurveTo(x, y + q, x, y, x + 6, y); }
      g.stroke(); });
  }
  const LO = 20, NCX = 56, NCY = 9; let parte = '', foto = null, tCam = 9, azar = [], cx0 = 0;
  const cambia = (f, i) => { foto = f; tCam = 0; cx0 = IX[i]; azar = []; for (let k = 0; k < NCX * NCY; k++) azar.push(az()); };
  function cambio(g, dt) { // la cara vieja se rompe en cuadros y cada uno escoge cuando pasar al tema nuevo
    if (!foto) return; tCam += dt; let queda = 0;
    for (let j = 0, k = 0; j < NCY; j++) for (let i = 0; i < NCX; i++, k++) { const x = i * LO, y = j * LO; if ((parte === 'izq' && x >= 240) || (parte === 'der' && x < 240)) continue; const t0 = Math.abs(x - cx0) / 1500 + azar[k] * .5, f = 1 - (tCam - t0) / .16; if (f <= 0) continue; queda++; const q = Math.min(1, f), w = LO * q, d = (LO - w) / 2, tiembla = tCam > t0 - .1 && f > .9 ? (azar[(k * 7) % azar.length] - .5) * 10 : 0; g.drawImage(foto, x * 2, y * 2, LO * 2, LO * 2, x + d + tiembla, y + d, w, w); }
    if (!queda) foto = null;
  }
  function cuadro(g, cual, est, P, dt, D) {
    const C = VER[cual]; parte = D.parte || ''; viste(cual); ficha = cual === 'mar' ? 1 : cual === 'atomo' ? 2 : 0; lee(est, P, dt, D.razon); g.fillStyle = AZ; g.fillRect(0, 0, 1120, 169);
    // volver a casa: una luz cruza toda la cara
    if (tRet < .7) { const f = 1 - tRet / .7; g.globalAlpha = (ficha === 2 ? .22 : .5) * f * f; disco(g, C.obs[0], C.obs[1], 40 + tRet * 1500, LUZ); g.globalAlpha = 1; }
    // en el device la cara son dos lienzos: el de los textos casi nunca se vuelve a dibujar
    if (parte !== 'izq') { const encima = C.fn(g, C); ojo(g, C, D.io, D.no, D.to); if (encima) encima(); for (const k of D.kn) perilla(g, ...k); }
    if (parte !== 'der') { if (cual === 'mar') { g.fillStyle = AZ; g.fillRect(0, 0, 240, 169); } letras(g, P, D.ops, D.preset); simbolos(g, cual); } cambio(g, dt); return !!foto || tRet < .7;
  }
  viste('ondas'); G.UQCaras = { cuadro, cambia, LIS, IX, TEMA, VER, MAC, CHI, vivo, nombre: n => nombre = n, limpia: () => { golpes = []; cuentas = []; pilas = {}; } };
})(globalThis);
