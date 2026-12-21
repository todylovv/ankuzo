import test from 'node:test';
import assert from 'node:assert/strict';
import * as policy from '../src/art/renderPolicy.js';
test('smoke has a separate raster budget for smooth full and lightweight motion',()=>{
 assert.equal(typeof policy.smokeBudget,'function');
 for(const [w,h] of [[390,844],[1440,900],[3840,2160],[1,1]]){
  for(const light of [false,true]){
   const b=policy.smokeBudget(w,h,1,light);
   assert.ok(b.width>=1&&b.height>=1);
   assert.ok(b.width*b.height<=(light?600000:2200000));
   assert.ok(b.width<=w&&b.height<=h);
  }
 }
 const normal=policy.smokeBudget(1440,900,1),reduced=policy.smokeBudget(1440,900,.55);
 assert.deepEqual(reduced,normal,'Frame pressure cannot make the background blurrier');
});

test('smoke retains detail under load instead of collapsing to a blocky buffer',()=>{
 for(const light of [false,true]){
  const b=policy.smokeBudget(3840,2160,1,light),underLoad=policy.smokeBudget(3840,2160,.55,light);
  assert.deepEqual(underLoad,b);
 }
});

test('full graphics draws ordinary desktop backgrounds at native resolution',()=>{
 for(const [w,h] of [[390,844],[1280,720],[1440,900],[1920,1080]]){
  assert.deepEqual(policy.smokeBudget(w,h,.55),{width:w,height:h});
 }
});
