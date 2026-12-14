// Grade 8, module 8.6: magnetism and electromagnetic phenomena.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { axialField, dipoleAxial, deflection as deflect1, fieldFromAngle } from '../src/labs/8-6-1/physics.ts';
import { current as emCurrent, ampereTurns, coilField, clips, topPole } from '../src/labs/8-6-2/physics.ts';
import { afterStroke, momentAfter, M_SAT, azimuth, step as needleStep } from '../src/labs/8-6-3/physics.ts';
import { MATERIALS, fieldBehind, clipHolds, screens } from '../src/labs/8-6-4/physics.ts';
import { COINS, magnetic, jumpGap, D_REF } from '../src/labs/8-6-5/physics.ts';
import { RODS, moment, deflection as deflect6, afterKnock } from '../src/labs/8-6-6/physics.ts';
import { field, nickelM, CURIE_NI, releaseT, RELEASE } from '../src/labs/8-6-7/physics.ts';
import { sideForce, maxTorque, torque, step as motorStep, steadyOmega, revs } from '../src/labs/8-6-8/physics.ts';
import { loopFlux, linkage, emf, current as indCurrent, peakCurrent, MU0, RADIUS } from '../src/labs/8-6-9/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('8.6-1 bar magnet: axial field and compass deflection', () => {
  near(axialField(0.5), dipoleAxial(0.5), dipoleAxial(0.5) * 0.01);
  assert.ok(axialField(0.1) > axialField(0.2) * 6);
  near(deflect1(20e-6), 45);
  near(fieldFromAngle(deflect1(37e-6)), 37e-6, 1e-12);
});

test('8.6-2 electromagnet: current, ampere-turns, clips', () => {
  near(emCurrent(0, 0), 3);
  assert.ok(emCurrent(100, 1) < emCurrent(100, 0));
  near(ampereTurns(100, 0.5), 50);
  near(coilField(1000, 1, 0.1), 4e-7 * Math.PI * 1e4);
  assert.equal(clips(100, 2, true), 6);
  assert.equal(clips(100, 2, false), 0);
  assert.equal(topPole(1), 'N');
  assert.equal(topPole(-1), 'S');
});

test('8.6-3 water compass: stroking magnetises, the needle turns north', () => {
  near(momentAfter(0), 0);
  near(momentAfter(6), M_SAT * (1 - Math.exp(-1)));
  let m = 0;
  for (let i = 0; i < 6; i++) m = afterStroke(m, 1);
  near(m, momentAfter(6), 1e-9);
  near(azimuth(0), 0);
  near(azimuth(20e-6), 315);
  let a = 1, w = 0;
  for (let i = 0; i < 20000; i++) [a, w] = needleStep(a, w, 0.01, 20e-6, 0, 0.001);
  near(a, 0, 0.01);
});

test('8.6-4 magnetic screening: only steel weakens the field', () => {
  const steel = MATERIALS.find((x) => x.id === 'steel')!, al = MATERIALS.find((x) => x.id === 'al')!;
  near(fieldBehind(al.t, 3), 40);
  near(fieldBehind(steel.t, 2), 40 * 0.45 ** 2);
  assert.equal(clipHolds(fieldBehind(steel.t, 2)), false);
  assert.equal(clipHolds(fieldBehind(al.t, 4)), true);
  assert.equal(screens(steel.t, 1), true);
  assert.equal(screens(al.t, 5), false);
});

test('8.6-5 coins: steel ones are attracted, brass is not', () => {
  const brass = COINS.find((x) => x.id === 'brass')!, steel = COINS.find((x) => x.id === 'steelNi')!;
  assert.equal(magnetic(brass.f), false);
  assert.equal(magnetic(steel.f), true);
  near(jumpGap(steel.f, steel.m), D_REF);
  near(jumpGap(1, 4.5 / 16), D_REF * 2);
  near(jumpGap(0, 3), 0);
});

test('8.6-6 magnetising a needle by stroking', () => {
  const [steel, iron, cu] = RODS;
  near(moment(steel.mSat, steel.keep, steel.n0, 0), 0);
  assert.ok(moment(steel.mSat, steel.keep, steel.n0, 20) > moment(iron.mSat, iron.keep, iron.n0, 20));
  near(moment(cu.mSat, cu.keep, cu.n0, 30), 0);
  assert.ok(moment(steel.mSat, 1, steel.n0, 20, false) < moment(steel.mSat, 1, steel.n0, 20) * 0.1);
  assert.ok(deflect6(0.01) > deflect6(0.005));
  near(afterKnock(1), 0.7);
});

test('8.6-7 temperature and magnetism', () => {
  near(field(40, -0.002, 250, 20), 40);
  near(field(40, -0.002, 250, 70), 40 * 0.9);
  assert.ok(field(80, -0.0012, 80, 20, 150) < 80);
  near(nickelM(20), 1, 1e-9);
  near(nickelM(CURIE_NI), 0);
  near(nickelM(releaseT()), RELEASE, 1e-6);
  assert.ok(releaseT() > 300 && releaseT() < CURIE_NI);
});

test('8.6-8 DC motor: Ampère force, torque and the commutator', () => {
  near(sideForce(100, 0.2, 1), 0.8);
  near(maxTorque(100, 0.2, 1), 0.024);
  near(torque(4, 100, 0.2, 0, 0, true), 0.024, 1e-12);
  near(torque(4, 100, 0.2, 0, Math.PI / 2, true), 0, 1e-12);
  // with the commutator the torque never changes sign
  for (let th = 0; th < 7; th += 0.1) assert.ok(torque(4, 100, 0.2, 0, th, true) >= -1e-12);
  assert.ok(torque(4, 100, 0.2, 0, Math.PI, false) < 0);
  // the simulated speed settles near the averaged formula
  let th = 0.5, w = 0, sum = 0, n = 0;
  for (let i = 0; i < 20000; i++) { [th, w] = motorStep(th, w, 4.5, 100, 0.2, true, 0.001); if (i > 10000) { sum += w; n++; } }
  near(sum / n, steadyOmega(4.5, 100, 0.2), steadyOmega(4.5, 100, 0.2) * 0.05);
  assert.ok(steadyOmega(6, 100, 0.2) > steadyOmega(3, 100, 0.2));
  near(steadyOmega(1, 50, 0.1), 0);
  near(revs(2 * Math.PI), 1);
  // without the commutator the coil only rocks and stops
  th = 0.3; w = 0;
  for (let i = 0; i < 40000; i++) [th, w] = motorStep(th, w, 4.5, 100, 0.2, false, 0.001);
  near(w, 0, 0.05);
});

test('8.6-9 Faraday: the induced current grows with speed and with the number of turns', () => {
  near(loopFlux(0), (MU0 * RADIUS * RADIUS) / (2 * RADIUS ** 3));
  assert.ok(linkage(200, 0) > linkage(200, 0.1));
  near(linkage(200, 0.05), 2 * linkage(100, 0.05), 1e-15);
  near(emf(100, 0, 0.3), 0, 1e-9);
  assert.ok(emf(100, -0.04, 0.3) * emf(100, -0.04, -0.3) < 0);
  assert.ok(indCurrent(100, -0.04, 0.3, 1) * indCurrent(100, -0.04, 0.3, -1) < 0);
  near(peakCurrent(100, 0.6), 2 * peakCurrent(100, 0.3), 1e-9);
  assert.ok(peakCurrent(400, 0.3) > 1.8 * peakCurrent(200, 0.3));
  near(emf(100, 0.3, 0), 0);
});
