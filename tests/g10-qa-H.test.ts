// Grade 10 quality pass H: values behind the reworked labs 10.1E, 10.1F, 10.2A and 10.2B.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as spr from '../src/labs/10-1e-1/physics.ts';
import * as col from '../src/labs/10-1e-2/physics.ts';
import * as rk from '../src/labs/10-1e-3/physics.ts';
import * as sk from '../src/labs/10-1f-1/physics.ts';
import * as be from '../src/labs/10-1f-2/physics.ts';
import * as rey from '../src/labs/10-1f-3/physics.ts';
import * as lj from '../src/labs/10-2a-1/physics.ts';
import * as gas from '../src/labs/10-2a-2/physics.ts';
import * as mkt from '../src/labs/10-2a-3/physics.ts';
import * as stern from '../src/labs/10-2a-4/physics.ts';
import * as iso from '../src/labs/10-2b-1/physics.ts';
import * as gl from '../src/labs/10-2b-2/physics.ts';
import * as ch from '../src/labs/10-2b-4/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('10.1E-1 the stiffest spring at 6 cm: light-gate time and A = ΔEk', () => {
  const v = spr.launchSpeed(100, 0.06, 0.4);
  near(v, 0.9487, 1e-4);
  near(spr.gateTime(spr.FLAG, v) * 1000, 52.7, 0.05);
  near(spr.workFromForce(spr.springForce(100, 0.06), 0.06), spr.kinetic(0.4, v), 1e-9);
});

test('10.1E-2 collide gives new velocity arrays and keeps the old ones', () => {
  const v1: col.V2 = [0.6, 0], v2: col.V2 = [0, 0];
  const [u1, u2] = col.collide(0.2, 0.3, v1, v2, [1, 0], 0.5);
  near(u1[0], 0.06); near(u2[0], 0.36);
  assert.deepEqual(v1, [0.6, 0]); assert.deepEqual(v2, [0, 0]);
  u1[0] = 0; // stopping a puck at the rim later must not change the result of the hit
  const again = col.collide(0.2, 0.3, v1, v2, [1, 0], 0.5);
  near(again[0][0], 0.06);
  const [a, b] = col.collide(0.2, 0.2, [0.6, 0], [0, 0], col.contactNormal(0.05), 1);
  near(a[0] * b[0] + a[1] * b[1], 0, 1e-12); // equal masses, elastic, glancing: 90° apart
});

test('10.1E-3 burn-out speed with gravity is Tsiolkovsky less g·t', () => {
  near(rk.speedAt(66.8, 4500, 10000), 4500 * Math.log(10000 / 3320) - 9.8 * 66.8, 1e-6);
  near(rk.finalSpeed(4500, 9000), 4500 * Math.log(10) - 9.8 * 90, 1e-6);
});

test('10.1F-1 terminal speeds stay in the Stokes range', () => {
  near(sk.terminalSpeed(0.002, sk.STEEL, 1260, 1.41) * 100, 4.04, 0.01);
  for (const L of sk.LIQUIDS) for (const r of sk.RADII) {
    const v = sk.terminalSpeed(r / 1000, sk.STEEL, L.rho, L.eta);
    assert.ok(sk.reynolds(L.rho, v, r / 1000, L.eta) < 1, `${L.id} r = ${r}`);
  }
});

test('10.1F-2 every water level stays on the tube scale (4…70 cm above the axis)', () => {
  for (let q = 0.1; q <= 0.6001; q += 0.05) for (const d of be.NARROW) {
    const h2 = be.tubeHeight(be.speed(q / 1000, d / 100)) * 100;
    assert.ok(h2 > 4 && h2 < 70, `Q = ${q}, d = ${d}: ${h2}`);
  }
  near(be.tubeHeight(be.speed(0.0006, 0.015)) * 100, 6.18, 0.01);
});

test('10.1F-3 both speed profiles have the stated mean speed', () => {
  for (const f of [rey.laminarProfile, rey.turbulentProfile]) {
    let s = 0; const n = 20000;
    for (let i = 0; i < n; i++) { const r = (i + 0.5) / n; s += f(1, r, 1) * 2 * r / n; }
    near(s, 1, 2e-3);
  }
  assert.equal(rey.regime(rey.reynolds(1000, 0.5, 0.01, 1e-3)), 'turbulent');
  assert.equal(rey.regime(rey.reynolds(1000, 0.3, 0.01, 1e-3)), 'transitional');
});

test('10.2A-1 the force is zero at r₀ and tiny but attractive far away', () => {
  const ar = lj.ATOMS[1], eps = lj.epsJ(ar.epsK);
  near(lj.force(lj.equilibrium(ar.sigma) * 1e-9, ar.sigma * 1e-9, eps), 0, 1e-20);
  const far = lj.force(1.2e-9, ar.sigma * 1e-9, eps) * 1e12;
  assert.ok(far < 0 && far > -0.3, String(far));
});

test('10.2A-2/3 molecular mass of nitrogen and the pressure nkT', () => {
  near(gas.molecularMass(28.01) * 1e26, 4.651, 1e-3);
  near(mkt.pressureNkT(mkt.concentration(2.5e22, 1e-3), 300) / 1000, 103.55, 0.01);
});

test('10.2A-4 middle of the silver strip at 40 rev/s and 1200 K', () => {
  const [mid, sd] = stern.stripShape(40, 1200);
  near(mid * 1000, 4.66, 0.02);
  assert.ok(sd * 1000 > 2 && sd * 1000 < 3);
  near(stern.speedFrom(40, mid), 2 * Math.PI * 40 * 0.1 * 0.09 / mid, 1e-9);
});

test('10.2B-1 isobaric volume needs a careful reading to half a division', () => {
  const V = iso.state('p', 380).V;
  near(V, 1.2667, 1e-4);
  assert.ok(Math.abs(1.25 - V) <= 0.025 && Math.abs(1.30 - V) > 0.025);
});

test('10.2B-2 with equal water levels the air is back at atmospheric pressure', () => {
  const T1 = gl.kelvin(80), T2 = gl.kelvin(20), d = gl.equalDepth(500, T1, T2);
  const l = gl.airLength(500, T1, T2, d);
  near(l, gl.isobaric(500, T1, T2), 1e-6);
  near(gl.airPressure(l, d), gl.P_ATM, 1e-6);
});

test('10.2B-4 gauge reading at 60 °C', () => {
  near(ch.pressureAt(60), 101.3 * 333.15 / 293.15, 1e-9);
});
