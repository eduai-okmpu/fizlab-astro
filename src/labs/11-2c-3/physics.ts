/** 11.2C-3 Mass–energy equivalence: E₀ = mc², the mass defect Δm of a reaction and the energy E = Δmc² it releases (1 u·c² = 931.5 MeV). */

/** Speed of light, m/s. */
export const C = 299792458;
/** Atomic mass unit, kg. */
export const U_KG = 1.66053907e-27;
/** Energy equivalent of 1 u, MeV. */
export const U_MEV = 931.494;
/** 1 MeV in joules. */
export const MEV_J = 1.602176634e-13;
/** Heat of combustion of coal, J/kg. */
export const COAL = 2.9e7;

/** A particle on the balance: atomic mass in u (6 decimals, as the scale shows it), protons and neutrons for drawing. */
export interface Species { id: string; label: string; m: number; p: number; n: number; kind?: 'e-' | 'e+' | 'gamma' }

export const SPECIES: Record<string, Species> = {
  H1: { id: 'H1', label: '¹H', m: 1.007825, p: 1, n: 0 },
  n: { id: 'n', label: 'n', m: 1.008665, p: 0, n: 1 },
  H2: { id: 'H2', label: '²H', m: 2.014102, p: 1, n: 1 },
  H3: { id: 'H3', label: '³H', m: 3.016049, p: 1, n: 2 },
  He4: { id: 'He4', label: '⁴He', m: 4.002603, p: 2, n: 2 },
  U235: { id: 'U235', label: '²³⁵U', m: 235.04393, p: 92, n: 143 },
  Ba141: { id: 'Ba141', label: '¹⁴¹Ba', m: 140.914411, p: 56, n: 85 },
  Kr92: { id: 'Kr92', label: '⁹²Kr', m: 91.926156, p: 36, n: 56 },
  Ra226: { id: 'Ra226', label: '²²⁶Ra', m: 226.02541, p: 88, n: 138 },
  Rn222: { id: 'Rn222', label: '²²²Rn', m: 222.017578, p: 86, n: 136 },
  em: { id: 'em', label: 'e⁻', m: 0.000549, p: 0, n: 0, kind: 'e-' },
  ep: { id: 'ep', label: 'e⁺', m: 0.000549, p: 0, n: 0, kind: 'e+' },
  g: { id: 'g', label: 'γ', m: 0, p: 0, n: 0, kind: 'gamma' },
};

/** Processes: what goes on the left pan (before) and on the right pan (after). */
export const PROCESSES = [
  { id: 'bind', kk: '⁴He ядросының түзілуі (байланыс энергиясы)', en: 'Forming a ⁴He nucleus (binding energy)', before: ['H1', 'H1', 'n', 'n'], after: ['He4'] },
  { id: 'fusion', kk: 'Термоядролық синтез: ²H + ³H', en: 'Nuclear fusion: ²H + ³H', before: ['H2', 'H3'], after: ['He4', 'n'] },
  { id: 'fission', kk: '²³⁵U ядросының бөлінуі', en: 'Fission of ²³⁵U', before: ['U235', 'n'], after: ['Ba141', 'Kr92', 'n', 'n', 'n'] },
  { id: 'alpha', kk: '²²⁶Ra альфа-ыдырауы', en: 'Alpha decay of ²²⁶Ra', before: ['Ra226'], after: ['Rn222', 'He4'] },
  { id: 'annih', kk: 'Электрон мен позитронның аннигиляциясы', en: 'Annihilation of an electron and a positron', before: ['em', 'ep'], after: ['g', 'g'] },
] as const;

/** Total mass, u, of a list of species ids. */
export const total = (ids: readonly string[]): number => ids.reduce((s, id) => s + SPECIES[id].m, 0);

/** Mass defect Δm = m(before) − m(after), u, rounded to the scale's 6 decimals. */
export const defect = (before: readonly string[], after: readonly string[]): number => Math.round((total(before) - total(after)) * 1e6) / 1e6;

/** Energy, MeV, released when the mass Δm (u) disappears: E = Δm·931.5 MeV. */
export const energyMeV = (dm: number): number => dm * U_MEV;

/** Rest energy E₀ = mc², J, of a mass m kg. */
export const restEnergy = (m: number): number => m * C * C;

/** Energy, J, released when `mass` kg of the starting matter reacts, losing the share dm/m0 of its mass. */
export const energyPerMass = (dm: number, m0: number, mass: number): number => (dm / m0) * mass * C * C;

/** Mass of coal, kg, that gives the same heat E (J) when it burns. */
export const coalFor = (E: number): number => E / COAL;
