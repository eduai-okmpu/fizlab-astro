// Grade 7, module 7.5: interaction of bodies.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SPRINGS, weightN, extensionCm, stiffness, fitK } from '../src/labs/7-5-1/physics.ts';
import { SURFACES, normalForce, friction, startPull, coefficient } from '../src/labs/7-5-2/physics.ts';
import { DYNAMOMETERS, divisionValue, weight, readingOk, overloaded } from '../src/labs/7-5-3/physics.ts';
import { gravity, gFrom, fitSlope } from '../src/labs/7-5-4/physics.ts';
import { MATERIALS, elastic, residual, extension, obeysHooke } from '../src/labs/7-5-5/physics.ts';
import { resultant, resultantSize, balanced } from '../src/labs/7-5-6/physics.ts';
import { braking, slip, safeTime } from '../src/labs/7-5-7/physics.ts';
import { PLANETS, weight as planetWeight, gFrom as planetG, ratioToEarth } from '../src/labs/7-5-8/physics.ts';

const near = (a: number, b: number, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≉ ${b}`);

test('7-5-1 Hooke: F = kx', () => {
  near(weightN(50), 0.49);
  near(extensionCm(0.49, 49), 1);
  near(stiffness(2, 5), 40);
  const k = SPRINGS[1].k, pts = [1, 2, 3].map((n) => [extensionCm(weightN(n * 50), k), weightN(n * 50)] as [number, number]);
  near(fitK(pts), k, 1e-9);
});

test('7-5-2 friction F = μN, independent of area; static friction is larger', () => {
  near(normalForce(200), 1.96);
  const wood = SURFACES.find((s) => s.id === 'wood')!;
  near(friction(wood.mu, 1.96), 0.588);
  assert.ok(startPull(wood.mu, 1.96) > friction(wood.mu, 1.96));
  near(coefficient(0.588, 1.96), 0.3);
});

test('7-5-3 spring balance: division value, half-division reading, range', () => {
  near(divisionValue(1, 2, 10), 0.1);
  assert.deepEqual(DYNAMOMETERS.map((d) => d.c), [0.02, 0.1, 0.2]);
  near(weight(180), 1.764);
  assert.ok(readingOk(1.75, 1.764, 0.1));
  assert.ok(!readingOk(1.9, 1.764, 0.1));
  assert.ok(overloaded(weight(760), 1));
});

test('7-5-4 gravity F = mg, g from the slope', () => {
  near(gravity(500), 4.9);
  near(gFrom(4.9, 500), 9.8);
  near(fitSlope([[0.1, 0.98], [0.3, 2.94], [0.6, 5.88]]), 9.8, 1e-9);
});

test('7-5-5 materials: elastic up to the limit, residual stretch beyond it', () => {
  const sp = MATERIALS.find((m) => m.id === 'spring')!, rub = MATERIALS.find((m) => m.id === 'rubber')!;
  near(elastic(sp, 4), 10);
  near(residual(sp, 5), 0);
  near(residual(sp, 8), 8);
  near(extension(sp, 0, 8), 8);
  assert.ok(obeysHooke(sp, 4) && !obeysHooke(sp, 7) && !obeysHooke(rub, 1));
  // rubber gets stiffer: equal force steps give smaller stretch steps
  assert.ok(elastic(rub, 2) - elastic(rub, 1) > elastic(rub, 6) - elastic(rub, 5));
  near(residual(rub, 8), 0);
});

test('7-5-6 resultant of forces along a line', () => {
  near(resultant(3, 2), 5);
  near(resultant(3, -2), 1);
  near(resultantSize(3, 2, true), 5);
  near(resultantSize(2, 3, false), 1);
  assert.ok(balanced(2.5, 2.5, false) && !balanced(2.5, 2.5, true));
});

test('7-5-7 inertia: the block slides only when the trolley brakes harder than μg', () => {
  near(braking(1, 0.1), 10);
  near(slip(1, 0.5, 0.5), 0);
  near(slip(1, 0.1, 0.2), 1 / 3.92 - 1 / 20);
  assert.ok(slip(1, 0.05, 0.2) > slip(1, 0.1, 0.2));
  near(safeTime(1, 0.5), 1 / 4.9);
});

test('7-5-8 weight on planets; mass stays the same', () => {
  const moon = PLANETS.find((p) => p.id === 'moon')!, earth = PLANETS.find((p) => p.id === 'earth')!;
  near(planetWeight(600, earth.g), 5.88);
  near(planetWeight(600, moon.g), 0.96);
  near(planetG(0.96, 600), 1.6);
  near(ratioToEarth(24.8), 24.8 / 9.8);
});
