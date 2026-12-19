/** 11.3C-4 Nuclear reactions and conservation laws: mass number and charge are conserved; the energy yield Q = (Σm before − Σm after)·c². */
import { MASS, qValue, U_MEV } from '../_lib/R-nuclear11.ts';
export { U_MEV };

/** A particle in a reaction: mass key, symbol, Z, A and how many of it (default 1). */
export interface Part { k: string; s: string; Z: number; A: number; n?: number }
const P = (k: string, s: string, Z: number, A: number, n = 1): Part => ({ k, s, Z, A, n });
const n = P('n', 'n', 0, 1), p = P('H1', 'p', 1, 1), a = P('He4', 'He', 2, 4);

/** Famous reactions; `x` is the index (in `out`) of the particle the student must find. */
export const REACTIONS = [
  { id: 'rutherford', year: 1919, kk: 'Резерфорд: алғашқы жасанды ядролық реакция', en: 'Rutherford: the first artificial nuclear reaction', in: [P('N14', 'N', 7, 14), a], out: [P('O17', 'O', 8, 17), p], x: 1 },
  { id: 'chadwick', year: 1932, kk: 'Чедвик: нейтронның ашылуы', en: 'Chadwick: the discovery of the neutron', in: [P('Be9', 'Be', 4, 9), a], out: [P('C12', 'C', 6, 12), n], x: 1 },
  { id: 'cockcroft', year: 1932, kk: 'Кокрофт пен Уолтон: үдеткіштегі протондар', en: 'Cockcroft and Walton: protons from an accelerator', in: [P('Li7', 'Li', 3, 7), p], out: [a, a], x: 1 },
  { id: 'joliot', year: 1934, kk: 'Жолио-Кюри: жасанды радиоактивтілік', en: 'Joliot-Curie: artificial radioactivity', in: [P('Al27', 'Al', 13, 27), a], out: [P('P30', 'P', 15, 30), n], x: 0 },
  { id: 'activation', year: 1934, kk: 'Нейтрондармен активтендіру', en: 'Activation by neutrons', in: [P('Al27', 'Al', 13, 27), n], out: [P('Na24', 'Na', 11, 24), a], x: 0 },
  { id: 'tritium', year: 1939, kk: 'Литийден тритий алу', en: 'Making tritium from lithium', in: [P('Li6', 'Li', 3, 6), n], out: [P('H3', 'H', 1, 3), a], x: 0 },
  { id: 'fission', year: 1939, kk: 'Уран-235 ядросының бөлінуі', en: 'Fission of uranium-235', in: [P('U235', 'U', 92, 235), n], out: [P('Ba141', 'Ba', 56, 141), P('Kr92', 'Kr', 36, 92), P('n', 'n', 0, 1, 3)], x: 1 },
  { id: 'fusion', year: 1952, kk: 'Дейтерий мен тритийдің синтезі', en: 'Fusion of deuterium and tritium', in: [P('H2', 'H', 1, 2), P('H3', 'H', 1, 3)], out: [a, n], x: 1 },
];
export type Reaction = (typeof REACTIONS)[number];

/** Total mass number of a list of particles. */
export const sumA = (ps: Part[]): number => ps.reduce((s, q) => s + q.A * (q.n ?? 1), 0);
/** Total charge number. */
export const sumZ = (ps: Part[]): number => ps.reduce((s, q) => s + q.Z * (q.n ?? 1), 0);
/** Atomic masses of the particles, each repeated n times, u. */
export const masses = (ps: Part[]): number[] => ps.flatMap((q) => Array(q.n ?? 1).fill(MASS[q.k]));
/** Mass of one particle, u. */
export const mass = (q: Part): number => MASS[q.k];
/** A and Z of the unknown particle, found from the conservation laws. */
export function unknown(r: Reaction): { A: number; Z: number } {
  const known = r.out.filter((_, i) => i !== r.x), cnt = r.out[r.x].n ?? 1;
  return { A: (sumA(r.in) - sumA(known)) / cnt, Z: (sumZ(r.in) - sumZ(known)) / cnt };
}
/** Energy yield of the reaction, MeV (> 0: energy is released). */
export const qOf = (r: Reaction): number => qValue(masses(r.in), masses(r.out));

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUB = '₀₁₂₃₄₅₆₇₈₉';
const digits = (v: number, set: string) => String(v).split('').map((d) => set[Number(d)]).join('');
/** A nuclide written with its mass number up and charge number down, e.g. ¹⁴₇N; a neutron is ¹₀n. */
export const label = (q: Part): string => `${(q.n ?? 1) > 1 ? q.n : ''}${digits(q.A, SUP)}${digits(q.Z, SUB)}${q.s}`;

// —— measuring Q from the ranges of the two α particles (cloud chamber) ——
/** Rest energies, MeV, from the atomic masses. */
const E0 = (k: string): number => MASS[k] * U_MEV;
/** Reactions whose two products are α particles: target, beam, symbols for the screen. */
export const MEAS = [
  { id: 'li7p', target: 'Li7', beam: 'H1', tA: 7, bA: 1, bZ: 1, bs: 'p', kk: '⁷Li + p → 2α (Кокрофт пен Уолтон, 1932)', en: '⁷Li + p → 2α (Cockcroft and Walton, 1932)' },
  { id: 'li6d', target: 'Li6', beam: 'H2', tA: 6, bA: 2, bZ: 1, bs: 'd', kk: '⁶Li + d → 2α (Олифант, 1933)', en: '⁶Li + d → 2α (Oliphant, 1933)' },
] as const;
export type Meas = (typeof MEAS)[number];
/** Q of a measured reaction from the mass defect, MeV. */
export const qMass = (m: Meas): number => qValue([MASS[m.target], MASS[m.beam]], [MASS.He4, MASS.He4]);
/** Range of an α particle of energy E (MeV) in air at normal pressure, cm (Geiger's rule R = 0.31·E^1.5). */
export const rangeOf = (E: number): number => 0.31 * E ** 1.5;
/** Energy of an α particle from its range R (cm) in air, MeV: E = (R/0.31)^(2/3). */
export const energyOf = (R: number): number => (R / 0.31) ** (2 / 3);
/** Q measured from the two α energies and the beam energy T: Q = E₁ + E₂ − T, MeV. */
export const qMeasured = (E1: number, E2: number, T: number): number => E1 + E2 - T;
/**
 * Non-relativistic kinematics of beam (energy T, MeV) + target at rest → α + α.
 * phi is the emission angle in the centre-of-mass frame (rad, from the beam).
 * Returns the lab energies (MeV) and directions (rad) of both α particles; E₁ + E₂ = T + Q.
 */
export function alphas(m: Meas, T: number, phi: number): { E: [number, number]; dir: [number, number] } {
  const mb = E0(m.beam), mt = E0(m.target), M = mb + mt, ma = M / 2, Q = qMass(m);
  const V = Math.sqrt(2 * mb * T) / M, Es = ((T * mt) / M + Q) / 2, vs = Math.sqrt((2 * Es) / ma);
  const u = [[V + vs * Math.cos(phi), vs * Math.sin(phi)], [V - vs * Math.cos(phi), -vs * Math.sin(phi)]];
  return { E: u.map(([x, y]) => (ma * (x * x + y * y)) / 2) as [number, number], dir: u.map(([x, y]) => Math.atan2(y, x)) as [number, number] };
}
