// Terrazas cubiertas de los bares, en la calzada: Tapa's Bar Cachorro, Bar El Olivo y Restaurante Bar Patín.
// Medidas y colores a ojo. Solo el nombre del bar, sin las marcas de bebida de los toldos.
import * as T from 'three';
const NE=[.035,.035,.038],BL=[.85,.85,.83],VI=[.36,.39,.40];
// a, b: esquinas de la fachada vistas desde la calle, de izquierda a derecha. u: tramos a lo largo de ella, en metros; v: fondo, hacia la calle
// franjas: vinilo translúcido a rayas; si no, banda corrida arriba. sitio: color de las sillas
const LISTA=[
 {n:"TAPA'S BAR CACHORRO",a:[918.7,-299.61],b:[913.43,-296.56],u:[[-5.6,.2],[.5,6.3]],v:[3.3,5.7],franjas:1,poste:NE,sitio:[.60,.19,.05],mesa:[.5,.5,.5]},
 {n:'BAR EL OLIVO',a:[949.59,-317.5],b:[939.41,-311.6],u:[[6.2,11.9]],v:[3.3,5.7],poste:BL,sitio:[.48,.03,.03],mesa:[.16,.09,.05]},
 {n:'RESTAURANTE BAR PATÍN',a:[477.16,-258.87],b:[467.57,-255.41],u:[[-3.4,2.8],[2.8,9]],v:[2.4,4.5],poste:NE,sitio:[.62,.63,.63],mesa:[.72,.72,.70]}];
for(const t of LISTA){const L=Math.hypot(t.b[0]-t.a[0],t.b[1]-t.a[1]);t.e=[(t.b[0]-t.a[0])/L,(t.b[1]-t.a[1])/L];t.P=(u,v)=>[t.a[0]+t.e[0]*u+t.e[1]*v,t.a[1]+t.e[1]*u-t.e[0]*v];t.Q=(x,y)=>{const X=x-t.a[0],Y=y-t.a[1];return[X*t.e[0]+Y*t.e[1],X*t.e[1]-Y*t.e[0]]}}
// sin coches aparcados dentro ni pegados
export const enPlaza=(x,y)=>LISTA.some(t=>{const [u,v]=t.Q(x,y);return u>t.u[0][0]-2.8&&u<t.u[t.u.length-1][1]+2.8&&v>0&&v<t.v[1]+1.4});
export function levanta({escena,trozo,caja,alto,muroSeg}){
 const pos=[],uv=[],nor=[],N=LISTA.length;
 LISTA.forEach((t,n)=>{const {e,P,v:[v0,v1]}=t;
  for(const [u0,u1] of t.u){const K=trozo(...P((u0+u1)/2,v0)),g=(u,v)=>{const p=P(u,v);return alto(p[0],-p[1])},s=(u1-u0)/2,m=(u0+u1)/2,f=(v1-v0)/2,w=(v0+v1)/2,
    base=Math.max(g(u0,v0),g(u1,v0),g(u0,v1),g(u1,v1)),bajo=Math.min(g(u0,v0),g(u1,v0),g(u0,v1),g(u1,v1))-.1,
    k=(u,v,y0,y1,a,b,c)=>{const p=P(u,v);caja(K,p[0],p[1],y0,y1,e[0],e[1],a,b,c)},tri=(a,b,c,col)=>{K.t.tri(a,b,c,col,[0,0,0]);K.t.tri(a,c,b,col,[0,0,0])},pt=(u,v,y)=>{const p=P(u,v);return[p[0],y,-p[1]]};
   // paneles: chapa negra abajo y vinilo por encima, delante y en los dos costados
   const panel=(u,v,a,b)=>{k(u,v,bajo,base+.8,a,b,NE);k(u,v,base+1.68,base+1.74,a,b,NE);if(t.franjas)for(let i=0;i<5;i++)k(u,v,base+.9+i*.15,base+.98+i*.15,a*.98,b*.98,VI);else k(u,v,base+1.5,base+1.68,a,b,NE)};
   panel(m,v1,s,.03);panel(u0,w,.03,f);panel(u1,w,.03,f);
   for(const u of[u0,m,u1])k(u,v1,bajo,base+2.45,.05,.05,t.poste);for(const u of[u0,u1])k(u,v0,g(u,v0)-.1,base+2.95,.05,.05,t.poste);
   // cubierta de lona inclinada hacia la calle, con faldón y filo claro
   const A=pt(u0-.12,v0-.1,base+2.98),B=pt(u1+.12,v0-.1,base+2.98),C=pt(u1+.12,v1+.12,base+2.5),D=pt(u0-.12,v1+.12,base+2.5);tri(A,D,C,NE);tri(A,C,B,NE);
   k(m,v1+.12,base+2.12,base+2.5,s+.12,.015,NE);k(m,v1+.125,base+2.5,base+2.54,s+.12,.02,BL);for(const u of[u0-.12,u1+.12])k(u,w,base+2.12,base+2.5,.015,f+.12,NE);
   // nombre en el faldón
   {const h=.3,a=Math.min(s*.85,1.7),q=[[m-a,base+2.16],[m+a,base+2.16],[m+a,base+2.16+h],[m-a,base+2.16+h]].map(([u,y])=>pt(u,v1+.15,y));for(const i of[0,1,2,0,2,3]){pos.push(...q[i]);uv.push(i===1||i===2?1:0,1-(n+(i<2?1:0))/N);nor.push(e[1],0,e[0])}}
   // mesas con cuatro sillas
   const M=Math.max(2,Math.round((u1-u0)/2));for(let i=0;i<M;i++){const u=u0+(i+.5)*(u1-u0)/M,y=g(u,w);k(u,w,y,y+.72,.05,.05,t.poste);k(u,w,y+.72,y+.76,.36,.36,t.mesa);
    for(const [a,b] of[[-1,0],[1,0],[0,-1],[0,1]]){const x=u+a*.56,z=w+b*.72;k(x,z,y+.42,y+.47,.2,.2,t.sitio);k(x+a*.19,z+b*.19,y+.05,y+.86,a?.02:.2,b?.02:.2,t.sitio)}}
   // se entra por el lado de la acera
   muroSeg(P(u0,v1),P(u1,v1));muroSeg(P(u0,v0),P(u0,v1));muroSeg(P(u1,v0),P(u1,v1));for(let i=0;i<M;i++){const u=u0+(i+.5)*(u1-u0)/M;muroSeg(P(u-.6,w),P(u+.6,w))}
  }});
 const c=document.createElement('canvas');c.width=512;c.height=64*N;const g=c.getContext('2d');g.fillStyle='#1b1b1d';g.fillRect(0,0,512,64*N);g.fillStyle='#f0eee8';g.textAlign='center';g.textBaseline='middle';g.font='700 40px Arial,Helvetica,sans-serif';LISTA.forEach((t,n)=>g.fillText(t.n,256,64*n+34,490));
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setAttribute('normal',new T.Float32BufferAttribute(nor,3));escena.add(new T.Mesh(G,new T.MeshLambertMaterial({map:t})));
}
