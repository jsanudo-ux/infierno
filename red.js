// Sala compartida en Firebase por su interfaz web. Cada suceso ocupa un número y solo se puede escribir una vez:
// si dos móviles escriben a la vez, entra uno y el otro lo reintenta en el siguiente número.
const Red=(()=>{
const LETRAS='ABCDEFGHJKLMNPRSTUVXYZ';
const url=(c,p='')=>`${FB}/salas/${c}/l${p}.json`;
// Dentro de Claude no hay Firebase: la sala vive en los datos del propio artefacto, con el mismo registro numerado
let db=null;const aviso=[];
if(!FB)(async()=>{try{db=await window.claude?.use?.('db')||null}catch{}if(db)aviso.forEach(f=>f())})();
const quien=Math.random().toString(36).slice(2),hoja=(c,n)=>db.doc(`salas/${c}/l/${n}`);
const dato=s=>{const e=s.exists&&s.data()?.e;return typeof e==='string'?e:null};
async function ponDb(c,n,e){ // turno corto para escribir: si el número ya tiene suceso, no se toca
  const d=hoja(c,n);if(!(await d.acquire({holder:quien,ttlMs:8000})).acquired)return false;
  if(dato(await d.get()))return false;await d.set({e:JSON.stringify(e)});return true;
}
const pon=(c,n,e)=>db?ponDb(c,n,e):fetch(url(c,'/'+n),{method:'PUT',body:JSON.stringify(JSON.stringify(e))}).then(r=>r.ok);
async function crea(juego,look){
  for(let i=0;i<6;i++){const c=Array.from({length:5},()=>LETRAS[Math.floor(Math.random()*LETRAS.length)]).join('');
    if(await pon(c,0,{k:'c',g:juego,b:look,a:Date.now()}))return c}
  throw Error('No se ha podido crear la partida.');
}
const existe=c=>db?hoja(c,0).get().then(s=>JSON.parse(dato(s))):fetch(url(c,'/0')).then(r=>r.json()).then(v=>v?JSON.parse(v):null);
function entra(c,alSuceso,alEstado){
  let n=0,es=null,visto=0,ronda=null,cerrada=false,reloj=null;const buf={},cola=[];let enviando=false;
  const mete=(k,v)=>{if(v!=null)buf[k]=v};
  const vacia=()=>{const ini=n;const lote=[];while(buf[n]!==undefined){let e=null;try{e=JSON.parse(buf[n])}catch{}delete buf[n];n++;if(e)lote.push(e)}lote.forEach((e,i)=>alSuceso(e,i===lote.length-1&&(ini>0||lote.length===1)));if(lote.length)envia()};
  // La página avisa de cada cambio; por si el aviso tarda, se pregunta también por el siguiente suceso
  const mira=async()=>{if(cerrada||document.visibilityState!=='visible'||Date.now()-visto<2500)return;const k=n;try{const e=dato(await hoja(c,k).get());visto=Date.now();if(e&&k>=n&&!cerrada){mete(k,e);vacia()}alEstado(true)}catch{}};
  const abreDb=()=>{
    if(cerrada)return;es?.close();ronda??=setInterval(mira,1500);
    const fin=db.collection(`salas/${c}/l`).onSnapshot(q=>{if(cerrada)return;visto=Date.now();q.docs.forEach(s=>{const e=dato(s);if(e&&+s.id>=n)mete(+s.id,e)});if(!q.metadata?.fromCache)alEstado(true);vacia()},
      ()=>{es=null;alEstado(false);clearTimeout(reloj);reloj=setTimeout(abreDb,3000)});
    es={close:fin};
  };
  const abre=()=>{
    if(db){if(!es)abreDb();else{visto=0;mira()}return}
    if(cerrada)return;es?.close();es=new EventSource(url(c));
    es.addEventListener('put',m=>{const {path,data}=JSON.parse(m.data);
      if(path==='/'){if(data)for(const k of Object.keys(data))if(+k>=n)mete(+k,data[k])}else{const k=+path.slice(1);if(k>=n)mete(k,data)}
      alEstado(true);vacia()});
    es.onerror=()=>{alEstado(false);if(es.readyState===2){clearTimeout(reloj);reloj=setTimeout(abre,2000)}};
  };
  async function envia(){
    if(enviando)return;enviando=true;
    while(cola.length&&!cerrada){
      const {e,vale}=cola[0];if(!vale()){cola.shift();continue}
      const k=n;let ok=false;try{ok=await pon(c,k,e)}catch{alEstado(false);await new Promise(r=>setTimeout(r,1500));continue}
      if(ok){cola.shift();mete(k,JSON.stringify(e));vacia()}
      else await new Promise(r=>setTimeout(r,250));
    }
    enviando=false;
  }
  const vuelve=()=>{if(document.visibilityState==='visible')abre()};
  document.addEventListener('visibilitychange',vuelve);addEventListener('online',vuelve);
  abre();
  return {manda(e,vale=()=>true){cola.push({e,vale});envia()},cierra(){cerrada=true;clearInterval(ronda);clearTimeout(reloj);es?.close();document.removeEventListener('visibilitychange',vuelve);removeEventListener('online',vuelve)}};
}
return {crea,existe,entra,hay:()=>!!FB||!!db,enlace:()=>!!FB,alListo:f=>{aviso.push(f)}};
})();
