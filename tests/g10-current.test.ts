// Grade 10, modules 10.3C and 10.3D: direct current and current in different media.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as c1 from '../src/labs/10-3c-1/physics.ts';
import * as c2 from '../src/labs/10-3c-2/physics.ts';
import * as c3 from '../src/labs/10-3c-3/physics.ts';
import * as c4 from '../src/labs/10-3c-4/physics.ts';
import * as c5 from '../src/labs/10-3c-5/physics.ts';
import * as c6 from '../src/labs/10-3c-6/physics.ts';
import * as d1 from '../src/labs/10-3d-1/physics.ts';
import * as d2 from '../src/labs/10-3d-2/physics.ts';
import * as d3 from '../src/labs/10-3d-3/physics.ts';
import * as d4 from '../src/labs/10-3d-4/physics.ts';
import * as d5 from '../src/labs/10-3d-5/physics.ts';
import * as d6 from '../src/labs/10-3d-6/physics.ts';
import * as d7 from '../src/labs/10-3d-7/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
const rel = (a: number, b: number, r = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * r, `${a} ≉ ${b}`);

test('10.3C-1 Ohm’s law with a potentiometer', () => {
  near(c1.par(12, 12), 6);
  near(c1.divider(1, 12), c1.E);
  near(c1.divider(0, 12), 0);
  near(c1.divider(0.5, 12), (6 * 60 / 11) / (10 + 60 / 11));
  assert.ok(c1.divider(0.5, 12) < 3);
  near(c1.current(6, 20), 0.3);
  rel(c1.fromSlope(1 / 33), 33);
});

test('10.3C-2 mixed connection', () => {
  near(c2.par(30, 60), 20);
  near(c2.total(20, 30, 60), 40);
  const s = c2.solve(20, 30, 60);
  near(s.I, 0.3); near(s.U1, 6); near(s.U23, 6);
  near(s.I2, 0.2); near(s.I3, 0.1); near(s.I2 + s.I3, s.I);
  near(s.U1 + s.U23, c2.E);
});

test('10.3C-3 EMF and internal resistance', () => {
  const { E, r } = c3.SOURCES[0];
  near(c3.current(E, r, 7.5), 0.5);
  near(c3.terminal(E, r, 0.5), 3.75);
  near(c3.terminal(E, r, 0), E);
  near(c3.shortCircuit(E, r), 3);
  const pts: [number, number][] = [2, 5, 10, 15].map((R) => { const I = c3.current(E, r, R); return [I, c3.terminal(E, r, I)]; });
  const f = c3.emfFit(pts)!;
  near(f.E, E, 1e-9); near(f.r, r, 1e-9);
  assert.equal(c3.emfFit([[0.1, 4]]), null);
});

test('10.3C-4 resistivity of a wire', () => {
  rel(c4.area(0.5), 0.19635, 1e-4);
  rel(c4.resistance(1.1, 1, 0.5), 5.602, 1e-3);
  near(c4.resistance(0.5, 0.4, 0.3) / c4.resistance(0.5, 0.2, 0.3), 2);
  const I = c4.current(2, 1.1, 0.5);
  rel(I, 2 / (c4.R0 + 5.602), 1e-3);
  const U = I * c4.resistance(1.1, 0.6, 0.5);
  near(c4.rhoFrom(U, I, 0.6, 0.5), 1.1);
  near(c4.rhoOf('steel'), 0.12);
});

test('10.3C-5 Kirchhoff’s laws', () => {
  const s = c5.currents(12, 4, 20, 10, 30);
  near(c5.nodeSum(s.I1, s.I2, s.I3), 0, 1e-12);
  near(c5.loopDrop(s.I1, 20, s.I3, 30), 12, 1e-9);
  near(c5.loopDrop(s.I2, 10, s.I3, 30), 4, 1e-9);
  assert.ok(s.I2 < 0, 'the weaker source is charged');
  const q = c5.currents(6, 6, 10, 10, 20);
  near(q.I1, q.I2); near(q.V, 4.8); near(q.I3, 0.24);
});

test('10.3C-6 Joule–Lenz law', () => {
  near(c6.jouleHeat(2, 4, 100), 1600);
  near(c6.jouleHeat(4, 4, 100) / c6.jouleHeat(2, 4, 100), 4);
  near(c6.power(3, 2), 18);
  near(c6.heatCap(0.15), 676);
  const T = c6.tempAt(2, 4, 100, 0.15);
  near(T, 20 + 1600 / 676, 1e-9);
  near(c6.heatTaken(0.15, T - c6.T0), 1600, 1e-9);
});

test('10.3D-1 current–voltage curves', () => {
  near(d1.current('resistor', 6), 0.3);
  near(d1.current('lamp', 6), 0.3);
  near(d1.current('lamp', -6), -0.3);
  assert.ok(d1.staticR(6, d1.iLamp(6)) > d1.staticR(1, d1.iLamp(1)), 'lamp resistance grows');
  near(d1.staticR(3, d1.iResistor(3)), 20);
  const f = d1.iDiode(0.7), r = d1.iDiode(-6);
  assert.ok(f > 1e-3 && f < 0.02, `forward ${f}`);
  assert.ok(Math.abs(r) < 1e-8, 'reverse current is tiny');
  assert.ok(d1.iDiode(0.8) / d1.iDiode(0.7) > 5);
  near(d1.uMax('diode', true), 0.8); near(d1.uMax('diode', false), 6);
  assert.equal(d1.staticR(-6, 0), Infinity);
});

test('10.3D-2 electrolysis of copper sulfate', () => {
  rel(d2.ECHEM, 0.3293e-6, 1e-3);
  rel(d2.deposit(1, 1200), 0.395e-3, 2e-3);
  near(d2.current(d2.rheo(0)), 2);
  const dm = d2.deposit(1.5, 900);
  rel(d2.ionCharge(1.5, 900, dm), 2 * d2.E_CHARGE, 2e-3);
  rel(d2.kFrom(dm, 1.5, 900), d2.ECHEM, 1e-9);
});

test('10.3D-3 thermistor and copper coil', () => {
  near(d3.rNtc(25), 10, 1e-9);
  rel(d3.rNtc(90), 0.933, 5e-3);
  assert.ok(d3.rNtc(60) < d3.rNtc(40));
  near(d3.rCopper(0), 100); near(d3.rCopper(50), 121.5);
  rel(d3.bFrom(30, d3.rNtc(30), 80, d3.rNtc(80)), 3950, 1e-9);
  rel(d3.alphaFrom(20, d3.rCopper(20), 90, d3.rCopper(90)), 0.0043, 1e-9);
  near(d3.approach(20, 60, 1e9), 60);
  assert.ok(d3.approach(20, 60, 1) > 20 && d3.approach(20, 60, 1) < 60);
});

test('10.3D-4 metals and superconductors', () => {
  const cu = d4.sample('copper'), hg = d4.sample('mercury'), y = d4.sample('ybco');
  near(d4.resistance(cu, 300), 100, 1e-9);
  assert.ok(d4.resistance(cu, 2) > 0.9 && d4.resistance(cu, 2) < 1.1, 'copper keeps its residual resistance');
  assert.ok(d4.resistance(cu, 200) > d4.resistance(cu, 100));
  near(d4.resistance(hg, 4), 0); assert.ok(d4.resistance(hg, 4.5) > 0);
  near(d4.resistance(y, 91), 0); rel(d4.resistance(y, 150), 25);
  near(d4.lattice(300, 60), 1);
  near(d4.fromU(d4.probeU(37)), 37);
  near(d4.probeU(100), 1);
});

test('10.3D-5 p–n junction: depletion width and diode current', () => {
  near(d5.width(0), 0.5);
  assert.ok(d5.width(0.5) < d5.width(0));
  assert.ok(d5.width(-3) > d5.width(0));
  rel(d5.width(-3), 0.5 * Math.sqrt(3.7 / 0.7));
  near(d5.current(0), 0);
  rel(d5.current(-2), -2e-9);
  assert.ok(d5.current(0.7) > 1e-3 && d5.current(0.7) < 0.1);
  near(d5.barrier(0.3), 0.4);
});

test('10.3D-6 transistor: cut-off, active region, saturation', () => {
  near(d6.baseCurrent(0.5), 0);
  assert.equal(d6.mode(0.5, 200), 'off');
  rel(d6.baseCurrent(1.64), 20e-6);
  rel(d6.collectorCurrent(1.64, 200), 4e-3);
  assert.equal(d6.mode(1.64, 200), 'active');
  rel(d6.iSat(), 7.0e-3);
  rel(d6.collectorCurrent(3, 300), 7.0e-3);
  assert.equal(d6.mode(3, 300), 'sat');
  near(d6.uce(3, 300), 0.2);
  rel(d6.uce(1.64, 200), 3.2);
  near(d6.gain(20, 4000), 200);
  rel(d6.gainFit([[10, 2000], [20, 4000], [30, 6000]]), 200);
});

test('10.3D-7 vacuum diode and gas discharge', () => {
  near(d7.vacuum(-50, 0.01), 0);
  rel(d7.vacuum(100, 0.02), 4e-3);
  rel(d7.vacuum(400, 0.01), 0.01);
  rel(d7.vacSatU(0.02), 292.4, 1e-3);
  near(d7.gas(200, 4e-6, false).I, 0);
  const a = d7.gas(200, 4e-6), b = d7.gas(250, 4e-6);
  assert.ok(a.I > 3.9e-6 && a.I < 5e-6 && !a.self);
  assert.ok(b.I > a.I);
  const s = d7.gas(360, 0, false);
  assert.ok(s.self); rel(s.I, 4e-4);
  near(d7.multiplication(0), 1);
  assert.ok(d7.multiplication(319) <= 5);
});
