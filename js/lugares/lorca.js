// Parque García Lorca: placita algo elevada con murete blanco, parterres de tierra y zona infantil.
// Planta tomada de la ortofoto del IGN y de OpenStreetMap; medidas aproximadas. Metros desde el Ayuntamiento.
import * as T from 'three';
const lin=(r,g,b)=>new T.Color().setRGB(r,g,b,T.SRGBColorSpace).toArray(),Z=[0,0,0],azar=n=>{const s=Math.sin(n*83.3+2.9)*43758.5453;return s-Math.floor(s)};
const dentroDe=(R,x,y)=>{let c=false;for(let i=0,j=R.length-1;i<R.length;j=i++){const a=R[i],b=R[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const A=[499.5,82.6],B=[517,94],PL=[A,B,[521.3,95.5],[526.8,90.9],[521.9,62.5],[519,60.5]],ALZA=.5,FO=.9,N=3;
// las dos entradas con peldaños: centro en el borde, normal hacia fuera y medio ancho
const ent=(a,b,d,w)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l];return{p:[a[0]+e[0]*d,a[1]+e[1]*d],e,n:[-e[1],e[0]],w,d,a}},E1=ent(A,B,8.3,2.3),E2=ent(PL[3],PL[4],15.6,1.5);
E2.n=[-E2.e[1],E2.e[0]];
const loc=(E,x,y)=>{const u=x-E.p[0],v=y-E.p[1];return[u*E.e[0]+v*E.e[1],-(u*E.n[0]+v*E.n[1])]}; // a lo largo, hacia dentro
export const enZona=(x,y)=>x>499&&x<527.5&&y>60&&y<96;
export const altura=(x,y,h)=>{if(!dentroDe(PL,x,y))return null;const g=h(x,-y);for(const E of[E1,E2]){const [s,d]=loc(E,x,y);if(Math.abs(s)<=E.w&&d<FO)return g+ALZA*Math.min(N,Math.floor(d/FO*N)+1)/N}return g+ALZA};
export const sinArbol=(x,y)=>x>497&&x<529&&y>58&&y<98;
export const ARBOLES=[[516.5,67.5,1.1],[519.6,64.5,.95],[520.2,70,1.05],[523.4,79.5,.9],[519.5,92.6,1.15],[508.6,76.9,1.2],[513.3,72.7,1],[503.4,81.9,1.25],[522.6,92,1.05],[514.2,90.2,.95]];
export const FAROLAS=[[510.6,84.6],[517.2,79.4],[501.8,79.9],[521.2,87.3]];
const q0=[500.9,82.3],q1=[504.3,84.6],q2=[508.9,77.6],q3=[506.2,75.7];
export function levanta({escena,trozo,caja,V,alto,altoB,muroSeg}){
 const BL=lin(.90,.89,.86),PO=lin(.66,.64,.60),VE=lin(.07,.27,.17),NE=[.02,.02,.025],RJ=lin(.80,.18,.14),AM=lin(.95,.72,.10),AZ=lin(.13,.36,.68),VD=lin(.35,.62,.18),NA=lin(.88,.45,.12),MA=lin(.40,.27,.17),CO=[AM,RJ,NA,AZ],suelo=(x,y)=>altoB(x,-y)+ALZA;
 const cua=(P,col)=>{const K=trozo(P[0][0],-P[0][2]);K.t.tri(P[0],P[1],P[2],col,Z);K.t.tri(P[0],P[2],P[3],col,Z)},tramo=(a,b,paso,f)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/paso)),ex=(b[0]-a[0])/L,ey=(b[1]-a[1])/L;for(let i=0;i<n;i++){const u=L*(i+.5)/n;f(a[0]+ex*u,a[1]+ey*u,ex,ey,L/n/2,i)}};
 // suelo: tierra, césped y baldosa, pintados en un lienzo con la forma exacta de la placita
 {const x0=498,y1=97,M=30,H=38,px=28,c=document.createElement('canvas');c.width=M*px;c.height=H*px;const g=c.getContext('2d');g.scale(px,px);const cam=P=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]-x0,y1-p[1]));g.closePath()};
  g.save();cam(PL);g.clip();g.fillStyle='#bd9560';g.fillRect(0,0,M,H);for(let i=0;i<900;i++){g.fillStyle=azar(i)<.5?'rgba(120,80,40,.10)':'rgba(230,200,150,.12)';g.beginPath();g.arc(azar(i+.3)*M,azar(i+.6)*H,.15+azar(i+.9)*.6,0,7);g.fill()}
  for(const [x,y,r]of[[517,72,5],[519,66,4],[520.5,89.5,4.5],[515,74,3],[522,82.5,2.4]])for(let i=0;i<70;i++){const a=azar(i+x)*6.28,q=Math.sqrt(azar(i*1.7+y))*r;g.fillStyle=`rgba(${110+30*azar(i)|0},${128+24*azar(i+2)|0},58,.34)`;g.beginPath();g.arc(x+Math.cos(a)*q-x0,y1-y-Math.sin(a)*q,.4+.5*azar(i+4),0,7);g.fill()}
  // paseo de baldosa: de los peldaños al centro y de ahí a la salida del otro lado
  const W=(E,s,d)=>[E.p[0]+E.e[0]*s-E.n[0]*d,E.p[1]+E.e[1]*s-E.n[1]*d],bal=[W(E1,-2.35,0),W(E1,2.35,0),[513.6,81.2],[518.4,77.3],W(E2,-1.55,0),W(E2,1.55,0),[517.8,73.6],[511.9,75.4],[508.95,77.7]];
  g.save();cam(bal);g.clip();g.translate(E1.p[0]-x0,y1-E1.p[1]);g.rotate(-Math.atan2(E1.e[1],E1.e[0]));for(let i=-40;i<90;i++)for(let j=-40;j<70;j++){const r=(i+j)&1,k=.95+.08*azar(i*7+j*3);g.fillStyle=r?`rgb(${196*k|0},${158*k|0},${148*k|0})`:`rgb(${214*k|0},${206*k|0},${196*k|0})`;g.fillRect(i*.3,j*.3,.285,.285)}g.restore();g.strokeStyle='#8f887c';g.lineWidth=.22;cam(bal);g.stroke();
  g.fillStyle='#6f7468';cam([A,...[q1,q2,q3]]);g.fill();g.restore();
  for(const E of[E1,E2]){g.save();g.globalCompositeOperation='destination-out';cam([W(E,-E.w,-.3),W(E,E.w,-.3),W(E,E.w,FO-.02),W(E,-E.w,FO-.02)]);g.fill();g.restore()}
  const nx=30,ny=38,p=[],u=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=x0+M*i/nx,y=y1-H*j/ny;p.push(x,suelo(x,y)+.02,-y);u.push(i/nx,1-j/ny);if(i<nx&&j<ny){const a=j*(nx+1)+i;ix.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(u,2));G.setIndex(ix);G.computeVertexNormals();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(G,new T.MeshLambertMaterial({map:t,alphaTest:.5}));m.receiveShadow=true;escena.add(m);
  // peldaños
  for(const E of[E1,E2])for(let i=0;i<N;i++){const d=FO*(i+.5)/N,D=(FO*i/N+FO+.15)/2,h=(FO+.15-FO*i/N)/2,[x,y]=W(E,0,D),b=altoB(...(([a,b])=>[a,-b])(W(E,0,d)));caja(trozo(x,y),x,y,b-.4,b+ALZA*(i+1)/N+(i===N-1?.025:0),E.e[0],E.e[1],E.w,h,PO.map(v=>v*(.94+.05*i)))}}
 // murete blanco y verja verde
 const muro=(a,b,verja,alt=.62)=>{tramo(a,b,1.6,(x,y,ex,ey,l)=>{const g=altoB(x,-y),K=trozo(x,y);caja(K,x,y,g-.5,g+alt,ex,ey,l+.02,.16,BL);caja(K,x,y,g+alt,g+alt+.06,ex,ey,l+.02,.2,BL);if(verja){const h=g+alt+.06;caja(K,x,y,h+.1,h+.15,ex,ey,l+.02,.02,VE);caja(K,x,y,h+.88,h+.93,ex,ey,l+.02,.025,VE);const n=Math.round(l*2/.16);for(let i=0;i<n;i++){const u=-l+(i+.5)*2*l/n;caja(K,x+ex*u,y+ey*u,h,h+.9,ex,ey,i?.009:.028,i?.009:.028,VE)}}});muroSeg(a,b)};
 const e1=s=>[E1.p[0]+E1.e[0]*s,E1.p[1]+E1.e[1]*s],e2=s=>[E2.p[0]+E2.e[0]*s,E2.p[1]+E2.e[1]*s];
 muro(A,e1(-E1.w-.15),true);muro(e1(E1.w+.15),B,false,.8);muro(B,PL[2],true);muro(PL[2],PL[3],true);muro(PL[3],e2(-E2.w-.15),true);muro(e2(E2.w+.15),PL[4],true);muro(PL[4],PL[5],true);muro(PL[5],A,true);
 for(const E of[E1,E2])for(const s of[-1,1]){const a=[E.p[0]+E.e[0]*s*(E.w+.13),E.p[1]+E.e[1]*s*(E.w+.13)],x=a[0]-E.n[0]*.45,y=a[1]-E.n[1]*.45,g=altoB(x,-y);caja(trozo(x,y),x,y,g-.4,g+.62,E.e[0],E.e[1],.13,.6,BL);muroSeg(a,[a[0]-E.n[0]*.95,a[1]-E.n[1]*.95])}
 // zona infantil: valla de tablas de colores con postes verdes y un paso
 const tablas=(a,b,paso)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);let ini=0;tramo(a,b,.17,(x,y,ex,ey,l,i)=>{const u=(i+.5)*2*l;if(paso&&u>paso[0]&&u<paso[1])return;const g=suelo(x,y),K=trozo(x,y);if(i%11===0)caja(K,x,y,g-.1,g+1.08,ex,ey,.035,.035,VE);else caja(K,x,y,g+.12,g+.92,ex,ey,.045,.014,CO[(i*7+(i>>2))%4])});
  for(const [d,e]of paso?[[0,paso[0]],[paso[1],L]]:[[0,L]]){const p=[a[0]+(b[0]-a[0])*d/L,a[1]+(b[1]-a[1])*d/L],q=[a[0]+(b[0]-a[0])*e/L,a[1]+(b[1]-a[1])*e/L];tramo(p,q,1.8,(x,y,ex,ey,l)=>{const g=suelo(x,y),K=trozo(x,y);caja(K,x,y,g-.3,g+.08,ex,ey,l+.02,.1,PO);for(const z of[.2,.8])caja(K,x,y,g+z,g+z+.05,ex,ey,l+.02,.025,VE)});muroSeg(p,q)}};
 tablas(q0,q1);tablas(q1,q2,[4.6,5.9]);tablas(q2,q3);
 // juegos de madera: tres torres con tejadillos rojos y amarillos, red, paneles y tobogán
 {const O=[504.1,80.85],e=[.55,-.835],n=[.835,.55],b=suelo(...O),K=trozo(...O),P=(u,v)=>[O[0]+e[0]*u+n[0]*v,O[1]+e[1]*u+n[1]*v],c=(u,v,y0,y1,a,d,col)=>{const p=P(u,v);caja(K,p[0],p[1],b+y0,b+y1,e[0],e[1],a,d,col)},Q=(u,v,y)=>V(P(u,v),b+y),dos=(L,col)=>{cua(L,col);cua([...L].reverse(),col)};
  const torre=(u,v,s,al,pl)=>{for(const i of[-1,1])for(const j of[-1,1])c(u+i*s,v+j*s,-.2,al,.05,.05,MA);if(pl)c(u,v,pl-.08,pl,s+.05,s+.05,MA);const r=al+.62,w=s+.22;for(const j of[-1,1]){dos([Q(u-w,v+j*w,al-.12),Q(u+w,v+j*w,al-.12),Q(u+w*.12,v+j*w,r+.05),Q(u-w*.12,v+j*w,r+.05)],AM);dos([Q(u+j*w,v-w,al-.05),Q(u+j*w,v+w,al-.05),Q(u,v+w,r),Q(u,v-w,r)],RJ)}};
  torre(-2.1,0,.45,2.7,1.1);torre(0,.3,.35,3.25,0);torre(2.1,0,.55,2.5,1.15);
  for(let i=0;i<5;i++)c(2.1-.44+i*.22,.58,1.2,1.85,.09,.02,i%2?BL:AZ);c(2.1,-.58,1.2,1.85,.5,.02,AZ);c(-2.1,.48,1.15,1.8,.45,.02,AZ);c(-2.58,0,1.15,1.8,.02,.45,VD);c(-.38,.3,.9,1.5,.02,.33,VD);
  for(let i=0;i<4;i++){c(-1.05,.05,.5+i*.42,.52+i*.42,.62,.012,NE);c(1.0,.1,.5+i*.42,.52+i*.42,.62,.012,NE);c(-1.55+i*.33,.05,.3,2,.012,.012,NE);c(.5+i*.33,.1,.3,2,.012,.012,NE)}
  const G1=lin(.62,.64,.66);dos([Q(2.6,-.28,1.18),Q(2.6,.28,1.18),Q(4.75,.28,.22),Q(4.75,-.28,.22)],G1);for(const s of[-.3,.3])dos([Q(2.6,s,1.18),Q(4.75,s,.22),Q(4.75,s,.42),Q(2.6,s,1.42)],AZ);for(let i=0;i<4;i++)c(-2.1,-.55-.12*(3-i),i*.27+.05,i*.27+.11,.32,.07,MA);
  muroSeg(P(-2.5,0),P(4.7,0))}
 // bancos de forja
 for(const [x,y,a]of[[512.4,88.3,.58],[514.7,81.9,-.68],[515.6,74.1,-.25]]){const ex=Math.cos(a),ey=Math.sin(a),g=suelo(x,y),K=trozo(x,y),k=(u,v,y0,y1,l,w,col=NE)=>caja(K,x+ex*u-ey*v,y+ey*u+ex*v,g+y0,g+y1,ex,ey,l,w,col);for(const s of[-.85,.85]){k(s,.2,0,.45,.025,.025);k(s,-.2,0,.88,.025,.025);k(s,0,.62,.65,.025,.22)}for(let i=0;i<5;i++)k(0,-.16+i*.09,.43,.46,.85,.03);k(0,-.2,.86,.9,.88,.02);k(0,-.2,.56,.59,.85,.015);for(let i=0;i<13;i++)k(-.78+i*.13,-.2,.5,.86,.01,.01);for(let i=0;i<6;i++)k(-.65+i*.26,-.2,.68,.76,.07,.012);muroSeg([x-ex*.9,y-ey*.9],[x+ex*.9,y+ey*.9])}
}
