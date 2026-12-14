// Grade 10, modules 10.2C–10.2D: thermodynamics, liquids and solids.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as L1 from '../src/labs/10-2c-1/physics.ts';
import * as L2 from '../src/labs/10-2c-2/physics.ts';
import * as L3 from '../src/labs/10-2c-3/physics.ts';
import * as L4 from '../src/labs/10-2c-4/physics.ts';
import * as L5 from '../src/labs/10-2c-5/physics.ts';
import * as L6 from '../src/labs/10-2c-6/physics.ts';
import * as D1 from '../src/labs/10-2d-1/physics.ts';
import * as D2 from '../src/labs/10-2d-2/physics.ts';
import * as D3 from '../src/labs/10-2d-3/physics.ts';
import * as D4 from '../src/labs/10-2d-4/physics.ts';
import * as D5 from '../src/labs/10-2d-5/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('10.2C-1 specific heat by electrical heating', () => {
  near(L1.current(12), 4);
  near(L1.power(12, 4), 48);
  near(L1.specificHeat(12, 4, 600, 1, 32), 900);
  // with no loss the warming is P·t/(mc)
  near(L1.temperature(20, 48, 600, 900, 1, 1e-9), 52, 1e-3);
  // with loss the block warms a little less
  assert.ok(L1.temperature(20, 48, 600, 900) < 52);
  assert.ok(L1.temperature(20, 48, 600, 900) > 51);
});

test('10.2C-2 molar heat capacities and Dulong–Petit', () => {
  near(L2.specific(24.2, 26.98), 896.96, 0.01);
  near(L2.molar(385, 63.55), 24.47, 0.01);
  const K = L2.calHeatCap();
  near(K, 675);
  for (const m of L2.METALS) {
    const c = L2.specific(m.C, m.M), th = L2.finalTemp(c, L2.M_SAMPLE, 100, 20);
    // the heat balance holds and the inverse formula gives c back
    near(c * L2.M_SAMPLE * (100 - th), K * (th - 20), 1e-6);
    near(L2.specificFrom(20, th), c, 1e-6);
    // every metal is within 10 % of 3R
    assert.ok(Math.abs(m.C / (3 * L2.R) - 1) < 0.1, m.id);
  }
});

test('10.2C-3 first law Q = ΔU + A in four processes', () => {
  near(L3.pressure(300, 1e-3), 124710, 1e-6);
  for (const p of ['V', 'p', 'T', 'Q'] as const) {
    const s = L3.after(p, 60);
    near(s.Q, s.dU + s.A, 1e-9);
    near(s.dU, L3.deltaU(s.T - L3.T0), 1e-9);
  }
  const iso = L3.after('V', 60); near(iso.A, 0); near(iso.dU, 60);
  const bar = L3.after('p', 50); near(bar.A / bar.Q, 0.4, 1e-12); near(bar.p, L3.pressure(300, 1e-3), 1e-6);
  near(bar.A, bar.p * (bar.V - L3.V0), 1e-9); // A = pΔV
  const th = L3.after('T', 40); near(th.T, 300); near(th.A, 40); near(th.p * th.V, L3.pressure(300, 1e-3) * 1e-3, 1e-9);
  const ad = L3.after('Q', 50); near(ad.Q, 0); near(ad.A, -50); assert.ok(ad.T > 300 && ad.V < 1e-3);
  near(ad.p * ad.V ** (5 / 3), L3.pressure(300, 1e-3) * 1e-3 ** (5 / 3), 1e-12); // pV^γ = const
  assert.equal(L3.path('p', 50, 10).length, 11);
});

test('10.2C-4 work as the area under the p–V curve', () => {
  near(L4.work({ proc: 'p', V1: 2, V2: 7, p1: 300, p2: 0 }), 1500);
  near(L4.work({ proc: 'L', V1: 2, V2: 6, p1: 400, p2: 200 }), 1200);
  near(L4.work({ proc: 'T', V1: 2, V2: 4, p1: 200, p2: 0 }), 400 * Math.log(2), 1e-9);
  near(L4.work({ proc: 'p', V1: 6, V2: 2, p1: 100, p2: 0 }), -400);
  for (const proc of ['p', 'T', 'S', 'L'] as const) {
    const o = { proc, V1: 1.5, V2: 8, p1: 450, p2: 120 };
    near(L4.areaNumeric(o), L4.work(o), 0.05);
  }
  const ad = { proc: 'S' as const, V1: 2, V2: 4, p1: 400, p2: 0 };
  near(L4.endPressure(ad), 400 * 0.5 ** 1.4, 1e-9);
  assert.ok(L4.work(ad) < L4.work({ ...ad, proc: 'T' }));
  near(L4.maxPressure({ proc: 'T', V1: 4, V2: 1, p1: 100, p2: 0 }), 400);
});

test('10.2C-5 Carnot cycle: η = 1 − T₂/T₁', () => {
  const cy = { T1: 500, T2: 300, r: 2 };
  const v = L5.corners(cy);
  near(v[1], 2); near(v[3] / v[0], v[2] / v[1], 1e-12);
  // adiabats: T·V^(γ−1) is constant
  near(500 * v[1] ** (2 / 3), 300 * v[2] ** (2 / 3), 1e-9);
  near(L5.heatIn(cy), 0.1 * 8.314 * 500 * Math.log(2), 1e-9);
  near(1 - L5.heatOut(cy) / L5.heatIn(cy), L5.carnot(500, 300), 1e-12);
  near(L5.carnot(500, 300), 0.4);
  near(L5.cycleWork(cy), L5.heatIn(cy) * 0.4, 1e-9);
  // the phase walks through the corners
  near(L5.at(cy, 1).V, v[1], 1e-9); near(L5.at(cy, 2).T, 300, 1e-9); near(L5.at(cy, 1.5).p, L5.pressure(L5.at(cy, 1.5).T, L5.at(cy, 1.5).V), 1e-9);
  near(L5.pressure(600, 1), 498.84, 1e-9);
});

test('10.2C-6 refrigerator and heat pump coefficients', () => {
  near(L6.copMax('pump', 27, -3), 300.15 / 30, 1e-9);
  near(L6.copMax('fridge', 27, -3), 270.15 / 30, 1e-9);
  near(L6.copMax('pump', 20, 0) - L6.copMax('fridge', 20, 0), 1, 1e-12);
  for (const m of ['pump', 'fridge'] as const) {
    const e = L6.energies(m, 22, -10, 2, 1);
    near(e.Q1, L6.heatHot(e.Q2, e.A), 1e-12);
    assert.ok(L6.copReal(m, 22, -10) < L6.copMax(m, 22, -10));
  }
  // colder outside → lower coefficient
  assert.ok(L6.copReal('pump', 22, -20) < L6.copReal('pump', 22, 5));
  const e = L6.energies('pump', 22, -10, 2, 1);
  near(e.Q1 / e.A, L6.copReal('pump', 22, -10), 1e-12);
});

test('10.2D-1 humidity from the dew point', () => {
  near(D1.satPressure(20), 2.338, 0.01);
  near(D1.satPressure(0), 0.6112, 1e-9);
  near(D1.humidity(20, 20), 100, 1e-9);
  near(D1.humidity(25, D1.dewPoint(25, 60)), 60, 1e-9);
  near(D1.tableValue(10), 1.23, 1e-9);
  near(D1.vapourDensity(D1.satPressure(20), 20), 17.3, 0.1);
  assert.equal(D1.TABLE_T.length, 32);
  assert.ok(D1.dewPoint(22, 40) < 10 && D1.dewPoint(22, 40) > 7);
});

test('10.2D-2 surface tension by counting drops', () => {
  const w = D2.LIQUIDS[0];
  const v = D2.dropVolume(w.sigma, w.rho);
  near(v * 1e6, 0.0466, 2e-4); // about 0.047 mL per drop of water
  near(D2.sigmaFrom(100 * v, 100, w.rho), w.sigma, 1e-12);
  near(D2.dropMass(w.sigma) * 9.81, w.sigma * Math.PI * 2e-3, 1e-12);
  for (const l of D2.LIQUIDS) near(D2.sigmaFrom(50 * D2.dropVolume(l.sigma, l.rho), 50, l.rho), l.sigma, 1e-12);
});

test('10.2D-3 capillary height (Jurin)', () => {
  near(D3.height(0.0728, 0, 1000, 0.5e-3) * 1000, 29.68, 0.01);
  const hg = D3.LIQUIDS[3];
  assert.ok(D3.height(hg.sigma, hg.theta, hg.rho, 0.5e-3) < 0);
  near(D3.height(0.0728, 0, 1000, 0.25e-3) / D3.height(0.0728, 0, 1000, 0.5e-3), 2, 1e-12);
  for (const l of D3.LIQUIDS) {
    const h = D3.height(l.sigma, l.theta, l.rho, 0.75e-3);
    near(D3.sigmaFrom(h, 0.75e-3, l.rho, l.theta), l.sigma, 1e-12);
    // every column fits the −30…70 mm ruler
    for (const r of D3.RADII) { const mm = D3.height(l.sigma, l.theta, l.rho, r * 1e-3) * 1000; assert.ok(mm > -30 && mm < 70, l.id); }
  }
});

test('10.2D-4 heating curves: a crystal has a flat step, an amorphous body does not', () => {
  const [naph, , rosin] = D4.SUBSTANCES;
  near(D4.enthalpy(naph, 80), 0.02 * 1300 * 60, 1e-9);
  near(D4.tempOf(naph, D4.enthalpy(naph, 80) + 1000), 80); // melting: temperature stays at tm
  near(D4.tempOf(naph, D4.enthalpy(naph, 85)), 85, 1e-9);
  near(D4.enthalpy(naph, 85) - D4.enthalpy(naph, 80), 0.02 * 1.5e5 + 0.02 * 1700 * 5, 1e-9);
  near(D4.meltedFraction(naph, D4.enthalpy(naph, 80) + 1500), 0.5, 1e-12);
  for (const T of [30, 60, 75, 90]) near(D4.tempOf(rosin, D4.enthalpy(rosin, T)), T, 1e-6);
  // crystal: many readings in a row at tm; amorphous: temperature keeps rising
  const n = [200, 300, 400, 500].map((t) => D4.tempAt(naph, t));
  for (const T of n) near(T, 80, 1e-9);
  const r = [200, 300, 400, 500].map((t) => D4.tempAt(rosin, t));
  for (let i = 1; i < r.length; i++) assert.ok(r[i] > r[i - 1] + 0.5);
  assert.ok(D4.tempAt(naph, 1200) < D4.T_BATH);
});

test('10.2D-5 saturated vapour: Boyle above V_sat, flat p₀ below', () => {
  for (const t of [20, 40, 60, 80]) {
    const ps = D5.satPressure(t);
    near(D5.pressure(D5.V_SAT, t), ps, 1e-9);
    near(D5.pressure(2 * D5.V_SAT, t), ps / 2, 1e-9); // unsaturated: pV = const
    near(D5.pressure(0.5 * D5.V_SAT, t), ps, 1e-12); // saturated: p = p₀
    near(D5.liquidMass(0.5 * D5.V_SAT, t), D5.waterMass(t) / 2, 1e-12);
    near(D5.liquidMass(2 * D5.V_SAT, t), 0);
    assert.ok(ps <= D5.RANGES[t].max);
  }
  near(D5.satDensity(20), 17.3, 0.1);
  assert.ok(D5.satPressure(80) > 6 * D5.satPressure(40));
});
