// Pilar de Martingordo: fachada de cantería con tres arcos ciegos y frontón, pasillo de los caños, baranda y pilón largo.
// Sitio y largo medidos en la ortofoto del IGN; alzado según una foto de un vecino, sin cargarla. Medidas aproximadas. Metros desde el Ayuntamiento.
import * as T from 'three';
import {lin,azar,varas} from '../base/piezas.js';
import {marco,taller} from '../base/taller.js';
// u corre por la pared del colegio desde la calle Fuente; v sale de la pared hacia la explanada
const A=[145,-309.4],B=[154.5,-324.7],LP=Math.hypot(B[0]-A[0],B[1]-A[1]),F=marco(A,[(B[0]-A[0])/LP,(B[1]-A[1])/LP]);
const CU=4.72,ME=4.79,SU=.6,V0=2.35,V1=2.65,V2=3.85,V3=4.15,PL=4.95,EX=[[-1.6,2.6],[-2.4,9.6],[2.6,10.6],[13.6,9.4],[16.9,6.9],[17.9,3.1],[17.9,0],[0,0]];
export const enPlaza=(x,y)=>{const [u,v]=F.Q(x,y);return u>-4&&u<20&&v>-.5&&v<11};
export const sinArbol=enPlaza;
export const enZona=(x,y)=>x>138&&x<152&&y>-321&&y<-307;
let suelo=null;const cota=h=>{if(suelo===null){const p=F.P(CU,V3);suelo=h(p[0],-p[1])}return suelo};
// el pasillo es llano y se entra por los dos extremos
export function altura(x,y,h){const [u,v]=F.Q(x,y);if(v<0||v>V1||u<-.9||u>2*CU+.9)return null;const t=h(x,-y),k=Math.min(1,(CU+.9-Math.abs(u-CU))/.9);return t+(Math.max(cota(h)+SU,t)-t)*k}
// la pared del fondo es lisa: aquí se dibuja entera
export function pared(ed){for(const b of ed){const R=b.R[0],i=R.findIndex((p,i)=>{const q=R[(i+1)%R.length];return Math.hypot(p[0]-A[0],p[1]-A[1])<.3&&Math.hypot(q[0]-B[0],q[1]-B[1])<.3});if(i>=0){b.fl=b.fl.slice(0,i)+'0'+b.fl.slice(i+1);return}}}
export const FAROLES=[-1,1].map(s=>{const p=F.P(CU+s*4.42,.3);return[p[0],p[1],3.95,Math.atan2(F.f[1],F.f[0]),...F.P(CU+s*4.42,1.1)]});
export const base=cota;
export function levanta({escena,trozo,caja,altoB,muroSeg,detalle,movil}){
 const g=cota(altoB),M=new Map(),Mt=new T.Matrix4().makeBasis(new T.Vector3(F.e[0],0,-F.e[1]),new T.Vector3(0,1,0),new T.Vector3(F.f[0],0,-F.f[1])).setPosition(F.P(CU,0)[0],g,-F.P(CU,0)[1]);
 // todas las piezas se escriben en metros del propio pilar: x a lo largo, y hacia arriba, z hacia fuera
 const mete=(m,G,c=[1,1,1])=>{const q=G.index?G.toNonIndexed():G,o=M.get(m)||M.set(m,{p:[],n:[],u:[],c:[]}).get(m);o.p.push(...q.attributes.position.array);o.n.push(...q.attributes.normal.array);o.u.push(...q.attributes.uv.array);for(let i=0;i<q.attributes.position.count;i++)o.c.push(...c)};
 const bloque=(m,x0,x1,y0,y1,z0,z1,c)=>{const G=new T.BoxGeometry(x1-x0,y1-y0,z1-z0).translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),P=G.attributes.position,N=G.attributes.normal,U=G.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,Math.abs(N.getX(i))>.5?P.getZ(i):P.getX(i),Math.abs(N.getY(i))>.5?P.getZ(i):P.getY(i));mete(m,G,c)};
 const saca=(m,pts,z0,z1,c)=>mete(m,new T.ExtrudeGeometry(Array.isArray(pts)?new T.Shape(pts.map(p=>new T.Vector2(...p))):pts,{depth:z1-z0,bevelEnabled:false,curveSegments:20}).translate(0,0,z0),c);
 const lona=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/rep[0],1/rep[1])}return t};
 // sillería dorada: hiladas de 32 cm con piezas de largo desigual, junta clara y piedra picada
 const silleria=lona(1024,512,q=>{q.fillStyle='#cfc6b0';q.fillRect(0,0,1024,512);for(let j=0;j<8;j++){let x=-60*azar(j*3.1),k=0;while(x<1024){let w=90+110*azar(j*17+k);if(1024-x-w<70)w=1024-x+4;const s=j*31+k,t=azar(s+.4),l=.86+.24*azar(s+.7),R=t<.5?[196,180,150]:t<.75?[180,161,128]:t<.92?[208,196,170]:[162,145,118];q.fillStyle=`rgb(${R.map(v=>Math.min(255,v*l)|0)})`;q.beginPath();q.roundRect(x+1.6,j*64+1.6,w-3.2,60.8,4);q.fill();for(let i=0;i<w*1.1;i++){const e=s*9+i;q.fillStyle=azar(e)<.55?'rgba(84,58,26,.15)':'rgba(255,240,205,.16)';q.fillRect(x+3+azar(e+.3)*(w-10),j*64+3+azar(e+.6)*55,2+azar(e+.8)*5,2+azar(e+.1)*3)}q.fillStyle='rgba(70,48,22,.25)';q.fillRect(x+3,j*64+59,w-6,2.4);x+=w;k++}}},[5.12,2.56]);
 const ST=new T.MeshLambertMaterial({map:silleria,vertexColors:true}),LI=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),C1=[1.03,1.02,1],C2=[1.12,1.10,1.06],OS=[.80,.78,.76],GR=[.86,.88,.92],BR=lin(.30,.27,.20),NG=lin(.09,.09,.10),PI=lin(.80,.70,.51);
 // cuerpo central con los tres arcos rehundidos
 const R=.82,YA=2.6,CX=[-2.33,0,2.33],y0=.2,cu=[[-4,y0]];for(const c of CX){cu.push([c-R,y0]);for(let i=0;i<=18;i++){const a=Math.PI*(1-i/18);cu.push([c+Math.cos(a)*R,YA+Math.sin(a)*R])}cu.push([c+R,y0])}cu.push([4,y0],[4,4.3],[-4,4.3]);
 bloque(ST,-4,4,y0,4.3,0,.17,C2);saca(ST,cu,.17,.34,C1);
 for(const c of CX){const a=new T.Shape();a.absarc(c,YA,R+.1,0,Math.PI,false);a.absarc(c,YA,R-.015,Math.PI,0,true);saca(ST,a,.3,.385,C2);for(const s of[-1,1])bloque(ST,c+s*(R+.09)-.13,c+s*(R+.09)+.13,YA-.13,YA,.2,.43,OS);bloque(ST,c-.09,c+.09,YA+R-.03,YA+R+.17,.3,.41,C2)}
 // pilastras toscanas, entablamento y frontón
 for(const x of[-3.52,-1.17,1.17,3.52]){bloque(ST,x-.27,x+.27,y0,3.57,.3,.45,C2);bloque(ST,x-.32,x+.32,y0,.95,.3,.5,C1);bloque(ST,x-.3,x+.3,3.52,3.58,.3,.49,OS);bloque(ST,x-.29,x+.29,3.58,3.7,.3,.47,C2);bloque(ST,x-.35,x+.35,3.7,3.79,.3,.55,OS)}
 bloque(ST,-3.86,3.86,3.79,3.97,.3,.44,C1);bloque(ST,-3.92,3.92,3.97,4.03,.3,.52,OS);bloque(ST,-3.86,3.86,4.03,4.27,.3,.42,C2);bloque(ST,-3.95,3.95,4.27,4.34,.2,.52,C1);bloque(ST,-4.08,4.08,4.34,4.43,.1,.62,OS);
 for(let i=0;i<72;i++)bloque(ST,-3.9+i*.1085,-3.9+i*.1085+.055,4.225,4.27,.4,.48,OS);
 saca(ST,[[-3.95,4.43],[3.95,4.43],[0,5.46]],0,.36,C2);
 for(const s of[-1,1]){const o=(p,z0,z1,c)=>saca(ST,s>0?p:p.map(([x,y])=>[-x,y]).reverse(),z0,z1,c);o([[4.08,4.43],[4.08,4.5],[0,5.565],[0,5.45]],0,.62,OS);o([[3.7,4.43],[3.98,4.43],[0,5.46],[0,5.39]],.3,.52,C1);for(let i=0;i<36;i++){const t=(i+.5)/36,x=s*3.6*(1-t),y=4.43+1.03*(1-Math.abs(x)/3.95)-.07;bloque(ST,x-.026,x+.026,y-.05,y,.5,.57,OS)}
  // aletón que baja en curva y acaba en una voluta
  const w=[[4,y0],[ME,y0],[ME,3.66]];for(let i=0;i<=12;i++){const t=i/12;w.push([ME-.08+(3.98-ME+.08)*t*t*.55+(3.98-ME+.08)*t*.45,3.7+.66*t*t])}w.push([4,4.36]);o(w,0,.3,C1);
  for(let i=0;i<12;i++){const f=t=>[ME-.08+(3.98-ME+.08)*(t*t*.55+t*.45),3.7+.66*t*t],a=f(i/12),b=f((i+1)/12);o([a,b,[b[0]+.02,b[1]+.08],[a[0]+.02,a[1]+.08]],.02,.38,OS)}
  mete(ST,new T.CylinderGeometry(.13,.13,.42,18).rotateX(Math.PI/2).translate(s*(ME-.04),3.72,.21),OS);mete(ST,new T.TorusGeometry(.085,.025,6,16).translate(s*(ME-.04),3.72,.42),C2);
  // cartelas con la inscripción gastada
  bloque(ST,s*.66-.24,s*.66+.24,4.63,4.93,.3,.40,OS);bloque(LI,s*.66-.205,s*.66+.205,4.665,4.895,.38,.405,PI.map(v=>v*.62));for(let i=0;i<5;i++)bloque(LI,s*.66-.17,s*.66+.15-.05*azar(i+s),4.69+i*.04,4.70+i*.04,.4,.409,PI.map(v=>v*.32))}
 // remate del vértice: peana y bola
 bloque(ST,-.13,.13,5.5,5.6,.05,.5,OS);mete(ST,new T.SphereGeometry(.12,14,10).scale(1,1.15,1).translate(0,5.7,.28),OS);
 // escudo en medio relieve, con su corona
 {const k=(G,c=C1)=>mete(ST,G,c);k(new T.CylinderGeometry(.31,.33,.1,28).rotateX(Math.PI/2).translate(0,4.79,.39),OS);k(new T.TorusGeometry(.27,.045,8,30).translate(0,4.79,.445),C2);k(new T.TorusGeometry(.185,.018,6,26).translate(0,4.79,.45),C2);bloque(ST,-.012,.012,4.6,4.98,.43,.468,C2);bloque(ST,-.18,.18,4.78,4.80,.43,.466,C2);
  for(const [x,y]of[[-.085,4.87],[.085,4.71]]){bloque(ST,x-.045,x+.045,y-.055,y+.04,.43,.475,C2);for(const d of[-.035,0,.035])bloque(ST,x+d-.01,x+d+.01,y+.04,y+.06,.43,.475,C2)}for(const [x,y]of[[.085,4.87],[-.085,4.71]])k(new T.SphereGeometry(.045,8,6).scale(1,1.2,.5).translate(x,y,.445),C2);
  for(let i=0;i<14;i++){const a=i/14*6.283;if(Math.sin(a)>.75)continue;k(new T.SphereGeometry(.05,7,5).scale(1.1,1.1,.6).translate(Math.cos(a)*.345,4.79+Math.sin(a)*.345,.40),OS)}
  bloque(ST,-.19,.19,5.1,5.15,.34,.47,OS);for(let i=-2;i<=2;i++){const x=i*.082;saca(ST,[[x-.04,5.15],[x+.04,5.15],[x*1.12,5.24+(i%2?0:.02)]],.36,.46,C2)}}
 // pasillo, tres huecos para los cántaros y caños de bronce
 bloque(ST,-CU+.02,CU,-.7,SU,0,V0+.02,OS);
 for(const c of CX){bloque(ST,c-.42,c+.42,SU,SU+.24,.16,.72,OS);bloque(LI,c-.34,c+.34,SU+.235,SU+.245,.2,.64,lin(.10,.10,.08));
  mete(LI,new T.CylinderGeometry(.14,.15,.05,18).rotateX(Math.PI/2).translate(c,1.6,.195),BR);mete(LI,new T.TorusGeometry(.105,.02,6,18).translate(c,1.6,.225),BR.map(v=>v*1.7));for(let i=0;i<8;i++)mete(LI,new T.SphereGeometry(.024,6,5).translate(c+Math.cos(i*.785)*.066,1.6+Math.sin(i*.785)*.066,.225),BR.map(v=>v*1.5));mete(LI,new T.CylinderGeometry(.018,.022,.14,8).rotateX(Math.PI/2+.25).translate(c,1.59,.28),BR);
  for(let i=0;i<6;i++)bloque(LI,c-.009,c+.009,1.565-.021*(i+1)**2,1.572-.021*i*i,.335+.021*i,.36+.021*i,[.62,.72,.76]);}
 // murete de la baranda y pilón de sillares grandes
 const sil=(x0,x1,y0,y1,z0,z1,n,col)=>{for(let i=0;i<n;i++){const a=x0+(x1-x0)*i/n,k=.88+.2*azar(i*3.7+x0+z0);bloque(ST,a+.004,a+(x1-x0)/n-.004,y0,y1,z0,z1,col.map(v=>v*k))}};
 sil(-CU,CU,-.7,.93,V0,V1,9,GR);sil(-CU-.03,CU+.03,.93,1,V0-.05,V1+.06,9,C2);
 sil(-PL,PL,-.7,.6,V2,V3,7,GR);sil(-PL-.02,PL+.02,.6,.66,V2-.03,V3+.03,7,C1);for(const x of[-1.85,1.85])bloque(ST,x-.22,x+.22,-.7,.63,V3-.02,V3+.07,C2);
 for(const s of[-1,1]){const a=s*PL,b=s*(PL-.28);bloque(ST,Math.min(a,b),Math.max(a,b),-.7,.6,V1-.02,V2+.01,GR);bloque(ST,Math.min(a,b)-.02,Math.max(a,b)+.02,.6,.66,V1-.02,V2+.01,C1)}
 bloque(LI,-PL+.2,PL-.2,.3,.5,V1-.02,V2+.02,lin(.13,.17,.13));
 // la pared encalada del colegio, con el tendido, la ventana y la puerta de al lado
 {const W=17.9,H=9.1,b=-.3,px=56,t=lona(Math.round(W*px),Math.round(H*px),q=>{q.scale(px,px);q.fillStyle='#ebe9e4';q.fillRect(0,0,W,H);for(let i=0;i<1100;i++){q.fillStyle=azar(i)<.5?'rgba(120,116,108,.035)':'rgba(255,255,255,.10)';q.beginPath();q.ellipse(azar(i+.3)*W,azar(i+.6)*H,.05+azar(i+.8)*.5,.04+azar(i+.1)*.25,0,0,7);q.fill()}
   const Y=y=>H+b-y,R=(x,y0,y1,w,c)=>{q.fillStyle=c;q.fillRect(x,Y(y1),w,y1-y0)};
   // zócalo de piedra a la derecha del pilar
   q.save();q.beginPath();q.rect(9.4,Y(2.72),W-9.4,3.2);q.clip();R(9.4,b,2.72,W,'#b3a78d');for(let j=0;j<20;j++){let x=9.3+.2*azar(j*5.3);for(let i=0;x<W;i++){const s=i*7+j*41,k=.86+.24*azar(s),w=.13+azar(s+.5)*.24,h=.125+.03*azar(s+.9);q.fillStyle=`rgb(${174*k|0},${161*k|0},${134*k|0})`;q.beginPath();q.roundRect(x,Y(b+.05+j*.155+h),w-.02,h,.035);q.fill();x+=w}}q.restore();
   // ventana alta con reja
   R(9.32,3.78,5.52,1.46,'#c9c5bb');R(9.4,3.86,5.44,1.3,'#20201d');for(let i=0;i<11;i++)R(9.4,3.9+i*.14,3.99+i*.14,1.3,'#b5a67c');for(let i=0;i<=9;i++)R(9.39+i*.143,3.86,5.44,.028,'#15161a');for(const y of[4.1,4.65,5.2])R(9.4,y,y+.03,1.3,'#15161a');
   // puerta de medio punto
   q.fillStyle='#d9ccae';q.beginPath();q.arc(10.75,Y(2),.66,Math.PI,0);q.lineTo(11.41,H);q.lineTo(10.09,H);q.fill();q.fillStyle='#17181b';q.beginPath();q.arc(10.75,Y(2),.52,Math.PI,0);q.lineTo(11.27,H);q.lineTo(10.23,H);q.fill();q.strokeStyle='#33363c';q.lineWidth=.03;for(const x of[10.5,10.75,11]){q.beginPath();q.moveTo(x,Y(2.45));q.lineTo(x,H);q.stroke()}
   q.strokeStyle='#4a4a48';q.lineWidth=.035;for(const d of[0,.06]){q.beginPath();q.moveTo(0,Y(5.95)+d);for(let i=1;i<=12;i++)q.lineTo(i*W/12,Y(5.97)+d+.05*Math.sin(i*2.1));q.stroke()}
   for(const x of[1.2,5.1,8.3,12.7]){const m=q.createLinearGradient(0,Y(5.9),0,Y(3.6));m.addColorStop(0,'rgba(110,104,92,.16)');m.addColorStop(1,'rgba(110,104,92,0)');q.fillStyle=m;q.fillRect(x,Y(5.9),.22,2.3)}});
  const m=new T.Mesh(new T.PlaneGeometry(W,H).translate(W/2-CU,b+H/2,.06),new T.MeshLambertMaterial({map:t}));m.applyMatrix4(Mt);m.receiveShadow=true;escena.add(m)}
 for(const [m,o]of M){const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(o.p,3));G.setAttribute('normal',new T.Float32BufferAttribute(o.n,3));G.setAttribute('uv',new T.Float32BufferAttribute(o.u,2));G.setAttribute('color',new T.Float32BufferAttribute(o.c,3));G.applyMatrix4(Mt);const s=new T.Mesh(G,m);s.castShadow=s.receiveShadow=true;escena.add(s)}
 // agua del pilón
 {const m=new T.Mesh(new T.PlaneGeometry(PL*2-.5,V2-V1+.02).rotateX(-Math.PI/2).translate(0,.52,(V1+V2)/2),new T.MeshLambertMaterial({color:new T.Color(.045,.07,.06),emissive:new T.Color(.012,.02,.02)}));m.applyMatrix4(Mt);escena.add(m)}
 // baranda de hierro, con balaustres y remates en voluta
 {const L=[],an=Math.atan2(F.e[1],F.e[0]),z=(V0+V1)/2,p=(x,h0,h,a=.018,d=.018,v=z)=>{const q=F.P(CU+x,v);L.push([q[0],q[1],g+h0,h,an,a,d,NG])},n=58,W=CU-.12;
  for(const y of[1.06,1.72])for(let i=0;i<4;i++)p(-W+W/4+i*W/2,y,.028,W/2,.035);
  for(let i=0;i<=n;i++){const x=-W+2*W*i/n,g0=i%Math.round(n/4)===0;p(x,1,.76,g0?.04:.016,g0?.04:.016);if(i%2)p(x,1.32,.13,.034,.034);if(g0)p(x,1.76,.07,.06,.06)}
  for(const s of[-1,1])for(let i=0;i<22;i++){const a=i/21*4.4,r=.17-.02*a;p(s*(W+.02+r*Math.sin(a)),1.55+r*Math.cos(a),.035,.018,.018)}
  varas({escena,detalle,movil},L)}
 // explanada de losa irregular dorada, con la canaleta del centro
 taller({escena,trozo,caja,alto:altoB,muroSeg,detalle,movil}).lienzo(marco(F.P(-2.6,0),F.e),20.6,10.8,movil?30:46,(q,cam)=>{q.save();cam(EX.map(p=>F.P(...p)));q.clip();q.fillStyle='#94876e';q.fillRect(0,0,21,11);const P=(i,j)=>[(i+.7*azar(i*7.1+j*13.7))*.3,(j+.7*azar(i*3.3+j*5.9+4))*.21];for(let j=-1;j<53;j++)for(let i=-1;i<70;i++){const c=[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)],mx=(c[0][0]+c[1][0]+c[2][0]+c[3][0])/4,my=(c[0][1]+c[1][1]+c[2][1]+c[3][1])/4,s=i*13+j*37,k=.86+.22*azar(s),t=azar(s+.4),r=t<.6?[196,182,152]:t<.85?[180,163,131]:[207,196,170];q.fillStyle=`rgb(${r.map(v=>Math.min(255,v*k)|0)})`;q.beginPath();c.forEach((a,n)=>q[n?'lineTo':'moveTo'](mx+(a[0]-mx)*.91,my+(a[1]-my)*.89));q.fill()}
  q.fillStyle='#8d7a5c';q.fillRect(CU+2.6-.2,V3,.4,7);for(let i=0;i<24;i++){q.fillStyle=i%2?'#a68f6a':'#957e5a';q.fillRect(CU+2.6-.18,V3+i*.28,.36,.25)}q.fillStyle='#2b2a28';for(const x of[-3.6,0,3.6])q.fillRect(CU+2.6+x-.24,V3+.12,.48,.13);q.restore()},.06);
 // por dónde no se pasa: fachada, murete con baranda y pilón
 const w=(a,b)=>muroSeg(F.P(...a),F.P(...b));w([-.07,.4],[2*CU+.07,.4]);w([0,(V0+V1)/2],[2*CU,(V0+V1)/2]);const i=CU-PL,f=CU+PL;w([i,V3],[f,V3]);w([i,V1],[i,V3]);w([f,V1],[f,V3]);for(const c of CX)w([CU+c-.4,.7],[CU+c+.4,.7]);
}
