// Plaza del Llanete de las Arrabalas: fuente de los leones, parterres, caseta de turismo y bolardos;
// y la calle Puerta de Jaén, con acera de losa y bolardos de hierro.
// Planta según la ortofoto del IGN y OpenStreetMap; medidas aproximadas. Metros desde el Ayuntamiento.
import * as T from 'three';
import {lin,azar,dentroDe} from '../base/piezas.js';
const C=[224,54.4],PLA=[[201.8,49.8],[213.1,48.9],[224.6,48.6],[244.6,49.5],[246.6,49.6],[246.6,65],[243.6,64.55],[202.1,55.05]];
export const enPlaza=(x,y)=>x>196&&x<250&&y>47&&y<72;
export const sinArbol=enPlaza;
// calzadas de adoquín claro (claro) y aceras de losa gris (losa)
export function calles(L,nombres){for(let i=L.length-1;i>=0;i--){const c=L[i],n=nombres[c.n]||'',p=c.p;if(c.cl===2&&p.every(q=>enPlaza(...q))){L.splice(i,1);continue}
 if(/Llanete de las Arrabalas/.test(n)){c.cl=5;c.claro=c.losa=1;c.w=p[0][0]>240||p[1][0]>250?4.6:Math.abs(p[0][0]-p[1][0])<4?3.4:4}
 else if(/^Calle Puerta de Ja/.test(n)){c.losa=1;if(c.cl===5)c.claro=1}}}
export const areas=L=>{for(const a of L)if(a.k==='park'&&a.p.every(q=>enPlaza(...q)))a.k='plaza'};
const BE=[[[227.6,60],[237.6,61.4],[237.2,57.4],[229.3,57]],[[228.6,53],[233.4,54.9],[240.3,55],[240.1,51.4],[228.2,51.2]],[[206.8,55],[212,56.2],[219.2,57.4],[218.7,55.8],[207,54.3]],[[212,52],[218.8,52.2],[219.6,50.9],[212,51]]];
export const PALMAS=[[232.2,58.9,1.22],[235,59.7,1.12]];
export const ARBOLES=[[237.2,53.2,.72]];
export const FAROLAS=[[238.9,61.8],[221.6,59.1],[208.4,56.1],[226.6,50.2],[241.2,51]];
const CICAS=[[230.3,58.6,1],[236.4,58.8,.95],[230.2,52.2,.6]],BOJ=[[228.9,58.2,.42],[229.2,59.4,.36],[233.4,58,.4],[234.2,58.4,.34],[236.6,60.4,.42],[233,60,.36],[213.6,51.5,.62],[215.8,51.5,.4],[210.2,55.3,.4],[214.6,56.1,.4],[231.8,52,.5],[234.4,52,.45],[239.2,52.4,.5],[239,54.2,.45]],COPA=[[212.6,55.6,.6],[217.4,56.5,.6]];
export function levanta({escena,trozo,caja,V,alto,muroSeg,detalle,movil,calles:LC,nombres,dentro,mas=[],macetas=[]}){
 const PI=lin(.80,.74,.62),PO=lin(.74,.71,.64),OC=lin(.79,.64,.42),O2=lin(.72,.56,.36),NG=lin(.13,.13,.14),GR=lin(.44,.45,.46),Z=[0,0,0];
 const c0=(x,y,y0,y1,a,d,col,an=0,g)=>caja(trozo(x,y),x,y,(g??=alto(x,-y))+y0,g+y1,Math.cos(an),Math.sin(an),a,d,col);
 // suelo pintado
 {const x0=201,y1=66,M=46,H=18,px=movil?26:42,c=document.createElement('canvas');c.width=M*px;c.height=H*px;const g=c.getContext('2d');g.scale(px,px);const cam=P=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]-x0,y1-p[1]));g.closePath()},cx=C[0]-x0,cy=y1-C[1];
  g.save();cam(PLA);g.clip();g.fillStyle='#a9a69f';g.fillRect(0,0,M,H);
  for(let j=0;j<H/.4;j++)for(let i=-1;i<M/.6;i++){const k=.93+.1*azar(i*3+j*7);g.fillStyle=`rgb(${201*k|0},${199*k|0},${193*k|0})`;g.fillRect((i+(j%2)*.5)*.6,j*.4,.585,.385)}
  // franjas gris oscuro: junto a las fachadas y siguiendo la calzada en curva suave
  g.strokeStyle='#666a70';g.lineWidth=.42;g.beginPath();g.moveTo(0,y1-50.35);g.lineTo(23.6,y1-49.95);g.lineTo(45.6,y1-50.7);g.stroke();
  for(const d of[1.15]){g.beginPath();g.moveTo(1,y1-55.2+d);g.quadraticCurveTo(12,y1-56.2+d,21,y1-59.4+d);g.quadraticCurveTo(32,y1-62.2+d,41,y1-62.6+d);g.quadraticCurveTo(45.2,y1-62.2+d,45.4,y1-56);g.stroke()}
  // piedra blanca irregular: redondel de la fuente, paseo y rincón de la caseta
  const blanca=()=>{g.beginPath();g.arc(cx,cy,5.6,0,7);g.rect(206.5-x0,y1-54.6,14,2.4);g.rect(226-x0,y1-57,15,2);g.moveTo(236.8-x0,y1-61.2);g.lineTo(241-x0,y1-61.4);g.lineTo(241-x0,y1-55);g.lineTo(236.8-x0,y1-55)};
  g.save();blanca();g.clip();g.fillStyle='#a79f90';g.fillRect(0,0,M,H);const s=.36,P=(i,j)=>[(i+.75*azar(i*7.1+j*13.7))*s,(j+.75*azar(i*3.3+j*5.9+4))*s];for(let j=-1;j<H/s;j++)for(let i=-1;i<M/s;i++){const q=[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)],m=[(q[0][0]+q[2][0]+q[1][0]+q[3][0])/4,(q[0][1]+q[2][1]+q[1][1]+q[3][1])/4],k=.9+.1*azar(i+j*31);g.fillStyle=`rgb(${236*k|0},${232*k|0},${222*k|0})`;g.beginPath();q.forEach((p,n)=>g[n?'lineTo':'moveTo'](m[0]+(p[0]-m[0])*.9,m[1]+(p[1]-m[1])*.9));g.fill()}g.restore();
  g.strokeStyle='#9c7468';g.lineWidth=.42;g.beginPath();g.arc(cx,cy,3.3,0,7);g.stroke();g.lineWidth=.3;for(const [a,b]of[[.12,1.05],[2.1,3.02],[3.27,4.2],[5.2,6.15]]){g.beginPath();g.arc(cx,cy,5.45,a,b);g.stroke()}for(const y of[52.35,54.45]){g.beginPath();g.moveTo(206.5-x0,y1-y);g.lineTo(218.8-x0,y1-y);g.stroke()}
  for(const L of BE){g.save();cam(L);g.clip();g.fillStyle='#6d5238';g.fillRect(0,0,M,H);for(let i=0;i<900;i++){g.fillStyle=azar(i)<.5?'rgba(70,90,40,.4)':'rgba(140,105,70,.3)';g.beginPath();g.arc(azar(i+.3)*M,azar(i+.6)*H,.08+azar(i+.9)*.3,0,7);g.fill()}g.restore()}
  g.fillStyle='#5f4830';g.beginPath();g.arc(cx,cy,2.3,0,7);g.fill();g.restore();
  const nx=46,ny=18,p=[],t=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=x0+M*i/nx,y=y1-H*j/ny;p.push(x,alto(x,-y)+.05,-y);t.push(i/nx,1-j/ny);if(i<nx&&j<ny){const a=j*(nx+1)+i;ix.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(t,2));G.setIndex(ix);G.computeVertexNormals();const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;const m=new T.Mesh(G,new T.MeshLambertMaterial({map:tx,alphaTest:.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.receiveShadow=true;escena.add(m)}
 // bordillos de los parterres y del redondel
 for(const L of BE)L.forEach((a,i)=>{const b=L[(i+1)%L.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l/1.6),an=Math.atan2(b[1]-a[1],b[0]-a[0]);for(let k=0;k<n;k++){const t=(k+.5)/n;c0(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,-.15,.13,l/n/2+.02,.06,PO,an)}});
 for(let i=0;i<24;i++){const a=(i+.5)*Math.PI/12;c0(C[0]+Math.cos(a)*2.36,C[1]+Math.sin(a)*2.36,-.1,.12,.32,.06,PO,a+Math.PI/2)}
 // fuente: taza de ocho lados sobre figuras de leones, con dos copas encima
 {const g=alto(C[0],-C[1]),R=1.12,oct=(r,k)=>{const a=k*Math.PI/4+Math.PI/8;return[C[0]+Math.cos(a)*r,C[1]+Math.sin(a)*r]};
  const V3=[],Cc=[],tri=(a,b,c,col)=>{V3.push(...a,...b,...c);for(let i=0;i<3;i++)Cc.push(...col)},pt=(r,k,y)=>{const [x,z]=oct(r,k);return[x,g+y,-z]},anillo=(r0,y0,r1,y1,col,n=8)=>{for(let k=0;k<8;k++){const a=pt(r0,k,y0),b=pt(r0,k+1,y0),c=pt(r1,k+1,y1),d=pt(r1,k,y1),q=col.map(v=>v*(.92+.12*azar(k+y1*9)));tri(a,b,c,q);tri(a,c,d,q)}};
  const AZ=lin(.20,.50,.68),AG=lin(.33,.62,.74);anillo(.2,.62,R-.14,.62,O2);anillo(R-.14,.62,R,.74,OC);anillo(R,.74,R,1.03,OC);anillo(R,1.03,R-.12,1.03,PI);anillo(R-.12,1.03,R-.14,.78,AZ);anillo(R-.13,.92,0,.92,AG);anillo(1.02,.13,0,.13,O2);anillo(1.02,-.1,1.02,.13,O2);
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(V3,3));G.setAttribute('color',new T.Float32BufferAttribute(Cc,3));G.computeVertexNormals();const mt=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),m=new T.Mesh(G,mt);m.castShadow=m.receiveShadow=true;escena.add(m);
  const lat=new T.LatheGeometry([[.13,.1],[.13,.95],[.1,1.0],[.1,1.16],[.2,1.2],[.36,1.4],[.37,1.47],[.33,1.45],[.12,1.4],[.08,1.44],[.08,1.6],[.13,1.64],[.21,1.8],[.22,1.85],[.18,1.84],[.001,1.78]].map(p=>new T.Vector2(...p)),16),ma=new T.MeshLambertMaterial({color:new T.Color(...OC),side:T.DoubleSide}),cu=new T.Mesh(lat,ma);cu.position.set(C[0],g,-C[1]);cu.castShadow=true;escena.add(cu);
  // cada león: cuerpo, pecho, cabeza con melena, hocico y patas; mira hacia fuera
  const piezas=[[.17,.2,.2,-.1,.42,0],[.13,.17,.15,.07,.4,0],[.135,.14,.15,.13,.58,0],[.06,.05,.07,.25,.55,0],[.05,.17,.05,.17,.24,.08],[.05,.17,.05,.17,.24,-.08],[.08,.14,.07,-.18,.24,.11],[.08,.14,.07,-.18,.24,-.11]],E=new T.SphereGeometry(1,8,6),I=new T.InstancedMesh(E,ma,8*piezas.length),Mt=new T.Matrix4(),q=new T.Quaternion(),Y=new T.Vector3(0,1,0);let n=0;
  for(let k=0;k<8;k++){const a=k*Math.PI/4;q.setFromAxisAngle(Y,a);for(const [sx,sy,sz,u,y,v]of piezas){const r=.72+u;I.setMatrixAt(n++,Mt.compose(new T.Vector3(C[0]+Math.cos(a)*r-Math.sin(a)*v,g+y,-(C[1]+Math.sin(a)*r+Math.cos(a)*v)),q,new T.Vector3(sx,sy,sz)))}}I.castShadow=true;escena.add(I);
  for(let k=0;k<8;k++)muroSeg(oct(1.1,k),oct(1.1,k+1))}
 // bancos de piedra: cuatro curvos en torno a la fuente y otros sueltos
 const banco=(x,y,an,curva)=>{const e=[Math.cos(an),Math.sin(an)],n=[-e[1],e[0]],g=alto(x,-y),P=(u,v)=>[x+e[0]*u+n[0]*v,y+e[1]*u+n[1]*v];for(let i=-2;i<=2;i++){const v=curva?-.045*i*i:0,p=P(i*.42,v);c0(p[0],p[1],.4,.5,.23,.24,PI,an-(curva?i*.1:0),g)}for(const i of[-1.7,0,1.7]){const p=P(i*.42,curva?-.045*i*i:0);c0(p[0],p[1],-.1,.1,.17,.19,PI,an,g);c0(p[0],p[1],.1,.4,.1,.15,PI,an,g)}muroSeg(P(-1,0),P(1,0))};
 for(const a of[.72,2.42,3.86,5.56])banco(C[0]+Math.cos(a)*4.75,C[1]+Math.sin(a)*4.75,a-Math.PI/2,true);banco(238.8,56,.04);banco(240.6,60.4,1.4);banco(209.5,51.2,-.02);
 // caseta de información turística: ladrillo, tejado a cuatro aguas
 {const O=[243.5,56.5],a=-.03,e=[Math.cos(a),Math.sin(a)],g=alto(O[0],-O[1]),W=2,D=1.35,H=2.45,P=(u,v)=>[O[0]+e[0]*u-e[1]*v,O[1]+e[1]*u+e[0]*v],px=110,c=document.createElement('canvas');c.width=1024;c.height=1024;const k=c.getContext('2d');
  const lad=(X,Y,w,h)=>{k.fillStyle='#b9a68c';k.fillRect(X,Y,w,h);for(let j=0;j<h/7;j++)for(let i=-1;i<w/26;i++){const q=.85+.25*azar(i*5+j*3+X);k.fillStyle=`rgb(${176*q|0},${138*q|0},${98*q|0})`;const x=X+i*26+(j%2)*13,x1=Math.max(X,x),x2=Math.min(X+w,x+24);if(x2>x1)k.fillRect(x1,Y+j*7,x2-x1,5.6)}};
  const w=W*2*px,d=D*2*px,h=H*px;lad(0,0,w,h);lad(0,300,w,h);lad(450,0,d,h);lad(450,300,d,h);
  // lado norte: panel naranja con pantalla, faldón blanco y rótulo
  k.fillStyle='#d2573f';k.fillRect(70,75,300,118);k.fillStyle='#22282c';k.fillRect(120,92,200,72);k.fillStyle='#7d95a2';k.fillRect(126,98,188,60);k.fillStyle='rgba(255,255,255,.25)';k.beginPath();k.moveTo(126,98);k.lineTo(220,98);k.lineTo(170,158);k.lineTo(126,158);k.fill();k.fillStyle='#e9e6df';k.fillRect(70,199,300,48);k.fillStyle='#f4f2ec';k.fillRect(60,28,320,34);k.fillStyle='#3a3a3a';k.font='700 23px sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillText('INFORMACIÓN TURÍSTICA',220,46,300);
  k.fillStyle='#e6e2d8';k.fillRect(475,40,247,h-40);k.fillStyle='#4a3423';k.fillRect(560,60,86,h-60);k.fillStyle='#6b4a30';k.fillRect(568,70,70,h-80);
  // teja
  for(let i=0;i<16;i++)for(let j=0;j<12;j++){const q=.8+.35*azar(i*7+j*3),x=i*20,y=640+j*24;const G=k.createLinearGradient(x,0,x+20,0);G.addColorStop(0,`rgb(${96*q|0},${72*q|0},${54*q|0})`);G.addColorStop(.5,`rgb(${206*q|0},${168*q|0},${130*q|0})`);G.addColorStop(1,`rgb(${96*q|0},${72*q|0},${54*q|0})`);k.fillStyle=G;k.fillRect(x,y,20,23);k.fillStyle='rgba(50,34,24,.5)';k.fillRect(x,y+20,20,4)}
  const p=[],t=[],cara=(A,B,X,Y,w,h)=>{const q=[[...A,-.3],[...B,-.3],[...B,H],[...A,H]].map(([x,y,z])=>[x,g+z,-y]),u=[[X,Y+h],[X+w,Y+h],[X+w,Y],[X,Y]].map(([a,b])=>[a/1024,1-b/1024]);for(const i of[0,1,2,0,2,3]){p.push(...q[i]);t.push(...u[i])}};
  cara(P(W,D),P(-W,D),0,0,w,h);cara(P(W,-D),P(W,D),450,0,d,h);cara(P(-W,-D),P(W,-D),0,300,w,h);cara(P(-W,D),P(-W,-D),450,300,d,h);
  const s=.38,Q=(u,v,z)=>{const [x,y]=P(u,v);return[x,g+z,-y]},c1=[[-W-s,-D-s],[W+s,-D-s],[W+s,D+s],[-W-s,D+s]],ci=[[-.65,0],[.65,0]],ag=[[0,1,1,0],[1,2,1,1],[2,3,0,1],[3,0,0,0]];for(const [i,j,m,n]of ag){const A=Q(...c1[i],H-.05),B=Q(...c1[j],H-.05),E=Q(...ci[m],H+1),F=Q(...ci[n],H+1),L=Math.hypot(A[0]-B[0],A[2]-B[2])*80,a=[0,0],r=320/1024;const uA=[0,(1024-928)/1024],uB=[Math.min(r,L/1024),uA[1]],uT=(1024-640)/1024,m1=uB[0]/2;p.push(...A,...B,...E);t.push(...uA,...uB,uB[0]*(m===n?.5:.68),uT);if(m!==n){p.push(...A,...E,...F);t.push(...uA,uB[0]*.68,uT,uB[0]*.32,uT)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(t,2));G.computeVertexNormals();const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;const m=new T.Mesh(G,new T.MeshLambertMaterial({map:tx,side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;escena.add(m);c0(O[0],O[1],H-.12,H-.05,W+.3,D+.3,O2,a,g);
  const K=[P(-W,-D),P(W,-D),P(W,D),P(-W,D)];K.forEach((q,i)=>muroSeg(q,K[(i+1)%4]))}
 // bolardos lisos y jardineras a los dos lados de la calzada de la plaza; bolardos de bola en Puerta de Jaén
 const lisos=[],bola=[],jard=[...macetas];bola.push(...mas);
 for(const c of LC){const n=nombres[c.n]||'',pl=/Llanete de las Arrabalas/.test(n),pj=/^Calle Puerta de Ja/.test(n);if(!pl&&!pj)continue;for(let i=0;i<c.p.length-1;i++){const [a,b]=[c.p[i],c.p[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l];if(pl&&l<12)continue;const m=pj&&l<9?0:2.6;for(const s of[-1,1])for(let d=pl?2.2:m||l/2,k=0;d<l-(m?2:0);d+=2.6,k++){const o=c.w/2+.42,x=a[0]+e[0]*d-e[1]*o*s,y=a[1]+e[1]*d+e[0]*o*s;if(dentro(x,y,.45)||LC.some(q=>q!==c&&!(nombres[q.n]===n)&&q.p.some((A,j)=>{const B=q.p[j+1];if(!B)return false;const L2=(B[0]-A[0])**2+(B[1]-A[1])**2,t=Math.max(0,Math.min(1,((x-A[0])*(B[0]-A[0])+(y-A[1])*(B[1]-A[1]))/L2));return Math.hypot(x-A[0]-(B[0]-A[0])*t,y-A[1]-(B[1]-A[1])*t)<q.w/2+1})))continue;if(pl&&k%3===1)jard.push([x-e[1]*.25*s,y+e[0]*.25*s]);else(pl?lisos:bola).push([x,y])}}}
 {const mt=new T.MeshLambertMaterial({vertexColors:true}),Mt=new T.Matrix4(),pinta=(g,f)=>{const p=g.attributes.position,a=[];for(let i=0;i<p.count;i++)a.push(...f(p.getY(i)));g.setAttribute('color',new T.Float32BufferAttribute(a,3));return g},pon=(g,L)=>{if(!L.length)return;const m=new T.InstancedMesh(g,mt,L.length);L.forEach(([x,y],i)=>m.setMatrixAt(i,Mt.makeTranslation(x,alto(x,-y),-y)));m.castShadow=true;m.computeBoundingSphere();escena.add(m);detalle.push({m,l2:null,max:movil?90:170,c:m.boundingSphere})},v=L=>L.map(p=>new T.Vector2(...p));
  pon(pinta(new T.LatheGeometry(v([[.055,-.1],[.055,.8],[.056,.801],[.056,.88],[.05,.92],[.001,.925]]),10),y=>y>.8&&y<.9?lin(.72,.72,.70):NG),lisos);
  pon(pinta(new T.LatheGeometry(v([[.1,-.1],[.1,.05],[.085,.1],[.07,.13],[.05,.66],[.066,.68],[.066,.72],[.035,.75],[.035,.77],[.06,.8],[.072,.85],[.06,.9],[.03,.925],[.001,.93]]),10),()=>NG),bola);
  for(const [x,y]of jard){const g=alto(x,-y);for(let i=0;i<4;i++)c0(x,y,-.05+i*.17,.12+i*.17,.15+i*.022,.15+i*.022,GR.map(q=>q*(1+.05*i)),.23,g);c0(x,y,.62,.65,.17,.17,lin(.3,.22,.15),.23,g)}
 }
 return{jard}
}
export function arbolado({planta,une,cil,bola,mH,alto,movil,jard,otros}){
 const TR=lin(.34,.27,.20),VE=lin(.24,.36,.13),V2=lin(.32,.45,.17),V3=lin(.40,.52,.20),fila=L=>L.map(([x,y,s=1])=>[x,alto(x,-y),-y,x*3+y,s]);
 // cicas: tronco corto y corona de hojas arqueadas, cada una en dos tramos
 {const hoja=[];for(let i=0;i<30;i++){const a=i*2.4,h=.35+.75*azar(i),l=.95;for(const [r0,y0,r1,y1,w]of[[.05,.6,.62*l,.6+h*.62,.11],[.62*l,.6+h*.62,1.15*l,.5+h*.5,.09]]){const L=Math.hypot(r1-r0,y1-y0),g=new T.BoxGeometry(L,.02,w);g.rotateZ(Math.atan2(y1-y0,r1-r0));g.translate((r0+r1)/2,(y0+y1)/2,0);g.rotateY(a);const G=g.toNonIndexed();G.deleteAttribute('uv');const n=G.attributes.position.count,c=new Float32Array(n*3),q=i%3?VE:V2;for(let k=0;k<n;k++)c.set(q,k*3);G.setAttribute('color',new T.BufferAttribute(c,3));hoja.push(G)}}planta(une([cil(.17,.2,.75,0,.3,0,TR,7),...hoja]),fila([...CICAS,...otros.CICAS]),mH,true,{max:movil?80:180});
  planta(une([...hoja.filter((_,i)=>i%5<2)]),fila(jard).map(o=>{o[1]+=.38;o[4]=.42;return o}),mH,true,{max:movil?60:120})}
 planta(une([bola(1,0,.75,0,VE,2,.95)]),fila([...BOJ,...otros.BOJ]),mH,true,{max:movil?80:170});
 planta(une([cil(.05,.06,1.5,0,.7,0,TR,6),bola(.95,0,2,0,VE,2,.95)]),fila(COPA),mH,true,{max:movil?80:170});
 planta(une([cil(.05,.07,1.6,0,.7,0,TR,6),bola(.72,0,.45,0,VE,2,.5),bola(.6,.04,1,0,V2,2,.4),bola(.5,-.03,1.42,0,VE,2,.4),bola(.46,0,2.02,0,V2,2,.85)]),fila([[217.8,51.6,1]]),mH,true,{max:movil?80:170});
 const FL=[lin(.93,.45,.12),lin(.95,.76,.15),lin(.86,.30,.48)],q=[];for(let i=0;i<9;i++){const a=i*2.4,r=.24*Math.sqrt(azar(i+3));q.push(bola(.1,Math.cos(a)*r,.1,Math.sin(a)*r,V3,0));q.push(bola(.045,Math.cos(a+1)*r,.2+.05*azar(i),Math.sin(a+1)*r,FL[i%2],0))}
 const F=[];for(let i=0;i<64;i++){const a=i*2.4,r=1.35+.85*azar(i);F.push([C[0]+Math.cos(a)*r,C[1]+Math.sin(a)*r,1])}for(const [x0,x1,y0,y1,n]of[[230,236.8,59.4,60.8,16],[214.6,218.6,51.2,51.9,9],[229,239.6,51.7,53.6,14],[208,218.6,54.8,56.6,14]])for(let i=0;i<n;i++){const x=x0+(x1-x0)*azar(i+x0),y=y0+(y1-y0)*azar(i*1.3+y0);if(BE.some(b=>dentroDe(b,x,y)))F.push([x,y,1.2])}planta(une(q),fila(F),mH,false,{max:movil?45:90})
}
// Casa entre medianeras de la calle Puerta de Jaén que no está en el Catastro descargado: la planta rellena el hueco y el aspecto sale de las reglas
export function casa(ed){const cerca=(b,x,y)=>b.R[0].some(p=>Math.hypot(p[0]-x,p[1]-y)<.3);
 ed.push({F:3,ty:'',puerta:0,fl:'1000220',tj:9141872,era:1,est:0,i:ed.length,id:100001,R:[[[287.8,55.8],[279.1,60.8],[277.2,57.5],[278.1,57],[276,53],[274.9,50.9],[283.1,46.4]]]});
 for(const [x,y,X,Y] of[[276,53,278.1,57],[278.1,57,277.2,57.5],[277.2,57.5,279.1,60.8],[287.8,55.8,283.1,46.4]])for(const b of ed)if(b.id!==100001&&cerca(b,x,y)&&cerca(b,X,Y))b.R[0].forEach((p,i,R)=>{const q=R[(i+1)%R.length];if(Math.hypot(p[0]-x,p[1]-y)<.3&&Math.hypot(q[0]-X,q[1]-Y)<.3)b.fl=b.fl.slice(0,i)+'0'+b.fl.slice(i+1)})}
