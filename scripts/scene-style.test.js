import test from 'node:test';
import assert from 'node:assert/strict';
import {backgroundCards,backgroundCardPose} from '../src/art/sceneStyle.js';

test('background card poses stay continuous and reversible at every chapter and viewport',()=>{
  for(const [w,h] of [[320,568],[390,844],[745,900],[1440,900],[2560,1440]]){
    backgroundCards.forEach((card,index)=>{
      for(let phase=0;phase<=4;phase+=.02){
        const a=backgroundCardPose(card,index,20,phase,w,h);
        const b=backgroundCardPose(card,index,20,phase+.001,w,h);
        assert.ok(Object.values(a).every(Number.isFinite));
        assert.ok(a.opacity>=0 && a.opacity<=card.alpha);
        assert.ok(Math.abs(a.opacity-b.opacity)<.002);
        assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<1);
        assert.deepEqual(backgroundCardPose(card,index,20,phase,w,h),a);
      }
    });
  }
});

test('decoration recedes behind the copy without dimming its printed texture',()=>{
  const card={...backgroundCards[3],x:.24,y:.43};
  const behind=backgroundCardPose(card,0,0,0,1440,900);
  const clear=backgroundCardPose({...card,x:.85},0,0,0,1440,900);
  assert.ok(behind.opacity<clear.opacity*.3);
  const still=backgroundCardPose(card,0,0,0,1440,900,0,0);
  const pointer=backgroundCardPose(card,0,0,0,1440,900,1,1);
  assert.ok(Math.abs(pointer.x-still.x)<18);
  assert.ok(Math.abs(pointer.y-still.y)<9);
});

test('PlayStation and every other chapter keep exactly the same background at the same instant',()=>{
  for(const [w,h] of [[390,844],[1440,900]])backgroundCards.forEach((card,index)=>{
    const initial=backgroundCardPose(card,index,23,0,w,h,.2,-.1);
    for(const phase of [.5,1,1.5,2,2.5,3,3.5,4]){
      assert.deepEqual(backgroundCardPose(card,index,23,phase,w,h,.2,-.1),initial);
    }
  });
});
