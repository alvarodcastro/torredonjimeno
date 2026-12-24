// Plaza de Santa María: paseo, parterres con seto, palmeras, coníferas, farolas, bancos y aparcamiento.
// Planta y árboles según la ortofoto del IGN; medidas aproximadas. Metros desde el Ayuntamiento.
import * as T from 'three';
const lin=(r,g,b)=>new T.Color().setRGB(r,g,b,T.SRGBColorSpace).toArray(),azar=n=>{const s=Math.sin(n*49.9+6.1)*43758.5453;return s-Math.floor(s)};
const O=[107,176.5],E=[.885,-.466],N=[.466,.885],P=(u,v)=>[O[0]+E[0]*u+N[0]*v,O[1]+E[1]*u+N[1]*v],uv=(x,y)=>[(x-O[0])*E[0]+(y-O[1])*E[1],(x-O[0])*N[0]+(y-O[1])*N[1]];
export const enPlaza=(x,y)=>{const [u,v]=uv(x,y);return u>-37.5&&u<36&&v>-14.5&&v<10.5};
export const sinArbol=enPlaza;
const p3=L=>L.map(([u,v,...r])=>[...P(u,v),...r]);
export const PALMAS=p3([[-26.3,-6.4,1.12],[-24.4,-7.6,1],[-20.4,-8.9,.86],[-4.8,6.4,.5],[7.4,6.2,.52]]);
export const ARBOLES=p3([[27.6,6.6,.85],[-10.4,-4.4,.6],[-13,-5.2,.62],[17.8,-3.9,.55],[22.5,-7.3,.6]]);
export const ADELFAS=p3([[-28.6,5.4,1,1.15],[-27.2,7.1,0,1.2],[-25.6,4.6,1,1.1],[-24.2,6.8,0,1.15],[-22.6,4.8,1,1],[-17.6,-6,1,1],[-6,-7.6,0,1],[9,-6.8,0,1.1],[13.6,-4.8,3,.9],[28.4,-6,1,1.1],[12.8,6.6,1,1.05],[18,5.4,0,1.1],[22.6,7,1,1.05]]);
export const FAROLAS=p3([[-27,2.95],[-15.5,2.95],[-6,2.95],[9,2.95],[19.5,2.95],[30,2.95],[-21,-2.4],[14.5,-2.4]]);
const EJ=Math.atan2(E[1],E[0]);
export const COCHES=[];for(let i=0;i<22;i++){const u=-29.5+i*2.75;if(u>-2.6&&u<4.6)continue;if(azar(i+3)<.62)COCHES.push([...P(u,-12.35),EJ+.95])}for(let i=0;i<7;i++)if(azar(i+31)<.62)COCHES.push([...P(-34.9,-8.5+2.7*i),EJ]);
const BE=[[[-31,-2],[-30.4,-10.4],[-1.6,-10.4],[-1.6,-4.2],[-3.2,-2]],[[6.2,-2],[4,-4.2],[4,-9.8],[32,-9.5],[32.6,-2]],[[-30.4,2.5],[-29.2,8.6],[2.6,8.6],[2.4,5],[-2.4,2.5]],[[5.4,2.5],[5,8.6],[32,8.4],[32.4,2.5]]];
export function levanta({escena,trozo,caja,V,alto,muroSeg}){
 const PO=lin(.72,.69,.63),NE=lin(.08,.09,.09),SE=[lin(.24,.36,.12),lin(.30,.42,.14),lin(.35,.40,.15)],b=(u,v,y0,y1,a,d,col,k='t',ex=E[0],ey=E[1],g)=>{const p=P(u,v);g??=alto(p[0],-p[1]);caja(trozo(p[0],p[1]),p[0],p[1],g+y0,g+y1,ex,ey,a,d,col,0,k)};
 // suelo pintado: paseo de adoquín claro y parterres
 {const u0=-37,v1=9.4,M=72.5,H=20.6,px=26,c=document.createElement('canvas');c.width=M*px;c.height=H*px;const g=c.getContext('2d');g.scale(px,px);const cam=L=>{g.beginPath();L.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]-u0,v1-p[1]));g.closePath()};
  g.save();cam([[-32.5,-2.2],[-32.5,2.7],[34.5,2.7],[34.5,-2.2],[4,-2.2],[4,-11],[-1.6,-11],[-1.6,-2.2]]);g.clip();g.fillStyle='#b9b2a2';g.fillRect(0,0,M,H);for(let j=0;j<H/.16;j++)for(let i=0;i<M/.24;i++){const k=.9+.16*azar(i*3+j*7);g.fillStyle=`rgb(${214*k|0},${207*k|0},${192*k|0})`;g.fillRect(i*.24+(j%2)*.12,j*.16,.225,.145)}g.restore();
  BE.forEach((L,q)=>{g.save();cam(L);g.clip();g.fillStyle='#7d8f45';g.fillRect(0,0,M,H);for(let i=0;i<900;i++){const t=azar(i+q);g.fillStyle=t<.45?'rgba(92,120,46,.3)':t<.8?'rgba(140,152,74,.28)':'rgba(166,128,82,.25)';g.beginPath();g.arc(azar(i+.3+q)*M,azar(i+.6+q)*H,.2+azar(i+.9)*.7,0,7);g.fill()}g.restore()});
  g.fillStyle='rgba(168,122,78,.9)';for(const [u,v,r]of[[-26,6,3.2],[-17,6,3],[-11,6,2.6],[-25.4,-7,1.3],[-20.4,-8.9,.9],[27.6,6.6,1.2]])for(let i=0;i<26;i++){const a=azar(i+u)*6.28,d=Math.sqrt(azar(i*1.3+v))*r*.8,B=BE[v<0?0:u<4?2:3];g.save();cam(B);g.clip();g.globalAlpha=.4;g.beginPath();g.arc(u+Math.cos(a)*d-u0,v1-v-Math.sin(a)*d*.7,.5,0,7);g.fill();g.restore()}
  const nx=48,ny=14,p=[],t=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const [x,y]=P(u0+M*i/nx,v1-H*j/ny);p.push(x,alto(x,-y)+.07,-y);t.push(i/nx,1-j/ny);if(i<nx&&j<ny){const a=j*(nx+1)+i;ix.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(t,2));G.setIndex(ix);G.computeVertexNormals();const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;const m=new T.Mesh(G,new T.MeshLambertMaterial({map:tx,alphaTest:.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.receiveShadow=true;escena.add(m)}
 // bordillo y seto recortado alrededor de cada parterre
 for(const L of BE)L.forEach((a,i)=>{const q=L[(i+1)%L.length],A=P(...a),B=P(...q),l=Math.hypot(B[0]-A[0],B[1]-A[1]),ex=(B[0]-A[0])/l,ey=(B[1]-A[1])/l,m=[L.reduce((s,p)=>s+p[0],0)/L.length,L.reduce((s,p)=>s+p[1],0)/L.length],M=P(...m),s=(M[0]-A[0])*-ey+(M[1]-A[1])*ex>0?1:-1,n=Math.max(1,Math.round(l/1.3));
  for(let k=0;k<n;k++){const d=l*(k+.5)/n,x=A[0]+ex*d,y=A[1]+ey*d,g=alto(x,-y),K=trozo(x,y),w=l/n/2;caja(K,x,y,g-.2,g+.13,ex,ey,w,.07,PO);const X=x-ey*s*.42,Y=y+ex*s*.42,h=.55+.1*azar(k+i*9);caja(K,X,Y,g,g+h,ex,ey,w+.01,.26,SE[(k*5+i)%3].map(v=>v*(.85+.3*azar(k*3+i))),0,'t');for(let j=0;j<2;j++)caja(K,X+ex*(azar(k+j)-.5)*w,Y+ey*(azar(k+j)-.5)*w,g+h-.05,g+h+.05,ex,ey,.28,.2,SE[(k+j)%3])}
  muroSeg([A[0]-ey*s*.3,A[1]+ex*s*.3],[B[0]-ey*s*.3,B[1]+ex*s*.3])});
 // dos coníferas grandes al fondo
 {const V3=[],Cc=[],co=new T.Color();for(const [u,v,H,R]of[[-17,5.9,11.5,3],[-11,6,9.6,2.5]]){const [x,y]=P(u,v),g=alto(x,-y);caja(trozo(x,y),x,y,g-.2,g+1.2,1,0,.2,.2,lin(.33,.25,.18));muroSeg([x-.3,y],[x+.3,y]);const ni=13,na=15,at=(i,j)=>{const t=i/ni,k=1-t,a=(j+(i%2)*.5)/na*6.2832,r=(i===ni?0:R*Math.pow(k,.8)*(.84+.34*azar(i*31+j%na+u)))*(i===0?.72:1);return[x+Math.cos(a)*r,g+.7+(H-.7)*t+(azar(i*7+j%na)-.5)*.5*k,-y+Math.sin(a)*r]};for(let i=0;i<ni;i++)for(let j=0;j<na;j++){const a=at(i,j),q=at(i,j+1),d=at(i+1,j),e=at(i+1,j+1);for(const T3 of[[a,d,q],[q,d,e]]){V3.push(...T3.flat());const k=.75+.45*azar(i*17+j*3+T3[0][0]);co.setRGB(.33*k,.43*k,.36*k,T.SRGBColorSpace);for(let z=0;z<3;z++)Cc.push(co.r,co.g,co.b)}}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(V3,3));G.setAttribute('color',new T.Float32BufferAttribute(Cc,3));G.computeVertexNormals();const m=new T.Mesh(G,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;escena.add(m)}
 // bancos de forja mirando al paseo
 for(const [u,v,s]of[[-23.5,2.05,-1],[-10,2.05,-1],[13.5,2.05,-1],[25,2.05,-1],[-15,-1.55,1],[20,-1.55,1]]){const k=(a,d,y0,y1,l,w,q='t')=>b(u+a,v+d*s,y0,y1,l,w,NE,q);for(const a of[-.85,.85]){k(a,.22,0,.45,.025,.025);k(a,-.22,0,.9,.025,.025);k(a,0,.62,.65,.025,.24)}for(let i=0;i<5;i++)k(0,-.16+i*.09,.43,.46,.88,.03);k(0,-.22,.88,.92,.88,.02);k(0,-.22,.56,.59,.88,.015);for(let i=0;i<13;i++)k(-.78+i*.13,-.22,.5,.88,.01,.01,'r');muroSeg(P(u-.9,v),P(u+.9,v))}
 // jardinera redonda en el cruce de paseos
 {for(let i=0;i<8;i++){const a=i*Math.PI/8;b(1.2,.2,-.1,.42,1.05,.21,PO,'t',Math.cos(a),Math.sin(a))}for(let i=0;i<34;i++){const a=i*2.4,r=.85*Math.sqrt(azar(i));b(1.2+Math.cos(a)*r,.2+Math.sin(a)*r,.4,.6+.45*azar(i+2)*(1.1-r),.14,.14,SE[i%3])}muroSeg(P(.3,.2),P(2.1,.2));muroSeg(P(1.2,-.7),P(1.2,1.1))}
 // bolardos de la acera de las casas y rayas del aparcamiento
 for(let u=4;u<33;u+=2.6){const p=P(u,13.2);b(u,13.2,-.1,.85,.05,.05,NE);b(u,13.2,.72,.76,.055,.055,[.75,.75,.72]);muroSeg([p[0]-.03,p[1]],[p[0]+.03,p[1]])}
}
