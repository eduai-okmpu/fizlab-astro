import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as dc from '../src/labs/11-3c-1/physics.ts';

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test('11-3c-1: stopwatch marks every Δt', () => {
  assert.equal(dc.nextMark(0, 20), 20);
  assert.equal(dc.nextMark(20, 20), 40);
  assert.equal(dc.nextMark(39.9, 20), 40);
  for (const i of dc.ISOTOPES) assert.ok(5 * i.T / i.step >= 8, `${i.id} gives at least 8 readings`);
  near(dc.remaining(400, 55.6, 55.6), 200, 1e-9);
});

import * as be from '../src/labs/11-3c-2/physics.ts';
test('11-3c-2: card values give the same Δm within the check tolerance for every nucleus', () => {
  for (const x of be.NUCLIDES) {
    near(be.cardDefect(x.Z, x.A, x.M), be.massDefect(x.Z, x.A, x.M), 1.5e-5);
    near(be.cardEps(x.Z, x.A, x.M), be.perNucleon(x.Z, x.A, x.M), 0.01);
  }
  near(be.cardDefect(2, 4, be.NUCLIDES[1].M), 2 * 1.007825 + 2 * 1.008665 - 4.002603, 1e-12);
});

import * as gd from '../src/labs/11-3c-3/physics.ts';
test('11-3c-3: working voltage lies on the plateau, the plateau is flat', () => {
  const u = gd.workingVoltage();
  assert.ok(u > gd.TUBE.p0 && u < gd.TUBE.p1);
  const n1 = gd.geigerRate(gd.TUBE.p0 + 20, 40), n2 = gd.geigerRate(gd.TUBE.p1 - 20, 40);
  assert.ok(gd.plateauSlope(n1, gd.TUBE.p0 + 20, n2, gd.TUBE.p1 - 20) < 5);
  assert.equal(gd.geigerRate(gd.TUBE.start - 10, 40), 0);
});

import * as cp from '../src/labs/11-4b-2/physics.ts';
test('11-4b-2: the parallax calibrators sit on the period–luminosity line', () => {
  for (const x of cp.CEPHEIDS) if (x.plx) near(cp.meanMag(x) - cp.modulus(cp.fromParallax(x.plx / 1000)), cp.plMag(x.P), 0.06);
  near(cp.plMag(10), -4.05, 1e-12);
});
