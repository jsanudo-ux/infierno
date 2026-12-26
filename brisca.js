// Reglas de la brisca. Igual que en Infierno: mismo registro de sucesos, mismo estado en todos los móviles.
const Brisca=(()=>{
const SU=['oros','copas','espadas','bastos'],NU=[1,2,3,4,5,6,7,10,11,12],FUERZA=[2,4,5,6,7,10,11,12,3,1],VALE={1:11,3:10,12:4,11:3,10:2};
const azar=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const vale=c=>VALE[c.n]||0,fz=c=>FUERZA.indexOf(c.n);
const OPC={e:[0,100,200],q:[0,1]}; // e: céntimos que pone cada uno; q: por equipos
const opciones=o=>Object.fromEntries(Object.entries(OPC).map(([k,l])=>[k,l.includes(o?.[k])?o[k]:l[0]]));
const der=(S,i)=>(i+1)%S.p.length;
function reparte(S,seed){
  const n=S.p.length,r=azar(seed);let m=SU.flatMap(s=>NU.map(k=>({s,n:k})));
  // para que cuadre: con 3 jugadores sobra un dos; con 6, los cuatro
  if(n===3)m=m.filter(c=>c.n!==2||c.s!=='copas');if(n===6)m=m.filter(c=>c.n!==2);
  for(let i=m.length-1;i;i--){const j=Math.floor(r()*(i+1));[m[i],m[j]]=[m[j],m[i]]}
  S.p.forEach(x=>{x.c=[];x.pts=0;x.baz=0});for(let k=0;k<3;k++)for(let i=0;i<n;i++)S.p[(S.d+1+i)%n].c.push(m.pop());
  S.tri=m.pop();S.pal=S.tri.s;S.m=m;S.mesa=[];S.ult=null;S.ronda++;S.h++;S.f='turno';S.gr=-1;S.t=der(S,S.d);
}
function empieza(js,seed,o){o=opciones(o);const n=js.length,q=o.q&&(n===4||n===6);
  const S={o,q:!!q,p:js.map(({id,name,f},i)=>({id,name,f,e:q?i%2:i,aus:false,st:{gorda:0,caza:0,pica:0,siete:0,sena:0}})),d:Math.floor(azar(seed)()*n),h:0,ronda:0,gan:Array(q?2:n).fill(0)};reparte(S,seed+1);return S}
const gana=(S,mesa)=>mesa.reduce((a,b)=>{const x=a.c,y=b.c;return y.s===x.s?(fz(y)>fz(x)?b:a):y.s===S.pal?b:a});
const equipo=(S,e)=>S.p.map((_,i)=>i).filter(i=>S.p[i].e===e),ptsEq=(S,e)=>equipo(S,e).reduce((a,i)=>a+S.p[i].pts,0);
const puede7=(S,p)=>S.f==='turno'&&p>=0&&S.t===p&&!!S.tri&&fz(S.tri)>fz({n:7})&&S.p[p].c.some(c=>c.n===7&&c.s===S.pal);
const floja=(S,p)=>{let b=0,q=1e9;S.p[p].c.forEach((c,i)=>{const v=vale(c)*10+fz(c)+(c.s===S.pal?45:0);if(v<q){q=v;b=i}});return b};
const senas=(S,p)=>{const t=S.p[p].c.filter(c=>c.s===S.pal);return t.length?t.sort((a,b)=>fz(b)-fz(a)).map(c=>c.n).filter(n=>n>9||n===1||n===3||n===7):[0]};
function aplica(S,e){
  if(e.k==='n'){if(S.f!=='fin'||e.h!==S.h)return null;S.d=der(S,S.d);reparte(S,e.s);return{k:'reparte'}}
  if(e.k==='z'){if(!S.q||S.f!=='turno'||!S.p[e.p]||!senas(S,e.p).includes(e.c))return null;S.p[e.p].st.sena++;return{k:'sena',p:e.p,c:e.c}}
  if(e.h!==S.h||S.f!=='turno'||e.p!==S.t)return null;const p=e.p,x=S.p[p];
  if(e.k==='7'){if(!puede7(S,p))return null;const i=x.c.findIndex(c=>c.n===7&&c.s===S.pal),t=S.tri;S.tri=x.c[i];x.c[i]=t;x.st.siete++;return{k:'siete',p,c:t}}
  if(e.k!=='m'&&e.k!=='x')return null;
  const i=e.k==='x'?floja(S,p):e.v;if(!Number.isInteger(i)||!x.c[i])return null;
  x.aus=e.k==='x';const c=x.c.splice(i,1)[0],o={k:'echa',p,c};S.mesa.push({p,c});S.h++;
  if(S.mesa.length<S.p.length){S.t=der(S,p);return o}
  // baza completa
  const g=gana(S,S.mesa).p,v=S.mesa.reduce((a,b)=>a+vale(b.c),0),w=S.p[g];o.baza=true;o.g=g;o.v=v;
  o.pica=S.mesa.filter(b=>vale(b.c)>9&&S.p[b.p].e!==w.e).map(b=>b.p);o.pica.forEach(q=>S.p[q].st.pica++);w.st.caza+=o.pica.length;w.st.gorda=Math.max(w.st.gorda,v);
  w.pts+=v;w.baz++;S.ult={mesa:S.mesa,g,v,robo:!!S.tri};S.mesa=[];S.t=g;
  if(S.tri)for(let k=0,j=g;k<S.p.length;k++,j=der(S,j)){if(S.m.length)S.p[j].c.push(S.m.pop());else{S.p[j].c.push(S.tri);S.tri=null}}
  if(S.p.every(y=>!y.c.length)){
    const t=S.gan.map((_,q)=>ptsEq(S,q)),M=Math.max(...t),l=t.map((_,q)=>q).filter(q=>t[q]===M);S.f='fin';
    if(l.length===1){S.gr=l[0];if(++S.gan[S.gr]===2){S.f='gana';S.g=S.gr}}
  }
  return o;
}
const bote=S=>S.p.length*S.o.e;
function dinero(S){const w=equipo(S,S.g);return S.p.map((x,i)=>w.includes(i)?bote(S)/w.length-S.o.e:-S.o.e)}
function maquina(S,p){
  const H=S.p[p].c,tr=c=>c.s===S.pal;if(!S.mesa.length)return floja(S,p);
  const w=gana(S,S.mesa),pts=S.mesa.reduce((a,b)=>a+vale(b.c),0),ult=S.mesa.length===S.p.length-1,mia=S.p[w.p].e===S.p[p].e;
  if(mia){if(ult||(tr(w.c)&&fz(w.c)>6)||fz(w.c)>8){let b=-1,q=0;H.forEach((c,i)=>{if(!tr(c)&&vale(c)>q&&gana(S,[...S.mesa,{p,c}]).p===w.p){q=vale(c);b=i}});if(b>=0)return b}return floja(S,p)}
  const van=H.map((c,i)=>({c,i})).filter(({c})=>gana(S,[...S.mesa,{p,c}]).p===p),pal=van.filter(({c})=>!tr(c)).sort((a,b)=>vale(b.c)-vale(a.c)),tri=van.filter(({c})=>tr(c)).sort((a,b)=>fz(a.c)-fz(b.c));
  if(pal.length&&(ult||pal[0].c.n===1||pts>=4))return pal[0].i;
  if(tri.length&&(pts>=10||(pts>=3&&vale(tri[0].c)<3)))return tri[0].i;
  return floja(S,p);
}
return {id:'brisca',nombre:'Brisca',min:2,max:6,altas:[1,3,12],mesas:[2,3,4,5,6],empieza,aplica,der,puede7,senas,vale,gana,equipo,ptsEq,maquina,opciones,OPC,bote,dinero,
 falta:(n,o)=>n<2?'Falta alguien más':o.q&&n!==4&&n!==6?'Por equipos hacen falta 4 o 6':'',
 gano:(S,i)=>S.p[i].e===S.g,puntos:S=>S.p.map(x=>x.e===S.g?1:0)};
})();
