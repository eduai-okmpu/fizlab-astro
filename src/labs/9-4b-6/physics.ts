/**
 * 9.4B-6 Radiation shielding. γ (Co-60, 1.25 MeV): N = N₀·e^{−μd} with narrow-beam
 * μ from mass attenuation 0.0567–0.0588 cm²/g. β (Sr-90/Y-90, Eₘₐₓ = 2.28 MeV):
 * e^{−μd} with μ/ρ = 17·Eₘₐₓ^{−1.14} cm²/g, cut off at the Katz–Penfold range
 * (1.10 g/cm²). α (Am-241, 5.5 MeV): stopped at a range of a few mg/cm².
 */
export type Ray = 'alpha' | 'beta' | 'gamma';
export type Mat = 'paper' | 'al' | 'pb';

/** Shield materials: density, g/cm³. */
export const MATERIALS: { id: Mat; kk: string; en: string; rho: number }[] = [
  { id: 'paper', kk: 'Қағаз', en: 'Paper', rho: 0.8 },
  { id: 'al', kk: 'Алюминий', en: 'Aluminium', rho: 2.7 },
  { id: 'pb', kk: 'Қорғасын', en: 'Lead', rho: 11.35 },
];
/** Sources: α Am-241, β Sr-90/Y-90 (maximum energy), γ Co-60 (mean of its two lines), MeV. */
export const SOURCES: { id: Ray; kk: string; en: string; src: string; MeV: number }[] = [
  { id: 'alpha', kk: 'α-сәуле', en: 'α radiation', src: '²⁴¹Am', MeV: 5.5 },
  { id: 'beta', kk: 'β-сәуле', en: 'β radiation', src: '⁹⁰Sr/⁹⁰Y', MeV: 2.28 },
  { id: 'gamma', kk: 'γ-сәуле', en: 'γ radiation', src: '⁶⁰Co', MeV: 1.25 },
];
/** Mass attenuation of 1.25 MeV γ-rays, cm²/g (NIST XCOM, narrow beam). */
export const MU_RHO_GAMMA: Record<Mat, number> = { paper: 0.0567, al: 0.0550, pb: 0.0588 };
/** Range of 5.5 MeV α-particles, g/cm² (areal density). */
export const ALPHA_RANGE: Record<Mat, number> = { paper: 0.0055, al: 0.0062, pb: 0.012 };
export const BETA_EMAX = 2.28; // MeV, ⁹⁰Y
export const MU_RHO_BETA = 17 * BETA_EMAX ** -1.14; // cm²/g, empirical β absorption
export const BETA_RANGE = 0.412 * BETA_EMAX ** (1.265 - 0.0954 * Math.log(BETA_EMAX)); // g/cm²
export const BACKGROUND = 0.4; // counts per second, natural background
export const RATE0 = 300; // counts per second with no shield

const rhoOf = (m: Mat) => MATERIALS.find((x) => x.id === m)!.rho;
/** Linear attenuation coefficient μ, 1/mm (0 for α, which is not attenuated exponentially). */
export function mu(ray: Ray, m: Mat): number {
  if (ray === 'gamma') return (MU_RHO_GAMMA[m] * rhoOf(m)) / 10;
  if (ray === 'beta') return (MU_RHO_BETA * rhoOf(m)) / 10;
  return 0;
}
/** Range (mm) of α or β particles in the material; Infinity for γ. */
export function range(ray: Ray, m: Mat): number {
  if (ray === 'alpha') return (ALPHA_RANGE[m] / rhoOf(m)) * 10;
  if (ray === 'beta') return (BETA_RANGE / rhoOf(m)) * 10;
  return Infinity;
}
/** Fraction of the radiation that passes a shield d mm thick. */
export function transmission(ray: Ray, m: Mat, dmm: number): number {
  if (dmm <= 0) return 1;
  if (ray === 'alpha') { const R = range(ray, m); return 1 / (1 + Math.exp((dmm - R) / (0.06 * R))); }
  if (ray === 'beta' && dmm >= range(ray, m)) return 0;
  return Math.exp(-mu(ray, m) * dmm);
}
/** Half-value thickness d½ (mm): the shield that halves the radiation (for α: the range). */
export function halfValue(ray: Ray, m: Mat): number {
  return ray === 'alpha' ? range(ray, m) : Math.log(2) / mu(ray, m);
}
/** Expected count rate, 1/s, behind a shield d mm thick (with background). */
export const countRate = (ray: Ray, m: Mat, dmm: number): number => RATE0 * transmission(ray, m, dmm) + BACKGROUND;
/** Thickness (mm) that cuts the radiation by a factor f: d = d½·log₂ f (γ and β only). */
export const thicknessFor = (ray: Ray, m: Mat, f: number): number => halfValue(ray, m) * Math.log2(f);
