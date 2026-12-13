import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LIQUIDS, liquid, massKg, heat, mixTemperature, heatStep, heatingRate, relax } from '../src/labs/8-1-1/physics.ts';

const water = liquid('water');
const close = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} ≠ ${b}`);

test('1 L of water has a mass of 1 kg', () => close(massKg(1, water), 1));

test('equal amounts of water at 80 °C and 20 °C settle at 50 °C', () => {
  const m = massKg(1, water);
  close(mixTemperature([{ c: water.c, m, t: 80 }, { c: water.c, m, t: 20 }]), 50);
});

test('heat given by the hot water equals heat taken by the cold water', () => {
  const hot = { c: water.c, m: massKg(0.5, water), t: 90 };
  const cold = { c: water.c, m: massKg(2, water), t: 10 };
  const th = mixTemperature([hot, cold]);
  close(heat(hot.c, hot.m, hot.t - th), heat(cold.c, cold.m, th - cold.t), 1e-6);
  close(th, 26);
});

test('the mix always lies between the two starting temperatures', () => {
  for (const a of LIQUIDS) for (const b of LIQUIDS) {
    const th = mixTemperature([{ c: a.c, m: massKg(1.3, a), t: 70 }, { c: b.c, m: massKg(0.4, b), t: 15 }]);
    assert.ok(th > 15 && th < 70, `${a.id}+${b.id}: ${th}`);
  }
});

test('mixing with no mass is refused', () => assert.throws(() => mixTemperature([])));

test('heating stops at the boiling point', () => {
  const alc = liquid('alcohol');
  let t = 70;
  for (let i = 0; i < 1000; i++) t = heatStep(t, alc, 0.2, 0.05);
  close(t, alc.bp);
});

test('heating rate stays within 0.25 to 5 °C per second', () => {
  for (const l of LIQUIDS) for (const V of [0.2, 1, 3]) {
    const r = heatingRate(l, V);
    assert.ok(r >= 0.25 && r <= 5, `${l.id} ${V}: ${r}`);
  }
});

test('the calorimeter thermometer moves toward the mix temperature', () => {
  let t = 20;
  for (let i = 0; i < 400; i++) t = relax(t, 50, 0.05, 2.2);
  close(t, 50, 0.05);
});
