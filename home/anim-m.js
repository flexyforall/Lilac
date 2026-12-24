// Lilac home, phone layout: the motion that needs its own geometry on the 375 layout.
(()=>{if(!window.LMOB)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const R=document.getElementById('m');
const q=id=>R.querySelector(`[data-node-id="${id}"]`);
const css=document.createElement('style');css.textContent=`
#mhdr [data-node-id="1120:1451"]{cursor:pointer;transition:background-color .2s}
#mhdr.open [data-node-id="1120:1451"]{background:#16161a!important}
#mhdr [data-node-id="1120:1452"] img{transition:transform .35s cubic-bezier(.7,0,.2,1)}
#mhdr.open [data-node-id="1120:1452"] img{transform:rotate(90deg)}
.mm{color:#fff;position:absolute;left:4px;right:4px;top:62px;background:#000;border-top:1px solid #ffffff40;border-radius:8px;overflow:hidden;
 clip-path:inset(0 0 100% 0 round 8px);opacity:0;transition:clip-path .45s cubic-bezier(.7,0,.2,1),opacity .2s;pointer-events:none}
#mhdr.open .mm{clip-path:inset(0 0 0 0 round 8px);opacity:1;pointer-events:auto}
.mm a{display:block;color:#fff;text-decoration:none}
.mm .row{border-bottom:1px solid #2a2a30;padding:20px}
.mm .row>b,.mm .sol>b{font:400 14px/1.4 "DM Mono",monospace;text-transform:uppercase;font-weight:400;display:flex;justify-content:space-between;align-items:center}
.mm .sol{border-bottom:1px solid #2a2a30;padding:20px 0 12px}
.mm .sol>b{padding:0 20px;cursor:pointer}
.mm .sol>b img{width:12px;height:12px;transform:rotate(180deg);transition:transform .3s}
.mm .sol.shut>b img{transform:none}
.mm .links{display:grid;grid-template-rows:1fr;transition:grid-template-rows .35s cubic-bezier(.7,0,.2,1);padding:0 8px}
.mm .sol.shut .links{grid-template-rows:0fr}
.mm .links>div{overflow:hidden;display:flex;flex-direction:column;gap:2px;padding-top:12px}
.mm .lk{display:flex;gap:12px;align-items:center;padding:8px 12px;border-radius:8px}
.mm .lk:active{background:#ffffff14}
.mm .tile{width:36px;height:36px;border-radius:6px;background:#ffffff14;border:1px solid #ffffff14;display:grid;place-items:center;flex:none}
.mm .tile img{width:10.4px;height:10.4px}
.mm .lk b{display:block;font:500 16px/1.5 Inter,sans-serif}.mm .lk span{display:block;font:400 14px/1.5 Inter,sans-serif;color:#ffffff8f}
.mm .row.nb{border-bottom:0}
.mm .act{border-top:1px solid #ffffff14;padding:20px}
.mm .act a{display:flex;justify-content:space-between;align-items:center;height:57px;padding:0 16px 0 24px;border-radius:6px;background:#fff;color:#0b0b0d;font:400 16px/1.5 "DM Mono",monospace;letter-spacing:-.02em;text-transform:uppercase}
.mm .act img{width:20px;height:20px}
.mm .row,.mm .sol,.mm .act{opacity:0;transform:translateY(-6px);transition:opacity .3s,transform .4s cubic-bezier(.2,.8,.2,1)}
#mhdr.open .mm .row,#mhdr.open .mm .sol,#mhdr.open .mm .act{opacity:1;transform:none}
.mrise{opacity:0;transform:translateY(14px);transition:opacity .5s ease var(--d,0s),transform .7s cubic-bezier(.2,.8,.2,1) var(--d,0s)}
.min .mrise{opacity:1;transform:none}
@keyframes mdot{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}
.mdot{animation:mdot 1.6s ease-in-out infinite}
`;document.head.appendChild(css);

// ---------- menu: the bar opens into the panel from the design (Mobile 375 / menu open) ----------
(()=>{const h=document.getElementById('mhdr');if(!h)return;const btn=h.querySelector('[data-node-id="1120:1451"]');
 const p=document.createElement('nav');p.className='mm';p.setAttribute('aria-label','Menu');
 const lk=(ic,t,s)=>`<a class="lk" href="#"><span class="tile"><img alt="" src="assets/${ic}.svg"></span><span><b>${t}</b><span>${s}</span></span></a>`;
 p.innerHTML=`<a class="row" href="#"><b>Home</b></a><a class="row" href="#"><b>Product</b></a>
 <div class="sol shut"><b>Solutions<img alt="" src="assets/e802f88d1d833e8a.svg"></b><div class="links"><div>${lk('fa74957312202ff7','For neoclouds','Run a reliable GPU cloud')}${lk('51e8c0689a952af3','For enterprises','Run an internal GPU cloud')}${lk('18aadd75e3342715','For data centers','Run a branded GPU cloud')}</div></div></div>
 <a class="row nb" href="#"><b>Company &amp; trust</b></a><a class="row nb" href="#"><b>News</b></a>
 <div class="act"><a href="#"><span>Book a demo</span><img alt="" src="assets/049cfba07ca2a7a2.svg"></a></div>`;
 h.appendChild(p);
 [...p.querySelectorAll('.row,.sol,.act')].forEach((e,i)=>e.style.transitionDelay=`${.08+i*.04}s`);
 const sol=p.querySelector('.sol');sol.firstElementChild.addEventListener('click',()=>sol.classList.toggle('shut'));
 const set=o=>{h.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';};
 btn.setAttribute('role','button');btn.setAttribute('aria-label','Menu');btn.tabIndex=0;
 btn.addEventListener('click',()=>set(!h.classList.contains('open')));
 p.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));
 addEventListener('keydown',e=>{if(e.key==='Escape')set(false);});
})();
if(reduce)return;

// ---------- path cards: each card plays its scene while it is on screen ----------
(()=>{
 const box=id=>q(id);
 // 1. Neoclouds burn-in: bars pass one by one, the 4th is held by the agent
 const ill=q('1109:298');if(ill){
  const ids=['1109:333','1109:326','1109:319','1109:346','1109:313','1109:307','1109:301'];
  const C=[40.41,76.11,111.81,147.5,183.2,218.89,254.59];
  const els=ids.map(box),TPL={pass:[els[0],0],test:[els[3],3],idle:[els[6],6]};
  const lf=e=>parseFloat(e.style.left||getComputedStyle(e).left);
  const tpl={};for(const k in TPL){const [e,j]=TPL[k];tpl[k]={html:e.outerHTML,left:lf(e),c:C[j]};}
  const bars=els.slice();bars.forEach((b,i)=>b.dataset.st=i<3?'pass':i===3?'test':'idle');
  const setBar=(i,st)=>{if(bars[i].dataset.st===st)return;const t=document.createElement('template');t.innerHTML=tpl[st].html;const n=t.content.firstElementChild;
   n.removeAttribute('data-node-id');n.dataset.st=st;n.style.left=(tpl[st].left+C[i]-tpl[st].c)+'px';n.classList.add('swapin');bars[i].replaceWith(n);bars[i]=n;};
  // marks under the bars: check (passed), dot (waiting); the testing one has the status dot
  const mk=['1109:361','1109:364','1109:367',null,'1109:341','1109:342','1109:343'].map(id=>id&&q(id));
  const outer=q('1109:297');
  const MT={pass:{html:mk[0].outerHTML,left:lf(mk[0]),c:C[0]},idle:{html:mk[4].outerHTML,left:lf(mk[4]),c:C[4]}};
  mk.forEach((m,i)=>{if(m)m.dataset.st=i<3?'pass':'idle';});
  const setMark=(i,st)=>{const m=mk[i];if(st==='test'){if(m)m.style.visibility='hidden';return;}
   if(m&&m.dataset.st===st){m.style.visibility='';return;}
   const t=document.createElement('template');t.innerHTML=MT[st].html;const n=t.content.firstElementChild;n.removeAttribute('data-node-id');n.dataset.st=st;n.classList.add('swapin');
   n.style.left=(MT[st].left+C[i]-MT[st].c)+'px';
   if(m)m.replaceWith(n);else (st==='pass'?outer:ill).appendChild(n);mk[i]=n;};
  const sdot=q('1109:344'),warm=q('1109:345'),spk=[...q('1109:356').children],bl=q('1109:355'),bdot=q('1109:354');
  const sx=[sdot,warm,...spk].map(e=>[e,lf(e)]);
  const hb=document.createElement('div');hb.className='held-bar';hb.innerHTML='<i></i><i></i><i></i>';
  Object.assign(hb.style,{left:(C[3]-11.9)+'px',top:'58.78px',width:'23.8px',height:'82px'});ill.appendChild(hb);
  let held=false;
  const setBadge=(t,a)=>{bl.textContent=t;bdot.classList.toggle('agent-dot',!!a);};
  const setN=n=>{C.forEach((_,i)=>{let st=i<n?'pass':i===n?'test':'idle';if(held&&i===3&&n>3)st='held';
    setBar(i,st==='held'?'pass':st);if(i===3)hb.classList.toggle('on',st==='held');setMark(i,st==='held'?'test':st);});
   const show=n<7;sx.forEach(([e,x])=>{e.style.visibility=show?'':'hidden';if(show)e.style.left=(x+C[n]-C[3])+'px';});
   setBadge(n<7?`Burn-in test ${n+1} / 7`:(held?'6 passed, 1 held':'All 7 passed'),held&&n<7);};
  let tm=[];const at=(ms,f)=>tm.push(setTimeout(f,ms));
  const cycle=()=>{held=false;setN(0);const S=800;let t=S;[1,2,3].forEach(n=>{at(t,()=>setN(n));t+=S;});
   at(t-400,()=>{held=true;hb.classList.add('on');setBar(3,'pass');setBadge('Agent: 1 server held, burn-in continues',true);});t+=1300;
   [4,5,6,7].forEach(n=>{at(t,()=>setN(n));t+=S;});at(t+1000,cycle);};
  const stop=()=>{tm.forEach(clearTimeout);tm=[];held=false;setN(3);setBadge('Burn-in test 4 / 7');};
  playWhenSeen(q('740:247'),cycle,stop);}
 // 2. Enterprises: the pool serves each way of running GPUs in turn, the orbits turn
 const chips=['1109:390','1109:409','1109:425','1109:446'].map(q);if(chips.every(Boolean)){
  chips.forEach(c=>c.classList.add('chipfx'));
  const setChip=(c,on,orig)=>{const bg=c.firstElementChild,p=c.querySelector('p'),img=c.querySelector('img');
   if(on===orig){c.classList.remove('ring-on','ring-off');c.style.boxShadow=bg.style.background=p.style.color=img.style.filter='';return;}
   if(on){c.classList.add('ring-on');c.classList.remove('ring-off');c.style.boxShadow='0 0 13px #6b56eb73';bg.style.background='linear-gradient(#8b7bf2,#6b56eb)';p.style.color='#fff';img.style.filter='brightness(0) invert(1)';}
   else{c.classList.add('ring-off');c.classList.remove('ring-on');c.style.boxShadow='none';bg.style.background='#000';p.style.color='#d4d4da';img.style.filter='brightness(0) invert(.8)';}};
  const pool=['1109:377','1109:378','1109:379','1109:380','1109:381','1109:382','1109:383','1109:384','1109:385'].map(q);
  pool.forEach(x=>x.style.transition='background-color .3s');
  const setPool=on=>pool.forEach((x,i)=>x.style.backgroundColor=on.includes(i)?'#fff':'#ffffff80');
  const orbs=['1109:372','1109:386'].map(q);const parts=[[q('1109:388'),'55.93px 55.93px'],[q('1109:389'),'-49.45px -49.45px']];
  parts.forEach(([e,o])=>e.style.transformOrigin=o);
  let c2=1,iv;
  const play=()=>{orbs.forEach(o=>o.classList.add('spin-o'));parts.forEach(([e])=>e.classList.add('spin-o'));
   iv=setInterval(()=>{c2=(c2+1)%4;chips.forEach((c,i)=>setChip(c,i===c2,i===1));setPool([...Array(9).keys()].sort(()=>Math.random()-.5).slice(0,3));},1200);};
  const stop=()=>{clearInterval(iv);c2=1;orbs.forEach(o=>o.classList.remove('spin-o'));parts.forEach(([e])=>e.classList.remove('spin-o'));chips.forEach((c,i)=>setChip(c,i===1,i===1));setPool([4]);};
  playWhenSeen(q('740:324'),play,stop);}
 // 3. Data centers: rack units light up, the branded cloud comes online, Launch is pressed
 const units=['1109:482','1109:486','1109:490','1109:494','1109:498','1109:502'].map(q);if(units.every(Boolean)){
  const TU={ok:units[0].innerHTML,warn:units[4].innerHTML,off:units[5].innerHTML};
  const setU=(i,st)=>{if(units[i].dataset.st!==st){units[i].innerHTML=TU[st];units[i].dataset.st=st;}};
  units.forEach((u,i)=>u.dataset.st=i<4?'ok':i===4?'warn':'off');
  const sts=[['1109:516','1109:517'],['1109:521','1109:522']].map(([d,t])=>[q(d),q(t)]);
  const setS=(k,r)=>{const [d,t]=sts[k];d.classList.toggle('wait-dot',!r);t.textContent=r?'Ready':'Starting';t.style.color=r?'':'#8e8e96';};
  const go=q('1109:523');go.style.transition='transform .2s';let tm=[],iv;
  const run=()=>{units.forEach((u,i)=>setU(i,'off'));setS(0,false);setS(1,false);
   units.forEach((u,i)=>tm.push(setTimeout(()=>setU(i,i===4?'warn':i===5?'off':'ok'),150+i*160)));
   tm.push(setTimeout(()=>setS(0,true),1200));tm.push(setTimeout(()=>setU(4,'ok'),1600));tm.push(setTimeout(()=>setS(1,true),1800));
   tm.push(setTimeout(()=>{go.style.transform='scale(.96)';setTimeout(()=>go.style.transform='',220);},2500));};
  const play=()=>{run();iv=setInterval(run,3600);};
  const stop=()=>{clearInterval(iv);tm.forEach(clearTimeout);tm=[];units.forEach((u,i)=>setU(i,i<4?'ok':i===4?'warn':'off'));setS(0,true);setS(1,true);};
  playWhenSeen(q('740:361'),play,stop);}
 // cards rise in one after another
 ['740:247','740:324','740:361'].map(q).forEach((c,i)=>{if(!c)return;c.classList.add('mrise');c.style.setProperty('--d','0s');
  new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){c.parentElement.classList.add('min');c.classList.add('in-s');o.disconnect();}}),{threshold:.15}).observe(c);});
 function playWhenSeen(el,play,stop){if(!el)return;let on=false;
  new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!on){on=true;play();}else if(!e.isIntersecting&&on){on=false;stop();}}),{threshold:.45}).observe(el);}
})();

// ---------- rack to revenue: each step's card builds up when it comes on screen, status dots breathe ----------
(()=>{['757:11','757:105','757:206','757:287','757:400','757:482'].map(q).forEach(card=>{if(!card)return;
 const parts=[];const walk=e=>[...e.children].forEach(c=>getComputedStyle(c).display==='contents'?walk(c):parts.push(c));walk(card);
 const vis=parts.filter(e=>e.offsetWidth>0&&getComputedStyle(e).position==='absolute');
 vis.sort((a,b)=>a.offsetTop-b.offsetTop).forEach((e,i)=>{e.classList.add('mrise');e.style.setProperty('--d',(i*.06).toFixed(2)+'s');});
 card.querySelectorAll('[data-name="dot"]').forEach(d=>d.classList.add('mdot'));
 // inline the drawings so the same life as on desktop runs inside: server lights blink, connectors carry a pulse
 card.querySelectorAll('img[src$=".svg"]').forEach((img,j)=>fetch(img.getAttribute('src')).then(r=>r.text()).then(t=>{
  const d=document.createElement('div');d.innerHTML=t;const svg=d.querySelector('svg');if(!svg)return;
  const pre='mr'+Math.random().toString(36).slice(2,7)+'_';svg.querySelectorAll('[id]').forEach(e=>e.id=pre+e.id);
  svg.innerHTML=svg.innerHTML.replace(/url\(#/g,'url(#'+pre).replace(/href="#/g,'href="#'+pre);
  svg.setAttribute('class',img.getAttribute('class')||'');svg.style.overflow='visible';img.replaceWith(svg);
  svg.querySelectorAll('circle[transform^="matrix(0.866"]').forEach((c,i)=>{c.classList.add('r2r-led');c.style.animationDelay=(-(i*.37)%2.2).toFixed(2)+'s';});
  svg.querySelectorAll('path[stroke="#D8D3F8"],path[stroke="#C6BCFB"]').forEach((pth,i)=>{if(pth.getAttribute('fill')&&pth.getAttribute('fill')!=='none')return;
   const f=pth.cloneNode();f.setAttribute('stroke','#6b56eb');f.setAttribute('stroke-width','1.5');f.setAttribute('pathLength','1');f.setAttribute('stroke-linecap','round');
   f.removeAttribute('opacity');f.classList.add('r2r-flow');f.style.animationDelay=(-i*.7)+'s';pth.after(f);});
  svg.querySelectorAll('circle:not([transform])').forEach(c=>{const fl=(c.getAttribute('fill')||'').toUpperCase();if(fl==='#6B56EB'||fl==='#E8622A')c.classList.add('r2r-dot');});
 }));
 new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){card.classList.add('min');o.disconnect();}}),{threshold:.25}).observe(card);});})();

// ---------- lines: the CTA and proof lines get the same running streaks as on desktop ----------
(()=>{const NS='http://www.w3.org/2000/svg';let n=0;
 const inline=img=>fetch(img.getAttribute('src')).then(r=>r.text()).then(t=>{const d=document.createElement('div');d.innerHTML=t;const svg=d.querySelector('svg');if(!svg)return;
  const pre='ml'+(n++)+'_';svg.querySelectorAll('[id]').forEach(e=>e.id=pre+e.id);
  svg.innerHTML=svg.innerHTML.replace(/url\(#/g,'url(#'+pre).replace(/href="#/g,'href="#'+pre);
  svg.setAttribute('class',img.getAttribute('class')||'');svg.style.width='100%';svg.style.height='100%';svg.style.display='block';img.replaceWith(svg);streak(svg);});
 const streak=svg=>{const lit=[...svg.querySelectorAll('[stroke^="url("]')];if(!lit.length)return;const g=document.createElementNS(NS,'g');
  lit.forEach((p,i)=>{const d=p.getAttribute('d');if(!d)return;p.style.opacity='0';const t=(3.6+((i*37)%23)/10)+'s',del=(-((i*53)%41)/10)+'s';
   for(let k=0;k<12;k++){const e=document.createElementNS(NS,'path');e.setAttribute('d',d);e.setAttribute('pathLength','1');e.setAttribute('class','pulse k'+k);
    e.setAttribute('stroke','#fff');e.setAttribute('stroke-opacity',Math.pow(1-k/12,1.6).toFixed(3));e.style.animationDuration=t;e.style.animationDelay=del;g.appendChild(e);}});
  svg.appendChild(g);svg.classList.add('lines-svg');};
 const imgs=[...R.querySelectorAll('[data-node-id="788:15"] img'),...R.querySelectorAll('[data-node-id="741:242"] img')];imgs.forEach(inline);})();
})();
