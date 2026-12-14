// Grade 10, modules 10.4A (magnetic field) and 10.4B (electromagnetic induction).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CITIES, coilField, deflection, earthFromAngle, MU0 } from '../src/labs/10-4a-1/physics.ts';
import { MAGNETS, M0, ampere, reading as balanceReading, forceFromMass, inductionFrom } from '../src/labs/10-4a-2/physics.ts';
import { MAGNETS as PM, axialField, remanenceFrom, bestRange } from '../src/labs/10-4a-3/physics.ts';
import { SOL, wireField, idealSolenoid, solenoidAxis, autoRange } from '../src/labs/10-4a-4/physics.ts';
import { helmholtz, speed, radius as beamRadius, specificCharge, period as cycPeriod, lorentz, E as QE, ME } from '../src/labs/10-4a-5/physics.ts';
import { MIXES, PARTICLES, selectorSpeed, spot, massFrom, cycFreq, maxEnergy, halfTurns, MEV } from '../src/labs/10-4a-6/physics.ts';
import { SAMPLES, kind, gouyForce, balanceShift, chiFrom, CAPACITY } from '../src/labs/10-4a-7/physics.ts';
import { fieldIn, flux as fluxB1, emf as emfB1, mutual, S2 } from '../src/labs/10-4b-1/physics.ts';
import { SITUATIONS, current as lenzCurrent, force as lenzForce, facePole } from '../src/labs/10-4b-2/physics.ts';
import { COILS, EMF, tau, rise, decay, selfEmf, inductanceFrom, timeBase, fieldEnergy } from '../src/labs/10-4b-3/physics.ts';
import { K as KM, R as RM, linkage, genEmf, amplitude, motorOmega, motorCurrent, motorStep, voltsPerDiv } from '../src/labs/10-4b-4/physics.ts';
import { KC, secondary, current1, current2, efficiency, equivalent, RANGES as TR, bestRange as trRange } from '../src/labs/10-4b-5/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('10.4A-1 tangent galvanometer', () => {
  near(coilField(10, 0.5, 0.1), MU0 * 25, 1e-12);
  near(coilField(10, 0.3), 18.85e-6, 0.01e-6);
  near(deflection(20e-6, 20e-6), 45);
  const Bh = CITIES[0].Bh, a = deflection(coilField(20, 0.2), Bh);
  near(earthFromAngle(20, 0.2, a), Bh, 1e-12);
  for (const cty of CITIES) assert.ok(cty.Bh >= 18e-6 && cty.Bh <= 25e-6);
});

test('10.4A-2 current balance: F = BIL read as a change of mass', () => {
  near(ampere(0.1, 2, 0.05), 0.01);
  near(balanceReading(0.1, 0, 0.04, 1), M0, 1e-9);
  const tare = balanceReading(MAGNETS[1].B, 0, 0.04, 1);
  const dm = balanceReading(MAGNETS[1].B, 4, 0.04, 1, tare);
  assert.ok(dm > 0);
  assert.ok(balanceReading(MAGNETS[1].B, 4, 0.04, -1, tare) < 0);
  near(inductionFrom(forceFromMass(dm), 4, 0.04), MAGNETS[1].B, 0.002);
});

test('10.4A-3 permanent magnet: axial field and remanence', () => {
  const nd = PM[1];
  near(axialField(nd.Br, nd.R, nd.L, 0), 0.59 * (10 / Math.hypot(5, 10)), 1e-9);
  for (const m of PM) near(remanenceFrom(axialField(m.Br, m.R, m.L, 0), m.R, m.L), m.Br, 1e-9);
  assert.ok(axialField(nd.Br, nd.R, nd.L, 0.01) < axialField(nd.Br, nd.R, nd.L, 0.005));
  const ratio = axialField(nd.Br, nd.R, nd.L, 0.02) / axialField(nd.Br, nd.R, nd.L, 0.04);
  assert.ok(ratio > 4 && ratio < 8);
  assert.equal(bestRange(15), 0);
  assert.equal(bestRange(150), 1);
  assert.equal(bestRange(1500), 2);
});

test('10.4A-4 straight wire and solenoid', () => {
  near(wireField(10, 0.02), 1e-4, 1e-12);
  near(wireField(10, 0.04) * 2, wireField(10, 0.02), 1e-12);
  near(idealSolenoid(400, 1, 0.2), MU0 * 2000, 1e-12);
  const mid = solenoidAxis(1, 0), end = solenoidAxis(1, SOL.l / 2);
  assert.ok(mid < idealSolenoid(SOL.N, 1, SOL.l) && mid > 0.95 * idealSolenoid(SOL.N, 1, SOL.l));
  near(end / mid, 0.5, 0.03);
  near(solenoidAxis(1, 0.05), solenoidAxis(1, -0.05), 1e-15);
  assert.deepEqual(autoRange(37), { max: 50, minor: 1, major: 10 });
  near(autoRange(0.0042).max, 0.005, 1e-12);
  near(autoRange(150).minor, 5);
});

test('10.4A-5 Lorentz force in a fine-beam tube', () => {
  near(helmholtz(1), 7.79e-4, 0.01e-4);
  near(speed(200), 8.39e6, 0.01e6);
  near(beamRadius(200, helmholtz(1.5)), 0.0408, 0.0005);
  near(specificCharge(250, 1e-3, beamRadius(250, 1e-3)), QE / ME, 1e6);
  near(lorentz(QE, 1e7, 1e-3), 1.602e-15, 1e-18);
  near(cycPeriod(1e-3), 2 * Math.PI * beamRadius(100, 1e-3) / speed(100), 1e-15);
});

test('10.4A-6 mass spectrograph and cyclotron', () => {
  near(selectorSpeed(2e4), 2e5);
  const v = 2e5, x = spot(MIXES[0].m[0], v, 0.4);
  near(x, 0.2072, 0.0005);
  near(massFrom(x, v, 0.4), MIXES[0].m[0], 1e-9);
  assert.ok(spot(MIXES[0].m[1], v, 0.4) > x);
  const p = PARTICLES[0];
  near(cycFreq(p.q, p.m, 1) / 1e6, 15.25, 0.01);
  near(maxEnergy(p.q, p.m, 1) / MEV, 11.97, 0.02);
  near(cycFreq(PARTICLES[2].q, PARTICLES[2].m, 1) / cycFreq(PARTICLES[1].q, PARTICLES[1].m, 1), 1, 0.01);
  assert.equal(halfTurns(p.q, p.m, 1, 20e3), Math.ceil(maxEnergy(p.q, p.m, 1) / (p.q * 20e3)));
});

test('10.4A-7 Gouy balance: dia-, para- and ferromagnets', () => {
  const bi = SAMPLES[0], al = SAMPLES[3], fe = SAMPLES[5];
  assert.equal(kind(bi.chi), 'dia');
  assert.equal(kind(al.chi), 'para');
  assert.equal(kind(fe.chi), 'ferro');
  near(balanceShift(bi.chi, 1), -168.3, 0.2);
  assert.ok(balanceShift(al.chi, 1) > 0);
  near(balanceShift(al.chi, 0.5) * 4, balanceShift(al.chi, 1), 0.3);
  near(chiFrom(balanceShift(bi.chi, 1), 1), bi.chi, 1e-6);
  assert.ok(gouyForce(fe.chi, 1) > 9);
  assert.ok(Math.abs(balanceShift(fe.chi, 0.6)) > CAPACITY);
});

test('10.4B-1 Faraday law with a ramped primary current', () => {
  near(fieldIn(1), MU0 * 4000, 1e-12);
  near(fluxB1(3), MU0 * 4000 * 3 * S2, 1e-15);
  near(emfB1(200, 1), -1.263e-3, 0.002e-3);
  near(emfB1(400, 1), 2 * emfB1(200, 1), 1e-12);
  near(emfB1(200, -2), -2 * emfB1(200, 1), 1e-12);
  near(mutual(200), -emfB1(200, 1), 1e-12);
});

test('10.4B-2 Lenz rule', () => {
  assert.equal(SITUATIONS.length, 8);
  assert.equal(facePole('N', 'in', 'closed'), 'N');
  assert.equal(lenzCurrent('N', 'in', 'closed'), 'ccw');
  assert.equal(lenzForce('N', 'in', 'closed'), 'repel');
  assert.equal(lenzCurrent('N', 'out', 'closed'), 'cw');
  assert.equal(lenzForce('S', 'out', 'closed'), 'attract');
  assert.equal(lenzCurrent('S', 'in', 'closed'), 'cw');
  assert.equal(lenzForce('S', 'in', 'cut'), 'none');
  assert.equal(lenzCurrent('N', 'out', 'cut'), 'none');
});

test('10.4B-3 self-induction: RL rise and time constant', () => {
  const L = COILS[1].L, R = 40;
  near(tau(L, R), 0.015);
  near(rise(tau(L, R), L, R), (EMF / R) * (1 - Math.exp(-1)), 1e-12);
  near(rise(10, L, R), EMF / R, 1e-9);
  near(selfEmf(0, L, R), -EMF, 1e-9);
  near(decay(tau(L, R), 1, L, R), Math.exp(-1), 1e-12);
  near(inductanceFrom(0.015, 40), 0.6, 1e-12);
  near(timeBase(0.015), 5e-3, 1e-12);
  assert.ok(10 * timeBase(0.0012) >= 3 * 0.0012);
  near(fieldEnergy(2, 0.1), 0.01, 1e-12);
});

test('10.4B-4 generator and motor', () => {
  near(KM, 200 * 0.1 * 0.004, 1e-12);
  near(linkage(0), KM);
  near(amplitude(5), KM * 2 * Math.PI * 5, 1e-12);
  near(genEmf(Math.PI / 2, 10, false), KM * 10);
  near(genEmf(-Math.PI / 2, 10, false), -KM * 10);
  near(genEmf(-Math.PI / 2, 10, true), KM * 10);
  for (const n of [1, 4, 10]) { const s = voltsPerDiv(amplitude(n)); assert.ok(3.5 * s >= amplitude(n) && amplitude(n) <= 4 * s); }
  near(motorCurrent(6, 0), 6 / RM);
  // the rotor settles at the steady speed, where the current is small
  let w = 0;
  for (let i = 0; i < 20000; i++) w = motorStep(6, w, 1e-4);
  near(w, motorOmega(6), 0.05);
  assert.ok(motorCurrent(6, w) < 0.2 * motorCurrent(6, 0));
  near(6 - motorCurrent(6, w) * RM, KM * w, 1e-9);
  assert.equal(motorOmega(0.1), 0);
  assert.equal(motorStep(0.1, 0, 0.01), 0);
});

test('10.4B-5 transformer', () => {
  // no load: U1/U2 = N1/N2 apart from the leakage of flux
  near(secondary(6, 400, 200, Infinity), 3 * KC, 1e-12);
  near(secondary(2, 100, 800, Infinity), 16 * KC, 1e-12);
  assert.equal(current2(6, 400, 200, Infinity), 0);
  near(equivalent(100, 200), 1 + 0.5 * 4, 1e-12);
  // a load lowers U2, and a heavier load lowers it more
  const a = secondary(6, 200, 400, 100), b = secondary(6, 200, 400, 5);
  assert.ok(a < 12 * KC && b < a);
  // power balance: P1 > P2, efficiency below 1 and higher for a moderate load than for a very heavy one
  assert.ok(efficiency(6, 200, 400, 100) < 1 && efficiency(6, 200, 400, 100) > efficiency(6, 200, 400, 5));
  assert.ok(6 * current1(6, 200, 400, 20) > secondary(6, 200, 400, 20) * current2(6, 200, 400, 20));
  // the voltmeter has a range for every possible output (6 V × 8 at most)
  assert.ok(secondary(6, 100, 800, Infinity) <= TR[TR.length - 1].max);
  assert.equal(TR[trRange(2.9)].max, 3);
});
