/** 11.1A-1 A mass on a spring: harmonic motion x = A cos ωt, period, speed and energy. */
export const G = 9.8; // m/s²

/** Stiffnesses of the three springs, N/m. */
export const SPRINGS = [10, 20, 40] as const;
/** Masses of the loads, kg. */
export const MASSES = [0.1, 0.2, 0.3, 0.4] as const;

/** Angular frequency ω = √(k/m), rad/s. */
export const omega = (m: number, k: number): number => Math.sqrt(k / m);

/** Period T = 2π√(m/k), s. */
export const period = (m: number, k: number): number => 2 * Math.PI * Math.sqrt(m / k);

/** Displacement x(t) = A cos ωt after release from x = A, same units as A. */
export const position = (A: number, m: number, k: number, t: number): number => A * Math.cos(omega(m, k) * t);

/** Velocity v(t) = −Aω sin ωt, units of A per second. */
export const velocity = (A: number, m: number, k: number, t: number): number => -A * omega(m, k) * Math.sin(omega(m, k) * t);

/** Largest speed v_max = Aω, m/s (A in m). */
export const vmax = (A: number, m: number, k: number): number => A * omega(m, k);

/** Total energy of the oscillation E = kA²/2, J (A in m). */
export const energy = (k: number, A: number): number => (k * A * A) / 2;

/** Static stretch of the spring Δl = mg/k, m. */
export const stretch = (m: number, k: number): number => (m * G) / k;

/** Stiffness from a measured period: k = 4π²m/T², N/m. */
export const kFromPeriod = (m: number, T: number): number => (4 * Math.PI * Math.PI * m) / (T * T);
