import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePoints, mapPoints } from '../core.mjs';
const near = (a,b) => assert.ok(Math.abs(a-b)<1e-10, `${a} ≠ ${b}`);
test('maps logical corners and origin onto pixel centers', () => {
  const r = mapPoints(parsePoints('-1,1\n1,-1\n0,0'), 101, 101);
  assert.deepEqual(r.rows.map(p => [p.pixelX,p.pixelY]), [[0,0],[100,100],[50,50]]); assert.equal(r.maxError, 0);
});
test('wide and tall displays retain a centered square', () => {
  let r = mapPoints(parsePoints('-1,1\n1,-1'), 201, 101);
  assert.deepEqual(r.rows.map(p => [p.pixelX,p.pixelY]), [[50,0],[150,100]]);
  r = mapPoints(parsePoints('-1,1\n1,-1'), 101, 201);
  assert.deepEqual(r.rows.map(p => [p.pixelX,p.pixelY]), [[0,50],[100,150]]);
});
test('positive quarter turn is counterclockwise in logical space', () => {
  const p = mapPoints([{x:1,y:0}],101,101,Math.PI/2).rows[0];
  near(p.x,0); near(p.y,1); assert.deepEqual([p.pixelX,p.pixelY],[50,0]);
});
test('out-of-bounds rotations rejected; tiny floating-point boundary residue allowed', () => {
  assert.throws(() => mapPoints([{x:1,y:1}],100,100,Math.PI/4), /leaves/);
  assert.doesNotThrow(() => mapPoints([{x:1,y:1}],100,100,Math.PI));
});
test('round-trip error reflects quantization and decreases in a finer example', () => {
  const points = [{x:0.123,y:0.456}];
  const coarse = mapPoints(points,10,10), fine = mapPoints(points,1000,1000);
  assert.ok(coarse.maxError > fine.maxError); assert.ok(fine.maxError <= Math.SQRT2/999);
  const even = mapPoints([{x:0,y:0}],2,2); near(even.maxError,Math.SQRT2);
});
test('all pixels remain in bounds and error satisfies rounding bound', () => {
  for (const [w,h] of [[2,2],[2,8192],[640,480],[99,100]]) {
    const r = mapPoints(Array.from({length:21},(_,i)=>({x:(i-10)/10,y:(10-i)/10})),w,h);
    for (const p of r.rows) { assert.ok(p.pixelX >= 0 && p.pixelX < w && p.pixelY >= 0 && p.pixelY < h); assert.ok(p.error <= Math.SQRT2/r.span + 1e-12); }
  }
});
test('parser accepts decimal/scientific notation and CRLF', () => assert.deepEqual(parsePoints(' .5, -1e-1\r\n0,1 '),[{x:.5,y:-.1},{x:0,y:1}]));
test('reject malformed numbers, blank lines, missing coordinates and excessive points', () => {
  for (const text of ['',',0','0,','0x1,0','NaN,0','Infinity,0','2,0','0,0,0','0,0\n\n1,1','0,0\n'.repeat(101)]) assert.throws(() => parsePoints(text));
});
test('reject invalid dimensions, points and rotation', () => {
  for (const n of [0,1,8193,2.5,NaN,'100']) assert.throws(()=>mapPoints([{x:0,y:0}],n,100));
  for (const a of [NaN,Infinity,7]) assert.throws(()=>mapPoints([{x:0,y:0}],100,100,a));
  assert.throws(()=>mapPoints([],100,100)); assert.throws(()=>mapPoints([{x:NaN,y:0}],100,100));
});
