import { requestSceneFrame, cancelSceneFrame } from './sceneClock.js';
import { travellerPose } from './motionFacts.js';
import { connectThread, fibreOffset, silkStrokeRuns, traceCubicPath, silkHighlight, silkEnergyGain } from './silkGeometry.js';
import { silkPixelRatio } from './renderPolicy.js';
/* Tails and wraps share physical edge anchors on the currently visible card face. */
export function mountSilk(root) {
  'use strict';
  const canvas=root.querySelector('.silk'),ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)return {draw:undefined,dispose(){}};
  const leadCanvas=document.createElement('canvas');leadCanvas.className='silk silk-lead';leadCanvas.setAttribute('aria-hidden','true');canvas.after(leadCanvas);
  const leadCtx=leadCanvas.getContext('2d',{alpha:true});
  if(!leadCtx){leadCanvas.remove();return {draw:undefined,dispose(){}};}
  const energyCanvas=document.createElement('canvas'),energyLead=document.createElement('canvas');
  energyCanvas.className='silk silk-energy';energyLead.className='silk silk-energy silk-energy-lead';
  for(const layer of [energyCanvas,energyLead]){layer.setAttribute('aria-hidden','true');leadCanvas.after(layer)}
  const energyCtx=energyCanvas.getContext('2d'),energyLeadCtx=energyLead.getContext('2d');
  const glowCache=document.createElement('canvas'),leadGlowCache=document.createElement('canvas');
  const glowCtx=glowCache.getContext('2d'),leadGlowCtx=leadGlowCache.getContext('2d');
  let glowDirty=true,energyGain=1;
  const energyLife=new AbortController();
  let energyPaths=[],energyRaf=0,energyDisposed=false,energyLast=0,energyTime=0,energyPaint=0,energyReport=0,ew=0,eh=0;
  const energyEnabled=()=>!energyDisposed&&root.dataset.quality==='full'&&root.dataset.renderPaused!=='true'&&!document.hidden&&!document.body.classList.contains('intro-pending');
  function recordEnergy(points,alpha,mobile,fadeHead,seed){
    const lengths=[0];for(let i=1;i<points.length;i++)lengths.push(lengths[i-1]+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
    energyPaths.push({points,lengths,length:lengths.at(-1),alpha,mobile,fadeHead,seed});
  }
  function paintEnergy(now){
    const measureStart=performance.now();
    energyRaf=0;if(!energyEnabled()||!energyCtx||!energyLeadCtx)return;
    // The pulse travels at 46 px/s: 20 Hz in idle is smooth, 30 Hz while scrolling keeps it crisp.
    const busy=root.dataset.motionBusy==='true';
    if(now-energyPaint<(busy?33:50)){energyRaf=requestSceneFrame(paintEnergy);return;}energyPaint=now;
    const delta=energyLast?Math.min((now-energyLast)/1000,.08):0;energyLast=now;energyTime+=delta;
    energyGain=silkEnergyGain(energyGain,busy,delta);
    const w=innerWidth,h=innerHeight,mobile=w<=760,dpr=Math.min(devicePixelRatio||1,mobile?1:1.25);
    if(ew!==w||eh!==h){ew=w;eh=h;for(const layer of [energyCanvas,energyLead,glowCache,leadGlowCache]){layer.width=Math.round(w*dpr);layer.height=Math.round(h*dpr);layer.style.width=w+'px';layer.style.height=h+'px'}glowDirty=true;}
    // Only the layer visible at this breakpoint paints; its hidden twin is never cleared or composited.
    const paint=mobile?energyLeadCtx:energyCtx,glowPaint=mobile?leadGlowCtx:glowCtx;
    paint.setTransform(dpr,0,0,dpr,0,0);paint.clearRect(0,0,w,h);paint.lineCap='round';paint.lineJoin='round';
    // The broad glow is static between scroll updates. Rasterize it once, then reuse it.
    if(glowDirty && glowCtx && leadGlowCtx && glowPaint){
      glowPaint.setTransform(dpr,0,0,dpr,0,0);glowPaint.clearRect(0,0,w,h);glowPaint.lineCap='round';glowPaint.lineJoin='round';
      for(const path of energyPaths){
        const {points,alpha,mobile:pathMobile,fadeHead}=path;
        glowPaint.beginPath();points.forEach((point,i)=>i?glowPaint.lineTo(...point):glowPaint.moveTo(...point));
        glowPaint.lineWidth=pathMobile?2.4:3.2;glowPaint.strokeStyle='#c51a43';glowPaint.globalAlpha=alpha*.08*(1-fadeHead*.65);
        glowPaint.shadowColor='#f5224b';glowPaint.shadowBlur=pathMobile?5:8;glowPaint.stroke();glowPaint.shadowBlur=0;
      }
      glowDirty=false;
    }
    paint.globalAlpha=energyGain;
    paint.drawImage(mobile?leadGlowCache:glowCache,0,0,w,h);
    energyPaths.forEach(path=>{
      const {points,lengths,length,alpha,fadeHead,seed}=path;if(length<1)return;
      paint.save();paint.globalCompositeOperation='screen';
      const head=(energyTime*46+seed*113)%length;
      // Blur the pulse once per route, not once for every tiny line segment.
      paint.beginPath();
      for(let i=1;i<points.length;i++){
        const gap=Math.abs(((lengths[i]-head+length*1.5)%length)-length*.5);
        if(gap>Math.sqrt((mobile?2200:4000)*2.5))continue;
        paint.moveTo(...points[i-1]);paint.lineTo(...points[i]);
      }
      paint.lineWidth=mobile?1.1:1.4;paint.strokeStyle='#ff2857';paint.globalAlpha=alpha*energyGain*.12;
      paint.shadowColor='#ff2857';paint.shadowBlur=mobile?3:5;paint.stroke();paint.shadowBlur=0;
      for(let i=1;i<points.length;i++){
        const a=points[i-1],b=points[i],distance=lengths[i];
        const gap=Math.abs(((distance-head+length*1.5)%length)-length*.5);
        const pulse=Math.exp(-gap*gap/(mobile?2200:4000));if(pulse<.025)continue;
        const fade=1-fadeHead*(1-range(i/(points.length-1),0,.22));
        paint.beginPath();paint.moveTo(...a);paint.lineTo(...b);
        paint.lineWidth=mobile?1.1:1.4;paint.strokeStyle='#ffa0b8';paint.globalAlpha=alpha*energyGain*pulse*fade*.34;
        paint.stroke();
      }
      paint.shadowBlur=0;
      // Fine energy fibres drift beside the core and remain attached through every transition.
      for(const side of [-1,1]){
        paint.beginPath();
        points.forEach((point,i)=>{
          const previous=points[Math.max(0,i-1)],next=points[Math.min(points.length-1,i+1)];
          const dx=next[0]-previous[0],dy=next[1]-previous[1],size=Math.hypot(dx,dy)||1;
          const wave=fibreOffset(lengths[i],length,energyTime,side);
          const x=point[0]-dy/size*wave,y=point[1]+dx/size*wave;
          if(i)paint.lineTo(x,y);else paint.moveTo(x,y);
        });
        paint.strokeStyle='#e72a56';paint.lineWidth=.6;paint.globalAlpha=alpha*energyGain*.07*(1-fadeHead*.65);paint.stroke();
      }
      paint.restore();
    });
    if(now-energyReport>=1500){root.dataset.threadCpuMs=(performance.now()-measureStart).toFixed(2);root.dataset.threadEnergyTime=energyTime.toFixed(2);energyReport=now;}
    energyRaf=requestSceneFrame(paintEnergy);
  }
  function resumeEnergy(){cancelSceneFrame(energyRaf);energyLast=0;if(energyEnabled())energyRaf=requestSceneFrame(paintEnergy);}
  root.addEventListener('ankuzo:quality-change',resumeEnergy,{signal:energyLife.signal});
  root.addEventListener('ankuzo:render-activity',resumeEnergy,{signal:energyLife.signal});
  root.addEventListener('ankuzo:motion-activity',resumeEnergy,{signal:energyLife.signal});
  document.addEventListener('visibilitychange',resumeEnergy,{signal:energyLife.signal});
  document.addEventListener('ankuzo:intro-complete',resumeEnergy,{signal:energyLife.signal});
  resumeEnergy();
  root.classList.add('has-silk');
  root.querySelectorAll('.eyelet').forEach(el=>el.remove());
  const cards=[...root.querySelectorAll('.game-card')];
  const flipper=root.querySelector('.flipper');
  function bindCard(el,back=false){
    const band=`<svg class="card-band" viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true"><path class="band-shadow" d="M 0 90 C 33 91 67 89 100 90"/><path class="band-body" d="M 0 90 C 33 91 67 89 100 90"/><path class="band-shine" d="M 0 90 C 33 91 67 89 100 90"/>${back?'':'<path class="band-knot" d="M 91 90 c 4 -4 6 -2 3 1 c -3 3 -5 0 -2 -2 M 94 91 l 3 4"/>'}</svg>`;
    el.insertAdjacentHTML('beforeend',band);
  }
  function attach(el){
    for(const side of ['left','right','left-inner','right-inner']){const pin=document.createElement('i');pin.className=`tie-anchor tie-${side}`;pin.setAttribute('aria-hidden','true');el.append(pin)}
    return {left:el.querySelector('.tie-left'),right:el.querySelector('.tie-right'),leftInner:el.querySelector('.tie-left-inner'),rightInner:el.querySelector('.tie-right-inner')};
  }
  const anchors=cards.map(el=>{bindCard(el);return attach(el)});
  const front=flipper.querySelector('.traveller-front'),back=flipper.querySelector('.traveller-back');
  bindCard(front);bindCard(back,true);
  const movingFront=attach(front),movingBack=attach(back),character=root.querySelector('.character');
  let cw=0,ch=0,cdpr=0;
  const mix=(a,b,t)=>a+(b-a)*t;
  const clamp=n=>Math.max(0,Math.min(1,n));
  const ease=n=>{n=clamp(n);return n*n*(3-2*n)};
  const range=(n,a,b)=>ease((n-a)/(b-a));
  const center=el=>{const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
  const edges=pins=>['left','right'].map(side=>{
    const point=center(pins[side]),inner=center(pins[side+'Inner']);
    return {point,out:point.map((v,k)=>v-inner[k])};
  }).sort((a,b)=>a.point[0]-b.point[0]);
  function curve(nodes,n=45){
    const out=[];
    for(let j=0;j<nodes.length-1;j+=3){
      const a=nodes[j],b=nodes[j+1],c=nodes[j+2],d=nodes[j+3];
      for(let i=0;i<=n;i++){const t=i/n,u=1-t;out.push([0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]))}
    }
    return out;
  }
  function subdivideCubic(p,parts=3){
    const at=t=>{const u=1-t;return [0,1].map(k=>u*u*u*p[0][k]+3*u*u*t*p[1][k]+3*u*t*t*p[2][k]+t*t*t*p[3][k])};
    const tangent=t=>{const u=1-t;return [0,1].map(k=>3*u*u*(p[1][k]-p[0][k])+6*u*t*(p[2][k]-p[1][k])+3*t*t*(p[3][k]-p[2][k]))};
    const nodes=[p[0]];
    for(let i=0;i<parts;i++){const a=at(i/parts),b=at((i+1)/parts),da=tangent(i/parts),db=tangent((i+1)/parts);nodes.push(a.map((v,k)=>v+da[k]/(parts*3)),b.map((v,k)=>v-db[k]/(parts*3)),b)}
    return nodes;
  }
  function rope(nodes,alpha,mobile,fadeHead=0,paint=ctx,seed=0){
    if(alpha<.003)return;
    const points=curve(nodes),highlight=silkHighlight(points,mobile?.22:.3);
    if(root.dataset.quality==='full')recordEnergy(points,alpha,mobile,fadeHead,seed);
    const core=new Path2D();traceCubicPath(core,nodes);
    const ctx=paint;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    ctx.globalAlpha=alpha*.12*(1-fadeHead*.65);
    ctx.strokeStyle='#f5224b';ctx.lineWidth=mobile?2.4:3.2;ctx.shadowColor='#f5224b';ctx.shadowBlur=4;ctx.stroke(core);ctx.shadowBlur=0;
    const runs=silkStrokeRuns(points,fadeHead),shineRuns=silkStrokeRuns(highlight,fadeHead);
    const polyline=points=>{const path=new Path2D();points.forEach((p,i)=>i?path.lineTo(...p):path.moveTo(...p));return path;};
    // Keep exact native Beziers for the body; only the subpixel highlight is sampled.
    if(!fadeHead){
      ctx.globalAlpha=alpha*.6;ctx.lineWidth=mobile?2.2:2.75;ctx.strokeStyle='#300c1b';ctx.stroke(core);
      ctx.globalAlpha=alpha;ctx.lineWidth=mobile?1.45:1.85;ctx.strokeStyle='#ce3152';ctx.stroke(core);
    }else for(const run of runs){
      const path=polyline(run.points);
      ctx.globalAlpha=alpha*run.alpha*.6;ctx.lineWidth=mobile?2.2:2.75;ctx.strokeStyle='#300c1b';ctx.stroke(path);
      ctx.globalAlpha=alpha*run.alpha;ctx.lineWidth=mobile?1.45:1.85;ctx.strokeStyle='#ce3152';ctx.stroke(path);
    }
    for(const run of shineRuns){
      ctx.globalAlpha=alpha*run.alpha*.72;ctx.lineWidth=mobile?.35:.45;ctx.strokeStyle='#ef9bb2';ctx.stroke(polyline(run.points));
    }
    ctx.restore();
  }
  const draw=(g,w,h)=>{
    energyPaths=[];glowDirty=true;
    const dpr=silkPixelRatio(w,devicePixelRatio||1,root.dataset.quality),mobile=w<=760;
    if(cw!==w||ch!==h||cdpr!==dpr){cw=w;ch=h;cdpr=dpr;for(const layer of [canvas,leadCanvas]){layer.width=Math.round(w*dpr);layer.height=Math.round(h*dpr);layer.style.width=w+'px';layer.style.height=h+'px'}glowDirty=true;}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    if(mobile){leadCtx.setTransform(dpr,0,0,dpr,0,0);leadCtx.clearRect(0,0,w,h);}
    const transfer=range(g,1.04,1.20),depart=range(g,1.18,1.70);
    const deckEdges=g<1.70?anchors.map((pins,i)=>i===1&&transfer===1?null:edges(pins)):[];
    const face=travellerPose(g,w,h).flip<=90?movingFront:movingBack;
    const movingEdges=transfer>0?edges(face):null;
    const selected=transfer===1?movingEdges:transfer===0?deckEdges[1]:deckEdges[1].map((edge,i)=>({
      point:edge.point.map((v,k)=>mix(v,movingEdges[i].point[k],transfer)),
      out:edge.out.map((v,k)=>mix(v,movingEdges[i].out[k],transfer)),
    }));
    deckEdges[1]=selected;
    const link=(a,b)=>connectThread(a.point,b.point,a.out,b.out);
    const fadeDeck=1-range(g,1.25,1.70);
    if(g<1.70){
      const first=deckEdges[0][0];
      const settled=subdivideCubic([[-w*.1,h*.72],[w*.02,h*.82],[first.point[0]-w*.08,first.point[1]+h*.12],first.point]);
      let lead=settled;
      if(g<.96){
        const image=character.getBoundingClientRect(),hand=[image.left+image.width*.245,image.top+image.height*.282];
        const loop=subdivideCubic([hand,[hand[0]-w*(mobile?.42:.40),hand[1]+h*(mobile?.32:.04)],[first.point[0]-w*(mobile?.24:.30),first.point[1]+h*.16],first.point]);
        const uncoil=range(g,.12,.96),release=range(g,.59,.96);
        lead=loop.map((p,i)=>p.map((v,k)=>mix(v,settled[i][k],i<2?release:uncoil)));
      }
      // The final handle follows the actual band tangent in the card's rotated plane.
      const direction=first.out,length=Math.hypot(...direction)||1,reach=Math.min(w*.1,100);
      lead[8]=first.point.map((v,k)=>v+direction[k]/length*reach);
      rope(lead,fadeDeck,mobile,range(g,.38,.59),mobile?leadCtx:ctx,1);
      const links=range(g,.25,.90);
      for(let i=0;i<deckEdges.length-1;i++){
        if(i===0||i===1)continue;
        rope(link(deckEdges[i][1],deckEdges[i+1][0]),links*fadeDeck,mobile,0,ctx,i+2);
      }
      const last=deckEdges.at(-1)[1];
      rope(connectThread(last.point,[w*1.1,h*.57],last.out,[-1,0]),links*fadeDeck,mobile,0,ctx,10);
    }
    // Adjacent cards move away to their respective sides. Each connecting segment
    // becomes a free tail; there is never a second rope crossfading over the first.
    const reveal=range(g,.25,.90),[left,right]=selected;
    const loosen=range(g,2.12,3.94),ps=range(g,2.12,2.96)*(1-range(g,3.14,3.94));
    const leftY=mix(mix(mobile?.51:.635,mobile?.14:.73,loosen),mobile?.40:.13,ps)*h;
    const rightY=mix(mix(mobile?.64:.58,mobile?.37:.94,loosen),mobile?.49:.42,ps)*h;
    const shelf=mobile?0:(1-loosen)*(1-ps)*range(g,1.35,1.98);
    const middle=[w*.40,h*.71];
    const baselineLeft=subdivideCubic(connectThread([-w*.1,leftY],left.point,[w*.01,0],left.out),2);
    const shelfLeft=[[-w*.1,h*.71],[w*.06,h*.71],[w*.28,h*.71],...connectThread(middle,left.point,[w*.01,0],left.out)];
    const freeLeft=baselineLeft.map((point,i)=>point.map((v,k)=>mix(v,shelfLeft[i][k],shelf)));
    const freeRight=connectThread(right.point,[w*1.1,rightY],right.out,[-w*.01,0]);
    const fromLeft=depart===1?freeLeft:subdivideCubic(link(deckEdges[0][1],left),2),fromRight=depart===1?freeRight:link(right,deckEdges[2][0]);
    const morph=(from,to)=>from.map((point,i)=>point.map((v,k)=>mix(v,to[i][k],depart)));
    rope(morph(fromLeft,freeLeft),reveal,mobile,0,ctx,20);
    rope(morph(fromRight,freeRight),reveal,mobile,0,ctx,21);
  };
  return { draw, dispose() { energyDisposed=true;cancelSceneFrame(energyRaf);energyLife.abort();energyCanvas.remove();energyLead.remove();glowCache.width=1;leadGlowCache.width=1;energyPaths=[];leadCanvas.remove(); root.querySelectorAll('.card-band,.tie-anchor').forEach(el=>el.remove()); root.classList.remove('has-silk'); } };
}
