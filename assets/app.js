/* BASHI · portada (v36). Antes estaba dentro de index.html. */
/* =============================================================
   DATA  ·  edita aqui para agregar / quitar trabajo
   kind:'video'|'photo' · category:'music-video'|'commercial'|'reel'|'photo'|'business'
   studio:'solo'|'ulloa' · country:'do'|'co'|'us'
   video -> yt:'YOUTUBE_ID' (start seg opcional) · photo -> img:'ruta.jpg'
   ============================================================= */

/* true  -> modo EDICION: muestra TODOS los slots, incluidos los vacios/placeholder.
   false -> modo PUBLICO: solo se ve el trabajo real terminado (nada roto ni de relleno). */
const SHOW_PLACEHOLDERS = false;

let DATA = [

  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"rIz4lr93gGY", start:5,  title:"La Rez15",      client:"Santa Mykah" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"R8JPsa1N-w0", start:19, title:"SS Levi",       client:"Essene" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"xHorjv-igc0", start:15, title:"Leyenda",       client:"YoungLoui" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"_Ny_21aMWP4", start:4,  title:"SDF",           client:"Essene" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"yP6GlEhjZVw", start:5,  title:"Genemys",       client:"Adonys X" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"APrKtISlAE8", start:3,  title:"HBC Session #1",client:"Adonys X" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"Pr-sK1fzX6Y", start:3,  title:"Alpha",         client:"Santa Mykah" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"DB5CcuSCP7c", start:2,  title:"Me Ignoras",    client:"Eney" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"mDZipgOg6pA",          title:"Microdosis",    client:"Santa Mykah" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"hcpFw-aToao",          title:"Lord Willing",  client:"Yablo" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"jTAPRuf_mls",          title:"Session #7",    client:"Dj Amstrong" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"U35yuUhOWH4", start:1,  title:"Don't Breathe", client:"Asian Doll" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"JRvomwh3A20",          title:"3+3+8",         client:"Oscar Salinas & Duvan Aikal" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"wlv4kxiBgoQ", start:30, title:"Blessed",       client:"Rich Miliano" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"d59kmbP46SE", start:3,  title:"We Outside",    client:"North West" },
  { kind:"video", category:"music-video", studio:"solo", country:"us", yt:"EOpuKQAAcYg",          title:"We Outside II", client:"North West" },

  { kind:"photo", category:"photo", studio:"solo", country:"do", img:"https://picsum.photos/seed/bashi1/700/900", title:"Retrato · RD" },
  { kind:"photo", category:"photo", studio:"solo", country:"co", img:"https://picsum.photos/seed/bashi2/800/600", title:"Calle · Bogota" },
  { kind:"photo", category:"photo", studio:"solo", country:"us", img:"https://picsum.photos/seed/bashi3/700/1000", title:"Editorial · Miami" },
  { kind:"photo", category:"photo", studio:"solo", country:"do", img:"https://picsum.photos/seed/bashi4/800/800", title:"Concierto · RD" },
  { kind:"photo", category:"photo", studio:"ulloa",country:"do", img:"https://picsum.photos/seed/bashi5/700/950", title:"Producto · Ulloa" },
  { kind:"photo", category:"photo", studio:"solo", country:"co", img:"https://picsum.photos/seed/bashi6/900/600", title:"Paisaje · Colombia" },
  { kind:"photo", category:"photo", studio:"solo", country:"us", img:"https://picsum.photos/seed/bashi7/700/900", title:"Moda · USA" },
  { kind:"photo", category:"photo", studio:"solo", country:"do", img:"https://picsum.photos/seed/bashi8/800/700", title:"Documental · RD" },
  // --- ULLOA MEDIA (YouTube Shorts) ---
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"IiZK0ZqbLNs", title:"KIKO EL CRAZY V02", client:"Kiko El Crazy" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"rzqLfuNP4ZQ", title:"CERVECERIA NACIONAL LONG V07", client:"Cerveceria Nacional" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"TFXP5JO9nOU", title:"Samsung Unpack V04", client:"Samsung" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"nQsNhLlpFzM", title:"4000 PESOS V02", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"s2Q324u1K50", title:"SAILY 1V1 VIDEO 02", client:"Saily" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"ROYCDLHkNfU", title:"CUANDO ESTOY LISTA   SAILY", client:"Saily" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"HTz5MySHkUI", title:"SAILY NADIE COMPRA MI CURSO", client:"Saily" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"7rfxNkOfV38", title:"EDUCADORAS 10 KV03", client:"Saily" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"3m2HnuwLeqQ", title:"SILEY UÑAS v02", client:"Saily" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"ambW66MU4PA", title:"LO QUE MAS ILUSION ME HACE   SAILY V04", client:"Saily" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"rILc0DZ4rHk", title:"EDUCADORAS 10K SAILY", client:"Saily" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"QHFidE3Jo7k", title:"ULTRA MX V03", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"lYUfa1mXno4", title:"FLAT B1", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"Lk22hmCGTRQ", title:"P20 V03", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"7mBQfZaSJoI", title:"SHUTTER", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"gOn6l74wGZ4", title:"70k", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"7ooAw43xDLk", title:"Modelo tirada en la escalera v1", client:"Hair Plus" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"aX7o5C68A14", title:"Mas les vale escuchar v3", client:"Hair Plus" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"2THFUpkN6Xg", title:"Billete en el piso v3", client:"Hair Plus" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"r2GGF8bTh_4", title:"LA RAZON POR LA QUE TRABAJAN", client:"Hair Plus" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"SiuLVVizZGM", title:"MI KIT IDEAL V2", client:"Hair Plus" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"a7IPW5EFGLc", title:"Productos Cayendo del Cielo v3", client:"Hair Plus" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"V30LuFq5kms", title:"PARTY KINGS MIAMI V02", client:"Partykings Miami" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"MoVLyLiNjj4", title:"SECUENCIA V6", client:"Visor Urbano" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"M2HviombevM", title:"TUDOR V07", client:"Tudor" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"IOlFUaoPnP8", title:"PATRICIA V04", client:"CCI" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"rldAxrpEWjM", title:"ONIL STUDIO V07", client:"Onil Studio" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"sHBSKmk-Ze8", title:"RD Javi Games Store V02", client:"RD Javi" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"0_MikwolPzI", title:"GABRIEL V04", client:"CCI" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"5Z9ouVNoEGk", title:"YUNIOR CUSTODIO V04", client:"CCI" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"Ymj07-EXOdk", title:"CCI 01 FIXED", client:"CCI" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"KoXMpgy5rH0", title:"CCI 02 FIXED", client:"CCI" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"oUPCaerUelM", title:"CCI 03 FIXED", client:"CCI" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"9Tv-mITMHIw", title:"CCI 06 FIXED", client:"CCI" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"fDLCMdHpD-c", title:"CCI 07 FIXED", client:"CCI" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"NnnyVfMxW7U", title:"CCI 04 FINAL VERSION 03", client:"CCI" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"uBDB33yy8X8", title:"CCI DIANA V05", client:"CCI" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"yC4B3tCEin8", title:"ELITE Z2", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"YASa2nlw2MI", title:"ELECTROMEDIA P20 V04", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"ZlL5HQKiETI", title:"ELECTROMEDIA JUNE 26 V01", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"axDjggPfrlA", title:"MODELO X35 V02", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"K6RD-fqTpvs", title:"TRANQUILA PEQUEÑA V03", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"Pke11WsQRx8", title:"Unboxing V03", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"2jhbqDuR0As", title:"3 ERRORES", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"NkYTWcJNnfg", title:"CUANTAS CERRADURAS INSTALADAS V02", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"cJ8gj6272yo", title:"PREGUNTAS COMUNES V02", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"pJCgEeokgYY", title:"PASAMOS DE ESTO A ESTO V03", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"yeiHt8NmxAI", title:"4000 PESOS V02", client:"Saily" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"_OfKeUo5pE0", title:"UNA EVALUACION NO ES LO MISMO QUE UNA TERAPIA V02", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"4d_atLZ98oI", title:"CUANTAS CERRADURAS INSTALADAS", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"OuIQYN9QRts", title:"MUDANZA", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"gTl32lMs_jI", title:"SHOOTER", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"tahcNT8RGOw", title:"IRON KEY X2 V03", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"_DD1qsCLCD8", title:"TO THE LEFT TO THE RIGHT V06", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"Qu1YXzqhkRA", title:"SUPUESTA OFERTA V04", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"hY8sGqYFX4g", title:"MODELO ELITE Z2", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"9mxZATupRyU", title:"MAXSECURE V02", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"e-fIzJLKW7A", title:"PRESTIGE V02", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"d3i8gOCQGHE", title:"VIDEO 10 CEREINSA", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"lD4Wu1u198Q", title:"VIDEO 09 CEREINSA", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"v_8cQLV4Eos", title:"PREGUNTAS QUE PUEDES HACER V03", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"FbSHkaSoUK4", title:"QUÉ SERVICIO DEBO ELEGIR   C", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"1pi1azrmYiI", title:"UNA EVALUACIÓN NO ES LO MISMO QUEUNA TERAPIA", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"QffiRfUkRfE", title:"TU SEGURO PUEDE AYUDARTE ACOMENZAR v04", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"WjV2_5Nq18A", title:"LO QUE EL TERAPEUTA OBSERVADURANTE UNA ACTIVIDAD 2", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"haPpXLsiuAU", title:"YA LLEGÓ A CEREINSA v02", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"tQy1B3Ru97M", title:"¿LLEVAS TIEMPO CON EL MISMO DOLOR¿LLEVAS TIEMPO CO", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"CEse5WT7GR0", title:"NO ES ELECTRICIDAD V03", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"riiP0Dn2T6Q", title:"PRECIO DE LANZAMIENTO V02", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"950FmdctYok", title:"PREGUNTAS QUE PUEDES HACER V03", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"STsUceLB_-s", title:"QUÉ SERVICIO DEBO ELEGIR   C", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"ymBYPUS_i2I", title:"UNA EVALUACIÓN NO ES LO MISMO QUEUNA TERAPIA", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"jpOYkx8bVzo", title:"TU SEGURO PUEDE AYUDARTE ACOMENZAR v04", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"iw8GAVrAVP8", title:"LO QUE EL TERAPEUTA OBSERVADURANTE UNA ACTIVIDAD 2", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"mr0Oz_KKavo", title:"CUANDO UN CASO NECESITA MÁS DE UNÁREA", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"uWA7XZs8pjU", title:"¿LLEVAS TIEMPO CON EL MISMO DOLOR¿LLEVAS TIEMPO CO", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"eOcVBnUl4w8", title:"NO ES ELECTRICIDAD V03", client:"Cereinsa" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"tdpFmVoouJo", title:"ELECTRO MEDIA SHOOTER FIXED", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"T2d1XRYfbPA", title:"ELECTROMEDIA VIDEO 01 V01", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"_Edag2nCjAQ", title:"SI TIENES UN AIRBNB", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"fEMi5SHBXC8", title:"INSTALACION P20 V04", client:"Electromedia" },
  { kind:"video", category:"commercial", studio:"ulloa", country:"do", yt:"U3W_nniLGQs", title:"MODELO P20", client:"Electromedia" },

];

/* ===== Overrides desde el administrador (Cloudflare KV). Si falla, el sitio queda igual ===== */
const BASE_DATA = DATA.slice();
async function applyPricing(){
  try{
    const r = await fetch("/api/pricing",{cache:"no-store"});
    if(!r.ok) return;
    const d = await r.json();
    if(Array.isArray(d.pricing) && d.pricing.length) PRICING = d.pricing;
    if(d.regions && typeof d.regions==="object") REGIONS = d.regions;
    GEO_COUNTRY = (d.country||"").toUpperCase();
    const reg = REGIONS[GEO_COUNTRY] || REGIONS["default"] || {mult:1,cur:"usd"};
    PRICE_MULT = (typeof reg.mult==="number") ? reg.mult : 1;
    if(reg.cur && FX[reg.cur]) priceCur = reg.cur;
    if(GEO_COUNTRY==="CO") priceCur = "cop"; else if(priceCur==="cop") priceCur = "usd";
    if(state.view==="prices" && priceUnlocked) renderPrices();
  }catch(e){ /* sin conexión: precios embebidos, moneda USD */ }
}
function currentRegion(){ return REGIONS[GEO_COUNTRY] || REGIONS["default"] || {}; }
async function applyOverrides(){
  try{
    const r = await fetch("/api/overrides",{cache:"no-store"});
    if(!r.ok) return;
    const ov = await r.json();
    const hidden = Array.isArray(ov.hidden) ? ov.hidden : [];
    const added  = Array.isArray(ov.added)  ? ov.added  : [];
    if(!hidden.length && !added.length) return;
    DATA = BASE_DATA.filter(v => !(v.yt && hidden.includes(v.yt))).concat(added);
    refreshNav();
    if(state.view==="info" || state.view==="prices" || state.view==="web"){ /* no usan DATA */ }
    else apply();
  }catch(e){ /* sin conexión a la base: se queda como está */ }
}

const COUNTRY_LABEL={do:"RD",co:"CO",us:"USA"};
const COUNTRY_FULL={do:"Dominicana",co:"Colombia",us:"USA"};
const RUBRO_LABEL={artistico:"Artístico",negocios:"Negocios / Servicios",belleza:"Belleza",producto:"Producto / Tecnología",restaurantes:"Restaurantes",automotriz:"Automotriz"};
const RUBRO_ORDER=["artistico","negocios","belleza","producto","restaurantes","automotriz"];
const RUBRO_BY_CLIENT={"CCI":"negocios","Cereinsa":"negocios","Cerveceria Nacional":"negocios","Partykings Miami":"negocios","RD Javi":"negocios","Visor Urbano":"negocios","Electromedia":"producto","Samsung":"producto","Tudor":"producto","Hair Plus":"belleza","Saily":"belleza","Onil Studio":"belleza","Kiko El Crazy":"artistico"};
function rubroOf(v){ if(v.rubro) return v.rubro; if(v.studio==="solo"||v.category==="photo") return "artistico"; return RUBRO_BY_CLIENT[v.client]||"negocios"; }
const TIPO_LABEL={musical:"Video Musical",bts:"Detrás de cámaras",trailer:"Trailer",reel:"Reel",anuncio:"Anuncio",cine:"Cinematográfico",foto:"Fotografía",diseno:"Diseño",campana:"Campañas Digitales"};
const TIPO_ORDER=["musical","bts","trailer","reel","anuncio","cine","foto","diseno","campana"];
const TIPO_DEFAULT={"music-video":"musical","photo":"foto","commercial":"reel"};
function tipoOf(v){ return v.tipo || TIPO_DEFAULT[v.category] || "reel"; }
function orientOf(v){ return v.orient || (v.category==="music-video" ? "h" : "v"); }
function selectedOf(v){ return (v.sel!=null)?v.sel:(v.category==="music-video"); }
function realItem(v){ if(v.demo) return false; if(v.kind==="video" && !v.yt) return false; if(v.kind==="photo" && (!v.img || /picsum\.photos/.test(v.img))) return false; return true; }

let lang=(function(){try{return localStorage.getItem("bashi-lang")||"es";}catch(e){return "es";}})();
function L(es,en){return lang==="en"?en:es;}
const I18N={
 es:{archive:"Archivo",info:"Información",selected:"Destacados",all:"Todos los proyectos",precios:"Precios",tagline:"Cine · Fotografía · Edición",tipo:"Tipo",cliente:"Cliente",todos:"Todos",proyecto:"proyecto",proyectos:"proyectos",allwork:"Todo el trabajo",
   ru_artistico:"Artístico",ru_negocios:"Negocios / Servicios",ru_belleza:"Belleza",ru_producto:"Producto / Tecnología",ru_restaurantes:"Restaurantes",ru_automotriz:"Automotriz",
   tp_musical:"Video Musical",tp_bts:"Detrás de cámaras",tp_trailer:"Trailer",tp_reel:"Reel",tp_anuncio:"Anuncio",tp_cine:"Cinematográfico",tp_foto:"Fotografía",tp_diseno:"Diseño",tp_campana:"Campañas Digitales"},
 en:{archive:"Archive",info:"Information",selected:"Selected Work",all:"All Projects",precios:"Pricing",tagline:"Film · Photography · Edit",tipo:"Type",cliente:"Client",todos:"All",proyecto:"project",proyectos:"projects",allwork:"All work",
   ru_artistico:"Artistic",ru_negocios:"Business / Services",ru_belleza:"Beauty",ru_producto:"Product / Tech",ru_restaurantes:"Restaurants",ru_automotriz:"Automotive",
   tp_musical:"Music Video",tp_bts:"Behind the Scenes",tp_trailer:"Trailer",tp_reel:"Reel",tp_anuncio:"Ad",tp_cine:"Cinematic",tp_foto:"Photography",tp_diseno:"Design",tp_campana:"Digital Campaigns"}
};
function t(k){return (I18N[lang]&&I18N[lang][k])||I18N.es[k]||k;}
function ruL(r){return t("ru_"+r);}
function tpL(x){return t("tp_"+x);}
function applyAttrI18n(){
  document.querySelectorAll("[data-en]").forEach(el=>{
    if(!el.hasAttribute("data-es")) el.setAttribute("data-es",el.textContent);
    el.textContent=lang==="en"?el.getAttribute("data-en"):el.getAttribute("data-es");
  });
}
function applyStaticI18n(){
  applyAttrI18n();
  document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.dataset.i18n);});
  const lb=document.querySelector(".langbtn"); if(lb) lb.textContent=lang==="en"?"ES":"EN";
}
function rerenderAll(){
  applyStaticI18n();
  if(document.getElementById("menu")){ buildMenu(); buildSubfilter(); }
  if(state.view==="info") document.getElementById("app").innerHTML=infoHtml();
  else if(state.view==="prices") renderPrices();
  else if(state.view==="web") renderWeb();
  else apply();
}
function toggleLang(){ lang=lang==="en"?"es":"en"; try{localStorage.setItem("bashi-lang",lang);}catch(e){} rerenderAll(); }

let state={view:"sel", rubro:null, tipo:null, client:null};
let currentList=[]; let shown=0; const BATCH=window.matchMedia("(max-width:760px)").matches?12:30; let moreIO=null;
/* Deja pintar primero la respuesta al toque y despues hace el trabajo pesado. */
let turno=0;
function despues(f){ const n=++turno; requestAnimationFrame(()=>setTimeout(()=>{ if(n===turno) f(); },0)); }

function ytThumb(id){return "https://i.ytimg.com/vi/"+id+"/hqdefault.jpg";}
function ytEmbed(v,muted){
  let u="https://www.youtube.com/embed/"+v.yt+"?rel=0&modestbranding=1&playsinline=1&autoplay=1&enablejsapi=1";
  if(muted) u+="&mute=1&controls=0&loop=1&playlist="+v.yt;
  if(v.start) u+="&start="+v.start;
  return u;
}
function poster(v){
  if(v.kind==="photo") return v.img;
  if(v.yt) return ytThumb(v.yt);
  return null;
}
function match(v){
  if(!SHOW_PLACEHOLDERS){
    if(v.demo) return false;
    if(v.kind==="video" && !v.yt) return false;
    if(v.kind==="photo" && (!v.img || /picsum\.photos/.test(v.img))) return false;
  }
  if(state.view==="sel" && !selectedOf(v)) return false;
  if(state.view==="rubro" && rubroOf(v)!==state.rubro) return false;
  if(state.tipo && tipoOf(v)!==state.tipo) return false;
  if(state.client && v.client!==state.client) return false;
  return true;
}
function apply(){
  currentList=DATA.filter(match);
  render();
  history.replaceState(null,"","#"+(state.rubro||state.view));
}

function cardVideo(v,idx,i){
  const n=String(i+1).padStart(2,"0");
  const p=poster(v);
  const posterHtml = p
    ? '<img loading="lazy" decoding="async" alt="'+v.title+'" src="'+p+'" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/'+v.yt+'/mqdefault.jpg\'">'
    : '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--dim);font-size:11px;letter-spacing:1px">SUBIR VIDEO &#9656;</div>';
  return ''+
  '<article class="card" tabindex="0" data-idx="'+idx+'" onclick="openItem('+idx+')" onkeydown="if(event.key===\'Enter\')openItem('+idx+')">'+
    '<div class="meta-top"><span class="num">'+n+'</span>'+
      '<span class="name">'+v.title+(v.client?(' · '+v.client):'')+'</span>'+
      '<span class="badge">'+(COUNTRY_LABEL[v.country]||'')+(v.studio==='ulloa'?' · ULLOA':'')+'</span></div>'+
    '<div class="frame'+(orientOf(v)==="h"?" horiz":"")+'">'+posterHtml+
      '<span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>'+
      '<span class="playdot" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>'+
    '</div></article>';
}
function photoInGrid(v,idx,i){
  const n=String(i+1).padStart(2,"0");
  return '<article class="card" tabindex="0" data-idx="'+idx+'" onclick="openItem('+idx+')">'+
    '<div class="meta-top"><span class="num">'+n+'</span><span class="name">'+v.title+'</span><span class="badge">'+(COUNTRY_LABEL[v.country]||'')+'</span></div>'+
    '<div class="frame photo"><img loading="lazy" decoding="async" alt="'+v.title+'" src="'+v.img+'">'+
    '<span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span></div></article>';
}
function cardPhoto(v,idx){
  return '<div class="shot" onclick="openItem('+idx+')"><img loading="lazy" decoding="async" alt="'+v.title+'" src="'+v.img+'">'+
    '<div class="cap">'+v.title+' · '+(COUNTRY_LABEL[v.country]||'')+'</div></div>';
}
function metaLine(){
  let parts=[];
  if(state.view==="sel") parts.push(t("selected"));
  if(state.rubro) parts.push(ruL(state.rubro));
  if(state.tipo) parts.push(tpL(state.tipo));
  if(state.client) parts.push(state.client);
  let s='<b>'+currentList.length+'</b> '+(currentList.length===1?t("proyecto"):t("proyectos"))+' · '+(parts.length?parts.join(' · '):t("allwork"));
  return '<div class="result-meta">'+s+'</div>';
}
function render(){
  const app=document.getElementById("app");
  if(currentList.length===0){
    app.innerHTML=metaLine()+'<div class="empty"><span class="g">// </span>No hay trabajo con estos filtros todavia.<br>Agrega proyectos en el array <span class="g">DATA</span> del codigo.</div>';
    return;
  }
  const cls=currentList.every(v=>v.kind==="photo")?"gallery":"grid";
  shown=0;
  app.innerHTML=metaLine()+'<div class="'+cls+'" id="workgrid"></div><div id="more-sentinel" aria-hidden="true"></div>'+(state.view==="sel"?estacionBand():"");
  appendBatch();
  setupMore();
}
function appendBatch(){
  const grid=document.getElementById("workgrid"); if(!grid) return;
  if(shown>=currentList.length) return;
  const onlyPhotos=currentList.every(v=>v.kind==="photo");
  const start=grid.children.length, end=Math.min(shown+BATCH,currentList.length);
  let html="";
  for(let i=shown;i<end;i++){
    const v=currentList[i], idx=DATA.indexOf(v);
    html += onlyPhotos ? cardPhoto(v,idx) : (v.kind==="photo"?photoInGrid(v,idx,i):cardVideo(v,idx,i));
  }
  grid.insertAdjacentHTML("beforeend",html);
  shown=end;
  if(window.gsap){ const added=Array.prototype.slice.call(grid.children,start); if(added.length) gsap.from(added.slice(0,8),{opacity:0,y:16,duration:.4,stagger:0.03,ease:"power2.out",overwrite:true}); }
  if(shown>=currentList.length){ const s=document.getElementById("more-sentinel"); if(s)s.remove(); if(moreIO)moreIO.disconnect(); }
  else if(moreIO){ const s=document.getElementById("more-sentinel"); if(s){ moreIO.unobserve(s); moreIO.observe(s); } }
}
function setupMore(){
  if(moreIO){moreIO.disconnect();}
  const s=document.getElementById("more-sentinel"); if(!s||shown>=currentList.length) return;
  if(typeof IntersectionObserver==="undefined"){ while(shown<currentList.length) appendBatch(); return; }
  moreIO=new IntersectionObserver(function(es){ for(const e of es){ if(e.isIntersecting){ appendBatch(); break; } } },{rootMargin:"800px 0px"});
  moreIO.observe(s);
}
function animateIn(){
  if(!window.gsap) return;
  const cards=document.querySelectorAll("#app .card, #app .shot");
  const first=Array.prototype.slice.call(cards,0,14);
  if(first.length) gsap.from(first,{opacity:0,y:16,duration:.45,stagger:0.04,ease:"power2.out",overwrite:true});
}

let previewIO=null;
const previewRatios=new Map();
function previewCap(){ return (window.matchMedia && window.matchMedia("(max-width:760px)").matches)?6:8; }
function activatePreview(fr){
  if(fr.querySelector("iframe")) return;
  const card=fr.closest(".card"); if(!card) return;
  const v=DATA[+card.dataset.idx]; if(!v||!v.yt) return;
  const f=document.createElement("iframe");
  f.src=ytEmbed(v,true);
  f.setAttribute("allow","autoplay; encrypted-media");
  f.setAttribute("referrerpolicy","strict-origin-when-cross-origin");
  f.tabIndex=-1;
  fr.appendChild(f);
}
function deactivatePreview(fr){ const f=fr.querySelector("iframe"); if(f) f.remove(); }
function reconcilePreviews(){
  const cap=previewCap();
  const sorted=[...previewRatios.entries()].sort((a,b)=>b[1]-a[1]);
  const keep=new Set(sorted.slice(0,cap).map(x=>x[0]));
  previewRatios.forEach((_,fr)=>{ keep.has(fr)?activatePreview(fr):deactivatePreview(fr); });
}
function stopAllPreviews(){
  if(previewIO) previewIO.disconnect();
  previewRatios.clear();
  document.querySelectorAll('.frame[data-preview="1"] iframe').forEach(f=>f.remove());
}
function setupPreviews(){
  stopAllPreviews();
  const reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  const saveData=navigator.connection && navigator.connection.saveData;
  if(reduce||saveData) return;
  if(typeof IntersectionObserver==="undefined") return;
  previewIO=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting && e.intersectionRatio>0.35) previewRatios.set(e.target,e.intersectionRatio);
      else previewRatios.delete(e.target);
    });
    reconcilePreviews();
  },{threshold:[0,0.35,0.6,0.85]});
  document.querySelectorAll('.frame[data-preview="1"]').forEach(fr=>previewIO.observe(fr));
}

const box=document.getElementById("box"),stage=document.getElementById("boxStage"),cap=document.getElementById("boxCap");
const CASE_SLUGS=["santa-mykah", "essene", "youngloui", "adonys-x", "eney", "yablo", "dj-amstrong", "asian-doll", "oscar-salinas-duvan-aikal", "rich-miliano", "north-west", "electromedia", "cereinsa", "cci", "saily", "hair-plus", "kiko-el-crazy", "cerveceria-nacional", "samsung", "partykings-miami", "visor-urbano", "tudor", "onil-studio", "rd-javi"];
function caseSlug(c){
  if(!c) return "";
  const sl=c.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
  return CASE_SLUGS.indexOf(sl)>-1?sl:"";
}
function openItem(idx){
  const v=DATA[idx];
  const inner=box.querySelector(".inner");
  if(v.demo || (v.kind==="video" && !v.yt)){
    inner.classList.remove("vert");
    stage.className="stage";stage.innerHTML='<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--dim);text-align:center;padding:20px;letter-spacing:1px">Placeholder.</div>';
  }else if(v.kind==="photo"){
    inner.classList.remove("vert");
    stage.className="stage photo";stage.innerHTML='<img src="'+v.img+'" alt="'+v.title+'">';
  }else{
    const horiz=(orientOf(v)==="h");
    inner.classList.toggle("vert",!horiz);
    stage.className="stage"+(horiz?" horiz":"");
    stage.innerHTML='';const video='<iframe src="'+ytEmbed(v,false)+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    despues(()=>{ if(box.classList.contains("open")&&+box.dataset.idx===idx) stage.innerHTML=video; });
  }
  const cs=caseSlug(v.client);
  cap.innerHTML='<span class="t">'+v.title+'</span>'+(v.client?('<span>'+v.client+'</span>'):'')+'<span>'+(COUNTRY_FULL[v.country]||'')+'</span>'+(cs?'<a class="caselink" href="/work/'+cs+'/">'+L('Ver el caso','View the case')+' &rsaquo;</a>':'');
  box.dataset.idx=idx;box.classList.add("open");document.body.style.overflow="hidden";stopAllPreviews();
}
function closeBox(){box.classList.remove("open");stage.innerHTML="";document.body.style.overflow="";setupPreviews();}
function step(dir){
  const cur=DATA[+box.dataset.idx];let p=currentList.indexOf(cur);
  p=(p+dir+currentList.length)%currentList.length;openItem(DATA.indexOf(currentList[p]));
}
document.getElementById("boxClose").onclick=closeBox;
document.getElementById("boxPrev").onclick=()=>step(-1);
document.getElementById("boxNext").onclick=()=>step(1);
box.addEventListener("click",e=>{if(e.target===box)closeBox();});
document.addEventListener("keydown",e=>{
  if(!box.classList.contains("open"))return;
  if(e.key==="Escape")closeBox();if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1);
});

function infoHtml(){
  return '<section class="info">'+
    '<p class="lead">'+L('Soy Sebas — BASHI. Director, editor y fotógrafo. Convierto ideas en imágenes con textura de cine.','I\'m Sebas — BASHI. Director, editor and photographer. I turn ideas into images with a cinematic texture.')+'</p>'+
    '<h3 class="ititle">'+L('Quién soy','About')+'</h3>'+
    '<p>'+L('Todo empezó por curiosidad: de niño me prestaron una cámara profesional y no la solté más. A los 15 ya tenía la mía y había empezado a crear; a los 17 hice un técnico en cine que me dio las bases. Hoy, a los 23, llevo más de seis años editando video de forma profesional — empecé empírico y me fui puliendo hasta hacerlo a tiempo completo.','It all started out of curiosity: as a kid I was handed a professional camera and never let it go. By 15 I had my own and had begun creating; at 17 I earned a technical degree in film that gave me my foundation. Today, at 23, I\'ve been editing video professionally for over six years — I started self-taught and kept refining until I made it my full-time craft.')+'</p>'+
    '<p>'+L('Mi trabajo se siente distinto porque soy <b style="color:var(--ink)">dinámico, adaptativo y contemporáneo</b>: me ajusto a lo que cada cliente necesita y, en lo creativo, exploro muchas vertientes del cine. Me gusta jugar entre lo analógico y lo digital — llevar lo digital a una textura analógica sin perder calidad. Lo que más disfruto es el montaje: editar es donde de verdad cuento la historia. Y como también soy ingeniero de grabación y mezcla de voces, muchas veces musicalizo o mezclo el audio del mismo video, para que sonido e imagen hablen el mismo idioma.','My work feels different because I\'m <b style="color:var(--ink)">dynamic, adaptive and contemporary</b>: I shape each project around what the client needs, and creatively I explore many cinematic directions. I love playing between analog and digital — pulling digital footage into an analog texture without losing quality. What I enjoy most is the edit: editing is where I truly tell the story. And since I\'m also a vocal recording and mixing engineer, I often score or mix the audio of the same video, so sound and image speak the same language.')+'</p>'+
    '<p>'+L('He trabajado con artistas como <b style="color:var(--ink)">Kanye West, French Montana, Offset y Javiielo</b>, además de artistas y negocios locales en Nueva York, Miami, Atlanta, República Dominicana y Colombia. Soy de <b style="color:var(--ink)">Fusagasugá</b> — un tipo de pueblo que aprendió a moverse en la ciudad sin perder su raíz, y la lleva a donde vaya. Mi filosofía es simple: <b style="color:var(--ink)">jamás dejar de aprender</b>.','I\'ve worked with artists like <b style="color:var(--ink)">Kanye West, French Montana, Offset and Javiielo</b>, plus local artists and businesses across New York, Miami, Atlanta, the Dominican Republic and Colombia. I\'m from <b style="color:var(--ink)">Fusagasugá, Colombia</b> — a small-town guy who learned to move through the big city without losing his roots, carrying them wherever he goes. My philosophy is simple: <b style="color:var(--ink)">never stop learning</b>.')+'</p>'+
    '<p>'+L('En lo musical hago beats, grabo y mezclo voces — formo parte de <a href="https://estacion2600.com" target="_blank" rel="noopener" style="color:var(--green)">Estación 2600</a>, un estudio de grabación y hub creativo.','On the music side I make beats, record and mix vocals — I\'m part of <a href="https://estacion2600.com" target="_blank" rel="noopener" style="color:var(--green)">Estación 2600</a>, a recording studio and creative hub.')+'</p>'+
    '<p class="afoot">'+L('Con base en Bogotá — presencial en Bogotá y alrededores, disponible para viajar y remoto en toda Colombia, RD y USA. Filtra el archivo por rubro, tipo o cliente.','Based in Bogotá — on-site in Bogotá and nearby, available to travel and remote across Colombia, the DR and the USA. Filter the archive by industry, type or client.')+'</p>'+
    '<div class="rows">'+
      '<div class="r"><span class="k">Instagram</span><a href="https://www.instagram.com/studiobashi/" target="_blank" rel="noopener">@studiobashi</a></div>'+
      '<div class="r"><span class="k">WhatsApp</span><a href="https://wa.me/573245026518" target="_blank" rel="noopener">+57 324 502 6518</a></div>'+
      '<div class="r"><span class="k">Email</span><a href="mailto:contacto@studiobashi.com">contacto@studiobashi.com</a></div>'+
      '<div class="r"><span class="k">'+L('Base','Based in')+'</span><span style="color:var(--dim-2)">Bogotá, Colombia</span></div>'+
    '</div>'+
    '<div class="cta">'+
      '<a class="btn" href="https://wa.me/573245026518?text='+encodeURIComponent(L('Quiero cotizar un proyecto','I want a quote for a project'))+'" target="_blank" rel="noopener">'+L('Cotizar un proyecto','Request a quote')+'</a>'+
      '<a class="btn ghost" href="https://www.instagram.com/studiobashi/" target="_blank" rel="noopener">'+L('Ver Instagram','View Instagram')+'</a>'+
    '</div>'+
    '<h3 class="ititle">'+L('Cómo trabajo','How I work')+'</h3>'+
    '<div class="steps3">'+
      '<div class="stp"><span class="sn">01</span><b>'+L('Concepto','Concept')+'</b><p>'+L('Aterrizamos tu idea en un concepto claro y una referencia visual.','We shape your idea into a clear concept and a visual reference.')+'</p></div>'+
      '<div class="stp"><span class="sn">02</span><b>'+L('Producción','Production')+'</b><p>'+L('Grabo con cámara especializada para contenido (orgánico para redes) o trabajo tu material.','I shoot with a content-specialized camera (organic for social) or work with your footage.')+'</p></div>'+
      '<div class="stp"><span class="sn">03</span><b>'+L('Edición y entrega','Editing & delivery')+'</b><p>'+L('Edito, ajustamos juntos y entrego listo para publicar.','I edit, we fine-tune together, and I deliver ready to publish.')+'</p></div>'+
    '</div>'+
    '<h3 class="ititle">'+L('Cotiza tu proyecto','Get a quote')+'</h3>'+
    '<div class="cotiza">'+
      '<div class="ffield"><label>'+L('Nombre','Name')+'</label><input id="cotNombre" type="text" autocomplete="name" placeholder="'+L('Tu nombre o marca','Your name or brand')+'"></div>'+
      '<div class="ffield"><label>'+L('Rubro','Industry')+'</label><select id="cotRubro"><option>'+L('Restaurantes','Restaurants')+'</option><option>'+L('Belleza','Beauty')+'</option><option>'+L('Automotriz','Automotive')+'</option><option>'+L('Producto / Tecnología','Product / Tech')+'</option><option>'+L('Artístico / Música','Artistic / Music')+'</option><option>'+L('Negocios / Servicios','Business / Services')+'</option><option>'+L('Otro','Other')+'</option></select></div>'+
      '<div class="ffield"><label>'+L('Servicio','Service')+'</label><select id="cotServ"><option>'+L('Edición de reels','Reel editing')+'</option><option>'+L('Creación de videos','Video creation')+'</option><option>'+L('Campaña','Campaign')+'</option><option>'+L('Fotografía','Photography')+'</option><option>'+L('Diseño','Design')+'</option><option>'+L('Mensualidad','Monthly plan')+'</option><option>'+L('Otro','Other')+'</option></select></div>'+
      '<div class="ffield"><label>'+L('Detalle (opcional)','Details (optional)')+'</label><textarea id="cotMsg" rows="3" placeholder="'+L('Cuéntame brevemente qué necesitas','Tell me briefly what you need')+'"></textarea></div>'+
      '<button class="btn" onclick="enviarCotizacion()">'+L('Enviar por WhatsApp','Send via WhatsApp')+'</button>'+
      '<label class="cotChk"><input type="checkbox" id="cotOk"> <span>'+L('Autorizo a BASHI a usar estos datos solo para responder mi solicitud (<a href="/privacidad/">privacidad</a>).','I allow BASHI to use this data only to reply to my request (<a href="/privacidad/">privacy</a>).')+'</span></label>'+
      '<div class="cotErr" id="cotErr"></div>'+
    '</div>'+'<h3 class="ititle">'+L('Preguntas frecuentes','FAQ')+'</h3>'+'<div class="faq">'+'<details><summary>'+L('¿Trabajas presencial o remoto?','Do you work on-site or remote?')+'</summary><p>'+L('Presencial en Bogotá y alrededores; remoto para edición, diseño web y más en cualquier ciudad.','On-site in Bogotá and nearby; remote for editing, web design and more anywhere.')+'</p></details>'+'<details><summary>'+L('¿Cuánto tardas en entregar?','How long does delivery take?')+'</summary><p>'+L('Los reels suelen estar en 3–5 días. Los proyectos más grandes, según el alcance acordado.','Reels are usually ready in 3–5 days. Larger projects depend on the agreed scope.')+'</p></details>'+'<details><summary>'+L('¿Cuántas revisiones incluye?','How many revisions are included?')+'</summary><p>'+L('Según el paquete, 1 o 2 rondas de ajustes razonables.','Depending on the package, 1 or 2 rounds of reasonable adjustments.')+'</p></details>'+'<details><summary>'+L('¿Cómo son los pagos?','How do payments work?')+'</summary><p>'+L('Un anticipo para arrancar y el saldo contra entrega. Precios ajustados según tu país.','A deposit to start and the balance on delivery. Prices adjusted to your country.')+'</p></details>'+'<details><summary>'+L('¿Cómo empezamos?','How do we start?')+'</summary><p>'+L('Escríbeme por WhatsApp o llena el formulario de cotización. Te respondo rápido.','Message me on WhatsApp or fill the quote form. I reply fast.')+'</p></details>'+'</div>'+'</section>';
}function enviarCotizacion(){
  const g=id=>document.getElementById(id);
  const nombre=(g('cotNombre').value||'').trim();
  if(!nombre){ g('cotErr').textContent=L('Escribe tu nombre para continuar.','Enter your name to continue.'); g('cotNombre').focus(); return; }
  if(!g('cotOk').checked){ g('cotErr').textContent=L('Marca la casilla de tratamiento de datos para continuar.','Tick the data consent box to continue.'); return; }
  g('cotErr').textContent='';
  let t='Hola Bashi! Quiero cotizar un proyecto.\n\nNombre: '+nombre+'\nRubro: '+g('cotRubro').value+'\nServicio: '+g('cotServ').value;
  const msg=(g('cotMsg').value||'').trim(); if(msg) t+='\nDetalle: '+msg;
  try{ const body=JSON.stringify({nombre:nombre,servicio:g('cotServ').value,rubro:g('cotRubro').value,detalle:msg,origen:'/#info'});
    if(!(navigator.sendBeacon&&navigator.sendBeacon('/api/lead',new Blob([body],{type:'application/json'})))) fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:body,keepalive:true}).catch(()=>{}); }catch(e){}
  window.open('https://wa.me/573245026518?text='+encodeURIComponent(t),'_blank');
}

function go(where){
  if(where==="info"){
    state.view="info";
    refreshNav();
    history.replaceState(null,"","#info");
    despues(()=>{document.getElementById("app").innerHTML=infoHtml();window.scrollTo({top:0});});return;
  }
  state.view="sel";state.rubro=null;state.tipo=null;state.client=null;
  refreshNav();despues(()=>{apply();window.scrollTo({top:0});});
}
function refreshNav(){ buildMenu(); buildSubfilter(); }
function buildMenu(){
  const present=[...new Set(DATA.filter(realItem).map(rubroOf))];
  let h='';
  h+='<button class="mitem'+(state.view==="sel"?" on":"")+'" data-act="sel">'+t("selected")+'</button>';
  h+='<button class="mitem'+(state.view==="all"?" on":"")+'" data-act="all">'+t("all")+'</button>';
  h+='<div class="mdiv"></div>';
  RUBRO_ORDER.filter(r=>present.includes(r)).forEach(r=>{ h+='<button class="mitem'+((state.view==="rubro"&&state.rubro===r)?" on":"")+'" data-act="rubro:'+r+'">'+ruL(r)+'</button>'; });
  h+='<div class="mdiv"></div>';
  h+='<button class="mitem'+(state.view==="web"?" on":"")+'" data-act="web">Web</button>';
  h+='<button class="mitem'+(state.view==="prices"?" on":"")+'" data-act="prices">'+t("precios")+'</button>';
  h+='<button class="mitem'+(state.view==="info"?" on":"")+'" data-act="info">'+t("info")+'</button>';
  h+='<div class="mdiv"></div>';
  h+='<a class="mitem" href="'+L('/servicios/','/en/services/')+'">'+L('Servicios','Services')+'</a>';
  h+='<a class="mitem" href="/work/">'+L('Casos','Case studies')+'</a>';
  h+='<a class="mitem" href="'+L('/sobre-mi/','/en/about/')+'">'+L('Sobre mí','About')+'</a>';
  h+='<a class="mitem" href="/contacto/">'+L('Contacto','Contact')+'</a>';
  document.getElementById("menu").innerHTML=h;
  document.body.setAttribute("data-view",state.view);
}
function buildSubfilter(){
  const box=document.getElementById("subfilter"); if(!box) return;
  if(state.view!=="all" && state.view!=="rubro"){ box.innerHTML=""; return; }
  const pool=DATA.filter(realItem).filter(v=> state.view!=="rubro" || rubroOf(v)===state.rubro);
  const tipos=TIPO_ORDER.filter(t=> pool.some(v=>tipoOf(v)===t));
  const clients=[...new Set(pool.filter(v=>v.client).map(v=>v.client))].sort((a,b)=>a.localeCompare(b));
  if(state.tipo && !tipos.includes(state.tipo)) state.tipo=null;
  if(state.client && !clients.includes(state.client)) state.client=null;
  let h='';
  if(tipos.length>1){
    h+='<div class="subrow"><span class="slab">'+t("tipo")+'</span><span class="slink'+(!state.tipo?" on":"")+'" data-tipo="all">'+t("todos")+'</span>';
    tipos.forEach(x=>{ h+='<span class="slink'+(state.tipo===x?" on":"")+'" data-tipo="'+x+'">'+tpL(x)+'</span>'; });
    h+='</div>';
  }
  if(clients.length>1){
    h+='<div class="subrow"><span class="slab">'+t("cliente")+'</span><span class="slink'+(!state.client?" on":"")+'" data-client="all">'+t("todos")+'</span>';
    clients.forEach(c=>{ h+='<span class="slink'+(state.client===c?" on":"")+'" data-client="'+c.replace(/"/g,"&quot;")+'">'+c+'</span>'; });
    h+='</div>';
  }
  box.innerHTML=h;
}
document.getElementById("menu").addEventListener("click",e=>{
  const b=e.target.closest(".mitem"); if(!b) return;
  const act=b.dataset.act; if(!act) return;
  if(act==="prices"){ openPrices(); return; }
  if(act==="info"){ go("info"); return; }
  if(act==="web"){ openWeb(); return; }
  state.tipo=null; state.client=null;
  if(act==="sel"){ state.view="sel"; state.rubro=null; }
  else if(act==="all"){ state.view="all"; state.rubro=null; }
  else if(act.indexOf("rubro:")===0){ state.view="rubro"; state.rubro=act.slice(6); }
  refreshNav(); despues(()=>{ apply(); window.scrollTo({top:0}); });
});
document.getElementById("subfilter").addEventListener("click",e=>{
  const b=e.target.closest(".slink"); if(!b) return;
  if(b.dataset.tipo!==undefined){ state.tipo=b.dataset.tipo==="all"?null:b.dataset.tipo; }
  if(b.dataset.client!==undefined){ state.client=b.dataset.client==="all"?null:b.dataset.client; }
  refreshNav(); despues(apply);
});
function syncChips(){ refreshNav(); }
function buildClientFilter(){ refreshNav(); }


/* ================= Precios (candado ligero BA$HI) ================= */
const PRICE_PASS="BA$HI";
let priceUnlocked=false, priceCur="usd";
const FX={usd:1, dop:59, cop:3150};
let PRICE_MULT=1, GEO_COUNTRY="";
let REGIONS={
  "default":{mult:1,    cur:"usd", label:"Internacional",    labelEn:"International"},
  "CO":     {mult:0.95, cur:"cop", label:"Colombia",         labelEn:"Colombia"},
  "DO":     {mult:0.85, cur:"dop", label:"Rep. Dominicana",  labelEn:"Dominican Rep."},
  "US":     {mult:1,    cur:"usd", label:"Estados Unidos",   labelEn:"United States"}
};
const CUR_TABS=[["usd","USD"],["dop","RD$"],["cop","COP"]];
let PRICING=[
  {g:"Videoclips", gEn:"Music videos", note:"Un videoclip se cobra por trabajo, no por minuto: días de rodaje, equipo, locaciones y postproducción.", noteEn:"A music video is priced by the job, not by the minute: shooting days, gear, locations and post.", items:[{n:"Performance", nEn:"Performance", usd:697, from:true, inc:"1 locación · medio día de rodaje · edición y color con textura de cine · 1 corte vertical", incEn:"1 location · half-day shoot · editing and color with film texture · 1 vertical cut"},{n:"Performance con historia", nEn:"Performance with story", usd:1197, from:true, rec:true, inc:"2 a 3 locaciones · 1 día de rodaje · tratamiento con referencias · 3 cortes verticales", incEn:"2–3 locations · 1 shooting day · treatment with references · 3 vertical cuts"},{n:"Lanzamiento completo", nEn:"Full release", usd:1997, from:true, inc:"Videoclip con concepto · fotos de prensa y portada · cortes verticales y teaser · página de lanzamiento", incEn:"Concept music video · press and cover photos · vertical cuts and teaser · release page"}]},
  
  {g:"Edición de video", gEn:"Video editing", note:"Tú pones el material, yo edito. Reels, anuncios, explicativos, aftermovies y más.", noteEn:"You provide the footage, I edit. Reels, ads, explainers, aftermovies and more.", items:[
    {n:"Reel único", nEn:"Single reel", usd:97, inc:"1 reel ≤60s · 9:16 · subtítulos · 1 ronda de ajustes · entrega 3–5 días", incEn:"1 reel ≤60s · 9:16 · captions · 1 revision round · 3–5 day delivery"},
    {n:"Pack 4 reels", nEn:"4-reel pack", usd:297, rec:true, inc:"4 reels · subtítulos · 1 ronda c/u · la mejor relación calidad-precio", incEn:"4 reels · captions · 1 round each · best value"},
    {n:"Pack 8 reels", nEn:"8-reel pack", usd:547, inc:"8 reels · prioridad · 1 ronda c/u", incEn:"8 reels · priority · 1 round each"}
  ]},
  {g:"Creación de video", gEn:"Video creation", note:"Yo grabo y edito — tú solo das la idea. Redes, producto, bodas, explicativos, cine.", noteEn:"I film and edit — you just bring the idea. Social, product, weddings, explainers, cinematic.", items:[
    {n:"Orgánico", nEn:"Organic", usd:297, inc:"Cámara especializada para contenido + edición · 1 pieza ≤60s · 1 locación · 2 rondas", incEn:"Content-specialized camera + editing · 1 piece ≤60s · 1 location · 2 rounds"},
    {n:"Cinematográfico", nEn:"Cinematic", usd:547, rec:true, inc:"Cámara de formato cine + iluminación + estabilización + color grading · 1 pieza · 2 rondas · la mejor relación calidad-precio", incEn:"Cinema-format camera + lighting + stabilization + color grading · 1 piece · 2 rounds · best value"},
    {n:"Pack 4 videos", nEn:"4-video pack", usd:1797, inc:"4 piezas creadas · descuento por volumen", incEn:"4 created pieces · volume discount"}
  ]},
  {g:"Mensualidad de contenido", gEn:"Monthly content", note:"Plan recurrente. Cancelas cuando quieras.", noteEn:"Recurring plan. Cancel anytime.", items:[
    {n:"Starter", nEn:"Starter", usd:547, per:"/mes", inc:"8 reels editados al mes", incEn:"8 edited reels per month"},
    {n:"Pro", nEn:"Pro", usd:847, per:"/mes", rec:true, inc:"12 reels + 1 video creado al mes · lo más elegido", incEn:"12 reels + 1 created video per month · most chosen"},
    {n:"Studio", nEn:"Studio", usd:1497, per:"/mes", inc:"20 reels + 1 día de grabación al mes", incEn:"20 reels + 1 filming day per month"}
  ]},
  {g:"Fotografía", gEn:"Photography", note:"Retrato, producto, marca, eventos, bodas y lookbook.", noteEn:"Portrait, product, brand, events, weddings and lookbook.", items:[
    {n:"Retrato Express", nEn:"Express Portrait", usd:127, inc:"1h · 1 locación · 10 fotos editadas", incEn:"1h · 1 location · 10 edited photos"},
    {n:"Sesión Pro", nEn:"Pro Session", usd:247, rec:true, inc:"2h · 2 locaciones · 25 fotos editadas · la mejor relación calidad-precio", incEn:"2h · 2 locations · 25 edited photos · best value"},
    {n:"Producto / Marca", nEn:"Product / Brand", usd:297, inc:"Fotos para catálogo y redes · 20 tomas editadas", incEn:"Catalog & social photos · 20 edited shots"},
    {n:"Evento", nEn:"Event", usd:447, from:true, inc:"Cobertura por horas · edición y entrega", incEn:"Hourly coverage · editing and delivery"}
  ]},
  {g:"Páginas web", gEn:"Websites", note:"Hechas a medida, rápidas, con hosting incluido — sin mensualidades tipo plantilla.", noteEn:"Custom-built, fast, hosting included — no template-style monthly fees.", items:[
    {n:"Landing · 1 página", nEn:"Landing · 1 page", usd:397, inc:"1 sección · formulario · analítica · hosting incluido", incEn:"1 section · form · analytics · hosting included"},
    {n:"Sitio multi-sección", nEn:"Multi-section site", usd:747, rec:true, inc:"Varias páginas · responsive · dominio · SEO básico · la mejor relación calidad-precio", incEn:"Multiple pages · responsive · domain · basic SEO · best value"},
    {n:"Premium · a medida", nEn:"Premium · custom", usd:1497, inc:"Diseño único · animaciones · bilingüe · SEO · hosting", incEn:"Unique design · animations · bilingual · SEO · hosting"},
    {n:"Mantenimiento", nEn:"Maintenance", usd:47, per:"/mes", inc:"Cambios, soporte y actualizaciones", incEn:"Changes, support and updates"}
  ]},
  {g:"Productos digitales", gEn:"Digital products", note:"Listos para descargar. Entrega inmediata.", noteEn:"Ready to download. Instant delivery.", items:[
    {n:"Presets / LUTs de color", nEn:"Color presets / LUTs", usd:17, inc:"Mi look cinematográfico para tus videos y fotos", incEn:"My cinematic look for your videos and photos"},
    {n:"Plantillas de reels", nEn:"Reel templates", usd:14, inc:"Proyectos editables listos para usar", incEn:"Editable projects ready to use"},
    {n:"Overlays analógicos", nEn:"Analog overlays", usd:14, inc:"Texturas de film y grano para textura de cine", incEn:"Film textures and grain for a cinematic feel"},
    {n:"Beats / instrumentales", nEn:"Beats / instrumentals", usd:27, from:true, inc:"Producción musical para tus piezas", incEn:"Music production for your pieces"}
  ]}
];
function money(usd,cur){
  const v=usd*PRICE_MULT*FX[cur];
  if(cur==="usd") return "$"+Math.round(v).toLocaleString("en-US");
  if(cur==="dop") return "RD$"+(Math.round(v/10)*10).toLocaleString("en-US");
  return "$"+(Math.round(v/1000)*1000).toLocaleString("es-CO")+" COP";
}
function setCur(c){priceCur=c;renderPrices();}
function priceTry(){
  const inp=document.getElementById("pgInput");
  if(inp && inp.value===PRICE_PASS){priceUnlocked=true;renderPrices();}
  else{const er=document.getElementById("pgErr");if(er)er.textContent=L("Clave incorrecta.","Wrong password.");}
}
function buildPriceRow(){
  const nav=document.querySelector(".filters");
  if(!nav || document.getElementById("priceRow")) return;
  const row=document.createElement("div");
  row.className="filter-row"; row.id="priceRow";
  row.innerHTML='<span class="axis">Cotización</span><button class="chip price-chip" data-cat="prices">Precios &amp; paquetes</button>';
  nav.appendChild(row);
  row.addEventListener("click",e=>{ if(e.target.closest(".price-chip")) openPrices(); });
}
function toggleTheme(){var el=document.documentElement;var cur=el.getAttribute("data-theme")==="light"?"dark":"light";el.setAttribute("data-theme",cur);try{localStorage.setItem("bashi-theme",cur);}catch(e){}}
const WEBSITES=[
  {name:"BASHI", url:"https://studiobashi.com", tag:"Portafolio", tagEn:"Portfolio",
   desc:"Mi propio portafolio (este mismo sitio). Reproductor de video, filtros por rubro, precios y bilingüe — la prueba viva de lo que puedo construir para ti.",
   descEn:"My own portfolio (this very site). Video player, industry filters, pricing and bilingual — living proof of what I can build for you."},
  {name:"Estación 2600", url:"https://estacion2600.com", tag:"Estudio musical", tagEn:"Music studio",
   desc:"Sitio del estudio de grabación y hub musical: presenta el estudio, sus servicios e identidad sonora. Gana una presencia digital que atrae artistas y clientes.",
   descEn:"Site for the recording studio and music hub: presents the studio, its services and sound identity. Gains a digital presence that attracts artists and clients."},
  {name:"Martini Bar", url:"https://martinibar.live", tag:"Coctelería", tagEn:"Cocktail bar",
   desc:"Landing elegante para un bar de coctelería: carta, ambiente y ubicación en una página que invita a visitar.",
   descEn:"Elegant landing for a cocktail bar: menu, atmosphere and location in a page that invites visits."},
  {name:"Barbería Mr. Ortiz", url:"https://barbermrortiz.com", tag:"Barbería", tagEn:"Barbershop",
   desc:"Sitio para una barbería: servicios, estilo y contacto directo. Gana imagen profesional y un canal para que los clientes agenden.",
   descEn:"Site for a barbershop: services, style and direct contact. Gains a professional image and a channel for clients to book."},
  {name:"Con un Propósito", url:"https://conunproposito.com", tag:"Marca", tagEn:"Brand",
   desc:"Sitio de presentación de la marca: cuenta su historia y propósito, y convierte visitantes en seguidores.",
   descEn:"Brand presentation site: tells its story and purpose, turning visitors into followers."},
  {name:"Sabrositas De Mi Tierra", url:"https://sabrositas-de-mi-tierra.pages.dev", tag:"Comida", tagEn:"Food",
   desc:"Empanadas y arepas en el norte de Bogotá, para pedir o reservar.",
   descEn:"Empanadas and arepas in northern Bogotá, to order or book."},
  {name:"Julitas Farm", url:"https://julitas-farm.pages.dev", tag:"Granja", tagEn:"Farm",
   desc:"Granja avícola en Fusagasugá. Apartas tu lote antes de que se acabe.",
   descEn:"Poultry farm in Fusagasugá. Reserve your batch before it runs out."}
];
function estacionBand(){
  let bars="";
  for(let i=0;i<40;i++){ bars+='<i style="animation-delay:-'+(Math.random()*1.1).toFixed(2)+'s;animation-duration:'+(0.75+Math.random()*0.8).toFixed(2)+'s"></i>'; }
  return '<section class="e26" aria-label="Estación 2600">'+
    '<div class="e26-bars" aria-hidden="true">'+bars+'</div>'+
    '<div class="e26-inner">'+
      '<div class="e26-tag">'+L('El lado musical de BASHI','The musical side of BASHI')+'</div>'+
      '<h2 class="e26-title" data-text="ESTACIÓN 2600">ESTACIÓN 2600</h2>'+
      '<p class="e26-sub">'+L('Estudio de grabación · Beats · Mezcla · Hub creativo','Recording studio · Beats · Mixing · Creative hub')+'</p>'+
      '<button class="e26-cta" onclick="goStudio()">'+L('Entrar al estudio','Enter the studio')+' <span>&#8594;</span></button>'+
    '</div>'+
  '</section>';
}
function studioTransHtml(){
  let bars="";
  for(let i=0;i<48;i++){ bars+='<i style="animation-delay:'+(Math.random()*0.5).toFixed(2)+'s"></i>'; }
  return '<div class="st-bars" aria-hidden="true">'+bars+'</div>'+
    '<div class="st-text">'+L('Entrando al estudio','Entering the studio')+'…</div>'+
    '<div class="st-title" data-text="ESTACIÓN 2600">ESTACIÓN 2600</div>'+
    '<div class="st-flash"></div>';
}
function goStudio(){
  let t=document.getElementById("studio-trans");
  if(t) t.remove();
  t=document.createElement("div"); t.id="studio-trans"; t.innerHTML=studioTransHtml();
  document.body.appendChild(t);
  requestAnimationFrame(function(){ t.classList.add("on"); });
  setTimeout(function(){ window.location.href="https://estacion2600.com"; }, 1900);
}
function renderWeb(){
  const app=document.getElementById("app");
  const cards=WEBSITES.map(w0=>
    '<article class="webcard">'+
      '<a class="webshot" href="'+w0.url+'" target="_blank" rel="noopener" aria-label="'+w0.name+'">'+
        '<div class="wbar" aria-hidden="true"><i></i><i></i><i></i><span class="wurl"><b></b>'+w0.url.replace(/^https?:\/\//,'')+'</span></div>'+
        '<div class="wview"><img loading="lazy" decoding="async" src="https://image.thum.io/get/width/900/crop/2400/noanimate/'+w0.url+'" alt="'+w0.name+'"><span class="wplay">'+L('Recorrer sitio','Scroll the site')+'</span></div>'+
      '</a>'+
      '<div class="webmeta"><span class="wtag">'+L(w0.tag,w0.tagEn||w0.tag)+'</span>'+
        '<h3>'+w0.name+'</h3><p>'+L(w0.desc,w0.descEn||w0.desc)+'</p>'+
        '<a class="weblink" href="'+w0.url+'" target="_blank" rel="noopener">'+L('Ver sitio en vivo →','View live site →')+'</a></div>'+
    '</article>'
  ).join("");
  app.innerHTML='<section class="webwrap"><div class="result-meta"><b>'+WEBSITES.length+'</b> '+L('sitios · Diseño & desarrollo web','sites · Web design & development')+'</div>'+
    '<p class="webintro">'+L('Páginas rápidas, a medida y con hosting incluido. Cada proyecto, pensado para que el cliente gane presencia y clientes.','Fast, custom-built sites with hosting included. Each one designed so the client gains presence and customers.')+'</p>'+
    '<div class="webgrid">'+cards+'</div></section>';
  if(window.gsap) gsap.from("#app .webcard",{opacity:0,y:24,duration:.5,stagger:.08,ease:"power2.out",overwrite:true});
  webPreview();
}
function webPreview(){
  const cards=[...document.querySelectorAll("#app .webcard")];
  const medir=function(c){
    const v=c.querySelector(".wview"), im=v&&v.querySelector("img");
    if(!im||!im.naturalWidth) return;
    const alto=v.clientWidth*im.naturalHeight/im.naturalWidth, max=Math.max(0,alto-v.clientHeight);
    c.style.setProperty("--wmax",(-max)+"px");
    c.style.setProperty("--wdur",Math.min(14,Math.max(4,max/120)).toFixed(1)+"s");
  };
  cards.forEach(function(c){
    const im=c.querySelector(".wview img");
    if(im){ if(im.complete) medir(c); else im.addEventListener("load",function(){medir(c);}); }
  });
  window.addEventListener("resize",function(){cards.forEach(medir);},{passive:true});
  const tactil=window.matchMedia("(hover:none)").matches;
  if(tactil && "IntersectionObserver" in window){
    const io=new IntersectionObserver(function(es){
      es.forEach(function(e){ e.target.classList.toggle("vivo",e.isIntersecting&&e.intersectionRatio>.6); });
    },{threshold:[0,.6,1]});
    cards.forEach(function(c){io.observe(c);});
  }
}
function openWeb(){
  state.view="web"; state.rubro=null; state.tipo=null; state.client=null;
  refreshNav();
  history.replaceState(null,"","#web");
  despues(()=>{ window.scrollTo({top:0}); renderWeb(); });
}
function openPrices(){
  turno++;
  state.view="prices";
  if(document.getElementById("menu")) refreshNav();
  history.replaceState(null,"","#prices");
  window.scrollTo({top:0});
  renderPrices();
}
function renderPrices(){
  const app=document.getElementById("app");
  if(!priceUnlocked){
    app.innerHTML=
      '<section class="pgate">'+
        '<div class="plock">&#128274;</div>'+
        '<h2>'+L('Precios &amp; paquetes','Pricing &amp; packages')+'</h2>'+
        '<p>'+L('Sección privada. Ingresa la clave para ver la lista.','Private section. Enter the password to view the list.')+'</p>'+
        '<input id="pgInput" type="password" inputmode="text" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="'+L('C L A V E','P A S S')+'" onkeydown="if(event.key===\'Enter\')priceTry()">'+
        '<button class="btn" style="width:100%" onclick="priceTry()">'+L('Entrar','Enter')+'</button>'+
        '<div class="pgerr" id="pgErr"></div>'+
        '<div class="pgate-alt">'+L('¿No tienes la clave?','No password?')+' <a href="https://wa.me/573245026518?text='+encodeURIComponent(L('Hola Bashi, me interesan tus precios y paquetes','Hi Bashi, I\'m interested in your pricing and packages'))+'" target="_blank" rel="noopener">'+L('Pídela por WhatsApp','Request it on WhatsApp')+'</a></div>'+
      '</section>';
    const i=document.getElementById("pgInput");if(i)i.focus();
    return;
  }
  const CO=priceCur==="cop"&&window.BASHI_CO; /* Colombia: precios fijos en pesos, los mismos de /paquetes/ */
  const tabs=CUR_TABS.filter(([c])=>(c==="cop")===(priceCur==="cop")).map(([c,l])=>'<button class="chip'+(priceCur===c?' on':'')+'" onclick="setCur(\''+c+'\')">'+l+'</button>').join("");
  const enPesos=gr=>{
    const de=it=>({...it,inc:it.li.join(" · "),incEn:(it.liEn||it.li).join(" · "),co:it});
    if(CO.cambia[gr.g]) return {...gr,items:CO.cambia[gr.g].map(de)};
    return {...gr,items:(CO.suma[gr.g]||[]).map(de).concat(gr.items.map(it=>({...it,co:CO.items[gr.g+"|"+it.n]||{}})))};
  };
  const groups=(CO?PRICING.map(enPesos):PRICING).map(gr=>
    '<div class="pgroup"><h3>'+L(gr.g,gr.gEn)+'</h3><div class="gnote">'+L(gr.note,gr.noteEn)+'</div>'+
    gr.items.map(it=>
      '<div class="prow'+(it.rec?' rec':'')+'"><div class="pname">'+L(it.n,it.nEn||it.n)+(it.rec?' <span class="recbadge">'+L('★ Recomendado','★ Recommended')+'</span>':'')+((!it.co&&it.per&&it.per.charAt(0)!=="/")?'<span class="pper">'+(lang==="en"?it.per.replace("c/u","ea"):it.per)+'</span>':'')+(it.inc?'<span class="pinc">'+L(it.inc,it.incEn||it.inc)+'</span>':'')+'</div>'+
      '<div class="pprice">'+(it.co?CO.pesos(it.co,lang==="en"):(it.from?L('desde ','from '):'')+money(it.usd,priceCur)+(it.plus?'+':'')+((it.per&&it.per.charAt(0)==="/")?'<span class="psuf">'+it.per+'</span>':''))+'</div></div>'
    ).join("")+'</div>'
  ).join("");
  app.innerHTML=
    '<section class="prices">'+
      '<div class="phead"><h2>'+L('Precios &amp; paquetes','Pricing &amp; packages')+'</h2><div class="curtog">'+tabs+'</div></div>'+(function(){var rg=currentRegion();var lb=L(rg.label,rg.labelEn||rg.label);return lb?'<div class="pregion">'+L('Mostrando precios para','Showing prices for')+' <b>'+lb+'</b></div>':'';})()+
      '<div class="psub">'+L('Valores de referencia · el precio final depende del alcance del proyecto.','Reference values · final price depends on project scope.')+'</div>'+
      groups+
      '<div class="pfoot">'+
        L('<b>Grabación:</b> cámara especializada para contenido orgánico de redes, o cámara de formato cine con iluminación y estabilización para piezas más cinematográficas.<br><b>Incluye:</b> revisiones razonables; material en bruto y música según el proyecto.<br><b>Precios directos</b> (agendándome a mí). También disponible a <b>tarifa de estudio</b>, más accesible, a través de <a href="https://estacion2600.com" target="_blank" rel="noopener" style="color:var(--green)">Estación 2600</a>.','<b>Filming:</b> content-specialized camera for organic social content, or cinema-format camera with lighting and stabilization for more cinematic pieces.<br><b>Includes:</b> reasonable revisions; raw footage and music depending on the project.<br><b>Direct rates</b> (booking me directly). Also available at a more accessible <b>studio rate</b> through <a href="https://estacion2600.com" target="_blank" rel="noopener" style="color:var(--green)">Estación 2600</a>.')+
        (CO?'<span class="rate">'+L('Valores en pesos, sin IVA.','Prices in Colombian pesos, before VAT.')+'</span>':'<span class="rate">'+L('Referencia','Reference')+': 1 USD ≈ '+FX.dop+' RD$.</span>')+
      '</div>'+
      '<div class="cta" style="margin-top:22px"><a class="btn" href="https://wa.me/573245026518?text='+encodeURIComponent(L('Hola Bashi, quiero cotizar','Hi Bashi, I\'d like a quote'))+'" target="_blank" rel="noopener">'+L('Cotizar por WhatsApp','Quote via WhatsApp')+'</a></div>'+
    '</section>';
}

function runIntro(){
  const intro=document.getElementById("intro"),boot=document.getElementById("boot"),skip=document.getElementById("skip");
  const reduce=window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  const finish=()=>{intro.classList.add("done");skip.style.display="none";};
  if(reduce||!window.gsap){finish();return;}
  skip.style.display="block";
  const lines=["> studiobashi.com","> loading reel...","> ready"];
  let li=0,ci=0;
  function type(){
    if(li>=lines.length)return;
    boot.innerHTML=lines.slice(0,li).join("<br>")+(li<lines.length?"<br>"+lines[li].slice(0,ci)+'<span class="cur"></span>':"");
    if(ci<lines[li].length){ci++;setTimeout(type,26);}
    else{li++;ci=0;setTimeout(type,180);}
  }
  const draw=intro.querySelector(".draw");
  gsap.set(draw,{strokeDasharray:1,strokeDashoffset:1});
  const tl=gsap.timeline({onStart:type});
  tl.fromTo(intro.querySelector(".reticle"),{scale:.6,opacity:0},{scale:1,opacity:1,duration:.7,ease:"power3.out"})
    .to(draw,{strokeDashoffset:0,duration:.9,ease:"power2.inOut"},"<")
    .to(intro.querySelector(".reticle"),{rotate:90,duration:1,ease:"power2.inOut"},"<.2")
    .to(intro.querySelector(".reticle"),{scale:16,opacity:0,duration:.7,ease:"power3.in"},"+=.9")
    .add(finish,"-=.2");
  skip.onclick=()=>{tl.kill();finish();};
}

document.getElementById("yr").textContent=new Date().getFullYear();
window.addEventListener("DOMContentLoaded",()=>{
  buildMenu(); buildSubfilter(); applyStaticI18n();
  window.addEventListener("scroll",()=>{document.body.classList.toggle("scrolled",window.scrollY>150);},{passive:true});
  const h=location.hash.slice(1);
  if(h==="info"){go("info");}
  else if(h==="prices"){openPrices();}
  else if(h==="web"){openWeb();}
  else if(RUBRO_ORDER.includes(h)){state.view="rubro";state.rubro=h;refreshNav();apply();}
  else{state.view="sel";refreshNav();apply();}
  runIntro();
  applyOverrides();
  applyPricing();
});
