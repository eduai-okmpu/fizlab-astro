/** 8.6-6 Magnetising a steel needle (or a soft-iron nail) by stroking it with a magnet; the result is measured with a compass. */
export const K = 1e-7; // μ0/4π
export const B_EARTH = 20e-6; // T
export const DIST = 0.05; // m, from the compass to the middle of the tested rod

/** Rods: largest moment while stroking (A·m²), share kept after the magnet is taken away, strokes for 63 % of the way. */
export const RODS = [
  { id: 'steel', kk: 'Болат ине', en: 'Steel needle', mSat: 0.02, keep: 1, n0: 8, color: '#7c838f' },
  { id: 'iron', kk: 'Жұмсақ темір шеге', en: 'Soft-iron nail', mSat: 0.03, keep: 0.08, n0: 4, color: '#9a8f86' },
  { id: 'cu', kk: 'Мыс сым', en: 'Copper wire', mSat: 0, keep: 0, n0: 1, color: '#c07a45' },
] as const;

/** Moment kept after n strokes in one direction, A·m². Strokes back and forth cancel and leave almost nothing. */
export function moment(mSat: number, keep: number, n0: number, n: number, oneWay = true): number {
  const m = mSat * keep * (1 - Math.exp(-n / n0));
  return oneWay ? m : m * 0.05;
}

/** Field of the rod at the compass, on the rod's axis at distance r (point dipole), T. */
export const fieldAt = (m: number, r = DIST): number => (2 * K * m) / r ** 3;

/** Compass deflection, degrees, with the rod lying east–west. */
export const deflection = (m: number, r = DIST): number => (Math.atan(fieldAt(m, r) / B_EARTH) * 180) / Math.PI;

/** A knock (dropping the rod) shakes the domains: a share of the moment is lost. */
export const afterKnock = (m: number): number => m * 0.7;
