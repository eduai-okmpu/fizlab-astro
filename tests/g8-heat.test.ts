// Grade 8, modules 8.1–8.3: heat, states of matter, thermodynamics.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as L812 from '../src/labs/8-1-2/physics.ts';
import * as L813 from '../src/labs/8-1-3/physics.ts';
import * as L814 from '../src/labs/8-1-4/physics.ts';
import * as L815 from '../src/labs/8-1-5/physics.ts';
import * as L816 from '../src/labs/8-1-6/physics.ts';
import * as L817 from '../src/labs/8-1-7/physics.ts';
import * as L818 from '../src/labs/8-1-8/physics.ts';
import * as L821 from '../src/labs/8-2-1/physics.ts';
import * as L822 from '../src/labs/8-2-2/physics.ts';
import * as L823 from '../src/labs/8-2-3/physics.ts';
import * as L824 from '../src/labs/8-2-4/physics.ts';
import * as L825 from '../src/labs/8-2-5/physics.ts';
import * as L826 from '../src/labs/8-2-6/physics.ts';
import * as L827 from '../src/labs/8-2-7/physics.ts';
import * as L831 from '../src/labs/8-3-1/physics.ts';
import * as L832 from '../src/labs/8-3-2/physics.ts';
import * as L833 from '../src/labs/8-3-3/physics.ts';
import * as L834 from '../src/labs/8-3-4/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('8.1-2 specific heat of a solid: heat balance', () => {
  near(L812.heat(4200, 0.2, 10), 8400);
  const al = L812.METALS[0], theta = L812.finalTemp(al.c, 0.1, 100, 0.2, 20);
  near(L812.heat(al.c, 0.1, 100 - theta), L812.heat(4200, 0.2, theta - 20), 1e-6);
  near(L812.specificHeat(0.2, 20, 0.1, 100, theta), 920, 1e-6);
  near(L812.volumeCm3(270, 2700), 100);
});

test('8.1-3 heat grows with mass: Q = c·m·Δt', () => {
  near(L813.heat(4200, 0.5, 20), 42000);
  near(L813.timeFor(0.5, 20), 168);
  near(L813.tempAfter(20, 168, 0.5), 40);
  near(L813.heaterHeat(10), 2500);
  near(L813.timeFor(1, 20) / L813.timeFor(0.5, 20), 2);
});

test('8.1-4 heat grows with the temperature change', () => {
  near(L814.heaterHeat(L814.STEP), 3000);
  near(L814.deltaT(3000, 4200, 0.1), 3000 / 420);
  near(L814.heat(1700, 0.2, 10), 3400);
  const water = L814.LIQUIDS.find((l) => l.id === 'water')!, oil = L814.LIQUIDS.find((l) => l.id === 'oil')!;
  assert.ok(L814.deltaT(3000, oil.c, 0.1) > L814.deltaT(3000, water.c, 0.1));
});

test('8.1-5 burning fuel: useful heat and efficiency', () => {
  near(L815.fuelHeat(2.7e7, 2), 54000);
  near(L815.usefulHeat(0.2, 20), 16800);
  near(L815.efficiency(16800, 54000), 16800 / 540);
  const t = L815.waterTemp(20, 2, 2.7e7, 0.35, 0.2);
  near(L815.efficiency(L815.usefulHeat(0.2, t - 20), L815.fuelHeat(2.7e7, 2)), 35, 1e-9);
});

test('8.1-6 heat transfer: conduction, convection, radiation', () => {
  const cu = L816.RODS[0], glass = L816.RODS[3];
  near(L816.diffusivity(cu.k, cu.rho, cu.c), 400 / (8900 * 400));
  assert.ok(L816.diffusivity(cu.k, cu.rho, cu.c) > 100 * L816.diffusivity(glass.k, glass.rho, glass.c));
  const T = Array(21).fill(L816.T_AIR);
  L816.rodStep(T, L816.diffusivity(cu.k, cu.rho, cu.c), L816.lossRate(cu.rho, cu.c), 30);
  assert.equal(T[0], L816.T_HOT);
  for (let i = 1; i < T.length; i++) assert.ok(T[i] <= T[i - 1] + 1e-9 && T[i] >= L816.T_AIR - 1e-9);
  near(L816.rodAt(T, 0), L816.T_HOT);
  const [top, bot] = L816.waterLayers(20, 20, 100, 'below', 0.5, 10), [top2, bot2] = L816.waterLayers(20, 20, 100, 'above', 0.5, 10);
  near(top + bot, top2 + bot2, 1e-9);
  assert.ok(bot > bot2);
  assert.ok(L816.canRate(0.95, 20) > L816.canRate(0.1, 20));
  near(L816.canRate(0.5, 20, 0), 0);
});

test('8.1-7 molecules move faster when hotter', () => {
  near(L817.rmsSpeed(300), Math.sqrt((3 * 8.314 * 300) / 0.028));
  assert.ok(Math.abs(L817.rmsSpeed(300) - 517) < 1);
  near(L817.diffusionRatio(1200, 300), 8);
  near(L817.modelSpeed(1200), 200);
  near(L817.modelFreePath(600), 16);
  near(L817.mixedShare([0, 10, 20, 30], [true, true, false, true], 15), 1 / 3);
  near(L817.toKelvin(27), 300.15);
});

test('8.1-8 temperature scales', () => {
  near(L818.toKelvin(0), 273.15);
  near(L818.fromKelvin(373.15), 100);
  near(L818.toFahrenheit(100), 212);
  near(L818.fromFahrenheit(98.6), 37);
  near(L818.toFahrenheit(L818.SAME_CF), L818.SAME_CF);
});

test('8.2-1 latent heat of fusion of ice', () => {
  const theta = L821.finalTemp(0.2, 50, 0.05);
  near(L821.latentHeat(0.2, 50, 0.05, theta), L821.LAMBDA_ICE, 1e-6);
  near(L821.meltHeat(0.1), 34000);
  near(L821.maxIce(0.2, 50), (4200 * 0.2 * 50) / 3.4e5);
  near(L821.finalTemp(0.2, 50, L821.maxIce(0.2, 50)), 0, 1e-9);
});

test('8.2-2 heating curve: plateaus at melting and boiling', () => {
  const ice = L822.SUBSTANCES[0], m = 0.1;
  near(L822.stateAfter(ice, m, 0).t, -20);
  const q1 = 2100 * m * 20;
  assert.equal(L822.stateAfter(ice, m, q1 + 1000).phase, 'melting');
  near(L822.stateAfter(ice, m, q1 + 17000).solid, 0.5);
  const s = L822.stateAfter(ice, m, q1 + 34000 + 4200 * m * 50);
  assert.equal(s.phase, 'liquid'); near(s.t, 50);
  assert.equal(L822.stateAfter(ice, m, 1e6).phase, 'boiling');
  near(L822.meltTime(ice, m, 100), 340);
});

test('8.2-3 ice melts at 0 °C; salt lowers the melting point', () => {
  near(L823.meltPoint(0, 0.1), 0);
  assert.ok(L823.meltPoint(0.005, 0.1) < -3 && L823.meltPoint(0.005, 0.1) > -3.4);
  near(L823.meltPoint(1, 0.1), L823.EUTECTIC);
  const mix = { ice: 0.2, water: 0.002, salt: 0, t: 0 }, e0 = L823.energy(mix);
  L823.addHeat(mix, 3400);
  near(mix.t, 0, 1e-9); near(mix.ice, 0.19, 1e-9);
  near(L823.energy(mix), e0 + 3400, 1e-6);
  near(L823.airHeat(22), 0);
});

test('8.2-4 evaporation: faster when warm, windy and dry', () => {
  const water = L824.LIQUIDS[0], alc = L824.LIQUIDS[1];
  assert.ok(Math.abs(L824.satPressure(water, 100) - 101325) < 200);
  assert.ok(Math.abs(L824.satPressure(water, 20) - 2339) < 20);
  near(L824.dishArea(0.1), Math.PI * 0.0025);
  const S = L824.dishArea(0.1);
  assert.ok(L824.rate(water, S, 20, 2, 0.5) > L824.rate(water, S, 20, 0, 0.5));
  assert.ok(L824.rate(water, S, 20, 0, 0.3) > L824.rate(water, S, 20, 0, 0.8));
  near(L824.rate(water, S, 20, 0, 1), 0);
  assert.ok(L824.rate(alc, S, 20, 0, 0.5) > L824.rate(water, S, 20, 0, 0.5));
});

test('8.2-5 three states of matter', () => {
  const water = L825.SUBSTANCES[0];
  assert.equal(L825.phaseAt(water, 250), 'solid');
  assert.equal(L825.phaseAt(water, 300), 'liquid');
  assert.equal(L825.phaseAt(water, 400), 'gas');
  near(L825.rmsSpeed(300, 0.018), Math.sqrt((3 * 8.314 * 300) / 0.018));
});

test('8.2-6 psychrometer: relative humidity from dry and wet bulbs', () => {
  assert.ok(Math.abs(L826.satPressure(20) - 23.37) < 0.05);
  assert.equal(L826.tableValue(20, 0), 100);
  assert.ok(Math.abs(L826.tableValue(20, 3) - 74) <= 1);
  assert.ok(Math.abs(L826.tableValue(14, 4) - 60) <= 1);
  for (const t of L826.ROWS) for (let d = 1; d < L826.COLS.length; d++) assert.ok(L826.tableValue(t, d) < L826.tableValue(t, d - 1));
  assert.ok(Math.abs(L826.absHumidity(100, 20) - 17.3) < 0.1);
  near(L826.dewPoint(20, 100), 20, 1e-9);
  assert.ok(Math.abs(L826.dewPoint(20, 50) - 9.3) < 0.2);
});

test('8.2-7 boiling point falls with pressure', () => {
  assert.ok(Math.abs(L827.satPressure(100) - L827.P_NORMAL) < 0.1);
  assert.ok(Math.abs(L827.boilingPoint(L827.P_NORMAL) - 100) < 0.05);
  near(L827.satPressure(L827.boilingPoint(50)), 50, 1e-6);
  assert.ok(Math.abs(L827.boilingPoint(200) - 120.2) < 0.5);
  const tb = (id: string) => L827.boilingPoint(L827.PLACES.find((p) => p.id === id)!.p);
  assert.ok(Math.abs(tb('almaty') - 97.2) < 0.5);
  assert.ok(Math.abs(tb('everest') - 72) < 2);
  near(L827.pressureAt(0), L827.P_NORMAL);
});

test('8.3-1 heated gas does work: Q = ΔU + A', () => {
  near(L831.gasPressure(0), L831.P0);
  near(L831.gasPressure(2), 101300 + 19600);
  const p = L831.gasPressure(2), T0 = 293.15, n = L831.moles(p, 1e-4, T0);
  const dh = L831.heightAt(0.1, T0, T0 + 100) - 0.1;
  near(L831.gasWork(p, dh), n * L831.R * 100, 1e-9);
  near(L831.heatIn(n, 100), L831.deltaU(n, 100) + L831.gasWork(p, dh), 1e-9);
  assert.ok(L831.liftEnergy(2, dh) < L831.gasWork(p, dh));
  assert.ok(Math.abs(L831.steamPressure(100) - 101325) < 200);
  near(L831.corkSpeed(30000), Math.sqrt((2 * 30000 * 2e-4 * 0.02) / 0.004));
  near(L831.corkSpeed(-5), 0);
});

test('8.3-2 thermal equilibrium: heat given equals heat taken', () => {
  const C = L832.CUPS[1].c * L832.CUPS[1].m, theta = L832.finalTemp(0.1, 70, 0.1, 20, C);
  const b = L832.balance(0.1, 70, 0.1, 20, C, theta);
  near(b.given, b.taken, 1e-6);
  near(L832.finalTemp(0.1, 70, 0.1, 20, 0), 45);
  const lossy = L832.finalTemp(0.1, 70, 0.1, 20, C, 0.1), bl = L832.balance(0.1, 70, 0.1, 20, C, lossy);
  near(bl.taken / bl.given, 0.9, 1e-9);
});

test('8.3-3 four-stroke cycle', () => {
  assert.equal(L833.strokeAt(10), 'intake');
  assert.equal(L833.strokeAt(200), 'compression');
  assert.equal(L833.strokeAt(400), 'power');
  assert.equal(L833.strokeAt(600), 'exhaust');
  assert.equal(L833.strokeAt(730), 'intake');
  assert.deepEqual(L833.valves(90), { intake: true, exhaust: false });
  assert.deepEqual(L833.valves(450), { intake: false, exhaust: false });
  near(L833.volumeShare(0, 10), 0.1);
  near(L833.volumeShare(180, 10), 1);
  near(L833.pistonX(0, 1, 3.5), 4.5);
  near(L833.pressure(359.999, 10), 10 ** 1.4, 1e-3);
  assert.equal(L833.pressure(90, 10), 1);
  near(L833.ottoEfficiency(10), 1 - 10 ** -0.4);
  near(L833.powerStrokes(3000), 25);
});

test('8.3-4 heat-engine efficiency never beats the ideal engine', () => {
  near(L834.idealEfficiency(327, 27), 0.5, 1e-3);
  near(L834.efficiency(30, 100), 0.3);
  near(L834.liftWork(1, 0.5), 4.9);
  near(L834.heatToCooler(40, 10), 30);
  for (const t1 of [100, 250, 400]) for (const t2 of [0, 30, 60]) assert.ok(L834.modelEfficiency(t1, t2) < L834.idealEfficiency(t1, t2));
  assert.ok(L834.idealEfficiency(400, 20) > L834.idealEfficiency(200, 20));
  assert.ok(L834.idealEfficiency(200, 0) > L834.idealEfficiency(200, 50));
});
