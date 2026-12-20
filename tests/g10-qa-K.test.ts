/** Quality pass K, grade 10 magnetism and induction: the new physics added to 10.4A–10.4B labs. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TUBES, braking, terminal, fallTime, fallen, speedAt, coilEmf, brakingFrom, M_MAG, G } from '../src/labs/10-4b-2/physics.ts';

const near = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} ≉ ${b}`);

test('10.4B-2 magnet in a tube: braking, steady speed and fall time', () => {
  const cu = TUBES[0], pvc = TUBES.find((t) => t.id === 'pvc')!, slit = TUBES.find((t) => t.id === 'slit')!;
  near(terminal(braking(cu, 1.5e-3)), 0.12, 1e-9);
  near(braking(cu, 3e-3), 2 * braking(cu, 1.5e-3), 1e-12);
  assert.equal(terminal(braking(pvc, 1.5e-3)), Infinity);
  near(fallTime(Infinity), Math.sqrt(2 / G), 1e-6);
  near(fallTime(0.12), 1 / 0.12 + 0.12 / G, 1e-4);
  assert.ok(fallTime(terminal(braking(slit, 1.5e-3))) < fallTime(terminal(braking(cu, 1.5e-3))) / 5);
  near(fallen(fallTime(0.3), 0.3), 1, 1e-6);
  near(speedAt(100, 0.3), 0.3, 1e-9);
  near(brakingFrom(8.35), (M_MAG * G * 8.35) / 1, 1e-12);
});

test('10.4B-2 coil EMF follows Lenz: sign flips as the magnet passes and with the pole', () => {
  assert.ok(coilEmf(-0.005, 1, true) > 0);
  assert.ok(coilEmf(0.005, 1, true) < 0);
  near(coilEmf(-0.005, 1, false), -coilEmf(-0.005, 1, true), 1e-12);
  near(coilEmf(-0.005, 2, true), 2 * coilEmf(-0.005, 1, true), 1e-12);
  near(coilEmf(0, 1, true), 0, 1e-12);
  near(Math.abs(coilEmf(-0.0045, 1, true)), 1.80, 0.02);
});

import { PARTICLES, cycFreq, halfTurns, slip, crossings, beamShare, qmFrom } from '../src/labs/10-4a-6/physics.ts';

test('10.4A-6 cyclotron tuning: only the resonance frequency brings the ions to the edge', () => {
  const p = PARTICLES[0], fc = cycFreq(p.q, p.m, 1), n = halfTurns(p.q, p.m, 1, 50e3);
  near(slip(fc, fc), 0);
  const e = crossings(fc, fc, n);
  assert.equal(e.length, n);
  assert.equal(e[e.length - 1], n);
  assert.equal(beamShare(fc, fc, n), 1);
  assert.ok(beamShare(fc * 1.001, fc, n) < 1 && beamShare(fc * 1.001, fc, n) > 0.5);
  assert.equal(beamShare(fc * 1.01, fc, n), 0);
  const lost = crossings(fc * 1.01, fc, n);
  assert.equal(lost[lost.length - 1], 0);
  near(qmFrom(fc, 1), p.q / p.m, 1);
  assert.ok(beamShare(fc * 1.002, fc, halfTurns(p.q, p.m, 1, 150e3)) > beamShare(fc * 1.002, fc, n));
});
