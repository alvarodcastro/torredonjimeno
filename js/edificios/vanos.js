// Relieve de las fachadas descritas en fachadas.js: el lienzo sigue pintando la pared, y de cerca este material
// vuelve a dibujar cada hueco en su sitio y con sus colores, hundido en el muro y con bordes nítidos.
// Una rejilla de celdas de 25 cm dice qué hueco toca en cada punto, así no hay que recorrerlos todos.
import * as T from 'three';
import {inyecta} from '../base/materiales.js';
import {FACHADAS,pinta} from '../datos/fachadas.js';
const azar=n=>{const s=Math.sin(n*127.1+3.7)*43758.5453;return s-Math.floor(s)},CE=.25,AH=512,AC=1024;
const hex=t=>new T.Color().setRGB(...[1,3,5].map(k=>parseInt(t.slice(k,k+2),16)/255),T.SRGBColorSpace).toArray();
const TIPO={v:1,V:1,g:1,m:2,c:3,C:3,e:4,a:5,h:5,A:1,o:1,P:1,G:1};
// Casillas de 512 px con las fachadas más próximas pintadas a todo detalle: la memoria no crece aunque haya miles de fachadas
const movil=matchMedia('(pointer:coarse)').matches,CA=512,NX=movil?4:8,NY=6,KM=movil?40:48,RA=movil?26:46;
export function vanos(){
 const lista=[],cola=[],dueno=new Array(NX*NY).fill(-1),caja=new Map(),va=new Uint8Array(64*64),tP=new T.DataTexture(va,64,64,T.RedFormat);tP.unpackAlignment=1;tP.needsUpdate=true;
 const tG=new T.DataTexture(null,NX*CA,NY*CA);tG.source.dataReady=false;tG.colorSpace=T.SRGBColorSpace;tG.minFilter=tG.magFilter=T.LinearFilter;tG.generateMipmaps=false;tG.needsUpdate=true;
 const lz=document.createElement('canvas');lz.width=lz.height=CA;const gz=lz.getContext('2d',{willReadFrequently:true}),tL=new T.CanvasTexture(lz),pos=new T.Vector2();tL.colorSpace=T.SRGBColorSpace;let u0=1e9,w0=1e9;
 // elige las que hay alrededor; se pintan de una en una, una por imagen, para que no haya tirones
 let salto=true,pend=null;const cerca=(x,y,h)=>{const d0=Math.hypot(x-u0,y-w0);if(d0<3)return;if(d0>40)salto=true;u0=x;w0=y;cola.length=0;if(h>25)return;const q=[];for(const f of lista){const t=Math.max(0,Math.min(1,((x-f.a[0])*f.d[0]+(y-f.a[1])*f.d[1])/f.q)),d=Math.hypot(f.a[0]+f.d[0]*t-x,f.a[1]+f.d[1]*t-y);if(d<RA)q.push([d,f.n])}
  q.sort((a,b)=>a[0]-b[0]);q.length=Math.min(q.length,NX*NY);const si=new Set(q.map(a=>a[1])),li=[];dueno.forEach((n,i)=>{if(n<0||!si.has(n))li.push(i)});li.sort((a,b)=>dueno[a]-dueno[b]);for(const [,n] of q)if(!caja.has(n))cola.push([n,li.shift()])};
 const sube=(R,[n,i])=>{R.copyTextureToTexture(tL,tG,null,pos.set(i%NX*CA,Math.floor(i/NX)*CA));va[n]=i+1;tP.needsUpdate=true};
 const pintaUna=()=>{const [n,i]=cola.shift(),f=lista[n],F=FACHADAS[f.ref],k=Math.min(KM,(CA-4)/f.L,(CA-4)/F.alto),v=dueno[i];if(v>=0){caja.delete(v);va[v]=0}gz.clearRect(0,0,CA,CA);pinta(gz,F,f.L,2,CA-2,k,n+1);dueno[i]=n;caja.set(n,i);return[n,i]};
 let vez=-1;const antes=R=>{const f=R.info.render.frame;if(!cola.length&&!pend||f===vez)return;
  // en el móvil, pintar y subir van en imágenes distintas y con descanso, para que no se noten; al llegar de golpe a un sitio, todas seguidas
  if(movil&&!salto){if(f-vez<(pend?1:3))return;vez=f;if(pend){sube(R,pend);pend=null}else pend=pintaUna();return}
  vez=f;if(pend){sube(R,pend);pend=null}for(let j=cola.length>14?4:1;j--&&cola.length;)sube(R,pintaUna());if(!cola.length)salto=false};
 const H=[],C=[],U={tH:{value:null},tC:{value:null},tG:{value:tG},tP:{value:tP}};
 // apunta una fachada y devuelve el número con que la busca el material
 const pon=(ref,L,a,b)=>{const n0=lista.length,d=[b[0]-a[0],b[1]-a[1]];if(n0>=va.length)throw Error('demasiadas fachadas');lista.push({ref,L,n:n0,a,d,q:Math.max(.01,d[0]**2+d[1]**2)});const F=FACHADAS[ref],I=H.length/4,gw=Math.ceil(L/CE),gh=Math.ceil(F.alto/CE),c0=C.length,n=F.huecos.length,de=new Float32Array(gw*gh).fill(9);for(let i=0;i<gw*gh;i++)C.push(0);
  H.push(gw,gh,c0,L,...hex(F.marco),F.alto,...hex(F.mad||'#5e341c'),n0,...hex(F.per||'#c9bfa4'),F.sinCerco||0,...hex(F.coch||'#9aa0a3'),0);
  F.huecos.forEach(([fx,y,w0,h,t],i)=>{const w=Math.min(w0,L*.94),cx=fx*L,s=t==='o'?-1:/[aACPG]/.test(t)?(F.rebaja&&(/[PG]/.test(t)||y===0&&t==='a')?F.rebaja:Math.max(.35,Math.min(1,h*.45/(w/2)))):0,k=I*1.7+i*3.1;
   // s: flecha del arco (0 recto, -1 redondo). Avisos: 1 reja, 2 cerco claro de aluminio, 4 persiana
   H.push(cx,y,w/2,h,TIPO[t]||1,s,azar(k),(t==='g'||t==='G'?1:0)+(t==='V'?6:t==='P'?4:0)+(t==='V'||t==='P'?.35+.6*azar(k+1):0)*.999);
   if(i<255)for(let b=Math.max(0,Math.floor((y-.2)/CE));b<=Math.min(gh-1,Math.floor((y+h+.2)/CE));b++)for(let a=Math.max(0,Math.floor((cx-w/2-.2)/CE));a<=Math.min(gw-1,Math.floor((cx+w/2+.2)/CE));a++){const px=(a+.5)*CE,py=(b+.5)*CE,d=Math.max(Math.abs(px-cx)-w/2,y-py,py-y-h),q=b*gw+a;if(d<de[q]){de[q]=d;C[c0+q]=i+1}}});
  return I};
 const material=map=>{const m=new T.MeshLambertMaterial({map});m.userData.u=U;return inyecta(m,{
vs:`attribute vec3 aF;varying vec2 vF;flat varying float vI;varying vec3 vD;`,vm:`vF=aF.xy;vI=aF.z;{vec3 d=cameraPosition-position;vD=vec3(d.x*normal.z-d.z*normal.x,d.y,dot(d,normal));}`,
fs:`varying vec2 vF;flat varying float vI;varying vec3 vD;uniform sampler2D tH,tC,tG,tP;
#define FH(n) texelFetch(tH,ivec2((n)%${AH},(n)/${AH}),0)
// altura del dintel en x: recto, en arco o redondo
float dintel(float x,float w,float y1,float s,float e){if(s==0.)return y1+e;float a=w+e,q=sqrt(max(0.,1.-x*x/(a*a)));return s<0.?y1-w+a*q:y1-w*s+(w*s+e)*q;}`,
fc:`float luz=0.;{vec3 c=diffuseColor.rgb;float u=vF.x,v=vF.y,px=max(length(vec2(dFdx(u),dFdy(u))),length(vec2(dFdx(v),dFdy(v))));float cerca=1.-smoothstep(.07,.11,px);
if(px<.055){int I=int(vI+.5),n=int(FH(I+2).a+.5);float s=floor(texelFetch(tP,ivec2(n&63,n>>6),0).r*255.+.5)-1.;if(s>=0.){float L=FH(I).a,al=FH(I+1).a,k=min(${KM}.,${CA-4}./max(L,al));vec2 o=vec2(mod(s,${NX}.),floor(s/${NX}.))*${CA}.+vec2(2.,${CA-2}.)+vec2(1.,-1.)*clamp(vec2(u,v),vec2(.02),vec2(L,al)-.02)*k;c=mix(textureLod(tG,o/vec2(${NX*CA}.,${NY*CA}.),0.).rgb,c,smoothstep(.03,.055,px));}}
c*=.95+.09*vn(vec2(u,v)*.6+vI*3.1);if(v<2.2)c*=1.-.14*(1.-smoothstep(0.,2.2,v))*vn(vec2(u*1.3+vI,v*.6));
if(cerca>0.&&v>0.){if(px<.03)c*=1.+(vn(vec2(u,v)*23.)-.5)*.09*(1.-px*33.);int I=int(vI+.5);vec4 G=FH(I);ivec2 k=ivec2(vec2(u,v)/${CE});if(k.x>=0&&k.x<int(G.x)&&k.y<int(G.y)){int q=int(G.z)+k.y*int(G.x)+k.x,h=int(texelFetch(tC,ivec2(q%${AC},q/${AC}),0).r*255.+.5);
if(h>0){vec4 A=FH(I+3+2*h),B=FH(I+4+2*h);float e=px*.6+.003,cu=u-A.x,hw=A.z,y0=A.y,y1=A.y+A.w,hh=A.w,s=B.y,r=B.z;int ti=int(B.x+.5),av=int(B.w);float pe=fract(B.w),sol=clamp(1.-px*11.,0.,1.);bool alto=y0>.2;
 float ys=alto?y0:-9.,ab=s<0.?y0+hw-sqrt(max(0.,1.-cu*cu/(hw*hw)))*hw:ys,am=s<0.?y0+hw-sqrt(max(0.,1.-cu*cu/((hw+.13)*(hw+.13))))*(hw+.13):ys-.13;
 float o=smoothstep(hw+e,hw-e,abs(cu))*smoothstep(ab-e,ab+e,v)*smoothstep(dintel(cu,hw,y1,s,0.)+e,dintel(cu,hw,y1,s,0.)-e,v);
 float m=smoothstep(hw+.13+e,hw+.13-e,abs(cu))*smoothstep(am-e,am+e,v)*smoothstep(dintel(cu,hw,y1,s,.13)+e,dintel(cu,hw,y1,s,.13)-e,v);
 vec3 marco=FH(I+3).a>.5&&ti==4?c:FH(I+1).rgb,f=mix(c,marco,m);
 if(alto&&s>=0.){vec2 l=vec2(abs(cu),v-y0);float al=smoothstep(hw+.2+e,hw+.2-e,l.x);f=mix(f,marco*1.1,al*smoothstep(-.17-e,-.17+e,l.y)*smoothstep(-.08+e,-.08-e,l.y));f*=1.-.3*al*smoothstep(-.25-e,-.25+e,l.y)*smoothstep(-.17+e,-.17-e,l.y);}
 if(o>0.){vec3 g,mad=FH(I+2).rgb;float fo=ti==5?.5:ti==2?.2:ti==3?.14:.17;vec2 P=vec2(cu,v)-clamp(vD.xy/max(vD.z,.02),-7.,7.)*fo;float yc=dintel(clamp(P.x,-hw,hw),hw,y1,s,0.),yb=s<0.?y0+hw-sqrt(max(0.,1.-P.x*P.x/(hw*hw)))*hw:ys;vec3 ja=mix(c,marco,.8);
  if(abs(P.x)>hw)g=ja*.66;else if(P.y>yc)g=ja*.42;else if(P.y<yb)g=ja*.95;
  else{float x=P.x,y=P.y;
   if(ti==2){float ho=hw>.75?2.:hw>.475?2.:1.,a=abs(fract((x/hw*.5+.5)*ho)-.5)*2.*hw/ho;vec2 pa=vec2(a,abs(fract((y-y0+.03)/.78)-.5)*.78);float ma=max(pa.x-hw/ho*.66,pa.y-.29);
    g=mad*(.9+.12*vn(vec2(x*38.,y*2.3+r*9.)));g*=1.-.38*(1.-smoothstep(0.,.022+px,abs(ma)));g*=1.+.12*step(ma,-.02);g*=1.-.6*(1.-smoothstep(.006,.012+px,hw/ho-a))*step(1.5,ho);g=mix(g,vec3(.62,.47,.18),1.-smoothstep(.028,.04+px,length(vec2(x-(ho>1.?.09:hw*.72),y-y0-1.08))));g*=1.-.45*step(y,y0+.14);}
   else if(ti==3){vec3 co=FH(I+4).rgb;float a=fract((y-y0)/.28);g=co*(1.-.32*(1.-smoothstep(.008,.02+px,min(a,1.-a)*.28))*sol)*(1.+.05*a);g*=1.-.3*step(y,y0+.1);}
   else if(ti==5){ // soportal o terraza: hueco hondo, con la puerta al fondo
    float t=clamp((y-y0)/hh,0.,1.);g=mix(vec3(.145,.105,.066),vec3(.009,.007,.005),t);vec2 d=vec2(x+hw*.0,y-y0);if(abs(d.x)<hw*.44&&d.y<hh*.72)g=mix(vec3(.04,.02,.011),vec3(.12,.13,.13),step(abs(abs(d.x)-hw*.22),hw*.15)*step(.5,d.y)*step(d.y,hh*.64)*.8);luz+=o*.05*step(.02,g.r);}
   else{vec3 di=normalize(vD);float re=pow(1.-min(abs(di.z),1.),2.2);g=mix(vec3(.028,.032,.036),vec3(.40,.39,.36),step(.42,r)*(.55+.2*sin(x*34.+r*9.))*.75*(ti==4?0.:1.));g=mix(g,vec3(.36,.47,.60)*(.75+.35*smoothstep(y0,y1,y+x*.4+.5*r)),.16+.62*re);
    vec3 ce=ti==4?vec3(.024,.019,.016):(av&2)!=0?vec3(.69,.67,.61):mad;float n=max(1.,floor(2.*hw/(ti==4?1.1:.62)+.5)),b=2.*hw/n,a=abs(fract((x+hw)/b+.5)-.5)*b,ma=1.-smoothstep(.035,.04+px,a);ma=max(ma,1.-smoothstep(.07,.075+px,min(y-yb,yc-y)));ma=max(ma,1.-smoothstep(.06,.065+px,hw-abs(x)));if(hh>1.9)ma=max(ma,1.-smoothstep(.025,.03+px,abs(y-y0-hh*.755)));g=mix(g,ce,ma);
    float li=(av&4)!=0?step(y1-hh*pe,y):0.;vec3 per=FH(I+3).rgb;g=mix(g,per*(1.-.3*step(.72,fract((y1-y)/.055))*sol)*(.94+.06*sol),li);g=mix(g,per*.6,li*step(y,y1-hh*pe+.05));luz+=o*step(.6,h1(r*31.+y0))*(1.-li)*(1.-ma*.92)*(ti==4?.8:.9);}
   g*=1.-.45*exp(-max(yc-y,0.)*5.);g*=1.-.22*exp(-max(hw-abs(x),0.)*9.);}
  if((av&1)!=0){float b=max(step(.82,fract((cu+hw)/.13)),step(abs(abs(v-(y0+hh*.5))-hh*.3),.016));b=max(b,step(abs(v-y0-hh*.5),.016));luz*=1.-b*clamp(1.5-px*20.,0.,1.);g=mix(g,vec3(.012),max(b*clamp(1.5-px*20.,0.,1.),.17*smoothstep(.02,.06,px)));}
  f=mix(f,g,o);}
 c=mix(c,f,cerca);}}}
diffuseColor.rgb=c;}`,fe:`totalEmissiveRadiance+=vec3(1.,.72,.36)*luz*uNoche*.85;if(uNoche>0.)totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.66,.32)*exp(-pow((vF.y-2.6)/3.2,2.))*(.45+.55*vn(vec2(vF.x*.09+vI,vI*.7)))*uNoche*.21;`},'vanos')};
 const cierra=()=>{const f=(d,w,Ty,fo,ty)=>{const h=Math.max(1,Math.ceil(d.length/(w*(fo===T.RGBAFormat?4:1)))),a=new Ty(w*h*(fo===T.RGBAFormat?4:1));a.set(d);const t=new T.DataTexture(a,w,h,fo,ty);t.minFilter=t.magFilter=T.NearestFilter;t.unpackAlignment=1;t.needsUpdate=true;return t};U.tH.value=f(H,AH,Float32Array,T.RGBAFormat,T.FloatType);U.tC.value=f(C,AC,Uint8Array,T.RedFormat,T.UnsignedByteType)};
 return{pon,material,cierra,cerca,antes}}
