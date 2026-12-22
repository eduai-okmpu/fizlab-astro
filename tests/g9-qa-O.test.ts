/** Quality pass, worker O: grade 9 atom, nucleus and modern-physics labs (9.4A–9.4C). */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as el from '../src/labs/9-4b-7/physics.ts';
import * as en from '../src/labs/9-4c-1/physics.ts';
import * as wv from '../src/labs/9-4c-2/physics.ts';

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);

test('9.4B-7 cloud chamber: track radius, mass from the track and identification', () => {
  // a proton at 2·10⁶ m/s in 1 T: r = mv/(eB) ≈ 2.09 cm
  near(el.trackRadius(1836.15, 2e6, 1), 0.02088, 1e-4);
  // the inverse: d = 2r gives back the mass
  const d = 2000 * el.trackRadius(273.13, 1e7, 0.2);
  near(el.massFromTrack(d, 0.2, 1e7), 273.13, 1e-6);
  assert.equal(el.nearestKind(1900), 'p');
  assert.equal(el.nearestKind(260), 'pi');
  assert.equal(el.nearestKind(210), 'mu');
  assert.equal(el.nearestKind(1.05), 'e');
  // every charged particle has events that fit the chamber
  for (let t = 0; t < el.TRACKERS.length; t++) {
    const r = (() => { let s = t + 1; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
    for (let k = 0; k < 20; k++) {
      const ev = el.makeEvent(r, t);
      assert.ok(ev && ev.d >= 24 && ev.d <= 50, `${el.TRACKERS[t].id} fits`);
      assert.ok(ev.v <= 3e7, 'speeds stay well below c');
      near(ev.d, 2000 * el.trackRadius(el.TRACKERS[t].mRel, ev.v, ev.B), 1e-9);
    }
  }
  // the hadrons’ quark content gives their charge
  assert.ok(el.TRACKERS.filter((x) => x.cat !== 'lepton').every((x) => x.quarks));
});

test('9.4C-2 Eratosthenes with noon shadows: angles, shadows and the circumference', () => {
  // equinox at latitude 45°: the Sun is 45° from the vertical, the shadow of a 1 m stick is 1 m
  near(wv.noonZenith(45, 0), 45, 1e-12);
  near(wv.shadow(100, 45), 100, 1e-9);
  near(wv.rayAngle(100, 100), 45, 1e-9);
  // Syene on 21 June: almost no shadow (Eratosthenes' well)
  assert.ok(wv.shadow(wv.STICK, wv.noonZenith(wv.PAIRS[0].towns[0].lat, 23.44)) < 2);
  for (const p of wv.PAIRS) {
    assert.ok(p.towns[1].lat > p.towns[0].lat, 'south town first');
    for (const d of wv.DATES) {
      const L = p.towns.map((t) => wv.shadow(wv.STICK, wv.noonZenith(t.lat, d.decl)));
      assert.ok(L[1] <= 160, 'every shadow fits the 160 cm tape');
      // exact readings give the Earth's circumference within 1 % (s is rounded to 10 km)
      const dphi = wv.rayAngle(L[1], wv.STICK) - wv.rayAngle(L[0], wv.STICK);
      near(wv.eratosthenes(dphi, p.s), wv.EARTH_C, 0.01 * wv.EARTH_C);
    }
  }
});

test('9.4C-1 lamps: illuminance, flux, efficacy and yearly CO₂', () => {
  // 806 lm spread over a sphere of 1 m: about 64 lx; the flux comes back from the lux reading
  near(en.illuminance(806, 1), 64.14, 0.01);
  near(en.fluxFromLux(en.illuminance(710, 0.6), 0.6), 710, 1e-9);
  near(en.efficacy(806, 9), 89.6, 0.1);
  near(en.yearKWh(60), 87.6, 1e-9);
  near(en.yearKWh(60) * en.COAL_KG, 71.83, 0.01);
  const eta = en.LAMPS.map((l) => en.efficacy(l.flux, l.P));
  for (let i = 1; i < eta.length; i++) assert.ok(eta[i] > eta[i - 1], 'newer lamps give more light per watt');
  for (const l of en.LAMPS) assert.ok(en.RANGES.some((r) => l.P <= r.max), 'every lamp can be read on some range');
  assert.ok(en.SOURCES.every((s) => s.cf > 0 && s.cf < 1));
});
