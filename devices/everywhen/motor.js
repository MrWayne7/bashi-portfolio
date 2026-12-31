// generado desde motor/motor.genexpr con tools/pagina.sh
(function(G){
// runtime minimo de gen~ para simular codeboxes offline
const clamp = (x, a, b) => Math.min(Math.max(x, a), b);
const mix = (a, b, t) => a + (b - a) * t;
const wrap = (x, lo, hi) => { const r = hi - lo; let v = (x - lo) % r; if (v < 0) v += r; return v + lo; };
const noise = () => Math.random() * 2 - 1;
const mtof = (n) => 440 * Math.pow(2, (n - 69) / 12);
const fixdenorm = (x) => (Math.abs(x) < 1e-30 ? 0 : x);
const fixnan = (x) => (Number.isFinite(x) ? x : 0);
const tanh = Math.tanh, sign = Math.sign;
const poke = (d, v, i) => { i = i | 0; if (i >= 0 && i < d.length) d[i] = v; };
const peek = (d, i) => { i = i | 0; return i >= 0 && i < d.length ? d[i] : 0; };
const dim = (b) => b.length;
const selector = (i, ...a) => (i >= 1 && i <= a.length) ? a[Math.floor(i) - 1] : 0;
const sample = (b, ph) => { const p = clamp(ph, 0, 1) * (b.length - 1); const i = Math.floor(p), f = p - i; return b[i] + ((b[i + 1] || 0) - b[i]) * f; };
class Delay {
  constructor(n) { this.n = n; this.b = new Float64Array(n); this.w = 0; this.pend = 0; }
  at(k) { k = Math.floor(k); return this.b[((this.w - k) % this.n + this.n) % this.n]; }
  read(d, interp) {
    d = clamp(d, 0, this.n - 1);
    const i = Math.floor(d), f = d - i;
    if (interp === "cubic") {
      const y0 = this.at(i - 1), y1 = this.at(i), y2 = this.at(i + 1), y3 = this.at(i + 2);
      const c1 = 0.5 * (y2 - y0), c2 = y0 - 2.5 * y1 + 2 * y2 - 0.5 * y3, c3 = 0.5 * (y3 - y0) + 1.5 * (y1 - y2);
      return ((c3 * f + c2) * f + c1) * f + y1;
    }
    return this.at(i) + (this.at(i + 1) - this.at(i)) * f;
  }
  write(v) { this.pend = v; this.b[this.w] = v; }
  commit() { this.w = (this.w + 1) % this.n; }
}
const {sin, cos, tan, exp, log, log10, pow, abs, floor, ceil, sqrt, max, min, round} = Math;
const pi = Math.PI, twopi = 2 * Math.PI;
const crearMotor = function create(samplerate, buffers) {
buffers = buffers || {};
function make_dcblock() { let x1 = 0, y1 = 0; return function(x) { const y = x - x1 + 0.9997 * y1; x1 = x; y1 = y; return y; }; }
const __P = {head: -1, bpm: 120, barn: 0, obsdiv: 0, cloud: 0.8, climb: 0.35, dissolve: 0.25, tunnel: 0.4, retb: 1, mood: 0, color: 0.5, ataque: 20, soltar: 400, space: 0.3, vol: 0.7, bend: 0, sost: 0, entangle: 0, entamt: 0, entmode: 0, interfere: 0, uncert: 0.5, keep: 0, timbre: 0, timbamt: 0.6, tunesc: 0, decohere: 0};
let musT = 0;
let orbf = 0;
let fdrift = 0;
let arr = 0;
let cabo = -1;
let serie = 0;
let ctl = 0;
let phz = 0;
let quieto = 100000;
let libre = 0;
let comp = 0;
let vuelta = 0;
let obz = 0;
let nact = 0;
let norz = 1;
let colz = 0.5;
let volz = 0.7;
let spz = 0.3;
let aloz = 0;
let blo = 0;
let clo = 0;
let dlo = 0;
let xl1 = 0;
let yl1 = 0;
let xr1 = 0;
let yr1 = 0;
let e0r = 1;
let e0i = 0;
let e1r = 1;
let e1i = 0;
let g0r = 0;
let g0i = 0;
let g1r = 0;
let g1i = 0;
let rcl = 0;
let rcr = 0;
let ulx = 0;
let urx = 0;
let mdue = -1;
let capN = 0;
const cola = buffers["uq_ev"] || new Float64Array(10);
const razon = buffers["uq_ratio"] || new Float64Array(10);
const vista = buffers["uq_vis"] || new Float64Array(10);
const tabr = new Float64Array(2050);
const tabi = new Float64Array(2050);
const vnot = new Float64Array(8);
const vest = new Float64Array(8);
const venv = new Float64Array(8);
const vrel = new Float64Array(8);
const vvel = new Float64Array(8);
const vfre = new Float64Array(8);
const vage = new Float64Array(8);
const vedad = new Float64Array(8);
const vsue = new Float64Array(8);
const vmoo = new Float64Array(8);
const vhit = new Float64Array(8);
const vpfb = new Float64Array(8);
const vlam = new Float64Array(8);
const vsoc = new Float64Array(8);
const vtw = new Float64Array(8);
const vtwt = new Float64Array(8);
const vgan = new Float64Array(8);
const vgai = new Float64Array(8);
const vfas = new Float64Array(8);
const vpas = new Float64Array(8);
const vcli = new Float64Array(8);
const vdes = new Float64Array(8);
const qr = new Float64Array(64);
const qi = new Float64Array(64);
const ar = new Float64Array(64);
const ai = new Float64Array(64);
const dr = new Float64Array(64);
const di = new Float64Array(64);
const sr0 = new Float64Array(64);
const si0 = new Float64Array(64);
const fas = new Float64Array(64);
const inc = new Float64Array(64);
const gsi = new Float64Array(64);
const lib1 = new Float64Array(64);
const lib2 = new Float64Array(64);
const cel = new Float64Array(8);
const sel = new Float64Array(8);
const env2 = new Float64Array(8);
const vdet = new Float64Array(8);
const pbuf = new Float64Array(8);
const da = new Delay(6000);
const db = new Delay(6000);
const dc = new Delay(6000);
const dd = new Delay(6000);
const caps = buffers["uq_cap"] || new Float64Array(10);
const vlce = new Float64Array(8);
const vesc = new Float64Array(8);
function tick(in1, in2, in3, in4) {
in1 = in1 || 0; in2 = in2 || 0;
const {head, bpm, barn, obsdiv, cloud, climb, dissolve, tunnel, retb, mood, color, ataque, soltar, space, vol, bend, sost, entangle, entamt, entmode, interfere, uncert, keep, timbre, timbamt, tunesc, decohere} = __P;
let acu = 0, arg = 0, bd = 0, best = 0, bestj = 0, bet = 0, bri = 0, bval = 0, c2 = 0, cam = 0, cc = 0, centsAmt = 0, cim = 0, cloe = 0, clz = 0, cmp = 0, corr = 0, corre = 0, cr = 0, cslot = 0, ct = 0, cv = 0, dd2 = 0, ddf = 0, decq = 0, dq = 0, dts = 0, edS = 0, edd = 0, ei = 0, ein = 0, elig = 0, emitir = 0, er = 0, escf = 0, eslot = 0, eti = 0, falta = 0, fb = 0, fbk = 0, fff = 0, fila = 0, fr = 0, fuera = 0, ga = 0, gob = 0, gv = 0, h1 = 0, hh = 0, hsh = 0, i0 = 0, ix = 0, iz = 0, j = 0, jit = 0, jj = 0, junta = 0, k = 0, kk = 0, lam = 0, lib = 0, m = 0, mide = 0, mm = 0, mov = 0, n = 0, nrm = 0, nueva = 0, nvel = 0, ob = 0, ob2 = 0, oim = 0, ore = 0, pesa = 0, pk = 0, pn = 0, pos = 0, prob = 0, psel = 0, psrc = 0, qlce = 0, qq = 0, qsue = 0, qt = 0, retf = 0, s2 = 0, sage = 0, sf = 0, sl = 0, sn = 0, socio = 0, sr = 0, srat = 0, ss = 0, suav = 0, suma = 0, sv = 0, tamt = 0, tgt = 0, th = 0, tira = 0, tl = 0, tmk = 0, tmul = 0, total = 0, tret = 0, tsel = 0, tt = 0, uu = 0, v = 0, val = 0, viv = 0, vl = 0, vr = 0, ww = 0, yy = 0, za = 0, zb = 0, zc = 0, zd = 0, zz = 0;
let out1 = 0, out2 = 0, out3 = 0, out4 = 0, out5 = 0, out6 = 0, out7 = 0, out8 = 0;
























































































































sr = samplerate;
mm = 0;
tt = 0;
uu = 0;
ww = 0;
zz = 0;
yy = 0;
j = 0;
k = 0;
m = 0;
n = 0;
v = 0;
ix = 0;
iz = 0;
hh = 0;
if (arr < 0.5) {
	for (m = 0; m < 1025; m = m + 1) {
		tt = m / 1024 * twopi;
		uu = 0;
		ww = 0;
		zz = 0;
		yy = 0;
		for (hh = 1; hh < 13; hh = hh + 1) {
			uu = uu + cos(tt * hh + hh * hh * 0.7) * pow(hh, -1.9) * exp(0 - hh * 0.3);
			ww = ww + sin(tt * hh + hh * hh * 0.7) * pow(hh, -1.9) * exp(0 - hh * 0.3);
			zz = zz + cos(tt * hh + hh * hh * 0.7) * pow(hh, -1.05) * exp(0 - hh * 0.09);
			yy = yy + sin(tt * hh + hh * hh * 0.7) * pow(hh, -1.05) * exp(0 - hh * 0.09);
		}
		poke(tabr, uu * 1.3, m);
		poke(tabi, ww * 1.3, m);
		poke(tabr, zz * 0.8, m + 1025);
		poke(tabi, yy * 0.8, m + 1025);
	}
}


cam = (in1 < phz - 0.5) ? 1 : 0;
cmp = comp + cam;
cmp = (cmp >= 64) ? 0 : cmp;
cmp = (in1 > 0.25 && in1 < 0.75) ? wrap(barn, 0, 64) : cmp;
comp = cmp;
mov = (in1 != phz) ? 1 : 0;
qt = mov ? 0 : min(quieto + 1, 1000000);
quieto = qt;
phz = in1;
corre = (qt < 0.05 * sr) ? 1 : 0;
musT = (corre > 0.5) ? musT + bpm / 60 / sr : musT;
orbf = wrap(orbf + 0.22 / sr, 0, 1);
fdrift = wrap(fdrift + 0.07 / sr, 0, 1);
lib = libre + bpm / 240 / sr;
lib = (lib >= 4) ? lib - 4 : lib;


nueva = -1;
nvel = 0;
fuera = -1;
tl = cabo;
qq = 0;
fila = 0 - 1;
if (arr < 0.5) {
	tl = head;
} else if (tl != head) {
	tl = tl + 1;
	if (tl > 127) {
		tl = 0;
	}
	qq = peek(cola, tl, 0);
	fila = floor(qq / 32768) - 1;
	qq = qq - (fila + 1) * 32768;
	nvel = qq - floor(qq / 256) * 256;
	if (nvel > 0) {
		nueva = floor(qq / 256);
	} else {
		fuera = floor(qq / 256);
	}
}
cabo = tl;
arr = 1;
if (nueva >= 0 && nact < 0.5) {
	lib = 0;
}
libre = lib;
pos = corre ? in1 + cmp : lib;
poke(caps, musT, 1541); poke(caps, in1, 1542); poke(caps, corre, 1543);
retf = wrap(pos / retb, 0, 1);
mide = 0;
jit = 0;
if (obsdiv > 0) {
	ob = floor(pos * obsdiv + 0.0001);
	if (ob != obz) {
		
		jit = max(0, (uncert - 0.5) * 2) * 0.060 * sr;
		if (jit < 1) {
			mide = 1;
		} else {
			mdue = floor((noise() * 0.5 + 0.5) * jit);
		}
	}
	obz = ob;
}
if (mdue >= 0) {
	if (mdue < 0.5) {
		mide = 1;
		mdue = -1;
	} else {
		mdue = mdue - 1;
	}
}
tret = retb * 240 / max(20, bpm);


if (fuera >= 0) {
	for (v = 0; v < 6; v = v + 1) {
		if (peek(vnot, v) == fuera && peek(vsue, v) < 0.5) {
			poke(vsue, 1, v);
			if (corre > 0.5) {
					cslot = wrap(capN, 0, 256) * 6;
					poke(caps, musT, cslot);
					poke(caps, v, cslot + 1);
					poke(caps, 1, cslot + 2);
					capN = capN + 1;
					poke(caps, capN, 1540);
			}
		}
	}
}
best = 0;
bval = 1000000;
socio = -1;
sage = -1;
junta = 0;
val = 0;
if (nueva >= 0) {
	for (v = 0; v < 6; v = v + 1) {
		if (peek(vest, v) > 0.5) {
			val = (peek(vsue, v) > 0.5) ? 1 + peek(venv, v) : 10 + peek(vage, v) / (serie + 1);
			if (peek(vnot, v) == nueva) {
				val = 0 - 1;
			}
			if (peek(vsue, v) < 0.5 && peek(vedad, v) < 0.04 * sr) {
				junta = 1;
				poke(vmoo, 5, v);
			}
			if (peek(vage, v) > sage && peek(vnot, v) != nueva && (peek(vsue, v) < 0.5 || peek(venv, v) > 0.15)) {
				sage = peek(vage, v);
				socio = v;
			}
		} else {
			val = 0;
		}
		if (val < bval) {
			bval = val;
			best = v;
		}
	}
	if (junta > 0.5 || tunnel < 0.01 || socio == best) {
		socio = -1;
	}
	serie = serie + 1;
	poke(vnot, nueva, best);
	if (peek(vest, best) < 0.5) {
		poke(venv, 0, best);
		poke(vgan, 0, best);
		poke(vfas, 0, best);
		poke(vcli, 0, best);
		for (n = 0; n < 8; n = n + 1) {
			poke(ar, 0, best * 8 + n);
			poke(ai, 0, best * 8 + n);
			poke(dr, 0, best * 8 + n);
			poke(di, 0, best * 8 + n);
			poke(fas, wrap(n * 0.381966, 0, 1), best * 8 + n);
		}
	}
	poke(vest, 1, best);
	poke(vsue, 0, best);
	poke(vesc, 1, best);
	poke(vvel, 0.35 + 0.65 * nvel / 127, best);
	poke(vfre, 440 * pow(2, (nueva - 69) / 12), best);
	poke(vage, serie, best);
	poke(vedad, 0, best);
	
	fila = (fila >= 0) ? fila : ((mood < -0.5) ? peek(razon, 112 + wrap(nueva, 0, 12), 0) : mood);
	poke(vmoo, (junta > 0.5) ? 5 : fila, best);
	poke(vhit, 1, best);
	poke(vdes, 0, best);
	poke(vsoc, socio, best);
	poke(vtw, 0, best);
	poke(vtwt, 0, best);
	falta = (1 - retf) * tret;
	falta = (falta < 0.4 * tret) ? falta + tret : falta;
	poke(vlam, twopi / falta, best);
	poke(vpfb, falta * sr, best);
	for (n = 0; n < 8; n = n + 1) {
		poke(qr, (n == 0) ? 1 : 0, best * 8 + n);
		poke(qi, 0, best * 8 + n);
	}
}


ct = ctl + 1;
ct = (ct > 63) ? 0 : ct;
ctl = ct;
clo = clo + (cloud - clo) * 0.0004;
cloe = clo;
if (decohere > 0.0001) {
	ddf = decohere * clamp((nact - 1) / 5, 0, 1) * 0.85;
	cloe = clo * (1 - ddf);
}
dlo = dlo + (dissolve - dlo) * 0.0004;
colz = colz + (color - colz) * 0.0006;
volz = volz + (vol - volz) * 0.0006;
spz = spz + (space - spz) * 0.0006;
prob = 0;
tira = 0;
elig = 0;
suma = 0;
lam = 0;
dts = 64 / sr;
dq = 0;
jj = 0;
kk = 0;
eti = 0;
nrm = 1;
fb = 0;
ga = 0;
gob = 0;
decq = 0;
sf = 0;
edd = 0;
ob2 = 0;
fff = 0;
pesa = 0;
escf = 1;
hsh = 0;
ddf = 0;
centsAmt = max(0, (0.5 - uncert) * 2) * 35;
if (mide > 0.5) {
	psrc = 0 - 1;
	psel = 0;
	for (v = 0; v < 6; v = v + 1) {
		qsue = peek(vsue, v);
		if (peek(vest, v) > 0.5 && peek(vedad, v) > 0.03 * sr && (qsue < 0.5 || sost > 0.5 || keep > 0.5)) {
			corr = 0 - 1;
			
			if (entangle > 0.5 && psrc >= 0 && (noise() * 0.5 + 0.5) < entamt) {
				srat = peek(razon, peek(vmoo, psrc) * 8 + psel, 0);
				if (entmode < 0.5) {
					corr = psel;
				} else if (entmode < 1.5) {
					corr = 7 - psel;
				} else {
					tgt = (entmode < 2.5) ? srat * 1.5 : srat * 2;
					bestj = 0;
					bd = 1000000;
					for (n = 0; n < 8; n = n + 1) {
						dd2 = abs(peek(razon, peek(vmoo, v) * 8 + n, 0) - tgt);
						if (dd2 < bd) {
							bd = dd2;
							bestj = n;
						}
					}
					corr = bestj;
				}
			}
			if (corr >= 0) {
				elig = corr;
				psrc = 0 - 1;
			} else {
				
				if (interfere > 0.0001) {
					total = 0;
					for (n = 0; n < 8; n = n + 1) {
						ix = v * 8 + n;
						th = twopi * n * 0.25;
						pn = (peek(qr, ix) * peek(qr, ix) + peek(qi, ix) * peek(qi, ix)) * (1 + interfere * interfere + 2 * interfere * cos(th));
						poke(pbuf, pn, n);
						total = total + pn;
					}
					tira = (noise() * 0.5 + 0.5) * 0.99999 * total;
					elig = 7;
					suma = 0;
					for (n = 0; n < 8; n = n + 1) {
						if (tira >= suma && tira < suma + peek(pbuf, n)) {
							elig = n;
						}
						suma = suma + peek(pbuf, n);
					}
				} else {
					tira = (noise() * 0.5 + 0.5) * 0.99999;
					elig = 7;
					suma = 0;
					for (n = 0; n < 8; n = n + 1) {
						ix = v * 8 + n;
						prob = peek(qr, ix) * peek(qr, ix) + peek(qi, ix) * peek(qi, ix);
						if (tira >= suma && tira < suma + prob) {
							elig = n;
						}
						suma = suma + prob;
					}
				}
				psrc = v;
				psel = elig;
			}
			escf = 1;
			if (tunesc > 0.0001) {
				hsh = wrap(sin(musT * 12.9898 + v * 7.233 + elig * 3.17 + serie * 0.113) * 43758.5453, 0, 1);
				if (hsh < tunesc) {
					escf = (hsh < tunesc * 0.5) ? 1.0594631 : 0.9438743;
				}
			}
			poke(vesc, escf, v);
			for (n = 0; n < 8; n = n + 1) {
				poke(qr, (n == elig) ? 1 : 0, v * 8 + n);
				poke(qi, 0, v * 8 + n);
			}
			poke(vhit, 1, v);
			poke(vdes, 0, v);
			poke(vcli, 0, v);
			
			if (centsAmt > 0) {
				poke(vdet, noise() * centsAmt, v);
			}
				
				if (corre > 0.5) {
					qlce = peek(vlce, v);
					emitir = (obsdiv > 64) ? (((elig + 1) != qlce) ? 1 : 0) : 1;
					if (emitir > 0.5) {
						eslot = wrap(capN, 0, 256) * 6;
						poke(caps, musT, eslot);
						poke(caps, v, eslot + 1);
						poke(caps, 0, eslot + 2);
						poke(caps, peek(vnot, v), eslot + 3);
						poke(caps, peek(razon, peek(vmoo, v) * 8 + elig, 0) * peek(vesc, v), eslot + 4);
						poke(caps, peek(vvel, v), eslot + 5);
						capN = capN + 1;
						poke(caps, capN, 1540);
						poke(vlce, elig + 1, v);
					}
				}
		}
	}
}
if (wrap(ct, 0, 8) == 0 && ct < 48) {
	v = ct / 8;
	if (peek(vest, v) > 0.5) {
		edd = peek(vedad, v);
		poke(vdes, peek(vdes, v) + dts, v);
		if (edd > peek(vpfb, v)) {
			poke(vlam, twopi / tret, v);
		}
		
		lam = peek(vlam, v) * dts;
		sf = sin(cloe * pi * 0.5);
		fb = cos(cloe * pi * 0.5);
		for (n = 0; n < 8; n = n + 1) {
			ix = v * 8 + n;
			jj = (n > 0) ? sqrt(n * (8 - n)) * 0.5 * peek(qi, ix - 1) : 0;
			kk = (n < 7) ? sqrt((n + 1) * (7 - n)) * 0.5 * peek(qi, ix + 1) : 0;
			poke(sr0, peek(qr, ix) + lam * (sf * (jj + kk) + fb * n * peek(qi, ix)), ix);
		}
		nrm = 0;
		for (n = 0; n < 8; n = n + 1) {
			ix = v * 8 + n;
			jj = (n > 0) ? sqrt(n * (8 - n)) * 0.5 * peek(sr0, ix - 1) : 0;
			kk = (n < 7) ? sqrt((n + 1) * (7 - n)) * 0.5 * peek(sr0, ix + 1) : 0;
			dq = peek(qi, ix) - lam * (sf * (jj + kk) + fb * n * peek(sr0, ix));
			poke(qi, dq, ix);
			poke(qr, peek(sr0, ix), ix);
			nrm = nrm + dq * dq + peek(sr0, ix) * peek(sr0, ix);
		}
		nrm = 1 / sqrt(max(0.0001, nrm));
		
		poke(vcli, wrap(peek(vcli, v) + bpm / 60 * dts * ((obsdiv > 4 && obsdiv < 64) ? obsdiv / 4 : 0.5), 0, 1), v);
		poke(cel, cos(twopi * peek(vcli, v)), v);
		poke(sel, sin(twopi * peek(vcli, v)), v);
		poke(vhit, peek(vhit, v) * exp(0 - dts / ((obsdiv > 0) ? clamp(240 / bpm / obsdiv * 0.7, 0.05, 0.4) : 0.6)), v);
		
		if (vuelta < 0.5) {
			iz = v * 24;
			poke(vista, peek(vnot, v), iz, 0);
			poke(vista, peek(vgan, v), iz + 1, 0);
			poke(vista, peek(cel, v), iz + 2, 0);
			for (n = 0; n < 8; n = n + 1) {
				poke(vista, peek(qr, v * 8 + n), iz + 3 + n, 0);
				poke(vista, peek(qi, v * 8 + n), iz + 11 + n, 0);
			}
			poke(vista, peek(vmoo, v), iz + 19, 0);
			poke(vista, peek(vdes, v), iz + 20, 0);
			poke(vista, peek(vsoc, v), iz + 21, 0);
			poke(vista, edd / sr, iz + 22, 0);
			poke(vista, 1 + ((peek(vsoc, v) >= 0) ? peek(vtw, max(0, peek(vsoc, v))) : 0), iz + 23, 0);
		}
		
		ga = 1;
		if (peek(vsoc, v) >= 0) {
			tt = edd / sr;
			decq = exp(0 - tt / (0.06 + 0.5 * tunnel));
			gob = cos(pi * tt * bpm / 60 * ((tunnel > 0.66) ? 2 : 3) * 0.5);
			ga = 1 - (gob * gob * decq + (1 - decq) * 0.45 * tunnel * tunnel);
			ga = max(0, ga);
			k = peek(vsoc, v);
			if (peek(vsue, v) > 0.5 || edd > 6 * sr) {
				poke(vsoc, -1, v);
				poke(vtwt, 0, k);
			} else {
				poke(vtwt, sqrt(1 - ga), k);
			}
			ga = sqrt(ga);
		}
		poke(vtw, peek(vtw, v) + (peek(vtwt, v) - peek(vtw, v)) * 0.12, v);
		
		uu = peek(venv, v);
		if (peek(vsue, v) > 0.5 && sost < 0.5 && keep < 0.5) {
			uu = uu * exp(0 - dts / max(0.004, soltar * 0.00035));
		} else {
			uu = min(1, uu + dts / max(0.002, ataque * 0.001));
		}
		poke(venv, uu, v);
		uu = max(uu * ga, peek(vtw, v) * 0.9);
		ob2 = (obsdiv > 0) ? 0.35 + 0.65 * peek(vhit, v) : 1;
		uu = uu * ob2 * peek(vvel, v);
		poke(vgai, (uu - peek(vgan, v)) / 64, v);
		if (peek(vsue, v) > 0.5 && peek(venv, v) < 0.0004 && peek(vtw, v) < 0.0006 && peek(vgan, v) < 0.0008) {
			poke(vest, 0, v);
			poke(vista, 0, v * 24 + 23, 0);
		}
		poke(vdet, peek(vdet, v) * exp(0 - dts / 0.05), v);
		fff = peek(vfre, v) * pow(2, bend / 12) * pow(2, peek(vdet, v) / 1200) * peek(vesc, v);
		poke(vpas, fff / sr, v);
		eti = peek(vmoo, v) * 8;
		edS = edd / sr;
		tsel = timbre; tamt = timbamt; tmk = (tsel < 0.5) ? 1 : (tsel < 1.5) ? 1.0 : (tsel < 2.5) ? 0.71 : 1.5;
		suav = (tsel > 1.5 && tsel < 2.5) ? 64 + tamt * 160 : 64;
		for (n = 0; n < 8; n = n + 1) {
			ix = v * 8 + n;
			tt = fff * peek(razon, eti + n, 0);
			poke(inc, tt / sr, ix);
			pesa = pow(max(0.0001, tt / fff), -0.3) * clamp(2 - tt / 5000, 0, 1);
			tmul = tmk;
			if (tsel > 0.5 && tsel < 1.5) {
				tmul = tmk * max(0, 1 + tamt * 1.15 * cos(twopi * (orbf + n * 0.125)));
			} else if (tsel > 1.5 && tsel < 2.5) {
				tmul = tmk * max(0, (1 + tamt * (1.3 * pow(max(0.0001, tt / fff), 0.3) - 1)) * (1 + tamt * 0.22 * sin(twopi * (fdrift * (0.6 + n * 0.17)))));
			} else if (tsel > 2.5) {
				tmul = tmk * exp(0 - edS * tamt * (0.4 + n * 0.9));
			}
			pesa = pesa * tmul;
			poke(gsi, clamp((sr * 0.4 / tt - 6) * 0.5, 0, 7), ix);
			poke(lib1, clamp((sr * 0.45 / tt - 5) / 7, 0, 1), ix);
			poke(lib2, clamp((sr * 0.45 / tt - 4) / 5, 0, 1), ix);
			poke(dr, (peek(ar, ix) * 0.6 + peek(qr, ix) * nrm * pesa * 0.4 - peek(ar, ix)) / suav, ix);
			poke(di, (peek(ai, ix) * 0.6 + peek(qi, ix) * nrm * pesa * 0.4 - peek(ai, ix)) / suav, ix);
		}
	}
}
if (ct == 49) {
	vuelta = (vuelta >= 7) ? 0 : vuelta + 1;
	poke(vista, retf, 144, 0);
	poke(vista, sqrt(e1r * e1r + e1i * e1i), 145, 0);
}

if (ct == 50) {
	uu = 1;
	ww = 1;
	zz = 0;
	yy = 0;
	jj = 1;
	kk = 1;
	for (m = 1; m < 9; m = m + 1) {
		sf = exp(0 - m * m / max(0.0004, dlo * dlo * 4.5));
		fb = exp(0 - m * m / max(0.0004, dlo * dlo * 26));
		tt = twopi * m * wrap(retf * 8 * retb, 0, 1);
		dq = twopi * wrap(m * m * retf, 0, 1);
		uu = uu + 2 * sf * cos(tt) * cos(dq);
		zz = zz + 2 * sf * cos(tt) * sin(dq);
		ww = ww + 2 * fb * cos(tt) * cos(dq);
		yy = yy + 2 * fb * cos(tt) * sin(dq);
		jj = jj + 2 * sf * sf;
		kk = kk + 2 * fb * fb;
	}
	jj = pow(jj, -0.66);
	kk = pow(kk, -0.66);
	g0r = (uu * jj - e0r) / 64;
	g0i = (zz * jj - e0i) / 64;
	g1r = (ww * kk - e1r) / 64;
	g1i = (yy * kk - e1i) / 64;
}
e0r = e0r + g0r;
e0i = e0i + g0i;
e1r = e1r + g1r;
e1i = e1i + g1i;


sl = 0;
ss = 0;
viv = 0;
acu = 0;
vl = 0;
vr = 0;
gv = 0;
cc = 0;
sn = 0;
c2 = 0;
s2 = 0;
fr = 0;
i0 = 0;
bri = 0;
bet = 0;
arg = 0;
pk = 0;
cr = 0;
cim = 0;
ore = 0;
oim = 0;
er = 0;
ei = 0;
cv = 0;
sv = 0;
clz = blo + (climb - blo) * 0.0004;
blo = clz;
for (v = 0; v < 6; v = v + 1) {
	if (peek(vest, v) > 0.5) {
		viv = viv + 1;
		acu = acu + min(1, peek(vgan, v) * peek(vgan, v) * 1.6);
		poke(vedad, peek(vedad, v) + 1, v);
		gv = peek(vgan, v) + peek(vgai, v);
		poke(vgan, gv, v);
		cv = peek(cel, v);
		sv = peek(sel, v);
		bri = clamp(colz * 0.7 + peek(vhit, v) * 0.35 * (0.3 + colz), 0, 1);
		tt = wrap(peek(vfas, v) + peek(vpas, v), 0, 1);
		poke(vfas, tt, v);
		uu = sin(twopi * tt) * 0.28 * gv;
		vl = uu;
		vr = uu;
		for (n = 0; n < 8; n = n + 1) {
			ix = v * 8 + n;
			uu = peek(ar, ix) + peek(dr, ix);
			ww = peek(ai, ix) + peek(di, ix);
			poke(ar, uu, ix);
			poke(ai, ww, ix);
			tt = wrap(peek(fas, ix) + peek(inc, ix), 0, 1);
			poke(fas, tt, ix);
			if (abs(uu) + abs(ww) > 0.004) {
				bet = bri * peek(lib1, ix);
				fr = tt * 1024;
				i0 = floor(fr);
				fr = fr - i0;
				cr = mix(mix(peek(tabr, i0), peek(tabr, i0 + 1), fr), mix(peek(tabr, i0 + 1025), peek(tabr, i0 + 1026), fr), bet);
				cim = mix(mix(peek(tabi, i0), peek(tabi, i0 + 1), fr), mix(peek(tabi, i0 + 1025), peek(tabi, i0 + 1026), fr), bet);
				if (clz > 0.004) {
					
					cc = cos(twopi * tt);
					sn = sin(twopi * tt);
					bet = min(clz * 8, peek(gsi, ix));
					arg = 2 * twopi * tt + bet * (sn - (sn * cv - cc * sv));
					pk = exp(1.5 * (cc - 1)) * clz * 1.5 * peek(lib2, ix);
					cr = cr * (1 - 0.45 * clz) + pk * cos(arg);
					cim = cim * (1 - 0.45 * clz) + pk * sin(arg);
				}
				er = (n < 4) ? e0r : e1r;
				ei = (n < 4) ? e0i : e1i;
				c2 = uu * er - ww * ei;
				s2 = uu * ei + ww * er;
				ore = cr * c2 - cim * s2;
				oim = cr * s2 + cim * c2;
				pesa = 0.15 + n * 0.13;
				vl = vl + (ore + oim * pesa) * gv * 0.5;
				vr = vr + (ore - oim * pesa) * gv * 0.5;
			}
		}
		sl = sl + vl;
		ss = ss + vr;
	}
}
nact = viv;

norz = norz + (1 / sqrt(max(1, acu)) - norz) * 0.0006;
sl = sl * norz * 0.42;
ss = ss * norz * 0.42;


ein = (sl + ss) * 0.5;
za = da.read(0.0297 * sr);
zb = db.read(0.0371 * sr);
zc = dc.read(0.0411 * sr);
zd = dd.read(0.0437 * sr);
fbk = 0.72 + spz * 0.2;
rcl = fixdenorm(rcl + (za - rcl) * 0.45);
rcr = fixdenorm(rcr + (zb - rcr) * 0.45);
ulx = fixdenorm(ulx + (zc - ulx) * 0.45);
urx = fixdenorm(urx + (zd - urx) * 0.45);
h1 = (rcl + rcr + ulx + urx) * 0.5;
da.write(sl + (rcl - h1) * fbk);
db.write(ss + (rcr - h1) * fbk);
dc.write(ein + (ulx - h1) * fbk);
dd.write((sl - ss) * 0.5 + (urx - h1) * fbk);
sl = sl + (za - zc) * spz * 0.42;
ss = ss + (zb - zd) * spz * 0.42;


kk = exp(0 - 1 / (0.012 * sr));
yl1 = fixdenorm(sl - xl1 + kk * yl1);
xl1 = sl;
yr1 = fixdenorm(ss - xr1 + kk * yr1);
xr1 = ss;
sl = yl1 * volz * 2;
ss = yr1 * volz * 2;
sl = (abs(sl) > 0.6) ? sign(sl) * (0.6 + 0.35 * tanh((abs(sl) - 0.6) / 0.35)) : sl;
ss = (abs(ss) > 0.6) ? sign(ss) * (0.6 + 0.35 * tanh((abs(ss) - 0.6) / 0.35)) : ss;
out1 = sl;
out2 = ss;
out3 = viv;
out4 = retf;
out5 = sqrt(e1r * e1r + e1i * e1i);

da.commit();
db.commit();
dc.commit();
dd.commit();
return [out1, out2, +out3, out4, out5, out6, out7, out8];
}
return {P: __P, tick, D:{qr,qi,vest,vnot,vgan,cel,sel,vmoo,vdes,vsoc,vtw,vedad}};
};
const RAZON=[1,3/2,2,12/5,3,18/5,4,9/2, 1,3/2,2,5/2,3,15/4,4,9/2, 1,3/2,2,9/4,3,4,9/2,6,
1,3/2,2,3,4,3/2,6,3, 1,2,1.003,4,2.004,8,4.006,2, 1,2,1.003,2.004,4,1.002,4.006,2.003,
1,3/2,2,12/5,3,18/5,4,6, 1,3/2,2,5/2,3,32/9,4,9/2, 1,2,12/5,32/9,4,24/5,2,64/9,
1,9/8,5/4,3/2,5/3,2,9/4,5/2,
1,4/3,16/9,2,8/3,32/9,4,16/3,
1,1.122462,1.259921,1.414214,1.587401,1.781797,2,2.244924,
1,1.059463,1.122462,1.189207,1.259921,1.334840,1.414214,1.498307,
1,5/4,3/2,15/8,2,5/2,3,4];

// que parientes le tocan a cada nota para no salirse de la escala (grados de 0 a 11 desde la raiz)
function filaEn(nota, raiz, escala) {
  const t = d => escala.includes(((nota - raiz + d) % 12 + 12) % 12);
  if (!t(0)) return 4;
  if (!t(7)) return t(3) && t(10) ? 8 : 4;
  if (t(4)) return t(11) && t(2) ? 1 : t(10) && t(2) ? 7 : 3;
  if (t(3)) return t(10) ? (t(2) ? 0 : 6) : 3;
  return 3;
}
class Nucleo {
  suelta(n) { this.pend.push(n * 256); }
  mete(n, v) { this.pend.push(n * 256 + v + (this.m.P.mood < 0 ? (filaEn(n, 9, [0, 2, 3, 5, 7, 8, 10]) + 1) * 32768 : 0)); }

  constructor(sr) {
    this.sr = sr; this.cola = new Float64Array(128);
    this.m = crearMotor(sr, { uq_ev: this.cola, uq_ratio: this.rz = Float64Array.from(RAZON) });
    this.h = -1; this.m.P.head = -1; this.m.tick(0); this.pend = []; this.pos = 0; this.barra = 0; this.bpm = 118;
    this.beat = false; this.frase = null; this.i = 0; this.paso = -1; this.ta = 0; this.kick = 1e9; this.hat = 1e9; this.clap = 1e9; this.log = 1e9; this.lf = 55; this.hz = 0; this.duck = 0; this.sonando = [];
  }
  msg(d) {
    if (d.p) for (const k in d.p) { this.m.P[k] = d.p[k]; if (k === 'bpm') this.bpm = d.p[k]; }
    if (d.acorde) for (let i = 0; i < 8; i++) this.rz[104 + i] = d.acorde[i];
    if (d.on) this.mete(d.on[0], d.on[1]);
    if (d.off != null) this.pend.push(d.off * 256);
    if ('beat' in d || 'frase' in d) {
      const antes = this.beat || this.frase;
      if ('beat' in d) this.beat = d.beat;
      if ('frase' in d) { for (const n of this.sonando) this.pend.push(n * 256); this.sonando = []; this.frase = d.frase; }
      if (!antes || (d.frase && !this.beat)) { this.pos = 0; this.barra = 0; this.paso = -1; }
    }
  }
  render(L, R) {
    const m = this.m, sr = this.sr, corre = this.beat || this.frase;
    for (let i = 0; i < L.length; i++) {
      let fase = this.ta;
      if (corre) {
        const p = Math.floor(this.pos * 16);
        if (p !== this.paso) {
          this.paso = p; const abs = this.barra * 16 + p;
          if (this.beat) {
            if (p % 4 === 0) this.kick = 0;
            if (p % 4 === 2) this.hat = 0;
            if (p === 4 || p === 12) this.clap = 0;
            const g = { 3: 55, 6: 55, 10: 65.4, 14: 49 }[p]; if (g) { this.log = 0; this.lf = g; }
          }
          if (this.frase) { const f = this.frase; for (const e of f.n) { const t = abs % f.largo; if ((e[0] + e[1]) % f.largo === t) { this.pend.push(e[2] * 256); this.sonando = this.sonando.filter(x => x !== e[2]); } }
            for (const e of f.n) if (e[0] === abs % f.largo) { this.mete(e[2], e[3] || 96); this.sonando.push(e[2]); } }
        }
        fase = this.pos; m.P.barn = this.barra;
      }
      if (this.pend.length) { this.h = (this.h + 1) & 127; this.cola[this.h] = this.pend.shift(); m.P.head = this.h; }
      const o = m.tick(fase); let l = o[0], r = o[1]; this.rr = o[3]; this.ee = o[4];
      this.ta = fase;
      if (corre) { this.pos += this.bpm / 240 / sr; if (this.pos >= 1) { this.pos -= 1; this.barra = (this.barra + 1) % 64; } }
      let b = 0;
      if (this.kick < sr * .4) { const t = this.kick++ / sr; b += Math.sin(2 * Math.PI * (46 * t + 5.5 * (1 - Math.exp(-t * 28)))) * Math.exp(-t * 9) * .5; this.duck = Math.exp(-t * 11) * .45; } else this.duck = 0;
      if (this.log < sr * .5) { const t = this.log++ / sr; b += Math.tanh(2 * Math.sin(2 * Math.PI * this.lf * t + 1.6 * Math.exp(-t * 14) * Math.sin(2 * Math.PI * this.lf * 2 * t))) * Math.min(1, t * 300) * Math.exp(-t * 7) * .16; }
      const w = Math.random() * 2 - 1, hp = w - this.hz; this.hz = w;
      if (this.hat < sr * .1) b += hp * Math.exp(-this.hat++ / sr * 60) * .05;
      if (this.clap < sr * .2) b += hp * Math.exp(-this.clap++ / sr * 26) * .06;
      const d = 1 - this.duck; L[i] = Math.max(-1, Math.min(1, l * d * .8 + b)); R[i] = Math.max(-1, Math.min(1, r * d * .8 + b));
    }
  }
  estado() {
    const D = this.m.D, v = [];
    for (let k = 0; k < 6; k++) if (D.vest[k] > .5) { const s = D.vsoc[k]; v.push([D.vnot[k], D.vgan[k], D.cel[k], Array.from(D.qr.slice(k * 8, k * 8 + 8)), Array.from(D.qi.slice(k * 8, k * 8 + 8)), D.vmoo[k], D.vdes[k], s >= 0 && D.vest[s] > .5 ? D.vnot[s] : -1, s >= 0 ? D.vtw[s] : 0, D.vedad[k] / this.sr, k]); }
    return { v, r: this.rr, e: this.ee, paso: this.beat || this.frase ? this.pos : -1 };
  }
}
G.UQNucleo = Nucleo; G.UQRazon = RAZON;
if (typeof registerProcessor === 'function') registerProcessor('uq', class extends AudioWorkletProcessor {
  constructor() { super(); this.n = new Nucleo(sampleRate); this.c = 0; this.port.onmessage = e => this.n.msg(e.data); }
  process(_, o) { this.n.render(o[0][0], o[0][1] || o[0][0]); if (++this.c % 12 === 0) this.port.postMessage(this.n.estado()); return true; }
});

})(globalThis);

