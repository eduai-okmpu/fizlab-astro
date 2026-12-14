// Grade 11, modules 11.2A (wave optics) and 11.2B (geometric optics).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as A1 from '../src/labs/11-2a-1/physics.ts';
import * as A2 from '../src/labs/11-2a-2/physics.ts';
import * as A3 from '../src/labs/11-2a-3/physics.ts';
import * as A4 from '../src/labs/11-2a-4/physics.ts';
import * as A5 from '../src/labs/11-2a-5/physics.ts';
import * as B1 from '../src/labs/11-2b-1/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('11.2A-1 two slits, one slit, polaroids', () => {
  near(A1.twoSlits(0, 0.25, 650), 1);
  near(A1.spacing(650, 0.25), 2.6, 1e-9);
  near(A1.twoSlits(A1.spacing(650, 0.25) / 2, 0.25, 650), 0, 1e-9); // dark fringe halfway
  assert.ok(A1.twoSlits(A1.spacing(650, 0.25), 0.25, 650) > 0.9); // next bright fringe
  near(A1.oneSlit(650e-6 * 1000 / 0.1, 0.1, 650), 0, 1e-9); // first minimum at λL/a
  near(A1.centralWidth(650, 0.1), 13, 1e-9);
  near(A1.malus(0), 1); near(A1.malus(60), 0.25, 1e-12); near(A1.malus(90), 0, 1e-12);
  assert.equal(A1.seen('two', 532, 0), 'eq');
  assert.equal(A1.seen('one', 0, 0), 'colour');
  assert.equal(A1.seen('pol', 0, 90), 'dark');
  assert.equal(A1.seen('pol', 0, 45), 'dim');
  assert.equal(A1.seen('pol', 0, 10), 'bright');
});

test('11.2A-2 diffraction grating d sin φ = kλ', () => {
  near(A2.period(300), 1000 / 300);
  near(A2.sinPhi(1, 650, 300)!, 0.195, 1e-12);
  assert.equal(A2.sinPhi(3, 650, 600), null); // 3·0.65·0.6 > 1
  const x = A2.spotX(1, 650, 300, 400)!;
  near(x, 400 * Math.tan(Math.asin(0.195)), 1e-9);
  near(A2.lambdaFrom(x, 400, 1, 300), 650, 1e-9);
  near(A2.lambdaFrom(A2.spotX(2, 532, 100, 300)!, 300, 2, 100), 532, 1e-9);
  near(A2.brightness(0), 1); near(A2.brightness(3), 0, 1e-12); // a = d/3: third order missing
  assert.ok(A2.brightness(1) > A2.brightness(2));
  const r = A2.randomNm(0.5); assert.ok(r >= 450 && r <= 680);
});

test('11.2A-3 Young: Δx = λL/d', () => {
  near(A3.spacing(650, 0.25, 1), 2.6, 1e-9);
  near(A3.lambdaFrom(2.6, 0.25, 1), 650, 1e-9);
  near(A3.intensity(0, 0.25, 650, 1), 1);
  near(A3.intensity(1.3, 0.25, 650, 1), 0, 1e-12); // half a spacing: dark
  near(A3.pathDiff(2.6, 0.25, 1), 650, 1e-9); // one wavelength at the first bright fringe
  near(A3.envelope(650e-6 * 1000 / A3.SLIT_A, 650, 1), 0, 1e-12);
  assert.ok(A3.intensity(2.6, 0.25, 650, 1) > 0.95);
});

test('11.2A-4 Newton’s rings and a soap film', () => {
  near(A4.gap(1, 1), 500, 1e-9); // r = 1 mm under R = 1 m: 0,5 µm
  near(A4.newton(0, 589, 2), 0); // dark centre
  near(A4.darkRadius(1, 589, 2), Math.sqrt(589e-6 * 2000), 1e-12);
  near(A4.newton(A4.darkRadius(3, 589, 2), 589, 2), 0, 1e-12);
  near(A4.newton(A4.brightRadius(3, 589, 2), 589, 2), 1, 1e-12);
  near(A4.radiusFrom(A4.darkRadius(5, 546, 3.2), 5, 546), 3.2, 1e-9);
  near(A4.film(589 / (4 * A4.N_SOAP), 589), 1, 1e-12); // quarter-wave film: bright
  assert.ok(A4.film(5, 550) < 0.01); // very thin film is black
  const g = A4.strengthened(500); assert.ok(g.some((l) => Math.abs(l - 4 * 1.33 * 500 / 5) < 1e-9));
  assert.ok(A4.filmThickness(0, 0.5) < 20 && A4.filmThickness(1, 0) > 1000);
});

test('11.2A-5 Malus’s law', () => {
  near(A5.malus(0), 1); near(A5.malus(45), 0.5, 1e-12); near(A5.malus(90), 0, 1e-12); near(A5.malus(180), 1, 1e-12);
  near(A5.throughOne(100), 50);
  near(A5.middle(45), 0.25, 1e-12); near(A5.middle(0), 0); near(A5.middle(90), 0, 1e-12);
  near(A5.current(84, A5.malus(60)), 21, 1e-9);
});

test('11.2B-1 refractive index by the circle method', () => {
  near(B1.refractAngle(0, 1.5), 0);
  near(B1.refractAngle(30, 1.5), Math.asin(1 / 3) / B1.RAD, 1e-12);
  const s = B1.segments(50, 1.52, 40);
  near(s.AE, 40 * Math.sin(50 * B1.RAD), 1e-12);
  near(B1.indexFrom(s.AE, s.CD), 1.52, 1e-12);
  near(B1.shift(0, 1.5, 50), 0);
  assert.ok(B1.shift(60, 1.5, 50) > B1.shift(30, 1.5, 50));
  const n = B1.randomN(0.5); assert.ok(n >= 1.45 && n <= 1.75);
});
