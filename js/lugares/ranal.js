// Parque del Ranal: valla ondulada de listones, explanada de losas, parterres de tierra, arbolado y edificio blanco.
// Planta y árboles según la ortofoto del IGN y el Catastro; medidas aproximadas. Metros desde el Ayuntamiento.
import * as T from 'three';
import {lin,azar,dentroDe,conifera,banco,varas} from '../base/piezas.js';
export const NOMBRE='Parque del Ranal';
const NO=[651,168.3],NE=[779.9,160.1],SE=[778.2,123.3],SO=[650.1,131.8],VALLA=[NO,NE,SE,SO];
// una puerta en cada lado, donde los paseos llegan a la valla
const PUERTAS=[[716.5,164.1],[779.1,143.5],[702.4,128.3],[650.5,148.2]],MP=1.7;
const fuera=(n,e,s,o)=>[[NO[0]-o,NO[1]+n],[NE[0]+e,NE[1]+n],[SE[0]+e,SE[1]-s],[SO[0]-o,SO[1]-s]];
export const CALZADA=fuera(1.9,2.2,4.8,3.6);
const ACERA=fuera(1.55,1.5,1.65,1.6);
export const anteVado=(x,y)=>PUERTAS.some(p=>Math.hypot(p[0]-x,p[1]-y)<7);
export const enParque=(x,y)=>dentroDe(VALLA,x,y);
export const sinArbol=(x,y)=>dentroDe(ACERA,x,y);
export const sinSenda=calles=>{for(let i=calles.length-1;i>=0;i--){const p=calles[i].p;if(calles[i].cl===2&&p.every(q=>q[0]>640&&q[0]<788&&q[1]>136&&q[1]<154))calles.splice(i,1)}};
export const esEdificio=b=>Math.hypot(b.R[0][0][0]-704.9,b.R[0][0][1]-145.7)<.2;
const BE=[[[651.3,168.2],[651.6,163.6],[660.5,158],[663,153],[680,150.9],[687,151],[691.5,152.8],[692.6,156.4],[699.5,160],[701,165]],
 [[730.7,163.1],[730.7,157.5],[735,156.4],[740,152.5],[743,147],[766.5,145],[770.5,150],[775,152.5],[779.5,154.5],[779.7,160]],
 [[650.3,131.9],[650.6,139.4],[655.5,140],[660,142.6],[662.4,146.7],[675,146],[689.6,145.4],[690.4,141],[693.8,139],[699,132.5],[699.2,128.7]],
 [[728.5,126.7],[729,130.5],[734.5,132.5],[739,135.5],[742.5,140.7],[769.2,139],[769.6,137],[772.5,133],[778.3,127],[778.1,123.4]]];
const VERDE=[[705.8,136.6],[722.4,135.4],[721.8,128],[705.3,129]],AZUL=[[727,141.7],[737,141],[736.5,134],[726.6,134.4]];
export const PALMAS=[[768.6,155.3,.8],[770.6,156.4,.74]];
const REDONDOS=[[663.3,145.8],[665.8,145.8],[669.4,145.5],[672.5,145.4],[676.5,144.6],[683.3,144.7],[685.6,144.1],[688.4,144.1],[664,154.5],[667,155],[672,154.3],[674.8,154.3],[677.5,154],[681,153.3],[683.5,153.5],[686.6,153.2],[689.8,153.6],[665.3,159.5],[662,160.2],[741.5,154],[744.5,154],[747.8,151.5],[750,148.3],[752.7,148.2],[755.5,148],[758.2,148],[766,147.6],[768.6,147.9],[743.7,139.6],[746.5,139.6],[749.3,139.5],[752,139.4],[754.5,139.3],[757.2,139.1],[761.3,138.8],[763.8,138.6],[766,138],[768.2,137.8]];
const PIMIENTOS=[[652.8,135.2,1],[655.5,133.9,.9],[657.7,140.9,.9],[660.4,136,1.05],[667.2,134.3,1.1],[738,132.4,.75],[741.6,133.9,.7],[762.9,134.6,.9]];
export const ARBOLES=[[678,133.8,1.05],[683,135.2,1.1],[687.6,133.6,1.05],[692,135.8,.95],[697.6,132.3,.45],[763.5,150.2,.75],[764,127.6,1],[768.6,127,1.05],[774.6,127.2,.8],[743.5,130.2,.8],[748.6,128.9,.7],[731,129.2,.55],[735.8,130,.5]];
export const PINOS=[[738.8,160.2,.85],[743.6,161.6,1.05],[750.6,160.6,1.2],[753.6,156.9,.9]];
export const FAROLAS=[[703,153.9],[728.7,152.6],[702.2,138.6],[656.4,154.4],[659,144.6],[675,149.8],[691.2,147],[730.2,144.4],[744.6,142],[757,143.9],[771.6,147.4],[771.4,138]];
const MATAS=[]; // x, y, tamaño, color: 0 verde, 1 granate, 2 amarilla, 3 verde con flor blanca, 4 malva
{const z=(n,x0,x1,y0,y1,s,c)=>{for(let i=0;i<n;i++)MATAS.push([x0+(x1-x0)*azar(i+x0),y0+(y1-y0)*azar(i*1.7+y0),s*(.8+.45*azar(i+x1)),typeof c==='number'?c:c[Math.floor(azar(i*2.3+x0)*c.length)]])};
 z(20,652.6,661.5,164,167,1,[0,1,1]);z(12,664,681,161,166.3,.75,[3,0,1]);z(9,666,688,152.6,153.4,.55,[1,1,0]);z(8,681.5,688,155,160,.6,[0,1]);
 z(14,664,688,140.4,143.4,.7,[1,1,0,2]);z(8,652.6,696,137.4,139,.8,[0,1]);z(4,694.6,698.2,129.8,133,.7,2);
 z(12,745,765,150.5,154,.85,[0,1]);z(9,747,765,146.6,147.4,.55,1);z(8,756,767,156,160,.8,[0,3]);z(5,731.8,736,158,162,.8,[1,0]);
 z(15,730.5,752,126.4,130.4,.9,[0,1,0]);z(9,762,772,131,134.5,.75,[0,2]);MATAS.push([747,135,.9,2],[747.2,132.6,.8,2],[745.2,134,.75,2],[766.4,154.2,.9,2],[773.2,155.4,.8,2]);
 for(let j=0;j<4;j++)for(let i=0;i<9;i++)MATAS.push([750.8+i*1.02,133.4+j*1.12,.55,1]); // cuadro de arbustos granates en hileras
 for(let i=0;i<22;i++){const a=i*2.4,r=.6+.75*azar(i);MATAS.push([777.2+Math.cos(a)*r,157.9+Math.sin(a)*r,.2+.08*azar(i+3),i%2?2:4])}}
export function levanta({escena,trozo,caja,V,alto,muroSeg,detalle,movil}){
 const BL=lin(.93,.90,.84),PO=lin(.66,.64,.57),VE=lin(.30,.52,.20),MA=lin(.50,.38,.24),NG=lin(.09,.09,.10),GR=lin(.23,.25,.29),V2=lin(.08,.34,.20),Z=[0,0,0];
 const tramo=(a,b,paso,f)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/paso)),ex=(b[0]-a[0])/L,ey=(b[1]-a[1])/L;for(let i=0;i<n;i++){const u=L*(i+.5)/n;f(a[0]+ex*u,a[1]+ey*u,ex,ey,L/n/2,i,u)}};
 // suelo pintado: acera de cuadros, losas y parterres
 {const x0=646.5,y1=171,M=136,H=51,px=movil?14:20,c=document.createElement('canvas');c.width=M*px;c.height=H*px;const g=c.getContext('2d');g.scale(px,px);const cam=P=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]-x0,y1-p[1]));g.closePath()},A0=Math.atan2(8.2,128.9);
  g.save();cam(ACERA);g.clip();g.fillStyle='#b9aa9c';g.fillRect(0,0,M,H);g.translate(0,y1-NO[1]);g.rotate(A0);
  for(let i=-6;i<360;i++)for(let j=-20;j<120;j++){const X=i*.4,Y=j*.4;if(X>7&&X<127&&Y>2.2&&Y<34)continue;const r=(i+j)&1,k=.93+.1*azar(i*7+j*3);g.fillStyle=r?`rgb(${188*k|0},${142*k|0},${128*k|0})`:`rgb(${217*k|0},${209*k|0},${196*k|0})`;g.fillRect(X,Y,.385,.385)}g.restore();
  g.save();cam(VALLA);g.clip();g.fillStyle='#b8ab92';g.fillRect(0,0,M,H);g.translate(0,y1-NO[1]);g.rotate(A0);
  for(let i=-10;i<230;i++)for(let j=-20;j<80;j++){const k=.95+.07*azar(i*5+j*11);g.fillStyle=`rgb(${221*k|0},${211*k|0},${189*k|0})`;g.fillRect(i*.6,j*.6,.58,.58)}
  g.fillStyle='rgba(120,168,186,.2)';for(const [u,v,a,b]of[[57,4.2,20,8.6],[60.5,6.6,13,3.8]])for(let i=0;i<a/.6;i++)for(let j=0;j<b/.6;j++)if((i<1||j<1||i>=a/.6-1||j>=b/.6-1)&&(i+j)%3)g.fillRect((Math.round(u/.6)+i)*.6,(Math.round(v/.6)+j)*.6,.58,.58);
  for(const [u,v]of[[7,17],[42,18],[85,19],[121,17]])for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(Math.abs(Math.hypot(i-3.5,j-3.5)-3)<.6)g.fillRect((Math.round(u/.6)+i)*.6,(Math.round(v/.6)+j)*.6,.58,.58);g.restore();
  g.save();cam([[703.3,146],[725.6,144.6],[725.2,138],[703,139.3]]);g.clip();g.fillStyle='#c9a68c';g.fillRect(0,0,M,H);g.fillStyle='rgba(120,80,60,.25)';for(let i=0;i<80;i++)g.fillRect(56+i*.3,20,.02,14);g.restore();
  BE.forEach((L,q)=>{g.save();cam(L);g.clip();g.fillStyle='#a98a63';g.fillRect(0,0,M,H);for(let i=0;i<2600;i++){const t=azar(i+q*7);g.fillStyle=t<.35?'rgba(112,128,62,.22)':t<.7?'rgba(196,166,122,.25)':'rgba(120,88,56,.22)';g.beginPath();g.arc(azar(i+.3+q)*M,azar(i+.6+q)*H,.15+azar(i+.9)*.6,0,7);g.fill()}g.restore()});
  for(const [P,c1]of[[VERDE,'#3f7a5c'],[AZUL,'#4c6478']]){cam(P);g.fillStyle=c1;g.fill();g.save();cam(P);g.clip();for(let i=0;i<900;i++){g.fillStyle=azar(i)<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.06)';const x=P[0][0]-x0+azar(i+.2)*18,y=y1-P[0][1]+azar(i+.7)*10;g.fillRect(x-1,y,.12,.12)}g.restore()}
  const nx=68,ny=26,p=[],t=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=x0+M*i/nx,y=y1-H*j/ny;p.push(x,alto(x,-y)+.06,-y);t.push(i/nx,1-j/ny);if(i<nx&&j<ny){const a=j*(nx+1)+i;ix.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(t,2));G.setIndex(ix);G.computeVertexNormals();const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;const m=new T.Mesh(G,new T.MeshLambertMaterial({map:tx,alphaTest:.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.receiveShadow=true;escena.add(m)}
 // bordillos de la acera y de los parterres
 ACERA.forEach((a,i)=>tramo(a,ACERA[(i+1)%4],1,(x,y,ex,ey,l)=>{const g=alto(x,-y);caja(trozo(x,y),x,y,g-.2,g+.11,ex,ey,l+.02,.08,PO)}));
 for(const L of BE)L.forEach((a,i)=>{const b=L[(i+1)%L.length],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(!dentroDe(VALLA.map(([x,y])=>[x+(715-x)*.012,y+(146-y)*.03]),...m))return;tramo(a,b,1.6,(x,y,ex,ey,l)=>{const g=alto(x,-y);caja(trozo(x,y),x,y,g-.2,g+.15,ex,ey,l+.02,.06,PO)})});
 // valla: listones verdes y marrones de altura ondulada; una sola pieza repetida
 {const L=[],pon=(x,y,g,h,ex,ey,a,d,col)=>L.push([x,y,g,h,Math.atan2(ey,ex),a,d,col]);let nn=0,av=0;
  const listones=(a,b,cimiento=true)=>{tramo(a,b,.17,(x,y,ex,ey,l,i,u)=>{nn++;if(azar(nn)<.1)return;const s=av+u,h=1.62+.2*Math.sin(s*.62)+.09*Math.sin(s*.27+1),g=alto(x,-y),d=(azar(nn+.5)-.5)*.05,k=.86+.26*azar(nn+.2),c=(azar(Math.floor(nn/2.3))+azar(nn+.7)*.5<.75?VE:MA).map(v=>v*k);pon(x+ex*d,y+ey*d,g+(cimiento?.1:.08),h,ex,ey,.056,.05,c)});
   tramo(a,b,2.4,(x,y,ex,ey,l)=>{const A=alto(x-ex*l,-(y-ey*l)),B=alto(x+ex*l,-(y+ey*l)),g=(A+B)/2;for(const z of[.5,1.32])pon(x-ey*.04,y+ex*.04,g+z,.045,ex,ey,l*2+.04,.03,z<1?MA:VE);if(cimiento)caja(trozo(x,y),x,y,g-.4,g+.17,ex,ey,l+.02,.13,PO)});av+=Math.hypot(b[0]-a[0],b[1]-a[1]);muroSeg(a,b)};
  VALLA.forEach((a,i)=>{const b=VALLA[(i+1)%4],l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[e[1],-e[0]],Q=PUERTAS[i],u=(Q[0]-a[0])*e[0]+(Q[1]-a[1])*e[1],P=(s,d=0)=>[a[0]+e[0]*s+n[0]*d,a[1]+e[1]*s+n[1]*d];
   listones(a,P(u-MP));listones(P(u+MP),b);
   // postes y dos hojas abiertas hacia dentro
   for(const s of[-1,1]){const p=P(u+s*MP),g=alto(p[0],-p[1]);caja(trozo(...p),p[0],p[1],g-.3,g+2.05,e[0],e[1],.07,.07,V2);caja(trozo(...p),p[0],p[1],g+2.05,g+2.1,e[0],e[1],.09,.09,V2);const c=P(u+s*(MP+.06),.12),d=P(u+s*(MP+.3),1.65);listones(c,d,false)}});
  varas({escena,detalle,movil},L)}
 // edificio blanco de cubierta plana, con persianas metálicas grises
 {const O=[705.3,152],e=[.9978,-.0668],n=[-e[1]*-1,-e[0]],P=(u,v)=>[O[0]+e[0]*u+n[0]*v,O[1]+e[1]*u+n[1]*v],K=trozo(715,147),g0=Math.max(...[[0,0],[20.9,0],[20.9,6.2],[0,6.2]].map(p=>{const q=P(...p);return alto(q[0],-q[1])})),b=(u0,u1,v0,v1,y0,y1,c)=>{const p=P((u0+u1)/2,(v0+v1)/2);caja(K,p[0],p[1],g0+y0,g0+y1,e[0],e[1],(u1-u0)/2,(v1-v0)/2,c)};
  b(0,20.9,0,6.2,-1,2.7,BL);b(6.8,15.2,6.1,8.5,-1,2.7,BL);b(0,20.9,0,6.2,-.6,.12,PO);
  const T1=lin(.95,.93,.88),CU=lin(.56,.55,.53);b(-.35,21.25,-.35,6.45,2.62,3.42,T1);b(6.5,15.5,6.4,8.8,2.62,3.42,T1);b(-.1,21,-.1,6.2,3.42,3.44,CU);b(6.75,15.25,6.1,8.55,3.42,3.44,CU);
  const per=(u0,u1)=>{b(u0,u1,-.05,.02,.1,2.42,GR);for(let y=.2;y<2.4;y+=.11)b(u0+.04,u1-.04,-.075,-.04,y,y+.055,GR.map(v=>v*1.35));for(let u=u0;u<=u1+.01;u+=(u1-u0)/2)b(u-.04,u+.04,-.1,0,.05,2.45,GR.map(v=>v*.7))};
  per(.35,5.6);b(5.6,8.4,-.12,-.04,2.38,2.46,GR);b(9.2,9.5,-.03,.02,.7,2.2,GR);b(14.4,15.7,-.03,.02,1.55,2.15,GR);b(14.5,15.6,-.045,-.02,1.62,2.08,lin(.45,.52,.56));b(16.6,17.5,-.04,.02,.1,2.15,GR);
  // persiana del lado de poniente
  b(-.05,.02,.5,5.4,.1,2.42,GR);for(let y=.2;y<2.4;y+=.11)b(-.075,-.04,.55,5.35,y,y+.055,GR.map(v=>v*1.35));for(const v of[.5,2.95,5.4])b(-.1,0,v-.04,v+.04,.05,2.45,GR.map(v=>v*.7));
  for(const [p,q]of[[[0,0],[20.9,0]],[[20.9,0],[20.9,6.2]],[[20.9,6.2],[15.2,6.2]],[[15.2,6.2],[15.2,8.5]],[[15.2,8.5],[6.8,8.5]],[[6.8,8.5],[6.8,6.2]],[[6.8,6.2],[0,6.2]],[[0,6.2],[0,0]]])muroSeg(P(...p),P(...q));
  // muretes blancos bajos de la terraza de atrás
  for(const [p,q]of[[[704,140.7],[724.6,139.4]],[[703.2,139],[703.4,144.6]]]){tramo(p,q,2.4,(x,y,ex,ey,l)=>{const g=alto(x,-y);caja(trozo(x,y),x,y,g-.4,g+.62,ex,ey,l+.01,.14,BL);caja(trozo(x,y),x,y,g+.62,g+.67,ex,ey,l+.01,.17,T1)});muroSeg(p,q)}}
 // conífera grande azulada
 conifera({escena,trozo,caja,alto},[[688.6,163.2,11.6,3.9],[686.7,162,8.6,2.9],[690.6,162.2,9.2,2.9],[689.4,165,8.4,2.6],[687,164.8,7.8,2.5]],[.37,.47,.45]);muroSeg([687.8,163.2],[689.4,163.2]);
 // bancos de forja junto a los parterres
 for(const [x,y,a]of[[668,150.7,Math.PI-.06],[682,149.7,Math.PI-.06],[668.5,147.4,-.06],[681,146.8,-.06],[694.8,156,2.05],[737.2,152.6,2.4],[748.5,145.5,Math.PI-.06],[762,144.5,Math.PI-.06],[750,141.5,-.06],[763.5,140.6,-.06],[773.8,150.4,2.6]])banco({trozo,caja,alto,muroSeg},x,y,a);
 // dos zonas de juego de suelo blando con valla baja de colores
 {const RJ=lin(.80,.20,.15),AM=lin(.95,.74,.12),AZ=lin(.16,.40,.70),NA=lin(.90,.46,.14),ME=lin(.62,.64,.66),s0=(x,y)=>alto(x,-y);
  for(const [P,C1,C2]of[[VERDE,V2,AM],[AZUL,AZ,NA]])P.forEach((a,i)=>{const b=P[(i+1)%4],L=Math.hypot(b[0]-a[0],b[1]-a[1]),W=(t)=>[a[0]+(b[0]-a[0])*t/L,a[1]+(b[1]-a[1])*t/L],m=i===0?[[0,L/2-.8],[L/2+.8,L]]:[[0,L]];for(const [p,q]of m){const A=W(p),B=W(q);tramo(A,B,1.6,(x,y,ex,ey,l)=>{const g=s0(x,y),K=trozo(x,y);for(const z of[.18,.82])caja(K,x,y,g+z,g+z+.05,ex,ey,l+.02,.022,C1);caja(K,x-ex*l,y-ey*l,g-.1,g+1,ex,ey,.045,.045,C2);for(let k=0;k<5;k++)caja(K,x+ex*l*(-.7+k*.35),y+ey*l*(-.7+k*.35),g+.2,g+.84,ex,ey,.02,.014,C1)});muroSeg(A,B)}});
  const c=(x,y,y0,y1,a,d,col,an=-.066)=>{const g=s0(x,y);caja(trozo(x,y),x,y,g+y0,g+y1,Math.cos(an),Math.sin(an),a,d,col)};
  // torre con tobogán, columpios, y muelles
  const dos=(L,col)=>{const K=trozo(L[0][0],-L[0][2]);for(const q of[L,[...L].reverse()]){K.t.tri(q[0],q[1],q[2],col,Z);K.t.tri(q[0],q[2],q[3],col,Z)}},Q=(x,y,h)=>V([x,y],s0(709.5,132.5)+h);
  for(const i of[-.6,.6])for(const j of[-.6,.6])c(709.5+i,132.5+j,-.1,2.5,.05,.05,V2);c(709.5,132.5,1.12,1.2,.68,.68,AM);c(709.5,133.1,1.3,1.85,.55,.02,RJ);c(709.5,131.9,1.3,1.85,.55,.02,AZ);for(const j of[-1,1])dos([Q(708.7,132.5+j*.8,2.45),Q(710.3,132.5+j*.8,2.45),Q(710.3,132.5,3.05),Q(708.7,132.5,3.05)],RJ);dos([Q(710.1,132.22,1.18),Q(710.1,132.78,1.18),Q(712.4,132.78,.2),Q(712.4,132.22,.2)],ME);for(const j of[-.3,.3])dos([Q(710.1,132.5+j,1.18),Q(712.4,132.5+j,.2),Q(712.4,132.5+j,.4),Q(710.1,132.5+j,1.42)],AM);for(let i=0;i<4;i++)c(708.8-.12*(3-i),132.5,i*.28+.05,i*.28+.11,.07,.32,V2);muroSeg([708.7,132.5],[712.4,132.5]);
  for(const [x,y,k]of[[715.4,133.4,RJ],[717.6,131.3,AM],[719.4,133.3,AZ]]){c(x,y,0,.32,.05,.05,NG);c(x,y,.32,.62,.42,.09,k);c(x+.34,y,.6,.95,.08,.07,k);c(x+.2,y,.72,.76,.02,.22,NG)}
  for(const x of[728.7,734.9])for(const j of[-.7,.7])for(let i=0;i<6;i++)c(x,137.7+j*(1-i/6),i*.38,i*.38+.42,.045,.07,NA);c(731.8,137.7,2.2,2.3,3.2,.05,AZ);for(const x of[730.2,732,733.6]){for(const s of[-.22,.22])c(x+s,137.7,.5,2.22,.01,.01,NG);c(x,137.7,.45,.5,.25,.1,NG)}muroSeg([728.7,137.7],[734.9,137.7])}
}
// arbolado propio: copas redondas podadas, falsos pimenteros de ramas colgantes, el olivo de la esquina y las matas
export function arbolado({planta,une,cil,bola,pinta,mH,alto,movil,cMu,otros}){
 const RD=[...REDONDOS,...otros.REDONDOS],MT=[...MATAS,...otros.MATAS];
 const TR=lin(.36,.29,.22),fija=(x,y,r)=>cMu.pon(x,y,x,y,[x-r,y,x+r,y]),fila=(L,k=1)=>L.map(([x,y,s])=>[x,alto(x,-y)-.05,-y,x*3.1+y,s*k]);
 const VD=lin(.20,.31,.11),V1=lin(.27,.39,.14);
 planta(une([cil(.06,.09,1.9,0,.95,0,TR,6),bola(1.12,0,2.5,0,VD,2,.8),bola(.62,.55,2.65,.3,V1,1,.8),bola(.6,-.5,2.75,-.25,V1,1,.8),bola(.55,.05,2.95,-.5,V1,1,.7)]),fila(RD.map(([x,y],i)=>[x,y,.92+.24*azar(i)])),mH,true,{max:movil?130:260});RD.forEach(([x,y])=>fija(x,y,.1));
 {const P1=lin(.44,.55,.20),P2=lin(.53,.63,.25),P3=lin(.36,.47,.17),q=[cil(.2,.32,2.4,0,1.2,0,TR,7),bola(1.9,0,4.9,0,P3,1,.85),bola(1.4,1.5,4.5,.4,P1,1,.9),bola(1.4,-1.3,4.7,.9,P1,1,.9),bola(1.3,.2,4.5,-1.6,P1,1,.95),bola(1.2,-.8,5.9,-.5,P2,1,.8),bola(1.1,.9,5.7,-.5,P2,1,.8)];
  for(let i=0;i<120;i++){const a=i*2.4,r=1.3+1.55*Math.sqrt(azar(i)),l=1+1.5*azar(i+7),y=4.7-.5*azar(i+3);q.push(cil(.13,.02,l,Math.cos(a)*r,y-l/2,Math.sin(a)*r,[P1,P2,P3][i%3],3))}
  planta(une(q),fila(PIMIENTOS),mH,true,{max:movil?160:400});PIMIENTOS.forEach(([x,y])=>fija(x,y,.3))}
 {const O1=lin(.50,.55,.42),O2=lin(.60,.64,.52),q=[cil(.13,.24,1.3,0,.65,0,TR,7),cil(.07,.12,1,.3,1.6,0,TR,5),cil(.07,.12,1,-.3,1.6,.1,TR,5)];for(let i=0;i<30;i++){const a=i*2.4,r=1.35*Math.sqrt(azar(i));q.push(bola(.42+.2*azar(i+4),Math.cos(a)*r,2.1+1.1*azar(i+8)*(1.3-r*.5),Math.sin(a)*r,i%2?O1:O2,1,.8))}planta(une(q),fila([[777.2,157.9,1.05]]),mH,true,{max:movil?160:400});fija(777.2,157.9,.2)}
 const TI=[[.30,.42,.14],[.36,.16,.15],[.80,.72,.12],[.34,.50,.18],[.62,.42,.70]].map(c=>new T.Color(...lin(...c)));
 {const q=[];const B=[1,1,1];q.push(bola(.62,0,.42,0,B,1,.85),bola(.42,.42,.4,.22,[.8,.8,.8],1),bola(.4,-.36,.46,-.26,[1.15,1.15,1.1],1));planta(une(q),fila(MT).map((o,i)=>[...o.slice(0,4),o[4]*1.15,TI[MT[i][3]]]),mH,true,{max:movil?90:200})
  const F=MT.filter(m=>m[3]===3).map(([x,y,s])=>[x,y,s]),fl=[];for(let i=0;i<22;i++){const a=i*2.4,h=.35+.5*azar(i);fl.push(bola(.055,Math.cos(a)*.68,h,Math.sin(a)*.68,[.92,.92,.9],0))}planta(une(fl),fila(F,1.15),mH,false,{max:60})}
}
