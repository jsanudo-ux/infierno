// Pantalla de la brisca. x es lo que comparte con la aplicación: partida, red, caras, cuentas y botones.
const BriscaUI=x=>{
const J=Brisca,{$,cara,esc,euros,signo}=x,TURNO=45000,AUSENTE=7000;
let sel=-1,finB=0,rec=0,mando=-1,kM='',kH='',kR='',barra='',desde=0,aviso='',hasta=0,entra=-1,roba=0,sena=null,dicho={},echadas=0;
const S=()=>x.S,yo=()=>x.yo,quien=i=>i===yo()?'Tú':S().p[i].name,son=Sonido.suena;
const junta=l=>l.length>1?l.slice(0,-1).join(', ')+' y '+l.at(-1):l[0];
const mio=e=>yo()>=0&&S().p[yo()].e===e,nomEq=e=>{const l=J.equipo(S(),e);return mio(e)?junta(['Tú',...l.filter(i=>i!==yo()).map(i=>S().p[i].name)]):junta(l.map(i=>S().p[i].name))};
const avisa=(t,ms=3500)=>{aviso=t;hasta=Date.now()+ms};
const SEN=n=>n===0?'no tiene ningún triunfo':'tiene '+x.lanom({n,s:S().pal});
function tras(o,vivo){
  const s=S(),a=Date.now();
  if(o.k==='sena'){if(!vivo)return;if(o.p===yo())avisa('Seña hecha. Solo la ve '+junta(J.equipo(s,s.p[yo()].e).filter(i=>i!==yo()).map(i=>s.p[i].name))+'.');else if(yo()>=0&&s.p[o.p].e===s.p[yo()].e)sena={p:o.p,t:SEN(o.c),h:a+6000};return}
  desde=a;
  if(o.k==='reparte'){sel=-1;mando=-1;finB=vivo?a+900:0;rec=0;aviso='';sena=null;dicho={};if(vivo){son('reparte');if(s.t===yo())son('turno',900)}}
  else if(o.k==='siete'){if(vivo){avisa((o.p===yo()?'Cambias':s.p[o.p].name+' cambia')+' el 7 por '+x.lanom(o.c)+'.');son('salva')}}
  else if(o.k==='echa'){entra=vivo?o.p:-1;if(o.p===yo()){sel=-1;echadas++}if(!o.baza){finB=0;if(vivo){son('pasa');if(s.t===yo())son('turno',350)}}
    else{finB=vivo?a+(s.f==='turno'?2700:3300):0;rec=a+2000;if(vivo){son('pasa');roba=a+3400;
      if(o.pica.length)son(o.pica.includes(yo())?'trombon':mio(s.p[o.g].e)?'salva':'golpe',450);else if(o.v>9)son('golpe',400);
      if(s.f==='turno'){if(s.t===yo())son('turno',2700)}else{son('redoble',1900,1.4);son(s.f==='gana'?'victoria':s.gr<0?'empate':'golpe',3300);if(s.f==='gana'&&s.o.e&&mio(s.g))son('monedas',4200)}}}}
}
const lim=()=>Math.max(desde,finB)+(S().p[S().t].aus?AUSENTE:TURNO);
function sigue(){
  pinta();const s=S(),a=Date.now(),t=[rec,finB,hasta,sena?.h||0].filter(q=>q>a),luego=t.length?Math.min(...t)-a+20:0;
  if(finB>a||s.f!=='turno'){if(luego)x.espera(sigue,luego);return}
  const p=s.t,h=s.h;
  if(!x.red){if(p!==yo())x.espera(()=>{const s=S();if(s.h!==h)return;
      const z=s.q&&s.p[p].e===s.p[yo()].e?J.senas(s,p):[],n=z.find(c=>c&&!dicho[c]);if(n!==undefined){dicho[n]=1;x.suceso({k:'z',p,c:n});return}
      if(J.puede7(s,p)){x.suceso({k:'7',h,p});return}
      x.suceso({k:'m',h,p,v:J.maquina(s,p)})},1000+Math.random()*700);
    else if(luego)x.espera(sigue,luego);return}
  const n=s.p.length,orden=p===yo()?0:1+((yo()<0?n:yo())-p+n)%n,q=Math.max(0,lim()-a)+orden*900;
  if(luego&&luego<q)x.espera(sigue,luego);else x.espera(()=>{if(S().h===h&&S().f==='turno')x.manda({k:'x',h,p},()=>S().h===h&&S().f==='turno');x.espera(sigue,3000)},q);
}
const puedo=()=>S().f==='turno'&&S().t===yo()&&Date.now()>=finB&&mando!==S().h;
function echa(i){if(!puedo())return;const h=S().h;mando=h;x.manda({k:'m',h,p:yo(),v:i},()=>S().h===h&&S().t===yo()&&S().f==='turno');if(S().h===h)pinta()}
function cambia7(){const h=S().h;x.manda({k:'7',h,p:yo()},()=>S().h===h&&J.puede7(S(),yo()))}
function abreSenas(){const l=J.senas(S(),yo()),c=$('lz');c.replaceChildren(...(l.length?l.map(n=>{const b=document.createElement('button');b.textContent=n?'Tengo '+x.lanom({n,s:S().pal}):'No tengo ningún triunfo';b.onclick=()=>{$('dZ').close();x.manda({k:'z',p:yo(),c:n})};return b}):[Object.assign(document.createElement('p'),{textContent:'Solo tienes triunfos pequeños. Para esos no hay seña.'})]));$('dZ').showModal()}
const sitio=(i,rx,ry)=>{const n=S().p.length,t=2*Math.PI*((i-Math.max(0,yo())+n)%n)/n;return [50+rx*Math.sin(t),50+ry*Math.cos(t)]};
const en=([a,b])=>`left:${a.toFixed(1)}%;top:${b.toFixed(1)}%`;
const casa=i=>i===yo()?[50,91]:sitio(i,41,39),puesto=i=>S().p.length>4?sitio(i,24,19):sitio(i,21,14.5);
function tablero(vb,a){
  const s=S(),m=vb?s.ult.mesa:s.mesa,k=[s.h,vb,s.t,s.tri?.n,s.m.length,sena?.p,sena?.t,yo(),x.look].join();
  if(k!==kM){kM=k;const pica=vb?m.filter(b=>J.vale(b.c)>9&&s.p[b.p].e!==s.p[s.ult.g].e).map(b=>b.p):[];
    let h=s.tri?`<div class="tri" role="img" aria-label="Triunfo: ${x.nom(s.tri)}">${Baraja.ficha(s.tri)}</div><div class="mon">${Baraja.dorso()}<b>${s.m.length+1}</b></div>`:`<svg class="pal" aria-hidden="true"><use href="#${x.look==='clasica'?'k':'b'}-${s.pal}"/></svg>`;
    s.p.forEach((q,i)=>{const e=vb&&i===s.ult.g&&s.ult.v>9?'rie':pica.includes(i)?'llora':sena?.p===i?'guino':'';
      h+=`<div class="ju ${i===yo()?'yo':''} ${!vb&&s.f==='turno'&&s.t===i?'tt':''} ${s.q?'e'+q.e:''} ${vb&&i===s.ult.g?'gg':''}" style="${en(casa(i))}">${cara(q.f,e)}<span>${i===s.d?'<svg aria-hidden="true"><use href="#mz"/></svg>':''}${esc(quien(i))}</span></div>`});
    m.forEach((b,i)=>{const p=puesto(b.p),c=casa(b.p),n=entra===b.p&&i===m.length-1;h+=`<div class="ec ${n?'nu':''} ${vb&&b.p===s.ult.g?'ga':''}" role="img" aria-label="${esc(quien(b.p))}: ${x.nom(b.c)}" style="${en(p)};z-index:${p[1]>50?3:2};--dx:${(c[0]-p[0]).toFixed(1)}cqw;--dy:${(c[1]-p[1]).toFixed(1)}cqh">${Baraja.ficha(b.c)}</div>`});
    if(vb)h+=`<div class="mas" style="${en(s.ult.g===yo()?[72,88]:casa(s.ult.g))}">+${s.ult.v}</div>`;
    if(sena){h+=`<div class="se">${esc(s.p[sena.p].name)} te hace una seña: ${esc(sena.t)}</div>`}
    $('tab').className=s.p.length>4?'mu':'';$('tab').innerHTML=h;entra=-1}
  if(vb&&a>=rec){const c=casa(s.ult.g);$('tab').querySelectorAll('.ec').forEach(e=>{e.classList.remove('nu');e.classList.add('rec');e.style.left=c[0]+'%';e.style.top=c[1]+'%'})}
}
function mano(vb,a){
  const s=S(),y=s.p[yo()],c=!y?[]:vb&&s.ult.robo?y.c.slice(0,-1):y.c,tt=puedo(),k=[c.map(q=>q.s+q.n),sel,tt,x.look].join();if(k===kH)return;const antes=kH.split(',').slice(0,3);kH=k;
  $('mano').replaceChildren(...c.map((q,i)=>{const b=document.createElement('button');b.className='hc'+(i===sel?' se1':'')+(tt?' tt':'')+(!antes.includes(q.s+q.n)?' nv':'');b.innerHTML=Baraja.naipe(q);b.setAttribute('aria-label',x.nom(q));b.setAttribute('aria-pressed',i===sel);
    let y0=null;b.onpointerdown=e=>{y0=e.clientY;b.setPointerCapture(e.pointerId)};b.onpointermove=e=>{if(y0!==null&&puedo())b.style.transform=`translateY(${Math.min(0,e.clientY-y0)}px)`};
    b.onpointerup=e=>{const d=y0===null?0:e.clientY-y0;y0=null;b.style.transform='';if(d<-55&&puedo())echa(i)};b.onpointercancel=()=>{y0=null;b.style.transform=''};
    b.onclick=e=>{if(sel===i&&puedo())echa(i);else{sel=i;pinta()}};return b}));
}
function marcador(){const s=S();if(s.q){const e=yo()<0?0:s.p[yo()].e;return (yo()<0?'Van ':'Vosotros ')+s.gan[e]+' – '+s.gan[1-e]+(yo()<0?'':' Ellos')}
  const l=s.gan.map((g,e)=>[g,e]).filter(q=>q[0]).map(([g,e])=>nomEq(e)+' '+g);return l.length?'Rondas: '+l.join(', '):'Gana quien se lleve 2'}
function resultado(){
  const s=S(),es=s.gan.map((_,e)=>e).sort((a,b)=>(s.f==='gana'?(b===s.g)-(a===s.g):0)||J.ptsEq(s,b)-J.ptsEq(s,a)),eu=J.dinero(s),fin=s.f==='gana',mas=Object.values(x.marca).some(m=>m.par>1);let n=0;
  const FR=['Ni las raspas','Ha venido a mirar','Se las ha regalado a todos','Que baraje otro'],pl=e=>J.equipo(s,e).length>1;
  const filas=es.map(e=>{const l=J.equipo(s,e),p=J.ptsEq(s,e),g=fin?e===s.g:e===s.gr,m=x.marca[s.p[l[0]].id];
    return `<div class="r ${g?'v2':''} ${mio(e)?'yo':''} eq${l.length}" style="animation-delay:${n++*70}ms"><div class="par">${l.map(i=>cara(s.p[i].f,g?'rie':p<20?'llora':'')).join('')}</div><div><b>${esc(nomEq(e))}</b><span>${p} puntos · ${g?(fin?'gana la partida':'se lleva la ronda'):p<20?FR[(s.h+e)%4]:s.gan[e]+(s.gan[e]===1?' ronda ganada':' rondas ganadas')}</span></div><div class="pts ${fin&&s.o.e&&eu[l[0]]<0?'mal':''}">${fin&&s.o.e?signo(eu[l[0]])+(mas&&m?`<small>${signo(m.eur)} hoy</small>`:''):s.gan[e]}${fin&&s.o.e?'':`<small>de 2</small>`}</div></div>`}).join('');
  if(!fin)return `<h2>${s.gr<0?'Empate: esta ronda no cuenta':mio(s.gr)?(pl(s.gr)?'¡La ronda es vuestra!':'¡La ronda es tuya!'):'La ronda es de '+esc(nomEq(s.gr))}</h2>`+filas;
  const premio=(k,t,f)=>{const m=Math.max(...s.p.map(q=>q.st[k]));if(m<1)return '';const g=s.p.map((_,i)=>i).filter(i=>s.p[i].st[k]===m);return g.length>2?'':`<div class="pr"><b>${t}:</b> ${g.map(i=>esc(quien(i))).join(' y ')}. ${f(m)}</div>`},v=(m,a,b)=>m+' '+(m===1?a:b);
  return `<div class="gr g${J.equipo(s,s.g).length}">${J.equipo(s,s.g).map(i=>cara(s.p[i].f,'rie')).join('')}</div><h2>${mio(s.g)?(pl(s.g)?'¡Habéis ganado!':'¡Has ganado!'):(pl(s.g)?'Ganan ':'Gana ')+esc(nomEq(s.g))}</h2>`+filas+x.cuentas(mas)
   +'<h3>Premios de la partida</h3>'+premio('caza','Cazabriscas',m=>v(m,'as o tres robado','ases y treses robados')+'.')+premio('pica','Primo de la mesa',m=>'Le han cazado '+v(m,'brisca','briscas')+'.')+premio('gorda','La baza más gorda',m=>m+' puntos de una vez.')+premio('siete','El listo del 7',m=>v(m,'cambio','cambios')+' por el triunfo.')+premio('sena','Tic en el ojo',m=>v(m,'seña hecha','señas hechas')+'.');
}
function pinta(){
  const s=S(),a=Date.now(),vb=!!s.ult&&!s.mesa.length&&a<finB&&rec>0,rk=s.f!=='turno'&&a>=finB,mi=puedo();if(sena&&a>=sena.h)sena=null;
  for(const i of ['mia','alza','diablo','cin'])$(i).hidden=true;$('bri').hidden=rk;$('rank').hidden=!rk;$('app').classList.remove('lev','dia');$('yo').innerHTML='';
  $('mazo').hidden=rk;$('mazo').className='';$('mazo').querySelector('use').setAttribute('href',`#${x.look==='clasica'?'k':'b'}-${s.pal}`);$('mazo').lastChild.textContent='Mandan '+s.pal;
  $('mesa').textContent=['Ronda '+s.ronda,marcador(),s.o.e?'Bote: '+euros(J.bote(s)):''].filter(Boolean).join(' · ');
  $('msg').textContent=!x.conecta&&x.red?'Sin conexión. Reconectando…':vb?(s.ult.g===yo()?'Te llevas la baza':s.p[s.ult.g].name+' se lleva la baza')+(s.ult.v?': +'+s.ult.v+'.':'.'):rk?(s.f==='gana'?'Fin de la partida':'Fin de la ronda '+s.ronda):s.t===yo()?'Te toca':'Juega '+s.p[s.t].name;
  $('priv').textContent=rk?'':yo()<0?'La partida ya había empezado. Entras en la siguiente.':a<hasta&&aviso?aviso:mi&&sel>=0?'Tócala otra vez para echarla.':mi&&echadas<3?'Toca una carta, o deslízala hacia arriba.':s.f==='turno'&&!s.tri&&!vb?'Ya no quedan cartas en el mazo.':'';
  if(rk){const k=s.f+s.h+yo();if(k!==kR){kR=k;$('rank').innerHTML=resultado();$('rank').scrollTop=0}}else{tablero(vb,a);mano(vb,a)}
  const B=[];if(rk)B.push(...(s.f==='fin'?[['Siguiente ronda',x.otra,'sun']]:x.finales()));
  else{if(mi&&J.puede7(s,yo()))B.push(['Cambiar el 7 por '+x.lanom(s.tri),cambia7,'sun']);}
  $('bSe').hidden=rk||!s.q||yo()<0||s.f!=='turno';$('bSe').onclick=abreSenas;
  $('btns').replaceChildren(...B.map(([t,f,c])=>{const e=document.createElement('button');e.textContent=t;e.onclick=f;e.className=c;return e}));
  const kb=x.red&&s.f==='turno'&&a>=finB?s.h+'/'+s.t:'';if(kb!==barra){barra=kb;$('barra').replaceChildren();if(kb){const i=document.createElement('i'),q=Math.max(0,lim()-a),t=s.p[s.t].aus?AUSENTE:TURNO;$('barra').append(i);i.animate([{transform:`scaleX(${q/t})`},{transform:'scaleX(0)'}],{duration:q,fill:'forwards'})}}
}
return {tras,sigue,pinta,lluvia:4200,limpia(){kM=kH=kR=barra='';sel=-1;finB=rec=hasta=0;sena=null;mando=-1;$('tab').replaceChildren();$('mano').replaceChildren()}};
};
