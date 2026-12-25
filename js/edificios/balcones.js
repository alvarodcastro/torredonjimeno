// Casa de los Balcones, entre las calles Victoria y Navas: esquina redonda de piedra, veintiocho balcones de hierro colado,
// cornisa de ladrillo con alero de teja y remate de ladrillo y balaustrada sobre la esquina.
// Planta del Catastro; alzado según una foto que pasó un vecino, sin cargarla. Medidas aproximadas. Metros desde el Ayuntamiento.
import * as T from 'three';
import {lin,azar} from '../base/piezas.js';
import {marco} from '../base/taller.js';
import {FACHADAS} from '../datos/fachadas.js';
const NA='5607432VG1850N',VI='5607432VG1850X',R=1.15,AL=10.4,uni=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
// las dos fachadas se prolongan hasta la esquina y se unen con un arco tangente
const V0=[-42.5,254.1],V1=[-44.4,242.4],V2=[-42,225.9],N0=[-38.1,226.3],N1=[-16.4,231.9],a=uni(V2,V1),b=uni(N0,N1);
const k=((N0[0]-V2[0])*b[1]-(N0[1]-V2[1])*b[0])/(a[0]*b[1]-a[1]*b[0]),C=[V2[0]+a[0]*k,V2[1]+a[1]*k],an=Math.acos(a[0]*b[0]+a[1]*b[1]),tg=R/Math.tan(an/2);
const TV=[C[0]+a[0]*tg,C[1]+a[1]*tg],TN=[C[0]+b[0]*tg,C[1]+b[1]*tg],bi=uni([0,0],[a[0]+b[0],a[1]+b[1]]),O=[C[0]+bi[0]*R/Math.sin(an/2),C[1]+bi[1]*R/Math.sin(an/2)];
const t0=Math.atan2(TV[1]-O[1],TV[0]-O[0]),t1=(()=>{let t=Math.atan2(TN[1]-O[1],TN[0]-O[0]);while(t<t0)t+=2*Math.PI;return t})(),arco=(r,i,n)=>{const t=t0+(t1-t0)*i/n;return[O[0]+Math.cos(t)*r,O[1]+Math.sin(t)*r]};
const cerca=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])<.35;
export function prepara(D,ed){
 for(const f of D.fach||[]){if(f[0]===NA)f[2]=[...TN,...N1];if(f[0]===VI)f[2]=[...V0,...V1,...TV]}
 for(const e of ed){const Q=e.R[0],i=Q.findIndex(p=>cerca(p,V2)),j=Q.findIndex(p=>cerca(p,N0));if(i!==0||j!==2)continue;const n=6,A=[...Array(n+1)].map((_,i)=>arco(R,i,n));e.R[0]=[...A,...Q.slice(3)];e.fl='0'.repeat(n)+e.fl.slice(2);e.puerta=n;e.raso=true}
 for(const s of D.signs||[])if(Math.hypot(s[1]/10+41.4,s[2]/10-226.1)<.6){s[1]=(TN[0]+b[0]*3.6+b[1]*.08)*10;s[2]=(TN[1]+b[1]*3.6-b[0]*.08)*10}}
export function levanta({escena,trozo,caja,alto,muroSeg,movil}){
 const c0=FACHADAS[NA].cota,g=alto(c0[0],-c0[1]),K=trozo(C[0],C[1]),Z=[0,0,0],PI=lin(.77,.73,.62),LA=lin(.60,.45,.34),RJ=lin(.52,.29,.22),NG=lin(.07,.065,.06),TE=lin(.62,.47,.36);
 for(let i=0;i<6;i++)muroSeg(arco(R,i,6),arco(R,i+1,6));
 const lona=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t};
 const malla=(p,u,m)=>{const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(u,2));G.computeVertexNormals();const o=new T.Mesh(G,m);o.castShadow=o.receiveShadow=true;escena.add(o);return o};
 // columna de la esquina: tambores de piedra, unos grises y otros dorados
 {const n=movil?12:20,p=[],u=[],r=R+.13,W=[[-1.2,3.5,0],[3.5,3.56,.06],[3.56,3.72,.10],[3.72,3.78,.04],[3.78,6.78,0],[6.78,6.84,.06],[6.84,6.98,.10],[6.98,7.02,.04],[7.02,9.6,0],[9.6,9.7,.07],[9.7,9.86,.12]];
  const cara=(r0,r1,y0,y1)=>{for(let i=0;i<n;i++){const A=arco(r0,i,n),B=arco(r0,i+1,n),E=arco(r1,i+1,n),F=arco(r1,i,n),q=[[A,y0,i],[B,y0,i+1],[E,y1,i+1],[F,y1,i]];for(const j of[0,1,2,0,2,3]){const [P,y,s]=q[j];p.push(P[0],g+y,-P[1]);u.push(s/n,(y+1.2)/11.6)}}};
  W.forEach(([y0,y1,o],i)=>{const q=i?W[i-1][2]:0;if(q!==o)cara(r+q,r+o,y0,y0+.001);cara(r+o,r+o,y0,y1)});
  malla(p,u,new T.MeshLambertMaterial({map:lona(256,1024,q=>{const f=1024/11.6;q.fillStyle='#8f8a7c';q.fillRect(0,0,256,1024);let y=0,i=0;while(y<11.6){const h=.34+.1*azar(i),d=azar(i*3.7+1),c=d<.28?[178,165,130]:d<.62?[176,170,152]:[190,185,168],m=.94+.12*azar(i+.5);q.fillStyle=`rgb(${c.map(v=>v*m|0)})`;q.fillRect(0,1024-(y+h-.018)*f,256,(h-.018)*f);for(let e=0;e<90;e++){q.fillStyle=azar(e+i*9)<.5?'rgba(50,40,24,.10)':'rgba(255,250,235,.12)';q.fillRect(azar(e*1.3+i)*256,1024-(y+azar(e*2.1+i)*h)*f,6+azar(e)*26,1.6)}y+=h;i++}for(let e=0;e<14;e++){const x=azar(e+70)*256,t=azar(e+80)*700,G=q.createLinearGradient(0,t,0,t+260);G.addColorStop(0,'rgba(60,52,38,.22)');G.addColorStop(1,'rgba(60,52,38,0)');q.fillStyle=G;q.fillRect(x,t,5+azar(e)*14,260)}})}))}
 // marcos: u desde la esquina hacia el fondo de la calle, v hacia la calle
 const FN=marco(TN,b,[b[1],-b[0]]),fv=uni(V1,TV),FV=marco(TV,a,[fv[1],-fv[0]]),f1=uni(V0,V1),FW=marco(V1,[-f1[0],-f1[1]],[f1[1],-f1[0]]),dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),LN=dist(TN,N1),LV=dist(TV,V1),LW=dist(V0,V1),LT=LV+LW;
 const pz=(F,u,v,y0,y1,l,d,c)=>{const p=F.P(u,v);caja(K,p[0],p[1],g+y0,g+y1,F.e[0],F.e[1],l,d,c)},tri=(P,c,uv=[Z,Z,Z])=>{const [A,B,D]=P,n=(B[2]-A[2])*(D[0]-A[0])-(B[0]-A[0])*(D[2]-A[2]);K.t.tri(...(n<0?[A,D,B]:P),c,n<0?[uv[0],uv[2],uv[1]]:uv)};
 // rejería de hierro colado: roleos y rosetas entre dos barandas
 const hierro=lona(512,512,q=>{q.clearRect(0,0,512,512);q.strokeStyle='#211d1a';q.lineCap='round';const ro=(x,y,r,s,v=1.35)=>{q.beginPath();for(let i=0;i<=40;i++){const t=i/40,e=r*(1-t*.86),z=s*t*v*2*Math.PI;q[i?'lineTo':'moveTo'](x+Math.cos(z)*e,y+Math.sin(z)*e)}q.stroke()};
  q.lineWidth=20;for(const y of[12,500]){q.beginPath();q.moveTo(0,y);q.lineTo(512,y);q.stroke()}q.lineWidth=11;for(const y of[60,442]){q.beginPath();q.moveTo(0,y);q.lineTo(512,y);q.stroke()}
  for(let i=0;i<4;i++){const x=i*128+64;q.lineWidth=10;ro(x-28,150,38,1);ro(x+28,150,38,-1,1.35);ro(x-30,262,36,-1);ro(x+30,262,36,1);ro(x-28,366,40,1);ro(x+28,366,40,-1);q.lineWidth=8;q.beginPath();q.moveTo(x,64);q.lineTo(x,440);q.moveTo(x-64,60);q.lineTo(x-64,442);q.stroke();q.fillStyle='#211d1a';for(const y of[105,206,314,416]){q.beginPath();q.arc(x,y,13,0,7);q.fill();q.beginPath();q.arc(x-64,y,12,0,7);q.fill()}for(let j=0;j<8;j++){q.beginPath();q.arc(i*128+(j%2?96:32),j<4?36:472,11,0,7);q.fill()}}}),HI=new T.MeshLambertMaterial({map:hierro,alphaTest:.35,side:T.DoubleSide}),hp=[],hu=[];
 // balcón: losa con ménsulas y, si es de los grandes, vientre hacia la calle
 const balcon=(F,u,y,w,d,vi)=>{pz(F,u,d/2,y-.12,y-.04,w,d/2+.02,NG);pz(F,u,d/2,y-.04,y,w-.03,d/2-.02,PI);for(const s of[-1,1]){pz(F,u+s*(w-.3),d*.36,y-.26,y-.12,.055,d*.36,NG);pz(F,u+s*(w-.3),d*.16,y-.5,y-.26,.055,d*.18,NG);pz(F,u+s*(w-.3),d*.62,y-.2,y-.12,.075,.08,NG)}
  const pf=vi?[[0,0],[.16,.10],[.34,.13],[.55,.07],[.78,.01],[1.02,.02]]:[[0,0],[1.02,0]],H=1.02,Q=(u,v,y)=>{const p=F.P(u,v);return[p[0],g+y,-p[1]]};
  for(let i=0;i<pf.length-1;i++){const [h0,o0]=pf[i],[h1,o1]=pf[i+1],q=(P,l)=>{const U=[[0,h0],[l,h0],[l,h1],[0,h1]];for(const j of[0,1,2,0,2,3]){hp.push(...P[j]);hu.push(U[j][0]/H,U[j][1]/H)}};
   q([Q(u-w-o0,d+o0,y+h0),Q(u+w+o0,d+o0,y+h0),Q(u+w+o1,d+o1,y+h1),Q(u-w-o1,d+o1,y+h1)],2*w);for(const s of[-1,1])q([Q(u+s*(w+o0),.1,y+h0),Q(u+s*(w+o0),d+o0,y+h0),Q(u+s*(w+o1),d+o1,y+h1),Q(u+s*(w+o1),.1,y+h1)],d-.1)}
  pz(F,u,d+pf.at(-1)[1],y+1.0,y+1.05,w+.03,.03,NG);for(const s of[-1,1])pz(F,u+s*(w+pf.at(-1)[1]),d/2,y+1.0,y+1.05,.03,d/2,NG)};
 for(const [x,y,w,,t]of FACHADAS[NA].huecos)if(t==='P'){const u=x*LN,gr=u<3&&y<5;balcon(FN,u,y,w/2+(gr?.58:.42),gr?.72:.55,gr)}
 for(const [x,y,w,,t]of FACHADAS[VI].huecos)if(t==='P'){const d=(1-x)*LT,gr=d<3&&y<5;d<LV?balcon(FV,d,y,w/2+(gr?.58:.42),gr?.72:.55,gr):balcon(FW,d-LV,y,w/2+.42,.55,false)}
 malla(hp,hu,HI);
 // cornisa de ladrillo en escalones, alero y tejado a dos aguas detrás; molduras de cada planta y canalones
 const TOR=3.9;for(const [F,L,i]of[[FN,LN,0],[FV,LV,0],[FW,LW,1]]){for(const [y,h,o]of[[9.62,.10,.20],[9.72,.10,.15],[9.82,.12,.24],[9.94,.12,.32],[10.06,.10,.38]])pz(F,L/2,o/2,y,y+h,L/2+(i?.05:0),o/2,y===9.62||y===9.94?PI:LA);
  for(const [y,h,o]of[[3.52,.16,.20],[6.8,.14,.18]])pz(F,L/2,o/2,y,y+h,L/2,o/2,PI);
  for(let u=.12;u<L;u+=.36)pz(F,u,.18,9.72,9.82,.09,.17,LA);
  const D=i?4:3.9,Q=(u,v,y)=>{const p=F.P(u,v);return[p[0],g+y,-p[1]]},de=i?0:TOR-1.6,n=Math.ceil((L-de)/4);for(let j=0;j<n;j++){const s=de+(L-de)*j/n,e=de+(L-de)*(j+1)/n,w=e-s;for(const [v0,y0,v1,y1]of[[.55,10.17,-D,11.75],[-D,11.75,-2*D,10.3]]){const l=Math.hypot(v1-v0,y1-y0),A=[Q(s,v0,y0),Q(e,v0,y0),Q(e,v1,y1),Q(s,v1,y1)],U=[[0,0,1],[w,0,1],[w,l,1],[0,l,1]];tri([A[0],A[1],A[2]],TE,[U[0],U[1],U[2]]);tri([A[0],A[2],A[3]],TE,[U[0],U[2],U[3]])}const A=Q(s,.55,10.17),B=Q(e,.55,10.17),E=Q(e,.3,10.12),G=Q(s,.3,10.12),X=[A,B].map(p=>[p[0],p[1]-.09,p[2]]);for(const t of[[A,X[0],X[1]],[A,X[1],B],[A,X[1],X[0]],[A,B,X[1]],[X[0],X[1],E],[X[0],E,G],[X[0],E,X[1]],[X[0],G,E]])K.t.tri(...t,LA,Z)}
  // hastial donde el tejado acaba contra la casa vecina
  for(const u of[L]){const t=[Q(u,.3,10.15),Q(u,-D,11.75),Q(u,-2*D,10.3)];K.t.tri(t[0],t[1],t[2],PI,Z);K.t.tri(t[0],t[2],t[1],PI,Z)}
  const w=L>20?[4.5,11.5,18.5]:i?[5.2]:[4.6,11];for(const u of w){pz(F,u,.17,.2,9.7,.045,.045,lin(.60,.60,.58));pz(F,u,.17,-.6,.2,.055,.055,lin(.45,.44,.42))}}
 // remate de la esquina: peto de ladrillo, balaustrada, y pilarillos con tapa
 {const TB=12.35,F2=[[FN,1],[FV,1]],W=TOR,o=-.02,lad=(F,u,v,y0,y1,l,d)=>{for(let y=y0,i=0;y<y1-.01;y+=.14,i++)pz(F,u,v,y,Math.min(y1,y+.14),l,d,LA.map(c=>c*(1.0+.2*azar(i*3.1+l))))};
  const base=[C,F2[0][0].P(W-tg+.0,0),0,F2[1][0].P(W-tg,0)],q=[C[0]+b[0]*W+a[0]*W,C[1]+b[1]*W+a[1]*W];base[2]=q;
  // suelo del mirador
  {const P=base.map(p=>[p[0],g+10.5,-p[1]]);tri([P[0],P[1],P[2]],TE);tri([P[0],P[2],P[3]],TE)}
  const lados=[marco(C,b,[b[1],-b[0]]),marco(C,a,[-a[1],a[0]]),marco(base[1],a,b),marco(base[3],b,a)];
  lados.forEach((F,i)=>{const u=W/2;lad(F,u,o-.12,10.0,11.25,W/2,.14);pz(F,u,o-.12,11.25,11.33,W/2+.03,.19,PI);if(i<2){const n=11;for(let j=0;j<n;j++){const x=.45+(W-.9)*j/(n-1);pz(F,x,o-.12,11.33,11.42,.075,.075,PI);pz(F,x,o-.12,11.42,11.62,.085,.085,PI);pz(F,x,o-.12,11.62,11.92,.05,.05,PI);pz(F,x,o-.12,11.92,12.0,.075,.075,PI)}pz(F,u,o-.12,12.0,12.14,W/2,.13,PI)}});
  for(const [p,h]of[[[C[0]+bi[0]*.2,C[1]+bi[1]*.2],TB],[base[1],TB-.15],[base[3],TB-.15]]){const e=lados[0].e;for(let y=9.95,i=0;y<h;y+=.14,i++)caja(K,p[0],p[1],g+y,g+Math.min(h,y+.14),e[0],e[1],.25,.25,LA.map(c=>c*(.92+.2*azar(i*1.7+h))));caja(K,p[0],p[1],g+h,g+h+.1,e[0],e[1],.32,.32,RJ);caja(K,p[0],p[1],g+h+.1,g+h+.18,e[0],e[1],.22,.22,RJ)}}
}
