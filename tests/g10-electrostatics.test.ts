// Grade 10, module 10.3A: electrostatics.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as E1 from '../src/labs/10-3a-1/physics.ts';
import * as E2 from '../src/labs/10-3a-2/physics.ts';
import * as E3 from '../src/labs/10-3a-3/physics.ts';
import * as E4 from '../src/labs/10-3a-4/physics.ts';
import * as E5 from '../src/labs/10-3a-5/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
const rel = (a: number, b: number, r = 1e-9) => assert.ok(Math.abs(a - b) <= r * Math.abs(b), `${a} ≉ ${b}`);

test('10.3A-1 Coulomb’s law in a medium', () => {
  rel(E1.K, 8.9875e9, 1e-4);
  rel(E1.force(1e-6, 1e-6, 0.1), 0.89875, 1e-4);
  assert.ok(E1.force(2e-6, -3e-6, 0.1) < 0); // attraction
  rel(E1.force(2e-6, 3e-6, 0.05) / E1.force(2e-6, 3e-6, 0.1), 4);
  rel(E1.kFrom(E1.force(2e-6, 3e-6, 0.07), 0.07, 2e-6, 3e-6), E1.K);
  rel(E1.epsFrom(E1.force(1e-6, 1e-6, 0.1), E1.force(1e-6, 1e-6, 0.1, 4.7)), 4.7);
});

test('10.3A-2 field strength and superposition', () => {
  rel(E2.strength(5e-9, 0.05), 17975, 1e-9);
  const q = { x: 0, y: 0, q: 1e-9 };
  const [ex, ey] = E2.fieldOf(q, 0.03, 0.04);
  rel(Math.hypot(ex, ey), E2.strength(1e-9, 0.05)); rel(ex / ey, 0.75);
  // equal like charges: zero field halfway
  const pair = [{ x: -0.05, y: 0, q: 4e-9 }, { x: 0.05, y: 0, q: 4e-9 }];
  near(Math.hypot(...E2.fieldAt(pair, 0, 0)), 0, 1e-6);
  // unlike charges: halfway the fields add, pointing to the negative charge
  const dip = [{ x: -0.05, y: 0, q: 4e-9 }, { x: 0.05, y: 0, q: -4e-9 }];
  const [dx] = E2.fieldAt(dip, 0, 0); rel(dx, 2 * E2.strength(4e-9, 0.05));
  // cosine rule agrees with the vector sum anywhere
  const cs = [{ x: 0.06, y: 0.07, q: 4e-9 }, { x: 0.14, y: 0.07, q: -6e-9 }];
  const a = E2.fieldOf(cs[0], 0.1, 0.03), b = E2.fieldOf(cs[1], 0.1, 0.03);
  rel(E2.sumOfTwo(Math.hypot(...a), Math.hypot(...b), E2.angleBetween(a, b)), Math.hypot(...E2.fieldAt(cs, 0.1, 0.03)), 1e-9);
  near(E2.angleBetween([1, 0], [0, 2]), 90, 1e-9);
});

test('10.3A-3 potential and equipotentials', () => {
  const P = E3;
  const one = [{ x: 0.1, y: 0.07, q: 1e-9 }];
  rel(P.potential(one, 0.15, 0.07), P.K * 1e-9 / 0.05); // ≈ 179,8 V
  assert.ok(Math.abs(P.potential(one, 0.15, 0.07) - 179.75) < 0.01);
  const dip = [{ x: 0.06, y: 0.07, q: 1e-9 }, { x: 0.14, y: 0.07, q: -1e-9 }];
  near(P.potential(dip, 0.1, 0.03), 0, 1e-9);
  const [ex] = P.field(dip, 0.1, 0.07);
  assert.ok(ex > 0); // from + towards −
  // field from the potential gradient
  const e = P.fieldFromPotentials(P.potential(one, 0.14995, 0.07), P.potential(one, 0.15005, 0.07), 0.0001);
  rel(e, P.field(one, 0.15, 0.07)[0], 1e-3);
  // equipotential of one charge is a circle about it
  const line = P.equipotential(one, 0.13, 0.07, [0, 0, 0.2, 0.14]);
  assert.ok(line.length > 100);
  for (const [x, y] of line) assert.ok(Math.abs(Math.hypot(x - 0.1, y - 0.07) - 0.03) < 2e-4);
  // equipotentials of a dipole stay at their potential
  const l2 = P.equipotential(dip, 0.08, 0.05, [0, 0, 0.2, 0.14]);
  const v0 = P.potential(dip, 0.08, 0.05);
  for (const [x, y] of l2) assert.ok(Math.abs(P.potential(dip, x, y) - v0) < 0.01 * Math.abs(v0) + 0.5);
});

test('10.3A-4 Gauss’s theorem', () => {
  const cs = [{ x: 0.09, y: 0.06, q: 3e-9 }, { x: 0.12, y: 0.09, q: -2e-9 }, { x: 0.03, y: 0.03, q: 1e-9 }, { x: 0.16, y: 0.11, q: 4e-9 }];
  rel(E4.flux([{ x: 0, y: 0, q: 1e-9 }], 'sphere', 0, 0, 0.05), 112.94, 1e-4);
  rel(E4.enclosed(cs, 'sphere', 0.1, 0.07, 0.045), 1e-9);
  // the surface integral agrees with q/ε0 for a sphere and a cube, wherever the outside charges are
  for (const shape of ['sphere', 'cube'] as const) {
    const exact = E4.flux(cs, shape, 0.1, 0.07, 0.045);
    rel(E4.fluxNumeric(cs, shape, 0.1, 0.07, 0.045, 160), exact, 0.01);
  }
  near(E4.fluxNumeric([{ x: 0.2, y: 0.07, q: 5e-9 }], 'sphere', 0.1, 0.07, 0.04, 120), 0, 1);
  // size does not matter
  rel(E4.flux(cs, 'sphere', 0.1, 0.07, 0.03), E4.flux(cs, 'cube', 0.1, 0.07, 0.03));
  assert.ok(E4.gap('cube', 0, 0, 0.05, 0.05, 0.02) === 0);
  rel(E4.eps0From(3e-9, 3e-9 / E4.EPS0), E4.EPS0);
});

test('10.3A-5 conductors and dielectrics in a field', () => {
  const glass = E5.MATERIALS.find((m) => m.key === 'glass')!, metal = E5.MATERIALS.find((m) => m.key === 'metal')!;
  rel(E5.fieldIn(E5.E0, glass.eps), 50e3 / 7);
  assert.equal(E5.fieldIn(E5.E0, metal.eps), 0);
  rel(E5.epsFrom(50, E5.fieldIn(50, 2.1)), 2.1);
  const s = E5.plateDensity(E5.E0);
  rel(s, 4.427e-7, 1e-3);
  rel(E5.boundDensity(s, 2), s / 2);
  rel(E5.boundDensity(s, metal.eps), s);
  // the bound charges' field cancels part of E0: E = (σ − σ')/ε0
  rel((s - E5.boundDensity(s, 6)) / E5.EPS0, E5.fieldIn(E5.E0, 6), 1e-9);
  rel(E5.voltage(E5.E0, 0.1, 0, 1), 5000);
  rel(E5.voltage(E5.E0, 0.1, 0.04, 2.1), 3000 + 40e3 * 0.04 / 2.1 * 1.25);
  rel(E5.voltage(E5.E0, 0.1, 0.04, metal.eps), 3000);
});
