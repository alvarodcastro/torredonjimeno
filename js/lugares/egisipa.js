// Estatua de doña Egisipa Tirao, en la calle Puerta de Jaén: bronce verdoso sobre pedestal claro, entre dos farolas y dos macetas.
// Hecha a partir de una foto de un vecino; medidas aproximadas. Metros desde el Ayuntamiento.
import * as T from 'three';
import {lin,azar} from '../base/piezas.js';
// marco: u a lo largo de la fachada de detrás, de izquierda a derecha vista desde la calle; v hacia la calle
const A=[251.25,87.93],E=[.8157,-.5784],N=[-.5784,-.8157],P=(u,v)=>[A[0]+E[0]*u+N[0]*v,A[1]+E[1]*u+N[1]*v],C=P(4.7,2.05);
export const FAROLAS=[P(.1,2.75),P(8.9,2.75)],MACETAS=[P(-.6,2.5),P(9.7,2.5)];
export const enPlaza=(x,y)=>Math.hypot(x-C[0],y-C[1])<7.5;
export function levanta({escena,trozo,caja,alto,muroSeg}){
 const g=alto(C[0],-C[1]),K=trozo(C[0],C[1]),PI=lin(.86,.80,.68),MA=lin(.93,.92,.89),k=(u,v,y0,y1,l,d,c)=>{const p=P(4.7+u,2.05+v);caja(K,p[0],p[1],g+y0,g+y1,E[0],E[1],l,d,c)};
 // pedestal: zócalo, cuerpo y losa de mármol
 k(0,0,-.3,.12,.5,.45,MA);k(0,0,.12,1.17,.39,.35,PI);k(0,0,1.17,1.22,.43,.39,MA);k(0,0,1.22,1.31,.49,.44,MA);
 {const a=.45,b=.41,q=[[-a,-b],[a,-b],[a,b],[-a,b]].map(([u,v])=>P(4.7+u,2.05+v));q.forEach((p,i)=>muroSeg(p,q[(i+1)%4]))}
 // la figura, en su propio marco: x a la derecha de quien la mira, y hacia arriba desde la peana, z hacia la calle
 const pos=[],col=[],ix=[],VE=[.53,.68,.61],OS=[.27,.38,.34],CL=[.68,.79,.73];
 // cuerpo por anillos: [altura, x, z, semiancho, semifondo, pliegue, número de pliegues]
 const cuerpo=(L,n=28,tono=1)=>{const b=pos.length/3;L.forEach(([y,x,z,a,d,pl=0,np=0,fa=0],j)=>{for(let i=0;i<=n;i++){const t=i/n*Math.PI*2,o=np?Math.cos(t*np+fa):0,r=1+pl*o;pos.push(x+Math.sin(t)*a*r,y,z+Math.cos(t)*d*r);const s=(np?.5+.5*o:.6)*.75+.25*azar(i*3.7+j*11+L.length),q=s<.5?s*2:s*2-1;for(let c=0;c<3;c++)col.push(tono*(s<.5?OS[c]+(VE[c]-OS[c])*(.35+.65*q):VE[c]+(CL[c]-VE[c])*q))}});
  for(let j=0;j<L.length-1;j++)for(let i=0;i<n;i++){const p=b+j*(n+1)+i;ix.push(p,p+1,p+n+1,p+1,p+n+2,p+n+1)}};
 // miembro: tubo que sigue unos puntos [x, y, z, grueso]
 const miembro=(Q,n=12,ap=1)=>{const b=pos.length/3;Q.forEach(([x,y,z,r],j)=>{const p=Q[Math.max(0,j-1)],q=Q[Math.min(Q.length-1,j+1)],d=new T.Vector3(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize(),s=new T.Vector3(0,0,1).cross(d);if(s.lengthSq()<.01)s.set(1,0,0);s.normalize();const w=new T.Vector3().crossVectors(d,s);for(let i=0;i<=n;i++){const t=i/n*Math.PI*2,c=Math.cos(t)*r,e=Math.sin(t)*r*ap;pos.push(x+s.x*c+w.x*e,y+s.y*c+w.y*e,z+s.z*c+w.z*e);const h=.55+.45*azar(i*5.1+j*7.3);for(let m=0;m<3;m++)col.push(OS[m]+(CL[m]-OS[m])*h*.85)}});
  for(let j=0;j<Q.length-1;j++)for(let i=0;i<n;i++){const p=b+j*(n+1)+i;ix.push(p,p+1,p+n+1,p+1,p+n+2,p+n+1)}};
 const bola=(x,y,z,a,h,d,m=10,n=16,to=1)=>cuerpo([...Array(m+1)].map((_,j)=>{const t=Math.PI*j/m;return[y-Math.cos(t)*h,x,z,Math.max(.001,Math.sin(t)*a),Math.max(.001,Math.sin(t)*d)]}),n,to);
 cuerpo([[-.01,0,.02,.33,.27],[.05,0,.02,.33,.27],[.055,0,.02,.31,.25],[.056,0,.02,.001,.001]],20,.9);
 for(const s of[-1,1]){miembro([[s*.085,.07,.0,.042],[s*.085,.13,0,.04],[s*.082,.25,-.01,.055],[s*.08,.42,0,.06]]);bola(s*.095,.085,.06,.05,.04,.115,6,12)}
 // falda con pliegues, abrigo abierto y hombros
 cuerpo([[.37,0,0,.235,.17,.07,11],[.39,0,0,.24,.175,.07,11],[.6,0,0,.215,.16,.05,11],[.85,0,0,.19,.145,.02,11],[1.0,0,0,.175,.13]],44);
 cuerpo([[.36,0,-.035,.27,.185,.05,7,1],[.38,0,-.035,.275,.19,.05,7,1],[.62,0,-.035,.25,.175,.04,7,1]],36,.9);
 cuerpo([[.62,0,-.03,.25,.17,.04,7,1],[.80,0,0,.245,.185,.035,8],[.82,0,.005,.25,.19,.035,8],[1.0,0,.005,.225,.17,.02,8],[1.2,0,.01,.21,.16,.01,8],[1.34,0,.005,.215,.145],[1.42,0,0,.195,.12],[1.47,0,-.005,.12,.09],[1.5,0,0,.065,.065],[1.56,0,.01,.056,.058]],40);
 // brazos: el de la izquierda de quien mira cae con el bolso; el otro se dobla hacia el bolsillo
 miembro([[-.17,1.42,0,.07],[-.225,1.38,0,.082],[-.265,1.2,0,.075],[-.275,1.05,.02,.068],[-.27,.88,.06,.062],[-.265,.8,.075,.056],[-.262,.79,.077,.035],[-.26,.72,.09,.036],[-.26,.66,.095,.024]]);
 miembro([[.17,1.42,0,.07],[.225,1.38,0,.082],[.29,1.2,-.02,.076],[.315,1.07,-.01,.07],[.265,.97,.08,.064],[.215,.93,.13,.058],[.19,.92,.145,.03]]);
 // bolso: asa y cuerpo
 miembro([[-.3,.52,.1,.009],[-.29,.62,.1,.009],[-.262,.7,.1,.009],[-.235,.62,.1,.009],[-.225,.52,.1,.009]],6);cuerpo([[.3,-.265,.1,.001,.001],[.302,-.265,.1,.105,.045],[.42,-.265,.1,.1,.05],[.52,-.265,.1,.065,.03],[.53,-.265,.1,.001,.001]],18,.8);
 // pañuelo al cuello, solapas y botones
 for(let i=0;i<9;i++){const t=(i-4)*.36;bola(Math.sin(t)*.115,1.43-.03*Math.cos(t)-(i%2)*.018,.045+Math.cos(t)*.085,.045,.034,.03,6,10,i%2?.8:1.05)}bola(.02,1.33,.155,.035,.05,.02,6,10);bola(-.03,1.31,.155,.03,.05,.02,6,10,.85);
 miembro([[.0,1.3,.166,.009],[.0,1.05,.178,.009],[.0,.83,.195,.009]],5);for(const y of[1.2,1.08,.96])bola(.03,y,.176,.014,.014,.01,4,8,.8);for(const s of[-1,1])cuerpo([[.93,s*.13,.145,.05,.03],[1.0,s*.13,.142,.05,.03],[1.005,s*.13,.142,.001,.001]],10,.85);
 // cabeza y melena a los hombros, peinada hacia los lados; rasgos apenas insinuados, como se ven desde la calle
 bola(0,1.68,.02,.08,.118,.096,16,26,1.08);bola(0,1.735,-.022,.106,.092,.108,14,26,.7);
 for(const s of[-1,1]){miembro([[s*.03,1.785,.02,.03],[s*.075,1.765,.03,.038],[s*.094,1.70,.022,.036],[s*.102,1.61,.008,.04],[s*.103,1.53,.01,.042],[s*.092,1.475,.03,.034],[s*.08,1.45,.04,.006]],12);miembro([[s*.05,1.79,-.03,.04],[s*.1,1.70,-.02,.036],[s*.115,1.58,-.02,.04],[s*.108,1.48,-.01,.03],[s*.1,1.45,0,.006]],12)}
 cuerpo([[1.455,0,-.06,.085,.04,.08,9],[1.55,0,-.06,.108,.06,.07,9],[1.68,0,-.045,.108,.082,.05,9],[1.76,0,-.03,.095,.09,.03,9]],30,.7);
 miembro([[0,1.712,.108,.007],[0,1.688,.118,.010],[0,1.668,.121,.0115],[0,1.660,.108,.006]],8);bola(0,1.629,.0985,.02,.0045,.01,5,10,.72);for(const s of[-1,1]){bola(s*.031,1.698,.1,.014,.005,.01,5,10,.62);bola(s*.031,1.716,.1,.019,.0035,.01,4,8,.8)}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('color',new T.Float32BufferAttribute(col.map(v=>new T.Color().setRGB(v,v,v,T.SRGBColorSpace).r),3));G.setIndex(ix);G.computeVertexNormals();
 const m=new T.Mesh(G,new T.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:.25,side:T.DoubleSide}));m.position.set(C[0],g+1.31,-C[1]);m.rotation.y=Math.atan2(N[0],-N[1]);m.scale.setScalar(1.04);m.castShadow=m.receiveShadow=true;escena.add(m);
 // hornacina de la casa blanca vecina: repisa, fanal y tejadillo
 {const L=[242.32,94.26],l=10.95,e=[(251.25-L[0])/l,(87.93-L[1])/l],n=[e[1],-e[0]],h=alto(246.8,-91.1),q=(y0,y1,a,d,c)=>caja(K,L[0]+e[0]*7.6+n[0]*(.1+d),L[1]+e[1]*7.6+n[1]*(.1+d),h+y0,h+y1,e[0],e[1],a,d,c);q(3.7,3.82,.2,.13,lin(.72,.58,.28));q(3.82,4.4,.17,.1,lin(.80,.76,.66));q(3.9,4.32,.11,.11,lin(.62,.45,.24));q(4.4,4.47,.23,.15,lin(.60,.36,.28))}
}
