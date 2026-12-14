/**
 * 10.3A-5 A slab between charged, isolated parallel plates (the charge on the
 * plates stays the same). In the air gaps E = E₀ = σ/ε₀; inside a dielectric
 * E = E₀/ε; inside a conductor E = 0. Bound (or induced) charge density on the
 * slab faces: σ' = σ(1 − 1/ε).
 */
export const EPS0 = 8.8541878128e-12; // F/m
export const E0 = 50e3; // V/m, field between the plates without a slab
export const GAP = 0.1; // m, distance between the plates
export const SLAB = 0.04; // m, slab thickness

export interface Material { key: string; kk: string; en: string; eps: number }
export const MATERIALS: Material[] = [
  { key: 'paraffin', kk: 'Парафин', en: 'Paraffin', eps: 2.1 },
  { key: 'ebonite', kk: 'Эбонит', en: 'Ebonite', eps: 2.7 },
  { key: 'mica', kk: 'Слюда', en: 'Mica', eps: 6 },
  { key: 'glass', kk: 'Шыны', en: 'Glass', eps: 7 },
  { key: 'metal', kk: 'Металл (өткізгіш)', en: 'Metal (conductor)', eps: Infinity },
];

/** Field inside the slab, V/m. */
export const fieldIn = (e0: number, eps: number) => (Number.isFinite(eps) ? e0 / eps : 0);

/** Surface density of the plates' charge, C/m². */
export const plateDensity = (e0: number) => EPS0 * e0;

/** Bound (dielectric) or induced (conductor) charge density on the slab faces, C/m². */
export const boundDensity = (sigma: number, eps: number) => (Number.isFinite(eps) ? sigma * (1 - 1 / eps) : sigma);

/** Voltage between the plates with a slab of thickness t inside (t = 0 without it), V. */
export const voltage = (e0: number, d: number, t: number, eps: number) => e0 * (d - t) + fieldIn(e0, eps) * t;

/** Relative permittivity from the two fields. */
export const epsFrom = (e0: number, e: number) => e0 / e;
