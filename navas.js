// Calle Navas: aceras de adoquín pequeño rojizo, bordillo de ladrillo rojo oscuro y calzada de adoquín gris azulado.
// El suelo lo pinta el sombreador `suelo` (materiales.js) donde la calle lleva la marca `navas`.
// Eje recalculado entre las fachadas del Catastro: el de OpenStreetMap atravesaba dos casas.
const EJE=[[[-46,220.6],[-39.8,222.3],[-33,224.6],[-25.5,227.5],[-12,231.1],[-5.5,232.5],[1,233.5],[7,232],[14.5,229.5],[25.5,224.6],[28.4,222.6]],
 [[28.4,222.6],[34.5,219.9],[45.6,213.9],[50.4,209.3],[55.4,202.4],[60,195.2],[64.9,183.1]]];
export function calles(L,nombres){for(const c of L){const n=nombres[c.n]||'';if(n==='Calle Navas'){const k=c.p[0][0]>0?1:0;c.p=EJE[k].map(p=>[...p]);c.cl=5;c.navas=1;c.w=k?3:2.5}
 // Rabadán termina donde ahora pasa el eje
 else if(n==='Calle Rabadán')for(const p of c.p)if(Math.hypot(p[0]-28.1,p[1]-221.4)<.3){p[0]=28.4;p[1]=222.6}}}
