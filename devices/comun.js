// Un solo contexto de audio y bucles de varias partes a la vez. Cada archivo trae 0,1 s de mas a cada lado, copiados del
// otro extremo: asi el bucle cierra bien aunque el navegador corra un poco el inicio del mp3.
const Son = (() => {
  let ctx, fin, an, act = null; const guard = new Map();
  const abre = () => { if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); an = ctx.createAnalyser(); an.fftSize = 512; fin = ctx.createGain(); fin.connect(an); an.connect(ctx.destination); } ctx.resume(); return ctx; };
  const trae = u => { if (!guard.has(u)) { const p = fetch(u).then(r => { if (!r.ok) throw Error(u); return r.arrayBuffer(); }).then(b => new Promise((s, n) => abre().decodeAudioData(b, s, n))); p.catch(() => guard.delete(u)); guard.set(u, p); } return guard.get(u); };
  const para = () => { if (act) { const a = act; act = null; a.g.gain.setTargetAtTime(0, ctx.currentTime, .015); setTimeout(() => a.s.forEach(x => { try { x.stop(); } catch (e) { } }), 120); } };
  const bucle = (bufs, ciclo, vol, desde = 0) => { para(); const t = ctx.currentTime + .05, g = ctx.createGain(); g.connect(fin); const gs = vol.map(v => { const x = ctx.createGain(); x.gain.value = v; x.connect(g); return x; });
    const s = bufs.map((b, i) => { const x = ctx.createBufferSource(); x.buffer = b; x.loop = true; x.loopStart = .1; x.loopEnd = .1 + ciclo; x.connect(gs[i]); x.start(t, .1 + desde); return x; }); act = { s, g, gs, t0: t - desde, ciclo }; };
  return { abre, trae, para, bucle, get ctx() { return ctx; }, get sal() { return fin; }, get an() { return an; }, get suena() { return !!act; }, vol: (i, v) => act && act.gs[i].gain.setTargetAtTime(v, ctx.currentTime, .012), get t() { return act ? Math.max(0, ctx.currentTime - act.t0) % act.ciclo : 0; } };
})();
const ev = n => { try { window.clarity && clarity('event', n); window.bashiTrack && bashiTrack(n); } catch (e) { } }, quieta = matchMedia('(prefers-reduced-motion:reduce)').matches, $ = i => document.getElementById(i);
const dehex = s => { const o = new Float32Array(s.length / 2); for (let i = 0; i < o.length; i++) o[i] = parseInt(s.substr(i * 2, 2), 16) / 255; return o; };
const lienzo = c => { const w = c.clientWidth, h = c.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (c.width != Math.round(w * d) || c.height != Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return [g, w, h]; };
document.addEventListener('click', e => { const a = e.target.closest('a[href*="gumroad"]'); if (a) ev('clic_tienda'); });
let _s5 = 0, _s9 = 0; addEventListener('scroll', () => { const r = (scrollY + innerHeight) / document.documentElement.scrollHeight; if (r > .5 && !_s5) { _s5 = 1; ev('scroll_50'); } if (r > .9 && !_s9) { _s9 = 1; ev('scroll_90'); } }, { passive: true });
document.addEventListener('visibilitychange', () => { if (document.hidden) document.dispatchEvent(new Event('calla')); });
document.querySelectorAll('[data-hasta]').forEach(e => { if (Date.now() > Date.parse(e.dataset.hasta)) e.hidden = true; });
