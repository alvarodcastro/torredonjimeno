// Fachadas de los sitios con punto de información, dibujadas a mano mirando fotos públicas del Catastro.
// Cada lienzo se pinta con código, en metros: u avanza por la pared, y sube desde la acera.
import * as T from 'three';
const lin=(r,g,b)=>new T.Color().setRGB(r,g,b,T.SRGBColorSpace).toArray(),azar=n=>{const s=Math.sin(n*127.1+3.7)*43758.5453;return s-Math.floor(s)},Z=[0,0,0];
const dentroDe=(R,x,y)=>{let c=false;for(let i=0,j=R.length-1;i<R.length;j=i++){const a=R[i],b=R[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const TIPOS=[['teatro',360,-62],['piedad',172,-65],['victoria',-70,238]];
export const LISOS={teatro:[8.4,lin(.82,.64,.46)],piedad:[9.6,lin(.82,.71,.54)],victoria:[8.4,lin(.93,.86,.66)]};
export const clasifica=ed=>{for(const b of ed)for(const [t,x,y] of TIPOS)if((t==='teatro'||b.ty==='convento')&&dentroDe(b.R[0],x,y))b.ty=t};

const CREMA='#e9dfc6',CREMA2='#cfc2a3',ROJO='#7a2b26',VID='#2a343b',MAD='#4a2a1a',ROSA='#c08a6c',Cr=lin(.90,.86,.76),Ro=lin(.37,.13,.12),Rs=lin(.75,.54,.42),Te=lin(.62,.38,.26),Pi=lin(.70,.64,.53);
// --- tramas que se repiten: ladrillo, tapial entre verdugadas, mampostería
const tela=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tono=(r,g,b,v)=>`rgb(${r*v|0},${g*v|0},${b*v|0})`;
const ladrillo=(r,g,b)=>tela(240,240,(c)=>{c.fillStyle=tono(r,g,b,1.1);c.fillRect(0,0,240,240);for(let j=0;j<60;j++)for(let i=-1;i<20;i++){c.fillStyle=tono(r,g,b,.86+.2*azar((i+20)%20+j*31));c.fillRect(i*12+(j%2)*6,j*4,11,3)}});
const tapial=()=>tela(480,240,c=>{c.fillStyle='#b98f70';c.fillRect(0,0,480,240);for(let j=0;j<60;j++)for(let i=-1;i<40;i++){c.fillStyle=tono(192,138,102,.84+.26*azar((i+40)%40+j*53));c.fillRect(i*12+(j%2)*6,j*4,11,3)}
 for(let f=0;f<4;f++)for(let i=-1;i<4;i++){const v=.93+.12*azar(f*7+(i+4)%4),x=i*120+(f%2)*60+10,y=f*60+12;c.fillStyle=tono(220,196,154,v);c.fillRect(x,y,100,46);for(let n=0;n<34;n++){c.fillStyle=tono(208,182,138,.8+.4*azar(n+f*50+((i+4)%4)*200));c.globalAlpha=.35;c.fillRect(x+azar(n*3+f)*92,y+azar(n*5+i+9)*42,8,3)}c.globalAlpha=1}});
const mamposteria=()=>tela(240,240,c=>{c.fillStyle='#a08f72';c.fillRect(0,0,240,240);for(let j=0;j<12;j++)for(let i=-1;i<9;i++){const s=(i+8)%8+j*17,x=i*30+(j%2)*14+azar(s)*5;c.fillStyle=tono(205,188,155,.78+.32*azar(s+3));c.beginPath();c.roundRect(x,j*20+1,25+azar(s+5)*4,17+azar(s+8)*2,6);c.fill()}});

export function levanta({escena,trozo,caja,V,alto,lado,ed,movil,extra}){
 const PX=movil?22:40,AN=100,AL=36,c=document.createElement('canvas');c.width=AN*PX;c.height=AL*PX;const g=c.getContext('2d');
 const pos=[],uv=[],nor=[];let X=.2,Y=.2,fila=0;
 const TR={lad:ladrillo(218,166,116),tap:tapial(),lad2:ladrillo(208,162,126),mam:mamposteria()},esc={lad:48,tap:46,lad2:48,mam:52};
 const trama=k=>{const p=g.createPattern(TR[k],'repeat');p.setTransform(new DOMMatrix().scale(1/esc[k]));return p};
 const cm=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 // hueco con arco: u centro, w ancho, y arranque, h alto total, f flecha del arco
 const arco=(u,w,y,h,f=w/2)=>{g.beginPath();g.moveTo(u-w/2,y);g.lineTo(u-w/2,y+h-f);if(!f)g.lineTo(u+w/2,y+h);else g.ellipse(u,y+h-f,w/2,f,0,Math.PI,0,true);g.lineTo(u+w/2,y);g.closePath()};
 const relleno=(col,...a)=>{arco(...a);g.fillStyle=col;g.fill()};
 const vidrio=(u,w,y,h,f,ma,nx,ys,lw=.07)=>{g.save();arco(u,w,y,h,f);g.clip();const G=g.createLinearGradient(0,y,0,y+h);G.addColorStop(0,'#5b6c78');G.addColorStop(1,VID);g.fillStyle=G;g.fillRect(u-w/2,y,w,h);g.fillStyle=ma;for(let i=1;i<nx;i++)g.fillRect(u-w/2+w*i/nx-lw/2,y,lw,h);for(const v of ys)g.fillRect(u-w/2,y+v-lw/2,w,lw);g.restore();arco(u,w,y,h,f);g.strokeStyle=ma;g.lineWidth=lw*1.6;g.stroke()};
 const sombra=(x,y,w,h,a=.25)=>{const G=g.createLinearGradient(0,y+h,0,y);G.addColorStop(0,`rgba(20,12,6,${a})`);G.addColorStop(1,'rgba(20,12,6,0)');g.fillStyle=G;g.fillRect(x,y,w,h)};
 const vejez=(L,h)=>{for(let i=0;i<L*3;i++){const x=azar(i+7)*L,l=.4+azar(i+3)*2.4;g.fillStyle=`rgba(70,50,30,${.02+.04*azar(i+1)})`;g.fillRect(x,h-l,.1+azar(i)*.5,l)}const G=g.createLinearGradient(0,0,0,1);G.addColorStop(0,'rgba(60,45,30,.28)');G.addColorStop(1,'rgba(60,45,30,0)');g.fillStyle=G;g.fillRect(0,-3,L,4)};
 // tr: puntos de la pared; b0: cota; y0,y1: tramo que cubre; tops: [[hasta u, alto]] para coronaciones escalonadas
 const lienzo=(P,b0,y0,y1,pinta,{tops,o=.12}={})=>{const S=[];let L=0;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);S.push({a,l,u:L,ex:(b[0]-a[0])/l,ey:(b[1]-a[1])/l});L+=l}
  const H=y1-y0;if(X+L>AN-.2){X=.2;Y+=fila+.3;fila=0}fila=Math.max(fila,H);const x0=X,yb=Y+H;X+=L+.3;
  g.save();g.setTransform(PX,0,0,-PX,x0*PX,(yb+y0)*PX);g.beginPath();g.rect(-.1,y0-.1,L+.2,H+.2);g.clip();pinta(L);g.restore();
  for(const s of S){let u=0;const cortes=tops?tops.map(t=>[t[0]-s.u,t[1]]):[[s.l,y1]];for(const [f,h] of cortes){const e=Math.min(s.l,f);if(e<=u+.001)continue;const q=[[u,y0],[e,y0],[e,h],[u,h]].map(([d,y])=>[[s.a[0]+s.ex*d+s.ey*o,b0+y,-(s.a[1]+s.ey*d-s.ex*o)],[(x0+s.u+d)/AN,1-(yb+y0-y)/AL]]);for(const i of[0,1,2,0,2,3]){pos.push(...q[i][0]);uv.push(...q[i][1]);nor.push(s.ey,0,s.ex)}u=e}}
  const tr=u=>S.find(s=>u<=s.u+s.l)||S[S.length-1];
  const rel=(u,w,y,yy,d,col,r=0)=>{const s=tr(u),v=u-s.u,x=s.a[0]+s.ex*v+s.ey*(r+d/2),z=s.a[1]+s.ey*v-s.ex*(r+d/2);caja(trozo(x,z),x,z,b0+y,b0+yy,s.ex,s.ey,w/2,d/2,col)};
  return{S,L,rel,banda:(a,b,y,yy,d,col,r=0)=>{for(const s of S){const p=Math.max(a,s.u),q=Math.min(b,s.u+s.l);if(q-p>.05)rel((p+q)/2,q-p+(d>.2?d*.6:0),y,yy,d,col,r)}}}};
 // paredes lisas con la misma trama, sin gastar lienzo
 const RE={};const liso=(k,a,b,y0,y1,o=.1)=>{const r=RE[k]||(RE[k]={p:[],u:[],n:[]}),l=Math.hypot(b[0]-a[0],b[1]-a[1]),ex=(b[0]-a[0])/l,ey=(b[1]-a[1])/l,q=[[a,0,y0],[b,l,y0],[b,l,y1],[a,0,y1]];for(const i of[0,1,2,0,2,3]){const [p,u,y]=q[i];r.p.push(p[0]+ey*o,y,-(p[1]-ex*o));r.u.push(u*esc[k]/TR[k].width,y*esc[k]/TR[k].height);r.n.push(ey,0,ex)}};
 const de=t=>ed.find(b=>b.ty===t),V3=(p,y)=>[p[0],y,-p[1]];

 // ---------- TEATRO MUNICIPAL
 {const b=de('teatro');if(b){const R=b.R[0],b0=b.base,k=R.findIndex(p=>Math.abs(p[0]-384.7)<.2&&Math.abs(p[1]+68.3)<.2),P=i=>R[(k+i)%R.length];
  const cuerpo=[-2,-1,0,1,2,3].map(i=>P(i+R.length)),TOR=11.6;
  // cuerpo de la entrada, más alto que la sala
  for(let i=0;i<cuerpo.length;i++){const p=cuerpo[i],q=cuerpo[(i+1)%cuerpo.length];if(i<2||i>3)liso('lad',p,q,b0+(i===5?8:-2),b0+TOR,.1)}
  {const K=trozo(...P(0)),v=cuerpo.map(p=>new T.Vector2(...p));for(const f of T.ShapeUtils.triangulateShape(v,[]))K.t.tri(...f.map(i=>V3(cuerpo[i],b0+TOR-.1)),lin(.55,.50,.45),Z)}
  const lz=lienzo([P(0),P(1),P(2)],b0,-2,TOR,L=>{cm(trama('lad'),0,-2,L,TOR+2);vejez(L,TOR);const m=4.67,E=9.34;
   // paño principal
   cm(CREMA,2.05,0,.5,10.6);cm(CREMA,6.8,0,.5,10.6);cm(CREMA2,2.55,0,4.25,10.4);cm(trama('lad'),2.55,3.9,4.25,6.5);sombra(2.55,8.9,4.25,1.5,.4);
   relleno(CREMA,m,3.95,4.3,5.5,1.05);vidrio(m,3.35,4.5,4.65,.85,ROJO,5,[1.3,2.6,3.6],.09);
   cm(CREMA,2.9,3.75,3.6,.3);cm(ROJO,3.35,0,2.64,3.65);g.strokeStyle='#33100f';g.lineWidth=.05;for(const s of[0,1]){for(const y of[.25,1.45,2.55])g.strokeRect(3.5+s*1.3,y,1.05,.95)}cm('#33100f',m-.025,0,.05,3.65);
   for(const u of[1.12,8.2]){cm(CREMA,u-.75,0,1.5,3);vidrio(u,1.05,0,2.75,0,ROJO,2,[1,2.05],.08)}
   g.save();g.scale(1,-1);g.fillStyle='#3a2a20';g.textAlign='center';g.font='600 .245px Georgia,serif';['TEATRO','ALCALDE','MIGUEL','ANGUITA'].forEach((t,i)=>g.fillText(t,8.03,-7.6+i*.42));g.restore();
   // paño en esquina: dos ventanas gemelas
   const e=E+3.05;for(const s of[-.62,.62]){relleno(CREMA,e+s,1.12,4.2,5.2);vidrio(e+s,.72,4.4,4.75,.36,ROJO,2,[1.2,2.4,3.6],.05)}cm(CREMA,e-1.3,4,2.6,.25);cm('#6b6660',e-.75,1,1.5,2.1);cm('#d8d2c2',e-.65,1.1,1.3,1.9);
   cm(CREMA2,0,-2,L,2.45);cm(ROJO,3.35,0,2.64,.45);for(const u of[1.12,8.2])cm(VID,u-.5,.05,1,.45)});
  for(const u of[.28,2.3,7.05,9.06,9.62,15.1])lz.rel(u,.5,-1,10.7,.24,Cr);
  lz.banda(0,99,10.7,11.1,.42,Cr);lz.banda(0,99,TOR-.1,TOR+.08,.3,Cr,-.1);
  for(const [a,w] of[[2,3.2],[7.3,3.2],[12.4,4.6]]){lz.rel(a,w,TOR,TOR+1.7,.18,Ro,-.7);for(let j=0;j<6;j++)lz.rel(a,w+.06,TOR+.15+j*.26,TOR+.25+j*.26,.12,lin(.50,.20,.17),-.52)}
  // ala larga y curva: grupos de cuatro ventanas estrechas entre pilastras y arquería baja
  const ala=[2,3,4,5,6,7,8,9,10,11,12].map(P),z=lienzo(ala,b0,-3,9.3,L=>{cm(trama('lad'),0,-3,L,12.3);vejez(L,9.3);cm(CREMA2,0,-3,L,3.35);let u=0;for(let i=1;i<ala.length;i++){const l=Math.hypot(ala[i][0]-ala[i-1][0],ala[i][1]-ala[i-1][1]);if(l>4){const n=l>6.3?4:3,p=(l-1)/n;for(let j=0;j<n;j++){const x=u+.5+p*(j+.5);relleno(CREMA,x,.92,4,3.75);vidrio(x,.6,4.15,3.45,.3,'#6d2a24',1,[1.1,2.3],.05)}
     const q=(l-.9)/2;for(let j=0;j<2;j++){const x=u+.45+q*(j+.5);relleno(CREMA,x,q-.12,0,3.05,.75);relleno('#f3efe4',x,q-.62,.35,2.4,.55);g.save();arco(x,q-.62,.35,2.4,.55);g.clip();sombra(x-q,2,q*2,.8,.35);g.restore()}}u+=l}});
  {let u=0;for(const s of z.S){for(const p of[.22,s.l-.22])if(s.l>4)z.rel(s.u+p,.42,-1,8.3,.2,Cr)}}
  z.banda(0,99,3.45,3.75,.2,Cr);z.banda(0,99,8.2,8.6,.38,Cr);z.banda(0,99,9.2,9.36,.3,Cr,-.1);
  for(let i=12;i<R.length;i++)liso('lad',P(i),P(i+1),b0-3,b0+9.2);
 }}

 // ---------- CONVENTO DE LA PIEDAD: verdugadas de ladrillo y cajones de tapial sobre zócalo de piedra
 {const b=de('piedad');if(b){const R=b.R[0],A=R[0],B=R[1],m=lado(172,-65,0,1),uP=22.3,b0=m.su(uP),t=m.top-b0;
  const lz=lienzo([A,B],b0,-3,t,L=>{cm(trama('tap'),0,-3,L,t+3);vejez(L,t);cm(trama('mam'),0,-3,L,4.3);cm(trama('mam'),uP-3.1,0,6.2,6.6);
   for(const [u,y,w,h] of[[4,6.6,.9,1],[9.5,6.6,.9,1],[15.2,6.9,.8,.9],[28.6,6.7,.9,1],[33.4,6.7,.9,1],[38.3,6.7,.9,1],[6.7,3,.6,.7],[31,3.1,.6,.7]]){cm('#a5694a',u-w/2-.16,y-.16,w+.32,h+.32);cm(VID,u-w/2,y,w,h);sombra(u-w/2,y+h*.4,w,h*.6,.7);g.fillStyle='#0f0f10';for(let i=1;i<4;i++)g.fillRect(u-w/2+w*i/4-.015,y,.03,h);g.fillRect(u-w/2,y+h/2,w,.03)}
   // portada
   relleno('#d9ccae',uP,3.1,0,4.75);relleno(MAD,uP,2.35,0,4.2);g.fillStyle='#2b170d';g.fillRect(uP-.02,0,.04,4.2);g.fillStyle='#b79a5a';for(let y=.3;y<4;y+=.36)for(let x=-1.05;x<1.1;x+=.3)if(y<3||Math.hypot(x,y-3.02)<1.05){g.beginPath();g.arc(uP+x,y,.035,0,7);g.fill()}
   g.strokeStyle='#8f7f60';g.lineWidth=.04;for(let i=0;i<=12;i++){const a=i/12*Math.PI;g.beginPath();g.moveTo(uP+Math.cos(a)*1.2,3.02+Math.sin(a)*1.2);g.lineTo(uP+Math.cos(a)*1.55,3.2+Math.sin(a)*1.55);g.stroke()}
   relleno('#d9ccae',uP,3.9,5.5,2.05,2.05);relleno('#6f624b',uP,1.1,5.6,1.7);for(let i=0;i<9;i++){const a=i/8*Math.PI;g.strokeStyle='#cbbd9c';g.lineWidth=.05;g.beginPath();g.moveTo(uP,6.55);g.lineTo(uP+Math.cos(a)*.5,6.6+Math.sin(a)*.6);g.stroke()}relleno('#e2d8bf',uP,.42,5.6,1.2);
   for(const s of[-1,1]){g.fillStyle='#a8997a';g.beginPath();g.roundRect(uP+s*1.15-.27,5.75,.54,.7,.15);g.fill()}});
  for(const s of[-1,1]){lz.rel(uP+s*1.85,.5,-.5,4.85,.34,lin(.85,.79,.66));lz.rel(uP+s*1.85,.62,4.6,4.85,.42,lin(.88,.82,.70));lz.rel(uP+s*1.85,.62,-.5,.45,.42,Pi)}
  lz.rel(uP,4.5,4.85,5.45,.44,lin(.86,.80,.67));lz.rel(uP,4.8,5.35,5.5,.6,lin(.88,.82,.70));
  for(let i=0;i<14;i++){const p=i/14*Math.PI,x=uP+Math.cos(p+.112)*1.98;lz.rel(x,.5,5.5+Math.sin(p+.112)*1.98-.12,5.5+Math.sin(p+.112)*1.98+.12,.32,lin(.88,.82,.70))}
  for(const u of[12,26.2]){{const f=lz.S[0],x=f.a[0]+f.ex*u+f.ey*.6,y=f.a[1]+f.ey*u-f.ex*.6;caja(trozo(x,y),x,y,b0-2,b0+5.6,f.ex,f.ey,.55,.6,Pi,5,'w')}lz.rel(u,1.25,5.5,5.75,1.25,Te)}
  const C=R[2];liso('tap',B,C,b0-5,m.top);for(let i=2;i<R.length;i++)liso('tap',R[i],R[(i+1)%R.length],b0-4,m.top)
 }}

 // ---------- CONVENTO DE LA VICTORIA: fachada enlucida, coronación escalonada y portada rojiza
 {const b=de('victoria');if(b){const R=b.R[0],m=lado(-70,238,0,1),L=m.L,u=L/2,b0=m.su(u),pasos=[[2.7,8.9],[5.2,10.3],[L-5.2,12.3],[L-2.7,10.3],[L,8.9]];
  const lz=lienzo([R[0],R[1]],b0,-2,12.3,()=>{cm('#eddcab',0,-2,L,14.3);for(let i=0;i<150;i++){g.fillStyle=i%2?'rgba(255,248,220,.10)':'rgba(170,130,70,.06)';const w=1+azar(i)*3;g.fillRect(azar(i+2)*L-1,azar(i+4)*13-1,w,w*.5)}vejez(L,8.9);cm('#b9a98a',0,-2,L,2.7);
   // ventanas laterales con frontón
   for(const x of[u-5.6,u+5.6])for(const [y,h] of[[2.1,1.9],[5.6,1.9]]){cm(ROSA,x-.85,y-.25,1.7,h+.45);cm(VID,x-.55,y,1.1,h);sombra(x-.55,y+h*.5,1.1,h*.5,.7);g.fillStyle='#22201e';for(let i=1;i<5;i++)g.fillRect(x-.55+i*.22-.015,y,.03,h);for(let j=1;j<4;j++)g.fillRect(x-.55,y+j*h/4,1.1,.03);g.fillStyle=ROSA;g.beginPath();g.moveTo(x-1.05,y+h+.2);g.lineTo(x+1.05,y+h+.2);g.lineTo(x,y+h+.85);g.fill()}
   // portada
   cm(ROSA,u-2.1,0,4.2,4.6);relleno('#d6a386',u,2.75,0,4.1);relleno(MAD,u,2.1,0,3.7);g.strokeStyle='#26140b';g.lineWidth=.05;for(const s of[-1,0])for(const y of[.3,1.3,2.2])g.strokeRect(u+.14+s*1.0,y,.76,.75);cm('#26140b',u-.02,0,.04,3.7);
   relleno(ROSA,u,1.9,5.1,2.1);relleno('#8d5d45',u,1.05,5.25,1.6);relleno('#e6d9c0',u,.4,5.25,1.15);
   cm(ROSA,u-.95,7.75,1.9,1.95);vidrio(u,1.25,8,1.45,0,'#4a2f22',2,[.72],.06);
   g.fillStyle=ROSA;g.beginPath();g.arc(u,10.95,.68,0,7);g.fill();g.fillStyle=VID;g.beginPath();g.arc(u,10.95,.45,0,7);g.fill()},{tops:pasos});
  let a=0;for(const [f,h] of pasos){const c0=(a+f)/2,w=f-a;m.cj(c0,w,b0-1,b0+h,-.7,.75,LISOS.victoria[1],0);lz.rel(c0,w+.24,h-.12,h+.16,1.15,Cr,-.8);lz.rel(c0,w+.08,h-.5,h-.36,.12,Rs);a=f}
  for(const s of[-1,1]){lz.rel(u+s*1.75,.45,-.5,4.4,.3,Rs);lz.rel(u+s*1.75,.6,4.15,4.4,.4,Rs);lz.rel(u+s*5.6,1.9,2.1+1.95,2.1+2.1,.26,Rs);lz.rel(u+s*5.6,1.9,5.6+1.95,5.6+2.1,.26,Rs);for(const y of[0,1])lz.rel(u+s*(y?4.4:6.9),.36,y?10.4:9,y?11:9.6,.36,Cr,-.45)}
  lz.rel(u,4.5,4.4,4.95,.42,Rs);lz.rel(u,4.8,4.9,5.08,.55,Cr);lz.rel(u,2.3,7.2,7.4,.25,Rs);
  m.espadana(u,2.5,b0+12.4,2.5,lin(.72,.48,.36),-.6);m.fron(u,2.7,b0+15.1,.85,-.05,Rs)
 }}

 // ---------- SAN PEDRO: sillería abajo, ladrillo arriba y tejadillo corrido entre los dos cuerpos
 for(const [i,j,arcos] of[[0,1,[.13,.36,.6,.8]],[5,0,[.2,.5,.8]]]){const m=lado(-20,-75,i,j);if(!m)continue;const R=m.b.R[0],y=m.top-5.3,lz=lienzo([R[i],R[j]],y,0,5,L=>{cm(trama('lad2'),0,0,L,5);vejez(L,5);for(const v of arcos){const x=v*L;relleno('#a2623f',x,2.3,.75,3.45);relleno('#cdb48c',x,1.9,.9,3.1);vidrio(x,1.4,1.15,2.65,.7,'#2a2420',3,[.7,1.4,2],.04)}for(let x=.1;x<L;x+=.42)cm('#8c5638',x,4.55,.2,.3)});
  lz.banda(0,99,-.35,-.1,.6,Te);lz.banda(0,99,-.55,-.35,.35,Cr)}

 // ---------- CASTILLO: muros de mampostería, alero de teja y ventanucos con reja
 for(const b of ed)if(b.ty==='castillo'){const R=b.R[0],grande=[20013,20006,20009].includes(b.id),al=b.base+b.H+(b.id===20013?0:1.1),HI=lin(.06,.06,.07);for(let i=0;i<R.length;i++){const p=R[i],q=R[(i+1)%R.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),ex=(q[0]-p[0])/l,ey=(q[1]-p[1])/l,E=(u,o)=>[p[0]+ex*u+ey*o,p[1]+ey*u-ex*o];if(l<2)continue;liso('mam',p,q,b.base-6,al-(b.id===20013?.1:0),.06);if(!grande)continue;
  const K=trozo(...p),m=E(l/2,.18);caja(K,...m,al-.04,al+.16,ex,ey,l/2+.3,.42,Te);for(let u=3.2,n=0;u<l-1.5;u+=4.6,n++){const w=E(u,.08),y=al-2.4-(n%2)*.35;caja(K,...w,y-.14,y+1.02,ex,ey,.52,.05,Pi);const v=E(u,.12);caja(K,...v,y,y+.88,ex,ey,.36,.05,HI);for(const s of[-.2,0,.2]){const r=E(u+s,.2);caja(K,...r,y,y+.88,ex,ey,.02,.02,lin(.25,.24,.23))}}}}

 extra?.(liso);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 const malla=(p,u,n,t)=>{const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(u,2));G.setAttribute('normal',new T.Float32BufferAttribute(n,3));const m=new T.Mesh(G,new T.MeshLambertMaterial({map:t}));m.receiveShadow=true;escena.add(m)};
 malla(pos,uv,nor,tex);for(const k in RE){const t=new T.CanvasTexture(TR[k]);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;malla(RE[k].p,RE[k].u,RE[k].n,t)}
}
