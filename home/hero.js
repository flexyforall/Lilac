// ---------- hero: one fleet, from empty floor to four validated servers (Figma section "animation 2", 12 frames) ----------
// Each storyboard frame is a picture of the whole scene; the next frame fades in over the last one,
// so what stays the same never moves and only what changes appears or goes.
// Client note: the finished state (all four servers validated) holds longer before the loop starts again.
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const MOB=matchMedia('(max-width:767px)').matches;
 const root=MOB?document.getElementById('m'):document;
 const old=root&&root.querySelector(MOB?'[data-node-id="1693:1852"]':'[data-node-id="1506:4058"]');
 const host=root&&root.querySelector(MOB?'[data-node-id="819:21"]':'[data-node-id="607:15905"]');
 if(!old||!host)return;
 old.style.display='none';
 // the scene is drawn on a 910 x 780 board; desktop places it where the Figma hero has it, mobile scales it into the visual
 const S=MOB?.44:1;
 const box=document.createElement('div');box.className='hero-anim';box.setAttribute('aria-hidden','true');
 Object.assign(box.style,MOB?{left:((351-760*S)/2-20*S).toFixed(1)+'px',top:(-29*S).toFixed(1)+'px'}:{left:'587px',top:'74px'});
 box.style.setProperty('--s',S);
 const css=document.createElement('style');css.textContent=`
.hero-anim{position:absolute;width:910px;height:780px;transform:scale(var(--s));transform-origin:0 0;pointer-events:none;z-index:0}
.hero-anim img{position:absolute;inset:0;width:910px;height:780px;display:block;opacity:0;transition:opacity .45s cubic-bezier(.4,0,.2,1)}
.hero-anim img.grid,.hero-anim img.on{opacity:1}
.hero-anim img.off{opacity:0;transition:opacity .3s ease .45s}`;
 document.head.appendChild(css);
 const grid=new Image();grid.className='grid';grid.alt='';grid.src='assets/hero-grid.svg';box.appendChild(grid);
 const N=12,fr=[];for(let i=1;i<=N;i++){const im=new Image();im.alt='';im.decoding='async';im.src='assets/hero-'+String(i).padStart(2,'0')+'.svg';box.appendChild(im);fr.push(im);}
 host.prepend(box);
 // how long each frame stays on screen, ms. Frame 6 is the fault, frame 9 is the finished fleet.
 const HOLD=[900,900,900,1000,1000,1900,1000,1000,4200,700,700,1000];
 if(reduce){fr[8].classList.add('on');return;}
 let k=-1,timer=0,run=false,started=false;
 const show=i=>{const prev=k;k=i;fr[i].classList.remove('off');fr[i].style.zIndex=2;fr[i].classList.add('on');
  if(prev>=0&&prev!==i){fr[prev].style.zIndex=1;fr[prev].classList.add('off');fr[prev].classList.remove('on');}
  fr.forEach((e,j)=>{if(j!==i&&j!==prev){e.classList.remove('on','off');e.style.zIndex=0;}});};
 const step=()=>{if(!run)return;show((k+1)%N);timer=setTimeout(step,HOLD[k]);};
 const go=()=>{if(run)return;run=true;clearTimeout(timer);if(k<0){show(0);timer=setTimeout(step,HOLD[0]);}else timer=setTimeout(step,HOLD[k]);};
 const stop=()=>{run=false;clearTimeout(timer);};
 // start once the loader has handed over, pause while the hero is off screen
 const begin=()=>{started=true;new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?go():stop()),{threshold:.15}).observe(box);};
 fr[0].classList.add('on');k=0;
 if(document.documentElement.classList.contains('loading')){const prev=window.__c1Go;window.__c1Go=()=>{prev&&prev();if(!started)begin();};
  // safety: if the loader hook never fires, start anyway
  setTimeout(()=>{if(!started)begin();},6000);}
 else begin();
})();
