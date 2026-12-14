// Grade 9, module 9.1B: basics of astronomy.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STARS, siderealTime, hourAngle, altitude, azimuth, toEquatorial, kind, side, culmination, eclipticPoint, dayOfYear } from '../src/labs/9-1b-1/physics.ts';
import { toHorizon, poleAltitude, hm as raHm, within as within2 } from '../src/labs/9-1b-2/physics.ts';
import { PLANETS, period, ratio, perihelion, aphelion, fromRadii, position, radius, speed, sweptArea, ellipseArea, eccentricAnomaly } from '../src/labs/9-1b-3/physics.ts';
import { parsecs, parallaxOf, lightYears, pcToAU, groundAngle, groundDistance, eyepiece, within as within4, STARS as NEAR } from '../src/labs/9-1b-4/physics.ts';
import { CITIES, ZONE_KZ, localTime, zoneTime, utFromZone, geoZone, noonZoneTime, lonFromNoon, offsetMin, sunHourAngleMin, hm, wrap24 } from '../src/labs/9-1b-5/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('9.1B-1 star map: altitude, azimuth, culmination, rising and setting', () => {
  near(altitude(51, 90, 3), 51);
  near(altitude(43, 0, 0), 47);
  near(culmination(51.2, 38.8), 77.6);
  near(azimuth(45, 0, 6), 270, 1e-6);
  near(azimuth(45, 0, -6), 90, 1e-6);
  assert.equal(kind(51, 60), 'never-sets');
  assert.equal(kind(51, -50), 'never-rises');
  assert.equal(kind(51, 10), 'rises-sets');
  assert.equal(side(10), 'N'); assert.equal(side(185), 'S');
  const [H, d] = toEquatorial(51, altitude(51, 20, 2), azimuth(51, 20, 2));
  near(H, 2, 1e-6); near(d, 20, 1e-6);
  near(hourAngle(5, 23), 6);
  assert.equal(dayOfYear(2, 1), 60);
  assert.ok(siderealTime(80, 0) >= 0 && siderealTime(80, 0) < 24);
  assert.ok(STARS.length > 10);
});

test('9.1B-2 celestial sphere: pole altitude, ecliptic points, coordinates', () => {
  near(poleAltitude(43.2), 43.2);
  const [a, d] = eclipticPoint(90); near(a, 6, 1e-9); near(d, 23.44, 1e-9);
  const [a2, d2] = eclipticPoint(0); near(a2, 0, 1e-9); near(d2, 0, 1e-9);
  const v = toHorizon(51, 0, 90); near(v[2], Math.sin((51 * Math.PI) / 180), 1e-12);
  assert.deepEqual(raHm(6.752), [6, 45]);
  assert.ok(within2(1.24, 1.2, 0.1)); assert.ok(!within2(1.3, 1.2, 0.1));
});

test('9.1B-3 Kepler: T² = a³, perihelion and aphelion, equal areas', () => {
  for (const p of PLANETS) near(ratio(p.T, p.a), 1, 0.01);
  near(period(4), 8);
  near(perihelion(1, 0.5), 0.5); near(aphelion(1, 0.5), 1.5);
  const { a, e } = fromRadii(0.983, 1.017); near(a, 1); near(e, 0.017);
  const E = eccentricAnomaly(1, 0.6); near(E - 0.6 * Math.sin(E), 1, 1e-10);
  const [x, y] = position(2, 0.3, 0); near(x, 1.4); near(y, 0);
  near(radius(2, 0.3, Math.PI), 2.6, 1e-9);
  near(speed(1, 1), 29.78);
  const s1 = sweptArea(1.5, 0.5, 0, 0.5), s2 = sweptArea(1.5, 0.5, 3, 3.5);
  near(s1, s2, 1e-4);
  near(sweptArea(1, 0.2, 0, 2 * Math.PI), ellipseArea(1, 0.2), 1e-4);
});

test('9.1B-4 parallax: d = 1/p, ground baseline, parsec units', () => {
  near(parsecs(0.768), 1.302, 1e-3);
  near(parallaxOf(parsecs(0.379)), 0.379);
  near(lightYears(1), 3.2616, 1e-3);
  near(pcToAU(1), 206265, 1);
  near(groundAngle(30, 15), 45, 1e-9);
  near(groundDistance(30, 45), 15, 1e-9);
  for (const b of [5, 20, 50]) near(groundDistance(b, groundAngle(b, 185)), 185, 1e-9);
  near(lightYears(parsecs(0.768)), 4.25, 0.01);
  const ep = eyepiece(0.13, true); assert.equal(ep.span, 0.2); assert.equal(ep.div, 0.005);
  assert.equal(eyepiece(0.768, true).span, 1);
  assert.equal(eyepiece(21.3, false).span, 40);
  for (const s of NEAR) assert.ok(eyepiece(s.p, true).span >= s.p);
  assert.ok(within4(0.135, 0.13, 0.01)); assert.ok(!within4(0.14, 0.13, 0.01));
});

test('9.1B-5 time: local = UT + λ/15, zone = UT + n, noon in Kazakhstan', () => {
  assert.equal(ZONE_KZ, 5);
  near(localTime(7, 71.45), 7 + 71.45 / 15);
  near(zoneTime(7, 5), 12);
  near(zoneTime(22, 5), 3);
  near(utFromZone(3, 5), 22);
  assert.equal(geoZone(76.95), 5); assert.equal(geoZone(51.17), 3); assert.equal(geoZone(82.61), 6);
  near(noonZoneTime(75), 12);
  near(noonZoneTime(76.95), 12 - 1.95 / 15);
  for (const c of CITIES) near(lonFromNoon(noonZoneTime(c.lon)), c.lon, 1e-9);
  near(offsetMin(60), -60);
  near(sunHourAngleMin(utFromZone(noonZoneTime(51.17), 5), 51.17), 0, 1e-9);
  near(sunHourAngleMin(0, 0), 720, 1e-9);
  near(sunHourAngleMin(1, 0), -660, 1e-9);
  assert.equal(hm(11.8667), '11:52');
  assert.equal(hm(23.999), '00:00');
  near(wrap24(-1), 23);
  // Aktau's noon is about two hours later than Oskemen's
  near((noonZoneTime(51.17) - noonZoneTime(82.61)) * 60, (82.61 - 51.17) * 4, 1e-9);
});
