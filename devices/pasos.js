// Secuenciador de golpes sueltos: carga una carpeta de sonidos y pide los golpes de cada 1/16 un poco antes de que suenen.
const Pasos = (carpeta, n, bpm, largo, golpes) => {
  let bufs = null, reloj = 0, sig = 0, paso = 0, cola = [], viva = false;
  const trae = () => bufs ? Promise.resolve() : Promise.all([...Array(n)].map((_, i) => Son.trae(`${carpeta}/${i}.mp3`))).then(b => { bufs = b; });
  const da = (v, vol, t = Son.ctx.currentTime, pan = 0) => { if (!bufs) return; const x = Son.ctx, s = x.createBufferSource(), g = x.createGain(); s.buffer = bufs[v]; g.gain.value = vol; s.connect(g); if (pan && x.createStereoPanner) { const p = x.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(Son.sal); } else g.connect(Son.sal); s.start(Math.max(t, x.currentTime)); return s; };
  const o = { bpm, largo, trae, da, get suena() { return viva; }, get seis() { return 15 / o.bpm; },
    async toca() { Son.abre(); await trae(); if (viva) return; viva = true; paso = 0; sig = Son.ctx.currentTime + .08; cola = []; const f = () => { while (sig < Son.ctx.currentTime + .14) { golpes(paso, sig, o); cola.push([sig, paso]); if (cola.length > 40) cola.shift(); sig += o.seis; paso = (paso + 1) % o.largo; } }; f(); reloj = setInterval(f, 30); },
    para() { clearInterval(reloj); viva = false; },
    get aqui() { if (!viva) return -1; const t = Son.ctx.currentTime; let r = -1; for (const [a, p] of cola) if (a <= t) r = p + Math.min(.999, (t - a) / o.seis); return r; } };
  return o;
};
