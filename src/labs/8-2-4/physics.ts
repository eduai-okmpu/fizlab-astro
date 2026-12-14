/**
 * 8.2-4 Rate of evaporation from an open dish. Dalton's law: the mass flux is
 * proportional to the difference between the vapour density just above the
 * surface (saturated at the liquid's temperature) and in the room air, and
 * grows with the air speed.
 */
export const R = 8.314; // J/(mol·K)
const MMHG = 133.322; // Pa

/** Liquids: Antoine constants (p in mmHg, t in °C) and molar mass, kg/mol. */
export const LIQUIDS = [
  { id: 'water', kk: 'су', en: 'water', A: 8.07131, B: 1730.63, C: 233.426, M: 0.018, rho: 1000 },
  { id: 'alcohol', kk: 'спирт', en: 'alcohol (ethanol)', A: 8.20417, B: 1642.89, C: 230.3, M: 0.046, rho: 789 },
];
export type Liquid = (typeof LIQUIDS)[number];

/** Saturated vapour pressure of the liquid at t °C, Pa (Antoine equation). */
export const satPressure = (l: Liquid, t: number): number => MMHG * 10 ** (l.A - l.B / (l.C + t));

/** Vapour density from its partial pressure, kg/m³: ρ = pM/(RT). */
export const vapourDensity = (p: number, M: number, t: number): number => (p * M) / (R * (t + 273.15));

/** Mass-transfer coefficient, m/s, for air moving at v m/s over the surface (pool formula 25 + 19v). */
export const transferCoef = (v: number): number => (25 + 19 * v) / (3600 * 1.2);

/**
 * Evaporation rate, kg/s, from area S m² of liquid at tl °C into room air at ta °C
 * with relative humidity phi (0…1; the room has no alcohol vapour).
 */
export function rate(l: Liquid, S: number, tl: number, v: number, phi: number, ta = 20): number {
  const near = vapourDensity(satPressure(l, tl), l.M, tl);
  const far = l.id === 'water' ? phi * vapourDensity(satPressure(l, ta), l.M, ta) : 0;
  return Math.max(0, transferCoef(v) * S * (near - far));
}

/** Area of a round dish of diameter d metres, m². */
export const dishArea = (d: number): number => (Math.PI * d * d) / 4;
