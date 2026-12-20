// Grade 10 quality pass G: the tipping-angle measurement added to 10.1D-2, and checks that every
// reading in the reworked mechanics labs stays on the scale of the instrument drawn for it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as EQ from '../src/labs/10-1d-2/physics.ts';
import * as YM from '../src/labs/10-1c-4/physics.ts';
import * as FR from '../src/labs/10-1c-5/physics.ts';
import * as CP from '../src/labs/10-1c-3/physics.ts';
import * as PR from '../src/labs/10-1b-2/physics.ts';
import * as FA from '../src/labs/10-1d-1/physics.ts';
import * as SL from '../src/labs/10-1c-1/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
const rad = (d: number) => (d * Math.PI) / 180;

test('10.1D-2 tipping angle: tg θ = b/h', () => {
  near(EQ.tipAngle(0.1, 0.1), 45);
  near(EQ.tipAngle(0.06, 0.18), 18.4349, 1e-4);
  near(EQ.tipAngle(0.18, 0.08), 66.0375, 1e-4);
  for (const b of EQ.BLOCKS) near(Math.tan(rad(EQ.tipAngle(b.b, b.h))), b.b / b.h);
});

test('10.1D-2 the centre of mass is highest exactly at the tipping angle', () => {
  for (const { b, h } of EQ.BLOCKS) {
    const T = rad(EQ.tipAngle(b, h));
    near(EQ.comHeight(b, h, 0), h / 2);
    near(EQ.comHeight(b, h, Math.PI / 2), b / 2);
    near(EQ.comHeight(b, h, T), Math.hypot(b, h) / 2);
    assert.ok(EQ.comHeight(b, h, T) > EQ.comHeight(b, h, T - 0.05));
    assert.ok(EQ.comHeight(b, h, T) > EQ.comHeight(b, h, T + 0.05));
    near(EQ.comLever(b, h, T), 0);
  }
});

test('10.1D-2 a block tilted less than θк turns back, more than θк falls over', () => {
  const { b, h } = EQ.BLOCKS[0], T = rad(EQ.tipAngle(b, h));
  assert.ok(EQ.tipAccel(b, h, T - 0.05) < 0);
  assert.ok(EQ.tipAccel(b, h, T + 0.05) > 0);
  near(EQ.tipAccel(b, h, T), 0);
  // I = m(b² + h²)/3 about the edge: θ'' = −mg·lever/I
  near(EQ.tipAccel(0.1, 0.1, 0), (-3 * EQ.G * 0.05) / 0.02);
});

test('10.1C-4 every load keeps the pointer on the 0…42 cm ruler and gives E back', () => {
  for (const cd of YM.CORDS) {
    const dl = YM.extension(0.5 * YM.G, cd.E, cd.S);
    assert.ok((YM.L0 + dl) * 100 < 42, `${cd.id}: ${(YM.L0 + dl) * 100} cm`);
    near(YM.young(YM.stress(0.5 * YM.G, cd.S), YM.strain(dl)), cd.E, 1e-3);
  }
});

test('10.1C-5 the peak pull stays below the 4 N balance and settles at μN', () => {
  for (const s of FR.SURFACES) {
    const N = FR.normal(FR.BLOCK + 0.3);
    assert.ok(FR.staticMax(s.mus, N) < 4);
    near(FR.pullReading(30, s.mu, s.mus, N).F, FR.sliding(s.mu, N), 1e-6);
  }
});

test('10.1C-3 the spring balance (0…1 N) reads mgR/h for every mass and radius', () => {
  for (const m of [0.05, 0.1, 0.15]) for (const R of [0.05, 0.1, 0.15, 0.2, 0.25]) {
    const F = CP.balancePull(m, CP.LEN, R);
    assert.ok(F > 0 && F < 1);
    near(F, CP.forceFromMotion(m, R, CP.period(CP.LEN, R)), 1e-9);
  }
});

test('10.1B-2 every shot lands on the 46 m tape', () => {
  for (let v = 8; v <= 20; v++) for (let a = 10; a <= 80; a += 5) {
    assert.ok(PR.range(v, a) < 46);
    assert.ok(PR.fly(v, a, PR.K_AIR).range < PR.range(v, a));
  }
});

test('10.1D-1 the third balance (0…6 N) can show every resultant of the sliders', () => {
  near(FA.resultant(3, 3, 30), 5.7956, 1e-4);
  for (const a of [30, 60, 90, 120]) assert.ok(FA.resultant(3, 3, a) < 6 && FA.resultant(0.5, 0.5, a) > 0.4);
});

test('10.1C-1 μ comes back from the measured time', () => {
  const b = SL.BLOCKS[0], a = SL.accel(30, b.mu, b.mus), t = SL.timeTo(0.6, a);
  near(SL.muFrom(30, SL.accelFrom(0.6, t)), b.mu, 1e-9);
});
