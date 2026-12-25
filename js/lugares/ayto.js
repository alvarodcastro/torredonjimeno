// Plaza del Ayuntamiento (Plaza de la Constitución): plataforma con murete de piedra y barandilla, jardineras, fuente de chorros y salidas.
// Planta según la ortofoto del IGN; murete, fuente y salidas, según un vecino. Medidas aproximadas. Metros desde el Ayuntamiento.
// Salidas: con escalones al Bar Regina y al Ayuntamiento; a pie llano frente a la fuente, en las dos esquinas y hacia la calle Mesones.
import * as T from 'three';
import {lin,azar,dentroDe,banco} from '../base/piezas.js';
import {U} from '../base/materiales.js';
const A=[17.1,15.7],B=[20.3,2.5],C=[50.4,5.2],C2=[53.1,8.4],D2=[49.3,25.4],D=[46,27.9],BORDE=[A,B,C,C2,D2,D];
// cada lado: origen, dirección y normal hacia dentro
const lado=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[-e[1],e[0]];return{l,P:(s,v)=>[a[0]+e[0]*s+n[0]*v,a[1]+e[1]*s+n[1]*v],uv:(x,y)=>[(x-a[0])*e[0]+(y-a[1])*e[1],(x-a[0])*n[0]+(y-a[1])*n[1]],e}};
const OE=lado(A,B),SU=lado(B,C),ES=lado(C2,D2),NO=lado(D,A),JA=1.5; // JA: fondo de las jardineras
const HN=[NO.l-15.2,NO.l-12],HS=[13.4,16.8],HO=[5.4,8.6],HE=[6.2,9.4];
const ESC=[[SU,HS,1.35,4],[OE,HO,1.05,3]]; // escaleras: lado, tramo, fondo y peldaños
export const enPlaza=(x,y)=>x>16&&x<54&&y>1.5&&y<29&&dentroDe(BORDE,x,y),enZona=enPlaza;
let hB=null;const llano=(x,y)=>Math.max(.47+.0175*(x-50)+.012*(y-16),hB(x,-y)+.04);
export function altura(x,y,h){hB=h;for(const [L,[a,b],f,n]of ESC){const [s,v]=L.uv(x,y);if(s>a&&s<b&&v<f&&v>-.5){const p=L.P((a+b)/2,-.2),q=L.P((a+b)/2,f+.1),z=h(p[0],-p[1]);return z+(llano(...q)-z)*Math.min(1,Math.max(0,Math.ceil(v/f*n)/n))}}return llano(x,y)}
export const FUENTE=[44.2,15.8];
export const PALMAS=[...[4.2,9.4,14.3,21.6,28.2].map(s=>NO.P(s,.75)),...[3.2,7.6,11.4,19,22.6,27.4].map(s=>SU.P(s,.75)),[15.3,12.6]];
export const FAROLAS=[NO.P(1.6,.75),NO.P(24.4,.75),SU.P(5.4,.75),SU.P(25,.75)];
export const CICAS=[[.5,1],[1.9,.9],[3.3,1.05],[4.6,.95],[5.6,1]].map(([a,s])=>[FUENTE[0]+Math.cos(a)*3.5,FUENTE[1]+Math.sin(a)*3.5,s]);
// sobran los senderos del mapa que cruzaban la plaza
export function calles(L){for(let i=L.length-1;i>=0;i--){const c=L[i];if(c.cl===2&&c.p.some(q=>enPlaza(...q)))L.splice(i,1)}}
export function levanta({escena,trozo,caja,alto,altoB,muroSeg,movil}){hB=altoB;
 const PO=lin(.70,.66,.58),TI=lin(.33,.25,.18),K=trozo(...FUENTE),z=[0,0,0],V=(p,h)=>[p[0],h,-p[1]];
 const qd=(a,b,c,d,k)=>{K.t.tri(a,b,c,k,z);K.t.tri(a,c,d,k,z);K.t.tri(a,c,b,k,z);K.t.tri(a,d,c,k,z)};
 // murete en tramos cortos que siguen la pendiente: piedra, albardilla y, encima, barandilla de forja
 const reja=(p,q,h0,h1)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),a=V(p,llano(...p)+h0),b=V(q,llano(...q)+h0),c=V(q,llano(...q)+h1),d=V(p,llano(...p)+h1);K.r.tri(a,b,c,[1,1,1],[[0,0,1],[l,0,1],[l,1,1]]);K.r.tri(a,c,d,[1,1,1],[[0,0,1],[l,1,1],[0,1,1]])};
 const muro=(L,s0,s1,v,{alt=.42,g=.17,re=1,fo=.5}={})=>{const n=Math.max(1,Math.round((s1-s0)/.85));for(let i=0;i<n;i++){const a=s0+(s1-s0)*i/n,b=s0+(s1-s0)*(i+1)/n,t=PO.map(q=>q*(.88+.2*azar(i*3+a))),E=[[a,v-g],[b,v-g],[b,v+g],[a,v+g]].map(q=>L.P(...q)),y=E.map(p=>llano(...p)),lo=E.map((p,j)=>V(p,Math.min(altoB(p[0],-p[1]),y[j])-fo)),hi=E.map((p,j)=>V(p,y[j]+alt));
   for(let j=0;j<4;j++)qd(lo[j],lo[(j+1)%4],hi[(j+1)%4],hi[j],t);
   const F=[[a,v-g-.05],[b,v-g-.05],[b,v+g+.05],[a,v+g+.05]].map(q=>L.P(...q)),k=t.map(q=>Math.min(1,q*1.14)),f0=F.map((p,j)=>V(p,y[j]+alt)),f1=F.map((p,j)=>V(p,y[j]+alt+.09));for(let j=0;j<4;j++)qd(f0[j],f0[(j+1)%4],f1[(j+1)%4],f1[j],k);qd(...f1,k);
   const p=L.P(a,v),q=L.P(b,v);if(re)reja(p,q,alt+.07,alt+.62);muroSeg(p,q,Math.max(y[0],y[1])+alt+(re?.6:.1))}};
 const cierre=(L,s,v0,v1,o)=>{const a=L.P(s,v0),b=L.P(s,v1);muro(lado(a,b),0,Math.hypot(b[0]-a[0],b[1]-a[1]),0,o)};
 // jardinera: tierra, borde interior bajo con su barandilla y matas
 const MA=[lin(.24,.36,.14),lin(.31,.43,.17),lin(.38,.47,.20)],matas=[];
 const jardin=(L,s0,s1)=>{muro(L,s0,s1,0);muro(L,s0,s1,JA,{alt:.16,g:.1,fo:.1});cierre(L,s0+.15,.1,JA,{alt:.3,g:.12,re:0});cierre(L,s1-.15,.1,JA,{alt:.3,g:.12,re:0});const n=Math.round(s1-s0);for(let i=0;i<n;i++){const E=[[s0+(s1-s0)*i/n,.1],[s0+(s1-s0)*(i+1)/n,.1],[s0+(s1-s0)*(i+1)/n,JA],[s0+(s1-s0)*i/n,JA]].map(q=>L.P(...q)).map(p=>V(p,llano(...p)+.13));qd(...E,TI)}
  for(let i=0;i<(s1-s0)*2.2;i++){const p=L.P(s0+.5+(s1-s0-1)*azar(i+s0),.35+.85*azar(i+s1)),r=.16+.2*azar(i*1.7+s0);matas.push([p[0],llano(...p)+.13+r*.5,p[1],r,MA[i%3]])}};
 jardin(NO,0,HN[0]);jardin(NO,HN[1],NO.l);jardin(SU,0,HS[0]);jardin(SU,HS[1],SU.l);
 muro(OE,JA,HO[0],0);muro(OE,HO[1],OE.l-JA,0);muro(ES,0,HE[0],0);muro(ES,HE[1],ES.l,0);
 // escaleras metidas en la plaza, con su murete a cada lado
 for(const [L,[a,b],f,n]of ESC){const m=(a+b)/2,q=L.P(m,-.2),y0=altoB(q[0],-q[1]),p=L.P(m,f+.1),y1=llano(...p);for(let i=0;i<n;i++){const v0=f*i/n,c=L.P(m,(v0+f)/2);caja(K,c[0],c[1],y0-.5,y0+(y1-y0)*(i+1)/n+(i===n-1?.012:0),L.e[0],L.e[1],(b-a)/2,(f-v0)/2,PO.map(v=>v*(.92+.05*i)))}if(L===OE)for(const s of[a,b])cierre(L,s,0,f,{alt:.3,g:.12,re:0})}
 // canto de la plataforma en las salidas a pie llano
 BORDE.forEach((a,i)=>{const b=BORDE[(i+1)%6],n=12;for(let k=0;k<n;k++){const p=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],q=[a[0]+(b[0]-a[0])*(k+1)/n,a[1]+(b[1]-a[1])*(k+1)/n],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];if(ESC.some(([L,[s,t]])=>{const [u,v]=L.uv(...m);return Math.abs(v)<.4&&u>s-.9&&u<t+.9}))continue;qd(V(p,altoB(p[0],-p[1])-.3),V(q,altoB(q[0],-q[1])-.3),V(q,llano(...q)+.012),V(p,llano(...p)+.012),PO)}});
 // solado de losa clara con la flecha gris que apunta al Ayuntamiento, a partir de la fuente
 {const x0=16.5,y1=28.5,M=37.5,H=26.5,px=movil?18:27,c=document.createElement('canvas');c.width=M*px;c.height=H*px;const g=c.getContext('2d');g.scale(px,px);const cam=P=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]-x0,y1-p[1]));g.closePath()},li=(...P)=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]-x0,y1-p[1]));g.stroke()};
  cam(BORDE);g.save();g.clip();g.fillStyle='#c9c1b1';g.fillRect(0,0,M,H);for(let j=0;j<H/.6;j++)for(let i=0;i<M/.6;i++){const k=.93+.1*azar(i*7+j*13);g.fillStyle=`rgb(${205*k|0},${197*k|0},${181*k|0})`;g.fillRect(i*.6+.012,j*.6+.012,.576,.576)}
  g.fillStyle='#9d9b97';cam([[25,10],[38.4,16.9],[38,15.7],[28.8,11.2],[41,12.2],[40.9,11]]);g.fill();g.strokeStyle='#98948c';g.lineWidth=.16;li([18.4,14.6],[20.6,5]);for(const [x,a,b]of[[21,16.6,13.5],[24.6,17.8,13.6],[28.8,19.4,14.6],[34.6,21.6,16.4],[25.5,8.4,4.6],[28.6,8.8,4.9],[31.9,10,5.2],[38,10.6,5.6]])li([x,a],[x+(b-a)*-.12,b]);g.lineWidth=.3;g.beginPath();g.arc(FUENTE[0]-x0,y1-FUENTE[1],4.7,0,7);g.stroke();g.restore();
  g.globalCompositeOperation='destination-out';for(const [L,[a,b],f]of ESC){cam([[a,-1],[b,-1],[b,f],[a,f]].map(q=>L.P(...q)));g.fill()}
  const nx=38,ny=27,p=[],t=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=x0+M*i/nx,y=y1-H*j/ny;p.push(x,llano(x,y)+.005,-y);t.push(i/nx,1-j/ny);if(i<nx&&j<ny){const a=j*(nx+1)+i;ix.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(t,2));G.setIndex(ix);G.computeVertexNormals();const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;const m=new T.Mesh(G,new T.MeshLambertMaterial({map:tx,alphaTest:.5}));m.receiveShadow=true;escena.add(m)}
 // fuente: corro de flores rojas, vaso redondo y siete chorros, el del centro más alto
 const [X,Y]=FUENTE,g0=llano(X,Y)+.01,N=36,P=(r,a,h)=>[X+Math.cos(a)*r,g0+h,-(Y+Math.sin(a)*r)],aro=(r,q,h,k,c)=>{for(let i=0;i<N;i++){const s=i/N*6.2832,t=(i+1)/N*6.2832,a=P(r,s,h),b=P(q,s,k),d=P(q,t,k),e=P(r,t,h);K.t.tri(a,b,d,c,z);K.t.tri(a,d,e,c,z);K.t.tri(a,d,b,c,z);K.t.tri(a,e,d,c,z)}};
 const CL=lin(.80,.76,.67);aro(4.05,4.05,-.35,.2,CL);aro(4.05,3.88,.2,.2,CL);aro(3.88,3.0,.15,.17,TI);aro(3.05,3.05,-.1,.56,CL);aro(3.12,2.74,.56,.56,lin(.88,.85,.77));aro(2.74,2.74,.56,.3,CL);aro(2.74,0,.44,.44,lin(.42,.66,.72));
 for(let i=0;i<16;i++)muroSeg([X+Math.cos(i*.3927)*3.95,Y+Math.sin(i*.3927)*3.95],[X+Math.cos((i+1)*.3927)*3.95,Y+Math.sin((i+1)*.3927)*3.95],g0+.56);
 for(let i=0;i<(movil?150:300);i++){const a=azar(i)*6.2832,r=3.14+.68*azar(i+.5),k=azar(i*1.3);matas.push([X+Math.cos(a)*r,g0+.2+.12*azar(i+.2),Y+Math.sin(a)*r,.075+.06*azar(i+.7),k<.72?lin(.78,.07+.05*k,.09):k<.8?lin(.88,.46,.52):MA[i%3]])}
 {const m=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial(),matas.length),M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),c=new T.Color();matas.forEach(([x,h,y,r,k],i)=>{m.setMatrixAt(i,M.compose(new T.Vector3(x,h,-y),q.setFromEuler(e.set(i,i*2.1,0)),new T.Vector3(r,r*.85,r)));m.setColorAt(i,c.setRGB(...k))});m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();escena.add(m)}
 {const n=movil?700:1500,a=new Float32Array(n*4),b=new Float32Array(n*3);for(let i=0;i<n;i++){const c=i%9,t=azar(i)*6.283,w=c>5?0:c*1.0472+.3,r=c>5?0:1.75,vy=c>5?7.4+azar(i+3)*.5:5.5+azar(i+3)*.4,d=c>5?.2:.13;a.set([X+Math.cos(w)*r,g0+.45,-(Y+Math.sin(w)*r),azar(i+.5)],i*4);b.set([Math.cos(t)*d*azar(i+4),vy,Math.sin(t)*d*azar(i+4)],i*3)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));G.setAttribute('aO',new T.BufferAttribute(a,4));G.setAttribute('aV',new T.BufferAttribute(b,3));G.boundingSphere=new T.Sphere(new T.Vector3(X,g0+2,-Y),5);
  escena.add(new T.Points(G,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:U.tiempo,no:U.noche},vertexShader:`attribute vec4 aO;attribute vec3 aV;uniform float t;varying float f;void main(){float D=aV.y/4.9,k=fract(t/D+aO.w)*D;vec3 p=aO.xyz+aV*k;p.y-=4.9*k*k;f=1.-k/D*.45;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(64./-m.z,1.,13.);}`,fragmentShader:`uniform float no;varying float f;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(vec3(.95,.98,1.)*(1.-.5*no),.62*f*(1.-d));}`})))}
 // bancos junto a las jardineras y palmera del lado del Ayuntamiento, en su alcorque
 for(const [L,s]of[[SU,9.4],[SU,20.6],[NO,6.6],[NO,25.8]]){const p=L.P(s,JA+.75);banco({trozo,caja,alto,muroSeg},p[0],p[1],Math.atan2(L.e[1],L.e[0])+Math.PI)}
}
