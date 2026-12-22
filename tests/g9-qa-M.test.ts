// Grade 9 quality pass, worker M: physics used by the reworked labs 9-2A-1…8 and 9-3A-1…5.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BODIES, weightOf, extension, within } from '../src/labs/9-2a-1/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('9.2A-1 every body fits both the ruler (150 mm) and the 5 N balance on both springs', () => {
  for (const b of BODIES) for (const k of [36, 84]) assert.ok(extension(weightOf(b.m), k) * 1000 < 150);
  near(weightOf(0.4), 3.924);
  assert.ok(within(3.95, 3.924, 0.1)); assert.ok(!within(4.0, 3.924, 0.1));
});

import { R_E, v1, circlePeriod, orbit, period, shape, speedFromPeriod, clockReading } from '../src/labs/9-2a-8/physics.ts';

test('9.2A-8 orbital speed from the period of a circular orbit', () => {
  for (const h of [200e3, 400e3, 1000e3, 2000e3]) near(speedFromPeriod(h, circlePeriod(h)), v1(h), 1e-6);
  near(circlePeriod(400e3) / 60, 92.4, 0.2);            // ISS: about 92 min
  near(speedFromPeriod(0, 2 * Math.PI * R_E / 7900), 7900, 1e-6);
  // the speed grid of the lab (0.05 km/s) always holds a "circle" for every height on the slider
  for (let hk = 200; hk <= 2000; hk += 50) { const v = Math.round(v1(hk * 1e3) / 50) * 50; assert.equal(shape(hk * 1e3, v), 'circle'); }
  // periods of circular orbits fit the 180 min mission clock; reading to 1 min gives v within 1 %
  for (let hk = 200; hk <= 2000; hk += 50) { const T = circlePeriod(hk * 1e3) / 60; assert.ok(T < 180); near(speedFromPeriod(hk * 1e3, clockReading(T) * 60) / v1(hk * 1e3), 1, 0.01); }
  assert.equal(clockReading(91.4), 91); assert.equal(clockReading(91.6), 92);
  const o = orbit(300e3, 7750); near(period(o.a) / 60, 91, 1.5);
});

import { PLACES, period as pendulum } from '../src/labs/9-2a-3/physics.ts';
import { accel } from '../src/labs/9-2a-4/physics.ts';
import { carts } from '../src/labs/9-2a-5/physics.ts';
import { portions, tsiolkovsky } from '../src/labs/9-3a-4/physics.ts';

test('9.2A-3…5, 9.3A-4: values stay on the instruments drawn', () => {
  // 20 oscillations always fit the 15-minute counter of the stopwatch
  for (const p of PLACES) for (const l of [0.3, 1.5]) assert.ok(20 * pendulum(l, p.g) < 15 * 60);
  // Newton II: accelerations stay inside the chart (≤ 1.8 m/s²)
  assert.ok(accel(0.5, 0.1) < 1.8); near(accel(0.56, 0.04), 0.654, 1e-3);
  // carts pushed apart stay on the ±0.6 m ruler after 0.5 s, and m₁s₁ = m₂s₂
  for (const [a, b] of [[0.2, 1], [1, 0.2], [0.5, 0.5]]) { const r = carts(a, b, 0.5); assert.ok(r.s1 < 0.55 && r.s2 < 0.55); near(a * r.s1, b * r.s2, 1e-3); }
  // the rocket's speed fits the 0–7 km/s dial; many portions approach Tsiolkovsky
  assert.ok(portions(5000, 4000, 4000, 100) < 7000);
  near(portions(5000, 4000, 4000, 100) / tsiolkovsky(5000, 4000, 4000), 1, 0.02);
});
