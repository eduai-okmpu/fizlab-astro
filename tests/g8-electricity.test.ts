// Grade 8, modules 8.4 and 8.5: electrostatics and direct current.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as b1 from '../src/labs/8-4-1/physics.ts';
import * as b2 from '../src/labs/8-4-2/physics.ts';
import * as b3 from '../src/labs/8-4-3/physics.ts';
import * as b4 from '../src/labs/8-4-4/physics.ts';
import * as b5 from '../src/labs/8-4-5/physics.ts';
import * as c1 from '../src/labs/8-5-1/physics.ts';
import * as c2 from '../src/labs/8-5-2/physics.ts';
import * as c3 from '../src/labs/8-5-3/physics.ts';
import * as c4 from '../src/labs/8-5-4/physics.ts';
import * as c5 from '../src/labs/8-5-5/physics.ts';
import * as c6 from '../src/labs/8-5-6/physics.ts';
import * as c7 from '../src/labs/8-5-7/physics.ts';
import * as c8 from '../src/labs/8-5-8/physics.ts';
import * as c9 from '../src/labs/8-5-9/physics.ts';
import * as c10 from '../src/labs/8-5-10/physics.ts';
import * as c11 from '../src/labs/8-5-11/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
const rel = (a: number, b: number, r = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * r, `${a} ≉ ${b}`);

test('8.4-1 balloons: charge, Coulomb force and equilibrium angle', () => {
  near(b1.rubCharge(3), -120e-9, 1e-15);
  rel(b1.coulomb(1e-6, 1e-6, 1), 8.99e-3);
  near(b1.forceFromAngle(Math.PI / 4), b1.M * b1.G);
  const q = b1.rubCharge(4), eq = b1.equilibrium(q, q);
  assert.ok(eq.repel && !eq.touch && eq.alpha > 0);
  rel(b1.coulomb(q, q, b1.separation(eq.alpha)), b1.forceFromAngle(eq.alpha), 1e-4);
  rel(Math.abs(b1.chargeFromAngle(eq.alpha)), Math.abs(q), 1e-3);
  assert.equal(b1.equilibrium(0, q).alpha, 0);
  assert.ok(b1.equilibrium(q, -q).touch);
});

test('8.4-2 electroscope: leaf angle, induction, contact, earthing', () => {
  assert.equal(b2.leafAngle(0), 0);
  assert.ok(b2.leafAngle(2e-9) > b2.leafAngle(1e-9));
  near(b2.leafAngle(-1e-9), b2.leafAngle(1e-9));
  near(b2.induced(10e-9, b2.D_IND), (b2.BETA * 10e-9) / 2, 1e-18);
  const [qe, qr] = b2.contact(0, 10e-9);
  near(qe + qr, 10e-9, 1e-18); near(qe, b2.SHARE * 10e-9, 1e-18);
  near(b2.leafCharge(b2.grounded(10e-9, 0.02), 10e-9, 0.02), 0, 1e-18);
});

test('8.4-3 friction and contact: conservation and sharing', () => {
  near(b3.rubCharge(1, 50e-9, 0), 0, 1e-18);
  rel(b3.rubCharge(1, 50e-9, b3.N0), 50e-9 * (1 - Math.exp(-1)));
  const q = b3.rubCharge(-1, 50e-9, 10);
  near(b3.pail(q, -q), 0, 1e-18);
  assert.equal(b3.electrons(-1.602e-9), 1e10);
  assert.deepEqual(b3.share(48e-9, 0), [24e-9, 24e-9]);
});

test('8.4-4 Coulomb’s law: inverse square and k back from a measurement', () => {
  rel(b4.force(1e-6, 1e-6, 1), 8.99e-3);
  near(b4.force(40e-9, 40e-9, 0.06) / b4.force(40e-9, 40e-9, 0.12), 4);
  near(b4.force(80e-9, 40e-9, 0.06) / b4.force(40e-9, 40e-9, 0.06), 2);
  assert.ok(b4.force(40e-9, -40e-9, 0.06) < 0);
  rel(b4.fr2(b4.force(40e-9, 40e-9, 0.05), 0.05), b4.fr2(b4.force(40e-9, 40e-9, 0.1), 0.1));
  rel(b4.kFrom(b4.force(30e-9, 50e-9, 0.08), 0.08, 30e-9, 50e-9), b4.K);
});

test('8.4-5 field of point charges: strength, superposition, force, field lines', () => {
  rel(b5.pointField(1e-9, 0.1), 899);
  const one = [{ x: 0, y: 0, q: 2e-9 }];
  rel(b5.mag(b5.field(one, 0.1, 0)), b5.pointField(2e-9, 0.1));
  near(b5.field(one, 0, 0.1)[0], 0);
  const like = [{ x: -0.1, y: 0, q: 2e-9 }, { x: 0.1, y: 0, q: 2e-9 }];
  near(b5.mag(b5.field(like, 0, 0)), 0, 1e-9);
  const unlike = [{ x: -0.1, y: 0, q: 2e-9 }, { x: 0.1, y: 0, q: -2e-9 }];
  rel(b5.field(unlike, 0, 0)[0], 2 * b5.pointField(2e-9, 0.1));
  const F = b5.forceOn(-b5.Q_TEST, b5.field(one, 0.1, 0));
  assert.ok(F[0] < 0);
  const line = b5.trace(unlike, -0.09, 0.001, 1, 0.002, [-0.3, -0.3, 0.3, 0.3], 0.008);
  const end = line[line.length - 1];
  assert.ok(Math.hypot(end[0] - 0.1, end[1]) < 0.012, 'a line from + ends on −');
});

test('8.5-1 circuit assembly: operating point and wiring check', () => {
  const p = c1.operate(2);
  near(p.U + p.I * 2 * c1.R_CELL, 2 * c1.CELL, 1e-6);
  near(c1.lampCurrent(c1.LAMP.U), c1.LAMP.I);
  const ok: c1.Wire[] = [['bat+', 'key1'], ['key2', 'A+'], ['A-', 'lamp1'], ['lamp2', 'bat-'], ['V+', 'lamp1'], ['V-', 'lamp2']];
  const v = c1.checkCircuit(ok);
  assert.equal(v.state, 'ok'); assert.equal(v.ampReversed, false); assert.equal(v.volt, 1);
  assert.equal(c1.checkCircuit([['bat+', 'bat-']]).state, 'short');
  assert.equal(c1.checkCircuit([['bat+', 'key1'], ['key2', 'A+']]).state, 'open');
  assert.equal(c1.checkCircuit([['bat+', 'key1'], ['key2', 'A-'], ['A+', 'lamp1'], ['lamp2', 'bat-']]).ampReversed, true);
});

test('8.5-2 resistor I(U): Ohm’s law with a rheostat', () => {
  near(c2.current(5, 0), 6 / 5.5);
  near(c2.resistanceFrom(c2.voltage(10, 7), c2.current(10, 7)), 10);
  assert.ok(c2.current(5, c2.RHEO_MAX) < c2.current(5, 0));
});

test('8.5-3 series: same current, voltages add', () => {
  near(c3.seriesR(2, 4), 6);
  const I = c3.current(2, 4);
  near(I, 4.5 / 6.5);
  near(c3.drop(2, I) + c3.drop(4, I) + I * c3.R_INT, c3.EMF);
});

test('8.5-4 parallel: same voltage, currents add', () => {
  near(c4.parallelR(10, 15), 6);
  near(c4.parallelR(30, 30, 30), 10);
  const U = c4.voltage(10, 15);
  near(U, (4.5 * 6) / 6.5);
  near(c4.total(10, 15), c4.branch(10, U) + c4.branch(15, U));
  near(U + c4.total(10, 15) * c4.R_INT, c4.EMF);
});

test('8.5-5 lamp power and work', () => {
  const U = c5.lampVoltage(0);
  near(U + c5.lampCurrent(U) * c5.R_INT, c5.EMF, 1e-6);
  assert.ok(c5.lampVoltage(c5.RHEO_MAX) < U);
  near(c5.power(3.5, 0.28), 0.98);
  near(c5.work(3.5, 0.28, 60), 58.8);
});

test('8.5-6 resistivity of materials', () => {
  rel(c6.area(0.2), 0.0314159, 1e-5);
  rel(c6.resistance(0.017), 0.017 / c6.area(0.2));
  rel(c6.resistivity(c6.resistance(1.1)), 1.1);
  near(c6.current(9.5, 5), 0.5);
  assert.ok(c6.resistance(1.1) > c6.resistance(0.017));
});

test('8.5-7 lamps in series and in parallel', () => {
  near(c7.ratedI(0), 0.5); near(c7.ratedI(1), 0.2);
  near(c7.lampU(0, c7.lampI(0, 4)), 4, 1e-9);
  const s = c7.series();
  near(s.U[0] + s.U[1] + s.I * c7.R_INT, c7.EMF, 1e-6);
  const p = c7.parallel();
  near(p.U + (p.I[0] + p.I[1]) * c7.R_INT, c7.EMF, 1e-6);
  // in series the low-power lamp (larger resistance) takes more power; in parallel the 3 W lamp does
  assert.ok(c7.power(s.U[1], s.I) > c7.power(s.U[0], s.I));
  assert.ok(c7.power(p.U, p.I[0]) > c7.power(p.U, p.I[1]));
  assert.ok(c7.resistance(p.U, p.I[1]) > c7.resistance(p.U, p.I[0]));
});

test('8.5-8 rheostat controls the current', () => {
  near(c8.rheoR(0.5), 15); near(c8.rheoR(2), 30); near(c8.rheoR(-1), 0);
  near(c8.current(0), 4.5 / 10.5);
  near(c8.loadVoltage(15), (4.5 / 25.5) * 10);
  const [lo, hi] = c8.range();
  near(lo, c8.current(c8.RHEO_MAX)); near(hi, c8.current(0));
  assert.ok(c8.current(20) < c8.current(10));
});

test('8.5-9 Ohm’s law', () => {
  near(c9.current(6, 4), 1.5);
  near(c9.voltage(0.4, 10), 4);
  near(c9.resistance(3, 0.6), 5);
  for (const R of c9.BOX) near(c9.resistance(c9.U_MAX, c9.current(c9.U_MAX, R)), R);
});

test('8.5-10 heater efficiency', () => {
  near(c10.heaterI(10), 2);
  near(c10.usefulHeat(0.15, 20, 35), 9450);
  near(c10.work(10, 2, 300), 6000);
  near(c10.efficiency(9450, 10500), 0.9);
  // without losses at room temperature, all the energy warms the water and the cup
  const C = c10.C_WATER * 0.15 + c10.C_AL * c10.M_CUP;
  near(c10.heatStep(20, 20, 0.15, 10, 20), 20 + 200 / C);
  // a full simulated run gives an efficiency below 100 %
  let T = 20; const P = 10 * c10.heaterI(10);
  for (let i = 0; i < 6000; i++) T = c10.heatStep(T, P, 0.15, 0.1, 20);
  const eta = c10.efficiency(c10.usefulHeat(0.15, 20, T), c10.work(10, 2, 600));
  assert.ok(eta > 0.75 && eta < 0.95, `η = ${eta}`);
});

test('8.5-11 wire on a coil: L = RS/ρ and the estimate from its size', () => {
  rel(c11.area(0.5), 0.19635, 1e-4);
  near(c11.lengthFromR(c11.resistance(50, 0.35), 0.35), 50);
  near(c11.diameterFromTurns(10.5, 30), 0.35);
  const k = c11.COILS[0];
  near(c11.outerD(k), 20);
  const e = c11.estimate(k.D1, c11.outerD(k), k.b, k.d);
  near(e.N, 768); rel(e.L, (768 * Math.PI * 18) / 1000);
  for (const q of c11.COILS) {
    const L = c11.trueLength(q), est = c11.estimate(q.D1, c11.outerD(q), q.b, q.d).L;
    assert.ok(L < est && L > 0.8 * est);
    rel(c11.lengthFromR(c11.resistance(L, q.d), q.d), L);
  }
  near(c11.RHO_CU, 0.017);
});
