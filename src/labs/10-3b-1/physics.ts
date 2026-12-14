/** 10.3B-1 Capacitance of a parallel-plate capacitor: C = ε·ε0·S/d. */
export const EPS0 = 8.854e-12; // F/m, electric constant

/** Dielectrics that can fill the gap, with their relative permittivity ε. */
export const DIELECTRICS = [
  { id: 'air', eps: 1 },
  { id: 'paraffin', eps: 2.1 },
  { id: 'mica', eps: 6 },
  { id: 'glass', eps: 7 },
] as const;
export type DielId = (typeof DIELECTRICS)[number]['id'];

/** Relative permittivity of a dielectric by its id. */
export const epsOf = (id: DielId): number => DIELECTRICS.find((d) => d.id === id)!.eps;

/** Capacitance of a parallel-plate capacitor, F (S in m², d in m). */
export const capacitance = (eps: number, S: number, d: number): number => (eps * EPS0 * S) / d;

/** Relative permittivity found from a measured capacitance and the same capacitor in air. */
export const epsFrom = (C: number, Cair: number): number => C / Cair;

/** Charge on the plates at voltage U, C. */
export const charge = (C: number, U: number): number => C * U;
