/** Quality pass S (grade 8 light, labs 8-7-1 … 8-7-11): the physics added in the rework. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unknownN, refraction, indexFrom } from '../src/labs/8-7-1/physics.ts';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);

test('8-7-1 semicircular block: the unknown glass and n from read angles', () => {
  near(unknownN(0), 1.46); near(unknownN(0.999), 1.66);
  for (const r of [0.1, 0.5, 0.9]) { const n = unknownN(r); assert.ok(n >= 1.46 && n <= 1.66); }
  // reading β to the nearest degree still gives n within about 0.03 at α = 60°
  const b = Math.round(refraction(60, 1, 1.52)!);
  near(indexFrom(60, b), 1.52, 0.03);
});

import { focalFrom as mirrorF, spot as mirrorSpot, sharpAt, randomR, imageDist as mirrorImg } from '../src/labs/8-7-6/physics.ts';
test('8-7-6 concave mirror: focal length from d and f, the spot on the screen', () => {
  near(mirrorF(60, 30), 20);
  near(mirrorF(Infinity, 20), 20);
  near(mirrorF(40, mirrorImg(40, 20)!), 20);
  near(mirrorSpot(10, 20, 20), 0);
  near(mirrorSpot(10, 20, 30), 5);
  assert.ok(sharpAt(30, 30.5)); assert.ok(!sharpAt(30, 32)); assert.ok(!sharpAt(null, 20)); assert.ok(!sharpAt(-10, 10));
  for (const r of [0, 0.5, 0.999]) { const R = randomR(r); assert.ok(R >= 32 && R <= 48 && R % 2 === 0); }
});

import { spotD, focalFromSpot, randomDiv } from '../src/labs/8-7-7/physics.ts';
test('8-7-7 light spot behind a lens: diameter and focal length from it', () => {
  near(spotD(20, 15, 15), 0);
  near(spotD(20, 15, 12), 4);
  near(spotD(20, 15, 30), 20);
  near(spotD(20, -10, 10), 40);
  near(focalFromSpot(20, 4, 12, false), 15);
  near(focalFromSpot(20, 20, 30, true), 15);
  near(focalFromSpot(20, 40, 10, false), -10);
  for (const r of [0, 0.5, 0.999]) { const f = randomDiv(r); assert.ok(f <= -12 && f >= -24); }
});

import { deviation, elevation, trace as pTrace, RAD as R3 } from '../src/labs/8-7-3/physics.ts';
test('8-7-3 periscope: tilting a mirror by Δφ turns the outgoing ray by 2Δφ', () => {
  const seg = (y: number, p: number) => ({ x1: -90 * Math.cos(p * R3), y1: y + 90 * Math.sin(p * R3), x2: 90 * Math.cos(p * R3), y2: y - 90 * Math.sin(p * R3), mirror: true });
  for (const [p1, p2] of [[45, 45], [48, 45], [45, 35], [40, 55]]) {
    const r = pTrace(500, 0, -1, 0, [seg(0, p1), seg(200, p2)], 3000);
    assert.equal(r.angles.length, 2);
    near(elevation(r.dir[0], r.dir[1]), deviation(p1, p2), 1e-9);
  }
  near(deviation(50, 45), 10);
  near(elevation(-1, 0), 0);
});

import { ringToV, focalMm, blurMm, eyeBlur, SHARP_MM, range as eyeRange, EYES as EYE8, cameraMm as camV } from '../src/labs/8-7-8/physics.ts';
test('8-7-8 camera focusing and the near and far points of the eyes', () => {
  near(ringToV(0), 50); near(ringToV(100), 62.5);
  near(focalMm(0.5, camV(0.5)), 50, 1e-9);
  near(focalMm(Infinity, 50), 50);
  near(blurMm(17.9, 55, 55), 0);
  const [farN, nearN] = eyeRange(EYE8[0].v);
  assert.equal(farN, Infinity); near(nearN * 100, 25, 0.01);
  const [farM, nearM] = eyeRange(EYE8[1].v);
  assert.ok(farM * 100 > 25 && farM * 100 < 40 && nearM * 100 > 10 && nearM * 100 < 20);
  const [, nearH] = eyeRange(EYE8[2].v);
  assert.ok(nearH * 100 > 35 && nearH * 100 < 60);
  // sharp at the near point, blurred 1.5 cm closer: the near point can be found to about 1 cm
  assert.ok(eyeBlur(nearN, EYE8[0].v) < SHARP_MM / 10);
  assert.ok(eyeBlur(nearN - 0.015, EYE8[0].v) > SHARP_MM);
  assert.ok(eyeBlur(farM + 0.015, EYE8[1].v) > SHARP_MM);
  assert.ok(eyeBlur(1, EYE8[0].v) < SHARP_MM);
});

import { sharpAt as lensSharp, randomF as lensRandomF, focalAny, imageDist as lensImg } from '../src/labs/8-7-2/physics.ts';
test('8-7-2 thin lens: sharp image on the screen, F from a distant window and from a candle', () => {
  near(focalAny(Infinity, 15), 15);
  near(focalAny(40, lensImg(40, 15)!), 15);
  assert.ok(lensSharp(24, 24.5)); assert.ok(!lensSharp(24, 25.5)); assert.ok(!lensSharp(null, 20));
  for (const r of [0, 0.5, 0.999]) { const f = lensRandomF(r); assert.ok(Number.isInteger(f) && f >= 12 && f <= 22); }
});

import { parallax, imageOf as mirrorImageOf } from '../src/labs/8-7-5/physics.ts';
test('8-7-5 parallax method: a candle on the image stays with it from every eye position', () => {
  const im = mirrorImageOf(10, 6);
  for (const e of [[20, 2], [15, 12], [24, 20]] as [number, number][]) near(parallax(e[0], e[1], im, im), 0);
  // a candle 3 cm too far behind the plate shows parallax that changes as the eye moves
  const wrong: [number, number] = [im[0] - 3, im[1]];
  const p1 = parallax(20, 2, im, wrong), p2 = parallax(20, 14, im, wrong);
  assert.ok(Math.abs(p1) > 0.5 && Math.abs(p2) > 0.5 && Math.sign(p1) !== Math.sign(p2));
});

import { unknownBlock, critical as crit11, outAngle as out11, BLOCKS as BL11 } from '../src/labs/8-7-11/physics.ts';
test('8-7-11 total internal reflection: the unknown material and the critical angle', () => {
  near(unknownBlock(0), 1.4); near(unknownBlock(0.999), 1.7);
  assert.equal(BL11[BL11.length - 1].id, 'x');
  for (const r of [0, 0.5, 0.999]) { const n = unknownBlock(r); assert.equal(out11(crit11(n) + 0.5, n), null); assert.ok(out11(crit11(n) - 0.5, n)! > 75); }
});
