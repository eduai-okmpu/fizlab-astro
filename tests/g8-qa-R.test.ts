// Grade 8 quality pass, worker R (labs 8.5-6 … 8.6-9): the reworked figures rely on these
// ranges: every value fits the instrument drawn for it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as c6 from '../src/labs/8-5-6/physics.ts';
import * as c7 from '../src/labs/8-5-7/physics.ts';
import * as c8 from '../src/labs/8-5-8/physics.ts';
import * as c10 from '../src/labs/8-5-10/physics.ts';
import * as c11 from '../src/labs/8-5-11/physics.ts';
import { axialField, deflection } from '../src/labs/8-6-1/physics.ts';
import { current as emCurrent, clips, MAX_CLIPS } from '../src/labs/8-6-2/physics.ts';
import { magnetField, azimuth } from '../src/labs/8-6-3/physics.ts';
import { MATERIALS, fieldBehind, clipHolds, B0 } from '../src/labs/8-6-4/physics.ts';
import { COINS, jumpGap, magnetic } from '../src/labs/8-6-5/physics.ts';
import { RODS, moment, deflection as deflect6 } from '../src/labs/8-6-6/physics.ts';
import { MAGNETS, field, releaseT, CURIE_NI } from '../src/labs/8-6-7/physics.ts';
import { steadyOmega, revs } from '../src/labs/8-6-8/physics.ts';
import { peakCurrent, linkage } from '../src/labs/8-6-9/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('8.5-6 every wire can be measured on one of the meter ranges', () => {
  for (const m of c6.MATERIALS) {
    const R = c6.resistance(m.rho), I = c6.current(R, 0.5);
    assert.ok(I <= 3 && c6.current(R, 4.5) * R <= 15, m.id);
    near(c6.resistivity(R), m.rho, 1e-12);
  }
});

test('8.5-7 lamp currents stay on the 0.6 A scale and the 3 W lamp takes more power in parallel', () => {
  const s = c7.series(), p = c7.parallel();
  assert.ok(p.I[0] < 0.6 && p.I[1] < 0.6 && s.I < 0.6);
  assert.ok(c7.power(p.U, p.I[0]) > c7.power(p.U, p.I[1]));
  assert.ok(c7.power(s.U[1], s.I) > c7.power(s.U[0], s.I), 'in series the 1.2 W lamp takes more power');
});

test('8.5-8 the rheostat current stays on the 0.6 A scale', () => {
  const [lo, hi] = c8.range();
  assert.ok(lo > 0.1 && hi < 0.6);
  near(c8.current(0), hi);
});

test('8.5-10 a heater run: efficiency below 1 because of the cup and the losses', () => {
  let T = 20; const U = 10, I = c10.heaterI(U), m = 0.15;
  for (let i = 0; i < 3000; i++) T = c10.heatStep(T, U * I, m, 0.1, 20);
  const eta = c10.efficiency(c10.usefulHeat(m, 20, T), c10.work(U, I, 300));
  assert.ok(eta > 0.8 && eta < 0.95, String(eta));
  assert.ok(T < 60, 'stays on the thermometer scale');
});

test('8.5-11 the coils give resistances the 1 A ammeter can measure at 3 V', () => {
  for (const k of c11.COILS) {
    const R = c11.resistance(c11.trueLength(k), k.d);
    assert.ok(3 / R <= 1, String(R));
    near(c11.lengthFromR(R, k.d), c11.trueLength(k), 1e-9);
  }
});

test('8.6-1 compass deflections along the 10…26 cm ruler are readable (5°…85°)', () => {
  const a10 = deflection(axialField(0.1)), a26 = deflection(axialField(0.26));
  assert.ok(a10 < 89 && a26 > 5 && a10 > a26);
});

test('8.6-2 electromagnet: current fits the 3 A ammeter, clips need the iron core', () => {
  assert.ok(emCurrent(50, 0) < 3);
  assert.equal(clips(200, emCurrent(200, 0), false), 0);
  assert.ok(clips(200, emCurrent(200, 0), true) <= MAX_CLIPS);
  assert.equal(clips(100, 0.6, true), 2);
});

test('8.6-3 water compass: a magnet 28…45 cm away turns the needle by 5°…30°', () => {
  const near28 = 360 - azimuth(magnetField(0.28)), far45 = 360 - azimuth(magnetField(0.45));
  assert.ok(near28 > 20 && near28 < 30, String(near28));
  assert.ok(far45 > 4 && far45 < 8, String(far45));
});

test('8.6-4 only steel screens; the field always fits the 50 mT scale', () => {
  for (const m of MATERIALS) for (let n = 0; n <= 4; n++) {
    const B = fieldBehind(m.t, n);
    assert.ok(B <= 50 && B > 0);
    if (m.id !== 'steel') near(B, B0);
  }
  assert.equal(clipHolds(fieldBehind(0.45, 1)), true);
  assert.equal(clipHolds(fieldBehind(0.45, 2)), false);
});

test('8.6-5 attracted coins jump from 1…3 cm, the others never', () => {
  for (const k of COINS) {
    const g = jumpGap(k.f, k.m);
    if (magnetic(k.f)) assert.ok(g > 10 && g < 30, k.id); else assert.equal(g, 0);
  }
});

test('8.6-6 domains: the steel needle keeps its magnetisation, soft iron hardly does', () => {
  const [steel, iron, cu] = RODS;
  assert.ok(deflect6(moment(steel.mSat, steel.keep, steel.n0, 40)) > 50);
  assert.ok(deflect6(moment(iron.mSat, iron.keep, iron.n0, 40)) < 30);
  assert.equal(moment(cu.mSat, cu.keep, cu.n0, 40), 0);
});

test('8.6-7 the fields fit the teslameter scales and nickel lets go below its Curie point', () => {
  const [fe, nd] = MAGNETS;
  assert.ok(field(fe.B20, fe.k, fe.tMax, 20) <= 50);
  assert.ok(field(nd.B20, nd.k, nd.tMax, 20) <= 100);
  near(field(fe.B20, fe.k, fe.tMax, 90), 34.4, 1e-9);
  assert.ok(field(nd.B20, nd.k, nd.tMax, 20, 95) < nd.B20, 'a neodymium magnet heated past 80 °C keeps part of the loss');
  assert.ok(releaseT() > 300 && releaseT() < CURIE_NI);
});

test('8.6-8 the motor speed stays on the 5 rev/s tachometer', () => {
  assert.ok(revs(steadyOmega(6, 200, 0.4)) < 5);
  assert.equal(steadyOmega(1, 50, 0.1), 0);
});

test('8.6-9 the peak current fits the ±200 μA galvanometer and grows with N and v', () => {
  assert.ok(peakCurrent(400, 0.6) * 1e6 < 200);
  assert.ok(peakCurrent(100, 0.1) * 1e6 > 5);
  near(peakCurrent(200, 0.6) / peakCurrent(200, 0.3), 2, 0.02);
  assert.ok(linkage(200, 0) > linkage(200, -0.25) * 20);
});
