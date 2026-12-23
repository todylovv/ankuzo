import { requestSceneFrame, cancelSceneFrame } from './sceneClock.js';
import { renderBudget, frameDue, frameClock, ambientFps } from './renderPolicy.js';
import { backgroundCards, backgroundCardPose } from './sceneStyle.js';
/* Cards, suspended threads and energy live behind the content on one bounded canvas. */
export function mountAtmosphere(root) {
  const canvas = root.querySelector('.velvet-field'), ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const life = new AbortController();
  const texture = new Image();
  texture.src = `${import.meta.env.BASE_URL}art/card-back-texture-448.avif`;
  texture.addEventListener('error', () => { texture.src = `${import.meta.env.BASE_URL}art/card-back-texture-448.webp`; }, { once: true });
  // Pre-cropped card face for the soft background canvas.
  let raf = 0, disposed = false, w = 0, h = 0, last = 0, lastDpr = 0, previous = 0, elapsed = 0;
  const sprites=new Map();
  function clearSprites(){for(const sprite of sprites.values()){sprite.canvas.width=1;sprite.canvas.height=1;}sprites.clear();}
  function blurredSprite(card,width,height,mobile){
    if(sprites.has(card))return sprites.get(card);
    const blur=mobile?card.blur*.65:card.blur,padding=blur*3;
    const layer=document.createElement('canvas');layer.width=Math.ceil((width+padding*2)*lastDpr);layer.height=Math.ceil((height+padding*2)*lastDpr);
    const paint=layer.getContext('2d');if(!paint)return null;
    paint.setTransform(lastDpr,0,0,lastDpr,0,0);paint.filter=`blur(${blur}px)`;
    paint.drawImage(texture,padding,padding,width,height);
    const sprite={canvas:layer,padding,width:width+padding*2,height:height+padding*2};sprites.set(card,sprite);return sprite;
  }
  let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0, pointerUntil = 0;
  const cards = backgroundCards;
  const disabled = () => disposed || root.dataset.renderPaused === 'true' || document.hidden || root.classList.contains('motion-off') || root.classList.contains('webgl-ready');
  root.addEventListener('pointermove', event => {
    if(event.pointerType==='mouse'){targetX=(event.clientX/innerWidth-.5)*2;targetY=(event.clientY/innerHeight-.5)*2;pointerUntil=performance.now()+500;}
  },{passive:true,signal:life.signal});
  root.addEventListener('pointerleave',()=>{targetX=0;targetY=0;pointerUntil=performance.now()+500;},{signal:life.signal});
  function drawCard(card,i,seconds,g,mobile) {
    const pose=backgroundCardPose(card,i,seconds,g,w,h,pointerX,pointerY);
    const {width,x,y,angle,yaw,opacity:alpha}=pose,height=width*1.5;
    const drift=Math.sin(seconds*.08+i*1.7);
    const warp=Math.cos(yaw);const c=Math.cos(angle),s=Math.sin(angle);
    if(card.tied){
      ctx.save();ctx.globalAlpha=alpha*.65;ctx.strokeStyle='#b52a50';ctx.lineWidth=.65;
      for(const sign of [-1,1]){
        const lx=sign*width*.49*warp,ly=-height*.23;
        const ex=x+lx*c-ly*s,ey=y+lx*s+ly*c;
        ctx.beginPath();ctx.moveTo(ex-drift*8,-20);ctx.bezierCurveTo(ex-drift*4,ey*.35,ex,ey*.7,ex,ey);ctx.stroke();
      }
      ctx.restore();
    }
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(warp,1);ctx.globalAlpha=alpha;
    const sprite=card.blur?blurredSprite(card,width,height,mobile):null;
    ctx.filter='none';
    if(sprite)ctx.drawImage(sprite.canvas,-width/2-sprite.padding,-height/2-sprite.padding,sprite.width,sprite.height);
    else ctx.drawImage(texture,-width/2,-height/2,width,height);
    if(card.tied){
      ctx.strokeStyle='#c93661';ctx.lineWidth=.7;
      ctx.beginPath();ctx.moveTo(-width*.49,-height*.23);ctx.quadraticCurveTo(0,-height*.20,width*.49,-height*.23);ctx.stroke();
      ctx.beginPath();ctx.moveTo(-width*.49,-height*.215);ctx.lineTo(width*.49,-height*.215);ctx.stroke();
    }
    ctx.restore();
  }
  function draw(time){
    raf=0;if(disabled())return;
    const mobile=innerWidth<=760;
    const fps=ambientFps({busy:root.dataset.motionBusy==='true',pointer:time<pointerUntil});
    if(!frameDue(time,last,fps)){raf=requestSceneFrame(draw);return;}last=frameClock(time,last,fps);
    // These cards are soft, low-opacity backdrop art; native-DPR rasterization buys nothing visible here.
    const dpr=Math.min(renderBudget(innerWidth,innerHeight,devicePixelRatio||1).ratio,mobile?1:1.25);
    if(w!==innerWidth||h!==innerHeight||lastDpr!==dpr){w=innerWidth;h=innerHeight;lastDpr=dpr;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);clearSprites();}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    const delta=previous?Math.min((time-previous)/1000,.1):0;previous=time;elapsed+=delta;
    const seconds=elapsed,g=Number(root.dataset.phase)||0;
    pointerX+=(targetX-pointerX)*.035;pointerY+=(targetY-pointerY)*.035;
    if(texture.complete&&texture.naturalWidth){
      cards.forEach((card,i)=>{drawCard(card,i,seconds,g,mobile);});
    }
    raf=requestSceneFrame(draw);
  }
  function resume(){cancelSceneFrame(raf);raf=0;last=0;previous=0;if(!disabled())raf=requestSceneFrame(draw);}
  const observer=new MutationObserver(resume);observer.observe(root,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',resume,{signal:life.signal});resume();
  root.addEventListener('ankuzo:render-activity',resume,{signal:life.signal});
  return ()=>{disposed=true;cancelSceneFrame(raf);observer.disconnect();life.abort();clearSprites();texture.src='';};
}
