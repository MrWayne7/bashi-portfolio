/* BASHI v49 · precios "desde" por grupo y precio por paquete, en la moneda del visitante */
(function(){
  var FX={usd:1,dop:59,cop:3150};
  var BASE={"Videoclips": 697, "Edición de video": 97, "Creación de video": 297, "Mensualidad de contenido": 547, "Fotografía": 127, "Páginas web": 397, "Productos digitales": 14};
  var ITEMS={"Videoclips|Performance": {"usd": 697, "per": "", "from": true}, "Videoclips|Performance con historia": {"usd": 1197, "per": "", "from": true}, "Videoclips|Lanzamiento completo": {"usd": 1997, "per": "", "from": true}, "Edición de video|Reel único": {"usd": 97, "per": "", "from": false}, "Edición de video|Pack 4 reels": {"usd": 297, "per": "", "from": false}, "Edición de video|Pack 8 reels": {"usd": 547, "per": "", "from": false}, "Creación de video|Orgánico": {"usd": 297, "per": "", "from": false}, "Creación de video|Cinematográfico": {"usd": 547, "per": "", "from": false}, "Creación de video|Pack 4 videos": {"usd": 1797, "per": "", "from": false}, "Mensualidad de contenido|Starter": {"usd": 547, "per": "/mes", "from": false}, "Mensualidad de contenido|Pro": {"usd": 847, "per": "/mes", "from": false}, "Mensualidad de contenido|Studio": {"usd": 1497, "per": "/mes", "from": false}, "Fotografía|Retrato Express": {"usd": 127, "per": "", "from": false}, "Fotografía|Sesión Pro": {"usd": 247, "per": "", "from": false}, "Fotografía|Producto / Marca": {"usd": 297, "per": "", "from": false}, "Fotografía|Evento": {"usd": 447, "per": "", "from": true}, "Páginas web|Landing · 1 página": {"usd": 397, "per": "", "from": false}, "Páginas web|Sitio multi-sección": {"usd": 747, "per": "", "from": false}, "Páginas web|Premium · a medida": {"usd": 1497, "per": "", "from": false}, "Páginas web|Mantenimiento": {"usd": 47, "per": "/mes", "from": false}, "Productos digitales|Presets / LUTs de color": {"usd": 17, "per": "", "from": false}, "Productos digitales|Plantillas de reels": {"usd": 14, "per": "", "from": false}, "Productos digitales|Overlays analógicos": {"usd": 14, "per": "", "from": false}, "Productos digitales|Beats / instrumentales": {"usd": 27, "per": "", "from": true}};
  function fmt(u,m,c){var v=u*m*FX[c];
    if(c==="usd")return "US$"+Math.round(v).toLocaleString("en-US");
    if(c==="dop")return "RD$"+(Math.round(v/10)*10).toLocaleString("en-US");
    return "$"+(Math.round(v/1000)*1000).toLocaleString("es-CO")+" COP";}
  function paint(min,m,c){
    var els=document.querySelectorAll("[data-desde]");
    for(var i=0;i<els.length;i++){var e=els[i],g=e.getAttribute("data-desde");
      if(min[g]!=null) e.textContent=fmt(min[g],m,c)+(e.getAttribute("data-per")||"");}
  }
  function paintItems(map,m,c){
    var els=document.querySelectorAll("[data-pk]");
    for(var i=0;i<els.length;i++){var e=els[i],k=e.getAttribute("data-pk"),it=map[k];
      if(!it)continue;
      e.textContent=(it.from?"desde ":"")+fmt(it.usd,m,c)+(it.per||"");}
  }
  paint(BASE,1,"usd"); paintItems(ITEMS,1,"usd");
  try{
    fetch("/api/pricing",{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(d){
      if(!d)return;
      var min={};for(var k in BASE)min[k]=BASE[k];
      var map={};for(var k2 in ITEMS)map[k2]=ITEMS[k2];
      if(Array.isArray(d.pricing)){d.pricing.forEach(function(gr){
        if(!gr||!Array.isArray(gr.items))return;var lo=null;
        gr.items.forEach(function(it){
          if(typeof it.usd==="number"){
            if(!it.per&&(lo===null||it.usd<lo))lo=it.usd;
            map[gr.g+"|"+it.n]={usd:it.usd,per:it.per||"",from:!!it.from};
          }});
        if(lo!==null)min[gr.g]=lo;});}
      var R=d.regions||{},reg=R[(d.country||"").toUpperCase()]||R["default"]||{mult:1,cur:"usd"};
      var m=(typeof reg.mult==="number")?reg.mult:1,c=(reg.cur&&FX[reg.cur])?reg.cur:"usd";
      paint(min,m,c); paintItems(map,m,c);
    }).catch(function(){});
  }catch(e){}
  /* copiar textos (kit de prensa) */
  document.addEventListener("click",function(ev){
    var b=ev.target.closest&&ev.target.closest("[data-copy]");if(!b)return;
    var el=document.getElementById(b.getAttribute("data-copy"));if(!el)return;
    var txt=el.innerText;
    var done=function(){var o=b.textContent;b.textContent="Copiado ✓";setTimeout(function(){b.textContent=o},1600)};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,function(){});
  });
})();
