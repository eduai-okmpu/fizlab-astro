/** 8.1-7 Diffusion and Brownian motion: molecules move faster and mix sooner when the gas is hotter. */
export const R = 8.314; // J/(mol·K)
export const M_N2 = 0.028; // kg/mol, nitrogen

/** Root-mean-square speed of gas molecules, m/s: v = √(3RT/M). */
export const rmsSpeed = (T: number, M = M_N2): number => Math.sqrt((3 * R * T) / M);

/** Kelvin from degrees Celsius. */
export const toKelvin = (t: number): number => t + 273.15;

/** In a gas at constant pressure the diffusion coefficient grows as T^(3/2); ratio to T0. */
export const diffusionRatio = (T: number, T0 = 300): number => (T / T0) ** 1.5;

/** Model speed, px/s, of a molecule on the screen at temperature T (scaled like the real speed). */
export const modelSpeed = (T: number, v300 = 100): number => v300 * Math.sqrt(T / 300);

/** Model mean free path, px: at constant pressure it grows in proportion to T. */
export const modelFreePath = (T: number, l300 = 8): number => (l300 * T) / 300;

/** Share of the particles flagged `red` that are right of x = mid. */
export function mixedShare(xs: number[], red: boolean[], mid: number): number {
  let n = 0, k = 0;
  xs.forEach((x, i) => { if (red[i]) { n++; if (x > mid) k++; } });
  return n ? k / n : 0;
}

/** Root-mean-square speed of a Brownian particle of mass m, kg, at T: v = √(3kT/m). */
export const brownSpeed = (T: number, m: number): number => Math.sqrt((3 * 1.380649e-23 * T) / m);
