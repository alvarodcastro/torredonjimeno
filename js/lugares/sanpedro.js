// Plaza de San Pedro: terraza con muro de granito y escalones, palmera, arbolitos, farola y bancos.
// Planta según la ortofoto del IGN y el Catastro; medidas aproximadas. Metros desde el Ayuntamiento.
import * as T from 'three';
import {lin,azar,dentroDe,banco} from '../base/piezas.js';
// contorno: esquina oeste, callejón, fondo junto a la casa blanca y lado de la calle de la iglesia
const A=[-26,-52.3],D=[-14.1,-40.7],E=[-8.9,-46.4],F=[-6.2,-49.9],F2=[-6.6,-53.2],G=[-23.9,-56.6];
const LU=Math.hypot(F2[0]-G[0],F2[1]-G[1]),S=[(F2[0]-G[0])/LU,(F2[1]-G[1])/LU],N=[-S[1],S[0]],W0=3.7,W1=5.5,FO=1.7,PASOS=5;
const Q=(u,v)=>[G[0]+S[0]*u+N[0]*v,G[1]+S[1]*u+N[1]*v],BORDE=[A,D,E,F,F2,G];
const enCaja=(x,y)=>x>-27&&x<-5&&y>-58&&y<-39.5;
export const enZona=(x,y)=>enCaja(x,y)&&dentroDe(BORDE,x,y);
let cota=null;const alta=h=>cota??=h(D[0],-D[1])+.1;
export function altura(x,y,h){const t=alta(h),u=(x-G[0])*S[0]+(y-G[1])*S[1],v=(x-G[0])*N[0]+(y-G[1])*N[1];
 if(u>W0&&u<W1&&v<FO){const p=Q((W0+W1)/2,-.1),b=h(p[0],-p[1]);return b+(t-b)*Math.min(1,Math.max(0,Math.ceil(v/FO*PASOS)/PASOS))}return t}
export const enPlaza=(x,y)=>x>-31&&x<-3&&y>-59.5&&y<-39.5,sinArbol=enZona;
export const ARBOLES=[[-16.4,-44.6,.62],[-19.6,-48,.5],[-8.6,-49.6,.52],[-10.8,-51.7,.6]],PALMERA=[-13.2,-48],FAROLAS=[[-18.6,-52.2]];
export const COCHES=[[-15.6,-57.3,.19],[-7.6,-55.6,.19],[-26.7,-55.9,-1.18],[-28.4,-51.6,-1.18]];
// la calzada es de adoquín, y sobran los pasos peatonales que cruzaban la terraza
export function calles(L,nombres){for(let i=L.length-1;i>=0;i--){const c=L[i];if(c.cl===2&&c.p.some(q=>enZona(...q))){L.splice(i,1);continue}if(/Plaza de San Pedro/.test(nombres[c.n]||''))c.cl=5}}
export function levanta({escena,trozo,caja,alto,altoB,muroSeg}){
 const t=alta(altoB),PO=lin(.66,.65,.62),TI=lin(.32,.24,.17),VE=[lin(.24,.36,.14),lin(.30,.43,.17),lin(.36,.47,.20)],K=trozo(-16,-50);
 const lona=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'));const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.wrapS=x.wrapT=T.RepeatWrapping;x.anisotropy=8;return x};
 const malla=(p,u,m)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.computeVertexNormals();const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;escena.add(o)};
 // sillarejo de granito: hiladas irregulares de piezas grises con la junta hundida
 const piedra=new T.MeshLambertMaterial({side:T.DoubleSide,map:lona(512,g=>{g.fillStyle='#7a7770';g.fillRect(0,0,512,512);const al=[92,76,98,82,88,76];let y=0,k=1;for(const h of al){let x=0;const L=[];while(x<512){let w=70+90*azar(k++);if(512-x-w<60)w=512-x;L.push([x,w]);x+=w}for(const [x,w]of L){const v=134+52*azar(k++),c=azar(k++);g.fillStyle=`rgb(${v+6*c|0},${v+3*c|0},${v-6*c|0})`;g.beginPath();g.roundRect(x+3,y+3,w-6,h-6,7);g.fill();for(let i=0;i<w*h/26;i++){k++;g.fillStyle=azar(k)<.5?'rgba(255,255,250,.10)':'rgba(20,20,24,.13)';g.fillRect(x+4+azar(k+.3)*(w-11),y+4+azar(k+.6)*(h-11),3,3)}g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x+7,y+4,w-14,3);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x+7,y+h-8,w-14,3)}y+=h}})});
 const mp=[],mu=[];let largo=0;
 let vez=0;const muro=(a0,b0,ea=.17,eb=.17)=>{const l0=Math.hypot(b0[0]-a0[0],b0[1]-a0[1]),ex=(b0[0]-a0[0])/l0,ey=(b0[1]-a0[1])/l0,a=[a0[0]-ex*ea,a0[1]-ey*ea],b=[b0[0]+ex*eb,b0[1]+ey*eb],l=l0+ea+eb,g=Math.min(altoB(a[0],-a[1]),altoB(b[0],-b[1]))-.4,y=t+.42+.003*(vez++%3),m=2;for(const s of[-.17,.17]){const P=(q,h)=>[q[0]-ey*s,h,-(q[1]+ex*s)],c=[[a,g,0],[b,g,l],[b,y,l],[a,g,0],[b,y,l],[a,y,0]];for(const [q,h,d]of c){mp.push(...P(q,h));mu.push((largo+d)/m,h/m)}}
  largo+=l;const n=Math.max(1,Math.round(l/1.1));for(let i=0;i<n;i++){const k=(i+.5)/n;caja(K,a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,y,y+.12,ex,ey,l/n/2-.004+.03,.25,PO.map(v=>v*(.93+.12*azar(i+l))))}muroSeg(a0,b0)};
 muro(A,D);muro(D,E);muro(E,F);muro(F,F2);muro(F2,Q(W1,0));muro(Q(W0,0),G);muro(G,A);muro(Q(W1,0),Q(W1,FO),-.17,0);muro(Q(W0,FO),Q(W0,0),0,-.17);malla(mp,mu,piedra);
 // escalones metidos en el muro
 {const p=Q((W0+W1)/2,-.1),b=altoB(p[0],-p[1]);for(let i=0;i<PASOS;i++){const v0=FO*i/PASOS,c=Q((W0+W1)/2,(v0+FO)/2);caja(K,c[0],c[1],b-.4,b+(t-b)*(i+1)/PASOS,S[0],S[1],(W1-W0)/2-.17,(FO-v0)/2,PO.map(v=>v*(.9+.05*i)))}}
 // suelo de losa clara, con el hueco de los escalones
 {const R=[A,G,Q(W0,0),Q(W0,FO),Q(W1,FO),Q(W1,0),F2,F,E,D],V=R.map(q=>new T.Vector2(...q)),p=[],u=[];for(const f of T.ShapeUtils.triangulateShape(V,[])){let [a,b,c]=f.map(i=>R[i]);if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<0)[b,c]=[c,b];for(const q of[a,b,c]){p.push(q[0],t,-q[1]);u.push((q[0]*S[0]+q[1]*S[1])/1.6,(q[0]*N[0]+q[1]*N[1])/1.6)}}
  malla(p,u,new T.MeshLambertMaterial({map:lona(512,g=>{for(let j=0;j<4;j++)for(let i=0;i<4;i++){const k=.94+.09*azar(i*5+j*3);g.fillStyle=`rgb(${200*k|0},${190*k|0},${172*k|0})`;g.fillRect(i*128,j*128,128,128)}for(let i=0;i<5200;i++){g.fillStyle=azar(i)<.5?'rgba(255,255,255,.12)':'rgba(70,60,50,.12)';g.fillRect(azar(i+.3)*512,azar(i+.6)*512,2.5,2.5)}g.strokeStyle='rgba(96,86,74,.6)';g.lineWidth=3;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,512);g.moveTo(0,i*128);g.lineTo(512,i*128);g.stroke()}})}))}
 // parterres: el de la palmera y los tres cuadros del lado oeste
 const ic=new T.IcosahedronGeometry(1,1).attributes.position,mata=(x,y,r,k)=>{const c=VE[k%3],q=i=>{const X=ic.getX(i),Y=ic.getY(i),Z=ic.getZ(i),j=.8+.36*azar(Math.round(X*50)+Math.round(Y*50)*3+Math.round(Z*50)*7+k);return[x+X*r*j,t+r*.55+Y*r*j*.8,-y+Z*r*j]};for(let i=0;i<ic.count;i+=3)K.t.tri(q(i),q(i+1),q(i+2),c.map(v=>v*(.7+.55*azar(i+k))),[0,0,0])};
 [[-13,-48.4,2.3,2,26],[-23.7,-52.9,.8,.8,5],[-21.3,-51.2,.8,.8,5],[-21.9,-54,.8,.55,4]].forEach(([x,y,a,b,n],j)=>{const k=(u,v,y0,y1,l,w,c)=>caja(K,x+S[0]*u+N[0]*v,y+S[1]*u+N[1]*v,t+y0,t+y1,S[0],S[1],l,w,c);k(0,0,-.05,.07,a,b,TI);for(const s of[-1,1]){k(0,s*b,-.05,.14,a+.07,.07,PO);k(s*a,0,-.05,.14,.07,b,PO)}
  for(let i=0;i<n;i++){const u=(azar(i*3+j)-.5)*2*(a-.4),v=(azar(i*7+j)-.5)*2*(b-.35);mata(x+S[0]*u+N[0]*v,y+S[1]*u+N[1]*v,j?.3+.18*azar(i+j):.36+.4*azar(i+j),i+j*5)}
  const c=[[-a,-b],[a,-b],[a,b],[-a,b]].map(([u,v])=>[x+S[0]*u+N[0]*v,y+S[1]*u+N[1]*v]);c.forEach((p,i)=>muroSeg(p,c[(i+1)%4]))});
 // palmera canaria: tronco corto y grueso con las tabas marcadas y copa ancha de hojas arqueadas
 {const [x,y]=PALMERA,z=[0,0,0],H=3.1,nv=13,na=11,TA=lin(.40,.30,.21),HO=[lin(.25,.36,.13),lin(.33,.44,.17),lin(.42,.50,.22)];const at=(i,j)=>{const k=i/nv,a=(j+(i%2)*.5)/na*6.2832,r=.36+.1*Math.pow(k,3)+(i%2?.035:0);return[x+Math.cos(a)*r,t+H*k,-y+Math.sin(a)*r]};for(let i=0;i<nv;i++)for(let j=0;j<na;j++){const a=at(i,j),b=at(i,j+1),c=at(i+1,j+1),d=at(i+1,j),q=TA.map(v=>v*(.7+.55*azar(i*13+j)));K.t.tri(a,c,b,q,z);K.t.tri(a,d,c,q,z)}
  const n=54;for(let i=0;i<n;i++){const a=i*2.39996,e=1.35-1.75*Math.pow(i/n,.8),L=2.5+.5*azar(i),c=HO[i%3],co=Math.cos(a),si=Math.sin(a),m=8,eje=[];let r=.1,h=H+.1,g=e;for(let k=0;k<=m;k++){eje.push([r,h]);r+=Math.cos(g)*L/m;h+=Math.sin(g)*L/m;g-=.2}
   for(let k=0;k<m;k++)for(const s of[1,-1]){const A=eje[k],B=eje[k+1],w=.42*Math.sin(Math.PI*Math.min(1,.18+.82*(k+.5)/m)),P=(q,w,b)=>[x+co*q[0]-si*w*s,t+q[1]-b,-(y+si*q[0]+co*w*s)],f=q=>[A[0]+(B[0]-A[0])*q,A[1]+(B[1]-A[1])*q];for(let u=0;u<3;u++){const p=P(f(u/3),0,0),q=P(f((u+.75)/3),0,0),o=P([f(u/3)[0]+(B[0]-A[0])*.9,f(u/3)[1]+(B[1]-A[1])*.9],w,w*.45),v=c.map(v=>v*(.72+.5*azar(i*7+k*3+u)));K.t.tri(p,q,o,v,z);K.t.tri(p,o,q,v,z)}}}muroSeg([x-.3,y],[x+.3,y])}
 // alcorques, bancos y papelera
 for(const [x,y]of ARBOLES)caja(K,x,y,t-.05,t+.012,S[0],S[1],.5,.5,TI);
 const r=Math.atan2(S[1],S[0]);for(const [x,y,a]of[[-17.6,-49.6,r+1.57],[-13.6,-52.2,r],[-9.6,-47.5,r-2.36]])banco({trozo,caja,alto,muroSeg},x,y,a);
 {const c=lin(.12,.30,.18),x=-16.6,y=-52.9;caja(K,x,y,t,t+.3,1,0,.03,.03,c);caja(K,x,y,t+.3,t+.85,1,0,.2,.2,c);caja(K,x,y,t+.85,t+.89,1,0,.23,.23,c);muroSeg([x-.15,y],[x+.15,y])}
}
