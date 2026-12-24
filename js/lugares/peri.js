// Parque de la esquina de la avenida de Europa con la avenida del 8 de Marzo, que los vecinos llaman «del Peri», y circuito de educación vial.
// Planta según la ortofoto del IGN y OpenStreetMap; detalles aproximados. Metros desde el Ayuntamiento.
import {lin,azar,dentroDe,conifera} from '../base/piezas.js';
import {taller,marco,MAPA,COL} from '../base/taller.js';
export const NOMBRE='Parque del Peri';
const PL=[[1113.6,-333.2],[1117,-330.6],[1131,-330.9],[1150,-333.5],[1183,-337.8],[1196,-339.4],[1243,-344.9],[1247.6,-346.2],[1214.4,-399.6],[1207.6,-396.2],[1190,-385.8],[1141.5,-356.6],[1115,-340.4]];
// R: marco de la avenida del 8 de Marzo; u hacia el sureste y v hacia el sur, así que el parque queda en v negativa
const R=marco([1141.8,-361.6],[.8556,-.5176]),B1=[[1118.5,-331.6],[1131,-331.9],[1150,-334.5],[1183,-338.7],[1183.2,-343.4],[1164,-342],[1163.6,-340.3],[1150,-338.8],[1134,-337.9],[1131,-334.4],[1119,-333.4]],B2=[[1115.6,-338.8],[1126,-341],[1138,-346],[1146,-353],[1160,-361],[1171.6,-367.5],[1173.2,-371.2],[1170.4,-373.2],[1141.4,-355.7],[1117.4,-341]],B3=[[1180,-372.6],[1185.4,-372.8],[1185.8,-375.6],[1183.4,-380.7],[1178.8,-377.9]];
const VERDE=[[1190.4,-339.8],[1196.4,-340.6],[1194.4,-347],[1185.2,-371.6],[1179.6,-371.4],[1186.8,-353]],JUEGO=[[1166.4,-348.2],[1180,-349.6],[1177.6,-357.8],[1172.4,-359.8],[1161.4,-353.8]];
const VIAL=[[1196.6,-340.6],[1236.6,-345.4],[1207,-394.8],[1186.6,-383],[1186,-372.4],[1194.6,-347.4]],LAZO=[[1198.6,-348.6],[1220,-350.8],[1225,-353.6],[1224.8,-357.6],[1210.6,-382],[1206.6,-385],[1202,-384.2],[1191.4,-377.2],[1189.4,-373],[1195.6,-351.4]],RT=[1203.3,-370.5],RAMAS=[[[1196.8,-353.6],[1207,-361],[1217.2,-368]],[[1212,-350],[1207.4,-361],[1204.6,-366.6]],[[1199.4,-369],[1191.2,-366.8]],[[1207.2,-372.6],[1213.8,-376.6]],[[1201.4,-374.4],[1198.6,-381.6]]];
const E=[R.P(36.4,-4.3),R.P(36.4,-2.9)];
export const enPlaza=(x,y)=>x>1112&&x<1249&&y<-330&&y>-401&&dentroDe(PL,x,y);
export const sinArbol=enPlaza;
export const PALMAS=[[1182.4,-375.6,.98]];
export const CIPRESES=[[1188.4,-364.6,1.15],[1166.4,-366.6,1.2],[1121,-340.4,.95],[1187.4,-351.4,.7]];
export const ARBOLES=[[1162.2,-350,.8],[1181.8,-347.6,.6],[1140.6,-336,.7],[1172,-341,.6],[1191.6,-342.6,.75],[1157.4,-358.4,.6]];
const PIM=[[1189.6,-357.4,1.1],[1178.4,-361.6,.95]],ROJO=[[1163.4,-364.6,1],[1128.6,-332.8,.7]],FAR=[[1184.8,-368.4],[1187.8,-346.2],[1157,-349],[1146,-344.4],[1131.4,-340.4],[1168.4,-362.6],[1197.4,-346],[1186.8,-379.2],[1226.6,-352],[1213.6,-380.4]],ALTAS=[-27,-9,9,27,45];
export function levanta(x){const t=taller(x),{VR,c0,cara,barra,recorre,lienzo,moteado,lamas,banco,papelera,muelle,poste,trozo,alto,muroSeg,movil}=t,x0=1111,y1=-328,aR=Math.atan2(R.e[1],R.e[0]);
 lienzo(MAPA(x0,y1),138,75,movil?8:15,(g,cam,aro)=>{
  // vado rojizo de la entrada, sobre la acera
  cam([R.P(32.6,-2.95),R.P(40.2,-2.95),R.P(39.8,-5),R.P(33,-5)]);g.fillStyle='#b87b6d';g.fill();
  cam(PL);g.save();g.clip();g.fillStyle='#b5a99c';g.fillRect(0,0,138,75);g.save();g.translate(0,20);g.rotate(.11);for(let j=-70;j<200;j++)for(let i=0;i<360;i++){const X=i*.4,Y=j*.4;if(X>88||Y+X*.11>62)continue;const k=.94+.09*azar(i*7+j*3),r=(i%6===0||j%6===0);g.fillStyle=r?`rgb(${196*k|0},${166*k|0},${152*k|0})`:`rgb(${216*k|0},${206*k|0},${194*k|0})`;g.fillRect(X,Y,.385,.385)}g.restore();
  g.fillStyle='#70904f';cam(VERDE);g.fill();
  for(const B of[B1,B2,B3]){cam(B);g.fillStyle='#8d7250';g.fill()}moteado(g,0,0,138,75,2600,['rgba(60,45,25,.10)','rgba(255,240,215,.07)'],.04,.4);
  // zona infantil de caucho azul
  cam(JUEGO);g.save();g.fillStyle='#7fb2d8';g.fill();g.clip();g.fillStyle='#4f86c0';for(const [X,Y,r]of[[1168,-352,2.2],[1175.6,-354.6,2.6],[1171,-358,1.4]]){aro(X,Y,r);g.fill()}g.fillStyle='#e2c34e';aro(1172.4,-350.6,1);g.fill();g.restore();
  // circuito: losa clara, isletas de tierra, calzadas en miniatura y rotonda
  cam(VIAL);g.save();g.clip();g.fillStyle='#d6c49f';g.fillRect(0,0,138,75);g.strokeStyle='rgba(120,100,70,.28)';g.lineWidth=.03;for(let i=80;i<138;i+=.8){g.beginPath();g.moveTo(i,8);g.lineTo(i-14,75);g.stroke()}for(let j=8;j<75;j+=.8){g.beginPath();g.moveTo(70,j-1);g.lineTo(138,j+6);g.stroke()}g.restore();
  g.lineJoin='round';g.lineCap='butt';const via=(w,c,d,l)=>{g.strokeStyle=c;g.lineWidth=w;g.setLineDash(d||[]);if(l!==1){cam(LAZO);g.stroke()}for(const r of RAMAS){cam(r,false);g.stroke()}};
  cam(LAZO);g.fillStyle='#b98f58';g.fill();g.save();g.clip();moteado(g,76,18,42,42,900,['rgba(90,110,45,.20)','rgba(90,60,30,.12)','rgba(255,235,190,.10)'],.05,.5,4);g.restore();
  via(3.05,'#d9d4c8');aro(...RT,4.75);g.fillStyle='#d9d4c8';g.fill();via(2.65,'#5a5c62');aro(...RT,4.5);g.fillStyle='#5a5c62';g.fill();
  g.strokeStyle='#5a5c62';g.lineWidth=2.2;cam([[1207,-346.4],[1218,-347.6]],false);g.stroke();g.strokeStyle='#eceae2';g.lineWidth=.07;for(let i=0;i<7;i++){const X=1207.4+i*1.7;cam([[X,-345.5-(X-1207)*.11],[X-.15,-347.4-(X-1207)*.11]],false);g.stroke()}
  via(.09,'#f0eee6',[.8,.7]);g.setLineDash([.5,.4]);aro(...RT,3.2);g.stroke();g.setLineDash([]);aro(...RT,1.9);g.fillStyle='#d9d4c8';g.fill();aro(...RT,1.65);g.fillStyle='#7c8a4a';g.fill();
  // pasos de peatones
  g.fillStyle='#f2f0ea';for(const [X,Y,a]of[[1210,-349.7,-.1],[1217.6,-370,1.04],[1197.2,-381,.59],[1192.6,-361.4,1.95],[1200.6,-356.4,.63],[1210.2,-374.4,.55]]){g.save();g.translate(X-x0,y1-Y);g.rotate(-a);for(let i=-3;i<=3;i++)g.fillRect(-.6,i*.36-.1,1.2,.2);g.restore()}
  // calle de servicio, con acera rojiza
  cam([[1236.6,-345.4],[1240.2,-345.6],[1209.8,-396.4],[1207,-394.8]]);g.fillStyle='#c09a8c';g.fill();cam([[1240.2,-345],[1247.6,-346.2],[1214.4,-399.6],[1209.8,-396.4]]);g.fillStyle='#77777b';g.fill();moteado(g,95,16,42,56,500,['rgba(255,255,255,.05)','rgba(0,0,0,.05)'],.1,.9,8);g.restore()});
 const an=(ex,ey)=>Math.atan2(ey,ex);
 // muretes claros de los parterres, bordillo amarillo y bolardos
 const MB=lin(.87,.84,.76);for(const B of[B1,B2,B3]){recorre(B,1.5,(X,Y,ex,ey,l)=>{const g=alto(X,-Y);c0(X,Y,-.4,.42+.03*azar(X),l+.03,.11,MB.map(v=>v*(.95+.08*azar(Y))),an(ex,ey),g)},true);B.forEach((p,i)=>muroSeg(p,B[(i+1)%B.length]))}
 recorre([R.P(-34,-2.86),R.P(56,-2.86)],1,(X,Y,ex,ey,l,i,k)=>{const u=-34+k+.5,v=u>32.4&&u<40.4;c0(X,Y,-.2,v?.04:.13,l-.01,.08,v?lin(.68,.42,.36):lin(.84,.66,.26).map(q=>q*(.93+.1*azar(k))),an(ex,ey))});
 for(const u of[34.6,36.4,38.2]){const p=R.P(u,-4.9);c0(...p,-.05,.95,.06,.06,lin(.17,.17,.18),aR);muroSeg([p[0]-.06,p[1]],[p[0]+.06,p[1]])}
 // tapia blanca del extremo y cierre de lamas
 recorre([[1186,-374.6],[1183.8,-381.2]],1.2,(X,Y,ex,ey,l,i,k)=>c0(X,Y,-.4,1.25-.09*k,l+.02,.13,COL.BL,an(ex,ey)));muroSeg([1186,-374.6],[1183.8,-381.2]);
 lamas([R.P(43.6,-7.4),R.P(46.2,-7.4)]);lamas([R.P(53.4,-7.4),R.P(55.8,-7.4)]);lamas([R.P(62.8,-7.2),R.P(64.4,-7)]);lamas([R.P(66.2,-6.8),R.P(74,-5.6)]);lamas([[1197,-341.6],[1226.6,-345.1]]);lamas([[1228.4,-345.3],[1236,-346.2]]);
 {const a=JUEGO;lamas([a[4],a[0],a[1],a[2],a[3]]);const m=k=>[a[3][0]+(a[4][0]-a[3][0])*k,a[3][1]+(a[4][1]-a[3][1])*k];lamas([a[3],m(.42)]);lamas([m(.58),a[4]])}
 // casetas blancas de tejado pardo
 const TJ=lin(.42,.27,.21);for(const [o,W]of[[R.P(49.8,-8.6),3.5],[R.P(59.3,-8.6),3.5],[[1201.4,-342.6],3.9]]){const a=o[1]>-350?-.12:aR,g=alto(o[0],-o[1])+.1,e=[Math.cos(a),Math.sin(a)],q=(u,v,y0,y1,l,w,c)=>c0(o[0]+e[0]*u-e[1]*v,o[1]+e[1]*u+e[0]*v,y0,y1,l,w,c,a,g),D=1.15,V=(u,v,h)=>[o[0]+e[0]*u-e[1]*v,g+h,-(o[1]+e[1]*u+e[0]*v)],K=trozo(...o);q(0,0,-.8,2.3,W,D,COL.BL);for(const s of[-1,1]){cara(K,[V(-W-.2,s*(D+.25),2.24),V(W+.2,s*(D+.25),2.24),V(W+.2,0,2.95),V(-W-.2,0,2.95)],TJ,[0,1,0],[[0,1.4,1],[W*2,1.4,1],[W*2,0,1],[0,0,1]]);q(0,s*(D+.25),2.14,2.26,W+.2,.03,COL.BL);cara(K,[V(s*W,-D,2.3),V(s*W,D,2.3),V(s*W,0,2.9)],COL.BL,[e[0]*s,0,-e[1]*s])}const f=o[1]>-350?-1:1;q(-W*.5,f*D,0,2,.45,.05,TJ);q(W*.35,f*D,1,1.8,.7,.05,lin(.30,.33,.36));const c=[[-W,-D],[W,-D],[W,D],[-W,D]].map(([u,v])=>{const p=V(u,v,0);return[p[0],-p[2]]});c.forEach((p,i)=>muroSeg(p,c[(i+1)%4]))}
 // marquesina verde junto a la calle de servicio
 {const F=marco([1230.6,-360.4],[-.486,-.874]),W=4.7,L=19.6,a=Math.atan2(F.e[1],F.e[0]),gr=lin(.52,.68,.56),h0=Math.max(alto(1230.6,360.4),alto(1221,377.6)),K=trozo(1226,-369),V=(u,v,h)=>{const p=F.P(u,v);return[p[0],h0+h,-p[1]]};for(let i=0;i<=4;i++)for(const v of[-2,W-2]){const p=F.P(i*L/4,v),g=alto(p[0],-p[1]);VR.push([...p,g-.1,h0-g+(v<0?2.95:2.6),a,.1,.1,COL.VE]);muroSeg([p[0]-.05,p[1]],[p[0]+.05,p[1]])}
  for(let i=0;i<4;i++){const u=i*L/4+.08,w=(i+1)*L/4-.08,P=[V(u,-2.2,3),V(w,-2.2,3),V(w,W-1.8,2.62),V(u,W-1.8,2.62)];cara(K,P,gr,[0,1,0]);cara(K,P.map(p=>[p[0],p[1]-.04,p[2]]),gr.map(v=>v*.8),[0,-1,0])}for(const v of[-2.2,W-1.8]){const p=F.P(0,v),q=F.P(L,v),h=h0+(v<0?2.96:2.58);barra([...p,h],[...q,h],.05,COL.VE)}}
 // señales pequeñas del circuito
 for(const [X,Y,c]of[[1195.4,-356.6,COL.RJ],[1209.8,-353.4,COL.AZ],[1213.8,-363.8,COL.RJ],[1208.8,-377.6,COL.AZ],[1196.2,-374.8,COL.RJ],[1222.6,-364.8,COL.AZ]]){poste(X,Y,1.55,.05,COL.ME);const g=alto(X,-Y);t.tubo(X,Y,g,.05,.05,0,1.2,COL.ME,6);c0(X,Y,1.2,1.62,.21,.02,c,azar(X)*3,g);c0(X,Y,1.3,1.52,.12,.026,COL.BL,azar(X)*3,g);muroSeg([X-.05,Y],[X+.05,Y])}
 // juegos: torre con tobogán, balancín y muelles
 {const X=1175,Y=-354.4,g=alto(X,-Y),b=(u,v,y0,y1,l,w,c)=>c0(X+u,Y+v,y0,y1,l,w,c,0,g);for(const i of[-.65,.65])for(const j of[-.65,.65])b(i,j,-.1,2.6,.055,.055,COL.MD);b(0,0,1.15,1.23,.72,.72,COL.MD);for(const j of[-.7,.7])b(0,j,1.3,1.95,.65,.025,j<0?COL.RJ:COL.AM);const K=trozo(X,Y),V=(u,v,h)=>[X+u,g+h,-(Y+v)];for(const s of[-1,1])t.doble(K,[V(-.85,s*.85,2.5),V(.85,s*.85,2.5),V(.85,0,3.15),V(-.85,0,3.15)],COL.AZ);t.doble(K,[V(-.7,-.28,1.2),V(-.7,.28,1.2),V(-3,.28,.2),V(-3,-.28,.2)],COL.AM);for(const j of[-.28,.28])t.doble(K,[V(-.7,j,1.2),V(-3,j,.2),V(-3,j,.42),V(-.7,j,1.46)],COL.RJ);for(let i=0;i<4;i++)b(.85+.14*i,0,.86-i*.25,.92-i*.25,.06,.32,COL.MD);muroSeg([X-3,Y],[X+1.3,Y]);muelle(1167.4,-352.4,COL.RJ,.5);muelle(1170,-350.6,COL.AZ,1.8);barra([1169.2,-356.8,alto(1169.2,356.8)+.35],[1171.8,-355.6,alto(1171.8,355.6)+.75],.06,COL.RJ);c0(1170.5,-356.2,0,.5,.1,.1,COL.NG);muroSeg([1169.2,-356.8],[1171.8,-355.6])}
 for(const [X,Y,a]of[[1140,-342.4,-.35],[1150,-347.6,2.6],[1158,-343.4,-.1],[1170,-345,-.1],[1160,-356.4,2.6],[1184.4,-356,1.95],[1176,-367.6,.5],[1125,-336.8,-.1]])banco(X,Y,a+Math.PI,COL.MD);for(const [X,Y]of[[1142.4,-343.6],[1172.4,-345.4],[1174.8,-370.2]])papelera(X,Y);
 {const X=1130.4,Y=-350.9;c0(X,Y,.08,1.3,.75,.5,COL.VE,aR);c0(X,Y,1.3,1.42,.7,.44,COL.VE.map(v=>v*1.3),aR);muroSeg([X-.7,Y],[X+.7,Y])}
 conifera({escena:x.escena,trozo,caja:x.caja,alto},[[1125.6,-342.6,7.6,2.3],[1133,-346.6,8.2,2.4],[1139.4,-351.4,8.8,2.6],[1146.6,-355.6,7.8,2.4],[1152.4,-358.8,6.6,2.1],[1146,-336.6,6.6,2.2],[1155,-337.8,5.8,1.9]],[.33,.44,.30]);for(const [X,Y]of[[1125.6,-342.6],[1133,-346.6],[1139.4,-351.4],[1146.6,-355.6],[1152.4,-358.8],[1146,-336.6],[1155,-337.8]])muroSeg([X-.2,Y],[X+.2,Y]);
 t.remata()}
export function arbolado({planta,une,cil,cj,bola,mH,luzFarola,Ne,alto,movil,cMu}){const fija=(x,y,r)=>cMu.pon(x,y,x,y,[x-r,y,x+r,y]),TR=lin(.36,.29,.22),pon=(L,r)=>L.map(([x,y,s=1])=>{fija(x,y,r);return[x,alto(x,-y)-.05,-y,x*3.1,s]});
 // falso pimentero
 {const P=[lin(.44,.53,.30),lin(.51,.60,.36),lin(.36,.46,.25)],q=[cil(.2,.34,2.4,0,1.2,0,TR,7),bola(1.9,0,4.7,0,P[2],1,.85)];for(const [x,y,z,r]of[[1.5,4.4,.4,1.4],[-1.4,4.5,.9,1.4],[.2,4.3,-1.6,1.3],[0,5.7,0,1.3]])q.push(bola(r,x,y,z,P[0],1,.9));for(let i=0;i<110;i++){const a=i*2.4,r=1.3+1.6*Math.sqrt(azar(i)),l=1+1.6*azar(i+7),y=4.5-.5*azar(i+3);q.push(cil(.14,.02,l,Math.cos(a)*r,y-l/2,Math.sin(a)*r,P[i%3],3))}planta(une(q),pon(PIM,.3),mH,true,{max:movil?160:400})}
 // ciruelo de hoja rojiza
 {const C=[lin(.42,.16,.17),lin(.50,.20,.19),lin(.34,.13,.15)],q=[];for(let i=0;i<5;i++){const a=i*1.26;q.push(cil(.05,.09,1.9,Math.cos(a)*.22,.9,Math.sin(a)*.22,TR,5))}for(let i=0;i<34;i++){const a=i*2.4,r=1.75*Math.sqrt(azar(i)),y=1.9+2.3*azar(i+5);q.push(bola(.38+.25*azar(i+9),Math.cos(a)*r*(1.15-y*.09),y,Math.sin(a)*r*(1.15-y*.09),C[i%3],0,.85))}planta(une(q),pon(ROJO,.25),mH,true,{max:movil?160:400})}
 // palmitos al pie de la palmera
 {const q=[],V1=lin(.33,.47,.20),V2=lin(.42,.55,.26);for(let i=0;i<30;i++){const a=i*2.4,k=.1+1.2*azar(i+2),c=Math.cos(k),z=Math.sin(k),mete=(g,x,y)=>q.push(g.translate(x,y,0).rotateY(-a));mete(cil(.014,.02,.8,0,.4,0,V1,3).rotateZ(k-1.5708),0,.75);for(let j=-4;j<=4;j++){const l=.78-.022*j*j;mete(cil(.004,.045,l,0,l/2,0,j%2?V1:V2,3).scale(1,1,.35).rotateX(j*.24).rotateZ(k-1.5708-.12*Math.abs(j)*.5),c*.78,.75+z*.78)}}q.push(cil(.16,.2,.9,0,.4,0,TR,7));planta(une(q),pon([[1180.8,-375,1],[1183.6,-374.2,1.15],[1183.2,-378,1.05],[1181,-377.4,.8]],.25),mH,true,{max:movil?90:220})}
 // setos y matas
 {const B=[1,1,1],L=[],mete=(P,n,s,k)=>{const X=P.map(p=>p[0]),Y=P.map(p=>p[1]),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y);for(let i=0,j=0;j<n&&i<1500;i++){const x=a+(b-a)*azar(i+k),y=c+(d-c)*azar(i*1.7+k+.4);if(!dentroDe(P,x,y))continue;j++;L.push([x,y,s*(.7+.55*azar(i+9)),j%5===1?2:j%7===3?3:0])}};mete(B1,movil?60:95,1.05,1);mete(B2,movil?55:85,1.1,5);mete(B3,6,1.1,8);
  for(let i=0;i<13;i++){const k=i/12;L.push([1179.4+3.9*k,-377.7-2.4*k,.62,1])}for(let i=0;i<5;i++)L.push([RT[0]-.8+i*.4,RT[1]+(i%2)*.7-.3,.5,1]);L.push([1186.6,-369.6,1.5,3]);const T=x=>x;
  const V=[lin(.26,.38,.15),lin(.42,.60,.14),lin(.33,.46,.22),lin(.40,.30,.16)],g=c=>une([bola(.62,0,.42,0,c,1,.85),bola(.42,.42,.4,.22,c.map(v=>v*.8),1),bola(.4,-.36,.46,-.26,c.map(v=>v*1.15),1)]);V.forEach((c,k)=>{const M=L.filter(o=>o[3]===k);if(M.length)planta(g(c),M.map(([x,y,s])=>[x,alto(x,-y)-.02,-y,x*3+y,s]),mH,true,{max:movil?90:210})})}
 // farolas: bajas en el parque, altas de brazo en la acera de la avenida
 const L=pon(FAR,.07),H=ALTAS.map(u=>{const p=R.P(u,-3.5);fija(...p,.1);return[p[0],alto(p[0],-p[1]),-p[1],Math.atan2(R.f[1],R.f[0]),1]}),GR=[.42,.45,.46];
 planta(une([cil(.045,.065,3.6,0,1.8,0,GR,8),cil(.26,.1,.28,0,3.74,0,[.92,.90,.82],10),cil(.28,.28,.05,0,3.9,0,GR,10)]),L,luzFarola(),true,{max:movil?170:330});
 planta(une([cil(.05,.1,7.6,0,3.8,0,GR,8),cj(1.5,.07,.07,.7,7.62,0,GR),cj(.7,.09,.24,1.5,7.62,0,GR),cj(.55,.03,.18,1.5,7.56,0,[.92,.90,.82])]),H,luzFarola(),true,{max:movil?200:380});return[...L,...H]}
