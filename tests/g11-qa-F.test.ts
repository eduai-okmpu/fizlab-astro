// Grade 11 quality pass (worker F): the measurements behind the reworked 11-3B-2 and 11-3C-4.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as bo from '../src/labs/11-3b-2/physics.ts';
import * as nr from '../src/labs/11-3c-4/physics.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
const rel = (a: number, b: number, r: number) => assert.ok(Math.abs(a - b) <= r * Math.abs(b), `${a} ≉ ${b} (±${r * 100}%)`);

test('11.3B-2 grating goniometer: Balmer angles, λ = d·sinθ and R from the vernier readings', () => {
  near(bo.D_NM, 1666.667, 1e-3);
  near(bo.angleOf(656.28), 23.19, 0.01); // Hα, first order, 600 lines/mm
  near(bo.angleOf(410.17), 14.25, 0.01); // Hδ
  for (const l of bo.BALMER) near(bo.lambdaFrom(bo.angleOf(l.nm)), l.nm, 1e-9);
  assert.ok(bo.angleOf(410.17, bo.D_NM, 2) > 27.5); // second orders lie beyond the telescope's 27.5°
  assert.equal(bo.lineAt(16.9)?.name, 'Hβ');
  assert.equal(bo.lineAt(5), null);
  rel(bo.R_BOHR, 1.09737e7, 1e-5);
  // readings rounded to the vernier's 0.05° still give R within 0.5 % of Bohr's value
  const pts = bo.BALMER.map((l) => { const th = Math.round(bo.angleOf(l.nm) / bo.LC) * bo.LC; return [bo.factor(l.m, 2), 1e9 / bo.lambdaFrom(th)] as [number, number]; });
  rel(bo.rydbergOrigin(pts), bo.R_BOHR, 0.005);
  // one vernier step changes λ by about 1.3 nm here
  near(bo.lambdaFrom(17) - bo.lambdaFrom(16.95), 1.39, 0.02);
});

test('11.3C-4 α ranges: Geiger rule, kinematics conserve energy and momentum, Q from the ranges', () => {
  const [li7, li6] = nr.MEAS;
  near(nr.qMass(li7), 17.35, 0.01);
  near(nr.qMass(li6), 22.37, 0.01);
  near(nr.qMass(li7), nr.qOf(nr.REACTIONS.find((r) => r.id === 'cockcroft')!), 1e-9);
  near(nr.rangeOf(5), 3.47, 0.01);
  near(nr.energyOf(nr.rangeOf(8.7)), 8.7, 1e-9);
  for (const m of nr.MEAS) for (const T of [0.2, 0.4, 0.6]) for (const phi of [0.9, Math.PI / 2, 2.2, -1.3]) {
    const a = nr.alphas(m, T, phi);
    near(a.E[0] + a.E[1], T + nr.qMass(m), 1e-9); // energy
    const p = a.E.map((E, i) => [Math.sqrt(E) * Math.cos(a.dir[i]), Math.sqrt(E) * Math.sin(a.dir[i])]); // ∝ momentum (equal α masses)
    near(p[0][1] + p[1][1], 0, 1e-9); // no momentum across the beam
    assert.ok(p[0][0] + p[1][0] > 0); // the pair carries the beam's momentum forward
  }
  // ranges read to 1 mm give Q to about 0.1 MeV
  const a = nr.alphas(li7, 0.4, 1.1), R = a.E.map((E) => Math.round(nr.rangeOf(E) * 10) / 10);
  near(nr.qMeasured(nr.energyOf(R[0]), nr.energyOf(R[1]), 0.4), 17.35, 0.1);
  const b = nr.alphas(li6, 0.6, 2.0);
  assert.ok(nr.rangeOf(Math.max(...b.E)) < 15.5); // the longest track fits in the chamber
});
