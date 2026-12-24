// Lugares dibujados aparte: puente de San Sebastián, campos de fútbol y plaza de Pablo Casals.
// Medidas tomadas de la ortofoto del IGN y de la planta del Catastro. Todo se dibuja con código. Metros desde el Ayuntamiento.
import * as T from 'three';
const lin=(r,g,b)=>new T.Color().setRGB(r,g,b,T.SRGBColorSpace).toArray(),Z=[0,0,0],azar=n=>{const s=Math.sin(n*127.1+3.7)*43758.5453;return s-Math.floor(s)};
const dentroDe=(R,x,y)=>{let c=false;for(let i=0,j=R.length-1;i<R.length;j=i++){const a=R[i],b=R[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};

// --- puente: t recorre el tablero (de sur a norte), s sigue el cauce del arroyo
const PU={x:-208.35,y:-110.5,ux:.654,uy:.756,l:11.4,a:1.75,h0:-22.4,h1:-23.05},ts=(x,y)=>[(x-PU.x)*PU.ux+(y-PU.y)*PU.uy,(x-PU.x)*PU.uy-(y-PU.y)*PU.ux];
const tablero=t=>PU.h0+(PU.h1-PU.h0)*(t+PU.l)/(2*PU.l)+.45*(1-(t/PU.l)**2);
// el relieve público, cada 10 m, no recoge el cauce: se rebaja al construir el suelo
export const cauce=(x,y)=>{const [t,s]=ts(x,y);return Math.abs(t)<4?4.2*(1-T.MathUtils.smoothstep(Math.abs(s),20,46)):0};
export const sobrePuente=(x,y)=>{const [t,s]=ts(x,y);return Math.abs(t)<=PU.l&&Math.abs(s)<PU.a?tablero(t):null};
export const parteCamino=calles=>{const c=calles.find(c=>c.p.some((p,i)=>i&&Math.hypot(p[0]+197.5,p[1]+94.4)<.3&&Math.hypot(c.p[i-1][0]+209.5,c.p[i-1][1]+116.9)<.3));if(!c)return;const k=c.p.findIndex(p=>Math.hypot(p[0]+209.5,p[1]+116.9)<.3);calles.push({...c,p:[[-201.2,-102.3],...c.p.slice(k+1)]});c.p=[...c.p.slice(0,k),[-215.6,-118.9]]};

// --- campos de fútbol: esquinas del rectángulo de juego (arriba izquierda, arriba derecha, abajo derecha, abajo izquierda)
const MP=[[891.6,-153.6],[993.4,-167.1],[985.5,-230],[883.4,-217.6]],LO=[[414.2,-608.1],[479.8,-599.1],[493.7,-699.8],[428.1,-708.7]];
const PISTA=[[497,-709.4],[501.3,-699.2],[502.3,-685.7],[491.4,-608.4],[488.9,-600.8],[485.2,-594.3],[480,-588],[472.9,-582.7],[464.2,-578.4],[454.3,-575.8],[444.6,-575.8],[435.5,-577.7],[426.6,-581.9],[420.4,-586.6],[414.3,-593.2],[409.4,-601.3],[425.3,-716.6],[429.5,-721.2],[437.7,-726.7],[445,-730.3],[456.2,-732.3],[466.5,-731.6],[475.9,-728.9],[483.6,-724.3],[490.8,-717.8]];
const CERCAS=[[[884,-139],[1002,-155],[991,-241],[875,-227]],[[402,-598],...PISTA.slice(3,16).reverse(),...PISTA.slice(0,3).reverse(),...PISTA.slice(16).reverse(),[419,-722]]];
export const enCampo=(x,y)=>x>400&&x<1003&&y<-138&&(x>870||y<-570)&&(CERCAS.some(c=>dentroDe(c,x,y))||dentroDe(PISTA,x,y));
export const esCampo=p=>[[943,-190],[454,-650]].some(([x,y])=>dentroDe(p,x,y));
export const esGradaSur=b=>b.R[0].length===4&&dentroDe(b.R[0],933,-229);

// --- colegio El Olivo e iglesia de la plaza de los Olivares
export const COLEGIO=['6701001VG1860S'];
const VALLA=[[[991.8,-397.1],[993.2,-393.8]],[[994.9,-389.9],[1010.6,-353.7],[1070.8,-389.3],[1049,-436.4],[1048.7,-440.1],[1044.4,-448.1],[1039.8,-453.7],[978.6,-432.9],[988.4,-406.2]]];

// --- plaza de Pablo Casals
export const PLACA='Plaza de Pablo Casals',CASALS=[[58.9,-.3],[60.4,-27.1],[82.2,-26.3],[81.1,-4.6],[69.3,-1.3],[65.9,.8]];
export const enCasals=(x,y)=>x>58&&x<83&&dentroDe(CASALS,x,y);

export function levanta({escena,trozo,caja,pared,V,alto,altoB,muroSeg,tePir,ed}){
 // PUENTE
 {const {x,y,ux,uy,l,a}=PU,K=trozo(x,y),P=(t,s)=>[x+ux*t+uy*s,y+uy*t-ux*s],PI=lin(.66,.61,.52),DO=lin(.80,.75,.64),SU=lin(.56,.53,.47),R=3.5,yc=-27.1,al=t=>Math.abs(t)<R?yc+Math.sqrt(R*R-t*t):-29.5,L=l+1.2,q=[.4,1,5,0];
  for(const s of[-1,1]){for(let t=-L;t<L-.01;t+=.3){const u=t+.3,p=P(t,s*(a+.2)),r=P(u,s*(a+.2)),A=s<0?r:p,B=s<0?p:r,h=tablero(Math.min(l,Math.max(-l,t)))+.95,k=tablero(Math.min(l,Math.max(-l,u)))+.95,c=PI.map(v=>v*(.9+.2*azar(Math.floor(t*1.3)+s)));
    pared(K,B,A,Math.max(al(t),al(u)),s<0?h:k,s<0?k:h,-29.5,9,2*L,s<0?t+L:L-u,s<0?u+L:L-t,c,q);
    const i=P(t,s*(a-.18)),j=P(u,s*(a-.18)),C=s<0?i:j,D=s<0?j:i;pared(K,D,C,h-1.3,s<0?k:h,s<0?h:k,-29.5,9,2*L,t+L,u+L,c,q);
    const e=[V(p,h),V(r,k),V(j,k),V(i,h)],m=DO.map(v=>v*(.86+.14*azar(Math.floor(t)*3+s)));for(const [f,g,o]of s>0?[[0,1,2],[0,2,3]]:[[0,2,1],[0,3,2]])K.t.tri(e[f],e[g],e[o],m,Z)}
   muroSeg(P(-L,s*a),P(L,s*a));for(const t of[-L,L]){const p=P(t,s*a);caja(K,...p,alto(p[0],-p[1])-1,tablero(Math.sign(t)*l)+1.1,ux,uy,.28,.28,DO)}
   for(let i=0;i<19;i++){const b=i/19*Math.PI,d=(i+1)/19*Math.PI,O=(r,g)=>V(P(Math.cos(g)*r,s*(a+.26)),yc+Math.sin(g)*r),e=[O(R,b),O(R+.5,b),O(R+.5,d-.012),O(R,d-.012)],m=DO.map(v=>v*(.84+.2*azar(i+s*7)));for(const [f,g,o]of s>0?[[0,2,1],[0,3,2]]:[[0,1,2],[0,2,3]])K.t.tri(e[f],e[g],e[o],m,Z)}}
  for(let i=0;i<16;i++){const b=i/16*Math.PI,d=(i+1)/16*Math.PI,O=(g,s)=>V(P(Math.cos(g)*R,s*(a+.24)),yc+Math.sin(g)*R),e=[O(b,-1),O(d,-1),O(d,1),O(b,1)],m=DO.map(v=>v*.8);K.t.tri(e[0],e[1],e[2],m,Z);K.t.tri(e[0],e[2],e[3],m,Z)}
  for(const z of[-1,1]){const e=[V(P(z*R,-a-.2),yc-3),V(P(z*R,a+.2),yc-3),V(P(z*R,a+.2),yc),V(P(z*R,-a-.2),yc)],m=DO.map(v=>v*.75);K.t.tri(e[0],e[1],e[2],m,Z);K.t.tri(e[0],e[2],e[3],m,Z);K.t.tri(e[0],e[2],e[1],m,Z);K.t.tri(e[0],e[3],e[2],m,Z)}
  for(let t=-l;t<l-.01;t+=.5){const h=tablero(t)+.015,k=tablero(t+.5)+.015,e=[V(P(t,-a),h),V(P(t+.5,-a),k),V(P(t+.5,a),k),V(P(t,a),h)],m=SU.map(v=>v*(.93+.12*azar(t*9)));K.t.tri(e[0],e[2],e[1],m,Z);K.t.tri(e[0],e[3],e[2],m,Z)}}

 // suelo pintado en un lienzo, a ras del terreno
 const pinta=(C,M,N,px,f,alt=alto)=>{const c=document.createElement('canvas');c.width=Math.round(M*px);c.height=Math.round(N*px);const g=c.getContext('2d');g.scale(px,px);f(g);const nx=Math.ceil(M/2),ny=Math.ceil(N/2),p=[],uv=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,x=C.o[0]+C.e[0]*u*M+C.f[0]*v*N,y=C.o[1]+C.e[1]*u*M+C.f[1]*v*N;p.push(x,alt(x,-y)+.07,-y);uv.push(u,1-v);if(i<nx&&j<ny){const a=j*(nx+1)+i;ix.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setIndex(ix);G.computeVertexNormals();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(G,new T.MeshLambertMaterial({map:t,alphaTest:.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.receiveShadow=true;escena.add(m)};
 const marco=(Q,m)=>{const M=Math.hypot(Q[1][0]-Q[0][0],Q[1][1]-Q[0][1]),N=Math.hypot(Q[3][0]-Q[0][0],Q[3][1]-Q[0][1]),e=[(Q[1][0]-Q[0][0])/M,(Q[1][1]-Q[0][1])/M],f=[e[1],-e[0]];return{e,f,M,N,o:[Q[0][0]-(e[0]+f[0])*m,Q[0][1]-(e[1]+f[1])*m],m}};
 // césped a franjas y líneas reglamentarias; "largo" es el lado que une las porterías
 const cesped=(g,x,y,L,A,m)=>{g.fillStyle='#4c7347';g.fillRect(x-m,y-m,L+2*m,A+2*m);for(let i=0;i<18;i+=2){g.fillStyle='#567f4f';g.fillRect(x+i*L/18,y,L/18,A)}g.strokeStyle='#f3f5ee';g.lineWidth=.16;const S=(a,b,c,d)=>g.strokeRect(x+a,y+b,c,d),ar=(a,b,r,s,e)=>{g.beginPath();g.arc(x+a,y+b,r,s,e);g.stroke()};S(0,0,L,A);S(0,0,L/2,A);ar(L/2,A/2,9.15,0,7);g.fillStyle='#f3f5ee';for(const a of[L/2,11,L-11]){g.beginPath();g.arc(x+a,y+A/2,.22,0,7);g.fill()}for(const s of[0,1]){S(s?L-16.5:0,A/2-20.16,16.5,40.32);S(s?L-5.5:0,A/2-9.16,5.5,18.32);ar(s?L-11:11,A/2,9.15,(s?Math.PI:0)-.926,(s?Math.PI:0)+.926)}for(const [a,b,s]of[[0,0,0],[L,0,1],[L,A,2],[0,A,3]])ar(a,b,1,s*1.5708,s*1.5708+1.5708)};
 const WH=[.92,.92,.9],porteria=(x,y,dx,dy)=>{const K=trozo(x,y),h=alto(x,-y),px=-dy,py=dx,b=(u,v,y0,y1,lu,lv,c=WH)=>caja(K,x+px*u+dx*v,y+py*u+dy*v,h+y0,h+y1,px,py,lu,lv,c);for(const s of[-1,1]){b(s*3.72,0,0,2.5,.06,.06);b(s*3.72,1.8,0,1.9,.03,.03);b(s*3.72,.9,2.36,2.42,.03,.9);muroSeg([x+px*s*3.72,y+py*s*3.72],[x+px*s*3.72+dx*1.8,y+py*s*3.72+dy*1.8])}b(0,0,2.38,2.5,3.78,.06);const R=[.8,.82,.8];for(let i=-12;i<=12;i++)b(i*.3,1.8,0,1.9,.008,.008,R);for(let j=0;j<7;j++)b(0,1.8,j*.3,j*.3+.016,3.72,.008,R);b(0,1.8,1.88,1.92,3.72,.03);muroSeg([x+px*3.72+dx*1.8,y+py*3.72+dy*1.8],[x-px*3.72+dx*1.8,y-py*3.72+dy*1.8])};
 // grada: a-b es el borde que mira al campo y crece hacia la izquierda de a-b
 const HO=lin(.74,.72,.67),VE=lin(.33,.60,.42),BL=[.88,.88,.85],grada=(a,b,{fo,filas,techo,asi,pie=1.6,h=5.2,poste=VE})=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),ex=(b[0]-a[0])/L,ey=(b[1]-a[1])/L,nx=-ey,ny=ex,n=Math.max(1,Math.round(L/6)),w=L/n,pa=(fo-pie-.3)/filas,Q=(u,d)=>[a[0]+ex*u+nx*d,a[1]+ey*u+ny*d];
  for(let i=0;i<n;i++){const u=(i+.5)*w,p0=Q(u,pie),g=alto(p0[0],-p0[1]),K=trozo(...p0);for(let j=0;j<filas;j++){const [x,y]=Q(u,pie+pa*(j+.5)+.15*0),t=g+.42*(j+1);caja(K,x,y,g-1,t,ex,ey,w/2+.01,pa/2,HO);if(asi)for(let k=0,m=Math.floor(w/.52);k<m;k++){if(i%3===0&&k<2)continue;const [X,Y]=Q(i*w+(k+.5)*w/m,pie+pa*(j+.62));caja(K,X,Y,t,t+.36,ex,ey,.21,.17,asi[(k>>2)+j+i&1])}}
   if(techo){const t=g+.42*filas,[x,y]=Q(u,fo-.12);caja(K,x,y,g-1,g+h-.75,ex,ey,w/2+.01,.12,BL);const [X,Y]=Q(i*w+.1,pie+pa*1.1);caja(K,X,Y,g-.3,g+h-.35,ex,ey,.1,.1,poste);const e=[Q(i*w,-.4),Q((i+1)*w+.01,-.4),Q((i+1)*w+.01,fo+.1),Q(i*w,fo+.1)],H=[h+.1,h+.1,h-.75,h-.75],v=d=>e.map((p,i)=>V(p,g+H[i]+d)),s=v(.09),o=v(0),OS=lin(.55,.57,.57);K.t.tri(s[0],s[1],s[2],techo,Z);K.t.tri(s[0],s[2],s[3],techo,Z);K.t.tri(o[0],o[2],o[1],OS,Z);K.t.tri(o[0],o[3],o[2],OS,Z);
     const [fx,fy]=Q(u,-.35);caja(K,fx,fy,g+h+.02,g+h+.3,ex,ey,w/2,.05,poste);caja(K,fx,fy,g+h-.5,g+h-.42,ex,ey,w/2,.04,poste);for(let k=0;k<4;k++){const [A,B]=Q((i+k/4)*w,-.35);caja(K,A,B,g+h-.5,g+h+.1,ex,ey,.03,.03,poste)}}}
  const p=Q(0,pie),q=Q(L,pie),r=Q(L,fo),s=Q(0,fo);muroSeg(p,q);muroSeg(q,r);muroSeg(r,s);muroSeg(s,p)};
 const tapia=(a,b,h,c,gr=.12)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/6),ex=(b[0]-a[0])/L,ey=(b[1]-a[1])/L;for(let i=0;i<n;i++){const x=a[0]+ex*L*(i+.5)/n,y=a[1]+ey*L*(i+.5)/n,g=alto(x,-y);caja(trozo(x,y),x,y,g-1,g+h,ex,ey,L/n/2+.02,gr,c)}muroSeg(a,b)};
 const valla=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(L/2.5),ex=(b[0]-a[0])/L,ey=(b[1]-a[1])/L,w=L/n,V2=VE.map(v=>v*.82);for(let i=0;i<=n;i++){const x=a[0]+ex*w*i,y=a[1]+ey*w*i,g=alto(x,-y),K=trozo(x,y);caja(K,x,y,g-.2,g+1.12,ex,ey,.05,.05,VE);if(i<n){const X=x+ex*w/2,Y=y+ey*w/2,h=alto(X,-Y);caja(K,X,Y,h+.12,h+.95,ex,ey,w/2,.02,V2);caja(K,X,Y,h+1.02,h+1.08,ex,ey,w/2,.03,VE)}}muroSeg(a,b)};
 const foco=(x,y,dx,dy)=>{const K=trozo(x,y),g=alto(x,-y),GR=lin(.55,.60,.58);for(const [i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]])caja(K,x+i*.32,y+j*.32,g-.5,g+18,1,0,.045,.045,GR);for(let h=1;h<18;h+=1.2){caja(K,x,y-.32,g+h,g+h+.05,1,0,.32,.03,GR);caja(K,x,y+.32,g+h,g+h+.05,1,0,.32,.03,GR);caja(K,x-.32,y,g+h,g+h+.05,1,0,.03,.32,GR);caja(K,x+.32,y,g+h,g+h+.05,1,0,.03,.32,GR)}for(let r=0;r<2;r++)for(let i=-1;i<=1;i++)caja(K,x-dy*i*.8+dx*.4,y+dx*i*.8+dy*.4,g+17.4+r*.8,g+18+r*.8,-dy,dx,.33,.16,[.95,.95,.9]);muroSeg([x-.3,y],[x+.3,y])};
 const banquillo=(x,y,ex,ey)=>{const K=trozo(x,y),g=alto(x,-y),nx=-ey,ny=ex,A=lin(.35,.55,.75);caja(K,x+nx*.6,y+ny*.6,g,g+1.9,ex,ey,3,.04,A);caja(K,x+nx*.1,y+ny*.1,g+1.88,g+1.94,ex,ey,3,.6,A);caja(K,x+nx*.3,y+ny*.3,g,g+.45,ex,ey,2.8,.2,BL);for(const s of[-1,1])caja(K,x+ex*3*s+nx*.1,y+ey*3*s+ny*.1,g,g+1.9,ex,ey,.04,.55,A);muroSeg([x-ex*3,y-ey*3],[x+ex*3,y+ey*3])};

 // ESTADIO MATÍAS PRATS: gradas metálicas verdes con asientos blancos y rosados, como en la foto del Catastro
 {const C=marco(MP,1.2);pinta(C,C.M+2.4,C.N+2.4,10,g=>cesped(g,1.2,1.2,C.M,C.N,1.2));const {e,f,M,N}=C,P=(u,v)=>[MP[0][0]+e[0]*u+f[0]*v,MP[0][1]+e[1]*u+f[1]*v];
  porteria(...P(0,N/2),-e[0],-e[1]);porteria(...P(M,N/2),e[0],e[1]);const A=[lin(.93,.92,.90),lin(.80,.62,.70)],GT=lin(.62,.66,.68);
  grada(P(M+1,N+1.7),P(-1,N+1.7),{fo:7.8,filas:4,techo:GT,asi:A});// sur, junto a la avenida: crece hacia fuera
  grada([889.6,-150.9],[934.4,-156.4],{fo:7,filas:4,techo:GT,asi:A});grada([956.2,-159.2],[995.4,-164.3],{fo:7,filas:4,techo:GT,asi:A});
  grada([880.6,-208],[888,-155.5],{fo:4,filas:3,pie:.4});
  tapia([999.4,-163],[989,-238],2.4,BL);tapia([876,-211],[883.6,-153],2.6,BL);
  valla(P(-1.4,-1.4),P(M/2-9,-1.4));valla(P(M/2+9,-1.4),P(M+1.4,-1.4));valla(P(M+1.4,-1.4),P(M+1.4,N+1.4));valla(P(M+1.4,N+1.4),P(-1.4,N+1.4));valla(P(-1.4,N+1.4),P(-1.4,3));
  for(const [x,y,d]of[[906.7,-226.6,1],[941.4,-231,1],[979.7,-236,1],[920,-146.6,-1],[1001.5,-157,-1]])foco(x,y,-f[0]*d,-f[1]*d);for(const s of[-1,1])banquillo(...P(M/2+s*14,-2.6),e[0],e[1])}

 // LOMA DE LOS SANTOS: campo con pista de atletismo y grada cubierta azul
 {const o=[398,-572],c=[(PISTA[2][0]+PISTA[15][0])/2,-654];pinta({o,e:[1,0],f:[0,-1]},108,164,8,g=>{const tr=(k,cb=0)=>{g.beginPath();const n=PISTA.length,q=PISTA.map((p,i)=>{const a=PISTA[(i+n-1)%n],b=PISTA[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l;return[p[0]-nx*k-o[0],o[1]-p[1]-ny*k*-1*-1]});q.forEach((p,i)=>{const r=q[(i+1)%n],m=[(p[0]+r[0])/2,(p[1]+r[1])/2];if(!i){const z=q[n-1];g.moveTo((p[0]+z[0])/2,(p[1]+z[1])/2)}g.quadraticCurveTo(p[0],p[1],m[0],m[1])});g.closePath()};
    // el sentido del contorno decide hacia dónde se encoge
    const dentroK=k=>{g.save();g.translate(c[0]-o[0],o[1]-c[1]);const sx=1-k/46,sy=1-k/78;g.scale(sx,sy);g.translate(-(c[0]-o[0]),-(o[1]-c[1]));tr(0);g.restore()};
    tr(0);g.fillStyle='#a8574b';g.fill();for(let i=0;i<=5;i++){dentroK(i*1.15+.15);g.strokeStyle='#efe3da';g.lineWidth=.07;g.stroke()}dentroK(6);g.fillStyle='#c4bba8';g.fill();
    // canchas de baloncesto en los fondos
    for(const [x,y]of[[446,-592],[461.5,-717]]){g.save();g.translate(x-o[0],o[1]-y);g.rotate(-.137);g.strokeStyle='#f4f2ea';g.lineWidth=.08;g.strokeRect(-13,-6,26,12);g.fillStyle='#3f6fa8';g.fillRect(-13,-2,4.6,4);g.fillRect(8.4,-2,4.6,4);g.beginPath();g.arc(0,0,1.6,0,7);g.fill();g.restore()}
    const a=LO[0],b=LO[1],d=LO[3];g.save();g.translate(d[0]-o[0],o[1]-d[1]);const L=Math.hypot(a[0]-d[0],a[1]-d[1]),W=Math.hypot(b[0]-a[0],b[1]-a[1]);g.rotate(Math.atan2(-(a[1]-d[1]),a[0]-d[0]));cesped(g,0,0,L,W,.8);g.restore()});
  const m=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],d=[-.137,.991];porteria(...m(LO[0],LO[1]),...d);porteria(...m(LO[2],LO[3]),-d[0],-d[1]);const AZ=lin(.30,.42,.56);
  grada([418,-694],[408.4,-624],{fo:4.6,filas:3,techo:AZ,asi:[lin(.30,.48,.70),lin(.92,.92,.9)],pie:.7,h:4.4,poste:lin(.72,.74,.75)});grada([421.4,-718],[418.6,-698],{fo:3.4,filas:3,pie:.3});grada([407.6,-618],[405.6,-601],{fo:3.4,filas:3,pie:.3});
  for(const [x,y,s]of[[404.5,-597,1],[423.5,-724,1],[494,-592,-1],[506,-706,-1]])foco(x,y,s,0)}

 // COLEGIO EL OLIVO: murete de bloque con verja oscura y puerta a la calle Pablo Picasso, como en la foto del Catastro
 {const BQ=lin(.63,.61,.58),FE=lin(.13,.14,.15);for(const L of VALLA)for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/3)),ex=(b[0]-a[0])/l,ey=(b[1]-a[1])/l,w=l/n;for(let k=0;k<n;k++){const p=[a[0]+ex*w*k,a[1]+ey*w*k],q=[p[0]+ex*w,p[1]+ey*w],x=(p[0]+q[0])/2,y=(p[1]+q[1])/2,g=alto(x,-y),h0=alto(p[0],-p[1]),h1=alto(q[0],-q[1]),K=trozo(x,y);caja(K,x,y,g-1,Math.max(h0,h1)+.75,ex,ey,w/2+.01,.1,BQ);caja(K,...p,h0-.5,h0+(k%4?2:2.25),ex,ey,k%4?.04:.2,k%4?.04:.2,k%4?FE:BQ);const t=Math.max(h0,h1)+.75,e=[V(p,t),V(q,t),V(q,t+1.2),V(p,t+1.2)];K.r.tri(e[0],e[1],e[2],[1,1,1],[[0,0,1],[w,0,1],[w,1,1]]);K.r.tri(e[0],e[2],e[3],[1,1,1],[[0,0,1],[w,1,1],[0,1,1]])}muroSeg(a,b)}
  for(const p of[[993.2,-393.8],[994.9,-389.9]]){const h=alto(p[0],-p[1]);caja(trozo(...p),...p,h-.5,h+2.3,.4,.917,.25,.25,BQ)}}
 // IGLESIA de la plaza de los Olivares: torre ochavada con campanario y chapitel, según la foto del Catastro
 {const X=1084.4,Y=-446,K=trozo(X,Y),g=alto(X,-Y),CA=[.87,.87,.86],OC=lin(.72,.48,.32),PZ=lin(.30,.31,.34),N=8,P=(r,a,h)=>V([X+Math.cos(a)*r,Y+Math.sin(a)*r],g+h),an=i=>(i+.5)*Math.PI/4+.45,anillo=(r,h0,h1,c,r2=r)=>{for(let i=0;i<N;i++){const a=an(i),b=an(i+1),e=[P(r,a,h0),P(r,b,h0),P(r2,b,h1),P(r2,a,h1)];K.t.tri(e[0],e[1],e[2],c,Z);if(r2>.02)K.t.tri(e[0],e[2],e[3],c,Z)}},hueco=(i,r,h0,h1,w,c)=>{const a=an(i),b=an(i+1),m=(a+b)/2,k=Math.cos((b-a)/2)*r+.03,x=X+Math.cos(m)*k,y=Y+Math.sin(m)*k;caja(K,x,y,g+h0,g+h1,-Math.sin(m),Math.cos(m),w,.02,c)},NG=lin(.10,.10,.12);
  anillo(2.25,-1,3.9,CA);anillo(2.4,3.9,4.1,CA);anillo(2.4,4.1,4.25,CA,1.75);anillo(1.75,4.2,7.6,CA);anillo(1.95,7.6,7.85,OC);anillo(1.95,7.85,7.95,OC,1.7);anillo(1.7,7.9,9.9,CA);anillo(1.95,9.9,10.15,OC);anillo(1.95,10.15,13.2,PZ,.01);
  for(let i=0;i<N;i++){hueco(i,2.25,.8,3,.09,NG);hueco(i,1.7,8.25,9.4,.33,NG);if(i%2){hueco(i,1.75,4.9,5.7,.16,NG);hueco(i,1.75,6.2,7,.16,NG)}}
  // hastial curvo con óculo sobre la nave
  {const A=[1074.9,-440.95],B=[1083,-444.75],l=Math.hypot(B[0]-A[0],B[1]-A[1]),ex=(B[0]-A[0])/l,ey=(B[1]-A[1])/l,q=(u,h,d)=>V([A[0]+ex*u+ey*d,A[1]+ey*u-ex*d],g+h),al=u=>{const t=Math.abs(u/l-.5)*2;return t<.36?7.6+1.35*Math.sqrt(1-(t/.36)**2)*.9:t<.7?7.6:7.6-.9*Math.sin((t-.7)/.3*1.5708)};for(let i=0;i<28;i++){const u=i*l/28,v=(i+1)*l/28,e=[q(u,3,.16),q(v,3,.16),q(v,al(v),.16),q(u,al(u),.16)];K.t.tri(e[0],e[1],e[2],CA,Z);K.t.tri(e[0],e[2],e[3],CA,Z);K.t.tri(e[1],e[0],e[3],CA,Z);K.t.tri(e[1],e[3],e[2],CA,Z);for(const [d0,d1,y0,y1]of[[.3,.3,-.1,.1],[.3,-.06,.1,.1]]){const c=[q(u,al(u)+y0,d0),q(v,al(v)+y0,d0),q(v,al(v)+y1,d1),q(u,al(u)+y1,d1)];K.t.tri(c[0],c[1],c[2],OC,Z);K.t.tri(c[0],c[2],c[3],OC,Z);K.t.tri(c[1],c[0],c[3],OC,Z);K.t.tri(c[1],c[3],c[2],OC,Z)}}
   const disco=(u,h,r,d,c)=>{for(let i=0;i<16;i++){const a=i/8*Math.PI,b=(i+1)/8*Math.PI;K.t.tri(q(u,h,d),q(u+Math.cos(a)*r,h+Math.sin(a)*r,d),q(u+Math.cos(b)*r,h+Math.sin(b)*r,d),c,Z)}};disco(l/2,7.65,.62,.19,OC);disco(l/2,7.65,.42,.21,CA);disco(l/2,7.65,.2,.23,OC);
   for(const u of[1.5,l-2.2]){const e=(a,b,h0,h1,d,c)=>{const p=[q(a,h0,d),q(b,h0,d),q(b,h1,d),q(a,h1,d)];K.t.tri(p[0],p[1],p[2],c,Z);K.t.tri(p[0],p[2],p[3],c,Z)};e(u-.6,u+.6,3.6,5.9,.18,OC);e(u-.48,u+.48,3.6,5.78,.2,NG)}}
  caja(K,X,Y,g+13.1,g+14.3,1,0,.035,.035,NG);caja(K,X,Y,g+13.75,g+13.82,1,0,.3,.035,NG);for(let i=0;i<4;i++){const a=an(i*2),b=an(i*2+2);muroSeg([X+Math.cos(a)*2.25,Y+Math.sin(a)*2.25],[X+Math.cos(b)*2.25,Y+Math.sin(b)*2.25])}}
 // PLAZA DE PABLO CASALS: placita elevada con pérgola, toldos y caseta
 {const K=trozo(70,-12),C=[71.4,-11.8],top=cotaCasals(altoB),ST=lin(.80,.76,.68),LA=lin(.66,.45,.36),LB=lin(.70,.48,.38),HI=lin(.10,.11,.11),MA=lin(.36,.24,.16),BL2=[.86,.84,.77];
  const O=(r,a)=>[C[0]+Math.cos(a)*r,C[1]+Math.sin(a)*r],R8=5/Math.cos(Math.PI/8),ve=k=>O(R8,(k+.5)*Math.PI/4);
  // suelo de baldosa clara y rojiza
  const losa=(g,w,h)=>{g.fillStyle='#d9d1c5';g.fillRect(0,0,w,h);for(let j=0;j<h/.4;j++)for(let i=0;i<w/.4;i++){const b=i%6===0||j%6===0,r=azar(i*31+j*7);g.fillStyle=b?`rgba(168,112,96,${.55+.2*r})`:(i+j)&1?`rgba(176,132,118,${.3+.15*r})`:`rgba(255,255,255,${.1*r})`;g.fillRect(i*.4,j*.4,.39,.39)}g.strokeStyle='rgba(120,100,90,.35)';g.lineWidth=.015;for(let i=0;i<w;i+=.4){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke()}for(let j=0;j<h;j+=.4){g.beginPath();g.moveTo(0,j);g.lineTo(w,j);g.stroke()}};
  const reco=(g,P,ox,oy)=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]-ox,oy-p[1]));g.clip()};
  pinta({o:[58,2],e:[1,0],f:[0,-1]},26,30,24,g=>{reco(g,[[58.9,-3.4],[60,-27],[84,-26.2],[83.4,-5],[81,-4.4],[73.8,-1],[69.3,-1.6]],58,2);losa(g,26,30)},altoB);
  pinta({o:[C[0]-5.6,C[1]+5.6],e:[1,0],f:[0,-1]},11.2,11.2,40,g=>{reco(g,[0,1,2,3,4,5,6,7].map(ve),C[0]-5.6,C[1]+5.6);losa(g,11.2,11.2)},()=>top-.05);
  const barra=(a,b,y0,y1,gr,c)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);caja(K,(a[0]+b[0])/2,(a[1]+b[1])/2,y0,y1,(b[0]-a[0])/l,(b[1]-a[1])/l,l/2+.03,gr,c)},mz=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  const verja=(a,b,h)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[V(a,h),V(b,h),V(b,h+.95),V(a,h+.95)];K.r.tri(e[0],e[1],e[2],[1,1,1],[[0,0,1],[l,0,1],[l,1,1]]);K.r.tri(e[0],e[2],e[3],[1,1,1],[[0,0,1],[l,1,1],[0,1,1]])};
  const muro=(a,b)=>{const g=Math.min(altoB(a[0],-a[1]),altoB(b[0],-b[1]))-.4;barra(a,b,g,top+.08,.16,ST);const n=mz(a,b,.5),l=Math.hypot(n[0]-C[0],n[1]-C[1]),q=.05,d=[(n[0]-C[0])/l*q,(n[1]-C[1])/l*q],A=mz(a,b,.07),B=mz(a,b,.93);for(let y=top-.16,i=0;y>g+.35;y-=.09,i++)barra([A[0]+d[0],A[1]+d[1]],[B[0]+d[0],B[1]+d[1]],y-.075,y,.16,i&1?LA:LB);barra(a,b,top+.08,top+.17,.24,ST);verja(a,b,top+.17);muroSeg(a,b)};
  for(let k=0;k<8;k++){const a=ve(k),b=ve((k+1)%8);if(k===ES.k){muro(a,mz(a,b,.5-ES.w/2/4.142));muro(mz(a,b,.5+ES.w/2/4.142),b)}else muro(a,b)}
  // escalones para subir
  {const n=ES.n,g=altoB(C[0]+n[0]*(5+ES.f),-(C[1]+n[1]*(5+ES.f))),N=pasosCasals(altoB);for(let i=0;i<N;i++){const d=5+ES.f*(1-(i+.5)/N);caja(K,C[0]+n[0]*d,C[1]+n[1]*d,g-.4,g+(top-g)*(i+1)/N,-n[1],n[0],ES.w/2,ES.f/N/2+.01,ST)}for(const s of[-1,1]){const P=d=>[C[0]+n[0]*d-n[1]*s*ES.w/2,C[1]+n[1]*d+n[0]*s*ES.w/2];muroSeg(P(5),P(5+ES.f));for(const d of[5.1,5+ES.f])caja(K,...P(d),g-.2,(d<5.2?top:g)+.95,1,0,.03,.03,HI);const a=P(5.1),b=P(5+ES.f),z=.03;for(const w of[-z,z]){const e=[V(a,top+.9),V(b,g+.9),V(b,g+.96),V(a,top+.96)];K.t.tri(e[0],e[1],e[2],HI,Z);K.t.tri(e[0],e[2],e[3],HI,Z);K.t.tri(e[0],e[2],e[1],HI,Z);K.t.tri(e[0],e[3],e[2],HI,Z)}}}
  // pérgola de hierro cubierta de enredadera
  const ic=new T.IcosahedronGeometry(1,1).attributes.position,mata=(x,y,h,r,c,k)=>{const q=i=>{const X=ic.getX(i),Y=ic.getY(i),W=ic.getZ(i),j=.78+.4*azar(Math.round(X*50)+Math.round(Y*50)*3+Math.round(W*50)*7+k);return[x+X*r*j,h+Y*r*j*.8,-y+W*r*j]};for(let i=0;i<ic.count;i+=3)K.t.tri(q(i),q(i+1),q(i+2),c.map(v=>v*(.75+.5*azar(i+k))),Z)};
  const VD=[lin(.33,.45,.16),lin(.27,.40,.14),lin(.40,.50,.20)],FL=lin(.80,.42,.50);let m=1;
  for(let k=0;k<8;k++){const a=(k+.5)*Math.PI/4,b=a+Math.PI/4,p=O(4.35,a),q=O(4.35,b),r=O(2.9,a),s=O(2.9,b);caja(K,...p,top,top+2.75,1,0,.05,.05,HI);muroSeg([p[0]-.05,p[1]],[p[0]+.05,p[1]]);barra(p,q,top+2.7,top+2.78,.04,HI);barra(r,s,top+2.7,top+2.78,.04,HI);barra(p,r,top+2.7,top+2.78,.04,HI);
   for(let i=0;i<5;i++){m++;const t=(i+.5)/5,x=mz(mz(p,q,t),mz(r,s,t),.15+.6*azar(m));mata(x[0],x[1],top+2.95+.2*azar(m+2),.62+.25*azar(m+4),VD[m%3],m)}if(k%2===0)for(let i=0;i<8;i++){m++;mata(p[0]+.3*azar(m)-.15,p[1]+.3*azar(m+5)-.15,top+.35+i*.33,.24+.16*azar(m+1),VD[m%3],m)}for(let i=0;i<3;i++){m++;const x=mz(p,q,azar(m));mata(x[0],x[1],top+2.75+.6*azar(m+3),.09,FL,m)}}
  // terraza cerrada con lona de rayas rojas y blancas
  {const RJ=lin(.74,.20,.23),WH=[.88,.86,.82],x0=60.1,x1=64.6,y0=-10.6,y1=-15.9,g=altoB(62,12);const cara=(a,b,n)=>{for(let i=0;i<n;i++){const u=mz(a,b,i/n),v=mz(a,b,(i+1)/n),t=(i+.5)/n,h=(t>.12&&t<.42)||(t>.58&&t<.88),c=i&1?RJ:WH,G=i&1?.045:.03;if(h){barra(u,v,g-.5,g+1,G,c);barra(u,v,g+1,g+1.75,.02,lin(.74,.74,.72));barra(u,v,g+1.75,g+2.35,G,c)}else barra(u,v,g-.5,g+2.35,G,c)}muroSeg(a,b)};cara([x0,y0],[x1,y0],30);cara([x1,y0],[x1,y1],34);cara([x1,y1],[x0,y1],30);caja(K,(x0+x1)/2,(y0+y1)/2,g+2.35,g+2.5,1,0,(x1-x0)/2+.15,(y0-y1)/2+.15,WH)}
  // caseta de ladrillo con tejadillo de teja, pegada al edificio blanco
  {const x=60.35,y=-6.6,g=altoB(x,-y),a=1.35,b=1.15;caja(K,x,y,g-.6,g+.65,1,0,a,b,BL);for(let i=0;i<21;i++)caja(K,x,y,g+.65+i*.09,g+.735+i*.09,1,0,a-.02,b-.02,i&1?LB:LB.map(v=>v*.86));const c=caja(K,x,y,g+2.54,g+2.64,1,0,a+.12,b+.12,MA);tePir(K,c,g+2.64,.75,lin(.72,.55,.42));caja(K,x+.1,y+b,g+1.02,g+2.15,1,0,.8,.02,lin(.80,.70,.46));caja(K,x+.1,y+b,g+.94,g+1.02,1,0,.95,.07,ST);for(let i=0;i<11;i++)caja(K,x-.7+i*.16,y+b+.03,g+1.02,g+2.15,1,0,.012,.012,HI);muroSeg(...[[x-a,y+b],[x+a,y+b]]);muroSeg([x+a,y+b],[x+a,y-b]);muroSeg([x+a,y-b],[x-a,y-b])}
  // pilar de piedra con bola en la esquina y bordillo de entrada
  {const x=59.6,y=-2.9,g=altoB(x,-y);caja(K,x,y,g-.5,g+.95,1,0,.27,.27,ST);caja(K,x,y,g+.95,g+1.05,1,0,.34,.34,ST);mata(x,y,g+1.24,.22,ST,1);muroSeg([x-.2,y],[x+.2,y])}
  // toldo claro del fondo
  for(const x of[70.4,75,79.6])for(const y of[-17.6,-22.4]){const g=altoB(x,-y);caja(K,x,y,g-.2,g+2.75,1,0,.05,.05,BL);muroSeg([x-.05,y],[x+.05,y])}
  const g=altoB(75,20),n=6;for(let i=0;i<n;i++){const u=70.2+i*9.6/n,v=u+9.6/n,w=(u+v)/2,P=(x,y,h)=>V([x,y],g+h),y0=-17.4,y1=-22.6;for(const [A,B,C2,D2]of[[P(u,y1,2.75),P(w,y1,3.05),P(w,y0,3.05),P(u,y0,2.75)],[P(w,y1,3.05),P(v,y1,2.75),P(v,y0,2.75),P(w,y0,3.05)]]){const e=BL2.map(q=>q*1.05);K.t.tri(A,B,C2,BL2,Z);K.t.tri(A,C2,D2,BL2,Z);K.t.tri(A,C2,B,e,Z);K.t.tri(A,D2,C2,e,Z)}}}
}
// lo elevado de la plaza: octógono de 5 m de apotema con escalones en la cara noroeste
const ES={k:2,n:[-Math.SQRT1_2,Math.SQRT1_2],w:2.2,f:1.5};let cc=null;
const cotaCasals=h=>cc??=h(71.4,6.8)+.75;
const pasosCasals=h=>Math.max(2,Math.round((cotaCasals(h)-h(71.4+ES.n[0]*(5+ES.f),11.8-ES.n[1]*(5+ES.f)))/.17));
export const sobreCasals=(x,y,h)=>{const u=x-71.4,v=y+11.8;if(Math.max(Math.abs(u),Math.abs(v),(Math.abs(u)+Math.abs(v))*Math.SQRT1_2)<=5.05)return cotaCasals(h);const d=u*ES.n[0]+v*ES.n[1],s=-u*ES.n[1]+v*ES.n[0];if(d>5&&d<5+ES.f&&Math.abs(s)<ES.w/2){const N=pasosCasals(h),n=ES.n,g=h(71.4+n[0]*(5+ES.f),11.8-n[1]*(5+ES.f));return g+(cotaCasals(h)-g)*Math.min(N,Math.floor((5+ES.f-d)/ES.f*N)+1)/N}return null};
// magnolios sueltos en el pavimento y farolas de forja
export const ARBOLES=[[63.6,-5.4],[65.6,-8.9],[78.4,-6.8],[79.6,-13.6]],FAROLAS=[[68.2,-5.6],[74.8,-5.7],[77.8,-10.2]];
