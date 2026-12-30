// ---------- hero: a fleet comes online (Figma section "animation 2", 12 frames) ----------
// Built from the storyboard's own parts and following its frames, one server after another:
//  shadow grows on the floor -> a white plate lands -> it rises into a white server -> dots light up on its lid
//  -> a purple unit (with its dots) lands on top -> another one -> the base turns purple -> a check replaces the dots.
// Server 003 fails after its first purple unit (orange, glow, the agent's cube), gets repaired, then finishes.
// Server 004 starts after the repair. The finished fleet holds (client note), then folds back:
//  stacks sink into one unit -> flatten into plates -> only shadows are left -> the loop starts again.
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
@keyframes hpulse{0%,100%{opacity:.35}50%{opacity:1}}
.hero-anim .pulse>img,.hero-anim .ldots>img{animation:hpulse 1s ease-in-out infinite}
.hero-anim .ldots.fill>svg{display:block;width:70px;height:40px}
.hero-anim .ldots{position:absolute;left:62.9px;top:33.9px;width:70px;height:40px}
@keyframes hglow{0%,100%{opacity:.75}50%{opacity:1}}
.hero-anim .breath>img{animation:hglow 1.6s ease-in-out infinite}`;
 document.head.appendChild(css);
 const SZ={unitW:[196,144],unitP:[196,144],slabW:[196,127],slabP:[196,127],orange:[196,179],check:[27,28],dotsLoad:[70,40],orangeDots:[48,28],foot:[221,127],
  out1:[231,134],out2:[358,207],out3:[358,110],glow:[539,426],cable:[171,99],cube:[89,94],faultChip:[117,31],chip:[93,31]};
 const add=(src,x,y,cls,key)=>{const d=document.createElement('div');if(cls)d.className=cls;const im=new Image();im.alt='';im.decoding='async';im.src='assets/hero/'+src+'.svg';
  const [w,h]=SZ[key||src];im.width=w;im.height=h;d.appendChild(im);d.style.left=(x+OX).toFixed(2)+'px';d.style.top=y.toFixed(2)+'px';d.style.width=w+'px';d.style.height=h+'px';
  d.style.opacity=0;box.appendChild(d);return d;};
 const DOTS=await fetch('assets/hero/dotsLoad.svg').then(r=>r.text()).catch(()=>'');
 const fillDots=w=>{const sp=document.createElement('span');sp.className='ldots fill';sp.innerHTML=DOTS;w.appendChild(sp);
  const ps=[...sp.querySelectorAll('path')];const c=p=>{const m=(p.getAttribute('d')||'').match(/M([\d.]+) ([\d.]+)/);return m?[+m[1],+m[2]]:[0,0];};
  ps.sort((a,b)=>{const A=c(a),B=c(b);return (A[0]-B[0])||(A[1]-B[1]);});ps.forEach(p=>p.setAttribute('fill','#3423B4'));return ps;};
 const lidDots=w=>{const sp=document.createElement('span');sp.className='ldots';const im=new Image();im.alt='';im.src='assets/hero/dotsLoad.svg';im.width=70;im.height=40;sp.appendChild(im);w.appendChild(sp);return sp;};
 const grid=new Image();grid.className='grid';grid.alt='';grid.src='assets/hero-grid.svg';box.appendChild(grid);
 // ---- timeline ----
 const EO='cubic-bezier(.16,.84,.3,1)',IO='cubic-bezier(.65,0,.35,1)',EI='cubic-bezier(.55,0,.75,.2)',POP='cubic-bezier(.34,1.56,.64,1)';
 const STEP=34.8, DROP=-46, SLAB=17.3;
 // bottom unit of each server, exactly as in the storyboard
 const SL={A:[-77.7,263.8],B:[132.6,141.5],C:[133.2,384.6],D:[343.5,263.4]};
 const START={A:.2,B:4.7,C:9.2,D:16.9};               // one server at a time: the next starts when the last one passes
 const SHRINK={A:.68,B:.44,C:.23,D:.28};               // shadow sizes in the last frame
 const C0=25.4;                                        // fold starts: about 4 s after the last check
 const T=C0+2.8;                                       // loop length
 const tracks=[];
 const track=(el,keys,origin)=>{if(origin)el.style.transformOrigin=origin;tracks.push([el,keys]);};
 const build=([el,keys])=>{const ks=[...keys].sort((a,b)=>a[0]-b[0]);const st={o:0,y:0,x:0,s:1,sy:1};const frames=[];
  const push=(t,p,e)=>{Object.assign(st,p);const f={offset:Math.min(1,Math.max(0,t/T)),opacity:st.o,transform:`translate(${st.x}px,${st.y}px) scale(${st.s},${st.s*st.sy})`,easing:e||IO};if(st.c!==undefined)f.clipPath=st.c;frames.push(f);};
  if(ks[0][0]>0)push(0,{...ks[0][1]});ks.forEach(([t,p,e])=>push(t,p,e));if(frames[frames.length-1].offset<1)push(T,{});
  return el.animate(frames,{duration:T*1000,iterations:Infinity,fill:'both'});};
 const order=['B','A','D','C']; // back row first
 const feet={},parts={},chips={};
 order.forEach(k=>{const [x,y]=SL[k];feet[k]=add('foot',x-12.9,y+24.9);});
 const glow=add('glow',-38.84,227.04,'breath'),out2=add('out2',51.49,370.17),out1=add('out1',115.33,406.75),out3=add('out3',51.48,467.18);
 const cable=add('cable',262.76,491.23),cube=add('cube',401.37,520.18);
 order.forEach(k=>{const [x,y]=SL[k];const q={};
  q.slabW=add('slabW',x+.1,y+SLAB);q.w=add('unitW',x,y);
  q.p0=add('unitP',x,y);q.slabP=add('slabP',x+.1,y+SLAB);
  q.p1=add('unitP',x,y-STEP);q.d1=fillDots(q.p1);
  if(k==='C'){q.o=add('orange',x,y-STEP);q.od=add('orangeDots',x+74.08,y-STEP+40.83,'pulse');}
  q.p2=add('unitP',x,y-2*STEP);
  q.ck=add('check',x+84.2,y-2*STEP+36.3);parts[k]=q;});
 order.forEach(k=>{const [x,y]=SL[k];const c=add('chip'+k,x+51.2,y-2*STEP-37.9,'chip','chip');const d=document.createElement('i');d.className='dot';c.appendChild(d);chips[k]={el:c,dot:d};});
 const fchip=add('faultChip',311.19,352.42);
 const life=(k,fault)=>{const t0=START[k],q=parts[k],fold=C0+({B:0,A:.1,D:.2,C:.3})[k];
  // 1. a shadow grows where the server will stand
  track(feet[k],[[t0,{o:0,s:.15}],[t0+.3,{o:1,s:.4},EO],[t0+.4,{o:1,s:.4}],[t0+.9,{o:1,s:1},EO],
   [fold+1.6,{o:1,s:1}],[fold+2.1,{o:1,s:SHRINK[k]},IO],[fold+2.35,{o:1,s:SHRINK[k]}],[fold+2.5,{o:0,s:SHRINK[k]*.8}]],'50% 50%');
  // 2. a white plate lands, 3. it rises into a plain grey-white server (no dots yet)
  track(q.slabW,[[t0+.5,{o:0,y:DROP*.6}],[t0+.6,{o:1,y:DROP*.35},'linear'],[t0+.95,{o:1,y:0},EO],[t0+1.25,{o:1}],[t0+1.4,{o:0}]]);
  const u1=t0+2.0;                                   // the purple unit lands: the agent takes the server
  const F0=u1+.7, fillEnd=fault?null:F0+1.3;         // dots fill one by one = validation progress
  const f0=u1+.7+.75, f1=f0+2.2;                     // fault (003 only): an orange dot, then the server turns orange
  const R0=f1+.5, R1=R0+1.3;                         // after the repair the check runs again
  const ok=fault?R1:fillEnd;                         // validation passed
  const u2=ok+.15, done=ok+.75;                      // base turns purple, the top unit lands with the check
  track(q.w,[[t0+1.1,{o:0,sy:.88}],[t0+1.22,{o:1,sy:.9}],[t0+1.55,{o:1,sy:1},EO],[u2+.8,{o:1}],[u2+1.0,{o:0}]],'50% 100%');
  const drop=t=>[[t,{o:0,y:DROP}],[t+.1,{o:1,y:DROP*.62},'linear'],[t+.6,{o:1,y:0},EO]];
  track(q.p1,[...drop(u1),[fold,{o:1,y:0}],[fold+.45,{o:0,y:STEP},EI]]);
  // the dots on the purple lid fill up, left to right
  const W='#ffffff',E='#3423B4',OR='#E8622A',N=q.d1.length;
  q.d1.forEach((d,i)=>{const fr=[{offset:0,fill:E}];const at=(t,c)=>fr.push({offset:Math.min(1,Math.max(0,t/T)),fill:c});
   if(!fault){const t=F0+i*(1.3/N);at(t,E);at(t+.06,W);}
   else{const partial=9;if(i<partial){const t=F0+i*(.75/partial);at(t,E);at(t+.06,W);}
    if(i===partial){at(f0-.02,E);at(f0+.05,OR);}                // the error shows up as one orange dot
    at(R0-.05,fr[fr.length-1].fill);at(R0,E);const t=R0+.1+i*(1.2/N);at(t,E);at(t+.06,W);}
   at(fold+.5,W);at(fold+.55,E);fr.push({offset:1,fill:E});tracks.push([d,null,fr]);});
  // 4. validation passed: the base turns purple and the top unit lands with the check
  track(q.p0,[[u2+.1,{o:0}],[u2+.55,{o:1},IO],[fold+.75,{o:1}],[fold+.95,{o:0}]]);
  track(q.p2,[...drop(u2),[fold,{o:1,y:0}],[fold+.45,{o:0,y:2*STEP},EI]]);
  track(q.ck,[[done,{o:0,s:.4}],[done+.4,{o:1,s:1},POP],[fold,{o:1,s:1,y:0}],[fold+.45,{o:1,s:1,y:2*STEP},EO],
   [fold+.75,{o:1,y:2*STEP}],[fold+1.0,{o:1,y:2*STEP+SLAB},EO],[fold+1.6,{o:1,y:2*STEP+SLAB}],[fold+1.9,{o:0,y:2*STEP+SLAB}]],'50% 50%');
  // fold: the single unit flattens into a plate, then only the shadow is left
  track(q.slabP,[[fold+.7,{o:0}],[fold+.95,{o:1}],[fold+1.6,{o:1,y:0}],[fold+1.9,{o:0,y:6},IO]]);
  // the label rides above the stack
  const ch=chips[k];const Y0=2*STEP+SLAB;
  track(ch.el,[[t0+.7,{o:0,y:Y0+8}],[t0+1.0,{o:1,y:Y0},EO],[t0+1.1,{o:1,y:Y0}],[t0+1.55,{o:1,y:2*STEP},EO],
   [u1-.25,{o:1,y:2*STEP}],[u1+.2,{o:1,y:STEP},EO],[u2-.25,{o:1,y:STEP}],[u2+.2,{o:1,y:0},EO],[fold-.1,{o:1,y:0}],[fold+.25,{o:0,y:-6},IO]]);
  // label dot: grey until it passes, orange with the error, purple when validated
  const P='#6b56eb',G='#c4c4cc',O='#e8622a';const lk=[{offset:0,background:G}];const at=(t,c)=>lk.push({offset:Math.min(1,t/T),background:c});
  if(fault){at(f0,G);at(f0+.15,O);at(R0,O);at(R0+.2,G);}at(ok,G);at(ok+.25,P);at(fold+.2,P);at(fold+.3,G);at(T,G);
  tracks.push([ch.dot,null,lk]);
  if(fault){const g0=f0+.35; // the server turns orange, the agent's cable reaches it, it gets repaired
   track(q.o,[[g0,{o:0}],[g0+.45,{o:1},IO],[f1,{o:1}],[f1+.4,{o:0},IO]]);
   track(q.od,[[g0+.2,{o:0}],[g0+.5,{o:1}],[f1,{o:1}],[f1+.3,{o:0}]]);
   track(glow,[[g0,{o:0,s:.85}],[g0+.8,{o:1,s:1},EO],[f1,{o:1,s:1}],[f1+.8,{o:0,s:.9},IO]],'50% 50%');
   track(out1,[[g0+.15,{o:0,s:.9}],[g0+.6,{o:1,s:1},EO],[f1,{o:1}],[f1+.5,{o:0}]],'50% 50%');
   track(out2,[[g0+.3,{o:0,s:.92}],[g0+.8,{o:1,s:1},EO],[f1,{o:1}],[f1+.5,{o:0}]],'50% 50%');
   track(out3,[[g0+.3,{o:0}],[g0+.8,{o:1},EO],[f1,{o:1}],[f1+.5,{o:0}]]);
   track(cable,[[g0+.5,{o:1,c:'inset(0 100% 100% 0)'}],[g0+1.1,{o:1,c:'inset(0 0% 0% 0)'},IO],[f1,{o:1,c:'inset(0 0% 0% 0)'}],[f1+.5,{o:0,c:'inset(0 0% 0% 0)'}],[T,{o:0,c:'inset(0 100% 100% 0)'}]]);
   track(cube,[[g0+.8,{o:0,x:24,y:14}],[g0+1.3,{o:1,x:0,y:0},EO],[f1+.2,{o:1,x:0,y:0}],[f1+.8,{o:0,x:24,y:14},IO]]);
   track(fchip,[[f0+.1,{o:0,y:8}],[f0+.5,{o:1,y:0},EO],[f1,{o:1,y:0}],[f1+.3,{o:0,y:-6}]]);}
  return done;
 };
 life('A');life('B');life('C',true);life('D');
 host.prepend(box);
 if(reduce){ // the finished fleet, no motion
  Object.values(parts).forEach(q=>{[q.p0,q.p1,q.p2,q.ck].forEach(e=>e.style.opacity=1);});Object.values(feet).forEach(e=>e.style.opacity=1);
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
