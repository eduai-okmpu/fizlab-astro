/** 10.1E-3 Rocket motion: jet propulsion and Tsiolkovsky's formula. */

export const G = 9.8; // m/s²
/** Dry mass of the rocket (without fuel), kg. */
export const DRY = 1000;
/** Fuel burnt per second, kg/s. */
export const RATE = 100;

/** Tsiolkovsky's formula: speed gained in free space, m/s, for exhaust speed u, start mass m0 and end mass m. */
export const tsiolkovsky = (u: number, m0: number, m: number): number => u * Math.log(m0 / m);

/** Time to burn the fuel mf at rate mu, s. */
export const burnTime = (mf: number, mu: number = RATE): number => mf / mu;

/** Thrust (reaction force of the jet), N. */
export const thrust = (u: number, mu: number = RATE): number => mu * u;

/** Speed during the burn at time t (fired straight up against gravity g; g = 0 in space), m/s. */
export const speedAt = (t: number, u: number, m0: number, mu: number = RATE, g = G): number => u * Math.log(m0 / (m0 - mu * t)) - g * t;

/** Height during the burn at time t, m (no air resistance). */
export function heightAt(t: number, u: number, m0: number, mu: number = RATE, g = G): number {
  const a = mu / m0, s = 1 - a * t;
  return (u / a) * (s * Math.log(s) - s + 1) - (g * t * t) / 2;
}

/** Speed at the end of the burn: Tsiolkovsky's speed less g·t_b. */
export const finalSpeed = (u: number, mf: number, g = G, dry = DRY, mu = RATE): number => tsiolkovsky(u, dry + mf, dry) - g * burnTime(mf, mu);
