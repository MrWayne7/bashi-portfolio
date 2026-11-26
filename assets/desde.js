/* BASHI v39 · precios "desde" en la moneda del visitante (misma lógica que app.js) */
(function(){
  var FX={usd:1,dop:59,cop:3150};
  var BASE={"Edición de video":97,"Creación de video":297,"Mensualidad de contenido":547,"Fotografía":127,"Páginas web":397,"Productos digitales":14};
  function fmt(u,m,c){var v=u*m*FX[c];
    if(c==="usd")return "US$"+Math.round(v).toLocaleString("en-US");
    if(c==="dop")return "RD$"+(Math.round(v/10)*10).toLocaleString("en-US");
    return "$"+(Math.round(v/1000)*1000).toLocaleString("es-CO")+" COP";}
  function paint(min,m,c){
    var els=document.querySelectorAll("[data-desde]");
    for(var i=0;i<els.length;i++){var e=els[i],g=e.getAttribute("data-desde");
      if(min[g]!=null) e.textContent=fmt(min[g],m,c)+(e.getAttribute("data-per")||"");}
  }
  paint(BASE,1,"usd");
  try{
    fetch("/api/pricing",{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(d){
      if(!d)return;
      var min={};for(var k in BASE)min[k]=BASE[k];
      if(Array.isArray(d.pricing)){d.pricing.forEach(function(gr){
        if(!gr||!Array.isArray(gr.items))return;var lo=null;
        gr.items.forEach(function(it){if(typeof it.usd==="number"&&(lo===null||it.usd<lo))lo=it.usd});
        if(lo!==null)min[gr.g]=lo;});}
      var R=d.regions||{},reg=R[(d.country||"").toUpperCase()]||R["default"]||{mult:1,cur:"usd"};
      var m=(typeof reg.mult==="number")?reg.mult:1,c=(reg.cur&&FX[reg.cur])?reg.cur:"usd";
      paint(min,m,c);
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
