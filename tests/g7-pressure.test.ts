// Grade 7, module 7.6: pressure.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { weightInAir, buoyant, weightInLiquid, displacedWeight } from '../src/labs/7-6-1/physics.ts';
import { outcome, submergedFraction } from '../src/labs/7-6-2/physics.ts';
import { waterAbove, densityFrom, levels } from '../src/labs/7-6-3/physics.ts';
import { area, pullForce, pressureFrom } from '../src/labs/7-6-4/physics.ts';
import { faceArea, pressure as solidPressure, stackWeight } from '../src/labs/7-6-5/physics.ts';
import { pressureAt as liquidPressure, manometer, fromManometer } from '../src/labs/7-6-6/physics.ts';
import { pressure as pressPressure, bigForce, bigStroke, work } from '../src/labs/7-6-7/physics.ts';
import { mmHgAt, metresPerMmHg, heightFrom } from '../src/labs/7-6-8/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('7.6-1 Archimedes: buoyant force equals the weight of the liquid pushed out', () => {
  near(weightInAir(100, 2700), 2.646);
  near(buoyant(1000, 100), 0.98);
  near(weightInLiquid(100, 2700, 1000, 100), 2.646 - 0.98);
  near(buoyant(1200, 50), displacedWeight(1200, 50));
  near(buoyant(1000, 0), 0);
});

test('7.6-2 floating: compare densities', () => {
  assert.equal(outcome(500, 1000), 'floats');
  assert.equal(outcome(1000, 1000), 'hovers');
  assert.equal(outcome(7800, 1000), 'sinks');
  assert.equal(outcome(7800, 13600), 'floats');
  near(submergedFraction(900, 1000), 0.9);
  near(submergedFraction(2700, 1000), 1);
});

test('7.6-3 communicating vessels: equal pressure at the boundary', () => {
  near(waterAbove(10, 900), 9);
  near(densityFrom(8, 10), 800);
  const L = levels(10, 10, 800);
  near(L.oilTop - L.boundary, 10);
  near((L.oilTop - L.boundary) * 800, (L.waterTop - L.boundary) * 1000);
});

test('7.6-4 syringe: p = ΔF / S', () => {
  near(area(2), Math.PI * 1e-4);
  const F = pullForce(2, 0.8, true);
  near(F, 101300 * Math.PI * 1e-4 + 0.8);
  near(pressureFrom(F, pullForce(2, 0.8, false), 2), 101300, 1e-6);
});

test('7.6-5 solid pressure: p = F / S', () => {
  near(faceArea(20, 10), 0.02);
  near(stackWeight(1), 17.64);
  near(solidPressure(stackWeight(1), faceArea(20, 10)), 882);
  near(solidPressure(stackWeight(1), faceArea(10, 5)), 3528);
});

test('7.6-6 liquid pressure: p = ρgh, the manometer reads in cm of water', () => {
  near(liquidPressure(1000, 10), 980);
  near(liquidPressure(800, 10), 784);
  near(manometer(980), 10);
  near(fromManometer(manometer(1234)), 1234);
});

test('7.6-7 hydraulic press: F₂/F₁ = S₂/S₁, no gain in work', () => {
  near(bigForce(50, 2, 80), 2000);
  near(pressPressure(50, 2), 250000);
  near(pressPressure(50, 2), pressPressure(bigForce(50, 2, 80), 80));
  near(bigStroke(10, 2, 80), 0.25);
  near(work(50, 10), work(bigForce(50, 2, 80), bigStroke(10, 2, 80)));
});

test('7.6-8 air pressure falls with height', () => {
  near(mmHgAt(0), 760, 0.01);
  near(mmHgAt(800), 691, 1);
  near(mmHgAt(7010), 307, 2);
  assert.ok(mmHgAt(-28) > 760);
  const m = metresPerMmHg(0);
  assert.ok(m > 10.5 && m < 11.5, String(m));
  assert.ok(metresPerMmHg(3000) > metresPerMmHg(0));
  near(heightFrom(mmHgAt(2500)), 2500, 1e-6);
});
