// Grade 10, module 10.3B: capacitors.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as b1 from '../src/labs/10-3b-1/physics.ts';
import * as b2 from '../src/labs/10-3b-2/physics.ts';
import * as b3 from '../src/labs/10-3b-3/physics.ts';
import * as b4 from '../src/labs/10-3b-4/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
const rel = (a: number, b: number, r = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * r, `${a} ≉ ${b}`);

test('10.3B-1 parallel-plate capacitance', () => {
  rel(b1.capacitance(1, 0.01, 0.001), 88.54e-12);
  rel(b1.capacitance(7, 0.04, 0.002), 7 * 8.854e-12 * 20);
  rel(b1.capacitance(1, 0.02, 0.002) / b1.capacitance(1, 0.02, 0.004), 2);
  near(b1.epsOf('glass'), 7);
  near(b1.epsFrom(b1.capacitance(6, 0.03, 0.005), b1.capacitance(1, 0.03, 0.005)), 6);
  rel(b1.charge(100e-12, 50), 5e-9);
});

test('10.3B-2 capacitors in series and in parallel', () => {
  near(b2.series(2, 6), 1.5);
  near(b2.parallel(2, 6), 8);
  near(b2.total('single', 4, 10), 4);
  const [u1, u2] = b2.voltages('series', 2, 6, 12);
  near(u1, 9); near(u2, 3); near(u1 + u2, 12);
  near(b2.charge(2, u1), b2.charge(6, u2));
  assert.deepEqual(b2.voltages('parallel', 2, 6, 12), [12, 12]);
  assert.ok(b2.series(3, 10) < 3);
});

test('10.3B-3 RC charging and discharging', () => {
  near(b3.tau(10, 220), 2.2);
  const T = b3.tau(22, 470);
  near(b3.uAt(T, 0, b3.E, T), b3.E * b3.ONE_TAU);
  near(b3.uAt(T, 6, 0, T), 6 * Math.exp(-1));
  near(b3.uAt(0, 2, b3.E, T), 2);
  assert.ok(b3.uAt(5 * T, 0, b3.E, T) > 0.99 * b3.E);
  near(b3.tauFromPoint(3, b3.uAt(3, 0, b3.E, T), 0, b3.E), T, 1e-9);
  near(b3.tauFromPoint(4, b3.uAt(4, 5, 0, T), 5, 0), T, 1e-9);
  near(b3.current(0, b3.E, 10), 0.6);
  assert.ok(b3.current(3, 0, 10) < 0);
  near(b3.ONE_TAU, 0.6321, 1e-4);
});

test('10.3B-4 energy of a charged capacitor', () => {
  near(b4.energy(2200e-6, 10), 0.11);
  near(b4.energy(1000e-6, 12) / b4.energy(1000e-6, 6), 4);
  const W = b4.energy(4700e-6, 12), h = b4.height(W, 0.02);
  assert.ok(h > 0.8 && h < 0.92, `h = ${h}`);
  near(b4.energyFromHeight(h, 0.02), W);
  near(b4.given(0, 10), 1); near(b4.given(10, 10), 0); near(b4.given(5, 10), 0.75);
});
