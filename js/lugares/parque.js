// Parque municipal: explanada, paseo, escalinatas y zona infantil.
// Trazado medido en la ortofoto del IGN y en OpenStreetMap; detalles aproximados. Metros desde el Ayuntamiento.
import * as T from 'three';
const lin=(r,g,b)=>new T.Color().setRGB(r,g,b,T.SRGBColorSpace).toArray(),Z=[0,0,0],azar=n=>{const s=Math.sin(n*91.7+5.3)*43758.5453;return s-Math.floor(s)},ss=T.MathUtils.smoothstep;
const dentroDe=(R,x,y)=>{let c=false;for(let i=0,j=R.length-1;i<R.length;j=i++){const a=R[i],b=R[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};

// --- eje del paseo: t crece desde la escalinata de la calle (oeste) hasta la de la fuente (este); s, a la izquierda
const EJE=[[517,-126.2],[541.4,-139.6],[571.5,-150.8],[706.5,-169.6]],TR=[];let LT=0;
for(let i=0;i<3;i++){const a=EJE[i],b=EJE[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);TR.push({a,ex:(b[0]-a[0])/l,ey:(b[1]-a[1])/l,l,t:LT});LT+=l}
const FU=[717,-170.3],RF=10.6,W=8,WE=8.5,HU0=2.2,N0=6,HU1=2.45,N1=7,WR=5.4,WR1=7.4,LR=11,H0=15.9,HB=14.9,HF=23.5,HP=22.45;
const ts=(x,y)=>{let m=1e9,o;TR.forEach((q,i)=>{let d=(x-q.a[0])*q.ex+(y-q.a[1])*q.ey;const s=(y-q.a[1])*q.ex-(x-q.a[0])*q.ey,c=Math.max(i?0:-1e9,Math.min(i<2?q.l:1e9,d)),e=Math.hypot(d-c,s);if(e<m){m=e;o=[q.t+c,e*Math.sign(s||1)]}});return o};
export const punto=(t,s)=>{const i=t<TR[1].t?0:t<TR[2].t?1:2,q=TR[i],d=t-q.t,o=j=>TR[j]?[TR[j].ex,TR[j].ey]:[q.ex,q.ey];let e=[q.ex,q.ey];if(d<3&&i){const p=o(i-1),k=.5+d/6;e=[e[0]*k+p[0]*(1-k),e[1]*k+p[1]*(1-k)]}else if(i<2&&q.l-d<3){const p=o(i+1),k=.5+(q.l-d)/6;e=[e[0]*k+p[0]*(1-k),e[1]*k+p[1]*(1-k)]}const l=Math.hypot(...e);return[q.a[0]+q.ex*d-e[1]/l*s,q.a[1]+q.ey*d+e[0]/l*s,e[0]/l,e[1]/l]};
let PF=null; // rasante del paseo, suavizada a partir del relieve público
const rasante=(t,h)=>{if(!PF){const n=Math.ceil(LT/5)+1,c=[...Array(n)].map((_,i)=>{const p=punto(Math.min(LT,i*5),0);return h(p[0],-p[1])});PF=c.map((_,i)=>{let a=0,w=0;for(let j=-3;j<=3;j++){const k=Math.min(n-1,Math.max(0,i+j));a+=c[k]*(4-Math.abs(j));w+=4-Math.abs(j)}return a/w});const a=H0-PF[0],b=HP-PF[n-1];PF=PF.map((v,i)=>v+a+(b-a)*i/(n-1))}const u=Math.min(PF.length-1.001,Math.max(0,t/5)),i=u|0;return PF[i]+(PF[i+1]-PF[i])*(u-i)};
// altura del suelo; con "obra" da la base que queda bajo los peldaños
export const enZona=(x,y)=>x>490&&x<746&&y>-198&&y<-100;
export const altura=(x,y,h,obra)=>{const [t,s]=ts(x,y),a=Math.abs(s),E=LT-HU1,df=Math.hypot(x-FU[0],y-FU[1]);
 if(t>=LT||df<RF){const dr=Math.max(0,a-W,t-LT-9),d=Math.min(Math.max(0,df-RF),Math.hypot(dr,0));if(d>6)return null;const g=h(x,-y);return HF+(g-HF)*ss(d,0,6)}
 if(t<-HU0-12||a>W+6.5)return null;const g=h(x,-y);let v;
 if(t<-HU0)v=HB+(g-HB)*ss(-t-HU0,0,11);
 else if(t<0){if(a<=WE)return obra?HB-.12:HB+(H0-HB)*Math.min(N0,Math.floor((t+HU0)/HU0*N0)+1)/N0;v=HB+(H0-HB)*(t+HU0)/HU0}
 else{const r=rasante(Math.min(t,E),h);if(!obra&&a>=WR&&a<=WR1&&t>LT-LR){const r0=rasante(LT-LR,h);return r0+(HF-r0)*(t-LT+LR)/LR}
  if(t>E){if(a<=WR)return obra?r-.12:r+(HF-r)*Math.min(N1,Math.floor((t-E)/HU1*N1)+1)/N1;v=a<=WR1+.3?r-.12:r+(HF-r)*(t-E)/HU1}else v=r}
 return a<=W+.5?v:v+(g-v)*ss(a,W+.5,W+6.5)};

// --- explanada: asfalto a los dos lados del camino
export const ASFALTO=[[733,-163],[741,-158.5],[771,-158.5],[775.5,-150],[777,-126.5],[808,-128.5],[810,-178],[806,-216.5],[797,-217],[786,-214],[781,-203],[750,-184],[741,-179.5],[731,-176.5]];
// apeadero del autobús: marquesina y patio pavimentado, medidos en la ortofoto. MARQUESINA: [centro del extremo oeste, vector hasta el este]
export const MARQUESINA=[[823.2,-137.2],[53.1,-2.8]];
export const APEADERO=[[816.6,-150],[818.6,-131],[823,-129.6],[876.5,-132.6],[877,-146.5],[875,-148.6],[851,-146.8],[851.5,-159.2],[856.4,-164.3],[873.7,-165.6],[873,-178],[847,-179],[838,-182],[814.8,-182]];
export const ENTRADA=[[503,-111],[511,-113],[518.6,-117.4],[513,-133.6],[506,-130],[499,-124]];
export const GRIS='#80818a';
export const calles=L=>{for(const c of L)if(c.cl===2&&c.p.some(p=>Math.hypot(p[0]-811.7,p[1]+178.7)<.4)&&c.p.some(p=>Math.hypot(p[0]-726.3,p[1]+171.9)<.4))c.w=7};
// --- zona infantil
const JX=773,JU=[[729.5,-139.5],[JX,-139.5],[JX,-153],[729.5,-153]],PASO=[[],[[5.6,7.8]],[[20.5,22.7],[36.3,38.5]],[]];
// árboles que detectó la ortofoto y que aquí se colocan en hilera
export const sinArbol=(x,y)=>{if(x>795&&x<810&&y<-120&&y>-218)return false;if(x>728&&x<743&&y>-154.5&&y<-138)return true;if([[748.5,-149.4,3.6],[757.5,-146,4.4],[767,-146.6,4.2],[746,-142.6,1.8]].some(c=>Math.hypot(x-c[0],y-c[1])<c[2])||(x>740&&x<777&&(Math.abs(y+139.5)<.6||Math.abs(y+153)<.6))||(Math.abs(x-JX)<.6&&y<-139&&y>-154))return true;if(!enZona(x,y))return false;const [t,s]=ts(x,y);return Math.hypot(x-FU[0],y-FU[1])<RF+1||(t>-14&&t<LT+2&&Math.abs(s)<W+1.4)};
const huecoSeto=t=>[46,92,137,178].some(c=>Math.abs(t-c)<2);
export const ARBOLES=[[743,-166],[748.5,-166.6],[766,-168.2],[806,-170.4],[776,-169.3],[779,-177.8],[786,-178.4]],FAROLAS=[],ADELFAS=[],COCHES=[];
for(let t=7;t<LT-14;t+=6.6)for(const s of[-1,1]){const p=punto(t+(s>0?1.6:0),s*6.5);ARBOLES.push([p[0],p[1]])}
for(let t=16;t<LT-8;t+=18)FAROLAS.push(punto(t,0));
for(let t=1.5,i=0;t<LT-13;t+=2.7,i++)for(const s of[-1,1]){if(huecoSeto(t)||huecoSeto(t+1.4)||azar(i*2+s)<.25)continue;const p=punto(t,s*(10+1.1*azar(i+s*7)));ADELFAS.push([p[0],p[1],Math.floor(azar(i*3.1+s)*4),.75+.5*azar(i+s*3)])}
{const q=[1.57,0];for(let i=0;i<9;i++){if(azar(i+60)<.62)COCHES.push([781.3,-131-2.9*i,0]);if(azar(i+80)<.5)COCHES.push([799.4,-133-2.9*i,0])}for(let i=0;i<8;i++){if(azar(i+20)<.6)COCHES.push([799.6,-187.5-2.9*i,0]);}for(let i=0;i<8;i++)if(azar(i+41)<.6)COCHES.push([757+2.25*i*1.28,-191.4-1.3*i*1.28+0,1])}

export function levanta({escena,trozo,caja,pared,V,alto,altoB,muroSeg,Hh,dem,X0,Y0,mTer,reja}){
 const PI=lin(.72,.70,.65),PO=lin(.80,.78,.73),GR=lin(.62,.60,.56),VE=lin(.05,.33,.22),BL=lin(.90,.90,.92),SE=lin(.27,.42,.13),NE=[.02,.02,.025];
 // baldosa clara y rojiza
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');for(let i=0;i<4;i++)for(let j=0;j<4;j++){const r=(i+j)%2,k=.96+.07*azar(i*4+j);g.fillStyle=r?`rgb(${199*k|0},${172*k|0},${162*k|0})`:`rgb(${203*k|0},${197*k|0},${186*k|0})`;g.fillRect(i*64,j*64,64,64);if(r){g.fillStyle='rgba(120,70,60,.22)';for(let q=6;q<64;q+=13)g.fillRect(i*64+2,j*64+q,60,4)}g.strokeStyle='rgba(90,80,72,.5)';g.lineWidth=2;g.strokeRect(i*64+1,j*64+1,62,62)}
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.anisotropy=8;const mB=new T.MeshLambertMaterial({map:tx,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),pos=[],uv=[],ix=[];
 const vert=(x,y,u,v)=>{pos.push(x,altura(x,y,altoB,true)+.05,-y);uv.push(u/1.6,v/1.6);return pos.length/3-1};
 const banda=(t0,t1,w,n=8)=>{const m=Math.ceil((t1-t0)/1.5);let a=null;for(let i=0;i<=m;i++){const t=t0+(t1-t0)*i/m,f=[];for(let j=0;j<=n;j++){const s=-w+2*w*j/n,p=punto(t,s);f.push(vert(p[0],p[1],t,s))}if(a)for(let j=0;j<n;j++)ix.push(a[j],f[j],a[j+1],f[j],f[j+1],a[j+1]);a=f}};
 banda(-HU0-9,-HU0,WE);banda(.02,LT-HU1,W);
 {const n=48,k=7,F=[];for(let i=0;i<=k;i++){const r=5.6+(RF-.1-5.6)*i/k,f=[];for(let j=0;j<=n;j++){const a=j/n*6.2832,x=FU[0]+Math.cos(a)*r,y=FU[1]+Math.sin(a)*r;f.push(vert(x,y,x,y))}F.push(f)}for(let i=0;i<k;i++)for(let j=0;j<n;j++)ix.push(F[i][j],F[i+1][j],F[i][j+1],F[i+1][j],F[i+1][j+1],F[i][j+1])}
 {const q=TR[2],P=(d,s)=>{const x=EJE[3][0]+q.ex*d-q.ey*s,y=EJE[3][1]+q.ey*d+q.ex*s;pos.push(x,HF+.045,-y);uv.push(x/1.6,y/1.6);return pos.length/3-1};for(const [a,b]of[[-W,-2],[2,W]]){const e=[P(.02,a),P(6.5,a),P(6.5,b),P(.02,b)];ix.push(e[0],e[1],e[2],e[0],e[2],e[3])}{const e=[P(.02,-2),P(2,-2),P(2,2),P(.02,2)];ix.push(e[0],e[1],e[2],e[0],e[2],e[3])}}
 {const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setIndex(ix);G.computeVertexNormals();const m=new T.Mesh(G,mB);m.receiveShadow=true;escena.add(m)}
 const cj=(t,s,y0,y1,a,b,col)=>{const p=punto(t,s);caja(trozo(p[0],p[1]),p[0],p[1],y0,y1,p[2],p[3],a,b,col)},cua=(P,col)=>{const K=trozo(P[0][0],-P[0][2]);K.t.tri(P[0],P[1],P[2],col,Z);K.t.tri(P[0],P[2],P[3],col,Z)},Q=(t,s,y)=>{const p=punto(t,s);return[p[0],y,-p[1]]},seg=(a,b,c,d)=>{const p=punto(a,b),q=punto(c,d);muroSeg([p[0],p[1]],[q[0],q[1]])};
 // peldaños: cada uno es una losa que llega hasta arriba, así no quedan huecos
 const escalera=(t0,hu,n,y0,y1,w,fin)=>{for(let i=0;i<n;i++){const a=t0+hu*i/n,b=t0+hu+fin,y=y0+(y1-y0)*(i+1)/n,k=.93+.1*azar(i*3+n);cj((a+b)/2,0,y0-.5,y,(b-a)/2,w-.004*i,GR.map(v=>v*k));cj(a-.02,0,y-.05,y+.004,.035,w,PO)}};
 escalera(-HU0,HU0,N0,HB,H0,WE,.3);escalera(LT-HU1,HU1,N1,HP,HF,WR,.5);
 for(const s of[-1,1]){cj(-HU0/2-.1,s*(WE+.3),HB-1,H0+.35,HU0/2+.5,.3,PI);cj(-HU0/2-.1,s*(WE+.3),H0+.35,H0+.45,HU0/2+.56,.36,PO);seg(-HU0-.6,s*(WE+.1),.4,s*(WE+.1))}
 // pilares de piedra con trepadoras y los tres arcos de hierro: verde, blanco y verde
 const barra=(a,b,r,col)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A).normalize(),n=new T.Vector3(TR[0].ex,0,-TR[0].ey),m=d.clone().cross(n).normalize(),f=(p,i,j)=>p.clone().addScaledVector(n,i*r).addScaledVector(m,j*r).toArray(),o=[[1,1],[1,-1],[-1,-1],[-1,1]];for(let i=0;i<4;i++){const [p,q]=[o[i],o[(i+1)%4]];cua([f(A,...p),f(A,...q),f(B,...q),f(B,...p)],col);cua([f(A,...p),f(B,...p),f(B,...q),f(A,...q)],col)}};
 const SP=4.75,tp=1,yp=H0+2.75,HO=lin(.20,.33,.12),HO2=lin(.30,.45,.16),RS=lin(.78,.20,.32);
 for(let i=0;i<4;i++){const s=(1.5-i)*SP;for(let j=0;j<14;j++){const y=H0-.1+j*.19;for(let k=0;k<1;k++)cj(tp,s,y,y+.178,.7+.012*azar(i*20+j),.72+.012*azar(i*9+j*3),PI.map(v=>v*(.88+.2*azar(i*31+j))))}cj(tp,s,H0-.2,H0+2.6,.69,.71,GR);cj(tp,s,yp-.2,yp-.03,.82,.84,PO);cj(tp,s,yp-.03,yp+.1,.62,.64,PO);
  const p=punto(tp,s),e=[-p[3],p[2]],a=.72;muroSeg([p[0]-e[0]*a,p[1]-e[1]*a],[p[0]+e[0]*a,p[1]+e[1]*a]);
  for(let k=0;k<30;k++){const h=azar(k+i*40),z=(azar(k*2.3+i)-.5)*.9*(.4+.6*Math.sin(h*9+i)**2)+.25*(i%2?1:-1),r=.1+.12*azar(k*5+i);cj(tp-.74,s+z,H0+h*2.5,H0+h*2.5+r*1.5,.05+.04*azar(k),r,k%11===0?RS:k%3?HO:HO2)}
  barra(Q(tp,s,yp),Q(tp,s,yp+3.9),.035,i===0||i===3?VE:BL)}
 for(let i=0;i<3;i++){const s=(1-i)*SP,col=i===1?BL:VE,yc=yp+.95,O=(r,a)=>Q(tp,s-Math.cos(a)*r,yc+Math.sin(a)*r),a0=-.47,a1=Math.PI+.47,n=26;for(let k=0;k<n;k++){const a=a0+(a1-a0)*k/n,b=a0+(a1-a0)*(k+1)/n;barra(O(1.98,a),O(1.98,b),.028,col);if(a>.05&&b<Math.PI-.05)barra(O(2.33,a),O(2.33,b),.028,col);if(k%3===1&&a>.1&&a<3)barra(O(1.98,a),O(2.33,a),.018,col)}}
 // rampas a cada lado de la escalera de la fuente
 {const r0=rasante(LT-LR,altoB),y=t=>r0+(HF-r0)*(t-LT+LR)/LR,n=8,RA=lin(.70,.66,.60);for(const s of[-1,1]){const a=s*WR,b=s*WR1,i=Math.min(a,b),o=Math.max(a,b);for(let k=0;k<n;k++){const t=LT-LR+LR*k/n,u=t+LR/n;cua([Q(t,i,y(t)+.03),Q(u,i,y(u)+.03),Q(u,o,y(u)+.03),Q(t,o,y(t)+.03)],RA);
    for(const [z,w]of[[a,.12],[b+s*.12,.14]])if(z!==a||true){const h0=rasante(t,altoB)-.4,h1=Math.max(y(u)+.12,rasante(u,altoB)+.1);cj((t+u)/2,z,h0,h1,LR/n/2+.01,w,PI)}
    cj(u,b+s*.12,y(u),y(u)+.95,.025,.025,NE)}
   for(const [z,h]of[[b+s*.12,.95],[b+s*.12,.55]])barraT(z,h);cua([Q(LT,i,HF+.05),Q(LT+.6,i,HF+.05),Q(LT+.6,o,HF+.05),Q(LT,o,HF+.05)],RA);
   seg(LT-LR+1.4,a,LT-HU1,a);seg(LT-HU1,a,LT,a);seg(LT-LR,b+s*.25,LT,b+s*.25)}
  function barraT(z,h){for(let k=0;k<n;k++){const t=LT-LR+LR*k/n,u=t+LR/n,A=Q(t,z,y(t)+h),B=Q(u,z,y(u)+h);for(const [p,q]of[[0,.04],[.04,0]]){const f=(P,d,e)=>[P[0]+(p?d:0),P[1]+e,P[2]+(p?0:d)],w=.022;cua([f(A,-w,-w),f(B,-w,-w),f(B,w,w),f(A,w,w)],NE);cua([f(A,-w,-w),f(A,w,w),f(B,w,w),f(B,-w,-w)],NE)}}}}
 // setos con bordillo y bancos de piedra
 for(const s of[-1,1]){let ini=null;for(let t=1.8;t<LT-LR-1.5;t+=2){const fin=t+2>=LT-LR-1.5;if(huecoSeto(t+1)){if(ini!==null){seg(ini,s*8.15,t,s*8.15);ini=null}continue}ini??=t;const h=rasante(t+1,altoB);cj(t+1,s*8.12,h-.4,h+.16,1.01,.1,PO);cj(t+1,s*8.6,h-.3,h+.62+.05*azar(t),1.01,.36,SE.map(v=>v*(.88+.24*azar(t+s))));if(fin)seg(ini,s*8.15,t+2,s*8.15)}
  for(let t=10.5,i=0;t<LT-15;t+=13.2,i++){const u=t+(s>0?1.6:0),h=rasante(u,altoB);if(huecoSeto(u))continue;for(const d of[-.6,.6])cj(u+d,s*6.9,h-.1,h+.4,.14,.2,GR);cj(u,s*6.9,h+.4,h+.52,.95,.27,PO);seg(u-.9,s*6.9,u+.9,s*6.9)}}
 // plazas de aparcamiento: solo la raya
 const raya=(x,y,ux,uy,l)=>{const h=alto(x,-y);const a=[x-ux*l,y-uy*l],b=[x+ux*l,y+uy*l],n=[-uy*.05,ux*.05],P=(p,s)=>[p[0]+n[0]*s,alto(p[0],-p[1])+.05,-(p[1]+n[1]*s)];cua([P(a,-1),P(b,-1),P(b,1),P(a,1)],[.62,.62,.6])};
 for(let i=0;i<10;i++){raya(781.3,-129.55-2.9*i,1,0,2.4);raya(799.4,-131.55-2.9*i,1,0,2.4)}for(let i=0;i<9;i++)raya(799.6,-186.05-2.9*i,1,0,2.4);
 // zona infantil: suelo de caucho, valla y juegos
 {const M=JX-729.5,N=13.5,x0=729.5,y1=-139.5,c=document.createElement('canvas');c.width=1392;c.height=432;const g=c.getContext('2d');g.scale(32,32);g.fillStyle='#c9a873';g.fillRect(0,0,M,N);for(let i=0;i<900;i++){g.fillStyle=azar(i)<.5?'rgba(130,92,50,.12)':'rgba(238,214,170,.14)';g.beginPath();g.arc(azar(i+.3)*M,azar(i+.6)*N,.1+azar(i+.9)*.5,0,7);g.fill()}g.fillStyle='#5f8a72';g.fillRect(0,0,12,N);g.fillRect(12,8.6,M-12,1.7);for(const [x,y,r,k]of[[19,9.9,3.1,'#3f7fa8'],[28,6.5,3.7,'#c4703f'],[37.5,7.1,3.6,'#5f8a72'],[16.5,3.1,1.6,'#d3a83c'],[3.2,3.2,2.6,'#c4703f'],[8.6,4.4,3,'#3f7fa8'],[4,9.8,2.9,'#d3a83c'],[9.2,10.4,2.1,'#c4703f']]){g.fillStyle=k;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  const p=[],u=[],q=[],nx=29,ny=9;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=x0+M*i/nx,y=y1-N*j/ny;p.push(x,alto(x,-y)+.06,-y);u.push(i/nx,1-j/ny);if(i<nx&&j<ny){const a=j*(nx+1)+i;q.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(u,2));G.setIndex(q);G.computeVertexNormals();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(G,new T.MeshLambertMaterial({map:t,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.receiveShadow=true;escena.add(m);
  const RJ=lin(.80,.18,.14),AM=lin(.93,.72,.12),AZ=lin(.13,.38,.68),VD=lin(.25,.58,.25),MA=lin(.55,.38,.22),CO=[RJ,AM,AZ,VD],K=trozo(735,-146),k=(x,y,a,b,l,w,col,ux=1,uy=0)=>{const h=alto(735,146);caja(K,x,y,h+a,h+b,ux,uy,l,w,col)};
  JU.forEach((a,i)=>{const b=JU[(i+1)%4],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ex=(b[0]-a[0])/L,ey=(b[1]-a[1])/L,ga=PASO[i];const n=Math.round(L/.32);for(let j=0;j<=n;j++){const d=L*j/n;if(ga.some(q=>d>q[0]&&d<q[1]))continue;const x=a[0]+ex*d,y=a[1]+ey*d,h=alto(x,-y);caja(trozo(x,y),x,y,h+.05,h+.92+.06*(j%2),ex,ey,.05,.018,CO[j%4])}for(const [d,e]of[0,...ga.flat(),L].reduce((r,v,q,t)=>q%2?[...r,[t[q-1],v]]:r,[])){const n=Math.ceil((e-d)/3);for(let q=0;q<n;q++){const u=d+(e-d)*(q+.5)/n,x=a[0]+ex*u,y=a[1]+ey*u,h=alto(x,-y);for(const z of[.28,.72])caja(trozo(x,y),x,y,h+z,h+z+.07,ex,ey,(e-d)/n/2+.02,.03,MA)}muroSeg([a[0]+ex*d,a[1]+ey*d],[a[0]+ex*e,a[1]+ey*e])}});
  // torre con tejadillo y tobogán
  for(const i of[-1,1])for(const j of[-1,1])k(738+i*.75,-143.6+j*.75,-.2,3.1,.06,.06,MA);k(738,-143.6,1.35,1.45,.8,.8,AM);k(738,-143.6,1.45,2,.8,.03,AZ);k(738,-142.86,1.45,2,.8,.03,AZ);k(738.78,-143.6,1.45,2,.03,.8,VD);{const h=alto(735,146)+3.1,q=[[737,-144.6],[739,-144.6],[739,-142.6],[737,-142.6]].map(p=>V(p,h)),c=V([738,-143.6],h+1);for(let i=0;i<4;i++)K.t.tri(q[i],q[(i+1)%4],c,RJ,Z);cua([q[3],q[2],q[1],q[0]],RJ)}
  {const h=alto(735,146),a=737.2,b=734.4;for(const s of[0,1]){const P=[[a,-144+0],[b,-144],[b,-143.2],[a,-143.2]].map((p,i)=>V(p,h+(i===0||i===3?1.42:.3)));cua(s?P:[...P].reverse(),AM)}for(const y of[-144,-143.2])for(let i=0;i<7;i++)k(a-(i+.5)*.4,y,.3+1.12*(1-(i+1)/7),.62+1.12*(1-i/7),.2,.025,RJ);for(let i=0;i<5;i++)k(738.2-.6+i*.0,-144.5,.25*i+.1,.25*i+.16,.3,.05,MA)}muroSeg([734.4,-143.6],[738.8,-143.6]);
  // columpios
  for(const s of[-1,1]){for(const d of[-1,1])for(let i=0;i<6;i++)k(732.6+s*1.6,-149.6+d*(.9-.15*i),i*.4,i*.4+.42,.045,.09,AZ)}k(732.6,-149.6,2.32,2.42,1.7,.05,AZ);for(const d of[-.7,.7]){for(const e of[-.2,.2])k(732.6+d+e,-149.6,.52,2.34,.01,.01,NE);k(732.6+d,-149.6,.48,.53,.24,.1,RJ)}muroSeg([731,-149.6],[734.2,-149.6]);
  // balancín y muelles
  k(737.8,-149.8,0,.5,.1,.1,RJ);k(737.8,-149.8,.5,.58,1.5,.12,AM);for(const s of[-1,1]){k(737.8+s*1.1,-149.8,.58,.85,.02,.14,NE);k(737.8+s*1.38,-149.8,.58,.62,.16,.15,RJ)}muroSeg([736.4,-149.8],[739.2,-149.8]);
  for(const [x,y,c]of[[731.6,-142.2,VD],[731.8,-145,RJ]]){k(x,y,0,.38,.07,.07,NE);k(x,y,.38,.7,.42,.09,c);k(x+.36,y,.7,1.05,.12,.08,c);k(x-.05,y,.7,.76,.16,.13,AM);muroSeg([x-.3,y],[x+.3,y])}
  // la parte que llega hasta el aparcamiento: columpios, torre con tobogán, pirámide de cuerdas y muelle
  const en=(X,Y)=>{const h=alto(X,-Y),K=trozo(X,Y);return{h,K,k:(x,y,a,b,l,w,col,ux=1,uy=0)=>caja(K,X+x,Y+y,h+a,h+b,ux,uy,l,w,col),V:(x,y,z)=>V([X+x,Y+y],h+z),X,Y}};
  {const {k,X,Y}=en(748.5,-149.4);for(const s of[-1,1])for(const d of[-1,1])for(let i=0;i<6;i++)k(s*2.2,d*(.9-.15*i),i*.4,i*.4+.42,.045,.09,RJ);k(0,0,2.32,2.42,2.3,.05,RJ);for(const d of[-1.35,0,1.35]){for(const e of[-.2,.2])k(d+e,0,.52,2.34,.01,.01,NE);k(d,0,.48,.53,.24,.1,NE)}muroSeg([X-2.2,Y],[X+2.2,Y])}
  {const {k,K,V:P,X,Y}=en(757.5,-146),r2=(L,c)=>{cua(L,c);cua([...L].reverse(),c)};for(const [x,al]of[[-1.1,1.2],[1.1,1.6]]){for(const i of[-1,1])for(const j of[-1,1])k(x+i*.7,j*.7,-.2,al+1.7,.055,.055,MA);k(x,0,al-.1,al,.75,.75,AM);k(x,.72,al,al+.6,.7,.025,x<0?VD:AZ);k(x,-.72,al,al+.6,.7,.025,x<0?AZ:RJ);const w=.95,b=al+1.7;for(const s of[-1,1]){r2([P(x-w,s*w,b),P(x+w,s*w,b),P(x+w,0,b+.75),P(x-w,0,b+.75)],x<0?VD:RJ)}}
   for(let i=0;i<6;i++)k(-.4+.8*(i+.5)/6,0,1.2+.4*i/6-.06,1.2+.4*i/6,.075,.6,MA);
   r2([P(1.8,-.3,1.55),P(1.8,.3,1.55),P(4.1,.3,.3),P(4.1,-.3,.3)],AM);for(const s of[-.32,.32])r2([P(1.8,s,1.55),P(4.1,s,.3),P(4.1,s,.52),P(1.8,s,1.8)],RJ);for(let i=0;i<5;i++)k(-1.95-.13*(4-i),0,.24*i,.24*i+.06,.08,.35,MA);for(const s of[-.37,.37])k(-2.1,s,0,1.9,.03,.03,MA);muroSeg([X-2.4,Y],[X+4,Y]);muroSeg([X-1.8,Y+.5],[X+1.8,Y+.5]);muroSeg([X-1.8,Y-.5],[X+1.8,Y-.5])}
  {const {k,K,V:P,X,Y}=en(767,-146.6),c=[[2.1,2.1],[-2.1,2.1],[-2.1,-2.1],[2.1,-2.1]],z=3.6,cu=(a,b,q)=>{for(const [d,e]of[[.016,0],[0,.016]]){const L=[[a[0]-d,a[1],a[2]-e],[b[0]-d,b[1],b[2]-e],[b[0]+d,b[1],b[2]+e],[a[0]+d,a[1],a[2]+e]].map(p=>P(p[0],p[1],p[2]));cua(L,q);cua(L.reverse(),q)}};k(0,0,-.2,z+.1,.06,.06,AZ);k(0,0,z+.1,z+.24,.1,.1,RJ);const f=(p,t)=>[p[0]*(1-t),p[1]*(1-t),.1+(z-.1)*t];for(let i=0;i<4;i++){const a=c[i],b=c[(i+1)%4],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];cu(f(a,0),f(a,1),RJ);cu(f(m,.12),f(m,1),RJ);for(let j=1;j<7;j++)cu(f(a,j/7.4),f(b,j/7.4),RJ);k(a[0],a[1],-.1,.2,.12,.12,NE)}for(let i=0;i<4;i++){const a=c[i],b=c[(i+1)%4];muroSeg([X+a[0]*.8,Y+a[1]*.8],[X+b[0]*.8,Y+b[1]*.8])}}
  {const {k,X,Y}=en(746,-142.6);k(0,0,0,.38,.07,.07,NE);k(0,0,.38,.7,.42,.09,AZ);k(.36,0,.7,1.05,.12,.08,AZ);k(-.05,0,.7,.76,.16,.13,AM);muroSeg([X-.3,Y],[X+.3,Y])}
  for(const [x,y]of[[753,-140.6],[763,-140.6],[762,-151.7]]){const {k,X,Y}=en(x,y);k(0,0,0,.42,.75,.05,MA);k(0,0,.42,.48,.9,.22,MA);muroSeg([X-.8,Y],[X+.8,Y])}
  for(const y of[-141.2,-151.6]){const h=alto(740.6,-y);caja(K,740.6,y,h,h+.42,0,1,.8,.05,MA);caja(K,740.6,y,h+.42,h+.48,0,1,.9,.22,MA)}}
}
// relieve fino: sustituye las casillas de 10 m que toca el parque
export const caja=[490,746,-198,-100];
export function relieve(X0,Y0,s,nx,altoB,zonas){const cel=new Set(),n=8,G=new T.BufferGeometry(),pos=[],ix=[],ve=new Map(),al=(x,y)=>{const q=zonas.find(q=>q.enZona(x,y));return q?q.altura(x,y,altoB,true):null};
 for(const {caja:[xa,xb,ya,yb]} of zonas)for(let i=Math.floor((xa-X0)/s);i<=Math.ceil((xb-X0)/s);i++)for(let j=Math.floor((ya-Y0)/s);j<=Math.ceil((yb-Y0)/s);j++){let q=false;for(let a=0;a<=n&&!q;a++)for(let b=0;b<=n&&!q;b++)q=al(X0+i*s+a*s/n,Y0+j*s+b*s/n)!==null;if(q)cel.add(j*nx+i)}
 const v=(I,J)=>{const k=J*100000+I;if(!ve.has(k)){const x=X0+I*s/n,y=Y0+J*s/n;ve.set(k,pos.length/3);pos.push(x,al(x,y)??altoB(x,-y),-y)}return ve.get(k)};
 for(const c of cel){const i=c%nx,j=(c-i)/nx;for(let a=0;a<n;a++)for(let b=0;b<n;b++){const A=v(i*n+a,j*n+b),B=v(i*n+a+1,j*n+b),C=v(i*n+a,j*n+b+1),D=v(i*n+a+1,j*n+b+1);ix.push(A,B,C,B,D,C)}}
 G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setIndex(ix);G.computeVertexNormals();return{G,cel}}
