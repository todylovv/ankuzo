import test from 'node:test';
import assert from 'node:assert/strict';
import { renderBudget, nextRenderScale, frameDue } from '../src/art/renderPolicy.js';
import * as policy from '../src/art/renderPolicy.js';

test('mobile silk bounds Retina raster work while desktop and low-DPR screens retain resolution',()=>{
  assert.equal(typeof policy.silkPixelRatio,'function');
  assert.equal(policy.silkPixelRatio(428,3,'motion'),1.25);
  assert.equal(policy.silkPixelRatio(428,3,'full'),1.5);
  assert.equal(policy.silkPixelRatio(428,1,'full'),1);
  assert.equal(policy.silkPixelRatio(1440,3,'full'),2);
});

test('retina and large displays have bounded work without removing any effects',()=>{
  for(const [w,h,dpr] of [[390,844,3],[1440,900,1.25],[3840,2160,2]]){
    const b=renderBudget(w,h,dpr,1);
    assert.ok(b.width*b.height<=2200000+10000);
    assert.ok(b.auraWidth*b.auraHeight<=450000+2000);
    assert.ok(b.auraWidth>=1 && b.auraHeight>=1);
  }
});

test('load shedding preserves native card sharpness on ordinary displays',()=>{
  for(const [w,h] of [[390,844],[1440,900],[1920,1080]]){
    const b=renderBudget(w,h,1,.55);
    assert.equal(b.width,w);assert.equal(b.height,h);
  }
  assert.ok(renderBudget(1440,900,2,.55).ratio>=1);
  assert.ok(renderBudget(3840,2160,2,.55).width*renderBudget(3840,2160,2,.55).height<=2210000);
});
test('internal resolution responds to sustained load rather than one dropped frame',()=>{
  assert.equal(nextRenderScale(1,[...Array(89).fill(16.7),100]),1);
  assert.ok(nextRenderScale(1,Array(90).fill(35))<1);
  assert.equal(nextRenderScale(.55,Array(90).fill(100)),.55);
  assert.equal(nextRenderScale(.8,Array(90).fill(16.7)),.8);
});
test('very slow full effects adapt within a time window rather than waiting for ninety frames',()=>{
  assert.ok(nextRenderScale(1,Array(12).fill(150))<1);
  assert.equal(nextRenderScale(1,Array(12).fill(50)),1);
  assert.equal(nextRenderScale(1,[...Array(12).fill(16.7),700]),1);
});
test('background work is capped independently of a high-refresh display and resume renders immediately',()=>{
  assert.equal(frameDue(100,0,30),true);
  assert.equal(frameDue(108,100,30),false);
  assert.equal(frameDue(134,100,30),true);
  assert.equal(frameDue(117,100,60),true);
});

test('slow ambient layers idle sparsely, wake for pointer parallax and yield during transitions',()=>{
  assert.equal(policy.ambientFps(),10);
  assert.equal(policy.ambientFps({pointer:true}),30);
  assert.equal(policy.ambientFps({busy:true}),4);
  assert.equal(policy.ambientFps({busy:true,pointer:true}),4);
});

test('30 fps smoke does not interpret its own frame cap as GPU overload',()=>{
  assert.equal(nextRenderScale(1,Array(200).fill(1000/30),30),1);
  assert.equal(nextRenderScale(.7,Array(200).fill(1000/30),30),.75);
  assert.ok(nextRenderScale(1,Array(40).fill(55),30)<1);
});

test('detail recovers only after sustained smooth frames and never exceeds native quality',()=>{
  assert.equal(nextRenderScale(.7,Array(180).fill(1000/60)),.7);
  assert.equal(nextRenderScale(.7,Array(370).fill(1000/60)),.75);
  assert.equal(nextRenderScale(.99,Array(370).fill(1000/60)),1);
  assert.equal(nextRenderScale(.7,[...Array(350).fill(1000/60),...Array(30).fill(40)]),.7);
});

test('fractional frame clocks retain 30/60 fps on 90/144 Hz displays without catch-up bursts',()=>{
  for(const hz of [60,90,120,144,240])for(const target of [30,60]){
    let last=0,frames=0;
    for(let now=1000/hz;now<=10000;now+=1000/hz){
      if(!frameDue(now,last,target))continue;
      last=policy.frameClock(now,last,target);++frames;
    }
    assert.ok(Math.abs(frames-target*10)<=2,`${hz} Hz -> ${frames/10} fps, target ${target}`);
  }
  const afterPause=policy.frameClock(5000,100,30);
  assert.equal(frameDue(5001,afterPause,30),false);
});
