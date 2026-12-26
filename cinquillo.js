// Reglas del cinquillo. Se reparten todas las cartas; sale el 5 de oros y se va subiendo y bajando desde cada 5.
const Cinquillo=(()=>{
const SU=['oros','copas','espadas','bastos'],NU=[1,2,3,4,5,6,7,10,11,12],ix=n=>NU.indexOf(n);
const azar=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const OPC={a:[0,1],e:[0,100,200]},opciones=o=>({a:o?.a===1?1:0,e:OPC.e.includes(o?.e)?o.e:0}),nombre=c=>c.s+'-'+c.n;
const der=(S,i)=>(i+1)%S.p.length;
function empieza(js,seed,o){
  const S={o:opciones(o),p:js.map(({id,name,f})=>({id,name,f,c:[],aus:false,st:{falla:0,pasa:0,tapa:0,cierra:0}})),d:Math.floor(azar(seed)()*js.length),h:1,f:'turno',m:{}},r=azar(seed+1),m=SU.flatMap(s=>NU.map(n=>({s,n})));
  for(let i=m.length-1;i;i--){const j=Math.floor(r()*(i+1));[m[i],m[j]]=[m[j],m[i]]}
  for(let i=der(S,S.d);m.length;i=der(S,i))S.p[i].c.push(m.pop());
  S.p.forEach(x=>x.c.sort((a,b)=>SU.indexOf(a.s)-SU.indexOf(b.s)||a.n-b.n));SU.forEach(s=>S.m[s]=null);
  S.t=S.p.findIndex(x=>x.c.some(c=>c.s==='oros'&&c.n===5));return S}
// m[palo] = [más baja, más alta] echadas, como posición en NU
const cabe=(S,c)=>{if(!S.m.oros)return c.s==='oros'&&c.n===5;const q=S.m[c.s],i=ix(c.n);return c.n===5?!q:!!q&&(i===q[0]-1||i===q[1]+1)};
const echables=(S,p)=>S.p[p].c.filter(c=>cabe(S,c));
const huecos=S=>SU.flatMap(s=>S.m[s]?[S.m[s][0]-1,S.m[s][1]+1].filter(i=>i>=0&&i<10).map(i=>s+'-'+NU[i]):[S.m.oros||s==='oros'?s+'-5':null]).filter(Boolean);
function aplica(S,e){
  if(e.h!==S.h||S.f!=='turno'||e.p!==S.t)return null;const p=e.p,x=S.p[p],l=echables(S,p);let c=null;
  // Intento fallido: echar una que no cabe o pasar pudiendo. No cambia el turno, pero se entera toda la mesa
  if(e.k==='f'){const q=e.c?x.c.find(q=>nombre(q)===e.c):null;if(e.c?!q||cabe(S,q):!l.length)return null;x.st.falla++;return{k:'falla',p,c:q}}
  if(e.k==='x')c=l[0]||null;else if(e.k==='m'){c=l.find(q=>nombre(q)===e.c);if(!c)return null}else if(e.k!=='p'||l.length)return null;
  x.aus=e.k==='x';S.h++;
  if(!c){x.st.pasa++;const w=huecos(S);S.p.forEach((y,i)=>{if(i!==p&&y.c.some(q=>w.includes(nombre(q))))y.st.tapa++});S.t=der(S,p);return{k:'paso',p}}
  x.c.splice(x.c.indexOf(c),1);const i=ix(c.n),q=S.m[c.s];S.m[c.s]=q?[Math.min(q[0],i),Math.max(q[1],i)]:[i,i];if(i===0||i===9)x.st.cierra++;
  if(!x.c.length){S.f='gana';S.g=p}else S.t=der(S,p);
  return{k:'echa',p,c};
}
const bote=S=>S.p.length*S.o.e,dinero=S=>S.p.map((_,i)=>(i===S.g?bote(S):0)-S.o.e);
// Prefiere abrir camino a sus propias cartas y no dárselo a los demás
function maquina(S,p){
  const l=echables(S,p);if(!l.length)return null;const H=S.p[p].c,ten=(s,i)=>H.some(c=>c.s===s&&ix(c.n)===i);
  const val=c=>{const i=ix(c.n);let v=0;for(const d of c.n===5?[-1,1]:[i<4?-1:1]){let k=i+d,mias=0,otra=false;for(let z=1;k>=0&&k<10;k+=d,z++)if(ten(c.s,k)){mias+=3/z}else if(z===1)otra=true;v+=mias-(otra?1.5:0)}return v+Math.random()*.3};
  return nombre(l.map(c=>[val(c),c]).sort((a,b)=>b[0]-a[0])[0][1]);
}
return {id:'cinquillo',nombre:'Cinquillo',min:2,max:8,altas:[12,11,10],mesas:[3,4,5,6],abanico:[['espadas',12],['copas',5],['bastos',11],['oros',5]],SU,NU,empieza,aplica,der,echables,huecos,maquina,carta:nombre,opciones,OPC,bote,dinero,
 falta:n=>n<2?'Falta alguien más':'',gano:(S,i)=>S.g===i,puntos:S=>S.p.map((_,i)=>i===S.g?1:0)};
})();
