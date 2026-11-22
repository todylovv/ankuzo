import test from 'node:test';
import assert from 'node:assert/strict';
import * as paint from '../src/art/silkGeometry.js';

test('native cubic strokes preserve every control point and endpoint with constant work per segment',()=>{
  const commands=[],path={moveTo:(...p)=>commands.push(['M',...p]),bezierCurveTo:(...p)=>commands.push(['C',...p])};
  const nodes=[[0,10],[20,40],[50,60],[80,20],[100,5],[130,0],[200,10]];
  paint.traceCubicPath(path,nodes);
  assert.deepEqual(commands,[['M',0,10],['C',20,40,50,60,80,20],['C',100,5,130,0,200,10]]);
  commands.length=0;paint.traceCubicPath(path,nodes,-.3);
  assert.equal(commands.length,3);
  assert.deepEqual(commands.at(-1).slice(-2),[200,9.7]);
});

test('continuous silk retains both ends and paints a long settled rope in three strokes',()=>{
  assert.equal(typeof paint.silkStrokeRuns,'function');
  const points=Array.from({length:181},(_,i)=>[i,Math.sin(i/10)]);
  const runs=paint.silkStrokeRuns(points,0);
  assert.equal(runs.length,1);
  assert.deepEqual(runs[0].points[0],[0,0]);
  assert.deepEqual(runs[0].points.at(-1),points.at(-1));
  assert.equal(runs[0].alpha,1);
});
test('a fading rope preserves the connected route while bounding paint work',()=>{
  assert.equal(typeof paint.silkStrokeRuns,'function');
  const points=Array.from({length:181},(_,i)=>[i,0]);
  const runs=paint.silkStrokeRuns(points,1);
  assert.ok(runs.length<=33);
  assert.ok(runs[0].alpha<.1);
  assert.equal(runs.at(-1).alpha,1);
  assert.deepEqual(runs[0].points[0],[0,0]);
  assert.deepEqual(runs.at(-1).points.at(-1),[180,0]);
  runs.slice(1).forEach((run,i)=>assert.deepEqual(run.points[0],runs[i].points.at(-1)));
});

test('specular edge follows horizontal, vertical and curved silk while staying tied at both ends',()=>{
  for(const points of [
    [[0,0],[10,0],[20,0]],
    [[0,0],[0,10],[0,20]],
    [[0,0],[10,10],[10,10],[20,0]],
    [[4,4],[4,4],[4,4]],
  ]){
    const highlight=paint.silkHighlight(points);
    assert.deepEqual(highlight[0],points[0]);
    assert.deepEqual(highlight.at(-1),points.at(-1));
    highlight.forEach((p,i)=>{
      assert.ok(p.every(Number.isFinite));
      assert.ok(Math.hypot(p[0]-points[i][0],p[1]-points[i][1])<=.300001);
    });
  }
  assert.deepEqual(paint.silkHighlight([[0,0],[10,0],[20,0]])[1],[10,-.3]);
  assert.deepEqual(paint.silkHighlight([[0,0],[0,10],[0,20]])[1],[.3,10]);
});

test('scroll light settles continuously and independently of the refresh rate',()=>{
  for(const busy of [true,false]){
    const initial=busy?1:.45,target=busy?.45:1;
    const whole=paint.silkEnergyGain(initial,busy,.5);
    for(const fps of [30,60,120]){
      let value=initial;
      for(let i=0;i<fps/2;i++)value=paint.silkEnergyGain(value,busy,1/fps);
      assert.ok(Math.abs(value-whole)<1e-12);
      assert.ok(value>.45&&value<1);
      assert.ok(Math.abs(value-target)<Math.abs(initial-target));
    }
    assert.equal(paint.silkEnergyGain(initial,busy,0),initial);
  }
});
