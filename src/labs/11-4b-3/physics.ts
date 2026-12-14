/**
 * 11.4B-3 Planets of the Solar System: real orbital and physical data
 * (NASA planetary fact sheet), Kepler's third law in Newton's form
 * T² = 4π²a³/(GM☉), and densities of the planets.
 */

/** Gravitational constant, N·m²/kg². */
export const G = 6.674e-11;
/** Astronomical unit, m. */
export const AU = 1.495978707e11;
/** One day, s. */
export const DAY = 86400;
/** Mass of the Sun, kg. */
export const M_SUN = 1.989e30;

export interface Planet { id: string; kk: string; en: string; a: number; e: number; T: number; M: number; R: number; w: number; L0: number; moons: number; color: string }
/**
 * Semi-major axis a (AU), eccentricity e, sidereal period T (days), mass M (kg),
 * mean radius R (km), longitude of perihelion w and mean longitude L0 at J2000 (degrees), known moons.
 */
export const PLANETS: Planet[] = [
  { id: 'mercury', kk: 'Меркурий', en: 'Mercury', a: 0.387, e: 0.2056, T: 87.969, M: 3.301e23, R: 2439.7, w: 77.46, L0: 252.25, moons: 0, color: '#9c8f84' },
  { id: 'venus', kk: 'Шолпан', en: 'Venus', a: 0.723, e: 0.0068, T: 224.701, M: 4.867e24, R: 6051.8, w: 131.6, L0: 181.98, moons: 0, color: '#e0b56a' },
  { id: 'earth', kk: 'Жер', en: 'Earth', a: 1.0, e: 0.0167, T: 365.256, M: 5.972e24, R: 6371.0, w: 102.9, L0: 100.46, moons: 1, color: '#3d7fd1' },
  { id: 'mars', kk: 'Марс', en: 'Mars', a: 1.524, e: 0.0934, T: 686.98, M: 6.417e23, R: 3389.5, w: 336.0, L0: 355.45, moons: 2, color: '#c8553d' },
  { id: 'jupiter', kk: 'Юпитер', en: 'Jupiter', a: 5.203, e: 0.0489, T: 4332.59, M: 1.898e27, R: 69911, w: 14.3, L0: 34.4, moons: 95, color: '#c99b6d' },
  { id: 'saturn', kk: 'Сатурн', en: 'Saturn', a: 9.537, e: 0.0565, T: 10759.22, M: 5.683e26, R: 58232, w: 92.4, L0: 49.94, moons: 146, color: '#d9c27e' },
  { id: 'uranus', kk: 'Уран', en: 'Uranus', a: 19.191, e: 0.0457, T: 30688.5, M: 8.681e25, R: 25362, w: 170.9, L0: 313.23, moons: 28, color: '#7cc6d6' },
  { id: 'neptune', kk: 'Нептун', en: 'Neptune', a: 30.069, e: 0.0113, T: 60182, M: 1.024e26, R: 24622, w: 44.97, L0: 304.88, moons: 16, color: '#4a6fd6' },
];

/** Mass of the Sun from a planet's orbit: M = 4π²a³/(GT²), a in AU, T in days, result in kg. */
export const sunMass = (a: number, T: number): number => (4 * Math.PI ** 2 * (a * AU) ** 3) / (G * (T * DAY) ** 2);
/** Period (days) of an orbit of semi-major axis a (AU) around a mass M (kg): T = 2π√(a³/GM). */
export const periodOf = (a: number, M: number = M_SUN): number => (2 * Math.PI * Math.sqrt((a * AU) ** 3 / (G * M))) / DAY;
/** Kepler's third law ratio T²/a³ with T in years and a in AU (≈ 1 for the Sun's planets). */
export const keplerRatio = (a: number, T: number): number => (T / 365.256) ** 2 / a ** 3;
/** Mean density ρ = M/(4/3·πR³), R in km, result in kg/m³. */
export const density = (M: number, R: number): number => M / ((4 / 3) * Math.PI * (R * 1000) ** 3);
/** Free-fall acceleration at the surface g = GM/R², R in km. */
export const gravity = (M: number, R: number): number => (G * M) / (R * 1000) ** 2;
/** Escape speed √(2GM/R) in km/s, R in km. */
export const escape = (M: number, R: number): number => Math.sqrt((2 * G * M) / (R * 1000)) / 1000;
/** Terrestrial (rocky) planets are dense: ρ > 3000 kg/m³; giants are not. */
export const rocky = (p: Planet): boolean => density(p.M, p.R) > 3000;

/** Eccentric anomaly E from the mean anomaly M (rad): solves M = E − e·sin E. */
export function eccentricAnomaly(M: number, e: number): number {
  let E = M;
  for (let i = 0; i < 30; i++) { const d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); E -= d; if (Math.abs(d) < 1e-12) break; }
  return E;
}
/** Heliocentric position [x, y] in AU of a planet t days after J2000, in the plane of its orbit turned by w. */
export function positionAt(p: Planet, t: number): [number, number] {
  const M = ((p.L0 - p.w) * Math.PI) / 180 + (2 * Math.PI * t) / p.T;
  const E = eccentricAnomaly(M, p.e), x = p.a * (Math.cos(E) - p.e), y = p.a * Math.sqrt(1 - p.e * p.e) * Math.sin(E);
  const w = (p.w * Math.PI) / 180;
  return [x * Math.cos(w) - y * Math.sin(w), x * Math.sin(w) + y * Math.cos(w)];
}
