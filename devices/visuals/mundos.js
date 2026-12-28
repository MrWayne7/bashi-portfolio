// Seis mundos. Un solo pase de fragmento cada uno, para poder llevarlos a jit.gl.slab.
const COMUN=`#version 300 es
precision highp float;out vec4 o;
uniform vec2 R,O;uniform float T,Q,K,B,M,H,E,U,D,W,Y,head;uniform vec4 S,V;uniform vec3 C[5];uniform vec3 G[6];uniform sampler2D N,F;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}
vec2 nq(vec2 p){float a=cos(V.w),b=sin(V.w);p=mat2(a,b,-b,a)*p/V.z+V.xy;vec2 u=p/vec2(W,W*.5)+.5,c=clamp(u,.004,.996);return (texture(N,vec2(c.x,1.-c.y)).rg*W+length((u-c)*vec2(W,W*.5)))*V.z;}
float nd(vec2 p){return nq(p).r;}
float hi(float b,float a){return texelFetch(F,ivec2(int(clamp(b,0.,63.)),int(mod(head-a+1280.,128.))),0).r;}
vec3 pal(int i){return C[i];}
`;
const MUNDOS=[
{id:'cut',n:'Cutout',d:'Layers of cut paper that open until they reach your name. The kick pushes them outward.',
p:[['f6efe0','ff5a36','1b3fd6','ffc21a','121433'],['fff3e6','ff86b0','e0263c','2b2a6e','ffd23f'],['e9f0ff','2456ff','0e1b5c','ff6a1f','fff04a'],['ffe9d1','d9381e','6b1030','f49ac1','fff6dd'],['f2f2ea','8a5cff','22145e','ff7f50','d9ff5a']],
s:`void main(){vec2 p=(gl_FragCoord.xy-O-.5*R)/R.y;vec2 L=vec2(-.018,.028);float fr=2.+S.x*2.5;
vec2 w=vec2(Q*.10,Q*.06);float n0=fb(p*fr+S.zw*30.+w),n1=fb((p+L)*fr+S.zw*30.+w);
float a0=atan(p.y,p.x);float k=floor(3.+S.y*6.);float d0=nd(p),d1=nd(p+L);
float h0=d0+(n0-.5)*(.34+U*.25)+.03*sin(a0*k+Q*.3),h1=d1+(n1-.5)*(.34+U*.25)+.03*sin(atan(p.y+L.y,p.x+L.x)*k+Q*.3);
vec3 c=pal(4);float open=.05+K*.022+D*.12-U*.05;int cap=0;
for(int i=6;i>=0;i--){float t=open+float(i)*(.066+.02*S.x);float b=float(i);
float e0=h0+.022*sin(p.x*9.+b*2.1+Q*.4),e1=h1+.022*sin((p.x+L.x)*9.+b*2.1+Q*.4);
if(e0>t){int j=(i+1)-((i+1)/4)*4;c=pal(j);float g=ns(gl_FragCoord.xy*.7)*.035;c*=1.-g;
float up=t+(.066+.02*S.x);float eu=h1+.022*sin((p.x+L.x)*9.+(b+1.)*2.1+Q*.4);if(i<6)c*=1.-.42*smoothstep(up-.035,up+.02,eu);
c+=.10*smoothstep(.006,.0,e0-t);cap=1;break;}}
if(cap==0){c=pal(4);c*=1.-.45*smoothstep(open-.05,open+.02,h1);}
float a=1.2/R.y;vec3 nm=pal(0);float sh=smoothstep(.02,-.01,nd(p+L*.6));c=mix(c,c*.55,sh*step(0.,d0));if(d0<0.&&V.z>1.2){float z=smoothstep(1.2,2.2,V.z);float q0=-d0+(n1-.5)*.22,q1=-d1+(n0-.5)*.22;for(int i=0;i<4;i++){float t=.11+float(i)*.085-K*.02;if(q0>t){nm=mix(nm,pal((i*2+1)-((i*2+1)/5)*5),z);}else{nm*=1.-.38*z*smoothstep(t-.05,t+.015,-d1+(n1-.5)*.22+.03);break;}}}
c=mix(c,nm,smoothstep(a,-a,d0));o=vec4(c,1);}`},
{id:'loom',n:'Loom',d:'The song is woven live. Each row is one instant of sound, and your name stays in the cloth.',
p:[['1a1026','e8362e','ffb21e','f7ead0','1f8f8a'],['0d1a3a','ff5fa2','ffd84d','fff7ea','3b6cff'],['2a0d12','ff6b2c','f4c9a0','fff4df','7a1fa2'],['101010','f2f2ec','d6261f','f2f2ec','8c8c86'],['16203a','35c2a1','f9e27d','fffbe8','f0532d']],
s:`void main(){vec2 p=(gl_FragCoord.xy-O-.5*R)/R.y;
p+=vec2(sin(p.y*4.+Q*.5),sin(p.x*3.2+Q*.4))*(.008+B*.012);float n=R.x>R.y?66.:92.;vec2 g=p*n;vec2 c=floor(g),f=fract(g)-.5;
float hw=floor(.5*R.x/R.y*n);float per=floor(18.+S.x*22.);float mx=abs(mod(abs(c.x)+per*.5,per)-per*.5);
float age=floor(n*.5)-c.y;float v=hi(mx/(per*.5)*44.+2.,age);
float ge=mod(mx+floor(S.y*5.+1.)*abs(mod(c.y+head,16.)-8.),8.);float q=v*1.7+(ge<2.?.17:0.)-(ge>5.?.08:0.)+.05;
int id=q<.12?0:q<.30?4:q<.58?1:2;
float d=nd((c+.5)/n);if(d<0.)id=3;else if(d<1.6/n)id=0;
float tw=floor(2.+S.z*2.);bool ov=mod(c.x+c.y*(tw>2.?1.:2.),tw+1.)>.5;
vec3 k=ov?pal(id):mix(pal(0),pal(id),.62);float r=ov?f.y:f.x,l=ov?f.x:f.y;
float s=sqrt(max(0.,1.-r*r*3.4));k*=.42+.66*s;k*=1.-.35*smoothstep(.3,.5,abs(l));k*=.93+.1*ns(vec2(l*3.,r*22.)+c*3.);
k*=.9+.16*sin(p.x*3.2+Q*.4+1.);if(age<2.&&age>=0.)k*=1.12;o=vec4(k,1);}`},
{id:'plate',n:'Plate',d:'Sand on a vibrating plate. The bass picks the figure and every kick shakes it.',
p:[['b5361c','f8e6c8','7c1d10','ffd9a0','2a0906'],['14307a','f3ead2','0a1a4a','9fc4ff','050c26'],['d9a514','2a1606','a8790a','fff2c4','3a2203'],['3d1557','ffc7dd','220a33','ff8a5c','11041b'],['0f6b63','fbeecb','07403c','ff9a6b','031f1d']],
s:`float ch(vec2 p,float a,float b){p*=3.14159;return cos(a*p.x)*cos(b*p.y)+(S.z>.5?1.:-1.)*cos(b*p.x)*cos(a*p.y);}
void main(){vec2 p=(gl_FragCoord.xy-O-.5*R)/R.y;float s=floor(Y),z=smoothstep(0.,.5,fract(Y));
#define md(i) vec2(1.+floor(h1(vec2(i,S.x*91.))*4.),3.+floor(h1(vec2(i,S.y*57.))*5.))
vec2 a=md(s),b=md(s+1.);vec2 q=p*(1.+.03*K);
float f=mix(ch(q,a.x,a.y),ch(q,b.x,b.y),z);f+=.12*sin(length(p)*18.-Q*2.)*U;
float d=nd(p);float cz=smoothstep(1.2,2.2,V.z);if(d<0.)f=ch(q*1.3+.3,b.y,a.x+2.);float wd=.05+.10*M+.5*U*U+.04*K;float den=exp(-f*f/(wd*wd*2.2));den=max(den*smoothstep(0.,.05,d),exp(-pow((d-.012)/.013,2.)));den+=.018+.05*H;
den*=mix(smoothstep(-.004,.006,d),d<0.?.9*smoothstep(.0,-.03,d):1.,cz);float e=1.5/R.y;
vec3 c=mix(pal(0),pal(2),smoothstep(.1,1.,length(p*vec2(.75,1.))));c*=.94+.07*ns(vec2(p.x*3.,p.y*340.));c*=1.+.05*f;
c=mix(c,mix(pal(4),pal(4)*1.4,p.y+.5),smoothstep(e,-e,d)*.92);for(int i=0;i<3;i++){float k=float(i),cs=(R.y<900.?210.:300.)/(1.+k*.35);vec2 g=p*cs+k*17.3;g+=K*.8*(vec2(ns(p*40.+T*9.),ns(p*40.-T*9.))-.5);vec2 id=floor(g),u=fract(g)-.5;
vec2 jo=vec2(h1(id+k),h1(id+9.1))-.5;float r=length(u-jo*.45),on=step(h1(id*1.7+3.+k),den*.72);float g0=smoothstep(.42,.24,r)*on;
float sd=smoothstep(.5,.2,length(u-jo*.45-vec2(.16,-.2)))*on;c*=1.-.3*sd*(1.-g0);c=mix(c,mix(pal(1),pal(3),h1(id+5.)*.8)*(.86+.3*(u.y-u.x)),g0);}
o=vec4(c,1);}`},
{id:'mercury',n:'Mercury',d:'Your name in liquid metal. It melts during the build and comes back together on the drop.',
p:[['ff3d7f','fff0e0','2a0420','ffd23f','ffffff'],['f4f1ea','ffffff','15151a','ff4d1f','bcd3ff'],['1c39ff','eaf0ff','050a3a','ff9ecb','ffffff'],['ff6a13','fff3d6','3a0a00','ffe14a','ffffff'],['c9b6ff','ffffff','1f0f4a','ff7a59','fdfbff']],
s:`float ht(vec2 p){float ml=U*U*.16;vec2 q=p+ml*(vec2(fb(p*3.+Q*.5+S.x*9.),fb(p*3.-Q*.4+S.y*9.+4.))-.5)*2.;q.y+=ml*.4*ns(vec2(p.x*9.+S.z*50.,1.));
float d=nq(q).g-.004-B*.007-K*.004;float w=(.045+.02*S.x)*sqrt(V.z);float t=clamp(-d/w,0.,1.);float h=w*.9*sqrt(max(0.,1.-(1.-t)*(1.-t)));
for(int i=0;i<6;i++){float a=T-G[i].z;if(a<3.){float r=length(p-G[i].xy)-a*.42;h+=.0045*sin(r*60.)*exp(-r*r*130.)*exp(-a*1.3);}}
h+=.010*fb(p*(1.4+S.y*2.)+Q*.16+S.zw*20.);return h;}
vec3 ev(vec3 n){float y=n.y*.9+n.x*.32*(S.w-.3),x=n.x;vec3 c=mix(pal(2),pal(0),smoothstep(-.75,-.02,y));c=mix(c,pal(1),smoothstep(.0,.05,y)*.95);c=mix(c,pal(4)*.72+pal(0)*.2,smoothstep(.12,.6,y));
c=mix(c,pal(2),smoothstep(.62,.72,y)*.8);c=mix(c,pal(3),smoothstep(.06,.0,abs(y+.33+x*.3))*.9);c+=.5*smoothstep(.09,.0,abs(x-.45+y*.2));return c;}
void main(){vec2 p=(gl_FragCoord.xy-O-.5*R)/R.y;float e=.004;float h=ht(p);vec2 g=vec2(ht(p+vec2(e,0))-h,ht(p+vec2(0,e))-h)/e;
float d=nd(p);vec3 n=normalize(vec3(-g*1.15,1.));vec3 r=reflect(vec3(p*.35,-1.),n);float metal=smoothstep(.12,.35,length(g))+smoothstep(.012,.03,h);
vec3 bg=pal(0)*(1.05-.35*length(p));bg+=(pal(1)-bg)*smoothstep(.05,.28,g.y)*.55;bg=mix(bg,pal(2),smoothstep(-.03,-.26,g.y)*.5);
float sh=smoothstep(.10,-.02,nd(p+vec2(-.02,.035)));bg=mix(bg,pal(2),sh*.42);vec3 c=mix(bg,ev(normalize(r)),clamp(metal,0.,1.)*smoothstep(.02+U*.14,.0,d-.004-U*.1));o=vec4(c,1);}`},
{id:'beam',n:'Beam',d:'Light pouring through the letters and across the smoke. The bass moves the source.',
p:[['160406','ff2a12','ffb060','fff1dc','5a0a08'],['04101c','1fa0ff','b6f0ff','ffffff','06385e'],['12051c','ff3fa8','ffc27a','fff2ea','4a0c4e'],['10100a','ffd400','fff6b8','ffffff','5a4a00'],['03140f','10d99a','e6ffb0','ffffff','06503c']],
s:`void main(){vec2 p=(gl_FragCoord.xy-O-.5*R)/R.y;float an=Q*(.12+.12*S.x)*(S.y>.5?1.:-1.)+S.z*6.28;vec2 src=vec2(cos(an)*.55,sin(an*1.3)*.32)*(1.-.5*U);
float len=.62+.10*B+.12*K+.25*D;float jt=h1(gl_FragCoord.xy+fract(T)*61.);float a=0.,b=0.,dc=1.;
for(int i=0;i<34;i++){float t=(float(i)+jt)/34.;vec2 q=mix(p,src,t*len);float m=smoothstep(.006,-.006,nd(q));a+=m*dc;b+=smoothstep(.004,-.008,nd(mix(p,src,t*len*.72)))*dc;dc*=.955;}
a/=15.;b/=15.;float sm=.55+.75*fb(p*3.2+vec2(Q*.12,-Q*.07)+S.zw*9.)*fb(p*1.3-Q*.05)*1.7;
float fan=.8+.35*sin(atan(p.y-src.y,p.x-src.x)*floor(8.+S.w*20.)+Q*.6);
vec3 c=mix(pal(0),pal(4),.55*sm*exp(-length(p-src)*1.3));c+=pal(1)*a*sm*fan*1.15;c+=pal(2)*b*b*sm*1.1;float d=nd(p),e=1.5/R.y;
c+=pal(1)*.35*exp(-max(d,0.)*26.);float cz=smoothstep(1.2,2.2,V.z);if(d<0.)c=mix(c,c*.35+pal(4)*.35*sm,cz);c=mix(c,pal(3),smoothstep(e,-e,d)*(.88+.08*K)*mix(1.,exp(d*30.),cz));c=c/(1.+.22*c);o=vec4(c+ (jt-.5)*.012,1);}`},
{id:'strip',n:'Strip',d:'Your name fills the screen and gets cut into strips. Each one slides with a different part of the sound.',
p:[['f3efe6','e3170a','111111','e3170a','f3efe6'],['ffdd00','111111','ff3b7c','111111','ffdd00'],['111111','f5f5f0','2b59ff','f5f5f0','111111'],['ff8fc0','5a0032','fff5e0','5a0032','ff8fc0'],['0a2cff','fff36b','ffffff','fff36b','0a2cff']],
s:`uniform float BB;void main(){vec2 u=(gl_FragCoord.xy-O)/R;float n=floor(7.+S.x*9.);bool vt=S.y>.72&&R.x>R.y;float ax=vt?u.x:u.y,al=vt?u.y:u.x;
float i=floor(ax*n),v=hi(mod(i*floor(3.+S.z*5.),n)/n*46.+2.,0.),v2=hi(mod(i*floor(3.+S.z*5.),n)/n*46.+2.,3.);
float dir=mod(i,2.)<1.?1.:-1.;float turn=floor(Y*2.),z=smoothstep(0.,.35,fract(Y*2.));float pk=step(.62,h1(vec2(i,turn+S.w*40.)));float pk0=step(.62,h1(vec2(i,turn-1.+S.w*40.)));
float sh=dir*(mix(v2,v,.5)*(.10+.10*S.w)+U*.35*h1(vec2(i,3.)))+D*dir*.5*h1(vec2(i,8.));
vec2 q=u;if(vt)q.y+=sh;else q.x+=sh+ .5*0.;q.x=fract(q.x);q.y=fract(q.y);
vec2 t=vec2(.035+q.x*.93,.5+(q.y-.5)*BB*2.06);t.y=1.-t.y;float d=texture(N,t).r;float f=max(fwidth(d),1e-4);if(f>.05)f=.0015;float ink=smoothstep(f,-f,d);
float inv=mix(pk0,pk,step(al,z*1.001));vec3 bg=mix(pal(0),pal(1),inv),fg=mix(pal(1),pal(0),inv);float acc=step(.86,h1(vec2(i,floor(Y)+S.z*70.)));if(acc>.5&&inv<.5){bg=pal(2);fg=pal(0);}
vec3 c=mix(bg,fg,ink);o=vec4(c,1);}`}
];
