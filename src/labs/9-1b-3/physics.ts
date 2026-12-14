/** 9.1B-3 Kepler's laws: elliptical orbits, equal areas in equal times, T² = a³ (a in AU, T in years). */

/** Planets: semi-major axis a (AU), eccentricity e, sidereal period T (years). */
export const PLANETS = [
  { id: 'mercury', kk: 'Меркурий', en: 'Mercury', a: 0.387, e: 0.2056, T: 0.2408 },
  { id: 'venus', kk: 'Шолпан', en: 'Venus', a: 0.723, e: 0.0068, T: 0.6152 },
  { id: 'earth', kk: 'Жер', en: 'Earth', a: 1.0, e: 0.0167, T: 1.0 },
  { id: 'mars', kk: 'Марс', en: 'Mars', a: 1.524, e: 0.0934, T: 1.8808 },
  { id: 'jupiter', kk: 'Юпитер', en: 'Jupiter', a: 5.203, e: 0.0489, T: 11.862 },
  { id: 'saturn', kk: 'Сатурн', en: 'Saturn', a: 9.537, e: 0.0565, T: 29.457 },
];

/** √(GM☉/1 AU) in km/s: the speed of a circular orbit at 1 AU. */
export const V_EARTH = 29.78;

/** Period from Kepler's third law in years: T = a^{3/2} (a in AU). */
export const period = (a: number): number => a ** 1.5;
/** Kepler's third law ratio T²/a³ (≈ 1 for every planet of the Sun). */
export const ratio = (T: number, a: number): number => (T * T) / (a * a * a);
/** Semi-minor axis: b = a√(1 − e²). */
export const semiMinor = (a: number, e: number): number => a * Math.sqrt(1 - e * e);
/** Perihelion distance r_p = a(1 − e). */
export const perihelion = (a: number, e: number): number => a * (1 - e);
/** Aphelion distance r_a = a(1 + e). */
export const aphelion = (a: number, e: number): number => a * (1 + e);
/** Semi-major axis and eccentricity from the perihelion and aphelion distances. */
export const fromRadii = (rp: number, ra: number): { a: number; e: number } => ({ a: (rp + ra) / 2, e: (ra - rp) / (ra + rp) });

/** Eccentric anomaly E from the mean anomaly M: solves Kepler's equation M = E − e·sin E. */
export function eccentricAnomaly(M: number, e: number): number {
  let E = e < 0.8 ? M : Math.PI;
  for (let i = 0; i < 50; i++) {
    const d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= d;
    if (Math.abs(d) < 1e-12) break;
  }
  return E;
}

/** Position [x, y] (AU) with the Sun at the origin and the perihelion on +x, at mean anomaly M (rad). */
export function position(a: number, e: number, M: number): [number, number] {
  const E = eccentricAnomaly(M, e);
  return [a * (Math.cos(E) - e), semiMinor(a, e) * Math.sin(E)];
}

/** Distance from the Sun at mean anomaly M: r = a(1 − e·cos E). */
export const radius = (a: number, e: number, M: number): number => a * (1 - e * Math.cos(eccentricAnomaly(M, e)));

/** Orbital speed (km/s) at distance r from the Sun: v = √(GM(2/r − 1/a)). */
export const speed = (r: number, a: number): number => V_EARTH * Math.sqrt(2 / r - 1 / a);

/** Area (AU²) swept by the Sun–planet line between mean anomalies M1 and M2, added up from thin triangles. */
export function sweptArea(a: number, e: number, M1: number, M2: number, n = 2000): number {
  let s = 0, [x0, y0] = position(a, e, M1);
  for (let i = 1; i <= n; i++) {
    const [x, y] = position(a, e, M1 + ((M2 - M1) * i) / n);
    s += (x0 * y - x * y0) / 2;
    x0 = x; y0 = y;
  }
  return s;
}

/** Area of the whole ellipse: S = πab. */
export const ellipseArea = (a: number, e: number): number => Math.PI * a * semiMinor(a, e);

/** The ruler division (AU) used for an orbit of semi-major axis a: the smallest of 0,01 … 0,5 AU that is at least a/50. */
export const division = (a: number): number => [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1].find((d) => d >= a / 50 - 1e-9) ?? 1;
