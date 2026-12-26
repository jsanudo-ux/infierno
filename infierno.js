// Reglas de Infierno. El estado sale siempre de aplicar los mismos sucesos en el mismo orden,
// así que todos los móviles llegan a la misma partida. No toca pantalla ni red.
const Infierno=(()=>{
const SU=['oros','copas','espadas','bastos'],NU=[1,2,3,4,5,6,7,10,11,12];
const azar=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const vivos=S=>S.p.map((_,i)=>i).filter(i=>S.p[i].v>0);
const paso=(S,i,d)=>{const n=S.p.length;do i=(i+d+n)%n;while(S.p[i].v<1);return i};
const der=(S,i)=>paso(S,i,1),izq=(S,i)=>paso(S,i,-1),rey=(S,i)=>S.p[i].c?.n===12;
// bloqueado: el de su derecha tiene un rey y lo ha tocado
const bloq=(S,p)=>p!==S.d&&rey(S,der(S,p))&&!!S.toq[der(S,p)];
const puedeTocar=(S,i)=>S.f==='turno'&&i>=0&&S.p[i].v>0&&rey(S,i)&&!S.toq[i]&&izq(S,i)!==S.d&&S.pend.includes(izq(S,i));
function reparte(S,seed){
  const r=azar(seed),m=SU.flatMap(s=>NU.map(n=>({s,n})));
  for(let i=m.length-1;i;i--){const j=Math.floor(r()*(i+1));[m[i],m[j]]=[m[j],m[i]]}
  S.h++;S.m=m;
  // mano del diablo: más o menos una de cada ocho, nunca en las dos primeras ni dos seguidas
  S.diablo=!S.diablo&&S.h>2&&azar(seed+666)()<.12;S.f='turno';S.toq={};S.pierden=[];S.pend=[];S.repite=false;
  S.p.forEach(x=>{x.c=x.v>0?m.pop():null;x.ok=false});
  for(let i=der(S,S.d);;i=der(S,i)){S.pend.push(i);if(i===S.d)break}
  S.t=S.pend[0];
}
// Opciones: v manos que puede perder cada uno, e céntimos que pone cada uno, r cuántos cobran
const OPC={v:[10,5,20],e:[0,100,200],r:[1,2]};
const opciones=o=>Object.fromEntries(Object.entries(OPC).map(([k,l])=>[k,l.includes(o?.[k])?o[k]:l[0]]));
function empieza(js,seed,o){o=opciones(o);const S={o,p:js.map(({id,name,f})=>({id,name,f,v:o.v,va:o.v,k:0,aus:false,fuera:0,st:{pasa:0,queda:0,toca:0,blo:0,as:0}})),d:Math.floor(azar(seed)()*js.length),h:0};reparte(S,seed+1);return S}
function resuelve(S){
  const v=vivos(S);v.forEach(i=>{if(S.p[i].c.n===1)S.p[i].st.as++});const min=Math.min(...v.map(i=>S.p[i].c.n)),l=v.filter(i=>S.p[i].c.n===min);
  const quita=S.diablo?2:1;
  S.pierden=l;S.min=min;S.f='fin';S.p.forEach(x=>x.va=x.v);
  if(l.length===v.length&&l.every(i=>S.p[i].v<=quita)){S.repite=true;return}
  l.forEach(i=>{const x=S.p[i];x.v=Math.max(0,x.v-quita);if(S.diablo)x.st.dia=(x.st.dia||0)+1;if(!x.v)x.fuera=x.k=S.h});
  const a=vivos(S);
  if(a.length===1){S.f='gana';S.g=a[0]}
}
// Aplica un suceso. Devuelve qué ha pasado, o null si ya no vale (llega tarde o repetido).
function aplica(S,e){
  if(e.k==='n'){if(S.f!=='fin'||e.h!==S.h)return null;S.d=der(S,S.d);reparte(S,e.s);return{k:'reparte'}}
  if(e.h!==S.h||S.f!=='turno')return null;
  if(e.k==='t'){if(!puedeTocar(S,e.p))return null;S.toq[e.p]=1;S.p[e.p].st.toca++;return{k:'toque',p:e.p,a:izq(S,e.p)}}
  if((e.k!=='m'&&e.k!=='x')||e.p!==S.t)return null;
  const p=e.p,x=S.p[p],o={k:'queda',p};x.aus=e.k==='x';if(bloq(S,p))x.st.blo++;
  if(e.k==='m'&&e.v&&!bloq(S,p)){
    o.da=x.c;
    if(p===S.d){x.c=S.m.pop();o.k='mazo';o.coge=x.c}
    else{const r=der(S,p),y=S.p[r];o.k='pasa';o.r=r;o.coge=y.c;y.c=x.c;x.c=o.coge;y.ok=y.c.n>x.c.n}
  }
  x.st[o.k==='queda'?'queda':'pasa']++;
  S.pend.shift();
  if(S.pend.length)S.t=S.pend[0];else resuelve(S);
  return o;
}
// Puntos de la partida: uno, más uno por cada jugador que ha caído antes que tú
const puntos=S=>S.p.map(x=>1+S.p.filter(y=>y.k&&(!x.k||y.k<x.k)).length);
// Lo que gana o pierde cada uno, en céntimos. Si cobran dos, el segundo se lleva el 30 %
const bote=S=>S.p.length*S.o.e;
function dinero(S){
  const n=S.p.map(()=>-S.o.e);let b=bote(S);
  if(S.o.r===2&&S.p.length>2){const K=Math.max(...S.p.map(x=>x.k)),s=S.p.map((_,i)=>i).filter(i=>i!==S.g&&S.p[i].k===K),c=Math.floor(b*.3/s.length/10)*10;s.forEach(i=>{n[i]+=c;b-=c})}
  n[S.g]+=b;return n;
}
// Lo que tiene que superar el que reparte: la más baja de los demás (si empata, también pierde)
const liston=S=>Math.min(...vivos(S).filter(i=>i!==S.d).map(i=>S.p[i].c.n));
const maquina=(S,p)=>p===S.d?S.p[p].c.n<=liston(S):!S.p[p].ok&&S.p[p].c.n<(Math.random()<.5?5:6);
return {id:'infierno',nombre:'Infierno',min:2,max:12,altas:[12,11,10],mesas:[3,4,5,6],falta:n=>n<2?'Falta alguien más':'',gano:(S,i)=>S.g===i,empieza,aplica,vivos,der,izq,bloq,puedeTocar,maquina,liston,puntos,opciones,OPC,bote,dinero};
})();
