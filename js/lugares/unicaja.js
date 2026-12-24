// Esquina de Puerta de Jaén con la avenida de la Paz: soportal del banco, valla del bordillo, pasos de peatones y semáforo.
// Colocación aproximada, a partir de la planta del Catastro y de una foto de un vecino. Metros desde el Ayuntamiento.
import * as T from 'three';
import {lin,azar} from '../base/piezas.js';
const A=[379.4,12.0],B=[382.2,16.1],L=Math.hypot(B[0]-A[0],B[1]-A[1]),D=[(B[0]-A[0])/L,(B[1]-A[1])/L],N=[D[1],-D[0]],an=Math.atan2(D[1],D[0]);
const VALLA=[[377.6,9.9],[379.7,10.2],[381.6,11.0],[383.2,12.3],[384.0,14.2],[383.6,16.4],[382.4,18.3],[381.5,19.5]],POSTE=[380.8,20.3];
// pasos de peatones: centro, dirección de la calle y número de bandas
const PASOS=[[383,23.5,[-.577,.816],7],[367.5,12.6,[-.81,.585],6]];
export function levanta({escena,trozo,caja,alto,muroSeg}){
 const AZ=lin(.12,.37,.56),AZ2=lin(.09,.29,.45),MA=lin(.80,.80,.78),GR=lin(.50,.51,.52),NG=lin(.10,.11,.12),VD=lin(.20,.75,.30),CR=lin(.16,.22,.27);
 const g=Math.min(alto(A[0],-A[1]),alto(B[0],-B[1])),K=trozo(A[0],A[1]),k=(u,v,y0,y1,l,d,c)=>caja(K,A[0]+D[0]*u+N[0]*v,A[1]+D[1]*u+N[1]*v,g+y0,g+y1,D[0],D[1],l,d,c);
 // el fondo del soportal: mármol, cajero y puerta de cristal; delante, los dos pilares y el dintel azules
 k(L/2,.03,-.2,2.85,L/2-.2,.03,MA);for(let i=1;i<3;i++)k(i*1.15+.2,.065,-.1,2.85,.006,.006,GR);k(L/2,.065,1.42,1.435,L/2-.25,.006,GR);
 k(1.75,.09,.95,1.8,.42,.05,GR);k(1.75,.15,1.05,1.7,.34,.02,NG);k(1.75,.17,1.35,1.62,.16,.012,lin(.35,.55,.70));k(1.75,.18,1.1,1.2,.2,.03,GR);k(1.05,.1,.75,1.25,.15,.07,VD);
 k(3.6,.075,0,2.6,.62,.03,AZ2);k(3.6,.11,.12,2.05,.5,.012,CR);k(3.6,.11,2.15,2.5,.5,.012,CR);k(3.2,.15,.9,1.3,.02,.025,GR);k(4.35,.08,.0,2.6,.1,.03,CR);
 for(const u of[.27,L-.27]){k(u,.24,-.3,2.86,.27,.24,AZ);k(u,.49,.1,2.7,.15,.01,AZ2)}k(L/2,.24,2.8,3.52,L/2,.27,AZ);
 // rótulo del dintel: solo el nombre, sin emblema
 {const c=document.createElement('canvas');c.width=512;c.height=96;const q=c.getContext('2d');q.fillStyle='#1f5f92';q.fillRect(0,0,512,96);q.fillStyle='#fff';q.font='700 62px sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('Unicaja',256,50);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(3,.56),new T.MeshLambertMaterial({map:t}));m.position.set(A[0]+D[0]*L/2+N[0]*.53,g+3.17,-(A[1]+D[1]*L/2+N[1]*.53));m.rotation.y=Math.atan2(N[0],-N[1]);escena.add(m)}
 muroSeg([A[0]+N[0]*.5,A[1]+N[1]*.5],[A[0]+D[0]*.55+N[0]*.5,A[1]+D[1]*.55+N[1]*.5]);muroSeg([B[0]+N[0]*.5,B[1]+N[1]*.5],[B[0]-D[0]*.55+N[0]*.5,B[1]-D[1]*.55+N[1]*.5]);
 // barras sueltas entre dos puntos, reunidas en una sola malla
 const P=[],Nn=[],Co=[],Z=new T.Vector3(0,1,0),barra=(a,b,w,c)=>{const p=new T.Vector3(...a),q=new T.Vector3(...b),l=p.distanceTo(q),G=new T.CylinderGeometry(w,w,l,5).toNonIndexed().translate(0,l/2,0).applyQuaternion(new T.Quaternion().setFromUnitVectors(Z,q.sub(p).normalize())).translate(...a);P.push(...G.attributes.position.array);Nn.push(...G.attributes.normal.array);for(let i=0;i<G.attributes.position.count;i++)Co.push(...c)};
 const pt=(p,z)=>[p[0],alto(p[0],-p[1])+z,-p[1]];
 for(let i=0;i<VALLA.length-1;i++){const a=VALLA[i],b=VALLA[i+1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];muroSeg(a,b);for(const [s,t]of[[a,m],[m,b]]){barra(pt(s,-.1),pt(s,1.02),.028,GR);barra(pt(s,.97),pt(t,.97),.024,GR);barra(pt(s,.16),pt(t,.16),.02,GR);barra(pt(s,.16),pt(t,.97),.012,GR);barra(pt(s,.97),pt(t,.16),.012,GR);const o=[(s[0]+t[0])/2,(s[1]+t[1])/2];barra(pt(o,.16),pt(o,.97),.01,GR);barra(pt(o,.52),pt(o,.61),.045,GR)}}barra(pt(VALLA.at(-1),-.1),pt(VALLA.at(-1),1.02),.028,GR);
 // semáforo: poste curvado con el brazo sobre la calzada
 {const [x,y]=POSTE,h=alto(x,-y),e=[.816,.577],q=(r,z)=>[x+e[0]*r,h+z,-(y+e[1]*r)],C=[[0,-.1],[0,2.6],[.04,3.6],[.2,4.4],[.6,5.05],[1.25,5.45],[2.1,5.65],[3.1,5.72]];for(let i=0;i<C.length-1;i++)barra(q(...C[i]),q(...C[i+1]),i<1?.085:.06,CR);
  const T0=trozo(x,y),cx=x+e[0]*3.2,cy=y+e[1]*3.2;caja(T0,cx,cy,h+5.05,h+6.05,e[0],e[1],.18,.14,NG);caja(T0,cx-e[1]*.15,cy+e[0]*.15,h+4.95,h+6.15,e[0],e[1],.27,.015,NG);
  [[5.85,lin(.9,.12,.1)],[5.55,lin(.35,.26,.08)],[5.25,lin(.08,.26,.14)]].forEach(([z,c])=>caja(T0,cx-e[1]*.18,cy+e[0]*.18,h+z-.1,h+z+.1,e[0],e[1],.1,.02,c));
  caja(T0,x-e[1]*.16,y+e[0]*.16,h+2.35,h+3.15,e[0],e[1],.15,.12,NG);[[2.95,lin(.9,.12,.1)],[2.75,lin(.35,.26,.08)],[2.55,lin(.08,.26,.14)]].forEach(([z,c])=>caja(T0,x-e[1]*.29,y+e[0]*.29,h+z-.08,h+z+.08,e[0],e[1],.08,.02,c));muroSeg([x-.08,y],[x+.08,y])}
 {const G=new T.BufferGeometry();for(const [n,a]of[['position',P],['normal',Nn],['color',Co]])G.setAttribute(n,new T.Float32BufferAttribute(a,3));const m=new T.Mesh(G,new T.MeshLambertMaterial({vertexColors:true}));m.castShadow=m.receiveShadow=true;escena.add(m)}
 // pasos de peatones, ceñidos al relieve
 {const p=[],ix=[],pinta=(x,y,e,lo,an)=>{const f=[e[1],-e[0]],b=p.length/3,n=6;for(let i=0;i<=n;i++)for(const s of[-.5,.5]){const r=(i/n-.5)*lo,X=x+e[0]*r+f[0]*s*an,Y=y+e[1]*r+f[1]*s*an;p.push(X,alto(X,-Y)+.035,-Y)}for(let i=0;i<n;i++){const q=b+i*2;ix.push(q,q+1,q+2,q+1,q+3,q+2)}};
  for(const [x,y,e,n]of PASOS){const f=[e[1],-e[0]];for(let i=0;i<n;i++){const s=(i-(n-1)/2)*.98;pinta(x+f[0]*s,y+f[1]*s,e,3.1,.5)}for(const s of[-1,1])pinta(x+e[0]*2.6*s+f[0]*s*n*.24,y+e[1]*2.6*s+f[1]*s*n*.24,f,n*.42,.35)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setIndex(ix);G.computeVertexNormals();const m=new T.Mesh(G,new T.MeshLambertMaterial({color:'#d9d9d3',side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));m.receiveShadow=true;escena.add(m)}
}
