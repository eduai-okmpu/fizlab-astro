// Grade 11, modules 11.1B–11.1C: AC circuits, power transmission and electromagnetic waves (batch P).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as rlc from '../src/labs/11-1b-4/physics.ts';
import * as pw from '../src/labs/11-1b-5/physics.ts';
import * as tl from '../src/labs/11-1b-6/physics.ts';
import * as em from '../src/labs/11-1c-1/physics.ts';
import * as md from '../src/labs/11-1c-2/physics.ts';
import * as pol from '../src/labs/11-1c-3/physics.ts';
import * as rad from '../src/labs/11-1c-4/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('11.1B-4 R, L, C in an AC circuit: X_L = 2πνL, X_C = 1/(2πνC)', () => {
  near(rlc.xL(50, 0.2), 62.83185, 1e-4);
  near(rlc.xC(50, 2e-6), 1591.549, 1e-3);
  near(rlc.impedance('R', 700), 100);
  near(rlc.impedance('L', 1000), Math.hypot(8, 2 * Math.PI * 200), 1e-9);
  near(rlc.current('R', 300), 0.05);
  near(rlc.current('C', 1000), 5 * 2 * Math.PI * 1000 * 2e-6, 1e-12);
  near(rlc.phase('R', 100), 0);
  near(rlc.phase('C', 100), Math.PI / 2);
  assert.ok(rlc.phase('L', 500) < -1.5 && rlc.phase('L', 500) > -Math.PI / 2);
  near(rlc.fromReadings(5, 0.025), 200);
  near(rlc.xL(rlc.crossover()), rlc.xC(rlc.crossover()), 1e-9);
  // every current in the slider's range fits the largest meter range
  for (let f = 50; f <= 1000; f += 50) for (const e of rlc.ELEMENTS) assert.ok(rlc.current(e, f) * 1000 <= 100);
});

test('11.1B-5 AC power: P = U_m²/(2R), U = U_m/√2', () => {
  near(pw.rms(311), 219.91, 0.01);
  near(pw.meanPower(12, 12), 6);
  near(pw.dcPower(pw.rms(12), 12), 6, 1e-9);
  near(pw.meanPowerNumeric(10), pw.meanPower(10), 1e-6);
  near(pw.power(10, 0.005), 100 / 12, 1e-9); // a quarter period: u = U_m
  near(pw.power(10, 0.01), 0, 1e-9);
  near(pw.balance(8, pw.rms(8)), 0, 1e-12);
  assert.ok(pw.balance(8, 7) > 0 && pw.balance(8, 4) < 0);
  assert.ok(pw.balanced(10, 7.1) && !pw.balanced(10, 7.3));
  assert.ok(pw.onScreen(8, 2) && !pw.onScreen(8.5, 2));
  // the DC slider (0–12 V, step 0.1) can balance every amplitude (2–15 V)
  for (let Um = 2; Um <= 15; Um += 0.5) assert.ok(pw.balanced(Um, Math.round(pw.rms(Um) * 10) / 10));
});

test('11.1B-6 power line: R = ρ·2l/S, ΔP = I²R, ΔP/P = IR/U', () => {
  near(tl.lineResistance(50, 95), (2.8e-8 * 100000) / 95e-6, 1e-9);
  near(tl.lineResistance(10, 280), 2, 1e-9);
  near(tl.loadResistance(10000), 50);
  near(tl.lineCurrent(10000, 10, 280), 10000 / 52, 1e-9);
  near(tl.loss(100, 2), 20000);
  near(tl.sent(110000, 10), 1.1e6);
  near(tl.lossShare(10000, 100, 5), 0.05);
  near(tl.endVoltage(10000, 100, 5), 9500);
  const q = tl.line(35, 50, 95);
  near(q.P, q.dP + q.Pload, 1e-6); // energy is conserved
  near(q.dP, q.I * (q.U - q.U2), 1e-6);
  // raising the voltage tenfold cuts the loss about a hundredfold when the loss is small
  const a = tl.line(110, 100, 95), b = tl.line(1100, 100, 95);
  assert.ok(a.dP / b.dP > 90 && a.dP / b.dP < 110);
  // every current in the lab fits the largest ammeter range
  for (const U of tl.VOLTAGES) for (let l = 10; l <= 100; l += 10) for (const S of tl.SECTIONS) assert.ok(tl.line(U, l, S).I <= 600);
});

test('11.1C-1 dipole: λ = c/ν, I ∼ sin²θ/r²', () => {
  near(em.wavelength(), 0.03);
  near(em.wavelength(100e6), 3);
  near(em.pattern(90), 1);
  near(em.pattern(30), 0.25, 1e-12);
  near(em.pattern(0), 0, 1e-12);
  near(em.detector(0.3, 90), 80);
  near(em.detector(0.6, 90), 20); // twice as far: four times weaker
  near(em.detector(0.6, 30), 5, 1e-9);
  near(em.detector(0.3, 90, 'metal'), 0);
  near(em.detector(0.3, 90, 'wood'), 48);
  near(em.travelTime(1.5), 5e-9);
  // the inverse-square law: I·r² is the same at every distance
  for (let r = 0.3; r <= 1.5; r += 0.05) near(em.detector(r, 90) * r * r, 80 * 0.09, 1e-9);
  // the slider's range fits on the largest microammeter range
  assert.ok(em.detector(0.3, 90) <= 100);
});

test('11.1C-2 AM: m = U_m/U_c = (U_max − U_min)/(U_max + U_min); detector τ = RC', () => {
  near(md.depth(2, 1), 0.5);
  const [hi, lo] = md.extremes(2, 1);
  near(hi, 3); near(lo, 1);
  near(md.depthFrom(hi, lo), 0.5);
  near(md.envelope(2, 1, 1000, 0.25e-3), 3);
  near(md.am(2, 1, 1000, 0.25e-3 + 2.5e-6), 3, 1e-3); // a carrier crest at the top of the envelope
  near(md.tau(10e-9), 1e-4, 1e-15);
  assert.ok(md.overModulated(2, 2.1) && !md.overModulated(2, 2));
  // the detector's output follows the envelope with a good filter …
  const o = md.detect(2, 1, 1000, 10e-9);
  assert.equal(o.length, 4001);
  assert.ok(Math.max(...o) <= 3 + 1e-9 && Math.max(...o) > 2.95);
  assert.ok(Math.min(...o) > 0.8 && Math.min(...o) < 1.05);
  // … but hardly changes when τ is far longer than the sound's period
  const slow = md.detect(2, 1, 1000, 220e-9);
  assert.ok(Math.min(...slow) > 2);
  assert.ok(md.follows(2, 1, 1000, 10e-9) && !md.follows(2, 1, 1000, 220e-9));
});

test('11.1C-3 polarisation: I = I₀cos²φ; a grid passes E·sin β', () => {
  near(pol.malus(0), 90);
  near(pol.malus(60), 22.5, 1e-9);
  near(pol.malus(90), 0, 1e-9);
  near(pol.received(45, false), 45, 1e-9);
  near(pol.gridPass(90), 1); near(pol.gridPass(0), 0);
  near(pol.afterGrid(45), 135);
  // crossed horns give nothing; a grid at 45° between them lets a quarter of the power through
  near(pol.received(90, false), 0, 1e-9);
  near(pol.received(90, true, 45), 22.5, 1e-9);
  // a grid with wires along E stops the wave, across E lets it all through
  near(pol.received(0, true, 0), 0, 1e-9);
  near(pol.received(0, true, 90), 90, 1e-9);
  const f = pol.field(true, 30);
  near(f.a, 0.5, 1e-12); near(f.dir, 120);
  for (let p = 0; p <= 180; p += 15) for (let b = 0; b <= 90; b += 15) assert.ok(pol.received(p, true, b) <= 90 + 1e-9);
});

test('11.1C-4 radar: s = ct/2, s_min = cτ/2, s_max = c/(2F)', () => {
  near(rad.distance(1e-3), 150000);
  near(rad.delay(150000), 1e-3, 1e-15);
  near(rad.distance(rad.delay(42500)), 42500, 1e-6);
  near(rad.minRange(), 150);
  near(rad.maxRange(), 150000);
  near(rad.echoPower(100e3, 1) / rad.echoPower(50e3, 1), 1 / 16, 1e-12); // twice as far: 16 times weaker
  assert.ok(rad.echoHeight(20e3, 50) > rad.echoHeight(140e3, 2));
  assert.ok(rad.echoHeight(140e3, 2) >= 0.35 && rad.echoHeight(20e3, 50) <= 4);
  assert.ok(rad.delayOk(510, 500, 100) && !rad.delayOk(511, 500, 100));
  // a seeded generator gives three targets inside the radar's range, 40° apart, all on the longest time base
  let x = 1;
  const rnd = () => { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; };
  for (let n = 0; n < 50; n++) {
    const T = rad.makeTargets(rnd);
    assert.equal(T.length, 3);
    for (const t of T) assert.ok(t.s >= 20e3 && t.s <= 140e3 && rad.delay(t.s) * 1e6 <= 10 * 200);
    for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
      const g = Math.abs(T[i].bearing - T[j].bearing);
      assert.ok(Math.min(g, 360 - g) >= 40);
    }
  }
});
