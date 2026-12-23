/**
 * 11.4B-5 Latest discoveries in astronomy: exoplanets found by the transit
 * method. The dip in a star's light gives the planet's size, the time between
 * dips its period; Kepler's third law gives the orbit and the light it gets.
 * Data: published values for each system, rounded.
 */

export const R_SUN = 695700; // km
export const R_EARTH = 6371; // km
export const R_JUP = 69911; // km
export const T_SUN = 5772; // K

export interface Exo { id: string; name: string; P: number; Rs: number; Ms: number; Ts: number; Rp: number; t0: number; year: number; kk: string; en: string }
/** Period P (days), star radius Rs (R☉), mass Ms (M☉), temperature Ts (K), planet radius Rp (R⊕), first mid-transit t0 in the record (days), year and story of discovery. */
export const EXOS: Exo[] = [
  { id: 'wasp39b', name: 'WASP-39 b', P: 4.0553, Rs: 0.939, Ms: 0.93, Ts: 5400, Rp: 13.94, t0: 1.7, year: 2022, kk: 'Джеймс Уэбб телескопы оның атмосферасынан алғаш рет көмірқышқыл газын тапты', en: 'the James Webb Space Telescope found carbon dioxide in its atmosphere, the first time in an exoplanet' },
  { id: 'wasp96b', name: 'WASP-96 b', P: 3.4252, Rs: 1.05, Ms: 1.06, Ts: 5540, Rp: 13.17, t0: 0.9, year: 2022, kk: 'Джеймс Уэбб телескопының алғашқы спектрлерінің бірі: атмосферасында су буы бар', en: 'one of the first spectra of the James Webb Space Telescope: water vapour in its atmosphere' },
  { id: 'k218b', name: 'K2-18 b', P: 32.940, Rs: 0.4445, Ms: 0.495, Ts: 3457, Rp: 2.61, t0: 11.5, year: 2023, kk: 'тіршілік белдеуіндегі планета: атмосферасынан метан мен көмірқышқыл газы табылды', en: 'a planet in the habitable zone: methane and carbon dioxide were found in its atmosphere' },
  { id: 'trap1e', name: 'TRAPPIST-1 e', P: 6.1010, Rs: 0.1192, Ms: 0.0898, Ts: 2566, Rp: 0.92, t0: 2.3, year: 2017, kk: 'жеті жер өлшемді планетасы бар жүйе, e планетасы тіршілік белдеуінде', en: 'a system of seven Earth-sized planets; planet e is in the habitable zone' },
  { id: 'toi700d', name: 'TOI-700 d', P: 37.426, Rs: 0.420, Ms: 0.415, Ts: 3480, Rp: 1.14, t0: 20.2, year: 2020, kk: 'TESS телескопы тіршілік белдеуінен тапқан алғашқы жер өлшемді планета', en: 'the first Earth-sized planet in a habitable zone found by the TESS telescope' },
  { id: 'lhs1140b', name: 'LHS 1140 b', P: 24.737, Rs: 0.2159, Ms: 0.1844, Ts: 3096, Rp: 1.73, t0: 7.4, year: 2024, kk: 'Уэбб бақылаулары бойынша мұхитпен немесе мұзбен жабылған «су әлемі» болуы мүмкін', en: 'Webb observations suggest it may be a “water world” covered by ocean or ice' },
  { id: 'kep452b', name: 'Kepler-452 b', P: 384.84, Rs: 1.11, Ms: 1.04, Ts: 5757, Rp: 1.63, t0: 120, year: 2015, kk: 'Күн тәрізді жұлдыздың тіршілік белдеуіндегі «Жердің немере ағасы»', en: 'Earth’s “older cousin” in the habitable zone of a Sun-like star' },
];

/** Transit depth: the share of starlight blocked, δ = (Rp/Rs)² (radii in the same units). */
export const depth = (Rp: number, Rs: number): number => (Rp / Rs) ** 2;
/** Planet radius in Earth radii from the depth δ and the star radius in solar radii: Rp = Rs·√δ. */
export const planetRadius = (d: number, Rs: number): number => (Rs * R_SUN * Math.sqrt(d)) / R_EARTH;
/** Semi-major axis (AU) from the period (days) and the star's mass (M☉): a³ = M·T² (T in years). */
export const semiMajor = (P: number, Ms: number): number => Math.cbrt(Ms * (P / 365.256) ** 2);
/** Star luminosity in L☉: L = R²(T/T☉)⁴. */
export const starLum = (Rs: number, Ts: number): number => Rs * Rs * (Ts / T_SUN) ** 4;
/** Light the planet gets compared with the Earth: S = L/a². */
export const insolation = (L: number, a: number): number => L / (a * a);
/** Rough habitable zone: the planet gets between 0,3 and 1,2 of the Earth's sunlight. */
export const habitable = (S: number): boolean => S >= 0.3 && S <= 1.2;
/** Kind of planet by radius (R⊕). */
export const kind = (Rp: number): 'earth' | 'super' | 'neptune' | 'jupiter' => (Rp < 1.25 ? 'earth' : Rp < 2 ? 'super' : Rp < 6 ? 'neptune' : 'jupiter');
/** Transit duration (days) for a central crossing: τ = (P/π)·arcsin((Rs + Rp)/a). */
export function duration(x: Exo): number {
  const a = semiMajor(x.P, x.Ms) * 1.495978707e8, s = (x.Rs * R_SUN + x.Rp * R_EARTH) / a;
  return (x.P / Math.PI) * Math.asin(Math.min(1, s));
}
/** Area where two circles of radii R and r overlap when their centres are d apart. */
export function overlap(d: number, R: number, r: number): number {
  if (d >= R + r) return 0;
  if (d <= Math.abs(R - r)) return Math.PI * Math.min(R, r) ** 2;
  const a = Math.acos((d * d + R * R - r * r) / (2 * d * R)), b = Math.acos((d * d + r * r - R * R) / (2 * d * r));
  return R * R * (a - Math.sin(2 * a) / 2) + r * r * (b - Math.sin(2 * b) / 2);
}
/** Relative brightness of the star at time t (days) for a central transit of a uniform disc (1 out of transit). */
export function flux(x: Exo, t: number): number {
  const tc = x.t0 + Math.round((t - x.t0) / x.P) * x.P, tau = duration(x);
  const R = x.Rs * R_SUN, r = x.Rp * R_EARTH;
  const d = (Math.abs(t - tc) / (tau / 2)) * (R + r);
  return 1 - overlap(d, R, r) / (Math.PI * R * R);
}
