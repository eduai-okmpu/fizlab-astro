/**
 * 11.4B-1 The Hertzsprung–Russell diagram: luminosity against surface
 * temperature for real stars. T in kelvin, L and R in solar units.
 * Data: approximate published values (temperature and luminosity rounded).
 */
export type Group = 'ms' | 'giant' | 'super' | 'dwarf';

/** Effective temperature of the Sun, K. */
export const T_SUN = 5772;
/** Bolometric absolute magnitude of the Sun. */
export const M_SUN = 4.74;

export interface Star { id: string; kk: string; en: string; sp: string; T: number; L: number; plx: number; group: Group }
/** Stars to place on the diagram (spectral class, T in K, L in L☉, parallax plx in milliarcseconds (0 for the Sun), group by luminosity class). */
export const STARS: Star[] = [
  { id: 'sun', kk: 'Күн', en: 'Sun', sp: 'G2 V', T: 5772, L: 1, plx: 0, group: 'ms' },
  { id: 'sirius', kk: 'Сириус A', en: 'Sirius A', sp: 'A1 V', T: 9940, L: 25.4, plx: 379.21, group: 'ms' },
  { id: 'vega', kk: 'Вега', en: 'Vega', sp: 'A0 V', T: 9600, L: 40, plx: 130.23, group: 'ms' },
  { id: 'altair', kk: 'Альтаир', en: 'Altair', sp: 'A7 V', T: 7700, L: 10.6, plx: 194.95, group: 'ms' },
  { id: 'procyon', kk: 'Процион A', en: 'Procyon A', sp: 'F5 IV–V', T: 6530, L: 6.9, plx: 284.56, group: 'ms' },
  { id: 'acen', kk: 'Альфа Кентавр A', en: 'Alpha Centauri A', sp: 'G2 V', T: 5790, L: 1.52, plx: 747.1, group: 'ms' },
  { id: 'spica', kk: 'Спика', en: 'Spica', sp: 'B1 V', T: 25300, L: 20500, plx: 13.06, group: 'ms' },
  { id: 'regulus', kk: 'Регул', en: 'Regulus', sp: 'B8 IV', T: 12460, L: 288, plx: 41.13, group: 'ms' },
  { id: 'proxima', kk: 'Проксима Кентавр', en: 'Proxima Centauri', sp: 'M5.5 V', T: 3042, L: 0.00155, plx: 768.07, group: 'ms' },
  { id: 'barnard', kk: 'Барнард жұлдызы', en: 'Barnard’s Star', sp: 'M4 V', T: 3134, L: 0.0035, plx: 546.98, group: 'ms' },
  { id: 'aldebaran', kk: 'Альдебаран', en: 'Aldebaran', sp: 'K5 III', T: 3910, L: 439, plx: 48.94, group: 'giant' },
  { id: 'arcturus', kk: 'Арктур', en: 'Arcturus', sp: 'K1.5 III', T: 4286, L: 170, plx: 88.83, group: 'giant' },
  { id: 'pollux', kk: 'Поллукс', en: 'Pollux', sp: 'K0 III', T: 4586, L: 43, plx: 96.54, group: 'giant' },
  { id: 'capella', kk: 'Капелла', en: 'Capella', sp: 'G8 III', T: 4970, L: 79, plx: 76.2, group: 'giant' },
  { id: 'betelgeuse', kk: 'Бетельгейзе', en: 'Betelgeuse', sp: 'M2 Ia', T: 3600, L: 100000, plx: 5.95, group: 'super' },
  { id: 'antares', kk: 'Антарес', en: 'Antares', sp: 'M1.5 Iab', T: 3570, L: 75900, plx: 5.89, group: 'super' },
  { id: 'rigel', kk: 'Ригель', en: 'Rigel', sp: 'B8 Ia', T: 12100, L: 120000, plx: 3.78, group: 'super' },
  { id: 'deneb', kk: 'Денеб', en: 'Deneb', sp: 'A2 Ia', T: 8525, L: 196000, plx: 1.25, group: 'super' },
  { id: 'siriusb', kk: 'Сириус B', en: 'Sirius B', sp: 'DA2', T: 25000, L: 0.056, plx: 379.21, group: 'dwarf' },
  { id: 'procyonb', kk: 'Процион B', en: 'Procyon B', sp: 'DQZ', T: 7740, L: 0.00049, plx: 284.56, group: 'dwarf' },
  { id: 'eridanib', kk: 'Эридан 40 B', en: '40 Eridani B', sp: 'DA4', T: 16500, L: 0.013, plx: 199.61, group: 'dwarf' },
];

/** Stefan–Boltzmann law in solar units: L = R²·(T/T☉)⁴. */
export const luminosity = (R: number, T: number): number => R * R * (T / T_SUN) ** 4;
/** Radius from luminosity and temperature: R = √L·(T☉/T)². */
export const radius = (L: number, T: number): number => Math.sqrt(L) * (T_SUN / T) ** 2;
/** Absolute bolometric magnitude: M = 4,74 − 2,5·lg L. */
export const absMag = (L: number): number => M_SUN - 2.5 * Math.log10(L);
/** Spectral class letter from the surface temperature. */
export const spectralClass = (T: number): string => (T >= 30000 ? 'O' : T >= 10000 ? 'B' : T >= 7500 ? 'A' : T >= 6000 ? 'F' : T >= 4900 ? 'G' : T >= 3700 ? 'K' : 'M');
/** Rough luminosity of a main-sequence star of temperature T: lg L ≈ 7·lg(T/T☉) above the Sun, 9·lg(T/T☉) below. */
export const msLum = (T: number): number => 10 ** ((T >= T_SUN ? 7 : 9) * Math.log10(T / T_SUN));
/** Group of a star on the diagram: white dwarf (R < 0,05 R☉), main sequence, giant, or supergiant (L ≥ 10⁴ L☉ far above the main sequence). */
export function classify(T: number, L: number): Group {
  if (radius(L, T) < 0.05) return 'dwarf';
  const up = Math.log10(L / msLum(T));
  if (up < 1) return 'ms';
  return L >= 1e4 ? 'super' : 'giant';
}

// ── readings: the peak of the spectrum (Wien), the bolometric magnitude and the parallax ──

/** Wien's constant b, nm·K: λ_max·T = b. */
export const B_WIEN = 2.8978e6;
/** hc/k, nm·K. */
export const HC_K = 1.438777e7;
/** Wavelength of the peak of black-body radiation, nm: λ_max = b/T. */
export const peakNm = (T: number): number => B_WIEN / T;
/** Temperature from the measured peak wavelength (nm), K: T = b/λ_max. */
export const wienT = (lam: number): number => B_WIEN / lam;
/** Black-body spectrum (per unit wavelength) at λ nm, scaled to 1 at its peak. */
export function planckRel(lam: number, T: number): number {
  const x = HC_K / (lam * T), x0 = 4.965114;
  if (x > 700) return 0;
  return (x / x0) ** 5 * (Math.exp(x0) - 1) / (Math.exp(x) - 1);
}
/** Absorption lines (nm) and how deep each is at temperature T: hydrogen (Lyman α, Balmer) strongest near 10 000 K, ionised calcium and sodium in cool stars, helium in hot ones. */
export const LINES: { nm: number; w: number; depth: (T: number) => number }[] = [
  ...[121.6].map((nm) => ({ nm, w: 1.4, depth: (T: number) => 0.55 * Math.exp(-(((Math.log10(T) - 4.05) / 0.25) ** 2)) })),
  ...[656.3, 486.1, 434.0, 410.2].map((nm, i) => ({ nm, w: 1.8 - i * 0.2, depth: (T: number) => (0.5 - i * 0.06) * Math.exp(-(((Math.log10(T) - 3.98) / 0.18) ** 2)) })),
  ...[393.4, 396.8].map((nm) => ({ nm, w: 1.5, depth: (T: number) => 0.55 * Math.exp(-(((Math.log10(T) - 3.68) / 0.13) ** 2)) })),
  ...[589.0, 589.6].map((nm) => ({ nm, w: 0.8, depth: (T: number) => 0.4 * Math.exp(-(((Math.log10(T) - 3.56) / 0.1) ** 2)) })),
  ...[447.1, 402.6].map((nm) => ({ nm, w: 1, depth: (T: number) => 0.3 * Math.exp(-(((Math.log10(T) - 4.35) / 0.12) ** 2)) })),
];
/** The star's spectrum as the spectrometer sees it: the black-body curve with absorption lines, 1 at the peak of the curve. */
export const spectrum = (lam: number, T: number): number =>
  LINES.reduce((v, l) => v * (1 - l.depth(T) * Math.exp(-(((lam - l.nm) / l.w) ** 2))), planckRel(lam, T));
/** Wavelength (nm) where the spectrometer reads the most, scanned every 0,5 nm near the Wien peak. */
export function readPeak(T: number): number {
  const p = peakNm(T);
  let best = p, bv = -1;
  for (let lam = Math.round(p * 0.8); lam <= p * 1.2; lam += 0.5) { const v = spectrum(lam, T); if (v > bv) { bv = v; best = lam; } }
  return best;
}
/** Distance from the parallax (milliarcseconds), pc: d = 1/p. */
export const distPc = (plx: number): number => 1000 / plx;
/** Absolute bolometric magnitude from the apparent one: M = m + 5 − 5·lg d (d in pc). */
export const absFromApp = (m: number, d: number): number => m + 5 - 5 * Math.log10(d);
/** Apparent bolometric magnitude of a star of luminosity L (L☉) at parallax plx (mas). */
export const appMag = (L: number, plx: number): number => absMag(L) - 5 + 5 * Math.log10(distPc(plx));
/** Luminosity (L☉) from the apparent bolometric magnitude and the parallax: L = 10^(0,4·(M☉ − M)). */
export const lumFrom = (m: number, plx: number): number => 10 ** (0.4 * (M_SUN - absFromApp(m, distPc(plx))));
