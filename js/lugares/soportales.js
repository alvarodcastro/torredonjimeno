// Calle García Lorca: medianera con mural en la esquina, jardinera, soportales, bolardos y paso de cebra.
// Planta del Catastro y alturas según su foto; el mural es una versión propia y simplificada del que hay pintado.
// Metros desde el Ayuntamiento; en los soportales, s va a lo largo de la fachada y d hacia la calle.
import * as T from 'three';
import {lin,azar} from '../base/piezas.js';
const eje=(A,B)=>{const L=Math.hypot(B[0]-A[0],B[1]-A[1]),e=[(B[0]-A[0])/L,(B[1]-A[1])/L],n=[e[1],-e[0]];return{L,e,n,a:Math.atan2(e[1],e[0]),P:(s,d)=>[A[0]+e[0]*s+n[0]*d,A[1]+e[1]*s+n[1]*d]}};
const S=eje([401.5,33.1],[437.5,57]),M=eje([388.4,24.6],[401.45,33.25]),Z=eje([388.2,16.1],[445.2,53.4]),VU=2.16,NB=11,BA=S.L/NB,LG=8.13;
// el cuerpo volado del Catastro se levanta aquí, sobre pilares, para poder pasar por debajo
export const esVolado=b=>b.F===2&&Math.hypot(b.R[0][0][0]-402.8,b.R[0][0][1]-31.4)<.4;
const enTramo=(x,y)=>{const s=(x-401.5)*S.e[0]+(y-33.1)*S.e[1],d=(x-401.5)*S.n[0]+(y-33.1)*S.n[1];return s>-1&&s<S.L+.5&&d>-1&&d<8};
export const sinFarola=(x,y)=>enTramo(x,y)||Math.hypot(x-394,y-24)<7;
export const sinBalcon=(p,q)=>Math.hypot((p[0]+q[0])/2-391.75,(p[1]+q[1])/2-26.9)<.6;
export const BOLARDOS=[];for(let s=1.2;s<S.L-1;s+=2.6)BOLARDOS.push(S.P(s,VU+1.72));
export const CICAS=[[...M.P(5.6,1),1.75]];
export const BOJ=[];for(let i=0;i<8;i++)BOJ.push([...M.P(1+i*.5,.95+.1*azar(i)),.62+.08*azar(i+3)]);BOJ.push([...M.P(7.2,.8),.55],[...M.P(8.2,.7),.5],[...M.P(4.3,1.5),.4]);
const JAR=[[0,.12],[.05,.95],[.5,1.6],[1.4,1.95],[4,1.9],[7.6,1.65],[9,1.25],[9.5,.7],[9.6,.12]];
export function levanta({escena,trozo,caja,V,alto,muroSeg,ed,movil}){
 const CR=lin(.86,.77,.60),CL=lin(.92,.88,.79),MO=lin(.80,.71,.56),MO2=lin(.88,.81,.67),BL=lin(.93,.93,.91),NG=lin(.10,.10,.11),TJ=lin(.70,.44,.31),PI=lin(.80,.70,.52),z=[0,0,0];
 const b=ed.find(b=>b.F===3&&Math.hypot(b.R[0][0][0]-401.5,b.R[0][0][1]-33.1)<.4),g=b?b.base:10.67,H=b?b.H:9.8;
 const cj=(E,s,d,y0,y1,a,p,col,g0=g)=>{const [x,y]=E.P(s,d);caja(trozo(x,y),x,y,g0+y0,g0+y1,E.e[0],E.e[1],a,p,col)};
 const mapa=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t},malla=(p,t,n,mat)=>{const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(t,2));if(n)G.setAttribute('normal',new T.Float32BufferAttribute(n,3));else G.computeVertexNormals();const m=new T.Mesh(G,mat);m.receiveShadow=true;escena.add(m);return m};
 // ---- soportales
 // atlas: locales (arriba), revestimiento de piedra, ventana, puerta del balcón
 {const k=movil?24:46,W=Math.ceil(S.L*k),hL=Math.ceil(3.5*k),hF=Math.ceil(6.6*k),AT=hL+hF+Math.ceil(3*k)+8,c=document.createElement('canvas');c.width=W;c.height=AT;const G=c.getContext('2d');
  const caj=(X,Y,w,h,q)=>{G.fillStyle=q;G.fillRect(X,Y,w,h)},R=(o,x,y,w,h,q)=>caj(o[0]+x*k,o[1]-(y+h)*k,w*k,h*k,q);
  // planta baja: portales y escaparates, sin rótulos
  {const o=[0,hL];caj(0,0,W,hL,'#c9b48c');for(let s=0;s<S.L;s+=1.31)R(o,s,0,.02,3.5,'#a8946c');for(let i=0;i<260;i++)R(o,azar(i)*S.L,azar(i+.4)*3.4,.1+azar(i+.7)*.9,.06,'rgba(90,70,40,.05)');R(o,0,0,S.L,.22,'#9c8a68');
   const vid=(s,y,w,h,m)=>{R(o,s-.07,y-.07,w+.14,h+.14,m);const q=G.createLinearGradient((s)*k,hL-(y+h)*k,(s+w)*k,hL-y*k);q.addColorStop(0,'#7d909a');q.addColorStop(.45,'#2c3840');q.addColorStop(1,'#1b2126');G.fillStyle=q;G.fillRect(s*k,hL-(y+h)*k,w*k,h*k)};
   const TI=[0,1,2,3,1,2,0,3,1,2,1];for(let i=0;i<NB;i++){const a=i*BA+.45,w=BA-.9,t=TI[i];if(t===0){vid(a,.1,w*.52,2.45,'#6f655a');R(o,a,2.3,w*.52,.28,'#a9a9a6');for(let j=0;j<4;j++)R(o,a,2.32+j*.07,w*.52,.012,'#777');R(o,a+w*.26,.1,.05,2.2,'#4b4038');vid(a+w*.6,.6,.25,1.8,'#7a6748')}
    if(t===0||t===3){const x=a+w*.72,p=w*.3;R(o,x-.06,0,p+.12,2.62,'#8d7a58');R(o,x,.05,p,2.5,'#1d1d1f');for(const d of[0,.5]){for(let j=0;j<4;j++)R(o,x+p*(d+.06+j*.11),.7,.02,1.35,'#70706c');R(o,x+p*(d+.05),.18,p*.4,.42,'#55554f')}R(o,x+p*.49,.05,.03,2,'#000')}
    if(t===1){vid(a,.75,w*.56,1.7,'#7b4a26');R(o,a+w*.28,.75,.05,1.7,'#7b4a26');vid(a+w*.66,.08,w*.34,2.4,'#7b4a26');R(o,a+w*.68,1,w*.3,.05,'#7b4a26')}
    if(t===2){vid(a,.1,w,2.45,'#9aa0a3');for(const q of[.33,.66])R(o,a+w*q,.1,.06,2.45,'#b9bec0');R(o,a,2,w,.05,'#b9bec0');R(o,a+w*.36,.95,w*.27,.04,'#d0d3d4')}
    if(t===3){vid(a,.1,w*.6,2.45,'#5a4632');R(o,a,.1,w*.6,2.45,'rgba(178,178,174,.96)');for(let j=0;j<24;j++)R(o,a,.1+j*.1,w*.6,.018,'#84847f')}}}
  // piedra clara en losas al tresbolillo
  {const o=[0,hL+hF];caj(0,hL,W,hF,'#e4d9c1');for(let i=0;i*.62<S.L;i++)for(let j=-1;j<6;j++){const q=.95+.08*azar(i*7+j*3);G.fillStyle=`rgb(${230*q|0},${220*q|0},${199*q|0})`;const y=j*1.22+(i%2)*.61,h=Math.min(6.6,y+1.2)-Math.max(0,y);if(h>0)G.fillRect(i*.62*k,o[1]-(Math.max(0,y)+h)*k,.605*k,h*k)}}
  const y3=hL+hF+4,o=[0,y3+2.9*k],caV=(x,w)=>{R(o,x,0,w,1.7,'#d9d7d0');for(let j=0;j<18;j++)R(o,x,j*.094,w,.016,'#b4b2aa');R(o,x+w/2-.03,0,.06,1.7,'#f4f3ef');R(o,x,0,w,.05,'#f4f3ef');R(o,x,1.65,w,.05,'#f4f3ef');R(o,x,0,.06,1.7,'#f4f3ef');R(o,x+w-.06,0,.06,1.7,'#f4f3ef')};caV(0,2.3);
  {const q=[2.6*k,o[1]];R(q,0,0,3.4,2.75,'#a99c83');R(q,0,2.4,3.4,.35,'#857a65');R(q,.5,0,2.4,2.25,'#f1f0ec');R(q,.58,.05,1.08,2.12,'#26313a');R(q,1.74,.05,1.08,2.12,'#26313a');R(q,.58,1.1,2.24,1.07,'#dddbd4');for(let j=0;j<11;j++)R(q,.58,1.12+j*.095,2.24,.015,'#b4b2aa')}
  const p=[],t=[],nn=[],quad=(s0,s1,y0,y1,d,u,yb)=>{const q=[[s0,y0],[s1,y0],[s1,y1],[s0,y1]].map(([s,y])=>{const w=S.P(s,d);return[w[0],g+(yb||0)+y,-w[1]]}),r=[[u[0],u[3]],[u[2],u[3]],[u[2],u[1]],[u[0],u[1]]].map(([a,b])=>[a/W,1-b/AT]);for(const i of[0,1,2,0,2,3]){p.push(...q[i]);t.push(...r[i]);nn.push(S.n[0],0,-S.n[1])}};
  for(let i=0;i<NB;i++)quad(i*BA,(i+1)*BA,-.35,3.4,.07,[i*BA*k,0,(i+1)*BA*k,hL]);quad(0,S.L,3.3,H+.1,VU,[0,hL,W,hL+hF]);
  // cuerpos volados: cuatro grupos de dos miradores con balcón en medio, y paños lisos entre ellos
  const pn=2.1,gr=(S.L-3*pn)/4,wm=2.9;for(let q=0;q<4;q++){const s0=q*(gr+pn),sm=s0+gr/2;for(const f of[3.72,3.72+(H-3.72)/2]){
    for(const [a,b,v]of[[-.46,-.3,.3],[-.3,-.14,.5],[-.14,.04,.74]])cj(S,sm,VU+v/2,f+a,f+b,gr/2,v/2,a<-.4?MO:a<-.2?CL:MO2);
    for(const e of[-1,1]){const x=sm+e*(gr-wm)/2;cj(S,x,VU+.29,f+.04,f+.86,wm/2,.29,CR);cj(S,x,VU+.27,f+.86,f+2.5,wm/2-.12,.27,CL);cj(S,x,VU+.33,f+2.42,f+2.66,wm/2,.33,CL);quad(x-1.15,x+1.15,f+.86,f+2.42,VU+.555,[0,o[1]-1.7*k,2.3*k,o[1]])}
    const wr=gr/2-wm;quad(sm-wr,sm+wr,f+.02,f+2.45,VU+.03,[2.6*k,o[1]-2.75*k,6*k,o[1]]);for(const y of[.72,1])cj(S,sm,VU+.62,f+y,f+y+.05,wr,.025,BL);for(let i=-1;i<=1;i++)cj(S,sm+i*wr*.62,VU+.62,f,f+1,.02,.02,BL)}
   cj(S,sm,VU+.3,H-.22,H+.02,gr/2+.1,.34,MO)}
  malla(p,t,nn,new T.MeshLambertMaterial({map:mapa(c)}))}
 // forjado, testeros, cubierta y pérgola del ático
 cj(S,S.L/2,VU/2,3.18,3.42,S.L/2,VU/2,CL);cj(S,S.L/2,VU/2,H-.1,H+.04,S.L/2,VU/2,CL);for(const s of[.1,S.L-.1])cj(S,s,VU/2,3.3,H,.1,VU/2-.01,CL);cj(S,S.L/2,VU-.1,H,H+.42,S.L/2,.1,CR);for(const y of[.62,.84])cj(S,S.L/2,VU-.1,H+y,H+y+.05,S.L/2,.025,BL);
 {const AM=lin(.88,.74,.47),y=H+2.35;cj(S,S.L/2,-3.6,H,y-.1,S.L/2-1,1.6,CL);cj(S,S.L/2,VU-.25,y-.05,y+.2,S.L/2,.09,AM);for(let i=0;i<=NB;i++)cj(S,.2+i*(S.L-.4)/NB,VU-.25,H,y,.09,.09,AM);for(let s=.3;s<S.L;s+=.62)cj(S,s,-.05,y+.18,y+.34,.05,2.75,AM)}
 // pilares con basa y capitel, y arcos rebajados
 for(let i=0;i<=NB;i++){const s=Math.min(S.L-.3,Math.max(.3,i*BA)),q=S.P(s,VU-.28),h=alto(q[0],-q[1])-g;cj(S,s,VU-.28,h-.3,h+.55,.33,.31,PI);cj(S,s,VU-.28,h+.5,2.3,.27,.26,MO2);cj(S,s,VU-.28,1.32,1.34,.275,.265,MO);cj(S,s,VU-.28,2.2,2.32,.34,.31,CL);cj(S,s,VU-.28,2.3,3.2,.27,.26,CR);muroSeg(S.P(s-.24,VU-.28),S.P(s+.24,VU-.28))}
 for(let i=0;i<NB;i++){const a=i*BA+.27,w=BA-.54,r=.5,pf=[];for(let j=0;j<=6;j++){const q=Math.PI/2*j/6;pf.push([a+r-Math.cos(q)*r,2.32+Math.sin(q)*r])}for(let j=0;j<=6;j++){const q=Math.PI/2*(1-j/6);pf.push([a+w-r+Math.cos(q)*r,2.32+Math.sin(q)*r])}
  const at=(s,d,y)=>{const q=S.P(s,d);return[q[0],g+y,-q[1]]},K=trozo(...S.P(a,VU)),qd=(A,B,C,D,c)=>{K.t.tri(A,B,C,c,z);K.t.tri(A,C,D,c,z)};for(let j=0;j<pf.length-1;j++){const [s0,y0]=pf[j],[s1,y1]=pf[j+1];if(s1-s0<1e-4)continue;qd(at(s0,VU-.03,y0),at(s1,VU-.03,y1),at(s1,VU-.03,3.2),at(s0,VU-.03,3.2),CR);qd(at(s1,VU-.53,y1),at(s0,VU-.53,y0),at(s0,VU-.53,3.2),at(s1,VU-.53,3.2),MO);qd(at(s0,VU-.53,y0),at(s1,VU-.53,y1),at(s1,VU-.03,y1),at(s0,VU-.03,y0),CL)}}
 muroSeg(S.P(0,0),S.P(S.L,0));{const q=S.P(S.L-.12,.75),h=alto(q[0],-q[1])-g;cj(S,S.L-.12,.75,h-.3,3.2,.12,.75,CR);muroSeg(S.P(S.L-.12,0),S.P(S.L-.12,1.5))}cj(S,.12,.85,-.5,3.2,.12,.85,CR);muroSeg(S.P(.12,0),S.P(.12,1.7));
 // suelo de baldosa de barro
 {const c=document.createElement('canvas');c.width=c.height=256;const G=c.getContext('2d');G.fillStyle='#9c6a4a';G.fillRect(0,0,256,256);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const q=.9+.16*azar(i*5+j*11);G.fillStyle=`rgb(${212*q|0},${134*q|0},${92*q|0})`;G.fillRect(i*32+1,j*32+1,30,30)}
  const p=[],t=[],n=22;for(let i=0;i<n;i++){const a=S.L*i/n,b=S.L*(i+1)/n,q=[[a,.02],[b,.02],[b,VU+.1],[a,VU+.1]].map(([s,d])=>{const w=S.P(s,d);return[[w[0],alto(w[0],-w[1])+.045,-w[1]],[s/2.4,d/2.4]]});for(const j of[0,2,1,0,3,2]){p.push(...q[j][0]);t.push(...q[j][1])}}
  const x=mapa(c);x.wrapS=x.wrapT=T.RepeatWrapping;malla(p,t,null,new T.MeshLambertMaterial({map:x,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}
 // ---- medianera con el mural
 const gm=10.28,Y0=3.4;
 {const k=movil?46:88,HU=4.7,c=document.createElement('canvas');c.width=LG*k;c.height=(HU+3.4)*k;const G=c.getContext('2d');G.scale(k,k);const X=(x,y)=>[x,HU+Y0-y];G.lineCap=G.lineJoin='round';
  const pol=(P,f,l,w)=>{G.beginPath();P.forEach((q,i)=>G[i?'lineTo':'moveTo'](...X(...q)));if(f){G.closePath();G.fillStyle=f;G.fill()}if(l){G.strokeStyle=l;G.lineWidth=w;G.stroke()}},cir=(x,y,r,f)=>{G.beginPath();G.arc(...X(x,y),r,0,7);G.fillStyle=f;G.fill()};
  G.fillStyle='#d8c9a2';G.fillRect(0,0,LG,HU);
  // sillares pintados
  const sill=(x0,x1)=>{for(let j=0;j<8;j++)for(let i=-1;i<4;i++){const a=Math.max(x0,x0+i*.78+(j%2)*.36+.03),b=Math.min(x1,x0+(i+1)*.78+(j%2)*.36-.03),y=Y0+.06+j*.46;if(b-a<.12)continue;const q=.93+.12*azar(i*3+j*7+x0);G.fillStyle=`rgb(${212*q|0},${198*q|0},${160*q|0})`;G.strokeStyle='#8f8266';G.lineWidth=.035;G.beginPath();G.roundRect(a,HU+Y0-y-.4,b-a,.38,.1);G.fill();G.stroke();G.strokeStyle='rgba(110,98,72,.5)';G.beginPath();G.moveTo(a+.1,HU+Y0-y-.08);G.quadraticCurveTo((a+b)/2,HU+Y0-y-.02,b-.08,HU+Y0-y-.12);G.stroke()}};sill(.25,2.35);sill(6.75,LG-.2);
  // cielo de noche con sol y luna
  pol([[2.05,Y0],[2.25,4.6],[2.05,5.5],[2.2,6.75],[4.4,6.6],[6.7,5.95],[6.62,5.2],[6.85,4.4],[6.65,Y0]],'#1d4a86');for(let i=0;i<60;i++){G.fillStyle=`rgba(${i%2?'16,44,92':'62,118,176'},.22)`;G.beginPath();G.arc(...X(2.5+azar(i)*3.9,3.75+azar(i+.4)*2.1),.12+.3*azar(i+.8),0,7);G.fill()}
  for(let i=0;i<46;i++)cir(2.4+azar(i+7)*4.1,3.55+azar(i+7.4)*2.55,.015+.025*azar(i+.2),'#f2ecc4');
  {const sx=3.7,sy=5.15;for(let i=0;i<12;i++){const a=i*Math.PI/6,l=i%2?.55:.42,q=(r,d)=>[sx+Math.cos(a+d)*r,sy+Math.sin(a+d)*r];G.beginPath();G.moveTo(...X(...q(.6,-.16)));G.quadraticCurveTo(...X(...q(.6+l*.6,.12)),...X(...q(.68+l,-.06)));G.quadraticCurveTo(...X(...q(.62+l*.45,.22)),...X(...q(.6,.17)));G.fillStyle='#e6b53c';G.fill()}cir(sx,sy,.68,'#e3ad35');cir(sx-.05,sy+.05,.6,'#efc454');
   for(const e of[-1,1]){cir(sx+e*.21,sy+.13,.06,'#7a4e1c');pol([[sx+e*.32,sy+.26],[sx+e*.2,sy+.31],[sx+e*.1,sy+.26]],null,'#a06a24',.03);cir(sx+e*.32,sy-.12,.09,'rgba(214,122,60,.45)')}pol([[sx,sy+.1],[sx-.05,sy-.08],[sx+.03,sy-.1]],null,'#a06a24',.03);G.beginPath();G.arc(...X(sx,sy-.12),.2,.35,2.8);G.strokeStyle='#8c4d22';G.lineWidth=.035;G.stroke()}
  {const [mx,my]=X(5.55,4.65);G.save();G.beginPath();G.arc(mx,my,.8,0,7);G.arc(mx-.42,my-.04,.68,0,7);G.clip('evenodd');G.beginPath();G.arc(mx,my,.8,0,7);G.fillStyle='#e6d79a';G.fill();G.restore();G.beginPath();G.arc(mx-.42,my-.04,.68,0,7);G.save();G.clip();G.beginPath();G.arc(mx-.42,my-.04,.7,0,7);G.fillStyle='#1d4a86';G.fill();G.restore();cir(5.98,4.86,.045,'#7d6630');G.strokeStyle='#a48b48';G.lineWidth=.03;G.beginPath();G.arc(mx+.4,my+.26,.12,3.4,5.9);G.stroke()}
  // figura clásica con manto sobre un pedestal
  {const f='#e2d8bf',l='#94866a';pol([[1.35,Y0],[2.2,Y0],[2.12,3.95],[1.43,3.95]],'#d2c5a3',l,.03);pol([[1.28,3.95],[2.27,3.95],[2.27,4.08],[1.28,4.08]],f,l,.03);pol([[1.45,4.08],[2.1,4.08],[2.13,4.8],[2,5.4],[2.12,5.72],[1.98,5.92],[1.62,5.92],[1.46,5.7],[1.56,5.35],[1.42,4.8]],f,l,.035);cir(1.8,6.14,.19,f);G.beginPath();G.arc(...X(1.8,6.14),.19,0,7);G.strokeStyle=l;G.lineWidth=.03;G.stroke();pol([[1.6,6.2],[1.7,6.36],[1.9,6.36],[2,6.2]],'#c9bb96',l,.03);for(let i=0;i<5;i++)pol([[1.52+i*.12,4.12],[1.56+i*.1,4.8],[1.64+i*.08,5.3]],null,'rgba(140,126,96,.7)',.025);pol([[1.5,5.68],[1.75,5.35],[2.08,5.2]],null,l,.03)}
  // friso con un sol pequeño bajo el vértice
  for(let i=0;i<26;i++){const x=.6+i*.27,y=x<4.1?6.62+Math.max(0,x-1.2)*.3:7.5-(x-4.1)*.3;cir(x,y-.32,.03,'#a98a4c')}cir(4.85,6.82,.27,'#cf9c3a');cir(4.85,6.82,.17,'#dfb65a');
  // borde ocre
  pol([[.12,Y0],[.12,6.72],[1.2,6.72],[4.07,7.86],[LG-.12,6.62],[LG-.12,Y0]],null,'#c08a2e',.26);for(let i=0;i<70;i++){G.fillStyle='rgba(90,72,40,.05)';G.fillRect(azar(i)*LG,azar(i+.5)*HU,.04+.1*azar(i+.7),.3+azar(i+.2))}
  // paisaje del muro bajo: ocupa la segunda mitad del lienzo
  G.save();G.translate(0,HU);G.beginPath();G.rect(0,0,LG,3.4);G.clip();const B=(x,y)=>[x,3.4-y],po=(P,f)=>{G.beginPath();P.forEach((q,i)=>G[i?'lineTo':'moveTo'](...B(...q)));G.closePath();G.fillStyle=f;G.fill()},lo=(P,c,w)=>{G.beginPath();P.forEach((q,i)=>G[i?'lineTo':'moveTo'](...B(...q)));G.strokeStyle=c;G.lineWidth=w;G.stroke()},ci=(x,y,r,f)=>{G.beginPath();G.arc(...B(x,y),r,0,7);G.fillStyle=f;G.fill()};
   G.fillStyle='#e4e6e0';G.fillRect(0,0,LG,3.4);po([[1.9,1.7],[2.7,2.75],[3.2,2.2],[3.8,2.95],[4.5,2.1],[5.1,2.7],[5.9,1.7]],'#d3dadd');lo([[1.9,1.7],[2.7,2.75],[3.2,2.2],[3.8,2.95],[4.5,2.1],[5.1,2.7],[5.9,1.7]],'#9fb0b8',.03);
   ci(5.9,2.85,.24,'#7fb08c');G.beginPath();G.ellipse(...B(5.9,2.85),.4,.09,-.3,0,7);G.strokeStyle='#5a8a72';G.lineWidth=.04;G.stroke();ci(.45,2.7,.32,'#e8c9c0');
   po([[0,1.35],[1.2,1.6],[2.6,1.35],[4,1.75],[5.6,1.5],[6.8,1.75],[LG,1.4],[LG,0],[0,0]],'#6fa66a');po([[5.2,1.5],[6.6,1.8],[LG,1.55],[LG,.7],[6.4,1]],'#d0a44e');po([[0,.95],[1.6,1.15],[3.4,.85],[5.4,1.15],[LG,.75],[LG,0],[0,0]],'#4d8d70');
   for(let i=0;i<8;i++)lo([[2.7+i*.32,1.5],[2.7+i*.32,1.95]],'#b9b8ae',.05);for(const y of[1.65,1.83])lo([[2.6,y],[5.05,y+.05]],'#b9b8ae',.04);
   for(const [x,y,r]of[[1.15,2.05,.52],[2.15,1.9,.36]]){lo([[x-.05,.8],[x+.02,y-r*.4]],'#8a4b32',.15);lo([[x,1.35],[x+r*.45,y-.05]],'#8a4b32',.07);for(let i=0;i<9;i++)ci(x+Math.cos(i*.7)*r*.62,y+Math.sin(i*.7)*r*.55,r*.46,i%2?'#5aa282':'#4d9474');ci(x,y,r*.6,'#5aa282');for(let i=0;i<8;i++)ci(x+Math.cos(i*2.4)*r*.7*azar(i+1),y+Math.sin(i*2.4)*r*.7,.06,'#dd8f92')}
   lo([[4.75,1.1],[4.85,1.6],[4.7,1.95]],'#3d3a38',.09);lo([[4.85,1.6],[5.1,1.95]],'#3d3a38',.06);lo([[4.82,1.45],[5.05,1.6]],'#3d3a38',.04);for(let i=0;i<14;i++){const x=.2+i*.17;lo([[x,.05],[x+.05+.08*azar(i),.5+.25*azar(i+3)]],'#86bf9c',.04)}for(let i=0;i<5;i++)ci(3.1+Math.cos(i*1.26)*.12,.95+Math.sin(i*1.26)*.12,.09,'#f1efe6');ci(3.1,.95,.06,'#e2b13e');po([[7.1,1.6],[7.1,2.2],[7.35,2.75],[7.6,2.2],[7.6,1.6]],'#c98a76');po([[7,2.2],[7.35,2.85],[7.7,2.2]],'#b5483c');G.restore();
  const p=[],t=[],W=c.width/k,AH=c.height/k,E=(s,y,d)=>{const q=M.P(s,d);return[q[0],gm+y,-q[1]]},cara=(P,d,v)=>{for(let i=1;i<P.length-1;i++)for(const j of[0,i,i+1]){p.push(...E(...P[j],d));t.push(P[j][0]/W,1-v(P[j][1])/AH)}},GA=[[0,Y0],[LG,Y0],[LG,6.7],[4.07,7.95],[1.2,6.8],[0,6.8]];
  cara(GA,.16,y=>HU+Y0-y);cara([[0,-.1],[LG,-.1],[LG,3.3],[0,3.3]],.32,y=>HU+3.4-y);malla(p,t,null,new T.MeshLambertMaterial({map:mapa(c)}));
  // espesor de la medianera y remate
  const K=trozo(...M.P(3,0)),L=GA.slice(2);for(let i=0;i<L.length-1;i++){const [a,b]=[L[i],L[i+1]],A=E(a[0],a[1],.17),B=E(b[0],b[1],.17),C=E(b[0],b[1],-.12),D=E(a[0],a[1],-.12);K.t.tri(A,D,C,CR,z);K.t.tri(A,C,B,CR,z)}for(let i=1;i<GA.length-1;i++)K.t.tri(E(...GA[0],-.12),E(...GA[i+1],-.12),E(...GA[i],-.12),CL,z)}
 // muro bajo con remate de teja, hasta los soportales
 {const n=8;for(let i=0;i<n;i++){const s=M.L*(i+.5)/n,h=M.L/n/2+.01;cj(M,s,.1,-.4,3.3,h,.21,i===4||i===5?lin(.62,.76,.80):CL,gm)}cj(M,9.7,.315,0,1.1,1.45,.008,lin(.78,.70,.50),gm);cj(M,9.7,.315,1.1,1.5,1.45,.01,lin(.28,.52,.66),gm);for(let s=.12;s<M.L;s+=.24)cj(M,s,.26,3.3,3.41+.03*azar(s),.085,.26,azar(s*3)<.5?TJ:lin(.64,.39,.28),gm);cj(M,M.L/2,.2,3.26,3.34,M.L/2,.24,lin(.56,.36,.27),gm);muroSeg(M.P(0,.32),M.P(M.L,.32))}
 // jardinera curva de piedra
 {const K=trozo(...M.P(4,1)),h0=.5,TI=lin(.36,.27,.19),P=JAR.map(([s,d])=>M.P(s,d)),y=gm+.42,c0=M.P(4,.2);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/.45)),e=[(b[0]-a[0])/l,(b[1]-a[1])/l];K.t.tri(V(c0,y),V(b,y),V(a,y),TI,z);K.t.tri(V(c0,y),V(a,y),V(b,y),TI,z);for(let j=0;j<n;j++){const x=a[0]+(b[0]-a[0])*(j+.5)/n,w=a[1]+(b[1]-a[1])*(j+.5)/n,q=.93+.1*azar(i*9+j);caja(K,x,w,gm-.3,gm+h0,...e,l/n/2-.004,.12,PI.map(v=>v*q));caja(K,x,w,gm+h0,gm+h0+.09,...e,l/n/2+.005,.17,MO2)}muroSeg(a,b)}}
 // paso de cebra, semáforo y papelera
 {const p=[],t=[];for(let i=0;i<6;i++){const v=-2.5+i*1,N=3;for(let j=0;j<N;j++){const q=[[5.2+3.2*j/N,v-.25],[5.2+3.2*(j+1)/N,v-.25],[5.2+3.2*(j+1)/N,v+.25],[5.2+3.2*j/N,v+.25]].map(([s,d])=>{const w=Z.P(s,d);return[w[0],alto(w[0],-w[1])+.03,-w[1]]});for(const k of[0,1,2,0,2,3]){p.push(...q[k]);t.push(0,0)}}}
  malla(p,t,null,new T.MeshLambertMaterial({color:0xe6e6e2,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
  const s=9.1,d=-3.2,[x,y]=Z.P(s,d),h=alto(x,-y);cj(Z,s,d,0,.12,.14,.14,NG,h);cj(Z,s,d,0,2.3,.05,.05,NG,h);cj(Z,s,d,2.2,3.1,.14,.13,NG,h);[lin(.55,.12,.10),lin(.55,.40,.08),lin(.12,.45,.22)].forEach((c,i)=>{cj(Z,s+.145,d,2.9-i*.28,3.05-i*.28,.012,.075,c,h);cj(Z,s-.145,d,2.9-i*.28,3.05-i*.28,.012,.075,c,h)});muroSeg([x-.05,y],[x+.05,y]);
  const [a,b]=Z.P(4.3,-3.3),j=alto(a,-b);cj(Z,4.3,-3.3,0,1.35,.035,.035,NG,j);for(let i=0;i<4;i++)caja(trozo(a,b),a-.2,b,j+.55,j+1.05,Math.cos(i*.785),Math.sin(i*.785),.17,.07,lin(.36,.38,.40));muroSeg([a-.2,b],[a,b])}
}
export function arbolado({planta,une,cil,bola,pinta,mH,luzFarola,Ne,alto,movil}){
 // globos ámbar colgados bajo los soportales
 const L=[];for(let i=0;i<NB;i+=2){const [x,y]=S.P((i+.5)*BA,1.05);L.push([x,alto(x,-y),-y,0,1])}
 planta(une([cil(.015,.015,.35,0,3,0,Ne,5),pinta(new T.SphereGeometry(.2,14,10).translate(0,2.68,0),[.90,.68,.36])]),L,luzFarola(),true,{max:movil?60:140});
 // flores de la jardinera
 const FL=[lin(.72,.36,.66),lin(.90,.86,.88),lin(.84,.24,.32)],q=[];for(let i=0;i<14;i++){const a=i*2.4,r=.28*Math.sqrt(azar(i));q.push(bola(.06,Math.cos(a)*r,.72+.12*azar(i+4),Math.sin(a)*r,FL[i%3],0))}q.push(bola(.26,0,.6,0,lin(.30,.44,.18),1,.7));
 planta(une(q),[[3.6,1.5],[6.6,1.35],[7.6,1.2],[8.6,.75]].map(([s,d])=>{const [x,y]=M.P(s,d);return[x,alto(x,-y),-y,s,1]}),mH,true,{max:movil?50:110});return L
}
