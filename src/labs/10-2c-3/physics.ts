/**
 * 10.2C-3 The first law of thermodynamics, Q = ΔU + A, for a monatomic ideal
 * gas (U = 3/2·νRT) in four processes: isochoric, isobaric, isothermal and
 * adiabatic. A is the work done BY the gas.
 */
export const R = 8.314; // J/(mol·K)
export const NU = 0.05; // mol
export const T0 = 300; // K
export const V0 = 1e-3; // m³ (1 L)

export type Process = 'V' | 'p' | 'T' | 'Q';
export interface State { T: number; V: number; p: number; Q: number; A: number; dU: number }

/** Pressure of the gas, Pa: p = νRT/V. */
export const pressure = (T: number, V: number, nu = NU): number => (nu * R * T) / V;
/** Internal energy change of a monatomic gas, J: ΔU = 3/2·νRΔT. */
export const deltaU = (dT: number, nu = NU): number => 1.5 * nu * R * dT;

/**
 * State after the process. E is the heat given to the gas (isochoric,
 * isobaric, isothermal) or the work done ON the gas (adiabatic), J.
 */
export function after(proc: Process, E: number, nu = NU, T = T0, V = V0): State {
  const nR = nu * R;
  if (proc === 'V') { const dT = E / (1.5 * nR); return { T: T + dT, V, p: pressure(T + dT, V, nu), Q: E, A: 0, dU: E }; }
  if (proc === 'p') { const dT = E / (2.5 * nR), T2 = T + dT, V2 = (V * T2) / T; return { T: T2, V: V2, p: pressure(T, V, nu), Q: E, A: nR * dT, dU: 1.5 * nR * dT }; }
  if (proc === 'T') { const V2 = V * Math.exp(E / (nR * T)); return { T, V: V2, p: pressure(T, V2, nu), Q: E, A: E, dU: 0 }; }
  const T2 = T + E / (1.5 * nR), V2 = V * (T / T2) ** 1.5;
  return { T: T2, V: V2, p: pressure(T2, V2, nu), Q: 0, A: -E, dU: E };
}

/** Points (V in L, p in kPa) along the process path, for the p–V diagram. */
export function path(proc: Process, E: number, n = 40): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) { const s = after(proc, (E * i) / n); pts.push([s.V * 1000, s.p / 1000]); }
  return pts;
}
