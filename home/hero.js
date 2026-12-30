// ---------- hero: a fleet comes online (Figma section "animation 2") ----------
// Each server is built block by block, and every block goes through the same three steps:
//   a grey block appears -> it turns purple -> the dots on its lid fill up (the agent validating it).
// Only when the third block's dots are full does the check appear.
// The servers run in parallel, each one block behind the one before it: while server 002 gets its first grey
// block, server 001's first block is turning purple and filling its dots, and so on.
// Server 003 fails on its second block (an orange dot, then the server turns orange), the agent repairs it,
// the dots fill again and it finishes. Server 004 starts once 003 is repaired. The finished fleet holds a few
// seconds (client note), then folds back: stacks sink into one block, flatten into plates, only shadows stay.
(async()=>{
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
.hero-anim .ldots{position:absolute;left:62.9px;top:33.9px;width:70px;height:40px}
.hero-anim .ldots>svg{display:block;width:70px;height:40px}
@keyframes hpulse{0%,100%{opacity:.35}50%{opacity:1}}
.hero-anim .pulse>img{animation:hpulse 1s ease-in-out infinite}
@keyframes hglow{0%,100%{opacity:.75}50%{opacity:1}}
.hero-anim .breath>img{animation:hglow 1.6s ease-in-out infinite}`;
 document.head.appendChild(css);
 const DOTS=await fetch('assets/hero/dotsLoad.svg').then(r=>r.text()).catch(()=>'');
 const SZ={unitW:[196,144],unitP:[196,144],slabW:[196,127],slabP:[196,127],orange:[196,179],check:[27,28],orangeDots:[48,28],foot:[221,127],
  out1:[231,134],out2:[358,207],out3:[358,110],glow:[539,426],cable:[171,99],cube:[89,94],faultChip:[117,31],chip:[93,31]};
 const add=(src,x,y,cls,key)=>{const d=document.createElement('div');if(cls)d.className=cls;const im=new Image();im.alt='';im.decoding='async';im.src='assets/hero/'+src+'.svg';
  const [w,h]=SZ[key||src];im.width=w;im.height=h;d.appendChild(im);d.style.left=(x+OX).toFixed(2)+'px';d.style.top=y.toFixed(2)+'px';d.style.width=w+'px';d.style.height=h+'px';
  d.style.opacity=0;box.appendChild(d);return d;};
 // the lid dots, inlined so each dot can fill on its own (left to right)
 const EMPTY='#3423B4',FULL='#ffffff',ERR='#E8622A';
 const lidDots=w=>{const sp=document.createElement('span');sp.className='ldots';sp.innerHTML=DOTS;w.appendChild(sp);
  const ps=[...sp.querySelectorAll('path')];const c=p=>{const m=(p.getAttribute('d')||'').match(/M([\d.]+) ([\d.]+)/);return m?[+m[1],+m[2]]:[0,0];};
  ps.sort((a,b)=>{const A=c(a),B=c(b);return (A[0]-B[0])||(A[1]-B[1]);});ps.forEach(p=>p.setAttribute('fill',EMPTY));return ps;};
 const grid=new Image();grid.className='grid';grid.alt='';grid.src='assets/hero-grid.svg';box.appendChild(grid);
 // ---- timing ----
 const EO='cubic-bezier(.16,.84,.3,1)',IO='cubic-bezier(.65,0,.35,1)',EI='cubic-bezier(.55,0,.75,.2)',POP='cubic-bezier(.34,1.56,.64,1)';
 const STEP=34.8, DROP=-46, SLAB=17.3;
 // one block: lands grey (.0-.6), stays grey (.6-.9), turns purple (.9-1.3), dots fill (1.35-2.25)
 const B=2.3, GREY=.9, FILL0=1.35, FILLD=.9;
 const SL={A:[-77.7,263.8],B:[132.6,141.5],C:[133.2,384.6],D:[343.5,263.4]};
 const SHRINK={A:.68,B:.44,C:.23,D:.28};
 const sA=.8, sB=sA+B, sC=sB+B;                        // each server one block behind the one before
 const faultAt=sC+B+FILL0+.5, fixAt=faultAt+2.4;        // 003: error on its second block, then repair
 const sD=fixAt;                                        // 004 starts once 003 is repaired
 const START={A:sA,B:sB,C:sC,D:sD};
 const lastDone=sD+3*B+.4;
 const C0=lastDone+4;                                   // the finished fleet holds ~4 s
 const T=C0+2.8;
 const tracks=[];
 const track=(el,keys,origin)=>{if(origin)el.style.transformOrigin=origin;tracks.push([el,keys]);};
 const build=([el,keys])=>{const ks=[...keys].sort((a,b)=>a[0]-b[0]);const st={o:0,y:0,x:0,s:1,sy:1};const frames=[];
  const push=(t,p,e)=>{Object.assign(st,p);const f={offset:Math.min(1,Math.max(0,t/T)),opacity:st.o,transform:`translate(${st.x}px,${st.y}px) scale(${st.s},${st.s*st.sy})`,easing:e||IO};if(st.c!==undefined)f.clipPath=st.c;frames.push(f);};
  if(ks[0][0]>0)push(0,{...ks[0][1]});ks.forEach(([t,p,e])=>push(t,p,e));if(frames[frames.length-1].offset<1)push(T,{});
  return el.animate(frames,{duration:T*1000,iterations:Infinity,fill:'both'});};
 const fillTrack=(dots,steps)=>{ // steps: [[t, i0, i1, colour, duration]] fills dots i0..i1-1 one by one
  dots.forEach((d,i)=>{const fr=[{offset:0,fill:EMPTY}];const at=(t,c)=>fr.push({offset:Math.min(1,Math.max(0,t/T)),fill:c});
   steps.forEach(([t,a,b,c,dur])=>{if(i>=a&&i<b){const ti=t+(i-a)*(dur/(b-a));at(ti,fr[fr.length-1].fill);at(ti+.05,c);}});
   fr.push({offset:1,fill:fr[fr.length-1].fill});tracks.push([d,null,fr]);});};
 const order=['B','A','D','C']; // back row first
 const feet={},parts={},chips={};
 order.forEach(k=>{const [x,y]=SL[k];feet[k]=add('foot',x-12.9,y+24.9);});
 const glow=add('glow',-38.84,227.04,'breath'),out2=add('out2',51.49,370.17),out1=add('out1',115.33,406.75),out3=add('out3',51.48,467.18);
 const cable=add('cable',262.76,491.23),cube=add('cube',401.37,520.18);
 order.forEach(k=>{const [x,y]=SL[k];const q={w:[],p:[],d:[]};
  q.slab=add('slabW',x+.1,y+SLAB);
  for(let i=0;i<3;i++){q.w[i]=add('unitW',x,y-i*STEP);q.p[i]=add('unitP',x,y-i*STEP);q.d[i]=lidDots(q.p[i]);
   if(k==='C'&&i===1){q.o=add('orange',x,y-STEP);q.od=add('orangeDots',x+74.08,y-STEP+40.83,'pulse');}}
  q.slabP=add('slabP',x+.1,y+SLAB);q.ck=add('check',x+84.2,y-2*STEP+36.3);parts[k]=q;});
 order.forEach(k=>{const [x,y]=SL[k];const c=add('chip'+k,x+51.2,y-2*STEP-37.9,'chip','chip');const d=document.createElement('i');d.className='dot';c.appendChild(d);chips[k]={el:c,dot:d};});
 const fchip=add('faultChip',311.19,352.42);
 const life=(k,fault)=>{const s=START[k],q=parts[k],fold=C0+({B:0,A:.1,D:.2,C:.3})[k];
  // when each block starts; on 003 the third block waits for the repair
  const b=[s,s+B,fault?fixAt+1.4:s+2*B];const done=b[2]+B+.1;
  // shadow grows where the server will stand
  track(feet[k],[[s-.8,{o:0,s:.15}],[s-.5,{o:1,s:.4},EO],[s-.4,{o:1,s:.4}],[s+.1,{o:1,s:1},EO],
   [fold+1.6,{o:1,s:1}],[fold+2.1,{o:1,s:SHRINK[k]},IO],[fold+2.35,{o:1,s:SHRINK[k]}],[fold+2.5,{o:0,s:SHRINK[k]*.8}]],'50% 50%');
  for(let i=0;i<3;i++){const t=b[i];
   // 1. a grey block appears: the first one rises out of a plate, the next ones land on top
   if(i===0){track(q.slab,[[t-.3,{o:0,y:DROP*.5}],[t-.2,{o:1,y:DROP*.3},'linear'],[t+.1,{o:1,y:0},EO],[t+.3,{o:1}],[t+.4,{o:0}]]);
    track(q.w[0],[[t+.2,{o:0,sy:.88}],[t+.3,{o:1,sy:.9}],[t+.6,{o:1,sy:1},EO],[t+1.4,{o:1}],[t+1.5,{o:0}]],'50% 100%');}
   else track(q.w[i],[[t,{o:0,y:DROP}],[t+.1,{o:1,y:DROP*.62},'linear'],[t+.6,{o:1,y:0},EO],[t+1.4,{o:1}],[t+1.5,{o:0}]]);
   // 2. it turns purple (the purple block sits exactly over the grey one)
   const sink=i===0?{o:0,y:14}:{o:0,y:i*STEP};
   track(q.p[i],i===0?[[t+GREY,{o:0}],[t+GREY+.4,{o:1},IO],[fold+.75,{o:1,y:0}],[fold+.95,sink,IO]]:[[t+GREY,{o:0}],[t+GREY+.4,{o:1},IO],[fold,{o:1,y:0}],[fold+.45,{o:1,y:i*STEP},EI],[fold+.47,{o:0,y:i*STEP}]]);}
  // 3. the dots on each block fill up, left to right
  fillTrack(q.d[0],[[b[0]+FILL0,0,16,FULL,FILLD]]);
  if(!fault)fillTrack(q.d[1],[[b[1]+FILL0,0,16,FULL,FILLD]]);
  else fillTrack(q.d[1],[[b[1]+FILL0,0,9,FULL,.5],[faultAt-.35,9,10,ERR,.05],[fixAt+.2,0,16,EMPTY,.01],[fixAt+.35,0,16,FULL,.9]]);
  fillTrack(q.d[2],[[b[2]+FILL0,0,16,FULL,FILLD]]);
  // before the fold the dots of the lower blocks go out, so nothing shows through while the stack sinks
  for(let i=0;i<2;i++){const box=q.d[i][0].closest('.ldots');const o=x=>Math.min(1,Math.max(0,x/T));tracks.push([box,null,[{offset:0,opacity:1},{offset:o(fold-.35),opacity:1},{offset:o(fold-.05),opacity:0},{offset:o(T-.05),opacity:0},{offset:1,opacity:1}]]);}
  // 4. only then the check appears, in place of the top block's dots
  const top=q.d[2][0].closest('.ldots');tracks.push([top,null,[{offset:0,opacity:1},{offset:Math.min(1,done/T),opacity:1},{offset:Math.min(1,(done+.25)/T),opacity:0},{offset:Math.min(1,(T-.05)/T),opacity:0},{offset:1,opacity:1}]]);
  track(q.ck,[[done,{o:0,s:.4}],[done+.4,{o:1,s:1},POP],[fold,{o:1,s:1,y:0}],[fold+.45,{o:1,s:1,y:2*STEP},EO],
   [fold+.75,{o:1,y:2*STEP}],[fold+1.0,{o:1,y:2*STEP+SLAB},EO],[fold+1.6,{o:1,y:2*STEP+SLAB}],[fold+1.9,{o:0,y:2*STEP+SLAB}]],'50% 50%');
  // fold: one block flattens into a plate, then only the shadow is left
  track(q.slabP,[[fold+.7,{o:0}],[fold+.95,{o:1}],[fold+1.6,{o:1,y:0}],[fold+1.9,{o:0,y:6},IO]]);
  // the label rides above the top block
  const ch=chips[k];const Y0=2*STEP+SLAB;
  track(ch.el,[[s-.15,{o:0,y:Y0+8}],[s+.15,{o:1,y:Y0},EO],[s+.25,{o:1,y:Y0}],[s+.6,{o:1,y:2*STEP},EO],
   [b[1]-.3,{o:1,y:2*STEP}],[b[1]+.15,{o:1,y:STEP},EO],[b[2]-.3,{o:1,y:STEP}],[b[2]+.15,{o:1,y:0},EO],[fold-.1,{o:1,y:0}],[fold+.25,{o:0,y:-6},IO]]);
  // label dot: grey while working, orange with the error, purple once it passes
  const P='#6b56eb',G='#c4c4cc',O='#e8622a';const lk=[{offset:0,background:G}];const at=(t,c)=>lk.push({offset:Math.min(1,t/T),background:c});
  if(fault){at(faultAt-.3,G);at(faultAt-.15,O);at(fixAt,O);at(fixAt+.2,G);}at(done,G);at(done+.25,P);at(fold+.2,P);at(fold+.3,G);at(T,G);
  tracks.push([ch.dot,null,lk]);
  if(fault){const g0=faultAt,f1=fixAt; // the server turns orange, the agent's cable reaches it, it gets repaired
   track(q.o,[[g0,{o:0}],[g0+.45,{o:1},IO],[f1-.2,{o:1}],[f1+.2,{o:0},IO]]);
   track(q.od,[[g0+.2,{o:0}],[g0+.5,{o:1}],[f1-.2,{o:1}],[f1+.1,{o:0}]]);
   track(glow,[[g0,{o:0,s:.85}],[g0+.8,{o:1,s:1},EO],[f1-.2,{o:1,s:1}],[f1+.6,{o:0,s:.9},IO]],'50% 50%');
   track(out1,[[g0+.15,{o:0,s:.9}],[g0+.6,{o:1,s:1},EO],[f1-.2,{o:1}],[f1+.3,{o:0}]],'50% 50%');
   track(out2,[[g0+.3,{o:0,s:.92}],[g0+.8,{o:1,s:1},EO],[f1-.2,{o:1}],[f1+.3,{o:0}]],'50% 50%');
   track(out3,[[g0+.3,{o:0}],[g0+.8,{o:1},EO],[f1-.2,{o:1}],[f1+.3,{o:0}]]);
   track(cable,[[g0+.5,{o:1,c:'inset(0 100% 100% 0)'}],[g0+1.1,{o:1,c:'inset(0 0% 0% 0)'},IO],[f1-.2,{o:1,c:'inset(0 0% 0% 0)'}],[f1+.3,{o:0,c:'inset(0 0% 0% 0)'}],[T,{o:0,c:'inset(0 100% 100% 0)'}]]);
   track(cube,[[g0+.8,{o:0,x:24,y:14}],[g0+1.3,{o:1,x:0,y:0},EO],[f1,{o:1,x:0,y:0}],[f1+.6,{o:0,x:24,y:14},IO]]);
   track(fchip,[[g0-.1,{o:0,y:8}],[g0+.3,{o:1,y:0},EO],[f1-.2,{o:1,y:0}],[f1+.1,{o:0,y:-6}]]);}
 };
 life('A');life('B');life('C',true);life('D');
 host.prepend(box);
 if(reduce){ // the finished fleet, no motion
  Object.values(parts).forEach(q=>{[...q.p,q.ck].forEach(e=>e.style.opacity=1);q.d.flat().forEach(p=>p.setAttribute('fill',FULL));q.d[2][0].closest('.ldots').style.opacity=0;});Object.values(feet).forEach(e=>e.style.opacity=1);
  Object.values(chips).forEach(c=>{c.el.style.opacity=1;c.dot.style.background='#6b56eb';});return;}
 const anims=tracks.map(t=>t[1]?build(t):t[0].animate(t[2],{duration:T*1000,iterations:Infinity,fill:'both'}));
 anims.forEach(a=>{a.pause();a.currentTime=0;});
 let started=false;
 const play=()=>anims.forEach(a=>a.play()),stop=()=>anims.forEach(a=>a.pause());
 const begin=()=>{if(started)return;started=true;new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?play():stop()),{threshold:.15}).observe(box);};
 if(document.documentElement.classList.contains('loading')){const prev=window.__c1Go;window.__c1Go=()=>{prev&&prev();begin();};setTimeout(begin,6000);}
 else begin();
 window.__heroAnims=anims;window.__heroT={T,sA,sB,sC,sD,faultAt,fixAt,C0};
})();
