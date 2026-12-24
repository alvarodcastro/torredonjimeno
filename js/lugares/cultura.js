// Plaza de la Victoria, delante de la Casa Municipal de Cultura: franja de césped con arbolitos de copa recortada,
// fuente de piedra, banderas, aparcamiento en batería, paso de cebra y farolas.
// Planta según la ortofoto del IGN y las fachadas del Catastro; medidas aproximadas. Metros desde el Ayuntamiento.
import * as T from 'three';
import {lin,azar,dentroDe,varas} from '../base/piezas.js';
// eje de la plaza: u a lo largo de las fachadas (0 en la esquina de Don Diego), v desde la fachada hacia la calzada
const A=[-77.8,196.8],B=[-61.2,219.0],LE=Math.hypot(B[0]-A[0],B[1]-A[1]),E=[(B[0]-A[0])/LE,(B[1]-A[1])/LE],N=[E[1],-E[0]],RU=Math.atan2(E[1],E[0]);
const P=(u,v)=>[A[0]+E[0]*u+N[0]*v,A[1]+E[1]*u+N[1]*v],UV=(x,y)=>[(x-A[0])*E[0]+(y-A[1])*E[1],(x-A[0])*N[0]+(y-A[1])*N[1]];
const U0=-1.5,U1=44.5,VB=5.7,VP=10.6; // principio y fin de la acera, bordillo y fin de las plazas
export const enPlaza=(x,y)=>{const [u,v]=UV(x,y);return u>U0-1&&u<U1+1&&v>-1&&v<17};
export const sinArbol=enPlaza;export const sinFarola=(x,y)=>{const [u,v]=UV(x,y);return u>U0-1&&u<U1+1&&v>-1&&v<13};
export const ASFALTO=[[P(U0,VB),P(U1,VB),P(U1,VB+7.5),P(U0,VB+7.5)]];
const SUELO=[P(U0,-.6),P(U1,-.6),P(U1,VB),P(U0,VB)];
// la calzada se aparta de la acera y el camino peatonal de OpenStreetMap desaparece bajo ella
export function calles(L,nombres){for(let i=L.length-1;i>=0;i--){const c=L[i];if(c.cl===2&&c.p.length===2&&c.p.every(q=>Math.hypot(q[0]+78.7,q[1]-191.4)<.4||Math.hypot(q[0]+48.8,q[1]-235.6)<.4)){L.splice(i,1);continue}if(/^Plaza de la Victoria/.test(nombres[c.n]||''))c.w=5}}
export const areas=L=>{for(const a of L)if(a.k==='plaza'&&a.p.some(q=>Math.hypot(q[0]+77.4,q[1]-196.8)<.4)&&a.p.some(q=>Math.hypot(q[0]+46,q[1]-220.6)<.4))a.k='nada'};
const PASO=[21.4,25.2],PUERTA=11.7+17.9*.54,FU=P(PUERTA+2.6,2.1);
const CESPED=[[2.2,12.4],[13.2,PUERTA-2],[PUERTA+4.6,32.6],[33.6,42.4]].map(([a,b])=>[a,b,3.2,4.9]);
const ARB=[4.2,8.6,12,15.6,18.6,28.6,31.6,35.8,40.2].map((u,i)=>[...P(u,4.05),.94+.12*azar(i+2),i]);
export const FAROLAS=[P(1,4.9),P(20.4,4.95),P(33.1,4.7),P(43.4,4.9)];
export const COCHES=[];for(let i=0;i<16;i++){const u=1.6+i*2.62;if(u>PASO[0]-1.5&&u<PASO[1]+1.5)continue;if(azar(i*3+1)<.78)COCHES.push([...P(u,VB+2.45),RU+(azar(i+4)<.8?Math.PI/2:-Math.PI/2)])}
export function levanta({escena,trozo,caja,alto,muroSeg,detalle,movil}){
 const PI=lin(.80,.74,.62),P2=lin(.70,.64,.53),RO=lin(.62,.38,.33),NG=lin(.07,.07,.08),c0=(x,y,y0,y1,a,d,col,an=0,g)=>caja(trozo(x,y),x,y,(g??=alto(x,-y))+y0,g+y1,Math.cos(an),Math.sin(an),a,d,col);
 // suelo dibujado, en los ejes de la plaza y siguiendo el relieve
 {const M=U1-U0,H=VP+.8,px=movil?24:40,c=document.createElement('canvas');c.width=M*px;c.height=H*px;const g=c.getContext('2d');g.scale(px,px);const X=u=>u-U0,R=(u,v,w,h,k)=>{g.fillStyle=k;g.fillRect(X(u),v,w,h)};
  // aparcamiento: asfalto gastado con las plazas marcadas
  R(U0,VB,M,H-VB,'#86847f');for(let i=0;i<900;i++){g.fillStyle=azar(i)<.5?'rgba(255,255,255,.03)':'rgba(0,0,0,.03)';g.beginPath();g.arc(azar(i+.3)*M,VB+azar(i+.6)*(H-VB),.08+azar(i+.9)*.45,0,7);g.fill()}
  for(let i=0;i<=16;i++){const u=.29+i*2.62;if(u>PASO[0]-.6&&u<PASO[1]+.6)continue;R(u-.05,VB+.1,.1,VP-VB-.1,'rgba(232,232,228,.88)')}
  for(let k=0;k<5;k++)R(PASO[0]+.1,VB+.25+k*1.05,PASO[1]-PASO[0]-.2,.52,'rgba(238,238,234,.92)');
  // acera de cuadros rojizos y blancos, con borde de losa rojiza
  R(U0,0,M,VB,'#8f8578');const s=.4;for(let j=0;j*s<VB;j++)for(let i=0;i*s<M;i++){const k=.93+.11*azar(i*3+j*17),q=(i+j)%2?[205,198,180]:[172,116,98];g.fillStyle=`rgb(${q.map(v=>v*k|0)})`;g.fillRect(i*s,j*s,s-.015,Math.min(s,VB-j*s)-.015)}
  R(U0,VB-.62,M,.62,'#8a5a50');for(let i=0;i*.6<M;i++){const k=.92+.14*azar(i*7);g.fillStyle=`rgb(${[186,122,110].map(v=>v*k|0)})`;g.fillRect(i*.6,VB-.61,.585,.46)}R(U0,VB-.14,M,.14,'#b9b4a8');
  R(PASO[0],VB-.75,PASO[1]-PASO[0],.75,'#b06a5c');
  for(const [a,b,v0,v1]of CESPED){R(a-.1,v0-.1,b-a+.2,v1-v0+.2,'#b9ad98');g.save();g.beginPath();g.rect(X(a),v0,b-a,v1-v0);g.clip();R(a,v0,b-a,v1-v0,'#67863a');for(let i=0;i<420;i++){g.fillStyle=azar(i+a)<.6?'rgba(134,172,68,.35)':'rgba(66,96,34,.32)';g.beginPath();g.arc(X(a)+azar(i+.3+a)*(b-a),v0+azar(i+.6+a)*(v1-v0),.05+azar(i+.9)*.2,0,7);g.fill()}g.restore()}
  for(const [x,y]of ARB){const [u,v]=UV(x,y);g.fillStyle='#6d5539';g.beginPath();g.arc(X(u),v,.34,0,7);g.fill()}
  const nx=46,ny=11,p=[],t=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const [x,y]=P(U0+M*i/nx,H*j/ny);p.push(x,alto(x,-y)+.05,-y);t.push(i/nx,1-j/ny);if(i<nx&&j<ny){const a=j*(nx+1)+i;ix.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(t,2));G.setIndex(ix);G.computeVertexNormals();const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;const m=new T.Mesh(G,new T.MeshLambertMaterial({map:tx,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.receiveShadow=true;escena.add(m)}
 // bordillo, rebajado en el paso de cebra, y borde de los parterres
 const bord=(u0,v0,u1,v1,h,w,col)=>{const l=Math.hypot(u1-u0,v1-v0),n=Math.ceil(l/1.4),an=RU+Math.atan2(-(v1-v0),u1-u0);for(let k=0;k<n;k++){const t=(k+.5)/n,p=P(u0+(u1-u0)*t,v0+(v1-v0)*t);c0(p[0],p[1],-.15,h,l/n/2+.02,w,col,an)}};
 bord(U0,VB,PASO[0],VB,.14,.08,lin(.72,.70,.65));bord(PASO[1],VB,U1,VB,.14,.08,lin(.72,.70,.65));
 for(const [a,b,v0,v1]of CESPED){bord(a,v0,b,v0,.11,.05,PI);bord(a,v1,b,v1,.11,.05,PI);bord(a,v0,a,v1,.11,.05,PI);bord(b,v0,b,v1,.11,.05,PI)}
 // fuente: pilón de ocho lados y columna con taza
 {const [x,y]=FU,g=alto(x,-y),mt=new T.MeshLambertMaterial({color:new T.Color(...PI),side:T.DoubleSide,flatShading:true}),pon=(L,n)=>{const m=new T.Mesh(new T.LatheGeometry(L.map(p=>new T.Vector2(...p)),n),mt);m.position.set(x,g,-y);m.rotation.y=Math.PI/8-RU;m.castShadow=m.receiveShadow=true;escena.add(m)};
  pon([[1,-.1],[1,.1],[.92,.14],[.92,.5],[1,.54],[1,.62],[.82,.62],[.8,.3]],8);pon([[.26,.2],[.26,.55],[.17,.62],[.15,1.35],[.2,1.42],[.3,1.5],[.52,1.64],[.56,1.76],[.46,1.76],[.1,1.66],[.09,1.82],[.001,1.88]],16);
  const w=new T.Mesh(new T.CircleGeometry(.84,24).rotateX(-Math.PI/2),new T.MeshLambertMaterial({color:0x4d8fa3}));w.position.set(x,g+.47,-y);escena.add(w);const w2=new T.Mesh(new T.CircleGeometry(.47,20).rotateX(-Math.PI/2),w.material);w2.position.set(x,g+1.72,-y);escena.add(w2);
  for(let k=0;k<8;k++){const q=k=>[x+Math.cos(k*Math.PI/4)*.98,y+Math.sin(k*Math.PI/4)*.98];muroSeg(q(k),q(k+1))}}
 // tres banderas en el balcón: Andalucía, España y Unión Europea, sin escudos
 {const F=[['#0a7a3b','#f4f4f0','#0a7a3b'],['#b3141c','#efb71e','#b3141c'],['#123c94','#123c94','#123c94']],mt=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),p=[],co=[],g=alto(...(q=>[q[0],-q[1]])(P(PUERTA,1)));
  F.forEach((K,i)=>{const u=PUERTA+(i-1)*.85,at=(a,b)=>{const q=P(u+.1*Math.sin(b*7+i)+(b-.5)*.32,.75+.45*a*.55+.08*Math.cos(b*8+i));return[q[0],g+6.5+.75*a-1.75*b*(.75+.25*a),-q[1]]};
   for(let k=0;k<3;k++)for(let b=0;b<6;b++){const c=new T.Color(K[k]).toArray(),q=[at(1-k/3,b/6),at(1-(k+1)/3,b/6),at(1-(k+1)/3,(b+1)/6),at(1-k/3,(b+1)/6)];for(const j of[0,1,2,0,2,3]){p.push(...q[j]);const s=.8+.35*azar(b*3+i);co.push(...c.map(v=>v*s))}}
   varas({escena,detalle,movil},[[...P(u,.7),g+5,2.5,RU,.035,.035,lin(.55,.45,.30)]])});
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('color',new T.Float32BufferAttribute(co,3));G.computeVertexNormals();const m=new T.Mesh(G,mt);m.castShadow=true;m.geometry.computeBoundingSphere();escena.add(m);detalle.push({m,l2:null,max:movil?120:220,c:m.geometry.boundingSphere})}
 // jardinera de obra con remate de teja, junto a la esquina de la fachada
 {const [x,y]=P(29.8,.95);c0(x,y,-.2,.62,1.25,.4,lin(.88,.84,.74),RU);for(let i=0;i<9;i++){const q=P(29.8-1.15+i*.287,1.3);c0(q[0],q[1],.6,.7,.12,.16,lin(.70,.44,.30),RU,alto(x,-y))}c0(x,y,.6,.68,1.1,.26,lin(.32,.24,.16),RU);const a=P(28.6,1.2),b=P(31,1.2);muroSeg(a,b)}
 // señales de aparcamiento y paso de peatones, sin texto
 {const s=(u,v,f)=>{const [x,y]=P(u,v),g=alto(x,-y);c0(x,y,0,2.6,.03,.03,lin(.55,.56,.57),RU,g);const q=P(u,v+.05);c0(q[0],q[1],2,2.6,.3,.015,lin(.08,.25,.62),RU,g);f(u,v+.075,g);muroSeg([x-.05,y],[x+.05,y])},bl=lin(.92,.93,.94),k=(u,v,g,y0,y1,w)=>{const q=P(u,v);c0(q[0],q[1],y0,y1,w,.012,bl,RU,g)};
  s(PASO[0]-.4,5.05,(u,v,g)=>{for(let i=0;i<6;i++)k(u,v,g,2.08+i*.075,2.155+i*.075,.21-.035*i)});s(PASO[0]-1.3,5.05,(u,v,g)=>{k(u-.1,v,g,2.1,2.5,.03);k(u+.02,v,g,2.44,2.5,.12);k(u+.02,v,g,2.27,2.33,.12);k(u+.12,v,g,2.3,2.47,.03)})}
}
export function arbolado({planta,une,cil,cj,mH,luzFarola,Ne,alto,movil,cMu}){
 const fila=L=>L.map(([x,y,s=1])=>[x,alto(x,-y),-y,-RU,s]),fija=(x,y,r)=>cMu.pon(x,y,x,y,[x-r,y,x+r,y]);
 // aligustre recortado en cubo de aristas redondeadas, con brotes amarillos
 const TR=lin(.40,.32,.24),copa=(H1,H2,H3,sem)=>{const q=[cil(.07,.1,1.75,0,.87,0,TR,7)];for(let i=0;i<4;i++){const a=i*1.57+.5,g=new T.CylinderGeometry(.03,.055,.85,5).rotateZ(-.62).rotateY(a).translate(Math.cos(a)*.24,1.95,-Math.sin(a)*.24).toNonIndexed();g.deleteAttribute('uv');const n=g.attributes.position.count,c=new Float32Array(n*3);for(let k=0;k<n;k++)c.set(TR,k*3);g.setAttribute('color',new T.BufferAttribute(c,3));q.push(g)}
  const n=movil?4:6,g=new T.BoxGeometry(2,1.55,2,n,n-2,n).toNonIndexed(),p=g.attributes.position,c=new Float32Array(p.count*3),r=.42;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),L=(v,m)=>Math.max(-m+r,Math.min(m-r,v)),a=[L(x,1),L(y,.775),L(z,1)],d=[x-a[0],y-a[1],z-a[2]],l=Math.hypot(...d)||1,h=.055*(azar(Math.round(x*50)+Math.round(y*50)*7+Math.round(z*50)*13+sem)-.5)*2,m=l>r?r/l:1;p.setXYZ(i,a[0]+d[0]*(m+h/l),2.95+a[1]+d[1]*(m+h/l),a[2]+d[2]*(m+h/l))}
  for(let i=0;i<p.count;i+=3){const k=azar(i*.37+sem),o=k<.45?H1:k<.8?H2:H3,s=.96+.08*azar(i*.71+sem);for(let j=0;j<3;j++)c.set(o.map((v,q)=>(v*.35+H1[q]*.65)*s),(i+j)*3)}g.deleteAttribute('uv');{const N=g.attributes.normal;for(let i=0;i<p.count;i++){const a=[p.getX(i),(p.getY(i)-2.95)*1.2,p.getZ(i)],l=Math.hypot(...a);N.setXYZ(i,...a.map(v=>v/l))}}g.setAttribute('color',new T.BufferAttribute(c,3));q.push(g);return une(q)};
 const am=copa(lin(.55,.60,.24),lin(.50,.54,.20),lin(.34,.42,.16),1),ve=copa(lin(.30,.42,.17),lin(.24,.35,.14),lin(.46,.52,.22),5);
 planta(am,fila(ARB.filter(a=>a[3]%4!==1)),mH,true,{max:movil?130:320});planta(ve,fila(ARB.filter(a=>a[3]%4===1)),mH,true,{max:movil?130:320});ARB.forEach(([x,y])=>fija(x,y,.12));
 // farolas de poste negro con proyector rectangular
 const L=FAROLAS.map(([x,y])=>{fija(x,y,.08);return[x,alto(x,-y),-y,RU,1]});planta(une([cil(.09,.13,.7,0,.35,0,Ne,8),cil(.045,.06,3.6,0,2.4,0,Ne,8),cj(.5,.05,.05,0,4.15,0,Ne),cj(.62,.12,.3,0,4.33,0,Ne),cj(.54,.05,.24,0,4.25,0,[.92,.88,.76])]),L,luzFarola(),true,{max:movil?170:330});return L
}
