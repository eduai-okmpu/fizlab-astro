// Grade 11, module 11.1A: mechanical oscillations and waves.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { soundSpeed, wavelength, endCorrection, resonances, loudness, level, speedFrom } from '../src/labs/11-1a-2/physics.ts';
import { K as K3, beta, omega0, omegaD, critical, displacement, periodD, nthMax, decrement, betaFrom } from '../src/labs/11-1a-3/physics.ts';
import { waveSpeed, harmonic, lambdaN, gain, profile, nearest, A_DRIVE, DELTA } from '../src/labs/11-1a-4/physics.ts';
import { osc, resultant, resultantPhase, beatFreq, beatPeriod, envelope, rad } from '../src/labs/11-1a-5/physics.ts';
import { heard, doppler, wavelengthAt, speedFrom as dopplerSpeed, kmh } from '../src/labs/11-1a-6/physics.ts';
import { period, omega, position, velocity, vmax, energy, stretch, kFromPeriod } from '../src/labs/11-1a-1/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('11.1A-1 mass on a spring: T = 2π√(m/k), v_max = Aω, E = kA²/2', () => {
  near(period(0.2, 20), 2 * Math.PI * 0.1);
  near(omega(0.1, 40), 20);
  near(position(4, 0.2, 20, 0), 4);
  near(position(4, 0.2, 20, period(0.2, 20) / 2), -4);
  near(velocity(4, 0.2, 20, period(0.2, 20) / 4), -40);
  near(vmax(0.04, 0.2, 20), 0.4);
  near(energy(20, 0.04), 0.016);
  near(stretch(0.2, 20), 0.098);
  near(kFromPeriod(0.3, period(0.3, 25)), 25);
});

test('11.1A-2 resonance tube: L₂ − L₁ = λ/2', () => {
  near(soundSpeed(0), 331.3);
  near(soundSpeed(20), 343.2, 0.1);
  near(wavelength(340, 340), 1);
  near(endCorrection(0.02), 0.012);
  const R = resonances(340, 425);
  near(R[0], 0.2 - 0.012);
  near(R[1] - R[0], 0.4);
  near(speedFrom(R[0], R[1], 425), 340);
  near(loudness(R[1], 340, 425), 1, 1e-3);
  assert.ok(loudness(R[0] + 0.05, 340, 425) < 0.05);
  near(level(0), 40);
});

test('11.1A-3 damped oscillations: A = A₀e^(−βt)', () => {
  near(beta(0.2, 0.2), 0.5);
  near(omega0(20, 0.2), 10);
  near(omegaD(20, 0.2, 0.2), Math.sqrt(99.75));
  near(critical(20, 0.2), 4);
  near(displacement(5, 20, 0.2, 0.2, 0), 5);
  const T = periodD(20, 0.2, 0.2);
  near(displacement(5, 20, 0.2, 0.2, 2 * T), nthMax(5, 20, 0.2, 0.2, 2));
  near(nthMax(5, 20, 0.2, 0.2, 1), 5 * Math.exp(-0.5 * T));
  near(decrement(20, 0.2, 0.2), 0.5 * T);
  near(betaFrom(5, nthMax(5, 20, 0.2, 0.2, 3), 3 * T), 0.5);
  assert.equal(periodD(K3, 0.2, 6), Infinity);
  assert.ok(displacement(5, 20, 0.2, 6, 1) > 0); // aperiodic: never crosses zero
  near(displacement(5, 20, 0.2, 4, 0), 5);
});

test('11.1A-4 standing waves on a string: fₙ = nv/2L, v = √(F/μ)', () => {
  near(waveSpeed(0.98, 0.001), Math.sqrt(980));
  near(harmonic(3, 1.2, 30), 37.5);
  near(lambdaN(4, 1.2), 0.6);
  near(gain(harmonic(2, 1.2, 30), 1.2, 30), 1 / Math.sinh(DELTA));
  near(profile(0, 17, 1.2, 30), A_DRIVE, 1e-9);
  near(profile(1.2, 17, 1.2, 30), 0);
  near(profile(0.6, harmonic(2, 1.2, 30), 1.2, 30), A_DRIVE * Math.sinh(DELTA / 2) / Math.sinh(DELTA), 1e-6); // middle node of n = 2
  assert.equal(nearest(harmonic(5, 1.5, 22), 1.5, 22), 5);
});

test('11.1A-5 adding oscillations and beats', () => {
  near(resultant(2, 1.5, 0), 3.5);
  near(resultant(2, 1.5, Math.PI), 0.5);
  near(resultant(3, 4, Math.PI / 2), 5);
  near(resultantPhase(1, 1, Math.PI / 2), Math.PI / 4);
  near(osc(2, 10, 0, 0.05), -2);
  near(beatFreq(20, 21.5), 1.5);
  near(beatPeriod(20, 22), 0.5);
  assert.equal(beatPeriod(20, 20), Infinity);
  near(envelope(1, 1, 20, 21, 0, 0.5), 0);
  near(envelope(1, 1, 20, 21, 0, 1), 2);
  near(rad(180), Math.PI);
});

test('11.1A-6 Doppler effect for a moving source', () => {
  near(heard(680, 40, 1), 680 * 340 / 300);
  near(heard(680, 40, -1), 680 * 340 / 380);
  near(heard(500, 0, 1), 500);
  near(doppler(500, 0, 34), 550);
  near(wavelengthAt(680, 40, 1), 300 / 680);
  near(dopplerSpeed(heard(850, 75, 1), heard(850, 75, -1)), 75);
  near(kmh(25), 90);
});
