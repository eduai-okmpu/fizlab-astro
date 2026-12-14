/** 9.2A-6 The law of universal gravitation: F = G·m₁m₂/r² for lead spheres of real masses. */

/** Gravitational constant, N·m²/kg². */
export const G = 6.674e-11;
/** Density of lead, kg/m³. */
export const RHO_PB = 11340;
/** Mass (kg) and radius (m) of the Earth. */
export const EARTH = { m: 5.972e24, r: 6.371e6 };
/** Mass of the Moon (kg) and its mean distance from the Earth (m). */
export const MOON = { m: 7.35e22, d: 3.844e8 };

/** Gravitational attraction of two bodies: F = G·m₁m₂/r². */
export const force = (m1: number, m2: number, r: number): number => (G * m1 * m2) / (r * r);
/** Radius of a solid sphere of mass m and density ρ: R = ∛(3m/4πρ). */
export const radiusOf = (m: number, rho = RHO_PB): number => Math.cbrt((3 * m) / (4 * Math.PI * rho));
/** Gravitational constant from a measurement: G = F·r²/(m₁m₂). */
export const gFrom = (F: number, r: number, m1: number, m2: number): number => (F * r * r) / (m1 * m2);
/** Free-fall acceleration on the surface of a body: g = GM/R². */
export const surfaceG = (M: number, R: number): number => (G * M) / (R * R);
/** Splits v into a mantissa 1 ≤ |a| < 10 and a power of ten: v = a·10ⁿ. */
export function sci(v: number): [number, number] {
  if (v === 0) return [0, 0];
  let n = Math.floor(Math.log10(Math.abs(v)));
  let a = v / 10 ** n;
  if (Math.abs(a) >= 9.995) { a /= 10; n += 1; }
  return [a, n];
}
