// Grade 11 quality pass, worker E: V-decays in a bubble chamber (11.4A-1), the HR diagram from readings (11.4B-1), AM modulation (11.1C-2).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as v from '../src/labs/11-4a-1/physics.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
const rel = (a: number, b: number, r: number) => assert.ok(Math.abs(a - b) <= r * Math.abs(b), `${a} ≉ ${b} (±${r * 100}%)`);

test('11.4A-1 V-decays: p = qBr, the sagitta method, two-body decay kinematics', () => {
  // 1 GeV/c in 1 T: r = 3,336 m
  rel(v.rFromP(1000, 1), 333.56, 1e-4);
  near(v.pFromR(v.rFromP(437, 1.5), 1.5), 437, 1e-9);
  // the sagitta method inverts the sagitta exactly
  for (const [r, L] of [[100, 40], [25, 20], [250, 60]]) near(v.rFromSagitta(L, v.sagitta(r, L)), r, 1e-9);
  rel(v.sagitta(100, 40), 2.0204, 1e-4);
  // rest-frame momenta: Λ⁰ → pπ⁻ 101 MeV/c, K⁰ → π⁺π⁻ 206 MeV/c
  rel(v.pStar(v.M.L0, v.M.p, v.M.pi), 101.0, 0.005);
  rel(v.pStar(v.M.K0, v.M.pi, v.M.pi), 206.0, 0.005);
  // a particle at rest: back-to-back daughters give the parent mass
  const ps = v.pStar(v.M.L0, v.M.p, v.M.pi);
  near(v.invMass(v.M.p, ps, v.M.pi, ps, Math.PI), v.M.L0, 1e-6);
  // in flight the invariant mass of the daughters is the parent mass, for any decay angle
  for (const d of ['K', 'L', 'Lbar'] as const) for (const P of [300, 900, 1500]) for (const ts of [0.3, 1.5, 2.6]) {
    const k = v.decayInFlight(d, P, ts), D = v.DECAYS[d];
    near(v.invMass(D.mPos, k.pos.p, D.mNeg, k.neg.p, k.open), D.m0, 1e-6);
    // momentum along and across the flight line is conserved
    near(k.pos.p * Math.cos(k.pos.a) + k.neg.p * Math.cos(k.neg.a), P, 1e-6);
    near(k.pos.p * Math.sin(k.pos.a) + k.neg.p * Math.sin(k.neg.a), 0, 1e-6);
  }
  // the decays conserve charge and baryon number, and change strangeness by one
  for (const d of Object.values(v.DECAYS)) {
    const [a, b, c] = d.quarks.map((q) => [...q]);
    near(v.charge(a), v.charge(b) + v.charge(c), 1e-12);
    near(v.baryonNumber(a), v.baryonNumber(b) + v.baryonNumber(c), 1e-12);
    assert.equal(Math.abs(v.strangeness(a) - v.strangeness(b) - v.strangeness(c)), 1);
  }
});

test('11.4A-1 events on the film: readable sagittas, tracks on the film, the mass comes back from readings', () => {
  assert.equal(v.EVENTS.length, 6);
  assert.ok(v.EVENTS.some((e) => e.d === 'K') && v.EVENTS.some((e) => e.d === 'L') && v.EVENTS.some((e) => e.d === 'Lbar'));
  for (let i = 0; i < v.EVENTS.length; i++) {
    const g = v.eventGeom(i), D = v.DECAYS[g.e.d];
    for (const t of [g.pos, g.neg]) {
      assert.ok(t.s > 1.4 && t.s < 3, `event ${i + 1}: sagitta ${t.s}`);
      assert.ok(t.L % 5 === 0 && t.L < 1.6 * t.r + 1e-9);
      // the chord and its middle lie on the film
      for (const [x, y] of [t.end, t.mid]) assert.ok(x > 2 && x < v.FILM.w - 2 && y > 2 && y < v.FILM.h - 2, `event ${i + 1}: (${x}, ${y})`);
      // the end of the chord is at distance L from the V
      near(Math.hypot(t.end[0] - g.vx, t.end[1] - g.vy), t.L, 1e-9);
    }
    assert.ok(g.pos.sg === 1 && g.neg.sg === -1);
    assert.ok(g.open > 15 && g.open < 150);
    // readings rounded as a student reads them (0,1 cm and 1°) give the mass within 2 %
    const r1 = Math.round(g.pos.s * 10) / 10, r2 = Math.round(g.neg.s * 10) / 10, th = Math.round(g.open);
    const m = v.invMass(D.mPos, v.pFromR(v.rFromSagitta(g.pos.L, r1)), D.mNeg, v.pFromR(v.rFromSagitta(g.neg.L, r2)), (th * Math.PI) / 180);
    rel(m, D.m0, 0.02);
  }
  // a positive particle in B into the photo bends to the left of its motion (y down on the film)
  const [x, y] = v.onArc(0, 0, 0, 10, 1, Math.PI / 2);
  near(x, 10, 1e-9); near(y, -10, 1e-9);
});

import * as hr from '../src/labs/11-4b-1/physics.ts';
test('11.4B-1 HR diagram from readings: Wien peak, magnitudes and parallax give back T, L and R', () => {
  near(hr.peakNm(5772), 502.04, 0.01);
  near(hr.wienT(hr.peakNm(9940)), 9940, 1e-9);
  near(hr.planckRel(hr.peakNm(4000), 4000), 1, 1e-4);
  assert.ok(hr.planckRel(0.9 * hr.peakNm(4000), 4000) < 1 && hr.planckRel(1.1 * hr.peakNm(4000), 4000) < 1);
  near(hr.distPc(100), 10);
  near(hr.absFromApp(0, 10), 0);
  // the Sun seen from 10 pc has m = M = 4,74
  near(hr.appMag(1, 100), hr.M_SUN, 1e-12);
  for (const s of hr.STARS) {
    if (s.id === 'sun') { assert.equal(s.plx, 0); continue; }
    assert.ok(s.plx > 0, s.id);
    near(hr.lumFrom(hr.appMag(s.L, s.plx), s.plx), s.L, 1e-9 * s.L);
    const m = hr.appMag(s.L, s.plx);
    assert.ok(m > -2 && m < 12, `${s.id}: m = ${m} off the bolometer scale`);
    // the spectrometer's maximum is at the Wien peak in spite of the absorption lines
    const pk = hr.readPeak(s.T);
    rel(pk, hr.peakNm(s.T), 0.005);
    assert.ok(hr.spectrum(pk, s.T) <= 1 + 1e-9 && hr.spectrum(pk, s.T) > 0.9);
    // readings as a student takes them (λ to 0,5 nm, m to 0,1) give R within 4 %
    const lam = Math.round(pk * 2) / 2, mr = Math.round(m * 10) / 10;
    rel(hr.radius(hr.lumFrom(mr, s.plx), hr.wienT(lam)), hr.radius(s.L, s.T), 0.04);
  }
  // hydrogen lines are deepest in A stars, calcium lines in cool stars
  const depth = (nm: number, T: number) => hr.LINES.find((l) => l.nm === nm)!.depth(T);
  assert.ok(depth(486.1, 9600) > depth(486.1, 4000) && depth(486.1, 9600) > depth(486.1, 25000));
  assert.ok(depth(393.4, 4800) > depth(393.4, 9600));
});

import * as am from '../src/labs/11-1c-2/physics.ts';
test('11.1C-2 cursors: the magnifiers look where the envelope has its top and its bottom', () => {
  for (const fm of [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]) {
    const u = 1 / (4 * fm * 1000 * am.SPAN);
    assert.ok(u > 0 && 3 * u < 1, `fm = ${fm}`);
    // the envelope is at its top at u and its bottom at 3u
    near(am.envelope(2, 1, fm * 1000, u * am.SPAN), 3, 1e-9);
    near(am.envelope(2, 1, fm * 1000, 3 * u * am.SPAN), 1, 1e-9);
    // and a carrier crest lies within 0,05 V of the envelope's top there (readable with 0,05 V cursor steps)
    let best = 0;
    for (let t = u * am.SPAN - 1e-5; t <= u * am.SPAN + 1e-5; t += 1e-8) best = Math.max(best, am.am(2, 1, fm * 1000, t));
    assert.ok(3 - best < 0.05, `fm = ${fm}: crest ${best}`);
  }
  const [hi, lo] = am.extremes(2.5, 1.5);
  near(am.depthFrom(hi, lo), am.depth(2.5, 1.5), 1e-12);
});
