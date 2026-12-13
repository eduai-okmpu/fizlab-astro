/** 8.6-3 A water compass: a needle magnetised by stroking floats on a cork and turns to the north. */
export const B_EARTH = 20e-6; // T, horizontal part of the Earth's field
export const M_SAT = 0.02; // A·m², largest magnetic moment of a sewing needle
export const N0 = 6; // strokes that bring the needle about 63 % of the way
export const INERTIA = 9e-8; // kg·m², needle and cork
export const DAMP = 1.0; // 1/s, water drag on the turning cork
const K = 1e-7;

/** Moment after one more stroke; dir +1 strokes from the eye to the point (the eye becomes N), −1 the other way. Signed: + means the eye end is N. */
export const afterStroke = (m: number, dir: 1 | -1): number => m + (dir * M_SAT - m) * (1 - Math.exp(-1 / N0));

/** Moment after n strokes in one direction from an unmagnetised needle. */
export const momentAfter = (n: number): number => M_SAT * (1 - Math.exp(-n / N0));

/** Field of a bar magnet (moment 1 A·m², poles 6 cm apart) on its axis at r metres from its centre, T. */
export const magnetField = (r: number): number => K * (1 / 0.06) * (1 / (r - 0.03) ** 2 - 1 / (r + 0.03) ** 2);

/** Azimuth (degrees from north, clockwise) of the north-seeking end when a magnet to the east pushes the field west with Bm. */
export const azimuth = (Bm: number, Be = B_EARTH): number => (360 - (Math.atan2(Bm, Be) * 180) / Math.PI) % 360;

/** One time step of the floating needle: angle a (rad, direction of the eye end) and its rate w; field direction b (rad), strength B. */
export function step(a: number, w: number, m: number, B: number, b: number, dt: number): [number, number] {
  const torque = -m * B * Math.sin(a - b);
  w += (torque / INERTIA - DAMP * w) * dt;
  return [a + w * dt, w];
}
