// Calles y campo: pasos de peatones y líneas de carretera, señales, tendido eléctrico, tono real del terreno y matas secas.
import * as T from 'three';
import {CEBRAS,SENALES,TORRES} from '../datos/paisaje-datos.js';
import {LADO,AN,AL,PALETA,CELDAS} from '../datos/tierra.js';
import {lin,azar} from '../base/piezas.js';
import {pintura,agua} from '../base/materiales.js';
// terreno de la antigua fábrica: OpenStreetMap lo marca como parque, pero en la ortofoto es un descampado
export const esDescampado=p=>{let x=0,y=0;for(const q of p){x+=q[0]/p.length;y+=q[1]/p.length}return Math.hypot(x-1368,y+734)<130};
// polígono industrial: calles con acera aunque las naves queden lejos
export const URBANO=[[1560,1962,-800,-482]];
export const enPaso=(x,y)=>CEBRAS.some(c=>Math.hypot(c[0]-x,c[1]-y)<7);
// parques de OpenStreetMap que en la ortofoto son tierra o rastrojo, y medianas de hierba seca del polígono
const cerca=(p,L)=>{let x=0,y=0;for(const q of p){x+=q[0]/p.length;y+=q[1]/p.length}return L.some(c=>Math.hypot(c[0]-x,c[1]-y)<6)};
export const esSecano=p=>cerca(p,[[803,-648],[316,-596],[-2088,723],[871,422],[1821,464],[345,-798],[700,62]]),esMediana=p=>cerca(p,[[1716,-610],[1861,-604]]);
const EJX=new T.Vector3(1,0,0),qC=new T.Quaternion();const eC=new T.Euler(0,0,0,'XZY');export const cuesta=([a,b])=>qC.setFromEuler(eC.set(a,0,b)); // a lo largo y de lado
// arroyos: cauce de tierra húmeda y manchas sueltas de hierba y zarza, en vez de una cinta verde
const az=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)};
const recorre=(s,paso,f)=>{let k=0;for(let i=1;i<s.length;i++){const [ax,ay]=s[i-1],[bx,by]=s[i],l=Math.hypot(bx-ax,by-ay)||1,ux=(bx-ax)/l,uy=(by-ay)/l;for(let t=0;t<l;t+=paso){k++;f(ax+ux*t,ay+uy*t,-uy,ux,k+s[0][0])}}};
export const arroyo=(g,s,X0,Y1,mp)=>{const V=['#6c7046','#7d7b4c','#5b683c','#8a8155'];
 recorre(s,.9,(x,y,nx,ny,k)=>{const m=Math.sin(k*.11)*1.1+Math.sin(k*.043)*.9,o=m+(az(k)-.5)*3.6,r=.5+1.3*az(k+.5)*(.55+.45*Math.sin(k*.07+1));g.fillStyle=V[az(k+.3)*4|0];g.beginPath();g.arc((x+nx*o-X0)/mp,(Y1-y-ny*o)/mp,Math.max(.3,r)/mp,0,6.3);g.fill()});
 g.strokeStyle='#6a5b43';g.lineWidth=.9/mp;g.lineJoin='round';g.beginPath();recorre(s,3,(x,y,nx,ny,k)=>{const o=Math.sin(k*.36)*1.1+Math.sin(k*.14)*.9;g[g.__a?'lineTo':'moveTo']((x+nx*o-X0)/mp,(Y1-y-ny*o)/mp);g.__a=1});g.__a=0;g.stroke()};
// matas de ribera: zarzas y adelfas a los lados del cauce, a corros
export const riberas=S=>{const L=[];for(const s of S)recorre(s,2.6,(x,y,nx,ny,k)=>{if(Math.sin(k*.17)+Math.sin(k*.059+2)<az(k)*1.6-.5)return;const o=(az(k+.2)<.5?-1:1)*(1.4+1.8*az(k+.4));L.push([x+nx*o,y+ny*o,az(k+.6)*6.28,.6+.9*az(k+.7),az(k+.8)*3|0])});return L};
// piscinas del Catastro: a nivel aunque la finca esté en cuesta, con su borde; las del polideportivo y las balsas grandes quedan como estaban
const sup=p=>{let a=0;for(let i=0;i<p.length;i++){const u=p[i?i-1:p.length-1],v=p[i];a+=u[0]*v[1]-v[0]*u[1]}return a/2};
export const esPiscina=p=>{const a=Math.abs(sup(p)),[x,y]=p[0];return a>7&&a<165&&!(x>440&&x<560&&y>-850&&y<-720)};
export const piscinas=(L,alto,muro)=>{const mat=agua(),cu=new Map();for(let P of L){P=P.filter((p,i)=>{const q=P[i?i-1:P.length-1];return Math.hypot(p[0]-q[0],p[1]-q[1])>.15});if(P.length<3)continue;if(sup(P)<0)P.reverse();const n=P.length,
  fuera=P.map((p,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],u=[p[1]-a[1],a[0]-p[0]],v=[b[1]-p[1],p[0]-b[0]],lu=Math.hypot(...u),lv=Math.hypot(...v),x=u[0]/lu+v[0]/lv,y=u[1]/lu+v[1]/lv,k=.8/Math.max(.8,x*x+y*y);return[p[0]+x*k,p[1]+y*k]});
  const hs=fuera.map(p=>alto(p[0],-p[1])),cx=P.reduce((a,p)=>a+p[0]/n,0),cy=P.reduce((a,p)=>a+p[1]/n,0),h=Math.max(...hs,...[0,.35,.7,1].flatMap(t=>P.flatMap((p,i)=>{const q=P[(i+1)%n];return[0,.33,.67].map(e=>alto(cx+(p[0]+(q[0]-p[0])*e-cx)*t,-(cy+(p[1]+(q[1]-p[1])*e-cy)*t))+.13)})))+.07,k=Math.floor(P[0][0]/300)+','+Math.floor(P[0][1]/300),g=cu.get(k)||cu.set(k,{p:[],c:[]}).get(k);
  const t=(a,b,c,q)=>{for(const v of[a,b,c]){g.p.push(v[0],v[2],-v[1]);g.c.push(...q)}},cu4=(a,b,c,d,q)=>{t(a,b,c,q);t(a,c,d,q)},z=(p,h)=>[p[0],p[1],h],PI=[.52,.46,.37],AZ=[.1,.36,.44],HO=[.035,.24,.36];
  for(let i=0;i<n;i++){const j=(i+1)%n,b=Math.min(hs[i],hs[j])-.4;cu4(z(P[i],h),z(fuera[i],h),z(fuera[j],h),z(P[j],h),PI);cu4(z(fuera[i],b),z(fuera[j],b),z(fuera[j],h),z(fuera[i],h),PI);cu4(z(P[j],h-.2),z(P[i],h-.2),z(P[i],h),z(P[j],h),AZ);muro(fuera[i],fuera[j])}
  for(const f of T.ShapeUtils.triangulateShape(P.map(p=>new T.Vector2(...p)),[]))t(z(P[f[0]],h-.13),z(P[f[1]],h-.13),z(P[f[2]],h-.13),HO)}
 return[...cu.values()].map(g=>{const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(g.p,3));G.setAttribute('color',new T.Float32BufferAttribute(g.c,3));G.computeVertexNormals();G.computeBoundingSphere();const m=new T.Mesh(G,mat);m.receiveShadow=true;return m})};
// copas: más oscuras por debajo y con la luz repartida como en una sola masa
export const copa=(g,b=1.2)=>{const p=g.attributes.position,q=g.attributes.normal,c=g.attributes.color,v=new T.Vector3(),w=new T.Vector3();for(let i=0;i<p.count;i++){if(c.getY(i)<=c.getX(i))continue;const t=Math.min(1,Math.max(0,(p.getY(i)-b+.3)/1.7)),f=.58+.5*t;c.setXYZ(i,c.getX(i)*f,c.getY(i)*f,c.getZ(i)*f);v.fromBufferAttribute(q,i);w.set(p.getX(i),(p.getY(i)-b)*1.1,p.getZ(i)).normalize();v.lerp(w,.2).normalize();q.setXYZ(i,v.x,v.y,v.z)}return g};
const celdas=Uint8Array.from(atob(CELDAS),c=>c.charCodeAt(0));
export function tierra(){const d=new Uint8Array(AN*AL*4);celdas.forEach((c,i)=>d.set([...PALETA[c],255],i*4));const t=new T.DataTexture(d,AN,AL,T.RGBAFormat);t.colorSpace=T.SRGBColorSpace;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return{t,ancho:AN*LADO,alto:AL*LADO}}
const V3=(x,y,z)=>new T.Vector3(x,y,z);

export function levanta({escena,alto,dVia,dCalle,dEd,dentro,zona,propia,calles,detalle,movil,cMu}){
 const dCasa=(x,y)=>URBANO.some(([a,b,c,d])=>x>a&&x<b&&y>c&&y<d)?0:dEd(x,y);
 // --- pintura del suelo, en trozos de 400 m
 const tr=new Map(),quad=(x,y,ux,uy,l,w)=>{const k=Math.floor(x/400)+','+Math.floor(y/400),o=tr.get(k)||tr.set(k,[]).get(k),n=Math.ceil(l/2.6),P=(u,v)=>{const X=x+ux*u-uy*v,Y=y+uy*u+ux*v;return[X,alto(X,-Y)+.03,-Y]};
  for(let i=0;i<n;i++){const a=-l/2+l*i/n,b=a+l/n,A=P(a,-w/2),B=P(b,-w/2),C=P(b,w/2),D=P(a,w/2);o.push(...A,...B,...C,...A,...C,...D)}};
 const placas=[[],[],[]],postes=[],señal=(t,x,y,nx,ny)=>{if(dentro(x,y,.35)||dVia(x,y)<.12)return;placas[t].push([x,y,nx,ny]);postes.push([x,y]);cMu.pon(x,y,x,y,[x-.05,y,x+.05,y])};
 let cebras=0;
 for(const [x,y,a] of CEBRAS){const ex=Math.cos(a),ey=Math.sin(a),en=v=>dVia(x-ey*v,y+ex*v)<-.1;let c=null;for(let v=0;v<3.2&&c===null;v+=.2)c=en(v)?v:en(-v)?-v:null;if(c===null)continue;let i=c,d=c;while(d-c<6&&en(d+.1))d+=.1;while(c-i<6&&en(i-.1))i-=.1;
  const w=d-i,n=Math.floor((w+.4)/1);if(n<3)continue;cebras++;const m=(i+d)/2;for(let k=0;k<n;k++){const v=m+k-(n-1)/2;quad(x-ey*v,y+ex*v,ex,ey,3.6,.5)}
  for(const s of[-1,1]){ // línea de detención y señal, cada una en el sentido de su marcha
   const v=m-s*w/4,u=-s*3;quad(x+ex*u-ey*v,y+ey*u+ex*v,-ey,ex,w/2-.35,.4);const q=m-s*(w/2+.6),z=-s*2.2;señal(2,x+ex*z-ey*q,y+ey*z+ex*q,-ex*s,-ey*s)}}
 for(const c of calles){if(c.cl!==1||c.w<6.4)continue;let r=0;for(let i=1;i<c.p.length;i++){const a=c.p[i-1],b=c.p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.5)continue;const ex=(b[0]-a[0])/L,ey=(b[1]-a[1])/L;
   for(const s of[-1,1])for(let t=0;t<L;t+=5){const l=Math.min(5,L-t),o=c.w/2-.4,x=a[0]+ex*(t+l/2)-ey*o*s,y=a[1]+ey*(t+l/2)+ex*o*s;if(dCasa(x,y)>28&&dVia(x,y)>-.6&&dVia(x,y)<.1)quad(x,y,ex,ey,l+.05,.13)}
   for(;r<L;r+=9){const x=a[0]+ex*r,y=a[1]+ey*r;if(dCasa(x,y)>28&&dVia(x,y)>-c.w/2-.5)quad(x,y,ex,ey,3.4,.13)}r-=L}}
 const mP=pintura();for(const v of tr.values()){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(v.map((_,i)=>i%3===1?1:0),3));const m=new T.Mesh(g,mP);m.receiveShadow=true;m.renderOrder=1;escena.add(m);g.computeBoundingSphere();detalle.push({m,l2:null,max:movil?160:420,c:g.boundingSphere})}
 // --- señales: las de stop y ceda el paso están donde las sitúa OpenStreetMap, vueltas hacia quien llega al cruce
 for(const [t,x,y] of SENALES){let m=1e9,o=null;for(const c of calles)if(c.cl===1||c.cl===5)c.p.forEach((b,i,p)=>{if(!i)return;const a=p[i-1],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,u=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/L/L)),d=Math.hypot(a[0]+dx*u-x,a[1]+dy*u-y);if(d<m){m=d;const f=i/(p.length-1)>.5?1:-1;o=[a[0]+dx*u,a[1]+dy*u,dx/L*f,dy/L*f,c.w]}});
  if(!o||m>8)continue;const [X,Y,ex,ey,w]=o;for(let q=w/2+.6;q<w/2+4;q+=.4){const a=X+ey*q,b=Y-ex*q;if(dVia(a,b)>.3){señal(t,a,b,-ex,-ey);break}}}
 {const c=document.createElement('canvas');c.width=384;c.height=128;const g=c.getContext('2d'),poli=(x,y,r,n,a,f)=>{g.fillStyle=f;g.beginPath();for(let i=0;i<n;i++)g.lineTo(x+Math.cos(a+i*2*Math.PI/n)*r,y+Math.sin(a+i*2*Math.PI/n)*r);g.fill()};
  poli(64,64,64,8,Math.PI/8,'#fff');poli(64,64,59,8,Math.PI/8,'#b8141c');g.fillStyle='#fff';g.font='700 42px Arial,Helvetica,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('STOP',64,67,96);
  poli(192,44,82,3,Math.PI/2,'#b8141c');poli(192,44,46,3,Math.PI/2,'#fff');
  g.fillStyle='#fff';g.fillRect(260,4,120,120);g.fillStyle='#1450a4';g.fillRect(265,9,110,110);poli(320,74,58,3,-Math.PI/2,'#fff');g.strokeStyle=g.fillStyle='#111';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(320,45,5.5,0,7);g.fill();for(const [a,b,d,e] of[[320,53,319,72],[319,72,309,92],[319,72,330,91],[320,57,309,68],[320,57,331,66]]){g.beginPath();g.moveTo(a,b);g.lineTo(d,e);g.stroke()}g.lineWidth=4;for(let i=0;i<5;i++){g.beginPath();g.moveTo(291+i*13,97);g.lineTo(287+i*13+i,101);g.stroke()}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const p=[],u=[],n=[];placas.forEach((l,k)=>{for(const [x,y,nx,ny] of l){const h=alto(x,-y)+2.35,s=.32,ex=-ny,ey=nx,X=x+nx*.04,Y=y+ny*.04,A=[X-ex*s,h-s,-Y+ey*s],B=[X+ex*s,h-s,-Y-ey*s],C=[B[0],h+s,B[2]],D=[A[0],h+s,A[2]],a=k/3,b=(k+1)/3;p.push(...A,...B,...C,...A,...C,...D);u.push(a,0,b,0,b,1,a,0,b,1,a,1);for(let i=0;i<6;i++)n.push(nx,0,-ny)}});
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(u,2));G.setAttribute('normal',new T.Float32BufferAttribute(n,3));escena.add(new T.Mesh(G,new T.MeshLambertMaterial({map:t,alphaTest:.5})));
  // dorso gris de cada placa y su poste
  const q=[];placas.forEach((l,k)=>{for(const [x,y,nx,ny] of l){const h=alto(x,-y)+2.35,ex=-ny,ey=nx,X=x+nx*.035,Y=y+ny*.035,N=k===0?8:k===1?3:4,f=k===0?Math.PI/8:k===1?-Math.PI/2:Math.PI/4,r=k===0?.31:k===1?.38:.42,oy=k===1?.1:0,P=i=>{const a=f+i*2*Math.PI/N;return[X+ex*Math.cos(a)*r,h+oy+Math.sin(a)*r,-Y-ey*Math.cos(a)*r]};for(let i=1;i<N-1;i++)q.push(...P(0),...P(i+1),...P(i))}});
  const Q=new T.BufferGeometry();Q.setAttribute('position',new T.Float32BufferAttribute(q,3));Q.computeVertexNormals();const gris=new T.MeshLambertMaterial({color:0x9a9d9f});escena.add(new T.Mesh(Q,gris));
  const m=new T.InstancedMesh(new T.CylinderGeometry(.03,.03,2.75,6).translate(0,1.33,0),gris,postes.length),M=new T.Matrix4();postes.forEach(([x,y],i)=>m.setMatrixAt(i,M.makeTranslation(x,alto(x,-y),-y)));m.castShadow=true;m.computeBoundingSphere();escena.add(m)}
 // --- tendido eléctrico: torres de celosía donde las sitúa OpenStreetMap y cables con su comba
 {const v=[],H=24,an=h=>h<15?1.7-1.2*h/15:.5-.22*(h-15)/9,viga=(a,b,r=.05)=>{const A=V3(...a),B=V3(...b),d=B.clone().sub(A).normalize(),s=V3(d.y,-d.x,.3).cross(d).normalize().multiplyScalar(r),t=s.clone().cross(d),q=[0,2.094,4.189].map(k=>s.clone().multiplyScalar(Math.cos(k)).addScaledVector(t,Math.sin(k)));for(let i=0;i<3;i++){const j=(i+1)%3,c=[A.clone().add(q[i]),A.clone().add(q[j]),B.clone().add(q[j]),B.clone().add(q[i])];for(const k of[0,2,1,0,3,2])v.push(...c[k].toArray())}};
  const E4=[[1,1],[1,-1],[-1,-1],[-1,1]],N=[-.5,3.5,7,10,12.6,15,17,19,21,22.6];for(let i=0;i<N.length-1;i++)E4.forEach(([x,z],k)=>{const a=an(N[i]),b=an(N[i+1]),[X,Z]=E4[(k+1)%4];viga([x*a,N[i],z*a],[x*b,N[i+1],z*b],.075);viga([x*a,N[i],z*a],[X*b,N[i+1],Z*b],.035);viga([X*a,N[i],Z*a],[x*b,N[i+1],z*b],.035)});
  for(const [x,z] of E4)viga([x*.3,22.6,z*.3],[0,H,0],.05);const BR=[[2.9,17],[-2.9,19],[2.9,21]];for(const [x,h] of BR)for(const s of[-1,1]){viga([0,h,s*.4],[x,h,0],.05);viga([0,h+1.1,s*.3],[x,h,0],.035)}for(const [x,h] of BR)viga([x,h,0],[x,h-1.3,0],.07);
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.computeVertexNormals();const tot=TORRES.flat().length,m=new T.InstancedMesh(G,new T.MeshLambertMaterial({color:0x8d9293}),tot),M=new T.Matrix4(),q=new T.Quaternion(),cab=[];let n=0;
  for(const L of TORRES){const F=L.map(([x,y],i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],r=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2,g=alto(x,-y);m.setMatrixAt(n++,M.compose(V3(x,g,-y),q.setFromAxisAngle(V3(0,1,0),r),V3(1,1,1)));for(const [u,w,U,W] of[[-1.7,-1.7,1.7,-1.7],[1.7,-1.7,1.7,1.7],[1.7,1.7,-1.7,1.7],[-1.7,1.7,-1.7,-1.7]])cMu.pon(x-2,y-2,x+2,y+2,[x+u,y+w,x+U,y+W]);return[...BR.map(([d,h])=>[x+Math.cos(r)*d,g+h-1.3,-y-Math.sin(r)*d]),[x,g+H,-y]]});
   for(let i=1;i<F.length;i++)for(let k=0;k<4;k++){const a=F[i-1][k],b=F[i][k],l=Math.hypot(a[0]-b[0],a[2]-b[2]),P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-l*.1*t*(1-t),a[2]+(b[2]-a[2])*t];for(let j=0;j<14;j++)cab.push(...P(j/14),...P((j+1)/14))}}
  m.computeBoundingSphere();escena.add(m);const C=new T.BufferGeometry();C.setAttribute('position',new T.Float32BufferAttribute(cab,3));escena.add(new T.LineSegments(C,new T.LineBasicMaterial({color:0x4a4f52,transparent:true,opacity:.6})))}
 // --- matas secas en el campo, los solares y las cunetas: solo existen alrededor de quien juega
 const NM=movil?380:1000,RM=movil?15:25,v=[],cl=[];for(let i=0;i<8;i++){const a=i*2.4,l=.04+.13*azar(i),h=.13+.2*azar(i+4),x=Math.cos(a),z=Math.sin(a),r=.03+.07*azar(i+9),A=[x*r-z*.009,-.03,z*r+x*.009],B=[x*r+z*.009,-.03,z*r-x*.009],C=[x*(r+l),h,z*(r+l)];for(const t of[A,B,C,B,A,C])v.push(...t);const k=.8+.35*azar(i+20);for(let q=0;q<2;q++)cl.push(k*.62,k*.62,k*.62,k*.62,k*.62,k*.62,k*1.15,k*1.15,k*1.15)}
 const gM=new T.BufferGeometry();gM.setAttribute('position',new T.Float32BufferAttribute(v,3));gM.setAttribute('normal',new T.Float32BufferAttribute(v.map((_,i)=>i%3===1?1:0),3));gM.setAttribute('color',new T.Float32BufferAttribute(cl,3));
 const mM=new T.InstancedMesh(gM,new T.MeshLambertMaterial({vertexColors:true}),NM),TO=[[.70,.61,.38],[.64,.55,.35],[.58,.55,.33],[.46,.50,.28],[.75,.67,.46]].map(c=>new T.Color(...lin(...c)));mM.frustumCulled=false;mM.receiveShadow=true;mM.count=0;mM.setColorAt(0,TO[0]);escena.add(mM);
 const M=new T.Matrix4(),q=new T.Quaternion(),Y=V3(0,1,0),paso=.95;let u=[1e9,1e9];
 // manchas: ruido suave de unos 9 m, para que las matas salgan a corros
 const man=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,s=a*a*(3-2*a),t=b*b*(3-2*b),h=(i,j)=>azar(i*3.7+j*57.3);return(h(i,j)*(1-s)+h(i+1,j)*s)*(1-t)+(h(i,j+1)*(1-s)+h(i+1,j+1)*s)*t};
 const matas=(x,y,altura)=>{mM.visible=altura<30;if(!mM.visible||Math.hypot(x-u[0],y-u[1])<6)return;u=[x,y];let n=0;for(let i=Math.floor((x-RM)/paso);i<=(x+RM)/paso;i++)for(let j=Math.floor((y-RM)/paso);j<=(y+RM)/paso&&n<NM;j++){const s=i*13.7+j*311.1,X=(i+azar(s))*paso,Y0=(j+azar(s+1))*paso,d=Math.hypot(X-x,Y0-y);if(d>RM)continue;const c=dCalle(X,Y0),cu=c>.5&&c<2.4;if(man(X/9,Y0/9)+(cu?.2:0)<.42+.4*azar(s+2))continue;if(c<(dCasa(X,Y0)<19?8:.5)||zona(X,Y0)||propia(X,Y0)||dentro(X,Y0,.3))continue;
   const e=(.6+.9*azar(s+3))*Math.min(1,(RM-d)/6+.05);mM.setMatrixAt(n,M.compose(V3(X,alto(X,-Y0),-Y0),q.setFromAxisAngle(Y,azar(s+4)*6.3),V3(e*1.25,e,e*1.25)));mM.setColorAt(n++,TO[Math.floor(azar(s+5)*5)])}mM.count=n;mM.instanceMatrix.needsUpdate=mM.instanceColor.needsUpdate=true};
 return{matas,num:{cebras,señales:postes.length,torres:TORRES.flat().length}}}
