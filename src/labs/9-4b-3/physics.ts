/** 9.4B-3 Mass defect and binding energy from real atomic masses: Δm = Z·m(¹H) + N·mₙ − M, E = Δm·c². */
export const M_H = 1.00782503; // u, hydrogen-1 atom (proton + electron)
export const M_N = 1.00866492; // u, neutron
export const U_MEV = 931.494; // MeV per u (energy equivalent of 1 u)
export const U_KG = 1.66054e-27; // kg

/** Atomic masses of real nuclides, u (AME2020, rounded to 6 decimals). */
export const ISOTOPES = [
  { id: 'H-2', kk: 'Дейтерий', en: 'Deuterium', Z: 1, A: 2, M: 2.014102 },
  { id: 'H-3', kk: 'Тритий', en: 'Tritium', Z: 1, A: 3, M: 3.016049 },
  { id: 'He-3', kk: 'Гелий-3', en: 'Helium-3', Z: 2, A: 3, M: 3.016029 },
  { id: 'He-4', kk: 'Гелий-4', en: 'Helium-4', Z: 2, A: 4, M: 4.002603 },
  { id: 'Li-7', kk: 'Литий-7', en: 'Lithium-7', Z: 3, A: 7, M: 7.016003 },
  { id: 'C-12', kk: 'Көміртек-12', en: 'Carbon-12', Z: 6, A: 12, M: 12.0 },
  { id: 'O-16', kk: 'Оттек-16', en: 'Oxygen-16', Z: 8, A: 16, M: 15.994915 },
  { id: 'Al-27', kk: 'Алюминий-27', en: 'Aluminium-27', Z: 13, A: 27, M: 26.981538 },
  { id: 'Ca-40', kk: 'Кальций-40', en: 'Calcium-40', Z: 20, A: 40, M: 39.962591 },
  { id: 'Fe-56', kk: 'Темір-56', en: 'Iron-56', Z: 26, A: 56, M: 55.934936 },
  { id: 'Ni-62', kk: 'Никель-62', en: 'Nickel-62', Z: 28, A: 62, M: 61.928345 },
  { id: 'Ag-107', kk: 'Күміс-107', en: 'Silver-107', Z: 47, A: 107, M: 106.905092 },
  { id: 'Ba-138', kk: 'Барий-138', en: 'Barium-138', Z: 56, A: 138, M: 137.905247 },
  { id: 'Au-197', kk: 'Алтын-197', en: 'Gold-197', Z: 79, A: 197, M: 196.966570 },
  { id: 'Pb-208', kk: 'Қорғасын-208', en: 'Lead-208', Z: 82, A: 208, M: 207.976652 },
  { id: 'U-235', kk: 'Уран-235', en: 'Uranium-235', Z: 92, A: 235, M: 235.043930 },
  { id: 'U-238', kk: 'Уран-238', en: 'Uranium-238', Z: 92, A: 238, M: 238.050788 },
];

/** Mass of the separate parts, u: Z hydrogen atoms and N neutrons (electron masses cancel). */
export const partsMass = (Z: number, A: number): number => Z * M_H + (A - Z) * M_N;
/** Mass defect, u: Δm = Z·m(¹H) + N·mₙ − M(atom). */
export const massDefect = (Z: number, A: number, M: number): number => partsMass(Z, A) - M;
/** Binding energy, MeV: E = Δm·c² = Δm·931.5 MeV/u. */
export const bindingEnergy = (Z: number, A: number, M: number): number => massDefect(Z, A, M) * U_MEV;
/** Binding energy per nucleon, MeV. */
export const perNucleon = (Z: number, A: number, M: number): number => bindingEnergy(Z, A, M) / A;
/** Binding energy in joules from a mass defect in u: E = Δm·c². */
export const joules = (dmU: number): number => dmU * U_KG * 2.998e8 ** 2;
