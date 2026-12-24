// Entorno del castillo: verja, foso con restos de muralla, cubo redondo, patio en alto, rampa y torre.
// Trazado leído en la ortofoto del IGN; alzados aproximados. Metros desde el Ayuntamiento.
import * as T from 'three';
const lin=(r,g,b)=>new T.Color().setRGB(r,g,b,T.SRGBColorSpace).toArray(),Z=[0,0,0],azar=n=>{const s=Math.sin(n*71.9+1.3)*43758.5453;return s-Math.floor(s)},ss=T.MathUtils.smoothstep;
const dentroDe=(R,x,y)=>{let c=false;for(let i=0,j=R.length-1;i<R.length;j=i++){const a=R[i],b=R[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const VER=[[-48.9,-20.9],[-47.3,-21.1],[-46.2,-22.2],[-43.2,-30.5],[-39.6,-41.8]],CUR=[[-59.2,-26.2],[-54.5,-26.9],[-50,-28.2],[-47,-30.6],[-44.3,-36.5],[-41,-43]],PAT=[[-62.9,-28.6],[-58.4,-34.6],[-53,-35.7],[-49.4,-47.5]];
// rampa junto a la casa blanca: d a lo largo de su pared, s hacia fuera
const RA={o:[-45.3,-14.2],e:[-.846,-.533],n:[.533,-.846],d0:5.6,d1:17.4,s0:.45,s1:2.95},rs=(x,y)=>{const u=x-RA.o[0],v=y-RA.o[1];return[u*RA.e[0]+v*RA.e[1],u*RA.n[0]+v*RA.n[1]]},rp=(d,s)=>[RA.o[0]+RA.e[0]*d+RA.n[0]*s,RA.o[1]+RA.e[1]*d+RA.n[1]*s];
const HP=.35,HT=-.2,FOSO=[[-49.6,-22.6],[-48.2,-22.6],[-47.6,-23.2],[-44.7,-31],[-41.6,-40.4],...[...CUR].reverse(),rp(16.5,4),rp(8,4)],TER=[...CUR,[-42.5,-45.2],[-49.4,-47.5],[-53,-35.7],[-58.4,-34.6],[-62.9,-28.6]],ALTO=[rp(RA.d1,.2),rp(RA.d1,2.95),[-59.2,-26.2],...PAT,[-70.5,-57],[-80,-46],[-77,-36],[-73.5,-31],[-64.6,-26.2],[-62.4,-25.2]];
export const enZona=(x,y)=>x>-82&&x<-38&&y>-59&&y<-15;
export const altura=(x,y,h,obra)=>{const [d,s]=rs(x,y);if(d>=RA.d0&&d<=RA.d1&&s>=RA.s0&&s<=RA.s1){const p=rp(RA.d0,1.7),a=h(p[0],-p[1]);return a+(HP-a)*(d-RA.d0)/(RA.d1-RA.d0)-(obra?.12:0)}
 {const X=x+63.7,Y=y+25.65,t=-.4*X+.916*Y,u=.916*X+.4*Y;if(t>-.6&&t<5&&Math.abs(u)<1.5){const g=h(x,-y);return HP+(g-HP)*Math.max(0,t)/5}}
 if(dentroDe(ALTO,x,y)){const g=h(x,-y);return g+(HP-g)*ss((x+62)*.9+(y+38)*.43,-14,-4)}
 if(dentroDe(TER,x,y)){const g=h(x,-y);return g+(HT-g)*ss(y,-47,-38)}
 if(dentroDe(FOSO,x,y))return h(x,-y)-.75;return null};
export const caja=[-82,-38,-59,-15];
export const ZONAS=[['#c3b59b',ALTO],['#a59a74',TER],['#8b9168',FOSO]];
export const PALMAS=[[-56.4,-33.4,.8],[-55.4,-34.4,.68],[-57.4,-34.1,.6]];
export const sinArbol=(x,y)=>dentroDe(FOSO,x,y)||dentroDe(TER,x,y)||dentroDe(ALTO,x,y);
export function levanta({escena,trozo,caja,pared,V,alto,altoB,muroSeg,liso,tela}){
 const NE=lin(.13,.13,.15),PI=lin(.70,.62,.49),PC=lin(.78,.71,.58),OX=lin(.42,.24,.15),LA=lin(.42,.34,.32),MA=lin(.30,.17,.12),LD=lin(.68,.45,.32);
 const cua=(P,col,k='t')=>{const K=trozo(P[0][0],-P[0][2]);K[k].tri(P[0],P[1],P[2],col,Z);K[k].tri(P[0],P[2],P[3],col,Z)},tramo=(a,b,paso,f)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/paso)),ex=(b[0]-a[0])/L,ey=(b[1]-a[1])/L;for(let i=0;i<n;i++){const u=L*(i+.5)/n;f(a[0]+ex*u,a[1]+ey*u,ex,ey,L/n/2,i,n)}};
 // muro de mampostería visto por las dos caras, con el borde algo irregular
 const muro=(P,y0,y1,g=.35,irr=.18)=>{for(let k=1;k<P.length;k++){tramo(P[k-1],P[k],1.3,(x,y,ex,ey,l,i)=>{const t=(typeof y1==='function'?y1(x,y):y1)+irr*(azar(x*3+y*7)-.5),b=typeof y0==='function'?y0(x,y):y0,nx=ey*g,ny=-ex*g,A=[x-ex*l,y-ey*l],B=[x+ex*l,y+ey*l];liso('mam',[A[0]+nx,A[1]+ny],[B[0]+nx,B[1]+ny],b,t,0);liso('mam',[B[0]-nx,B[1]-ny],[A[0]-nx,A[1]-ny],b,t,0);liso('mam',[B[0]+nx,B[1]+ny],[B[0]-nx,B[1]-ny],b,t,0);liso('mam',[A[0]-nx,A[1]-ny],[A[0]+nx,A[1]+ny],b,t,0);caja(trozo(x,y),x,y,t-.03,t+.05,ex,ey,l+.02,g+.02,PC.map(v=>v*(.8+.2*azar(x+y))))});muroSeg(P[k-1],P[k])}};
 // zócalo y verja de la calle: pilares con bola, barrotes con punta
 const reja=(P,base,h=2.15)=>{for(let k=1;k<P.length;k++){const a=P[k-1],b=P[k];tramo(a,b,4.2,(x,y,ex,ey,l,i,n)=>{const K=trozo(x,y),g=base(x,y);for(const [z,w]of[[.12,.022],[h-.35,.022],[h-.12,.02]])caja(K,x,y,g+z,g+z+.045,ex,ey,l,w,NE);const m=Math.round(l*2/.145);for(let j=0;j<m;j++){const u=-l+(j+.5)*2*l/m,X=x+ex*u,Y=y+ey*u;caja(K,X,Y,g,g+h+.1*(j%2),ex,ey,.011,.011,NE,0,'r');caja(K,X,Y,g+h+.1*(j%2),g+h+.1+.1*(j%2),ex,ey,.028,.012,NE,0,'r')}
   const X=x-ex*l,Y=y-ey*l;if(l>1||i===0){caja(K,X,Y,g-.3,g+h+.3,ex,ey,.09,.09,NE);caja(K,X,Y,g+h+.3,g+h+.36,ex,ey,.13,.13,NE);for(let q=0;q<4;q++){const c=Math.cos(q*.785),s=Math.sin(q*.785);for(const z of[-1,1])caja(K,X+c*.11*z,Y+s*.11*z,g+h+.42,g+h+.62,c,s,.015,.02,NE);caja(K,X,Y,g+h+.62,g+h+.66,c,s,.12,.018,NE);caja(K,X,Y,g+h+.38,g+h+.42,c,s,.12,.018,NE)}}});muroSeg(a,b)}};
 const top=(x,y)=>altoB(x,-y)+.42;
 for(let k=1;k<VER.length;k++)tramo(VER[k-1],VER[k],1.5,(x,y,ex,ey,l)=>{const K=trozo(x,y),t=top(x,y);caja(K,x,y,t-2,t-.08,ex,ey,l+.03,.2,PI.map(v=>v*(.92+.14*azar(x*2+y))));caja(K,x,y,t-.08,t+.03,ex,ey,l+.03,.25,PC)});
 reja(VER,top);{const p=VER[VER.length-1],q=[-41.8,-46.9];muroSeg(p,q)}
 // restos de muralla: tres escalones, el lienzo que sale del cubo y el muro del patio
 const suelo=(x,y)=>altoB(x,-y);
 muro(CUR,(x,y)=>suelo(x,y)-1.4,(x,y)=>HT+.32+(suelo(x,y)-HT)*(1-ss(y,-47,-38)),.4);
 muro([[-56.5,-25.6],[-50.5,-26.4],[-46.6,-28.9],[-44,-33.6],[-42.4,-38.4]],(x,y)=>suelo(x,y)-1.4,(x,y)=>suelo(x,y)-.28,.35,.3);
 muro([[-50.6,-34.4],[-48,-39.6],[-45.6,-44.6]],-2.4,.35,.42);
 muro([rp(RA.d1+.1,3.15),PAT[0]],-1.4,HP+.42,.2);muro(PAT.slice(0,3),-1.4,HP+.42,.25);muro([PAT[2],[-51.2,-41.6],PAT[3]],-1.8,HP+.55,.3);muro([[-49.4,-47.5],[-58,-51.4],[-66,-55]],-2.6,HP+.5,.25);
 {const c=[-51.3,-32.8],r=1.75,n=20;for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r],q=[c[0]+Math.cos(b)*r,c[1]+Math.sin(b)*r];liso('mam',p,q,-1.4,.95,0);const K=trozo(...c);K.t.tri(V(c,.96),V(p,.95),V(q,.95),PC,Z);if(i%2===0)muroSeg(p,q)}}
 // rampa de lamas con barandilla de hierro a un lado y de chapa oxidada al otro
 {const y=d=>{const p=rp(RA.d0,1.7),a=altoB(p[0],-p[1]);return a+(HP-a)*Math.min(1,Math.max(0,(d-RA.d0)/(RA.d1-RA.d0)))+.02},P=(d,s,h)=>V(rp(d,s),y(d)+h),n=78;for(let i=0;i<n;i++){const a=RA.d0+(RA.d1-RA.d0)*i/n,b=a+(RA.d1-RA.d0)/n-.012;cua([P(a,RA.s1,0),P(b,RA.s1,0),P(b,RA.s0,0),P(a,RA.s0,0)],LA.map(v=>v*(.9+.2*azar(i))))}
  cua([P(RA.d0,RA.s0,-.012),P(RA.d0,RA.s1,-.012),P(RA.d1,RA.s1,-.012),P(RA.d1,RA.s0,-.012)].reverse(),LA.map(v=>v*.35));cua([P(RA.d0,RA.s0,-.012),P(RA.d0,RA.s1,-.012),P(RA.d1,RA.s1,-.012),P(RA.d1,RA.s0,-.012)],LA.map(v=>v*.35));
  const m=9;for(let i=0;i<m;i++){const a=RA.d0+(RA.d1-RA.d0)*i/m,b=a+(RA.d1-RA.d0)/m;for(const s of[RA.s0,RA.s1]){const ox=s===RA.s0,F=[P(a,s,ox?.1:-2.2),P(b,s,ox?.1:-2.2),P(b,s,ox?.92:.05),P(a,s,ox?.92:.05)],c=ox?OX.map(v=>v*(.85+.3*azar(i))):PI;cua(F,c);cua([...F].reverse(),c);const [x,z]=rp(a,s);caja(trozo(x,z),x,z,y(a)-.1,y(a)+1.02,1,0,.03,.03,NE);for(const h of ox?[1]:[.3,.62,1]){const G=(d,o,e)=>{const p=rp(d,s+o);return V(p,y(d)+h+e)};for(const Q of[[G(a,-.03,0),G(b,-.03,0),G(b,.03,0),G(a,.03,0)],[G(a,0,-.025),G(b,0,-.025),G(b,0,.025),G(a,0,.025)]]){cua(Q,NE);cua([...Q].reverse(),NE)}}}}
  for(const s of[RA.s0-.05,RA.s1+.1])muroSeg(rp(RA.d0,s),rp(RA.d1,s));muroSeg(rp(RA.d0+.3,RA.s1+.1),VER[0])}
 // torre: mampostería, mirador con barandilla y arco de ladrillo hasta la casa
 {const e=[-.894,-.447],n=[.447,-.894],c=[-67.35,-26.6],a=2.5,b=1.75,y1=HP+7.3,W=(u,v)=>[c[0]+e[0]*u+n[0]*v,c[1]+e[1]*u+n[1]*v],Q=[W(-a,b),W(-a,-b),W(a,-b),W(a,b)],K=trozo(...c);for(let i=0;i<4;i++){const p=Q[i],q=Q[(i+1)%4],m=(q[0]-p[0])*(p[1]-c[1])-(q[1]-p[1])*(p[0]-c[0]);m<0?liso('mam',q,p,-3,y1,.02):liso('mam',p,q,-3,y1,.02);muroSeg(p,q);const L=Math.hypot(q[0]-p[0],q[1]-p[1]),ex=(q[0]-p[0])/L,ey=(q[1]-p[1])/L,x=(p[0]+q[0])/2,y=(p[1]+q[1])/2;for(const z of[.05,1.05])caja(K,x,y,y1+z,y1+z+.05,ex,ey,L/2,.025,NE);const k=Math.round(L/.14);for(let j=0;j<=k;j++)caja(K,p[0]+ex*L*j/k,p[1]+ey*L*j/k,y1,y1+1.08,ex,ey,.011,.011,NE,0,'r')}
  caja(K,...c,y1-.1,y1+.04,e[0],e[1],a+.05,b+.05,PC);const f=W(-a-.03,.2);caja(K,...f,HP+1.6,HP+2.2,n[0],n[1],.42,.03,PC);
  const p=[-64.75,-26.1],q=[-62.7,-25.2],L=Math.hypot(q[0]-p[0],q[1]-p[1]),ex=(q[0]-p[0])/L,ey=(q[1]-p[1])/L,k=trozo(...p),mm=u=>[p[0]+ex*u,p[1]+ey*u];for(const u of[.2,L-.2]){caja(k,...mm(u),-1.5,HP+3.6,ex,ey,.22,.3,LD);muroSeg(mm(u-.2),mm(u+.2))}for(let i=0;i<14;i++){const u=.4+(L-.8)*(i+.5)/14,r=(L-.8)/2,h=HP+2.3+Math.sqrt(Math.max(0,r*r-(u-L/2)**2));caja(k,...mm(u),h,HP+3.6,ex,ey,(L-.8)/28+.005,.28,LD.map(v=>v*(.9+.15*(i%2))))}caja(k,...mm(L/2),HP+3.6,HP+3.75,ex,ey,L/2+.1,.36,MA)}
}
