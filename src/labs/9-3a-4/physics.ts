/** 9.3A-4 Jet propulsion: a rocket in free space throws out its fuel in portions. */

/** Speed after all fuel m leaves at once with speed u relative to the rocket: v = mu / M₀. */
export const burst = (M0: number, m: number, u: number): number => (m * u) / M0;

/** Speed after the fuel leaves in n equal portions (each at speed u relative to the rocket). */
export function portions(M0: number, m: number, u: number, n: number): number {
  const dm = m / n;
  let v = 0;
  for (let i = 0; i < n; i++) v += (dm * u) / (M0 - i * dm);
  return v;
}

/** Tsiolkovsky's formula for a smooth burn: v = u·ln(M₀/M). */
export const tsiolkovsky = (M0: number, m: number, u: number): number => u * Math.log(M0 / (M0 - m));

/** Momentum of the rocket and of the gas thrown out in one portion is equal and opposite. */
export const recoil = (M: number, dm: number, u: number): number => (dm * u) / M;

export const DRY = 1000; // kg, rocket without fuel
