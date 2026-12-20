/** Quality pass, batch I (grade 10): new physics of the reworked thermodynamics, liquids and electrostatics labs. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as E2 from '../src/labs/10-3a-2/physics.ts';
import * as L3 from '../src/labs/10-2c-3/physics.ts';
import * as L4 from '../src/labs/10-2c-4/physics.ts';
import * as L5 from '../src/labs/10-2c-5/physics.ts';
import * as D2 from '../src/labs/10-2d-2/physics.ts';
import * as E1 from '../src/labs/10-3a-1/physics.ts';

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} ≉ ${b}`);

test('10-3a-2: direction and vector sum of two fields', () => {
  near(E2.direction([1, 0]), 0, 1e-9);
  near(E2.direction([0, 1]), 90, 1e-9);
  near(E2.direction([-1, -1]), 225, 1e-9);
  near(E2.angleDiff(355, 5), 10, 1e-9);
  const [E, t] = E2.addPolar(3, 0, 4, 90);
  near(E, 5, 1e-9); near(t, 53.13, 0.01);
  const [E0] = E2.addPolar(10, 30, 10, 210);
  near(E0, 0, 1e-9);
});

test('10-3a-2: superposition of measured single fields equals the field of both', () => {
  const qs = [{ x: 0.06, y: 0.07, q: 4e-9 }, { x: 0.14, y: 0.07, q: -6e-9 }];
  const P = [0.1, 0.11] as const;
  const a = E2.fieldAt([qs[0]], ...P), b = E2.fieldAt([qs[1]], ...P), ab = E2.fieldAt(qs, ...P);
  const [E, t] = E2.addPolar(Math.hypot(...a), E2.direction(a), Math.hypot(...b), E2.direction(b));
  near(E, Math.hypot(...ab), 1e-6 * E); near(E2.angleDiff(t, E2.direction(ab)), 0, 1e-6);
  // 4 nC at 4√2 cm: E = kq/r² ≈ 11.2 kN/C
  near(Math.hypot(...a) / 1000, 11.23, 0.02);
});

test('10-2c-3: ΔU and A from exact readings add up to Q in every process', () => {
  for (const proc of ['V', 'p', 'T', 'Q'] as const) {
    const s = L3.after(proc, 80);
    const U = L3.deltaUFrom(s.T), A = L3.workFrom(proc, s.V * 1000, s.p / 1000);
    near(U, s.dU, 1e-9); near(A, s.A, 1e-6); near(U + A, s.Q, 1e-6);
  }
  near(L3.shareU('p'), 0.6, 1e-12);
  // the instruments' ranges cover every state reached
  for (const proc of ['V', 'p', 'T', 'Q'] as const) for (const E of [20, 100]) {
    const s = L3.after(proc, E);
    assert.ok(s.T >= L3.SCALES.T.min && s.T <= L3.SCALES.T.max && s.p / 1000 <= L3.SCALES.p.max && s.V * 1000 <= L3.SCALES.V.max);
  }
});

test('10-2c-4: trapezia under measured points approach the exact work', () => {
  near(L4.trapezoid([[2, 300], [7, 300]]), 1500, 1e-9);
  near(L4.trapezoid([[2, 300]]), 0, 0);
  const o = { proc: 'T' as const, V1: 2, V2: 8, p1: 250, p2: 0 };
  const coarse = [2, 4, 6, 8].map((v) => [v, L4.pAt(o, v)] as [number, number]);
  const fine = Array.from({ length: 13 }, (_, i) => 2 + i * 0.5).map((v) => [v, L4.pAt(o, v)] as [number, number]);
  const A = L4.work(o);
  near(A, 500 * Math.log(4), 1e-9);
  assert.ok(L4.trapezoid(coarse) > A && L4.trapezoid(fine) > A); // a convex curve: chords lie above it
  assert.ok(L4.trapezoid(fine) - A < (L4.trapezoid(coarse) - A) / 4);
  // the gauge covers the whole run
  assert.ok(L4.pAt({ ...o, p1: 300 }, 2) <= L4.GAUGE.max);
});

test('10-2c-5: efficiency from the two heat counters equals the Carnot value', () => {
  for (const cy of [{ T1: 500, T2: 300, r: 2 }, { T1: 600, T2: 250, r: 1.5 }, { T1: 400, T2: 350, r: 2.5 }]) {
    const e = (L5.heatIn(cy) - L5.heatOut(cy)) / L5.heatIn(cy);
    near(e, L5.carnot(cy.T1, cy.T2), 1e-9);
  }
});

test('10-2d-2: slope of V(N) gives the drop volume and σ', () => {
  const w = D2.LIQUIDS[0], v1 = D2.dropVolume(w.sigma, w.rho) * 1e6; // mL
  near(v1, 0.0466, 0.0005);
  const pts = [40, 80, 120].map((N) => [N, N * v1] as [number, number]);
  near(D2.slope0(pts), v1, 1e-12);
  near(D2.sigmaFrom(D2.slope0(pts) * 1e-6, 1, w.rho), w.sigma, 1e-9);
});

test('10-3a-1: realistic charges of tens of nanocoulombs give forces of millinewtons', () => {
  near(E1.force(20e-9, 30e-9, 0.1) * 1000, 0.539, 0.001);
  near(E1.force(50e-9, 50e-9, 0.03) * 1000, 25, 0.05);
  assert.ok(E1.force(10e-9, 10e-9, 0.19) * 1000 > 0.02);
});
