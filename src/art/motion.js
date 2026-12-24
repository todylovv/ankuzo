import { requestSceneFrame, cancelSceneFrame } from './sceneClock.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTER_SPAN, CHAPTERS, phaseAt, snapPhase, chapterViewportHeight, advancePhase, travellerPose, deckCardPose, deckCardYaw, aboutScrollRange, aboutScrollOffset } from './motionFacts.js';
import { frameDue, frameClock } from './renderPolicy.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ignoreMobileResize:true});

export function mountArtMotion(root, drawSilk) {
  'use strict';
  const body=root;
  const restoration=history.scrollRestoration;history.scrollRestoration='manual';
  const life=new AbortController();let disposed=false;
  const listen=(target,event,fn,options={})=>target.addEventListener(event,fn,{...options,signal:life.signal});
  const scenes=[...root.querySelectorAll('.scene')];
  const cards=[...root.querySelectorAll('.game-card')];
  const traveller=root.querySelector('.traveller');
  const travellerGame=root.querySelector('.traveller-game');
  const playerCard=traveller.querySelector('.faceit-on-card');
  const flipper=root.querySelector('.flipper');
  const thread=root.querySelector('.thread');
  const paths=[...thread.querySelectorAll('path')];
  const ghost=root.querySelector('.ghost');
  const ambient=root.querySelector('.ambient');
  const progressBar=root.querySelector('.progress i');
  const nav=root.querySelector('#chapter-nav');
  const navLinks=[...nav.querySelectorAll('a')];
  const menu=root.querySelector('.menu-button');
  const next=root.querySelector('.next');
  const counter=root.querySelector('.chapter-count>span');
  const aboutCopy=root.querySelector('.about-copy');
  const heroCopy=root.querySelector('.hero-copy'),archiveCopy=root.querySelector('.archive-copy');
  const travellerFront=traveller.querySelector('.traveller-front'),travellerBack=traveller.querySelector('.traveller-back');
  const names=CHAPTERS, last=names.length-1;
  const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
  const mix=(a,b,t)=>a+(b-a)*t;
  const ease=t=>{t=clamp(t);return t*t*t*(t*(t*6-15)+10)};
  const interval=(v,a,b)=>ease((v-a)/(b-a));
  let scrollWidth=innerWidth, scrollHeight=innerHeight;
  let reduced=root.dataset.quality==='off', active=-1, raf=0, shown=0, previous=0, navigationUntil=0, viewportPosition=scrollY/(scrollHeight*CHAPTER_SPAN);
  let aboutExtent=0,paintAt=0,layoutWidth=0,layoutHeight=0,scrollDriver;
  let lastDeckPhase=-1,deckArtworkRequested=false;
  function prepareDeckArtwork(){
    if(deckArtworkRequested)return;
    deckArtworkRequested=true;
    root.dispatchEvent(new Event('ankuzo:deck-artwork'));
  }
  let deckWarm=0,deckWarmIdle=false;
  const cancelDeckWarm=()=>{
    if(!deckWarm)return;
    if(deckWarmIdle)window.cancelIdleCallback?.(deckWarm);
    else clearTimeout(deckWarm);
    deckWarm=0;
  };
  function scheduleDeckWarm(){
    if(deckArtworkRequested||reduced||deckWarm)return;
    const run=()=>{deckWarm=0;if(!reduced&&!deckArtworkRequested)prepareDeckArtwork();};
    if(typeof window.requestIdleCallback==='function'){
      deckWarmIdle=true;deckWarm=window.requestIdleCallback(run,{timeout:1200});
    }else{
      deckWarmIdle=false;deckWarm=window.setTimeout(run,450);
    }
  }
  const warmOnIntent=()=>{if(reduced)return;cancelDeckWarm();prepareDeckArtwork();};
  for(const type of ['wheel','touchstart','keydown'])listen(window,type,warmOnIntent,{passive:true,once:true});
  const warmAfterIntro=()=>{if((Number(root.dataset.phase)||0)<1.8)scheduleDeckWarm();};
  if(document.body.classList.contains('intro-pending'))document.addEventListener('ankuzo:intro-complete',warmAfterIntro,{once:true,signal:life.signal});
  else warmAfterIntro();
  function measureAbout(){
    aboutExtent=!reduced&&innerWidth<=760?aboutScrollRange(aboutCopy.offsetTop,aboutCopy.offsetHeight,innerHeight):0;
    root.style.setProperty('--about-overflow',`${aboutExtent}px`);
    root.querySelector('.scroll-track').lastElementChild.style.height=`${innerHeight+aboutExtent}px`;
    queue();
  }
  const aboutObserver=new ResizeObserver(measureAbout);aboutObserver.observe(aboutCopy);
  // A deterministic development-only timeline makes individual transition frames inspectable.
  let reviewPhase=null, reviewPanel=null;
  if(import.meta.env.DEV && new URLSearchParams(location.search).has('motion-review')){
    reviewPhase=Number(new URLSearchParams(location.search).get('motion-review'))||0;
    reviewPanel=document.createElement('div');reviewPanel.className='motion-review';
    reviewPanel.style.cssText='position:fixed;bottom:6px;left:44%;z-index:300;background:#100c12;padding:6px;font:12px Arial;color:white';
    reviewPanel.innerHTML='<label>Кадр <input aria-label="Фаза анимации" type="number" min="0" max="4" step="0.01" style="width:70px"></label>';
    reviewPanel.querySelector('input').value=String(reviewPhase);root.append(reviewPanel);
    listen(reviewPanel.querySelector('input'),'input',event=>{reviewPhase=clamp(Number(event.target.value),0,last);cancelSceneFrame(raf);render();});
  }
  root.style.setProperty('--chapter-span', `${scrollHeight*CHAPTER_SPAN}px`);
  // Four paths have the same cubic topology. Their interpolation is pure in scroll position.
  const threadShapes=[
    [650,420, 580,480,650,650,510,670, 400,690,330,600,260,660, 160,750,140,820,30,810, -30,810,-50,790,-100,770],
    [-100,700, 120,900,150,400,320,430, 450,250,550,220,620,280, 750,300,780,400,920,430, 1030,430,1030,500,1100,480],
    [-100,395, 200,370,320,430,400,390, 490,360,460,250,390,310, 310,380,550,390,700,240, 850,220,1000,280,1100,290],
    [-100,700, 100,730,230,720,280,650, 430,580,320,480,250,550, 150,610,180,790,310,780, 560,780,860,850,1100,800]
  ];
  const mobileShapes=[
    [-100,760, 150,850,300,810,490,700, 640,620,580,450,650,420, 780,450,760,590,900,620, 1000,660,1000,690,1100,730],
    [-100,740, 120,880,200,650,320,610, 450,460,550,470,620,540, 750,570,780,610,920,640, 1030,650,1030,700,1100,720],
    [-100,490, 140,450,300,550,450,500, 620,440,500,340,430,410, 350,480,620,500,750,570, 850,590,1000,580,1100,560],
    [-100,250, 100,280,230,350,400,320, 580,300,500,170,400,200, 220,240,290,360,520,370, 700,390,860,450,1100,420]
  ];
  threadShapes.splice(3,0,[-100,200, 130,180,340,180,500,220, 550,240,560,280,620,260, 700,260,850,500,980,480, 1030,480,1050,510,1100,500]);
  mobileShapes.splice(3,0,[-100,400, 100,390,150,350,240,360, 300,370,350,400,400,420, 520,440,700,550,940,570, 1030,580,1050,600,1100,610]);
  function pathString(points){let d=`M ${points[0]} ${points[1]}`;for(let i=2;i<points.length;i+=6)d+=` C ${points.slice(i,i+6).join(' ')}`;return d}
  function visibility(g,i){return 1-interval(Math.abs(g-i),.08,.40)}
  function setActive(index){
    if(active===index)return;
    active=index;body.dataset.chapter=names[index];
    navLinks.forEach((a,i)=>i===index?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    counter.textContent=String(index+1).padStart(2,'0');
    next.href=`#${reduced?'view-':''}${names[Math.min(index+1,last)]}`;
    const nextTitles=['Моя колода','Статистика','PlayStation','Обо мне'];
    next.innerHTML=`<span class="next-caption">${index===last?'Вернуться':'Далее'}</span><span class="next-title">${index===last?'К началу':nextTitles[index]}</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="${index===last?'M12 19V5m-6 6 6-6 6 6':'M12 5v14m-6-6 6 6 6-6'}"/></svg>`;
    if(index===last)next.href=reduced?'#view-home':'#home';
  }
  function render(timestamp=performance.now()){
    const started=performance.now();
    raf=0;
    if(disposed)return;
    if(!reduced&&!frameDue(timestamp,paintAt,60)){queue();return;}
    paintAt=frameClock(timestamp,paintAt,60);
    if(root.querySelector('dialog[open]')){previous=0;return;}
    if(reduced){
      body.dataset.motionBusy='false';
      const closest=scenes.reduce((best,el,i)=>Math.abs(el.getBoundingClientRect().top)<best.distance?{index:i,distance:Math.abs(el.getBoundingClientRect().top)}:best,{index:0,distance:Infinity});
      if(closest.index===1)prepareDeckArtwork();
      setActive(closest.index);return;
    }
    const w=innerWidth,h=innerHeight,mobile=w<=760;
    const resized=w!==layoutWidth||h!==layoutHeight;
    viewportPosition=scrollY/(scrollHeight*CHAPTER_SPAN);
    const q=phaseAt(scrollY,scrollHeight);
    const target=reviewPhase??q;
    const dt=previous?Math.min(50,timestamp-previous):16;previous=timestamp;
    // Time-based catch-up stays short even after a fast wheel or touch fling.
    shown=reviewPhase===null?advancePhase(shown,target,dt,timestamp<navigationUntil?6:4):target;
    if(Math.abs(shown-target)<.0002)shown=target;
    // Decoration keeps moving, while the foreground gets priority during catch-up.
    const busy=String(Math.abs(shown-target)>.0001);
    if(body.dataset.motionBusy!==busy){body.dataset.motionBusy=busy;body.dispatchEvent(new Event('ankuzo:motion-activity'));}
    const g=shown;
    if((target>=.12&&target<=1.72)||(g>=.12&&g<=1.72))prepareDeckArtwork();
    const tail=mobile?aboutScrollOffset(scrollY,scrollHeight,aboutExtent):0;
    aboutCopy.style.transform=`translateY(${-tail}px)`;
    setActive(clamp(Math.round(g),0,last));
    body.dataset.phase=g.toFixed(3);
    scenes.forEach((el,i)=>{
      let opacity=visibility(g,i);const offset=i===1?0:(i-g)*(mobile?34:65);
      if(i===0)opacity=1-interval(g,.12,.59);
      if(i===1)opacity=interval(g,.15,.73)*(1-interval(g,1.22,1.73));
      if(i===3)opacity=interval(g,2.24,2.86)*(1-interval(g,3.20,3.76));
      el.style.opacity=opacity.toFixed(4);
      el.style.visibility=opacity===0?'hidden':'visible';
      el.style.transform=`translate3d(0,${offset}px,0)`;
      const inert=Math.round(g)!==i||opacity<.75;
      if(el.inert!==inert){el.inert=inert;el.setAttribute('aria-hidden',String(inert));}
    });
    heroCopy.style.opacity=visibility(g,0).toFixed(4);
    archiveCopy.style.opacity=visibility(g,1).toFixed(4);
    const travelIn=interval(g,1.04,1.20);
    const deckPhase=Math.min(g,1.72);
    if(resized||deckPhase!==lastDeckPhase){
      cards.forEach((el,i)=>{
        const pose=deckCardPose(deckPhase,w,h,i);
        if(resized){
          el.style.left='0';el.style.top='0';el.style.width=`${pose.width}px`;
          el.style.zIndex=String([2,6,5,4,3][i]);
        }
        el.style.transform=`translate3d(${pose.x*w}px,${pose.y*h}px,0) translate(-50%,-50%) rotate(${pose.rotate}deg) rotateY(${deckCardYaw(deckPhase,i)}deg)`;
        el.style.opacity=i===1&&travelIn===1?'0':'1';
      });
      lastDeckPhase=deckPhase;
    }
    traveller.style.opacity=travelIn.toFixed(4);
    const pose=travellerPose(g,w,h);
    if(traveller.style.width!==`${pose.width}px`)traveller.style.width=`${pose.width}px`;
    traveller.style.left='0';traveller.style.top='0';
    traveller.style.transform=`translate3d(${pose.x*w}px,${pose.y*h}px,0) translate(-50%,-50%) rotate(${pose.rotate}deg) scale(${pose.scale})`;
    traveller.style.setProperty('--faceit-scale',String(pose.scale));
    flipper.style.transform=`rotateY(${pose.flip}deg)`;
    travellerFront.style.visibility=pose.flip<90?'visible':'hidden';
    travellerBack.style.visibility=pose.flip>90?'visible':'hidden';
    travellerGame.style.opacity=(1-interval(g,1.35,1.98)).toFixed(3);
    playerCard.style.opacity=interval(g,1.55,1.98).toFixed(3);
    const cardHidden=Math.abs(g-2)>.15;traveller.inert=cardHidden;traveller.setAttribute('aria-hidden',String(cardHidden));
    if(!drawSilk){
      const shapes=mobile?mobileShapes:threadShapes,a=Math.min(threadShapes.length-2,Math.floor(g)),t=g-a;
      const d=pathString(shapes[a].map((n,i)=>mix(n,shapes[a+1][i],t)));paths.forEach(p=>p.setAttribute('d',d));
    }
    ghost.style.transform='none';
    ghost.style.opacity='1';
    ambient.style.transform=`translateX(${mix(0,-15,g/last)}%)`;
    progressBar.style.transform=`scaleX(${q/last})`;
    drawSilk?.(g,w,h);
    layoutWidth=w;layoutHeight=h;
    body.dataset.frameMs=(performance.now()-started).toFixed(2);
    if(Math.abs(shown-target)>.0001)queue();
  }
  function queue(){if(!disposed&&!raf)raf=requestSceneFrame(render)}
  function setMode(off,preserve=true){
    scrollDriver?.getTween(true)?.kill?.();
    const current=Math.max(0,active);reduced=off;paintAt=0;layoutWidth=0;body.classList.toggle('motion-off',off);
    navLinks.forEach((a,i)=>a.href=`#${off?'view-':''}${names[i]}`);
    root.querySelector('.brand').href=off?'#view-home':'#home';
    root.querySelector('[data-jump]').href=off?'#view-games':'#games';
    scenes.forEach(el=>{el.inert=false;el.style.visibility='';el.setAttribute('aria-hidden','false')});
    root.querySelector('.about-copy').style.transform='';
    if(off)cards.forEach((el,i)=>{
      const mobile=innerWidth<=760;
      el.style.left='50%';el.style.top=mobile?'61%':'57%';el.style.width='';el.style.opacity='1';
      el.style.transform=`translate(calc(-50% + ${(i-2)*(mobile?innerWidth*.145:innerWidth*.15)}px),-50%) rotate(${(i-2)*8}deg)`;
    });
    active=-1;
    if(preserve)root.querySelector(`#${off?'view-':''}${names[current]}`).scrollIntoView({behavior:'instant'});
    measureAbout();
    scrollDriver?.refresh();
    queue();
  }
  listen(root,'click',e=>{const link=e.target.closest('a[href^="#"]');if(link&&names.some(name=>link.hash===`#${name}`))navigationUntil=performance.now()+2500;});
  listen(root,'ankuzo:quality-change',e=>{const off=e.detail==='off';if(off!==reduced)setMode(off);else queue()});
  listen(menu,'click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
  listen(nav,'click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}});
  listen(document,'keydown',e=>{if(e.key==='Escape'){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}});

  listen(root.querySelector('dialog'),'close',queue);
  scrollDriver=ScrollTrigger.create({
    start:0,
    // The mobile profile's extra reading space is outside the snapping timeline.
    end:()=>last*scrollHeight*CHAPTER_SPAN,
    onUpdate:queue,onRefresh:queue,
    snap:{
      snapTo:(value,self)=>reduced||reviewPhase!==null||root.querySelector('dialog[open]')||document.body.classList.contains('intro-pending')?value:snapPhase(value*last,self.direction)/last,
      inertia:false,delay:.16,duration:{min:.18,max:.4},ease:'power2.out'
    }
  });
  listen(window,'resize',()=>{
    const nextHeight=chapterViewportHeight(scrollWidth,scrollHeight,innerWidth,innerHeight,ScrollTrigger.isTouch>0);
    const changed=nextHeight!==scrollHeight;
    scrollWidth=innerWidth;scrollHeight=nextHeight;
    root.style.setProperty('--chapter-span',`${scrollHeight*CHAPTER_SPAN}px`);
    measureAbout();
    if(reduced)setMode(true,false);
    else if(changed){scrollDriver.getTween(true)?.kill?.();window.scrollTo({top:viewportPosition*scrollHeight*CHAPTER_SPAN,behavior:'instant'});scrollDriver.refresh();}
    queue();
  });
  // The final mobile profile keeps reading after the snapping timeline has ended.
  listen(window,'scroll',queue,{passive:true});
  listen(window,'pageshow',queue);document.fonts.ready.then(queue);
  listen(root.querySelector('.skip'),'click',event=>{
    event.preventDefault();
    const games=root.querySelector('#games'),view=root.querySelector('#view-games');
    if(reduced)view?.scrollIntoView({behavior:'instant'});
    else if(location.hash==='#games')games?.scrollIntoView({behavior:'instant'});
    else location.hash='#games';
    let tries=0;
    const focusView=()=>{
      if(!view)return;
      if(!view.inert||tries++>=30)view.focus({preventScroll:true});
      else window.setTimeout(focusView,80);
    };
    focusView();
  });
  setMode(reduced,false);
  // Keep links from the previous archive usable after the redesign.
  const psnDirect=/\/playstation\/?$/.test(location.pathname)||new URLSearchParams(location.search).has('playstation');
  const initialName=psnDirect?'playstation':location.hash.slice(1).replace(/^view-/, '').split('/')[0];
  if(names.includes(initialName)){
    root.querySelector(`#${reduced?'view-':''}${initialName}`).scrollIntoView({behavior:'instant'});
    if(location.hash.includes('/'))history.replaceState(null,'',`#${reduced?'view-':''}${initialName}`);
  }
  shown=phaseAt(scrollY,scrollHeight);
  render();
    return ()=>{disposed=true;life.abort();cancelDeckWarm();scrollDriver.kill();aboutObserver.disconnect();cancelSceneFrame(raf);reviewPanel?.remove();root.classList.remove('motion-off');delete body.dataset.motionBusy;history.scrollRestoration=restoration;};
}
