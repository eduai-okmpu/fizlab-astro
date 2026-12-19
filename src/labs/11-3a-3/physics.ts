/** 11.3A-3 The Compton effect: X-rays scattered by electrons get longer wavelength, Δλ = λ_C(1 − cos θ). */
import { H, C, ME, HC, fitOrigin } from '../_lib/N-quantum.ts';
export { fitOrigin };

/** Compton wavelength of the electron λ_C = h/(m_e c), pm. */
export const LC = (H / (ME * C)) * 1e12;
/** Incident X-rays: molybdenum Kα1 line, pm. */
export const L0 = 70.93;
/** Scatterers: share of photons scattered by the whole atom (no shift) compared with free electrons. */
export const TARGETS = [
  { id: 'C', kk: 'Графит', en: 'Graphite', bound: 0.35 },
  { id: 'Al', kk: 'Алюминий', en: 'Aluminium', bound: 0.8 },
  { id: 'Cu', kk: 'Мыс', en: 'Copper', bound: 1.6 },
];

/** Compton shift Δλ at scattering angle θ (degrees), pm. */
export const shift = (deg: number): number => LC * (1 - Math.cos((deg * Math.PI) / 180));
/** Wavelength of the scattered photon, pm. */
export const scattered = (deg: number, l0 = L0): number => l0 + shift(deg);
/** Photon energy, keV, for a wavelength in pm. */
export const keV = (pm: number): number => HC / pm; // eV·nm / pm = keV
/** Kinetic energy of the recoil electron, keV. */
export const recoilEnergy = (deg: number, l0 = L0): number => keV(l0) - keV(scattered(deg, l0));
/** Angle of the recoil electron to the beam, degrees: cot φ = (1 + E/(mc²))·tan(θ/2). */
export function recoilAngle(deg: number, l0 = L0): number {
  if (deg <= 0) return 90;
  const k = 1 + keV(l0) / 511, t = Math.tan((deg * Math.PI) / 360);
  return (Math.atan(1 / (k * t)) * 180) / Math.PI;
}
/** Planck constant from a measured Compton wavelength (pm): h = λ_C·m_e·c. */
export const hFromLC = (lc: number): number => lc * 1e-12 * ME * C;

/** Width (standard deviation) of a line on the crystal spectrometer, pm: narrow enough to part the two peaks from θ = 30°. */
export const WIDTH = 0.1;

/** Spectrometer signal at wavelength pm: unshifted and shifted peaks (Gaussian, width WIDTH), counts per second. */
export function signal(pm: number, deg: number, bound: number): number {
  const g = (x: number, m: number) => Math.exp(-((x - m) ** 2) / (2 * WIDTH ** 2));
  const ang = (deg * Math.PI) / 180;
  return 400 * ((0.6 + 0.4 * Math.cos(ang) ** 2) * g(pm, scattered(deg)) + bound * 0.6 * g(pm, L0)) + 15;
}
