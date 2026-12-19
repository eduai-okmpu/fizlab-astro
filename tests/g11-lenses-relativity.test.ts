// Grade 11, modules 11.2B (geometric optics: lenses, instruments, prism) and 11.2C (special relativity).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as B3 from '../src/labs/11-2b-3/physics.ts';
import * as B4 from '../src/labs/11-2b-4/physics.ts';
import * as B5 from '../src/labs/11-2b-5/physics.ts';
import * as C1 from '../src/labs/11-2c-1/physics.ts';
import * as C2 from '../src/labs/11-2c-2/physics.ts';
import * as C3 from '../src/labs/11-2c-3/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('11.2B-3 thin lens equation 1/F = 1/d + 1/f', () => {
  near(B3.imageDist(30, 10), 15);
  near(B3.imageDist(20, 10), 20); // d = 2F gives f = 2F
  assert.equal(B3.imageDist(10, 10), Infinity);
  near(B3.imageDist(5, 10), -10); // virtual image on the object's side
  near(B3.focal(30, 15), 10);
  near(1 / B3.focal(25, 100 / 3), 1 / 25 + 3 / 100);
  near(B3.power(20), 5);
  near(B3.magnification(20, 20), 1);
  near(B3.magnification(30, 15), 0.5);
  near(B3.blur(2, 20, 20), 0);
  near(B3.blur(2, 20, 30), 1);
  near(B3.blur(2, Infinity, 50), 2);
  near(B3.blur(2, -10, 10), 4);
  assert.ok(B3.sharp(20, 20.4));
  assert.ok(!B3.sharp(20, 21));
  assert.ok(!B3.sharp(-10, 10));
  for (const r of [0, 0.5, 0.999]) { const F = B3.randomF(r); assert.ok(F >= 12 && F <= 22 && Number.isInteger(F)); }
});

test('11.2B-4 magnifier, microscope and telescope', () => {
  near(B4.magnifier(5), 5);
  near(B4.microscope(1, 2.5), 160); // 16·25/(1·2.5)
  near(B4.telescope(60, 5), 12);
  near(B4.gamma('mag', 2.5, 0), 10);
  near(B4.divisions('mic', 2, 5), 4); // Γ = 40, object divisions of 0.1 mm
  near(B4.gammaFrom('mic', 4), 40);
  near(B4.gammaFrom('tel', 12), 12);
  near(B4.magnifierObject(5), 125 / 30); // virtual image at 25 cm
  const F1 = 1.2, d1 = B4.objectiveObject(F1);
  near(B3.imageDist(d1, F1), F1 + B4.TUBE); // real image Δ beyond the rear focus
});


test('11.2B-5 prism: deviation, minimum deviation and dispersion', () => {
  const p = B5.path(45, 60, 1.5);
  near(p.b1 + p.b2, 60);
  near(Math.sin(45 * B5.RAD), 1.5 * Math.sin(p.b1 * B5.RAD), 1e-12);
  near(p.dev!, 45 + p.a2! - 60);
  // minimum deviation of a 60° prism with n = 1.5 is 37.18°
  near(B5.minDev(60, 1.5)!, 37.1808, 1e-3);
  near(B5.indexFromMin(60, B5.minDev(60, 1.5)!), 1.5, 1e-12);
  // at the symmetric incidence the ray deviates least, and α₂ = α₁
  const aSym = Math.asin(1.5 * Math.sin(30 * B5.RAD)) / B5.RAD, sym = B5.path(aSym, 60, 1.5);
  near(sym.a2!, aSym, 1e-9);
  for (const a of [40, 45, 60, 75]) assert.ok(B5.path(a, 60, 1.5).dev! >= sym.dev! - 1e-9);
  assert.equal(B5.path(20, 60, 1.62).dev, null); // total internal reflection at the second face
  assert.ok(B5.nAt(1.52, 0.0042, 410) > B5.nAt(1.52, 0.0042, 680)); // violet is bent more
  near(B5.nAt(1.52, 0.0042, 589.3), 1.52, 1e-9);
  near(B5.nAt(1.52, 0.0042, 486.1) - B5.nAt(1.52, 0.0042, 656.3), 0.008, 5e-4);
  const n = B5.randomN(0.5); assert.ok(n >= 1.45 && n <= 1.75);
});

test('11.2C-1 time dilation and length contraction', () => {
  near(C1.gamma(0), 1);
  near(C1.gamma(0.6), 1.25, 1e-12);
  near(C1.gamma(0.8), 5 / 3, 1e-12);
  near(C1.dilated(10, 0.6), 12.5, 1e-12);
  near(C1.contracted(100, 0.8), 60, 1e-9);
  near(C1.betaFrom(1.25), 0.6, 1e-12);
  const p = C1.lightPath(1, 0.6);
  near(p.earth / p.ship, 1.25, 1e-12);
  // the slanted path: (γL)² = L² + (γβL)²
  near(C1.gamma(0.6) ** 2, 1 + C1.halfShift(1, 0.6) ** 2, 1e-12);
  near(C1.C, 2.99792458e8);
  // muon: 2.2 µs proper lifetime at 0.995c lasts about 22 µs for Earth
  near(C1.dilated(2.2, 0.995), 22.02, 0.01);
});

test('11.2C-2 relativistic velocity addition', () => {
  near(C2.addRel(0.6, 0.6), 1.2 / 1.36, 1e-12);
  near(C2.addRel(0.9, 0.9), 1.8 / 1.81, 1e-12);
  near(C2.addRel(1, 0.7), 1, 1e-12); // light stays at c
  near(C2.addRel(0.5, 0), 0.5);
  near(C2.addClassic(0.6, 0.6), 1.2);
  // small speeds: the two laws agree
  near(C2.addRel(1e-4, 2e-4), C2.addClassic(1e-4, 2e-4), 1e-11);
  for (const a of [0.1, 0.5, 0.99]) for (const b of [0, 0.4, 0.95]) assert.ok(C2.addRel(a, b) < 1);
  near(C2.subRel(C2.addRel(0.3, 0.8), 0.8), 0.3, 1e-12);
  near(C2.flightTime(C2.GATES, 0.5), 4);
  near(C2.speedFrom(C2.GATES, 4), 0.5);
});

test('11.2C-3 mass defect and E = Δmc²', () => {
  const P = Object.fromEntries(C3.PROCESSES.map((p) => [p.id, p]));
  const E = (id: string) => C3.energyMeV(C3.defect(P[id].before, P[id].after));
  near(E('fusion'), 17.59, 0.01); // D + T → ⁴He + n
  near(E('bind'), 28.30, 0.01); // binding energy of ⁴He
  near(E('fission'), 173.3, 0.1); // ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n
  near(E('alpha'), 4.871, 0.002); // ²²⁶Ra → ²²²Rn + α
  near(E('annih'), 1.022, 0.002); // e⁻ + e⁺ → 2γ
  // mass number and charge are conserved in every process (photons carry none)
  for (const p of C3.PROCESSES) {
    const sum = (ids: readonly string[], k: 'p' | 'n') => ids.reduce((s, id) => s + C3.SPECIES[id][k], 0);
    assert.equal(sum(p.before, 'p'), sum(p.after, 'p'), p.id);
    assert.equal(sum(p.before, 'p') + sum(p.before, 'n'), sum(p.after, 'p') + sum(p.after, 'n'), p.id);
  }
  near(C3.U_KG * C3.C ** 2 / C3.MEV_J, C3.U_MEV, 0.01); // 1 u·c² = 931.5 MeV
  near(C3.restEnergy(1e-3), 8.988e13, 1e10); // 1 g of mass is about 9·10¹³ J
  near(C3.energyPerMass(1, 1, 1e-3), C3.restEnergy(1e-3)); // annihilation turns all of it into energy
  near(C3.coalFor(2.9e7), 1);
});
