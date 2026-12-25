// Entorno de la avenida de la Vía Verde: pista de fútbol 5, explanada de tierra, y enlace con los dos parques y el polideportivo.
// Planta según la ortofoto y el relieve del IGN y OpenStreetMap; medidas aproximadas. Metros desde el Ayuntamiento.
import {lin,azar,dentroDe} from '../base/piezas.js';
import {taller,marco,COL} from '../base/taller.js';
import * as MA from './matias.js';
import * as NI from './ninos.js';
import * as PE from './peri.js';
import * as ES from './estacion.js';
export const sobreMuelle=ES.altura;
const SI=[MA,NI,PE,ES],alguno=f=>(x,y)=>SI.some(s=>s[f]?.(x,y));
// --- pista: centro, dirección del largo (la de la avenida) y cota
const L=20.4,A=11,e=[-.465,-.885],F=marco([1284.7-(e[0]*L+e[1]*A)/2,-403.7-(e[1]*L-e[0]*A)/2],e),{P,Q}=F,PZ=35,BO=.7;
export const RELIEVES=[MA,{caja:[1268,1302,-420,-388],enZona:(x,y)=>x>1268&&x<1302&&y>-420&&y<-388,altura:(x,y,h)=>{const [u,v]=Q(x,y),d=Math.hypot(Math.max(0,-u-BO,u-L-BO),Math.max(0,-v-BO,v-A-BO));if(d>=3)return null;const g=h(x,-y),k=Math.min(1,Math.max(0,(d-.3)/2.7));return PZ+(g-PZ)*k*k*(3-2*k)}}];
export const enRelieve=(x,y)=>x>990&&x<1302&&RELIEVES.some(r=>r.enZona(x,y));
export const altura=(x,y,h)=>RELIEVES.find(r=>r.enZona(x,y)).altura(x,y,h);
const enPista=(x,y,m)=>{const [u,v]=Q(x,y);return u>-m&&u<L+m&&v>-m&&v<A+m};
export const EXPLANADA=[[1249.6,-345.6],[1289.4,-350.4],[1251.6,-424.4],[1215.6,-400.6]];
const TIERRA=[[1293.5,-364],[1303,-385],[1318,-412],[1290,-465],[1268,-510],[1241,-552],[1197,-612],[1188.6,-609.4],[1237.8,-521],[1217.6,-509.8],[1236.4,-472],[1259.6,-425]];
const ACERAS=[[12.2,[1230.7,-473.4],[1205.9,-519.9],[1183.5,-563.2],[1163.5,-602.2]],[11,[1317.1,-304.4],[1294.7,-347.9],[1254.1,-427],[1230.7,-473.4]],[10,[1165.6,-332.6],[1233.8,-340.3],[1294.7,-347.9]],[10,[1190.9,-391.3],[1141.8,-361.6]]];
// quita el verde de las zonas de tierra y de las aceras: ahí se ve el suelo general, de tierra o de cuadros
export const suelo=(g,X0,Y1,mp)=>{const cam=R=>{g.beginPath();R.forEach((p,i)=>g[i?'lineTo':'moveTo']((p[0]-X0)/mp,(Y1-p[1])/mp))};g.save();g.globalCompositeOperation='destination-out';g.fillStyle='#000';for(const R of[TIERRA,EXPLANADA]){cam(R);g.fill()}g.lineJoin='round';for(const [w,...R]of ACERAS){g.lineWidth=w/mp;cam(R);g.stroke()}g.restore()};
export const enPlaza=(x,y)=>x>990&&(alguno('enPlaza')(x,y)||enPista(x,y,1.5));
export const sinArbol=(x,y)=>x>990&&(alguno('sinArbol')(x,y)||enPista(x,y,3)||dentroDe(EXPLANADA,x,y));
export const esEdificio=MA.esEdificio;
export const nombre=(x,y)=>x>990?SI.find(s=>s.enPlaza(x,y))?.NOMBRE||(enPista(x,y,1)?'Pista de la Vía Verde':''):'';
export const calles=l=>{for(let i=l.length-1;i>=0;i--){const c=l[i];if(c.cl===2&&c.p.every(([x,y])=>(x>1107&&x<1271&&y>-416&&y<-330)||(x>1167&&x<1224.5&&y>-602&&y<-515))&&c.p.some(([x,y])=>x<1250||y<-400))l.splice(i,1);else for(const q of c.p)for(const [x,y,d]of EUROPA)if(c.cl===1&&Math.hypot(q[0]-x,q[1]-y)<.3)q[1]+=d}};
const EUROPA=[[1122.2,-327.7,2.1],[1165.6,-332.6,1.6]]; // la avenida pasa algo más al norte que en el mapa, según la ortofoto
export const areas=l=>{for(let i=l.length-1;i>=0;i--){const a=l[i],[x,y]=a.p[0];if((a.k==='park'||a.k==='play')&&[[1107.8,-336],[1248.3,-342.5],[1212.2,-508],[1163.4,-348.6]].some(q=>Math.hypot(q[0]-x,q[1]-y)<.3))l.splice(i,1)}};
const junta=k=>SI.flatMap(s=>s[k]||[]);
export const ARBOLES=[...junta('ARBOLES'),[1291,-375.5,1],[1296.5,-380,.8]],CIPRESES=junta('CIPRESES'),PALMAS=junta('PALMAS');
export function levanta(x){for(const s of SI)s.levanta(x);const t=taller(x),{c0,lienzo,moteado,porteria,cerca,recorre,muroSeg,VR,movil}=t,an=Math.atan2(e[1],e[0]);
 lienzo(marco(P(-1,-1),e),L+4,A+2,movil?14:26,g=>{g.translate(1,1);g.fillStyle='#c6bca8';g.fillRect(-1,-1,L+4,A+2);moteado(g,L,-1,3,A+2,60,['rgba(90,80,60,.12)','rgba(255,250,235,.14)'],.05,.4);
  for(let i=0;i<8;i++){g.fillStyle=i%2?'#3f7a44':'#47844b';g.fillRect(-BO+i*(L+2*BO)/8,-BO,(L+2*BO)/8+.02,A+2*BO)}moteado(g,-BO,-BO,L+2*BO,A+2*BO,700,['rgba(20,50,20,.10)','rgba(220,240,190,.07)'],.03,.25,3);
  g.strokeStyle='#eef1e6';g.lineWidth=.08;g.strokeRect(.3,.3,L-.6,A-.6);g.beginPath();g.moveTo(L/2,.3);g.lineTo(L/2,A-.3);g.moveTo(L/2+1.6,A/2);g.arc(L/2,A/2,1.6,0,7);g.stroke();for(const s of[0,1]){g.beginPath();g.arc(s?L-.3:.3,A/2,3.4,s?Math.PI/2:-Math.PI/2,s?-Math.PI/2:Math.PI/2);g.stroke()}},.03);
 porteria(...P(.45,A/2),[-e[0],-e[1]],PZ);porteria(...P(L-.45,A/2),e,PZ);
 // cierre de malla y barandilla roja, como la pista de Las Quebradas; la puerta da a la avenida
 const GM=lin(.42,.45,.44),b=BO+.05,lado=v=>[P(-b,v),P(L+b,v)],W=Q(1262,-403)[1]<0?-b:A+b,E=W<0?A+b:-b;cerca(...lado(W),PZ,4,GM,[L/2-.4,L/2+1.4]);cerca(...lado(E),PZ,4,GM);cerca(P(-b,-b),P(-b,A+b),PZ,4,GM);cerca(P(L+b,-b),P(L+b,A+b),PZ,4,GM);
 {const v=W<0?W+.22:W-.22;for(const [p,q]of[[.2,L/2-1.2],[L/2+.8,L-.2]]){const n=Math.round((q-p)/2);for(let i=0;i<=n;i++)VR.push([...P(p+(q-p)*i/n,v),PZ-.1,1.15,an,.06,.06,COL.RJ]);for(const z of[.5,1])VR.push([...P((p+q)/2,v),PZ+z,.05,an,q-p+.06,.05,COL.RJ])}}
 // explanada: murete del lado del circuito, contenedores y matas secas
 const M=lin(.84,.81,.74);recorre([[1248.2,-346.4],[1215,-400]],3,(X,Y,ex,ey,l)=>{const g=x.alto(X,-Y);c0(X,Y,-.6,.75,l+.02,.1,M,Math.atan2(ey,ex),g);c0(X,Y,.75,.82,l+.03,.14,COL.PO,Math.atan2(ey,ex),g)});muroSeg([1248.2,-346.4],[1215,-400]);
 [[1256.4,COL.VE],[1258.3,COL.VE],[1260.2,COL.AM],[1262.1,COL.AZ]].forEach(([X,c])=>{const Y=-346.9-(X-1256)*.125,a=-.124;c0(X,Y,.08,1.3,.78,.5,c,a);c0(X,Y,1.3,1.42,.72,.44,c.map(v=>v*1.3),a);muroSeg([X-.8,Y],[X+.8,Y-.1])});
 t.remata()}
export function arbolado(x){const FP=SI.flatMap(s=>s.arbolado?.(x)||[]),{planta,une,bola,mH,alto,movil}=x,S1=lin(.50,.45,.26),S2=lin(.36,.42,.20),L=[];
 for(let i=0,n=0;n<46&&i<900;i++){const X=1216+74*azar(i+.2),Y=-346-78*azar(i+.6);if(!dentroDe(EXPLANADA,X,Y)||azar(i+.8)<.55&&Math.hypot(X-1252,Y+385)<24)continue;n++;L.push([X,alto(X,-Y)-.06,-Y,i,.35+.5*azar(i)])}
 planta(une([bola(.5,0,.2,0,S1,0,.6),bola(.3,.4,.16,.2,S2,0,.7),bola(.28,-.3,.18,-.3,S1,0,.8)]),L,mH,true,{max:movil?70:150});return FP}
