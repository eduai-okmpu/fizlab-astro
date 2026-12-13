import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as com from '../src/labs/7-9-1/physics.ts';
import * as lever from '../src/labs/7-9-2/physics.ts';
import * as plane from '../src/labs/7-9-3/physics.ts';
import * as arm from '../src/labs/7-9-4/physics.ts';
import * as pul from '../src/labs/7-9-5/physics.ts';
import * as gold from '../src/labs/7-9-6/physics.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≠ ${b}`);

test('7.9-1 centre of mass of plates', () => {
  const [tx, ty] = com.centroid([[0, 0], [14, 0], [4, 12]]);
  near(tx, 6); near(ty, 4);
  const [lx, ly] = com.centroid(com.SHAPES[0].pts);
  near(lx, 368 / 88, 1e-9); near(ly, 456 / 88, 1e-9);
  // a plate hung from any hole turns so the centre of mass is straight below
  for (const s of com.SHAPES) {
    const c = com.centroid(s.pts);
    for (const h of s.holes) {
      const a = com.hangAngle(h, c), dx = c[0] - h[0], dy = -(c[1] - h[1]);
      near(dx * Math.cos(a) - dy * Math.sin(a), 0, 1e-9);
      assert.ok(dx * Math.sin(a) + dy * Math.cos(a) > 0);
    }
    // two plumb lines cross at the centre of mass
    const p = com.cross(s.holes[0], c, s.holes[1], c)!;
    near(p[0], c[0], 1e-9); near(p[1], c[1], 1e-9);
  }
});

test('7.9-2 lever balances when F1 l1 = F2 l2', () => {
  assert.ok(lever.balanced(2, 30, 3, 20));
  assert.ok(!lever.balanced(2, 30, 3, 25));
  near(lever.moment(lever.weightOf(3), 20), 3 * 0.05 * 9.8 * 0.2);
  assert.equal(lever.tilt(1, 1), 0);
  assert.ok(lever.tilt(2, 1) > 0);
});

test('7.9-3 inclined plane efficiency', () => {
  // no friction: efficiency 100 %
  near(plane.efficiency(0.3, 0.4, 0), 100, 1e-9);
  // F = mg (sin α + μ cos α), sin α = h/L
  const F = plane.pullForce(0.2, 0.4, 0.3);
  near(F, 0.2 * 9.8 * (0.5 + 0.3 * Math.sqrt(0.75)));
  near(plane.efficiency(0.2, 0.4, 0.3), (0.2 * 9.8 * 0.4) / (F * 0.8) * 100);
  // steeper slope → higher efficiency
  assert.ok(plane.efficiency(0.2, 0.5, 0.3) > plane.efficiency(0.2, 0.1, 0.3));
});

test('7.9-4 force is inversely proportional to its arm', () => {
  near(arm.holdForce(0.2, 10), 0.2 * 9.8);
  near(arm.holdForce(0.2, 40), (0.2 * 9.8) / 4);
  for (const l of [10, 15, 25, 50]) near(arm.moment(arm.holdForce(0.3, l), l), 0.3 * 9.8 * 0.1, 1e-12);
});

test('7.9-5 fixed and movable pulleys', () => {
  near(pul.ropeForce('fixed', 0.2), 0.2 * 9.8);
  near(pul.ropeForce('movable', 0.2, 0), 0.1 * 9.8);
  near(pul.ropeForce('movable', 0.2), 0.24 * 9.8 / 2);
  assert.equal(pul.ropeTravel('movable', 10), 20);
  near(pul.forceGain('movable', 0.4, 0), 2);
  assert.ok(pul.forceGain('movable', 0.1) < pul.forceGain('movable', 0.5));
  // work on the rope equals the work on load and pulley together
  near(pul.ropeForce('movable', 0.3) * pul.ropeTravel('movable', 0.1), (0.3 + pul.BLOCK) * 9.8 * 0.1, 1e-12);
});

test('7.9-6 golden rule: F s = P h', () => {
  for (const k of gold.GAINS) for (const m of [0.2, 0.7]) for (const h of [0.05, 0.12]) near(gold.effortWork(m, h, k), gold.usefulWork(m, h), 1e-12);
  near(gold.effort(1, 4), 9.8 / 4);
  near(gold.leverAngle(0.15), Math.PI / 6, 1e-12);
});
