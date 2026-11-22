import test from 'node:test';
import assert from 'node:assert/strict';
import { gsap } from 'gsap';
import { requestSceneFrame, cancelSceneFrame } from '../src/art/sceneClock.js';

test('scene renderers share one timestamp, cancellations and next-frame scheduling', () => {
  gsap.ticker.sleep();
  const frames=[];
  const first=requestSceneFrame(now=>{
    frames.push(['foreground',now]);
    requestSceneFrame(next=>frames.push(['next',next]));
  });
  assert.equal(frames.length,0,'Scheduling cannot paint synchronously before its handle is assigned');
  requestSceneFrame(now=>frames.push(['background',now]));
  const cancelled=requestSceneFrame(()=>assert.fail('Disposed renderer must not paint'));
  cancelSceneFrame(cancelled);
  gsap.ticker.tick();
  assert.deepEqual(frames.map(frame=>frame[0]),['foreground','background']);
  assert.equal(frames[0][1],frames[1][1]);
  gsap.ticker.tick();
  assert.deepEqual(frames.map(frame=>frame[0]),['foreground','background','next']);
  cancelSceneFrame(first);
  gsap.ticker.tick();
  assert.equal(frames.length,3,'Completed callbacks must not survive another frame');
  gsap.ticker.sleep();
});
