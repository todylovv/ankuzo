import { requestSceneFrame, cancelSceneFrame } from './sceneClock.js';
import * as THREE from 'three';
import { frameDue, frameClock, renderBudget, nextRenderScale, ambientFps } from './renderPolicy.js';
import { smokeFragment, smokeNoise } from './smokeField';
import { backgroundCards, backgroundCardPose } from './sceneStyle.js';

const vertex = `varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const compositeFragment = `varying vec2 vUv;uniform sampler2D uTexture;
void main(){
 vec4 color=texture2D(uTexture,vUv);
 float grain=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 gl_FragColor=vec4(color.rgb+(grain-.5)/255.,color.a);
}`;

/** A single disposable renderer, lazy loaded only for full graphics. DOM content stays accessible. */
export async function mountFullScene(root: HTMLElement, onFailure: () => void, signal?: AbortSignal): Promise<() => void> {
  const canvas = document.createElement('canvas');
  canvas.className = 'webgl-field'; canvas.setAttribute('aria-hidden', 'true');
  // The canvas only draws soft smoke and low-opacity background cards; MSAA costs fill rate
  // without a visible gain here because the foreground DOM stays natively antialiased.
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: false, powerPreference: 'high-performance' });
  renderer.setClearColor(0x050506, 1); renderer.autoClear = false;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.debug.onShaderError = () => { queueMicrotask(onFailure); };
  const life = new AbortController();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
  let disposed = false, raf = 0, w = 0, h = 0, previous = 0, elapsed = 0;
  const auraTarget = new THREE.WebGLRenderTarget(1,1,{depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
  let renderScale=1,paintAt=0,auraAt=0,warmAt=0,pointerUntil=0,lastFps=0;
  const pressure:number[]=[];
  const cleanup = () => {
    if (disposed) return; disposed = true; cancelSceneFrame(raf); life.abort();
    geometries.forEach(g => g.dispose()); materials.forEach(m => m.dispose()); textures.forEach(t => t.dispose());
    signal?.removeEventListener('abort', cleanup);
    auraTarget.dispose(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
  };
  signal?.addEventListener('abort', cleanup, { once: true });
  if (signal?.aborted) { cleanup(); throw new DOMException('Cancelled', 'AbortError'); }
  const loader = new THREE.TextureLoader();
  let cardTexture: THREE.Texture;
  try { cardTexture = await loader.loadAsync(`${import.meta.env.BASE_URL}art/card-back-display-v2.webp`); if (disposed) cardTexture.dispose(); else textures.push(cardTexture); }
  catch (error) { cleanup(); throw error; }
  if (disposed) throw new DOMException('Cancelled', 'AbortError');
  try {
    // The source includes a backdrop. Sample only the actual flat card face.
    cardTexture.colorSpace = THREE.SRGBColorSpace;
    cardTexture.offset.set(.105, .092); cardTexture.repeat.set(.79, .828);
    cardTexture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    const screenCamera = new THREE.Camera();
    const plane = new THREE.PlaneGeometry(2, 2); geometries.push(plane);
    // A tiny repeatable scalar noise atlas replaces dozens of transcendental hash operations per pixel.
    const noiseData = smokeNoise();
    const noiseTexture = new THREE.DataTexture(noiseData,256,256,THREE.RGBAFormat);
    noiseTexture.wrapS = noiseTexture.wrapT = THREE.RepeatWrapping;
    noiseTexture.minFilter = noiseTexture.magFilter = THREE.LinearFilter; noiseTexture.needsUpdate = true; textures.push(noiseTexture);
    const auraMaterial = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: smokeFragment, transparent: false, premultipliedAlpha: true, depthTest: false, depthWrite: false,
      uniforms: { uNoise: { value: noiseTexture }, uTime: { value: 0 }, uDither: { value: 0 }, uResolution: { value: new THREE.Vector2() } } });
    materials.push(auraMaterial);
    const auraScene = new THREE.Scene(); auraScene.add(new THREE.Mesh(plane, auraMaterial));
    const compositeMaterial = new THREE.ShaderMaterial({ vertexShader:vertex,fragmentShader:compositeFragment,transparent:true,premultipliedAlpha:true,depthTest:false,depthWrite:false,
      uniforms:{uTexture:{value:auraTarget.texture}} });
    materials.push(compositeMaterial);
    const compositeScene=new THREE.Scene();compositeScene.add(new THREE.Mesh(plane,compositeMaterial));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 1, 5000);
    for (const s of [scene]) {
      s.add(new THREE.AmbientLight(0xffffff, .72));
      const key = new THREE.DirectionalLight(0xffe6ef, 1.6); key.position.set(-300, 350, 500); s.add(key);
      const rim = new THREE.DirectionalLight(0xee1745, .85); rim.position.set(400, -200, 150); s.add(rim);
    }
    const shape = new THREE.Shape(); const radius = .045, x = -.5, y = -.75, width = 1, height = 1.5;
    shape.moveTo(x + radius, y); shape.lineTo(x + width - radius, y); shape.quadraticCurveTo(x + width, y, x + width, y + radius);
    shape.lineTo(x + width, y + height - radius); shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    shape.lineTo(x + radius, y + height); shape.quadraticCurveTo(x, y + height, x, y + height - radius);
    shape.lineTo(x, y + radius); shape.quadraticCurveTo(x, y, x + radius, y);
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: .012, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: .004, bevelThickness: .003, curveSegments: 8 });
    // Extrude's cap UVs are shape coordinates; normalize them to the card texture.
    const positions = geometry.getAttribute('position'), normals = geometry.getAttribute('normal'), uv = geometry.getAttribute('uv');
    for (let i = 0; i < positions.count; i++) if (Math.abs(normals.getZ(i)) > .99) uv.setXY(i, positions.getX(i) + .5, (positions.getY(i) + .75) / 1.5);
    geometries.push(geometry);
    const specs = backgroundCards;
    const red = new THREE.MeshBasicMaterial({ color: 0xe22851, transparent: true, opacity: .85 }); materials.push(red);
    const threadGeometry = new THREE.CylinderGeometry(.0022, .0022, 1, 6); geometries.push(threadGeometry);
    const cards = specs.map((spec, i) => {
      const {z,alpha:opacity,tied} = spec;
      const face = new THREE.MeshBasicMaterial({ map: cardTexture, color: new THREE.Color().setScalar(.95), transparent: true, opacity, depthWrite: false, toneMapped: false });
      const edge = new THREE.MeshStandardMaterial({ color: 0x7e324a, metalness: .65, roughness: .38, transparent: true, opacity, depthWrite: false }); materials.push(face, edge);
      const group = new THREE.Group(); group.add(new THREE.Mesh(geometry, [face, edge]));
      const strings: THREE.Line[] = [];
      if (tied) {
        // Wrap around the upper third, with real thickness and no drilled holes.
        for (const depth of [-.008,.024]) {
          const band = new THREE.Mesh(threadGeometry, red); band.rotation.z = Math.PI / 2; band.position.set(0,.34,depth); group.add(band);
        }
        for (const side of [-.5,.5]) {
          const turn=new THREE.Mesh(threadGeometry,red);turn.rotation.x=Math.PI/2;turn.scale.y=.032;turn.position.set(side,.34,.008);group.add(turn);
        }
        const lineMaterial = new THREE.LineBasicMaterial({ color: 0xc72c50, transparent: true, opacity: .68 }); materials.push(lineMaterial);
        for (let side = 0; side < 2; side++) {
          const lineGeometry = new THREE.BufferGeometry().setFromPoints(Array.from({ length: 18 }, () => new THREE.Vector3())); geometries.push(lineGeometry);
          const line = new THREE.Line(lineGeometry, lineMaterial); scene.add(line); strings.push(line);
        }
      }
      scene.add(group);
      return { group, strings, spec, z, i, face, edge, opacity };
    });
    const emberGeometry = new THREE.BufferGeometry();
    emberGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(48 * 3), 3)); geometries.push(emberGeometry);
    const emberData = new Uint8Array(32 * 32 * 4);
    for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) {
      const radius = Math.hypot((x-15.5)/15.5,(y-15.5)/15.5), offset=(y*32+x)*4;
      emberData.set([255,255,255,Math.round(Math.max(0,1-radius)**2*255)],offset);
    }
    const emberTexture = new THREE.DataTexture(emberData,32,32,THREE.RGBAFormat);
    emberTexture.minFilter = emberTexture.magFilter = THREE.LinearFilter; emberTexture.needsUpdate=true; textures.push(emberTexture);
    const emberMaterial = new THREE.PointsMaterial({ map: emberTexture, color: 0xff2452, size: 3.2, sizeAttenuation: false, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending }); materials.push(emberMaterial);
    const embers = new THREE.Points(emberGeometry, emberMaterial); scene.add(embers);
    let px = 0, py = 0, tx = 0, ty = 0;
    root.addEventListener('pointermove', event => { if (event.pointerType === 'mouse') { tx = event.clientX / innerWidth - .5; ty = event.clientY / innerHeight - .5; pointerUntil = performance.now() + 500; } }, { passive: true, signal: life.signal });
    root.addEventListener('pointerleave', () => { tx = 0; ty = 0; pointerUntil = performance.now() + 500; }, { signal: life.signal });
    function resize() {
      w = innerWidth; h = innerHeight;
      const budget=renderBudget(w,h,devicePixelRatio || 1,renderScale);
      renderer.setPixelRatio(budget.ratio); renderer.setSize(w,h,false);
      // The soft aura is rasterized into a fixed bounded buffer (independent of frame
      // pressure and Retina density) and interpolated by the composite pass.
      const aura=renderBudget(w,h,1,1);
      auraTarget.setSize(aura.auraWidth,aura.auraHeight);auraAt=0;
      root.dataset.smokeBuffer=`${aura.auraWidth}x${aura.auraHeight}`;
      root.dataset.auraBuffer=`${aura.auraWidth}x${aura.auraHeight}`;
      root.dataset.graphicsScale=renderScale.toFixed(2);
      camera.aspect = w / h; camera.position.z = h / (2 * Math.tan(THREE.MathUtils.degToRad(17.5))); camera.updateProjectionMatrix();

      auraMaterial.uniforms.uResolution.value.set(w, h);
      root.dataset.auraResolution = `${canvas.width}x${canvas.height}`;
    }
    const attachment=new THREE.Vector3(),anchor=new THREE.Vector3(),tangent=new THREE.Vector3(),near=new THREE.Vector3(),far=new THREE.Vector3();
    const paused = () => document.hidden || root.dataset.renderPaused === 'true';
    const start = () => { cancelSceneFrame(raf); previous = 0;paintAt=0;auraAt=0;pressure.length=0;warmAt=0;intervals.length=0;measureAt=0;measureFrames=0;measureCpu=0;measureMax=0;pointerUntil=0;lastFps=0; if (!disposed && !paused()) raf = requestSceneFrame(draw); };
    let smokeFrames=0;
    let measureAt=0, measureFrames=0, measureCpu=0, measureMax=0; const intervals:number[]=[];
    function draw(now: number) {
      raf=0;if(disposed || paused())return;
      // This canvas is decoration only. The interactive DOM deck has its own 60 fps clock.
      // Slow smoke/cards idle at 15 Hz, leave the stage to the foreground during a chapter
      // transition (12 Hz) and run at 30 Hz only while the mouse drives the parallax.
      const fps=ambientFps({busy:root.dataset.motionBusy==='true',pointer:now<pointerUntil});
      if(!frameDue(now,paintAt,fps)){raf=requestSceneFrame(draw);return;}
      if(lastFps!==fps){lastFps=fps;pressure.length=0;}
      paintAt=frameClock(now,paintAt,fps);
      const measureStart=performance.now();
      if(previous && now-previous<1000)intervals.push(now-previous);
      if(!warmAt)warmAt=now;
      if(previous && now-warmAt>3000)pressure.push(now-previous);
      const pressureTime=pressure.reduce((sum,n)=>sum+n,0);
      if(pressure.length>=12&&pressureTime>=1500){const next=nextRenderScale(renderScale,pressure,fps);if(next!==renderScale || pressureTime>=6500)pressure.length=0;if(next!==renderScale){renderScale=next;resize();}}

      const delta = previous ? Math.min((now - previous) / 1000, .05) : 0; previous = now; elapsed += delta;
      if (w !== innerWidth || h !== innerHeight) resize();
      // Decoration belongs to the whole archive, not to an individual chapter.
      const response = 1 - Math.exp(-delta * 2.6); px += (tx - px) * response; py += (ty - py) * response;
      cards.forEach(card => {
        const { group, z, i, strings, spec } = card;
        const pose=backgroundCardPose(spec,i,elapsed,0,w,h,px*2,py*2);
        card.face.opacity=card.edge.opacity=pose.opacity;
        const projection = (camera.position.z - z) / camera.position.z;
        const width = pose.width * projection;
        group.scale.setScalar(width);
        group.position.set((pose.x-w*.5)*projection,(h*.5-pose.y)*projection,z);
        group.rotation.set(pose.pitch,pose.yaw,-pose.angle);
        group.updateMatrixWorld();
        strings.forEach((line, side) => {
          line.visible = group.visible;
          group.localToWorld(attachment.set(side ? .50 : -.50,.34,.024));
          // The wrap and tail endpoints must share all three transformed coordinates.
          tangent.set(side?1:-1,0,0).transformDirection(group.matrixWorld);
          anchor.copy(attachment).addScaledVector(tangent,width*.25);
          anchor.y=h*.8*projection;
          const points = line.geometry.getAttribute('position');
          near.copy(attachment).addScaledVector(tangent,width*.22);
          far.copy(anchor);far.y-=width*.4;
          for (let j = 0; j < points.count; j++) {
            const f=j/(points.count-1),u=1-f;
            points.setXYZ(j,
              u*u*u*anchor.x+3*u*u*f*far.x+3*u*f*f*near.x+f*f*f*attachment.x,
              u*u*u*anchor.y+3*u*u*f*far.y+3*u*f*f*near.y+f*f*f*attachment.y,
              u*u*u*anchor.z+3*u*u*f*far.z+3*u*f*f*near.z+f*f*f*attachment.z);
          }
          points.needsUpdate = true; line.frustumCulled=false;
        });
      });
      const emberPositions = emberGeometry.getAttribute('position');
      for (let i = 0; i < emberPositions.count; i++) {
        const seed = (i * .618034) % 1;
        const x = .025+seed*.95;
        const y = (i * .137 + elapsed * .024) % 1;
        emberPositions.setXYZ(i, (x - .5) * w + Math.sin(elapsed * .6 + i) * 12, (y - .5) * h, 90);
      }
      emberPositions.needsUpdate = true; emberMaterial.opacity = .12;
      try {
        // Slow decoration gets more spatial detail at 30 Hz; the DOM deck retains its 60 Hz clock.
        if(frameDue(now,auraAt,fps)){
          auraAt=frameClock(now,auraAt,fps);auraMaterial.uniforms.uTime.value=elapsed;
          renderer.setRenderTarget(auraTarget);renderer.clear();
          renderer.render(auraScene,screenCamera);
          ++smokeFrames;
        }
        renderer.setRenderTarget(null);renderer.clear();
        compositeMaterial.uniforms.uTexture.value=auraTarget.texture;renderer.render(compositeScene,screenCamera);
        renderer.clearDepth();renderer.render(scene,camera);
      } catch { onFailure(); return; }
      const cost=performance.now()-measureStart;measureCpu+=cost;measureMax=Math.max(measureMax,cost);measureFrames++;
      if(now-measureAt>=1500 && intervals.length>20){
        const ordered=intervals.sort((a,b)=>a-b);
        root.dataset.graphicsFps=(1000/ordered[Math.floor(ordered.length*.5)]).toFixed(1);
        root.dataset.graphicsP95=ordered[Math.floor(ordered.length*.95)].toFixed(1);
        root.dataset.graphicsCpu=(measureCpu/measureFrames).toFixed(2);
        root.dataset.graphicsCpuMax=measureMax.toFixed(2);
        root.dataset.graphicsDrawCalls=String(renderer.info.render.calls);
        root.dataset.smokeFrames=String(smokeFrames);root.dataset.backgroundEngine='red-smoke';root.dataset.backgroundTargetFps=String(fps);
        root.dataset.graphicsTime = elapsed.toFixed(2);
        root.dataset.auraTarget = 'ambient';
        intervals.length=0;measureCpu=0;measureFrames=0;measureMax=0;measureAt=now;
      }
      raf = requestSceneFrame(draw);
    }
    canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); onFailure(); }, { signal: life.signal });
    document.addEventListener('visibilitychange', start, { signal: life.signal });
    root.addEventListener('ankuzo:render-activity', start, { signal: life.signal });
    root.querySelector('.stage')!.prepend(canvas); resize(); start();
    return cleanup;
  } catch (error) { cleanup(); throw error; }
}
