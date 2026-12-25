// Materiales: todas las fachadas, tejados y suelos se dibujan con fórmulas, sin imágenes.
import * as T from 'three';
export const U={noche:{value:0},tiempo:{value:0}};
const COMUN=`
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float rec(vec2 p,vec2 a,vec2 b,float e){vec2 s=smoothstep(a-e,a+e,p)*(1.-smoothstep(b-e,b+e,p));return s.x*s.y;}
vec3 piedra(vec2 p,vec3 c,float px){float r=floor(p.y/.42);float w=.62+.3*h1(r);float x=p.x/w+h1(r+9.)*7.;vec2 id=vec2(floor(x),r);
 float k=h2(id+3.);vec2 f=vec2(fract(x)*w,fract(p.y/.42)*.42);float j=min(min(f.x,w-f.x),min(f.y,.42-f.y));float fade=clamp(1.-px*3.,0.,1.);
 c*=mix(1.,.8+.36*k,fade);c*=mix(1.,.72+.28*smoothstep(.0,.03+px,j),fade);return c*(.93+(fade>0.?.14*vn(p*5.)*fade:0.));}
`;
export const inyecta=(m,{vs='',vm='',fs='',fc='',fe=''},id)=>{m.onBeforeCompile=s=>{s.uniforms.uNoche=U.noche;s.uniforms.uT=U.tiempo;Object.assign(s.uniforms,m.userData.u||{});
 s.vertexShader=vs+'\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+vm);
 s.fragmentShader='uniform float uNoche;uniform float uT;\n'+COMUN+fs+'\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+fc).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+fe);};m.customProgramCacheKey=()=>id;return m;};

// Tipos de muro: 0 medianera, 1 calle con puerta, 2 calle, 3 trasera, 4 nave, 5 piedra, 6 galería del ayuntamiento, 7 convento, 8 campanario
// Se hacen tres versiones más cortas (calle, medianera y piedra) para que cada pared calcule solo lo suyo: los trozos ⟦X … X⟧ que no tocan se quitan.
const recorta=(t,q)=>[...'PMC'].reduce((t,l)=>q.includes(l)?t.replaceAll('⟦'+l,'').replaceAll(l+'⟧',''):t.replace(new RegExp('⟦'+l+'[^]*?'+l+'⟧','g'),''),t);
export const muro=q=>inyecta(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),{
vs:`attribute vec4 aP;attribute vec4 aQ;varying vec2 vP;flat varying vec2 vL;flat varying vec4 vQ;varying vec3 vD;`,vm:`vP=aP.xy;vL=aP.zw;vQ=aQ;{vec3 d=cameraPosition-position;vD=vec3(d.x*normal.z-d.z*normal.x,d.y,dot(d,normal));}`,
fs:`varying vec2 vP;flat varying vec2 vL;flat varying vec4 vQ;varying vec3 vD;`+(q==='C'?'uniform sampler2D tF;\n#define FI(n) texelFetch(tF,ivec2((n)&1023,(n)>>10),0)\n':''),
fc:recorta(`
vec3 c=diffuseColor.rgb;float luz=0.;
{float u=vP.x,v=vP.y,L=vL.x,H=vL.y,sd=fract(vQ.x*.61803),F=mod(vQ.y,10.),er=mod(floor(vQ.y/10.),3.),tien=floor(vQ.y/30.),k=floor(vQ.z+.5),bal=vQ.w;float px=max(length(vec2(dFdx(u),dFdy(u))),length(vec2(dFdx(v),dFdy(v))));float e=px*.6+.004;
vec2 q=vec2(u,v);
⟦Pif(k>=5.){c=piedra(q,c,px);
 if(k==6.){float Lg=L-5.2,w=Lg/11.,cu=(fract(u/w)-.5)*w,hw=w*.5-.27,gal=step(u,Lg);
  float d=min(1.,rec(vec2(cu,v),vec2(-hw,5.),vec2(hw,7.1),e)+(1.-smoothstep(hw-e,hw+e,length(vec2(cu,v-7.1))))*step(7.1,v))*gal;
  vec3 in_=vec3(.86,.84,.78)*(.55+.25*smoothstep(5.,8.,v));in_=mix(in_,vec3(.20,.13,.09),rec(vec2(cu,v),vec2(-.6,5.),vec2(.6,7.3),e));
  float bar=step(v,6.05)*max(step(5.95,v),step(.72,fract(cu/.13)))*clamp(1.5-px*18.,.25,1.);in_=mix(in_,vec3(.05),bar);
  float mar=rec(vec2(cu,v),vec2(-hw-.18,5.),vec2(hw+.18,7.1),e)+(1.-smoothstep(hw+.18-e,hw+.18+e,length(vec2(cu,v-7.1))))*step(7.1,v);
  c=mix(c,vec3(.80,.72,.55),min(mar,1.)*gal);float col=step(abs(abs(cu)-w*.5),.3)*step(5.,v)*step(v,7.1)*gal;c=mix(c,vec3(.80,.72,.56)*(.8+.2*sin(cu*30.)),col*(1.-d));c=mix(c,in_,d);luz+=d*.55;
  c*=1.-.35*rec(q,vec2(0,4.55),vec2(L,4.62),e);
  float pu=abs(u-Lg*.5);float dr=rec(vec2(pu,v),vec2(-1.,-1.),vec2(1.15,3.1),e);c=mix(c,vec3(.92,.88,.78),rec(vec2(pu,v),vec2(-1.,-1.),vec2(1.6,3.6),e));c=mix(c,vec3(.24,.14,.08)*(.8+.3*step(.1,fract(pu/.38))),dr);
  float wu=(fract(u/w)-.5)*w;float ww=rec(vec2(wu,v),vec2(-.55,1.3),vec2(.55,3.),e)*step(3.4,pu)*step(.5,h1(floor(u/w)*.37+4.)+.2);c=mix(c,vec3(.10,.10,.11)+.1*step(.8,fract(wu/.13)),ww);luz+=ww*.3;}
 if(k==7.){float n=max(1.,floor(L/4.6)),w=L/n,cu=(fract(u/w)-.5)*w,fl=floor(v/3.6),fv=v-fl*3.6;float o=rec(vec2(cu,fv),vec2(-.5,1.3),vec2(.5,2.7),e)*step(1.,fl)*step(fl*3.6+3.2,H)*step(2.,L);c=mix(c,vec3(.09,.09,.1),o);
  float pu=abs(u-L*.5);if(bal>.5){float r=1.35;float d=min(1.,rec(vec2(pu,v),vec2(-1.,-1.),vec2(r,2.6),e)+(1.-smoothstep(r-e,r+e,length(vec2(pu,v-2.6))))*step(2.6,v));float mr=min(1.,rec(vec2(pu,v),vec2(-1.,-1.),vec2(r+.4,2.6),e)+(1.-smoothstep(r+.4-e,r+.4+e,length(vec2(pu,v-2.6))))*step(2.6,v));c=mix(c,c*1.25,mr);c=mix(c,vec3(.17,.09,.05)*(.75+.4*step(.08,fract(u/.32))),d);}}
 if(k==8.){float cu=u-L*.5,b=H-3.3,r=min(.95,L*.2);float d=min(1.,rec(vec2(cu,v),vec2(-r,b),vec2(r,b+1.7),e)+(1.-smoothstep(r-e,r+e,length(vec2(cu,v-b-1.7))))*step(b+1.7,v));c=mix(c,vec3(.05,.045,.05),d);
  float cm=1.-smoothstep(.42-e,.42+e,length(vec2(cu,v-b-1.05))*(1.+.35*step(v,b+1.05)*0.));c=mix(c,vec3(.42,.30,.10),cm*d);c*=1.-.3*rec(q,vec2(0,b-.75),vec2(L,b-.6),e);
  if(bal>.5){float rr=length(vec2(cu,v-b+1.9));c=mix(c,vec3(.95),1.-smoothstep(.8-e,.8+e,rr));c=mix(c,vec3(.05),smoothstep(.7-e,.7+e,rr)*(1.-smoothstep(.8-e,.8+e,rr)));c=mix(c,vec3(.05),max(rec(vec2(cu,v-b+1.9),vec2(-.04,0.),vec2(.04,.6),e),rec(vec2(cu,v-b+1.9),vec2(0.,-.04),vec2(.42,.04),e)));}}
}else P⟧{
 ⟦Cfloat st=vn(q*.6+sd*50.)*.09+(px<.125?vn(q*9.)*.05*(1.-px*8.):0.);c*=.92+st;if(v<2.2)c*=1.-.16*(1.-smoothstep(0.,2.2,v))*vn(vec2(u*1.3,v*.6)+sd*9.);C⟧⟦Mfloat fino=px<.125?vn(q*9.)*(1.-px*8.):0.,man=vn(vec2(u*.42+bal*3.,v*.5+bal));c*=.94+.06*man+.05*fino;M⟧
 ⟦Cif(k==4.){ // nave: chapa grecada, obra con pilares o zócalo de bloque y chapa; portones hundidos de varios colores
  float s=h1(sd*77.),s2=h1(sd*31.),fa=clamp(1.-px*5.,0.,1.),n=max(1.,floor(L/(7.+3.*s2))),w=L/n,ci=floor(clamp(u/w,0.,n-.001)),cu=(fract(u/w)-.5)*w,zb=s<.38?0.:s<.68?1.1+1.6*s2:99.,r=h1(ci*7.3+sd*53.);vec3 pa=c;
  if(v>zb){float on=abs(fract(u/.27)-.5);c*=mix(.95,.80+.22*smoothstep(.12,.2,on)-.12*(1.-smoothstep(0.,.05,abs(on-.16))),fa);c*=1.-.14*(1.-smoothstep(.01,.03+px,abs(fract(v/3.4+.3)*3.4-1.7)))*fa;c*=.9+.16*vn(vec2(u*.5+sd*9.,v*.2));}
  else{c=mix(vec3(.66,.65,.61),pa,.45)*(.9+.14*vn(q*.7+sd*30.));vec2 g=vec2(u/.4+.5*mod(floor(v/.2),2.),v/.2),f=abs(fract(g)-.5);if(s2<.6)c*=mix(1.,(.95+.1*h2(floor(g)))*(1.-.16*step(.46,max(f.x*1.03,f.y))),fa);if(zb<9.)c*=1.-.3*rec(q,vec2(0,zb-.07),vec2(L,zb),e);
   else{float pi=w*.5-abs(cu);c*=1.+.07*smoothstep(.24+e,.24-e,pi);c*=1.-.22*smoothstep(.24-e,.24+e,pi)*smoothstep(.33+e,.33-e,pi);}}
  c*=1.-.3*exp(-max(v,0.)*1.5)*(.4+.8*vn(vec2(u*1.3+sd*5.,v)));if(H-v<5.)c*=1.-.2*smoothstep(.3,.85,vn(vec2(u*2.9+sd*40.,v*.13)))*exp(-max(H-v,0.)*.4);
  c=mix(c,vec3(.33,.34,.34),rec(vec2(.5,v),vec2(0,H-.2),vec2(1,H-.03),e));float bj=w*.5-abs(cu)-.14;c=mix(c,vec3(.45,.46,.46)*(1.-.5*abs(bj)/.06),step(abs(bj),.06)*step(v,H-.1)*step(.4,s2)*step(5.,L)*step(cu,0.)*clamp(1.6-px*16.,0.,1.));
  vec2 dv=clamp(vD.xy/max(vD.z,.02),-7.,7.);bool gr=r<.62||ci==floor(h1(sd*19.)*n);float y1=min(4.1,H-1.75);
  if(L>5.){
   if(gr){float hw=min(1.95,w*.33),o=rec(vec2(cu,v),vec2(-hw,-9.),vec2(hw,y1),e);c=mix(c,mix(pa,vec3(.3),.5)*.8,rec(vec2(cu,v),vec2(-hw-.12,-9.),vec2(hw+.12,y1+.14),e));
    if(o>0.){vec2 p=vec2(cu,v)-dv*.22;vec3 g;if(abs(p.x)>hw)g=c*.75;else if(p.y>y1)g=c*.45;else{vec3 co=s2<.3?vec3(.46,.48,.49):s2<.5?vec3(.07,.15,.30):s2<.68?vec3(.06,.19,.12):s2<.84?vec3(.30,.085,.05):vec3(.60,.59,.55);float ti=h1(sd*11.);
      if(ti<.5){float a=fract(p.y/.11);g=co*mix(.92,.76+.32*a,clamp(1.-px*12.,0.,1.));}else{vec2 f=abs(fract(vec2(p.x/hw*2.,p.y/.6))-.5);g=co*(1.-.3*step(.47,max(f.x,f.y))*fa);}
      float pp=rec(p,vec2(hw*.25,-9.),vec2(hw*.25+.85,2.05),e)*step(.4,r);g=mix(g,vec3(.02),pp*(1.-smoothstep(.0,.02+px,min(min(p.x-hw*.25,hw*.25+.85-p.x),2.05-p.y))));g*=.85+.2*vn(vec2(p.x*2.+r*9.,p.y*.8));g*=1.-.4*exp(-max(y1-p.y,0.)*4.);}c=mix(c,g,o);}}
   else if(r<.8){float o=rec(vec2(cu,v),vec2(-.9,1.2),vec2(.9,2.3),e);if(o>0.){vec2 p=vec2(cu,v)-dv*.12;vec3 g=mix(vec3(.03,.04,.045),vec3(.36,.47,.60),.2+.5*pow(1.-min(1.,abs(normalize(vD).z)),2.));if(abs(p.x)>.9||p.y>2.3||p.y<1.2)g=c*.6;else g=mix(g,vec3(.45),max(1.-smoothstep(.025,.03+px,abs(abs(p.x)-.0)),step(.85,abs(p.x))));g=mix(g,vec3(.05),step(.86,fract((cu+.9)/.14))*clamp(1.4-px*20.,0.,1.));c=mix(c,g,o);}}
   float a0=H-1.35,a1=H-.6,wi=rec(vec2(cu,v),vec2(-w*.34,a0),vec2(w*.34,a1),e)*step(4.6,H)*step(.25,h1(sd*3.7));if(wi>0.){vec3 g=mix(vec3(.05,.065,.075),vec3(.36,.47,.60),.22+.5*pow(1.-min(1.,abs(normalize(vD).z)),2.));g*=.8+.3*h2(vec2(floor((cu+w)/.9),ci));g=mix(g,vec3(.5),max(step(.93,fract((cu+w*.34)/.9)),step(abs(v-a1+.03),.035))*clamp(1.3-px*8.,0.,1.));c=mix(c,g,wi);luz+=wi*.25*step(.7,h1(sd*61.));}}
  }
 C⟧⟦Mif(k<.5&&bal>1.5){ // medianera vista: cal vieja, enfoscado, ladrillo hueco o chapa, con sus lluvias, parches, bajante y ventanuco
  float t=h1(bal*.71),a=h1(bal*1.93),b=h1(bal*3.37),cer=clamp(1.-px*7.,0.,1.),bajo=H-v;vec3 cal=c;
  float bor=px<.3?vn(q*2.6+bal)*.16:.08;
  if(t<.52){c*=.95+.09*man;c=mix(c,c*vec3(.86,.84,.80),smoothstep(.6,.66,man+bor-.06));}
  else if(t<.79){c=vec3(.60,.585,.55)*(.86+.2*man+.05*fino);c*=1.-.08*(1.-smoothstep(.015,.03+e,abs(fract(v/1.05)*1.05-.5)))*cer;}
  else if(t<.95){float hy=.2,fi=floor(v/hy),x=u/.33+.5*mod(fi,2.);vec2 f=vec2(fract(x)*.33,fract(v/hy)*hy);float j=min(min(f.x,.33-f.x),min(f.y,hy-f.y));vec3 br=vec3(.70,.41,.27)*(.9+.12*man);br*=mix(1.,.86+.26*h2(vec2(floor(x),fi)+bal),cer);br=mix(br,mix(br,vec3(.66,.62,.56),.75*(1.-smoothstep(.008,.02+px,j))),cer);br=mix(br,vec3(.64,.62,.58),1.-smoothstep(.13-e,.13+e,abs(v-floor(v/3.1+.5)*3.1)));
   float re=smoothstep(.5-e,.52+e,man*.55+bor+.28*a+.12*step(v,3.1));c=mix(br,cal*.96,re);}
  else{float on=u/.21;c=mix(vec3(.62,.63,.62),vec3(.60,.40,.31),step(.55,b))*(.9+.13*man)*mix(1.,.86+.2*sin(on*6.2832),cer);c*=1.-.22*(1.-smoothstep(.01,.03+e,abs(fract(v/2.4)*2.4-1.2)));}
  float llu=bajo<6.?vn(vec2(u*3.1+bal*5.,v*.16))*exp(-max(bajo,0.)*.42):0.;c*=1.-.21*smoothstep(.22,.8,llu);c*=1.-.14*exp(-max(v,0.)*1.1)*(.6+.8*man);
  vec2 pc=vec2(L*(.2+.6*b),H*(.35+.4*a)),pt=vec2(.5+a*.9,.35+b*.6);if(t<.79&&L>3.)c=mix(c,mix(c,vec3(.68,.66,.62),.55),rec(q+bor*.5,pc-pt,pc+pt,.04+e)*step(.45,h1(bal*5.1)));
  c=mix(c,mix(cal,vec3(.80,.78,.73),.45)*(.93+.1*man),step(0.,bajo)*(1.-smoothstep(.16-e,.16+e,bajo))*step(t,.95));c*=1.-.25*rec(vec2(u,bajo),vec2(0.,.16),vec2(L,.23),e);
  if(L>3.4&&a>.52){float ub=b<.5?.4:L-.4,d=u-ub;c*=1.-.28*rec(vec2(d,v),vec2(.05,0.),vec2(.12,H),e);float an=rec(vec2(d,v),vec2(-.055,0.),vec2(.055,H-.12),e);vec3 tu=mix(vec3(.62,.60,.55),vec3(.47,.27,.18),step(.3,fract(b*7.)))*(.72+.45*sqrt(max(0.,1.-pow(d/.056,2.))));tu*=1.-.3*step(fract(v/2.),.03);c=mix(c,tu,an);}
  if(L>4.4&&b>.42&&F>1.){float fl=floor(v/3.1),fv=v-fl*3.1,d=u-L*(.3+.4*a),ok=step(1.,fl)*step(fl,F-1.+.01)*step(.3,h1(bal+fl*3.));c=mix(c,vec3(.80,.78,.74),rec(vec2(d,fv),vec2(-.4,1.4),vec2(.4,2.3),e)*ok);float o=rec(vec2(d,fv),vec2(-.3,1.5),vec2(.3,2.2),e)*ok;c=mix(c,mix(vec3(.10,.13,.17),vec3(.78,.78,.76),step(.255,abs(d))+step(abs(d),.02)),o);c*=1.-.3*rec(vec2(d,fv),vec2(-.42,1.3),vec2(.42,1.4),e)*ok;luz+=o*step(.8,h1(bal*9.+fl));}
 }
 M⟧⟦Cif(k>=1.&&k!=4.){
  // calle y trasera: colores y huecos de la finca, leídos de la textura que calcula casas.js
  int I=int(vQ.x+.5);vec4 T0=FI(I),T1=FI(I+1),T3=FI(I+3);vec3 marco=T1.rgb*T1.rgb,per=T3.rgb*T3.rgb;int ba=int(T1.a*255.+.5),tx=int(T3.a*255.+.5);
  F=mod(vQ.y,10.);float nG=mod(floor(vQ.y/10.),64.),nU=floor(vQ.y/640.),zh=T0.a*4.25,sol=clamp(1.-px*9.,0.,1.);bool pla=(ba&8)!=0;
  if((tx&1)!=0){float fi=floor(v/.075),x=u/.25+.5*mod(fi,2.);vec2 f=vec2(fract(x)*.25,fract(v/.075)*.075);float j=min(min(f.x,.25-f.x),min(f.y,.075-f.y)),s=clamp(1.-px*16.,0.,1.);c*=mix(.95,.84+.3*h2(vec2(floor(x),fi)),s);c=mix(c,mix(c*.96,vec3(.62,.58,.52),.6*(1.-smoothstep(.004,.012+px,j))),s);}
  if(k==3.){if(H-v<6.)c*=1.-.17*smoothstep(.25,.85,vn(vec2(u*2.7+sd*70.,v*.15)))*exp(-max(H-v,0.)*.4);}
  float te=pla?H+.85:H;
  if(zh>.05&&v<zh+.08){vec3 z=T0.rgb*T0.rgb;int zt=(tx>>2)&3;vec2 g=zt==1?vec2(.62,.44):zt==2?vec2(.2):vec2(.25,.075);
   if(zt!=0){vec2 s=vec2(u,v)/g;if(zt!=2)s.x+=.5*mod(floor(s.y),2.);vec2 f=abs(fract(s)-.5)*g,m=g*.5-f;float ju=1.-smoothstep(.004,.01+px,min(m.x,m.y)),fa=clamp(1.-px*3./g.y*.5,0.,1.);z*=mix(1.,(.88+.24*h2(floor(s)+sd*40.))*(1.-.38*ju),fa);}else z*=.93+.12*vn(q*7.);
   float al=1.-smoothstep(zh-e,zh+e,v);c=mix(c,z,al);c*=1.+.1*rec(q,vec2(0,zh-.05),vec2(L,zh),e);}
  if(v<1.6)c*=1.-.2*exp(-max(v,0.)*2.4)*(.5+.7*vn(vec2(u*1.7+sd*30.,v*2.)));
  if(k<3.){float fb=floor(v/3.1+.5),im=v-fb*3.1;if(fb>.5&&fb<F-.5&&((ba&2)!=0||((ba&1)!=0&&fb<1.5))){c=mix(c,marco*.98,rec(vec2(.5,im),vec2(0,-.2),vec2(1,.03),e));c*=1.-.3*rec(vec2(.5,im),vec2(0,-.27),vec2(1,-.2),e);}
   if((ba&4)!=0){c=mix(c,marco,rec(vec2(.5,v),vec2(0,H-.34),vec2(1,H-.02),e));c*=1.-.3*rec(vec2(.5,v),vec2(0,H-.42),vec2(1,H-.34),e);}
   if((ba&16)!=0&&L>4.)c=mix(c,marco,smoothstep(.3+e,.3-e,min(u,L-u))*step(v,H));
   if(pla){c=mix(c,vec3(.72,.70,.65),step(te-.1,v));c*=1.-.25*rec(vec2(.5,v),vec2(0,te-.15),vec2(1,te-.1),e);}
   // cables grapados a la fachada, como en casi todas las calles
   if((ba&64)!=0&&px<.06){float cy=2.76+.05*sin(u*1.1+sd*9.)+.02*sin(u*4.7);float ca=max(1.-smoothstep(.011,.013+px,abs(v-cy)),.8*(1.-smoothstep(.007,.009+px,abs(v-cy-.055-.02*sin(u*2.3)))));c=mix(c,vec3(.045),ca*clamp(1.3-px*20.,0.,.85));}}
  if(!pla)c*=1.-.34*exp(-max(H-v,0.)*3.2);
  if((ba&32)!=0||(k==3.&&h1(sd*13.+L)>.45)){float d=u-(h1(sd*29.)<.5?.16:L-.16);c*=1.-.25*rec(vec2(d,v),vec2(.05,0.),vec2(.12,H),e);c=mix(c,mix(vec3(.60,.58,.54),vec3(.36,.2,.13),step(.6,h1(sd*41.)))*(.72+.45*sqrt(max(0.,1.-pow(d/.056,2.))))*(1.-.3*step(fract(v/2.),.03)),rec(vec2(d,v),vec2(-.055,0.),vec2(.055,H-.1),e));}
  float ga=FI(I+2).a;if(k<3.&&ga>.12&&px<.12){float ce=clamp(1.3-px*11.,0.,1.),n1=vn(vec2(u*1.15+sd*61.,v*1.3+sd*17.)),n2=vn(vec2(u*5.3+sd*23.,v*5.9));
   if(!pla)c*=1.-ga*.24*ce*smoothstep(.45,.85,vn(vec2(u*3.1+sd*47.,v*.13)))*exp(-max(H-v,0.)*.55);
   float al=v/(.5+1.9*ga),de=n1*.72+n2*.28-al*.42,bo=smoothstep(.62-ga*.16,.64-ga*.16+px,de)*step(.3,ga)*ce;
   if(bo>0.&&zh<1.2){vec3 mo=mix(vec3(.50,.46,.39),vec3(.60,.57,.51),n2)*(.86+.2*vn(q*19.));float so=smoothstep(.62-ga*.16,.68-ga*.16+px,de);c=mix(c,mo*mix(.72,1.,so),bo*.85);}
   if(ga>.66&&px<.03){float gx=L*(.2+.6*h1(sd*83.)),x=u-gx-.35*(vn(vec2(v*1.6,sd*90.))-.5)-.09*(vn(vec2(v*9.,sd*33.))-.5),y0=1.2+2.*h1(sd*51.);c*=1.-.34*(1.-smoothstep(.0015,.004+px,abs(x)))*step(y0,v)*step(v,y0+2.4)*clamp(1.4-px*40.,0.,1.);}}
  float fl=max(0.,floor(v/3.1)),n=fl<.5?nG:nU;
  if(fl<F-.5&&n>.5){float w=L/n,ci=floor(clamp(u/w,0.,n-.001));int J=I+5+2*int((fl<.5?0.:nG+(fl-1.)*nU)+ci+.5);vec4 A=FI(J);int ab=int(A.r*255.+.5),ti=ab>>4;
   if(ti>0){vec4 B=FI(J+1);float r=float(ab&15)/16.,cu=(fract(u/w)-.5)*w,fv=v-fl*3.1,hw=A.b*2.55,y0=B.r*3.1875,y1=B.g*3.1875;int av=int(B.b*255.+.5);if(ti==2||ti==3)y0=-3.;
    float ri=(av&1)!=0?hw*.75:0.,ya=y1-ri*(1.-sqrt(max(0.,1.-cu*cu/(hw*hw)))),hm=hw+.13,yb=y1+.13-ri*(1.-sqrt(max(0.,1.-cu*cu/(hm*hm))));
    float o=smoothstep(hw+e,hw-e,abs(cu))*smoothstep(y0-e,y0+e,fv)*smoothstep(ya+e,ya-e,fv);
    if((av&2)!=0){float m=smoothstep(hm+e,hm-e,abs(cu))*smoothstep(y0-.1-e,y0-.1+e,fv)*smoothstep(yb+e,yb-e,fv);c=mix(c,marco,m);
     if(ti==1){float al=rec(vec2(cu,fv),vec2(-hw-.18,y0-.13),vec2(hw+.18,y0-.05),e);c=mix(c,marco*1.08,al);c*=1.-.32*rec(vec2(cu,fv),vec2(-hw-.18,y0-.2),vec2(hw+.18,y0-.13),e);}}
    if(ti==1&&k<3.&&fv<y0-.13&&px<.1){float ba2=y0-.13-fv,x=abs(cu)-hw-.08;c*=1.-(.07+.33*ga)*exp(-ba2*1.5)*clamp(1.3-px*13.,0.,1.)*(exp(-x*x*190.)*.9+.5*step(abs(cu),hw+.16)*smoothstep(.45,.9,vn(vec2(u*9.+r*20.,v*.5))));}
    if(o>0.){vec3 mad=FI(I+2).rgb;mad*=mad;vec4 T4=FI(I+4);
     // el hueco está metido en el muro: se mira a través de él y aparecen las mochetas, el dintel y el alféizar
     float fo=ti==2?.2:ti==3?.14:.17;vec2 dv=vD.xy/max(vD.z,.02),s=vec2(cu,fv)-clamp(dv,-7.,7.)*fo;float yc=y1-ri*(1.-sqrt(max(0.,1.-s.x*s.x/(hw*hw))));vec3 g;bool den=true;
     vec3 ja=mix(c,marco,.5);if(abs(s.x)>hw){g=ja*.66;den=false;}else if(s.y>yc){g=ja*.42;den=false;}else if(s.y<y0){g=ja*.95;den=false;}
     if(den){float x=s.x,y=s.y,hh=y1-max(y0,0.);
      if(ti==2){float ho=hw>.5?2.:1.,a=abs(fract((x/hw*.5+.5)*ho)-.5)*2.*hw/ho,lu=T4.a;float mo=lu>.55?y1-.42:9.;vec2 pa=vec2(a,abs(fract((y+.03)/.78)-.5)*.78);float ma=max(pa.x-hw/ho*.66,pa.y-.29);
       g=mad*(.9+.12*vn(vec2(x*38.,y*2.3+r*9.)));g*=1.-.38*(1.-smoothstep(.0,.022+px,abs(ma)));g*=1.+.12*step(ma,-.02);g*=1.-.6*(1.-smoothstep(.006,.012+px,hw/ho-a))*step(1.5,ho);
       if(y>mo){g=vec3(.07,.09,.11);g=mix(g,vec3(.02),step(.7,fract(x/.11))*sol);g=mix(g,mad*.8,step(y,mo+.05));luz+=o*.6;}
       else g=mix(g,vec3(.62,.47,.18),1.-smoothstep(.028,.04+px,length(vec2(x-(ho>1.?.09:hw*.72),y-1.08))));g*=1.-.45*step(y,.16);}
      else if(ti==3){vec3 co=T4.rgb*T4.rgb;float es=T4.a;if(es<.45){float a=fract(y/.09);g=co*mix(.93,.8+.28*a,sol);}else if(es<.75){vec2 f=abs(fract(vec2(x/(hw*2.)*4.+.5,y/.52))-.5);g=co*(1.-.35*step(.45,max(f.x,f.y*1.02))*sol)*(1.+.05*step(max(f.x,f.y),.36));}else{g=co*(.92+.1*step(.5,fract(x/.2)));g*=1.-.55*(1.-smoothstep(.008,.014+px,abs(x)));}g*=1.-.3*step(y,.1);}
      else{ // cristal: interior oscuro, visillo y reflejo del cielo según el ángulo
       vec3 di=normalize(vD);float re=pow(1.-min(abs(di.z),1.),2.2);g=mix(vec3(.028,.032,.036),vec3(.40,.39,.36),step(.42,r)*(.55+.2*sin(x*34.+r*9.))*.75);g=mix(g,vec3(.36,.47,.60)*(.75+.35*smoothstep(y0,y1,y+x*.4+.5*r)),.16+.62*re);
       if(ti==4){g=mix(g,vec3(.10,.10,.105),max(smoothstep(hw-.06-px,hw-.06+px,abs(x)),1.-smoothstep(.025,.03+px,abs(abs(x)-hw*.33))));g=mix(g,vec3(.12),step(y1-.12,y));luz+=o*.8;}
       else{float pe=y1-hh*A.a*1.02;vec3 mc=sd<.35?vec3(.74):mad;float ma=max(smoothstep(hw-.075-px,hw-.075+px,abs(x)),1.-smoothstep(.035,.04+px,abs(x)));ma=max(ma,max(step(y,y0+.08),step(y1-.06,y)));if(ti==5)ma=max(ma,1.-smoothstep(.03,.035+px,abs(y-.72)));
        g=mix(g,mc*.95,ma);if(ti==5&&y<.69&&abs(x)<hw-.075)g=mc*(.86+.1*step(.07,abs(abs(x)-hw*.5)));
        float li=step(pe,y);g=mix(g,per*(1.-.3*step(.72,fract(y/.055))*sol)*(.94+.06*sol),li);g=mix(g,per*.6,li*step(y,pe+.05));luz+=o*step(.6,h1(r*31.+fl*3.+ci+sd))*(1.-li)*(1.-ma*.92)*.9;}}
      g*=1.-.45*exp(-max(yc-y,0.)*5.);g*=1.-.22*exp(-max(hw-abs(x),0.)*9.);}
     if((av&4)!=0){float b=max(step(.84,fract((cu+hw)/.115)),step(abs(abs(fv-(y0+y1)*.5)-(y1-y0)*.36),.016));luz*=1.-b*clamp(1.5-px*22.,0.,1.);g=mix(g,vec3(.03),max(b*clamp(1.5-px*22.,0.,1.),.17*smoothstep(.02,.06,px)));}
     c=mix(c,g,o);}
    // número de la casa y contador junto a la puerta
    if(ti==2&&k<1.5&&px<.05){vec2 d=vec2(cu*(sd<.5?1.:-1.)-hw-.3,fv);float nu=rec(d,vec2(-.075,1.95),vec2(.075,2.07),e);c=mix(c,mix(vec3(.82,.82,.78),vec3(.05,.1,.3),step(.045,abs(d.x))*step(abs(d.x),.055)+step(.35,h2(floor(d*90.)))*step(abs(d.x),.03)*step(abs(d.y-2.01),.035)),nu);
     vec2 f=vec2(-d.x-2.*hw-.62,fv);if(w*.5-hw>.5&&sd>.3){float co=rec(f,vec2(-.17,1.1),vec2(.17,1.55),e);c=mix(c,vec3(.55,.55,.52)*(1.-.35*step(.14,abs(f.x))),co);}}
   }}
 }C⟧}
}
diffuseColor.rgb=c;`,q),fe:`totalEmissiveRadiance+=vec3(1.,.72,.36)*luz*uNoche*.85;
if(uNoche>0.){float v=vP.y,k=floor(vQ.z+.5),c0=.45+.55*vn(vec2(vP.x*.09+fract(vQ.x*.618)*40.,fract(vQ.x*.618)*7.));float b=(k>=1.&&k<3.||k>=5.)?exp(-pow((v-2.6)/3.2,2.))*c0:.03;totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.66,.32)*b*uNoche*.21;}`},'muro'+q);

export const teja=()=>inyecta(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),{
vs:`attribute vec3 aT;varying vec3 vT;varying vec3 vWp;`,vm:`vT=aT;vWp=position;`,fs:`varying vec3 vT;varying vec3 vWp;`,
fc:`{float px=length(fwidth(vT.xy));float f=clamp(1.-px*3.2,0.,1.);if(vT.z>.5&&vT.z<1.5){float a=fract(vT.x/.24);float s=sin(a*3.1416);float r=fract(vT.y/.38);vec2 id=vec2(floor(vT.x/.24),floor(vT.y/.38));diffuseColor.rgb*=mix(.86,(.5+.62*s)*(.86+.18*r)*(.84+.32*h2(id)),f);float vi=vn(vWp.xz*.35);diffuseColor.rgb*=.84+.3*vi;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.42,.42,.16)))*vec3(1.,.98,.86),.5*smoothstep(.6,.9,vi));if(f>0.)diffuseColor.rgb*=1.+.22*step(.94,h2(id+31.))*f;float cb=smoothstep(.15+px,.15,vT.y)*step(.0001,vT.y+.0002);if(cb>0.){vec3 k=diffuseColor.rgb/max(mix(.86,(.5+.62*s)*(.86+.18*r),f),.3);k*=(.72+.36*sqrt(max(0.,1.-pow(vT.y/.16,2.))))*mix(1.,.6+.4*smoothstep(.0,.07,abs(fract(vT.x/.42)-.5)),f);diffuseColor.rgb=mix(diffuseColor.rgb,k,cb);}}
else if(vT.z>3.5){float a=(fract(vT.x/.24)-.5)*.24,q=length(vec2(a,.13-vT.y)),g=clamp(1.-px*9.,0.,1.);vec3 k=mix(vec3(.62,.59,.53),diffuseColor.rgb*.95,smoothstep(.118+px,.118,q));k=mix(k,vec3(.05,.04,.035),smoothstep(.088+px,.088,q));diffuseColor.rgb=mix(mix(vec3(.62,.59,.53),diffuseColor.rgb,.5)*.75,k,g);}
else if(vT.z>2.5){float g=clamp(1.-px*5.,0.,1.),n=vn(vWp.xz*.6),n2=n;vec2 b=vT.xy/vec2(.28,.14);b.x+=.5*mod(floor(b.y),2.);vec2 j=abs(fract(b)-.5);diffuseColor.rgb*=(.86+.2*n)*mix(1.,(.88+.22*h2(floor(b)))*(1.-.22*step(.45,max(j.x,j.y*.95))),g);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.29,.27),.38*smoothstep(.55,.85,n2));}
else if(vT.z>1.5){diffuseColor.rgb*=mix(.94,.82+.18*step(.12,fract(vT.x/.9)),clamp(1.-px,0.,1.));}else diffuseColor.rgb*=.86+.2*vn(vWp.xz*.8);}`},'teja');

export const reja=()=>inyecta(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),{vs:`attribute vec3 aT;varying vec3 vT;`,vm:`vT=aT;`,fs:`varying vec3 vT;`,
fc:`if(vT.z<-3.5){vec2 q=vT.xy;float px=fwidth(q.x)+fwidth(q.y),s=clamp(1.4-px*9.,0.,1.);float m=min(abs(fract(q.x/.58+.5)-.5)*.58,min(abs(q.y-.95),min(q.y,2.4-q.y)));vec3 g=mix(vec3(.05,.06,.07),vec3(.34,.44,.56),.25+.3*smoothstep(.9,2.4,q.y+q.x*.35));g=mix(g,vec3(.5,.49,.46),.55*step(.55,h2(vec2(floor(q.x/.58),3.)))*step(.95,q.y));
if(q.y<.95)g=vColor.rgb*.9;diffuseColor.rgb=mix(g,vColor.rgb,max(1.-smoothstep(.028,.034+px,m),.12*(1.-s)));}
else if(vT.z<-2.5){float px=fwidth(vT.y),f=fract(vT.y/.05);diffuseColor.rgb=vColor.rgb*mix(.86,.62+.5*smoothstep(0.,.35,f)-.15*step(.9,f),clamp(1.4-px*30.,0.,1.));}
else if(vT.z<-1.5){vec2 q=vT.xy;float px=fwidth(q.x);if(q.y<.13)diffuseColor.rgb=vec3(.42,.16,.08)*(.8+.3*step(.03,.13-q.y));else{float n=vn(q*17.)*.6+vn(q*41.)*.4,al=(q.y-.13)/.42;if(n<.22+.55*al*al)discard;vec2 f=q/.055;float fl=h2(floor(f)+3.);diffuseColor.rgb=vec3(.07,.17,.045)*(.6+.9*n);if(fl>.72&&length(fract(f)-.5)<.42)diffuseColor.rgb=vColor.rgb*(.7+.5*n);}}else if(vT.z<-.5){vec2 q=vT.xy-vec2(.3,.28);float r=length(q);diffuseColor.rgb=mix(vec3(.62,.62,.60),vec3(.05)+.12*step(.5,fract(r*22.)),step(r,.22));}else if(vT.z>.5){float px=fwidth(vT.x);float b=step(.8,fract(vT.x/.12));if(!(b>.5||vT.y>.94||vT.y<.06||abs(vT.y-.8)<.02||(vT.z>1.5&&vT.y>.8&&abs(length(vec2((fract(vT.x/.12+.4)-.5)*.12,vT.y-.87))-.05)<.011))){if(px<.05)discard;ivec2 g=ivec2(gl_FragCoord.xy)&1;if(g.x+g.y!=0)discard;}diffuseColor.rgb=vColor.r>.95?vec3(mix(.012,.07,smoothstep(.05,.2,px))):vColor.rgb;}else diffuseColor.rgb=vColor.rgb;`},'reja');

export const suelo=(sdf,zonas,oliv,rumbo,ext,ro,tierra)=>{const m=new T.MeshLambertMaterial({color:0xffffff});m.userData.u={tS:{value:sdf},tZ:{value:zonas},tO:{value:oliv},tA:{value:rumbo},uE:{value:new T.Vector4(...ext)},uRO:{value:ro},tT:{value:tierra.t},uTT:{value:new T.Vector2(tierra.ancho,tierra.alto)}};
// las manchas grandes del terreno se calculan por vértice: varían despacio y así cada punto del suelo cuesta menos
return inyecta(m,{vs:COMUN+`varying vec3 vW;varying vec2 vN;varying vec3 vTi;uniform sampler2D tT;uniform vec4 uE;uniform vec2 uTT;`,vm:`vW=position;{vec2 p=vec2(position.x,-position.z);vTi=textureLod(tT,(p-uE.xz)/uTT,0.).rgb;vN=vec2(vn(p*.02),smoothstep(.35,.8,vn(p*.012+7.)));}`,fs:`varying vec2 vN;varying vec3 vTi;varying vec3 vW;uniform sampler2D tS,tZ,tO,tA;uniform vec4 uE;uniform float uRO;float cal=0.;`,fc:`
{vec2 p=vec2(vW.x,-vW.z);vec2 uv=vec2((p.x-uE.x)/(uE.y-uE.x),(p.y-uE.z)/(uE.w-uE.z));vec4 s=texture2D(tS,uv),z=texture2D(tZ,uv);float dv=(s.r-.5)*16.,da=(s.a-.5)*16.,b=s.g*50.;ivec2 tx=ivec2(uv*vec2(textureSize(tS,0)));int kb=int(texelFetch(tS,tx,0).b*255.+.5);bool pea=da<dv&&dv>0.;float d=pea?da:dv,cl=pea?float(kb&15):((kb&16)!=0?5.:1.);float px=length(fwidth(p)),f=clamp(1.-px*2.,0.,1.),dc=length(vW-cameraPosition);
float n=vN.x,n2=vn(p*.9),n7=f>0.?vn(p*6.):.5;
// tierra: el tono de cada parcela viene de la ortofoto (vTi); de cerca, terrones, chinas y corros de pasto seco
vec3 c=vTi*vec3(1.04,.97,.86)*(.86+.12*n+.14*n2);if(px<.5&&d>-.1&&(b>15.||d>6.9)){vec2 w=mat2(.8,.6,-.6,.8)*p;float k=1.-px*2.;c*=1.+k*(.30*(vn(w*2.3+3.)-.5)+.34*(vn(w*vec2(9.,11.))-.5)*clamp(1.4-px*5.,0.,1.));}if(px<.14&&d>-.1&&(b>15.||d>6.9)){float e=1.-px*7.,t1=vn(p*5.3+7.),t2=mix(t1,h2(floor(p*38.)),.55*clamp(1.-px*16.,0.,1.));c*=mix(1.,.58+.44*t1+.40*t2,e);float pa=smoothstep(.45,.72,vN.x*.7+n2*.3);if(pa>0.)c=mix(c,mix(c,vec3(.40,.33,.155),.6)*(.62+.7*t2),pa*.6*e);vec2 ch=floor(p*6.),cf=fract(p*6.)-.5;float hc=h2(ch);if(hc>.972){float rc=length(cf-.5*vec2(h2(ch+3.),h2(ch+9.))+.25);c=mix(c,vTi*1.12,e*.8*(1.-smoothstep(.03+.09*fract(hc*97.),.09+.11*fract(hc*97.),rc)));}}vec3 ti=c;
float ol=texture2D(tO,uv).r,le=smoothstep(uRO-22.,uRO+2.,dc);c=mix(c,vec3(.125,.155,.075),min(1.,ol*1.25)*le*.95);c*=1.-.3*ol*(1.-le);float ur=1.-smoothstep(15.,20.,b);vec2 lo=abs(fract(p/.4)-.5);vec3 ac=vec3(.47,.455,.43)*(.93+.12*n2);ac*=1.-.16*step(.46,max(lo.x,lo.y))*clamp(1.-px*9.,0.,1.);
// acera de cuadros de 40 cm, blancos y rojizos, alineados con la calle; de lejos se funden en su color medio
if(!pea&&d>0.&&d<4.3&&ur>0.){float an=texelFetch(tA,tx,0).r*255.;if(an>.5){float g=(an-1.)/254.*3.14159265;vec2 q=vec2(dot(p,vec2(cos(g),sin(g))),dot(p,vec2(-sin(g),cos(g))))/.4;float w=px/.4+.002;vec2 k=2.*(abs(fract((q-.5*w)*.5)-.5)-abs(fract((q+.5*w)*.5)-.5))/w;float aj=.5-.5*k.x*k.y,ce=clamp(1.-px*7.,0.,1.);vec2 ju=abs(fract(q)-.5);
vec3 ba=mix(vec3(.62,.585,.515),vec3(.47,.265,.21),aj)*(.94+.1*n2);if(ce>0.)ba*=(1.-.2*step(.475,max(ju.x,ju.y))*ce)*mix(1.,.93+.14*h2(floor(q)),ce);if((kb&64)!=0){vec2 u=vec2(q.x/1.5,q.y);u.x+=.5*mod(floor(u.y),2.);vec2 v=abs(fract(u)-.5);ba=vec3(.53,.525,.50)*(.93+.1*n2)*(1.-(.16*step(.47,max(v.x,v.y))-.07*(h2(floor(u))-.5))*ce);}if((kb&128)!=0){vec2 u=vec2(q.x*2.,q.y*4.);u.x+=.5*mod(floor(u.y),2.);vec2 v=abs(fract(u)-.5);float e=clamp(1.-px*14.,0.,1.);ba=vec3(.40,.262,.225)*(.9+.16*n2)*mix(1.,.86+.28*h2(floor(u)),e)*(1.-.24*step(.44,max(v.x*1.06,v.y))*e);}ba=mix((kb&128)!=0?vec3(.27,.085,.07):vec3(.70,.69,.66),ba,smoothstep(.2,.26+px,d));ac=mix(ac,ba,1.-smoothstep(4.24-px*.5,4.28+px*.5,d));}}
c=mix(c,ac,ur*smoothstep(14.,7.,d));c=mix(c,mix(ti,ti*vec3(.86,.92,.72),smoothstep(.4,.7,n2)),ur*smoothstep(5.,9.,d));
vec2 lz=abs(fract(p/vec2(.9,.6))-.5);float ver=max(step(z.r+.02,z.g),step(z.r+.018,z.b));vec3 zc=z.rgb*(.88+.2*n2)*mix(1.,.86+.24*n7,ver*f);float fh=step(z.r+.02,z.g)*step(z.b+.05,z.g)*clamp(1.-px*7.,0.,1.);if(fh>0.){float h1a=vn(p*vec2(31.,17.)),h1b=vn(p.yx*vec2(13.,7.)+4.);zc*=mix(1.,.62+.5*h1a+.32*h1b,fh);zc=mix(zc,zc*vec3(1.35,1.1,.7),fh*.55*smoothstep(.62,.85,vn(p*1.7+9.)));}zc*=1.-(1.-ver)*.17*step(.47,max(lz.x,lz.y))*clamp(1.-px*7.,0.,1.);c=mix(c,zc,smoothstep(.35,.65,z.a));
float r=1.-smoothstep(-.06-px*.5,.06+px*.5,d);vec3 a=vec3(.235,.235,.245)*(.9+.16*n7*f+.1*n2);
// asfalto: árido, rodadas más oscuras, parches, grietas y tapas de registro
if(cl<1.5&&d<.1){float fa=clamp(1.-px*16.,0.,1.),fb=clamp(1.-px*3.,0.,1.);if(fa>0.)a*=1.+(h2(floor(p*46.))-.5)*.34*fa;a*=1.-.07*smoothstep(.5,.0,abs(fract((-d-1.2)/1.7)-.5));a=mix(a,a*vec3(.74,.70,.64),smoothstep(-.5,-.02,d)*(.45+.55*n2));
if(fb>0.){vec2 g=p/17.,i=floor(g);float k=h2(i+31.);if(k<.3){vec2 q=abs(p-(i+.3+.4*vec2(h2(i),h2(i+5.)))*17.);vec2 t=.5+vec2(1.6*h2(i+8.),1.1*h2(i+3.));float m=max(q.x-t.x,q.y-t.y);a=mix(a,a*.76,fb*step(m,0.));a=mix(a,vec3(.1),fb*.6*step(abs(m),.025));}
float gr=abs(vn(p*.55+vn(p*2.3)*.6)-.5);a*=1.-.24*fb*(1.-smoothstep(.001,.004+px*.2,gr))*smoothstep(.60,.72,vn(p*.41+3.))*step(.6,vn(p*.13+3.));
vec2 g2=p/21.,j=floor(g2);float q=length(p-(j+.25+.5*vec2(h2(j+12.),h2(j+17.)))*21.);if(q<.34&&d<-.7){vec2 w=abs(fract(p/.09)-.5);a=mix(a,vec3(.13,.13,.135)*(q>.3?.55:1.)*(.8+.5*step(.3,max(w.x,w.y))),fb);}}}float ba=.6;
if(cl>1.5&&cl<2.5){a=vec3(.47,.435,.385)*(.92+.12*n2);vec2 t=abs(fract(p/.6)-.5);a*=1.-.18*step(.47,max(t.x,t.y))*clamp(1.-px*6.,0.,1.);}
else if(cl>2.5&&cl<3.5){a=mix(vTi*vec3(1.1,1.04,.95),vec3(.63,.52,.36),.5)*(.88+.22*n2);float ej=abs(d+1.7)+(n2-.5)*.22;float ro=1.-smoothstep(.16,.36,abs(ej-.78));a*=1.+.1*ro;float hi=1.-smoothstep(.22,.48,ej);a=mix(a,ti*vec3(.80,.80,.58)*(.7+.6*n7),hi*.7*smoothstep(.25,.5,n2));}else if(cl>3.5&&cl<4.5)a=vec3(.53,.485,.41)*(.86+.16*n2+.12*n7);
else if(cl>4.5){vec2 t=p/.22;t.x+=.5*mod(floor(t.y),2.);vec2 q=abs(fract(t)-.5);a=((kb&32)!=0?vec3(.58,.545,.48):vec3(.40,.385,.37))*(.8+.35*h2(floor(t))*clamp(1.-px*9.,0.,1.));a*=1.-.35*step(.42,max(q.x,q.y))*clamp(1.-px*9.,0.,1.);if((kb&128)!=0){float g=(texelFetch(tA,tx,0).r*255.-1.)/254.*3.14159265;vec2 u=vec2(dot(p,vec2(cos(g),sin(g)))/.1,d/.2);u.y+=.5*mod(floor(u.x),2.);vec2 v=abs(fract(u)-.5);float e=clamp(1.-px*14.,0.,1.);a=vec3(.243,.248,.262)*(.92+.14*n2)*mix(1.,.88+.24*h2(floor(u)),e)*(1.-.2*step(.44,max(v.x,v.y*1.06))*e);}}
c=mix(c,a,r);vec3 bo=vec3(.70,.69,.66);if((kb&128)!=0){float g=(texelFetch(tA,tx,0).r*255.-1.)/254.*3.14159265,u=fract(dot(p,vec2(cos(g),sin(g)))/.25);bo=mix(vec3(.27,.085,.07),vec3(.50,.44,.40),step(.94,u)*clamp(1.-px*14.,0.,1.))*(.9+.2*n2);}if((kb&128)==0&&px<.09&&d>0.&&d<.3){float g=(texelFetch(tA,tx,0).r*255.-1.)/254.*3.14159265;bo*=(1.-.3*step(.985,fract(dot(p,vec2(cos(g),sin(g)))))*(1.-px*11.))*(.92+.1*n2)*(1.-.3*(1.-smoothstep(.02,.085,d)));}if(cl<1.5||cl>4.5)c=mix(c,bo,smoothstep(.02,.08,d)*(1.-smoothstep(.2,.26+px,d))*ur*clamp(1.-px*2.,0.,1.));
diffuseColor.rgb=c;cal=ur*smoothstep(7.,0.,d);}`,fe:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.70,.40)*cal*uNoche*.15;`},'suelo');};

// sierra y campiña del horizonte: parcelas de olivar, monte y claros, más un punteado de olivos en lo más cercano
export const sierra=()=>inyecta(new T.MeshLambertMaterial({vertexColors:true}),{vs:`varying vec3 vWp;`,vm:`vWp=position;`,fs:`varying vec3 vWp;`,fc:`{vec2 p=vec2(vWp.x,-vWp.z);float px=length(fwidth(p));vec2 q=mat2(.82,.57,-.57,.82)*p/260.;q+=vn(p/900.)*1.7;float k=h2(floor(q)),e=clamp(1.3-px/200.,0.,1.);vec3 c=diffuseColor.rgb;c*=mix(1.,.72+.46*k,e);c=mix(c,c*vec3(1.35,1.22,1.),step(.8,k)*.6*e);float b=vn(p/22.);c*=1.+(b-.5)*.7*clamp(1.2-px/30.,0.,1.);vec2 o=fract(mat2(.94,.34,-.34,.94)*p/9.)-.5;c*=1.-.45*(1.-smoothstep(.2,.32,length(o)))*clamp(1.-px/5.,0.,1.);diffuseColor.rgb=c;}`},'sierra');
// piscinas: borde de piedra y agua con reflejo del cielo y red de luz en el fondo
export const agua=()=>inyecta(new T.MeshLambertMaterial({vertexColors:true}),{vs:`varying vec3 vWp;`,vm:`vWp=position;`,fs:`varying vec3 vWp;`,fc:`float ag=step(vColor.r*1.5,vColor.b);{vec2 p=vWp.xz;float px=length(fwidth(p)),e=clamp(1.2-px*7.,0.,1.);if(ag>.5){vec2 w=vec2(vn(p*1.6+uT*.35),vn(p.yx*1.6-uT*.3))*1.3;float r=1.-abs(vn(p*2.3+w)*2.-1.);diffuseColor.rgb*=1.+e*(.5*pow(r,7.)-.06);}else{vec2 q=abs(fract(p/.5)-.5);diffuseColor.rgb*=(.92+.14*vn(p*3.))*(1.-.14*step(.475,max(q.x,q.y))*e);}}`,fe:`if(ag>.5){float k=abs(dot(normalize(vNormal),normalize(vViewPosition)));totalEmissiveRadiance+=vec3(.42,.56,.78)*(.03+.6*pow(1.-k,4.))*(1.-uNoche*.94);}`},'agua');
// pintura de las calles, gastada a trozos
export const pintura=()=>inyecta(new T.MeshLambertMaterial({color:0xd9d8d2,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),{vs:`varying vec3 vWp;`,vm:`vWp=position;`,fs:`varying vec3 vWp;`,fc:`{vec2 p=vWp.xz;float px=length(fwidth(p)),g=vn(p*1.7)*.5+vn(p*9.)*.5;if(px<.1&&g>.71+px*3.)discard;diffuseColor.rgb*=.8+.28*vn(p*3.1)-.25*smoothstep(.5,.7,g);}`},'pintura');

// Copas y troncos: manojos de hojas por ruido, borde irregular recortado y corteza; lo verde es hoja y lo pardo, madera
export const hoja=()=>inyecta(new T.MeshLambertMaterial({vertexColors:true}),{vs:`varying vec3 vWp;`,vm:`vWp=position*3.;`,fs:`varying vec3 vWp;float vt(vec3 p){vec3 f=fract(p);f=f*f*(3.-2.*f);vec2 i=floor(p.xy);float k=floor(p.z);vec2 a=i+k*vec2(37.,17.),b=a+vec2(37.,17.);vec4 u=vec4(h2(a),h2(a+vec2(1,0)),h2(a+vec2(0,1)),h2(a+vec2(1,1))),v=vec4(h2(b),h2(b+vec2(1,0)),h2(b+vec2(0,1)),h2(b+vec2(1,1)));u=mix(u,v,f.z);return mix(mix(u.x,u.y,f.x),mix(u.z,u.w,f.x),f.y);}`,fc:`{float px=length(fwidth(vWp)),e=clamp(1.35-px*.8,0.,1.);
if(vColor.g>vColor.r){vec3 nv=normalize(vNormal);float fr=max(dot(nv,normalize(vViewPosition)),0.);vec2 q=vWp.xz+vWp.y*vec2(.77,-.61);
float g=vn(q*.8+3.),b=.5,h=.5;bool ov=vColor.b>vColor.r*.5;if(e>.02){vec3 w=vWp+60.;if(ov)w*=vec3(1.35,.8,1.35);b=vt(w.yzx*9.5);h=vt(w*3.6)*.5+b*.5;}
if(e>.05&&h>mix(1.2,.12+g*.42+fr*1.1,e))discard; // el contorno se come a mordiscos desiguales, no en círculo
float m=smoothstep(.25,.75,h);diffuseColor.rgb*=mix(.92,ov?.66+.56*m:.6+.62*m,e)*(1.02+.45*g);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),.12);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.16,1.08,.72),smoothstep(.55,.9,b)*.6*e);}
else{float c=vn(vec2(vWp.x*3.+vWp.z*3.,vWp.y*.9));diffuseColor.rgb*=mix(.95,.62+.7*c,e);}}`},'hoja');
// Carrocería y lunas: reflejo del cielo según el ángulo, sin mapa de entorno
export const carroceria=()=>inyecta(new T.MeshLambertMaterial({vertexColors:true}),{vs:`varying vec3 vCo;`,vm:`vCo=color.rgb;`,fs:`varying vec3 vCo;`,fc:`bool lu=vCo.b>vCo.r*1.5&&vCo.b>.1;if(lu)diffuseColor.rgb=vec3(.022,.03,.036);else if(vCo.r>.83&&vCo.r<.87)diffuseColor.rgb=vec3(.72,.74,.72);else if(vCo.r>.77&&vCo.r<.79)diffuseColor.rgb=vec3(.7);else if(vCo.r>.4&&vCo.g<.1)diffuseColor.rgb=vec3(.4,.012,.012);`,
fe:`{vec3 N=inverseTransformDirection(normalize(vNormal),viewMatrix),V=inverseTransformDirection(normalize(vViewPosition),viewMatrix);float k=max(dot(N,V),0.);vec3 R=reflect(-V,N);float F=(lu?.13:.03)+(lu?.42:.32)*pow(1.-k,3.5);if(max(vCo.r,vCo.b)<.05)F=0.;totalEmissiveRadiance+=mix(vec3(.17,.16,.15),mix(vec3(.72,.78,.84),vec3(.25,.42,.72),smoothstep(.15,.9,R.y)),smoothstep(-.06,.12,R.y))*F*(1.-uNoche*.93);}`},'coche');
export const cielo=()=>new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color()},b:{value:new T.Color()},s:{value:new T.Vector3(0,1,0)},n:U.noche,t:U.tiempo,cs:{value:new T.Color()}},
vertexShader:`varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
fragmentShader:`varying vec3 d;uniform vec3 a,b,s,cs;uniform float n,t;${COMUN}void main(){vec3 r=normalize(d);float h=max(r.y,0.);vec3 c=mix(b,a,pow(h,.52));float m=max(dot(r,s),0.);c+=cs*(pow(m,900.)*3.+pow(m,14.)*.22)*(1.-n);
vec2 q=r.xz/(h+.14)*1.3+t*.003;float k=r.y>.02?vn(q)*.5+vn(q*2.1)*.27+vn(q*4.3)*.15+vn(q*9.)*.08:0.;float nu=smoothstep(.54,.82,k)*smoothstep(.02,.22,r.y);c=mix(c,mix(vec3(1.),b,.25)*(1.-n*.88),nu*.72);
vec2 sp=floor(r.xz/(r.y+1.)*340.);c+=step(.9965,h2(sp))*h2(sp+5.)*n*(1.-nu)*step(.02,r.y);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});

export const luzFarola=()=>inyecta(new T.MeshLambertMaterial({vertexColors:true}),{fe:`totalEmissiveRadiance+=vec3(1.,.74,.4)*step(.7,vColor.r)*uNoche*1.4;`},'farola');
