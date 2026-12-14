// Grade 9, modules 9.4A–9.4C: atomic physics, the nucleus, and the modern picture of the world.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as pp from '../src/labs/9-4a-1/physics.ts';
import * as bb from '../src/labs/9-4a-2/physics.ts';
import * as pe from '../src/labs/9-4a-3/physics.ts';
import * as ru from '../src/labs/9-4a-4/physics.ts';
import * as xr from '../src/labs/9-4a-5/physics.ts';
import * as ab from '../src/labs/9-4a-6/physics.ts';
import * as hl from '../src/labs/9-4b-1/physics.ts';
import * as nc from '../src/labs/9-4b-2/physics.ts';
import * as md from '../src/labs/9-4b-3/physics.ts';
import * as ch from '../src/labs/9-4b-4/physics.ts';
import * as re from '../src/labs/9-4b-5/physics.ts';
import * as sh from '../src/labs/9-4b-6/physics.ts';
import * as el from '../src/labs/9-4b-7/physics.ts';
import * as en from '../src/labs/9-4c-1/physics.ts';
import * as wv from '../src/labs/9-4c-2/physics.ts';

/** Seeded random numbers (mulberry32, as in the labs' shared helper), so the tests repeat. */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
const rel = (a: number, b: number, r: number) => assert.ok(Math.abs(a - b) <= r * Math.abs(b), `${a} ≉ ${b} (±${r * 100}%)`);

test('9.4A-1 photoelectric problems: answers follow Einstein’s equation', () => {
  const r = rng(3);
  for (const kind of pp.KINDS) {
    const p = pp.makeProblem(kind, r), A = pp.METALS[p.metal].A;
    assert.ok(p.nm < pp.redLimit(A), 'the light must free electrons');
    const a = pp.answer(p);
    if (kind === 'red') near(a, 1239.84 / A, 1e-9);
    if (kind === 'ek') near(a, 1239.84 / p.nm - A, 1e-9);
    if (kind === 'A') near(a, 1239.84 / p.nm - p.us, 1e-9);
    assert.ok(pp.isRight(a * 1.01, a) && !pp.isRight(a * 1.1 + 0.1, a));
  }
});

test('9.4A-2 black body: Wien and Stefan–Boltzmann laws', () => {
  near(bb.peakNm(5778), 501.56, 0.01);
  rel(bb.power(5778), 6.32e7, 0.002);
  rel(bb.scanPeak(5778), bb.peakNm(5778), 0.003);
  assert.equal(bb.plotRange(5778), 3000);
  assert.ok(bb.planck(500, 5778) > bb.planck(500, 3000));
});

test('9.4A-3 photoelectric effect: photon energy, red limit, stopping voltage', () => {
  near(pe.photonEnergy(400), 3.0996, 1e-4);
  near(pe.redLimit(2.29), 541.41, 0.01);
  assert.equal(pe.kmax(600, 2.29), 0);
  near(pe.stopVoltage(300, 2.29), 1239.84 / 300 - 2.29, 1e-12);
  rel(pe.vmax(400, 2.14), 5.81e5, 0.005);
  const { a, b } = pe.fitLine([[1, 3], [2, 5], [3, 7]]);
  near(a, 1, 1e-12); near(b, 2, 1e-12);
  assert.equal(pe.photocurrent(-5, 400, 2.14, 100), 0);
});

test('9.4A-4 Rutherford scattering: closest approach and the deflection angle', () => {
  near(ru.closestApproach(79, 7.7), (1.44 * 158) / 7.7, 1e-9);
  near(ru.nuclearRadius(197), 1.2 * Math.cbrt(197), 1e-12);
  near(ru.scatterAngle(15, 30), 90, 1e-9);
  const d = 30, t = ru.trajectory(d, d);
  near(Math.abs(t.angle), ru.scatterAngle(d, d), 0.5);
  assert.equal(ru.angleBin(5), 0); assert.equal(ru.angleBin(120), 3);
});

test('9.4A-5 X-ray tube: short-wavelength limit and the Planck constant', () => {
  near(xr.lambdaMin(20), 0.061992, 1e-6);
  rel(xr.planckFrom(20, xr.lambdaMin(20)), 6.626e-34, 0.002);
  assert.equal(xr.continuum(0.05, 20, 74), 0);
  assert.ok(xr.continuum(0.1, 20, 74) > 0);
  assert.equal(xr.lines(0.0711, 15, xr.ANODES[1]), 0); // Mo K lines need 20 kV
  assert.ok(xr.lines(0.0711, 30, xr.ANODES[1]) > 0);
});

test('9.4A-6 α, β, γ in a magnetic field and in absorbers', () => {
  near(ab.radius('a', 1), 198.84e6 / (2 * 2.998e8), 2e-3);
  assert.equal(ab.radius('g', 1), Infinity);
  assert.equal(ab.deflection(Infinity), 0);
  const r = 0.5, y = ab.deflection(r)!;
  near(ab.radiusFrom(y), r, 1e-12);
  assert.equal(ab.deflection(0.1), null);
  assert.equal(ab.transmission('a', 'paper'), 0);
  near(ab.transmission('g', 'pb'), Math.exp(-0.667 * 2), 1e-12);
});

test('9.4B-1 half-life: decay law and fitting', () => {
  near(hl.expected(1000, 70.2, 70.2), 500, 1e-9);
  near(hl.decayChance(55.6, 55.6), 0.5, 1e-12);
  near(hl.activity(1000, 100), (Math.LN2 * 1000) / 100, 1e-12);
  const pts: [number, number][] = [0, 30, 60, 90, 120].map((t) => [t, hl.expected(800, t, 55.6)]);
  near(hl.fitHalfLife(pts)!, 55.6, 1e-6);
  near(hl.fitN0(pts), 800, 1e-6);
  const life = hl.lifetimes(4000, 100, rng(5));
  rel(hl.remaining(life, 100), 2000, 0.06);
});

test('9.4B-2 nucleus: isotopes, half-lives and shells', () => {
  assert.equal(nc.massNumber(6, 8), 14);
  assert.deepEqual(nc.lookup(6, 14)?.hl, [5730, 'y']);
  assert.equal(nc.lookup(6, 20), null);
  assert.ok(nc.areIsotopes({ Z: 6, A: 12 }, { Z: 6, A: 14 }));
  assert.ok(!nc.areIsotopes({ Z: 6, A: 14 }, { Z: 7, A: 14 }));
  assert.deepEqual(nc.shells(20), [2, 8, 8, 2]);
  assert.equal(nc.seconds([2, 'h']), 7200);
  assert.deepEqual(nc.isotopesOf(1).map((n) => n.A), [1, 2, 3]);
});

test('9.4B-3 mass defect and binding energy', () => {
  const he = md.ISOTOPES.find((x) => x.id === 'He-4')!, d = md.ISOTOPES.find((x) => x.id === 'H-2')!;
  near(md.bindingEnergy(d.Z, d.A, d.M), 2.2245, 0.002);
  near(md.perNucleon(he.Z, he.A, he.M), 7.074, 0.002);
  const best = md.ISOTOPES.reduce((a, b) => (md.perNucleon(b.Z, b.A, b.M) > md.perNucleon(a.Z, a.A, a.M) ? b : a));
  assert.ok(best.id === 'Ni-62' || best.id === 'Fe-56');
  rel(md.joules(md.massDefect(he.Z, he.A, he.M)), 4.53e-12, 0.01);
});

test('9.4B-4 chain reaction: k, critical mass and random generations', () => {
  const mc = ch.criticalMass(1);
  assert.ok(mc > 50 && mc < 55, `critical mass of pure ²³⁵U ${mc}`);
  near(ch.kEff(mc, 1), 1, 1e-9);
  assert.ok(ch.criticalMass(0.6) > ch.criticalMass(0.9));
  assert.equal(ch.criticalMass(0.03), Infinity); // reactor fuel can never be critical as a bare metal sphere
  assert.ok(ch.kInf(0.03) < 1);
  near(ch.massFromRadius(ch.radiusFromMass(40)), 40, 1e-9);
  assert.ok(ch.kEff(100, 1) > ch.kEff(20, 1));
  assert.equal(ch.regime(0.99), 0); assert.equal(ch.regime(0.5), -1); assert.equal(ch.regime(1.5), 1);
  near(ch.afterGenerations(1, 1.2, 10), 1.2 ** 10, 1e-9);
  near(ch.observedK([50, 100, 200]), 2, 1e-12);
  const g = ch.nextGeneration(200000, 80, 1, rng(11));
  assert.equal(g.leaks + g.captures + g.fissions, 200000);
  rel(g.born / 200000, ch.kEff(80, 1), 0.01);
});

test('9.4B-5 reactor: rods, feedback, steady power and coolant', () => {
  near(re.rodRho(0), 0, 1e-12); near(re.rodRho(0.5), 0.05, 1e-12); near(re.rodRho(1), 0.1, 1e-12);
  const P = re.steadyPower(1.05, 0.4, 150);
  rel(P, 6.35e6, 0.01);
  near(re.kOf(1.05, 0.4, P, 150), 1, 1e-12);
  near(re.thermalPower(150, re.T_IN, re.outletT(P, 150)), P, 1e-3);
  assert.equal(re.steadyPower(0.55, 0, 300), 0); // no moderator: never critical
  let p = 50;
  for (let t = 0; t < 120; t += 0.01) p = re.stepPower(p, re.kOf(1.05, 0.4, p, 150), 0.01);
  rel(p, P, 0.005);
  assert.ok(re.steadyPower(1.05, 0.4, 300) > P); // more cooling, colder fuel, higher power
});

test('9.4B-6 shielding: half-value thickness and ranges', () => {
  rel(sh.halfValue('gamma', 'pb'), 10.4, 0.02);
  rel(sh.halfValue('gamma', 'al'), 46.7, 0.02);
  rel(sh.range('beta', 'al'), 4.06, 0.02);
  near(sh.transmission('gamma', 'pb', sh.halfValue('gamma', 'pb')), 0.5, 1e-12);
  near(sh.transmission('beta', 'al', sh.halfValue('beta', 'al')), 0.5, 1e-12);
  assert.equal(sh.transmission('beta', 'al', 5), 0);
  assert.ok(sh.transmission('alpha', 'paper', 0.1) < 0.01);
  assert.equal(sh.transmission('alpha', 'paper', 0), 1);
  near(sh.thicknessFor('gamma', 'pb', 1024), 10 * sh.halfValue('gamma', 'pb'), 1e-9);
  near(sh.countRate('gamma', 'pb', 0), sh.RATE0 + sh.BACKGROUND, 1e-12);
});

test('9.4B-7 particles: hadron charges from quarks and the sorting score', () => {
  for (const p of el.PARTICLES.filter((x) => x.quarks)) {
    near(el.hadronCharge(p.quarks!), p.q, 1e-12);
    assert.equal(el.hadronType(p.quarks!), p.cat);
  }
  near(el.quarkCharge('~d'), 1 / 3, 1e-12);
  assert.equal(el.baryonNumber(['u', 'u', 'd']), 1);
  assert.equal(el.baryonNumber(['u', '~d']), 0);
  const counts = Object.fromEntries(el.CATS.map((c) => [c.id, el.PARTICLES.filter((p) => p.cat === c.id).length]));
  assert.deepEqual(counts, { lepton: 6, quark: 6, boson: 5, baryon: 5, meson: 4 });
  assert.ok(el.PARTICLES.filter((p) => p.cat === 'lepton' || p.cat === 'quark' || p.cat === 'baryon').every(el.isFermion));
  assert.ok(el.PARTICLES.filter((p) => p.cat === 'boson' || p.cat === 'meson').every((p) => !el.isFermion(p)));
  const all = Object.fromEntries(el.PARTICLES.map((p) => [p.id, p.cat])), none = Object.fromEntries(el.PARTICLES.map((p) => [p.id, null]));
  assert.equal(el.score(all), el.PARTICLES.length);
  assert.equal(el.score(none), 0);
});

test('9.4C-1 environment: CO₂, land and installed power for a town', () => {
  near(en.co2Tonnes(820, 500), 410000, 1e-9);
  near(en.landKm2(19, 500), 9.5, 1e-12);
  near(en.installedMW(500, 0.9), 500000 / (0.9 * 8760), 1e-9);
  near(en.treesFor(22), 1000, 1e-9);
  near(en.mixCO2({ coal: 0.5, wind: 0.5 }), 415.5, 1e-9);
  const coal = en.SOURCES[0], wind = en.SOURCES.find((s) => s.id === 'wind')!;
  near(en.saved(coal, wind, 100), 80900, 1e-9);
  const order = en.SOURCES.slice().sort((a, b) => b.co2 - a.co2).map((s) => s.id);
  assert.equal(order[0], 'coal'); assert.equal(order[order.length - 1], 'wind');
});

test('9.4C-2 worldview: timeline order and historical measurements', () => {
  for (let i = 1; i < wv.EVENTS.length; i++) assert.ok(wv.EVENTS[i].year > wv.EVENTS[i - 1].year);
  for (let i = 1; i < wv.KNOWN_SIZE.length; i++) assert.ok(wv.KNOWN_SIZE[i].m > wv.KNOWN_SIZE[i - 1].m);
  near(wv.eratosthenes(7.2, 800), 40000, 1e-9);
  near(wv.parallaxPc(0.5), 2, 1e-12);
  near(wv.parallaxLy(0.314), 3.2616 / 0.314, 1e-12);
  near(wv.hubbleDistance(7000, 70), 100, 1e-12);
  near(wv.hubbleAgeGyr(70), 13.97, 0.01);
  assert.equal(wv.matchScore(wv.EVENTS.map((e) => e.id)), wv.EVENTS.length);
  assert.equal(wv.matchScore(wv.EVENTS.map((e, i, a) => a[(i + 1) % a.length].id)), 0);
});
