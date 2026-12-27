// The helmet picker on the homepage. Shapes, colours and designs are the app's own drawings. Copyright 2026 karandocs, see LICENSE
(()=>{
const box=document.getElementById('hpick');if(!box)return;
const INK='#1a2024',PAPER='#f6f1e4',ADV='M5,28C5,15 13,8 24,8C34,8 40,14 41,24V31L46,36V39C46,42 44,44 41,44H15C8,44 5,37 5,28Z',OPEN='M5,32C3,16 12,5 25,5C37,5 44,13 44.5,23L31,24C27,25 26,29 26,34V38C26,41 24,43 21,43H12C7,43 5.6,38 5,32Z',PEAK='M17,9L30,2.5L50,9.5L47,14L32,13Z',SPOIL='M17,7L0,9L3,18L9,20Z';
// name, by day, at night
const COL={orange:['Orange','#e9822b','#d17628'],red:['Red','#bf3330','#b5403c'],pink:['Pink','#d9588f','#c65a88'],purple:['Purple','#7747a0','#8a5cb2'],blue:['Blue','#2b55a4','#4470bd'],teal:['Teal','#12868a','#229095'],green:['Green','#3d7a45','#4c8c55'],cream:['Cream','#efe0b9','#d9cba6'],black:['Black','#2b3238','#4a535a']};
const VIS={dark:['Dark',INK],silver:['Silver','#b4c3ca'],ice:['Ice blue','#58b4e0'],gold:['Gold','#e3bd4a']};
const SHAPE={adv:['Adventure',ADV,'M27,18H40.4C41.6,22 41.6,26 41,31H31C25,31 23,21 27,18Z'],
full:['Full face','M5,27C5,13 14,5 25,5C36,5 43,13 44,24V35C44,40 41,43 36,43H15C8,43 5,36 5,27Z','M27,17H42.6C44.4,21 44.4,25 44,30H30C24.5,30 23,20 27,17Z'],
race:['Racing','M7,25C8,12 16,5 27,5C37,5 44,13 45,23L46.5,34C47,39 43,43 37,43H17C10,43 7,36 7,25Z','M24,17.5L43.6,18.5C45.4,22 45.4,26 44.6,30.5L31,29C25,28 22,22 24,17.5Z'],
open:['Open face',OPEN,'M29,14.5H43.5C47,20 47.5,28 45,35C38,35 31,32 28.5,26Z'],retro:['Retro',OPEN,'']};
const fill=d=>a=>`<path d="${d}" fill="${a}"/>`;
let checks='';for(let y=0;y<8;y++)for(let x=0;x<8;x++)if((x+y)%2)checks+=`M${3+x*6},${3+y*6}h6v6h-6z`;
const DES={none:['Plain',()=>''],stripes:['Stripes',fill('M0,16H50V21.5H0ZM0,26H50V31.5H0Z')],bolt:['Bolt',fill('M20,7L7.5,27H14.5L10,43L25,22.5H17.5L25,7Z')],checks:['Checks',fill(checks)],
flames:['Flames',fill('M0,48V22C4,24 6,29 7,32C10,28 10,20 8,13C14,18 17,25 17,31C20,28 20,24 19,20C25,25 26,32 27,35C31,34 33,33 34,31C36,34 40,37 50,37V48Z')],peaks:['Mountains',fill('M0,38L10,20L15.5,29L19,23L30,40L35,35L50,44V50H0Z')],
claws:['Claws',fill('M11,10L15,8L11,40L8.6,40ZM18,7.5L22,6.5L18,43L15.4,43ZM24.5,31L27.5,32.5L25,45L22.6,45Z')],
waves:['Waves',a=>`<path d="M0,20Q4,14 8,20T16,20T24,20T32,20M0,29Q4,23 8,29T16,29T24,29T32,34M0,38Q4,32 8,38T16,38T24,38T32,38T40,38T48,38" fill="none" stroke="${a}" stroke-width="3.6"/>`],
grumpy:['Grumpy',(a,c)=>`<ellipse cx="10.6" cy="26" rx="4.3" ry="4.6" fill="#fff"/><ellipse cx="20.2" cy="26" rx="4.3" ry="4.6" fill="#fff"/><circle cx="11.6" cy="26.6" r="2.1" fill="${INK}"/><circle cx="20" cy="26.6" r="2.1" fill="${INK}"/><path d="M6,18.2L13.6,21.6M24.6,18.2L17,21.6M12,37Q15.4,33.6 19,37" stroke="${c=='black'?PAPER:INK}" stroke-width="3" stroke-linecap="round" fill="none"/>`]};
let ids=0;const night=matchMedia('(prefers-color-scheme: dark)');
// h: {s: shape, c: colour, d: design, v: visor}. No c: the plain helmet
function helmet(h){const n=night.matches,c=h.c,k=c?h.s:'full',v=h.v||'dark',[,shell,vi]=SHAPE[k],s=c?COL[c][n?2:1]:n?'#8d9896':'#69767a',cream=c=='cream',dim=c=='black'&&v=='dark',edge=n?'#d7d9d5':'#fff',vis=VIS[v][1],id='hm'+(++ids);
const a=h.d=='flames'?(cream?'#bf3330':/red|pink|orange/.test(c)?PAPER:'#f0c24b'):cream?INK:PAPER;
const shine=`<path d="M${k=='open'?'34,18.5H42':'31,21H39'}" stroke="#fff" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/>`,rim=dim?'stroke="#8b969c" stroke-width="1.6"':h.d&&h.d!='none'?`stroke="${s}" stroke-width="3" paint-order="stroke"`:'';
const front=k=='retro'?`<rect x="27.5" y="13" width="19" height="15.5" rx="6" fill="${cream?'#8a5a36':PAPER}" stroke="${INK}" stroke-width="1.4"/><rect x="31" y="16.3" width="13.4" height="9" rx="4" fill="${vis}"/>`:k=='open'?`<path d="${vi}" fill="${vis}" ${dim?rim:''}/>`+shine:'';
const parts=[shell,k=='adv'?PEAK:k=='race'?SPOIL:'',k=='open'?vi:'',k=='retro'?'M33.5,13H40.5A6,6 0 0,1 46.5,19V22.5A6,6 0 0,1 40.5,28.5H33.5A6,6 0 0,1 27.5,22.5V19A6,6 0 0,1 33.5,13Z':''];
return `<svg viewBox="-4 -4 58 56" aria-hidden="true"><clipPath id="${id}"><path d="${shell}"/></clipPath><path d="${parts.join('')}" fill="${edge}" stroke="${edge}" stroke-width="7" stroke-linejoin="round"/>${k=='race'?`<path d="${SPOIL}" fill="${a}"/>`:''}${cream?`<path d="${shell}" fill="none" stroke="#8d8263" stroke-width="2"/>`:''}<path d="${shell}" fill="${s}"/><g clip-path="url(#${id})">${DES[h.d||'none'][1](a,c)}${k=='retro'&&h.d!='grumpy'?`<path d="M0,17.5L30,16V22.5L0,25Z" fill="${c=='black'?'#8b969c':INK}"/>`:''}${front?'':`<path d="${vi}" fill="${vis}" ${rim}/>`}</g>${front}${k=='full'||k=='race'?shine:''}${k=='adv'?`<path d="${PEAK}" fill="${c=='orange'?INK:COL.orange[n?2:1]}"/>`:''}</svg>`}

const G=[['s','Shape',SHAPE],['c','Colour',COL],['d','Design',DES],['v','Visor',VIS]];
const me={s:'race',c:'purple',d:'flames',v:'ice'},$=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion: reduce)');
box.innerHTML=G.map(([k,t,o])=>`<fieldset class="hg-${k}"><legend>${t}</legend><div>${Object.keys(o).map(x=>`<label title="${o[x][0]}"><input type="radio" name="h-${k}" value="${x}" aria-label="${o[x][0]}"><i></i></label>`).join('')}</div></fieldset>`).join('');
const all=[...box.querySelectorAll('input')];
function draw(pop){const n=night.matches;
 for(const i of all){const k=i.name[2],x=i.value,e=i.nextElementSibling;i.checked=me[k]==x;
  if(k=='s'||k=='d')e.innerHTML=helmet({...me,[k]:x});else e.style.background=k=='c'?COL[x][n?2:1]:VIS[x][1]}
 $('hme').innerHTML=helmet(me);
 $('hname').textContent=`${COL[me.c][0]}, ${SHAPE[me.s][0].toLowerCase()}, ${me.d=='none'?'no design':DES[me.d][0].toLowerCase()}, ${VIS[me.v][0].toLowerCase()} visor`;
 if(pop&&!calm.matches&&$('hme').animate)$('hme').animate(pop==2?[{transform:'scale(.9)'},{transform:'scale(1.05)'},{transform:'scale(1)'}]:[{opacity:.25},{opacity:1}],{duration:pop==2?260:700,easing:'ease-out'})}
function still(){document.querySelectorAll('[data-h]').forEach(e=>{const [s,c,d,v]=e.dataset.h.split(' ');e.innerHTML=helmet({s,c,d,v})})}
const any=(o,not)=>{const k=Object.keys(o).filter(x=>x!=not);return k[Math.floor(Math.random()*k.length)]};
// Left alone, it changes one thing at a time, only while it is on the screen, and stops for good at the first touch
let left=14,timer,step=0;const stop=()=>{left=0;clearInterval(timer)};
// once somebody made one of their own, the button to wear it comes up
const mine=()=>{$('wear').hidden=false;sec.classList.add('picked')};
const tick=()=>{if(--left<0||calm.matches)return stop();const [k,,o]=G[[2,1,0,3][step++%4]];me[k]=any(o,me[k]);draw(1)};
const sec=box.closest('section');for(const e of ['pointerdown','keydown','focusin'])sec.addEventListener(e,stop);
box.addEventListener('change',e=>{stop();me[e.target.name[2]]=e.target.value;draw(2);mine()});
$('hany').addEventListener('click',()=>{stop();for(const [k,,o] of G)me[k]=any(o,me[k]);draw(2);mine();$('hsay').textContent=$('hname').textContent});
night.addEventListener('change',()=>{draw();still()});
new IntersectionObserver(([e])=>{clearInterval(timer);if(e.isIntersecting&&left>0)timer=setInterval(tick,4500)},{threshold:.6}).observe($('hmap'));
draw();still();
})();
