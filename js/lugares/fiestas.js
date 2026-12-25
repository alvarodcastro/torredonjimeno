// Fiestas del año. Cada una se monta la primera vez que toca y el resto del tiempo no gasta nada.
// Navidad: alumbrado de calles y plaza, y el tren navideño. San Antón: el chisco del casco antiguo, junto al puente. Viernes de Dolores y Viernes Santo: semanasanta.js.
// Fechas y lugares: programas publicados por la prensa local (Andalucía Información, Torredonjimeno Actualidad). La forma de las luces y las calles son orientativas.
import * as T from 'three';
import {lin,azar} from '../base/piezas.js';
import {U} from '../base/materiales.js';
import {pascua} from './pizarras.js';
import * as SS from './semanasanta.js';
export const FIESTAS={
 navidad:{nombre:'el alumbrado de Navidad',ir:[36,17,-1,-.3],aviso:'Es Navidad: el pueblo tiene las luces puestas. De noche se ven mejor'},
 santon:{nombre:'el chisco de San Antón',ir:[-199.5,-88,-.9,.55],aviso:'Es San Antón: hay chisco junto al puente. De noche está encendido'},
 dolores:{nombre:'las «corrías» de la Virgen de los Dolores',ir:SS.LLEGADA,aviso:'Es Viernes de Dolores: los anderos corren a la Virgen, que sale de Santa María por la Plaza de los Dolores'},
 santo:{nombre:'la Virgen de los Dolores',ir:SS.LLEGADA,aviso:'Es Viernes Santo: la Virgen de los Dolores sale de Santa María con su banda, por la Plaza de los Dolores'}};
export function cual(f=new Date()){const m=f.getMonth(),d=f.getDate();
 if((m===10&&d>=28)||m===11||(m===0&&d<=6))return'navidad';
 if(m===0&&d>=16&&d<=18)return'santon';
 const p=Math.round((new Date(f.getFullYear(),m,d)-pascua(f.getFullYear()))/864e5);if(p===-9)return'dolores';if(p===-2)return'santo';
 return null}
const HAZ={navidad:o=>navidad(o),santon:o=>santon(o),dolores:o=>SS.monta(o,false,bombillas),santo:o=>SS.monta(o,true,bombillas)};
const G={};
export function pon(que,o){if(que&&!G[que]){G[que]=HAZ[que](o);o.escena.add(G[que].g)}
 for(const k in G){const si=k===que,x=G[k];if(x.puesta===si)continue;x.puesta=si;x.g.visible=si;for(const s of x.muros){const [a,b,c,d]=s,X=[Math.min(a,c)-.5,Math.max(a,c)+.5],Y=[Math.min(b,d)-.5,Math.max(b,d)+.5];if(si)o.cMu.pon(X[0],Y[0],X[1],Y[1],s);else for(const x of[X[0],(X[0]+X[1])/2,X[1]])for(const y of[Y[0],(Y[0]+Y[1])/2,Y[1]]){const l=o.cMu.en(x,y),i=l.indexOf(s);if(i>=0)l.splice(i,1)}}}}
// la procesión se mueve en cada imagen; las demás fiestas no lo necesitan
export const anda=(dt,t)=>{for(const k in G)if(G[k].puesta&&G[k].yo){G[k].yo.anda(dt,t);return G[k].yo}return null};
export const empieza=()=>{for(const k in G)if(G[k].puesta&&G[k].yo)G[k].yo.salta(-7)};
export const fuego=()=>!!G.santon?.puesta&&U.noche.value>0;
export const CHISCO=[-206.2,-80.6];

// --- bombillas: puntos que brillan de noche; de día casi no se ven. aT: tamaño, parpadeo y fase
const bombillas=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{no:U.noche,t:U.tiempo,alto:{value:700}},
 vertexShader:`attribute vec3 aC;attribute vec3 aT;uniform float no,t,alto;varying vec4 c;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float d=-p.z,b=mix(1.,.45+.55*sin(t*(1.6+aT.z)+aT.z*40.),aT.y);gl_Position=projectionMatrix*p;float px=aT.x*alto/max(d,.1);gl_PointSize=clamp(px,1.6,240.);c=vec4(aC,min(1.,.35+px/1.6)*b*mix(.10,1.,no)*(1.-smoothstep(170.,260.,d)));}`,
 fragmentShader:`varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float n=smoothstep(.42,.1,r),h=pow(1.-r,2.4);gl_FragColor=vec4(c.rgb*(h*.75+n)+vec3(.32)*n,c.a);
 #include <colorspace_fragment>
 }`});
const BL=[1,.80,.48],AZ=[.30,.55,1],RO=[1,.16,.12],VE=[.20,.95,.35],OR=[1,.60,.14],FR=[.82,.92,1];

function navidad({alto,dentro,calles,D,movil,cMu}){const g=new T.Group(),muros=[],mP=bombillas(),mH=new T.LineBasicMaterial({color:0x6d6f72,transparent:true,opacity:.75});
 const sube=()=>{mP.uniforms.alto.value=Math.min(1100,innerHeight*Math.min(devicePixelRatio,2))*.62};sube();addEventListener('resize',sube);
 const lote=()=>({p:[],c:[],t:[],l:[]}),cierra=L=>{if(!L.p.length)return;const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(L.p,3));q.setAttribute('aC',new T.Float32BufferAttribute(L.c,3));q.setAttribute('aT',new T.Float32BufferAttribute(L.t,3));q.computeBoundingSphere();const m=new T.Points(q,mP);m.renderOrder=5;g.add(m);if(L.l.length){const r=new T.BufferGeometry();r.setAttribute('position',new T.Float32BufferAttribute(L.l,3));r.computeBoundingSphere();g.add(new T.LineSegments(r,mH))}};
 const luz=(L,P,c,s=.085,b=0)=>{L.p.push(...P);L.c.push(...c);L.t.push(s,b,azar(L.p.length*1.3)*2)};
 // traza: línea de puntos [u,y] con bombillas cada "paso" metros, en el plano que da F
 const traza=(L,F,P,c,{paso=movil?.2:.14,s=.115,b=0,hilo=1}={})=>{let r=0;for(let i=0;i<P.length-1;i++){const a=P[i],q=P[i+1],l=Math.hypot(q[0]-a[0],q[1]-a[1]);if(hilo)L.l.push(...F(...a),...F(...q));for(;r<l;r+=paso){const k=r/l;luz(L,F(a[0]+(q[0]-a[0])*k,a[1]+(q[1]-a[1])*k),c,s,b)}r-=l}};
 const arco=(cx,cy,r,a0,a1,n=16)=>[...Array(n+1)].map((_,i)=>{const a=a0+(a1-a0)*i/n;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]});
 const estrella=(cx,cy,r,n=5,k=.42,g0=Math.PI/2)=>[...Array(n*2+1)].map((_,i)=>{const a=g0+i*Math.PI/n,q=i%2?r*k:r;return[cx+Math.cos(a)*q,cy+Math.sin(a)*q]});
 const catena=(a,b,f,n=14)=>[...Array(n+1)].map((_,i)=>{const k=i/n;return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k-f*4*k*(1-k)]});
 const copo=(L,F,cx,cy,r,c)=>{for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6,q=(k,d=0)=>[cx+Math.cos(a+d)*r*k,cy+Math.sin(a+d)*r*k];traza(L,F,[[cx,cy],q(1)],c,{paso:.12});traza(L,F,[q(.86,.34),q(.55),q(.86,-.34)],c,{paso:.12})}};
 // tres dibujos distintos, uno por calle. w: media anchura entre fachadas
 const DIB=[
  (L,F,w,y)=>{const m=Math.min(w*.62,2.6);traza(L,F,catena([-w,y+.5],[-m*.55,y+.25],.35),BL);traza(L,F,catena([m*.55,y+.25],[w,y+.5],.35),BL);traza(L,F,estrella(0,y,.95),OR,{b:.6});traza(L,F,estrella(0,y,.55),BL);luz(L,F(0,y),OR,1.5);for(const s of[-1,1]){traza(L,F,arco(s*m*.98,y-.1,.42,-Math.PI*.2,Math.PI*1.45,14).map(([u,v])=>[u*1,v]),AZ);traza(L,F,arco(s*m*.98,y-.1,.2,0,Math.PI*2,8),FR,{b:.8})}},
  (L,F,w,y)=>{const m=Math.min(w-.25,2.7);traza(L,F,[[-w,y+.75],[w,y+.75]],BL,{paso:.24});traza(L,F,arco(0,y-.55,m,.12,Math.PI-.12,26).map(([u,v])=>[u,y-.55+(v-y+.55)*.48]),AZ);copo(L,F,0,y+.05,.72,FR);luz(L,F(0,y+.05),AZ,1.4);for(const s of[-1,1]){copo(L,F,s*m*.62,y+.02,.4,FR)}},
  (L,F,w,y)=>{const m=Math.min(w-.2,2.8);traza(L,F,catena([-w,y+.7],[0,y+.55],.45),VE);traza(L,F,catena([0,y+.55],[w,y+.7],.45),VE);for(const s of[-1,1]){traza(L,F,[[s*.12,y+.15],[s*.42,y-.42],[-s*.02,y-.42]],OR);traza(L,F,arco(s*.3,y+.42,.27,0,Math.PI*2,10),RO);luz(L,F(s*.2,y-.5),RO,.3,.4)}luz(L,F(0,y),OR,1.3);for(const s of[-1,1])traza(L,F,estrella(s*m*.62,y+.15,.36),BL,{b:.7})}];
 // calles con alumbrado: un arco cada 24 metros, de pared a pared
 const CA={'Calle Puerta de Jaén':0,'Calle García Lorca':1,'Calle Santa María':2,'Calle Carrera Alta':0,'Calle Rabadán':1,'Calle Navas':2,'Plaza de Santa María':0,'Calle Don Diego':1};
 for(const n in CA){const L=lote();let r=9,k=0;for(const c of calles){if(D.names[c.n]!==n)continue;for(let i=0;i<c.p.length-1;i++){const a=c.p[i],b=c.p[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l];for(;r<l;r+=24){const x=a[0]+e[0]*r,y=a[1]+e[1]*r,pa=s=>{for(let d=.6;d<8.5;d+=.1)if(dentro(x-e[1]*d*s,y+e[0]*d*s,0))return d;return 0},p=pa(1),q=pa(-1);if(!p||!q||p+q<2.6)continue;
   const w=(p+q)/2,ox=x-e[1]*(p-q)/2,oy=y+e[0]*(p-q)/2,h=alto(ox,-oy),F=(u,v)=>[ox-e[1]*u,h+v,-(oy+e[0]*u)];DIB[CA[n]](L,F,w-.03,4.75);k++}r-=l}}cierra(L)}
 // plaza: árbol de luces, y palmeras con el tronco enrollado
 {const L=lote(),X=22,Y=13,h=alto(X,-Y),H=9.4,R=2.5,N=movil?14:20;for(let i=0;i<N;i++){const a=i/N*Math.PI*2,F=(u,v)=>[X+Math.cos(a)*u,h+v,-(Y+Math.sin(a)*u)];traza(L,F,[[R,.55],[.06,H]],i%2?BL:FR,{paso:movil?.24:.17,s:.1,b:.25})}
  for(const [v,c]of[[1.9,RO],[3.9,AZ],[5.8,OR],[7.4,VE]]){const r=R*(1-(v-.55)/(H-.55))+.05,n=Math.round(r*7);for(let i=0;i<n;i++){const a=i/n*Math.PI*2+v;luz(L,[X+Math.cos(a)*r,h+v+.18*Math.sin(i*2.4),-(Y+Math.sin(a)*r)],c,.42,.35)}}
  for(const a of[0,Math.PI/2])traza(L,(u,v)=>[X+Math.cos(a)*u,h+v,-(Y+Math.sin(a)*u)],estrella(0,H+.55,.62),OR,{paso:.09});luz(L,[X,h+H+.5,-Y],OR,2.6);
  const mP2=new T.MeshLambertMaterial({color:0x2c4a34}),pie=new T.Mesh(new T.CylinderGeometry(R+.1,R+.2,.5,20),new T.MeshLambertMaterial({color:0x8b2323}));pie.position.set(X,h+.22,-Y);pie.receiveShadow=true;g.add(pie);const palo=new T.Mesh(new T.CylinderGeometry(.05,.09,H,8),mP2);palo.position.set(X,h+H/2,-Y);g.add(palo);
  for(let i=0;i<8;i++){const a=i/8*6.2832,b=(i+1)/8*6.2832;muros.push([X+Math.cos(a)*(R+.2),Y+Math.sin(a)*(R+.2),X+Math.cos(b)*(R+.2),Y+Math.sin(b)*(R+.2)])}
  for(const [x,y]of[[19,20],[25,21],[34,26],[40,28],[22,5],[29,5],[36,6],[44,6],[50,6],[50,28]]){const b=alto(x,-y);for(let i=0;i<(movil?70:120);i++){const k=i/(movil?70:120),a=k*Math.PI*18,r=.30-.06*k;luz(L,[x+Math.cos(a)*r,b+.5+k*4,-(y+Math.sin(a)*r)],BL,.08)}}cierra(L)}
 tren({g,muros,alto,cMu,luz,lote,cierra,movil});
 return{g,muros}}

// el tren que sale de la plaza y recorre el pueblo: máquina y dos vagones con toldo, parados en su salida
function tren({g,muros,alto,luz,lote,cierra}){const O=[45.5,9.6],e=[-.985,-.17],n=[-e[1],e[0]],L=lote(),B=[],RO=lin(.62,.09,.08),VE=lin(.06,.27,.16),OR=lin(.80,.60,.20),NE=[.03,.03,.035],MA=lin(.45,.28,.16),CR=lin(.93,.90,.80),an=Math.atan2(e[1],e[0]);
 const P=(u,v)=>[O[0]+e[0]*u+n[0]*v,O[1]+e[1]*u+n[1]*v],h=alto(O[0],-O[1])+.02,cj=(u,v,y0,y1,a,b,c)=>{const p=P(u,v);B.push([p[0],h+(y0+y1)/2,-p[1],2*a,y1-y0,2*b,c])};
 const R=[],ru=(u,v,r,w=.12)=>{const p=P(u,v);R.push([p[0],h+r,-p[1],r,w,NE],[p[0],h+r,-p[1],r*.55,w+.03,OR])},C=[],ci=(u,v,y,r,l,c,m)=>{const p=P(u,v);C.push([p[0],h+y,-p[1],r,l,c,m])};
 // máquina
 cj(-.1,0,.32,.62,1.75,.62,NE);cj(.75,0,.62,.8,.85,.6,VE);ci(-.55,0,1.12,.44,1.75,VE,1);ci(-1.45,0,1.12,.46,.1,OR,1);ci(-1.5,0,1.12,.12,.1,CR,1);ci(-1.05,0,1.75,.12,.6,NE,0);ci(-1.05,0,2.1,.21,.16,OR,0);ci(-.3,0,1.66,.15,.3,OR,0);
 cj(.95,0,.8,1.35,.62,.62,VE);for(const s of[-1,1])for(const u of[.4,1.52])cj(u,s*.58,1.35,2.2,.05,.05,VE);cj(.95,0,2.2,2.3,.85,.78,RO);for(const s of[-1,1]){ru(-1.1,s*.62,.3);ru(-.3,s*.62,.3);ru(1.05,s*.64,.42)}cj(-1.95,0,.2,.45,.12,.6,RO);
 // vagones
 for(const q of[4,8]){cj(q,0,.34,.5,1.65,.68,NE);for(const s of[-1,1]){cj(q,s*.66,.5,.98,1.65,.03,RO);cj(q,s*.69,.7,.78,1.6,.02,OR);for(const u of[-1.6,-.55,.55,1.6])cj(q+u,s*.64,.98,2.2,.035,.035,CR);for(const u of[-1.1,1.1])ru(q+u,s*.6,.27)}for(const u of[-1.6,1.6])cj(q+u,0,.5,1.1,.03,.66,RO);for(const u of[-1.15,-.1,.95]){cj(q+u,0,.82,.88,.2,.6,MA);cj(q+u+.22,0,.88,1.3,.03,.6,MA)}cj(q,0,2.2,2.28,1.85,.82,CR);cj(q,0,2.28,2.34,1.7,.6,RO);cj(q-1.95,0,.42,.5,.35,.05,NE);
  for(const s of[-1,1])for(let u=-1.8;u<=1.8;u+=.2){const p=P(q+u,s*.84);luz(L,[p[0],h+2.18,-p[1]],[[1,.8,.48],[1,.16,.12],[.2,.95,.35]][Math.round(u*5+9)%3],.1,.5)}}
 for(const s of[-1,1]){const p=P(-2,s*.35);luz(L,[p[0],h+.75,-p[1]],[1,.9,.6],.5)}{const p=P(-1.58,0);luz(L,[p[0],h+1.12,-p[1]],[1,.9,.6],.9)}
 const M=new T.Matrix4(),q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),an),q2=new T.Quaternion(),mt=new T.MeshLambertMaterial(),co=new T.Color();
 {const m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mt,B.length);B.forEach(([x,y,z,a,b,c,k],i)=>{m.setMatrixAt(i,M.compose(new T.Vector3(x,y,z),q,new T.Vector3(a,b,c)));m.setColorAt(i,co.setRGB(...k))});m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();g.add(m)}
 {const T2=[...R.map(([x,y,z,r,w,k])=>[x,y,z,r,w,k,2]),...C],m=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,16),mt,T2.length),ej=[null,new T.Vector3(0,0,1),new T.Vector3(1,0,0)];T2.forEach(([x,y,z,r,l,k,d],i)=>{const o=q.clone();if(d)o.multiply(q2.setFromAxisAngle(ej[d],Math.PI/2));m.setMatrixAt(i,M.compose(new T.Vector3(x,y,z),o,new T.Vector3(r,l,r)));m.setColorAt(i,co.setRGB(...k))});m.castShadow=true;m.computeBoundingSphere();g.add(m)}
 const E=[P(-2.1,-.8),P(9.8,-.8),P(9.8,.8),P(-2.1,.8)];E.forEach((a,i)=>muros.push([...a,...E[(i+1)%4]]));cierra(L)}

// --- chisco: montón de ramas de olivo y trastos viejos; de noche arde
const RUIDO=`float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return ru(p)*.55+ru(p*2.1+3.)*.3+ru(p*4.3+7.)*.15;}`;
function santon({alto,movil}){const g=new T.Group(),muros=[],[X,Y]=CHISCO,h=alto(X,-Y),B=[],M=new T.Matrix4(),co=new T.Color(),mt=new T.MeshLambertMaterial();
 const pie=(x,y)=>alto(x,-y);
 // ramas apoyadas en cono, y leña gruesa debajo
 const ramas=[];for(let i=0;i<190;i++){const a=azar(i)*6.2832,r=.5+1.7*azar(i+.3),z=.1+1.5*azar(i+.6)*(1-r/2.6),l=1+1.5*azar(i+.9),inc=.5+.55*azar(i+.2);ramas.push([X+Math.cos(a)*r,h+z+.35,-(Y+Math.sin(a)*r),a,inc,l,.018+.035*azar(i+.7)**2,azar(i*1.9)])}
 {const m=new T.InstancedMesh(new T.CylinderGeometry(.7,1,1,6),mt,ramas.length),q=new T.Quaternion(),v=new T.Vector3(),u=new T.Vector3(0,1,0);ramas.forEach(([x,y,z,a,inc,l,r,k],i)=>{v.set(-Math.cos(a)*Math.cos(inc),Math.sin(inc),Math.sin(a)*Math.cos(inc)).normalize();q.setFromUnitVectors(u,v);m.setMatrixAt(i,M.compose(new T.Vector3(x,y,z),q,new T.Vector3(r,l,r)));m.setColorAt(i,co.setRGB(...lin(.36+.12*k,.29+.09*k,.21+.06*k)))});m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();g.add(m)}
 // hojarasca de olivo, trastos de casa y las mesas de la barra
 const cj=(x,y,z,a,b,c,k,gi=0,in_=0)=>B.push([x,y,z,a,b,c,k,gi,in_]);for(let i=0;i<(movil?160:320);i++){const a=azar(i+.11)*6.2832,r=2.2*Math.sqrt(azar(i+.41)),z=(1-r/2.5)*1.7*azar(i+.77);cj(X+Math.cos(a)*r,h+.08+z,-(Y+Math.sin(a)*r),.26,.02,.05,lin(.40+.1*azar(i),.45+.08*azar(i),.32),azar(i+.5)*6,azar(i+.8)*1.4-.7)}
 const VI=lin(.52,.36,.22);{const x=X+1.15,y=Y+.75;cj(x,h+1.15,-y,.44,.05,.44,VI,.6,.5);cj(x-.2,h+1.45,-y-.1,.44,.55,.04,VI,.6,.5);for(const s of[-.18,.18])for(const t of[-.18,.18])cj(x+s,h+.9,-y+t,.04,.5,.04,VI,.6,.5)}cj(X-1.2,h+.95,-Y+.7,.75,1.9,.05,lin(.62,.58,.48),1.1,.75);cj(X-.1,h+.75,-Y+1.75,.5,.32,.36,lin(.66,.50,.32),.3,.2);
 // corro de piedras y ceniza
 for(let i=0;i<26;i++){const a=i/26*6.2832,x=X+Math.cos(a)*2.55,y=Y+Math.sin(a)*2.55;cj(x,pie(x,y)+.08,-y,.3+.18*azar(i),.24,.26,lin(.52,.50,.46).map(v=>v*(.8+.4*azar(i+.4))),a+azar(i),.2)}
 {const ce=new T.Mesh(new T.CircleGeometry(2.5,28).rotateX(-Math.PI/2),new T.MeshLambertMaterial({color:0x3b3733,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));const p=ce.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,pie(X+p.getX(i),Y-p.getZ(i))-h+.05);ce.position.set(X,h,-Y);ce.receiveShadow=true;g.add(ce)}
 // barra: dos mesas con mantel de papel, garrafa de vino, pan, chorizos y parrilla
 {const x0=X-1.4,y0=Y+8.2,b=pie(x0,y0),BLa=lin(.93,.92,.88),FE=lin(.16,.16,.17);for(const s of[-1,1]){cj(x0+s*1.05,b+.76,-y0,2,.05,.8,BLa);cj(x0+s*1.05,b+.62,-y0+.41,2,.28,.01,BLa.map(v=>v*.93));for(const u of[-.9,.9])for(const v of[-.33,.33])cj(x0+s*1.05+u,b+.36,-y0+v,.04,.78,.04,FE)}
  for(let i=0;i<9;i++)cj(x0-1.8+i*.15,b+.84,-y0+.18*(i%3-1),.06,.11,.06,lin(.95,.95,.93));cj(x0-.2,b+.98,-y0-.1,.22,.38,.22,lin(.26,.04,.08));cj(x0+.15,b+.98,-y0-.15,.22,.38,.22,lin(.26,.04,.08));for(let i=0;i<7;i++)cj(x0+.6+.2*(i%4),b+.83+.09*(i>3),-y0-.15+.1*(i>3),.36,.09,.11,lin(.76,.52,.26),.4+.2*azar(i));cj(x0+1.75,b+.81,-y0,.5,.03,.36,lin(.75,.76,.78));for(let i=0;i<8;i++)cj(x0+1.57+.05*i,b+.85,-y0,.035,.04,.28,lin(.52,.12,.07),0);
  // parrilla
  const x1=x0+3.6,b1=pie(x1,y0);cj(x1,b1+.62,-y0,1.1,.2,.6,FE);for(const u of[-.5,.5])for(const v of[-.25,.25])cj(x1+u,b1+.28,-y0+v,.04,.62,.04,FE);for(let i=0;i<9;i++)cj(x1-.48+i*.12,b1+.76,-y0,.012,.012,.6,lin(.5,.5,.5));for(let i=0;i<10;i++)cj(x1-.42+.1*i,b1+.79,-y0+.08*(i%2),.045,.045,.2,lin(.50,.20,.10));
  muros.push([x0-2.1,y0,x0+2.1,y0],[x1-.6,y0,x1+.6,y0])}
 {const q=new T.Quaternion(),e=new T.Euler(),m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mt,B.length);B.forEach(([x,y,z,a,b,c,k,gi,in_],i)=>{m.setMatrixAt(i,M.compose(new T.Vector3(x,y,z),q.setFromEuler(e.set(in_,gi,0,'YXZ')),new T.Vector3(a,b,c)));m.setColorAt(i,co.setRGB(...k))});m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();g.add(m)}
 for(let i=0;i<10;i++){const a=i/10*6.2832,b=(i+1)/10*6.2832;muros.push([X+Math.cos(a)*2.7,Y+Math.sin(a)*2.7,X+Math.cos(b)*2.7,Y+Math.sin(b)*2.7])}
 // llamas: láminas que miran a la cámara. aL: centro x, z, ancho, alto; aS: fase y altura de la base
 {const F=[[0,0,3.6,5.8,0],[.9,.4,2.3,4.2,1.7],[-.8,.7,2.3,3.9,3.1],[.3,-1,2,2.6,4.4],[-1.1,-.6,1.7,2.1,5.9],[1.4,-.7,1.3,1.7,7.2],[-.2,1.4,1.6,1.9,8.8]],p=[],c=[],s=[],ix=[];F.forEach(([x,z,w,l,f],i)=>{for(const [u,v]of[[-.5,0],[.5,0],[.5,1],[-.5,1]]){p.push(u,v,0);c.push(x,z,w,l);s.push(f)}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)});
  const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setAttribute('aL',new T.Float32BufferAttribute(c,4));q.setAttribute('aS',new T.Float32BufferAttribute(s,1));q.setIndex(ix);q.boundingSphere=new T.Sphere(new T.Vector3(0,2.5,0),5);
  const m=new T.Mesh(q,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{no:U.noche,t:U.tiempo},vertexShader:`attribute vec4 aL;attribute float aS;varying vec2 v;varying float f;void main(){v=vec2(position.x+.5,position.y);f=aS;vec4 c=modelMatrix*vec4(aL.x,.12,aL.y,1.);vec3 d=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));gl_Position=projectionMatrix*viewMatrix*vec4(c.xyz+d*position.x*aL.z+vec3(0.,position.y*aL.w,0.),1.);}`,
   fragmentShader:`uniform float t,no;varying vec2 v;varying float f;${RUIDO}void main(){float y=v.y,x=(v.x-.5)*2.;x+=(fb(vec2(f*3.+y*1.3,y*1.6-t*1.5))-.5)*1.5*y;float n=fb(vec2(x*1.7+f*5.,y*2.4-t*2.3)),w=(1.-y)*(.55+.55*smoothstep(0.,.16,y)),k=smoothstep(0.,.55,w-abs(x)+(n-.5)*.95)*smoothstep(0.,.07,y);k*=smoothstep(1.,.35,y+(.5-n)*.5);if(no<.5||k<.01)discard;vec3 c=mix(vec3(.75,.07,.01),vec3(1.,.38,.05),smoothstep(.1,.55,k));c=mix(c,vec3(1.,.82,.38),smoothstep(.55,1.,k*(1.15-y*.6)));gl_FragColor=vec4(c*1.05,k*.85);
   #include <colorspace_fragment>
   }`}));m.position.set(X,h,-Y);m.renderOrder=6;
  // luz que tiembla sobre el suelo y las casas
  const l=new T.PointLight(0xff8a3c,0,46,1.35);l.position.set(X,h+2.6,-Y);g.add(l);m.onBeforeRender=()=>{const t=U.tiempo.value;l.intensity=U.noche.value?66+20*Math.sin(t*9.1)*Math.sin(t*5.3)+14*Math.sin(t*17.7):0};g.add(m)}
 // pavesas
 {const n=movil?70:150,p=[],s=[];for(let i=0;i<n;i++){p.push((azar(i)-.5)*2.4,0,(azar(i+.5)-.5)*2.4);s.push(azar(i+.25),2.4+2.6*azar(i+.75),azar(i+.9)*6.28)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setAttribute('aS',new T.Float32BufferAttribute(s,3));q.boundingSphere=new T.Sphere(new T.Vector3(0,5,0),8);
  const m=new T.Points(q,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{no:U.noche,t:U.tiempo},vertexShader:`attribute vec3 aS;uniform float t;varying float k;void main(){k=fract(t/aS.y+aS.x);vec3 p=position*(1.-.3*k);p.y=1.+k*9.;p.x+=sin(k*7.+aS.z)*.9*k+k*1.6;p.z+=cos(k*6.+aS.z*2.)*.9*k;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(34./-q.z,1.2,6.);}`,fragmentShader:`uniform float no;varying float k;void main(){if(no<.5||length(gl_PointCoord-.5)>.5)discard;gl_FragColor=vec4(1.,.55*(1.-k)+.15,.12*(1.-k),(1.-k)*.9);}`}));m.position.set(X,h,-Y);g.add(m)}
 return{g,muros}}
