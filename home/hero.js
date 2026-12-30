// ---------- hero: a fleet comes online (Figma section "animation 2") ----------
// The scene is rebuilt from the storyboard's own parts: each server lands on its spot, turns purple while
// the agent validates it, gets its next units stacked on top and a check when it passes. Server 003 fails,
// glows orange, the agent repairs it, then it finishes like the others. The finished fleet holds a few
// seconds (client note), then the stacks fold back down and the loop starts again.
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const MOB=matchMedia('(max-width:767px)').matches;
 const root=MOB?document.getElementById('m'):document;
 const old=root&&root.querySelector(MOB?'[data-node-id="1693:1852"]':'[data-node-id="1506:4058"]');
 const host=root&&root.querySelector(MOB?'[data-node-id="819:21"]':'[data-node-id="607:15905"]');
 if(!old||!host)return;
 old.style.display='none';
 const S=MOB?.44:1, OX=170; // scene coords are the Figma hero-visual's; the board shifts them by OX
 const box=document.createElement('div');box.className='hero-anim';box.setAttribute('aria-hidden','true');
 Object.assign(box.style,MOB?{left:((351-760*S)/2-20*S).toFixed(1)+'px',top:(-29*S).toFixed(1)+'px'}:{left:'587px',top:'74px'});
 box.style.setProperty('--s',S);
 const css=document.createElement('style');css.textContent=`
.hero-anim{position:absolute;width:910px;height:780px;transform:scale(var(--s));transform-origin:0 0;pointer-events:none;z-index:0}
.hero-anim>*{position:absolute;display:block;will-change:transform,opacity}
.hero-anim img{display:block}
.hero-anim .grid{left:0;top:0;width:910px;height:780px;-webkit-mask-image:radial-gradient(ellipse 46% 44% at 44% 41%,#000 30%,rgba(0,0,0,.55) 62%,transparent 100%);mask-image:radial-gradient(ellipse 46% 44% at 44% 41%,#000 30%,rgba(0,0,0,.55) 62%,transparent 100%)}
.hero-anim .chip .dot{position:absolute;left:12.5px;top:12.7px;width:5px;height:5px;border-radius:50%;background:#c4c4cc}
@keyframes hpulse{0%,100%{opacity:.35}50%{opacity:1}}
.hero-anim .pulse>img,.hero-anim .ldots>img{animation:hpulse 1s ease-in-out infinite}
.hero-anim .ldots{position:absolute;left:62.9px;top:33.9px;width:70px;height:40px;opacity:0}
@keyframes hglow{0%,100%{opacity:.75}50%{opacity:1}}
.hero-anim .breath>img{animation:hglow 1.6s ease-in-out infinite}`;
 document.head.appendChild(css);
 const SZ={unitW:[196,144],unitP:[196,144],orange:[196,179],check:[27,28],dotsLoad:[70,40],orangeDots:[48,28],foot:[221,127],
  out1:[231,134],out2:[358,207],out3:[358,110],glow:[539,426],cable:[171,99],cube:[89,94],faultChip:[117,31],chip:[93,31]};
 const add=(src,x,y,cls,key)=>{const d=document.createElement('div');if(cls)d.className=cls;const im=new Image();im.alt='';im.decoding='async';im.src='assets/hero/'+src+'.svg';
  const [w,h]=SZ[key||src];im.width=w;im.height=h;d.appendChild(im);d.style.left=(x+OX).toFixed(2)+'px';d.style.top=y.toFixed(2)+'px';d.style.width=w+'px';d.style.height=h+'px';
  d.style.opacity=0;box.appendChild(d);return d;};
 const grid=new Image();grid.className='grid';grid.alt='';grid.src='assets/hero-grid.svg';box.appendChild(grid);
 // ---- timeline ----
 const T=15.5; // seconds per loop
 const EO='cubic-bezier(.16,.84,.3,1)',IO='cubic-bezier(.65,0,.35,1)',EI='cubic-bezier(.55,0,.75,.2)';
 const tracks=[];
 // keys: [t, {o, y, x, s, c}, easing of the segment that starts at this key]
 const track=(el,keys,origin)=>{if(origin)el.style.transformOrigin=origin;tracks.push([el,keys]);};
 const build=([el,keys])=>{const ks=[...keys].sort((a,b)=>a[0]-b[0]);const st={o:0,y:0,x:0,s:1};
  const frames=[];const push=(t,p,e)=>{Object.assign(st,p);const f={offset:Math.min(1,Math.max(0,t/T)),opacity:st.o,transform:`translate(${st.x}px,${st.y}px) scale(${st.s})`,easing:e||IO};if(st.c!==undefined)f.clipPath=st.c;frames.push(f);};
  if(ks[0][0]>0)push(0,{...ks[0][1]});
  ks.forEach(([t,p,e])=>push(t,p,e));
  if(frames[frames.length-1].offset<1)push(T,{});
  return el.animate(frames,{duration:T*1000,iterations:Infinity,fill:'both'});};
 const STEP=34.8, DROP=-48;
 // slots: bottom unit position (top-left of its picture) in scene coords
 const SL={A:[-78.04,263.38],B:[132.8,141.0],C:[132.8,384.5],D:[342.8,263.4]};
 const CHIP={A:'chipA',B:'chipB',C:'chipC',D:'chipD'};
 const units={},checks={},chips={},dots={},feet={};
 // draw order: back row first so front servers overlap the ones behind
 const order=['B','A','D','C'];
 order.forEach(k=>{const [x,y]=SL[k];feet[k]=add('foot',x-12.57,y+25.29);});
 // fault props under server 003
 const glow=add('glow',-38.84,227.04,'breath');const out2=add('out2',51.49,370.17),out1=add('out1',115.33,406.75),out3=add('out3',51.48,467.18);
 const cable=add('cable',262.76,491.23),cube=add('cube',401.37,520.18);
 const u2dots=ps=>ps.map(w=>{const sp=document.createElement('span');sp.className='ldots';const im=new Image();im.alt='';im.src='assets/hero/dotsLoad.svg';im.width=70;im.height=40;sp.appendChild(im);w.appendChild(sp);return sp;});
 order.forEach(k=>{const [x,y]=SL[k];units[k]={w:add('unitW',x,y),p:[0,1,2].map(i=>add('unitP',x,y-i*STEP))};
  if(k==='C')units[k].o=add('orange',x,y-STEP);
  // the loading dots live on each unit's own lid, so the unit above covers them like a real lid would
  dots[k]=u2dots(units[k].p);checks[k]=add('check',x+84.3,y-2*STEP+36.65);});
 const odots=add('orangeDots',SL.C[0]+74.08,SL.C[1]-STEP+40.83,'pulse');
 order.forEach(k=>{const [x,y]=SL[k];const c=add(CHIP[k],x+51.2,y-2*STEP-37.9,'chip','chip');const d=document.createElement('i');d.className='dot';c.appendChild(d);chips[k]={el:c,dot:d};});
 const fchip=add('faultChip',311.19,352.42);
 // collapse timing shared by all
 const C0=12.4;
 const life=(k,t0,fault)=>{const u=units[k];const fold=C0+({B:0,A:.12,D:.24,C:.36})[k];
  // floor spot
  track(feet[k],[[t0,{o:0,s:.7}],[t0+.5,{o:1,s:1},EO],[fold+.9,{o:1,s:1}],[fold+1.5,{o:0,s:.8},IO]],'50% 50%');
  // white server lands
  track(u.w,[[t0+.15,{o:0,y:DROP}],[t0+.27,{o:1,y:DROP*.62},'linear'],[t0+.85,{o:1,y:0},EO],[t0+1.6,{o:1}],[t0+2.1,{o:0}]]);
  // validation: the bottom unit turns purple over the white one
  const pv=t0+1.3;
  track(u.p[0],[[pv,{o:0}],[pv+.6,{o:1},IO],[fold+.45,{o:1,y:0}],[fold+1.0,{o:0,y:14},EI]]);
  // more units drop on top
  const u2=t0+2.0,u3=fault?t0+5.6:t0+2.6;
  track(u.p[1],[[u2,{o:0,y:DROP}],[u2+.11,{o:1,y:DROP*.62},'linear'],[u2+.65,{o:1,y:0},EO],[fold+.1,{o:1,y:0}],[fold+.5,{o:0,y:STEP},EI]]);
  track(u.p[2],[[u3,{o:0,y:DROP}],[u3+.11,{o:1,y:DROP*.62},'linear'],[u3+.65,{o:1,y:0},EO],[fold,{o:1,y:0}],[fold+.4,{o:0,y:2*STEP},EI]]);
  // dots on each unit's lid while the agent works; the unit that lands next covers the ones below
  const dEnd=u3+.9;const dk=dots[k];
  track(dk[0],[[pv+.2,{o:0}],[pv+.6,{o:1},IO],[dEnd,{o:1}],[dEnd+.3,{o:0}]]);
  track(dk[1],[[u2+.5,{o:0}],[u2+.8,{o:1},IO],...(fault?[[t0+2.7,{o:1}],[t0+2.9,{o:0}],[t0+5.2,{o:0}],[t0+5.4,{o:1}]]:[]),[dEnd,{o:1}],[dEnd+.3,{o:0}]]);
  track(dk[2],[[u3+.5,{o:0}],[u3+.8,{o:1},IO],[dEnd,{o:1}],[dEnd+.3,{o:0}]]);
  // check mark when it passes
  track(checks[k],[[dEnd+.15,{o:0,s:.4}],[dEnd+.6,{o:1,s:1},'cubic-bezier(.34,1.56,.64,1)'],[fold,{o:1,s:1,y:0}],[fold+.4,{o:0,y:2*STEP,s:1},EI]],'50% 50%');
  // label rides above the stack
  const ch=chips[k];
  track(ch.el,[[t0+.6,{o:0,y:2*STEP+8}],[t0+1.0,{o:1,y:2*STEP},EO],[u2-.25,{o:1,y:2*STEP}],[u2+.2,{o:1,y:STEP},EO],[u3-.25,{o:1,y:STEP}],[u3+.2,{o:1,y:0},EO],[fold-.2,{o:1,y:0}],[fold+.2,{o:0,y:-6},IO]]);
  // label dot: grey while waiting, purple when validated, orange on the fault
  const P='#6b56eb',G='#c4c4cc',O='#e8622a';const lk=[{offset:0,background:G}];const at=(t,c)=>lk.push({offset:Math.min(1,t/T),background:c});
  at(pv,G);at(pv+.4,P);if(fault){at(t0+2.75,P);at(t0+2.95,O);at(t0+5.0,O);at(t0+5.3,P);}at(fold+.2,P);at(fold+.3,G);at(T,G);
  tracks.push([ch.dot,null,lk]);
  if(fault){const f0=t0+2.8,f1=t0+5.0;
   track(u.o,[[f0,{o:0}],[f0+.45,{o:1},IO],[f1,{o:1}],[f1+.35,{o:0},IO]]);
   track(odots,[[f0+.2,{o:0}],[f0+.5,{o:1}],[f1,{o:1}],[f1+.3,{o:0}]]);
   track(glow,[[f0,{o:0,s:.85}],[f0+.8,{o:1,s:1},EO],[f1,{o:1,s:1}],[f1+.8,{o:0,s:.9},IO]],'50% 50%');
   track(out1,[[f0+.15,{o:0,s:.9}],[f0+.6,{o:1,s:1},EO],[f1,{o:1}],[f1+.5,{o:0}]],'50% 50%');
   track(out2,[[f0+.3,{o:0,s:.92}],[f0+.8,{o:1,s:1},EO],[f1,{o:1}],[f1+.5,{o:0}]],'50% 50%');
   track(out3,[[f0+.3,{o:0}],[f0+.8,{o:1},EO],[f1,{o:1}],[f1+.5,{o:0}]]);
   track(cable,[[f0+.5,{o:1,c:'inset(0 100% 100% 0)'}],[f0+1.2,{o:1,c:'inset(0 0% 0% 0)'},IO],[f1,{o:1,c:'inset(0 0% 0% 0)'}],[f1+.5,{o:0,c:'inset(0 0% 0% 0)'}],[T,{o:0,c:'inset(0 100% 100% 0)'}]]);
   track(cube,[[f0+.9,{o:0,x:24,y:14}],[f0+1.5,{o:1,x:0,y:0},EO],[f1+.2,{o:1,x:0,y:0}],[f1+.8,{o:0,x:24,y:14},IO]]);
   track(fchip,[[f0+.4,{o:0,y:8}],[f0+.8,{o:1,y:0},EO],[f1,{o:1,y:0}],[f1+.3,{o:0,y:-6}]]);}
 };
 life('A',.3,false);life('B',1.5,false);life('C',2.7,true);life('D',4.9,false);
 host.prepend(box);
 if(reduce){ // the finished fleet, no motion
  Object.values(units).forEach(u=>u.p.forEach(e=>e.style.opacity=1));Object.values(checks).forEach(e=>e.style.opacity=1);Object.values(feet).forEach(e=>e.style.opacity=1);
  Object.values(chips).forEach(c=>{c.el.style.opacity=1;c.dot.style.background='#6b56eb';});return;}
 const anims=tracks.map(t=>t[1]?build(t):t[0].animate(t[2],{duration:T*1000,iterations:Infinity,fill:'both'}));
 anims.forEach(a=>{a.pause();a.currentTime=0;});
 let started=false;
 const play=()=>anims.forEach(a=>a.play()),stop=()=>anims.forEach(a=>a.pause());
 const begin=()=>{if(started)return;started=true;new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?play():stop()),{threshold:.15}).observe(box);};
 if(document.documentElement.classList.contains('loading')){const prev=window.__c1Go;window.__c1Go=()=>{prev&&prev();begin();};setTimeout(begin,6000);}
 else begin();
 window.__heroAnims=anims;
})();
