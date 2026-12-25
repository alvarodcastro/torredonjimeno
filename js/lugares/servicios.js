// Edificios públicos y gasolineras: IES Acebuche, colegio Toxiria, escuela infantil La Ranita, centro de salud,
// tanatorio municipal, centro cívico, Repsol y Galp de la avenida de Jaén.
// Planta del Catastro y de la ortofoto del IGN; aspecto según las fotos del Catastro y de la web del Ayuntamiento. Alturas a ojo.
import {lin,dentroDe} from '../base/piezas.js';
import {taller,COL} from '../base/taller.js';
const BLA=lin(.93,.92,.89),CRE=lin(.90,.85,.74),LAD=lin(.55,.45,.38),AZU=lin(.15,.33,.72),NAR=lin(.91,.35,.12),HOR=lin(.68,.67,.63),PIE=lin(.62,.57,.48),AZR=lin(.13,.20,.36),GRA=lin(.45,.16,.13),CRI=lin(.17,.23,.27),BLN=lin(.93,.93,.92);
// piezas que sustituyen a la planta del Catastro: tejado a dos aguas donde lo hay y cubierta plana en el resto
const TE=0xb08a6c,GR=0xb9b3a6;
const PIEZAS={
 5261:[ // IES Acebuche: tres alas bajas con teja
  {R:[[800.1,24.5],[788.4,25],[786.1,-4.3],[789.4,-4.5],[788.4,-17.6],[806.4,-19.1],[807.8,-1.1],[798.4,-.4]],fl:'11111101',liso:[3.9,BLA],pen:.24,tj:TE},
  {R:[[798.4,-.4],[807.8,-1.1],[827.7,-2.7],[849.5,-3.9],[851,15.1],[799.7,19.3]],fl:'011110',liso:[3.9,BLA],pen:.24,tj:TE},
  {R:[[827.7,-2.7],[826.4,-18.7],[847.1,-20.4],[847.6,-14.2],[852.2,-14.5],[852.7,-8.3],[843.3,-7.6],[843.6,-3.5]],fl:'11111110',liso:[3.9,BLA],pen:.24,tj:TE}],
 4000:[ // colegio Toxiria: patio cerrado al oeste y patio abierto al este
  {R:[[604.8,-264.8],[612.7,-243.7],[604.6,-240.8],[596.9,-261.9]],fl:'1111',liso:[6.8,BLA],pen:.36,tj:TE},
  {R:[[640,-253.7],[612.7,-243.7],[610.2,-250.3],[637.6,-260.3]],fl:'1111',liso:[6.8,BLA],pen:.36,tj:TE},
  {R:[[604.8,-264.8],[632.2,-274.9],[634.6,-268.3],[607.3,-258.3]],fl:'1111',liso:[6.8,BLA],pen:.36,tj:TE},
  {R:[[621.1,-254.3],[618.2,-262.3],[624.3,-264.5],[627.2,-256.5]],fl:'1010',liso:[6.8,BLA],pen:.36,tj:TE}]};
const CAMBIOS={3897:{liso:[4.3,BLA],tj:GR},44:{liso:[4.1,CRE],tj:GR},4203:{liso:[6.6,LAD],tj:TE}};
const NOMBRES={5261:'IES Acebuche',4000:'Colegio Toxiria',4203:'Escuela infantil La Ranita',3897:'Centro de salud',44:'Tanatorio municipal',5547:'Gasolinera',5466:'Gasolinera'};
export const nombre=b=>b.ty==='servicio'?NOMBRES[b.id]:'';
export const parte=ed=>{for(let i=ed.length-1;i>=0;i--){const b=ed[i];
 // las marquesinas de las gasolineras figuran en el Catastro como naves cerradas
 if(b.id===5466||(b.id===5547&&b.R[0].some(p=>p[1]<-360))){ed.splice(i,1);continue}
 if(b.id===5547&&b.ty==='nave')Object.assign(b,{ty:'servicio',llano:1,liso:[4.4,BLN],tj:GR});
 else if(PIEZAS[b.id])ed.splice(i,1,...PIEZAS[b.id].map(p=>({...b,puerta:-1,est:0,ty:'servicio',...p,R:[p.R]})).slice(0,b.id===4000&&b.F===1?1:9).slice(b.id===4000&&b.F>1?1:0));
 else if(CAMBIOS[b.id]&&b.R[0].length>4)Object.assign(b,{ty:'servicio',llano:1,est:0},CAMBIOS[b.id])}};
// gasolineras: marquesina, tienda y surtidores
const REP={M:[[1218.9,-263.7],[1234.5,-265.4],[1237.3,-253.5],[1237.7,-249.6],[1219.4,-247.4]],T:[[1219.2,-253.4],[1237.1,-254.6],[1237.6,-249.8],[1219.5,-247.6]],h:[4.7,5.8],col:COL.NG,P:[[1222.6,-260.6],[1230.6,-261.4]]},
 GAL={M:[[2058.4,-365.9],[2068.6,-367],[2070.9,-349.6],[2060.6,-348.2]],T:[[2061,-349.2],[2073.9,-350.6],[2074.6,-345.5],[2061.7,-343.9]],h:[4.8,5.9],col:NAR,P:[[2061.8,-361],[2065.8,-361.5],[2064,-354.6]]};
export const ASFALTO=[[[1212,-268],[1262,-271],[1258,-241],[1211,-243]],[[2050,-371],[2084,-374],[2083,-338],[2050,-336]]];
// plazoleta de la entrada del centro de salud
export const PLAZA=[[322,-562],[341.4,-553.2],[368,-560.4],[368.9,-564],[357,-569.2],[355.7,-564.7],[342.9,-570.4],[326,-570.8]];
const VERJA_T=[[596.6,-235.3],[591.2,-261.4],[646,-281.6],[655.6,-256.6]],LOTE_R=[[592,135],[641,133.7],[642.4,171.4],[592.6,173.2]];
export const sinArbol=(x,y)=>(x>1210&&x<1262&&y>-272&&y<-242)||(x>2050&&x<2084&&y>-374&&y<-336)||(x>779&&x<787&&y>-22&&y<26)||(x>340&&x<358&&y>-571&&y<-552)||(x>-53&&x<-40&&y>934&&y<959)||dentroDe(VERJA_T,x,y);
// letras sueltas: [izquierda, derecha vistas desde la calle, alto sobre el suelo, altura, texto, fondo, letra]
const fuera=(a,b,o,p,q)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[e[1],-e[0]];return[p,q].map(t=>[a[0]+e[0]*l*t+n[0]*o,a[1]+e[1]*l*t+n[1]*o])};
const LG=marcoGate();
function marcoGate(){const a=VERJA_T[2],b=VERJA_T[3],l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l];return{a,b,l,e,n:[e[1],-e[0]],u0:10.2,u1:14.2}}
const enL=u=>[LG.a[0]+LG.e[0]*u,LG.a[1]+LG.e[1]*u];
export const ROTULOS=[
 [...fuera(REP.M[0],REP.M[1],.16,.12,.62),4.95,.7,'REPSOL','#141518','#f4f4f2'],
 [...fuera(REP.M[1],REP.M[2],.16,.2,.8),4.95,.7,'REPSOL','#141518','#f4f4f2'],
 [...fuera(GAL.M[0],GAL.M[1],.16,.28,.72),4.98,.75,'galp','#e8591f','#ffffff'],
 [...fuera(GAL.M[3],GAL.M[0],.16,.55,.85),4.98,.75,'galp','#e8591f','#ffffff'],
 [...fuera([355.7,-564.7],[342.9,-570.4],5.14,.3,.7),3.7,.52,'CENTRO DE SALUD','#e9e7e0','#23376e'],
 [...fuera([-44.6,956.1],[-38.8,936.6],3.05,.28,.72),3.42,.6,'TANATORIO MUNICIPAL','#e6d9bd','#2a2624'],
 [...fuera(enL(LG.u0),enL(LG.u1),.08,.02,.98),2.42,.42,'COLEGIO TOXIRIA','#e9e7e0','#20304f']];
export function levanta(x){const t=taller(x),{c0,cara,recorre,cerca,VR,trozo}=t,{alto,muroSeg,movil}=x,g0=(a,b)=>alto(a,-b);
 // caja entre dos puntos de la planta: de h0 a h1, con grueso y separación hacia fuera
 const tira=(a,b,h0,h1,gr,o,col,g=g0((a[0]+b[0])/2,(a[1]+b[1])/2))=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l];c0((a[0]+b[0])/2+e[1]*o,(a[1]+b[1])/2-e[0]*o,h0,h1,l/2,gr,col,Math.atan2(e[1],e[0]),g)};
 const placa=(R,h,col,arriba)=>cara(trozo(...R[0]),R.map(([a,b])=>[a,h,-b]),col,[0,arriba?1:-1,0]);
 const cierra=(R,f)=>R.forEach((a,i)=>f(a,R[(i+1)%R.length],i));
 // --- gasolineras
 for(const G of [REP,GAL]){const m=G.M.reduce((s,p)=>[s[0]+p[0]/G.M.length,s[1]+p[1]/G.M.length],[0,0]),g=g0(...m),[h0,h1]=G.h,e=[(G.M[1][0]-G.M[0][0]),(G.M[1][1]-G.M[0][1])],an=Math.atan2(e[1],e[0]);
  cierra(G.M,(a,b)=>tira(a,b,h0,h1,.12,0,G.col,g));placa(G.M,g+h0+.08,BLN,0);placa(G.M,g+h1-.12,HOR,1);
  // tienda bajo la marquesina, con escaparate hacia la avenida
  cierra(G.T,(a,b,i)=>{tira(a,b,-.4,h0+.1,.1,-.1,BLN,g);muroSeg(a,b);if(!i){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),q=s=>[a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s];tira(q(.08),q(.62),.45,2.6,.03,.02,CRI,g);tira(q(.70),q(.84),0,2.5,.03,.02,CRI,g);tira(a,b,2.8,3.3,.05,.03,G.col,g);for(const s of[.08,.26,.44,.62,.70,.77,.84])c0(...q(s).map((v,k)=>v+[e[1],-e[0]][k]/Math.hypot(...e)*.05),0,2.6,.035,.04,HOR,an,g)}});
  for(const [px,py]of G.P){const c=Math.cos(an),s=Math.sin(an),k=(u,v,y0,y1,l,w,q)=>c0(px+c*u-s*v,py+s*u+c*v,y0,y1,l,w,q,an,g);
   k(0,0,-.1,.16,.75,2.3,HOR);k(0,1.5,.1,h0+.1,.16,.16,BLN);k(0,-.3,.16,1.95,.3,.5,BLN);k(0,-.3,1.5,1.95,.33,.52,G.col);for(const z of[-1,1]){k(z*.32,-.3,1.05,1.4,.01,.3,CRI);k(z*.34,-.05,.5,1,.03,.05,COL.NG);k(z*.34,-.5,.5,1,.03,.05,COL.VE)}
   for(const v of[-2.1,2.1])k(0,v,.1,.7,.06,.06,G.col);const q=(u,v)=>[px+c*u-s*v,py+s*u+c*v];muroSeg(q(0,-2.2),q(0,2.2));muroSeg(q(-.4,-.3),q(.4,-.3))}}
 // lavado de la Galp: banda naranja
 cierra([[2055,-326.4],[2053.5,-336.4],[2063.5,-337.9],[2063.7,-335.9],[2073.9,-336.4],[2074.2,-330.3],[2064.6,-329.9],[2064.9,-327.8]],(a,b)=>tira(a,b,3.6,4.9,.06,.06,NAR,g0(2063,-332)));
 // --- IES Acebuche: murete de piedra con reja blanca hacia Antonio Machado y macetas ocres bajo las ventanas
 {const A=[779.9,25.4],B=[777.4,-6],C=[777,-10.4],D=[776.6,-19];for(const [a,b]of[[A,B],[C,D]]){recorre([a,b],2.6,(px,py,ex,ey,l)=>{const an=Math.atan2(ey,ex);c0(px,py,-.4,.75,l,.17,PIE,an);c0(px,py,.75,.82,l+.02,.2,HOR,an);const g=g0(px,py);for(const h of[.95,1.72])VR.push([px,py,g+h,.05,an,l*2,.04,BLN]);const n=Math.max(2,Math.round(l*2/.24));for(let i=0;i<n;i++){const s=(i+.5)/n*2-1;VR.push([px+ex*l*s,py+ey*l*s,g+.82,1.08,an,.045,.03,BLN])}});muroSeg(a,b)}
  for(const [px,py]of[B,C]){c0(px,py,-.4,2.1,.22,.22,BLA);muroSeg([px-.2,py],[px+.2,py])}
  const P=(u,o)=>{const a=[788.4,25],b=[786.1,-4.3],l=29.4,e=[(b[0]-a[0])/l,(b[1]-a[1])/l];return[a[0]+e[0]*l*u+e[1]*o,a[1]+e[1]*l*u-e[0]*o]};for(const u of[.1,.24,.38,.52,.66,.8])c0(...P(u,.28),.62,1,.32,.15,lin(.87,.62,.17),1.65)
  // astas sin bandera junto al porche
  for(const u of[.93,.96,.99]){const [px,py]=P(u,1.4);VR.push([px,py,g0(px,py),6.2,0,.05,.05,HOR]);muroSeg([px-.05,py],[px+.05,py])}}
 // --- colegio Toxiria: murete de piedra con pilaretes, malla alta y cancela a la calle del este
 {const muro=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.3)return;recorre([a,b],3,(px,py,ex,ey,m)=>{const an=Math.atan2(ey,ex);c0(px,py,-.5,.55,m,.17,PIE,an);c0(px,py,1.05,1.2,m+.02,.17,HOR,an);const g=g0(px,py),n=Math.max(2,Math.round(m*2/.5));for(let i=0;i<n;i++){const s=(i+.5)/n*2-1;VR.push([px+ex*m*s,py+ey*m*s,g+.5,.58,an,.16,.16,HOR])}});recorre([a,b],6,(px,py,ex,ey,m)=>cerca([px-ex*m,py-ey*m],[px+ex*m,py+ey*m],g0(px,py)+1.15,2.6,AZR))};
  const [a,b,c,d]=VERJA_T;muro(a,b);muro(b,c);muro(d,a);muro(c,enL(LG.u0-.2));muro(enL(LG.u1+.2),d);
  const an=Math.atan2(LG.e[1],LG.e[0]),gp=g0(...enL((LG.u0+LG.u1)/2));for(const u of[LG.u0,LG.u1]){c0(...enL(u),-.4,3.6,.16,.16,AZR,an,gp);muroSeg(enL(u-.15),enL(u+.15))}
  // dos hojas: la chapa de abajo, los barrotes y los travesaños; la de la derecha, entornada
  for(const [u0,u1,ab]of[[LG.u0+.16,12.2,0],[LG.u1-.16,12.2,1]]){const o=enL(u0),w=Math.abs(u1-u0),s=Math.sign(u1-u0),q=ab?1.15:0,ex=LG.e[0]*s*Math.cos(q)-LG.n[0]*Math.sin(q),ey=LG.e[1]*s*Math.cos(q)-LG.n[1]*Math.sin(q),aa=Math.atan2(ey,ex);c0(o[0]+ex*w/2,o[1]+ey*w/2,.08,.8,w/2,.03,AZR,aa,gp);for(const h of[1.3,2.3])VR.push([o[0]+ex*w/2,o[1]+ey*w/2,gp+h,.06,aa,w,.05,AZR]);for(let i=0;i<=13;i++)VR.push([o[0]+ex*w*i/13,o[1]+ey*w*i/13,gp+.8,1.55,aa,.025,.025,AZR]);muroSeg(o,[o[0]+ex*w,o[1]+ey*w])}
  VR.push([...enL(12.2),gp+2.36,.06,an,4,.06,AZR]);VR.push([...enL(12.2),gp+2.86,.06,an,4,.06,AZR])}
 // --- La Ranita: murete de bloque claro con reja granate, y tejado de ocho faldones con linterna
 {const [a,b,c,d]=LOTE_R,verja=(p,q)=>{recorre([p,q],2.7,(px,py,ex,ey,l)=>{const an=Math.atan2(ey,ex);c0(px,py,-.5,.8,l,.12,PIE,an);c0(px,py,.8,.87,l+.02,.15,HOR,an)});recorre([p,q],5.4,(px,py,ex,ey,l)=>cerca([px-ex*l,py-ey*l],[px+ex*l,py+ey*l],g0(px,py)+.85,1.45,GRA))},e=s=>[b[0]+(c[0]-b[0])*s,b[1]+(c[1]-b[1])*s];
  verja(a,b);verja(b,e(.07));verja(e(.17),c);verja(c,d);verja(d,a);const p=e(.07),q=e(.17),gp=g0(...e(.12)),an=Math.atan2(q[1]-p[1],q[0]-p[0]);for(const o of[p,q]){c0(...o,-.4,2.35,.1,.1,GRA,an,gp);muroSeg([o[0],o[1]-.1],[o[0],o[1]+.1])}
  // cancela abierta hacia dentro
  for(let i=0;i<=9;i++)VR.push([p[0]-i*.2,p[1],gp+.1,1.9,0,.03,.03,GRA]);for(const h of[.12,1.1,1.95])VR.push([p[0]-.9,p[1],gp+h,.05,0,1.8,.04,GRA]);muroSeg(p,[p[0]-1.8,p[1]]);
  const cx=616.9,cy=151.8,K=trozo(cx,cy),y0=g0(cx,cy)+6.75,TJ=lin(.62,.44,.33),pt=(r,i,h)=>{const w=(i+.5)*Math.PI/4;return[cx+Math.cos(w)*r,y0+h,-(cy+Math.sin(w)*r)]};
  for(let i=0;i<8;i++){const l=k=>k*.765,f=(r0,h0,r1,h1)=>{const s=Math.hypot(r0-r1,h1-h0),A=pt(r0,i,h0),B=pt(r0,i+1,h0),C=pt(r1,i+1,h1),D=pt(r1,i,h1);K.t.tri(A,B,C,TJ,[[0,0,1],[l(r0),0,1],[l(r0+r1)/2,s,1]]);if(r1>.1)K.t.tri(A,C,D,TJ,[[0,0,1],[l(r0+r1)/2,s,1],[l(r0-r1)/2,s,1]])};f(15.2,-.15,6,2.5);cara(K,[pt(5.6,i,2.4),pt(5.6,i+1,2.4),pt(5.6,i+1,3.6),pt(5.6,i,3.6)],i%2?CRI:BLA,[Math.cos((i+1)*Math.PI/4),0,-Math.sin((i+1)*Math.PI/4)]);f(6.2,3.55,.05,5.2)}}
 // --- centro de salud: cubos azules que vuelan sobre la grava, marquesina de hormigón en la entrada
 for(const [a,b]of[[[386.7,-611.5],[385.9,-605.5]],[[385.1,-600.5],[384.3,-594.8]],[[383.5,-589.7],[382.8,-584.5]],[[382,-579.3],[381.2,-573.5]],[[380.3,-568],[379.5,-562.5]],[[379.1,-559.3],[378.5,-555.6]],[[371.2,-550.4],[365.9,-548.9]],[[361.2,-547.5],[355.4,-545.9]],[[350.9,-544.9],[344.6,-543.2]]]){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l],g=g0(362,-580),q=(s,o)=>[a[0]+e[0]*l*s+e[1]*o,a[1]+e[1]*l*s-e[0]*o],an=Math.atan2(e[1],e[0]),k=(s,o,y0,y1,w,d,c)=>c0(...q(s,o),y0,y1,w,d,c,an,g);
  const s0=Math.max(g0(...q(.5,.8))-g+.55,.7);k(.5,-1.3,s0,5,l/2+.08,2.1,AZU);for(const h of[2,3.1,4.1])k(.5,.805,h,h+.025,l/2+.08,.004,lin(.35,.46,.76));k(.3,.8,2.7,3.75,l*.24,.03,CRI);k(.3,.8,2.62,2.7,l*.25,.06,HOR);muroSeg(q(0,.8),q(1,.8))}
 {const a=[355.7,-564.7],b=[342.9,-570.4],g=g0(349.3,-567.5),l=14,e=[(b[0]-a[0])/l,(b[1]-a[1])/l],q=(u,o)=>[a[0]+e[0]*u+e[1]*o,a[1]+e[1]*u-e[0]*o],an=Math.atan2(e[1],e[0]);c0(...q(7,2.6),3.75,4.15,7.3,2.5,HOR,an,g);for(const u of[.6,13.4]){c0(...q(u,4.8),-.4,3.8,.15,.15,HOR,an,g);muroSeg(q(u-.15,4.8),q(u+.15,4.8))}}
 // --- tanatorio: porche volado sobre postes finos, con bancos
 {const a=[-44.6,956.1],b=[-38.8,936.6],l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l],g=g0(-41.7,946.4),q=(u,o)=>[a[0]+e[0]*u+e[1]*o,a[1]+e[1]*u-e[0]*o],an=Math.atan2(e[1],e[0]);c0(...q(l/2,1.5),3.2,4.25,l/2+.2,1.5,CRE,an,g);for(const u of[l*.3,l*.7]){c0(...q(u,2.75),-.4,3.25,.07,.07,COL.NG,an,g);muroSeg(q(u-.08,2.75),q(u+.08,2.75))}for(const u of[2.6,l-2.6])t.banco(...q(u,.75),an+Math.PI)}
 // --- centro cívico: frontón sobre la fachada
 {const a=[254.17,193.41],b=[259.63,188.15],l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l],g=g0((a[0]+b[0])/2,(a[1]+b[1])/2)+7.15,K=trozo(...a),P=(u,o,h)=>[a[0]+e[0]*u+e[1]*o,g+h,-(a[1]+e[1]*u-e[0]*o)],h=1.75;cara(K,[P(0,.16,0),P(l,.16,0),P(l/2,.16,h)],lin(.94,.92,.85),[e[1],0,e[0]]);
  for(const s of[0,l]){cara(K,[P(s,.36,-.02),P(l/2,.36,h+.1),P(l/2,-4.5,h+.1),P(s,-4.5,-.02)],lin(.60,.40,.30),[0,1,0]);t.barra([a[0]+e[0]*s+e[1]*.26,a[1]+e[1]*s-e[0]*.26,g],[a[0]+e[0]*l/2+e[1]*.26,a[1]+e[1]*l/2-e[0]*.26,g+h],.1,lin(.88,.85,.76))}}
 t.remata()}
