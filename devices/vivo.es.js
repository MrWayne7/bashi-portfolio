// Visuals dentro de la landing: usa el mismo motor de visuals/
{const $=i=>document.getElementById(i),nom=$('nom'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;let mueve=!quieto,vis=true,u=0,len=0;
const guarda=()=>{try{localStorage.setItem('dj',nom.value)}catch(e){}};
if(gl){prepara();st.nombre=true;try{const g=localStorage.getItem('dj');if(g)nom.value=g}catch(e){}
const pinta=()=>{for(let i=0;i<70;i++)avanza(.03);dibuja()},hace=()=>{A=identidad(nom.value,null,A);if(!mueve)dibuja()};hace();if(!mueve)pinta();
document.fonts.load('900 100px "Archivo Black"').then(hace).catch(()=>{});
nom.oninput=()=>{guarda();hace()};$('otro').onclick=()=>{st.w=(st.w+1)%MUNDOS.length;if(!mueve)dibuja()};
const m=$('mueve');m.hidden=!quieto;m.onclick=()=>{mueve=!mueve;m.textContent=mueve?'Dejarlo quieto':'Dejar que se mueva'};
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);new ResizeObserver(()=>{if(!mueve)dibuja()}).observe(cv);
const cuadro=t=>{const r=t-u;u=t;if(vis&&mueve){avanza(Math.min(.05,r/1000||.016));dibuja();if(r>26&&r<200)len++;else len=Math.max(0,len-.5);if(len>30&&esc>.45){esc*=.82;len=0}}requestAnimationFrame(cuadro)};requestAnimationFrame(cuadro)}else $('otro').hidden=true}
