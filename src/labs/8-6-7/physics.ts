/** 8.6-7 Temperature and magnetism: a magnet weakens when warmed; nickel stops being attracted near its Curie point. */
export const MAGNETS = [
  { id: 'ferrite', kk: 'Ферритті магнит', en: 'Ferrite magnet', B20: 40, k: -0.002, tMax: 250 },
  { id: 'ndfeb', kk: 'Неодимдік магнит', en: 'Neodymium magnet', B20: 80, k: -0.0012, tMax: 80 },
] as const;
export const CURIE_NI = 358; // °C, Curie point of nickel
export const LOSS = 0.004; // share of field lost for good per °C of heating above the highest working temperature

/** Field at the probe, mT: falls by |k| per °C (reversible) and loses LOSS per °C for good above tMax (hottest reached tTop). */
export function field(B20: number, k: number, tMax: number, T: number, tTop = T): number {
  const lost = Math.max(0, Math.min(0.5, LOSS * (Math.max(T, tTop) - tMax)));
  return B20 * (1 + k * (T - 20)) * (1 - lost);
}

/** Magnetisation of nickel as a share of its cold value at T °C (it vanishes at the Curie point). */
export const nickelM = (T: number): number => (T >= CURIE_NI ? 0 : (1 - (T + 273) / (CURIE_NI + 273)) ** 0.36 / (1 - 293 / (CURIE_NI + 273)) ** 0.36);

/** The nickel plate swings away once its magnetisation falls below this share. */
export const RELEASE = 0.25;

/** Temperature (°C) at which the nickel plate falls away from the magnet. */
export const releaseT = (): number => (CURIE_NI + 273) * (1 - (RELEASE * (1 - 293 / (CURIE_NI + 273)) ** 0.36) ** (1 / 0.36)) - 273;
