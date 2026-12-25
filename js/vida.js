// Vida en las calles: vecinos paseando, pájaros, coches y luz de las farolas. Todo son formas simples dibujadas con código.
import * as T from 'three';
import {U} from './base/materiales.js';
const lin=(r,g,b)=>new T.Color().setRGB(r,g,b,T.SRGBColorSpace).toArray(),azar=n=>{const s=Math.sin(n*91.7+2.3)*43758.5453;return s-Math.floor(s)},movil=matchMedia('(pointer:coarse)').matches;
// tronco de pirámide: base (z0..z1 a la altura y0, semiancho a0) y tapa (z2..z3 a la altura y1, semiancho a1)
const hexa=(o,z0,z1,y0,a0,z2,z3,y1,a1,c)=>{const q=[[-a0,y0,z0],[a0,y0,z0],[a0,y0,z1],[-a0,y0,z1],[-a1,y1,z2],[a1,y1,z2],[a1,y1,z3],[-a1,y1,z3]];for(const [a,b,d,e]of[[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0],[4,7,6,5]])for(const i of[a,b,d,a,d,e]){o.p.push(...q[i]);o.c.push(...c)}};
const mete=(o,g,c)=>{g=g.index?g.toNonIndexed():g;const p=g.attributes.position.array;for(let i=0;i<p.length;i++)o.p.push(p[i]);for(let i=0;i<p.length;i+=3)o.c.push(...c)};
const geo=o=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o.p,3));g.setAttribute('color',new T.Float32BufferAttribute(o.c,3));g.computeVertexNormals();return g};
// malla curva: filas de puntos cosidas entre sí con la normal suavizada; col(i,j) da el color de cada paño
const curva=(o,F,col,gira)=>{const m=F[0].length,P=F.flat(),I=[];for(let i=0;i<F.length-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+1,c=a+m,d=c+1;I.push(...(gira?[a,c,b,b,c,d]:[a,b,c,b,d,c]))}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P.flat(),3));g.setIndex(I);g.computeVertexNormals();const n=g.attributes.normal;for(let k=0;k<I.length;k++){const v=I[k],q=Math.floor(k/6),c=col(Math.floor(q/(m-1)),q%(m-1));o.p.push(...P[v]);o.n.push(n.getX(v),n.getY(v),n.getZ(v));o.c.push(...c)}};
// carrocería de cerca: costados abombados, morro y zaga redondeados y techo curvo con sus montantes
const chapa=(tipo)=>{const o={p:[],n:[],c:[]},B=[1,1,1],b2=[.8,.8,.8],Vi=lin(.36,.44,.50),f=tipo===3,
 // z, semiancho, bajo, cintura
 E=f?[[-2.27,.80,.36,.92],[-2.22,.87,.30,.97],[-2.02,.90,.27,.97],[-1.6,.915,.26,1.08],[-1.2,.92,.26,1.15],[0,.92,.26,1.17],[1.3,.92,.26,1.17],[2.15,.91,.27,1.17],[2.28,.87,.32,1.16],[2.31,.80,.4,1.12]]
 :[[-2.09,.74,.36,.74],[-2.05,.81,.30,.80],[-1.9,.85,.26,.85],[-1.5,.86,.25,.90],[-1.05,.865,.25,.965],[-.2,.87,.25,.985],[.8,.87,.25,1],[1.5,.862,.25,1.01],[1.88,.84,.27,1.01],[2.04,.81,.31,.97],[2.09,.74,.36,.90]];
 const fila=([z,w,a,b])=>{const h=b-a,m=[[.90,0],[.975,.16],[1,.42],[.992,.70],[.955,.90],[.86,.985],[.5,1.02]];return[...m.map(([x,t])=>[-x*w,a+t*h,z]),[0,a+1.03*h,z],...m.map(([x,t])=>[x*w,a+t*h,z]).reverse()]};
 const L=E.map(fila);curva(o,L,(i,j)=>j===0||j===13?b2:B,true);
 // tapas del morro y la zaga
 for(const [l,s] of [[L[0],-1],[L[L.length-1],1]])for(let i=1;i<l.length-1;i++){const t=s>0?[l[0],l[i+1],l[i]]:[l[0],l[i],l[i+1]];for(const v of t){o.p.push(...v);o.n.push(0,0,s);o.c.push(...B)}}
 // habitáculo: anillos de media vuelta por lado; el color de cada paño hace los montantes
 const A=f?[[1.12,-1.32,2.27,.885],[1.5,-.92,2.25,.85],[1.8,-.56,2.2,.79],[1.88,-.42,2.12,.70],[1.92,-.1,1.9,.45]]:[[.95,-1.2,1.93,.80],[1.2,-.78,1.70,.725],[1.40,-.40,1.46,.645],[1.465,-.24,1.33,.57],[1.50,.02,1.1,.36]];
 const s=f?[0,.06,.44,.47,1]:[0,.10,.46,.50,.80,1];
 for(const k of[-1,1]){const R=A.map(([y,a,b,w])=>{const za=a+.13,zb=b-.1;return[[0,y,a-.02],[k*w*.82,y,a+.02],...s.map(t=>[k*w*(t&&t<1?1.012:1),y,za+(zb-za)*t]),[k*w*.84,y,b],[0,y,b+.02]]}),n=R[0].length,
  vid=f?j=>j===0||j===3:j=>j===0||j===3||j===5||j===n-2;curva(o,R,(i,j)=>i<2&&vid(j)?Vi:B,k>0);
  const u=R[A.length-1];for(let j=0;j<n-1;j++){const c=[0,A[4][0]+.012,(A[4][1]+A[4][2])/2],t=k>0?[c,u[j+1],u[j]]:[c,u[j],u[j+1]];for(const v of t){o.p.push(...v);o.n.push(0,1,0);o.c.push(...B)}}}
 // pasos de rueda
 for(const q of[-1,1])for(const z of[-1.3,1.3]){const g=new T.CircleGeometry(.43,14).rotateY(q*1.5708).translate(q*((f?.92:.87)+.004),.33,z).toNonIndexed(),p=g.attributes.position.array;for(let i=0;i<p.length;i+=3){o.p.push(p[i],Math.max(.24,p[i+1]),p[i+2]);o.n.push(q,0,0);o.c.push(.012,.012,.014)}}
 return o};
// tipo: 0 berlina de cinco puertas, 1 utilitario, 2 todocamino, 3 furgoneta
export const coche=(tipo=0,lejos=false)=>{const o={p:[],c:[]},B=[1,1,1],b2=[.8,.8,.8],Vi=lin(.36,.44,.50),Ne=[.02,.02,.025],Hu=lin(.62,.64,.66);
 if(!lejos);else if(tipo<3){hexa(o,-1.98,1.98,.26,.78,-2.08,2.08,.52,.86,b2);hexa(o,-2.08,2.08,.52,.86,-1.98,2.04,.84,.83,B);hexa(o,-1.98,2.04,.84,.83,-1.18,1.98,1,.77,B);hexa(o,-1.2,1.93,1,.755,-.36,1.42,1.43,.61,Vi);hexa(o,-.4,1.46,1.43,.62,-.22,1.28,1.49,.54,B);
 for(const [a,b,c,d]of[[.4,.5,.36,.45],[1.42,1.8,1.02,1.3]])hexa(o,a,b,1,.765,c,d,1.44,.618,B)}else{hexa(o,-2.1,2.2,.26,.82,-2.2,2.3,.55,.92,b2);hexa(o,-2.2,2.3,.55,.92,-2.05,2.28,1,.91,B);hexa(o,-2.05,2.28,1,.91,-1.25,2.26,1.14,.9,B);hexa(o,-1.27,-.05,1.14,.885,-.55,-.05,1.78,.78,Vi);hexa(o,-.1,2.26,1.14,.9,-.1,2.2,1.8,.8,B);hexa(o,-.6,2.2,1.78,.8,-.42,2.1,1.9,.7,B);hexa(o,.75,.83,1.14,.905,.75,.83,1.8,.805,b2)}const zf=tipo===3?.14:0;
 for(const s of[-1,1]){mete(o,new T.BoxGeometry(.34,.14,.06).translate(s*.58,.7+zf,-2.085-zf*1.33),[.85,.85,.78]);mete(o,new T.BoxGeometry(.26,.16,.06).translate(s*.62,.74+zf,2.075+zf*1.6),[.45,.02,.02]);mete(o,new T.BoxGeometry(.16,.1,.08).translate(s*(.88+zf*.6),1.03+zf,-.78),B);
  for(const z of[-1.3,1.3]){const R=(r,w,x,n)=>new T.CylinderGeometry(r,r,w,n).rotateZ(1.5708).translate(s*(x+zf*.5),.32,z);if(lejos){mete(o,R(.36,.2,.79,7),[.03,.03,.035]);continue}mete(o,R(.36,.06,.862,14),[.03,.03,.035]);mete(o,R(.22,.02,.888,10),Hu);mete(o,R(.07,.02,.9,6),Ne)}}
 mete(o,new T.BoxGeometry(.5,.12,.03).translate(0,.5,-2.095-zf*1.33),[.78,.78,.78]);if(!lejos)for(const z of[-2.08-zf*1.33,2.08+zf*1.6])mete(o,new T.BoxGeometry(1.25,.09,.05).translate(0,.39,z),Ne);mete(o,new T.BoxGeometry(.5,.12,.03).translate(0,.52+zf,2.08+zf*1.6),[.78,.78,.78]);
 // parrilla, juntas de las puertas y tiradores
 mete(o,new T.BoxGeometry(.7,.1,.03).translate(0,.7+zf,-2.085-zf*1.33),Ne);for(const s of[-1,1])for(const z of[-.35,.62])mete(o,new T.BoxGeometry(.03,.035,.16).translate(s*(.845+zf*.55),.86,z),b2);
 // sombra de contacto: sin ella el coche parece flotar
 {const g=new T.CircleGeometry(1,20),q=g.attributes.position;for(let i=1;i<q.count;i++){const a=q.getX(i),b=q.getY(i),f=v=>Math.sign(v)*Math.abs(v)**.45;q.setXY(i,f(a)*.78,f(b)*1.93)}mete(o,g.rotateX(-1.5708).translate(0,.03,0),[.02,.02,.022])}
 const g=geo(o);if(!lejos){const c=chapa(tipo);for(const [k,v] of[['position',c.p],['normal',c.n],['color',c.c]])g.setAttribute(k,new T.Float32BufferAttribute([...g.attributes[k].array,...v],3))}if(tipo===1)g.scale(.96,1.03,.88);else if(tipo===2)g.scale(1.05,1.17,1.02);return g};

export function Vida({E,W}){
 const mP=new T.MeshLambertMaterial({vertexColors:true}),N=movil?8:16,PI=[.5,.5,.5],caja=(o,w,h,d,x,y,z,c)=>mete(o,new T.BoxGeometry(w,h,d).translate(x,y,z),c);
 // --- vecinos: cuerpo, cabeza, dos brazos y dos piernas que se balancean
 const cu={p:[],c:[]},ca={p:[],c:[]},br={p:[],c:[]},pi={p:[],c:[]},Pe=lin(.18,.13,.10);
 mete(cu,new T.CylinderGeometry(.17,.145,.56,8).scale(1.2,1,.72).translate(0,1.16,0),[1,1,1]);mete(cu,new T.SphereGeometry(.17,8,4,0,7,0,1.57).scale(1.2,.45,.72).translate(0,1.44,0),[1,1,1]);
 mete(ca,new T.CylinderGeometry(.05,.05,.1,6).translate(0,1.52,0),lin(.80,.62,.50));mete(ca,new T.SphereGeometry(.105,9,7).scale(.92,1.18,1).translate(0,1.66,0),lin(.84,.66,.54));mete(ca,new T.SphereGeometry(.116,9,5,0,6.3,0,1.75).scale(.97,1.1,1.05).rotateX(.62).translate(0,1.672,.014),Pe);
 mete(br,new T.CylinderGeometry(.045,.038,.52,6).translate(0,-.25,0),[1,1,1]);mete(br,new T.SphereGeometry(.045,6,4).translate(0,-.54,0),lin(.82,.64,.52));
 mete(pi,new T.CylinderGeometry(.075,.055,.84,6).translate(0,-.42,0),[1,1,1]);caja(pi,.1,.07,.24,0,-.87,-.05,[.06,.05,.05]);
 const M=[cu,ca,br,pi].map((o,i)=>{const m=new T.InstancedMesh(geo(o),mP,N*(i>1?2:1));m.frustumCulled=false;m.castShadow=!movil;m.count=0;E.add(m);return m});
 const RO=[[.72,.20,.18],[.17,.29,.47],[.88,.86,.80],[.30,.40,.28],[.75,.60,.32],[.42,.24,.36],[.24,.25,.28],[.55,.68,.76]].map(c=>new T.Color(...lin(...c))),PA=[[.18,.22,.32],[.14,.14,.16],[.42,.36,.28],[.30,.32,.36]].map(c=>new T.Color(...lin(...c)));
 // tramos de calle por donde se pasea, en cuadrícula de 60 m
 const cu60=new Map(),k6=(i,j)=>i*4096+j;W.calles.forEach(c=>{if(c.n<0||c.w>9||c.cl===3||c.cl===4)return;for(let i=1;i<c.p.length;i++){const a=c.p[i-1],b=c.p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<6)continue;const k=k6(Math.floor((a[0]+b[0])/120),Math.floor((a[1]+b[1])/120));(cu60.get(k)||cu60.set(k,[]).get(k)).push([c,i,l])}});
 const G=[],nace=(g,S,lejos)=>{for(let t=0;t<14;t++){const i=Math.floor(S.x/60)+Math.floor(Math.random()*3)-1,j=Math.floor(S.y/60)+Math.floor(Math.random()*3)-1,L=cu60.get(k6(i,j));if(!L)continue;const [c,n,l]=L[Math.floor(Math.random()*L.length)],u=Math.random(),a=c.p[n-1],b=c.p[n],x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u,d=Math.hypot(x-S.x,y-S.y);if(d<(lejos?32:9)||d>85||W.dentro(x,y,.5))continue;
   if(lejos&&(x-S.x)*-Math.sin(S.yaw)+(y-S.y)*Math.cos(S.yaw)>0&&d<55)continue;Object.assign(g,{c,n,u:u*l,s:Math.random()<.5?1:-1,la:Math.random()<.5?1:-1,v:1+Math.random()*.55,o:0,f:Math.random()*6,e:.92+Math.random()*.14,x,y,a:0,on:true,q:0});return}g.on=false};
 for(let i=0;i<N;i++)G.push({on:false,i,ro:RO[Math.floor(azar(i)*8)],pa:PA[Math.floor(azar(i+40)*4)]});G.forEach((g,i)=>{M[0].setColorAt(i,g.ro);for(const k of[0,1]){M[2].setColorAt(i*2+k,g.ro);M[3].setColorAt(i*2+k,g.pa)}});
 const mt=new T.Matrix4(),mb=new T.Matrix4(),nulo=new T.Matrix4().makeScale(0,0,0);
 let prim=true;
 function gente(dt,S){const total=U.noche.value?Math.ceil(N*.4):N;M.forEach((m,i)=>{m.count=N*(i>1?2:1);m.visible=!S.vuelo});if(S.vuelo)return;
  G.forEach((g,i)=>{if(i<total&&(!g.on||Math.hypot(g.x-S.x,g.y-S.y)>95))nace(g,S,!prim);if(i>=total)g.on=false;
   if(!g.on){for(const m of[0,1])M[m].setMatrixAt(i,nulo);for(const m of[2,3])for(const k of[0,1])M[m].setMatrixAt(i*2+k,nulo);return}
   const P=g.c.p,cerca=Math.hypot(g.x-S.x,g.y-S.y)<1.1;let A=P[g.n-1],B=P[g.n],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1;if(!cerca)g.u+=g.s*g.v*dt;
   if(g.u>l||g.u<0){const n=g.n+g.s;if(n>0&&n<P.length){g.n=n;A=P[n-1];B=P[n];l=Math.hypot(B[0]-A[0],B[1]-A[1])||1;g.u=g.s>0?0:l}else{g.s*=-1;g.u=Math.max(0,Math.min(l,g.u))}}
   const ex=(B[0]-A[0])/l,ey=(B[1]-A[1])/l,cx=A[0]+ex*g.u,cy=A[1]+ey*g.u;let w=0;for(const o of[g.c.w/2+.5,g.c.w/2-.4,.6]){const x=cx-ey*o*g.la,y=cy+ex*o*g.la;if(!W.dentro(x,y,.32)){const [a,b]=W.choca(x,y,.25);if(Math.hypot(a-x,b-y)<.02){w=o;break}}}
   g.o+=(w*g.la-g.o)*Math.min(1,dt*2.2);if(prim)g.o=w*g.la;g.x=cx-ey*g.o;g.y=cy+ex*g.o;if(!cerca)g.f+=g.v*dt*4.4;
   const a=Math.atan2(-ex*g.s,ey*g.s);let da=((a-g.a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;g.a+=da*Math.min(1,prim?1:dt*5);
   const b=cerca?0:Math.sin(g.f)*.48;mt.makeRotationY(g.a).scale(new T.Vector3(g.e,g.e,g.e)).setPosition(g.x,W.alto(g.x,-g.y)+.02+Math.abs(Math.cos(g.f))*.025,-g.y);M[0].setMatrixAt(i,mt);M[1].setMatrixAt(i,mt);
   for(const k of[0,1]){const s=k?1:-1;mb.makeRotationX(b*s*-.8).setPosition(s*.225,1.41,0);M[2].setMatrixAt(i*2+k,mb.premultiply(mt));mb.makeRotationX(b*s).setPosition(s*.085,.9,0);M[3].setMatrixAt(i*2+k,mb.premultiply(mt))}});prim=false;M.forEach(m=>m.instanceMatrix.needsUpdate=true)}
 // --- pájaros: bandada que gira sobre los tejados durante el día
 const NP=movil?10:22,al={p:[0,0,-.11,.16,.03,-.02,0,0,.07,.16,.03,-.02,.44,.02,.13,0,0,.07],c:[]},cp={p:[],c:[]},Os=lin(.16,.15,.17);for(let i=0;i<6;i++)al.c.push(...Os);mete(cp,new T.OctahedronGeometry(.1).scale(.55,.5,2),Os);
 const mV=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),A2=new T.InstancedMesh(geo(al),mV,NP*2),C2=new T.InstancedMesh(geo(cp),mV,NP);for(const m of[A2,C2]){m.frustumCulled=false;E.add(m)}
 const cen=[0,0,0];let ini=false;
 function aves(t,S){const v=!U.noche.value;A2.visible=C2.visible=v;if(!v)return;if(!ini||Math.hypot(cen[0]-S.x,cen[1]-S.y)>170){ini=true;cen[0]=S.x;cen[1]=S.y;cen[2]=W.alto(S.x,-S.y)}else{cen[0]+=(S.x-cen[0])*.0015;cen[1]+=(S.y-cen[1])*.0015}
  for(let i=0;i<NP;i++){const r=16+34*azar(i),w=(.26+.16*azar(i+9))*(i%3?1:-1),f=azar(i+20)*6.3,a=t*w+f,x=cen[0]+Math.cos(a)*r+Math.sin(t*.21+i)*9,y=cen[1]+Math.sin(a)*r+Math.cos(t*.17+i*2)*9,h=cen[2]+17+13*azar(i+50)+Math.sin(t*.6+i)*2.4,g=w>0?a+Math.PI:a,k=Math.sin(t*(11+4*azar(i))+i)*(Math.sin(t*.5+i*3)>-.2?.75:.12)+.12;
   mt.makeRotationY(g-(w>0?Math.PI:0)+(w>0?0:Math.PI)).setPosition(x,h,-y);C2.setMatrixAt(i,mt);mb.makeRotationZ(k).premultiply(mt);A2.setMatrixAt(i*2,mb);mb.makeRotationZ(-k);mb.scale(new T.Vector3(-1,1,1));mb.premultiply(mt);A2.setMatrixAt(i*2+1,mb)}A2.instanceMatrix.needsUpdate=C2.instanceMatrix.needsUpdate=true}
 // --- luz de las farolas: halo alrededor del farol y mancha cálida en el suelo
 const F=W.farolas,luz=new T.Group();E.add(luz);{
  const g=new T.PlaneGeometry(12,12).rotateX(-Math.PI/2),m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:`varying vec2 q;varying float d;void main(){q=uv*2.-1.;vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);d=length(p.xyz);gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 q;varying float d;void main(){float r=1.-min(1.,length(q));gl_FragColor=vec4(vec3(1.,.64,.27)*r*r*.34*(1.-smoothstep(250.,600.,d)),1.);}`}),D=new T.InstancedMesh(g,m,F.length),qt=new T.Quaternion(),ar=new T.Vector3(0,1,0),n=new T.Vector3();
  F.forEach(([x,,z,,s],i)=>{const h=(a,b)=>W.alto(x+a,z+b);n.set(h(-2,0)-h(2,0),4,h(0,-2)-h(0,2)).normalize();D.setMatrixAt(i,mt.compose(new T.Vector3(x,h(0,0)+.1,z),qt.setFromUnitVectors(ar,n),new T.Vector3(s,1,s)))});D.frustumCulled=false;D.renderOrder=2;luz.add(D);
  const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(F.flatMap(([x,h,z,,s])=>[x,h+4.2*s,z]),3));const H=new T.Points(b,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{k:{value:1}},vertexShader:`uniform float k;varying float a;void main(){vec4 p=modelViewMatrix*vec4(position,1.);p.z+=.3;gl_Position=projectionMatrix*p;float d=-p.z;gl_PointSize=clamp(k*1.9/d,3.,k*.5);a=1.-smoothstep(500.,1500.,d);}`,fragmentShader:`varying float a;void main(){float r=max(0.,1.-length(gl_PointCoord*2.-1.));gl_FragColor=vec4(vec3(1.,.72,.36)*(pow(r,2.4)*.8+pow(r,9.)*1.5)*a,1.);}`}));H.frustumCulled=false;H.renderOrder=3;luz.add(H);
  luz.escala=R=>{H.material.uniforms.k.value=R.domElement.height}}
 let hayG=true,hayA=true;return{G,personas(v){hayG=v;for(const m of M)m.visible=v;prim=true},pajaros(v){hayA=v;A2.visible=C2.visible=false},mueve(dt,S,R){luz.visible=U.noche.value>0;if(luz.visible)luz.escala(R);if(hayG)gente(dt,S);if(hayA)aves(S.t,S)}}}
