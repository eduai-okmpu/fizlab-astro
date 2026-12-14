/**
 * 8.3-3 The four-stroke petrol engine. The crank angle φ (0…720°) sets the
 * piston position and the stroke; the ideal Otto cycle gives the pressure.
 */
export type Stroke = 'intake' | 'compression' | 'power' | 'exhaust';
export const STROKES: Stroke[] = ['intake', 'compression', 'power', 'exhaust'];
export const GAMMA = 1.4;

/** Stroke at crank angle φ, degrees (0 = top dead centre at the start of intake). */
export const strokeAt = (phi: number): Stroke => STROKES[Math.floor((((phi % 720) + 720) % 720) / 180)];

/** Valves at angle φ: intake open in the intake stroke, exhaust open in the exhaust stroke. */
export const valves = (phi: number) => ({ intake: strokeAt(phi) === 'intake', exhaust: strokeAt(phi) === 'exhaust' });

/** Distance of the piston pin from the crank axis, for crank radius r and rod length l: x = r·cosφ + √(l² − r²sin²φ). */
export const pistonX = (phi: number, r: number, l: number): number => {
  const a = (phi * Math.PI) / 180;
  return r * Math.cos(a) + Math.sqrt(l * l - (r * Math.sin(a)) ** 2);
};

/** Cylinder volume as a share of the largest volume, for compression ratio eps. */
export const volumeShare = (phi: number, eps: number, r = 1, l = 3.5): number => {
  const sweep = (l + r - pistonX(phi, r, l)) / (2 * r); // 0 at top, 1 at bottom
  const vc = 1 / eps;
  return vc + (1 - vc) * sweep;
};

/** Ideal Otto-cycle pressure, in atmospheres, at angle φ; the fuel burns at top dead centre and multiplies the pressure by `boost`. */
export function pressure(phi: number, eps: number, boost = 3.5): number {
  const s = strokeAt(phi), v = volumeShare(phi, eps);
  if (s === 'intake' || s === 'exhaust') return 1;
  if (s === 'compression') return Math.pow(1 / v, GAMMA);
  return boost * Math.pow(eps, GAMMA) * Math.pow(1 / (eps * v), GAMMA);
}

/** Efficiency of the ideal Otto cycle: η = 1 − 1/ε^(γ−1). */
export const ottoEfficiency = (eps: number): number => 1 - 1 / eps ** (GAMMA - 1);

/** Engine speed in revolutions per minute to power strokes per second (one in two turns). */
export const powerStrokes = (rpm: number): number => rpm / 120;
