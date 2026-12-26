{
const $=i=>document.getElementById(i),BOTS=['Lola','Curro','Pili','Manolo','Reme'],NOM={1:'as',10:'sota',11:'caballo',12:'rey'};
const nom=c=>(NOM[c.n]||c.n)+' de '+c.s,lanom=c=>(c.n===10?'la ':'el ')+nom(c),semilla=()=>Math.floor(Math.random()*2e9);
let J=Infierno;const memo={},lee=k=>{try{return localStorage.getItem('infierno-'+k)??memo[k]??null}catch{return memo[k]??null}},guarda=(k,v)=>{memo[k]=v;try{localStorage.setItem('infierno-'+k,v)}catch{}};
const MIRA=6000,TURNO=30000,AUSENTE=7000,DIABLO=2900;
let S=null,yo=-1,red=null,sala=null,gente=[],T,priv='',msg='',desde=0,mira=0,tapado=0,rankDesde=0,marca={},conecta=true,elige=4,opc=J.opciones({e:100}),mandado='',susto=0,alza=0,gira=0,cambio=false;
const id=lee('id')||Math.random().toString(36).slice(2,10);guarda('id',id);
const ver=q=>{for(const k of ['inicio','sala','app'])$(k).hidden=k!==q};
/* ---------- caras que reaccionan ---------- */
const CARAS=['oros','copas','espadas','bastos'].flatMap(s=>[12,11,10].map(n=>s+'-'+n)),esCara=f=>CARAS.includes(f);
const gota=(x,y,d)=>`<path class="go" style="animation-delay:-${d}s" d="M${x} ${y}c-8 11-8 19 0 19s8-8 0-19z" fill="#9fe0ff" stroke="#1a5f8a" stroke-width="2"/>`;
const extra=e=>{const h=Baraja.humanas,s=e==='suda'||e==='tiembla'||(e==='llora'&&!h)?gota(30,104,.1)+gota(156,100,.7)+(e!=='suda'?gota(42,140,1)+gota(148,146,.4):''):
  e==='llora'?`<path d="M64 180Q58 206 64 232M124 180Q130 206 124 232" fill="none" stroke="#8fd6ff" stroke-width="10" stroke-linecap="round" opacity=".9"/>`+gota(62,190,.1)+gota(126,190,.6)+gota(66,205,.9)+gota(122,205,.3):
  e==='quema'?`<g class="ll"><path d="M58 92C44 66 66 58 62 34 82 48 80 62 88 66 90 44 104 36 104 18 122 40 112 58 122 68 130 60 128 48 134 40 148 62 142 82 130 94Z" fill="#ff7a1a" stroke="#1a0806" stroke-width="3"/><path d="M76 92C68 78 82 74 84 60 98 72 102 74 104 60 118 74 116 84 110 94Z" fill="#ffd23f"/></g>`
   +(h?[74,115].map(x=>`<circle cx="${x}" cy="171" r="14" fill="#f4f1ec" stroke="#3a3430" stroke-width="2"/><path d="M${x} 171c2-3 6 0 4 4-3 5-11 2-10-5 2-8 15-8 16 2" fill="none" stroke="#3a3430" stroke-width="2.6" stroke-linecap="round"/>`).join('')+`<g stroke="#3a3430" stroke-width="4" stroke-linecap="round" opacity=".6"><path d="M50 196l13-5M52 205l12-4M128 192l13 5M127 201l12 4M88 128l14-3"/></g>`:'')
   +[[50,70,0],[130,64,.7],[92,56,1.3]].map(([x,y,d])=>`<circle class="hu" style="animation-delay:-${d}s" cx="${x}" cy="${y}" r="13" fill="#b9b2ac"/>`).join(''):
  e==='rie'?[[14,84,-14,0],[142,78,12,.45]].map(([x,y,g,d])=>`<g transform="rotate(${g} ${x+20} ${y})"><text class="ja" style="animation-delay:-${d}s" x="${x}" y="${y}" font-family="Almendra,Georgia,serif" font-weight="700" font-size="36" fill="#ffd23f" stroke="#1a0806" stroke-width="6" paint-order="stroke">¡Ja!</text></g>`).join(''):'';
  return s?`<svg class="ex" viewBox="4 62 180 180" aria-hidden="true">${s}</svg>`:''};
const cara=(f,e='')=>`<div class="ca ${e}"><div class="cb">${Baraja.cara(esCara(f)?f:'oros-12')}</div>${extra(e)}</div>`;
/* ---------- sucesos ---------- */
const quien=(i,m=true)=>i===yo?(m?'Tú':'tú'):S.p[i].name;
function cuenta(o){ // de lo ocurrido a los textos: el público y el mío
  if(!o)return;const y=o.p===yo;
  if(o.k==='reparte'){priv='';msg=S.d===yo?'Repartes tú.':S.p[S.d].name+' reparte.'}
  else if(o.k==='toque'){if(y)priv='Has tocado a '+S.p[o.a].name+'. Nadie más lo sabe.'}
  else if(o.k==='queda')msg=y?'Te la quedas.':S.p[o.p].name+' se la queda.';
  else if(o.k==='mazo'){msg=y?'Cambias con el mazo.':S.p[o.p].name+' cambia con el mazo.';if(y)priv='Del mazo te ha tocado '+lanom(o.coge)+'.'}
  else if(o.k==='pasa'){
    msg=y?'Se la pasas a '+S.p[o.r].name+'.':o.r===yo?S.p[o.p].name+' te la pasa a ti.':S.p[o.p].name+' se la pasa a '+S.p[o.r].name+'.';
    if(y)priv='Has dado '+lanom(o.da)+' y recibes '+lanom(o.coge)+'.';
    if(o.r===yo)priv='Tenías '+lanom(o.coge)+' y ahora tienes '+lanom(o.da)+'.';
  }
}
function final(){
  if(S.repite)return 'Empate total: se repite la mano.';
  const l=S.pierden,q=l.filter(i=>i!==yo).map(i=>S.p[i].name),junta=q.length>1?q.slice(0,-1).join(', ')+' y '+q.at(-1):q[0],con=', con '+(S.min===10?'una ':'un ')+(NOM[S.min]||S.min)+'.';
  let t=l.includes(yo)?(q.length?'Pierdes tú, y también '+junta:'Pierdes tú')+con:(q.length>1?'Pierden ':'Pierde ')+junta+con;
  if(S.diablo&&S.f==='fin')t+=' El diablo la cobra doble.';
  if(S.f==='gana')t+=S.g===yo?' ¡Has ganado la partida!':' Gana '+S.p[S.g].name+'.';return t;
}
function suceso(e,vivo=true){
  let o=null;
  if(e.k==='c'){Baraja.look=e.b;ponJuego(e.g)}
  else if(e.k==='j'){if(!gente.some(g=>g.id===e.i)&&gente.length<J.max){let n=e.n,k=2;while(gente.some(g=>g.name===n))n=e.n+' '+k++;let f=esCara(e.f)?e.f:CARAS[0];for(let q=0;gente.some(g=>g.f===f)&&q<12;q++)f=CARAS[(CARAS.indexOf(f)+1)%12];gente.push({id:e.i,name:n,f})}}
  else if(e.k==='q')gente=gente.filter(g=>g.id!==e.i);
  else if(e.k==='r'){if((!S||S.f==='gana')&&Array.isArray(e.o)){ // sitios en la mesa: cada uno pasa al siguiente, que es el de su derecha
    const j=gente[0]?.id,l=e.o.map(i=>gente.find(g=>g.id===i)).filter((g,i,a)=>g&&a.indexOf(g)===i),t=[...l,...gente.filter(g=>!l.includes(g))],n=t.findIndex(g=>g.id===j);gente=n>0?[...t.slice(n),...t.slice(0,n)]:t;pintaMesa()}}
  else if(e.k==='o'){if(!S)opc=J.opciones(e.o)}
  else if(e.k==='s'){if((!S||S.f==='gana')&&gente.length>=J.min){if(e.o)opc=J.opciones(e.o);S=J.empieza(gente,e.s,opc);yo=S.p.findIndex(x=>x.id===id);o={k:'reparte'}}}
  else if(S)o=J.aplica(S,e);
  if(o&&UI){UI.tras(o,vivo);if(S.f==='gana'&&vivo&&S.o.e&&yo>=0&&J.gano(S,yo))setTimeout(llueve,UI.lluvia)}
  else if(o){cuenta(o);if(o.k!=='toque')desde=Date.now();
    if(o.k==='reparte'){mira=Date.now()+(red?MIRA:S.diablo?DIABLO:0);if(vivo&&S.diablo)susto=Date.now()+DIABLO}
    lado=!vivo?'':o.k==='pasa'?(o.r===yo?'izq':o.p===yo?'der':''):'';
    const ya=Date.now();
    if(o.k==='reparte')alza=gira=tapado=rankDesde=0;
    // 1) han jugado todos menos el que reparte: levantan sus cartas y él decide viendo lo que tiene que superar
    else if(S.f==='turno'&&S.t===S.d&&o.k!=='toque'){alza=vivo?ya+(lado||o.p===yo?1900:1000):1;gira=vivo?alza+2300:1;mira=vivo?gira+1100:1;tapado=rankDesde=0}
    // 2) ya ha decidido: enseña la suya y se sabe quién pierde
    else if(S.f!=='turno'){alza=vivo?ya:0;gira=vivo?ya+(o.k==='mazo'?2600:1900):0;tapado=vivo?gira+2000:0;rankDesde=tapado&&tapado+(S.p.some(x=>x.fuera===S.h)?3700:2900);cambio=o.k==='mazo'}
    if(S.f==='gana'&&!S.sumado&&vivo&&S.g===yo&&S.o.e)setTimeout(llueve,Math.max(0,tapado+600-Date.now()))}
  if(o&&S.f==='gana'&&!S.sumado){S.sumado=true;const eu=J.dinero(S);J.puntos(S).forEach((q,i)=>{const m=marca[S.p[i].id]??={name:S.p[i].name,pts:0,par:0,eur:0};m.pts+=q;m.par++;m.eur+=eu[i]})}
  if(vivo&&o&&!UI)suenan(o);
  if(vivo)sigue();
}
function suenan(o){
  const a=Date.now(),s=Sonido.suena;
  if(o.k==='reparte'){s('reparte');if(S.diablo)s('diablo',500);if(S.t===yo)s('turno',Math.max(700,mira-a))}
  else if(o.k!=='toque'){
    if(o.k!=='queda')s('pasa');
    if(S.f!=='turno'){s('redoble',0,(gira-a)/1000);s('golpe',gira-a);
      const t=tapado-a,cae=S.p.some(x=>x.fuera===S.h);
      if(S.repite)s('empate',t);else if(cae)s('fuego',t+400);else s('trombon',t);
      if(!S.repite&&!S.pierden.includes(S.d)&&S.d===yo)s('salva',t);
      if(S.f==='gana'){s('victoria',rankDesde-a);if(S.o.e&&S.g===yo)s('monedas',rankDesde-a+900)}}
    else if(S.t===S.d){s('redoble',alza-a,(gira-alza)/1000);s('golpe',gira-a);if(yo===S.d)s('turno',mira-a)}
    else if(S.t===yo)s('turno',o.k==='pasa'?900:200)}
}
const manda=(e,vale)=>red?red.manda(e,vale):suceso(e);
/* ---------- marcha de la partida ---------- */
const limite=()=>Math.max(desde,mira)+(S.p[S.t].aus?AUSENTE:TURNO);
function juega(v){if(!S||S.f!=='turno'||S.t!==yo||Date.now()<mira)return;const h=S.h,m=h+'/'+yo;if(mandado===m)return;mandado=m;
  if(red)pinta();manda({k:'m',h,p:yo,v:v?1:0},()=>S.h===h&&S.t===yo&&S.f==='turno')}
function toca(){const h=S.h;if(J.puedeTocar(S,yo))manda({k:'t',h,p:yo},()=>S.h===h&&J.puedeTocar(S,yo))}
function otra(){const h=S.h;manda({k:'n',h,s:semilla()},()=>S.h===h&&S.f==='fin')}
function empieza(o){manda({k:'s',s:semilla(),...(o?{o}:{})},()=>!S||S.f==='gana')}
function sigue(){
  clearTimeout(T);
  if(red&&!S){pintaSala();return}
  if(!S)return;ver('app');if(UI){UI.sigue();return}
  pinta();const a=Date.now();
  if(alza){const q=(S.f==='turno'?[alza,gira,mira]:[alza,gira,tapado,rankDesde]).find(x=>x>a);if(q){T=setTimeout(sigue,q-a+20);return}}
  if(S.f!=='turno')return;
  const p=S.t,h=S.h;
  if(!red&&a<mira){T=setTimeout(sigue,mira-a+20);return}
  if(!red){if(p!==yo){for(const i of J.vivos(S))if(i!==yo&&J.puedeTocar(S,i))J.aplica(S,{k:'t',h,p:i});
      T=setTimeout(()=>suceso({k:'m',h,p,v:J.maquina(S,p)?1:0}),J.puedeTocar(S,yo)&&J.izq(S,yo)===p?4500:S.p[yo].c?1700+Math.random()*700:900)}
    else for(const i of J.vivos(S))if(i!==yo&&J.puedeTocar(S,i)){J.aplica(S,{k:'t',h,p:i});pinta()}
    return}
  if(a<mira){T=setTimeout(sigue,(susto>a?susto:mira)-a+20);return}
  // a distancia: si se agota el tiempo, cualquiera de la mesa hace que siga (escalonados para no pisarse)
  const orden=p===yo?0:1+((yo<0?S.p.length:yo)-p+S.p.length)%S.p.length;
  T=setTimeout(()=>{if(S.h===h&&S.t===p&&S.f==='turno')manda({k:'x',h,p},()=>S.h===h&&S.t===p&&S.f==='turno');T=setTimeout(sigue,3000)},Math.max(0,limite()-a)+orden*900);
}
/* ---------- dibujo de la partida ---------- */
const carta=(c,cls='')=>`<div class="c ${cls}" role="img" aria-label="${c?nom(c):'Carta tapada'}">${c?Baraja.naipe(c):Baraja.dorso()}</div>`;
const vidas=v=>`<div class="v" role="img" aria-label="${v===1?'Le queda 1 mano':'Le quedan '+v+' manos'}"><svg class="${v?'':'x'}"><use href="#llama"/></svg>${v}</div>`;
let ult='',lado='',dx=0;
const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function pon(c,cls,k){
  const m=$('mia'),old=m.querySelector('.c'),h=k+cls;
  if(h===m.dataset.h)return;const cambia=k!==ult;
  if(!cambia){old.className='c '+cls;m.dataset.h=h;return}
  ult=k;m.dataset.h=h;m.innerHTML=carta(c,cls);const n=m.firstChild,x=lado==='izq'?'-110vw':'110vw';
  if(!quieto()){
    if(lado&&old){old.style.transform='';m.append(old);old.animate([{transform:`translateX(${dx}px)`},{transform:`translateX(${x})`}],{duration:380,easing:'ease-in',fill:'forwards'}).onfinish=()=>old.remove();
      n.animate([{transform:`translateX(${x})`},{transform:'none'}],{duration:480,delay:520,easing:'ease-out',fill:'backwards'})}
    else n.animate([{transform:'rotateY(90deg)'},{transform:'none'}],{duration:350})}
  lado='';dx=0;
}
/* ---------- bajada al infierno ---------- */
const FR={3:['En la gloria','Como una rosa','Ni se despeina','Aquí se está fresquito'],2:['Empieza a hacer calor','Sudando la gota gorda','Se abanica, por si acaso','Ya huele a humo'],
 1:['Con un pie en el infierno','El diablo pregunta por su nombre','Le están guardando silla abajo','Más quemazón que la paella del domingo'],ya:['¡Al fuego!','¡A la caldera!','¡Barbacoa!','Saluda a Lucifer de nuestra parte'],0:['Echando leña al fuego','Tostándose a fuego lento','Pide un ventilador','Mirando desde la caldera']};
const euros=c=>(c%100?(c/100).toFixed(2).replace('.',','):c/100)+' €',signo=c=>(c>0?'+':c<0?'−':'')+euros(Math.abs(c));
const frase=(k,i)=>FR[k][(S.h*3+i*5)%FR[k].length];
const esc=t=>t.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fila=(cls,i,n,izq,txt,der)=>`<div class="r ${cls} ${i===yo?'yo':''}" style="animation-delay:${n*70}ms">${izq}<div><b>${S.f==='gana'?(1+S.p.filter(x=>J.puntos(S)[S.p.indexOf(x)]>J.puntos(S)[i]).length)+'º ':''}${esc(quien(i))}</b><span>${txt}</span></div>${der}</div>`;
// Quién paga a quién, contando todas las partidas de la mesa
function cuentas(varias){
  const l=Object.entries(marca).map(([i,m])=>({n:i===id?'Tú':m.name,yo:i===id,e:m.eur})),D=l.filter(x=>x.e<0).sort((a,b)=>a.e-b.e),H=l.filter(x=>x.e>0).sort((a,b)=>b.e-a.e),r=[];
  if(!l.some(x=>x.e))return S.o.e?'<h3>Cuentas</h3><div class="cu">Estáis en paz. Nadie debe nada.</div>':'';
  while(D.length&&H.length){const d=D[0],h=H[0],c=Math.min(-d.e,h.e);r.push(h.yo?`${esc(d.n)} <b>te paga ${euros(c)}</b>`:`${d.yo?'<b>Pagas</b>':esc(d.n)+' paga'} <b>${euros(c)}</b> a ${esc(h.n)}`);d.e+=c;h.e-=c;if(!d.e)D.shift();if(!h.e)H.shift()}
  return `<h3>${varias?'Cuentas de todas las partidas':'Cuentas'}</h3><div class="cu">${r.join('<br>')}</div>`;
}
function llueve(){if(quieto()||!S||S.f!=='gana')return;$('lluvia').innerHTML=Array.from({length:22},(_,i)=>`<svg style="left:${(i*37)%96}%;animation-delay:${(i*83)%900}ms"><use href="#euro"/></svg>`).join('');setTimeout(()=>$('lluvia').replaceChildren(),3200)}
const calor=v=>!v?0:v<=S.o.v*.3||v===1?1:v<=S.o.v*.6?2:3;
/* ---------- levantar las cartas ---------- */
let puesto='';
const un=n=>(n===10?'una ':'un ')+(NOM[n]||n);
function levanta(a){
  const e=$('alza'),k=S.h+S.p[0].id+S.f+alza,ve=S.f==='turno',lis=ve?J.liston(S):0;
  if(k!==puesto){puesto=k;e.className=ve?'':'fin2';const l=S.p.map((_,i)=>i).filter(i=>S.p[i].c),n=l.length,W=e.clientWidth,H=e.clientHeight;let w=0,co=1;
    for(let c=1;c<=n;c++){const f=Math.ceil(n/c),x=Math.min((W-12*(c-1))/c,((H-8*(f-1))/f-26)*5/7.6);if(x>w){w=x;co=c}}
    e.style.setProperty('--w',Math.floor(Math.min(w*.97,190))+'px');e.style.gridTemplateColumns=`repeat(${co*2},auto)`;const sobra=n%co;
    e.innerHTML=l.map((i,j)=>{const x=S.p[i],p=S.pierden.includes(i),d=i===S.d,abierta=ve?d&&i===yo:!d||(i===yo&&!cambio);return `<div class="lv ${ve&&d?'dl':''} ${abierta?'ya':''} ${!ve&&d&&cambio?'nueva':''} ${ve&&!d&&x.c.n===lis?'min':''} ${p?'pi':''} ${x.fuera===S.h?'fin':''}" style="animation-delay:${ve?j*70:0}ms;grid-column:${sobra&&j===n-sobra?co-sobra+1:'auto'}/span 2"><div class="dos">${carta(null,'d')}${carta(x.c,'f')}</div>${ve||S.repite?'':p?`<div class="rc">${cara(x.f,x.fuera===S.h?'quema':'llora')}</div>`:d?`<div class="rc">${cara(x.f,'rie')}</div>`:''}<b data-m=" ${p&&!S.repite?'−'+(x.va-x.v):''}">${d?'<svg aria-hidden="true"><use href="#mz"/></svg>':''}${esc(quien(i))}</b></div>`}).join('');
    void e.offsetWidth}
  e.classList.toggle('gira',a>=gira);e.classList.toggle('sabe',!ve&&a>=tapado);
}
$('alza').onclick=()=>{if(S&&S.f!=='turno'&&Date.now()>=tapado){rankDesde=0;alza=0;sigue()}};
function clasifica(){
  const cayo=i=>S.pierden.includes(i)&&!S.repite,orden=(a,b)=>S.p[a].v-S.p[b].v||cayo(b)-cayo(a)||S.p[a].c.n-S.p[b].c.n;
  if(S.f==='fin'){
    const ar=J.vivos(S).sort(orden),ya=S.p.map((_,i)=>i).filter(i=>!S.p[i].v).sort((a,b)=>S.p[b].k-S.p[a].k);let n=0;
    return `<h2>¿Quién cae primero?</h2>`+ar.map(i=>fila('v'+calor(S.p[i].v),i,n++,cara(S.p[i].f,cayo(i)?'llora':['','tiembla','suda',''][calor(S.p[i].v)]),S.p[i].v===1?'A una mano del infierno':frase(calor(S.p[i].v),i)+(cayo(i)?(S.diablo?' · ha perdido, y vale doble':' · ha perdido'):''),vidas(S.p[i].v))).join('')
     +(ya.length?`<h3>Ya en la caldera</h3>`+ya.map(i=>fila('v0',i,n++,cara(S.p[i].f,'quema'),frase(S.p[i].fuera===S.h?'ya':0,i),'')).join(''):'');
  }
  const q=J.puntos(S),eu=J.dinero(S),is=S.p.map((_,i)=>i).sort((a,b)=>q[b]-q[a]),var1=Object.values(marca).some(m=>m.par>1);let n=0;
  const premio=(k,t,f)=>{const m=Math.max(...S.p.map(x=>x.st[k]||0));if(m<1)return '';const g=S.p.map((x,i)=>i).filter(i=>S.p[i].st[k]===m);return g.length>2?'':`<div class="pr" style="animation-delay:${(++n)*70}ms"><b>${t}:</b> ${g.map(i=>esc(quien(i,false))).join(' y ').replace(/^t/,'T')}. ${f(m)}</div>`};
  const ve=(m,a='vez',b='veces')=>m+' '+(m===1?a:b);
  return `<div class="gr">${cara(S.p[S.g].f,'rie')}</div><h2>${S.g===yo?'¡Te has salvado!':'Se salva '+esc(S.p[S.g].name)}</h2>`+is.map(i=>{const m=marca[S.p[i].id],pos=1+is.filter(j=>q[j]>q[i]).length;return fila(i===S.g?'v2':'',i,n++,cara(S.p[i].f,i===S.g?'rie':'quema'),i===S.g?(S.o.e?'Trinca el bote de '+euros(J.bote(S)):'Se salva: le '+(S.p[i].v===1?'quedaba ':'quedaban ')+ve(S.p[i].v,'mano','manos')):'Cae en el reparto '+S.p[i].fuera,S.o.e?`<div class="pts ${eu[i]<0?'mal':''}">${signo(eu[i])}${var1&&m?`<small>${signo(m.eur)} hoy</small>`:''}</div>`:`<div class="pts">+${q[i]}${var1&&m?`<small>${m.pts} en total</small>`:''}</div>`)}).join('')+cuentas(var1)
   +`<h3>Premios de la partida</h3>`+premio('toca','Pata larga',m=>ve(m,'toque','toques')+' bajo la mesa. Ahora ya lo sabéis.')+premio('blo','Espinilla morada',m=>ve(m,'golpe recibido','golpes recibidos')+' en la pierna.')+premio('as','Imán de ases',m=>ve(m,'mano acabada','manos acabadas')+' con un as.')+premio('dia','Ojito derecho del diablo',m=>ve(m,'mano del diablo perdida','manos del diablo perdidas')+'.')+premio('pasa','Patata caliente',m=>ve(m,'carta quitada','cartas quitadas')+' de encima.')+premio('queda','De piedra',m=>ve(m)+' sin soltar la carta.');
}
let pint='',barra='';
const finales=()=>[['Otra partida',()=>red?empieza():solo(S.p.length,true),'sun'],...(!red||gente[0]?.id===id?[['Cambiar apuesta',()=>abre('otra')]]:[])];
function pinta(){
  if(UI){UI.pinta();return}
  const a=Date.now(),cubre=tapado>a,fin=S.f!=='turno'&&!cubre,y=yo<0?null:S.p[yo],mio=S.f==='turno'&&S.t===yo,esp=mio&&a<mira,b=mio&&J.bloq(S,yo);
  pon(y?.c,fin&&S.pierden.includes(yo)?'lose':'',y?.c?nom(y.c)+S.h:'fuera');
  const rk=S.f!=='turno'&&a>=rankDesde,kr=rk?S.f+S.h+'/'+(S.p[0].id)+yo:'';const al=alza&&a>=alza&&!rk,ve=al&&S.f==='turno',lis=ve?J.liston(S):0,mc=ve&&yo===S.d?y.c.n:0;$('mia').hidden=rk||al;$('alza').hidden=!al;$('app').classList.toggle('lev',!!al&&S.d!==yo);if(al)levanta(a);$('rank').hidden=!rk;if(kr!==pint){pint=kr;$('rank').innerHTML=rk?clasifica():'';$('rank').scrollTop=0}
  $('yo').innerHTML=y?vidas(cubre?y.va:y.v):'';
  $('diablo').hidden=susto<=a||S.f!=='turno';$('app').classList.toggle('dia',!!S.diablo&&S.f!=='gana');
  $('mazo').hidden=S.f==='gana'&&!cubre;$('mazo').className=S.d===yo?'mio':'';$('mazo').lastChild.textContent=S.d===yo?'Repartes tú: tienes el mazo':S.p[S.d].name+' reparte y tiene el mazo';
  $('mesa').textContent=[S.f==='gana'&&!cubre?'':S.diablo?'¡Mano del diablo!':'A '+S.o.v+' manos',S.o.e?'Bote: '+euros(J.bote(S)):''].filter(Boolean).join(' · ');
  $('msg').textContent=!conecta&&red?'Sin conexión. Reconectando…':fin?final():S.f==='turno'&&a<mira&&!al?(S.d===yo?'Repartes tú.':S.p[S.d].name+' reparte.'):ve?(a<gira?'¡Arriba las cartas!':lis===12?'Todos tienen rey: '+(yo===S.d?'como mucho empatas.':S.p[S.d].name+' como mucho empata.'):(yo===S.d?'Tienes':S.p[S.d].name+' tiene')+' que superar '+un(lis)+'.'):al?(a<gira?msg:(S.d===yo?'¿Te has salvado?':'¿Se ha salvado?')):mio?'Te toca':msg+(S.f==='turno'&&red&&!cubre?' Juega '+S.p[S.t].name+'.':'');
  $('mia').classList.toggle('toque',b&&!esp);
  const puede=J.puedeTocar(S,yo);
  $('priv').textContent=fin?(yo>=0&&y.fuera===S.h?'¡Al fuego! Has perdido todas tus manos.':S.f==='gana'?'Se han repartido '+S.h+' veces.':''):!y?'La partida ya había empezado. Entras en la siguiente.':!y.c?'Estás fuera. Puedes esperar a ver quién gana.':ve?(a<gira?'':yo!==S.d?'Puede quedarse su carta o cambiarla con el mazo.':mc>lis?'Tienes '+un(mc)+': estás a salvo.':mc===lis?'Tienes '+un(mc)+': si empatas, pierdes también.':'Tienes '+un(mc)+': si te la quedas, pierdes.'):al?'':puede?'Tienes un rey. Toca a '+S.p[J.izq(S,yo)].name+' antes de que juegue.':a<mira&&!cubre?(priv||'Mira tu carta. Empieza '+quien(S.t,false)+'.'):b?'Te han tocado con la pierna: no puedes pasarla. Disimula.':mio?(priv||'Quédatela o deslízala a la derecha.'):priv;
  const B=[],ya=mandado===S.h+'/'+yo;
  if(mio&&!esp&&!cubre)B.push(['Me la quedo',()=>juega(false),'sun',ya],[S.d===yo?'Cambio con el mazo':'La paso a '+S.p[J.der(S,yo)].name,()=>juega(true),'',b||ya]);
  else if(puede)B.push(['Tocar a '+S.p[J.izq(S,yo)].name,toca,'sun']);
  else if(rk&&S.f==='fin')B.push(['Repartir',otra,'sun']);
  else if(rk&&S.f==='gana')B.push(...finales());
  $('btns').replaceChildren(...B.map(([t,f,c,d])=>{const e=document.createElement('button');e.textContent=t;e.onclick=f;e.className=c;e.disabled=!!d;return e}));
  const kb=red&&S.f==='turno'&&a>=mira?S.h+'/'+S.t:'';
  if(kb!==barra){barra=kb;$('barra').replaceChildren();if(kb){const i=document.createElement('i'),tot=limite()-Math.max(desde,mira),q=Math.max(0,limite()-a);$('barra').append(i);i.animate([{transform:`scaleX(${q/tot})`},{transform:'scaleX(0)'}],{duration:q,fill:'forwards'})}}
}
/* ---------- deslizar para pasar ---------- */
{const m=$('mia');let x0=null;const puede=()=>S&&J===Infierno&&S.f==='turno'&&S.t===yo&&Date.now()>=mira&&!J.bloq(S,yo)&&mandado!==S.h+'/'+yo;
m.onpointerdown=e=>{if(puede()){x0=e.clientX;m.setPointerCapture(e.pointerId)}};
m.onpointermove=e=>{if(x0!==null)m.firstChild.style.transform=`translateX(${Math.max(0,e.clientX-x0)}px)`};
m.onpointerup=e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(d>90&&puede()){dx=d;juega(true)}else m.firstChild.style.transform=''};
m.onpointercancel=()=>{x0=null;m.firstChild.style.transform=''}}
/* ---------- los juegos ---------- */
let UI=null;const JUEGOS={infierno:Infierno,brisca:Brisca,cinquillo:Cinquillo},CTX={$,cara,esc,euros,signo,cuentas,nom,lanom,finales,otra,manda:(e,v)=>manda(e,v),suceso:e=>suceso(e),espera:(f,ms)=>{clearTimeout(T);T=setTimeout(f,ms)},get S(){return S},get yo(){return yo},get red(){return red},get marca(){return marca},get conecta(){return conecta},get look(){return Baraja.look},get activo(){return J.id}},UIS={brisca:BriscaUI(CTX),cinquillo:CinquilloUI(CTX)};
const claveOpc=()=>J===Infierno?'opc':'opc-'+J.id;
function ponJuego(g){
  J=JUEGOS[g]||Infierno;UI=UIS[J.id]||null;Baraja.altas=J.altas;UI?.limpia();opc=J.opciones({e:100});try{const o=JSON.parse(lee(claveOpc()));if(o)opc=J.opciones(o)}catch{}
  $('tit').textContent=$('tit2').textContent=J.nombre;$('app').classList.toggle('br',!!UI);$('app').classList.remove('jug');$('mesa').hidden=false;$('app').classList.toggle('ci',J===Cinquillo);$('cin').hidden=true;$('rCin').hidden=J!==Cinquillo;$('app').classList.remove('lev','dia');$('bri').hidden=true;$('rBri').hidden=J!==Brisca;$('rInf').hidden=!!UI;$('mazo').querySelector('use').setAttribute('href','#mz');
  $('jInf').setAttribute('aria-pressed',J===Infierno);$('jBri').setAttribute('aria-pressed',J===Brisca);$('jCin').setAttribute('aria-pressed',J===Cinquillo);pint='';ult='';barra='';
}
const eligeJuego=g=>{guarda('juego',g);ponJuego(g);viste(Baraja.look)};$('jInf').onclick=()=>eligeJuego('infierno');$('jBri').onclick=()=>eligeJuego('brisca');$('jCin').onclick=()=>eligeJuego('cinquillo');$('cZ').onclick=()=>$('dZ').close();
/* ---------- inicio y sala ---------- */
// La clave de la familia viaja detrás de # (no llega al servidor): #CODIGO.clave
const deHash=()=>{const [c,k='']=location.hash.slice(1).split('.');return {c:/^[a-z]{5}$/i.test(c)?c.toUpperCase():'',k:/^[\w-]{22}$/.test(k)?k:''}};
let clave=typeof FAMILIA!=='undefined'&&FAMILIA?deHash().k||lee('clave')||'':'';
const cola=c=>c||clave?'#'+c+(clave?'.'+clave:''):location.pathname,enlace=c=>location.origin+location.pathname+cola(c);
async function familia(){
  if(!clave)return;
  try{const b=t=>Uint8Array.from(atob(t),x=>x.charCodeAt(0)),j=await(await fetch(FAMILIA)).json(),K=await crypto.subtle.importKey('raw',b(clave.replace(/-/g,'+').replace(/_/g,'/')+'=='),'AES-GCM',false,['decrypt']);
    const F=new Function(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b(j.iv)},K,b(j.d)))+';return Baraja')();
    F.look=Baraja.look;Baraja.naipe=F.naipe;Baraja.cara=F.cara;Baraja.ficha=F.ficha;Baraja.humanas=F.humanas;Baraja.dorso=F.dorso;Object.defineProperty(Baraja,'look',{get:()=>F.look,set:v=>{F.look=v}});Object.defineProperty(Baraja,'altas',{set:v=>{F.altas=v}});guarda('clave',clave);
  }catch(e){if(e?.name==='OperationError'){clave='';guarda('clave','')}}
}
const hash=t=>{try{history.replaceState(null,'',t)}catch{}};
function enred(){ponCara();$('enred').hidden=!Red.hay();const [c,t]=(lee('mesa')||'').split('|');if(Red.hay()&&!Red.enlace()&&c&&Date.now()-t<108e5&&!$('cod').value)$('cod').value=c}
function inicio(t=''){clearTimeout(T);red?.cierra();red=null;S=null;marca={};sala=null;gente=[];yo=-1;ult='';mandado='';conecta=true;ponJuego(lee('juego'));viste(lee('look'));ver('inicio');$('err').textContent=t;enred();$('nom').value=lee('nombre')||''}
const miCara=()=>{const f=lee('cara');return esCara(f)?f:CARAS[[...id].reduce((a,c)=>a+c.charCodeAt(0),0)%12]};
function ponCara(){$('bCara').innerHTML=cara(miCara())}
function solo(n,sigueMarca){red=null;$('lluvia').replaceChildren();susto=0;alza=gira=0;if(!sigueMarca)marca={};rankDesde=0;S=J.empieza([{id,name:'Tú',f:miCara()},...BOTS.slice(0,n-1).map((b,i)=>({id:b,name:b,f:CARAS.filter(f=>f!==miCara())[(i*5+2)%11]}))],semilla(),opc);yo=0;mandado='';ult='';mira=0;tapado=0;if(UI)UI.tras({k:'reparte'},true);else cuenta({k:'reparte'});sigue()}
/* ---------- sitios en la mesa ---------- */
let lleva=null,elegido=null;
const giro=()=>{const y=Math.max(0,gente.findIndex(g=>g.id===id));return [...gente.slice(y),...gente.slice(0,y)]}; // yo abajo; a mi derecha, el siguiente
const sitio=(i,n)=>{const t=2*Math.PI*i/n;return [50+39*Math.sin(t),50+41*Math.cos(t)]};
function cambiaSitio(a,b){const l=giro(),i=l.findIndex(g=>g.id===a),j=l.findIndex(g=>g.id===b);if(i<1||j<1||i===j)return;[l[i],l[j]]=[l[j],l[i]];
  const o=l.map(g=>g.id);gente=l;pintaMesa();red?.manda({k:'r',o},()=>!S||S.f==='gana')}
function pintaMesa(){
  if(lleva)return;const l=giro(),n=l.length,ul=$('gente'),jefe=gente[0]?.id===id,mv=jefe&&n>2;
  for(const [k,v] of Object.entries({an:n>8?70:n>6?80:94,fs:n>8?14:16,ci:n>8?40:n>6?50:58,al:n>8?62:n>6?74:82}))$('tabla').style.setProperty('--'+k,v+'px');
  for(const e of [...ul.children])if(!l.some(g=>g.id===e.dataset.i))e.remove();
  if(elegido&&!l.some(g=>g.id===elegido))elegido=null;
  l.forEach((g,i)=>{let e=[...ul.children].find(x=>x.dataset.i===g.id);if(!e){e=document.createElement('li');e.dataset.i=g.id;e.innerHTML=cara(g.f)+'<span></span>';ul.append(e);agarra(e)}
    const m=mv&&i>0,[x,y]=sitio(i,n);e.lastChild.textContent=g.id===id?'Tú':g.name;const eq=J===Brisca&&opc.q&&(n===4||n===6);e.className=(eq?'e'+gente.indexOf(g)%2+' ':'')+(g.id===id?'yo ':'')+(m?'mv ':'')+(elegido===g.id?'sel':'');e.style.cssText=`--x:${x}%;--y:${y}%`;
    if(m){e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-pressed',elegido===g.id)}else{e.removeAttribute('tabindex');e.removeAttribute('role');e.removeAttribute('aria-pressed')}});
  $('cuantos').textContent=!conecta?'Sin conexión. Reconectando…':n<2?'Todavía estás solo en la mesa':n+' en la mesa';
  const eqs=J===Brisca&&opc.q&&(n===4||n===6);$('vecinos').textContent=eqs?'Vas con '+l.filter((_,i)=>i&&i%2===0).map(g=>g.name).join(' y ')+'.':n<2?'':n===2?'Juegas contra '+l[1].name:'A tu derecha, '+l[1].name+'. A tu izquierda, '+l[n-1].name+'.';
  $('pista').textContent=n<3?'':mv?(eqs?'Arrastra para hacer los equipos. Los del mismo color van juntos.':'Arrastra a cada uno a donde está sentado.'):'Los sitios los coloca '+gente[0].name+'.';
}
function pulsa(i){if(!elegido)elegido=i;else{const a=elegido;elegido=null;if(a!==i)cambiaSitio(a,i)}pintaMesa()}
function agarra(e){
  const i=e.dataset.i,cerca=(x,y)=>{const r=$('tabla').getBoundingClientRect(),l=giro();let m=null,d=1e9;l.forEach((g,k)=>{if(!k)return;const [a,b]=sitio(k,l.length),q=Math.hypot(r.left+r.width*a/100-x,r.top+r.height*b/100-y);if(q<d){d=q;m=g.id}});return d<Math.max(48,r.width/4)?m:i};
  const coloca=(k,j)=>{const l=giro(),[x,y]=sitio(l.findIndex(g=>g.id===j),l.length),u=[...$('gente').children].find(q=>q.dataset.i===k);if(u){u.style.setProperty('--x',x+'%');u.style.setProperty('--y',y+'%')}};
  e.onpointerdown=v=>{if(!e.classList.contains('mv')||lleva)return;lleva={x:v.clientX,y:v.clientY,m:false,j:i};e.setPointerCapture(v.pointerId)};
  e.onpointermove=v=>{if(!lleva||!e.hasPointerCapture(v.pointerId))return;if(!lleva.m){if(Math.hypot(v.clientX-lleva.x,v.clientY-lleva.y)<8)return;lleva.m=true;elegido=null;e.classList.add('va')}
    const r=$('tabla').getBoundingClientRect(),j=cerca(v.clientX,v.clientY);e.style.setProperty('--x',v.clientX-r.left+'px');e.style.setProperty('--y',v.clientY-r.top+'px');
    if(j!==lleva.j){if(lleva.j!==i)coloca(lleva.j,lleva.j);if(j!==i)coloca(j,i);lleva.j=j}};
  e.onpointerup=()=>{if(!lleva)return;const {m,j}=lleva;lleva=null;if(!m)pulsa(i);else if(j!==i)cambiaSitio(i,j);else pintaMesa()};
  e.onpointercancel=()=>{lleva=null;pintaMesa()};
  e.onkeydown=v=>{if(e.classList.contains('mv')&&(v.key==='Enter'||v.key===' ')){v.preventDefault();pulsa(i)}};
}
const trato=(o,n)=>[J===Brisca?(o.q?(n===6?'Dos equipos de tres':n===4?'Por parejas':'Por equipos'):'Cada uno por su cuenta'):J===Cinquillo?(o.a?'Con ayudas':'Sin ayudas'):'A '+o.v+' manos',o.e?euros(o.e)+' por cabeza'+(UI?'':o.r===2?', bote 70/30':', todo para el primero'):'sin dinero'].join(' · ');
/* ---------- manos, vidas y apuesta ---------- */
let modo='';
const ROT={a:x=>x?'Sí':'No',q:x=>x?'Por equipos':'Cada uno solo',v:x=>x,e:x=>x?euros(x):'Nada',r:x=>x===1?'Todo el primero':'70 % y 30 %'};
function botones(caja,l,val,rot,pon){$(caja).replaceChildren(...l.map(x=>{const b=document.createElement('button');b.textContent=rot(x);b.setAttribute('aria-pressed',x===val);b.onclick=()=>{pon(x);formu();$(caja).children[l.indexOf(x)].focus()};return b}))}
let bor=opc;
function formu(){
  if(!J.mesas.includes(elige))elige=4;botones('num',J.mesas,elige,x=>x,x=>elige=x);for(const k in J.OPC)botones('o'+k,[...J.OPC[k]].sort((a,b)=>a-b),bor[k],ROT[k],x=>bor={...bor,[k]:x});
  $('cv').hidden=J!==Infierno;$('cR0').hidden=!bor.e||J!==Infierno;const n=modo==='solo'?elige:modo==='otra'?S.p.length:gente.length;
  $('cq').hidden=J!==Brisca;$('cay').hidden=J!==Cinquillo;const mal=J===Brisca&&bor.q&&modo!=='crea'&&n!==4&&n!==6;$('go').disabled=mal&&modo!=='sala';
  $('total').textContent=mal?'Por equipos hay que ser 4 o 6. Ahora sois '+n+'.':!bor.e?(UI?'Se juega sin dinero.':'Se juega a puntos.'):modo==='crea'?'El bote sube '+euros(bor.e)+' por cada uno que se una.':n>1?'Bote: '+euros(n*bor.e)+' entre '+n+' jugadores.':'';$('total').hidden=!$('total').textContent;
}
function abre(m){modo=m;bor={...opc};$('tN').textContent={solo:'Jugar solo',crea:'Nueva partida',sala:J===Brisca?'Equipos y apuesta':UI?'Ayudas y apuesta':'Manos y apuesta',otra:'Otra partida'}[m];$('go').textContent={crea:'Crear partida',sala:'Guardar'}[m]||'Repartir';$('cN0').hidden=m!=='solo';const mesaD=m==='otra'&&red&&gente.length>2;$(mesaD?'huecoD':'hueco').append($('sitios'));if(mesaD)pintaMesa();formu();$('dN').showModal();$('dN').scrollTop=0}
async function acepta(){
  $('dN').close();opc=bor;guarda(claveOpc(),JSON.stringify(opc));
  if(modo==='solo'){guarda('n',elige);solo(elige)}
  else if(modo==='otra')red?empieza(opc):solo(S.p.length,true);
  else if(modo==='sala')red?.manda({k:'o',o:opc},()=>!S);
  else{$('bCrea').disabled=true;$('err').textContent='';const o=opc;try{entra(await Red.crea(J.id,Baraja.look));red.manda({k:'o',o},()=>!S)}catch{$('err').textContent='No hay conexión con la mesa. Prueba otra vez.'}$('bCrea').disabled=false}
}
function pintaSala(){
  ver('sala');$('clave').textContent=sala;if($('sitios').parentNode!==$('hueco'))$('hueco').append($('sitios'));pintaMesa();
  $('trato').textContent=trato(opc,gente.length);$('bCam').hidden=gente[0]?.id!==id;$('bCam').textContent=J===Brisca?'Cambiar equipos y apuesta':UI?'Cambiar ayudas y apuesta':'Cambiar manos y apuesta';
  const jefe=gente[0]?.id===id;const falta=J.falta(gente.length,opc);$('bEmp').disabled=!jefe||!!falta;$('bEmp').textContent=!jefe?'Esperando a que empiece '+(gente[0]?.name||'la partida'):falta||'Empezar';
}
function entra(c){sala=c;S=null;marca={};gente=[];yo=-1;ult='';mandado='';guarda('sala',c);guarda('mesa',c+'|'+Date.now());$('bEnv').hidden=$('cajaqr').hidden=!Red.enlace();$('tcod').textContent=Red.enlace()?'o que escriban este código':'Código para los demás móviles';hash(cola(c));
  if(Red.enlace()){const q=qrcode(0,'M');q.addData(enlace(c));q.make();$('qr').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}
  red=Red.entra(c,suceso,ok=>{if(ok!==conecta){conecta=ok;if(S)pinta();else if(red)pintaSala()}});
  const n=lee('nombre');red.manda({k:'j',i:id,n,f:miCara()},()=>!gente.some(g=>g.id===id)&&gente.length<J.max);pintaSala()}
const nombre=()=>{const n=$('nom').value.trim().replace(/\s+/g,' ');if(!n){$('err').textContent='Escribe tu nombre.';$('nom').focus();return null}guarda('nombre',n);return n};
$('bCrea').onclick=()=>{if(nombre())abre('crea')};$('bCam').onclick=()=>abre('sala');
$('fUne').onsubmit=async e=>{e.preventDefault();if(!nombre())return;const c=$('cod').value.trim().toUpperCase();if(!/^[A-Z]{5}$/.test(c)){$('err').textContent='El código son 5 letras.';return}
  try{const s=await Red.existe(c);if(!s)$('err').textContent='No hay ninguna partida con ese código.';else entra(c)}catch{$('err').textContent='No hay conexión con la mesa. Prueba otra vez.'}};
$('bEnv').onclick=async()=>{const url=enlace(sala);try{if(navigator.share)await navigator.share({title:J.nombre,text:'Únete a la partida de '+J.nombre+'. Código: '+sala,url});else{await navigator.clipboard.writeText(url);$('bEnv').textContent='Enlace copiado';setTimeout(()=>$('bEnv').textContent='Enviar enlace',1800)}}catch{}};
$('bEmp').onclick=()=>empieza();
$('bSal').onclick=()=>{const r=red;r.manda({k:'q',i:id});red=null;setTimeout(()=>r.cierra(),1500);guarda('mesa','');$('cod').value='';hash(cola(''));inicio()};
$('bN').onclick=()=>{$('tS').textContent=red?'La partida sigue sin ti. Puedes volver con el código '+sala+'.':'Se perderá la partida en curso.';$('dS').showModal()};
$('siS').onclick=()=>{$('dS').close();hash(cola(''));const c=red&&sala;inicio();if(c)$('cod').value=c};$('noS').onclick=()=>$('dS').close();
$('bSolo').onclick=()=>abre('solo');$('cN').onclick=()=>$('dN').close();$('go').onclick=acepta;
$('bCara').onclick=()=>{$('caras').replaceChildren(...CARAS.map((f,i)=>{const b=document.createElement('button');b.innerHTML=cara(f);b.setAttribute('aria-label','Cara '+(i+1));b.setAttribute('aria-pressed',f===miCara());b.onclick=()=>{guarda('cara',f);ponCara();$('dF').close()};return b}));$('dF').showModal();$('dF').scrollTop=0};$('cF').onclick=()=>$('dF').close();
const ponSon=v=>{Sonido.si=v;$('bSon').className='li'+(v?'':' no');$('bSon').setAttribute('aria-pressed',v)};ponSon(lee('son')!=='no');$('bSon').onclick=()=>{ponSon(!Sonido.si);guarda('son',Sonido.si?'si':'no')};
$('bR').onclick=$('bR0').onclick=()=>$('dR').showModal();$('cR').onclick=()=>$('dR').close();
const viste=l=>{Baraja.look=l;$('kInf').setAttribute('aria-pressed',Baraja.look==='infierno');$('kCla').setAttribute('aria-pressed',Baraja.look==='clasica');$('abanico').innerHTML=abanico();ponCara()};
$('kInf').onclick=()=>{guarda('look','infierno');viste('infierno')};$('kCla').onclick=()=>{guarda('look','clasica');viste('clasica')};
const abanico=()=>(J.abanico||['espadas','copas','oros','bastos'].map(s=>[s,J.altas[0]])).map(([s,n],i)=>carta({s,n}).replace('class="c "',`class="c" style="transform:translateX(-50%) rotate(${(i-1.5)*13}deg)"`)).join('');viste(lee('look'));
{const n=+lee('n');if(n>1&&n<7)elige=n}
Red.alListo(()=>{if(!red&&!S)enred()});
const hot=window.claude?.hot;hot?.snapshot?.(()=>red||!S?{}:{S,elige,opc,marca,juego:J.id,look:Baraja.look});
const arranca=d=>{if(d?.S){ponJuego(d.juego);viste(d.look);S=d.S;elige=d.elige;opc=J.opciones(d.opc);marca=d.marca||{};yo=0;sigue();return}
  const {c}=deHash();if(FAMILIA)hash(cola(c));inicio();if(Red.hay()&&c){$('cod').value=c;if(lee('nombre')&&lee('sala')===c)$('fUne').requestSubmit();else $('err').textContent='Escribe tu nombre y pulsa Unirme.'}};
addEventListener('hashchange',()=>location.reload());
if(clave)Promise.race([familia(),new Promise(r=>setTimeout(r,8000))]).then(()=>arranca({}));
else hot?.ready?hot.ready(arranca):arranca(hot?.data??{});
}
