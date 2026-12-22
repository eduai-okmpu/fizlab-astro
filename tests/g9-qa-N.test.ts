/** Quality pass N (grade 9, oscillations and waves 9.3B): physics of the reworked labs. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as pg from '../src/labs/9-3b-1/physics.ts';

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test('9-3b-1: lengths stay in whole cm inside 0,30…1,90 m', () => {
  for (const r of [0, 0.37, 0.99]) {
    for (const l0 of [0.3, 0.85, 1.9]) {
      for (const d of [1, -1] as const) {
        const l = pg.nextLength(l0, d, r);
        assert.ok(l >= 0.3 && l <= 1.9, String(l));
        near(l * 100, Math.round(l * 100), 1e-9);
        assert.ok(Math.abs(l - l0) >= 0.099, `${l0} → ${l}`);
      }
    }
  }
});

test('9-3b-1: the phase grows by 2π per period, g from l and T', () => {
  const l = 1, g = 9.81, s = { th: 0.1, w: 0 }, T = pg.period(l, g, 0.1), dt = T / 2000;
  let ph = pg.phase(s.th, s.w, l, g), acc = 0;
  for (let i = 0; i < 2000; i++) {
    pg.step(s, dt, l, g);
    const p = pg.phase(s.th, s.w, l, g);
    let d = p - ph; if (d < -Math.PI) d += 2 * Math.PI; if (d > Math.PI) d -= 2 * Math.PI;
    acc += d; ph = p;
  }
  near(acc, 2 * Math.PI, 0.02);
  near(pg.gFrom(1, pg.period0(1, 9.81)), 9.81, 1e-9);
});

import * as pp from '../src/labs/9-3b-3/physics.ts';
test('9-3b-3: the light gate counts two passes per oscillation; difference in %', () => {
  assert.equal(pp.gateDone(9, 5), false);
  assert.equal(pp.gateDone(10, 5), true);
  near(pp.diffPct(2.02, 2.0), 1, 1e-9);
  // passes of the bob through the lowest point come every half period
  const l = 0.8, s = { th: 0.1, w: 0 }, dt = 1e-4;
  let last = s.th, n = 0, t = 0, t0 = 0;
  while (n < 11) { pp.step(s, dt, l); t += dt; if (Math.sign(s.th) !== Math.sign(last)) { if (n === 0) t0 = t; n++; } last = s.th; }
  near(t - t0, 5 * pp.period(l, 0.1), 0.002);
});

import * as mo from '../src/labs/9-3b-7/physics.ts';
test('9-3b-7: pulses of SOS and the speed from τ', () => {
  const p = mo.pulses(mo.encode('SOS'), 0.3, 0.1);
  assert.equal(p.length, 9);
  near(p[0][0], 0.3, 1e-9);
  near(p[8][1] - p[0][0], mo.units(mo.encode('SOS')) * 0.1, 1e-9);
  assert.equal(mo.units(mo.encode('SOS')), 27);
  near(mo.wpmFrom(0.1), 12, 1e-9);
  for (const w of mo.WORDS.kk.concat(mo.WORDS.en)) assert.ok(mo.units(mo.encode(w)) * 0.2 < 16, w);
});

import * as em from '../src/labs/9-3b-11/physics.ts';
test('9-3b-11: standing-wave nodes every λ/2 in front of the plate, λ = 2(x₂ − x₁)/n', () => {
  const L = em.C / 10.5e9; // m
  near(em.standing(0, L), 0, 1e-12);
  near(em.standing(L / 2, L), 0, 1e-12);
  near(em.standing(L / 4, L), 1, 1e-12);
  near(em.lambdaFrom(10, 20, 7), 20 / 7, 1e-12);
  near(em.toNode(57.0 - 3 * 1.428, 57.0, 2.856), 0, 1e-9);
  near(em.toNode(57.0 - 0.714, 57.0, 2.856), 0.714, 1e-9);
  for (const g of em.GENS) assert.ok(em.bandOf(em.C / g.f) === 'micro', g.id);
});
