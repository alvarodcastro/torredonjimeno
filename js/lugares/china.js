// Parque del China (nombre popular), entre Vicente Aleixandre y Gabriel Celaya: valla verde escalonada sobre murete,
// dos paseos con seto en medio, zona infantil, dos pistas bajas y mucho árbol.
// Planta y árboles según la ortofoto del IGN; medidas aproximadas. Metros desde el Ayuntamiento.
import * as T from 'three';
import {lin,azar,dentroDe,conifera,banco,varas} from '../base/piezas.js';
export const NOMBRE='Parque del China';
const NO=[559.7,261],NE=[647.3,254.5],SE=[645.8,223],SO=[558.4,229.4],VALLA=[NO,NE,SE,SO];
// solo dos puertas: por Gabriel Celaya (poniente) y por su paralela, Rafael Alberti (levante)
const PUERTAS=[null,[646.6,240.2],null,[559.05,245.3]],MP=1.45;
const fuera=(n,e,s,o)=>[[NO[0]-o,NO[1]+n],[NE[0]+e,NE[1]+n],[SE[0]+e,SE[1]-s],[SO[0]-o,SO[1]-s]];
export const CALZADA=fuera(3.2,2,3.2,2);
const ACERA=fuera(1.45,1.35,1.6,1.4);
export const anteVado=(x,y)=>PUERTAS.some(p=>p&&Math.hypot(p[0]-x,p[1]-y)<7);
export const enParque=(x,y)=>dentroDe(VALLA,x,y);
export const sinArbol=(x,y)=>dentroDe(ACERA,x,y);
export const sinSenda=calles=>{for(let i=calles.length-1;i>=0;i--){const p=calles[i].p;if(calles[i].cl===2&&p.every(q=>q[0]>553&&q[0]<653&&q[1]>232&&q[1]<250))calles.splice(i,1)}};
// suelo: paseos y explanada de losa; lo demás, tierra
const LOSA=[[[559.1,247.1],[565,246.3],[568.6,248.7],[589,248],[617.8,245.6],[635,243.8],[639.6,244.2],[646.8,246.5],[646,226.5],[641.6,233],[639.5,237.6],[617,238.6],[588.2,240.4],[568,241.4],[564.6,243.4],[559,243.7]],[[587.6,254.6],[589.4,254.5],[588.2,231.6],[586.4,231.7]],[[616.6,252.8],[618.6,252.6],[617.4,230],[615.5,230.1]]];
const MEDIA=[[[568.4,245.9],[571,246.4],[587.3,245.4],[587.1,242.9],[571,243.7],[568.4,244.3]],[[589.6,245.2],[616,243.5],[615.8,241.2],[589.4,242.8]],[[618.2,243.3],[638.6,241.9],[638.5,239.6],[618,241]]];
const J1=[[560.3,254.9],[563.6,254.2],[566.6,251.6],[568.2,248.9],[564.8,246.6],[559.6,247.3]],J2=[[559.2,243.5],[564.4,243.2],[567.5,241.1],[566.6,238.4],[563.6,236.2],[558.9,236.3]];
const P1=[[589.9,254],[616.4,252.2],[616,245.9],[589.5,247.8]],P2=[[588.6,239.9],[615.7,238.3],[615.3,230.6],[588.2,232.1]];
export const PALMAS=[[566.6,232.4,.72],[573,234.6,.85],[577.4,237,.8],[633,230.4,.85]];
export const PINOS=[[627.4,251.6,1],[631.4,255,1.1],[635.2,249.8,1.15],[639.6,249.6,.95],[637.4,254,1.1],[626.8,255.4,.85]];
export const ARBOLES=[[561.4,258.4,.85],[564.6,259.2,.8],[584.2,257.8,.7],[588.2,257.4,.75],[593,257,.7],[598,256.7,.62],[602.6,256.4,.75],[606.6,256.1,.72],[612,255.6,.75],[617.6,255.1,.6],[622,254.9,.7],[642.4,253,.75],[646,253.2,.5],[583.4,229.8,.75],[587,230,.6],[592.2,229.2,.7],[598,228.8,.75],[604,228.4,.7],[610,227.9,.62],[615.4,227.9,.95],[621,227.2,.9],[625.4,227,.8],[637,226.2,.85],[642.8,225.6,.8],[639,232.4,.6],[582.4,240,.7]];
export const REDONDOS=[[573,245.1],[576,244.9],[582,244.5],[585,244.4],[601.4,243.2],[609,242.8],[611.6,242.6],[635.2,241],[637.6,240.9],[571.8,241],[618.8,236.4],[634,234.6]];
export const FAROLAS=[[569,247.2],[585.8,249.2],[586.6,240.9],[603,245.2],[619.4,246.2],[619.4,237.8],[640.6,244.8],[641.6,235.4],[558.8+2.2,248.4]];
export const MATAS=[];
{const z=(n,x0,x1,y0,y1,s,c)=>{for(let i=0;i<n;i++)MATAS.push([x0+(x1-x0)*azar(i+x0),y0+(y1-y0)*azar(i*1.7+y0),s*(.8+.45*azar(i+x1)),typeof c==='number'?c:c[Math.floor(azar(i*2.3+x0)*c.length)]])};
 z(9,560.2,563.4,230.6,235.2,1.15,1);z(8,560.8,567,255.6,257.6,.85,[0,1,3]);z(9,639,645.6,250.4,253,1.5,3);z(12,580,587,249.6,256,.7,[0,1,3]);z(14,619.6,627,246.6,253,.6,[0,1]);
 z(14,569,586,229.6,233,.75,[0,1,0]);z(10,619,633,229,236,.7,[0,3,1]);z(12,590,614,254.8,256,.5,[0,1]);z(8,579.6,586,234,238.6,.55,[0,2]);z(5,630,637,245,247,.6,[0,1]);
 for(let i=0;i<20;i++)MATAS.push([590.4+i*1.27,243.9-i*.09,.42,i%3?1:0]);for(let i=0;i<9;i++)MATAS.push([619.4+i*1.6,242.2-i*.11,.42,i%3?0:1])}
export function levanta({escena,trozo,caja,V,alto,muroSeg,detalle,movil}){
 const PO=lin(.68,.65,.58),BL=lin(.92,.91,.87),VE=lin(.09,.33,.24),VB=lin(.17,.46,.36),SE=[lin(.25,.36,.13),lin(.31,.41,.15),lin(.36,.40,.16)],NG=lin(.09,.09,.1),RJ=lin(.82,.16,.14),AZ=lin(.10,.27,.72),AM=lin(.95,.74,.12),NA=lin(.90,.42,.12),MA=lin(.62,.45,.28);
 const tramo=(a,b,paso,f)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/paso)),ex=(b[0]-a[0])/L,ey=(b[1]-a[1])/L;for(let i=0;i<n;i++){const u=L*(i+.5)/n;f(a[0]+ex*u,a[1]+ey*u,ex,ey,L/n/2,i,u)}};
 {const x0=555,y1=265,M=96,H=46,px=movil?15:22,c=document.createElement('canvas');c.width=M*px;c.height=H*px;const g=c.getContext('2d');g.scale(px,px);const cam=P=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]-x0,y1-p[1]));g.closePath()},A0=Math.atan2(6.5,87.6);
  // acera de cuadros claros y rojizos, con el rebaje rojo ante la puerta de poniente
  g.save();cam(ACERA);g.clip();g.fillStyle='#b9aa9c';g.fillRect(0,0,M,H);g.save();g.translate(NO[0]-x0,y1-NO[1]);g.rotate(A0);for(let i=-8;i<230;i++)for(let j=-8;j<92;j++){const X=i*.4,Y=j*.4;if(X>3&&X<84&&Y>2&&Y<30)continue;const r=(i+j)&1&&azar(i*3+j*5)>.25,k=.93+.1*azar(i*7+j*3);g.fillStyle=r?`rgb(${206*k|0},${176*k|0},${162*k|0})`:`rgb(${219*k|0},${213*k|0},${200*k|0})`;g.fillRect(X,Y,.385,.385)}g.restore();g.fillStyle='#b0604f';cam([[556.9,247.4],[559.4,247.2],[559.2,243.4],[556.8,243.6]]);g.fill();g.restore();
  g.save();cam(VALLA);g.clip();g.fillStyle='#ab8e68';g.fillRect(0,0,M,H);for(let i=0;i<5200;i++){const t=azar(i);g.fillStyle=t<.35?'rgba(104,112,60,.2)':t<.7?'rgba(196,168,124,.24)':'rgba(112,82,52,.2)';g.beginPath();g.arc(azar(i+.3)*M,azar(i+.6)*H,.15+azar(i+.9)*.6,0,7);g.fill()}
  for(const P of LOSA){g.save();cam(P);g.clip();g.fillStyle='#a39a8b';g.fillRect(0,0,M,H);g.translate(0,y1-NO[1]);g.rotate(A0);for(let i=-8;i<250;i++)for(let j=-10;j<100;j++){const k=.94+.09*azar(i*5+j*11);g.fillStyle=`rgb(${197*k|0},${188*k|0},${172*k|0})`;g.fillRect(i*.4,j*.4,.385,.385)}g.restore()}
  for(const P of MEDIA){cam(P);g.fillStyle='#9a7d58';g.fill()}
  for(const P of[J1,J2]){g.save();cam(P);g.clip();g.fillStyle='#6d5f60';g.fillRect(0,0,M,H);for(let i=0;i<40;i++)for(let j=0;j<50;j++){const k=.9+.2*azar(i+j*41);g.fillStyle=`rgb(${128*k|0},${108*k|0},${106*k|0})`;g.fillRect(3+i*.5,8+j*.5,.485,.485)}g.restore()}
  cam(P1);g.fillStyle='#c3b195';g.fill();cam(P2);g.fillStyle='#bcbab2';g.fill();for(const P of[P1,P2]){g.save();cam(P);g.clip();for(let i=0;i<700;i++){g.fillStyle=azar(i)<.5?'rgba(255,255,255,.07)':'rgba(70,60,50,.06)';g.beginPath();g.arc(P[0][0]-x0+azar(i+.2)*28,y1-P[0][1]-2+azar(i+.7)*12,.2+azar(i+.4)*.8,0,7);g.fill()}g.restore()}
  g.restore();
  const nx=48,ny=23,p=[],t=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=x0+M*i/nx,y=y1-H*j/ny;p.push(x,alto(x,-y)+.06,-y);t.push(i/nx,1-j/ny);if(i<nx&&j<ny){const a=j*(nx+1)+i;ix.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(t,2));G.setIndex(ix);G.computeVertexNormals();const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;const m=new T.Mesh(G,new T.MeshLambertMaterial({map:tx,alphaTest:.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.receiveShadow=true;escena.add(m)}
 // bordillos: acera, salvo ante la puerta de poniente, y medianas
 ACERA.forEach((a,i)=>tramo(a,ACERA[(i+1)%4],.8,(x,y,ex,ey,l)=>{const g=alto(x,-y),h=i===3&&Math.abs(y-245.4)<2.2?.075:.12;caja(trozo(x,y),x,y,g-.2,g+h,ex,ey,l+.02,.08,PO)}));
 // valla escalonada: cada paño a nivel sobre su murete
 {const L=[],pano=(a,b)=>{tramo(a,b,5.6,(x,y,ex,ey,l)=>{let mx=-1e9;for(const t of[-1,0,1])mx=Math.max(mx,alto(x+ex*l*t,-(y+ey*l*t)));const h=mx+.24,K=trozo(x,y);caja(K,x,y,mx-1.6,h,ex,ey,l+.02,.11,PO);caja(K,x,y,h,h+.05,ex,ey,l+.01,.13,VB);const n=Math.round(l*2/.155),an=Math.atan2(ey,ex);for(let i=0;i<n;i++){const u=-l+(i+.5)*2*l/n,k=.9+.2*azar(i+x);L.push([x+ex*u,y+ey*u,h,1.62,an+.5,.085,.035,VE.map(v=>v*k)])}for(const z of[.2,1.35])L.push([x-ey*.045,y+ex*.045,h+z,.04,an,l*2,.025,VE])});muroSeg(a,b)};
  VALLA.forEach((a,i)=>{const b=VALLA[(i+1)%4],l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[e[1],-e[0]],Q=PUERTAS[i];if(!Q){pano(a,b);return}
   const u=(Q[0]-a[0])*e[0]+(Q[1]-a[1])*e[1],P=(s,d=0)=>[a[0]+e[0]*s+n[0]*d,a[1]+e[1]*s+n[1]*d];pano(a,P(u-MP));pano(P(u+MP),b);
   for(const s of[-1,1]){const p=P(u+s*MP),g=alto(p[0],-p[1]);caja(trozo(...p),p[0],p[1],g-.4,g+2.05,e[0],e[1],.06,.06,VE);const c=P(u+s*(MP+.02),.1),d=P(u+s*(MP+.2),1.42);tramo(c,d,.15,(x,y,ex,ey)=>L.push([x,y,alto(x,-y)+.09,1.72,Math.atan2(ey,ex)+.5,.075,.03,VE]));tramo(c,d,2,(x,y,ex,ey,q)=>{const g=alto(x,-y);for(const z of[.2,1.5])L.push([x,y,g+z,.045,Math.atan2(ey,ex),q*2,.03,VE])});muroSeg(c,d)}});
  // setos recortados a los lados de las medianas y en torno a los juegos
  const seto=(a,b,h=.6)=>tramo(a,b,1.1,(x,y,ex,ey,l,i)=>{const g=alto(x,-y),k=.85+.3*azar(x+y);L.push([x,y,g-.1,h+.1+.07*azar(x),Math.atan2(ey,ex),l*2+.05,.5,SE[i%3].map(v=>v*k)])});
  for(const P of MEDIA)P.forEach((a,i)=>{const b=P[(i+1)%P.length],m=[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length],w=p=>[p[0]+(m[0]-p[0])*.02,p[1]+(m[1]-p[1])*.25];seto(w(a),w(b),.5)});
  for(const P of[J1,J2]){const n=P.length,k=P===J1?[0,1,2]:[1,2,3];for(const i of k){const a=P[i],b=P[(i+1)%n];seto(a,b,.62);muroSeg(a,b)}}
  varas({escena,detalle,movil},L)}
 // troncos tumbados que sujetan la tierra junto a los juegos
 for(const [a,b]of[[[562,256],[565.6,254.6]],[[566,254.2],[568.6,251.6]],[[568.8,251.2],[570.6,249.4]]])tramo(a,b,4,(x,y,ex,ey,l)=>{const g=alto(x,-y);caja(trozo(x,y),x,y,g-.05,g+.17,ex,ey,l,.09,MA)});
 // muretes blancos bajos de las dos pistas, abiertos hacia el paseo
 for(const [P,ab]of[[P1,2],[P2,0]])P.forEach((a,i)=>{const b=P[(i+1)%4],W=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];for(const [p,q]of i===ab?[[0,.44],[.56,1]]:[[0,1]]){const A=W(p),B=W(q);tramo(A,B,2.6,(x,y,ex,ey,l)=>{const g=Math.max(alto(x-ex*l,-(y-ey*l)),alto(x+ex*l,-(y+ey*l)));caja(trozo(x,y),x,y,g-.7,g+.48,ex,ey,l+.01,.13,BL);caja(trozo(x,y),x,y,g+.48,g+.53,ex,ey,l+.01,.17,PO)});muroSeg(A,B)}});
 // juegos: tobogán azul y rojo, y balancín
 {const g=alto(564.3,-250.4),K=trozo(564.3,250.4),a=-.75,ex=Math.cos(a),ey=Math.sin(a),k=(u,v,y0,y1,l,w,c)=>caja(K,564.3+ex*u-ey*v,250.4+ey*u+ex*v,g+y0,g+y1,ex,ey,l,w,c),Z=[0,0,0],Q=(u,v,h)=>V([564.3+ex*u-ey*v,250.4+ey*u+ex*v],g+h),dos=(L,c)=>{for(const q of[L,[...L].reverse()]){K.t.tri(q[0],q[1],q[2],c,Z);K.t.tri(q[0],q[2],q[3],c,Z)}};
  for(const s of[-.42,.42]){k(-.35,s,0,1.75,.38,.05,AZ);k(-.35,s,1.75,2.05,.2,.05,AZ)}k(-.35,0,1.05,1.13,.4,.42,AZ);for(let i=0;i<4;i++)k(-.95+.12*i,0,i*.27+.05,i*.27+.12,.08,.36,RJ);
  for(const [u0,h0,u1,h1]of[[.03,1.13,.7,.85],[.7,.85,1.5,.38],[1.5,.38,2,.26]]){dos([Q(u0,-.26,h0),Q(u0,.26,h0),Q(u1,.26,h1),Q(u1,-.26,h1)],AZ);for(const s of[-.27,.27])dos([Q(u0,s,h0-.05),Q(u1,s,h1-.05),Q(u1,s,h1+.17),Q(u0,s,h0+.17)],AZ)}k(2.15,0,0,.3,.2,.34,RJ);k(.62,-.3,.75,1.02,.12,.03,AM);muroSeg([563.7,250.9],[565.9,248.9]);
  const h=alto(562.8,-240),K2=trozo(562.8,240),b=(u,v,y0,y1,l,w,c)=>caja(K2,562.8+.96*u+.28*v,240-.28*u+.96*v,h+y0,h+y1,.96,-.28,l,w,c);b(0,0,0,.55,.1,.16,NA);b(0,0,.55,.65,1.6,.07,RJ);for(const s of[-1,1]){b(s*1.45,0,.65,.7,.2,.15,AM);b(s*1.12,0,.65,1,.03,.03,NG);b(s*1.12,0,.97,1.01,.03,.2,NA);b(s*1.45,0,0,.16,.1,.1,NG)}muroSeg([561.3,240.4],[564.3,239.6])}
 // dos coníferas grandes, gris verdoso
 conifera({escena,trozo,caja,alto},[[571.6,256.4,11,3.3],[570,255.4,7.6,2.2],[573,257.8,8,2.2],[576.8,253.6,12,3.5],[578.4,254.8,8.6,2.4],[575.4,252.4,7.4,2.1]],[.37,.45,.36]);muroSeg([571,256.4],[572.2,256.4]);muroSeg([576.2,253.6],[577.4,253.6]);
 for(const [x,y,a]of[[575,249.2,Math.PI-.07],[594,247,Math.PI-.07+0],[622,246,Math.PI-.07],[575.5,240.4,-.07],[624,237.4,-.07],[644.8,250.2,Math.PI-.07],[643.9,231,1.5]])if(!(x===594))banco({trozo,caja,alto,muroSeg},x,y,a)
}
