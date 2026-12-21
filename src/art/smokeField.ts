import { requestSceneFrame, cancelSceneFrame } from './sceneClock.js';
import { smokeBudget, frameDue, frameClock, nextRenderScale, ambientFps } from './renderPolicy.js';

// The starting-screen flow, sampled from a small repeatable noise atlas.
// Both quality modes use this field; full graphics reuse their existing WebGL context.
export const smokeFragment = `
precision highp float;
varying vec2 vUv;
uniform vec2 uResolution;
uniform float uTime;
uniform float uDither;
uniform sampler2D uNoise;
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return texture2D(uNoise,(i+f+.5)/256.).r;
}
// Four octaves are baked once into the green channel, rather than recomputed per pixel.
float fbm(vec2 p){return texture2D(uNoise,p/32.).g;}
void main(){
 vec2 uv=vUv;
 // Broad suspended smoke fills the scene. The copy gets a soft, fixed
 // pocket of shadow, rather than an empty centre surrounded by a frame.
 float aspect=uResolution.x/uResolution.y;
 float mobile=1.-smoothstep(.7,1.,aspect);
 vec2 copyCentre=mix(vec2(.25,.53),vec2(.48,.70),mobile);
 vec2 copyDistance=(uv-copyCentre)/mix(vec2(.36,.32),vec2(.65,.23),mobile);
 float copyShade=1.-.74*exp(-dot(copyDistance,copyDistance)*1.6);
 float headerShade=mix(1.,.5,smoothstep(.84,1.,uv.y));
 float envelope=(.52+.20*sin(uv.x*4.2+uv.y*2.8+.6))*copyShade*headerShade;
 vec3 base=vec3(.019,.012,.021);
 vec2 p=(uv-.5)*vec2(aspect,1.)*2.45;
 // One stable field drifts as a whole: its ridges never boil into a soft mass.
 // About 6.5 CSS px/s at a 900px viewport: visible flow without changing density.
 // Preserve the original starting composition; both renderers share this clock rate.
 float t=uTime*.08;
 p+=vec2(.025*sin(.17+t*.4),-.051-t*.22);
 vec2 q=vec2(fbm(p),fbm(p+vec2(5.2,1.3)));
 vec2 r=vec2(fbm(p+2.4*q+vec2(1.7,9.2)),fbm(p+2.2*q+vec2(8.3,2.8)));
 float f=fbm(p+2.8*r);
 float ridge=pow(max(0.,1.-abs(2.*f-1.)),5.);
 float cloud=smoothstep(.19,.72,f);
 float curl=smoothstep(.24,.66,r.x)*(.45+.55*r.y);
 float density=envelope*(.055+cloud*.38+ridge*curl*.90);
 vec3 color=base;
 color+=vec3(.34,.005,.065)*density;
 color+=vec3(.62,.018,.13)*pow(density,2.1)*1.65;
 color+=vec3(.23,.012,.055)*ridge*curl*envelope*(.4+.6*noise(p*17.+r*13.));
 color*=.68+.42*noise(p*4.+q*4.);
 // Stable screen-space dithering removes dark 8-bit bands without animated grain.
 float grain=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 gl_FragColor=vec4(color+(grain-.5)*uDither/255.,1.);
}`;

let noiseCache: Uint8Array|null=null;
export function smokeNoise(): Uint8Array {
 if(noiseCache)return noiseCache;
 const size=256,data=new Uint8Array(size*size*4),lattice=new Float32Array(size*size);let seed=220708;
 for(let i=0;i<lattice.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;lattice[i]=(seed>>>8)/16777216;}
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  let sum=0,amplitude=.5;
  for(let octave=0;octave<4;octave++){
   const cells=32<<octave,px=x*cells/size,py=y*cells/size,ix=Math.floor(px),iy=Math.floor(py);
   const fx=px-ix,fy=py-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
   const a=lattice[iy*size+ix],b=lattice[iy*size+(ix+1)%cells],c=lattice[((iy+1)%cells)*size+ix],d=lattice[((iy+1)%cells)*size+(ix+1)%cells];
   sum+=((a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v)*amplitude;amplitude*=.5;
  }
  const index=(y*size+x)*4;data[index]=Math.round(lattice[y*size+x]*255);data[index+1]=Math.round(sum*255);data[index+2]=0;data[index+3]=255;
 }
 noiseCache=data;return data;
}

/** Lightweight mode owns one small WebGL surface, destroyed before full graphics start. */
export function mountSmokeBackground(root: HTMLElement, surface = root.querySelector('.stage')): () => void {
 const life=new AbortController(),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let stop: (()=>void)|null=null;
 root.classList.add('smoke-background');
 function mountLight(): ()=>void {
  const canvas=document.createElement('canvas');canvas.className='smoke-field';canvas.setAttribute('aria-hidden','true');
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});
  if(!gl){root.dataset.backgroundEngine='static-smoke';return ()=>{};}
  const shaders: WebGLShader[]=[];let program: WebGLProgram|null=null,buffer: WebGLBuffer|null=null,texture: WebGLTexture|null=null;
  let raf=0,previous=0,elapsed=0,paintAt=0,frames=0,scale=1,disposed=false,reportAt=0,lastFps=0;
  const samples: number[]=[];
  const cleanup=()=>{if(disposed)return;disposed=true;cancelSceneFrame(raf);gl.deleteBuffer(buffer);gl.deleteTexture(texture);gl.deleteProgram(program);shaders.forEach(shader=>gl.deleteShader(shader));gl.getExtension('WEBGL_lose_context')?.loseContext();canvas.remove();};
  try {
   const compile=(type:number,source:string)=>{const shader=gl.createShader(type);if(!shader)throw new Error('Shader unavailable');shaders.push(shader);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw new Error('Smoke shader unavailable');return shader;};
   program=gl.createProgram();if(!program)throw new Error('WebGL unavailable');
   gl.attachShader(program,compile(gl.VERTEX_SHADER,'attribute vec2 position;varying vec2 vUv;void main(){vUv=(position+1.)*.5;gl_Position=vec4(position,0.,1.);}'));
   gl.attachShader(program,compile(gl.FRAGMENT_SHADER,smokeFragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error('Smoke program unavailable');gl.useProgram(program);
   buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
   const position=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
   texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,smokeNoise());
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   const time=gl.getUniformLocation(program,'uTime'),resolution=gl.getUniformLocation(program,'uResolution');
   gl.uniform1f(gl.getUniformLocation(program,'uDither'),1);
   function resize(){const size=smokeBudget(innerWidth,innerHeight,scale,true);canvas.width=size.width;canvas.height=size.height;gl!.viewport(0,0,size.width,size.height);gl!.uniform2f(resolution,innerWidth,innerHeight);root.dataset.smokeBuffer=`${size.width}x${size.height}`;root.dataset.smokeScale=scale.toFixed(2);}
   const paused=()=>document.hidden || root.dataset.renderPaused==='true';
   function draw(now:number){
    raf=0;if(disposed||paused())return;
    // The smoke drifts slowly, so a sparse idle clock looks the same and leaves the GPU cool.
    const fps=ambientFps({busy:root.dataset.motionBusy==='true'});
    if(lastFps!==fps){lastFps=fps;samples.length=0;}
    if(!frameDue(now,paintAt,fps)){raf=requestSceneFrame(draw);return;}paintAt=frameClock(now,paintAt,fps);
    const delta=previous?Math.min(now-previous,100):0;if(previous)samples.push(now-previous);previous=now;elapsed+=delta/1000;
    const sampleTime=samples.reduce((sum,n)=>sum+n,0);
    if(samples.length>=12&&sampleTime>=1500){const next=nextRenderScale(scale,samples,fps);if(next!==scale){scale=next;samples.length=0;resize();}else if(sampleTime>=6500)samples.length=0;}
    gl!.uniform1f(time,elapsed);gl!.drawArrays(gl!.TRIANGLES,0,6);++frames;
    if(now-reportAt>=1500){root.dataset.smokeFrames=String(frames);root.dataset.backgroundTargetFps=String(fps);reportAt=now;}
    raf=requestSceneFrame(draw);
   }
   const resume=()=>{cancelSceneFrame(raf);previous=0;paintAt=0;samples.length=0;lastFps=0;if(!disposed&&!paused())raf=requestSceneFrame(draw);};
   const events=new AbortController();window.addEventListener('resize',resize,{signal:events.signal});document.addEventListener('visibilitychange',resume,{signal:events.signal});
   root.addEventListener('ankuzo:render-activity',resume,{signal:events.signal});
   canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();events.abort();cleanup();root.dataset.backgroundEngine='static-smoke';},{signal:events.signal});
   surface?.prepend(canvas);root.dataset.backgroundEngine='red-smoke-light';root.dataset.backgroundTargetFps=String(ambientFps());resize();resume();
   return ()=>{events.abort();cleanup();};
  } catch {cleanup();root.dataset.backgroundEngine='static-smoke';return ()=>{};}
 }
 function sync(){
  const light=root.dataset.quality==='motion'&&!reduced.matches;
  if(light&&!stop)stop=mountLight();
  if(!light&&stop){stop();stop=null;}
  if(root.dataset.quality==='off'||reduced.matches)root.dataset.backgroundEngine='static-smoke';
 }
 root.addEventListener('ankuzo:quality-change',sync,{signal:life.signal});reduced.addEventListener('change',sync,{signal:life.signal});sync();
 return ()=>{life.abort();stop?.();root.classList.remove('smoke-background');};
}
