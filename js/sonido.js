// Sonido sintetizado en el momento, sin archivos: pasos, viento, pájaros, grillos, agua, campanas y tambores.
let cx,ma,ru,vie,agua,tP=0,tG=0,ult=-1,mudo=false;
try{mudo=localStorage.getItem('tdj_mudo')==='1'}catch{}
export const callado=()=>mudo;
export function enciende(){if(cx){cx.resume?.();return}try{cx=new AudioContext();ma=cx.createGain();ma.gain.value=mudo?0:1;ma.connect(cx.destination);
 const n=cx.sampleRate*3;ru=cx.createBuffer(1,n,cx.sampleRate);const d=ru.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;for(let i=0;i<2000;i++){const k=i/2000;d[i]=d[i]*k+d[n-2000+i]*(1-k)}
 const capa=(tipo,f,q)=>{const s=cx.createBufferSource(),b=cx.createBiquadFilter(),g=cx.createGain();s.buffer=ru;s.loop=true;s.loopEnd=(n-2000)/cx.sampleRate;b.type=tipo;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b).connect(g).connect(ma);s.start();return g};vie=capa('lowpass',320,.3);agua=capa('bandpass',1500,.5)}catch{cx=null}}
export const alterna=()=>{enciende();mudo=!mudo;try{localStorage.setItem('tdj_mudo',mudo?'1':'0')}catch{}if(cx)ma.gain.setTargetAtTime(mudo?0:1,cx.currentTime,.05);return mudo};
export function pisa(){if(!cx||mudo)return;const t=cx.currentTime,s=cx.createBufferSource(),f=cx.createBiquadFilter(),g=cx.createGain();s.buffer=ru;f.type='lowpass';f.frequency.value=600+Math.random()*250;g.gain.setValueAtTime(.15,t);g.gain.exponentialRampToValueAtTime(.0005,t+.085);s.connect(f).connect(g).connect(ma);s.start(t,Math.random()*2,.1)}
export function campana(f=440,v=1,t0=0){if(!cx||mudo)return;const t=cx.currentTime+t0;[1,2.01,2.98,4.2].forEach((m,i)=>{const o=cx.createOscillator(),g=cx.createGain(),z=2.4/(i*.5+1);o.frequency.value=f*m;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.13*v/(i+1),t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+z);o.connect(g).connect(ma);o.start(t);o.stop(t+z+.1)})}
const pio=(f,f2,t,l,v)=>{const o=cx.createOscillator(),g=cx.createGain(),p=cx.createStereoPanner?.();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+l);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+l*.2);g.gain.exponentialRampToValueAtTime(.0001,t+l);o.connect(g);if(p){p.pan.value=pio.pan;g.connect(p).connect(ma)}else g.connect(ma);o.start(t);o.stop(t+l+.02)};
// tambores de la procesión: bombo y caja a paso lento. Toque inventado, no es una marcha conocida
const parche=(t,v,f,l)=>{const o=cx.createOscillator(),g=cx.createGain();o.frequency.setValueAtTime(f*1.7,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+l);o.connect(g).connect(ma);o.start(t);o.stop(t+l+.02)};
const bordon=(t,v)=>{const s=cx.createBufferSource(),f=cx.createBiquadFilter(),g=cx.createGain();s.buffer=ru;f.type='bandpass';f.frequency.value=2100;f.Q.value=.7;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+.09);s.connect(f).connect(g).connect(ma);s.start(t,Math.random()*2,.1)};
let tT=0,nT=0;
export function procesion(S,p){if(!cx||mudo||cx.state!=='running'||!p||!p.suena)return;const d=Math.hypot(p.bx-S.x,p.by-S.y,S.vuelo?60:0),v=Math.max(0,1-d/130)**2;if(v<.004)return;const t=cx.currentTime;if(tT<t)tT=t+.03;
 while(tT<t+.3){const k=nT%8;if(k===0||k===4)parche(tT,.62*v,k?66:56,.65);if(k===2||k===6||k===7)bordon(tT,.17*v);if(k===3)for(let i=0;i<4;i++)bordon(tT+i*.07,.08*v);tT+=.29;nT++}}
// fuentes: [[x,y,alcance]], torre: [x,y] del reloj que da las horas del pueblo
export function ambiente(S,noche,fuentes,torre,lumbre=0){if(!cx||mudo||cx.state!=='running')return;const t=cx.currentTime;vie.gain.setTargetAtTime((S.vuelo?.10:.022)*(1+.5*Math.sin(t*.37)*Math.sin(t*.13)),t,.6);
 let a=0;for(const [x,y,r]of fuentes)a=Math.max(a,1-Math.hypot(x-S.x,y-S.y)/r);agua.gain.setTargetAtTime(S.vuelo?0:.10*Math.max(0,a)**2,t,.2);
 // crepitar de la lumbre: chasquidos sueltos
 if(lumbre>0)for(let i=0;i<3;i++)if(Math.random()<.55){const s=cx.createBufferSource(),f=cx.createBiquadFilter(),g=cx.createGain(),u=t+Math.random()*.09,v=.22*lumbre**2*Math.random();s.buffer=ru;f.type='bandpass';f.frequency.value=900+Math.random()*3200;f.Q.value=1.4;g.gain.setValueAtTime(v,u);g.gain.exponentialRampToValueAtTime(.0004,u+.02+Math.random()*.05);s.connect(f).connect(g).connect(ma);s.start(u,Math.random());s.stop(u+.09)}
 if(!noche&&t>tP){tP=t+1.2+Math.random()*4.5;pio.pan=Math.random()*1.6-.8;const n=2+Math.floor(Math.random()*5),f=2700+Math.random()*1900,v=.008+.016*Math.random(),p=.09+Math.random()*.08;for(let i=0;i<n;i++)pio(f*(1+.1*Math.random()),f*(Math.random()<.5?.72:1.28),t+i*p,.06,v)}
 if(noche&&t>tG){tG=t+.72+Math.random()*.5;pio.pan=Math.sin(t*.05)*.6;for(let i=0;i<3;i++)pio(4350,4300,t+i*.055,.045,.007)}
 const h=new Date(),m=h.getHours()*60+h.getMinutes();if(ult<0)ult=m;if(m!==ult){ult=m;if(m%60===0||m%60===30){const v=Math.max(.05,Math.min(.8,1-Math.hypot(torre[0]-S.x,torre[1]-S.y)/900))*.8,n=m%60?1:(m/60%12||12);for(let i=0;i<n;i++)campana(262,v,i*1.7)}}}
