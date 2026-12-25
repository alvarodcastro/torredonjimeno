// Pizarras de caballete en la puerta de los bares dibujados: lo que se come en Torredonjimeno en cada época del año.
// Platos y fechas: web del Ayuntamiento (tosiria.com/gastronomia). No son cartas de los bares: es la cocina del pueblo.
import * as T from 'three';
import {lin,azar} from '../base/piezas.js';
const MES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
// domingo de Pascua (cálculo gregoriano)
export const pascua=a=>{const g=a%19,c=a/100|0,h=(c-(c>>2)-((8*c+13)/25|0)+19*g+15)%30,i=h-(h/28|0)*(1-(29/(h+1)|0)*((21-g)/11|0)),j=(a+(a>>2)+i+2-c+(c>>2))%7,l=i-j,m=3+((l+40)/44|0);return new Date(a,m-1,l+28-31*(m>>2))};
export function platos(f=new Date()){const m=f.getMonth(),d=Math.round((new Date(f.getFullYear(),m,f.getDate())-pascua(f.getFullYear()))/864e5);
 if(m===11||(m===0&&f.getDate()<7))return['Navidad',['Pestiños','Resol de café'],'Para las sobremesas largas'];
 if(d>=-14&&d<0)return['Semana Santa',['Encebollado','Ponche'],'Lo de estos días'];
 if(d>=0&&d<15)return['Pascua',['Hornazo'],'Con su huevo, y al campo'];
 if(m===10)return[MES[m],['Gachas'],'Dulces y calentitas'];
 if(m===2)return[MES[m],['Rosquetas','Merengues'],'Es el mes de la Ruta de la Tapa'];
 if(m===3)return[MES[m],['Pipirrana','Rosquetas'],'Es el mes de «Torredonjimeno en un Bocado»'];
 if(m>3)return[MES[m],['Pipirrana','Gazpacho','Ensaladilla de pimiento rojo'],'Fresquito'];
 return[MES[m],['Rosquetas','Merengues'],'Para el café']}
// pared de cada bar: esquinas de la fachada vistas desde la calle y sitio de la pizarra en ella, en metros
const SITIOS=[[[43.82,-4.98],[32.23,-6.27],8.7,.8,.12],[[-14.04,-35.76],[-6.35,-28.27],7.3,.72,-.1]];
export function levanta({escena,trozo,caja,alto,muroSeg,movil}){
 const W=512,H=768,n=SITIOS.length,c=document.createElement('canvas');c.width=W*n;c.height=H;const g=c.getContext('2d'),[ti,pl,no]=platos();
 const cabe=(t,f,s,w)=>{do g.font=f.replace('#',s);while(g.measureText(t).width>w&&(s-=2)>16)};
 // la tiza: letra a mano, con el trazo algo comido
 const L='"Segoe Print","Bradley Hand","Chalkboard SE","Comic Neue",cursive';
 for(let k=0;k<n;k++){g.save();g.translate(k*W,0);g.fillStyle='#23282a';g.fillRect(0,0,W,H);for(let i=0;i<70;i++){g.fillStyle=`rgba(230,235,230,${.012+.02*azar(i+k*9)})`;g.beginPath();g.ellipse(azar(i)*W,azar(i+.4)*H,30+azar(i+.7)*90,8+azar(i+.2)*30,azar(i+.9)*3,0,7);g.fill()}
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f3efe2';cabe(ti,`700 #px ${L}`,74,W-70);g.fillText(ti,W/2,92);g.strokeStyle='#e9b86a';g.lineWidth=5;g.beginPath();g.moveTo(70,150);for(let x=70;x<=W-70;x+=12)g.lineTo(x,150+4*Math.sin(x*.09+k));g.stroke();
  const D=k%2?[...pl].reverse():pl,C=['#f6d98a','#f0ede4','#f2a98e'];let y=150+(H-300)/(D.length+1);const paso=(H-300)/(D.length+.3);if(D.length===1)y=330;else y=150+paso*.62;
  D.forEach((t,i)=>{const pa=t.split(' '),R=t.length>16?[pa.slice(0,-2).join(' '),pa.slice(-2).join(' ')]:[t];g.fillStyle=C[(i+k)%3];R.forEach((r,j)=>{cabe(r,`700 #px ${L}`,D.length===1?84:62,W-60);g.fillText(r,W/2,y+(j-(R.length-1)/2)*58)});y+=paso});
  g.fillStyle='#cfd8d6';{const pa=no.split(' ');let a='',R=[];for(const p of pa){if((a+' '+p).length>22){R.push(a);a=p}else a=a?a+' '+p:p}R.push(a);R.forEach((r,j)=>{cabe(r,`700 #px ${L}`,38,W-60);g.fillText(r,W/2,H-96+(j-(R.length-1)/2)*46)})}
  // tiza corrida
  g.globalCompositeOperation='source-atop';for(let i=0;i<500;i++){g.fillStyle='rgba(35,40,42,.35)';g.fillRect(azar(i*3+k)*W,azar(i*7+k)*H,1+azar(i)*3,1.5)}g.restore()}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const p=[],u=[],MA=lin(.42,.27,.15);
 SITIOS.forEach(([a,b,s,v,gi],k)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l],f=[e[1],-e[0]],O=[a[0]+e[0]*s+f[0]*v,a[1]+e[1]*s+f[1]*v],co=Math.cos(gi),si=Math.sin(gi),E=[e[0]*co+f[0]*si,e[1]*co+f[1]*si],F=[E[1],-E[0]],h=alto(O[0],-O[1]),K=trozo(...O),Q=(x,z,y)=>[O[0]+E[0]*x+F[0]*z,h+y,-(O[1]+E[1]*x+F[1]*z)],Z=[0,0,0];
  // dos hojas inclinadas, unidas arriba
  const barra=(A,B,w)=>{const m=[[-w,0],[0,w],[w,0],[0,-w]],P=(q,[i,j])=>Q(q[0]+i,q[1]+j,q[2]);m.forEach((o,i)=>{const r=m[(i+1)%4],q=[P(A,o),P(A,r),P(B,r),P(B,o)];for(const T3 of[[0,1,2],[0,2,3],[0,2,1],[0,3,2]])K.t.tri(q[T3[0]],q[T3[1]],q[T3[2]],MA,Z)})};
  for(const d of[1,-1]){const z=y=>d*(.27-.25*y/1.12);for(const x of[-.35,.35])barra([x,z(0),0],[x,z(1.12),1.12],.028);for(const y of[.17,1.09])barra([-.35,z(y),y-.0],[.35,z(y),y+.001],.026);
   const q=[Q(-.33,z(.18)+d*.012,.18),Q(.33,z(.18)+d*.012,.18),Q(.33,z(1.08)+d*.012,1.08),Q(-.33,z(1.08)+d*.012,1.08)],U=[[k/n,0],[(k+1)/n,0],[(k+1)/n,1],[k/n,1]];if(d<0){[q[0],q[1]]=[q[1],q[0]];[q[2],q[3]]=[q[3],q[2]]}for(const i of[0,1,2,0,2,3]){p.push(...q[i]);u.push(...U[i])}}
  muroSeg([O[0]-E[0]*.3,O[1]-E[1]*.3],[O[0]+E[0]*.3,O[1]+E[1]*.3])});
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(u,2));G.computeVertexNormals();const m=new T.Mesh(G,new T.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.12}));m.receiveShadow=true;escena.add(m)}
