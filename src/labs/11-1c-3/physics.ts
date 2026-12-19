/** 11.1C-3 Polarisation of 3 cm waves: a transmitting horn (E vertical), a wire grid and a receiving horn that turns about the beam. */
export const I0 = 90; // µA, detector current with the horns lined up and no grid
/** Ranges of the microammeter, µA. */
export const RANGES = [
  { max: 10, minor: 0.2, major: 2, digits: 0 },
  { max: 30, minor: 0.5, major: 5, digits: 0 },
  { max: 100, minor: 2, major: 20, digits: 0 },
] as const;

const rad = (d: number) => (d * Math.PI) / 180;

/** Malus's law for the receiver alone: I = I₀cos²φ. */
export const malus = (phiDeg: number, i0 = I0): number => i0 * Math.cos(rad(phiDeg)) ** 2;

/** Share of the field amplitude a wire grid lets through: only the part across the wires, |sin β| (β between E and the wires). */
export const gridPass = (betaDeg: number): number => Math.abs(Math.sin(rad(betaDeg)));

/** Direction of E after the grid, deg from the vertical (across the wires). */
export const afterGrid = (betaDeg: number): number => betaDeg + 90;

/** Detector current, µA: with no grid I₀cos²φ; with a grid at β, I₀·sin²β·cos²(φ − β − 90°). */
export const received = (phiDeg: number, grid: boolean, betaDeg = 0, i0 = I0): number =>
  grid ? i0 * gridPass(betaDeg) ** 2 * Math.cos(rad(phiDeg - afterGrid(betaDeg))) ** 2 : malus(phiDeg, i0);

/** Field amplitude (share of E₀) reaching the receiver and its direction (deg from vertical). */
export const field = (grid: boolean, betaDeg = 0): { a: number; dir: number } => (grid ? { a: gridPass(betaDeg), dir: afterGrid(betaDeg) } : { a: 1, dir: 0 });
