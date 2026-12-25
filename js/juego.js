import * as T from 'three';
import {crear,azar} from './mundo.js';
import {U,cielo} from './base/materiales.js';
import {sube} from './base/memoria.js';
import {Vida} from './vida.js';
import {CENTRO,abierto,enRecinto} from './lugares/mercadillo.js';
import {FIESTAS,CHISCO,cual,fuego,anda,empieza} from './lugares/fiestas.js';
import * as Son from './sonido.js';
import {COMERCIOS,TIPOS} from './datos/comercios.js';
import {PARADAS,ORDEN,TESORO,FINAL,MURALLA} from './ruta.js';
const $=i=>document.getElementById(i),movil=matchMedia('(pointer:coarse)').matches;
const PIEZAS=PARADAS,LUGARES=ORDEN.map(i=>PARADAS[i].slice(0,3));
const HORAS=[['Mañana',[-.5,.62,.45],0x2f6fc4,0xc3dcee,0xfff0d8,2.9,0xcfe2f5,0x8a7a62,1.15,0],['Tarde',[-.86,.26,-.32],0x466fae,0xf3c795,0xffb670,2.9,0xc6cfe8,0x8f7358,1.05,0],['Noche',[.4,.6,-.4],0x060c1e,0x1a2745,0x8fa6e0,.6,0x6f86bd,0x3a3440,1.45,1]];
const guarda=(k,v)=>{try{localStorage.setItem('tdj_'+k,JSON.stringify(v))}catch{}},lee=k=>{try{return JSON.parse(localStorage.getItem('tdj_'+k))}catch{return null}};

const R=new T.WebGLRenderer({canvas:$('gl'),antialias:!movil,powerPreference:'high-performance'});
// opciones que elige quien juega; de serie todo encendido salvo las personas y el contador de imágenes
const OP={personas:0,pajaros:1,sombras:1,luces:1,fps:0,nitidez:'auto',mercadillo:'auto',fiesta:'auto',...lee('opciones2')};
const PRM=Math.min(devicePixelRatio,movil?1.5:2);let pr=OP.nitidez==='auto'&&movil?Math.min(PRM,Math.max(.7,lee('def')||PRM)):PRM;R.setPixelRatio(pr);R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.95;
const E=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.12,26000);cam.rotation.order='YXZ';E.fog=new T.Fog(0xc3dcee,300,15000);
const sol=new T.DirectionalLight(),hem=new T.HemisphereLight(),mC=cielo(),cie=new T.Mesh(new T.SphereGeometry(10,48,24),mC);cie.frustumCulled=false;cie.renderOrder=9; // el cielo se pinta al final: solo donde no hay nada delante

sol.castShadow=true;sol.shadow.mapSize.set(movil?1024:2048,movil?1024:2048);sol.shadow.bias=-.0004;sol.shadow.normalBias=.08;E.add(sol,sol.target,hem,cie);
const luces=[...Array(movil?2:5)].map(()=>{const l=new T.PointLight(0xffb469,0,26,1.5);E.add(l);return l});
const S={x:32,y:14,z:0,vy:0,yaw:1.9,pit:.06,vuelo:false,hora:0,t:0,jugando:false},tecla={};let W,vida,sombra=null,hechas=new Set(lee('piezas')||[]),joyas=[],mapaBase,mE=movil?.4:.5;
const muros=new Set(); // avisos de la muralla ya enseñados
const aviso=(t,s=4)=>{$('aviso').textContent=t;clearTimeout(aviso.t);aviso.t=setTimeout(()=>$('aviso').textContent='',s*1000)};
function hora(i){S.hora=i;const [n,d,a,b,c,p,h1,h2,hp,no]=HORAS[i];$('bHora').firstChild.data=HORAS[(i+1)%3][0]+' ';mC.uniforms.a.value.set(a);mC.uniforms.b.value.set(b);mC.uniforms.cs.value.set(c);S.sol=new T.Vector3(...d).normalize();mC.uniforms.s.value.copy(S.sol);E.fog.color.set(b);sol.color.set(c);sol.intensity=p;hem.color.set(h1);hem.groundColor.set(h2);hem.intensity=hp;U.noche.value=no;luces.forEach(l=>{l.intensity=60;l.visible=!!no&&!!OP.luces});S.luzT=-9;sombra=null}
const tam=()=>{const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?82:70;cam.updateProjectionMatrix()};addEventListener('resize',tam);tam();hora(0);

// --- carga con progreso real
async function carga(){const r=await fetch('datos/pueblo.json'),l=r.body.getReader(),q=[];let n=0;for(;;){const {done,value}=await l.read();if(done)break;q.push(value);n+=value.length;$('entrar').textContent=`Cargando el pueblo… ${(n/1e6).toFixed(1)} MB`}return JSON.parse(await new Blob(q).text())}

function prepara(){
 // marcadores: un azulejo con una «i» junto a cada puerta y un aro tenue en el suelo
 const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#fdfdf9';g.fillRect(0,0,128,128);g.strokeStyle=g.fillStyle='#17469e';g.lineWidth=9;g.beginPath();g.arc(64,64,54,0,7);g.stroke();g.beginPath();g.arc(64,36,9,0,7);g.fill();g.fillRect(55,54,18,44);g.fillRect(46,54,18,9);g.fillRect(44,90,40,9);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;
 const cara=new T.MeshLambertMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.25}),hie=new T.MeshLambertMaterial({color:0x1d2433}),aro=new T.RingGeometry(.62,.74,40).rotateX(-1.5708);
 PARADAS.forEach(([n,X,Y],i)=>{const o=new T.Group(),d=new T.Mesh(new T.CircleGeometry(.25,28),cara),m=new T.Mesh(new T.CylinderGeometry(.28,.28,.05,28).rotateX(1.5708).translate(0,0,-.035),hie),p=new T.Group(),a=new T.Mesh(aro,new T.MeshBasicMaterial({color:0xe9b020,transparent:true,opacity:.6,depthWrite:false}));p.add(d,m);p.position.y=1.55;{const h=(x,y)=>W.alto(X+x,-Y-y);a.position.y=.09;a.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(h(-.7,0)-h(.7,0),1.4,h(0,.7)-h(0,-.7)).normalize())}o.add(p,a,new T.Mesh(new T.CylinderGeometry(.025,.035,1.3,8).translate(0,.65,0),hie));o.position.set(X,W.alto(X,-Y),-Y);E.add(o);joyas.push({o,p,a,x:X,y:Y,n,i})});
 vida=Vida({E,W});window.juego.vida=vida;opciones();mapaBase=dibujaMapa();const sel=$('ir');const og=(t,l)=>{const g=document.createElement('optgroup');g.label=t;for(const [n,v] of l){const o=document.createElement('option');o.textContent=n;o.value=v;g.append(o)}sel.append(g)};
 og('Lugares',LUGARES.map((l,i)=>[l[0],'l'+i]));for(const t in TIPOS){const L=COMERCIOS.map((c,i)=>[c[0],'n'+i,c[1]]).filter(c=>c[2]===t).sort((a,b)=>a[0].localeCompare(b[0],'es'));if(L.length)og(TIPOS[t][0],L)}$('leyenda').replaceChildren(...Object.values(TIPOS).map(([n,c])=>{const s=document.createElement('span'),b=document.createElement('i');b.style.background=c;s.append(b,n);return s}));const vis=new Map();W.calles.forEach((c,i)=>{if(c.n>=0&&!vis.has(c.n))vis.set(c.n,i)});og('Calles',[...vis].map(([n,i])=>[W.D.names[n],'c'+i]).sort((a,b)=>a[0].localeCompare(b[0],'es')));
 const p=lee('pos');[S.x,S.y]=p?W.hueco(p[0],p[1]):[31,13];if(p)S.yaw=p[2];S.z=W.alto(S.x,-S.y);S.luzT=-9;marca();sube(R,E,cam,movil);W.suelta();$('entrar').disabled=false;$('entrar').textContent='Entrar al pueblo';R.setAnimationLoop(paso);}
const marca=()=>{$('cuenta').textContent=`Tesoro: ${hechas.size} de ${PIEZAS.length}`};
function dibujaMapa(){const [X0,X1,Y0,Y1]=W.ext,c=document.createElement('canvas'),k=mE;c.width=(X1-X0)*k;c.height=(Y1-Y0)*k;const g=c.getContext('2d');g.fillStyle='#c9cda0';g.fillRect(0,0,c.width,c.height);const pt=(p,i)=>g[i?'lineTo':'moveTo']((p[0]-X0)*k,(Y1-p[1])*k),C={...W.COL,park:'#9db873'};for(const a of W.areas){g.fillStyle=C[a.k];g.beginPath();a.p.forEach(pt);g.fill()}g.lineCap=g.lineJoin='round';for(const [f,e] of[['#9a9a8c',2.4],['#fff',0]])for(const c of W.calles){g.strokeStyle=c.cl===3?'#d8cba2':f;g.lineWidth=(c.w+e)*k;g.beginPath();c.p.forEach(pt);g.stroke()}for(const b of W.ed){g.fillStyle=b.ty&&b.ty!=='nave'?'#17469e':'#c9846a';g.beginPath();for(const q of b.R){q.forEach(pt);g.closePath()}g.fill('evenodd')}return c}

// --- entrada
const capas=['plano','ayuda','ficha','ruta','creditos','opciones','guia'],abierta=()=>capas.some(c=>!$(c).hidden);
const abre=c=>{document.exitPointerLock?.();for(const k in tecla)tecla[k]=0;$(c).hidden=false;($(c).querySelector('textarea')||$(c).querySelector('button')).focus();if(c==='plano')plano()},cierra=()=>{const g=!$('guia').hidden;capas.forEach(c=>$(c).hidden=true);if(g)trasGuia()};
document.querySelectorAll('.cerrar').forEach(b=>b.addEventListener('click',cierra));
const atrapa=()=>{if(!movil)try{$('gl').requestPointerLock?.()?.catch?.(()=>{})}catch{}};
function entra(){S.jugando=true;$('inicio').hidden=true;$('hud').hidden=false;if(lee('guia'))saluda();else guia(0)}
function saluda(){aviso(movil?'Pulgar izquierdo para andar, derecho para mirar':'W A S D para andar, ratón para mirar, Mayús para correr',7);if(!mercado.hay&&fiesta.hay&&OP.fiesta==='auto')setTimeout(()=>fiesta.hay&&aviso(FIESTAS[fiesta.hay].aviso,7),7200);if(mercado.hay)setTimeout(()=>aviso(`${OP.mercadillo==='auto'?'Es domingo: hay':'Hay'} mercadillo en la explanada del parque`,7),7200)}
$('entrar').addEventListener('click',()=>{entra();if(!abierta())atrapa();Son.enciende()});
// tutorial: sale la primera vez que se entra; se salta con un botón o con Esc, y se vuelve a abrir desde el menú o la ayuda
document.body.classList.toggle('movil',movil);
const PAS=[...$('gPasos').children];let nG=0,priG=false;$('gPuntos').append(...PAS.map(()=>document.createElement('i')));
function verG(n){nG=n;PAS.forEach((a,i)=>a.classList.toggle('ve',i===n));PAS.forEach(a=>a.querySelector('h2').removeAttribute('id'));PAS[n].querySelector('h2').id='gTit';[...$('gPuntos').children].forEach((a,i)=>a.classList.toggle('ve',i===n));$('gPasos').scrollTop=0;$('gNum').textContent=`Paso ${n+1} de ${PAS.length}`;$('gAtras').disabled=!n;$('gSigue').textContent=n===PAS.length-1?'Empezar':'Siguiente';$('gSalta').hidden=n===PAS.length-1}
function guia(n=0){priG=!lee('guia');cierra();verG(n);abre('guia');$('gSigue').focus()}
function trasGuia(){guarda('guia',1);if(priG){priG=false;saluda()}}
$('gSalta').addEventListener('click',()=>{cierra();atrapa()});$('gAtras').addEventListener('click',()=>{verG(nG-1);if(!nG)$('gSigue').focus()});$('gSigue').addEventListener('click',()=>{if(nG<PAS.length-1)verG(nG+1);else{cierra();atrapa()}});
$('guia').addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d&&PAS[nG+d]){e.preventDefault();verG(nG+d)}});
$('gCred').addEventListener('click',()=>{cierra();abre('creditos')});for(const b of['bGuia','bGuia2'])$(b).addEventListener('click',()=>guia(0));
document.addEventListener('pointerdown',()=>{if(S.jugando)Son.enciende()});
const sonido=m=>$('bSon').firstChild.data=m?'Activar sonido ':'Silenciar ';sonido(Son.callado());
for(const b of['bCred','bCred2'])$(b).addEventListener('click',()=>abre('creditos'));
$('bMenu').addEventListener('click',e=>{const a=$('hud').classList.toggle('menu');e.currentTarget.setAttribute('aria-expanded',a);e.currentTarget.textContent=a?'Cerrar menú':'Menú'});
document.querySelectorAll('nav button:not(#bMenu)').forEach(b=>b.addEventListener('click',()=>{if($('hud').classList.contains('menu'))$('bMenu').click()}));
for(const [b,k]of[['bSube','Space'],['bBaja','KeyC']]){$(b).addEventListener('pointerdown',e=>{e.preventDefault();tecla[k]=1});for(const t of['pointerup','pointercancel','pointerleave'])$(b).addEventListener(t,()=>tecla[k]=0)}
function vuela(){S.vuelo=!S.vuelo;if(S.vuelo){S.z=Math.max(S.z,W.alto(S.x,-S.y))+85;S.pit=-.62;aviso(movil?'Pulgar izquierdo para volar. Subir y Bajar cambian la altura':'Vuela con W A S D. Espacio sube, C baja. Pulsa V para volver al suelo',6)}else{[S.x,S.y]=W.hueco(S.x,S.y);S.z=W.alto(S.x,-S.y);S.pit=0;S.vy=0}$('bAerea').firstChild.data=S.vuelo?'Bajar a la calle ':'Vista aérea ';toque()}
const toque=()=>{$('bSube').textContent=S.vuelo?'Subir':'Saltar';$('bBaja').hidden=!S.vuelo};
const AC={KeyV:vuela,KeyM:()=>abre('plano'),KeyT:()=>hora((S.hora+1)%3),KeyH:()=>abre('ayuda'),KeyR:()=>ruta(),KeyO:()=>abre('opciones'),KeyK:()=>sonido(Son.alterna())};
for(const [b,k] of[['bAerea','KeyV'],['bPlano','KeyM'],['bHora','KeyT'],['bAyuda','KeyH'],['bRuta','KeyR'],['bSon','KeyK'],['bOpc','KeyO'],['mini','KeyM']])$(b).addEventListener('click',e=>{AC[k]();e.currentTarget.blur()});
$('mini').addEventListener('keydown',e=>{if(e.key==='Enter')abre('plano')});
addEventListener('keydown',e=>{if(e.code==='Escape'||(e.code==='KeyM'&&!$('plano').hidden)){if(abierta()){cierra();e.preventDefault()}return}if(!S.jugando||abierta()||e.ctrlKey||e.metaKey||e.altKey)return;if(/^Arrow|Space/.test(e.code)&&!(e.target.closest?.('button')))e.preventDefault();if(e.repeat)return;if(AC[e.code]){e.preventDefault();AC[e.code]()}else tecla[e.code]=1});
addEventListener('keyup',e=>tecla[e.code]=0);addEventListener('blur',()=>{for(const k in tecla)tecla[k]=0});
const mira=(dx,dy,s=.0023)=>{S.yaw-=dx*s;S.pit=Math.max(-1.5,Math.min(1.5,S.pit-dy*s))};
document.addEventListener('mousemove',e=>{if(document.pointerLockElement===$('gl'))mira(e.movementX,e.movementY)});
const ded=new Map(),joy={x:0,y:0};
$('gl').addEventListener('pointerdown',e=>{if(!S.jugando)return;if(e.pointerType==='mouse'){atrapa()}try{$('gl').setPointerCapture(e.pointerId)}catch{}const j=e.pointerType!=='mouse'&&e.clientX<innerWidth*.42&&e.clientY>innerHeight*.35;ded.set(e.pointerId,{x:e.clientX,y:e.clientY,j,x0:e.clientX,y0:e.clientY})});
$('gl').addEventListener('pointermove',e=>{const d=ded.get(e.pointerId);if(!d||document.pointerLockElement)return;if(d.j){const a=e.clientX-d.x0,b=e.clientY-d.y0,l=Math.max(48,Math.hypot(a,b));joy.x=a/l;joy.y=b/l;$('joy').firstElementChild.style.transform=`translate(${joy.x*38}px,${joy.y*38}px)`}else mira(e.clientX-d.x,e.clientY-d.y,.0048);d.x=e.clientX;d.y=e.clientY});
for(const t of['pointerup','pointercancel'])$('gl').addEventListener(t,e=>{if(ded.get(e.pointerId)?.j){joy.x=joy.y=0;$('joy').firstElementChild.style.transform=''}ded.delete(e.pointerId)});

// --- plano y viaje rápido
function viaja(x,y){[S.x,S.y]=W.hueco(x,y);S.vuelo=false;$('bAerea').firstChild.data='Vista aérea ';toque();S.z=W.alto(S.x,-S.y);S.vy=0;S.pit=0;cierra()}
function plano(){const c=$('mapa'),[X0,,,Y1]=W.ext;c.width=mapaBase.width;c.height=mapaBase.height;const g=c.getContext('2d');g.drawImage(mapaBase,0,0);const P=(x,y)=>[(x-X0)*mE,(Y1-y)*mE];g.textAlign='center';g.textBaseline='middle';g.font='700 13px "Alegreya Sans",sans-serif';const R0=ORDEN.map(i=>joyas.find(j=>j.i===i));g.strokeStyle='#0d2760';g.lineWidth=2;g.setLineDash([7,6]);g.beginPath();R0.forEach((j,k)=>g[k?'lineTo':'moveTo'](...P(j.x,j.y)));g.stroke();g.setLineDash([]);const oc=R0.map(j=>{const [a,b]=P(j.x,j.y);return[a-11,b-11,a+11,b+11]});g.save();g.font='600 11px "Alegreya Sans",sans-serif';g.textAlign='left';g.strokeStyle='#fff';{const [a,b]=P(S.x,S.y);oc.push([a-13,b-13,a+13,b+13])}for(const [,t,x,y] of COMERCIOS){const [a,b]=P(x,y);oc.push([a-5,b-5,a+5,b+5]);g.fillStyle=TIPOS[t][1];g.lineWidth=1.5;g.beginPath();g.arc(a,b,4.5,0,7);g.fill();g.stroke()}
 for(const [n,t,x,y] of COMERCIOS){const [a,b]=P(x,y);g.fillStyle=TIPOS[t][1];const w=g.measureText(n).width,s=[[a+7,b],[a-7-w,b],[a-w/2,b+12],[a-w/2,b-12]].map(([u,v])=>[u,v,[u-1,v-6,u+w+1,v+6]]).find(([,,r])=>!oc.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1])); // el nombre, donde no tape a otro
  if(!s)continue;oc.push(s[2]);g.lineWidth=3;g.strokeText(n,s[0],s[1]);g.fillText(n,s[0],s[1])}g.restore();
 R0.forEach((j,k)=>{const [a,b]=P(j.x,j.y);g.fillStyle=hechas.has(j.i)?'#fff':'#e9b020';g.beginPath();g.arc(a,b,10,0,7);g.fill();g.stroke();g.fillStyle='#0d2760';g.fillText(k+1,a,b+1)});
 const [a,b]=P(S.x,S.y);g.save();g.translate(a,b);g.rotate(-S.yaw);g.fillStyle='#d3202a';g.strokeStyle='#fff';g.beginPath();g.moveTo(0,-13);g.lineTo(9,10);g.lineTo(0,5);g.lineTo(-9,10);g.closePath();g.fill();g.stroke();g.restore();const m=c.parentElement;m.scrollLeft=a-m.clientWidth/2;m.scrollTop=b-m.clientHeight/2}
$('mapa').addEventListener('click',e=>{const r=$('mapa').getBoundingClientRect();viaja(W.ext[0]+(e.clientX-r.left)/mE,W.ext[3]-(e.clientY-r.top)/mE)});
// deja al jugador en la calle, de frente a una puerta: hacia fuera es donde menos casa hay alrededor
function deFrente(x,y,vx,vy){if(vx!==undefined){viaja(vx,vy);S.x=vx;S.y=vy;S.z=W.alto(vx,-vy);S.yaw=Math.atan2(vx-x,y-vy);return}let u=0,v=0;for(let r=1;r<6;r++)for(let a=0;a<6.28;a+=.26){const c=Math.cos(a),s=Math.sin(a);if(!W.dentro(x+c*r,y+s*r)){u+=c;v+=s}}
 const l=Math.hypot(u,v)||1;let d=2;while(d<8&&!W.dentro(x+u/l*(d+2),y+v/l*(d+2)))d+=.5;const X=x+u/l*d,Y=y+v/l*d,q=W.choca(X,Y,.5);viaja(X,Y);if(!W.dentro(X,Y,1)&&q&&Math.hypot(q[0]-X,q[1]-Y)<.1){S.x=X;S.y=Y;S.z=W.alto(X,-Y)}S.yaw=Math.atan2(S.x-x,y-S.y)}
$('ir').addEventListener('change',e=>{const v=e.target.value,i=+v.slice(1);if(!v)return;if(v[0]==='l'){irA(ORDEN[i]);cierra()}else if(v[0]==='n')deFrente(...COMERCIOS[i].slice(2));else{const p=W.calles[i].p,q=p[p.length>>1];viaja(q[0],q[1])}e.target.value='';e.target.blur()});
const cm=$('mini').getContext('2d');
function mini(){const g=cm,[X0,,,Y1]=W.ext,z=1.5;g.save();g.fillStyle='#c9cda0';g.fillRect(0,0,340,340);g.translate(170,170);g.rotate(S.yaw);g.scale(z/mE*1,z/mE*1);const a=(S.x-X0)*mE,b=(Y1-S.y)*mE,r=125*mE/ .75;g.drawImage(mapaBase,a-r,b-r,2*r,2*r,-r,-r,2*r,2*r);g.restore();const sg=sigue();for(const j of joyas){if(hechas.has(j.i))continue;let dx=(j.x-S.x)*z,dy=-(j.y-S.y)*z,c=Math.cos(S.yaw),s=Math.sin(S.yaw),X=dx*c-dy*s,Y=dx*s+dy*c,l=Math.hypot(X,Y);if(l>152){X*=152/l;Y*=152/l}g.fillStyle='#e9b020';g.strokeStyle='#0d2760';g.lineWidth=3;g.beginPath();g.arc(170+X,170+Y,j===sg?13:l>152?5:8,0,7);g.fill();g.stroke()}g.fillStyle='#d3202a';g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(170,154);g.lineTo(181,183);g.lineTo(170,177);g.lineTo(159,183);g.closePath();g.fill();g.stroke()}

// cada pieza cuenta el siguiente capítulo del tesoro: manda el orden en que se han encontrado
const capitulo=i=>{const n=[...hechas].indexOf(i);return n<0||!TESORO[n]?null:[n+1,...TESORO[n]]};
function cuento(id,i){const c=capitulo(i),e=$(id);e.hidden=!c;if(c){e.firstElementChild.textContent=`Pieza ${c[0]} de ${PIEZAS.length}. ${c[1]}`;e.lastElementChild.textContent=c[2]}}
// siguiente parada sin visitar, en el orden del recorrido
const sigue=()=>{const i=ORDEN.find(i=>!hechas.has(i));return i==null?null:joyas.find(j=>j.i===i)},lejos=j=>Math.round(Math.hypot(j.x-S.x,j.y-S.y));
function ficha(i,nueva){const [n,,,ep,tx]=PARADAS[i],s=sigue();cierra();$('fNum').textContent=`Parada ${ORDEN.indexOf(i)+1} de ${ORDEN.length}`;$('fTit').textContent=n;$('fEp').textContent=ep;$('fTx').textContent=tx;cuento('fTes',i);$('fSig').textContent=s?`Siguiente parada: ${s.n}, a ${lejos(s)} m.`:FINAL;$('fSeguir').textContent=s?'Seguir la ruta':'Volver al pueblo';abre('ficha')}
function recoge(j){hechas.add(j.i);guarda('piezas',[...hechas]);marca();Son.campana(hechas.size===PIEZAS.length?294:440);if(hechas.size===PIEZAS.length)ficha(j.i,true)}
// información al acercarse a un marcador: aparece sin parar el juego y se va al alejarse
let cerca=null;const irA=i=>{const j=joyas.find(j=>j.i===i);let m=-1,b=0;for(let k=0;k<16;k++){const a=k*.3927;let d=0;while(d<9&&!W.dentro(j.x+Math.cos(a)*(d+.5),j.y+Math.sin(a)*(d+.5),.5))d+=.5;if(d>m){m=d;b=a}}const r=Math.min(3,m-.3);viaja(j.x,j.y);[S.x,S.y]=W.choca(j.x+Math.cos(b)*r,j.y+Math.sin(b)*r,.4);S.z=W.alto(S.x,-S.y);S.yaw=Math.atan2(S.x-j.x,j.y-S.y)};
function informa(){let j=null;if(!S.vuelo)for(const k of joyas)if(lejosR(k)<(k===cerca?6.5:4.2)&&(!j||lejosR(k)<lejosR(j)))j=k;if(j===cerca)return;cerca=j;$('info').hidden=!j;if(!j)return;const nueva=!hechas.has(j.i);if(nueva)recoge(j);const [n,,,ep,tx]=PARADAS[j.i],s=sigue();$('iTit').textContent=n;$('iEp').textContent=ep;$('iTx').textContent=tx;cuento('iTes',j.i);$('iTes').classList.toggle('nueva',nueva);$('iSig').textContent=s?`Siguiente parada: ${s.n}, a ${lejos(s)} m.`:''}
const lejosR=j=>Math.hypot(j.x-S.x,j.y-S.y);
function ruta(){$('paradas').replaceChildren(...ORDEN.map(i=>{const li=document.createElement('li'),b=document.createElement('b'),s=document.createElement('small'),d=document.createElement('div'),h=hechas.has(i),j=joyas.find(j=>j.i===i);b.textContent=PARADAS[i][0];s.textContent=h?PARADAS[i][3]:`Sin visitar, a ${lejos(j)} m`;const bt=(t,f)=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.setAttribute('aria-label',t+': '+PARADAS[i][0]);x.addEventListener('click',f);d.append(x)};if(h)bt('Leer',()=>ficha(i));bt('Ir',()=>irA(i));li.className=h?'vista':'';li.append(b,s,d);return li}));
 const T0=[...hechas].map(capitulo).filter(Boolean);$('relato').replaceChildren(...T0.map(([,t,x])=>{const li=document.createElement('li'),b=document.createElement('b'),p=document.createElement('p');b.textContent=t;p.textContent=x;li.append(b,p);return li}));$('faltan').textContent=!T0.length?'Encuentra la primera pieza y empieza la historia.':T0.length<PIEZAS.length?`La historia sigue en la próxima pieza. Te ${PIEZAS.length-T0.length===1?'falta una':'faltan '+(PIEZAS.length-T0.length)}.`:'Has reunido todas las piezas.';abre('ruta')}

// --- opciones: se guardan en este navegador
function opciones(){guarda('opciones2',OP);if(vida){vida.personas(!!OP.personas);vida.pajaros(!!OP.pajaros)}sol.castShadow=!!OP.sombras;luces.forEach(l=>l.visible=!!U.noche.value&&!!OP.luces);S.luzT=-9;sombra=null;$('fps').hidden=!OP.fps;const v=OP.nitidez==='baja'?Math.min(PRM,.8):OP.nitidez==='alta'?PRM:pr;if(v!==pr){pr=v;R.setPixelRatio(pr)}
 for(const k of['personas','pajaros','sombras','luces','fps'])$('o_'+k).checked=!!OP[k];$('o_nitidez').value=OP.nitidez;$('o_mercadillo').value=OP.mercadillo;$('o_fiesta').value=OP.fiesta;mercado();fiesta()}
// mercadillo del parque: los domingos de 9 a 14 h por el reloj del aparato, o cuando se pida en las opciones
function mercado(){if(!W)return;const si=OP.mercadillo==='si'||(OP.mercadillo==='auto'&&abierto());$('irMerca').hidden=!si;if(si===mercado.hay)return;mercado.hay=si;W.mercadillo(si);if(S.jugando&&!S.vuelo&&enRecinto(S.x,S.y))viaja(CENTRO[0],CENTRO[1]); // que nadie se quede dentro de un puesto
 dibuja.t=-9;sombra=null;if(si&&S.jugando&&OP.mercadillo==='auto')aviso('Es domingo: hay mercadillo en la explanada del parque',7)}
// fiestas: la que toque por la fecha, la que se elija en las opciones o ninguna
function fiesta(){if(!W)return;const q=OP.fiesta==='auto'?cual():OP.fiesta==='no'?null:OP.fiesta;$('irFiesta').hidden=!q;if(q===fiesta.hay)return;fiesta.hay=q;W.fiesta(q);dibuja.t=-9;sombra=null}
setInterval(()=>{mercado();fiesta()},30000);
$('o_fiesta').addEventListener('change',e=>{OP.fiesta=e.target.value;opciones()});
$('irFiesta').addEventListener('click',()=>{empieza();const [x,y,a,b]=FIESTAS[fiesta.hay].ir;viaja(x,y);S.yaw=Math.atan2(-a,b);S.pit=.12;hora(2)});
$('o_mercadillo').addEventListener('change',e=>{OP.mercadillo=e.target.value;opciones()});
$('irMerca').addEventListener('click',()=>{viaja(CENTRO[0],CENTRO[1]);S.yaw=Math.atan2(-CENTRO[2],CENTRO[3])});
for(const k of['personas','pajaros','sombras','luces','fps'])$('o_'+k).addEventListener('change',e=>{OP[k]=+e.target.checked;opciones()});$('o_nitidez').addEventListener('change',e=>{OP.nitidez=e.target.value;opciones()});
$('oRapido').addEventListener('click',()=>{Object.assign(OP,{personas:0,pajaros:0,sombras:0,luces:0,nitidez:'baja'});opciones()});$('oBonito').addEventListener('click',()=>{Object.assign(OP,{personas:0,pajaros:1,sombras:1,luces:1,nitidez:'auto'});opciones()});

// si el aparato retira la gráfica (al volver de otra aplicación, por ejemplo), se vuelve a cargar en el mismo sitio
$('gl').addEventListener('webglcontextlost',e=>{e.preventDefault();R.setAnimationLoop(null);if(S.jugando)guarda('pos',[S.x,S.y,S.yaw]);const v=()=>{if(!document.hidden)location.reload()};if(document.hidden)document.addEventListener('visibilitychange',v);else{const t=+(sessionStorage.tdj_grafica||0);if(Date.now()-t>60000){sessionStorage.tdj_grafica=Date.now();v()}else aviso('El aparato ha parado el dibujo. Recarga la página para seguir',9999)}});
// --- bucle
let proce=null,ult=performance.now(),cua=0,camina=0;
function mueve(dt){const f=(tecla.KeyW||tecla.ArrowUp||0)-(tecla.KeyS||tecla.ArrowDown||0)-joy.y,l=(tecla.KeyD||0)-(tecla.KeyA||0)+joy.x;S.yaw+=((tecla.ArrowLeft||0)-(tecla.ArrowRight||0))*1.9*dt;
 const m=Math.hypot(f,l),k=m>1?1/m:1,cor=tecla.ShiftLeft||tecla.ShiftRight||(m>.97&&(joy.x||joy.y)),v=S.vuelo?(cor?150:55):(cor?8.5:3.6),sn=Math.sin(S.yaw),cs=Math.cos(S.yaw),dx=(-sn*f+cs*l)*k*v*dt,dy=(cs*f+sn*l)*k*v*dt,[X0,X1,Y0,Y1]=W.ext;
 if(S.vuelo){S.x+=dx;S.y+=dy;S.z+=((tecla.Space||0)-(tecla.KeyC||0))*45*dt;S.z=Math.max(S.z,W.alto(S.x,-S.y)+16);S.z=Math.min(S.z,900)}
 else{const n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/.25));for(let i=0;i<n;i++){const [a,b]=W.choca(S.x+dx/n,S.y+dy/n,.36,S.z);if(W.dentro(a,b)&&!W.dentro(S.x,S.y))break;S.x=a;S.y=b}const g=W.apoyo(S.x,S.y,S.z);if(tecla.Space&&S.z<=g+.02)S.vy=5.4;S.vy-=12*dt;S.z+=S.vy*dt;if(S.z<g||(S.vy<=0&&S.z-g<.25)){S.z=g;S.vy=0}const c0=Math.floor(camina);camina+=Math.hypot(dx,dy)/(cor?1.3:.8);if(m>.1&&Math.floor(camina)!==c0&&S.vy===0)Son.pisa()}
 S.x=Math.max(X0+30,Math.min(X1-30,S.x));S.y=Math.max(Y0+30,Math.min(Y1-30,S.y))}
// el paso no atraviesa a quien juega: lo aparta a un lado
function aparta(p){if(S.vuelo||!p.fuera)return;const c=Math.cos(p.ang),s=Math.sin(p.ang),x=S.x-p.x,y=S.y-p.y,u=x*c+y*s,v=y*c-x*s;if(Math.abs(u)>3.4||Math.abs(v)>1.45)return;const w=(v<0?-1:1)*1.45,[a,b]=W.choca(p.x+c*u-s*w,p.y+s*u+c*w,.36,S.z);if(!W.dentro(a,b)){S.x=a;S.y=b}}
function dibuja(){const s=S.vuelo?Math.min(420,120+(S.z-W.alto(S.x,-S.y))*1.6):movil?72:95,c=sol.shadow.camera;if(c.right!==s){c.left=c.bottom=-s;c.right=c.top=s;c.near=1;c.far=1400;c.updateProjectionMatrix()}
 const q=2*s/sol.shadow.mapSize.x*8,ad=S.vuelo?s*.5:30,fx=Math.round((S.x-Math.sin(S.yaw)*ad)/q)*q,fy=Math.round((S.y+Math.cos(S.yaw)*ad)/q)*q;
 // las sombras solo se recalculan al alejarse un poco: es lo mismo a la vista y ahorra dibujar el pueblo dos veces
 if(!sombra||sombra[2]!==s||sombra[3]!==S.sol||Math.hypot(fx-sombra[0],fy-sombra[1])>s*(movil?.2:.13)||(OP.personas&&!movil&&cua%3===0)){sombra=[fx,fy,s,S.sol];sol.target.position.set(fx,W.alto(fx,-fy),-fy);sol.position.copy(sol.target.position).addScaledVector(S.sol,650);R.shadowMap.needsUpdate=true}
 if(S.t-(dibuja.t??-9)>.25||Math.hypot(S.x-(dibuja.x??1e9),S.y-dibuja.y)>12){dibuja.t=S.t;dibuja.x=S.x;dibuja.y=S.y;W.ajusta(S.x,S.y,S.z-W.alto(S.x,-S.y))}
 cam.position.set(S.x,S.z+(S.vuelo?0:1.66+Math.sin(camina*3.1416)*.025),-S.y);cam.rotation.set(S.pit+.0013,S.yaw,0);cie.position.copy(cam.position);
 if(U.noche.value&&OP.luces&&S.t-(S.luzT??-9)>.3){S.luzT=S.t;const l=W.farolas.map(f=>[f,(f[0]-S.x)**2+(f[2]+S.y)**2]).sort((a,b)=>a[1]-b[1]);luces.forEach((p,i)=>p.position.set(l[i][0][0],l[i][0][1]+4.1,l[i][0][2]))}
 vida.mueve(dibuja.dt||0,S,R);dibuja.dt=0;W.olivar(S.x,S.y);R.render(E,cam)}
// si el aparato va justo, baja la definición poco a poco; si va sobrado, la recupera
let fN=0,fT=0,fE=0,fM=PRM,fS=false;function fluye(dt){if(!S.jugando||document.hidden)return;fT+=dt;if(++fN<50)return;const m=fT/fN;fN=fT=0;if(OP.fps)$('fps').textContent=`${Math.round(1/m)} imágenes por segundo, definición ${Math.round(pr/PRM*100)} %`;if(OP.nitidez!=='auto')return;if(fE>0){fE--;return}const v=m>.045?Math.max(.7,pr-.5):m>.030?Math.max(.7,pr-.25):m>.0215?Math.max(Math.min(1,PRM),pr-.2):m<.0185&&pr<fM?Math.min(fM,pr+(movil?.25:.1)):pr;if(Math.abs(v-pr)>.01){if(v<pr&&fS)fM=v;fS=v>pr; // si al subirla se atasca, no lo intenta más: cambiar el tamaño del lienzo una y otra vez también gasta memoria
 fE=v>pr?6:1;pr=v;if(movil)guarda('def',pr);R.setPixelRatio(pr)}}
function paso(now){const dt=Math.min(.05,(now-ult)/1000);ult=now;S.t+=dt;U.tiempo.value=S.t;dibuja.dt=dt;fluye(dt);if(S.jugando&&!abierta())mueve(dt);
 proce=anda(dt,S.t);if(proce&&S.jugando)aparta(proce);
 for(const j of joyas){const h=hechas.has(j.i);j.p.rotation.y=Math.atan2(S.x-j.x,j.y-S.y);j.a.material.opacity=h?.3:.5+.2*Math.sin(S.t*2.2);j.a.material.color.set(h?0xffffff:0xe9b020)}
 if(S.jugando&&!abierta())informa();
 dibuja();if(++cua%5===0&&S.jugando){Son.procesion(S,proce);Son.ambiente(S,U.noche.value>0,[[717,-170,34],[44.2,15.8,24]],[-60,-55],fuego()&&!S.vuelo?Math.max(0,1-Math.hypot(S.x-CHISCO[0],S.y-CHISCO[1])/38):0);mini();const n=S.vuelo?'':W.calleEn(S.x,S.y);if($('calle').textContent!==n){$('calle').textContent=n;const m=MURALLA[n];if(m&&!muros.has(m)){muros.add(m);aviso(m,8)}}}
 if(cua%30===0&&S.jugando){const p=sigue();$('pista').textContent=p?`${p.n}, a ${lejos(p)} m`:'Lo has encontrado entero';if(cua%180===0)guarda('pos',[S.x,S.y,S.yaw])}}
addEventListener('pagehide',()=>{if(S.jugando)guarda('pos',[S.x,S.y,S.yaw])});
// para pruebas desde la consola
window.juego={S,R,E,tecla,joyas,hora,vuela,viaja,recoge,ficha,get W(){return W},foto(o={}){Object.assign(S,o);if(!S.vuelo)S.z=W.alto(S.x,-S.y);R.setAnimationLoop(null);dibuja();return R.info.render},mueve,paso};

try{const D=await carga();W=await crear(D,E,t=>$('entrar').textContent=t,R);prepara()}catch(e){console.error(e);$('entrar').textContent='No se ha podido cargar. Recarga la página.'}
