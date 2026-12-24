// Rincones: entrada del colegio Ponce de León y fuente de beber del parque.
// Metros desde el Ayuntamiento; medidas aproximadas.
const lin=(r,g,b)=>{const f=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4;return[f(r),f(g),f(b)]},azar=n=>{const s=Math.sin(n*71.3+4.7)*43758.5453;return s-Math.floor(s)};
export const sinArbol=(x,y)=>x>637.5&&x<643.6&&y>10&&y<27;
export function levanta({trozo,caja,alto,muroSeg}){
 // cancela, pilar y seto de ciprés en la calle Rafael Alberti
 {const A=[639.75,11.1],B=[641.1,26.6],L=Math.hypot(B[0]-A[0],B[1]-A[1]),ex=(B[0]-A[0])/L,ey=(B[1]-A[1])/L,BL=lin(.94,.93,.90),PI=lin(.68,.62,.51),NE=lin(.10,.12,.12),PO=lin(.80,.77,.70);
  const c=(u,v,y0,y1,a,d,col,k='t')=>{const x=A[0]+ex*u-ey*v,y=A[1]+ey*u+ex*v,g=alto(x-1.2,-y);caja(trozo(x,y),x,y,g+y0,g+y1,ex,ey,a,d,col,0,k)};
  c(.2,0,-.5,2.75,.2,.22,BL);c(4.25,0,-.5,.75,.3,.27,PI);c(4.25,0,.75,2.75,.28,.25,BL);c(4.25,0,2.75,2.85,.34,.31,PO);
  for(const s of[0,1]){const m=1.31+s*1.79;c(m,0,.08,.8,.86,.02,NE);for(const y of[.8,1.7,2.35])c(m,0,y,y+.05,.86,.025,NE);for(const q of[-.86,.86])c(m+q,0,.05,2.4,.03,.03,NE);for(let i=1;i<12;i++)c(m-.86+i*1.72/12,0,.8,2.55,.01,.01,NE,'r');for(let i=0;i<5;i++)for(const q of[-1,1])c(m+q*(.18-Math.abs(i-2)*.07),0,1.25+(i-2)*.09-.045,1.25+(i-2)*.09+.045,.035,.014,NE)}
  for(const y of[2.75,3.55])c(2.2,0,y,y+.05,2,.025,NE);for(let i=0;i<=20;i++)c(.2+i*.2,0,2.75,3.6,.008,.008,NE,'r');
  for(let u=4.6;u<L-.1;u+=1.5){const l=Math.min(.75,(L-u)/2);c(u+l,0,-.6,.55,l,.2,PI);c(u+l,0,.55,1.15,l,.17,BL);c(u+l,0,1.15,1.22,l,.21,PO)}
  for(let i=0;i<70;i++){const u=4.9+(L-5.4)*i/69,r=.34+.16*azar(i),h=2.75+.9*azar(i*1.7);for(let j=0;j<4;j++){const q=lin(.13+.05*azar(i+j),.22+.07*azar(i*2+j),.12);c(u+(azar(i+j*9)-.5)*.3,-.75+(azar(i*3+j)-.5)*.35,j*h/4,(j+1)*h/4+.12,r*(1-j*.17),r*(1.05-j*.17),q)}}
  muroSeg(A,B);
  // farol de pared y rótulo pequeño los pone la fachada; aquí, el farol
  const x=638.95,y=8.6,g=alto(x-1,-y),K=trozo(x,y);caja(K,x+.2,y,g+4.05,g+4.1,1,0,.3,.02,NE);caja(K,x-.05,y,g+4.1,g+4.5,1,0,.12,.12,[.92,.88,.72]);caja(K,x-.05,y,g+4.5,g+4.62,1,0,.17,.17,NE);caja(K,x-.05,y,g+4.04,g+4.1,1,0,.1,.1,NE)}
 // fuente de beber: poste de fundición con pileta y rejilla
 {const x=708.7,y=-178.2,g=alto(x,-y),K=trozo(x,y),e=[.72,.69],H=lin(.09,.20,.14),PI=lin(.72,.69,.62),ME=lin(.72,.68,.50),c=(u,v,y0,y1,a,d,col)=>caja(K,x+e[0]*u-e[1]*v,y+e[1]*u+e[0]*v,g+y0,g+y1,e[0],e[1],a,d,col);
  c(.12,0,-.3,.09,.5,.36,PI);c(.3,0,.09,.1,.24,.24,lin(.2,.2,.2));for(let i=0;i<5;i++)c(.12+i*.09,0,.1,.115,.012,.22,lin(.4,.4,.4));
  c(0,0,.09,.22,.19,.19,H);c(0,0,.22,.98,.125,.125,H);c(0,0,.98,1.05,.17,.17,H);c(0,0,1.05,1.14,.12,.12,H);c(0,0,1.14,1.2,.06,.06,H);
  c(.17,0,.8,.84,.07,.018,ME);c(.23,0,.74,.84,.016,.016,ME);c(.13,0,.88,.92,.03,.03,ME);c(.3,0,.42,.5,.17,.17,H);c(.3,0,.5,.505,.14,.14,lin(.30,.45,.50));
  muroSeg([x-.15,y-.1],[x+.3,y+.2])}
}
