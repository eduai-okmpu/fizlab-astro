// Grade 9, module 9.3B: oscillations and waves.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as pg from '../src/labs/9-3b-1/physics.ts';
import * as rip from '../src/labs/9-3b-2/physics.ts';
import * as pp from '../src/labs/9-3b-3/physics.ts';
import * as res from '../src/labs/9-3b-4/physics.ts';
import * as cord from '../src/labs/9-3b-5/physics.ts';
import * as ph from '../src/labs/9-3b-6/physics.ts';
import * as mo from '../src/labs/9-3b-7/physics.ts';
import * as sp from '../src/labs/9-3b-8/physics.ts';
import * as snd from '../src/labs/9-3b-9/physics.ts';
import * as lc from '../src/labs/9-3b-10/physics.ts';
import * as em from '../src/labs/9-3b-11/physics.ts';
import * as pr from '../src/labs/9-3b-12/physics.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('9.3B-1 pendulum: g from l and T, and the simulated period', () => {
  near(pg.period0(1, 9.81), 2.0060666807106475, 1e-12);
  near(pg.gFrom(1, pg.period0(1, 9.81)), 9.81, 1e-12);
  const s = { th: 0.1, w: 0 }, dt = 0.001;
  let t = 0, crossings = 0, last = s.th, tFirst = 0, tLast = 0;
  while (crossings < 5) { pg.step(s, dt, 1, 9.81); t += dt; if (last > 0 && s.th <= 0) { crossings++; if (crossings === 1) tFirst = t; tLast = t; } last = s.th; }
  near((tLast - tFirst) / 4, pg.period(1, 9.81, 0.1), 2e-3);
  assert.ok(pg.period(1, 9.81, 0.5) > pg.period0(1, 9.81));
});

test('9.3B-2 ripple tank: wavelength and speed of surface waves', () => {
  const f = 10, h = 0.006;
  near(rip.omegaOf(rip.waveNumber(f, h), h), 2 * Math.PI * f, 1e-6);
  near(rip.speed(f, h), rip.wavelength(f, h) * f, 1e-12);
  assert.ok(rip.speed(2, 0.003) < rip.shallow(0.003) * 1.05);
  const lam = rip.wavelength(10, 0.006);
  assert.ok(lam > 0.015 && lam < 0.03, `λ = ${lam}`);
});

test('9.3B-3 pendulum period does not depend on mass, grows with length', () => {
  near(pp.period0(2.4525), Math.PI, 1e-12);
  near(pp.freq(0.5), 2);
  assert.ok(pp.period(1, 0.7) > pp.period(1, 0.1));
  near(pp.period0(4) / pp.period0(1), 2, 1e-12);
});

test('9.3B-4 resonance: the amplitude peaks near the natural frequency', () => {
  const w0 = 2 * Math.PI, b = res.betaOf(w0, 20);
  near(res.amplitude(0.5, w0, b, w0), 0.5 * 20, 1e-9);
  near(res.amplitude(0.5, w0, b, 0), 0.5, 1e-12);
  assert.ok(res.amplitude(0.5, w0, b, 1.5 * w0) < 0.5);
  near(res.lag(w0, b, w0), Math.PI / 2, 1e-12);
  const s0 = res.steady(0.5, w0, b, 0.8 * w0, 0), s = { x: s0.x, v: s0.v, t: 0 };
  res.step(s, 2.5, { w0, beta: b, a: 0.5, w: 0.8 * w0, drive: true });
  near(s.x, res.steady(0.5, w0, b, 0.8 * w0, s.t).x, 0.02);
});

test('9.3B-5 waves on a cord: v = √(F/μ) and reflection', () => {
  near(cord.speed(2, 0.2), Math.sqrt(10));
  near(cord.wavelength(3, 2), 1.5);
  assert.equal(cord.reflect('fixed'), -1);
  const o = { A: 1, f: 1, v: 2, Len: 3, end: 'fixed' as cord.End, damp: 0, pulse: false };
  near(cord.shape(3, 10, o), 0, 1e-9);
  near(cord.shape(1, 0.1, o), 0);
});

test('9.3B-6 sampling: enough samples rebuild the signal', () => {
  near(ph.nyquist(ph.FMAX), 2800);
  assert.equal(ph.level(-1, 3), 0);
  assert.equal(ph.level(0.999, 3), 7);
  assert.equal(ph.binary(5, 4), '0101');
  near(ph.bitRate(8000, 8), 64000);
  assert.ok(ph.errorPct(8000, 8) < 1.5, `${ph.errorPct(8000, 8)}`);
  assert.ok(ph.errorPct(2000, 8) > 5 * ph.errorPct(8000, 8));
  assert.ok(ph.errorPct(8000, 2) > ph.errorPct(8000, 8));
});

test('9.3B-7 Morse code: encode, decode and timing', () => {
  assert.equal(mo.encode('sos'), '... --- ...');
  assert.equal(mo.encode('hi you'), '.... .. / -.-- --- ..-');
  assert.equal(mo.decode('.... .. / -.-- --- ..-'), 'HI YOU');
  assert.equal(mo.decode(mo.encode('PARIS')), 'PARIS');
  assert.equal(mo.units(mo.encode('PARIS')) + 7, 50);
  near(mo.unitSec(12), 0.1);
  for (const w of [...mo.WORDS.kk, ...mo.WORDS.en]) assert.equal(mo.decode(mo.encode(w)), w);
});

test('9.3B-8 spring: k from the stretch, period from k and m', () => {
  near(sp.stretch(0.1, 10), 0.0981, 1e-12);
  near(sp.kFrom(0.1, 0.0981), 10, 1e-9);
  near(sp.period(0.1, 10), 2 * Math.PI * 0.1, 1e-12);
  const s = { x: 0.03, v: 0 };
  sp.step(s, sp.period(0.1, 10), 10, 0.1, 0);
  near(s.x, 0.03, 1e-3);
});

test('9.3B-9 sound: period, frequency, loudness', () => {
  near(snd.periodMs(440), 2.272727272727273, 1e-12);
  near(snd.freqFrom(2), 500);
  near(snd.voltageAt(40, 2), 20);
  near(snd.decibels(20, 2), 20);
  near(snd.wavelength(340), 1);
});

test('9.3B-10 LC circuit: Thomson period and energy exchange', () => {
  near(lc.thomson(1, 1e-4), 2 * Math.PI * 0.01, 1e-12);
  const L = 0.4, C = 200e-6, q0 = C * lc.U0, T = lc.thomson(L, C);
  near(lc.charge(q0, L, C, 0, 0), q0);
  near(lc.charge(q0, L, C, 0, T / 2), -q0, 1e-12);
  const W0 = lc.electric(q0, C);
  for (const t of [0.1 * T, 0.25 * T, 0.6 * T]) near(lc.electric(lc.charge(q0, L, C, 0, t), C) + lc.magnetic(lc.current(q0, L, C, 0, t), L), W0, 1e-9);
  assert.ok(Math.abs(lc.charge(q0, L, C, 10, 3 * T)) < q0);
});

test('9.3B-11 spectrum: c = λν and the bands', () => {
  near(em.wave(100e6), 2.998);
  assert.equal(em.bandOf(3), 'radio');
  assert.equal(em.bandOf(em.wave(900e6)), 'micro');
  assert.equal(em.bandOf(550e-9), 'vis');
  assert.equal(em.bandOf(1e-12), 'gamma');
  near(em.photonEV(500e-9), 2.48, 0.01);
  for (const it of em.ITEMS) assert.ok(em.itemLambda(it) > 0);
});

test('9.3B-12 dispersion: crown glass indices and least deviation', () => {
  const bk7 = pr.GLASSES[0];
  near(pr.index(bk7, 587.6), 1.5168, 2e-4);
  assert.ok(pr.index(bk7, 405) > pr.index(bk7, 656));
  const n = pr.index(bk7, 589), dmin = pr.minDeviation(n, 60);
  near(pr.indexFrom(60, dmin), n, 1e-12);
  near(pr.deviation(n, 60, pr.minIncidence(n, 60))!, dmin, 1e-9);
  assert.ok(pr.deviation(n, 60, 70)! > dmin);
  assert.equal(pr.deviation(n, 60, 10), null);
});
