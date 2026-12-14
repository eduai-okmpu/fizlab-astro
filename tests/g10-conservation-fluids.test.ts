// Grade 10, modules 10.1E (conservation laws) and 10.1F (fluids).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as spr from '../src/labs/10-1e-1/physics.ts';
import * as col from '../src/labs/10-1e-2/physics.ts';
import * as rk from '../src/labs/10-1e-3/physics.ts';
import * as sk from '../src/labs/10-1f-1/physics.ts';
import * as be from '../src/labs/10-1f-2/physics.ts';
import * as rey from '../src/labs/10-1f-3/physics.ts';
import * as wing from '../src/labs/10-1f-4/physics.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('10.1E-1 work of the elastic force equals the kinetic energy it gives', () => {
  near(spr.springForce(100, 0.04), 4);
  near(spr.springWork(100, 0.04), 0.08);
  near(spr.workFromForce(4, 0.04), spr.springWork(100, 0.04));
  const v = spr.launchSpeed(100, 0.04, 0.4);
  near(v, 0.04 * Math.sqrt(250));
  near(spr.kinetic(0.4, v), spr.springWork(100, 0.04), 1e-12);
  near(spr.gateTime(0.05, 0.5), 0.1);
});

test('10.1E-2 2D collisions keep momentum; energy only when e = 1', () => {
  const n = col.contactNormal(0);
  near(n[0], 1); near(n[1], 0);
  const [a, b] = col.collide(0.2, 0.2, [0.6, 0], [0, 0], n, 1);
  near(a[0], 0); near(b[0], 0.6);
  for (const e of [0, 0.5, 1]) for (const bb of [0, 0.05, 0.12]) {
    const nn = col.contactNormal(bb);
    near(Math.hypot(nn[0], nn[1]), 1, 1e-12);
    const [u1, u2] = col.collide(0.1, 0.3, [0.8, 0], [0, 0], nn, e);
    near(0.1 * u1[0] + 0.3 * u2[0], 0.08, 1e-12);
    near(0.1 * u1[1] + 0.3 * u2[1], 0, 1e-12);
    const kept = (col.kinetic(0.1, u1) + col.kinetic(0.3, u2)) / col.kinetic(0.1, [0.8, 0]);
    if (e === 1) near(kept, 1, 1e-12); else assert.ok(kept < 1);
    if (bb === 0) near(kept, col.keptHeadOn(0.1, 0.3, e), 1e-12);
  }
  // equal masses, elastic, glancing: velocities end up at right angles
  const [p, q] = col.collide(0.2, 0.2, [0.5, 0], [0, 0], col.contactNormal(0.07), 1);
  near(p[0] * q[0] + p[1] * q[1], 0, 1e-12);
  near(col.angleDeg([0, 1]), 90);
});

test('10.1E-3 rocket: Tsiolkovsky in space, less g·t on the way up', () => {
  near(rk.tsiolkovsky(3000, 5000, 1000), 3000 * Math.log(5));
  near(rk.burnTime(4000), 40);
  near(rk.thrust(3000), 300000);
  near(rk.speedAt(40, 3000, 5000, 100, 0), rk.tsiolkovsky(3000, 5000, 1000), 1e-9);
  near(rk.finalSpeed(3000, 4000), 3000 * Math.log(5) - 9.8 * 40, 1e-9);
  near(rk.finalSpeed(3000, 4000, 0), rk.tsiolkovsky(3000, 5000, 1000), 1e-9);
  // the height is the integral of the speed
  let h = 0; const n = 20000, T = 40;
  for (let i = 0; i < n; i++) h += rk.speedAt((i + 0.5) * T / n, 3000, 5000) * T / n;
  near(rk.heightAt(40, 3000, 5000), h, 1e-3);
  near(rk.heightAt(0, 3000, 5000), 0, 1e-9);
});

test('10.1F-1 Stokes: terminal speed grows as r², drag balances weight less buoyancy', () => {
  const r = 0.002, g = sk.LIQUIDS[0];
  const v = sk.terminalSpeed(r, sk.STEEL, g.rho, g.eta);
  near(v, (2 * r * r * 9.8 * (7800 - 1260)) / (9 * 1.41), 1e-12);
  near(sk.terminalSpeed(2 * r, sk.STEEL, g.rho, g.eta), 4 * v, 1e-12);
  const Vb = (4 / 3) * Math.PI * r ** 3;
  near(sk.stokesForce(g.eta, r, v), (sk.STEEL - g.rho) * Vb * 9.8, 1e-12);
  near(sk.viscosityFrom(r, v, sk.STEEL, g.rho), g.eta, 1e-12);
  // the largest ball still moves slowly enough for Stokes' law
  for (const L of sk.LIQUIDS) assert.ok(sk.reynolds(L.rho, sk.terminalSpeed(0.003, sk.STEEL, L.rho, L.eta), 0.003, L.eta) < 1);
  assert.ok(sk.relaxTime(0.003, sk.STEEL, 0.99) < 0.05);
});

test('10.1F-2 continuity and Bernoulli in a Venturi tube', () => {
  near(be.area(0.04), Math.PI * 4e-4, 1e-15);
  const Q = 3e-4, v1 = be.speed(Q, 0.04), v2 = be.speed(Q, 0.02);
  near(v2, 4 * v1, 1e-12);
  near(be.continuity(v1, 0.04, 0.02), v2, 1e-12);
  near(be.pressureDrop(v1, v2), 500 * (v2 * v2 - v1 * v1), 1e-9);
  const dh = be.tubeHeight(v1) - be.tubeHeight(v2);
  near(be.fromHeights(dh), be.pressureDrop(v1, v2), 1e-9);
  near(be.tubeHeight(0), be.HEAD);
  // even at the largest flow the narrow tube still shows water
  assert.ok(be.tubeHeight(be.speed(6e-4, 0.015)) > 0.05);
});

test('10.1F-3 Reynolds number decides laminar or turbulent flow', () => {
  near(rey.reynolds(1000, 0.1, 0.01, 1e-3), 1000, 1e-9);
  assert.equal(rey.regime(1000), 'laminar');
  assert.equal(rey.regime(3000), 'transitional');
  assert.equal(rey.regime(5000), 'turbulent');
  near(rey.criticalSpeed(1000, 0.01, 1e-3), 0.2, 1e-12);
  // oil and glycerine stay laminar at every speed of the lab
  for (const L of rey.LIQUIDS.slice(1)) assert.equal(rey.regime(rey.reynolds(L.rho, 1, 0.02, L.eta)), 'laminar');
  // both profiles have the given mean speed over the cross-section
  for (const f of [rey.laminarProfile, rey.turbulentProfile]) {
    let s = 0; const n = 200000;
    for (let i = 0; i < n; i++) { const r = (i + 0.5) / n; s += f(1, r, 1) * 2 * r / n; }
    near(s, 1, 2e-3);
  }
  near(rey.laminarProfile(0.5, 0, 1), 1);
  near(rey.laminarProfile(0.5, 1, 1), 0);
});

test('10.1F-4 lift grows as v², rises with the angle of attack until the stall', () => {
  near(wing.liftCoeff(0), 0.25);
  near(wing.liftCoeff(10), 1.25);
  assert.ok(wing.liftCoeff(18) < wing.liftCoeff(14));
  near(wing.lift(20, 6), 4 * wing.lift(10, 6), 1e-12);
  near(wing.lift(10, 6), 0.85 * 1.2 * 100 * 0.05 / 2, 1e-12);
  near(wing.coeffFrom(wing.lift(17, 9), 17), wing.liftCoeff(9), 1e-12);
  near(wing.pressureDiff(5), 100);
  near(wing.dynamicPressure(10), 60);
  assert.ok(wing.lift(30, 14) < 50); // fits on the balance
});
