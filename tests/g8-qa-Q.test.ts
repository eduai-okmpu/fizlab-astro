// Grade 8 quality pass Q: thermodynamics 8.3, electrostatics 8.4, direct current 8.5-1…5.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as E833 from '../src/labs/8-3-3/physics.ts';
import * as C844 from '../src/labs/8-4-4/physics.ts';
import * as D852 from '../src/labs/8-5-2/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
const rel = (a: number, b: number, r = 1e-3) => assert.ok(Math.abs(a - b) <= Math.abs(b) * r, `${a} ≉ ${b}`);

test('8.3-3 engine model: piston depth, volumes, compression ratio, pressure', () => {
  near(E833.chamber(9), 10);
  near(E833.depth(0, 9), 10);
  near(E833.depth(180, 9), 90, 1e-9);
  near(E833.depth(360, 11), E833.chamber(11), 1e-9);
  rel(E833.pistonArea(), 50.265);
  rel(E833.cylVolume(80), 402.1);
  for (const e of [6, 8.5, 11]) rel(E833.ratioFrom(E833.cylVolume(E833.depth(180, e)), E833.cylVolume(E833.depth(0, e))), e, 1e-9);
  // the depth agrees with the share of the volume used by the old model
  for (const f of [30, 100, 250]) rel(E833.cylVolume(E833.depth(f, 9)) / E833.cylVolume(E833.depth(180, 9)), E833.volumeShare(f, 9), 1e-9);
  near(E833.gasPressure(90, 9), E833.P_ATM);
  near(E833.gasPressure(600, 9), E833.P_ATM);
  rel(E833.gasPressure(359.999, 10), 0.1 * 10 ** 1.4, 1e-4);
  // burning at top dead centre: p rises by (T₂ + ΔT)/T₂
  const T2 = 300 * 9 ** 0.4;
  rel(E833.gasPressure(360.001, 9) / E833.gasPressure(359.999, 9), (T2 + E833.DT_BURN) / T2, 1e-4);
  // at the same volume the power stroke has the higher pressure
  assert.ok(E833.gasPressure(450, 9) > E833.gasPressure(270, 9));
  assert.ok(E833.gasPressure(360.01, 11) < 10, 'stays on the 10 MPa manometer');
});

test('8.4-4 Coulomb: the charges used stay below sparking and the force fits the ±10 mN sensor', () => {
  rel(C844.surfaceField(50e-9), 8.99e9 * 50e-9 / 0.015 ** 2);
  assert.ok(C844.surfaceField(50e-9) < C844.E_BREAK, '50 nC on a 1.5 cm ball does not spark');
  assert.ok(Math.abs(C844.force(50e-9, 50e-9, 0.05)) * 1000 < 10, 'largest force on the dial');
  rel(C844.force(50e-9, -50e-9, 0.05) * 1000, -8.99);
  rel(C844.force(40e-9, 30e-9, 0.1) / C844.force(40e-9, 30e-9, 0.2), 4);
});

test('8.5-2 I(U): ranges fit the meters and R comes back from the slope of the graph', () => {
  for (const R of D852.RESISTORS) {
    assert.ok(D852.current(R, 0) <= 0.6, `${R} Ω stays on the 0.6 A ammeter`);
    assert.ok(D852.voltage(R, 0) <= 6, `${R} Ω stays on the 6 V voltmeter`);
  }
  const pts: [number, number][] = [0, 10, 25, 50].map((r) => [D852.voltage(20, r), D852.current(20, r)]);
  rel(D852.resistanceFromGraph(pts)!, 20, 1e-9);
  assert.equal(D852.resistanceFromGraph([[0, 0]]), null);
});
