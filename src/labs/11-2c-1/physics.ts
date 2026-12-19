/** 11.2C-1 Time dilation Δt = γΔt₀ and length contraction l = l₀/γ, with the Lorentz factor γ = 1/√(1 − v²/c²) and a light clock. */

/** Speed of light, m/s. */
export const C = 299792458;

/** Lorentz factor γ = 1/√(1 − β²) for β = v/c (0 ≤ β < 1). */
export const gamma = (b: number): number => 1 / Math.sqrt(1 - b * b);

/** Time between two events on the ship, measured by Earth clocks: Δt = γΔt₀. */
export const dilated = (t0: number, b: number): number => gamma(b) * t0;

/** Length of a ship of proper length l₀ measured from Earth: l = l₀/γ. */
export const contracted = (l0: number, b: number): number => l0 / gamma(b);

/** β = v/c from a measured γ: β = √(1 − 1/γ²). */
export const betaFrom = (g: number): number => Math.sqrt(1 - 1 / (g * g));

/** Light clock with mirrors L apart: the photon's path for one tick is 2L on the ship and 2γL seen from Earth. */
export const lightPath = (L: number, b: number): { ship: number; earth: number } => ({ ship: 2 * L, earth: 2 * gamma(b) * L });

/** Sideways shift of the light clock (seen from Earth) during half a tick: v·Δt/2 = γβL. */
export const halfShift = (L: number, b: number): number => gamma(b) * b * L;

/** Ships of different proper length, m. */
export const SHIPS = [
  { id: 's50', kk: 'Шағын кеме, l₀ = 50 м', en: 'Small ship, l₀ = 50 m', l0: 50 },
  { id: 's80', kk: 'Кеме, l₀ = 80 м', en: 'Ship, l₀ = 80 m', l0: 80 },
  { id: 's120', kk: 'Үлкен кеме, l₀ = 120 м', en: 'Large ship, l₀ = 120 m', l0: 120 },
] as const;
