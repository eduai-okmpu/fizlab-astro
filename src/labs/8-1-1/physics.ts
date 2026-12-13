/**
 * Physics of mixing two liquids in a calorimeter. Pure functions with no
 * imports, so tests can run them directly with Node.
 *
 * Heat balance: c₁m₁(t₁ − θ) = c₂m₂(θ − t₂), so θ = (c₁m₁t₁ + c₂m₂t₂) / (c₁m₁ + c₂m₂),
 * with m = ρV. The calorimeter's own heat capacity is neglected, as in the
 * school lab sheet.
 */
export interface Liquid {
  id: LiquidId;
  /** specific heat capacity, J/(kg·°C) */
  c: number;
  /** density, kg/m³ */
  rho: number;
  /** boiling point, °C (the hot plate stops here) */
  bp: number;
  kk: string;
  en: string;
}

export type LiquidId = 'water' | 'alcohol' | 'glycerin' | 'kerosene' | 'oil' | 'milk';

/** Values as in the school tables used by the original Physics Room lab. */
export const LIQUIDS: Liquid[] = [
  { id: 'water', c: 4200, rho: 1000, bp: 100, kk: 'су', en: 'water' },
  { id: 'alcohol', c: 2500, rho: 800, bp: 78, kk: 'спирт', en: 'alcohol' },
  { id: 'glycerin', c: 2400, rho: 1260, bp: 100, kk: 'глицерин', en: 'glycerin' },
  { id: 'kerosene', c: 2100, rho: 800, bp: 100, kk: 'керосин', en: 'kerosene' },
  { id: 'oil', c: 1700, rho: 930, bp: 100, kk: 'күнбағыс майы', en: 'sunflower oil' },
  { id: 'milk', c: 3900, rho: 1030, bp: 100, kk: 'сүт', en: 'milk' },
];

export const liquid = (id: LiquidId): Liquid => LIQUIDS.find((l) => l.id === id) ?? LIQUIDS[0];

/** Mass in kg of a volume given in litres. */
export const massKg = (volumeL: number, l: Liquid): number => (l.rho * volumeL) / 1000;

/** Q = c·m·Δt, in joules. */
export const heat = (c: number, m: number, dT: number): number => c * m * dT;

export interface Portion { c: number; m: number; t: number }

/** Final temperature of mixed portions: θ = Σ cmt / Σ cm. */
export function mixTemperature(parts: Portion[]): number {
  let cmt = 0, cm = 0;
  for (const p of parts) { cmt += p.c * p.m * p.t; cm += p.c * p.m; }
  if (cm <= 0) throw new Error('mixTemperature needs at least one portion with mass');
  return cmt / cm;
}

/**
 * How fast the hot plate warms the liquid, °C per second of lab time.
 * Fixed plate power, so a bigger or "harder to heat" portion warms slower.
 */
export function heatingRate(l: Liquid, volumeL: number): number {
  const m = Math.max(0.05, massKg(volumeL, l));
  return Math.max(0.25, Math.min(5, 6300 / (l.c * m)));
}

/** One step of heating, never past the boiling point. */
export const heatStep = (t: number, l: Liquid, volumeL: number, dt: number): number =>
  Math.min(l.bp, t + heatingRate(l, volumeL) * dt);

/** Temperature relaxing toward a target, as a thermometer in the mixture does. */
export const relax = (t: number, target: number, dt: number, tau: number): number =>
  t + (target - t) * (1 - Math.exp(-dt / tau));
