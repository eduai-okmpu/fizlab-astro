// Grade 8, module 8.7: light phenomena.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { refraction, indexFrom, shift, GLASSES } from '../src/labs/8-7-1/physics.ts';
import { imageDist as lensImage, focalFrom, power, magnification, blur } from '../src/labs/8-7-2/physics.ts';
import { trace, reflectDir, incidence, turnByTwo, RAD } from '../src/labs/8-7-3/physics.ts';
import { images, imageCount, rayPath, reflectPt, ANGLES } from '../src/labs/8-7-4/physics.ts';
import { imageOf, bouncePoint, angles as mirrorAngles } from '../src/labs/8-7-5/physics.ts';
import { imageDist as mirrorImage, axisCrossing, kind } from '../src/labs/8-7-6/physics.ts';
import { props, imageDist as thinImage, magnification as thinG } from '../src/labs/8-7-7/physics.ts';
import { needPower, eyePower, imageMm, cameraMm, range, glassesFor, D_RELAX, EYES } from '../src/labs/8-7-8/physics.ts';
import { umbra, penumbra, pointShadow } from '../src/labs/8-7-9/physics.ts';
import { reflectionAngle, reflectedDir, between, rayTurn } from '../src/labs/8-7-10/physics.ts';
import { outAngle, critical, ratio, indexFromCritical } from '../src/labs/8-7-11/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('8.7-1 refraction in a glass plate: n = sin α / sin β', () => {
  near(refraction(0, 1, 1.5)!, 0);
  near(refraction(30, 1, 1.5)!, Math.asin(1 / 3) / RAD);
  near(indexFrom(60, refraction(60, 1, 1.52)!), 1.52, 1e-9);
  assert.equal(refraction(60, 1.5, 1), null);
  near(shift(1, 0, 1.5), 0);
  assert.ok(shift(1, 60, 1.5) > shift(1, 30, 1.5));
  assert.equal(GLASSES.length, 4);
});

test('8.7-2 thin lens on a bench', () => {
  near(lensImage(20, 10)!, 20);
  near(lensImage(30, 10)!, 15);
  assert.equal(lensImage(8, 10), null);
  near(focalFrom(30, 15), 10);
  near(power(10), 10);
  near(magnification(30, 15), 0.5);
  near(blur(20, 20), 0);
  assert.ok(blur(25, 20) > 0);
});

test('8.7-3 periscope: two parallel 45° mirrors send the ray on parallel to itself', () => {
  const [dx, dy] = reflectDir(1, 0, 45 * RAD);
  near(dx, 0); near(dy, 1);
  near(incidence(1, 0, 45 * RAD), 45);
  const segs = [
    { x1: 0, y1: 0, x2: 50, y2: 50, mirror: true },
    { x1: 0, y1: 300, x2: 50, y2: 350, mirror: true },
  ];
  const r = trace(-100, 25, 1, 0, segs, 1000);
  near(r.dir[0], 1); near(r.dir[1], 0, 1e-12);
  assert.equal(r.angles.length, 2);
  near(r.angles[0], 45); near(r.angles[1], 45);
  near(r.pts[2][1], 325);
  const wall = trace(0, 0, 1, 0, [{ x1: 10, y1: -5, x2: 10, y2: 5, mirror: false }]);
  assert.equal(wall.stopped, true);
  near(turnByTwo(45, 0), 90);
});

test('8.7-4 two mirrors at an angle: 360/θ − 1 images', () => {
  for (const t of ANGLES) {
    const a = (t / 3) * RAD;
    assert.equal(images(5 * Math.cos(a), 5 * Math.sin(a), t).length, imageCount(t));
  }
  assert.equal(imageCount(60), 5);
  assert.equal(imageCount(90), 3);
  const [x, y] = reflectPt(3, 4, 0);
  near(x, 3); near(y, -4);
  const P: [number, number] = [5 * Math.cos(20 * RAD), 5 * Math.sin(20 * RAD)];
  const E: [number, number] = [40 * Math.cos(30 * RAD), 40 * Math.sin(30 * RAD)];
  const one = images(P[0], P[1], 60).find((i) => i.seq.length === 1)!;
  const path = rayPath(P, E, one, 60, 30)!;
  assert.equal(path.length, 3);
  // equal path length: object → mirror → eye equals image → eye
  near(Math.hypot(path[1][0] - P[0], path[1][1] - P[1]) + Math.hypot(E[0] - path[1][0], E[1] - path[1][1]), Math.hypot(E[0] - one.x, E[1] - one.y), 1e-9);
});

test('8.7-5 plane mirror: the image is as far behind as the object is in front', () => {
  assert.deepEqual(imageOf(7, 3), [-7, 3]);
  const [, by] = bouncePoint(10, 0, 10, 20);
  near(by, 10);
  const [a, b] = mirrorAngles(8, 2, 5, 12);
  near(a, b, 1e-9);
});

test('8.7-6 concave mirror', () => {
  near(mirrorImage(30, 15)!, 30);
  near(mirrorImage(45, 15)!, 22.5);
  assert.ok(mirrorImage(10, 15)! < 0);
  assert.equal(mirrorImage(15, 15), null);
  near(axisCrossing(0.01, 30), 15, 1e-5);
  assert.ok(axisCrossing(15, 30) < 15);
  assert.deepEqual(kind(30, 15), { real: true, size: 'equal' });
  assert.deepEqual(kind(60, 15), { real: true, size: 'smaller' });
  assert.deepEqual(kind(10, 15), { real: false, size: 'bigger' });
});

test('8.7-7 converging and diverging lenses: properties of the image', () => {
  assert.deepEqual(props(30, 10), { real: true, upright: false, size: 'smaller' });
  assert.deepEqual(props(20, 10), { real: true, upright: false, size: 'equal' });
  assert.deepEqual(props(15, 10), { real: true, upright: false, size: 'bigger' });
  assert.deepEqual(props(5, 10), { real: false, upright: true, size: 'bigger' });
  assert.deepEqual(props(20, -10), { real: false, upright: true, size: 'smaller' });
  near(thinImage(20, -10)!, -20 / 3);
  near(thinG(30, 15), -0.5);
  assert.equal(props(10, 10), null);
});

test('8.7-8 eye and camera', () => {
  near(needPower(Infinity, 17), D_RELAX);
  near(eyePower(0.25, 17), D_RELAX + 4);
  near(imageMm(Infinity, D_RELAX), 17);
  near(cameraMm(Infinity), 50);
  near(cameraMm(0.25), 62.5);
  const [far, nearP] = range(EYES[0].v);
  assert.equal(far, Infinity); near(nearP, 0.25);
  assert.ok(range(EYES[1].v)[0] < 1);
  assert.ok(glassesFor(EYES[1].v) < 0);
  assert.ok(glassesFor(EYES[2].v) > 0);
  near(imageMm(Infinity, eyePower(Infinity, 18, glassesFor(18))), 18, 1e-9);
});

test('8.7-9 shadow and penumbra', () => {
  near(pointShadow(6, 20, 100), 30);
  near(umbra(0, 6, 20, 100), 30);
  near(penumbra(0, 6, 20, 100), 30);
  near(umbra(4, 6, 20, 100), 14);
  near(penumbra(4, 6, 20, 100), 46);
  near(umbra(10, 6, 20, 100), 0);
});

test('8.7-10 law of reflection', () => {
  near(reflectionAngle(35), 35);
  near(between(35), 70);
  near(rayTurn(10), 20);
  near(reflectedDir(Math.PI / 4, 0), -Math.PI / 4);
});

test('8.7-11 total internal reflection', () => {
  near(critical(1.5), Math.asin(2 / 3) / RAD);
  near(critical(1.33), 48.75, 0.01);
  near(outAngle(0, 1.5)!, 0);
  near(outAngle(30, 1.5)!, Math.asin(0.75) / RAD);
  assert.equal(outAngle(45, 1.5), null);
  near(ratio(30, outAngle(30, 1.52)!), 1 / 1.52, 1e-9);
  near(indexFromCritical(critical(1.52)), 1.52, 1e-9);
});
