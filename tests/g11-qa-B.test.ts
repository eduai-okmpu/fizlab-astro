// Grade 11 quality pass B: the measurement added to 11.2A-1 (wavelength from a fringe length and from the central band).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as A1 from '../src/labs/11-2a-1/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('11.2A-1 wavelength from five fringe spacings', () => {
  const l = 5 * A1.spacing(650, 0.25); // 13 mm for red light, d = 0.25 mm, L = 1 m
  near(l, 13);
  near(A1.lambdaFromFringes(l, 5, 0.25), 650);
  near(A1.lambdaFromFringes(10, 5, 0.25), 500);
});

test('11.2A-1 wavelength from the width of the central diffraction band', () => {
  const l = A1.centralWidth(532, 0.1); // 2λL/a = 10.64 mm
  near(l, 10.64);
  near(A1.lambdaFromCentral(l, 0.1), 532);
  near(A1.lambdaFromCentral(13, 0.1), 650);
});
