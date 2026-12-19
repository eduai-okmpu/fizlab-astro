// Grade 11 quality pass (worker C): checks for the physics behind the reworked figures.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as va from '../src/labs/11-2c-2/physics.ts';
import * as me from '../src/labs/11-2c-3/physics.ts';
import * as bb from '../src/labs/11-3a-2/physics.ts';
import * as co from '../src/labs/11-3a-3/physics.ts';
import * as wl from '../src/labs/11-3b-6/physics.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('11.2C-2 the stopwatch time gives back the relativistic speed', () => {
  for (const [up, v] of [[0.6, 0.6], [0.9, 0.9], [0.3, 0.2], [1, 0.5]]) {
    const u = va.addRel(up, v), t = Number(va.flightTime(va.GATES, u).toFixed(3));
    near(va.speedFrom(va.GATES, t), u, 6e-4); // a reading to 0.001 s is enough to see u to three decimals
    assert.ok(u <= 1 + 1e-12);
  }
  near(va.flightTime(va.GATES, 1), 2); // light covers the 6·10⁵ km between the gates in 2 s
});

test('11.2C-3 every process lies on E = 931.5 MeV/u · Δm', () => {
  for (const p of me.PROCESSES) {
    const dm = me.defect(p.before, p.after);
    assert.ok(dm > 0, p.id);
    near(me.energyMeV(dm) / dm, me.U_MEV, 1e-9);
  }
  near(me.energyMeV(me.defect(['H2', 'H3'], ['He4', 'n'])), 17.59, 0.01);
});

test('11.3A-2 radiometer ranges: whole labelled divisions, and the classical curve meets the plot below 10 µm', () => {
  for (const r of bb.RANGES) {
    near(Math.round(r.max / r.major), r.max / r.major, 1e-9);
    near(Math.round(r.major / r.minor), r.major / r.minor, 1e-9);
  }
  for (const T of [800, 1200, 2500]) {
    const top = bb.planck(bb.peakNm(T), T) * 1.2;
    assert.ok(bb.rayleighJeans(10000, T) < top, `T = ${T}`); // Rayleigh–Jeans comes into view on a 0…10 µm axis
    assert.ok(bb.planck(10000, T) < bb.rayleighJeans(10000, T)); // and Planck stays below it
  }
});

test('11.3A-3 the shifted and unshifted Compton peaks are apart from 30°', () => {
  const s = co.shift(30);
  assert.ok(s > 3 * co.WIDTH, `${s} pm`);
  // between the peaks the signal dips below both tops (graphite, weak unshifted line)
  const mid = co.signal(co.L0 + s / 2, 30, 0.35), top = co.signal(co.scattered(30), 30, 0.35);
  assert.ok(mid < top);
});

test('11.3B-6 levels scale as n²/L² with h²/(8m) = 0.376 eV·nm²', () => {
  near(wl.K, 0.376, 1e-3);
  near(wl.energy(3, 0.4), (9 / 0.16) * wl.K, 1e-9);
  near(wl.probability(1, 0, 1), 1, 1e-12);
});
