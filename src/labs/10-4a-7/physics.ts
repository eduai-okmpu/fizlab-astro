/** 10.4A-7 Gouy balance: a rod half in the field of an electromagnet is pulled in (paramagnet, ferromagnet) or pushed out (diamagnet); F = χ·A·B²/(2μ0). */
export const MU0 = 4e-7 * Math.PI;
export const G = 9.81;
export const AREA = 0.25e-4; // m², cross-section of the sample rods
export const CAPACITY = 200e3; // mg, the balance overloads above this

/** Samples with their volume susceptibility χ (SI); iron is ferromagnetic. */
export const SAMPLES = [
  { id: 'bi', kk: 'Висмут', en: 'Bismuth', chi: -1.66e-4, color: '#c9b8c9' },
  { id: 'cu', kk: 'Мыс', en: 'Copper', chi: -9.6e-6, color: '#d08a5a' },
  { id: 'c', kk: 'Графит', en: 'Graphite', chi: -1.6e-5, color: '#5c6068' },
  { id: 'al', kk: 'Алюминий', en: 'Aluminium', chi: 2.2e-5, color: '#d5d9df' },
  { id: 'pt', kk: 'Платина', en: 'Platinum', chi: 2.79e-4, color: '#e6e8ec' },
  { id: 'fe', kk: 'Темір', en: 'Iron', chi: Infinity, color: '#8d939e' },
];

export type Kind = 'dia' | 'para' | 'ferro';

/** Kind of magnetic material from its susceptibility. */
export const kind = (chi: number): Kind => (chi < 0 ? 'dia' : chi > 1 ? 'ferro' : 'para');

/** Relative permeability μ = 1 + χ (for a ferromagnet, thousands). */
export const permeability = (chi: number): number => (Number.isFinite(chi) ? 1 + chi : 5000);

/** Force on the rod, N, positive downward (into the field). A ferromagnet is pulled with the full magnetic pressure A·B²/(2μ0). */
export const gouyForce = (chi: number, B: number, A = AREA): number => (Math.min(chi, 1) * A * B * B) / (2 * MU0);

/** Change of the balance reading, mg (rounded to 0.1 mg). */
export const balanceShift = (chi: number, B: number): number => Math.round((gouyForce(chi, B) / G) * 1e6 * 10) / 10;

/** Susceptibility found from a measured shift Δm (mg) at field B (T). */
export const chiFrom = (dm: number, B: number, A = AREA): number => (2 * MU0 * (dm * 1e-6) * G) / (A * B * B);
