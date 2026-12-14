// Grade 11, modules 11.4A (elementary particles) and 11.4B (the Universe).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as sm from '../src/labs/11-4a-1/physics.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
const rel = (a: number, b: number, r: number) => assert.ok(Math.abs(a - b) <= r * Math.abs(b), `${a} ≉ ${b} (±${r * 100}%)`);

test('11.4A-1 Standard Model: 12 fermions, 5 bosons, hadron charges from quarks', () => {
  assert.equal(sm.FUNDAMENTAL.filter((f) => f.kind === 'quark').length, 6);
  assert.equal(sm.FUNDAMENTAL.filter((f) => f.kind === 'lepton').length, 6);
  assert.equal(sm.FUNDAMENTAL.filter((f) => f.kind === 'gauge' || f.kind === 'higgs').length, 5);
  near(sm.charge(['u', 'u', 'd']), 1);
  near(sm.charge(['u', 'd', 'd']), 0);
  near(sm.charge(['~u', '~u', '~d']), -1);
  near(sm.charge(['s', 's', 's']), -1);
  near(sm.charge(['u', '~d']), 1);
  assert.equal(sm.thirds(sm.quarkCharge('~c')), -2);
  assert.equal(sm.hadronKind(['u', 'u', 'd']), 'baryon');
  assert.equal(sm.hadronKind(['~u', '~u', '~d']), 'antibaryon');
  assert.equal(sm.hadronKind(['c', '~c']), 'meson');
  assert.equal(sm.hadronKind(['u', 'd']), null);
  assert.equal(sm.hadronKind(['u', 'u', '~d']), null);
  assert.equal(sm.strangeness(['u', 'u', 's']), -1);
  assert.equal(sm.strangeness(['u', '~s']), 1);
  assert.equal(sm.charm(['c', '~u']), 1);
  assert.equal(sm.bottomness(['u', '~b']), 1);
  assert.ok(sm.sameContent(['d', 'u', 'u'], ['u', 'u', 'd']));
  assert.ok(!sm.sameContent(['u', 'u', 's'], ['u', 'u', 'd']));
  // every target hadron is a real hadron with a whole charge that matches its symbol
  for (const h of sm.HADRONS) {
    assert.ok(sm.hadronKind(h.quarks), h.id);
    near(sm.charge(h.quarks), Math.round(sm.charge(h.quarks)), 1e-9);
    const sign = /⁺⁺/.test(h.sym) ? 2 : /⁺/.test(h.sym) ? 1 : /⁻/.test(h.sym) ? -1 : h.id === 'pbar' ? -1 : h.id === 'p' ? 1 : 0;
    near(sm.charge(h.quarks), sign, 1e-9);
  }
  rel(sm.bindingShare(sm.HADRONS[0]), 929, 0.01);
});

import * as pa from '../src/labs/11-4a-2/physics.ts';
test('11.4A-2 pair production and annihilation: energy and momentum add up', () => {
  near(pa.threshold(), 1.022);
  near(pa.threshold(pa.MP), 1876.544);
  near(pa.pairKinetic(0.8), 0);
  near(pa.pairKinetic(5), 5 - 1.022);
  for (const Ek of [0.01, 0.5, 2, 9]) near(pa.ekOf(pa.pcOf(Ek)), Ek, 1e-9);
  // 1 GeV/c in 1 T curls on a 3,34 m circle
  rel(pa.radius(1000, 1), 3.3356, 1e-4);
  near(pa.pcFromRadius(pa.radius(2.43, 0.2), 0.2), 2.43, 1e-12);
  const [a, b] = pa.annihilation(0);
  near(a, pa.ME); near(b, pa.ME);
  rel(pa.wavelength(pa.ME), 2.4263, 1e-3);
  const [e1, e2] = pa.annihilation(1.5);
  near(e1 + e2, 1.5 + 2 * pa.ME, 1e-12);
  near(e1 - e2, pa.pcOf(1.5), 1e-12);
  assert.ok(pa.beta(1) < 1 && pa.beta(1) > 0.9);
  assert.ok(pa.within(8.2, 8.0, 0.5) && !pa.within(8.3, 8.0, 0.5));
});

import * as hr from '../src/labs/11-4b-1/physics.ts';
test('11.4B-1 HR diagram: radii from L and T, groups, spectral classes', () => {
  near(hr.radius(1, hr.T_SUN), 1);
  near(hr.luminosity(2, hr.T_SUN * 2), 64);
  for (const s of hr.STARS) {
    near(hr.luminosity(hr.radius(s.L, s.T), s.T), s.L, 1e-9 * s.L);
    assert.equal(hr.classify(s.T, s.L), s.group, s.id);
    assert.equal(hr.spectralClass(s.T), s.sp[0] === 'D' ? hr.spectralClass(s.T) : s.sp[0], s.id);
  }
  const R = (id: string) => { const s = hr.STARS.find((x) => x.id === id)!; return hr.radius(s.L, s.T); };
  rel(R('sirius'), 1.71, 0.03);
  rel(R('betelgeuse'), 800, 0.1);
  rel(R('rigel'), 79, 0.05);
  assert.ok(R('siriusb') < 0.015 && R('siriusb') > 0.01);
  near(hr.absMag(1), 4.74);
  near(hr.absMag(100), -0.26, 1e-12);
});

import * as dd from '../src/labs/11-4b-2/physics.ts';
test('11.4B-2 distances: parallax, period–luminosity relation, distance modulus', () => {
  near(dd.fromParallax(0.768), 1.302, 1e-3);
  near(dd.plMag(10), -4.05);
  near(dd.modulus(10), 0);
  near(dd.modulus(1000), 10);
  near(dd.fromModulus(15, -5), 1e5, 1e-6);
  near(dd.fluxRatio(1, 6), 100, 1e-9);
  for (const c of dd.CEPHEIDS) {
    near(dd.fromModulus(dd.meanMag(c), dd.plMag(c.P)), c.d, 1e-6 * c.d);
    if (c.plx) rel(dd.fromParallax(c.plx / 1000), c.d, 0.01);
    // the light curve swings between ⟨m⟩ ± A with the brightest point at t0
    near(dd.magAt(c, c.t0), dd.meanMag(c) - c.A, 1e-9);
    near(dd.magAt(c, c.t0 + 0.7 * c.P), dd.meanMag(c) + c.A, 1e-9);
    near(dd.magAt(c, c.t0 + 3 * c.P), dd.magAt(c, c.t0), 1e-9);
    const ax = dd.timeAxis(c.P);
    assert.ok(ax.span >= 2.6 * c.P && ax.span / ax.minor <= 80, c.id);
    assert.ok(c.t0 < ax.span - 1.2 * c.P, `${c.id}: two maxima in the record`);
  }
  // Delta Cephei: M ≈ −3,4, so ⟨m⟩ ≈ 3,8 at 273 pc
  rel(dd.plMag(5.366), -3.39, 0.01);
  rel(dd.meanMag(dd.CEPHEIDS[0]), 3.79, 0.01);
});

import * as pl from '../src/labs/11-4b-3/physics.ts';
test('11.4B-3 planets: Kepler III gives the mass of the Sun, densities, positions', () => {
  for (const p of pl.PLANETS) {
    rel(pl.sunMass(p.a, p.T), pl.M_SUN, 0.01);
    rel(pl.keplerRatio(p.a, p.T), 1, 0.01);
    rel(pl.periodOf(p.a), p.T, 0.01);
    const r = Math.hypot(...pl.positionAt(p, 1234));
    assert.ok(r >= p.a * (1 - p.e) - 1e-9 && r <= p.a * (1 + p.e) + 1e-9, p.id);
    const [x0, y0] = pl.positionAt(p, 0), [x1, y1] = pl.positionAt(p, p.T);
    near(x0, x1, 1e-9); near(y0, y1, 1e-9);
  }
  const E = pl.PLANETS[2], J = pl.PLANETS[4], Sa = pl.PLANETS[5];
  rel(pl.density(E.M, E.R), 5514, 0.01);
  rel(pl.density(Sa.M, Sa.R), 687, 0.01);
  rel(pl.gravity(E.M, E.R), 9.82, 0.01);
  rel(pl.escape(E.M, E.R), 11.19, 0.01);
  assert.ok(pl.rocky(E) && !pl.rocky(J));
  assert.equal(pl.PLANETS.filter(pl.rocky).length, 4);
});

import * as hb from '../src/labs/11-4b-4/physics.ts';
test('11.4B-4 Hubble’s law: redshifts, H₀ ≈ 70 km/s/Mpc, Hubble time ≈ 14 Gyr', () => {
  const lam = hb.observed(hb.LAMBDA_K, 6925);
  near(hb.velocity(hb.redshift(lam, hb.LAMBDA_K)), 6925, 1e-6);
  rel(lam - hb.LAMBDA_K, 9.086, 1e-3);
  near(hb.hubbleFit([[10, 700], [20, 1400]]), 70, 1e-12);
  assert.ok(Number.isNaN(hb.hubbleFit([])));
  const H = hb.hubbleFit(hb.GALAXIES.map((g) => [g.d, g.v]));
  assert.ok(H > 68 && H < 74, `H = ${H}`);
  for (const g of hb.GALAXIES) rel(g.v / g.d, H, 0.07);
  rel(hb.hubbleTime(70), 13.97, 0.005);
  near(hb.hubbleDistance(7000, 70), 100);
});

import * as ex from '../src/labs/11-4b-5/physics.ts';
test('11.4B-5 exoplanet transits: depth, planet size, orbit and habitable zone', () => {
  near(ex.overlap(0, 10, 2), Math.PI * 4, 1e-12);
  near(ex.overlap(12, 10, 2), 0);
  const half = ex.overlap(10, 10, 2); assert.ok(half > 0 && half < Math.PI * 4);
  for (const x of ex.EXOS) {
    const d = ex.depth(x.Rp * ex.R_EARTH, x.Rs * ex.R_SUN);
    near(ex.planetRadius(d, x.Rs), x.Rp, 1e-9);
    near(1 - ex.flux(x, x.t0), d, 1e-12);
    near(1 - ex.flux(x, x.t0 + 2 * x.P), d, 1e-9);
    near(ex.flux(x, x.t0 + ex.duration(x)), 1, 1e-12);
    assert.ok(ex.duration(x) < 0.05 * x.P, x.id);
  }
  // TRAPPIST-1 e: a ≈ 0,029 AU, gets about 0,65 of the Earth's light
  const t = ex.EXOS.find((x) => x.id === 'trap1e')!;
  rel(ex.semiMajor(t.P, t.Ms), 0.0293, 0.01);
  const S = ex.insolation(ex.starLum(t.Rs, t.Ts), ex.semiMajor(t.P, t.Ms));
  rel(S, 0.65, 0.05); assert.ok(ex.habitable(S));
  near(ex.semiMajor(365.256, 1), 1, 1e-12);
  const w = ex.EXOS[0]; assert.ok(!ex.habitable(ex.insolation(ex.starLum(w.Rs, w.Ts), ex.semiMajor(w.P, w.Ms))));
  rel(ex.depth(13.94 * ex.R_EARTH, 0.939 * ex.R_SUN), 0.0185, 0.02);
  assert.equal(ex.kind(0.92), 'earth'); assert.equal(ex.kind(1.73), 'super'); assert.equal(ex.kind(2.61), 'neptune'); assert.equal(ex.kind(13.9), 'jupiter');
  assert.equal(ex.EXOS.filter((x) => ex.habitable(ex.insolation(ex.starLum(x.Rs, x.Ts), ex.semiMajor(x.P, x.Ms)))).length, 5);
});
