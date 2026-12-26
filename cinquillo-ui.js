// Pantalla del cinquillo: las cuatro escaleras arriba y tu mano abajo.
const CinquilloUI=x=>{
const J=Cinquillo,{$,cara,esc,euros,signo}=x,TURNO=45000,AUSENTE=7000,PAL={oros:'oros',copas:'copas',espadas:'espadas',bastos:'bastos'};
let sel='',mando=-1,finB=0,kH='',kR='',barra='',desde=0,llora=-1,hasta=0,msg='',nueva='',echadas=0,puestas=new Set(),fallo=0,ultF=0,kJ='';
const S=()=>x.S,yo=()=>x.yo,quien=i=>i===yo()?'Tú':S().p[i].name,son=Sonido.suena;
function tras(o,vivo){
  const s=S(),a=Date.now();
  if(o.k==='falla'){const y=o.p===yo();msg=o.c?(y?'No cabe. Y ahora todos saben que tienes '+x.lanom(o.c)+'.':s.p[o.p].name+' ha intentado colar '+x.lanom(o.c)+'.'):y?'No cuela: algo te cabe. Mira bien.':s.p[o.p].name+' quería pasar, pero algo le cabe.';
    if(vivo){llora=o.p;hasta=a+1900;fallo++;son('mal');if(y){sel='';kH=''}}return}
  desde=a;
  if(o.k==='reparte'){sel='';mando=-1;finB=0;msg=(s.t===yo()?'Tienes':s.p[s.t].name+' tiene')+' el 5 de oros: '+(s.t===yo()?'sales tú.':'sale.');puestas.clear();llora=-1;if(vivo){son('reparte');if(s.t===yo())son('turno',900)}return}
  if(o.k==='paso'){msg=o.p===yo()?'Pasas: no podías echar nada.':s.p[o.p].name+' pasa.';if(vivo){llora=o.p;hasta=a+1900;son('toc')}}
  else{msg=(o.p===yo()?'Echas ':s.p[o.p].name+' echa ')+x.lanom(o.c)+'.';if(o.p===yo()){sel='';echadas++}if(vivo){nueva=J.carta(o.c);son('pasa')}
    const q=s.p[o.p].c.length;if(q===1){msg+=o.p===yo()?' ¡Te queda una!':' ¡Le queda una!';if(vivo)son('redoble',250,.7)}
    if(s.f==='gana'){msg=o.p===yo()?'¡Te has quedado sin cartas!':s.p[o.p].name+' se queda sin cartas.';finB=vivo?a+2300:0;if(vivo){son('golpe',300);son('victoria',1100);if(s.o.e&&s.g===yo())son('monedas',2300)}}}
  if(vivo&&s.f==='turno'&&s.t===yo())son('turno',500);
}
const lim=()=>desde+(S().p[S().t].aus?AUSENTE:TURNO);
function sigue(){
  pinta();const s=S(),a=Date.now(),t=[finB,hasta].filter(q=>q>a),luego=t.length?Math.min(...t)-a+20:0;
  if(s.f!=='turno'){if(luego)x.espera(sigue,luego);return}
  const p=s.t,h=s.h;
  if(!x.red){if(p!==yo())x.espera(()=>{const s=S();if(s.h!==h)return;const c=J.maquina(s,p);x.suceso(c?{k:'m',h,p,c}:{k:'p',h,p})},1100+Math.random()*700);else if(luego)x.espera(sigue,luego);return}
  const n=s.p.length,q=Math.max(0,lim()-a)+(p===yo()?0:1+((yo()<0?n:yo())-p+n)%n)*900;
  if(luego&&luego<q)x.espera(sigue,luego);else x.espera(()=>{if(S().h===h&&S().f==='turno')x.manda({k:'x',h,p},()=>S().h===h&&S().f==='turno');x.espera(sigue,3000)},q);
}
const puedo=()=>S().f==='turno'&&S().t===yo()&&mando!==S().h;
function manda(e){if(!puedo())return;const h=S().h;mando=h;x.manda({...e,h,p:yo()},()=>S().h===h&&S().t===yo()&&S().f==='turno');if(S().h===h)pinta()}
function intenta(c){const h=S().h,a=Date.now();if(!puedo()||a-ultF<900)return;ultF=a;x.manda({k:'f',h,p:yo(),...(c?{c}:{})},()=>S().h===h&&S().t===yo())}
function echa(k){if(J.echables(S(),yo()).some(c=>J.carta(c)===k))manda({k:'m',c:k});else intenta(k)}
function paso(){if(J.echables(S(),yo()).length)intenta();else manda({k:'p'})}
function escaleras(){
  const s=S(),k=s.p[0].id+x.look,m=$('esc');
  if(m.dataset.k!==k+J.SU.length||!puestas.size&&m.querySelector('.ya')){m.dataset.k=k+J.SU.length;puestas.clear();
    m.innerHTML=J.SU.map(p=>J.NU.map(n=>`<div class="hu ${n===5?'ci5':''}" id="h-${p}-${n}" style="--co:${{oros:'#f2b632',copas:'#ff6a5c',espadas:'#6fc0ff',bastos:'#a5dc55'}[p]}"><span>${n}</span></div>`).join('')).join('')}
  m.classList.toggle('sin',!s.o.a);const w=s.f==='turno'&&s.o.a?J.huecos(s):[];
  for(const p of J.SU)J.NU.forEach((n,i)=>{const c=p+'-'+n,e=$('h-'+c),ya=s.m[p]&&i>=s.m[p][0]&&i<=s.m[p][1];
    if(ya&&!puestas.has(c)){puestas.add(c);e.innerHTML=Baraja.ficha({s:p,n});e.setAttribute('role','img');e.setAttribute('aria-label',x.nom({s:p,n}));e.className='hu ya'+(c===nueva?' nu':'')}
    e.classList.toggle('ult',ya&&c===nueva);if(!ya)e.classList.toggle('va',w.includes(c));e.classList.toggle('mia',!ya&&sel===c&&w.includes(c))});
}
function jugadores(a){
  const s=S(),k=[s.h,s.f,llora,fallo,a<hasta,x.look].join();if(k===kJ)return;kJ=k;const n=s.p.length,y=Math.max(0,yo());$('fil').style.setProperty('--n',n);$('fil').className=n>6?'mu':'';
  $('fil').innerHTML=s.p.map((_,j)=>(y+j)%n).map(i=>{const q=s.p[i],c=q.c.length,e=s.f==='gana'&&i===s.g?'rie':llora===i&&a<hasta?'llora':c===1?'rie':s.p.some((z,j)=>j!==i&&z.c.length===1)?'suda':'';
    return `<div class="jc ${s.f==='turno'&&s.t===i?'tt':''} ${c===1?'una':''}"><div class="jf">${cara(q.f,e)}<b>${c}</b></div><span>${i===s.d?'<svg aria-hidden="true"><use href="#mz"/></svg>':''}${esc(quien(i))}</span></div>`}).join('');
}
function mano(){
  const s=S(),y=s.p[yo()],c=y?y.c:[],tt=puedo(),ay=!!s.o.a,l=tt&&ay?J.echables(s,yo()).map(J.carta):[],m=$('ma2'),W=m.clientWidth,H=m.clientHeight,k=[c.map(J.carta),sel,tt,l,x.look,W,H].join();if(k===kH)return;kH=k;
  let w=0,co=1;for(let r=1;r<=3;r++){const q=Math.ceil(c.length/r)||1,v=Math.min(112,(W-6*(q-1))/q,((H-8*(r-1))/r-6)*.658);if(v>w){w=v;co=q}}
  m.style.setProperty('--w',Math.floor(w)+'px');m.style.gridTemplateColumns=`repeat(${co},auto)`;
  m.replaceChildren(...c.map(q=>{const k=J.carta(q),b=document.createElement('button'),si=l.includes(k);b.className='cc'+(k===sel?' se1':'')+(tt&&ay?(si?' si':' no'):'');b.innerHTML=Baraja.ficha(q);b.setAttribute('aria-label',x.nom(q)+(si?', se puede echar':''));b.setAttribute('aria-pressed',k===sel);
    b.onclick=()=>{if(sel===k&&puedo()&&(si||!ay))echa(k);else{sel=sel===k?'':k;pinta()}};return b}));
}
function resultado(){
  const s=S(),eu=J.dinero(s),mas=Object.values(x.marca).some(m=>m.par>1),is=s.p.map((_,i)=>i).sort((a,b)=>s.p[a].c.length-s.p[b].c.length);let n=0;
  const FR=['Se queda con el equipaje','Las guarda para mañana','Le han cerrado el paso','Casi, casi'],filas=is.map(i=>{const q=s.p[i],c=q.c.length,m=x.marca[q.id];
    return `<div class="r ${i===s.g?'v2':''} ${i===yo()?'yo':''}" style="animation-delay:${n++*70}ms">${cara(q.f,i===s.g?'rie':c>4?'llora':'suda')}<div><b>${esc(quien(i))}</b><span>${i===s.g?(s.o.e?'Trinca el bote de '+euros(J.bote(s)):'El primero sin cartas'):(c===1?'Le queda una carta':'Le quedan '+c+' cartas')}</span>${c?`<div class="so">${q.c.map(z=>Baraja.ficha(z)).join('')}</div>`:''}</div><div class="pts ${eu[i]<0?'mal':''}">${s.o.e?signo(eu[i])+(mas&&m?`<small>${signo(m.eur)} hoy</small>`:''):i===s.g?'1º':''}${!s.o.e&&mas&&m?`<small>${m.pts} ${m.pts===1?'ganada':'ganadas'}</small>`:''}</div></div>`}).join('');
  const premio=(k,t,f)=>{const m=Math.max(...s.p.map(q=>q.st[k]));if(m<1)return '';const g=s.p.map((_,i)=>i).filter(i=>s.p[i].st[k]===m);return g.length>2?'':`<div class="pr"><b>${t}:</b> ${g.map(i=>esc(quien(i))).join(' y ')}. ${f(m)}</div>`},v=(m,a,b)=>m+' '+(m===1?a:b);
  return `<div class="gr">${cara(s.p[s.g].f,'rie')}</div><h2>${s.g===yo()?'¡Has ganado!':'Gana '+esc(s.p[s.g].name)}</h2>`+filas+x.cuentas(mas)+'<h3>Premios de la partida</h3>'
   +premio('tapa','El tapón de la mesa',m=>'Tenía la carta que hacía falta en '+v(m,'pase ajeno','pases ajenos')+'.')+premio('falla','El despistado',m=>'Ha metido la pata '+v(m,'vez','veces')+'.')+premio('pasa','Mirando el paisaje',m=>'Ha pasado '+v(m,'vez','veces')+'.')+premio('cierra','El que cierra la puerta',m=>v(m,'escalera rematada','escaleras rematadas')+' con as o rey.');
}
function pinta(){
  const s=S(),a=Date.now(),rk=s.f!=='turno'&&a>=finB,mi=puedo(),ay=!!s.o.a,l=mi?J.echables(s,yo()):[];
  for(const i of ['mia','alza','diablo','bri'])$(i).hidden=true;$('cin').hidden=rk;$('rank').hidden=!rk;$('app').classList.remove('lev','dia');$('yo').innerHTML='';
  $('mazo').hidden=rk;$('mazo').className=s.f==='turno'&&s.t===yo()?'mio':'';$('mazo').querySelector('use').setAttribute('href','#mz');$('mazo').lastChild.textContent=s.f==='gana'?'¡Cinquillo!':(s.t===yo()?'Te toca':'Juega '+s.p[s.t].name)+(s.o.e?' · Bote: '+euros(J.bote(s)):'');
  $('mesa').textContent=rk&&s.o.e?'Bote: '+euros(J.bote(s)):'';$('mesa').hidden=!rk;$('app').classList.toggle('jug',!rk);
  $('msg').textContent=!x.conecta&&x.red?'Sin conexión. Reconectando…':rk?'Fin de la partida':msg;
  $('priv').textContent=rk?'':yo()<0?'La partida ya había empezado. Entras en la siguiente.':ay&&mi&&!l.length?'No puedes echar ninguna.':ay&&mi&&sel&&!l.some(c=>J.carta(c)===sel)?'Esa todavía no cabe.':mi&&sel?'Tócala otra vez para echarla.':mi&&echadas<3?(ay?'Elige una de las iluminadas.':'Mira la mesa y elige una carta que quepa.'):'';
  const B=rk?x.finales():yo()>=0?[['Paso',paso,'',!mi||(ay&&l.length>0)]]:[];
  $('btns').replaceChildren(...B.map(([t,f,c,d])=>{const e=document.createElement('button');e.textContent=t;e.onclick=f;e.className=c;e.disabled=!!d;return e}));
  if(rk){const k=s.p[0].id+s.h+desde;if(k!==kR){kR=k;$('rank').innerHTML=resultado();$('rank').scrollTop=0}}else{escaleras();jugadores(a);mano()}
  const kb=x.red&&s.f==='turno'?s.h+'/'+s.t:'';if(kb!==barra){barra=kb;$('barra').replaceChildren();if(kb){const i=document.createElement('i'),q=Math.max(0,lim()-a),t=s.p[s.t].aus?AUSENTE:TURNO;$('barra').append(i);i.animate([{transform:`scaleX(${q/t})`},{transform:'scaleX(0)'}],{duration:q,fill:'forwards'})}}
}
addEventListener('resize',()=>{if(S()&&x.activo==='cinquillo'){kH='';pinta()}});
return {tras,sigue,pinta,lluvia:2300,limpia(){kH=kR=kJ=barra=nueva=sel='';mando=-1;finB=hasta=0;llora=-1;puestas.clear();$('esc').dataset.k='';$('esc').replaceChildren();$('fil').replaceChildren();$('ma2').replaceChildren()}};
};
