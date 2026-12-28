// Oido + dibujo. Las senales salen del sonido real; antes de dar play, de la misma partitura simulada.
const cv=document.getElementById('gl'),gl=cv.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:!!window.__medir});
const st={w:0,K:0,B:0,M:0,H:0,E:0,U:0,D:0,Q:0,Y:0,T:0,head:0,cong:false,calma:false,nombre:false,toma:0,tomaT:-9,sube:false,cmp:false,drops:0,sinBajo:0,bajoProm:.3,ultK:0};
const hist=new Uint8Array(64*128),anillos=Array.from({length:6},()=>[0,0,-99]);let progs={},hTex,A,B2;
function hex(h){return[0,2,4].map(i=>parseInt(h.substr(i,2),16)/255)}
function semilla(s){let h=2166136261;const o=[];for(let k=0;k<8;k++){for(const c of s+'#'+k){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,1540483477);h^=h>>>15;o.push((h>>>0)/4294967296)}return o}
function prog(i){if(progs[i])return progs[i];const m=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(MUNDOS[i].n,gl.getShaderInfoLog(x));return x};
const p=gl.createProgram();gl.attachShader(p,m(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}'));gl.attachShader(p,m(gl.FRAGMENT_SHADER,COMUN+MUNDOS[i].s));gl.linkProgram(p);
const u={};for(const n of['R','O','T','Q','K','B','M','H','E','U','D','W','Y','head','S','V','C','G','N','F','BB'])u[n]=gl.getUniformLocation(p,n);return progs[i]={p,u}}
function edt(f,w,h){const N=Math.max(w,h),v=new Int32Array(N),z=new Float64Array(N+1),d=new Float64Array(N),g=new Float64Array(N);
const L=(n)=>{let k=0;v[0]=0;z[0]=-1e20;z[1]=1e20;for(let q=1;q<n;q++){let s;do{const r=v[k];s=(g[q]+q*q-g[r]-r*r)/(2*q-2*r)}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=1e20}k=0;for(let q=0;q<n;q++){while(z[k+1]<q)k++;d[q]=(q-v[k])**2+g[v[k]]}};
for(let x=0;x<w;x++){for(let y=0;y<h;y++)g[y]=f[y*w+x];L(h);for(let y=0;y<h;y++)f[y*w+x]=d[y]}for(let y=0;y<h;y++){for(let x=0;x<w;x++)g[x]=f[y*w+x];L(w);for(let x=0;x<w;x++)f[y*w+x]=d[x]}return f}
function suave(f,w,h){let a=f;for(let z=0;z<4;z++){const b=new Float32Array(a.length),R=4,H=z%2==0,n=H?w:h,m=H?h:w,at=(i,j)=>H?j*w+i:i*w+j;for(let j=0;j<m;j++){let s=0;for(let i=-R;i<=R;i++)s+=a[at(Math.max(0,Math.min(n-1,i)),j)];for(let i=0;i<n;i++){b[at(i,j)]=s/(2*R+1);s+=a[at(Math.min(n-1,i+R+1),j)]-a[at(Math.max(0,i-R),j)]}}a=b}return a}
// Camara: el nombre completo aparece por momentos; el resto del tiempo se viaja dentro de sus letras
function toma(id,k,asp){if(st.nombre||k%3==0)return[0,0,1,0];const r=semilla(id.sem+'t'+k),W=Math.min(asp*.98,2);return[(r[0]-.5)*.78*W,(r[1]-.5)*id.bb*W*.9,2.4+r[2]*3.2,(r[3]-.5)*1.5]}
function camara(id,asp){const a=toma(id,st.toma-1,asp),b=toma(id,st.toma,asp),e=st.T-st.tomaT,z=1-Math.pow(1-Math.min(1,e/.9),4),v=a.map((x,i)=>i==2?Math.exp(Math.log(x)*(1-z)+Math.log(b[2])*z):x+(b[i]-x)*z);if(b[2]>1){v[0]+=Math.sin(st.Q*.10)*.05*z;v[1]+=Math.cos(st.Q*.08)*.03*z;v[3]+=Math.sin(st.Q*.06)*.12*z}else v[2]*=1+.03*Math.sin(st.Q*.2);return v}
function identidad(txt,img,viejo){const w=1536,h=768,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});let sem=txt||'DJ';
if(img){const k=Math.min(w*.86/img.width,h*.8/img.height),iw=img.width*k,ih=img.height*k;x.drawImage(img,(w-iw)/2,(h-ih)/2,iw,ih)}
else{let t=(txt||'DJ').toUpperCase().trim(),L=[t];const pp=t.split(/\s+/);if(t.length>8&&pp.length>1){let b=1,m=99;for(let i=1;i<pp.length;i++){const a=Math.max(pp.slice(0,i).join(' ').length,pp.slice(i).join(' ').length);if(a<m){m=a;b=i}}L=[pp.slice(0,b).join(' '),pp.slice(b).join(' ')]}
x.fillStyle='#fff';x.textAlign='center';x.textBaseline='alphabetic';let z=L.length>1?380:520;const F=()=>x.font='900 '+z+'px "Archivo Black","Arial Black",sans-serif';F();while(Math.max(...L.map(l=>x.measureText(l).width))>w*.88&&z>30){z-=4;F()}
const lh=z*.84,cap=z*.70,tot=cap+lh*(L.length-1);L.forEach((l,i)=>x.fillText(l,w/2,(h-tot)/2+cap+i*lh))}
const px=x.getImageData(0,0,w,h).data,n=w*h,a=new Float64Array(n),b=new Float64Array(n);
let op=0;if(img){for(let i=0;i<n;i++)if(px[i*4+3]>128)op++}
// Un logo sin transparencia: se separa por contraste con la esquina
let ref=null;if(img){const iw=img.width*Math.min(w*.86/img.width,h*.8/img.height),ih=img.height*Math.min(w*.86/img.width,h*.8/img.height);if(op>iw*ih*.93){const ix=(Math.round((h-ih)/2+3)*w+Math.round((w-iw)/2+3))*4;ref=[px[ix],px[ix+1],px[ix+2]]}}
let mn=h,mx=0;for(let i=0;i<n;i++){let al=px[i*4+3]>127;if(al&&ref)al=Math.abs(px[i*4]-ref[0])+Math.abs(px[i*4+1]-ref[1])+Math.abs(px[i*4+2]-ref[2])>120;a[i]=al?0:1e12;b[i]=al?1e12:0;if(al){const y=i/w|0;if(y<mn)mn=y;if(y>mx)mx=y}}
edt(a,w,h);edt(b,w,h);const f=new Float32Array(n);for(let i=0;i<n;i++)f[i]=(Math.sqrt(a[i])-Math.sqrt(b[i]))/w;
if(img){let q=0;for(let i=0;i<n;i+=37)q=(q*31+px[i*4]+px[i*4+3])|0;sem='logo'+q}
const t=viejo?.t||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);const W2=w/2,H2=h/2,f2=new Float32Array(W2*H2);for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){let s=0;for(let j=-1;j<3;j++)for(let i=-1;i<3;i++)s+=f[Math.max(0,Math.min(h-1,y*2+j))*w+Math.max(0,Math.min(w-1,x*2+i))];f2[y*W2+x]=s/16}
const g=suave(f2,W2,H2),fg=new Float32Array(W2*H2*2);for(let i=0;i<f2.length;i++){fg[i*2]=f2[i];fg[i*2+1]=g[i]}gl.texImage2D(gl.TEXTURE_2D,0,gl.RG16F,W2,H2,0,gl.RG,gl.FLOAT,fg);
for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
return{t,sem,s:semilla(sem),bb:Math.max(.12,(mx-mn+1)/h/2),txt}}
function paleta(w,id){return MUNDOS[w].p[Math.floor(id.s[4+w%4]*4.999)]}
// ---- sonido de muestra: 124 bpm, ciclo de 16 compases con subida y drop
const BPM=124,S16=60/BPM/4;let ac,an,mas,src,t0=0,sig=0,paso=0,sonando=false,propia=false,buf,esp,ond;
function notaEn(p){const c=Math.floor(p/16)%16,s=p%16,br=c>=11&&c<15,vac=c==15;return{c,s,kick:!br&&!vac&&s%4==0,clap:!br&&!vac&&s%8==4||(c==14&&s%2==0),hat:!vac&&s%4==2,hh:!br&&s%2==1,
bajo:!br&&!vac&&[0,3,6,10,11,14].includes(s)?[41,41,44,41,48,39][[0,3,6,10,11,14].indexOf(s)]-(c%8>5?3:0):0,ac:[0,3,8,11].includes(s)&&!vac,sube:br?(c-11+s/16)/4:0,vac}}
function toca(p,t){const n=notaEn(p),env=(g,a,v,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d)};
const osc=(ty,f,v,d,fc)=>{const o=ac.createOscillator(),g=ac.createGain(),l=ac.createBiquadFilter();o.type=ty;o.frequency.value=f;l.frequency.setValueAtTime(fc||9000,t);l.frequency.exponentialRampToValueAtTime(Math.max(80,(fc||9000)*.3),t+d);env(g,.004,v,d);o.connect(l).connect(g).connect(mas);o.start(t);o.stop(t+d+.05);return o};
const rui=(v,d,hp)=>{const o=ac.createBufferSource(),g=ac.createGain(),l=ac.createBiquadFilter();o.buffer=buf;l.type='highpass';l.frequency.value=hp;env(g,.002,v,d);o.connect(l).connect(g).connect(mas);o.start(t,Math.random());o.stop(t+d+.05)};
if(n.kick){const o=osc('sine',150,.9,.32);o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(46,t+.09);rui(.12,.02,2000)}
if(n.clap)rui(.32,.17,1100);if(n.hat)rui(.17,.11,7500);if(n.hh)rui(.07,.04,9000);
if(n.bajo)osc('sawtooth',440*2**((n.bajo-69)/12),.30,.2,700);
if(n.ac)for(const m of(n.c%8>5?[60,63,67,70]:[63,67,70,72]))osc('triangle',440*2**((m-69)/12),.085,n.sube?.3:.16,900+n.sube*5000);
if(n.sube)rui(.03+.16*n.sube,.12,1500+5000*n.sube)}
function reloj(){if(!sonando||propia)return;while(sig<ac.currentTime+.16){toca(paso,sig);paso++;sig+=S16}setTimeout(reloj,40)}
async function audio(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();an=ac.createAnalyser();an.fftSize=2048;an.smoothingTimeConstant=.55;mas=ac.createGain();mas.gain.value=.75;const cp=ac.createDynamicsCompressor();mas.connect(cp).connect(an).connect(ac.destination);esp=new Uint8Array(an.frequencyBinCount);buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}await ac.resume()}
async function play(){await audio();if(src){try{src.stop()}catch(e){}src=null}propia=false;sonando=true;paso=0;sig=ac.currentTime+.06;reloj()}
function pausa(){sonando=false;if(src){try{src.stop()}catch(e){}src=null}}
async function cancion(file){await audio();const b=await ac.decodeAudioData(await file.arrayBuffer());pausa();propia=true;src=ac.createBufferSource();src.buffer=b;src.loop=true;src.connect(mas);src.start();sonando=true}
const ban=new Float32Array(64);let relF=0;
function oye(dt){if(sonando&&an){an.getByteFrequencyData(esp);const ny=ac.sampleRate/2;for(let i=0;i<64;i++){const a=30*Math.pow(500,i/64),b=30*Math.pow(500,(i+1)/64),x=Math.floor(a/ny*esp.length),y=Math.max(x+1,Math.ceil(b/ny*esp.length));let m=0;for(let j=x;j<y&&j<esp.length;j++)m=Math.max(m,esp[j]);ban[i]=Math.pow(m/255,1.9)*(.85+.5*i/64)}}
else{relF+=dt;const p=relF/S16,k=Math.floor(p),f=p-k;for(let i=0;i<64;i++)ban[i]*=Math.pow(.02,dt/.35);const n=notaEn(k+112);if(f<.4){const q=Math.exp(-f*3);const put=(c,w,v)=>{for(let i=0;i<64;i++){const e=Math.exp(-(((i-c)/w)**2))*v*q;if(e>ban[i])ban[i]=e}};
if(n.kick)put(6,5,.95);if(n.clap)put(40,9,.6);if(n.hat)put(55,6,.6);if(n.hh)put(58,4,.3);if(n.bajo)put(11+(n.bajo-38)*.7,4,.75);if(n.ac)put(28+n.sube*14,6,.55);if(n.sube)put(42,14,.15+.5*n.sube)}}
const pr=(a,b)=>{let s=0;for(let i=a;i<b;i++)s+=ban[i];return s/(b-a)};const lo=pr(2,14),mi=pr(18,40),al=pr(44,64),en=pr(0,64);
const at=(a,b,s,r)=>b>a?a+(b-a)*(1-Math.exp(-dt/s)):a+(b-a)*(1-Math.exp(-dt/r));
const lim=.5*st.bajoProm+.12;if(lo>lim&&lo>st.B*1.25+.05&&st.T-st.ultK>.2){st.ultK=st.T;st.golpe=1;const i=anillos.shift();anillos.push([(Math.random()-.5)*1.1,(Math.random()-.5)*.6,st.T]);if(st.sinBajo>1.3){st.D=1;st.drops++;st.U*=.3}st.Y+=.25}
st.golpe=Math.max(0,(st.golpe||0)-dt/.09);st.K=at(st.K,st.golpe>0?1:0,.03,.16);st.B=at(st.B,lo,.02,.2);st.bajoProm=at(st.bajoProm,lo,2.5,7);st.M=at(st.M,mi,.04,.25);st.H=at(st.H,al,.03,.18);st.E=at(st.E,en,.3,.8);
if(st.T-st.ultK>1&&en>.03)st.sinBajo+=dt;else st.sinBajo=st.T-st.ultK>.9?st.sinBajo:0;
const ob=st.sube?1:Math.min(1,st.sinBajo/6);st.U=at(st.U,ob,st.sube?.9:.5,.18);st.D*=Math.exp(-dt/.55)}
let fila=0;function avanza(dt){st.T+=dt;const dr=st.drops;oye(dt);const ed=st.T-st.tomaT;if(st.drops!=dr){st.toma+=(3-st.toma%3)%3;st.tomaT=st.T}else if(ed>(st.toma%3?7.7:5.8)&&(st.ultK==st.T||ed>11)&&st.U<.3){st.toma++;st.tomaT=st.T}const c=st.calma?.35:1;st.Q+=dt*(.35+st.E*3.2+st.K*1.2+st.D*2)*c;fila+=dt;if(fila>S16*.5){fila=0;st.head=(st.head+1)%128}
for(let i=0;i<64;i++)hist[st.head*64+i]=Math.min(255,ban[i]*255)}
function pinta(id,x,y,w,h){const{p,u}=prog(st.w),c=st.calma?.35:1;gl.viewport(x,y,w,h);gl.useProgram(p);gl.uniform2f(u.R,w,h);gl.uniform2f(u.O,x,y);for(const k of['T','Q','Y','head'])gl.uniform1f(u[k],st[k]);for(const k of['K','B','M','H','E','U','D'])gl.uniform1f(u[k],st[k]*c);
gl.uniform1f(u.W,Math.min(w/h*.98,2.0));gl.uniform1f(u.BB,id.bb);gl.uniform4fv(u.S,id.s.slice(0,4));gl.uniform4fv(u.V,camara(id,w/h));gl.uniform3fv(u.C,paleta(st.w,id).flatMap(hex));gl.uniform3fv(u.G,anillos.flat());
gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,id.t);gl.uniform1i(u.N,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,hTex);gl.uniform1i(u.F,1);gl.drawArrays(gl.TRIANGLES,0,3);gl.activeTexture(gl.TEXTURE0)}
let esc=1;function dibuja(){const r=cv.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,1.75)*esc,w=Math.round(r.width*q),h=Math.round(r.height*q);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,hTex);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,64,128,gl.RED,gl.UNSIGNED_BYTE,hist);
if(st.cmp){if(w>h){const m=w>>1;pinta(A,0,0,m-2,h);pinta(B2,m+2,0,w-m-2,h)}else{const m=h>>1;pinta(A,0,m+2,w,h-m-2);pinta(B2,0,0,w,m-2)}}else pinta(A,0,0,w,h)}
function prepara(){gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);hTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,hTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,64,128,0,gl.RED,gl.UNSIGNED_BYTE,hist);for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);gl.disable(gl.DEPTH_TEST);gl.disable(gl.DITHER);gl.bindVertexArray(gl.createVertexArray())}
