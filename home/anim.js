// Lilac home: motion from Concept 2, applied to the final Figma layout.
(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB=window.LMOB=matchMedia('(max-width:767px)').matches;
// on phones the same motion runs on the mobile layout: desktop node -> mobile node (null = not on mobile)
const MAP=window.LMAP={
 '1102:800':'1109:356','1102:918':'1109:467','1102:1001':'1109:544',
 'I1117:3754;1117:3309':'I1117:3831;1117:3382','I1117:3754;1117:3317':'I1117:3831;1117:3390','I1117:3754;1117:3307':'I1117:3831;1117:3381',
 '1356:7612':'741:240','1356:7630':'1689:42440','1356:7642':'1695:1761','1356:7710':'1689:42453','1356:7653':'741:259',
 '607:15907':'759:9','607:16039':'759:13','607:16134':'780:10','607:16867':'780:11','686:9781':'780:14','1356:7344':'780:12','607:15853':'780:9',
 'I1117:3754;1117:3255':'I1117:3831;1117:3331',
 '1102:1018':'1695:3767','1102:1125':'1695:3875','1102:1136':'1695:3885','1102:1152':'1695:3902','1102:1164':'1695:3913','1102:1173':'1695:3922',
 '1102:1174':'1695:3923','1102:1146':'1695:3895','1102:1150':'1695:3899','1102:1202':'1695:3951',
 '1102:1203':'1695:3952','1102:1204':'1695:3953','1102:1205':'1695:3954','1102:1206':'1695:3955',
 '1102:1040':'1695:3789','1102:1041':'1695:3790','1102:1059':'1695:3808','1102:1060':'1695:3809','1102:1061':'1695:3810','1102:1080':'1695:3829',
 '1102:1081':'1695:3830','1102:1082':'1695:3831','1102:1102':'1695:3851','1102:1103':'1695:3852','1102:1104':'1695:3853','1102:1120':'1695:3869',
 '1102:1121':'1695:3870','1102:1122':'1695:3871','1102:1183':'1695:3932'};
 Object.assign(MAP,{'I1120:1699;1120:1525':'I1120:1725;1120:1613','I1120:1699;1120:1526':'I1120:1725;1120:1614','I1120:1699;1120:1524':'I1120:1725;1120:1612',
 'I1120:1703;1120:1525':'I1120:1729;1120:1613','I1120:1703;1120:1526':'I1120:1729;1120:1614','I1120:1703;1120:1524':'I1120:1729;1120:1612',
 'I1120:1707;1120:1525':'I1120:1733;1120:1613','I1120:1707;1120:1526':'I1120:1733;1120:1614','I1120:1707;1120:1524':'I1120:1733;1120:1612',
 'I1120:1711;1120:1525':'I1120:1737;1120:1613','I1120:1711;1120:1526':'I1120:1737;1120:1614','I1120:1711;1120:1524':'I1120:1737;1120:1612',
 'I1120:1715;1120:1551':'I1120:1741;1120:1639','I1120:1715;1120:1552':'I1120:1741;1120:1640','607:15892':'742:444',
 '1120:1757':'1120:1839','1120:1759':'1120:1841','1120:1405':'1120:1405','1120:1303':'1120:1337'});
Object.assign(MAP,{'1102:1210':'1109:551','1102:1257':'1109:594','1102:1216':'1109:558','1102:1260':'1109:598','1102:1208':'759:23',
 '1102:1229':'1109:571','1102:1242':'1109:584','1102:1226':'1109:568','1102:1244':'1109:586','1102:1223':'1109:565','1102:1246':'1109:588',
 '1102:1220':'1109:562','1102:1235':'1109:577','1102:1217':'1109:559','1102:1232':'1109:574','1102:1249':'1109:591','1102:1237':'1109:579',
 '1102:1239':'1109:581','1102:1240':'1109:582','1102:1280':'1109:618','1102:1269':'1109:607','1102:1282':'1109:620','1102:1271':'1109:609',
 '1102:1261':'1109:599','1102:1262':'1109:600','1102:1273':'1109:611','1102:1264':'1109:602','1102:1284':'1109:622','1102:1275':'1109:613','1102:1277':'1109:615'});
const ROOT=window.LROOT=MOB?document.getElementById('m'):document;
const q=window.LQ=id=>{if(MOB){if(!MAP[id])return null;id=MAP[id];}return ROOT.querySelector(`[data-node-id="${id}"]`);};
const css=document.createElement('style');
css.textContent=`
@keyframes lpulse{0%{box-shadow:0 0 0 0 rgba(255,122,69,.7)}100%{box-shadow:0 0 0 6px rgba(255,122,69,0)}}
.agent-dot{border-radius:50%;background:#ff9e6b;animation:lpulse 1.1s ease-out infinite}
.agent-dot img{opacity:0}
.held-bar{position:absolute;top:72px;width:29px;height:102px;border-radius:2px;background:linear-gradient(#ffb48a,#e2602a);box-shadow:0 0 26px rgba(255,122,69,.55),inset 0 0 0 1px rgba(255,255,255,.4);opacity:0;transform:scaleY(.96);transition:opacity .35s,transform .35s}
.held-bar.on{opacity:1;transform:none}
.held-bar i{position:absolute;left:8.5px;width:12px;height:2px;border-radius:1px;background:rgba(255,255,255,.65)}
.held-bar i:nth-child(1){top:14px}.held-bar i:nth-child(2){top:21px}.held-bar i:nth-child(3){top:28px}
@keyframes twinkle{0%,100%{opacity:.1;transform:scale(.5);filter:none}40%{opacity:.35;transform:scale(.8);filter:none}55%{opacity:1;transform:scale(1.7);filter:brightness(2.2) drop-shadow(0 0 2px #fff) drop-shadow(0 0 5px #b3a8ff)}70%{opacity:.9;transform:scale(1.3);filter:brightness(1.6) drop-shadow(0 0 3px #b3a8ff)}}
.twk{animation:twinkle var(--tw,2.4s) ease-in-out var(--td,0s) infinite;transform-origin:center;mix-blend-mode:normal!important}
/* letter roll on hover (from Concept 1) */
.roll{display:inline-flex;overflow:hidden;height:1.4em;line-height:1.4em;vertical-align:top}
.roll i{font-style:normal;display:inline-block;white-space:pre;transition:transform .45s cubic-bezier(.7,0,.2,1);transition-delay:calc(var(--i)*18ms);text-shadow:0 1.4em 0 currentColor}
.rb:hover .roll i,.rb:focus-visible .roll i{transform:translateY(-1.4em)}
.rb [data-name="arrows"]{transition:transform .45s cubic-bezier(.7,0,.2,1)}
.rb:hover [data-name="arrows"],.rb:focus-visible [data-name="arrows"]{transform:translate(20px,-20px)}
/* text reveal (from Concept 2): words rise from below, last word first */
.wd{display:inline-block;white-space:pre;overflow:hidden;vertical-align:top;padding-bottom:.14em;margin-bottom:-.14em}
.wd>span{display:inline-block}
.rvg .wd>span{transform:translate(.3em,118%) rotate(7deg);transform-origin:0 100%;transition:transform .8s cubic-bezier(.16,1,.3,1)}
.rvg .rfade{opacity:0;transform:translateY(12px);transition:opacity .8s ease var(--d,0s),transform .9s cubic-bezier(.2,.8,.2,1) var(--d,0s)}
.rvg.in .wd>span{transform:none}.rvg.in .rfade{opacity:1;transform:none}
.pcard [data-node-id="1120:1418"]{opacity:0;transform:translate(-4px,4px);transition:transform .4s cubic-bezier(.7,0,.2,1),opacity .3s}
.pcard:hover [data-node-id="1120:1418"],.pcard:focus-visible [data-node-id="1120:1418"]{opacity:1;transform:none}
/* rack to revenue: six steps while the section is pinned */
.r2r-st>p{font-size:24px!important;line-height:1.4!important;letter-spacing:-.03em!important}
.r2r-band{position:absolute;left:0;top:0;width:438px;height:738px;opacity:0;transform:translate(var(--x,0),var(--y,0));transition:opacity .4s ease var(--bd,0s),transform .8s cubic-bezier(.22,.8,.2,1) var(--bd,0s);pointer-events:none}
.r2r-band.on{opacity:1;transform:none}
@keyframes r2rLed{0%,100%{opacity:1}50%{opacity:.25}}
.r2r-led{animation:r2rLed 2.2s steps(2,jump-none) infinite}
@keyframes r2rFlow{0%{stroke-dashoffset:.14;opacity:0}12%{opacity:1}80%{opacity:1}100%{stroke-dashoffset:-1;opacity:0}}
.r2r-flow{stroke-dasharray:.14 .86;animation:r2rFlow 2.4s cubic-bezier(.45,.1,.4,1) infinite}
@keyframes r2rDot{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}
.r2r-dot{transform-box:fill-box;transform-origin:center;animation:r2rDot 1.6s ease-in-out infinite}
.r2r-band:not(.on){transition:opacity .25s ease,transform .6s cubic-bezier(.4,0,.6,1)}
.r2r-path{position:absolute;left:0;top:0;width:438px;height:738px;pointer-events:none;overflow:visible}
.r2r-path .trk{stroke-dasharray:.22 .78;stroke-dashoffset:.22;opacity:0}
.r2r-path.run .trk{animation:r2rRun 1.1s cubic-bezier(.4,.1,.2,1) both}
.r2r-path.back .trk{animation-name:r2rBack}
@keyframes r2rRun{0%{stroke-dashoffset:.22;opacity:0}15%{opacity:1}85%{opacity:1}100%{stroke-dashoffset:-1;opacity:0}}
@keyframes r2rBack{0%{stroke-dashoffset:-1;opacity:0}15%{opacity:1}85%{opacity:1}100%{stroke-dashoffset:.22;opacity:0}}
.r2r-st{grid-area:1/1;display:flex;flex-direction:column;gap:32px;opacity:0;transform:translateY(14px);transition:opacity .45s ease,transform .6s cubic-bezier(.2,.8,.2,1);pointer-events:none}
.r2r-st.on{opacity:1;transform:none;pointer-events:auto}
[data-name="steps"]>div{cursor:pointer}
[data-name="steps"]>div p{transition:color .35s}
/* light runs along the lines (Concept 1): each gradient highlight travels down its line */
.lines-svg .pulse{fill:none;stroke-width:1;stroke-dasharray:.0135 2;animation-timing-function:linear;animation-iteration-count:infinite}
.lines-svg .pulse.k0{animation-name:lrun0}@keyframes lrun0{from{stroke-dashoffset:0.1600}to{stroke-dashoffset:-1.0500}}
.lines-svg .pulse.k1{animation-name:lrun1}@keyframes lrun1{from{stroke-dashoffset:0.1730}to{stroke-dashoffset:-1.0370}}
.lines-svg .pulse.k2{animation-name:lrun2}@keyframes lrun2{from{stroke-dashoffset:0.1860}to{stroke-dashoffset:-1.0240}}
.lines-svg .pulse.k3{animation-name:lrun3}@keyframes lrun3{from{stroke-dashoffset:0.1990}to{stroke-dashoffset:-1.0110}}
.lines-svg .pulse.k4{animation-name:lrun4}@keyframes lrun4{from{stroke-dashoffset:0.2120}to{stroke-dashoffset:-0.9980}}
.lines-svg .pulse.k5{animation-name:lrun5}@keyframes lrun5{from{stroke-dashoffset:0.2250}to{stroke-dashoffset:-0.9850}}
.lines-svg .pulse.k6{animation-name:lrun6}@keyframes lrun6{from{stroke-dashoffset:0.2380}to{stroke-dashoffset:-0.9720}}
.lines-svg .pulse.k7{animation-name:lrun7}@keyframes lrun7{from{stroke-dashoffset:0.2510}to{stroke-dashoffset:-0.9590}}
.lines-svg .pulse.k8{animation-name:lrun8}@keyframes lrun8{from{stroke-dashoffset:0.2640}to{stroke-dashoffset:-0.9460}}
.lines-svg .pulse.k9{animation-name:lrun9}@keyframes lrun9{from{stroke-dashoffset:0.2770}to{stroke-dashoffset:-0.9330}}
.lines-svg .pulse.k10{animation-name:lrun10}@keyframes lrun10{from{stroke-dashoffset:0.2900}to{stroke-dashoffset:-0.9200}}
.lines-svg .pulse.k11{animation-name:lrun11}@keyframes lrun11{from{stroke-dashoffset:0.3030}to{stroke-dashoffset:-0.9070}}
@keyframes lrot{to{transform:rotate(360deg)}}
@keyframes lbeat{50%{transform:scale(1.25)}}
@keyframes lflow{from{left:108px;opacity:0}15%{opacity:1}85%{opacity:1}to{left:186px;opacity:0}}
.pcard{transition:transform .6s cubic-bezier(.34,1.56,.64,1)}
.pcard.ready:hover{z-index:2}
.js-rv .pcard{opacity:0;transform:translateX(120px);filter:blur(6px);transition:opacity .9s ease var(--d),transform 1.1s cubic-bezier(.2,.8,.2,1) var(--d),filter .9s ease var(--d)}
.js-rv.in .pcard{opacity:1;transform:none;filter:none}
.js-rv.in .pcard.ready{transform:translate(var(--mx,0px),var(--my,0px)) scale(var(--sc,1));transition:transform .6s cubic-bezier(.34,1.56,.64,1)}
.swapin{animation:lfade .4s ease}
@keyframes lfade{from{opacity:0}}
.spin-o{animation:lrot 9s linear infinite}
.spin-l{animation:lrot 4s linear infinite}
.ring-on::after{background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.18) 50%,rgba(255,255,255,.3))!important}
.ring-off::after{background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,.06) 50%,rgba(255,255,255,.03))!important}
.chipfx,.chipfx>*{transition:background .4s,border-color .4s,box-shadow .4s,color .4s,filter .4s}
.ldp{position:absolute;top:113px;width:4px;height:4px;border-radius:50%;background:#ff9e6b;box-shadow:0 0 10px #ff7a45;animation:lflow 1.6s linear infinite}
.wait-dot{background:#ff9e6b;border-radius:50%;box-shadow:0 0 6px #ff7a45;animation:lbeat 1s infinite}
.wait-dot img{opacity:0}
`;
document.head.appendChild(css);

// ---------- logo grid: logos swap in their boxes, one by one, sometimes two together ----------
(()=>{const cells=[...ROOT.querySelectorAll('[data-name="logo-grid"] [data-name="logo-item"]')].filter(c=>c.querySelector('img'));
 const L={};cells.forEach(c=>{const w=c.firstElementChild,img=w.querySelector('img');const k=img.getAttribute('src');c.dataset.k=k;w.classList.add('lg');
  L[k]=`<div class="lg relative" style="width:${w.offsetWidth}px;height:${w.offsetHeight}px"><img alt="" class="${img.className}" src="${k}"></div>`;});
 if(reduce)return;
 const swap=c=>{const cur=c.querySelector('.lg:not(.out)');const used=cells.map(x=>x.dataset.k);
  let pick=Object.keys(L).filter(k=>!used.includes(k));
  if(!pick.length){const cnt=k=>used.filter(u=>u===k).length;const m=Math.min(...Object.keys(L).filter(k=>k!==c.dataset.k).map(cnt));pick=Object.keys(L).filter(k=>k!==c.dataset.k&&cnt(k)===m);}
  const k=pick[Math.floor(Math.random()*pick.length)];c.dataset.k=k;
  const t=document.createElement('template');t.innerHTML=L[k];const nx=t.content.firstElementChild;nx.classList.add('pre');c.appendChild(nx);
  if(cur){cur.classList.add('out');setTimeout(()=>cur.remove(),850);}
  requestAnimationFrame(()=>requestAnimationFrame(()=>nx.classList.remove('pre')));};
 const tick=()=>{const n=Math.random()<.35?2:1;[...cells].sort(()=>Math.random()-.5).slice(0,n).forEach((c,i)=>setTimeout(()=>swap(c),i*90));setTimeout(tick,850+Math.random()*450);};
 setTimeout(tick,3500);
 // the violet square hops around its 3x3 box
 const dots=[...ROOT.querySelectorAll('[data-name="logo-grid"] [data-name="cell"]')];
 if(dots.length===9){let cur=4;dots.forEach(d=>d.style.transition='background-color .2s steps(2)');
  setInterval(()=>{let n;do{n=Math.floor(Math.random()*9);}while(n===cur);dots[cur].style.backgroundColor='#0000000f';dots[n].style.backgroundColor='#6b56eb';cur=n;},950);}
})();

// ---------- sparkles near the illustrations twinkle ----------
if(!reduce)['1102:800','1102:918','1102:1001'].forEach(id=>{const g=q(id);if(!g)return;[...g.children].forEach((d,k)=>{const e=d.firstElementChild&&d.firstElementChild.dataset.name==='dot'?d.firstElementChild:d;
 e.classList.add('twk');e.style.setProperty('--tw',(1.8+Math.random()*1.6).toFixed(2)+'s');e.style.setProperty('--td',(-Math.random()*3).toFixed(2)+'s');});});

// ---------- rack to revenue: the section pins and walks through its six steps as you scroll ----------
(()=>{const sec=q('1380:17007');if(!sec)return;
 const rows=['1380:17016','1380:17023','1380:17030','1380:17037','1380:17044','1380:17051'].map(q);
 const sts=[...sec.querySelectorAll('.r2r-st')];
 // the floor stays put; each step's objects travel along the isometric floor, like a server moving down the line:
 // the old scene slides off up the track, the next one rolls in from below, piece by piece, with a light running along the path
 const stage=q('1380:17058');stage.style.overflow='hidden';[...stage.children].forEach((c,i)=>{if(i>0)c.style.visibility='hidden';});
 const SRC=['intake','provisioning','burnin','handover','monitoring','repair'].map(n=>'assets/r2r-'+n+'-obj.svg');
 const CUT=[0,124,335,560,738];
 const NS='http://www.w3.org/2000/svg';const trk=document.createElementNS(NS,'svg');trk.setAttribute('class','r2r-path');trk.setAttribute('viewBox','0 0 438 738');
 trk.innerHTML='<defs><linearGradient id="r2rg" gradientUnits="userSpaceOnUse" x1="0" y1="526" x2="438" y2="273"><stop offset="0" stop-color="#8b7bf2" stop-opacity="0"/><stop offset=".5" stop-color="#6b56eb"/><stop offset="1" stop-color="#8b7bf2" stop-opacity="0"/></linearGradient></defs>'
  +'<path class="trk" pathLength="1" d="M-20 537.5L458 261.5" stroke="url(#r2rg)" stroke-width="2" stroke-linecap="round" fill="none"/>';
 stage.children[0].after(trk);
 // one picture per step, moved as a whole so the card, its connector and the server never come apart
 const ills=SRC.map(src=>{const im=document.createElement('div');im.className='r2r-band';stage.appendChild(im);
   // inline the picture so its parts can move: server lights blink, connectors carry a pulse, status dots breathe
   fetch(src).then(r=>r.text()).then(t=>{im.innerHTML=t;const svg=im.querySelector('svg');if(!svg)return;svg.style.display='block';
    if(reduce)return;
    svg.querySelectorAll('circle[transform^="matrix(0.866"]').forEach((c,i)=>{c.classList.add('r2r-led');c.style.animationDelay=(-(i*.37)%2.2).toFixed(2)+'s';});
    svg.querySelectorAll('path[stroke="#D8D3F8"],path[stroke="#C6BCFB"]').forEach((pth,i)=>{if(pth.getAttribute('fill')&&pth.getAttribute('fill')!=='none')return;
     const f=pth.cloneNode();f.setAttribute('stroke','#6b56eb');f.setAttribute('stroke-width','1.5');f.setAttribute('pathLength','1');f.setAttribute('stroke-linecap','round');
     f.removeAttribute('opacity');f.classList.add('r2r-flow');f.style.animationDelay=(-i*.7)+'s';pth.after(f);});
    svg.querySelectorAll('circle:not([transform])').forEach(c=>{const fl=(c.getAttribute('fill')||'').toUpperCase();if(fl==='#6B56EB'||fl==='#E8622A'){c.classList.add('r2r-dot');}});
   });return [im];});
 // Book a demo under the last statement: the page's dark button with its own label
 const cta=sec.querySelector('.r2r-cta');const src=q('607:15907')&&q('607:15907').querySelector('[data-name="label-roll"]');
 if(cta&&src){const b=src.parentElement.cloneNode(true);b.querySelectorAll('[data-name="label-roll"] p').forEach(p=>p.textContent='Book a demo');b.style.alignSelf='flex-start';cta.replaceWith(b);}
 const ON='assets/90ffe2ef890c83a3.svg',OFF='assets/bc372a1692146a1b.svg';
 const paint=(r,on)=>{const ps=r.querySelectorAll('p');ps[0].style.color=on?'#6b56eb':'';ps[1].style.color=on?'#0b0b0d':'';ps[1].style.fontWeight=on?'500':'400';
  r.style.borderTopColor=on?'#6b56eb':'#e7e7e8';r.style.borderImage=on?'':'none';const im=r.querySelector('img');if(im)im.src=on?ON:OFF;};
 setTimeout(()=>sts.forEach(st=>[...st.querySelectorAll('.wd>span')].reverse().forEach((k,i)=>k.style.transitionDelay=(i*.028).toFixed(3)+'s')),0);
 // one step along the floor's axis: 64px right, 37px up
 const DX=64,DY=-37;
 let cur=-1,first=true;const set=k=>{if(k===cur)return;const dir=k>cur?1:-1;const prev=cur;cur=k;rows.forEach((r,i)=>paint(r,i===k));
  ills.forEach((bands,i)=>bands.forEach((e,b)=>{
   if(i===k){ // arrive from the previous spot on the track, without animating the jump there
    e.style.transition='none';e.classList.remove('on');e.style.setProperty('--x',(first?0:-dir*DX)+'px');e.style.setProperty('--y',(first?12:-dir*DY)+'px');
    void e.offsetWidth;e.style.transition='';e.style.setProperty('--bd',(first?0:.3)+'s');e.classList.add('on');}
   else if(i===prev){e.style.setProperty('--x',dir*DX+'px');e.style.setProperty('--y',dir*DY+'px');e.style.setProperty('--bd','0s');e.classList.remove('on');}
   else e.classList.remove('on');}));
  if(!first&&!reduce){trk.classList.remove('run','back');void trk.getBoundingClientRect();trk.classList.add('run');if(dir<0)trk.classList.add('back');}
  first=false;sts.forEach((e,i)=>e.classList.toggle('on',i===k));};
 const runway=()=>sec.offsetHeight-738;
 const top0=()=>sec.getBoundingClientRect().top+scrollY-(innerHeight/2-369);
 const onScroll=()=>{const p=(scrollY-top0())/runway();set(Math.max(0,Math.min(5,Math.floor(p*6))));};
 addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);set(0);onScroll();
 rows.forEach((r,i)=>r.addEventListener('click',()=>scrollTo({top:top0()+runway()*(i+.5)/6,behavior:reduce?'auto':'smooth'})));
})();

// ---------- buttons and menu: letters roll up on hover (Concept 1), arrows slide through ----------
const roll=(node,host)=>{const txt=node.textContent;if(!txt.trim())return;const r=document.createElement('span');r.className='roll';r.setAttribute('aria-label',txt);
 r.innerHTML=[...txt].map((c,i)=>`<i aria-hidden="true" style="--i:${i}">${c===' '?'&nbsp;':c.replace('&','&amp;')}</i>`).join('');node.replaceWith(r);host.classList.add('rb');};
document.querySelectorAll('#header .nl,#header .hb').forEach(el=>{const t=[...el.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(t)roll(t,el);});
document.querySelectorAll('[data-name="label-roll"]').forEach(lr=>{const ps=lr.querySelectorAll('p');if(ps.length<2)return;ps[1].style.display='none';
 const t=ps[0].firstChild;if(t&&t.nodeType===3)roll(t,lr.parentElement);lr.parentElement.style.cursor='pointer';});

// ---------- text reveal: split headings and copy into words; each block sweeps in when it comes into view ----------
(()=>{if(reduce)return;
 const groups=[['607:15907',true],['607:16039'],['607:16134'],['607:16867'],['750:9877'],['1380:17010'],['1380:17162'],['686:9781'],['1356:7344'],['607:15853'],['I1117:3754;1117:3255']];
 const split=node=>{[...node.childNodes].forEach(c=>{if(c.nodeType===3){if(!c.textContent.trim())return;const f=document.createDocumentFragment();
   c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return;}
    const o=document.createElement('span');o.className='wd';const k=document.createElement('span');k.textContent=w;o.appendChild(k);f.appendChild(o);});c.replaceWith(f);}
  else if(c.nodeType===1&&!c.classList.contains('rb')&&!c.classList.contains('roll')&&c.tagName!=='IMG')split(c);});};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.25});
 groups.forEach(([id,hero])=>{const g=q(id);if(!g)return;
  // buttons and other non-text pieces fade up after the words
  const fades=[...g.querySelectorAll('.rb,[data-name="announcement"],[data-name="legend"]')];fades.forEach(f=>f.classList.add('rfade'));
  [...g.querySelectorAll('p')].filter(p=>!p.closest('.rfade')).forEach(split);
  g.classList.add('rvg');
  const w=[...g.querySelectorAll('.wd>span')].reverse();const base=hero?.1:0;
  w.forEach((k,i)=>k.style.transitionDelay=(base+i*.028).toFixed(3)+'s');
  fades.forEach(f=>f.style.setProperty('--d',(base+Math.min(w.length,30)*.028).toFixed(2)+'s'));
  if(hero){const prev=window.__c1Go;window.__c1Go=()=>{g.classList.add('in');prev&&prev();};if(!document.documentElement.classList.contains('loading'))setTimeout(()=>g.classList.add('in'),50);}
  else io.observe(g);});
 // every other piece of copy on the page reveals on its own, the same way
 const skip='#header,#mhdr,.rb,[data-name="hero-visual"],[data-name="card"],.rvg,[data-name^="illustration"],[data-name="logo-grid"],[data-name="stage (animated)"],[data-name="content (animated)"],.ddm';
 (MOB?ROOT.querySelectorAll('p'):document.querySelectorAll('.page p')).forEach(p=>{if(p.closest(skip)||!p.textContent.trim())return;split(p);p.classList.add('rvg');
  [...p.querySelectorAll('.wd>span')].reverse().forEach((k,i)=>k.style.transitionDelay=(i*.02).toFixed(3)+'s');io.observe(p);});
})();

// ---------- lines: the bright gradient parts turn into streaks that run along the lines ----------
if(!reduce)document.querySelectorAll('.lines-svg').forEach(svg=>{const NS='http://www.w3.org/2000/svg';
 const lit=[...svg.querySelectorAll('[stroke^="url("]')];const g=document.createElementNS(NS,'g');
 lit.forEach((p,i)=>{let d=p.getAttribute('d');if(!d){const h=p.getAttribute('href')||p.getAttribute('xlink:href');const r=h&&svg.querySelector(h);d=r&&r.getAttribute('d');}if(!d)return;p.style.opacity='0';const t=(3.6+((i*37)%23)/10)+'s',del=(-((i*53)%41)/10)+'s';
  for(let k=0;k<12;k++){const e=document.createElementNS(NS,'path');e.setAttribute('d',d);e.setAttribute('pathLength','1');e.setAttribute('class','pulse k'+k);
   e.setAttribute('stroke','#fff');e.setAttribute('stroke-opacity',Math.pow(1-k/12,1.6).toFixed(3));e.style.animationDuration=t;e.style.animationDelay=del;g.appendChild(e);}});
 svg.appendChild(g);});

// ---------- footer mark: pixels fill the logo (Figma storyboard C. Pixels), each step cross-fades into the next ----------
(()=>{const px=q('I1117:3754;1117:3309'),lg=q('I1117:3754;1117:3317');if(!px||!lg)return;
 const A='assets/',F=[[null,'7af36005b653d64d'],['8947af71f8665a30','f1b7cf61949a9ee2'],['a1a0d833b7c46177','fff42ad56f52e44e'],['2e3f956d9fba5f81','fff42ad56f52e44e'],['dc0ea041b27cd591','72dc264414678921']];
 F.flat().filter(Boolean).forEach(n=>{const i=new Image();i.src=A+n+'.svg';});
 const FADE=520;
 // two stacked images per layer: the new step fades in over the old one
 // two stacked images per layer. Filling up: the new step fades in on top. Draining: the old step fades out on top.
 const EASE=`${FADE}ms cubic-bezier(.45,0,.55,1)`;
 const layer=box=>{const a=box.querySelector('img'),b=a.cloneNode();box.appendChild(b);b.style.opacity=0;
  let top=a,cur,tm=0;
  return (src,up)=>{if(src===cur)return;cur=src;clearTimeout(tm);const nx=top===a?b:a,old=top;
   [a,b].forEach(e=>e.style.transition='none');
   if(!src){old.style.transition='opacity '+EASE;old.style.opacity=0;return;}
   nx.src=A+src+'.svg';
   if(up||old.style.opacity==='0'){nx.style.opacity=0;nx.style.zIndex=2;old.style.zIndex=1;void nx.offsetWidth;nx.style.transition='opacity '+EASE;nx.style.opacity=1;tm=setTimeout(()=>{old.style.opacity=0;},FADE);}
   else{nx.style.opacity=1;nx.style.zIndex=1;old.style.zIndex=2;void old.offsetWidth;old.style.transition='opacity '+EASE;old.style.opacity=0;}
   top=nx;};};
 const P=layer(px),L=layer(lg);
 let last=0;const show=k=>{const [p,l]=F[k];const up=k>=last;last=k;P(p,up);L(l,up);};
 if(reduce){show(4);return;}
 // loops while the footer is on screen: fill up step by step, hold, drain back down, rest, again
 const SEQ=[[0,700],[1,480],[2,480],[3,480],[4,2600],[3,480],[2,480],[1,480],[0,1600]];let i=0,timer=null;
 const tick=()=>{const [k,ms]=SEQ[i];show(k);i=(i+1)%SEQ.length;timer=setTimeout(tick,ms);};
 show(0);new IntersectionObserver(es=>{if(es[0].isIntersecting){if(!timer)tick();}else{clearTimeout(timer);timer=null;}},{threshold:.5}).observe(px);})();

// ---------- proof card: the cubes behind the report drift at their own depth (scroll + cursor parallax, slow float) ----------
(()=>{if(reduce)return;const card=q('1356:7612');if(!card)return;
 // groups use display:contents, so move the boxes inside them
 const boxes=id=>{const out=[];const walk=e=>[...e.children].forEach(c=>getComputedStyle(c).display==='contents'?walk(c):out.push(c));const g=q(id);if(g)(getComputedStyle(g).display==='contents'?walk(g):out.push(g));return out;};
 const L=[[boxes('1356:7630'),.16,7,0],[boxes('1356:7642'),.09,5,1.7],[boxes('1356:7710'),.22,9,3.1],[[q('1356:7653'),q('1356:7721')].filter(Boolean),-.04,0,0]];
 L.forEach(([b])=>b.forEach(e=>e.style.willChange='transform'));
 let mx=0,my=0,tx=0,ty=0,vis=false;
 card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5;});
 card.addEventListener('mouseleave',()=>{mx=my=0;});
 new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(card);
 const t0=performance.now();
 const tick=n=>{requestAnimationFrame(tick);if(!vis)return;const r=card.getBoundingClientRect();const d=(r.top+r.height/2-innerHeight/2);
  tx+=(mx-tx)*.06;ty+=(my-ty)*.06;const t=(n-t0)/1000;
  L.forEach(([b,k,amp,ph])=>{const fx=Math.sin(t*.6+ph)*amp*.5,fy=Math.sin(t*.8+ph)*amp;
   const x=tx*k*-160+fx,y=d*k*-.35+ty*k*-120+fy;b.forEach(e=>e.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`);});};
 requestAnimationFrame(tick);})();

// ---------- path cards ----------
if(MOB)return;
const cards=['1102:735','1102:818','1102:929'].map(q);
cards.forEach((c,i)=>{c.classList.add('pcard');c.style.setProperty('--d',(i*.12)+'s');});
const row=q('1102:734');

// 1. Neoclouds: GPUs pass burn-in one by one
const OFF=[-132.23,-88.15,-44.07,0,44.08,88.15,132.23];
const barIds=['1102:777','1102:770','1102:763','1102:790','1102:757','1102:751','1102:745'];
let bars=barIds.map(q);
const TB={pass:bars[0].cloneNode(true),test:bars[3].cloneNode(true),idle:bars[6].cloneNode(true)};
bars.forEach((b,i)=>b.dataset.st=i<3?'pass':i===3?'test':'idle');
const mkIds=['1102:805','1102:808','1102:811',null,'1102:785','1102:786','1102:787'];
let marks=mkIds.map(id=>id&&q(id));
const TM={pass:marks[0].cloneNode(true),idle:marks[4].cloneNode(true)};
marks.forEach((m,i)=>{if(m)m.dataset.st=i<3?'pass':'idle';});
const sdot=q('1102:788'),warm=q('1102:789'),spark=[...q('1102:800').children],bl=q('1102:799');
const sparkX=spark.map(e=>parseFloat(getComputedStyle(e).left));
const ill1=q('1102:741');
const setBar=(i,st)=>{if(bars[i].dataset.st===st)return;const n=TB[st].cloneNode(true);n.dataset.st=st;n.style.left=`calc(50% + ${OFF[i]}px)`;n.classList.add('swapin');bars[i].replaceWith(n);bars[i]=n;};
const setMark=(i,st)=>{const m=marks[i];
 if(st==='test'){if(m)m.style.visibility='hidden';return;}
 if(m&&m.dataset.st===st){m.style.visibility='';return;}
 const n=TM[st].cloneNode(true);n.dataset.st=st;n.classList.add('swapin');
 if(st==='pass'){n.style.left=(192+OFF[i]-9.93)+'px';}else{n.style.left=`calc(50% + ${OFF[i]}px)`;}
 if(m)m.replaceWith(n);else ill1.appendChild(n);marks[i]=n;};
// held: the 4th server fails burn-in, the agent holds it and the others go on
let held=false;
const hb=document.createElement('div');hb.className='held-bar';hb.innerHTML='<i></i><i></i><i></i>';hb.style.left=(192+OFF[3]-14.5)+'px';
q('1102:742').appendChild(hb);
const setBar2=(i,st)=>{setBar(i,st==='held'?'pass':st);if(i===3)hb.classList.toggle('on',st==='held');};
const heldDot=sdot.cloneNode(true);heldDot.style.visibility='hidden';heldDot.style.left=`calc(50% + ${OFF[3]}px)`;sdot.parentNode.appendChild(heldDot);
const bdot=q('1102:798');
const setBadge=(txt,alert)=>{bl.textContent=txt;bdot.classList.toggle('agent-dot',!!alert);};
const setN=n=>{OFF.forEach((_,i)=>{let st=i<n?'pass':i===n?'test':'idle';if(held&&i===3&&n>3)st='held';setBar2(i,st);setMark(i,st==='held'?'test':st);});
 heldDot.style.visibility=held&&n>3?'':'hidden';
 const show=n<7;[sdot,warm].forEach(e=>{e.style.visibility=show?'':'hidden';if(show)e.style.left=`calc(50% + ${OFF[n]}px)`;});
 spark.forEach((e,k)=>{e.style.visibility=show?'':'hidden';if(show)e.style.left=(sparkX[k]+OFF[n])+'px';});
 if(n<7)setBadge(`Burn-in test ${n+1} / 7`);else setBadge(held?'6 passed, 1 held':'All 7 passed');};
let n1=3,t1=[];const at1=(ms,f)=>t1.push(setTimeout(f,ms));
const cycle1=()=>{held=false;setN(0);const STEP=800;let t=STEP;
 [1,2,3].forEach(n=>{at1(t,()=>setN(n));t+=STEP;});
 // the 4th tower turns orange: the agent holds that server and says so
 at1(t-400,()=>{held=true;setBar2(3,'held');setBadge('Agent: 1 server held, burn-in continues',true);});
 t+=1300;
 [4,5,6,7].forEach(n=>{at1(t,()=>setN(n));t+=STEP;});
 at1(t+1000,cycle1);};
const play1=()=>{cycle1();},stop1=()=>{t1.forEach(clearTimeout);t1=[];held=false;setN(3);setBadge('Burn-in test 4 / 7');};

// 2. Enterprises: the pool serves each way of running GPUs in turn
const chips=['1102:841','1102:860','1102:876','1102:897'].map(q);
chips.forEach(c=>c.classList.add('chipfx'));
const setChip=(c,on,orig)=>{const bg=c.firstElementChild,p=c.querySelector('p'),img=c.querySelector('img');
 if(on===orig){c.classList.remove('ring-on','ring-off');c.style.boxShadow=bg.style.background=p.style.color=img.style.filter='';return;}
 if(on){c.classList.add('ring-on');c.classList.remove('ring-off');c.style.boxShadow='0 0 16px #6b56eb73';bg.style.background='linear-gradient(#8b7bf2,#6b56eb)';p.style.color='#fff';img.style.filter='brightness(0) invert(1)';}
 else{c.classList.add('ring-off');c.classList.remove('ring-on');c.style.boxShadow='none';bg.style.background='#000';p.style.color='#d4d4da';img.style.filter='brightness(0) invert(.8)';}};
const pool=['1102:828','1102:829','1102:830','1102:831','1102:832','1102:833','1102:834','1102:835','1102:836'].map(q);
pool.forEach(x=>x.style.transition='background-color .3s');
const setPool=on=>pool.forEach((x,i)=>x.style.backgroundColor=on.includes(i)?'#fff':'#ffffff80');
const orbs=['1102:823','1102:837'].map(q),orb2=q('1102:838');
const parts=[[q('1102:839'),'69.05px 69.05px'],[q('1102:840'),'-61.05px -61.05px']];
parts.forEach(([e,o])=>e.style.transformOrigin=o);
let c2=1,t2;
const still2=()=>{chips.forEach((c,i)=>setChip(c,i===1,i===1));setPool([4]);};
const play2=()=>{orbs.forEach(o=>o.classList.add('spin-o'));parts.forEach(([e])=>e.classList.add('spin-o'));
 t2=setInterval(()=>{c2=(c2+1)%4;chips.forEach((c,i)=>setChip(c,i===c2,i===1));setPool([...Array(9).keys()].sort(()=>Math.random()-.5).slice(0,3));},1200);};
const stop2=()=>{clearInterval(t2);c2=1;orbs.forEach(o=>o.classList.remove('spin-o'));parts.forEach(([e])=>e.classList.remove('spin-o'));still2();};

// 3. Data centers: rack units light up, the branded cloud comes online, Launch is pressed
const units=['1102:939','1102:943','1102:947','1102:951','1102:955','1102:959'].map(q);
const TU={ok:units[0].innerHTML,warn:units[4].innerHTML,off:units[5].innerHTML};
const setU=(i,st)=>{if(units[i].dataset.st!==st){units[i].innerHTML=TU[st];units[i].dataset.st=st;}};
units.forEach((u,i)=>u.dataset.st=i<4?'ok':i===4?'warn':'off');
const sts=[['1102:973','1102:974'],['1102:978','1102:979']].map(([d,t])=>[q(d),q(t)]);
const setS=(k,ready)=>{const [d,t]=sts[k];d.classList.toggle('wait-dot',!ready);t.textContent=ready?'Ready':'Starting';t.style.color=ready?'':'#8e8e96';};
const go=q('1102:980');go.style.transition='transform .2s';
const ill3=q('1102:932');let dps=[];
let t3=[],iv3;
const still3=()=>{units.forEach((u,i)=>setU(i,i<4?'ok':i===4?'warn':'off'));setS(0,true);setS(1,true);};
const runDC=()=>{units.forEach((u,i)=>setU(i,'off'));setS(0,false);setS(1,false);
 units.forEach((u,i)=>t3.push(setTimeout(()=>setU(i,i===4?'warn':i===5?'off':'ok'),150+i*160)));
 t3.push(setTimeout(()=>setS(0,true),1200));
 t3.push(setTimeout(()=>setU(4,'ok'),1600));
 t3.push(setTimeout(()=>setS(1,true),1800));
 t3.push(setTimeout(()=>{go.style.transform='scale(.96)';setTimeout(()=>go.style.transform='',220);},2500));};
const play3=()=>{dps=[0,-.8].map(d=>{const e=document.createElement('span');e.className='ldp';e.style.animationDelay=d+'s';ill3.appendChild(e);return e;});runDC();iv3=setInterval(runDC,3600);};
const stop3=()=>{clearInterval(iv3);t3.forEach(clearTimeout);t3=[];dps.forEach(e=>e.remove());dps=[];still3();};

if(reduce)return;
const ctl=[[play1,stop1],[play2,stop2],[play3,stop3]];
cards.forEach((c,i)=>{
 c.addEventListener('mouseenter',()=>{ctl[i][0]();if(c.classList.contains('ready'))c.style.setProperty('--sc','1.03');});
 c.addEventListener('mouseleave',()=>{ctl[i][1]();c.style.setProperty('--sc','1');c.style.setProperty('--mx','0px');c.style.setProperty('--my','0px');});
 let raf=0;c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
  cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{c.style.setProperty('--mx',(dx*.06).toFixed(1)+'px');c.style.setProperty('--my',(dy*.06).toFixed(1)+'px');});});
 c.addEventListener('transitionend',e=>{if(e.target===c&&e.propertyName==='transform'&&row.classList.contains('in'))c.classList.add('ready');});});
// cards slide in from the right when the row comes into view
row.style.overflow='visible';row.classList.add('js-rv');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){row.classList.add('in');io.disconnect();}}),{threshold:.25});
io.observe(row);
})();

// ---------- forms and footer links: kit states (Field, Subscribe field, Send button, Text link) ----------
(()=>{const q=window.LQ;const css=document.createElement('style');css.textContent=`
.kf-in{all:unset;flex:1 0 0;min-width:1px;font:inherit;font-size:16px;line-height:1.5;color:#fff;caret-color:#fff}
.kf-in::placeholder{color:#ffffff66;opacity:1}
.kf-box{transition:border-color .2s ease;cursor:text}
.kf-box:hover{border-color:#ffffff40!important}
.kf-box.err{border-color:#e8622a!important}
.kf-box.focus{border-color:#8b7bf2!important}
.kf-err{font-size:16px;line-height:1.5;color:#e8622a;margin:0}
.kf-sel{cursor:pointer;user-select:none}
.kf-sel .kf-val{color:#ffffff66;transition:color .2s}
.kf-sel.filled .kf-val{color:#fff}
.kf-sel img{transition:transform .25s ease}
.kf-sel.focus img{transform:rotate(180deg)}
.kf-wrap{position:relative;width:100%}
.kf-opts{position:absolute;left:0;top:calc(100% + 4px);width:256px;max-width:100%;box-sizing:border-box;padding:6px;display:flex;flex-direction:column;gap:2px;background:#16161a;border:1px solid #2a2a30;border-radius:8px;box-shadow:0 0 32px #00000066;z-index:20;opacity:0;transform:translateY(-4px);pointer-events:none;transition:opacity .18s ease,transform .22s ease}
.kf-wrap.open .kf-opts{opacity:1;transform:none;pointer-events:auto}
.kf-opt{padding:10px;border-radius:6px;font-size:16px;line-height:1.5;color:#fff;cursor:pointer;white-space:nowrap}
.kf-opt:hover,.kf-opt.sel{background:#ffffff14}
.ks-field{transition:background-color .2s ease,border-color .2s ease}
.ks-field:hover{background:#f9f9fa!important}
.ks-field.focus{border-top-color:#0b0b0d!important;background:#fff!important}
.ks-field.err{border-top-color:#e8622a!important}
.ks-in{all:unset;width:100%;font-size:16px;line-height:1.5;color:#0b0b0d;caret-color:#0b0b0d}
.ks-in::placeholder{color:#0000004d;opacity:1}
.ks-send{cursor:pointer;transition:background-color .2s ease}
.ks-send .gl{display:block;width:100%;height:100%;background:#000;opacity:.52;transition:opacity .2s,background-color .2s}
.ks-send.off{cursor:default}.ks-send.off .gl{opacity:.3}
.ks-send:not(.off):hover{background:#f9f9fa!important}.ks-send:not(.off):hover .gl{background:#0b0b0d;opacity:1}
.ks-send:not(.off):active{background:#f4f4f6!important}
.tl-body,.tl-legal,.tl-arrow{cursor:pointer;transition:color .2s ease}
.tl-body:hover{color:#6b56eb!important}
.tl-legal:hover{color:#0b0b0d!important}
.tl-arrow p{transition:color .2s ease}.tl-arrow .gl{display:block;width:100%;height:100%;background:#fff;transition:background-color .2s}
.tl-arrow:hover p{color:#8b7bf2!important}
.rb.tlr .roll{height:1.5em;line-height:1.5em}.rb.tlr .roll i{text-shadow:0 1.5em 0 currentColor}.rb.tlr:hover .roll i{transform:translateY(-1.5em)}.tl-arrow:hover .gl{background:#8b7bf2}`;document.head.appendChild(css);
 // swap an icon <img> for a mask so its colour can follow the state
 const maskIcon=img=>{const sp=document.createElement('span');sp.className='gl';const u=`url(${img.getAttribute('src')})`;
  sp.style.cssText=`-webkit-mask:${u} center/contain no-repeat;mask:${u} center/contain no-repeat`;img.replaceWith(sp);return sp;};
 const errFor=(field,msg)=>{let e=field.querySelector('.kf-err');if(!msg){if(e)e.remove();return;}
  if(!e){e=document.createElement('p');e.className='kf-err';field.appendChild(e);}e.textContent=msg;};
 // CTA form: four text inputs and the GPU select
 const fields=[];
 ['I1120:1699','I1120:1703','I1120:1707','I1120:1711'].forEach(id=>{const box=q(id+';1120:1525'),ph=q(id+';1120:1526'),lab=q(id+';1120:1524');if(!box||!ph)return;
  const inp=document.createElement('input');inp.className='kf-in';inp.placeholder=ph.textContent;const name=lab?lab.textContent.trim():'';
  inp.type=/email/i.test(name)?'email':'text';inp.setAttribute('aria-label',name);ph.replaceWith(inp);box.classList.add('kf-box');
  box.addEventListener('mousedown',e=>{if(e.target!==inp){e.preventDefault();inp.focus();}});
  inp.addEventListener('focus',()=>box.classList.add('focus'));inp.addEventListener('blur',()=>box.classList.remove('focus'));
  const field=box.parentElement;const check=()=>{const v=inp.value.trim();const bad=!v||(inp.type==='email'&&!/^\S+@\S+\.\S+$/.test(v));
   box.classList.toggle('err',bad);errFor(field,bad?(v?'Enter a valid work email':'Enter your '+name.toLowerCase()):'');return !bad;};
  inp.addEventListener('input',()=>{if(box.classList.contains('err'))check();});fields.push(check);});
 const sb=q('I1120:1715;1120:1551'),sv=q('I1120:1715;1120:1552');
 if(sb&&sv){const field=sb.parentElement;const wrap=document.createElement('div');wrap.className='kf-wrap';sb.before(wrap);wrap.appendChild(sb);{const lift=n=>{if(getComputedStyle(n).position==='static')n.style.position='relative';n.style.zIndex='30';n.style.overflow='visible';};const tx=q('607:15892');for(let n=field;n&&n.parentElement;n=n.parentElement){lift(n);if(tx&&n.parentElement.contains(tx))break;}}
  sb.classList.add('kf-box','kf-sel');sv.classList.add('kf-val');sb.tabIndex=0;sb.setAttribute('role','combobox');
  const opts=document.createElement('div');opts.className='kf-opts';opts.setAttribute('role','listbox');
  ['Under 100 GPUs','100 to 1,000 GPUs','1,000 to 10,000 GPUs','More than 10,000 GPUs'].forEach(t=>{const o=document.createElement('div');o.className='kf-opt';o.textContent=t;o.setAttribute('role','option');
   o.addEventListener('click',()=>{sv.textContent=t;sb.classList.add('filled');sb.classList.remove('err');errFor(field,'');opts.querySelectorAll('.kf-opt').forEach(x=>x.classList.toggle('sel',x===o));close();});opts.appendChild(o);});
  wrap.appendChild(opts);
  const close=()=>{wrap.classList.remove('open');sb.classList.remove('focus');},open=()=>{wrap.classList.add('open');sb.classList.add('focus');};
  sb.addEventListener('click',()=>wrap.classList.contains('open')?close():open());
  sb.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}if(e.key==='Escape')close();});
  document.addEventListener('click',e=>{if(!wrap.contains(e.target))close();});
  fields.push(()=>{const ok=sb.classList.contains('filled');sb.classList.toggle('err',!ok);errFor(field,ok?'':'Choose how many GPUs');return ok;});}
 const bd=window.LMOB?window.LROOT.querySelector('[data-node-id="742:410"] [data-node-id="1115:2696"]'):q('1117:3457');if(bd)bd.addEventListener('click',()=>{fields.map(f=>f()).every(Boolean);});
 // footer subscribe: the send button stays disabled until there is an email
 const fld=q('1120:1757'),fph=q('1120:1759'),send=q('1120:1405');
 if(fld&&fph&&send){const inp=document.createElement('input');inp.className='ks-in';inp.type='email';inp.placeholder=fph.textContent;inp.setAttribute('aria-label','Work email');fph.replaceWith(inp);
  fld.classList.add('ks-field');send.classList.add('ks-send','off');const im=send.querySelector('img');if(im){im.setAttribute('src','assets/send-glyph.svg');maskIcon(im);}
  const sync=()=>send.classList.toggle('off',!inp.value.trim());
  inp.addEventListener('input',()=>{sync();fld.classList.remove('err');});inp.addEventListener('focus',()=>fld.classList.add('focus'));inp.addEventListener('blur',()=>fld.classList.remove('focus'));
  const go=()=>{if(send.classList.contains('off'))return;const ok=/^\S+@\S+\.\S+$/.test(inp.value.trim());fld.classList.toggle('err',!ok);if(ok){inp.value='';inp.placeholder='Thanks, you are subscribed';sync();}};
  send.addEventListener('click',go);inp.addEventListener('keydown',e=>{if(e.key==='Enter')go();});}
 // footer text links
 const MOB=window.LMOB,ROOT=window.LROOT;const F=MOB?'I1117:3831;1117:':'I1117:3754;1117:',fq=n=>ROOT.querySelector(`[data-node-id="${F+n}"]`);
 (MOB?['3354','3355','3356','3357','3361','3362','3363','3367','3375','3376','3378','3379']:['3260','3261','3262','3263','3267','3268','3269','3293','3302','3303','3305','3306']).forEach(n=>{const e=fq(n);if(e)e.classList.add('tl-body');});
 (MOB?['3398','3400','3402']:['3325','3326','3327']).forEach(n=>{const e=fq(n);if(e)e.classList.add('tl-legal');});
 const tl=q('1120:1303');if(tl){tl.classList.add('tl-arrow');const im=tl.querySelector('img');if(im)maskIcon(im);}
 // same letter roll as the buttons and the menu
 const rollIn=(p,host)=>{const txt=p.textContent;if(!txt.trim())return;const r=document.createElement('span');r.className='roll';r.setAttribute('aria-label',txt);
  r.innerHTML=[...txt].map((ch,i)=>`<i aria-hidden="true" style="--i:${i}">${ch===' '?'&nbsp;':ch.replace('&','&amp;').replace('<','&lt;')}</i>`).join('');
  p.textContent='';p.appendChild(r);host.classList.add('rb','tlr');};
 document.querySelectorAll('.tl-body,.tl-legal').forEach(p=>rollIn(p,p));
 if(tl){const p=tl.querySelector('p');if(p)rollIn(p,tl);}
})();

// ---------- build vs buy: the same trip, from racked servers to the first cluster, run side by side ----------
// in-house the work crawls along the long road, stops at every hand-written step and loops back for rework;
// on Lilac it runs straight through the block in one go and then waits
(()=>{const q=window.LQ;
 const L=q('1102:1210'),R=q('1102:1257');if(!L||!R||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const NS='http://www.w3.org/2000/svg';
 const track=(host,after,pts,col,w)=>{const s=document.createElementNS(NS,'svg');const W=host.offsetWidth,H=host.offsetHeight;s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  s.style.cssText=`position:absolute;left:0;top:0;width:${W}px;height:${H}px;overflow:visible;pointer-events:none`;
  const d='M'+pts.map(p=>p.join(' ')).join('L');
  s.innerHTML=`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="0"/><circle r="3.5" fill="${col}" opacity="0"/>`;
  after.after(s);const path=s.firstElementChild,dot=s.lastElementChild;const len=path.getTotalLength();
  // cumulative length at each stop
  const at=[0];for(let i=1;i<pts.length;i++)at.push(at[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  return {path,dot,len,at,show(l,tail,op){const a=Math.max(0,l-tail);path.style.strokeDasharray=`0 ${a} ${l-a} ${len+10}`;path.setAttribute('opacity',op);
   const p=path.getPointAtLength(Math.min(l,len));dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);dot.setAttribute('opacity',op);}};};
 const els=id=>{const e=q(id);if(!e)return[];if(getComputedStyle(e).display!=='contents')return[e];const o=[];const w=x=>[...x.children].forEach(c=>getComputedStyle(c).display==='contents'?w(c):o.push(c));w(e);return o;};
 const bump=(id,lift=5)=>els(id).forEach(e=>e.animate([{transform:'none'},{transform:`translateY(-${lift}px)`,offset:.35},{transform:'none'}],{duration:520,easing:'cubic-bezier(.3,.7,.3,1)'}));
 const pop=id=>els(id).forEach(e=>e.animate([{transform:'none'},{transform:'translateY(-3px) scale(1.04)',offset:.4},{transform:'none'}],{duration:600,easing:'cubic-bezier(.3,.7,.3,1)'}));
 const glow=(id,c,ms=900)=>els(id).forEach(e=>e.animate([{filter:'none'},{filter:`drop-shadow(0 0 10px ${c})`,offset:.4},{filter:'none'}],{duration:ms,easing:'ease-out'}));
 // in-house: servers racked > write intake > write provisioning > write testing > rework (orange) > back to testing > rework > first cluster
 // the road pieces exactly as drawn (corner to corner of each road image), in travel order
 const M=window.LMOB;
 const A=M?[[209.995,157.45],[160.11,186.25]]:[[414.06,273.18],[328.05,322.84]],B=M?[[161.05,187.92],[110.82,158.92]]:[[329.67,325.73],[243.07,275.73]],
  C=M?[[110.82,157.36],[209.99,100.1]]:[[243.07,273.04],[414.06,174.32]],
  D=M?[[212.08,101.03],[161.85,72.03]]:[[417.65,175.91],[331.05,125.91]],E=[D[1],D[0]],F=M?[[158.99,71.49],[59.21,129.1]]:[[326.12,124.99],[154.08,224.32]];
 const ROADS=[A,B,C,D,E,D,F];const P=ROADS.flat();
 const stops=[['1102:1229','1102:1242'],['1102:1226','1102:1244'],['1102:1223','1102:1246'],['1102:1220','1102:1235'],['1102:1217','1102:1232'],['1102:1220','1102:1235'],['1102:1217','1102:1232'],['1102:1249','1102:1237']];
 const tb=track(L,q('1102:1216'),P,'#4f4f58',M?1:1.5);
 const stopL=k=>k===0?0:tb.at[2*k-1];const NS_=ROADS.length+1;
 // on Lilac: servers racked > BMC node > the Lilac block > first cluster, on one straight road
 const Q=window.LMOB?[[99.5,96.22],[149.73,125.22],[199.96,154.22],[250.19,183.22]]:[[209.44,169],[296.04,219],[382.65,269],[469.25,319]];
 const tl=track(R,q('1102:1260'),Q,'#d8d1ff',2.5);
 const CYCLE=9000;let t0=null,lastB=-1,lastL=-1,run=false,prevT=0;
 // in-house timing: 0.95s per hop, 0.35s rest at every stop
 const HOP=950,REST=350;const bAt=i=>i*(HOP+REST);
 const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
 const frame=now=>{if(!run)return;if(t0===null)t0=now;const t=(now-t0)%CYCLE;
  // left
  let k=Math.min(NS_-1,Math.floor(t/(HOP+REST)));const u=t-bAt(k);let l;
  if(k>=NS_-1){l=stopL(NS_-1);}else if(u<REST){l=stopL(k);}else{l=stopL(k)+(stopL(k+1)-stopL(k))*ease((u-REST)/HOP);}
  const endB=bAt(NS_-1);const opB=t>endB+1200?Math.max(0,1-(t-endB-1200)/400):1;
  tb.show(l,M?40:70,opB);
  if(t<prevT){lastB=-1;lastL=-1;}prevT=t;
  if(k!==lastB){lastB=k;const [b,p]=stops[k];bump(b);pop(p);
   if(b==='1102:1217')glow(b,'#e8622a');if(k===NS_-1){pop('1102:1239');glow('1102:1240','#e8622a',1200);}}
  // right: 1.4s straight through
  const RUN=1400,RS=350;let lr;if(t<RS)lr=0;else if(t<RS+RUN)lr=tl.len*ease((t-RS)/RUN);else lr=tl.len;
  const opL=t>RS+RUN+900?Math.max(0,1-(t-RS-RUN-900)/400):1;tl.show(lr,M?55:90,opL);
  const seg=t<RS?0:t<RS+RUN?Math.min(3,Math.floor((lr+.01)/tl.len*3)):3;
  if(seg!==lastL){lastL=seg;if(seg===0){bump('1102:1280',4);pop('1102:1269');}
   if(seg===1){bump('1102:1282',4);pop('1102:1271');}
   if(seg===2){glow('1102:1261','#8b7bf2',1100);glow('1102:1262','#8b7bf2',1100);pop('1102:1273');const lg=q('1102:1264');if(lg)lg.animate([{transform:'rotate(0)'},{transform:'rotate(90deg)'}],{duration:700,easing:'cubic-bezier(.5,0,.2,1)'});}
   if(seg===3){bump('1102:1284',4);pop('1102:1275');pop('1102:1277');glow('1102:1277','#4caf6a',900);}}
  requestAnimationFrame(frame);};
 new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!run){run=true;t0=null;lastB=-1;lastL=-1;prevT=0;requestAnimationFrame(frame);}else if(!e.isIntersecting){run=false;}}),{threshold:.35}).observe(q('1102:1208'));
})();

// ---------- the stack: layers drop onto your hardware one by one, labels light up with them, then the stack breathes ----------
(()=>{const q=window.LQ;const stage=q('1102:1018');const S=window.LMOB?.5:1;
 if(!stage||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 // groups use display:contents, so move the boxes inside them
 const boxes=(...ids)=>{const out=[];const walk=e=>[...e.children].forEach(c=>getComputedStyle(c).display==='contents'?walk(c):out.push(c));
  ids.forEach(id=>{const g=q(id);if(g)(getComputedStyle(g).display==='contents'?walk(g):out.push(g));});return out;};
 const layers=[ // [boxes, drop delay ms, float amplitude px, phase]
  [boxes('1102:1125','1102:1136'),300,2,0],
  [boxes('1102:1152','1102:1164','1102:1173'),600,4,.9],
  [boxes('1102:1174','1102:1146','1102:1150','1102:1202','1102:1203','1102:1204','1102:1205','1102:1206'),900,6,1.8]];
 const rows=[[['1102:1040','1102:1041','1102:1059'],0],[['1102:1060','1102:1061','1102:1080'],300],[['1102:1081','1102:1082','1102:1102'],600],[['1102:1103','1102:1104','1102:1120'],900]]
  .map(([ids,d])=>[ids.map(q).filter(Boolean),d]);
 const bracket=q('1102:1121'),tag=q('1102:1122');if(bracket)bracket.style.transformOrigin='50% 0';
 const tiles=boxes('1102:1183');const pulses=['1102:1203','1102:1204','1102:1205','1102:1206'].map(q).filter(Boolean);
 const css=document.createElement('style');css.textContent=`
 @keyframes stkTile{0%,100%{filter:none}40%{filter:brightness(1.6) drop-shadow(0 0 6px #c6bcfb)}}
 .stk-tile{animation:stkTile .9s ease-in-out}
 @keyframes stkRise{0%{transform:translateY(16px);opacity:0}25%{opacity:1}100%{transform:translateY(-22px);opacity:0}}
 .stk-pulse{animation:stkRise 2.4s cubic-bezier(.3,.1,.3,1) infinite}`;document.head.appendChild(css);
 const back=x=>{const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
 const clamp=x=>Math.max(0,Math.min(1,x));
 let t0=null,run=false,lastTile=0;
 const frame=now=>{if(!run)return;if(t0===null)t0=now;const t=now-t0;
  layers.forEach(([els,d,amp,ph])=>{const p=clamp((t-d)/700);const y=S*(-48*(1-back(p))+(p>=1?-amp*(.5-.5*Math.cos((t-d-700)/2200*Math.PI*2+ph)):0));
   els.forEach(e=>{e.style.transform=`translate3d(0,${y.toFixed(2)}px,0)`;e.style.opacity=Math.min(1,p*1.6).toFixed(3);});});
  rows.forEach(([els,d])=>{const p=clamp((t-d-250)/500),e3=1-Math.pow(1-p,3);els.forEach(e=>{e.style.opacity=e3.toFixed(3);e.style.transform=`translate3d(${(-14*(1-e3)).toFixed(2)}px,0,0)`;});});
  if(bracket){const p=clamp((t-1100)/600),e3=1-Math.pow(1-p,3);bracket.style.transform=`scaleY(${e3.toFixed(3)})`;}
  if(tag){const p=clamp((t-1500)/450);tag.style.opacity=p.toFixed(3);tag.style.transform=`translate3d(0,${(8*(1-back(p))).toFixed(2)}px,0)`;}
  // the compute layer is busy: a tile lights up every so often
  if(t>1800&&tiles.length&&now-lastTile>420){lastTile=now;const e=tiles[Math.floor(Math.random()*tiles.length)];e.classList.remove('stk-tile');void e.offsetWidth;e.classList.add('stk-tile');}
  requestAnimationFrame(frame);};
 pulses.forEach((e,i)=>{e.classList.add('stk-pulse');e.style.animationDelay=(-i*.6)+'s';});
 // start hidden so the build-up is seen
 [...layers.flatMap(l=>l[0]),...rows.flatMap(r=>r[0]),tag].filter(Boolean).forEach(e=>e.style.opacity=0);if(bracket)bracket.style.transform='scaleY(0)';
 new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!run){run=true;requestAnimationFrame(frame);}else if(!e.isIntersecting&&run){run=false;}}),{threshold:.3}).observe(stage);
})();
