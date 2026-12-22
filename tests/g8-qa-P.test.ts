// Grade 8 quality pass, worker P: reading checks and the physics the reworked heat labs rely on.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as L811 from '../src/labs/8-1-1/physics.ts';
import * as L812 from '../src/labs/8-1-2/physics.ts';
import * as L813 from '../src/labs/8-1-3/physics.ts';
import * as L814 from '../src/labs/8-1-4/physics.ts';
import * as L815 from '../src/labs/8-1-5/physics.ts';
import * as L821 from '../src/labs/8-2-1/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

// The labs accept a typed reading within half a scale division (QA-P withinHalf).
const withinHalf = (typed: number, truth: number, division: number) => Math.abs(typed - truth) <= division / 2 + 1e-9;

test('a thermometer reading is accepted within half a division', () => {
  assert.ok(withinHalf(20.5, 20.9, 1));
  assert.ok(!withinHalf(20.3, 20.9, 1));
  assert.ok(withinHalf(34.5, 34.4, 0.5));
  assert.ok(!withinHalf(34.0, 34.4, 0.5));
});

test('8.1-1 heat balance with typed readings: Q₁ = Q₂ at the true θ', () => {
  const w = L811.liquid('water'), oil = L811.liquid('oil');
  const hot = { c: w.c, m: L811.massKg(1.5, w), t: 60 }, cold = { c: oil.c, m: L811.massKg(1, oil), t: 20 };
  const th = L811.mixTemperature([hot, cold]);
  near(L811.heat(hot.c, hot.m, hot.t - th), L811.heat(cold.c, cold.m, th - cold.t), 1e-6);
  assert.ok(th > 50 && th < 60);
});

test('8.1-2 aluminium in water: θ readable on a 0,5 °C scale and c recovered', () => {
  const al = L812.METALS[0], th = L812.finalTemp(al.c, 0.15, 100, 0.15, 20);
  near(th, (920 * 0.15 * 100 + 4200 * 0.15 * 20) / (920 * 0.15 + 4200 * 0.15), 1e-9);
  near(L812.specificHeat(0.15, 20, 0.15, 100, th), 920, 1e-6);
  // a reading off by half a division changes c by several per cent
  assert.ok(Math.abs(L812.specificHeat(0.15, 20, 0.15, 100, th + 0.25) - 920) / 920 > 0.02);
});

test('8.1-3 and 8.1-4 heater: Q = Pτ equals c·m·Δt', () => {
  const tau = L813.timeFor(0.3, 20);
  near(L813.heaterHeat(tau), L813.heat(4200, 0.3, 20));
  near(L813.tempAfter(18, tau, 0.3), 38);
  const water = L814.LIQUIDS[0];
  near(L814.deltaT(L814.heaterHeat(60), water.c, 0.2), 6000 / 840);
});

test('8.1-5 fuel: efficiency from m₁ − m₂ and the water warming', () => {
  const f = L815.FUELS[0], m1 = 141.37, burned = 1.8, t = L815.waterTemp(20, burned, f.q, f.share, 0.2);
  const eta = L815.efficiency(L815.usefulHeat(0.2, t - 20), L815.fuelHeat(f.q, m1 - (m1 - burned)));
  near(eta, f.share * 100, 1e-6);
});

test('8.2-1 ice: λ from the readings', () => {
  const th = L821.finalTemp(0.2, 45, 0.03);
  assert.ok(th > 0 && th < 45);
  near(L821.latentHeat(0.2, 45, 0.03, th), L821.LAMBDA_ICE, 1e-6);
});
