import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as ss from '../src/labs/7-10-1/physics.ts';
import * as sea from '../src/labs/7-10-2/physics.ts';
import * as moon from '../src/labs/7-10-3/physics.ts';
import * as geo from '../src/labs/7-10-4/physics.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} ≠ ${b}`);

test('7.10-1 Kepler: periods of the planets', () => {
  near(ss.period(1), 1);
  near(ss.period(5.203), 11.868, 0.01); // Jupiter ≈ 11.86 yr
  near(ss.period(9.537), 29.45, 0.02); // Saturn ≈ 29.46 yr
  for (const p of ss.PLANETS) near(ss.keplerRatio(ss.period(p.a), p.a), 1, 1e-12);
  near(ss.orbitalSpeed(1), 29.8, 0.1); // the Earth moves at about 30 km/s
  assert.ok(ss.orbitalSpeed(0.387) > ss.orbitalSpeed(1));
});

test('7.10-2 seasons: Sun height and day length', () => {
  near(sea.declination(80), 0, 1e-9);
  near(sea.declination(171.25), 23.44, 0.01);
  near(sea.noonAltitude(51.2, 0), 38.8, 1e-9);
  near(sea.noonAltitude(51.2, 23.44), 62.24, 1e-9);
  near(sea.noonAltitude(0, 0), 90);
  near(sea.dayLength(51.2, 0), 12, 1e-9);
  assert.ok(sea.dayLength(51.2, 23.44) > 16 && sea.dayLength(51.2, 23.44) < 16.6);
  assert.equal(sea.dayLength(69, 23.44), 24);
  assert.equal(sea.dayLength(69, -23.44), 0);
  near(sea.dayLength(51.2, 23.44) + sea.dayLength(51.2, -23.44), 24, 1e-9);
  assert.deepEqual(sea.calendar(80), [2, 21]);
  assert.deepEqual(sea.calendar(365), [11, 31]);
});

test('7.10-3 phases of the Moon', () => {
  assert.equal(moon.phaseOf(0), 'new');
  assert.equal(moon.phaseOf(moon.SYNODIC / 4), 'firstQuarter');
  assert.equal(moon.phaseOf(moon.SYNODIC / 2), 'full');
  assert.equal(moon.phaseOf((3 * moon.SYNODIC) / 4), 'lastQuarter');
  assert.equal(moon.phaseOf(3), 'waxingCrescent');
  near(moon.litFraction(0), 0, 1e-12);
  near(moon.litFraction(moon.SYNODIC / 4), 0.5, 1e-12);
  near(moon.litFraction(moon.SYNODIC / 2), 1, 1e-12);
  assert.ok(moon.waxing(5) && !moon.waxing(20));
});

test('7.10-4 backward motion of the outer planets', () => {
  // at opposition the planet is straight away from the Sun
  near(geo.longitude(1.524, geo.OPPOSITION), 0, 1e-9);
  const mars = geo.retrogradeDays(1.524), jup = geo.retrogradeDays(5.203), sat = geo.retrogradeDays(9.537);
  assert.ok(mars > 60 && mars < 85, `Mars ${mars}`);
  assert.ok(jup > 110 && jup < 130, `Jupiter ${jup}`);
  assert.ok(sat > 130 && sat < 145, `Saturn ${sat}`);
  assert.ok(mars < jup && jup < sat);
});
