// Memoria: los móviles cierran la página si crece demasiado. Aquí se arman las mallas grandes sin repetir vértices y,
// al terminar de cargar, se sube todo a la gráfica de una vez y se suelta la copia que queda en el navegador.
import * as T from 'three';
// lista de números que crece sola, sin pasar por matrices corrientes (ocupan más del doble)
const crece=(a,n)=>{const b=new a.constructor(Math.max(n,Math.ceil(a.length*1.5)));b.set(a);return b};
export class Malla{
 constructor(...at){this.at=at;this.vacia()}
 vacia(){this.nv=this.ni=0;this.P=new Float32Array(96);this.N=new Int8Array(128);this.C=new Float32Array(96);this.I=new Uint32Array(96);this.X=this.at.map(([k,s])=>({k,s,v:new Float32Array(32*s)}))}
 get p(){return{length:this.ni}}
 vert(P,nx,ny,nz,col,ex,i){let n=this.nv;const X=this.X;
  // los dos triángulos de una pared comparten dos esquinas: si una de las últimas es igual en todo, se usa esa
  for(let q=n-1;q>=0&&q>=n-4;q--){const a=q*3,b=q*4;if(this.P[a]!==Math.fround(P[0])||this.P[a+1]!==Math.fround(P[1])||this.P[a+2]!==Math.fround(P[2])||this.N[b]!==nx||this.N[b+1]!==ny||this.N[b+2]!==nz||this.C[a]!==Math.fround(col[0])||this.C[a+1]!==Math.fround(col[1])||this.C[a+2]!==Math.fround(col[2]))continue;let ig=true;for(let j=0;ig&&j<X.length;j++){const e=Array.isArray(ex[j][0])?ex[j][i]:ex[j],{s,v}=X[j];for(let k=0;k<s;k++)if(v[q*s+k]!==Math.fround(e[k])){ig=false;break}}if(ig)return q}
  if((n+1)*3>this.P.length){this.P=crece(this.P,n*3+3);this.C=crece(this.C,n*3+3)}if((n+1)*4>this.N.length)this.N=crece(this.N,n*4+4);
  this.P.set(P,n*3);this.C.set(col,n*3);this.N[n*4]=nx;this.N[n*4+1]=ny;this.N[n*4+2]=nz;
  for(let j=0;j<X.length;j++){const x=X[j],e=Array.isArray(ex[j][0])?ex[j][i]:ex[j];if((n+1)*x.s>x.v.length)x.v=crece(x.v,(n+1)*x.s);for(let k=0;k<x.s;k++)x.v[n*x.s+k]=e[k]}
  this.nv++;return n}
 tri(A,B,C,col,...ex){const ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx,l=Math.hypot(x,y,z)||1,nx=Math.round(x/l*127),ny=Math.round(y/l*127),nz=Math.round(z/l*127);
  if(this.ni+3>this.I.length)this.I=crece(this.I,this.ni+3);const a=this.vert(A,nx,ny,nz,col,ex,0),b=this.vert(B,nx,ny,nz,col,ex,1),c=this.vert(C,nx,ny,nz,col,ex,2);this.I[this.ni++]=a;this.I[this.ni++]=b;this.I[this.ni++]=c}
 malla(mat){const g=new T.BufferGeometry(),n=this.nv,co=new Uint16Array(n*4);for(let i=0;i<n;i++)for(let k=0;k<3;k++)co[i*4+k]=Math.round(Math.min(1,Math.max(0,this.C[i*3+k]))*65535);
  g.setAttribute('position',new T.BufferAttribute(this.P.slice(0,n*3),3));g.setAttribute('normal',new T.BufferAttribute(this.N.slice(0,n*4),4,true));
  let mx=0;for(let i=0;i<n*3;i++)mx=Math.max(mx,this.C[i]);g.setAttribute('color',mx>1?new T.BufferAttribute(this.C.slice(0,n*3),3):new T.BufferAttribute(co,4,true));
  for(const x of this.X)g.setAttribute(x.k,new T.BufferAttribute(x.v.slice(0,n*x.s),x.s));g.setIndex(new T.BufferAttribute(n<65536?new Uint16Array(this.I.subarray(0,this.ni)):this.I.slice(0,this.ni),1));this.vacia();
  const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=true;m.matrixAutoUpdate=false;return m}}

const suelta=function(){this.array=null},medir=location.hash==='#medir'; // con #medir en la dirección no se suelta nada, para herramientas/saltos.js
const texturas=(o,f)=>{for(const m of[].concat(o.material||[])){const v=t=>{if(t?.isTexture&&t.version>0)f(t)};for(const k in m)v(m[k]);for(const u of[m.uniforms,m.userData?.u])for(const k in u||{})v(u[k]?.value)}};
// Sube a la gráfica los dibujos hechos en un lienzo y suelta el lienzo. En el móvil los grandes se guardan más pequeños.
// Se llama tras levantar cada lugar, para que nunca haya muchos lienzos a la vez. Quien dibuje después en el mismo lienzo no debe pasar por aquí.
const hechas=new WeakSet();
export function imagenes(R,escena,movil){const L=new Set();
 escena.traverse(o=>texturas(o,t=>{if(hechas.has(t))return;hechas.add(t);const c=t.image;if(!(c instanceof HTMLCanvasElement)||c.width<2)return;
  if(movil&&!t.userData.entera&&c.width*c.height>3e5&&t.wrapS!==T.RepeatWrapping){const k=.7,m=document.createElement('canvas');m.width=Math.round(c.width*k);m.height=Math.round(c.height*k);const g=m.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,0,m.width,m.height);t.image=m;L.add(m)}
  R.initTexture(t);L.add(c)}));for(const c of L)c.width=c.height=1}
// Dibuja una vez toda la escena, sin gastar en pintarla, para que cada malla y cada imagen suba ya a la gráfica; así andar no
// pide memoria nueva. Después suelta los datos que solo servían para subirlos.
export function sube(R,escena,cam,movil){
 const M=[],G=new Set(),pad=[];escena.updateMatrixWorld();imagenes(R,escena,movil);
 escena.traverse(o=>{if(!o.geometry)return;const g=o.geometry;M.push([o,o.visible,o.frustumCulled]);if(!G.has(g)){G.add(g);if(!g.boundingSphere)g.computeBoundingSphere()}texturas(o,t=>R.initTexture(t))});
 for(const g of G){g.r0=g.drawRange.count;g.drawRange.count=0;for(const a of[g.index,...Object.values(g.attributes)])if(a&&!a.isInterleavedBufferAttribute&&!a.isInstancedBufferAttribute&&a.usage===T.StaticDrawUsage&&a.version===0&&!medir)a.onUpload(suelta)}
 for(const [o]of M){o.visible=true;o.frustumCulled=false;for(let p=o.parent;p;p=p.parent)if(!p.visible){pad.push(p);p.visible=true}}
 R.shadowMap.needsUpdate=true;R.render(escena,cam);
 for(const p of pad)p.visible=false;for(const [o,v,f]of M){o.visible=v;o.frustumCulled=f}for(const g of G){g.drawRange.count=g.r0;delete g.r0}}
