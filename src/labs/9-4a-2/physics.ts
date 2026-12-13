/** 9.4A-2 Thermal radiation of a black body: Planck's law, Wien's displacement law, Stefan–Boltzmann law. */
export const H = 6.626e-34; // J·s
export const C = 2.998e8; // m/s
export const KB = 1.381e-23; // J/K
export const WIEN = 2.898e-3; // m·K
export const SIGMA = 5.67e-8; // W/(m²·K⁴)

/** Spectral radiance of a black body, W/(m²·sr·m), at wavelength nm and temperature T (K). */
export function planck(nm: number, T: number): number {
  const l = nm * 1e-9, x = (H * C) / (l * KB * T);
  if (x > 700) return 0;
  return (2 * H * C * C) / l ** 5 / Math.expm1(x);
}
/** Wavelength of the peak, nm (Wien's law λmax = b/T). */
export const peakNm = (T: number): number => (WIEN / T) * 1e9;
/** Power radiated per square metre of surface, W/m² (σT⁴). */
export const power = (T: number): number => SIGMA * T ** 4;
/** The peak found by scanning Planck's curve (for checking Wien's law), nm. */
export function scanPeak(T: number): number {
  let best = 0, at = 0;
  for (let nm = 50; nm <= 60000; nm *= 1.0005) { const b = planck(nm, T); if (b > best) { best = b; at = nm; } }
  return at;
}
/** Real hot bodies, temperature in K. */
export const BODIES = [
  { id: 'human', kk: 'Адам денесі', en: 'Human body', T: 310 },
  { id: 'stove', kk: 'Қызған электр плитасы', en: 'Hot electric hob', T: 900 },
  { id: 'lamp', kk: 'Шам қылы', en: 'Lamp filament', T: 2800 },
  { id: 'betel', kk: 'Бетельгейзе', en: 'Betelgeuse', T: 3500 },
  { id: 'sun', kk: 'Күн', en: 'The Sun', T: 5778 },
  { id: 'sirius', kk: 'Сириус', en: 'Sirius', T: 9940 },
];
/** A plot range (nm) about 4–5 times the peak, picked from round values. */
export function plotRange(T: number): number {
  const want = 4.2 * peakNm(T);
  for (const v of [1000, 1500, 2000, 3000, 4000, 5000, 6000, 8000, 10000, 15000, 20000, 30000, 40000, 50000]) if (v >= want) return v;
  return 50000;
}
