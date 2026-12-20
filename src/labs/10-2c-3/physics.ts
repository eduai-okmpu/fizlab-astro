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

/** Instrument scales: thermometer (K), manometer (kPa) and the volume scale on the cylinder (L). */
export const SCALES = {
  T: { min: 260, max: 480, minor: 2, major: 20 },
  p: { max: 400, minor: 5, major: 50 },
  V: { max: 2.5, minor: 0.05, major: 0.5 },
};

/**
 * Work of the gas, J, worked out from the readings after the process (V₂ in L,
 * p₂ in kPa) and the known starting state: 0, p₁ΔV, νRT₁·ln(V₂/V₁) or
 * 3/2·(p₁V₁ − p₂V₂) for the adiabatic process.
 */
export function workFrom(proc: Process, V2L: number, p2kPa: number, nu = NU, T = T0, V = V0): number {
  const p1 = pressure(T, V, nu), V2 = V2L / 1000;
  if (proc === 'V') return 0;
  if (proc === 'p') return p1 * (V2 - V);
  if (proc === 'T') return p1 * V * Math.log(V2 / V);
  return 1.5 * (p1 * V - p2kPa * 1000 * V2);
}

/** Change of internal energy, J, from the thermometer reading T₂ (K). */
export const deltaUFrom = (T2: number, nu = NU, T = T0): number => deltaU(T2 - T, nu);

/** Share of the heat that goes into internal energy, ΔU/Q: 1, 3/5 and 0 for the isochoric, isobaric and isothermal processes. */
export const shareU = (proc: Process): number => (proc === 'V' ? 1 : proc === 'p' ? 0.6 : proc === 'T' ? 0 : NaN);
