/* BASHI v57 · precios "desde" por grupo y precio por paquete.
   Colombia: precios fijos en pesos (CO, abajo). No se convierten desde dólares y no dependen del panel.
   Los demás países, o si falla la API: la lista en dólares. */
(function(){
  var FX={usd:1,dop:59,cop:3150};
  var BASE={"Videoclips": 697, "Edición de video": 97, "Creación de video": 297, "Mensualidad de contenido": 547, "Fotografía": 127, "Páginas web": 397, "Productos digitales": 14};
  var ITEMS={"Videoclips|Performance": {"usd": 697, "per": "", "from": true}, "Videoclips|Performance con historia": {"usd": 1197, "per": "", "from": true}, "Videoclips|Lanzamiento completo": {"usd": 1997, "per": "", "from": true}, "Edición de video|Reel único": {"usd": 97, "per": "", "from": false}, "Edición de video|Pack 4 reels": {"usd": 297, "per": "", "from": false}, "Edición de video|Pack 8 reels": {"usd": 547, "per": "", "from": false}, "Creación de video|Orgánico": {"usd": 297, "per": "", "from": false}, "Creación de video|Cinematográfico": {"usd": 547, "per": "", "from": false}, "Creación de video|Pack 4 videos": {"usd": 1797, "per": "", "from": false}, "Mensualidad de contenido|Starter": {"usd": 547, "per": "/mes", "from": false}, "Mensualidad de contenido|Pro": {"usd": 847, "per": "/mes", "from": false}, "Mensualidad de contenido|Studio": {"usd": 1497, "per": "/mes", "from": false}, "Fotografía|Retrato Express": {"usd": 127, "per": "", "from": false}, "Fotografía|Sesión Pro": {"usd": 247, "per": "", "from": false}, "Fotografía|Producto / Marca": {"usd": 297, "per": "", "from": false}, "Fotografía|Evento": {"usd": 447, "per": "", "from": true}, "Páginas web|Landing · 1 página": {"usd": 397, "per": "", "from": false}, "Páginas web|Sitio multi-sección": {"usd": 747, "per": "", "from": false}, "Páginas web|Premium · a medida": {"usd": 1497, "per": "", "from": false}, "Páginas web|Mantenimiento": {"usd": 47, "per": "/mes", "from": false}, "Productos digitales|Presets / LUTs de color": {"usd": 17, "per": "", "from": false}, "Productos digitales|Plantillas de reels": {"usd": 14, "per": "", "from": false}, "Productos digitales|Overlays analógicos": {"usd": 14, "per": "", "from": false}, "Productos digitales|Beats / instrumentales": {"usd": 27, "per": "", "from": true}};
  var EN=document.documentElement.lang==="en";
  /* v = pesos, sin IVA. Lo que no tiene precio aquí sale como "Te lo cotizo". */
  var CO={
    desde:{"Videoclips":2500000,"Edición de video":120000,"Creación de video":900000,"Mensualidad de contenido":390000,"Fotografía":450000,"Páginas web":900000},
    items:{
      "Videoclips|Performance":{v:2500000,from:true},
      "Videoclips|Performance con historia":{v:5000000,from:true},
      "Edición de video|Reel único":{v:120000},
      "Fotografía|Evento":{v:600000,from:true,li:["Video y fotos","Video and photos"]}
    },
    /* tarjetas que solo salen en Colombia, antes de las demás del grupo */
    suma:{
      "Creación de video":[{n:"Comercial",nEn:"Commercial",v:900000,from:true,li:["Lo grabo y lo edito","Precio final según la idea"],liEn:["I shoot it and edit it","Final price depends on the idea"]}],
      "Fotografía":[{n:"Retratos del equipo",nEn:"Team portraits",v:450000,li:["Fotos de las personas de tu negocio"],liEn:["Photos of the people in your business"]}]
    },
    /* grupos que en Colombia tienen otra lista completa */
    cambia:{
      "Mensualidad de contenido":[
        {n:"Plan 1",v:390000,per:1,li:["2 reels","1 hora grabando","2 posts y 4 historias"],liEn:["2 reels","1 hour of shooting","2 posts and 4 stories"]},
        {n:"Plan 2",v:690000,per:1,li:["4 reels, uno por semana","4 posts y 8 historias"],liEn:["4 reels, one a week","4 posts and 8 stories"]},
        {n:"Plan 3",v:1350000,per:1,rec:true,li:["8 reels y 10 fotos","Dos visitas al mes","Una campaña en Meta"],liEn:["8 reels and 10 photos","Two visits a month","One Meta campaign"]},
        {n:"Plan 4",v:2450000,per:1,li:["12 reels y 20 fotos","Voy cada semana","Un video de marca"],liEn:["12 reels and 20 photos","A visit every week","One brand video"]},
        {n:"Plan 5",v:4300000,per:1,li:["20 reels y 40 fotos","Un comercial","Respondo tus mensajes"],liEn:["20 reels and 40 photos","One commercial","I answer your messages"]}
      ],
      "Páginas web":[
        {n:"Sencilla",nEn:"Simple",v:900000,li:["Una sola página con lo básico","Botón de WhatsApp"],liEn:["A single page with the basics","WhatsApp button"]},
        {n:"Completa",nEn:"Complete",v:1800000,li:["Todo el negocio: servicios, fotos, ubicación y preguntas"],liEn:["The whole business: services, photos, location and questions"]},
        {n:"Con 3D",nEn:"With 3D",v:3500000,li:["Más secciones, animación o 3D"],liEn:["More sections, animation or 3D"]},
        {n:"Mantenimiento",nEn:"Maintenance",li:["Cambios, soporte y actualizaciones"],liEn:["Changes, support and updates"]}
      ]
    }
  };
  function pesos(it,en){
    if(!it||!it.v)return en?"I\u2019ll quote it":"Te lo cotizo";
    return (it.from?(en?"from ":"desde "):"")+"$"+it.v.toLocaleString("es-CO")+(en?" COP":"")+(it.per?(en?"/month":"/mes"):"");
  }
  CO.pesos=pesos;window.BASHI_CO=CO;
  function fmt(u,m,c){var v=u*m*FX[c];
    if(c==="usd")return "US$"+Math.round(v).toLocaleString("en-US");
    if(c==="dop")return "RD$"+(Math.round(v/10)*10).toLocaleString("en-US");
    return "$"+(Math.round(v/1000)*1000).toLocaleString("es-CO")+" COP";}
  function paint(min,m,c){
    var els=document.querySelectorAll("[data-desde]");
    for(var i=0;i<els.length;i++){var e=els[i],g=e.getAttribute("data-desde");
      if(min[g]!=null) e.textContent=fmt(min[g],m,c)+per(e.getAttribute("data-per"));}
  }
  function paintItems(map,m,c){
    var els=document.querySelectorAll("[data-pk]");
    for(var i=0;i<els.length;i++){var e=els[i],k=e.getAttribute("data-pk"),it=map[k];
      if(!it)continue;
      e.textContent=(it.from?(EN?"from ":"desde "):"")+fmt(it.usd,m,c)+per(it.per);}
  }
  function per(p){return !p?"":EN&&p==="/mes"?"/month":p;}
  /* ---- Colombia ---- */
  function nodo(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;}
  function tarjeta(it,g){
    var d=nodo("div","pkc"+(it.rec?" rec":"")),n=(EN&&it.nEn)||it.n,ul=nodo("ul"),a=nodo("a","btn",EN?"Request this":"Pedir este");
    d.setAttribute("data-co-card","");
    if(it.rec)d.appendChild(nodo("span","tag",EN?"Recommended":"Recomendado"));
    d.appendChild(nodo("h3","",n));d.appendChild(nodo("div","pkp",pesos(it,EN)));
    ((EN&&it.liEn)||it.li).forEach(function(x){ul.appendChild(nodo("li","",x))});d.appendChild(ul);
    a.href="https://wa.me/573245026518?text="+encodeURIComponent(EN?"Hi BASHI, I came from your pricing page and I'm interested in \u00ab"+n+"\u00bb.":"Hola BASHI, vengo de la página de paquetes y me interesa \u00ab"+n+"\u00bb ("+g+").");
    a.target="_blank";a.rel="noopener";d.appendChild(a);return d;
  }
  /* data-cop="texto con {Grupo|Paquete}": en Colombia reemplaza el texto del elemento; afuera vuelve el original.
     data-cop-wa="mensaje" hace lo mismo con el mensaje de un enlace de WhatsApp. */
  function precioDe(k){
    var g=k.split("|"),l=(CO.cambia[g[0]]||[]).concat(CO.suma[g[0]]||[]),it=CO.items[k],i;
    for(i=0;i<l.length;i++)if(l[i].n===g[1])it=l[i];
    return it&&it.v?pesos({v:it.v},EN):pesos(null,EN);
  }
  function llena(s){return s.replace(/\{([^}]+)\}/g,function(_,k){return precioDe(k)});}
  function textos(si){
    var i,e,els=document.querySelectorAll("[data-cop]");
    for(i=0;i<els.length;i++){e=els[i];if(e._usd==null)e._usd=e.textContent;e.textContent=si?llena(e.getAttribute("data-cop")):e._usd;}
    els=document.querySelectorAll("[data-cop-wa]");
    for(i=0;i<els.length;i++){e=els[i];if(!e._usd)e._usd=e.getAttribute("href");
      e.setAttribute("href",si?e._usd.split("?")[0]+"?text="+encodeURIComponent(llena(e.getAttribute("data-cop-wa"))):e._usd);}
    CO.activo=si;document.dispatchEvent(new Event("bashi-pais"));
  }
  function colombia(si){
    textos(si);
    var i,els=document.querySelectorAll("[data-co-card],[data-co-li]");
    for(i=0;i<els.length;i++)els[i].remove();
    els=document.querySelectorAll("[data-co]");for(i=0;i<els.length;i++)els[i].hidden=!si;
    els=document.querySelectorAll("[data-grupo]");
    for(i=0;i<els.length;i++){
      var g=els[i].getAttribute("data-grupo"),cam=CO.cambia[g],nuevas=si&&(cam||CO.suma[g])||[],viejas=els[i].children,j;
      for(j=0;j<viejas.length;j++)viejas[j].style.display=si&&cam?"none":"";
      for(j=nuevas.length-1;j>=0;j--)els[i].insertBefore(tarjeta(nuevas[j],g),els[i].firstChild);
    }
    if(!si)return;
    els=document.querySelectorAll("[data-desde]");
    for(i=0;i<els.length;i++){var k=els[i].getAttribute("data-desde");els[i].textContent=pesos({v:CO.desde[k],per:!!els[i].getAttribute("data-per")},EN);}
    els=document.querySelectorAll("[data-pk]");
    for(i=0;i<els.length;i++){
      var it=CO.items[els[i].getAttribute("data-pk")];els[i].textContent=pesos(it,EN);
      var ul=it&&it.li&&els[i].parentNode.querySelector("ul");
      if(ul){var li=nodo("li","",it.li[EN?1:0]);li.setAttribute("data-co-li","");ul.insertBefore(li,ul.firstChild);}
    }
  }
  function dolares(){colombia(false);paint(BASE,1,"usd");paintItems(ITEMS,1,"usd");}
  /* La zona horaria solo evita el parpadeo mientras responde la API; el país lo decide la API. */
  var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}
  if(tz==="America/Bogota")colombia(true);else dolares();
  try{
    var corte=window.AbortController?new AbortController():null;
    if(corte)setTimeout(function(){corte.abort()},5000);
    fetch("/api/pricing",{cache:"no-store",signal:corte?corte.signal:undefined}).then(function(r){return r.ok?r.json():null}).then(function(d){
      if(!d)return dolares();
      if((d.country||"").toUpperCase()==="CO")return colombia(true);
      colombia(false);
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
    }).catch(dolares);
  }catch(e){dolares();}
  /* copiar textos (kit de prensa) */
  document.addEventListener("click",function(ev){
    var b=ev.target.closest&&ev.target.closest("[data-copy]");if(!b)return;
    var el=document.getElementById(b.getAttribute("data-copy"));if(!el)return;
    var txt=el.innerText;
    var done=function(){var o=b.textContent;b.textContent="Copiado ✓";setTimeout(function(){b.textContent=o},1600)};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,function(){});
  });
})();
