// San José de la Montaña, «el Asilo», en la avenida de la Paz: iglesia de 1930 con torre y cúpula, porche, reja y entrada del colegio.
// Planta del Catastro y de la ortofoto del IGN; aspecto según fotos publicadas por el Ayuntamiento y postales antiguas. Alturas a ojo.
import * as T from 'three';
import {lin,azar} from '../base/piezas.js';
import {taller,marco,COL} from '../base/taller.js';
// u: a lo largo de la calle desde la esquina de la torre; v: hacia la calle
const F=marco([421,-19.5],[.608,-.794]),{P}=F,an=Math.atan2(-.794,.608),LA=24.8,FO=11,TO=4.3,ALTO=9.9;
export const LISO=[ALTO,lin(.93,.91,.86)];
export const ARBOLES=[8.4,13,17.8,22.6].map(u=>[...P(u,1.35),.5]);
const id=b=>b.id===20015;
// el Catastro da toda la manzana en una pieza: aquí se separa la iglesia del resto
const TROZOS=[
 {F:3,ty:'sanjose',R:[[421,-19.5],[436.1,-39.2],[444.8,-32.5],[429.7,-12.8]],fl:'0000',puerta:0,raso:1},
 {F:1,R:[[436.1,-39.2],[440.3,-44.7],[447.1,-39.2],[447.4,-39.6],[443.2,-33.7]],fl:'01000',puerta:0},
 {F:1,R:[[444,-50],[446.4,-53.3],[453.4,-48.2],[450.9,-44.8]],fl:'0000',puerta:-1},
 {F:2,raso:1,R:[[446.4,-53.3],[465.7,-79.6],[473.5,-73.7],[477.1,-74.8],[479.8,-72.3],[466.3,-54.4],[450.9,-44.8],[453.4,-48.2]],fl:'02222000',puerta:-1},
 {F:2,raso:1,R:[[450.9,-44.8],[466.3,-54.4],[483.1,-42.8],[478.7,-36.7],[476,-38.8],[474.4,-36.1],[471.7,-38.2],[460.6,-21.9],[443.2,-33.7],[447.4,-39.6]],fl:'0222222000',puerta:-1},
 {F:2,raso:1,R:[[443.2,-33.7],[458.6,-23.1],[454.9,-16.3],[449.5,-2.3],[447.9,.9],[440.2,-4.7],[443.2,-8.3],[441.2,-9.4],[438.2,-5.9],[429.7,-12.8],[444.8,-32.5]],fl:'00022222000',puerta:-1},
 {F:2,raso:1,R:[[454.9,-16.3],[470.2,-5],[483.3,-23.3],[490.9,-17.4],[474.3,5.1],[471,3.4],[464.3,13.4],[457.1,8.3],[460.1,4.4],[457.8,3.1],[455,6.4],[452.6,4.4],[454.5,.8],[449.5,-2.3]],fl:'22022222222220',puerta:-1}];
export const parte=ed=>{const k=ed.findIndex(id);if(k<0)return;const b=ed[k];ed.splice(k,1,...TROZOS.map((t,i)=>({...b,ty:'',est:0,tj:i>3?0xb58a70:0xa99c86,blanca:1,...t,R:[t.R],id:20901+i})))};
// el mapa marca como colegio también la acera: se recorta a la línea de fachada
export const areas=l=>{const a=l.find(a=>a.k==='school'&&Math.hypot(a.p[0][0]-416.5,a.p[0][1]+22.4)<.3);if(a)a.p=[[421.2,-19.5],[440.5,-44.7],[444.2,-50],[465.7,-79.4],[480,-72],[491,-17],[464,13.4],[438,-5.9]]};
export function levanta(x){const t=taller(x),{c0,cara,barra,tubo,banco,VR,trozo}=t,{escena,caja,alto,muroSeg,movil}=x,px=movil?26:46,LD='#b5683f',LD2='#d79a6c',CAL='#efeae0',ZO='#98938b',TJ=lin(.66,.40,.28),LAD=lin(.69,.40,.26),BL=lin(.92,.90,.85),b0=(([X,Y])=>alto(X,-Y))(P(LA/2+.01,0)),A=ALTO;
 const lienzo=(w,h,f,q=px)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*q);c.height=Math.ceil(h*q);const g=c.getContext('2d');g.setTransform(q,0,0,-q,0,h*q);f(g);const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=8;return m};
 const plano=(L,map)=>{const p=[],uv=[];for(const C of L)for(const i of[0,1,2,0,2,3]){const [a,b,h,s,r]=C[i],[X,Y]=P(a,b);p.push(X,h,-Y);uv.push(s,r)}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.computeVertexNormals();const m=new T.Mesh(G,new T.MeshLambertMaterial({map,side:T.DoubleSide}));m.receiveShadow=true;m.castShadow=!movil;escena.add(m)};
 // trama de ladrillo y arcos apuntados
 const tr=document.createElement('canvas');tr.width=tr.height=64;{const g=tr.getContext('2d');g.fillStyle='#d9b594';g.fillRect(0,0,64,64);for(let j=0;j<8;j++)for(let i=-1;i<3;i++){const k=.88+.24*azar((i+3)%2+j*7);g.fillStyle=`rgb(${184*k|0},${104*k|0},${64*k|0})`;g.fillRect(i*32+(j%2)*16+1,j*8+1,30,6)}}
 const lad=g=>{const p=g.createPattern(tr,'repeat');p.setTransform(new DOMMatrix().scale(1/110));return p};
 const oj=(g,u,w,y,h,f=w*.95)=>{const r=(w*w/4+f*f)/w,a=Math.asin(Math.min(1,f/r));g.beginPath();g.moveTo(u-w/2,y);g.lineTo(u-w/2,y+h-f);g.arc(u-w/2+r,y+h-f,r,Math.PI,Math.PI-a,true);g.arc(u+w/2-r,y+h-f,r,a,0,true);g.lineTo(u+w/2,y);g.closePath()};
 const aro=(g,z,...a)=>{oj(g,...a);g.lineWidth=z;g.strokeStyle=lad(g);g.stroke()};
 const reja=(g,u,w,y,h)=>{oj(g,u,w,y,h);g.fillStyle='#39424a';g.fill();g.save();oj(g,u,w,y,h);g.clip();g.strokeStyle='#8d8577';g.lineWidth=.045;for(let i=-3;i<4;i++)for(const s of[-1,1]){g.beginPath();g.moveTo(u+i*w/2.5,y);g.lineTo(u+i*w/2.5+s*h*.5,y+h);g.stroke()}g.restore()};
 const cal=(g,L,h,zo=1.5)=>{g.fillStyle=CAL;g.fillRect(0,0,L,h);for(let i=0;i<L*5;i++){g.fillStyle=i%2?'rgba(120,105,85,.035)':'rgba(255,255,250,.10)';g.beginPath();g.ellipse(L*azar(i+h),h*azar(i+.3),.2+.8*azar(i+.6),.1+.5*azar(i+.8),0,0,7);g.fill()}g.fillStyle=ZO;g.fillRect(0,0,L,zo);g.fillStyle='rgba(70,65,60,.35)';for(let i=0;i<L/1.1;i++)g.fillRect(i*1.1,0,.025,zo);g.fillRect(0,zo-.62,L,.025);const G=g.createLinearGradient(0,h-1.4,0,h);G.addColorStop(0,'rgba(80,60,40,0)');G.addColorStop(1,'rgba(80,60,40,.14)');g.fillStyle=G;g.fillRect(0,h-1.4,L,1.4)};
 const quina=(g,u,y,h)=>{for(let i=0;i<h/.42;i++){const w=i%2?.62:.4;g.fillStyle=lad(g);g.fillRect(u?u-w:0,y+i*.42,w,.42)}};
 const cornisa=(g,L,h)=>{g.fillStyle=lad(g);g.fillRect(0,h-.55,L,.55);for(let i=0;i<L/.36;i++)g.fillRect(i*.36,h-.82,.18,.28)};
 const Y0=1.1,H=A+Y0; // el paño baja 1,1 m más que la acera de su mitad
 // fachada de la calle: base de la torre, portada y cuatro tramos
 const nB=5,wB=(LA-TO-.3)/nB,calle=lienzo(LA,H,g=>{cal(g,LA,H,Y0+1.35);quina(g,0,Y0,A);g.fillStyle=lad(g);g.fillRect(TO-.42,0,.42,H);
  for(let i=0;i<nB;i++){const u=TO+wB*(i+.5);aro(g,.34,u,wB-.42,Y0-.3,A-1.25,2.9);g.fillStyle=lad(g);g.fillRect(u+wB/2-.1,Y0,.2,A-4.2);
   if(i){oj(g,u,1.62,Y0+3.9,3.65);g.fillStyle=lad(g);g.fill();reja(g,u,1.02,Y0+4.15,3.05)}
   else{oj(g,u,3.1,0,Y0+6,2.5);g.fillStyle=lad(g);g.fill();oj(g,u,2.5,0,Y0+5.45,2.1);g.fillStyle=CAL;g.fill();oj(g,u,2.05,0,Y0+4.95,1.8);g.fillStyle='#74431f';g.fill();g.save();oj(g,u,2.05,0,Y0+4.95,1.8);g.clip();g.strokeStyle='#45240f';g.lineWidth=.05;for(const s of[-1,0])for(let j=0;j<4;j++)g.strokeRect(u+.12+s*1.0,Y0+.25+j*1.05,.76,.85);g.fillStyle='#3a1e0d';g.fillRect(u-.025,0,.05,9);g.restore();aro(g,.07,u,.6,Y0+6.6,1.3)}}
  // ventanuco de la base de la torre
  reja(g,TO/2-.1,.5,Y0+3.6,1.5);aro(g,.14,TO/2-.1,.62,Y0+3.55,1.7);cornisa(g,LA,H)});
 plano([[[0,.12,b0-Y0,0,0],[LA+.1,.12,b0-Y0,1,0],[LA+.1,.12,b0+A,1,1],[0,.12,b0+A,0,1]]],calle);
 // testero hacia el colegio: arco ciego y cuatro ventanas altas; el otro testero, liso
 const test=lienzo(FO,H,g=>{cal(g,FO,H,Y0+1.35);quina(g,0,Y0,A);aro(g,.34,3.1,4.3,Y0+2,A-3.4,3);for(let i=0;i<4;i++){const u=7.3+i*.78;oj(g,u,.6,Y0+6.9,1.25);g.fillStyle=lad(g);g.fill();reja(g,u,.36,Y0+7.05,.95)}cornisa(g,FO,H)});
 const lis=lienzo(FO,H,g=>{cal(g,FO,H,Y0+1.35);quina(g,FO,Y0,A);cornisa(g,FO,H)},movil?14:24);
 plano([[[LA+.1,.12,b0-Y0,0,0],[LA+.1,-FO,b0-Y0,1,0],[LA+.1,-FO,b0+A,1,1],[LA+.1,.12,b0+A,0,1]]],test);plano([[[-.1,-FO,b0-Y0,0,0],[-.1,.12,b0-Y0,1,0],[-.1,.12,b0+A,1,1],[-.1,-FO,b0+A,0,1]]],lis);
 const cj=(u,v,y0,y1,a,b,c)=>{const [X,Y]=P(u,v);caja(trozo(X,Y),X,Y,b0+y0,b0+y1,F.e[0],F.e[1],a,b,c)};
 cj(LA/2,.1,A,A+.16,LA/2+.35,.36,TJ);cj(LA/2,.06,A+.16,A+.42,LA/2+.2,.18,LAD);for(const u of[-.02,LA+.02]){cj(u,-FO/2,A,A+.16,.36,FO/2+.2,TJ);cj(u,-FO/2,A+.16,A+.42,.18,FO/2+.1,LAD)}cj(LA/2,-FO,A-.4,A+.42,LA/2,.12,LAD);
 // prisma de n caras con textura repetida por cara; e0 y e1, radios
 const faro=(u,v,n,r0,r1,y0,y1,map,g0=Math.PI/n)=>{const [X,Y]=P(u,v),p=[],uv=[];for(let i=0;i<n;i++){const q=(j,r,y)=>{const a=an+g0+j/n*6.28319;return[X+Math.cos(a)*r,b0+y,-(Y+Math.sin(a)*r)]};const C=[[q(i,r0,y0),0,0],[q(i+1,r0,y0),1,0],[q(i+1,r1,y1),1,1],[q(i,r1,y1),0,1]];for(const k of[0,1,2,0,2,3]){p.push(...C[k][0]);uv.push(C[k][1],C[k][2])}}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.computeVertexNormals();if(n>12)lisa(G,X,Y);const m=new T.Mesh(G,new T.MeshLambertMaterial({map,side:T.DoubleSide}));m.castShadow=true;escena.add(m)};
 const lisa=(G,X,Y)=>{const p=G.attributes.position,n=G.attributes.normal;for(let i=0;i<p.count;i++){const a=p.getX(i)-X,b=p.getZ(i)+Y,h=n.getY(i),l=Math.hypot(a,b)||1,k=Math.sqrt(Math.max(0,1-h*h));n.setXYZ(i,a/l*k,h,b/l*k)}};
 const vidriada=(c1,c2,c3)=>lienzo(2,2,g=>{g.fillStyle=c1;g.fillRect(0,0,2,2);for(let j=0;j<16;j++)for(let i=0;i<14;i++){const k=azar(i+j*15.3);g.fillStyle=(i+j)%4===0?c3:k<.5?c1:c2;g.beginPath();g.arc(i*.145+(j%2)*.07,j*.13+.04,.074,0,7);g.fill();g.fillStyle='rgba(20,30,40,.22)';g.fillRect(i*.145,j*.13,.145,.018)}},movil?48:80);
 // --- torre: cuerpo cuadrado hasta la cornisa, campanario de ocho caras y chapitel vidriado
 {const u=TO/2,v=-TO/2+.05,r=2.0,m=2*r*Math.sin(Math.PI/8);cj(u,v,A-.2,A+1.25,TO/2+.1,TO/2+.1,BL);cj(u,v,A+1.1,A+1.35,TO/2+.24,TO/2+.24,LAD);
  const Y1=A+1.35,h=4.1,cam=lienzo(m,h,g=>{g.fillStyle=CAL;g.fillRect(0,0,m,h);g.fillStyle=lad(g);for(const s of[0,m-.2])g.fillRect(s,0,.2,h);g.fillRect(0,0,m,.35);g.fillRect(0,h-.75,m,.75);oj(g,m/2,1.12,.55,2.6,.75);g.fillStyle=lad(g);g.fill();oj(g,m/2,.78,.55,2.35,.6);g.fillStyle='#2b2622';g.fill();g.fillStyle='#8a6a34';g.beginPath();g.moveTo(m/2-.3,1.2);g.quadraticCurveTo(m/2-.18,1.45,m/2-.17,1.85);g.arc(m/2,1.85,.17,Math.PI,0,true);g.quadraticCurveTo(m/2+.18,1.45,m/2+.3,1.2);g.fill();g.fillStyle='#4a3420';g.fillRect(m/2-.34,2.03,.68,.13);g.fillStyle='#2e7f78';for(let i=0;i<5;i++)g.fillRect(.22+i*(m-.44)/5+.03,h-.52,(m-.44)/5-.08,.2)});
  faro(u,v,8,r,r,Y1,Y1+h,cam);faro(u,v,8,r+.28,r+.28,Y1+h,Y1+h+.26,lienzo(1,.3,g=>{g.fillStyle=lad(g);g.fillRect(0,0,1,.3)}));faro(u,v,8,r+.28,.2,Y1+h+.26,Y1+h+.3,lienzo(1,1,g=>{g.fillStyle=LD2;g.fillRect(0,0,1,1)},8));
  const [X,Y]=P(u,v);for(let i=0;i<8;i++){const a=an+Math.PI/8+i*Math.PI/4,q=[X+Math.cos(a)*(r+.08),Y+Math.sin(a)*(r+.08)];tubo(...q,b0+Y1+h+.26,.13,.13,0,.55,BL,6);tubo(...q,b0+Y1+h+.26,.17,0,.55,1,LAD,6)}
  faro(u,v,8,r-.05,.5,Y1+h+.28,Y1+h+2.3,vidriada('#2d6f66','#3f8f84','#d9c27a'));tubo(X,Y,b0+Y1+h+2.3,.42,.38,0,.85,BL,8);tubo(X,Y,b0+Y1+h+2.3,.55,.04,.85,1.9,lin(.18,.42,.40),8);const g1=b0+Y1+h+4.1;barra([X,Y,g1],[X,Y,g1+1.2],.035,COL.NG);barra([X-F.e[0]*.32,Y-F.e[1]*.32,g1+.8],[X+F.e[0]*.32,Y+F.e[1]*.32,g1+.8],.03,COL.NG)}
 // --- cúpula sobre tambor, con linterna
 {const u=18.8,v=-6,n=24,r=3.1,[X,Y]=P(u,v),tam=lienzo(2.44,3,g=>{g.fillStyle=CAL;g.fillRect(0,0,2.44,3);oj(g,1.22,.95,.7,1.75);g.fillStyle=lad(g);g.fill();reja(g,1.22,.6,.8,1.4);g.fillStyle=lad(g);g.fillRect(0,2.62,2.44,.38);for(let i=0;i<9;i++)g.fillRect(i*.272,2.46,.136,.17)});
  // cada ventana del tambor ocupa tres de las veinticuatro caras
  {const p=[],uv=[];for(let i=0;i<n;i++){const q=(j,y)=>{const a=an+j/n*6.28319;return[X+Math.cos(a)*r,b0+y,-(Y+Math.sin(a)*r)]},C=[[q(i,A-.1),i%3/3,0],[q(i+1,A-.1),(i%3+1)/3,0],[q(i+1,A+3),(i%3+1)/3,1],[q(i,A+3),i%3/3,1]];for(const k of[0,1,2,0,2,3]){p.push(...C[k][0]);uv.push(C[k][1],C[k][2])}}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.computeVertexNormals();lisa(G,X,Y);const m=new T.Mesh(G,new T.MeshLambertMaterial({map:tam}));m.castShadow=true;escena.add(m)}
  tubo(X,Y,b0,r+.32,r+.32,A+3,A+3.16,TJ,n);const te=vidriada('#dcd8cc','#c9c6bd','#4d7f9c');const E=[[r+.12,3.16],[r*.93,3.72],[r*.76,4.3],[r*.5,4.82],[.62,5.1]];for(let i=0;i<E.length-1;i++)faro(u,v,n,E[i][0],E[i+1][0],A+E[i][1],A+E[i+1][1],te,0);
  tubo(X,Y,b0+A+5.05,.58,.55,0,1.2,BL,10);tubo(X,Y,b0+A+5.05,.72,.72,1.2,1.32,LAD,10);tubo(X,Y,b0+A+5.05,.66,.05,1.32,2.1,lin(.32,.48,.58),10);barra([X,Y,b0+A+7.1],[X,Y,b0+A+8],.03,COL.NG)}
 // --- porche bajo de teja, reja del patio y entrada del colegio
 const suelo=u=>{const [X,Y]=P(u,.3);return alto(X,-Y)},pu=(u,w,y0,y1,k,g,o=.17)=>{const [X,Y]=P(u,o);c0(X,Y,y0,y1,w/2,.05,k,an,g)};
 {const uA=LA+.2,uB=31.65,g0=suelo((uA+uB)/2),m=(uA+uB)/2,w=(uB-uA)/2;c0(...P(m,.1),-.8,3.3,w,.08,BL,an,g0);c0(...P(m,.16),-.8,1,w,.05,lin(.62,.60,.57),an,g0);
  for(const u of[uA+.25,uB-.25])c0(...P(u,.2),-.6,3.3,.25,.08,LAD,an,g0);c0(...P(m,.3),3.3,3.52,w+.15,.45,TJ,an,g0);pu(uA+1.7,1.15,-.1,2.55,COL.NG,g0);pu(uA+1.7,.95,.1,2.4,lin(.80,.83,.84),g0,.2);for(const s of[-.24,.24])pu(uA+1.7+s,.05,.1,2.45,COL.NG,g0,.23);pu(uA+1.7,1,1.3,1.36,COL.NG,g0,.23);
  pu(uA+4.3,1.9,1.1,2.5,LAD,g0);pu(uA+4.3,1.6,1.22,2.38,lin(.20,.24,.27),g0,.2);for(let i=0;i<9;i++)c0(...P(uA+3.55+i*.187,.27),1.2,2.4,.014,.014,COL.NG,an,g0)}
 {// de la esquina del porche a la entrada: pilar, cancela abierta, pilar y murete con reja
  const a=[440.3,-44.7],b=[444,-50],l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l],W=s=>[a[0]+e[0]*s,a[1]+e[1]*s],aa=Math.atan2(e[1],e[0]),g0=alto(...(([X,Y])=>[X,-Y])(W(l/2)));
  for(const s of[.4,2.95]){c0(...W(s),-.5,2.75,.3,.3,BL,aa,g0);for(const z of[-.24,.24])c0(...W(s+z),-.5,2.75,.08,.33,LAD,aa,g0);c0(...W(s),2.75,2.9,.4,.4,TJ,aa,g0);c0(...W(s),2.9,3.05,.24,.24,TJ,aa,g0);muroSeg(W(s-.3),W(s+.3))}
  c0(...W((3.2+l)/2),-.5,.95,(l-3.2)/2,.13,BL,aa,g0);c0(...W((3.2+l)/2),.95,1.03,(l-3.2)/2,.17,LAD,aa,g0);const nr=Math.round((l-3.3)/.14);for(let i=0;i<=nr;i++)VR.push([...W(3.3+(l-3.4)*i/nr),g0+1,1.35,aa,.022,.022,COL.NG]);for(const h of[1.15,2.2])VR.push([...W((3.2+l)/2),g0+h,.04,aa,l-3.2,.03,COL.NG]);muroSeg(W(3.2),W(l));
  // hoja de la cancela, abierta hacia dentro
  const h0=W(.72),n=[-e[1],e[0]];for(let i=0;i<=8;i++)VR.push([h0[0]+n[0]*i*.13,h0[1]+n[1]*i*.13,g0+.08,2.2,aa,.022,.022,COL.NG]);for(const z of[.1,1.1,2.2])VR.push([h0[0]+n[0]*.52,h0[1]+n[1]*.52,g0+z,.05,aa+Math.PI/2,1.06,.03,COL.NG]);muroSeg(h0,[h0[0]+n[0]*1.06,h0[1]+n[1]*1.06]);
  // entrada con placa roja
  const c=[446.1,-53.1],L2=Math.hypot(c[0]-b[0],c[1]-b[1]),f=marco(b,[(c[0]-b[0])/L2,(c[1]-b[1])/L2]),a2=Math.atan2(f.e[1],f.e[0]),K=(u,w,y0,y1,k,o=.12)=>c0(...f.P(u,o),y0,y1,w/2,.05,k,a2,g0);
  K(L2/2,L2,-.6,4.1,BL,.06);for(const u of[.3,L2-.3])K(u,.55,-.6,4.1,LAD);c0(...f.P(L2/2,.2),4.1,4.32,L2/2+.2,.45,TJ,a2,g0);K(L2/2,1.95,-.1,2.75,LAD,.13);K(L2/2,1.7,-.1,2.62,COL.NG,.16);for(const s of[-1,1])for(let j=0;j<4;j++)K(L2/2+s*.41,.7,.12+j*.62,.62+j*.62,lin(.78,.81,.82),.19);
  const pl=lienzo(2.2,.72,g=>{g.fillStyle='#a3231f';g.fillRect(0,0,2.2,.72);g.save();g.scale(1,-1);g.fillStyle='#f4efe6';g.textAlign='center';g.font='italic 600 .27px Alegreya,Georgia,serif';g.fillText('San José',1.1,-.42);g.fillText('de la Montaña',1.1,-.14);g.restore()},movil?60:110),q=(s,h)=>{const [X,Y]=f.P(s,.2);return[X,g0+h,-Y]},G=new T.BufferGeometry(),C=[[q(L2/2-1.1,3.05),0,0],[q(L2/2+1.1,3.05),1,0],[q(L2/2+1.1,3.77),1,1],[q(L2/2-1.1,3.77),0,1]],p=[],uv=[];for(const k of[0,1,2,0,2,3]){p.push(...C[k][0]);uv.push(C[k][1],C[k][2])}G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.computeVertexNormals();escena.add(new T.Mesh(G,new T.MeshLambertMaterial({map:pl,side:T.DoubleSide})))}
 // bolardos de la acera
 for(let u=5.5;u<LA;u+=2.3){const [X,Y]=P(u,1.9);VR.push([X,Y,alto(X,-Y)-.1,.9,an,.1,.1,COL.NG]);muroSeg([X-.05,Y],[X+.05,Y])}
 t.remata()}
