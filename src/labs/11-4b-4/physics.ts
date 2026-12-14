/**
 * 11.4B-4 Hubble's law and the expanding Universe: redshift of the Ca II K
 * and H lines in the spectra of galaxies, v = cz (z ≪ 1), v = H₀·d, and the
 * Hubble time 1/H₀. Distances of the galaxy clusters are rounded published values.
 */

/** Speed of light, km/s. */
export const C_KMS = 299792.458;
/** Laboratory wavelengths of the calcium K and H lines, nm. */
export const LAMBDA_K = 393.366;
export const LAMBDA_H = 396.847;
/** One megaparsec in km. */
export const MPC_KM = 3.0857e19;
/** Seconds in a billion (10⁹) years. */
export const GYR_S = 3.1557e16;

export interface Galaxy { id: string; kk: string; en: string; d: number; v: number; shape: number }
/** Bright galaxies of nearby clusters: distance d (Mpc, from Cepheids and supernovae) and recession speed v (km/s). */
export const GALAXIES: Galaxy[] = [
  { id: 'm87', kk: 'M87 (Бикеш шоғыры)', en: 'M87 (Virgo Cluster)', d: 16.5, v: 1150, shape: 0.9 },
  { id: 'n1399', kk: 'NGC 1399 (Пеш шоғыры)', en: 'NGC 1399 (Fornax Cluster)', d: 19.0, v: 1380, shape: 0.85 },
  { id: 'n4696', kk: 'NGC 4696 (Кентавр шоғыры)', en: 'NGC 4696 (Centaurus Cluster)', d: 42, v: 3000, shape: 0.6 },
  { id: 'n3311', kk: 'NGC 3311 (Гидра шоғыры)', en: 'NGC 3311 (Hydra Cluster)', d: 51, v: 3700, shape: 0.8 },
  { id: 'n1275', kk: 'NGC 1275 (Персей шоғыры)', en: 'NGC 1275 (Perseus Cluster)', d: 75, v: 5260, shape: 0.7 },
  { id: 'n3842', kk: 'NGC 3842 (Арыстан шоғыры)', en: 'NGC 3842 (Leo Cluster)', d: 92, v: 6500, shape: 0.75 },
  { id: 'n4889', kk: 'NGC 4889 (Шаш шоғыры)', en: 'NGC 4889 (Coma Cluster)', d: 99, v: 6925, shape: 0.65 },
  { id: 'a2199', kk: 'NGC 6166 (Abell 2199)', en: 'NGC 6166 (Abell 2199)', d: 130, v: 9050, shape: 0.7 },
  { id: 'a2151', kk: 'Геркулес шоғыры', en: 'Hercules Cluster', d: 158, v: 11000, shape: 0.5 },
  { id: 'a2065', kk: 'Солтүстік Тәж шоғыры', en: 'Corona Borealis Cluster', d: 300, v: 21600, shape: 0.6 },
];

/** Observed wavelength of a line λ₀ from a source receding at v (km/s): λ = λ₀(1 + v/c). */
export const observed = (lambda0: number, v: number): number => lambda0 * (1 + v / C_KMS);
/** Redshift z = (λ − λ₀)/λ₀. */
export const redshift = (lambda: number, lambda0: number): number => (lambda - lambda0) / lambda0;
/** Recession speed for z ≪ 1: v = cz, km/s. */
export const velocity = (z: number): number => C_KMS * z;
/** Hubble constant from points [d (Mpc), v (km/s)], least squares through the origin: H = Σvd/Σd². */
export function hubbleFit(pts: [number, number][]): number {
  let sxy = 0, sxx = 0;
  for (const [d, v] of pts) { sxy += d * v; sxx += d * d; }
  return sxx ? sxy / sxx : NaN;
}
/** Hubble time 1/H₀ in billions of years (H₀ in km/s per Mpc). */
export const hubbleTime = (H: number): number => MPC_KM / H / GYR_S;
/** Distance (Mpc) of a galaxy from its speed: d = v/H₀. */
export const hubbleDistance = (v: number, H: number): number => v / H;
