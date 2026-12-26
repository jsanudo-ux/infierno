// Baraja española «Infierno»: 40 naipes y dorso dibujados en vectorial (200 x 304).
// Uso: Baraja.naipe({s:'oros',n:12}) y Baraja.dorso() devuelven un <svg>.
const Baraja=(()=>{
// g: brillo, a/b: fondo claro/oscuro, t/u: tela clara/oscura, p: número de pintas (cortes del marco)
const P={
 oros:{g:'#ffc23a',a:'#b4500c',b:'#2b0d03',t:'#d9680f',u:'#5e1f04',p:0},
 copas:{g:'#ff6a52',a:'#a80f2c',b:'#24030c',t:'#c4142f',u:'#4d0513',p:1},
 espadas:{g:'#8fdcff',a:'#1f659c',b:'#051022',t:'#2069a8',u:'#0a2545',p:2},
 bastos:{g:'#c6f25a',a:'#3f7d22',b:'#081807',t:'#458a2b',u:'#12300f',p:3}};
const L='#1a0806',f1=x=>+x.toFixed(1);
const azar=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const esp=p=>p+`<g transform="matrix(-1 0 0 1 200 0)">${p}</g>`;
const ray=(d,c,w,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const masa=(d,f,w=1.6,s=L)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`;
const gr=(id,c,o='x1="0" y1="0" x2="0" y2="1"',t='linear')=>`<${t}Gradient id="${id}" ${o}>${c.map(([k,v,a])=>`<stop offset="${k}" stop-color="${v}"${a===undefined?'':` stop-opacity="${a}"`}/>`).join('')}</${t}Gradient>`;
// lengua de fuego: base en (x,y), ancho w, alto h, inclinación k
const lengua=(x,y,w,h,k=0)=>`M${f1(x-w/2)} ${f1(y)}C${f1(x-w*.75)} ${f1(y-h*.38)} ${f1(x+k-w*.1)} ${f1(y-h*.5)} ${f1(x+k)} ${f1(y-h)}C${f1(x+k+w*.22)} ${f1(y-h*.62)} ${f1(x+w*.85)} ${f1(y-h*.42)} ${f1(x+w/2)} ${f1(y)}Z`;
// Look activo: 'infierno' (el de siempre) o 'clasica' (papel crema, marco fino, sin llamas)
let look='infierno';const cl=()=>look==='clasica';
const TC={oros:['#b67a00','#f7dfa0'],copas:['#b5122b','#f6c9c4'],espadas:['#1a568c','#c4dff0'],bastos:['#38701f','#d2e6b8']};
const corona=(cx,cy,r,n,h,c,o=1)=>{if(cl())return '';let d='';for(let i=0;i<n;i++)d+=`<path transform="rotate(${f1(i*360/n)} ${cx} ${cy})" d="${lengua(cx,cy-r,h*.62,i%2?h:h*.68,h*.22)}"/>`;return `<g fill="${c}" opacity="${o}">${d}</g>`};

/* ---------- símbolos de los palos ---------- */
const moneda=(()=>{let r='',d='';for(let i=0;i<24;i++)r+=`<path transform="rotate(${i*15} 50 50)" d="${i%2?'M46 13L50 5 54 13Z':'M45 14C43 8 52 7 50 0 56 6 56 10 55 14Z'}"/>`;
 for(let i=0;i<36;i++)d+=`<circle transform="rotate(${i*10} 50 50)" cx="50" cy="16.5" r="1.35"/>`;
 return `<g fill="url(#oro)" stroke="${L}" stroke-width=".8">${r}</g><circle cx="50" cy="50" r="38" fill="url(#oro)" stroke="${L}" stroke-width="1.6"/><g fill="#6b2c04">${d}</g>
 <circle cx="50" cy="50" r="30" fill="url(#cobre)" stroke="${L}" stroke-width="1.4"/><circle cx="50" cy="50" r="28" fill="none" stroke="#ffe9a0" stroke-width=".7"/>
 <g transform="matrix(1 0 0 1 0 2)">${[1,-1].map(m=>`<g transform="translate(50 0) scale(${m} 1)"><path d="M6 36C13 35 20 30 18 22 27 31 22 42 13 45Z" fill="url(#oro)" stroke="${L}" stroke-width="1"/><path d="M3 47L15 42 13 50 6 51Z" fill="${L}"/><circle cx="9" cy="48" r="1.7" fill="#fff3a8"/><path d="M4 61C8 60 12 59 14 55" fill="none" stroke="${L}" stroke-width="1.8" stroke-linecap="round"/><path d="M14 52C17 56 15 62 11 65" fill="none" stroke="#7a3305" stroke-width="1"/></g>`).join('').replace(/^/,`<path d="M34 40C40 33 60 33 66 40 69 56 60 68 50 76 40 68 31 56 34 40Z" fill="url(#oro)" stroke="${L}" stroke-width="1.3"/>`)}<path d="M50 43L46.500 56 50 58.500 53.500 56Z" fill="#a8590c"/><path d="M44 61L50 63 56 61 50 66Z" fill="${L}"/><path d="M46 69L50 81 54 69Z" fill="#7a3305"/></g>`})();
const copa=`<g><path d="${lengua(50,30,34,30,4)}" fill="#ff5a1f"/><path d="${lengua(36,30,18,20,-5)}" fill="#ff8a2a"/><path d="${lengua(64,30,18,22,5)}" fill="#ff8a2a"/><path d="${lengua(50,30,18,19,2)}" fill="#ffe27a"/></g>
 ${[1,-1].map(m=>`<g transform="translate(50 0) scale(${m} 1)"><path d="M30 38C48 32 50 52 38 57 32 60 27 57 26 62" fill="none" stroke="${L}" stroke-width="6.500" stroke-linecap="round"/><path d="M30 38C48 32 50 52 38 57 32 60 27 57 26 62" fill="none" stroke="url(#oro)" stroke-width="3.600" stroke-linecap="round"/></g>`).join('')}
 <path d="M17 32H83C83 58 70 71 55 74L54 82C68 84 76 89 78 98H22C24 89 32 84 46 82L45 74C30 71 17 58 17 32Z" fill="url(#oroH)" stroke="${L}" stroke-width="1.8" stroke-linejoin="round"/>
 <path d="M20 42H80C79 49 76 55 72 60 58 54 42 54 28 60 24 55 21 49 20 42Z" fill="url(#esmalte)" stroke="${L}" stroke-width="1"/>
 <g fill="none" stroke="#7a3305" stroke-width="1.1"><path d="M36 58C38 66 42 70 47 73M50 56V74M64 58C62 66 58 70 53 73M32 90C44 86 56 86 68 90"/></g>
 <rect x="13" y="28" width="74" height="8" rx="4" fill="url(#oro)" stroke="${L}" stroke-width="1.5"/><ellipse cx="50" cy="78" rx="9" ry="4" fill="url(#oro)" stroke="${L}" stroke-width="1.2"/>
 ${[30,50,70].map((x,i)=>`<path d="M${x} ${i%2?43:44}l5 5-5 5-5-5z" fill="${i%2?'#8fe3ff':'#ffd23f'}" stroke="${L}" stroke-width=".9"/><path d="M${x-2} ${i%2?47:48}l2-2" stroke="#fff" stroke-width="1"/>`).join('')}<path d="M25 38C26 50 30 58 36 63" fill="none" stroke="#fff6cf" stroke-width="1.800" stroke-linecap="round" opacity=".8"/>`;
const espada=(()=>{const l=[],r=[];for(let i=0;i<=26;i++){const y=12+i*2.8,o=Math.sin(i*.86)*1.9,w=i<3?2.2+i*1.300:6.300;l.push(f1(30-w+o)+' '+f1(y));r.push(f1(30+w+o)+' '+f1(y))}
 const c=l.map((p,i)=>{const y=p.split(' ')[1];return f1(30+Math.sin(i*.86)*1.9*.6)+' '+y});
 return `<path d="M30 1L${l.join('L')}L${[...r].reverse().join('L')}Z" fill="#dff4ff" stroke="${L}" stroke-width="1.7" stroke-linejoin="round"/><path d="M30 2L${c.join('L')}L${[...r].reverse().join('L')}Z" fill="url(#acero)"/><path d="M${c.slice(4,24).join('L')}" fill="none" stroke="#2a7fc0" stroke-width="1.100"/>
 <path d="M30 80C24 76 14 78 9 84 6 87 2 85 3 80 -2 87 3 95 11 92 18 89 24 91 30 94 36 91 42 89 49 92 57 95 62 87 57 80 58 85 54 87 51 84 46 78 36 76 30 80Z" fill="url(#oro)" stroke="${L}" stroke-width="1.4" stroke-linejoin="round"/>
 <path d="M26.500 92H33.500L33 110H27Z" fill="#7a1522" stroke="${L}" stroke-width="1.200"/><path d="M27 97l6-3M27 102l6-3M27 107l6-3" stroke="#ffd866" stroke-width="1.300"/><circle cx="30" cy="113" r="5.200" fill="url(#oro)" stroke="${L}" stroke-width="1.300"/><circle cx="30" cy="113" r="2.200" fill="#ff4a36"/><path d="M30 81l4 5-4 5-4-5z" fill="#4fc3ff" stroke="${L}"/>`})();
const basto=`<path d="${lengua(30,24,34,24,3)}" fill="#8fdc2e"/><path d="${lengua(19,26,14,19,-5)}" fill="#c6f25a"/><path d="${lengua(41,26,14,18,5)}" fill="#c6f25a"/><path d="${lengua(30,24,15,17,1)}" fill="#faffc0"/>
 <path d="M16 22C22 14 40 14 45 23 50 32 47 38 48 46 49 56 42 62 41 74 40 88 38 104 36 117 32 120 27 120 24 117 22 102 21 90 19 76 17 64 10 58 12 46 13 38 11 30 16 22Z" fill="url(#madera)" stroke="${L}" stroke-width="1.8" stroke-linejoin="round"/>
 <path d="M12 44L2 38 8 36 1 28 14 34M47 52L58 47 53 45 59 37 47 43" fill="#8a4a1c" stroke="${L}" stroke-width="1.300" stroke-linejoin="round"/>
 <g fill="none" stroke="#3a1606" stroke-width="1.300" stroke-linecap="round"><path d="M20 26C17 36 20 44 18 54M40 26C44 36 40 46 42 56M25 74C27 88 26 100 28 112M35 72C35 84 34 96 33 106"/><ellipse cx="23" cy="56" rx="3" ry="5"/></g>
 <path d="M30 24L27 34 33 40 28 50 32 58 29 66M33 40L38 44M28 50L23 47" fill="none" stroke="#6cb81f" stroke-width="3" stroke-linejoin="round" opacity=".7"/><path d="M30 24L27 34 33 40 28 50 32 58 29 66M33 40L38 44M28 50L23 47" fill="none" stroke="#f2ff9c" stroke-width="1.200" stroke-linejoin="round"/>
 ${[[13,30,34],[17,68,26]].map(([x,y,w])=>`<path d="M${x-2} ${y+3}l-6 0 6-3zM${x+w+2} ${y+3}l6 0-6-3z" fill="#e8eef2" stroke="${L}"/><rect x="${x-2}" y="${y-2}" width="${w+4}" height="7" rx="2" fill="url(#oro)" stroke="${L}" stroke-width="1.200"/>${[.2,.5,.8].map(k=>`<circle cx="${x+w*k}" cy="${y+1.5}" r="1.500" fill="${L}"/>`).join('')}`).join('')}
 <path d="M23 92H37M23 98H37M24 104H36" stroke="${L}" stroke-width="3.800"/><path d="M23 92H37M23 98H37M24 104H36" stroke="#e0a030" stroke-width="2"/>`;
/* ---------- símbolos tradicionales (look clásico) ---------- */
const G2='#14100c',tr=(d,f,w=1.500)=>`<path d="${d}" fill="${f}" stroke="${G2}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`,ln=(d,c=G2,w=1.200)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const kOro=(()=>{let ra='',ho='',pu='';
 for(let i=0;i<16;i++)ra+=`<path transform="rotate(${i*22.5} 50 50)" d="${i%2?'M46.300 33C45 28 52 26 49.500 20.500 55 25 54.500 29 53.700 33Z':'M45.500 33L50 18 54.500 33Z'}"/>`;
 for(let i=0;i<24;i++)ho+=`<path transform="rotate(${i*15} 50 50)" d="M44.500 10.500Q50 2.500 55.500 10.500Z"/>`;
 for(let i=0;i<24;i++)pu+=`<circle transform="rotate(${i*15+7.5} 50 50)" cx="50" cy="12.500" r="1.200"/>`;
 return `<g fill="#f6b91c" stroke="${G2}" stroke-width="1.200">${ho}</g><circle cx="50" cy="50" r="41.500" fill="#f6b91c" stroke="${G2}" stroke-width="1.600"/><g fill="${G2}">${pu}</g><circle cx="50" cy="50" r="34.500" fill="#c8242b" stroke="${G2}" stroke-width="1.500"/><g fill="#ffd64a" stroke="${G2}" stroke-width="1.100" stroke-linejoin="round">${ra}</g><circle cx="50" cy="50" r="17.500" fill="#ffd64a" stroke="${G2}" stroke-width="1.500"/><path d="M38 60A16 16 0 0 0 64 58 14 14 0 0 1 38 60Z" fill="#e79a12" opacity=".7"/>`
  +ln('M41 45Q44.500 41.500 48 45M52 45Q55.500 41.500 59 45',G2,1.500)+`<circle cx="44.500" cy="47.300" r="1.700" fill="${G2}"/><circle cx="55.500" cy="47.300" r="1.700" fill="${G2}"/>`+ln('M50 46.500V52.500L47.800 53.300',G2,1.200)+ln('M43.500 56.500Q50 62 56.500 56.500',G2,1.600)+`<circle cx="40.500" cy="53" r="2.300" fill="#ee7a3a" opacity=".75"/><circle cx="59.500" cy="53" r="2.300" fill="#ee7a3a" opacity=".75"/>`})();
const kCopa=tr('M20 14H80C81 40 71 56 57 60L55 70C68 72 77 80 79 92H21C23 80 32 72 45 70L43 60C29 56 19 40 20 14Z','#f6b91c',1.800)
 +`<path d="M66 18H77C77 38 69 53 58 57 65 46 67 34 66 18ZM58 72C69 75 75 82 76 90H63C64 82 62 76 58 72Z" fill="#d98e10"/>`
 +tr('M22.500 28H77.500C76.500 36 74 42 70.500 47 57 51 43 51 29.500 47 26 42 23.500 36 22.500 28Z','#c8242b',1.400)+[34,50,66].map((x,i)=>tr(`M${x} ${i===1?33:32}l5 6-5 6-5-6z`,i===1?'#2a6db0':'#ffd64a',1.100)).join('')
 +`<ellipse cx="50" cy="14" rx="30" ry="6.500" fill="#ffd64a" stroke="${G2}" stroke-width="1.700"/><ellipse cx="50" cy="14.500" rx="24" ry="4" fill="#7a1218" stroke="${G2}" stroke-width="1.200"/>`
 +ln('M26 22C27 26 26.500 24 27 26M35 52.5C37.500 54.500 40 55.700 43 56.500','#fff3bf',2)+tr('M39 62.500Q50 58.500 61 62.500 63 66 61 69.500 50 73 39 69.500 37 66 39 62.500Z','#2a6db0',1.400)
 +tr('M17 90H83V96H17Z','#f6b91c',1.700)+ln('M31 82Q50 76 69 82','#a8680a',1.400);
const kEspada=tr('M30 1L37 13V80H23V13Z','#dcecf7',1.700)+`<path d="M30 3L36 13.500V79H30Z" fill="#6fa6cf"/>`+ln('M30 14V74','#235a8a',1.200)+ln('M25.500 16V72','#fff',1.300)
 +tr('M3 80C1 75 8 73 10 77 20 79 40 79 50 77 52 73 59 75 57 80 60 84 52 88 49 84 40 87 20 87 11 84 8 88 0 84 3 80Z','#f6b91c',1.500)+tr('M25 78.500H35L33 87H27Z','#ffd64a',1.200)
 +tr('M26.500 87H33.500L34.500 108H25.500Z','#c8242b',1.400)+ln('M26.200 92L34 90M26 97.500L34.200 95.500M25.800 103L34.400 101','#ffd64a',1.500)+`<circle cx="30" cy="113" r="5.500" fill="#f6b91c" stroke="${G2}" stroke-width="1.500"/><circle cx="28.300" cy="111.300" r="1.500" fill="#fff3bf"/>`;
const hoja=(x,y,g,k=1)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${k})">`+tr('M0 0C-7 -4 -8 -12 0 -20 8 -12 7 -4 0 0Z','#5fae3c',1.200)+ln('M0 -1V-15M0 -6L-3.500 -9M0 -6L3.500 -9M0 -10L-2.800 -12.500M0 -10L2.800 -12.500','#1f5a1a',.9)+`</g>`;
const kBasto=hoja(13,44,-62,.75)+hoja(46,30,58,.8)+hoja(39,66,62,.7)
 +tr('M17 12C21 3 39 2 44 11 48 18 44 24 45 31 47 40 41 46 41 56 41 70 39 84 37 104 37 114 36 118 30 118 24 118 23 114 23 104 21 84 20 72 18 60 16 50 12 44 15 34 17 26 13 20 17 12Z','#3f8a2e',1.800)
 +`<path d="M37 8C45 14 40 22 41.500 31 43 40 37.500 46 37.500 56 37.500 72 35.500 88 34 115 36 115 36.500 110 37 104 39 84 41 70 41 56 41 46 47 40 45 31 44 24 48 18 44 11 42 8.500 40 7.500 37 8Z" fill="#276420"/>`
 +tr('M16 30L6 24 3 29 13 38Z','#3f8a2e',1.400)+`<ellipse cx="4.500" cy="26.500" rx="2.600" ry="3.300" transform="rotate(-32 4.500 26.500)" fill="#e8b67a" stroke="${G2}" stroke-width="1.100"/>`+tr('M43 47L53 41 56 46 42 56Z','#3f8a2e',1.400)+`<ellipse cx="54.500" cy="43.500" rx="2.600" ry="3.300" transform="rotate(32 54.500 43.500)" fill="#e8b67a" stroke="${G2}" stroke-width="1.100"/>`
 +`<ellipse cx="30" cy="9" rx="11" ry="4.600" fill="#e8b67a" stroke="${G2}" stroke-width="1.400"/><ellipse cx="30" cy="9" rx="5.500" ry="2.200" fill="none" stroke="#a8652c" stroke-width="1"/>`
 +ln('M22 22C20 30 24 38 22 48M28 60C27 72 29 82 28 96M24 66C24 76 25 84 25.500 92','#8fcf66',1.700)+`<ellipse cx="29" cy="32" rx="3" ry="4.500" fill="#276420" stroke="${G2}" stroke-width="1.100"/><ellipse cx="31" cy="76" rx="2.300" ry="3.600" fill="#276420" stroke="${G2}" stroke-width="1"/>`
 +tr('M23.300 101H37L36.700 107H23.300Z','#c8242b',1.200);
const largo=s=>s==='espadas'||s==='bastos';
// símbolo centrado en (x,y); h = alto
const sim=(s,x,y,h,rot=0)=>{const w=largo(s)?h/2:h;return `<use href="#${cl()?'k':'b'}-${s}" x="${f1(x-w/2)}" y="${f1(y-h/2)}" width="${f1(w)}" height="${f1(h)}"${rot?` transform="rotate(${rot} ${x} ${y})"`:''}/>`};

const defs=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
${gr('oro',[[0,'#fff3b8'],[.3,'#f7c948'],[.55,'#c47a12'],[.75,'#ffe08a'],[1,'#8a4a06']],'x1="0" y1="0" x2=".5" y2="1"')}
${gr('oroH',[[0,'#8a4a06'],[.22,'#ffe99a'],[.45,'#e6a322'],[.75,'#b3690c'],[1,'#5e2c04']],'x1="0" y1="0" x2="1" y2="0"')}
${gr('cobre',[[0,'#e58a1f'],[.7,'#a34a08'],[1,'#5e2204']],'cx=".4" cy=".3" r=".8"','radial')}
${gr('esmalte',[[0,'#ff4a5a'],[1,'#7a0418']])}${gr('acero',[[0,'#b9e2f7'],[.5,'#5f9cc4'],[1,'#2b5578']])}
${gr('hierro',[[0,'#8d96a3'],[.45,'#49505c'],[1,'#171a21']],'x1="0" y1="0" x2=".6" y2="1"')}${gr('madera',[[0,'#5a2a0c'],[.35,'#b0682c'],[.65,'#7d411a'],[1,'#33140a']],'x1="0" y1="0" x2="1" y2="0"')}
${gr('piel',[[0,'#f3dcb8'],[.55,'#cf9d74'],[1,'#7a4030']],'cx=".42" cy=".3" r=".85"','radial')}${gr('cuerno',[[0,'#1c100d'],[.5,'#6b4a34'],[1,'#e6cfa2']],'x1=".2" y1="0" x2="1" y2="1"')}
${gr('cara',[[0,'#ffd9b0'],[.6,'#f0a878'],[1,'#c9713f']],'cx=".45" cy=".35" r=".75"','radial')}
${gr('vin',[[.55,'#000',0],[1,'#000',.62]],'cx=".5" cy=".5" r=".75"','radial')}
${Object.entries(P).map(([s,c])=>gr('f-'+s,[[0,c.g],[.28,c.a],[1,c.b]],'cx=".5" cy=".42" r=".8"','radial')+gr('t-'+s,[[0,c.t],[1,c.u]])+gr('l-'+s,[[0,'#fffbd6'],[.35,c.g],[1,c.t]],'x1="0" y1="1" x2="0" y2="0"')).join('')}
</defs><symbol id="k-oros" viewBox="0 0 100 100">${kOro}</symbol><symbol id="k-copas" viewBox="0 0 100 100">${kCopa}</symbol><symbol id="k-espadas" viewBox="-2 0 64 120">${kEspada}</symbol><symbol id="k-bastos" viewBox="0 0 60 120">${kBasto}</symbol><symbol id="b-oros" viewBox="0 0 100 100">${moneda}</symbol><symbol id="b-copas" viewBox="0 0 100 100">${copa}</symbol><symbol id="b-espadas" viewBox="-2 0 64 120">${espada}</symbol><symbol id="b-bastos" viewBox="0 0 60 120">${basto}</symbol></svg>`;

/* ---------- fondo y marco ---------- */
function fondo(s,n){if(cl()){const q=azar(n*31+s.length*7+3);let m='';for(let i=0;i<70;i++)m+=`<circle cx="${f1(q()*200)}" cy="${f1(q()*304)}" r="${f1(.3+q()*.5)}"/>`;return `<rect width="200" height="304" rx="11" fill="#fdf5e0"/><g fill="#c9b184" opacity=".35">${m}</g>`}
 const c=P[s],r=azar(n*97+s.length*31+c.p*7+5);let ra='',as='',ll='',l2='';
 for(let i=0;i<40;i++){const a=i*Math.PI/20,b=a+.075;ra+=`M100 130L${f1(100+260*Math.cos(a))} ${f1(130+260*Math.sin(a))}L${f1(100+260*Math.cos(b))} ${f1(130+260*Math.sin(b))}Z`}
 for(let i=0;i<34;i++){const x=16+r()*168,y=30+r()*235,q=.6+r()*1.700;as+=`M${f1(x)} ${f1(y-q*1.600)}l${f1(q)} ${f1(q*1.600)}-${f1(q)} ${f1(q*1.600)}-${f1(q)}-${f1(q*1.600)}z`}
 for(let i=0;i<11;i++){ll+=lengua(10+i*18,297,25,34+r()*34,(r()-.5)*14);l2+=lengua(18+i*17,297,17,16+r()*20,(r()-.5)*8)}
 return `<rect width="200" height="304" rx="11" fill="url(#f-${s})"/><path d="${ra}" fill="${c.g}" opacity=".13"/><path d="${ll}" fill="${c.t}" opacity=".6"/><path d="${l2}" fill="${c.g}" opacity=".5"/><rect width="200" height="304" rx="11" fill="url(#vin)"/><path d="${as}" fill="${c.g}" opacity=".85"/>`}
function marco(s,n){if(cl()){const k=P[s].p,g=12,pos=[...Array(k)].map((_,i)=>100+(i-(k-1)/2)*30),q=TC[s][0];let top='M11 11';pos.forEach(x=>top+=`H${x-g/2}M${x+g/2} 11`);top+='H189';
  const t=`<text x="${n>9?31:27}" y="44" text-anchor="middle" font-family="Almendra,Georgia,serif" font-weight="700" font-size="${n>9?30:34}" fill="${q}" stroke="#fdf5e0" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${n}</text>`;
  return `<path d="${top+top.replace(/ 11/g,' 293')}M11 11V293M189 11V293" fill="none" stroke="${q}" stroke-width="2.200" stroke-linecap="square"/>`+[0,180].map(a=>`<g transform="rotate(${a} 100 152)">${t}</g>`).join('')}
 const k=P[s].p,g=13,pos=[...Array(k)].map((_,i)=>100+(i-(k-1)/2)*34);let top='M19 8',bot='';
 pos.forEach(x=>top+=`H${x-g/2}M${x+g/2} 8`);top+='H181';bot=top.replace(/ 8/g,' 296');
 const d=top+bot+'M8 19V285M192 19V285M8 19A11 11 0 0 0 19 8M181 8A11 11 0 0 0 192 19M8 285A11 11 0 0 1 19 296M181 296A11 11 0 0 1 192 285';
 const fil='M187 48C178 44 176 34 183 31 188 30 190 36 186 38M152 13C156 22 166 24 169 17 170 12 164 10 162 14M187 13C176 15 168 22 168 32 176 32 185 24 187 13';
 const rom=pos.flatMap(x=>[8,296].map(y=>`M${x} ${y-3.500}l3 3.500-3 3.500-3-3.500z`)).join('');
 const t=`<text x="${n>9?29:25}" y="42" text-anchor="middle" font-family="Almendra,Georgia,serif" font-weight="700" font-size="${n>9?30:36}" fill="url(#oro)" stroke="${L}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${n}</text>`;
 return ray(d,L,5)+ray(d,'url(#oroM)',2.600).replace('url(#oroM)','#f2c24a')+ray('M13 23V281M187 23V281','#f2c24a',.8,.8)+`<path d="${rom}" fill="#ffe9a0"/>`+[0,180].map(a=>`<g transform="rotate(${a} 100 152)">${ray(fil,L,3.600)}${ray(fil,'#f7d064',1.500)}${t}</g>`).join('')}

/* ---------- figuras ---------- */
const placa=(d,w=1.6)=>masa(d,'url(#hierro)',w)+ray(d,'#f2c24a',.9,.95);
const puno=(x,y,e=1)=>`<g transform="translate(${x} ${y}) scale(${e} 1)"><path d="M-12 -9C-6 -14 8 -13 12 -8L13 7C8 13 -7 13 -12 8Z" fill="url(#hierro)" stroke="${L}" stroke-width="1.600"/><path d="M-10 -4H11M-11 1H12M-10 6H11" stroke="${L}" stroke-width="1.300"/><path d="M-9 -8l3-5 3 4 3-5 3 5 3-4 3 5" fill="#f2c24a" stroke="${L}" stroke-width=".9"/></g>`;
const arma=(s,x)=>s==='espadas'?sim(s,x-3,160,178)+puno(x-3,235):s==='bastos'?sim(s,x-3,172,150)+puno(x-3,232):puno(x,238)+corona(x,196,25,14,17,P[s].g,.55)+sim(s,x,197,68);
const ojos=(c,y,a=10,k=1)=>[1,-1].map(m=>`<g transform="translate(100 ${y}) scale(${m*k} ${k})"><path d="M${a-7} 2L${a+8} -5 ${a+6} 4 ${a-3} 5Z" fill="${L}"/><path d="M${a-4} 2.500L${a+5} -2 ${a+3} 3Z" fill="${c}"/><circle cx="${a+1}" cy="1.300" r="1.100" fill="#fff"/></g>`).join('');
function rey(s){const c=P[s];let pel='';for(let i=0;i<9;i++)pel+=ray(`M${84+i*4} 128C${80+i*5} 148 ${88+i*3} 164 ${92+i*2} ${178+(4-Math.abs(4-i))*7}`,i%2?c.u:'#fffbe0',1,.7);
 return masa('M34 296V120L30 92 46 104 52 58 68 88 100 24 132 88 148 58 154 104 170 92 166 120V296Z','url(#hierro)')+ray('M41 296V122L52 80 68 104 100 42 132 104 148 80 159 122V296','#f2c24a',1.300)
 +corona(100,92,34,18,36,c.g,.5)+corona(100,92,30,18,24,'#fff3b0',.45)
 +masa('M100 140C52 142 22 176 16 296H184C178 176 148 142 100 140Z',`url(#t-${s})`)+esp(ray('M62 168C44 200 36 246 34 294M54 200C48 230 48 262 50 294',L,1.500,.6)+ray('M24 246C22 262 20 280 19 294','#f2c24a',2))
 +placa('M66 156H134L140 226 100 262 60 226Z')+esp(ray('M72 166C84 184 90 204 92 246M64 214L96 238',L,1.200,.7))
 +esp(placa('M20 206C14 172 42 146 82 152 80 182 56 204 20 206Z')+placa('M24 190C24 168 44 154 74 156 68 178 50 190 24 190Z')+masa('M26 172L8 146 38 160ZM42 158L34 130 56 154Z','url(#cuerno)',1.300)+`<circle cx="50" cy="174" r="4.500" fill="${c.g}" stroke="${L}"/>`)
 +esp(masa('M82 100C52 104 24 84 30 36 38 62 58 72 86 74Z','url(#cuerno)')+ray('M70 99L74 76M58 95L64 72M47 87L54 65M39 76L45 57M34 63L38 49',L,1.300,.75))
 +masa('M72 82C68 108 78 128 100 140 122 128 132 108 128 82Z','url(#piel)')+esp(ray('M78 104C80 114 84 120 90 124',"#5a2418",1.600,.8))
 +masa('M71 104C64 146 78 176 100 218 122 176 136 146 129 104C124 122 114 120 100 120 86 120 76 122 71 104Z',`url(#l-${s})`)+pel+masa('M100 116C90 112 82 118 74 130 86 132 96 128 100 122 104 128 114 132 126 130 118 118 110 112 100 116Z',c.g,1.200)+`<path d="M92 128Q100 133 108 128L104 132H96Z" fill="${L}"/>`
 +masa('M100 90L94 110 100 114 106 110Z','#b97a56',1)+masa('M73 90L98 101 100 96 102 101 127 90 122 86 100 91 78 86Z',c.u,1)+ojos(c.g,103,11)
 +masa('M70 88L62 46 81 62 88 34 100 14 112 34 119 62 138 46 130 88C112 80 88 80 70 88Z','url(#oro)')+masa('M70 88C88 80 112 80 130 88L129 78C112 70 88 70 71 78Z','url(#oroH)',1.200)
 +[[62,45],[138,45],[100,13]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="${c.g}" stroke="${L}" stroke-width="1.200"/>`).join('')+masa('M100 40l8 13-8 13-8-13z',c.t,1.300)+ray('M97 52l3-6','#fff',1.500)+[82,100,118].map(x=>`<circle cx="${x}" cy="${x===100?77:79}" r="2.600" fill="#fff6d8" stroke="${L}"/>`).join('')
 +masa('M160 200C174 206 176 222 170 238L156 234C156 222 152 212 146 206Z','url(#hierro)')+arma(s,162)+puno(38,240,-1)
}
const FIGURAS={},coronita=()=>'';let traje='';
function sota(s){const c=P[s];const ala='M74 160C50 120 34 82 14 60 18 92 12 116 13 146 22 138 28 142 30 158 38 150 46 156 48 174 58 166 66 170 74 182Z';
 return esp(masa(ala,`url(#t-${s})`)+ray('M74 164C52 126 34 88 15 64M74 168C46 144 28 142 14 146M74 172C54 158 40 156 30 158',L,2)+ray('M74 164C52 126 34 88 15 64',c.g,.9))+corona(100,94,30,16,26,c.g,.45)
 +masa('M66 82C52 112 60 142 50 166 72 172 128 172 150 166 140 142 148 112 134 82Z','#2a0d14')+esp(ray('M64 104C60 128 66 146 58 162M72 110C68 132 74 148 68 164',c.t,1.500))
 +masa('M100 150C66 152 52 172 46 296H154C148 172 134 152 100 150Z',`url(#t-${s})`)
 +masa('M82 156L100 296 118 156Z',c.u)+[182,202,222,242,262].map(y=>`<path d="M${100-(296-y)*.115} ${y}l${f1((296-y)*.23)} 9M${100+(296-y)*.115} ${y}l${-f1((296-y)*.23)} 9" stroke="#f2c24a" stroke-width="1.600"/>`).join('')
 +esp(masa('M62 158C34 158 24 184 34 212 48 220 62 212 68 200Z',`url(#t-${s})`)+[0,1,2,3].map(i=>ray(`M${62-i*6} ${162+i}C${46-i*3} ${172+i*4} ${42-i*2} ${194+i*3} ${50-i*3} ${211-i}`,i%2?c.g:L,i%2?2.200:1.300)).join('')+placa('M34 210C32 226 40 240 52 246L64 236C56 228 56 216 60 208Z'))
 +masa('M92 128H108L112 156H88Z','#b97a56')
 +[0,1,2,3,4,5,6].map(i=>masa(`M${70+i*8.600} ${148+Math.sin(i*Math.PI/6)*9}c-7 4-7 14 1 16 8 2 12-4 9-13z`,'#fff3da',1.200)).join('')
 +masa('M74 78C70 108 80 126 100 138 120 126 130 108 126 78Z','url(#piel)')+ray('M100 98C98 106 96 110 98 112L103 112','#7a4030',1.500)+esp(ray('M80 94Q88 87 96 93',L,2.400))+ojos(c.g,100,11,.95)
 +masa('M90 120C96 117 104 117 112 117 108 126 96 127 90 120Z','#a3182a',1)+ray('M90 120C98 122 106 121 114 115',L,1.200)+`<path d="M108 119l2 4 1.500-5z" fill="#fff"/>`
 +esp(masa('M72 70C60 62 54 46 60 30 64 44 74 52 86 56Z','url(#cuerno)')+ray('M66 62L72 52M61 52L67 45',L,1.100))
 +masa('M64 86C52 58 78 42 108 46 142 48 150 68 136 88 116 72 86 72 64 86Z',`url(#t-${s})`)+masa('M64 86C86 72 116 72 136 88L138 80C116 62 84 62 62 78Z','url(#oro)',1.200)
 +masa('M124 66C130 38 152 18 182 22 172 30 178 34 166 38 172 44 158 46 160 54 148 54 138 62 130 74Z',`url(#l-${s})`)+ray('M128 68C138 46 154 32 176 25M142 48l12 2M150 39l14 1',L,1.100)+`<circle cx="128" cy="70" r="5.500" fill="${c.g}" stroke="${L}" stroke-width="1.400"/>`
 +arma(s,162)+puno(52,242,-1)
}
function caballo(s){const c=P[s];let cr='',ci='';const m=[[100,128,24,42,-2],[112,134,26,54,10],[126,146,28,60,18],[140,162,28,62,24],[154,184,30,62,26],[166,210,30,60,24],[176,240,30,56,16]];
 m.forEach(([x,y,w,h,k])=>{cr+=lengua(x,y+10,w,h,k);ci+=lengua(x,y+12,w*.55,h*.62,k*.6)});
 return `<g transform="translate(18 -4)">`+corona(100,88,32,16,30,c.g,.45)+masa('M100 128C52 132 30 176 26 300H176C174 176 148 132 100 128Z',`url(#t-${s})`)+ray('M50 170C40 210 38 250 38 296M146 164C156 200 160 240 162 296',L,1.500,.6)
 +placa('M68 144H132L136 226H64Z')+esp(placa('M24 194C20 162 46 138 82 144 80 172 58 192 24 194Z')+placa('M30 178C32 160 48 148 74 149 68 168 52 178 30 178Z')+masa('M30 164L14 138 44 151Z','url(#cuerno)',1.200))
 +masa(lengua(100,52,30,46,12),`url(#l-${s})`)+masa(lengua(100,52,13,28,6),'#fff6c0',0)
 +esp(masa('M78 82C56 82 36 70 34 34 44 54 60 60 82 58Z','url(#cuerno)')+ray('M66 81L70 61M54 76L59 57M44 66L49 52',L,1.200,.75))
 +masa('M72 62C76 44 88 38 100 36 112 38 124 44 128 62L130 104 114 134 100 142 86 134 70 104Z','url(#hierro)')+ray('M72 62C76 44 88 38 100 36 112 38 124 44 128 62L130 104 114 134 100 142 86 134 70 104Z','#f2c24a',1)
 +masa('M100 36L106 60 104 142H96L94 60Z','url(#oro)',1.200)+masa('M70 78L95 86 95 96 73 90ZM130 78L105 86 105 96 127 90Z',L,0)+ray('M75 84L92 91M125 84L108 91',c.g,3.200)+ray('M78 86L90 91M122 86L110 91','#fff',1.200)+esp([104,112,120].map(y=>`<path d="M${77+(y-104)*.5} ${y}l12 4" stroke="${L}" stroke-width="2.600"/>`).join(''))
 +`</g>`+(largo(s)?sim(s,166,88,s==='bastos'?112:138,s==='bastos'?6:8):corona(168,96,24,14,16,c.g,.6)+sim(s,168,98,60))+masa('M150 160C166 160 180 168 182 182L168 192C162 182 154 178 146 178Z','url(#hierro)')+puno(largo(s)?160:170,largo(s)?142:140)
 +masa(cr,`url(#l-${s})`,1.400)+masa(ci,'#fffbd0',0)
 +masa('M96 100L85 138C70 146 56 162 42 184 32 198 17 206 17 220 18 232 30 238 42 233 50 236 58 230 62 225 72 226 82 222 90 212 96 236 82 262 54 298H194C192 236 168 176 124 146L111 136 112 104 102 126Z','#1b1216')
 +ray('M118 152C146 176 166 214 172 262M108 160C130 188 142 226 142 276M98 196C112 226 110 258 98 290',c.t,2,.75)
 +placa('M86 138C70 146 57 163 44 184L34 198 50 208 66 190 88 178 98 150Z')+masa('M70 158L34 128 60 172Z','url(#oro)',1.300)+ray('M42 142L52 145M50 150L60 152',L,1.100)
 +masa('M74 170L90 160 88 172 78 176Z',L,0)+`<path d="M77 171L88 164 86 171 79 174Z" fill="${c.g}"/><circle cx="83" cy="169" r="1.500" fill="#fff"/>`
 +ray('M50 208C54 216 56 222 62 226M66 190C84 194 96 190 108 178M90 212C94 198 98 188 108 178L112 140','#f2c24a',3)+`<circle cx="66" cy="191" r="4" fill="url(#oro)" stroke="${L}"/><circle cx="90" cy="211" r="4.500" fill="${c.g}" stroke="${L}"/>`
 +masa('M22 214C22 208 30 206 32 212 30 217 25 218 22 214Z',c.g,1)+ray('M20 226C30 228 42 226 52 220',L,2)+`<path d="M30 227l2 5 3-5zM38 226l2 5 3-6z" fill="#fff3da"/>`
 +masa('M20 212C10 206 14 194 6 184 20 190 26 198 27 207Z',c.g,.8)
 +placa('M96 236C116 226 148 228 176 248L186 298H70C84 278 94 258 96 236Z')+sim(s,132,268,largo(s)?56:44)
}
/* ---------- naipes numéricos ---------- */
const R={2:[[100,96],[100,208]],3:[[62,84],[100,152],[138,220]],4:[[58,96],[142,96],[58,208],[142,208]],5:[[56,92],[144,92],[100,152],[56,212],[144,212]],6:[[60,84],[140,84],[60,152],[140,152],[60,220],[140,220]],7:[[66,86],[134,86],[44,152],[100,152],[156,152],[66,218],[134,218]]},RH={2:98,3:76,4:80,5:72,6:64,7:56};
const V={2:[[58,152],[142,152]],3:[[100,96],[56,206],[144,206]],4:[[62,98],[138,98],[62,208],[138,208]],5:[[50,98],[150,98],[100,152],[50,208],[150,208]],6:[[48,98],[100,98],[152,98],[48,208],[100,208],[152,208]],7:[[68,74],[132,74],[44,152],[100,152],[156,152],[68,230],[132,230]]},VH={2:158,3:118,4:104,5:104,6:104,7:80};
function numeros(s,n){const c=P[s];
 if(n===1){const v=largo(s);if(cl())return `<circle cx="100" cy="150" r="76" fill="${TC[s][1]}"/><circle cx="100" cy="150" r="82" fill="none" stroke="${TC[s][0]}" stroke-width="1.600"/><circle cx="100" cy="150" r="86" fill="none" stroke="${TC[s][0]}" stroke-width="2.400" stroke-dasharray="1 6" stroke-linecap="round"/>`+sim(s,100,150,v?224:138);return corona(100,142,v?52:62,28,42,c.t,.95)+corona(100,142,v?48:58,28,30,c.g,.85)+`<circle cx="100" cy="142" r="${v?56:62}" fill="${c.b}" stroke="#f2c24a" stroke-width="2.500"/><circle cx="100" cy="142" r="${v?50:57}" fill="none" stroke="#f2c24a" stroke-width=".9" stroke-dasharray="2 3"/>`
  +sim(s,100,v?142:142,v?222:134)+(v?'':'')+masa('M28 252L14 262 28 272 26 284 56 278V250ZM172 252L186 262 172 272 174 284 144 278V250Z',c.u)+masa('M40 246C76 258 124 258 160 246V270C124 282 76 282 40 270Z','url(#oro)')+`<text x="100" y="271" text-anchor="middle" font-family="Almendra,Georgia,serif" font-weight="700" font-size="20" letter-spacing="1" fill="${L}">Infierno</text>`}
 const v=largo(s),h=(v?VH:RH)[n];return (v?V:R)[n].map(([x,y])=>(cl()?'':v?`<ellipse cx="${x}" cy="${y}" rx="${h*.24}" ry="${h*.5}" fill="${c.b}" opacity=".5"/>`:`<circle cx="${x}" cy="${y}" r="${h*.54}" fill="${c.b}" opacity=".5"/>`)+sim(s,x,y,h)).join('')}
const insignia=s=>cl()?(largo(s)?sim(s,31,78,56):sim(s,33,70,38)):`<g>${largo(s)?`<rect x="15" y="49" width="30" height="62" rx="15"`:`<circle cx="33" cy="70" r="21"`} fill="${P[s].b}" stroke="#f2c24a" stroke-width="1.800"/>${largo(s)?sim(s,30,80,54):sim(s,33,70,36)}</g>`;
const tresPalos=s=>{const v=largo(s);return (cl()?'':`<rect x="${v?15:16}" y="49" width="${v?30:34}" height="${v?150:104}" rx="15" fill="${P[s].b}" stroke="#f2c24a" stroke-width="1.800"/>`)+[0,1,2].map(i=>v?sim(s,30,76+i*48,46):sim(s,33,68+i*33,30)).join('')};
const otraCorona=c=>traje==='rey'&&c.s==='espadas'?coronita(P[c.s],-3,66,1):'';
const svg=(x)=>`<svg viewBox="0 0 200 304"><g style="clip-path:inset(0 round 11px)">${x}</g></svg>`;
document.body.insertAdjacentHTML('afterbegin',defs);
// Las tres figuras de cada palo van a las tres cartas más altas del juego (Infierno: rey, caballo, sota; brisca: as, 3, rey)
let altas=[12,11,10];const cari=c=>FIGURAS[c.s+'-'+[12,11,10][altas.indexOf(c.n)]];
return {P,get look(){return look},set look(v){look=v==='clasica'?v:'infierno'},set altas(v){altas=v},
 naipe:c=>{traje=!cari(c)?'':c.n===3?'tres':c.n===12&&altas[2]===12?'rey':'';const r=svg(fondo(c.s,c.n)+'<g style="clip-path:inset(0)">'+`<svg ${cl()?'x="11" y="11" width="178" height="282" viewBox="11 11 178 282"':'x="9" y="9" width="182" height="286" viewBox="9 9 182 286"'}>${cari(c)?`<g transform="translate(94 302) scale(.9) translate(-100 -302)">${cari(c)(c.s)}${otraCorona(c)}</g>`:c.n===12?rey(c.s):c.n===11?caballo(c.s):c.n===10?sota(c.s):numeros(c.s,c.n)}</svg></g>`+marco(c.s,c.n)+(traje==='tres'?tresPalos(c.s):c.n>9||cari(c)?insignia(c.s):''));traje='';return r},
 // Carta para la mesa: número grande, que se lee aunque sea pequeña
 ficha:c=>{const f=cari(c)||(c.n>9?(c.n===12?rey:c.n===11?caballo:sota):null),q=cl()?TC[c.s][0]:'#fff3c4',b=cl()?'#fdf5e0':L,h=largo(c.s)?1.5:1;traje=!cari(c)?'':c.n===3?'tres':c.n===12&&altas[2]===12?'rey':'';
  const t=(x,y,z)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Almendra,Georgia,serif" font-weight="700" font-size="${z}" fill="${q}" stroke="${b}" stroke-width="14" stroke-linejoin="round" paint-order="stroke">${c.n}</text>`;
  const r=svg(fondo(c.s,2)+(f?`<g transform="translate(112 312) scale(.9) translate(-100 -302)">${f(c.s)}${otraCorona(c)}</g>`+t(c.n>9?54:42,88,96)+sim(c.s,42,h>1?152:138,h>1?104:74):t(100,122,140)+sim(c.s,100,214,h>1?160:128))+`<rect x="4" y="4" width="192" height="296" rx="9" fill="none" stroke="${cl()?TC[c.s][0]:'#f2c24a'}" stroke-width="7"/>`);traje='';return r},
 // Cara suelta para los jugadores: 'oros-12'
 humanas:Object.keys(FIGURAS).length>0,
 cara:k=>{const [s,n]=k.split('-'),f=FIGURAS[k]||(n==='12'?rey:n==='11'?caballo:sota);return `<svg viewBox="4 62 180 180" aria-hidden="true"><rect y="40" width="200" height="220" fill="${cl()?TC[s][1]:`url(#f-${s})`}"/><g transform="translate(94 302) scale(.9) translate(-100 -302)">${f(s)}</g></svg>`},
 dorso:()=>{if(cl()){let r='';for(let y=0;y<19;y++)for(let x=0;x<12;x++)r+=`M${18+x*14.900} ${15+y*15.200}l5 5.200-5 5.200-5-5.200z`;return svg(`<rect width="200" height="304" rx="11" fill="#fdf5e0"/><rect x="9" y="9" width="182" height="286" rx="5" fill="#a3171b"/><path d="${r}" fill="#fdf5e0" opacity=".38"/><circle cx="100" cy="152" r="56" fill="#fdf5e0"/><circle cx="100" cy="152" r="50" fill="none" stroke="#a3171b" stroke-width="1.600"/>`+sim('oros',100,152,92))}let r='';for(let y=0;y<9;y++)for(let x=0;x<7;x++)r+=lengua(x*33+(y%2?16:0)-4,40+y*34,17,26,4);return svg(`<rect width="200" height="304" rx="11" fill="url(#f-copas)"/><path d="${r}" fill="#f2c24a" opacity=".28"/>`+corona(100,152,50,24,40,'#c4142f')+corona(100,152,46,24,28,'#ffc23a')+`<circle cx="100" cy="152" r="56" fill="#24030c" stroke="#f2c24a" stroke-width="2.500"/>`+sim('oros',100,152,112)+`<rect x="8" y="8" width="184" height="288" rx="8" fill="none" stroke="#f2c24a" stroke-width="2.600"/><rect x="13" y="13" width="174" height="278" rx="5" fill="none" stroke="#f2c24a" stroke-width=".9"/>`)}};
})();
