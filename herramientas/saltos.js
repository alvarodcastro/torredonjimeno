// Mide qué obstáculos se pueden saltar y escribe js/datos/saltos.js. No lo carga el juego: se usa al añadir o cambiar
// setos, bancos, vallas o muretes. Con el juego servido en local y abierto con #medir al final de la dirección, en la consola del navegador:
//   copy(await (await import('/herramientas/saltos.js')).mide())
// y se pega el resultado en js/datos/saltos.js. Lo que no está en esa lista cierra el paso siempre.
const VE=1.95,AN=.2,DES=1.1,CE=.5; // hasta dónde se mira, media anchura de la franja, caída máxima al otro lado y celda, en metros
export async function mide(J=window.juego){
 const {W,E}=J,[X0,X1,Y0,Y1]=W.ext,vistos=new Set(),TR=[],rej=new Map();
 for(let x=X0;x<X1+6;x+=3)for(let y=Y0;y<Y1+6;y+=3)for(const s of W.muros(x,y))vistos.add(s);
 // cada tope se parte en tramos cortos, y cada tramo se apunta en las celdas que toca
 const S=[...vistos].map(s=>({s,oc:new Uint8Array(20),hay:0}));
 S.forEach((o,i)=>{const [a,b,c,d]=o.s,L=Math.hypot(c-a,d-b)||1e-6,ex=(c-a)/L,ey=(d-b)/L,n=Math.max(1,Math.ceil(L/3));
  for(let k=0;k<n;k++){const l=L/n/2+(L<.5?.05:-.02),x=a+ex*(L*(k+.5)/n),y=b+ey*(L*(k+.5)/n),t=TR.push({o,x,y,ex,ey,l,v:0})-1,rx=Math.abs(ex)*l+Math.abs(ey)*AN,ry=Math.abs(ey)*l+Math.abs(ex)*AN;
   for(let p=Math.floor((x-rx)/CE);p<=Math.floor((x+rx)/CE);p++)for(let q=Math.floor((y-ry)/CE);q<=Math.floor((y+ry)/CE);q++){const z=p*65536+q;(rej.get(z)||rej.set(z,[]).get(z)).push(t)}}});
 // recorta un triángulo con la franja del tramo y apunta las alturas que ocupa sobre el suelo
 const corta=(P,f)=>{const Q=[];for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],a=f(p),b=f(q);if(a>=0)Q.push(p);if((a>=0)!==(b>=0)){const t=a/(a-b);Q.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t])}}return Q};
 let vez=0;const tri=(A,B,C)=>{const x0=Math.min(A[0],B[0],C[0]),x1=Math.max(A[0],B[0],C[0]),y0=Math.min(-A[2],-B[2],-C[2]),y1=Math.max(-A[2],-B[2],-C[2]),i0=Math.floor(x0/CE),i1=Math.floor(x1/CE),j0=Math.floor(y0/CE),j1=Math.floor(y1/CE),N=(i1-i0+1)*(j1-j0+1);
  if(N>1e5||(N>9&&[A,B,C].every(p=>Math.abs(p[1]-W.alto(p[0],p[2]))<.13)))return;vez++;
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const l=rej.get(i*65536+j);if(l)for(const n of l){const t=TR[n];if(t.v===vez)continue;t.v=vez;
   const u=p=>(p[0]-t.x)*t.ex+(-p[2]-t.y)*t.ey,v=p=>(p[0]-t.x)*t.ey-(-p[2]-t.y)*t.ex;let P=[A,B,C];
   for(const f of[p=>t.l-u(p),p=>t.l+u(p),p=>AN-v(p),p=>AN+v(p)]){P=corta(P,f);if(!P.length)break}if(!P.length)continue;
   let a=1e9,b=-1e9;for(const p of P){const h=p[1]-W.alto(p[0],p[2]);a=Math.min(a,h);b=Math.max(b,h)}
   if(b<.12||a>VE)continue;t.o.hay=1;for(let k=Math.max(0,Math.floor(a*10+.01));k<=Math.min(19,Math.floor(b*10-.01));k++)t.o.oc[k]=1}}};
 E.updateMatrixWorld(true);const ms=[];E.traverse(o=>{if(o.isMesh&&!o.material.isShaderMaterial&&o.geometry.attributes.position)ms.push(o)});
 for(const o of ms){const g=o.geometry,p=g.attributes.position,ix=g.index,n=ix?ix.count:Math.min(p.count,g.drawRange.count),I=o.isInstancedMesh?o.instanceMatrix:null;
  for(let k=0;k<(I?I.count:1);k++){const m=I?I.array.subarray(k*16,k*16+16):o.matrixWorld.elements;if(I&&!m[15])continue;
   const V=i=>{const x=p.getX(i),y=p.getY(i),z=p.getZ(i);return[m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]]};
   if(I){g.boundingSphere||g.computeBoundingSphere();const c=g.boundingSphere,e=Math.hypot(m[0],m[1],m[2]),r=c.radius*Math.max(e,Math.hypot(m[4],m[5],m[6])),q=c.center,x=m[0]*q.x+m[4]*q.y+m[8]*q.z+m[12],y=-(m[2]*q.x+m[6]*q.y+m[10]*q.z+m[14]);let si=false;for(let i=Math.floor((x-r)/CE);i<=Math.floor((x+r)/CE)&&!si;i++)for(let j=Math.floor((y-r)/CE);j<=Math.floor((y+r)/CE)&&!si;j++)si=rej.has(i*65536+j);if(!si)continue;
    // lo plantado en un punto (árbol, farola) cierra el paso si es alto, aunque el tronco quede hueco por dentro
    if((c.center.y+c.radius)*m[5]>2)for(const n of rej.get(Math.floor(m[12]/CE)*65536+Math.floor(-m[14]/CE))||[]){const t=TR[n];if(t.l<.4&&Math.hypot(t.x-m[12],t.y+m[14])<.3)t.o.oc.fill(1),t.o.hay=1}}
   for(let i=0;i<n;i+=3)ix?tri(V(ix.getX(i)),V(ix.getX(i+1)),V(ix.getX(i+2))):tri(V(i),V(i+1),V(i+2))}}
 // se salta lo que se ve, no pasa del tope y no da a un desnivel grande
 const por={},cu={total:S.length,sin:0,altos:0,caida:0,bajos:0};mide.cuenta=cu;mide.S=S;
 for(const o of S){const [a,b,c,d]=o.s,L=Math.hypot(c-a,d-b)||1e-6,ex=(c-a)/L,ey=(d-b)/L;if(!o.hay){cu.sin++;continue}
  // arriba del todo: donde acaba lo que nace del suelo, si encima queda aire de sobra (una copa, un toldo)
  let i=0;while(i<4&&!o.oc[i])i++;while(i<20&&o.oc[i])i++;const alto=i>=4&&i<=13&&!o.oc.subarray(i,i+4).some(v=>v)?i:o.oc.lastIndexOf(1)+1;if(alto>13){cu.altos++;continue}
  let cae=0;for(let k=0;k<=4;k++){const x=a+(c-a)*k/4,y=b+(d-b)*k/4;cae=Math.max(cae,Math.abs(W.alto(x+ey*.7,-(y-ex*.7))-W.alto(x-ey*.7,-(y+ex*.7))))}if(cae>DES){cu.caida++;continue}
  const h=alto;o.h=h;cu.bajos++;(por[h]||(por[h]=[])).push(clave(o.s))}
 return"// Obstáculos que se pueden saltar, por altura en decímetros: los dos extremos de cada tope, también en decímetros.\n// Lo escribe herramientas/saltos.js; no se edita a mano.\nexport const SALTOS={\n"+Object.keys(por).map(h=>h+":'"+[...new Set(por[h])].sort().join(' ')+"'").join(',\n')+"\n};\n"}
export const clave=s=>s.map(v=>Math.round(v*10)).join();
