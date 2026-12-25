// Semana Santa: la Virgen de los Dolores sale de Santa María por la puerta de la Plaza de los Dolores, y los anderos la corren el Viernes de Dolores.
// Forma del paso, ropa y salida: vistas en grabaciones públicas de la procesión de 2025 y 2026. Todo dibujado con formas simples, sin rostros.
// Aproximados: la vuelta a la iglesia, dónde se corre, el tamaño del cortejo y el toque de tambor.
import * as T from 'three';
import {lin,azar} from '../base/piezas.js';
import {U} from '../base/materiales.js';
import {enPlaza} from './santamaria.js';
// recorrido, cerrado: de dentro del templo a dentro del templo. Carrera de los Dolores, Parras Baja y Don Diego, según un vecino;
// la vuelta, por la Plaza de la Victoria, calle Navas y Plaza de Santa María, es la que cierra el camino por las calles más cortas
const VIA=[[100.7,222.5],[102.9,226.6],[103.2,230.8],[102.4,235.4],[103.8,240.6],[107.2,246],[109.2,250.5],[106.4,256],[100,260.3],[87.1,266.2],[74.1,272.3],[59.1,279.2],[43,285.4],[31.6,289.3],[19.4,293],[9.8,295.8],[.7,298.2],[-12,302],[-24,305.7],[-32,306.9],[-41.8,308.6],[-55.4,311.2],[-68.7,313.5],[-81.8,315.8],[-90.5,317.2],[-97,317.2],[-107,315.3],[-119.6,311.9],[-132.6,307.2],[-141.1,303.6],[-148.6,299.7],[-155.7,294.2],[-162.9,288.5],[-170.9,283.8],[-184.3,278],[-198,273],[-211.6,267.4],[-219,264.6],[-223.6,262.8],[-224.6,260.6],[-220.9,259.6],[-214.5,255.9],[-204.9,248.4],[-193.8,242.4],[-181.9,236.7],[-170,231.2],[-155.8,226.1],[-142.1,221.2],[-128.4,216.2],[-114.7,211.4],[-106,208.2],[-97,203.8],[-85.9,195.7],[-79,191.6],[-73.5,188.6],[-68.5,189.6],[-63.5,194.5],[-59,200],[-54.5,205.5],[-50,211.3],[-46,217],[-41.8,221],[-37,222.8],[-28.8,226.2],[-20.5,228.8],[-12,231],[-3.3,233.2],[1,233.6],[5.6,232.3],[13,230.4],[20,226.9],[27.3,222.4],[35.2,219.2],[45.8,213.8],[50.6,209.4],[55.3,202.2],[59,197],[64,193.6],[69.5,194.4],[73.8,198],[78.2,204.6],[80.8,209.8],[88,221],[93.8,228.6],[98,232.2],[101.6,232.6],[103.2,230.2],[102.7,226.6],[100.7,222.5]];
// el Viernes de Dolores se corre y no hay banda; el Viernes Santo se va andando, con banda. Tramos corridos, en metros de recorrido: orientativos
const CORRE=[[14,42],[150,184],[318,352],[478,520],[640,672],[748,774]],PARA=[60,150,235,318,400,478,560,640,715];
const PASO=.8,CORRIA=3.3,ESPERA=11,DESCANSO=18;
const suave=k=>(k=Math.max(0,Math.min(1,k)),k*k*(3-2*k)),mez=(a,b,k)=>a+(b-a)*k;
// tabla del camino cada 25 cm, con las esquinas redondeadas
const cam=(()=>{const F=[],h=.25;for(let i=0;i<VIA.length-1;i++){const a=VIA[i],b=VIA[i+1],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/h));for(let k=0;k<n;k++)F.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}F.push(VIA.at(-1));
 for(let v=0;v<3;v++){const G=F.map(p=>[...p]);for(let i=1;i<F.length-1;i++){const r=Math.min(7,i,F.length-1-i);let x=0,y=0;for(let j=-r;j<=r;j++){x+=G[i+j][0];y+=G[i+j][1]}F[i]=[x/(2*r+1),y/(2*r+1)]}}
 const S=[0];for(let i=1;i<F.length;i++)S.push(S[i-1]+Math.hypot(F[i][0]-F[i-1][0],F[i][1]-F[i-1][1]));return{F,S,L:S.at(-1)}})();
const LAR=cam.L,ind=s=>{let a=0,b=cam.S.length-1;while(b-a>1){const m=(a+b)>>1;if(cam.S[m]<=s)a=m;else b=m}return a};
// punto del camino a s metros, con la dirección de la marcha
function sitio(s,v=0){const e=(q=>{const i=Math.min(cam.F.length-2,ind(Math.max(0,Math.min(LAR,q))));const a=cam.F[i],b=cam.F[i+1],k=(Math.max(0,Math.min(LAR,q))-cam.S[i])/(cam.S[i+1]-cam.S[i]||1);return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}),p=e(s),a=e(s-.9),b=e(s+.9),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,dx=(b[0]-a[0])/l,dy=(b[1]-a[1])/l;return[p[0]+dy*v,p[1]-dx*v,Math.atan2(dy,dx)]}
// horario del paso: [t, s] y qué hace en cada tramo: anda, espera (lo suben a pulso), corre o para
const COLA=16,CABEZA=43,ANDA=1.25;
function horario(corre){const HO=[[0,0,'anda']],INI=[],FIN=[];let t=0,s=0;const pon=(ds,v,q)=>{HO.at(-1)[2]=q;t+=v?ds/v:ds;if(v)s+=ds;HO.push([t,s,'anda'])};
 if(corre)for(const [a,b]of CORRE){pon(a-s,PASO,'anda');pon(ESPERA,0,'espera');INI.push([t,s]);pon(b-a,CORRIA,'corre');FIN.push([t,s]);pon(5,0,'para')}else for(const a of PARA){pon(a-s,PASO,'anda');pon(9,0,'para')}pon(LAR-s,PASO,'anda');
 const TOT=t,donde=t=>{if(t<=0)return[t*PASO,'anda',0,1];for(let i=0;i<HO.length-1;i++)if(t<HO[i+1][0]){const [a,s,q]=HO[i],k=(t-a)/(HO[i+1][0]-a);return[mez(s,HO[i+1][1],q==='corre'?k<.12?k*k/.12*.55:mez(.066,1,(k-.12)/.88):k),q,t-a,HO[i+1][0]-t]}return[LAR+(t-TOT)*PASO,'anda',0,1]};
 // el cortejo no corre: se adelanta andando para dejar sitio, y lo que va detrás alcanza después al paso
 const delante=t=>{let c=donde(t)[0];for(const [a,s]of FIN)if(a>t)c=Math.max(c,s-ANDA*(a-t));return c},detras=t=>{let c=donde(t)[0];for(const [a,s]of INI)if(a<t)c=Math.min(c,s+ANDA*(t-a));return c};
 let ANTES=0;while(delante(-ANTES)>-CABEZA-2)ANTES+=.5;return{HO,TOT,ANTES,VUELTA:ANTES+TOT+COLA/PASO+DESCANSO,donde,delante,detras}}
export const LLEGADA=[99.2,237.2,.21,-.98];

// --- piezas: triángulos con color por vértice, todo en una malla
const lote=()=>({p:[],n:[],c:[]});
const mete=(o,g,c,m)=>{g=g.index?g.toNonIndexed():g;if(m)g.applyMatrix4(m);const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<p.length;i+=3){o.p.push(p[i],p[i+1],p[i+2]);o.n.push(n[i],n[i+1],n[i+2]);o.c.push(...c)}};
const geo=o=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(o.n,3));g.setAttribute('color',new T.Float32BufferAttribute(o.c,3));return g};
const MA=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz));
const cj=(o,x,y,z,a,b,c,k,ry=0,rz=0,rx=0)=>mete(o,new T.BoxGeometry(a,b,c),k,MA(x,y,z,rx,ry,rz));
const palo=(o,A,B,r,k,n=6)=>{const a=new T.Vector3(...A),b=new T.Vector3(...B),d=b.clone().sub(a),l=d.length(),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());mete(o,new T.CylinderGeometry(r,r,l,n),k,new T.Matrix4().compose(a.add(b).multiplyScalar(.5),q,new T.Vector3(1,1,1)))};
const torno=(o,P,k,n=10,m)=>mete(o,new T.LatheGeometry(P.map(([r,y])=>new T.Vector2(r,y)),n),k,m);
const PL=lin(.70,.70,.72),PO=lin(.46,.46,.49),OR=lin(.80,.62,.25),NE=lin(.150,.145,.155),NC=lin(.20,.19,.205),PI=lin(.74,.56,.46),BL=lin(.92,.90,.86),TE=lin(.40,.06,.10);

// bordados: palio, manto, saya y estandarte en una sola imagen
function bordados(){const c=document.createElement('canvas');c.width=1024;c.height=1024;const g=c.getContext('2d');
 const rizo=(x,y,r,d=1,n=2)=>{g.beginPath();for(let i=0;i<=22;i++){const k=i/22,a=k*Math.PI*1.7*d,q=r*(1-k*.8);g[i?'lineTo':'moveTo'](x+Math.sin(a)*q*d,y-r+Math.cos(a)*q)}g.stroke();if(n>0){rizo(x+r*.75*d,y-r*.7,r*.55,-d,n-1)}};
 const flor=(x,y,r)=>{for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.42;g.beginPath();g.ellipse(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6,r*.5,r*.13,a,0,7);g.fill()}g.beginPath();g.arc(x,y,r*.16,0,7);g.fill()};
 const oro=(w=3)=>{g.strokeStyle=g.fillStyle='#d3a546';g.lineWidth=w;g.lineCap='round'};
 // bambalina: borde de abajo en ondas, con fleco
 const onda=x=>176+30*Math.abs(Math.sin(x/1024*Math.PI*8))**.7;g.beginPath();g.moveTo(0,0);for(let x=0;x<=1024;x+=4)g.lineTo(x,onda(x));g.lineTo(1024,0);g.closePath();g.fillStyle='#5e0d1b';g.fill();
 g.lineWidth=13;g.strokeStyle='#d8b263';g.beginPath();for(let x=0;x<=1024;x+=4)g[x?'lineTo':'moveTo'](x,onda(x)-4);g.stroke();g.lineWidth=2;for(let x=0;x<1024;x+=6){g.beginPath();g.moveTo(x,onda(x));g.lineTo(x,onda(x)+17);g.stroke()}g.fillStyle='#c89c42';g.fillRect(0,0,1024,12);oro(3);
 for(let i=0;i<8;i++){const x=64+i*128;flor(x,104,40);for(const s of[-1,1])rizo(x+s*14,150,23,s,1)}
 // manto: x 0-640, y 256-1024. Negro, con cenefa ancha de oro en el bajo y estrellas sueltas
 g.fillStyle='#0d0c10';g.fillRect(0,256,1024,768);oro(3);for(let i=0;i<11;i++){const x=29+i*58;rizo(x,1000,40,i%2?1:-1,2);flor(x,918,24);rizo(x+20,880,24,i%2?-1:1,1)}g.fillRect(0,1008,640,16);for(let i=0;i<64;i++){const x=20+600*azar(i),y=280+520*azar(i+.5);g.beginPath();g.arc(x,y,2.6,0,7);g.fill()}
 // saya: x 660-840. Terciopelo negro casi cubierto de oro
 g.save();g.beginPath();g.rect(660,256,180,768);g.clip();g.fillStyle='#19130f';g.fillRect(660,256,180,768);oro(4);for(let j=0;j<8;j++){flor(750,340+j*92,34);for(const s of[-1,1]){rizo(750+s*26,372+j*92,34,s,2);rizo(750+s*66,350+j*92,20,-s,1)}}g.restore();
 // estandarte: x 860-1024, y 256-600
 g.fillStyle='#0f0e12';g.fillRect(860,256,164,344);oro(5);g.strokeRect(866,262,152,332);g.lineWidth=2.5;for(const s of[-1,1]){rizo(942+s*22,560,24,s,2);rizo(942+s*40,336,20,s,1)}g.fillStyle='#d9d2c0';g.beginPath();g.ellipse(942,424,40,54,0,0,7);g.fill();g.fillStyle='#8c8678';g.beginPath();g.ellipse(942,424,30,43,0,0,7);g.fill();g.fillStyle='#4c4845';g.beginPath();g.ellipse(942,432,15,32,0,0,7);g.fill();
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}

// --- figuras: miran hacia +x
const cuerpo=(o,k=NE)=>{torno(o,[[.30,.03],[.27,.35],[.215,.95],[.20,1.04],[.215,1.12],[.235,1.34],[.17,1.47],[.07,1.52]],k,9);torno(o,[[.212,1.0],[.222,1.03],[.212,1.07]],NC,9);cj(o,.07,.04,.09,.24,.08,.09,NC);cj(o,.07,.04,-.09,.24,.08,.09,NC)};
const testa=(o,pano=true)=>{mete(o,new T.SphereGeometry(.105,9,7),PI,MA(.015,1.64,0,0,0,0,1,1.22,.92));if(pano){mete(o,new T.SphereGeometry(.13,9,6,0,6.3,0,1.75),NC,MA(-.022,1.66,0,0,0,.72,1.03,1.14,1));torno(o,[[.21,1.36],[.15,1.5],[.118,1.62]],NC,8,MA(-.055,0,0))}else mete(o,new T.SphereGeometry(.118,8,5,0,6.3,0,1.6),lin(.17,.12,.09),MA(-.014,1.665,0,0,0,.62,1,1.1,.95))};
const brazo=(o,z,A,B,k=NE,puno=true)=>{palo(o,[0,1.38,z*.2],[A[0],A[1],A[2]],.062,k);palo(o,A,B,.052,k);if(puno){const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],l=Math.hypot(...d);palo(o,B,B.map((v,i)=>v+d[i]/l*.05),.05,BL);mete(o,new T.SphereGeometry(.05,6,5),PI,MA(...B.map((v,i)=>v+d[i]/l*.09)))}};
const FI={
 vela(){const o=lote();cuerpo(o);testa(o);brazo(o,1,[.12,1.12,.23],[.33,1.12,.12]);brazo(o,-1,[.02,1.1,-.25],[.1,.88,-.22]);palo(o,[.4,1.0,.1],[.4,1.52,.1],.018,BL);return geo(o)},
 insignia(){const o=lote();cuerpo(o);testa(o);brazo(o,1,[.12,1.14,.22],[.27,1.2,.05]);brazo(o,-1,[.12,1.05,-.22],[.27,.95,-.03]);palo(o,[.34,.25,0],[.34,2.25,0],.018,PL);torno(o,[[.02,2.2],[.07,2.27],[.09,2.32],[.02,2.34]],PL,8,MA(.34,0,0));torno(o,[[.09,2.6],[.05,2.68],[.02,2.78],[0,2.82]],PL,8,MA(.34,0,0));for(let i=0;i<4;i++)cj(o,.34+Math.cos(i*1.571)*.075,2.46,Math.sin(i*1.571)*.075,.014,.3,.014,PL);return geo(o)},
 estandarte(){const o=lote();cuerpo(o);testa(o);brazo(o,1,[.12,1.14,.22],[.27,1.22,.05]);brazo(o,-1,[.12,1.05,-.22],[.27,.95,-.03]);palo(o,[.34,.2,0],[.34,3.1,0],.02,OR);palo(o,[.34,2.86,-.52],[.34,2.86,.52],.017,OR);cj(o,.34,3.2,0,.02,.2,.02,OR);cj(o,.34,3.22,0,.02,.02,.12,OR);return geo(o)},
 toca(){const o=lote();cuerpo(o);testa(o);brazo(o,1,[.1,1.18,.25],[.28,1.36,.1]);brazo(o,-1,[.1,1.18,-.25],[.28,1.36,.02]);palo(o,[.3,1.46,-.1],[.34,1.5,.42],.014,PL);return geo(o)},
 caja(){const o=lote();cuerpo(o);testa(o);brazo(o,1,[.1,1.1,.26],[.32,1.04,.16]);brazo(o,-1,[.1,1.1,-.26],[.32,1.04,-.16]);mete(o,new T.CylinderGeometry(.18,.18,.17,12),PL,MA(.4,.88,.02,0,0,.14));mete(o,new T.CylinderGeometry(.176,.176,.18,12),BL,MA(.4,.882,.02,0,0,.14));for(const s of[-1,1])palo(o,[.36,1.06,.16*s],[.5,1.0,.03*s],.009,OR,4);return geo(o)},
 bombo(){const o=lote();cuerpo(o);testa(o);brazo(o,1,[.12,1.12,.32],[.34,1.1,.44]);brazo(o,-1,[.12,1.12,-.32],[.34,1.1,-.44]);mete(o,new T.CylinderGeometry(.36,.36,.36,16),TE,MA(.52,1.0,0,Math.PI/2));mete(o,new T.CylinderGeometry(.33,.33,.385,16),BL,MA(.52,1.0,0,Math.PI/2));for(const s of[-1,1])mete(o,new T.CylinderGeometry(.375,.375,.03,16),OR,MA(.52,1.0,s*.17,Math.PI/2));return geo(o)},
 andero(){const o=lote();cuerpo(o);testa(o);cj(o,.17,1.36,0,.02,.16,.05,BL);cj(o,.185,1.3,0,.02,.2,.03,NC);return geo(o)},
 // brazos del andero: al hombro, a palmas y a manos
 b0(){const o=lote();brazo(o,1,[.24,1.26,.22],[.32,1.42,.05]);brazo(o,-1,[.05,1.1,-.26],[.1,.88,-.25]);return geo(o)},
 b1(){const o=lote();brazo(o,1,[.1,1.62,.26],[.1,1.86,.14]);brazo(o,-1,[.1,1.62,-.26],[.1,1.86,-.14]);return geo(o)},
 b2(){const o=lote();brazo(o,1,[.06,1.1,.24],[.12,.9,.13]);brazo(o,-1,[.06,1.1,-.24],[.12,.9,-.13]);return geo(o)},
 // vecinos: el abrigo toma el color de cada uno
 gente(){const o=lote(),A=[1,1,1];for(const s of[-1,1]){palo(o,[0,.05,.09*s],[0,.82,.08*s],.085,lin(.33,.35,.42));cj(o,.05,.04,.09*s,.27,.09,.1,NC)}torno(o,[[.2,.74],[.215,1.05],[.235,1.36],[.16,1.47],[.07,1.52]],A,8);testa(o,false);brazo(o,1,[.05,1.12,.25],[.2,1.04,.12],A,false);brazo(o,-1,[.05,1.12,-.25],[.2,1.04,-.1],A,false);return geo(o)}};

// --- el paso. Origen en las andas, a la altura del hombro
const alP=1.46;
function andas(santo,movil){const g=new T.Group(),o=lote(),p=[],luz=[],flor=[];
 // andas de terciopelo, mesa y respiraderos de plata
 for(const z of[-.72,0,.72]){cj(o,0,0,z,6.3,.11,.11,TE);for(const s of[-1,1])cj(o,3.17*s,0,z,.05,.125,.125,OR)}for(const x of[-1.3,1.3])cj(o,x,.03,0,.1,.1,1.9,TE);
 cj(o,0,.12,0,3.15,.1,2.05,PO);cj(o,0,.31,0,3.0,.3,1.9,PO);cj(o,0,.49,0,3.2,.07,2.1,PL);cj(o,0,.54,0,3.0,.03,1.9,TE);
 for(const s of[-1,1]){for(let i=0;i<22;i++){const x=-1.47+i*.14;mete(o,new T.SphereGeometry(.062,6,4),i%2?PL:PO,MA(x,.31+.05*(i%2),s*.96,0,0,0,1,1.7,.5));cj(o,x,.56,s*1.02,.05,.09,.03,PL)}for(let i=0;i<14;i++){const z=-.91+i*.14;mete(o,new T.SphereGeometry(.062,6,4),i%2?PL:PO,MA(s*1.51,.31+.05*(i%2),z,0,0,0,.5,1.7,1));cj(o,s*1.57,.56,z,.03,.09,.05,PL)}}
 // varales, cornisa y techo del palio
 for(const s of[-1,1])for(const x of[-1.42,0,1.42]){torno(o,[[.12,.5],[.1,.62],[.05,.72],[.075,.82],[.035,.92]],PL,8,MA(x,0,s*.92));palo(o,[x,.9,s*.92],[x,3.0,s*.92],.028,OR,8);for(const y of[1.3,1.8,2.3])torno(o,[[.028,y-.04],[.05,y],[.028,y+.04]],PL,8,MA(x,0,s*.92));torno(o,[[.03,3.12],[.05,3.18],[.02,3.24],[.035,3.29],[0,3.38]],OR,6,MA(x*1.06,0,s*.98))}
 for(const s of[-1,1]){cj(o,0,3.05,s*.99,3.2,.12,.05,PL);cj(o,s*1.56,3.05,0,.05,.12,2.0,PL);for(let i=0;i<24;i++)cj(o,-1.5+i*.13,3.13,s*.99,.05,.06,.03,OR);for(let i=0;i<15;i++)cj(o,s*1.56,3.13,-.91+i*.13,.03,.06,.05,OR)}
 cj(o,0,3.03,0,3.1,.03,1.95,lin(.50,.08,.24));
 // imagen: rostro liso, encaje blanco, manos juntas, corazón con siete espadas, corona y resplandor
 const X=.12;torno(o,[[.42,.54],[.38,.64],[.44,.72],[.36,.76]],PL,12,MA(X,0,0));mete(o,new T.SphereGeometry(.10,12,9),lin(.80,.66,.57),MA(X+.03,2.2,0,0,0,0,.95,1.25,.86));
 mete(o,new T.TorusGeometry(.125,.035,6,14),BL,MA(X+.02,2.2,0,0,Math.PI/2,0,1,1.22,1));mete(o,new T.SphereGeometry(.14,10,7),BL,MA(X-.04,2.21,0,0,0,0,.9,1.2,.98));torno(o,[[.27,1.7],[.24,1.86],[.17,2.02],[.12,2.1]],BL,12,MA(X-.01,0,0));
 for(const s of[-1,1]){palo(o,[X+.05,1.88,s*.2],[X+.26,1.62,s*.16],.07,BL);palo(o,[X+.26,1.62,s*.16],[X+.36,1.66,s*.03],.05,BL);mete(o,new T.SphereGeometry(.045,6,5),lin(.80,.66,.57),MA(X+.38,1.68,s*.025))}
 mete(o,new T.SphereGeometry(.055,8,6),lin(.62,.05,.07),MA(X+.265,1.83,0));for(let i=0;i<7;i++){const a=.5+i*.36;palo(o,[X+.27,1.83,0],[X+.29,1.83+Math.sin(a)*.17,Math.cos(a)*.17],.007,PL,4);cj(o,X+.285,1.83+Math.sin(a)*.14,Math.cos(a)*.14,.012,.012,.05,OR)}
 torno(o,[[.12,2.33],[.15,2.4],[.16,2.47],[.1,2.55],[.02,2.6]],OR,10,MA(X-.03,0,0));mete(o,new T.TorusGeometry(.27,.022,5,26),OR,MA(X-.1,2.36,0,0,Math.PI/2,0));for(let i=0;i<30;i++){const a=i/30*Math.PI*2;if(Math.sin(a)<-.55)continue;const l=i%2?.40:.35;palo(o,[X-.1,2.36+Math.sin(a)*.27,Math.cos(a)*.27],[X-.1,2.36+Math.sin(a)*l,Math.cos(a)*l],.011,OR,4)}
 // telas bordadas
 const q={p:[],n:[],u:[],i:[]},malla=(m,n,f,uv)=>{const b=q.p.length/3;for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){q.p.push(...f(i/m,j/n));q.u.push(...uv(i/m,j/n))}for(let i=0;i<m;i++)for(let j=0;j<n;j++){const a=b+i*(n+1)+j;q.i.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}},W=(x,y)=>[x/1024,1-y/1024];
 for(const s of[-1,1]){malla(12,3,(u,v)=>[-1.55*s+3.1*s*u,3.02-.62*v,s*(.985+.02*Math.sin(u*25)*v)],(u,v)=>W(u*1024,v*224));malla(8,3,(u,v)=>[s*(1.55+.02*Math.sin(u*17)*v),3.02-.62*v,(.985-1.97*u)*s],(u,v)=>W(u*640,v*224))}
 // manto que cae hacia atrás hasta la zaga del paso
 const man=(u,v)=>{const a=mez(.72,Math.PI*2-.72,u),k=v**.82,at=Math.max(0,-Math.cos(a)),r=mez(.17,.62,k),y=mez(2.36,.58,v)+.0*u;return[X-.03+Math.cos(a)*r-at**1.4*mez(0,1.02,v**1.25)+(v<.12?.02:0),y,Math.sin(a)*mez(.155,.66,k)*(1+.18*at*v)+.018*Math.sin(u*46)*v]};malla(30,10,man,(u,v)=>W(4+u*632,mez(262,1022,v)));
 malla(8,8,(u,v)=>{const a=mez(-.92,.92,u),k=v**.85;return[X+.0+Math.cos(a)*mez(.2,.57,k),mez(1.86,.57,v),Math.sin(a)*mez(.2,.6,k)]},(u,v)=>W(mez(664,836,u),mez(300,1020,v)));
 const gt=new T.BufferGeometry();gt.setAttribute('position',new T.Float32BufferAttribute(q.p,3));gt.setAttribute('uv',new T.Float32BufferAttribute(q.u,2));gt.setIndex(q.i);gt.computeVertexNormals();
 const map=bordados(),mt=new T.MeshLambertMaterial({map,alphaTest:.5,side:T.DoubleSide});g.add(new T.Mesh(gt,mt));
 // candelería: fila delantera, dos alas en uve y brazos hacia la zaga
 const vela=(x,y,z,b)=>{luz.push([x,y,z]);palo(o,[x,b,z],[x,y-.09,z],.012,PL,5);torno(o,[[.012,-.1],[.045,-.075],[.02,-.06]],PL,6,MA(x,y,z))};
 if(santo){for(let i=0;i<14;i++)vela(1.36,.98+.03*Math.abs(i-6.5)/6.5,-.86+i*1.72/13,.55);for(const s of[-1,1]){for(let i=0;i<8;i++){const k=i/7;vela(mez(1.12,.42,k),mez(1.16,1.98,k),s*mez(.1,.66,k),mez(.98,1.72,k))}for(let i=0;i<5;i++){const k=i/4;vela(mez(1.18,.7,k),mez(1.1,1.5,k),s*mez(.52,.86,k),.6)}palo(o,[1.12,1.02,s*.1],[.42,1.8,s*.66],.02,PL);palo(o,[1.12,.9,s*.1],[.42,1.62,s*.66],.012,PL);for(let i=0;i<9;i++){const k=i/8;palo(o,[mez(1.12,.42,k),mez(.9,1.62,k),s*mez(.1,.66,k)],[mez(1.12,.42,Math.min(1,k+.1)),mez(1.02,1.8,Math.min(1,k+.1)),s*mez(.1,.66,Math.min(1,k+.1))],.009,PL,4)}
   for(let i=0;i<7;i++){const k=i/6;vela(mez(.2,-1.5,k),mez(1.92,1.5,k),s*mez(.98,1.14,k),mez(1.78,1.36,k))}palo(o,[.2,1.8,s*.98],[-1.5,1.38,s*1.14],.02,PL);palo(o,[.2,1.62,s*.98],[-1.5,1.24,s*1.14],.012,PL);for(let i=0;i<12;i++){const k=i/11;palo(o,[mez(.2,-1.5,k),mez(1.62,1.24,k),s*mez(.98,1.14,k)],[mez(.2,-1.5,Math.min(1,k+.08)),mez(1.8,1.38,Math.min(1,k+.08)),s*mez(.98,1.14,Math.min(1,k+.08))],.009,PL,4)}torno(o,[[.09,.55],[.05,.7],[.03,1.0],[.06,1.1],[.025,1.4]],PL,8,MA(-.7,0,s*1.04))}
  for(let i=0;i<70;i++)flor.push([1.42+.1*azar(i),.6+.14*azar(i+.3),-.85+1.7*azar(i+.6),.05+.02*azar(i+.8)])}
 else{const ramo=(x,y,z,r,n)=>{for(let i=0;i<n;i++){const a=i*2.4,h=1-2*(i+.5)/n,k=Math.sqrt(1-h*h);flor.push([x+Math.cos(a)*k*r*.85,y+h*r*1.15,z+Math.sin(a)*k*r,.062+.02*azar(i)])}};for(const s of[-1,1]){ramo(1.1,1.12,s*.66,.42,movil?80:130);ramo(-1.15,1.0,s*.68,.3,movil?40:70);palo(o,[1.1,.55,s*.66],[1.1,.9,s*.66],.05,PL)}for(let i=0;i<110;i++)flor.push([1.12+.36*azar(i),.62+.3*azar(i+.3)*(1-Math.abs(azar(i+.6)-.5)),-.55+1.1*azar(i+.6),.055+.02*azar(i+.8)])}
 g.add(new T.Mesh(geo(o),new T.MeshLambertMaterial({vertexColors:true})));
 {const m=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial(),flor.length),M=new T.Matrix4(),c=new T.Color();flor.forEach(([x,y,z,r],i)=>{m.setMatrixAt(i,M.compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(i,i*2,0)),new T.Vector3(r,r,r)));const k=.86+.14*azar(i*1.7);m.setColorAt(i,c.setRGB(...lin(.95*k,.94*k,.88*k)))});g.add(m)}
 if(luz.length){const v=new T.LatheGeometry([[.022,-.05],[.046,-.01],[.05,.05],[.034,.11],[.046,.17]].map(a=>new T.Vector2(...a)),7),m=new T.InstancedMesh(v,new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:{no:U.noche},vertexShader:`varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`uniform float no;varying float y;void main(){float k=smoothstep(.2,.0,abs(y-.05));gl_FragColor=mix(vec4(.72,.76,.78,.42),vec4(vec3(1.,.90,.70)*(.5+.6*k),.38+.42*k),no);
  #include <colorspace_fragment>
  }`}),luz.length),M=new T.Matrix4();luz.forEach((p,i)=>m.setMatrixAt(i,M.makeTranslation(...p)));m.renderOrder=4;g.add(m)}
 return{g,luz}}

export function monta({escena,alto,dentro,movil},santo,bombillas){const {HO,TOT,ANTES,VUELTA,donde,delante,detras}=horario(!santo);let reloj=ANTES-7;const g=new T.Group(),mL=new T.MeshLambertMaterial({vertexColors:true}),P=andas(santo,movil),V=new T.Vector3(),Q=new T.Quaternion(),Y=new T.Vector3(0,1,0),M=new T.Matrix4(),UNO=new T.Vector3(1,1,1),CERO=new T.Vector3(0,0,0),co=new T.Color();
 const suelo=(x,y)=>alto(x,-y);
 g.add(P.g);
 // sombra blanda bajo el paso
 const som=new T.Mesh(new T.PlaneGeometry(5.6,3.1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.34,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));g.add(som);
 const fila=(k,n)=>{const m=new T.InstancedMesh(FI[k](),mL,n);m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);g.add(m);return m};
 // cortejo: [adelanto respecto al paso, de lado]
 const VE=[];for(let i=0;i<(movil?11:14);i++)for(const s of[-1,1])VE.push([CABEZA-4-i*(movil?2.4:1.95),s*(1.28+.1*azar(i+s)),azar(i*2+s)]);
 const IN=[[CABEZA+.2,1.15,.2],[CABEZA+.2,-1.15,.5],[8.4,1.0,.1],[8.4,-1.0,.7],[8.7,0,.4]],ES=[[CABEZA,0,.3]];
 const CA=[[-9.2,-.75,.1],[-9.2,.75,.6]],BO=[[-10.6,0,.4]],TO=[];for(let j=0;j<(movil?2:4);j++)for(let i=0;i<4;i++)TO.push([-12-j*1.15,-1.2+i*.8,azar(j*4+i)]);
 const G1=[[fila('vela',VE.length),VE],[fila('insignia',IN.length),IN],[fila('estandarte',1),ES]],G2=santo?[[fila('caja',2),CA],[fila('bombo',1),BO],[fila('toca',TO.length),TO]]:[];
 // tela del estandarte, con la misma imagen bordada
 const te=new T.PlaneGeometry(.92,1.5,1,1).rotateY(Math.PI/2);te.translate(.36,2.08,0);{const u=te.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(860+164*u.getX(i))/1024,1-(600-344*u.getY(i))/1024)}const tela=new T.Mesh(te,P.g.children[0].material);tela.matrixAutoUpdate=false;g.add(tela);
 // anderos: de tres en tres bajo cada andas, delante y detrás, y los de dentro
 const AN=[];for(const s of[-1,1])for(const x of[1.78,2.34,2.9])for(const z of[-.72,0,.72])AN.push([s*x,z+(Math.round(x*10)%2?.24:-.24)*(z<0?-1:1)*(z?1:s),azar(AN.length)]);for(const x of[-1,0,1])for(const z of[-.72,.72])AN.push([x,z+.24*Math.sign(z),azar(AN.length)]);
 const aC=fila('andero',AN.length),aB=['b0','b1','b2'].map(k=>fila(k,AN.length));
 // llamas de las velas: las del paso van con él; las del cortejo, con cada figura
 const mP=bombillas(),sube=()=>{mP.uniforms.alto.value=Math.min(1100,innerHeight*Math.min(devicePixelRatio,2))*.62};sube();addEventListener('resize',sube);
 const pun=L=>{const q=new T.BufferGeometry(),n=L.length;q.setAttribute('position',new T.Float32BufferAttribute(L.flat(),3));q.setAttribute('aC',new T.Float32BufferAttribute(L.flatMap(()=>[1,.78,.42]),3));q.setAttribute('aT',new T.Float32BufferAttribute(L.flatMap((_,i)=>[.17,.35,azar(i)*2]),3));const m=new T.Points(q,mP);m.frustumCulled=false;m.renderOrder=5;return m};
 if(P.luz.length)P.g.add(pun(P.luz.map(([x,y,z])=>[x,y+.05,z])));const ll=pun([...VE,...IN].map(()=>[0,-99,0]));g.add(ll);
 // luz de la candelería sobre la calle y las casas
 const foco=new T.PointLight(0xffc27a,0,24,1.5);foco.position.set(1.9,2.1,0);P.g.add(foco);
 // vecinos quietos a los lados: en la salida y donde se corre o se para
 {const L=[],N=movil?46:92,col=[[.16,.17,.22],[.10,.10,.12],[.30,.24,.20],[.23,.27,.36],[.42,.36,.30],[.36,.12,.13],[.55,.53,.50],[.17,.24,.20]];// deja despejada la vista de la puerta desde donde se llega
  const tapa=(x,y)=>{const u=(x-LLEGADA[0])*LLEGADA[2]+(y-LLEGADA[1])*LLEGADA[3];return u>-2.6&&u<11&&Math.abs((x-LLEGADA[0])*LLEGADA[3]-(y-LLEGADA[1])*LLEGADA[2])<2.2};const libre=(x,y,r)=>{for(let i=0;i<cam.F.length;i+=5)if(Math.hypot(cam.F[i][0]-x,cam.F[i][1]-y)<r)return false;return true};
  for(let i=0;L.length<N&&i<1600;i++){const [q0,q1]=santo?[PARA[i%9]-14,PARA[i%9]+14]:CORRE[i%CORRE.length],s=i%2?2+azar(i)*48:mez(q0,q1,azar(i)),v=(azar(i+.4)<.5?-1:1)*(2.05+3.6*azar(i+.7)**1.5),[x,y]=sitio(s,v);if(!libre(x,y,1.95)||dentro(x,y,.45)||enPlaza(x,y)||L.some(p=>Math.hypot(p[0]-x,p[1]-y)<.52)||tapa(x,y))continue;const [a,b]=sitio(s);L.push([x,y,Math.atan2(b-y,a-x)+(azar(i+.9)-.5)*.8,azar(i+.2)])}
  const m=new T.InstancedMesh(FI.gente(),mL,L.length);L.forEach(([x,y,a,k],i)=>{const e=.92+.13*k;m.setMatrixAt(i,M.compose(V.set(x,suelo(x,y),-y),Q.setFromAxisAngle(Y,a),new T.Vector3(e,e,e)));m.setColorAt(i,co.setRGB(...lin(...col[Math.floor(k*97)%col.length])))});m.computeBoundingSphere();g.add(m)}
 // hueco oscuro de la puerta abierta
 {const A=[116.9,216.7],e=[-.883,.470],u=17,x=A[0]+e[0]*u+.47*.17,y=A[1]+e[1]*u+.883*.17,b=suelo(x+.3,y+.55),s=new T.Shape();s.moveTo(-1.42,-.3);s.lineTo(1.42,-.3);s.lineTo(1.42,3.3);s.absarc(0,3.3,1.42,0,Math.PI);s.closePath();const m=new T.Mesh(new T.ShapeGeometry(s,16),new T.MeshBasicMaterial({color:0x0b0806,side:T.DoubleSide}));m.position.set(x,b,-y);m.rotation.y=Math.atan2(.470,-.883);g.add(m)}
 const pp=ll.geometry.attributes.position,dentroS=s=>s<1.6||s>LAR-1.6;
 const una=(m,i,s,v,f,t,mar,lla)=>{const no=dentroS(s),[x,y,a]=sitio(s,v),z=suelo(x,y)+Math.abs(Math.sin((t*mar+f)*Math.PI))*.03;m.setMatrixAt(i,no?M.makeScale(0,0,0):M.compose(V.set(x,z,-y),Q.setFromAxisAngle(Y,a+.05*Math.sin(t*mar*3.14+f*6)),UNO));if(lla!==undefined){const c=Math.cos(a),n=Math.sin(a),[u,h,w]=m===G1[0][0]?[.4,1.56,.1]:[.34,2.46,0];pp.setXYZ(lla,x+c*u+n*w,no?-99:z+h,-(y+n*u-c*w))}return M};
 const yo={a:g,x:0,y:0,que:'anda',suena:0};
 yo.anda=(dt,t)=>{reloj=(reloj+dt)%VUELTA;const q=reloj-ANTES,[s,que,he,fa]=donde(q),no=dentroS(s)&&(s<=.05||s>=LAR-.05),[x,y]=sitio(s),D=sitio(s+1.3),A=sitio(s-1.3),a=Math.atan2(D[1]-A[1],D[0]-A[0]);
  const corre=que==='corre',puerta=1-suave((Math.min(s,LAR-s)-3.6)/2.4),palmas=que==='espera'?suave((he-3)/1.4)*suave((fa-.9)/1.2):0;
  // altura a la que lo llevan, balanceo del paso y botes de la carrera
  const h=mez(alP+.5*palmas,.86,puerta),mv=corre?3.1:que==='anda'?1.05:0,bal=corre?.032:que==='anda'?.013:.002;
  P.g.visible=som.visible=aC.visible=!no;const zD=suelo(D[0],D[1]),zA=suelo(A[0],A[1]),z=Math.max((zD+zA)/2,suelo(x,y)-.05);
  P.g.position.set(x,z+h+(mv?Math.abs(Math.sin(t*mv*3.14))*(corre?.05:.014):0),-y);P.g.rotation.set(Math.sin(t*mv*3.14)*bal,a,Math.atan2(zD-zA,2.6)*.6,'YXZ');som.position.set(x,z+.05,-y);som.rotation.set(0,a,Math.atan2(zD-zA,2.6),'YXZ');
  const k=puerta>.5?2:palmas>.45?1:0;aB.forEach((m,i)=>m.visible=!no&&i===k);const ca=Math.cos(a),sa=Math.sin(a);
  AN.forEach(([u,v,f],i)=>{const X=x+ca*u+sa*v,Y0=y+sa*u-ca*v,fuera=!dentro(X,Y0,.05),b=mv?Math.abs(Math.sin((t*mv+f*.25)*3.14))*(corre?.07:.025):0;M.compose(V.set(X,suelo(X,Y0)+b+(k===0?-.03*f:0),-Y0),Q.setFromAxisAngle(Y,a+(corre?.1:.04)*Math.sin(t*mv*3.14+f*3)),fuera?UNO:CERO);aC.setMatrixAt(i,M);aB[k].setMatrixAt(i,M)});aC.instanceMatrix.needsUpdate=aB[k].instanceMatrix.needsUpdate=true;
  // cortejo y banda
  const c=delante(q),d=detras(q);let l=0;for(const [m,L]of G1){L.forEach(([u,v,f],i)=>{const r=una(m,i,c+u,v,f,t,1.05,m===G1[2][0]?undefined:l++);if(m===G1[2][0]){tela.matrix.copy(r);tela.matrixWorldNeedsUpdate=true}});m.instanceMatrix.needsUpdate=true}pp.needsUpdate=true;
  for(const [m,L]of G2){L.forEach(([u,v,f],i)=>una(m,i,d+u,v,f,t,1.05));m.instanceMatrix.needsUpdate=true}
  foco.intensity=no||!U.noche.value?0:(santo?13:6)*(1+.05*Math.sin(t*7.3)*Math.sin(t*4.1));
  yo.x=x;yo.y=y;yo.ang=a;yo.que=que;yo.fuera=!no;const w=sitio(Math.max(0,Math.min(LAR,s-9.5)));yo.suena=santo&&q>8&&q<TOT+8?1:0;yo.bx=w[0];yo.by=w[1]};
 yo.anda(0,0);yo.salta=v=>{reloj=((ANTES+v)%VUELTA+VUELTA)%VUELTA};yo.tiempos={HO,ANTES,VUELTA,LAR};
 return{g,muros:[],yo}}
