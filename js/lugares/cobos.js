// Plaza de los Cobos: cruz de forja en un cuadro de flores, bancos, parterres, arbolitos y bolardos.
// Planta según la ortofoto del IGN, el Catastro y OpenStreetMap; medidas aproximadas. Metros desde el Ayuntamiento.
import * as T from 'three';
const lin=(r,g,b)=>new T.Color().setRGB(r,g,b,T.SRGBColorSpace).toArray(),Z=[0,0,0],azar=n=>{const s=Math.sin(n*57.7+8.1)*43758.5453;return s-Math.floor(s)};
const C=[-42,7.2],E=[.866,.5],N=[-.5,.866],LU=7.6,LV=4.1,P=(u,v)=>[C[0]+E[0]*u+N[0]*v,C[1]+E[1]*u+N[1]*v];
export const sinArbol=(x,y)=>x>-56&&x<-28&&y>-4&&y<20&&Math.abs((x-C[0])*E[0]+(y-C[1])*E[1])<13&&Math.abs((x-C[0])*N[0]+(y-C[1])*N[1])<9;
export const ARBOLES=[-1,1].flatMap(s=>[P(s*6.7,-2.9),P(s*6.7,2.9)]);
export function levanta({escena,trozo,caja,V,alto,muroSeg}){
 const NE=lin(.10,.10,.12),PI=lin(.80,.74,.62),PO=lin(.72,.65,.52),TI=lin(.33,.24,.17),VD=lin(.27,.40,.16),VE=lin(.40,.50,.20),FL=[lin(.75,.14,.14),lin(.93,.90,.86),lin(.85,.40,.50)];
 const b=(u,v,y0,y1,a,d,col,k='t',g)=>{const p=P(u,v);g??=alto(p[0],-p[1]);caja(trozo(p[0],p[1]),p[0],p[1],g+y0,g+y1,E[0],E[1],a,d,col,0,k)},seg=(a,c,d,e)=>muroSeg(P(a,c),P(d,e));
 // losa clara
 {const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');for(let j=0;j<4;j++)for(let i=-1;i<3;i++){const k=.95+.08*azar(i*5+j*3);g.fillStyle=`rgb(${218*k|0},${208*k|0},${190*k|0})`;g.fillRect(i*128+(j%2)*64,j*64,128,64);g.strokeStyle='rgba(120,108,92,.55)';g.lineWidth=2;g.strokeRect(i*128+(j%2)*64,j*64,128,64)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;const p=[],u=[],ix=[],nx=12,ny=6;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const U=-LU+2*LU*i/nx,W=-LV+2*LV*j/ny,q=P(U,W);p.push(q[0],alto(q[0],-q[1])+.07,-q[1]);u.push(U/1.6,W/1.6);if(i<nx&&j<ny){const a=j*(nx+1)+i;ix.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(u,2));G.setIndex(ix);G.computeVertexNormals();const m=new T.Mesh(G,new T.MeshLambertMaterial({map:t,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.receiveShadow=true;escena.add(m);
  for(const s of[-1,1]){for(let i=0;i<8;i++)b(-LU+LU*2*(i+.5)/8,s*LV,-.1,.085,LU/8,.09,PO);for(let i=0;i<4;i++)b(s*LU,-LV+LV*2*(i+.5)/4,-.1,.085,.09,LV/4,PO)}}
 // cuadro de flores con vallita
 const w=2.1;b(0,0,-.2,.24,w,w,TI);for(let i=0;i<230;i++){const u=(azar(i)-.5)*2*(w-.18),v=(azar(i+.4)-.5)*2*(w-.18);if(Math.max(Math.abs(u),Math.abs(v))<.62)continue;const r=.05+.05*azar(i+.7);b(u,v,.2,.3+r,r*1.3,r*1.3,i%2?VD:VE);if(i%3===0)b(u,v,.3+r,.37+r,r*.8,r*.8,FL[i%9/3|0],'r')}
 for(const s of[-1,1])for(const e of[0,1]){const q=(z,y0,y1,a,d)=>e?b(s*w,z,y0,y1,d,a,NE,'r'):b(z,s*w,y0,y1,a,d,NE,'r');q(0,.16,.18,w,.012);q(0,.4,.42,w,.012);for(let i=0;i<=30;i++)q(-w+2*w*i/30,.08,.46+(i%2)*.05,.009,.009)}
 seg(-w,-w,w,-w);seg(w,-w,w,w);seg(w,w,-w,w);seg(-w,w,-w,-w);
 // pedestal de piedra y cruz de forja calada con cuatro farolillos
 b(0,0,.1,.42,.62,.62,PO);b(0,0,.42,.6,.5,.5,PI);b(0,0,.6,1.5,.36,.36,PI);b(0,0,1.5,1.62,.44,.44,PO);b(0,0,1.62,1.72,.36,.36,PI);
 {const y=1.72,q=(u,y0,y1,a,d=.02)=>b(u,0,y+y0,y+y1,a,d,NE);for(let i=0;i<4;i++)q(0,i*.09,i*.09+.09,.3-.055*i,.3-.055*i);for(const s of[-.1,.1]){q(s,.3,2.75,.016);q(0,1.95+s-.01,1.95+s+.022,.72)}for(let i=0;i<16;i++)q(0,.42+i*.15,.44+i*.15,.1);for(let i=0;i<9;i++)for(const s of[-1,1])q(s*(.16+i*.066),1.85,2.05,.008);for(const s of[-1,1]){q(s*.74,1.82,2.08,.03,.03);for(const r of[.2,.3])q(s*r,2.2-r*.4,2.23-r*.4,.05)}q(0,2.75,2.95,.03,.03);q(0,2.7,2.76,.14,.03);
  for(const [u,v]of[[-.95,0],[.95,0],[0,-.75],[0,.75]]){b(u/2,v/2,y+.5,y+.53,Math.abs(u)/2+.012,Math.abs(v)/2+.012,NE);b(u,v,y+.38,y+.55,.012,.012,NE);b(u,v,y+.08,y+.34,.075,.075,[.92,.88,.74]);b(u,v,y+.34,y+.4,.11,.11,NE);b(u,v,y+.04,y+.08,.06,.06,NE)}}
 // a cada lado: banco de piedra con respaldo de forja, parterre y alcorques
 for(const s of[-1,1]){const g=(()=>{const p=P(s*5,0);return alto(p[0],-p[1])+.07})(),k=(u,v,y0,y1,a,d,c,q='t')=>b(s*u,v,y0,y1,a,d,c,q,g);for(const v of[-.75,.75])k(4.9,v,0,.4,.2,.14,PO);k(4.9,0,.4,.52,.27,1.1,PI);for(const z of[.6,.98])k(5.15,0,z,z+.03,.014,1.08,NE);for(let i=0;i<=18;i++)k(5.15,-1.08+.12*i,.5,1+.05*Math.sin(i/18*3.14),.009,.009,NE,'r');for(const v of[-1.08,1.08])k(5.15,v,.4,1.1,.022,.022,NE);seg(s*4.9,-1,s*4.9,1);
  k(6.35,0,-.1,.1,.7,1.9,TI);for(let i=0;i<26;i++){const r=.16+.13*azar(i+s);k(6.35+(azar(i*3+s)-.5)*1,(azar(i*7+s)-.5)*3.4,.05,.2+r*1.4,r,r,i%3?VE:VD)}seg(s*6.35,-1.8,s*6.35,1.8);
  for(const v of[-2.9,2.9])for(let i=0;i<4;i++)k(6.7,v,-.02,.012+.003*i,.62-.13*i,.62-.13*i,i%2?lin(.30,.30,.31):lin(.16,.16,.17))}
 // bolardos en el borde de la calle
 for(const v of[-4.7,-2.4,0,2.4,4.7]){b(-8.6,v,-.1,.95,.055,.055,NE);b(-8.6,v,.8,.84,.06,.06,[.8,.8,.78]);const p=P(-8.6,v);muroSeg([p[0]-.03,p[1]],[p[0]+.03,p[1]])}for(const u of[-6,-3]){b(u,-5.2,-.1,.95,.055,.055,NE);b(u,-5.2,.8,.84,.06,.06,[.8,.8,.78]);const p=P(u,-5.2);muroSeg([p[0]-.03,p[1]],[p[0]+.03,p[1]])}
 // tapia ocre con reja encima
 {const A=[-32.3,2.8],B=[-36.8,.4],L=Math.hypot(B[0]-A[0],B[1]-A[1]),ex=(B[0]-A[0])/L,ey=(B[1]-A[1])/L,x=(A[0]+B[0])/2,y=(A[1]+B[1])/2,K=trozo(x,y),g=alto(x+.5,-y-1),q=(y0,y1,d,c)=>caja(K,x,y,g+y0,g+y1,ex,ey,L/2,d,c);q(-1,.75,.18,lin(.74,.67,.55));q(.75,3.3,.14,lin(.74,.57,.38));q(3.3,3.95,.17,lin(.90,.85,.72));q(3.95,4.03,.2,PO);q(4.15,4.19,.02,NE);q(5.35,5.39,.02,NE);const n=Math.round(L/.13);for(let i=0;i<=n;i++)caja(K,A[0]+ex*L*i/n,A[1]+ey*L*i/n,g+4,g+5.5,ex,ey,.01,.01,NE,0,'r');muroSeg(A,B)}
}
