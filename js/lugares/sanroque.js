// Pilar de San Roque: placita hundida con el pilar del agua, jardín y punta arbolada entre las calles Cristóbal Colón y Consolación.
// Planta según la ortofoto del IGN y el Catastro; aspecto según imágenes que pasó un vecino, sin cargarlas. Medidas aproximadas. Metros desde el Ayuntamiento.
import * as T from 'three';
import {lin,azar,dentroDe,banco} from '../base/piezas.js';
import {taller,MAPA} from '../base/taller.js';
// acera completa, con el borde en los bordillos de las dos calles
const OUT=[[-425.4,377.5],[-423.8,381.5],[-423.8,386],[-440,383.05],[-455,380.35],[-469.5,377.7],[-473.2,376],[-475.3,373],[-475.6,369.4],[-474,365.4],[-471,362.1],[-467.2,359.9],[-455,355.8],[-440,350.7],[-431,347.6],[-430.8,356.6],[-432.9,357.8]];
export const ASFALTO=[[-440,383.05],[-455,380.35],[-469.5,377.7],[-473.2,376],[-475.3,373],[-475.6,369.4],[-474,365.4],[-471,362.1],[-467.2,359.9],[-455,355.8],[-455,353.5],[-476,360.5],[-508,371],[-470,379.5],[-440,385]];
// plaza del pilar, más baja que la acera de Cristóbal Colón
const NE=[-429,379.6],NO=[-443.2,377],SO=[-445.2,360.6],SE=[-435.6,358],HO=[NE,NO,SO,SE],JAR=[[-446.8,375.4],[-460.5,372.8],[-462,369.4],[-458.5,364.6],[-447.8,361.6]],PT=[[-470.4,370.2],[-465.8,373.1],[-464.8,367.4]];
export const FAROLAS=[[-440.4,378.2],[-453.2,374.9],[-452,360.2]];
export const ARBOLES=[[-432,381.9,1.02],[-439,380.6,1.1],[-446,379.3,1],[-452.5,378.1,1.06],[-458.5,377,.96],[-464.4,376,1],[-469.4,374.2,1.05],[-469.4,366.2,1.08],[-462.6,362.7,1],[-456,360.4,.95]],MAGNOLIAS=[[-452.6,371.2,1],[-457.6,368.8,.85],[-453,365.4,.9]];
export const CICAS=[[-449.4,373,.95],[-448.8,369.4,.8]],PALMAS=[[-450.2,368.2,.42]];
const enCaja=(x,y)=>x>-476&&x<-423&&y>347&&y<386;
export const enPlaza=(x,y)=>enCaja(x,y)&&dentroDe(OUT,x,y),sinArbol=(x,y)=>x>-480&&x<-423&&y>347&&y<387;
export function calles(L,nombres){const cerca=(p,x,y)=>Math.hypot(p[0]-x,p[1]-y)<.4;for(let i=L.length-1;i>=0;i--){const c=L[i];if(c.cl===2&&c.p.some(p=>cerca(p,-450.4,369))){L.splice(i,1);continue}
  // en la ortofoto la calzada de Cristóbal Colón va algo más al norte
  if(/Cristóbal Colón/.test(nombres[c.n]||'')){const k=c.p.findIndex(p=>cerca(p,-427.3,386.8));if(k>0&&cerca(c.p[k+1]||[0,0],-508.3,371))c.p.splice(k,1,[-427.3,387.8],[-470,380])}}}
export function areas(A){const a=A.find(a=>a.k==='park'&&a.p.some(p=>Math.hypot(p[0]+441.7,p[1]-348.3)<.4));if(a){a.k='plaza';a.p=OUT}}
// --- relieve
const dSeg=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t)};
export const caja=[-450,-425,354,383],enZona=(x,y)=>x>-446.5&&x<-428&&y>357&&y<380.5;
let suelo=null;const fondo=h=>suelo??=h(-440.4,-359.3);
export const altura=(x,y,h,terreno)=>{const en=dentroDe(HO,x,y);if(!en&&!(terreno&&Math.min(dSeg(x,y,NE,NO),dSeg(x,y,NE,SE))<.75))return null;const t=h(x,-y),f=Math.min(t,fondo(h)),k=Math.max(0,1-dSeg(x,y,NO,SO)/3.6);return f+(t-f)*(en?k*k*(3-2*k):0)-(terreno?.03:0)};
// el pilar: centro, dirección de su lado largo y medidas por fuera
const C=[-438.7,366.2],E=[.335,.942],N=[.942,-.335],LA=2.35,AN=1.8,P=(u,v)=>[C[0]+E[0]*u+N[0]*v,C[1]+E[1]*u+N[1]*v],CON=[P(-LA,-AN),P(LA,-AN),P(LA,AN),P(-LA,AN)];
export function levanta({escena,trozo,caja,alto,altoB,muroSeg,detalle,movil}){
 const F0=fondo(altoB),an=Math.atan2(E[1],E[0]),VE=lin(.09,.22,.14),NG=lin(.08,.08,.09),PI=lin(.66,.62,.53),BL=lin(.93,.92,.89),LD=lin(.62,.36,.26),TI=lin(.36,.28,.20),Z=[0,0,0];
 const W=taller({escena,trozo,caja,alto:altoB,muroSeg,detalle,movil}),H=taller({escena,trozo,caja,alto:(x,z)=>altura(x,-z,altoB)??Math.min(altoB(x,z),F0),muroSeg,detalle,movil}),{VR,c0}=W;
 const cierra=L=>L.forEach((p,i)=>muroSeg(p,L[(i+1)%L.length]));
 // acera de cuadros, jardín y alcorques
 W.lienzo(MAPA(-476,386),53,38,movil?18:28,(g,cam,aro)=>{const px=(P,c)=>{cam(P);g.fillStyle=c;g.fill()};
  g.save();cam(OUT);g.clip();g.fillStyle='#cfc6b8';g.fillRect(0,0,53,38);
  g.save();g.rotate(-.181);const p=.4;for(let i=-30;i<150;i++)for(let j=-5;j<130;j++){const k=.93+.12*azar(i*7+j*13),r=(i+j)%2;g.fillStyle=r?`rgb(${190*k|0},${128*k|0},${112*k|0})`:`rgb(${206*k|0},${199*k|0},${186*k|0})`;g.fillRect(i*p,j*p,p-.014,p-.014)}g.restore();
  // delante del pilar y junto al jardín, losa clara
  px([[-443.2,377],[-447,376.4],[-447.8,361.6],[-458.5,364.6],[-466.8,361.1],[-440,351.6],[-431,348.5],[-430.8,356.6],[-435.6,358],[-445.2,360.6]],'#d6cbb6');for(let i=0;i<900;i++){const x=-476+azar(i)*53,y=350+azar(i+.4)*28;if(dentroDe([[-443.2,377],[-447,376.4],[-447.8,361.6],[-458.5,364.6],[-466.8,361.1],[-440,351.6],[-431,348.5],[-430.8,356.6],[-435.6,358],[-445.2,360.6]],x,y)){g.fillStyle=azar(i+.7)<.5?'rgba(120,104,80,.10)':'rgba(255,250,238,.16)';g.fillRect(x+476,386-y,.7,.5)}}
  px(JAR,'#6d8a3c');g.save();cam(JAR);g.clip();W.moteado(g,13,9,18,17,movil?500:1300,['rgba(60,92,30,.35)','rgba(150,170,84,.30)','rgba(92,120,50,.35)'],.04,.22);g.restore();cam(JAR);g.strokeStyle='#b9ae98';g.lineWidth=.16;g.stroke();
  // senda de tierra clara del jardín
  g.strokeStyle='#cbb894';g.lineWidth=1.5;g.lineCap='round';cam([[-447,374.6],[-451,373.8],[-455.4,371.4],[-456,367],[-452,363.4]],false);g.stroke();
  for(const [x,y]of ARBOLES){g.fillStyle='#8f7450';g.beginPath();g.ellipse(x+476,386-y,1.7,1.05,-.181,0,7);g.fill();W.moteado(g,x+474.6,385.3-y,2.8,1.4,26,['rgba(70,50,30,.3)','rgba(190,160,116,.35)'],.03,.12,x)}
  cam(OUT);g.strokeStyle='#a9a69e';g.lineWidth=.36;g.stroke();g.restore();
  g.globalCompositeOperation='destination-out';cam(HO);g.fill();g.globalCompositeOperation='source-over'},.06);
 // suelo de la plaza hundida: canto y losa parda, con una banda más oscura
 H.lienzo(MAPA(-446,380.5),18,23.5,movil?26:44,(g,cam)=>{g.save();cam(HO);g.clip();g.fillStyle='#8c8271';g.fillRect(0,0,18,24);g.rotate(.34);const e=.30;for(let j=-30;j<92;j++)for(let i=-6;i<92;i++){const s=i*13+j*37,k=.84+.24*azar(s),t=azar(s+.4),r=t<.6?[170,158,136]:t<.85?[150,140,122]:[184,172,150],b=i>8&&i<14&&j>10?.72:1;g.fillStyle=`rgb(${r.map(v=>v*k*b|0)})`;g.beginPath();g.roundRect(i*e+(j%2)*.15+.012,j*e*.72+.012,e-.024,e*.72-.024,.05);g.fill()}g.restore()},.05);
 // bordes: murete de mampostería con remate y baranda verde encima
 const lona=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t};
 const mam=new T.MeshLambertMaterial({side:T.DoubleSide,map:lona(512,256,g=>{g.fillStyle='#9a917d';g.fillRect(0,0,512,256);let y=0,k=0;while(y<250){const h=Math.min(256-y,28+azar(k)*26);let x=-14*azar(k+.5);while(x<512){const w=26+azar(++k)*52,m=.84+.26*azar(k+.3),t=azar(k+.6),r=t<.6?[196,186,164]:t<.85?[176,164,138]:[160,156,148];g.fillStyle=`rgb(${r.map(v=>v*m|0)})`;g.beginPath();g.roundRect(x+2,y+2,w-4,h-4,8+azar(k)*7);g.fill();g.fillStyle='rgba(0,0,0,.14)';g.fillRect(x+6,y+h-6,w-12,3);x+=w}y+=h;k++}})}),mp=[],mu=[];
 const pano=(a,b,y0a,y0b,y1a,y1b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),q=[[a,y0a,0],[b,y0b,l],[b,y1b,l],[a,y1a,0]];for(const i of[0,1,2,0,2,3]){const [p,y,u]=q[i];mp.push(p[0],y,-p[1]);mu.push(u/2.4,y/1.2)}};
 const baranda=(a,b,base,h=1,pas=.13)=>W.recorre([a,b],2.4,(x,y,ex,ey,l)=>{const n=Math.round(l*2/pas),A=Math.atan2(ey,ex),y0=base(x-ex*l,y-ey*l),y1=base(x+ex*l,y+ey*l);W.barra([x-ex*l,y-ey*l,y0+h],[x+ex*l,y+ey*l,y1+h],.026,VE);W.barra([x-ex*l,y-ey*l,y0+.12],[x+ex*l,y+ey*l,y1+.12],.018,VE);VR.push([x-ex*l,y-ey*l,y0-.1,h+.16,A,.06,.06,VE]);for(let i=1;i<n;i++){const t=i/n;VR.push([x+ex*l*(2*t-1),y+ey*l*(2*t-1),y0+(y1-y0)*t+.12,h-.12,A,.018,.018,VE])}});
 const cota=(x,y)=>altoB(x,-y);
 for(const [a,b]of[[NO,NE],[NE,SE]]){W.recorre([a,b],1.5,(x,y,ex,ey,l)=>{const p=[x-ex*l,y-ey*l],q=[x+ex*l,y+ey*l],y0=Math.max(cota(...p),F0),y1=Math.max(cota(...q),F0);const o=s=>[[p[0]+ey*s,p[1]-ex*s],[q[0]+ey*s,q[1]-ex*s]];for(const s of[0,.24]){const [A,B]=o(s);pano(A,B,F0-.4,F0-.4,y0+.16,y1+.16)}caja(trozo(x,y),x+ey*.12,y-ex*.12,(y0+y1)/2+.13,(y0+y1)/2+.2,ex,ey,l+.01,.17,PI)});baranda(a,b,(x,y)=>Math.max(cota(x,y),F0)+.18,.95);muroSeg(a,b)}
 // el pilar: vaso bajo de piedra, agua verdosa y el dado alto de la esquina
 const pz=(u,v,y0,y1,l,d,c)=>c0(...P(u,v),y0,y1,l,d,c,an,F0),G=.32,sil=(u0,u1,v0,v1,y0,y1,n,lar,col=PI)=>{for(let i=0;i<n;i++){const t=(i+.5)/n,k=.84+.28*azar(i*3.7+u0*5+v0*3+y0);lar?pz(u0+(u1-u0)*t,(v0+v1)/2,y0,y1,(u1-u0)/n/2-.006,(v1-v0)/2,col.map(c=>c*k)):pz((u0+u1)/2,v0+(v1-v0)*t,y0,y1,(u1-u0)/2,(v1-v0)/n/2-.006,col.map(c=>c*k))}};
 for(const s of[-1,1]){const v0=s>0?AN-G:-AN,u0=s>0?LA-G:-LA;sil(-LA,LA,v0,v0+G,-.4,.5,5,true);sil(-LA-.03,LA+.03,v0-.03,v0+G+.03,.5,.6,4,true,lin(.74,.70,.60));sil(u0,u0+G,-AN+G,AN-G,-.4,.5,3,false);sil(u0-.03,u0+G+.03,-AN+G,AN-G,.5,.6,2,false,lin(.74,.70,.60))}
 pz(LA-.32,AN+.02,-.3,.88,.36,.36,lin(.70,.65,.55));pz(LA-.32,AN+.02,.88,.96,.41,.41,lin(.76,.72,.63));
 {const g=new T.PlaneGeometry(2*(LA-G)+.04,2*(AN-G)+.04).rotateX(-Math.PI/2),t=lona(256,256,q=>{q.fillStyle='#646a52';q.fillRect(0,0,256,256);for(let i=0;i<420;i++){q.fillStyle=['rgba(120,130,96,.18)','rgba(44,58,34,.20)','rgba(196,206,170,.10)'][i%3];q.beginPath();q.ellipse(azar(i)*256,azar(i+.4)*256,4+azar(i+.7)*26,2+azar(i+.2)*9,azar(i)*3,0,7);q.fill()}}),m=new T.Mesh(g,new T.MeshPhongMaterial({map:t,color:0xc8ccba,specular:0x8fa0a8,shininess:70}));m.position.set(C[0],F0+.44,-C[1]);m.rotation.y=an;m.receiveShadow=true;escena.add(m)}
 cierra(CON);
 // entrada del jardín: pilares blancos con base y remate de ladrillo
 for(const [x,y,h]of[[-445.2,376.5,2.15],[-447.7,376,.75]]){const g=cota(x,y),k=(y0,y1,a,c)=>c0(x,y,y0,y1,a,a,c,.18,g);k(-.3,.42,.29,LD);k(.42,.5,.32,BL);k(.5,h,.23,BL);k(h,h+.09,.29,BL);k(h+.09,h+.26,.27,LD);k(h+.26,h+.33,.31,LD.map(c=>c*.8));if(h<1)W.tubo(x,y,g,.13,.2,h+.33,h+.62,BL,10);muroSeg([x-.25,y],[x+.25,y])}
 // vallita verde del jardín, bancos y papelera
 JAR.slice(0,4).forEach((a,i)=>{const b=JAR[i+1];baranda(a,b,cota,.72,.11);muroSeg(a,b)});
 const pie=(x,y)=>altoB(x,-y),B={trozo,caja,alto:altoB,muroSeg};for(const [x,y,a]of[[-463.4,372.4,1.34],[-463,368.6,1.8],[-450.6,375.9,Math.PI+.18],[-456.6,374.8,Math.PI+.18],[-449.6,362.9,-.24],[-446.2,369.4,-1.57]])banco(B,x,y,a);
 W.papelera(-472.2,368.4);W.papelera(-446.2,363.6);
 // parterre triangular de la punta, con el pedestal de piedra y su farol
 {const c=[PT.reduce((s,p)=>s+p[0]/3,0),PT.reduce((s,p)=>s+p[1]/3,0)],top=Math.max(...PT.map(p=>pie(...p)))+.42;PT.forEach((a,i)=>{const b=PT[(i+1)%3],l=Math.hypot(b[0]-a[0],b[1]-a[1]),ex=(b[0]-a[0])/l,ey=(b[1]-a[1])/l;for(const s of[0,.26]){const o=p=>[p[0]+(c[0]-p[0])*s/2.4,p[1]+(c[1]-p[1])*s/2.4];pano(o(a),o(b),pie(...a)-.3,pie(...b)-.3,top,top)}caja(trozo(...a),(a[0]+b[0])/2+(c[0]-(a[0]+b[0])/2)*.06,(a[1]+b[1])/2+(c[1]-(a[1]+b[1])/2)*.06,top,top+.07,ex,ey,l/2+.05,.2,lin(.72,.70,.66).map(v=>v*(.94+.05*i)));muroSeg(a,b)});
  const K=trozo(...c),q=PT.map(p=>[p[0]+(c[0]-p[0])*.1,top-.08,-(p[1]+(c[1]-p[1])*.1)]),n=(q[1][2]-q[0][2])*(q[2][0]-q[0][0])-(q[1][0]-q[0][0])*(q[2][2]-q[0][2]);K.t.tri(...(n<0?[q[0],q[2],q[1]]:q),TI,Z);
  const PG=lin(.60,.57,.50);for(let i=0;i<4;i++)caja(K,c[0],c[1],top-.1+i*.3,top+.2+i*.3,.96,.28,.36-.045*i,.36-.045*i,PG.map(v=>v*(.9+.16*azar(i*7))));caja(K,c[0],c[1],top+1.1,top+1.18,.96,.28,.27,.27,PG);
  const t1=top+1.18,f=(y0,y1,a,c0)=>caja(K,c[0],c[1],t1+y0,t1+y1,.96,.28,a,a,c0);f(0,1.9,.04,NG);f(1.9,1.95,.13,NG);f(1.95,2.3,.1,[.93,.88,.74]);f(2.3,2.36,.18,NG);f(2.36,2.46,.08,NG);
  // matas del parterre y los dos arbustos redondos
  const ic=new T.IcosahedronGeometry(1,2).attributes.position,mata=(x,y,h,r,k,c)=>{const q=i=>{const X=ic.getX(i),Y=ic.getY(i),Z=ic.getZ(i),j=.9+.16*azar(Math.round(X*50)+Math.round(Y*50)*3+Math.round(Z*50)*7+k);return[x+X*r*j,h+r*.8+Y*r*j*.9,-y+Z*r*j]};for(let i=0;i<ic.count;i+=3)K.t.tri(q(i),q(i+1),q(i+2),c.map(v=>v*(.62+.6*azar(i+k))),Z)};
  mata(c[0]+.9,c[1]+1.35,top-.2,.72,3,lin(.33,.45,.17));mata(c[0]+1.2,c[1]-1.25,top-.2,.78,8,lin(.33,.45,.17));for(let i=0;i<14;i++){const a=azar(i),b=azar(i+.5)*(1-a),x=PT[0][0]*a+PT[1][0]*b+PT[2][0]*(1-a-b),y=PT[0][1]*a+PT[1][1]*b+PT[2][1]*(1-a-b);mata(x+(c[0]-x)*.35,y+(c[1]-y)*.35,top-.12,.16+.12*azar(i+.2),i,i%3?lin(.36,.42,.20):lin(.46,.40,.24))}}
 // bolardos hacia la calle Consolación
 for(let i=0;i<8;i++){const x=-448+i*2.1,y=354.4-i*.75+.55;VR.push([x,y,pie(x,y)-.1,.95,.3,.09,.09,NG]);muroSeg([x-.05,y],[x+.05,y])}
 {const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(mp,3));G.setAttribute('uv',new T.Float32BufferAttribute(mu,2));G.computeVertexNormals();const m=new T.Mesh(G,mam);m.castShadow=m.receiveShadow=true;escena.add(m)}
 W.remata();
}
