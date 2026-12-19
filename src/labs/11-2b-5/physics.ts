/** 11.2B-5 The path of a ray through a prism: refraction at both faces, the deviation δ = α₁ + α₂ − A, minimum deviation and dispersion. */
export const RAD = Math.PI / 180;

/** Prisms: refractive index for yellow light (589 nm) and the Cauchy constant B, µm² (the unknown one gets a random n). */
export const PRISMS = [
  { id: 'crown', kk: 'Крон шыны', en: 'Crown glass', n: 1.52, B: 0.0042 },
  { id: 'flint', kk: 'Флинт шыны', en: 'Flint glass', n: 1.62, B: 0.0095 },
  { id: 'water', kk: 'Су құйылған қуыс призма', en: 'Hollow prism filled with water', n: 1.333, B: 0.0031 },
  { id: 'x', kk: 'Белгісіз призма', en: 'Unknown prism', n: 0, B: 0.006 },
] as const;

/** Refractive index at wavelength nm from its value nD at 589 nm (Cauchy): n = nD + B(1/λ² − 1/λD²), λ in µm. */
export const nAt = (nD: number, B: number, nm: number): number => nD + B * (1 / (nm / 1000) ** 2 - 1 / 0.5893 ** 2);

/**
 * The ray through a prism of refracting angle A (deg) at angle of incidence a (deg): refraction angle β₁ at the first face,
 * angle of incidence β₂ = A − β₁ on the second face, exit angle α₂ and deviation δ (both null if the ray is totally reflected).
 */
export function path(a: number, A: number, n: number): { b1: number; b2: number; a2: number | null; dev: number | null } {
  const b1 = Math.asin(Math.sin(a * RAD) / n) / RAD, b2 = A - b1, s = n * Math.sin(b2 * RAD);
  if (Math.abs(s) > 1) return { b1, b2, a2: null, dev: null };
  const a2 = Math.asin(s) / RAD;
  return { b1, b2, a2, dev: a + a2 - A };
}

/** Minimum deviation, deg: δmin = 2·arcsin(n·sin(A/2)) − A (null if no ray passes symmetrically). */
export function minDev(A: number, n: number): number | null {
  const s = n * Math.sin((A / 2) * RAD);
  return s > 1 ? null : (2 * Math.asin(s)) / RAD - A;
}

/** Refractive index from the minimum deviation: n = sin((A + δmin)/2) / sin(A/2). */
export const indexFromMin = (A: number, d: number): number => Math.sin(((A + d) / 2) * RAD) / Math.sin((A / 2) * RAD);

/** A random refractive index for the unknown prism, 1.45…1.75, two decimals. */
export const randomN = (r = Math.random()): number => Math.round((1.45 + r * 0.3) * 100) / 100;
