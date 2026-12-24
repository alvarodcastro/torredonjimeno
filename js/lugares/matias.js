// Polideportivo Matías Prats, en la calle Fuente de Mármol: frontón, pista de fútbol sala, cancha de baloncesto y dos naves.
// Planta según el Catastro y la ortofoto del IGN; alturas aproximadas. Metros desde el Ayuntamiento.
import * as T from 'three';
import {lin,azar} from '../base/piezas.js';
import {taller,marco,COL} from '../base/taller.js';
export const NOMBRE='Polideportivo Matías Prats';
// u crece hacia levante y v hacia el sur, desde la esquina noroeste de la pista
const F=marco([1021,-149.3],[.9944,-.106]),{P,Q}=F,Z=29.3,U0=-13.2,U1=21.6,V0=-2.3,V1=68.6,PU=[34.4,36.6];
export const caja=[990,1062,-226,-142];
export const enZona=(x,y)=>x>990&&x<1062&&y>-226&&y<-142;
export const altura=(x,y,h,obra)=>{const [u,v]=Q(x,y);if(obra)return u>U0+1.3&&u<30&&v>V0&&v<V1+1.6?Z:null;if(u<U0||u>U1||v<V0||v>V1)return null;if(v>PU[0]&&v<PU[1]&&u<U0+3.4){const p=P(U0-.4,35.5),g=h(p[0],-p[1]);return g+(Z-g)*(u-U0)/3.4}return Z};
export const enPlaza=(x,y)=>{if(!enZona(x,y))return false;const [u,v]=Q(x,y);return u>U0-6&&u<35&&v>V0&&v<72};
export const sinArbol=(x,y)=>{if(!enZona(x,y))return false;const [u,v]=Q(x,y);return u>U0-2&&u<36&&v>V0-2&&v<72};
export const esEdificio=b=>Math.hypot(b.R[0][0][0]-1042.8,b.R[0][0][1]+149)<.2;
export function levanta(x){const t=taller(x),{VR,c0,cara,barra,recorre,lienzo,moteado,porteria,cerca,trozo,muroSeg,movil}=t,an=Math.atan2(F.e[1],F.e[0]),BL=COL.BL,CA=lin(.90,.89,.85),VD=lin(.42,.54,.37);
 const b=(u,v,y0,y1,a,d,c)=>c0(...P(u,v),y0,y1,a,d,c,an,Z);
 lienzo(marco(P(U0,V0),F.e),U1-U0,V1-V0,movil?11:20,g=>{g.translate(-U0,-V0);
  g.fillStyle='#c9bea9';g.fillRect(U0,V0,60,80);moteado(g,U0,V0,U1-U0,V1-V0,1300,['rgba(255,250,235,.10)','rgba(110,100,85,.08)'],.1,1.1);g.strokeStyle='rgba(95,85,72,.28)';g.lineWidth=.035;for(let v=0;v<70;v+=5){g.beginPath();g.moveTo(U0,v);g.lineTo(v<40?-1:U1,v);g.stroke()}for(let u=-12;u<20;u+=5){g.beginPath();g.moveTo(u,u<-1?0:41);g.lineTo(u,70);g.stroke()}
  // frontón: franja rojiza al pie del frontis y líneas de la cancha
  g.fillStyle='#a5553f';g.fillRect(-12.9,-1.4,11.4,3.4);g.strokeStyle='rgba(240,238,228,.85)';g.lineWidth=.07;g.beginPath();g.moveTo(-1.7,-1.4);g.lineTo(-1.7,33);g.moveTo(-12.9,33);g.lineTo(-1.7,33);for(const v of[10.5,18])g.moveTo(-12.9,v),g.lineTo(-1.7,v);g.stroke();
  // fútbol sala: 40 por 20
  g.fillStyle='#985a55';g.fillRect(-.6,-1.2,21.2,42.2);moteado(g,-.5,-1,20.8,41.6,500,['rgba(255,220,210,.05)','rgba(50,10,10,.06)'],.2,1.3,5);const D=s=>{const v=s?40:0,k=s?-1:1;g.beginPath();g.moveTo(2.5,v);if(s){g.arc(8.5,40,6,Math.PI,Math.PI*1.5);g.arc(11.5,40,6,Math.PI*1.5,0)}else{g.arc(8.5,0,6,Math.PI,Math.PI/2,true);g.arc(11.5,0,6,Math.PI/2,0,true)}g.closePath()};
  g.fillStyle='#6f8f63';g.fillRect(-.6,-1.2,21.2,1.2);g.fillRect(-.6,40,21.2,1);for(const s of[0,1]){D(s);g.fill()}g.beginPath();g.arc(10,20,3,0,7);g.fill();
  g.strokeStyle='#ece4da';g.lineWidth=.08;g.strokeRect(0,0,20,40);for(const s of[0,1]){D(s);g.stroke()}g.beginPath();g.arc(10,20,3,0,7);g.moveTo(0,20);g.lineTo(20,20);g.stroke();g.fillStyle='#ece4da';for(const v of[6,10,20,30,34]){g.beginPath();g.arc(10,v,.09,0,7);g.fill()}
  // baloncesto, a lo ancho
  g.save();g.translate(2.6,53.6);g.fillStyle='#4a6da6';g.fillRect(-14,-2.45,5.8,4.9);g.fillRect(8.2,-2.45,5.8,4.9);g.beginPath();g.arc(0,0,1.8,0,7);g.fill();g.strokeStyle='#eeeae0';g.lineWidth=.06;g.strokeRect(-14,-7.5,28,15);g.beginPath();g.moveTo(0,-7.5);g.lineTo(0,7.5);g.moveTo(1.8,0);g.arc(0,0,1.8,0,7);g.stroke();for(const s of[-1,1]){g.beginPath();g.arc(s*8.2,0,1.8,0,7);g.stroke();g.strokeRect(s<0?-14:8.2,-2.45,5.8,4.9);const a=Math.asin(6.6/6.75);g.beginPath();g.moveTo(s*14,-6.6);g.arc(s*12.43,0,6.75,s<0?-a:Math.PI+a,s<0?a:Math.PI-a,s>0);g.lineTo(s*14,6.6);g.stroke()}g.restore()},.03);
 for(const v of[0,40])porteria(...P(10,v),[F.f[0]*(v?1:-1),F.f[1]*(v?1:-1)],Z);
 for(const s of[-1,1]){const u=2.6+s*14.9,w=(d,y0,y1,a,k,c)=>b(u-s*d,53.6,y0,y1,a,k,c);w(0,-.1,3.3,.09,.09,COL.AZ);w(.7,3.05,3.17,.75,.05,COL.AZ);w(1.45,2.9,3.95,.025,.9,BL);w(1.42,3.05,3.5,.03,.3,COL.RJ);for(let i=0;i<8;i++){const a=i*.7854,p=P(u-s*1.95+Math.cos(a)*.23,53.6+Math.sin(a)*.23),q=P(u-s*1.95+Math.cos(a+.7854)*.23,53.6+Math.sin(a+.7854)*.23);barra([...p,Z+3.05],[...q,Z+3.05],.015,COL.NA)}muroSeg(P(u-.1,53.6),P(u+.1,53.6))}
 // frontón: frontis verde con la chapa blanca y la pared izquierda, escalonada
 b(-7.2,V0+.45,-1,9,6.1,.25,CA);b(-7.2,V0+.72,.62,8.7,5.75,.02,VD);b(-7.2,V0+.73,0,.6,5.75,.02,lin(.60,.27,.20));b(-7.2,V0+.75,.58,.68,5.75,.03,BL);b(-7.2,V0+.75,8.6,8.75,5.8,.04,BL);muroSeg(P(U0,V0+.7),P(-1.1,V0+.7));
 for(const [v0,v1,h]of[[V0+.2,12,9],[12,23,7.8],[23,33.6,6.6]]){b(U0+.05,(v0+v1)/2,-2.2,h,.2,(v1-v0)/2+.01,CA);b(U0+.27,(v0+v1)/2,.1,h-.35,.02,(v1-v0)/2,lin(.80,.82,.74));for(let v=v0+2.6;v<v1;v+=3.6)b(U0-.2,v,-2.2,h-.4,.1,.16,BL)}for(let i=1;i<9;i++)b(U0+.3,V0+.7+i*3.6,0,1,.02,.05,BL);muroSeg(P(U0+.3,V0),P(U0+.3,33.6));
 // cierre: tapia al norte con red encima, tapia baja a poniente y puerta al callejón
 const tapia=(u0,v0,u1,v1,h,c=CA)=>{const A=P(u0,v0),B=P(u1,v1);recorre([A,B],5,(X,Y,ex,ey,l)=>{c0(X,Y,-2,h,l+.01,.13,c,Math.atan2(ey,ex),Z);c0(X,Y,h,h+.09,l+.02,.18,BL,Math.atan2(ey,ex),Z)});muroSeg(A,B)};
 tapia(-1.1,V0+.2,U1+.2,V0+.2,3.6);tapia(U0,33.6,U0,PU[0],2.6);tapia(U0,PU[1],U0,V1+.6,2.6);cerca(P(-1.1,V0+.25),P(U1,V0+.25),Z+3.6,3,COL.ME);cerca(P(-.6,41.3),P(U1-1.4,41.3),Z,4.5,COL.VE,[9.3,11.3]);
 for(const v of PU)b(U0,v,-2,2.75,.2,.2,BL);for(const [v,s]of[[PU[0]+.1,1],[PU[1]-.1,-1]]){const g=Z-.4;for(let i=0;i<8;i++)c0(...P(U0+.25+i*.14,v),0,2,.012,.012,COL.VE,an,g);for(const z of[.1,1,1.95])c0(...P(U0+.75,v),z,z+.05,.55,.02,COL.VE,an,g)}
 // vestuario bajo de cubierta plana junto a la puerta
 {const u=-9.9,v=40.1,W=2.8,D=2.4;b(u,v,-1,2.6,W,D,CA);b(u,v,2.6,2.78,W+.2,D+.2,lin(.74,.71,.64));b(u+1.3,v-D,0,2.05,.45,.04,COL.VE);b(u-1.2,v-D,1.4,1.95,.5,.04,COL.NG);b(u+W,v+.6,0,2.05,.04,.45,COL.VE);b(u+W,v-1,1.4,1.95,.04,.5,COL.NG);const R=[[u-W,v-D],[u+W,v-D],[u+W,v+D],[u-W,v+D]].map(p=>P(...p));R.forEach((p,i)=>muroSeg(p,R[(i+1)%4]))}
 // focos
 for(const [u,v,s]of[[-1.2,8,1],[-1.2,32,1],[U1-1.1,8,-1],[U1-1.1,32,-1],[U0+.6,47,1],[U0+.6,61,1]]){VR.push([...P(u,v),Z-.1,9.2,an,.13,.13,COL.ME]);b(u,v,8.9,9,.1,.8,COL.ME);for(const k of[-.6,0,.6])b(u+s*.2,v+k,8.75,9.15,.1,.2,lin(.90,.90,.86));muroSeg(P(u-.08,v),P(u+.08,v))}
 for(const [u,v]of[[U1-1.2,45],[U1-1.2,49],[U1-1.2,58],[U1-1.2,62]])t.banco(...P(u,v),an+Math.PI/2);
 // naves de cubierta a dos aguas: esquinas NO, NE, SE, SO
 const nave=(R,h,c,rojo,pet)=>{const K=trozo(...R[0]),V=(p,y)=>[p[0],y,-p[1]],m=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],N=m(R[0],R[1]),S=m(R[3],R[2]),y0=Z-2,y1=Z+h,y2=y1+c,ce=m(N,S),L=Math.hypot(N[0]-S[0],N[1]-S[1]);
  for(const [p,q,cu]of[[R[0],R[1],N],[R[1],R[2]],[R[2],R[3],S],[R[3],R[0]]]){const o=[(p[0]+q[0])/2-ce[0],0,-((p[1]+q[1])/2-ce[1])];cara(K,cu?[V(p,y0),V(q,y0),V(q,y1),V(cu,y2),V(p,y1)]:[V(p,y0),V(q,y0),V(q,y1),V(p,y1)],CA,o);muroSeg(p,q)}
  const al=(p,k)=>[p[0]+(p[0]-ce[0])*k,p[1]+(p[1]-ce[1])*k*.004/k];for(const [p,q]of[[R[0],R[3]],[R[1],R[2]]]){const w=Math.hypot(p[0]-N[0],p[1]-N[1]),e=.35/w,ex=(a,b)=>[a[0]+(a[0]-b[0])*e,a[1]+(a[1]-b[1])*e],A=ex(p,N),B=ex(q,S),d=c*e;cara(K,[V(A,y1-d+.06),V(B,y1-d+.06),V(S,y2+.06),V(N,y2+.06)],rojo,[0,1,0],[[0,w,2],[L,w,2],[L,0,2],[0,0,2]]);cara(K,[V(A,y1-d-.02),V(B,y1-d-.02),V(S,y2-.02),V(N,y2-.02)],BL,[0,-1,0]);cara(K,[V(A,y1-d-.06),V(B,y1-d-.06),V(B,y1-d+.06),V(A,y1-d+.06)],BL,[A[0]-N[0],0,-(A[1]-N[1])])}
  for(const [p,q,cu]of pet){const l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=[(q[1]-p[1])/l*.2,-(q[0]-p[0])/l*.2],f=(a,s,y)=>V([a[0]+n[0]*s,a[1]+n[1]*s],y),up=.4;for(const s of[-1,1])cara(K,[f(p,s,y1-1),f(q,s,y1-1),f(q,s,y1+up),f(cu,s,y2+up),f(p,s,y1+up)],BL,[n[0]*s,0,-n[1]*s]);for(const [a,A,z,Y]of[[p,cu,y1,y2],[cu,q,y2,y1]])cara(K,[f(a,1,z+up),f(A,1,Y+up),f(A,-1,Y+up),f(a,-1,z+up)],BL,[0,1,0])}
  return{V,N,S,y1,y2}};
 const R1=[[1042.8,-149],[1056.1,-150.7],[1051.3,-187.6],[1037.7,-185.7]],R2=[[1037.6,-186],[1048.7,-187.5],[1044.7,-220.2],[1032.9,-218.6]];
 const n1=nave(R1,6.4,1.7,lin(.58,.36,.29),[[R1[0],R1[1],[1049.45,-149.85]],[R1[3],R1[2],[1044.5,-186.65]]]),n2=nave(R2,4.6,1.35,lin(.68,.47,.37),[]);
 // placas solares: tres paños por columna, dos columnas en cada agua
 {const K=trozo(1040,-195),PS=lin(.07,.10,.19),MA=lin(.55,.57,.60),{V,N,S,y1,y2}=n2,me=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];for(const [p,q]of[[R2[0],R2[3]],[R2[1],R2[2]]]){const X=(s,k,d)=>{const a=me(N,S,k),b=me(p,q,k),c=me(a,b,s);return V(c,y2+(y1-y2)*s+d)};for(let i=0;i<3;i++)for(let j=0;j<2;j++){const k0=.045+i*.185,k1=k0+.172,s0=.13+j*.39,s1=s0+.36;cara(K,[X(s0,k0,.15),X(s1,k0,.15),X(s1,k1,.15),X(s0,k1,.15)],PS,[0,1,0]);for(let z=0;z<=5;z++){const k=k0+(k1-k0)*z/5;cara(K,[X(s0,k-.0012,.165),X(s1,k-.0012,.165),X(s1,k+.0012,.165),X(s0,k+.0012,.165)],MA,[0,1,0])}for(const s of[s0,(s0+s1)/2,s1])cara(K,[X(s-.005,k0,.165),X(s+.005,k0,.165),X(s+.005,k1,.165),X(s-.005,k1,.165)],MA,[0,1,0])}}}
 // puertas y ventanas de las naves
 const enMuro=(p,q,u,y0,y1,a,c,o=.05)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),ex=(q[0]-p[0])/l,ey=(q[1]-p[1])/l;c0(p[0]+ex*u+ey*o*.4,p[1]+ey*u-ex*o*.4,y0,y1,a,o,c,Math.atan2(ey,ex),Z)},GR=lin(.42,.45,.46),VI=lin(.24,.31,.36);
 enMuro(R1[1],R1[0],6.7,.3,3.7,1.9,GR,.09);for(let y=.6;y<3.6;y+=.22)enMuro(R1[1],R1[0],6.7,y,y+.03,1.88,GR.map(v=>v*.7),.11);enMuro(R1[1],R1[0],6.7,3.7,3.85,2.1,BL,.12);for(const u of[2.4,11])enMuro(R1[1],R1[0],u,4.1,5,1.1,VI,.07);
 for(let i=0;i<7;i++){enMuro(R1[0],R1[3],3+i*5.2,4.5,5.5,1.7,VI);enMuro(R1[2],R1[1],3+i*5.2,4.5,5.5,1.7,VI)}enMuro(R1[0],R1[3],20,0,2.4,.95,COL.VE);for(let i=0;i<6;i++)if(i!==2)enMuro(R2[0],R2[3],3.4+i*5.2,1.5,2.5,.8,VI);enMuro(R2[0],R2[3],13.8,0,2.2,.9,COL.VE);
 t.remata()}
