// Plaza del 1 de Mayo: fuente de los leones con su parterre, plátanos podados, paseo, parterres y aparcamiento;
// y los dos aparcamientos de detrás del Teatro Municipal.
// Planta, árboles y plazas ocupadas según la ortofoto del IGN; medidas aproximadas. Metros desde el Ayuntamiento.
import * as T from 'three';
import {lin,azar,dentroDe,banco,varas} from '../base/piezas.js';
const C=[386,-162],yN=x=>-153.55+.0215*(x-331),yS=x=>-172.3+.0307*(x-331);
const PLA=[[333.4,-157.3],[377.6,-157.1],[377.8,yN(378)],[393.6,yN(393.6)],[394.6,-154],[394.8,-169],[393.6,yS(393.6)],[377.8,yS(377.8)],[377.6,-168.9],[333.6,-169.9]];
export const APN=[[333,-152.6],[378,-151.8],[378,-157.4],[333,-157.6]],APS=[[333,-169.6],[378,-168.6],[378,-172],[333,-173.2]];
// aparcamientos del teatro: el grande y el pequeño, unidos por el paso que sale a Caballero de Gracia
export const PARK1=[[311.5,-15.5],[318,-13.2],[342,-15.6],[347.6,-18],[338.6,-44.8],[347,-48.4],[369.5,-48.3],[376.6,-42.5],[381.6,-44.5],[380.2,-52.5],[374,-53.6],[362.5,-53.4],[349,-52.4],[337.6,-50.4],[333.2,-60],[330.6,-69.8],[300.6,-70.2],[300.6,-60],[300.4,-49],[300.5,-44.2],[286.4,-41.4],[288.8,-29.7],[304.9,-31.2]];
export const PARK2=[[351.5,-23.8],[373.4,-25],[378.6,-33],[381.8,-44.6],[372,-48.4],[346.8,-48.4]];
export const ASFALTO=[APN,APS,PARK1,PARK2];
export const enPlaza=(x,y)=>x>332.6&&x<396&&y>-173.4&&y<-152;
const enPark=(x,y)=>x>286&&x<383&&y>-71&&y<-13&&(dentroDe(PARK1,x,y)||dentroDe(PARK2,x,y));
export const sinArbol=(x,y)=>enPlaza(x,y)||enPark(x,y);
export function calles(L,nombres){for(let i=L.length-1;i>=0;i--){const c=L[i],n=nombres[c.n]||'',p=c.p;if(c.cl===2&&p.every(q=>enPlaza(...q))){L.splice(i,1);continue}
 if(/Plaza del 1 de Mayo/.test(n))c.w=3.6;else if(/Caballero de Gracia/.test(n)&&p.every(q=>q[1]<-98&&q[1]>-268)){c.cl=5;c.claro=c.losa=1;c.w=p.length===2?3.2:Math.min(c.w,3.2)}}}
export const areas=L=>{for(const a of L)if(a.k==='park'&&a.p.every(q=>q[0]>330&&q[0]<397&&q[1]>-175&&q[1]<-149))a.k='nada'};
const BE=[[[334.4,-157.5],[376.6,-157.3],[376.6,-158.7],[334.4,-158.9]],[[334.6,-168.2],[376.6,-167.2],[376.6,-168.6],[334.6,-169.6]]];
const PLAT=[];for(let i=0;i<7;i++){const x=336.8+i*6.3;PLAT.push([x,-159.5,.95+.1*azar(i)],[x+.4,-166.7+.02*i,.95+.1*azar(i+9)])}PLAT.push([381.2,-154.4,1],[392.4,-154.3,1.05],[392.6,-168.6,1.05],[381.6,-169,1]);
export const PALMAS=[[352.8,-158.2,.5],[371.8,-168,.62],[359.2,-168.4,.48],[346.4,-168.8,.5]];
const YUCAS=[[340,-158.2,1],[346.6,-158.1,1.1],[365.4,-158,1.15],[372.2,-158,.9],[340.6,-168.9,1],[353,-168.5,.95],[365.6,-168,1.1]];
export const CICAS=[[386.2,-159.35,1.5],[388.3,-163.4,1.25],[383.5,-163.1,1.2]];
export const BOJ=[];for(let i=0;i<11;i++){const a=i*.571+.3;if(CICAS.some(c=>Math.hypot(c[0]-C[0]-Math.cos(a)*2.75,c[1]-C[1]-Math.sin(a)*2.75)<.75))continue;BOJ.push([C[0]+Math.cos(a)*2.78,C[1]+Math.sin(a)*2.78,.42+.1*azar(i)])}BOJ.push([337.6,-168.9,.75],[375,-158,.6],[356,-158.1,.55],[350,-168.7,.55]);
export const FAROLAS=[[349.8,-160.4],[362.4,-160.2],[343.2,-165.8],[356,-165.5],[368.8,-165.2],[379.2,-156],[390.6,-156.2],[379.4,-167.6],[390.8,-167.8]];
export const BOLARDOS=[];for(let x=379.4;x<394;x+=2.4)BOLARDOS.push([x,yN(x)-.45],[x,yS(x)+.45]);for(let i=0;i<6;i++)BOLARDOS.push([374.6+i*.75,-27.4-i*2.3]);
// la calle la Salud es entrada solo a pie: bolardos que cierran el paso a los coches
for(let i=0;i<6;i++)BOLARDOS.push([291.6-.44*i,-31.4-1.75*i]);
const MACETAS=[[395.1,-156.4],[395.2,-160],[395.3,-163.6],[395.3,-167.2]];for(let i=0;i<9;i++)MACETAS.push([396.35+(i%2?1.55:-1.6),-145.5+i*4]);
export const COCHES=[];
{const a=.96;for(let i=0;i<14;i++){const x=337.4+i*2.85;if(azar(i+5)<.82)COCHES.push([x,yN(x)-1.75,a])}for(let i=0;i<7;i++){const x=338.5+i*5.7;if(azar(i+31)<.7)COCHES.push([x,yS(x)+.95,.03])}
 const p=(L,a)=>L.forEach(([x,y,b])=>COCHES.push([x,y,b??a])),v=Math.PI/2-.04;
 p([[312.9,-18.2],[312.4,-20.6],[311.5,-22.9],[311,-25.2],[310.1,-27.5],[309.4,-29.8],[323.4,-27.2],[322.2,-29.7],[327.9,-31.5],[327.2,-34.2],[326.4,-36.6],[325.6,-38.9],[324.9,-41.2],[323.9,-43.5],[322.9,-45.8],[321.9,-48.5],[321.2,-50.9],[319.2,-55.4],[317.5,-60.4],[318.8,-38.8],[318,-41.2],[316.7,-46.7],[315.9,-49],[315.1,-51.4],[313.2,-55.9],[303.9,-47.5],[303.1,-50.2],[302.6,-54.9],[333.8,-51.6]],-.3);
 p([[343.2,-27],[341.4,-31.4],[340.7,-33.8],[339.8,-36.1],[339,-38.5],[338.2,-40.9]],-.2);
 p([[319.6,-16.2],[322,-16.4],[324.4,-16.7],[329.4,-17.2],[331.8,-17.4],[334.2,-17.7],[336.6,-18],[303.9,-67.8],[306.3,-67.8],[308.7,-67.8],[311.8,-67.8],[314.2,-67.8],[317.4,-67.8],[358.6,-28.2],[361.3,-28.2],[363.9,-28.3],[366.6,-28.7,1.35],[369.4,-29.4,1.15],[355.4,-46],[358.2,-46],[361.5,-46],[364.1,-46],[367,-45.9]],v);p([[354.8,-31.2,-.5],[353,-35.2,-.15],[352.4,-37.8,-.15]],0)}
export function levanta({escena,trozo,caja,alto,muroSeg,detalle,movil}){
 const PO=lin(.68,.66,.60),PI=lin(.83,.76,.62),P2=lin(.74,.66,.52),NG=lin(.07,.07,.08),c0=(x,y,y0,y1,a,d,col,an=0,g)=>caja(trozo(x,y),x,y,(g??=alto(x,-y))+y0,g+y1,Math.cos(an),Math.sin(an),a,d,col);
 const lienzo=(x0,y1,M,H,px,nx,ny,f)=>{const c=document.createElement('canvas');c.width=M*px;c.height=H*px;const g=c.getContext('2d');g.scale(px,px);f(g,P=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]-x0,y1-p[1]));g.closePath()});
  const p=[],t=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=x0+M*i/nx,y=y1-H*j/ny;p.push(x,alto(x,-y)+.05,-y);t.push(i/nx,1-j/ny);if(i<nx&&j<ny){const a=j*(nx+1)+i;ix.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(t,2));G.setIndex(ix);G.computeVertexNormals();const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;const mt=new T.MeshLambertMaterial({map:tx,alphaTest:.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  // árido y manchas suaves que el lienzo no puede guardar; se apagan con la distancia
  mt.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('void main() {','varying vec2 vS;void main() {vS=position.xz;');s.fragmentShader=s.fragmentShader.replace('void main() {',`varying vec2 vS;float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}void main() {`).replace('#include <map_fragment>',`#include <map_fragment>
{float px=length(fwidth(vS)),a=clamp(1.3-px*28.,0.,1.),b=clamp(1.3-px*6.,0.,1.);diffuseColor.rgb*=1.+(ns(vS*42.)-.5)*.30*a+(ns(vS*9.)-.5)*.10*b+(ns(vS*.55)-.5)*.20+(ns(vS*.17+7.)-.5)*.12;}`)};mt.customProgramCacheKey=()=>'mayo';const m=new T.Mesh(G,mt);m.receiveShadow=true;escena.add(m)};
 const asf=(g,cam,P,M,H,n)=>{g.save();cam(P);g.clip();g.fillStyle='#8c8984';g.fillRect(0,0,M,H);for(let i=0;i<n;i++){g.fillStyle=azar(i)<.5?'rgba(255,255,255,.045)':'rgba(0,0,0,.05)';g.beginPath();g.arc(azar(i+.3)*M,azar(i+.6)*H,.08+azar(i+.9)*.45,0,7);g.fill()}g.restore()};
 {const x0=333,y1=-151.6,M=62.2,H=21.6;lienzo(x0,y1,M,H,movil?20:33,50,18,(g,cam)=>{asf(g,cam,APN,M,H,500);asf(g,cam,APS,M,H,500);
   g.strokeStyle='#e4e4e0';g.lineWidth=.1;for(let i=0;i<=14;i++){const x=335.98+i*2.85,y=yN(x)-1.75;g.beginPath();g.moveTo(x+1.1-x0,y1-y-1.55);g.lineTo(x-1.1-x0,y1-y+1.7);g.stroke()}for(let i=0;i<=7;i++){const x=335.6+i*5.7;g.beginPath();g.moveTo(x-x0,y1-yS(x)-.1);g.lineTo(x-x0,y1-yS(x)-2);g.stroke()}
   g.save();cam(PLA);g.clip();
   // franjas de losa rojiza en los bordes y baldosa pequeña clara en el centro
   g.fillStyle='#a5685a';g.fillRect(0,0,M,H);for(let j=0;j<H/.5;j++)for(let i=0;i<M/.5;i++){const k=.92+.14*azar(i*3+j*17);g.fillStyle=`rgb(${198*k|0},${134*k|0},${120*k|0})`;g.fillRect(i*.5,j*.5,.48,.48)}
   g.save();cam([[333.4,-160.7],[378.6,-160.4],[379.2,-155.2],[393,-155],[393.2,-168.2],[379.2,-168.6],[378.6,-165.2],[333.5,-165.9]]);g.clip();g.fillStyle='#b3a88f';g.fillRect(0,0,M,H);for(let j=0;j<H/.2;j++)for(let i=0;i<M/.2;i++){const k=.92+.12*azar(i*7+j*3);g.fillStyle=`rgb(${219*k|0},${208*k|0},${184*k|0})`;g.fillRect(i*.2,j*.2,.182,.182)}g.restore();
   g.fillStyle='#b9786a';g.beginPath();g.arc(C[0]-x0,y1-C[1],3.75,0,7);g.fill();g.fillStyle='#6f5a3c';g.beginPath();g.arc(C[0]-x0,y1-C[1],3.3,0,7);g.fill();for(let i=0;i<260;i++){const a=i*2.4,r=3.2*Math.sqrt(azar(i));g.fillStyle=azar(i+2)<.6?'rgba(96,120,52,.45)':'rgba(140,108,72,.4)';g.beginPath();g.arc(C[0]-x0+Math.cos(a)*r,y1-C[1]+Math.sin(a)*r,.12+.2*azar(i+5),0,7);g.fill()}
   BE.forEach((L,q)=>{g.save();cam(L);g.clip();g.fillStyle='#6f8f3a';g.fillRect(0,0,M,H);for(let i=0;i<2600;i++){g.fillStyle=azar(i+q)<.6?'rgba(130,164,66,.35)':'rgba(70,98,36,.3)';g.beginPath();g.arc(azar(i+.3+q)*M,azar(i+.6+q)*H,.08+azar(i+.9)*.3,0,7);g.fill()}g.restore()});
   for(const [x,y]of PLAT){g.fillStyle='#4a4d50';g.fillRect(x-x0-.6,y1-y-.6,1.2,1.2);g.fillStyle='#7a6a54';g.beginPath();g.arc(x-x0,y1-y,.42,0,7);g.fill()}g.restore()})}
 // suelo de los aparcamientos del teatro, con las juntas del hormigón y las plazas marcadas
 {const x0=286,y1=-12.5,M=97,H=58.5;lienzo(x0,y1,M,H,movil?12:20,60,38,(g,cam)=>{asf(g,cam,PARK1,M,H,1800);asf(g,cam,PARK2,M,H,900);g.lineJoin='round';for(const [w,c]of[[.62,'rgba(70,69,66,.35)'],[.5,'#aaa69c']])for(const P of[PARK1,PARK2]){g.strokeStyle=c;g.lineWidth=w;g.save();cam(P);g.clip();cam(P);g.stroke();g.restore()}
   // la linde común de los dos aparcamientos va sin bordillo
   g.save();cam([[347,-47.6],[371,-47.6],[381,-43.4],[382,-45.4],[372,-49.4],[347,-49.2]]);g.clip();g.fillStyle='#8c8984';g.fillRect(0,0,M,H);g.restore();g.strokeStyle='rgba(60,60,64,.4)';g.lineWidth=.07;for(const L of[[[305,-41.5],[338,-51]],[[318,-14],[303,-69]],[[337,-20],[322,-69]],[[349,-40],[378,-39]]]){g.beginPath();L.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]-x0,y1-p[1]));g.stroke()}
   g.strokeStyle='rgba(228,228,224,.8)';g.lineWidth=.1;for(const [x,y,a]of COCHES)if(y>-71)for(const s of[-1.18,1.18]){const e=[Math.cos(a),Math.sin(a)],P=u=>[x+e[0]*u-e[1]*s-x0,y1-(y+e[1]*u+e[0]*s)];g.beginPath();g.moveTo(...P(-2.2));g.lineTo(...P(2.2));g.stroke()}})}
 // bordillos
 const bord=(L,cierra=true)=>L.forEach((a,i)=>{if(!cierra&&i===L.length-1)return;const b=L[(i+1)%L.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l/1.2),an=Math.atan2(b[1]-a[1],b[0]-a[0]);for(let k=0;k<n;k++){const t=(k+.5)/n;c0(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,-.15,.13,l/n/2+.02,.07,PO,an)}});bord(PLA);BE.forEach(L=>bord(L));
 // vallita de hierro del redondel
 {const L=[],n=132;for(let i=0;i<n;i++){const a=i/n*6.2832,x=C[0]+Math.cos(a)*3.3,y=C[1]+Math.sin(a)*3.3,g=alto(x,-y);L.push([x,y,g,i%6?.5:.58,a,.018,.018,NG]);if(i%3===0)for(const z of[.12,.44])L.push([x,y,g+z,.025,a+Math.PI/2,.49,.018,NG])}varas({escena,detalle,movil},L);for(let k=0;k<10;k++){const p=q=>[C[0]+Math.cos(q*.6283)*3.3,C[1]+Math.sin(q*.6283)*3.3];muroSeg(p(k),p(k+1))}}
 // fuente: pilón redondo, leones, taza y copa
 {const g=alto(C[0],-C[1]),m1=new T.MeshLambertMaterial({color:new T.Color(...PI),side:T.DoubleSide}),lat=(L,n=36)=>{const m=new T.Mesh(new T.LatheGeometry(L.map(p=>new T.Vector2(...p)),n),m1);m.position.set(C[0],g,-C[1]);m.castShadow=m.receiveShadow=true;escena.add(m)};
  lat([[1.95,-.1],[1.98,.08],[2.06,.12],[2.02,.2],[2.16,.42],[2.12,.58],[2.22,.62],[2.22,.7],[1.98,.7],[1.96,.3]]);lat([[.95,.2],[.95,.62],[1,.66],[.98,.72],[.3,.72],[.22,.8],[.22,1.5],[.4,1.56],[.95,1.72],[1.28,1.92],[1.33,2.02],[1.22,2.02],[.3,1.9],[.16,1.95],[.14,2.3],[.24,2.36],[.55,2.52],[.66,2.64],[.6,2.65],[.2,2.58],[.12,2.62],[.17,2.78],[.08,2.95],[.1,3.02],[.001,3.12]],28);
  const agua=(r0,r1,y,c)=>{const m=new T.Mesh(new T.RingGeometry(r0,r1,36).rotateX(-Math.PI/2),new T.MeshLambertMaterial({color:c}));m.position.set(C[0],g+y,-C[1]);m.receiveShadow=true;escena.add(m)};agua(.9,1.99,.54,0x4ba3cf);agua(.12,1.24,1.98,0x5fb2d6);
  const az=new T.Mesh(new T.CylinderGeometry(1.965,1.965,.3,36,1,true),new T.MeshLambertMaterial({color:0x3f97c6,side:T.BackSide}));az.position.set(C[0],g+.53,-C[1]);escena.add(az);
  const PZ=[[.2,.26,.2,-.06,1.02,0],[.17,.26,.18,.06,1.12,0],[.2,.21,.21,.1,1.38,0],[.09,.08,.1,.28,1.34,0],[.065,.24,.065,.16,.94,.1],[.065,.24,.065,.16,.94,-.1],[.1,.16,.09,-.1,.86,.15],[.1,.16,.09,-.1,.86,-.15]],I=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshLambertMaterial({color:new T.Color(...P2)}),6*PZ.length),M=new T.Matrix4(),q=new T.Quaternion(),Y=new T.Vector3(0,1,0);let n=0;for(let k=0;k<6;k++){const a=k*Math.PI/3+.3;q.setFromAxisAngle(Y,a);for(const [sx,sy,sz,u,y,v]of PZ){const r=.56+u;I.setMatrixAt(n++,M.compose(new T.Vector3(C[0]+Math.cos(a)*r-Math.sin(a)*v,g+y,-(C[1]+Math.sin(a)*r+Math.cos(a)*v)),q,new T.Vector3(sx,sy,sz)))}}I.castShadow=true;escena.add(I)}
 // bancos de forja, mirando a la fuente y al paseo
 const ctx={trozo,caja,alto,muroSeg};for(const [x,y,a]of[[382.6,-155.3,Math.PI],[385.6,-155.2,Math.PI],[388.6,-155.1,Math.PI],[383.4,-168.8,0],[386.6,-168.7,0],[389.6,-168.6,0],[340,-160,Math.PI],[352.6,-159.9,Math.PI],[365.2,-159.8,Math.PI],[371.6,-159.8,Math.PI],[340.6,-166.6,0],[347,-166.4,0],[359.6,-166.1,0],[372.4,-165.8,0]])banco(ctx,x,y,a);
 // buzón amarillo y quiosco de servicio
 {const [x,y]=[377.4,-159.6],g=alto(x,-y),AM=lin(.95,.72,.08);for(let i=0;i<4;i++)c0(x,y,0,1.28,.24,.1,AM,i*Math.PI/4,g);for(let i=0;i<4;i++){c0(x,y,1.28,1.36,.27,.112,AM,i*Math.PI/4,g);c0(x,y,1.36,1.44,.19,.08,AM,i*Math.PI/4,g)}c0(x+.2,y,1.05,1.09,.06,.12,NG,0,g);muroSeg([x-.15,y],[x+.15,y])}
 {const [x,y]=[378.2,-166.4];c0(x,y,-.1,1.75,.62,.24,lin(.86,.84,.79),.03);c0(x,y,1.75,1.85,.68,.3,lin(.74,.72,.67),.03);c0(x,y,1.2,1.5,.36,.25,lin(.42,.30,.22),.03);muroSeg([x-.6,y],[x+.6,y])}
}
export function arbolado({mas,planta,une,cil,cj,bola,mH,luzFarola,Ne,alto,movil,cMu}){
 const fila=L=>L.map(([x,y,s=1])=>[x,alto(x,-y)-.03,-y,x*3.7+y,s]),fija=(x,y,r)=>cMu.pon(x,y,x,y,[x-r,y,x+r,y]);
 // plátano podado: tronco claro, brazos nudosos casi horizontales y hoja nueva en las puntas
 {const TA=lin(.74,.71,.60),TB=lin(.62,.60,.48),H1=lin(.34,.48,.15),H2=lin(.42,.56,.19),H3=lin(.28,.41,.13),q=[cil(.17,.25,2.9,0,1.4,0,TA,8),cil(.21,.2,.5,0,2.9,0,TB,8)],n=[];
  const tubo=(a,b,r0,r1,c)=>{const v=new T.Vector3().subVectors(b,a),l=v.length(),g=new T.CylinderGeometry(r1,r0,l,6,1).toNonIndexed();g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);g.deleteAttribute('uv');const k=g.attributes.position.count,o=new Float32Array(k*3);for(let i=0;i<k;i++)o.set(c,i*3);g.setAttribute('color',new T.BufferAttribute(o,3));q.push(g)};
  for(let i=0;i<6;i++){const a=i*1.047+.4*azar(i),l=1.35+.5*azar(i+3),A=new T.Vector3(0,2.85,0),B=new T.Vector3(Math.cos(a)*l*.6,3.35+.2*azar(i+5),Math.sin(a)*l*.6),D=new T.Vector3(Math.cos(a+.2)*l*1.45,3.45+.35*azar(i+7),Math.sin(a+.2)*l*1.45),E=new T.Vector3(Math.cos(a-.35)*l*1.3,3.85+.3*azar(i+8),Math.sin(a-.35)*l*1.3);tubo(A,B,.13,.1,TA);tubo(B,D,.095,.07,TB);tubo(B,E,.085,.06,TA);for(const P of[D,E]){q.push(bola(.13,P.x,P.y,P.z,TB,0));n.push(P)}}
  n.forEach((P,i)=>{for(let k=0;k<3;k++)q.push(bola(.5+.22*azar(i*3+k),P.x+(azar(i+k*5)-.5)*.9,P.y+.28+.45*azar(i*2+k),P.z+(azar(i*4+k)-.5)*.9,[H1,H2,H3][(i+k)%3],1,.62))});for(let i=0;i<5;i++)q.push(bola(.6,Math.cos(i*1.26)*.6,3.95+.2*azar(i),Math.sin(i*1.26)*.6,[H1,H3][i%2],1,.55));
  planta(une(q),fila(PLAT),mH,true,{max:movil?130:340});PLAT.forEach(([x,y])=>fija(x,y,.22))}
 // yucas de varios troncos
 {const TR=lin(.45,.36,.27),Y1=lin(.34,.46,.17),Y2=lin(.45,.55,.22),q=[];for(const [x,z,h]of[[0,0,2.1],[.35,.2,1.5],[-.3,.15,1.1],[.1,-.35,.8]]){q.push(cil(.06,.09,h,x,h/2,z,TR,5));for(let i=0;i<20;i++){const a=i*2.4,e=.15+1.1*azar(i+h),g=new T.ConeGeometry(.05,.75,3).toNonIndexed();g.translate(0,.4,0);g.rotateZ(-(Math.PI/2-e));g.rotateY(a);g.translate(x,h,z);g.deleteAttribute('uv');const k=g.attributes.position.count,o=new Float32Array(k*3),c=i%2?Y1:Y2;for(let j=0;j<k;j++)o.set(c,j*3);g.setAttribute('color',new T.BufferAttribute(o,3));q.push(g)}}planta(une(q),fila(YUCAS),mH,true,{max:movil?90:200})}
 // macetones con arbusto
 {const M=lin(.45,.32,.25),V=lin(.42,.55,.17);planta(une([cil(.33,.28,.6,0,.3,0,M,10),cil(.35,.35,.06,0,.6,0,M,10),bola(.48,0,.92,0,V,1,.75),bola(.3,.25,.85,.15,lin(.50,.62,.22),1,.8)]),fila(MACETAS),mH,true,{max:movil?80:180})}
 // farolas de forja de dos faroles
 const L=[...FAROLAS,...mas.FAROLAS].map(([x,y])=>{fija(x,y,.1);return[x,alto(x,-y),-y,0,1]});planta(une([cil(.1,.2,.9,0,.45,0,Ne,8),cil(.05,.08,3,0,2.3,0,Ne,8),cj(1.15,.05,.05,0,3.35,0,Ne),cj(.7,.04,.04,0,3.12,0,Ne),cil(.02,.05,.3,0,3.9,0,Ne,5),...[-.55,.55].flatMap(x=>[cil(.17,.1,.42,x,3.66,0,[.92,.88,.76],4),cil(.03,.22,.16,x,3.95,0,Ne,4),cil(.09,.05,.08,x,3.42,0,Ne,4)])]),L,luzFarola(),true,{max:movil?170:330});return L
}
