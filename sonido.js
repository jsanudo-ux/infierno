// Sonidos hechos en el momento, sin archivos. Nada de lo que es secreto (el toque del rey) suena.
const Sonido=(()=>{
let C=null,sal=null,ruido=null,si=true;
const arranca=()=>{if(!si)return;try{if(!C){C=new (window.AudioContext||window.webkitAudioContext)();sal=C.createDynamicsCompressor();const g=C.createGain();g.gain.value=1.1;sal.connect(g).connect(C.destination);
  ruido=C.createBuffer(1,C.sampleRate*2,C.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  if(C.state!=='running')C.resume()}catch{}};
for(const e of ['pointerup','touchend','keydown'])addEventListener(e,arranca,{passive:true});
const vol=(t,a,d,v)=>{const g=C.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(sal);return g};
const nota=(t,f,d,v=.3,tipo='triangle',f2=0,a=.01)=>{const o=C.createOscillator();o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+a+d);o.connect(vol(t,a,d,v));o.start(t);o.stop(t+a+d+.05)};
const soplo=(t,d,v,f,f2,q=1,tipo='bandpass',a=.005)=>{const s=C.createBufferSource(),b=C.createBiquadFilter();s.buffer=ruido;s.loop=true;b.type=tipo;b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(f2||f,t+a+d);s.connect(b).connect(vol(t,a,d,v));s.start(t,Math.random());s.stop(t+a+d+.05)};
const T={
 reparte:t=>{for(let i=0;i<5;i++)soplo(t+i*.09,.05,.35,2600,900,1.2)},
 pasa:t=>soplo(t,.2,.35,700,3200,1.4,'bandpass',.08),
 turno:t=>{nota(t,660,.12,.16);nota(t+.12,990,.22,.16)},
 redoble:(t,d)=>{const n=Math.floor(d*22);for(let i=0;i<n;i++){const k=i/n;soplo(t+i/22,.045,.05+.32*k*k,1500,700,.8);if(i%2)nota(t+i/22,170,.05,.04+.16*k,'triangle',110)}},
 golpe:t=>{soplo(t,.05,.6,3000,1000,.7);nota(t,150,.25,.6,'sine',55);soplo(t,1.1,.22,6500,5000,.5,'highpass')},
 trombon:t=>[[311,.26],[294,.26],[277,.26],[262,.95]].forEach(([f,d],i)=>{const u=t+i*.3;nota(u,f,d,.17,'sawtooth',i===3?f*.88:0,.04);nota(u,f/2,d,.2,'triangle',i===3?f*.44:0,.04)}),
 fuego:t=>{nota(t,110,.9,.7,'sine',32);soplo(t,1.7,.5,300,1500,.6,'bandpass',.25);for(let i=0;i<22;i++)soplo(t+.3+Math.random()*1.5,.02,.3,2500+Math.random()*3000,0,3)},
 mal:t=>{for(const u of [0,.2])nota(t+u,150,.15,.35,'square',120)},
 toc:t=>{for(const u of [0,.17]){nota(t+u,340,.06,.5,'sine',190);soplo(t+u,.03,.35,1300,700,2)}},
 salva:t=>[523,659,784,1047].forEach((f,i)=>nota(t+i*.08,f,.2,.2)),
 empate:t=>{nota(t,220,.35,.3,'square',440);nota(t+.35,440,.35,.3,'square',180)},
 victoria:t=>{[[392,0,.13],[392,.15,.13],[392,.3,.13],[523,.45,.4],[466,.87,.2],[523,1.09,.8]].forEach(([f,u,d])=>{nota(t+u,f,d,.15,'sawtooth',0,.02);nota(t+u,f*1.26,d,.1,'sawtooth',0,.02);nota(t+u,f/2,d,.2,'triangle')})},
 monedas:t=>{for(let i=0;i<26;i++){const u=t+.1+i*.085+Math.random()*.05,f=2200+Math.random()*1900;nota(u,f,.14,.09,'sine');nota(u,f*1.5,.1,.05,'sine')}},
 // carcajada: golpes de voz grave con dos resonancias, cada vez más bajos
 diablo:t=>{soplo(t,1.2,.2,120,700,.7,'lowpass',.5);for(let i=0;i<7;i++){const u=t+.25+i*.23,f=(i===6?100:165-i*7),d=i===6?.7:.13,o=C.createOscillator(),g=vol(u,.02,d,.9);o.type='sawtooth';o.frequency.setValueAtTime(f*1.25,u);o.frequency.exponentialRampToValueAtTime(f*.8,u+d);
   for(const [z,q] of [[720,7],[1180,9]]){const b=C.createBiquadFilter();b.type='bandpass';b.frequency.value=z;b.Q.value=q;o.connect(b).connect(g)}soplo(u-.05,.06,.12,1500,900,1);o.start(u);o.stop(u+d+.1)}}
};
return {suena(n,ms=0,d=2){if(!si||!C||C.state!=='running'||document.visibilityState!=='visible')return;try{T[n](C.currentTime+.02+Math.max(0,ms)/1000,d)}catch{}},
 get si(){return si},set si(v){si=v;if(v)arranca();else C?.suspend()},T,_:()=>C};
})();
