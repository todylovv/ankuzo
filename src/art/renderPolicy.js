export function frameDue(now,last,fps){return last===0 || now-last>=1000/fps-.8;}
/** Ambient smoke/cards move slowly: idle frames are rare, pointer parallax stays smooth, transitions yield to the foreground. */
export function ambientFps({busy=false,pointer=false}={}){return busy?4:pointer?30:10;}
/** Carry the fractional remainder so 90/144 Hz screens do not turn 30 fps into 24/28.8. */
export function frameClock(now,last,fps){return !last || now-last>2000/fps ? now : last+1000/fps;}
export function silkPixelRatio(width,dpr=1,quality='motion'){return Math.min(dpr||1,width<=760?(quality==='full'?1.5:1.25):2);}
export function renderBudget(width,height,dpr=1,scale=1){
  width=Math.max(1,width);height=Math.max(1,height);
  const nativeRatio=Math.min(Math.max(.5,dpr),1.5,Math.sqrt(2200000/(width*height)));
  // Shed Retina supersampling first. Never turn an ordinary display into a pixelated canvas.
  const ratio=Math.max(Math.min(1,nativeRatio),nativeRatio*scale);
  const auraRatio=Math.min(1,Math.sqrt(450000/(width*height)))*scale;
  return {ratio,width:Math.max(1,Math.round(width*ratio)),height:Math.max(1,Math.round(height*ratio)),auraWidth:Math.max(1,Math.round(width*auraRatio)),auraHeight:Math.max(1,Math.round(height*auraRatio))};
}
/** Resolution changes only after sustained missed frames, without removing full-tier effects. */
export function nextRenderScale(current,samples,targetFps=60){
  const valid=samples.filter(n=>Number.isFinite(n)&&n>0&&n<1000);
  const duration=valid.reduce((sum,n)=>sum+n,0),budget=1000/targetFps;
  if(valid.length<12 || duration<1500)return current;
  if(valid.filter(n=>n>budget*1.45).length/valid.length>=.65)return Math.max(.55,Math.round(current*.85*100)/100);
  // Recover detail slowly after six stable seconds, without oscillating around the limit.
  if(current<1 && duration>=6000 && valid.filter(n=>n<=budget*1.15).length/valid.length>=.95)return Math.min(1,Math.round((current+.05)*100)/100);
  return current;
}

/** Keep smoke sharp and stable; shed temporal work before spatial resolution. */
export function smokeBudget(width,height,_scale=1,light=false){
 width=Math.max(1,width);height=Math.max(1,height);
 const ratio=Math.min(1,Math.sqrt((light?600000:2200000)/(width*height)));
 return {width:Math.max(1,Math.floor(width*ratio)),height:Math.max(1,Math.floor(height*ratio))};
}

/** Decorative cards become less prominent by transparency, retaining their printed detail. */
export function decorativeCardAppearance(phase,weight=1){
 const t=Math.max(0,Math.min(1,(phase-.45)/1.15)),fade=t*t*(3-2*t);
 return {brightness:.95,opacity:Math.max(0,Math.min(1,weight))*(1-.5*fade)};
}
