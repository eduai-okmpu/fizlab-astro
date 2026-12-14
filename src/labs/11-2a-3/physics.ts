/** 11.2A-3 Young's double-slit experiment: I(x) = cos²(πdx/λL)·sinc²(πax/λL), fringe spacing Δx = λL/d. x, d, a in mm, L in m, λ in nm. */

/** Light sources (the filter's wavelength is chosen at random when the lab opens). */
export const SOURCES = [
  { id: 'red', kk: 'Қызыл лазер', en: 'Red laser', nm: 650 },
  { id: 'green', kk: 'Жасыл лазер', en: 'Green laser', nm: 532 },
  { id: 'blue', kk: 'Көк лазер', en: 'Blue laser', nm: 450 },
  { id: 'violet', kk: 'Күлгін лазер', en: 'Violet laser', nm: 405 },
  { id: 'filter', kk: 'Шам + белгісіз сүзгі', en: 'Lamp + unknown filter', nm: 0 },
] as const;

/** Width of each slit, mm. */
export const SLIT_A = 0.03;

const sinc2 = (x: number) => (Math.abs(x) < 1e-9 ? 1 : (Math.sin(x) / x) ** 2);
const phase = (x: number, nm: number, L: number) => (Math.PI * x) / (nm * 1e-6 * L * 1000);

/** Relative intensity at x mm on the screen. */
export const intensity = (x: number, d: number, nm: number, L: number, a = SLIT_A): number => Math.cos(phase(x, nm, L) * d) ** 2 * sinc2(phase(x, nm, L) * a);

/** Envelope from the width of one slit. */
export const envelope = (x: number, nm: number, L: number, a = SLIT_A): number => sinc2(phase(x, nm, L) * a);

/** Fringe spacing Δx = λL/d, mm. */
export const spacing = (nm: number, d: number, L: number): number => (nm * 1e-6 * L * 1000) / d;

/** Wavelength from a measured fringe spacing: λ = dΔx/L, nm. */
export const lambdaFrom = (dx: number, d: number, L: number): number => (dx * d) / (L * 1000) * 1e6;

/** Path difference of the two waves at x mm on the screen, nm: Δ = d·x/L. */
export const pathDiff = (x: number, d: number, L: number): number => ((d * x) / (L * 1000)) * 1e6;

/** A random filter wavelength, nm (whole numbers, 480…640). */
export const randomNm = (r = Math.random()): number => Math.round(480 + r * 160);
