import {test} from 'node:test';
import assert from 'node:assert/strict';
import geometry from '../lasso-tools.js';
const {rect,pointBounds,contained,baseBounds}=geometry;
const pen=(points,size=6,mode='pen')=>({points,size,mode});
const check=(stroke,poly)=>contained(stroke,poly,pointBounds(poly));
test('lasso selects whole strokes and single dots, never cuts a crossing stroke',()=>{
 const poly=rect([10,10],[100,100]);
 assert.equal(check(pen([[22,22],[34,42]]),poly),true);
 assert.equal(check(pen([[35,35]]),poly),true);
 assert.equal(check(pen([[40,40],[125,40]]),poly),false);
 assert.equal(check(pen([[11,11]]),poly),false);
});
test('a long segment cannot cross a concave lasso gap even when its endpoints are inside',()=>{
 const poly=[[0,0],[100,0],[100,100],[70,100],[70,30],[30,30],[30,100],[0,100]];
 assert.equal(check(pen([[15,65],[85,65]]),poly),false);
 assert.equal(check(pen([[15,65],[15,15]]),poly),true);
});
test('tap corners work in either order and include the actual ellipse and rectangle geometry',()=>{
 const poly=rect([90,90],[10,10]);
 for(const mode of ['rect','ellipse'])assert.equal(check(pen([[20,25],[80,75]],6,mode),poly),true);
 assert.equal(check(pen([[20,25],[91,75]],6,'ellipse'),poly),false);
});
test('rotated object bounds keep the same centre and swap extents at 90 degrees',()=>{
 const b=baseBounds({x:100,y:100,inkW:80,inkH:30,rotation:90});
 assert.ok(Math.abs(b.w-30)<1e-8);assert.ok(Math.abs(b.h-80)<1e-8);
 assert.ok(Math.abs(b.x+b.w/2-100)<1e-8);assert.ok(Math.abs(b.y+b.h/2-100)<1e-8);
});
