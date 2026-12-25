// Antigua estación de Torredonjimeno (1893), en la Vía Verde del Aceite: la nave de mercancías y su muelle de carga.
// Aspecto según el inventario de estaciones de viasverdes.com; planta según la ortofoto del IGN. Alturas, y sitio de mesas y fuente, a ojo.
import * as T from 'three';
import {lin,azar} from '../base/piezas.js';
import {taller,marco,COL} from '../base/taller.js';
const e=[-.48,-.877],F=marco([1301.3,-408.4],e),{P,Q}=F,an=Math.atan2(e[1],e[0]);
// u: a lo largo, hacia el sur; v: hacia la avenida. Muelle, nave (media longitud y anchura) y rampa del final
const U0=-11.6,U1=51,V=4,NL=10.95,NA=3.7,RAMPA=6,COTA=35.25,PIE=34.4,ALERO=3.95,CUMBRE=5.75;
const enM=(x,y,m=0)=>{if(Math.abs(x-1290)>40||Math.abs(y+430)>40)return false;const [u,v]=Q(x,y);return u>U0-m&&u<U1+m&&v>-V-m&&v<V+m};
export const NOMBRE='Antigua estación del Tren del Aceite';
export const altura=(x,y)=>{if(!enM(x,y))return null;const u=Q(x,y)[0];return u<U1-RAMPA?COTA:COTA+(PIE-COTA)*(u-U1+RAMPA)/RAMPA};
export const enPlaza=(x,y)=>enM(x,y,.3);
export const sinArbol=(x,y)=>enM(x,y,2.6)||(()=>{const [u,v]=Q(x,y);return u>-22&&u<U0&&Math.abs(v)<7})();
export function levanta(x){const t=taller(x),{c0,barra,banco,papelera,muroSeg,VR}=t,{escena,alto,movil}=x;
 const lienzo=(w,h,px,f)=>{const c=document.createElement('canvas');c.width=Math.round(w*px);c.height=Math.round(h*px);const g=c.getContext('2d');g.scale(px,px);f(g);const q=new T.CanvasTexture(c);q.colorSpace=T.SRGBColorSpace;q.anisotropy=8;return q},px=movil?28:48;
 // plano de cuatro esquinas [u, v, altura]; la textura va de la primera a la segunda, y hacia arriba
 const plano=(L,map,lado=T.FrontSide)=>{const p=[],uv=[];for(const C of L)for(const i of[0,1,2,0,2,3]){const [u,v,h,s,r]=C[i],[X,Y]=P(u,v);p.push(X,h,-Y);uv.push(s,r)}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.computeVertexNormals();const m=new T.Mesh(G,new T.MeshLambertMaterial({map,side:lado}));m.castShadow=m.receiveShadow=true;escena.add(m)};
 const cha=(g,x0,y0,w,h,c,paso=.13)=>{g.fillStyle=c;g.fillRect(x0,y0,w,h);for(let i=0;i<w/paso;i++){g.fillStyle='rgba(0,0,0,.20)';g.fillRect(x0+i*paso,y0,paso*.35,h);g.fillStyle='rgba(255,255,255,.10)';g.fillRect(x0+i*paso+paso*.6,y0,paso*.2,h)}};
 const mugre=(g,w,h,n,s)=>{for(let i=0;i<n;i++){g.fillStyle=i%2?'rgba(70,50,20,.05)':'rgba(255,250,230,.06)';g.beginPath();g.ellipse(azar(i+s)*w,azar(i+s+.4)*h,.1+.5*azar(i+.2),.1+.3*azar(i+.7),0,0,7);g.fill()}};
 const VC='#2f8a48',VO='#1d4436',OC='#d9a94a',H=3.05,panel=(g,x0,w,Z)=>{g.fillStyle='#eee9dc';g.fillRect(x0,Z-H,w,H);g.fillStyle=OC;g.fillRect(x0+.13,Z-H+.13,w-.26,H-.24);g.fillStyle='rgba(120,70,20,.16)';g.fillRect(x0+.13,Z-.6,w-.26,.48)};
 const pinta=(g,W,Z,tramos)=>{cha(g,0,0,W,Z-H,VC);let q=0;for(const [k,w]of tramos){if(k)panel(g,q+.02,w-.04,Z);else{cha(g,q,Z-H,w,H,VO);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(q+w/2-.015,Z-H,.03,H);g.fillRect(q,Z-H,w,.05)}q+=w}mugre(g,W,Z,60,W)};
 const p=2.05,d=(NL*2-6*p)/3,A=COTA+ALERO,B=COTA+CUMBRE;
 const largo=lienzo(NL*2,ALERO,px,g=>pinta(g,NL*2,ALERO,[[1,p],[0,d],[1,p],[1,p],[0,d],[1,p],[1,p],[0,d],[1,p]])),corto=lienzo(NA*2,CUMBRE,px,g=>pinta(g,NA*2,CUMBRE,[[1,2.2],[0,NA*2-4.4],[1,2.2]]));
 plano([[[-NL,NA,COTA,0,0],[NL,NA,COTA,1,0],[NL,NA,A,1,1],[-NL,NA,A,0,1]],[[NL,-NA,COTA,0,0],[-NL,-NA,COTA,1,0],[-NL,-NA,A,1,1],[NL,-NA,A,0,1]]].map(q=>q.map(z=>z)),largo,T.DoubleSide);
 const k=ALERO/CUMBRE;for(const s of[-1,1]){const u=s*NL,q=[[u,-NA*s,COTA,0,0],[u,NA*s,COTA,1,0],[u,NA*s,A,1,k],[u,0,B,.5,1]];plano([q,[q[0],q[3],[u,-NA*s,A,0,k],q[0]]],corto,T.DoubleSide)}
 // cubierta de fibrocemento con alero ancho, tornapuntas y testeros volados
 const al=1.55,pe=(CUMBRE-ALERO)/NA,te=lienzo(4,4,movil?32:64,g=>{g.fillStyle='#a39d92';g.fillRect(0,0,4,4);for(let i=0;i<24;i++){g.fillStyle='rgba(40,38,34,.26)';g.fillRect(i/6,0,.06,4);g.fillStyle='rgba(255,250,240,.12)';g.fillRect(i/6+.09,0,.04,4)}for(let i=0;i<3;i++){g.fillStyle='rgba(30,28,24,.30)';g.fillRect(0,1.33*i+.2,4,.035)}for(let i=0;i<90;i++){g.fillStyle=['rgba(80,74,60,.12)','rgba(215,208,190,.14)','rgba(120,110,70,.12)'][i%3];g.beginPath();g.arc(4*azar(i+.1),4*azar(i+.6),.08+.3*azar(i+.3),0,7);g.fill()}});te.wrapS=te.wrapT=T.RepeatWrapping;
 {const a=NL+.75,w=NA+al,y=B+.1-pe*w,l=Math.hypot(w,pe*w)/4;plano([-1,1].map(s=>{const q=[[-a*s,w*s,y,0,0],[a*s,w*s,y,a/2,0],[a*s,0,B+.1,a/2,l],[-a*s,0,B+.1,0,l]];return q}),te,T.DoubleSide);
  for(const s of[-1,1]){const W3=(u,v,h)=>[...P(u,v),h];barra(W3(-a,w*s,y-.05),W3(a,w*s,y-.05),.045,COL.MR);for(const u of[-a,a])barra(W3(u,w*s,y-.04),W3(u,0,B+.05),.05,lin(.14,.36,.22));for(let i=0;i<8;i++){const u=-NL+.1+i*(2*NL-.2)/7;barra(W3(u,NA*s,A-.75),W3(u,(w-.2)*s,y+.06),.045,COL.MR)}}barra([...P(-a,0),B+.13],[...P(a,0),B+.13],.09,lin(.55,.53,.49))}
 // muelle: solera de hormigón, borde de losas y costados de mampostería
 const nu=26,M=15,solera=lienzo(M,V*2,movil?20:36,g=>{g.fillStyle='#b3aa99';g.fillRect(0,0,M,V*2);for(let i=0;i<500;i++){g.fillStyle=['rgba(80,72,60,.10)','rgba(240,232,215,.10)','rgba(110,96,70,.08)'][i%3];g.beginPath();g.arc(M*azar(i+.1),V*2*azar(i+.5),.03+.4*azar(i+.8)**2,0,7);g.fill()}g.fillStyle='rgba(50,45,38,.32)';for(let i=0;i<5;i++)g.fillRect(i*3,0,.025,V*2);g.fillStyle='#c4bcac';for(const y of[0,V*2-.5]){g.fillRect(0,y,M,.5);g.fillStyle='rgba(60,54,46,.4)';for(let i=0;i<12;i++)g.fillRect(i*1.25,y,.025,.5);g.fillRect(0,y?y:.48,M,.025);g.fillStyle='#c4bcac'}}),piedra=lienzo(6,1.6,movil?28:52,g=>{g.fillStyle='#8f8470';g.fillRect(0,0,6,1.6);for(let j=0;j<6;j++)for(let i=0;i<12;i++){const k=.82+.3*azar(i*7+j*3.1),X=i*.5+(j%2)*.25+.06*azar(i+j),w=.44-.07*azar(i*3+j);g.fillStyle=`rgb(${176*k|0},${160*k|0},${132*k|0})`;for(const o of[0,-6])g.fillRect(X+o,.24+j*.23,w,.19)}g.fillStyle='#c2baa9';g.fillRect(0,0,6,.2);g.fillStyle='rgba(50,42,32,.5)';g.fillRect(0,.2,6,.03)});for(const q of[solera,piedra])q.wrapS=T.RepeatWrapping;
 const us=[...Array(nu+1)].map((_,i)=>U0+(U1-RAMPA-U0)*i/nu).concat([U1-RAMPA/2,U1]),hu=u=>u<=U1-RAMPA?COTA:COTA+(PIE-COTA)*(u-U1+RAMPA)/RAMPA,S=[],C=[];
 for(let i=0;i<us.length-1;i++){const a=us[i],b=us[i+1],ha=hu(a),hb=hu(b),s=(a-U0)/M,r=(b-U0)/M;S.push([[a,V,ha,s,0],[b,V,hb,r,0],[b,-V,hb,r,1],[a,-V,ha,s,1]]);const m=(a-U0)/6,n=(b-U0)/6;C.push([[a,V,ha-1.6,m,0],[b,V,hb-1.6,n,0],[b,V,hb,n,1],[a,V,ha,m,1]],[[b,-V,hb-1.6,n,0],[a,-V,ha-1.6,m,0],[a,-V,ha,m,1],[b,-V,hb,n,1]])}
 C.push([[U0,-V,COTA-1.6,0,0],[U0,V,COTA-1.6,V/3,0],[U0,V,COTA,V/3,1],[U0,-V,COTA,0,1]]);plano(S,solera);plano(C,piedra);
 const seg=(a,b,sal)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/6);for(let i=0;i<n;i++)muroSeg(P(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n),P(a[0]+(b[0]-a[0])*(i+1)/n,a[1]+(b[1]-a[1])*(i+1)/n),sal&&(()=>{const u=a[0]+(b[0]-a[0])*(i+.5)/n,[X,Y]=P(u,a[1]+(b[1]-a[1])*(i+.5)/n);return Math.max(.15,hu(Math.max(u,U0))-alto(X,-Y))})())},z=V+.06;
 seg([U0-.06,-z],[U0-.06,z],1);for(const s of[-z,z])seg([U0,s],[U1-1.2,s],1);
 for(const [a,b]of[[[-NL,-NA],[NL,-NA]],[[NL,-NA],[NL,NA]],[[NL,NA],[-NL,NA]],[[-NL,NA],[-NL,-NA]]])seg(a,b);
 // área de descanso del extremo norte: mesas con bancos, aparcabicis, fuente, papelera y paneles
 const MA=lin(.55,.43,.30);for(const [u,v]of[[-17,-3],[-19.5,1.5]]){const g=alto(...(([X,Y])=>[X,-Y])(P(u,v))),b=(i,j,y0,y1,a,w)=>{const [X,Y]=P(u+i,v+j);c0(X,Y,y0,y1,a,w,MA,an,g)};for(let i=0;i<4;i++)b(0,-.29+i*.195,.72,.77,.95,.088);for(const j of[-.75,.75])b(0,j,.42,.47,.95,.13);for(const i of[-.6,.6]){b(i,0,.36,.42,.05,.85);b(i,-.3,0,.72,.05,.05);b(i,.3,0,.72,.05,.05)}for(const j of[-.75,0,.75])seg([u-.95,v+j],[u+.95,v+j])}
 {const VF=lin(.10,.27,.20);for(let i=0;i<4;i++){const [X,Y]=P(-14.4-i*.75,-6.2),g=alto(X,-Y);for(const j of[-.35,.35])VR.push([X+F.f[0]*j,Y+F.f[1]*j,g-.1,.85,an,.05,.05,VF]);VR.push([X,Y,g+.72,.05,an+Math.PI/2,.75,.05,VF]);muroSeg(P(-14.4-i*.75,-6.55),P(-14.4-i*.75,-5.85))}
  const [X,Y]=P(-14.2,3.6);c0(X,Y,0,.14,.42,.42,COL.PO,an);c0(X,Y,.1,.98,.14,.14,VF,an);c0(X,Y,.98,1.06,.18,.18,VF,an);const [X2,Y2]=P(-14.2,3.35);c0(X2,Y2,.72,.77,.03,.12,COL.ME,an);muroSeg([X-.2,Y],[X+.2,Y]);papelera(...P(-15.8,-1.6));banco(...P(-15.5,5.4),an+Math.PI);
  for(const v of[6.2,8.6]){const u=-13.5;for(const j of[-.85,.85]){const [a,b]=P(u,v+j);VR.push([a,b,alto(a,-b)-.2,2.3,an,.07,.07,COL.ME])}const [a,b]=P(u,v);VR.push([a,b,alto(a,-b)+.95,1.15,an+Math.PI/2,1.7,.05,lin(.80,.81,.80)]);muroSeg(P(u,v-.9),P(u,v+.9))}
  // farolas altas y verdes junto al camino
  for(const u of[-16,8,32,54]){const [a,b]=P(u,-8.2),g=alto(a,-b);VR.push([a,b,g-.2,6.6,an,.12,.12,VF]);const [m,n]=P(u,-8.75);VR.push([m,n,g+6.35,.1,an+Math.PI/2,1.1,.16,VF]);muroSeg([a-.1,b],[a+.1,b])}}
 t.remata()}
