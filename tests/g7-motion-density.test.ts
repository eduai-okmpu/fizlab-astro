// Grade 7, modules 7.3–7.4: motion and density.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { position, slope, duration } from '../src/labs/7-3-1/physics.ts';
import { speed, timeFor, distance, readTime } from '../src/labs/7-3-2/physics.ts';
import { legTime, totalDistance, totalTime, averageSpeed, meanOfSpeeds, where } from '../src/labs/7-3-3/physics.ts';
import { groundVelocity, relative, seen, treeSeen } from '../src/labs/7-3-4/physics.ts';
import { pathLength, displacement, neighbours } from '../src/labs/7-3-5/physics.ts';
import { SOLIDS, LIQUIDS, density, mass, toSI, closest } from '../src/labs/7-4-1/physics.ts';
import { WEIGHTS, total, tilt, balanced, display, pick } from '../src/labs/7-4-2/physics.ts';
import { apparent, parallax, readingOk } from '../src/labs/7-4-3/physics.ts';
import { ROCKS, overflow, density as rockDensity, toKgM3 } from '../src/labs/7-4-4/physics.ts';
import { PAIRS, alloyVolume, alloyDensity, fractionFromDensity } from '../src/labs/7-4-5/physics.ts';

const near = (a: number, b: number, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≉ ${b}`);

test('7-3-1 position–time graph: x = x0 + vt, slope gives speed', () => {
  const st = [{ v: 2, dt: 3 }, { v: 0, dt: 2 }, { v: -1, dt: 4 }];
  near(position(1, st, 0), 1);
  near(position(1, st, 3), 7);
  near(position(1, st, 4.5), 7);
  near(position(1, st, 9), 3);
  near(slope(0, 1, 3, 7), 2);
  assert.equal(duration(st), 9);
});

test('7-3-2 uniform speed: v = s/t and its inverses', () => {
  near(speed(1.2, 0.6), 2);
  near(timeFor(1.2, 2), 0.6);
  near(distance(2, 0.6), 1.2);
  assert.equal(readTime(0.6049), 0.6);
});

test('7-3-3 average speed is total distance over total time, not the mean of speeds', () => {
  const legs = [{ s: 60, v: 60 }, { s: 60, v: 20 }];
  near(legTime(legs[0]), 1);
  near(totalDistance(legs), 120);
  near(totalTime(legs), 4);
  near(averageSpeed(legs), 30);
  near(meanOfSpeeds(legs), 40);
  assert.deepEqual(where(legs, 2), { i: 1, d: 80 });
});

test('7-3-4 velocities add between frames', () => {
  near(groundVelocity(10, 1.5), 11.5);
  near(relative(11.5, 10), 1.5);
  near(seen('ground', 10, 1.5), 11.5);
  near(seen('train', 10, 1.5), 1.5);
  near(treeSeen('ground', 10), 0);
  near(treeSeen('train', 10), -10);
});

test('7-3-5 path length vs displacement on a street grid', () => {
  const p: [number, number][] = [[0, 0], [3, 0], [3, 4]];
  near(pathLength(p), 7);
  near(displacement(p), 5);
  near(displacement([[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]]), 0);
  assert.ok(neighbours([1, 1], [1, 2]));
  assert.ok(!neighbours([1, 1], [2, 2]));
});

test('7-4-1 density ρ = m/V, table values and SI units', () => {
  near(density(27, 10), 2.7);
  near(mass(7.8, 10), 78);
  near(toSI(2.7), 2700);
  assert.equal(closest(SOLIDS, 8.0).id, 'fe');
  assert.equal(closest(LIQUIDS, 1.02).id, 'water');
  const al = SOLIDS.find((m) => m.id === 'al')!;
  near(al.rho, 2.7);
});

test('7-4-2 lever balance and weight set; electronic tare', () => {
  near(total(WEIGHTS), 211);
  assert.ok(balanced(37.3, total([20, 10, 5, 2, 0.2, 0.1])));
  assert.ok(tilt(40, 30) > 0 && tilt(30, 40) < 0 && Math.abs(tilt(500, 0)) <= 12);
  for (const m of [0.1, 7.7, 123.4, 210.9]) near(total(pick(m)), m, 1e-9);
  near(display(152.6, 48.1), 104.5);
});

test('7-4-3 parallax: eye above reads high, eye below reads low, level reads true', () => {
  near(apparent(60, 60, 0.8), 60);
  assert.ok(parallax(60, 70, 0.8) > 0);
  assert.ok(parallax(60, 50, 0.8) < 0);
  assert.ok(readingOk(61, 60, 2));
  assert.ok(!readingOk(62, 60, 2));
});

test('7-4-4 overflow can: displaced water equals the body volume', () => {
  near(overflow(37), 37);
  const g = ROCKS[0];
  near(rockDensity(g.rho * 40, 40), g.rho);
  near(toKgM3(2.6), 2600);
});

test('7-4-5 alloy density: masses and volumes add', () => {
  const [ag] = PAIRS;
  near(alloyDensity(1, ag.a.rho, ag.b.rho), 19.3);
  near(alloyDensity(0, ag.a.rho, ag.b.rho), 10.5);
  // 250 g gold + 250 g silver: V = 250/19.3 + 250/10.5
  near(alloyVolume(500, 0.5, 19.3, 10.5), 250 / 19.3 + 250 / 10.5);
  near(alloyDensity(0.5, 19.3, 10.5), 500 / (250 / 19.3 + 250 / 10.5));
  assert.ok(alloyDensity(0.5, 19.3, 10.5) < (19.3 + 10.5) / 2);
  for (const w of [0.1, 0.55, 0.9]) near(fractionFromDensity(alloyDensity(w, 19.3, 10.5), 19.3, 10.5), w, 1e-12);
});
