/**
 * 11.4B-2 Distances to the stars: annual parallax (d = 1/p) and Cepheids as
 * standard candles: the period–luminosity relation gives the absolute
 * magnitude M, the distance modulus m − M gives the distance.
 * Interstellar absorption is neglected.
 */

/** Light years in one parsec. */
export const LY_PER_PC = 3.2616;

/** Distance in parsecs from a parallax in arcseconds: d = 1/p. */
export const fromParallax = (p: number): number => 1 / p;
/** Period–luminosity relation of classical Cepheids (V band): M = −2,43·(lg P − 1) − 4,05, P in days. */
export const plMag = (P: number): number => -2.43 * (Math.log10(P) - 1) - 4.05;
/** Distance modulus: m − M = 5·lg d − 5 (d in pc). */
export const modulus = (d: number): number => 5 * Math.log10(d) - 5;
/** Distance in parsecs from the distance modulus: d = 10^{(m − M + 5)/5}. */
export const fromModulus = (m: number, M: number): number => 10 ** ((m - M + 5) / 5);
/** Apparent magnitude of a star of absolute magnitude M at distance d (pc): m = M + 5·lg d − 5. */
export const apparent = (M: number, d: number): number => M + modulus(d);
/** How many times brighter star 1 looks than star 2: 10^{0,4(m₂ − m₁)}. */
export const fluxRatio = (m1: number, m2: number): number => 10 ** (0.4 * (m2 - m1));

export interface Cepheid { id: string; kk: string; en: string; whereKk: string; whereEn: string; P: number; d: number; A: number; plx?: number; t0: number }
/**
 * Cepheids: period P (days), distance d (pc), half the brightness range A
 * (mag), parallax plx (milliarcseconds, HST where known) and the time t0
 * of a maximum in the record (days).
 */
export const CEPHEIDS: Cepheid[] = [
  { id: 'dcep', kk: 'Цефей дельтасы', en: 'Delta Cephei', whereKk: 'Цефей шоқжұлдызы', whereEn: 'constellation Cepheus', P: 5.366, d: 273, A: 0.45, plx: 3.66, t0: 1.3 },
  { id: 'rtaur', kk: 'Арбакеш RT', en: 'RT Aurigae', whereKk: 'Арбакеш шоқжұлдызы', whereEn: 'constellation Auriga', P: 3.728, d: 417, A: 0.41, plx: 2.40, t0: 0.6 },
  { id: 'bdor', kk: 'Алтынбалық бетасы', en: 'Beta Doradus', whereKk: 'Алтынбалық шоқжұлдызы', whereEn: 'constellation Dorado', P: 9.842, d: 318, A: 0.31, plx: 3.14, t0: 4.1 },
  { id: 'zgem', kk: 'Егіздер зетасы', en: 'Zeta Geminorum', whereKk: 'Егіздер шоқжұлдызы', whereEn: 'constellation Gemini', P: 10.15, d: 360, A: 0.28, plx: 2.78, t0: 2.2 },
  { id: 'lcar', kk: 'Кема түбі l', en: 'l Carinae', whereKk: 'Кема түбі шоқжұлдызы', whereEn: 'constellation Carina', P: 35.56, d: 498, A: 0.45, plx: 2.01, t0: 12 },
  { id: 'lmc', kk: 'Үлкен Магеллан Бұлтындағы цефеида', en: 'Cepheid in the Large Magellanic Cloud', whereKk: 'Үлкен Магеллан Бұлты', whereEn: 'Large Magellanic Cloud', P: 12.0, d: 50000, A: 0.40, t0: 5.2 },
  { id: 'm31', kk: 'Андромеда тұмандығындағы V1', en: 'V1 in the Andromeda Galaxy', whereKk: 'Андромеда галактикасы (M31)', whereEn: 'Andromeda Galaxy (M31)', P: 31.4, d: 765000, A: 0.50, t0: 20 },
  { id: 'm100', kk: 'M100 галактикасындағы цефеида', en: 'Cepheid in the galaxy M100', whereKk: 'M100 галактикасы (Шаш шоқжұлдызы)', whereEn: 'galaxy M100 (Coma Berenices)', P: 40.0, d: 16.1e6, A: 0.45, t0: 31 },
];

/** Mean apparent magnitude of a Cepheid, made to agree with its distance (no absorption). */
export const meanMag = (c: Cepheid): number => apparent(plMag(c.P), c.d);

/**
 * Apparent magnitude at time t (days): a quick rise to maximum and a slow
 * fall, between ⟨m⟩ − A (brightest, at t0, t0 + P, …) and ⟨m⟩ + A.
 */
export function magAt(c: Cepheid, t: number): number {
  const ph = ((((t - c.t0) / c.P) % 1) + 1) % 1;
  const g = ph < 0.7 ? (0.5 * ph) / 0.7 : 0.5 + (0.5 * (ph - 0.7)) / 0.3;
  return meanMag(c) - c.A * Math.cos(2 * Math.PI * g);
}

/** Time axis of the light-curve record: its length and the small division (days). */
export function timeAxis(P: number): { span: number; minor: number; major: number } {
  const span0 = 2.6 * P;
  const minor = [0.1, 0.2, 0.5, 1, 2, 5].find((d) => d >= span0 / 60 - 1e-9) ?? 5;
  const major = minor * (minor === 0.2 || minor === 2 ? 5 : minor === 0.5 || minor === 5 ? 4 : 10);
  return { span: Math.ceil(span0 / major) * major, minor, major };
}
