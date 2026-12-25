// Mercadillo de los domingos en el paseo del parque municipal: puestos con toldo, ropa, fruta, calzado y menaje, y las furgonetas detrás.
// Horario y clase de puestos: mercadillosemanal.com (domingos, de 9 a 14 h). La colocación de los puestos es orientativa.
// No existe hasta que se monta por primera vez: el resto de los días no gasta nada.
import * as T from 'three';
import {lin,azar} from '../base/piezas.js';
import {coche} from '../vida.js';
import {carroceria} from '../base/materiales.js';
import {punto,huecoSeto} from './parque.js';
export const CENTRO=punto(62,0);
export const abierto=(f=new Date())=>f.getDay()===0&&f.getHours()>=9&&f.getHours()<14;
const hex=t=>lin(...[1,3,5].map(k=>parseInt(t.slice(k,k+2),16)/255));
const TOLDO=[['#2f6db5','#f2f0e8'],['#2e7d4f','#f2f0e8'],['#c23a34','#f2f0e8'],['#e8b93a','#e8b93a'],['#7f2734','#7f2734'],['#e9e1cc','#e9e1cc'],['#2f8d9a','#f2f0e8'],['#e07b2e','#f2f0e8'],['#34508c','#34508c'],['#5f8f3a','#e8e4c8']].map(p=>p.map(t=>hex(t).map((v,i,c)=>v*.84+.16*(c[0]+c[1]+c[2])/3)));
const ROPA=['#c8323c','#1f3f7a','#f0ede6','#22242a','#e6a63a','#6a8f5a','#b06a9c','#7aa7cf','#8a5a3a','#d9d2c0','#d8688a','#4a4f5a','#2f8074'].map(hex);
const FRUTA=['#e8862a','#c4302b','#7fa53a','#e9c53a','#5a2f5a','#b9c85a','#d8542e','#8a4a2a'].map(hex);
let G0=null,muros=[];
// quita y pon: grupo de escena y paredes de los puestos
export function pon(si,o){if(si&&!G0){[G0,muros]=monta(o);o.escena.add(G0)}if(!G0||G0.visible===si&&G0.userData.puesto===si)return;G0.visible=si;G0.userData.puesto=si;
 for(const s of muros){const [a,b,c,d]=s,x0=Math.min(a,c)-.5,x1=Math.max(a,c)+.5,y0=Math.min(b,d)-.5,y1=Math.max(b,d)+.5;if(si)o.cMu.pon(x0,y0,x1,y1,s);else for(const x of[x0,(x0+x1)/2,x1])for(const y of[y0,(y0+y1)/2,y1]){const l=o.cMu.en(x,y),i=l.indexOf(s);if(i>=0)l.splice(i,1)}}}
function monta({alto,detalle,movil}){
 const G=new T.Group(),W=[],GR=lin(.66,.67,.69),MD=lin(.55,.42,.28),NG=lin(.10,.10,.11),Y=new T.Vector3(0,1,0),X=new T.Vector3(1,0,0),M=new T.Matrix4(),q=new T.Quaternion(),q2=new T.Quaternion(),co=new T.Color();
 const gc=new T.BoxGeometry(1,1,1),gb=new T.IcosahedronGeometry(1,1),gt=new T.CylinderGeometry(1,1,1,10),mt=new T.MeshLambertMaterial(),ml=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 const T0=[],LE=[];for(const s of[-1,1])for(let k=0;k<26;k++){const t=7+6.6*(k+.5)+(s>0?1.6:0);if(t>171||[46,92,137].some(c=>Math.abs(t-c)<3.6)||azar(k*3+s+2)<.07)continue;T0.push([t,s,k])}
 const cajon=new Map();
 for(const [t,s,k]of T0){const n=k*2+(s>0?1:0),z=Math.floor(t/30),B=cajon.get(z)||cajon.set(z,{c:[],b:[],t:[],p:[],k:[],f:[]}).get(z),an0=punto(t,s*4.95),e=[an0[2],an0[3]],d=[e[1]*s,-e[0]*s],O=[an0[0],an0[1]],h=alto(O[0],-O[1]);
  // u: a lo largo del puesto; v: hacia el pasillo; y: desde el suelo
  const P=(u,v)=>[O[0]+e[0]*u+d[0]*v,O[1]+e[1]*u+d[1]*v],an=Math.atan2(e[1],e[0]),m=(L,u,v,y,a,b,c,col,gi=0,in_=0)=>{const p=P(u,v);L.push([p[0],h+y,-p[1],an+gi,a,b,c,col,in_*s])},cj=(...a)=>m(B.c,...a);
  const w=2.25+.35*azar(n),TO=TOLDO[Math.floor(azar(n*1.7+4)*TOLDO.length)],cl=n%9===4?'comida':['ropa','fruta','ropa','calzado','menaje','ropa','fruta'][Math.floor(azar(n*2.3)*7)];
  // armazón y toldo a rayas, con faldón
  for(const u of[-w,w])for(const [v,y]of[[1,2.45],[-1.05,2.15]])cj(u,v,y/2-.1,.045,y+.2,.045,GR);for(const [v,y]of[[1,2.45],[-1.05,2.15]])cj(0,v,y,2*w,.04,.04,GR);
  const tri=(L,c)=>{for(const i of[0,1,2,0,2,3]){const [u,v,y]=L[i],p=P(u,v);B.p.push(p[0],h+y,-p[1]);B.k.push(...c)}},N=Math.round(2*w/.34);
  for(let i=0;i<N;i++){const a=-w-.12+(2*w+.24)*i/N,b=-w-.12+(2*w+.24)*(i+1)/N,c=TO[i%2],k2=.93+.1*azar(i+n);const cc=c.map(v=>v*k2);tri([[a,1.42,2.38],[b,1.42,2.38],[b,.1,2.62],[a,.1,2.62]],cc);tri([[a,.1,2.62],[b,.1,2.62],[b,-1.22,2.2],[a,-1.22,2.2]],cc);tri([[a,1.42,2.12+.03*(i%2)],[b,1.42,2.12+.03*(i%2)],[b,1.42,2.38],[a,1.42,2.38]],cc)}
  if(azar(n+.3)<.45)tri([[-w,-1.1,.25],[w,-1.1,.25],[w,-1.1,2.16],[-w,-1.1,2.16]],TO[1].map(v=>v*.86));
  const mesa=(v,y,l,f,c=MD)=>{cj(0,v,y-.03,2*l,.05,f,c);tri([[-l,v+f/2+.01,y-.02],[l,v+f/2+.01,y-.02],[l,v+f/2+.01,.12],[-l,v+f/2+.01,.12]],(TO[1][0]>.7?TO[0]:TO[1]).map(v=>v*.8));for(const u of[-l+.1,l-.1])cj(u,v,y/2-.05,.05,y+.05,f*.8,GR)};
  if(cl==='ropa'){mesa(.45,.78,w-.1,1);for(let i=0;i<11;i++)for(let j=0;j<2;j++){const c=ROPA[Math.floor(azar(i*7+j*3+n)*13)],a=3+Math.floor(azar(i+j+n)*4);for(let r=0;r<a;r++)cj(-w+.35+(2*w-.7)*i/10,.22+j*.46,.81+r*.045,.34,.04,.36,r%2?c:ROPA[Math.floor(azar(i*3+r+n)*13)],(azar(i+r*3)-.5)*.16)}
   for(const [v,y]of[[-.75,1.95],[1.02,2.05]]){if(v>0&&azar(n+.8)<.4)continue;const nn=Math.round((v>0?w*.9:2*w-.3)/.13);cj(v>0?-w*.5:0,v,y,v>0?w:2*w-.1,.025,.025,GR);for(let i=0;i<nn;i++){const c=ROPA[Math.floor(azar(i*5+n+v)*13)],l=v>0?.62:.75+.35*azar(i+n),u=v>0?-w+.12+i*.13:-w+.16+i*.13;cj(u,v,y-.05-l/2,.045,l,.42,c,(azar(i*3+n)-.5)*.3);cj(u,v,y-.17,.05,.16,.56,c,(azar(i*3+n)-.5)*.3)}}}
  else if(cl==='fruta'){for(const [v,y,f]of[[.75,.55,.62],[.18,.78,.62]]){mesa(v,y,w-.08,f,MD);const nc=Math.floor((2*w-.2)/.52);for(let i=0;i<nc;i++){const u=-w+.36+i*.52,c=FRUTA[(i+(v>.5?0:3)+n)%8],ti=.26;cj(u,v,y+.05,.48,.1,.58,lin(.72,.58,.40),0,ti);const gr=azar(i+n)<.35?.062:.043,nx=gr>.05?4:6,ny=gr>.05?4:6;for(let a=0;a<nx;a++)for(let b=0;b<ny;b++){const z=(b+.5)/ny-.5;m(B.b,u-.21+.42*(a+.5)/nx+.01*azar(a+b),v+z*.5,y+.13-z*.5*ti+gr*.25+.02*azar(a*3+b),gr,gr,gr,c.map(x=>x*(.82+.3*azar(a*5+b*3+i))))}cj(u,v+.24,y+.2-.05*ti,.13,.09,.012,lin(.95,.94,.88),0,.2)}}
   for(let i=0;i<3;i++){const u=-w+.5+i*.62;for(let r=0;r<2+i%2;r++)cj(u,-.7,.14+r*.27,.55,.24,.4,lin(.70,.56,.38).map(v=>v*(.85+.1*r)))}cj(w-.55,-.25,.55,.5,1.1,.45,GR);cj(w-.55,-.25,1.18,.34,.16,.3,NG)}
  else if(cl==='calzado'){for(const [v,y]of[[.8,.62],[.35,.8],[-.1,.98]]){cj(0,v,y-.02,2*w-.2,.03,.43,lin(.90,.89,.85));for(let i=0;i<Math.floor((2*w-.3)/.3);i++){const u=-w+.3+i*.3,c=ROPA[Math.floor(azar(i*3+n+y*7)*13)];for(const g of[-.06,.06]){cj(u+g,v,y+.02,.085,.03,.27,NG);cj(u+g,v-.05,y+.065,.08,.07,.15,c);cj(u+g,v+.07,y+.05,.08,.04,.12,c)}}}for(const u of[-w+.1,w-.1])cj(u,.35,.4,.05,.85,1.2,GR);for(let i=0;i<14;i++)cj(-w+.35+(i%7)*.62,-.72,.1+Math.floor(i/7)*.14+.0,.34,.13,.24,[lin(.85,.84,.80),lin(.72,.30,.26),lin(.24,.34,.52)][i%3])}
  else if(cl==='menaje'){mesa(.4,.76,w-.1,1.1);for(let i=0;i<13;i++){const u=-w+.35+(2*w-.7)*i/12,v=.12+.52*(i%2),r=.09+.07*azar(i+n),c=[lin(.72,.73,.75),lin(.70,.16,.15),NG,lin(.20,.36,.62),lin(.90,.88,.82)][Math.floor(azar(i*3+n)*5)],a=.1+.14*azar(i+n+.4);m(B.t,u,v,.78+a/2,r,a,r,c);if(i%3===0)cj(u,v+r+.09,.78+a*.8,.03,.02,.18,NG);else m(B.t,u,v,.78+a+.008,r*1.03,.016,r*1.03,c.map(v=>v*1.15))}
   for(let i=0;i<4;i++){const c=[lin(.20,.45,.75),lin(.80,.25,.25),lin(.92,.76,.26),lin(.30,.62,.38)][i];for(let r=0;r<4;r++)m(B.t,-w+.55+i*.95,-.62,.12+r*.1,.27,.09,.27,c.map(v=>v*(.85+.08*r)))}for(let i=0;i<7;i++)cj(-w+.5+i*.55,-.98,1.05,.03,1.7,.03,[MD,lin(.80,.25,.25),lin(.20,.45,.75)][i%3],0,.08)}
  else{const c=lin(.93,.92,.88);cj(0,.55,.5,2*w-.1,1,.55,c);cj(0,.55,1.02,2*w,.05,.72,GR);cj(-w*.45,-.45,.85,1.1,.1,.7,GR);cj(-w*.45,-.45,.42,1,.8,.6,lin(.55,.56,.58));m(B.t,-w*.45,-.45,.95,.36,.12,.36,NG);
   for(let i=0;i<9;i++){const u=w*.1+i*.16;m(B.t,u,.5,1.12,.028,.34,.028,lin(.80,.56,.26),0,1.35)}cj(w*.62,-.5,1,1,1.7,.55,lin(.36,.36,.38));cj(w*.62,-.21,1.1,.86,1.2,.02,lin(.30,.13,.06));for(let r=0;r<3;r++)for(let i=0;i<3;i++)m(B.b,w*.62-.27+i*.27,-.16,.75+r*.36,.11,.09,.09,lin(.72,.42,.18));
   tri([[-w,1.44,2.36],[w,1.44,2.36],[w,1.44,2.72],[-w,1.44,2.72]],lin(.62,.17,.15));{const p=P(0,1.46);LE.push([p[0],h+2.54,-p[1],an+(s>0?0:Math.PI),LE.length%2])}}
  // cajas detrás y paredes para no atravesar el puesto
  for(let i=0;i<4;i++)if(azar(i+n*3)<.6)cj(-w+.4+i*1.2,-1.5,.2,.5,.4,.36,lin(.66,.52,.35).map(v=>v*(.85+.25*azar(i+n))),(azar(i+n)-.5)*.5);
  const a=P(-w,1.0),b=P(w,1.0),c=P(w,-1.05),f=P(-w,-1.05);for(const [i,j]of[[a,b],[b,c],[c,f],[f,a]])W.push([...i,...j]);
  if(k%3===1||azar(n+.55)<.18){const p=punto(t,s*8.1);if(![46,92,137,178].some(c=>Math.abs(t-c)<4.4)){B.f.push([p[0],alto(p[0],-p[1]),-p[1],an+Math.PI/2+(azar(n)<.5?Math.PI:0),Math.max(0,azar(n+.9)*1.5-.5)]);W.push([p[0]-e[0]*1.8,p[1]-e[1]*1.8,p[0]+e[0]*1.8,p[1]+e[1]*1.8])}}}
 const mf=carroceria(),gf=coche(3),CF=[[.86,.86,.85],[.86,.86,.85],[.80,.81,.82],[.24,.34,.50],[.62,.18,.16]];
 for(const B of cajon.values()){const L=[];for(const [l,g]of[[B.c,gc],[B.b,gb],[B.t,gt]]){if(!l.length)continue;const m=new T.InstancedMesh(g,mt,l.length);l.forEach(([x,y,z,a,sx,sy,sz,c,inc],i)=>{q.setFromAxisAngle(Y,a);if(inc)q.multiply(q2.setFromAxisAngle(X,inc));m.setMatrixAt(i,M.compose(new T.Vector3(x,y,z),q,new T.Vector3(sx,sy,sz)));m.setColorAt(i,co.setRGB(...c))});m.computeBoundingSphere();L.push([m,movil?70:g===gb?90:150,g!==gb])}
  {const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(B.p,3));g.setAttribute('color',new T.Float32BufferAttribute(B.k,3));g.computeVertexNormals();g.computeBoundingSphere();const m=new T.Mesh(g,ml);m.boundingSphere=g.boundingSphere;L.push([m,movil?200:420,true])}
  if(B.f.length){const m=new T.InstancedMesh(gf,mf,B.f.length);B.f.forEach(([x,y,z,a,c],i)=>{m.setMatrixAt(i,M.compose(new T.Vector3(x,y,z),q.setFromAxisAngle(Y,a),new T.Vector3(1,1.04,1)));m.setColorAt(i,co.setRGB(...CF[Math.floor(c*5)],T.SRGBColorSpace))});m.computeBoundingSphere();L.push([m,movil?120:260,true])}
  for(const [m,max,so]of L){m.castShadow=so&&!movil;m.receiveShadow=true;G.add(m);detalle.push({m,max,c:m.boundingSphere})}}
 {const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle='#fbf3dc';g.font='800 50px "Alegreya Sans",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';['CHURROS','POLLOS ASADOS'].forEach((t,i)=>g.fillText(t,256,32+i*64));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const mm=new T.MeshLambertMaterial({map:t,alphaTest:.4,side:T.DoubleSide});for(const [x,y,z,a,i]of LE){const g=new T.PlaneGeometry(2.6,.325),u=g.attributes.uv;for(let k=0;k<4;k++)u.setY(k,(u.getY(k)+1-i)/2);const m=new T.Mesh(g,mm);m.position.set(x,y,z);m.rotation.y=a;G.add(m)}}
 return[G,W]}
