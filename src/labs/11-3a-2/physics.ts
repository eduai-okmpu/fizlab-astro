/** 11.3A-2 Black-body radiation: Planck's law against the classical Rayleigh–Jeans law, Wien's peak and the Stefan–Boltzmann law measured with a radiometer. */
import { H, C, KB, SIGMA, fitOrigin } from '../_lib/N-quantum.ts';
export { fitOrigin };

export const WIEN_B = 2.897772e-3; // m·K
export const AP = 1e-4; // m², area of the furnace opening
export const AD = 1e-4; // m², area of the radiometer's detector
export const R = 0.25; // m, distance from the opening to the detector

/** Planck's law: spectral exitance of a black body, W/(m²·µm), at wavelength nm and temperature T (K). */
export function planck(nm: number, T: number): number {
  const l = nm * 1e-9, x = (H * C) / (l * KB * T);
  if (x > 700) return 0;
  return ((2 * Math.PI * H * C * C) / l ** 5 / Math.expm1(x)) * 1e-6;
}
/** Classical Rayleigh–Jeans law, W/(m²·µm): grows without limit at short wavelengths. */
export const rayleighJeans = (nm: number, T: number): number => ((2 * Math.PI * C * KB * T) / (nm * 1e-9) ** 4) * 1e-6;
/** Wavelength of the peak of the spectrum (Wien's law), nm. */
export const peakNm = (T: number): number => (WIEN_B / T) * 1e9;
/** Total exitance σT⁴, W/m². */
export const exitance = (T: number): number => SIGMA * T ** 4;
/** Power on the radiometer's detector, mW: M·A_ap·A_d/(πr²) (opening radiates by Lambert's law). */
export const detectorPower = (T: number): number => ((exitance(T) * AP * AD) / (Math.PI * R * R)) * 1e3;
/** σ found from a power reading P (mW) at temperature T. */
export const sigmaFrom = (P: number, T: number): number => (P * 1e-3 * Math.PI * R * R) / (AP * AD * T ** 4);
/** Meter ranges of the radiometer, mW: full scale, smallest and labelled divisions. */
export const RANGES = [
  { max: 3, minor: 0.1, major: 0.5 },
  { max: 10, minor: 0.2, major: 2 },
  { max: 30, minor: 1, major: 5 },
  { max: 100, minor: 2, major: 20 },
  { max: 300, minor: 10, major: 50 },
];
/** The smallest range that shows power P without going off scale. */
export const rangeFor = (P: number) => RANGES.find((r) => P <= r.max * 0.97) ?? RANGES[RANGES.length - 1];
/** Numerically scanned peak of Planck's curve, nm (to check Wien's law). */
export function scanPeak(T: number): number {
  let best = 0, at = 0;
  for (let nm = 50; nm <= 20000; nm += 1) { const v = planck(nm, T); if (v > best) { best = v; at = nm; } }
  return at;
}
