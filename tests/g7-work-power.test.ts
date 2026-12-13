// Grade 7, module 7.7: work and power.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { profile, area, forceAt, upTo } from '../src/labs/7-7-1/physics.ts';
import { pathLength, pointAt, gravityWork, frictionWork, GRAVITY_PATHS, TABLE_PATHS, MASS } from '../src/labs/7-7-2/physics.ts';
import { power, powerFromSpeed, work, VEHICLES, TRACK } from '../src/labs/7-7-3/physics.ts';
import { weight, liftWork, liftPower } from '../src/labs/7-7-4/physics.ts';
import { climbHeight, climbWork, climbPower } from '../src/labs/7-7-5/physics.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('7.7-1 work is the area under the F(s) graph', () => {
  near(area(profile('const', 1, 4, 2)), 4);
  near(area(profile('rise', 0.8, 5, 2)), 2);
  near(area(profile('step', 1, 4, 2)), 3);
  near(area(profile('fall', 1.2, 6, 1)), 6 * 0.6 + 6 * 0.6 / 2);
  near(forceAt(profile('rise', 1, 4, 2), 0.25), 1);
  near(forceAt(profile('step', 1, 4, 2), 0.75), 2);
  near(area(upTo(profile('const', 1, 3, 2), 0.5)), 1.5);
});

test('7.7-2 gravity work depends only on heights, friction work on path length', () => {
  const g = GRAVITY_PATHS.map((p) => gravityWork(MASS, p.pts));
  for (const v of g.slice(0, 4)) near(v, 0.5 * 9.8 * 0.5);
  near(g[4], 0);
  near(pathLength(GRAVITY_PATHS[2].pts), Math.hypot(0.866, 0.5));
  const F = 1.96;
  near(frictionWork(F, TABLE_PATHS[0].pts), -1.568);
  near(frictionWork(F, TABLE_PATHS[3].pts), -F * 1.6);
  assert.ok(frictionWork(F, TABLE_PATHS[2].pts) < frictionWork(F, TABLE_PATHS[1].pts));
  const p = pointAt(TABLE_PATHS[1].pts, 0.6);
  near(p[0], 0.4); near(p[1], 0.2);
});

test('7.7-3 power N = Fs/t = Fv', () => {
  for (const v of VEHICLES) near(power(v.F, TRACK, TRACK / v.v), powerFromSpeed(v.F, v.v), 1e-6);
  near(work(500, 100), 50000);
  near(powerFromSpeed(10000, 3), 30000);
});

test('7.7-4 lifting at constant speed: A = mgh', () => {
  near(weight(0.2), 1.96);
  near(liftWork(weight(0.2), 0.5), 0.98);
  near(liftPower(0.98, 2.5), 0.392);
});

test('7.7-5 climbing stairs: N = mgh/t', () => {
  near(climbHeight(20, 15), 3);
  near(climbWork(50, 3), 1470);
  near(climbPower(50, 20, 15, 10), 147);
});
