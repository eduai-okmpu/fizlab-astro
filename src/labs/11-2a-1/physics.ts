/** 11.2A-1 Observing interference (two slits), diffraction (one slit) and polarisation (two polaroids). Lengths in mm, wavelength in nm. */

export const L_MM = 1000; // slits to screen, mm
export const SLIT_W = 0.04; // width of each of the two slits, mm

/** Light sources: wavelength nm (0 = white lamp). */
export const SOURCES = [
  { id: 'red', kk: 'Қызыл лазер (650 нм)', en: 'Red laser (650 nm)', nm: 650 },
  { id: 'green', kk: 'Жасыл лазер (532 нм)', en: 'Green laser (532 nm)', nm: 532 },
  { id: 'violet', kk: 'Күлгін лазер (405 нм)', en: 'Violet laser (405 nm)', nm: 405 },
  { id: 'white', kk: 'Ақ жарық шамы', en: 'White lamp', nm: 0 },
] as const;

/** What the student may see on the screen. */
export const SEEN = [
  { id: 'eq', kk: 'Бірдей қашықтықтағы көп жарық және күңгірт жолақтар', en: 'Many equally spaced bright and dark fringes' },
  { id: 'wide', kk: 'Ортада кең жарық жолақ, екі жағында әлсіз тар жолақтар', en: 'A wide bright centre with weak narrow fringes at the sides' },
  { id: 'colour', kk: 'Ортасы ақ, шеттері түрлі түсті жолақтар', en: 'A white centre with coloured fringes' },
  { id: 'bright', kk: 'Жолақсыз жарық дақ, жарықтығы толық', en: 'A bright spot, no fringes, full brightness' },
  { id: 'dim', kk: 'Жолақсыз, әлсіреген жарық', en: 'Weakened light, no fringes' },
  { id: 'dark', kk: 'Жарық өтпейді дерлік', en: 'Almost no light gets through' },
] as const;

/** Single-slit factor (sin x / x)². */
export const sinc2 = (x: number): number => (Math.abs(x) < 1e-9 ? 1 : (Math.sin(x) / x) ** 2);

export type Mode = 'two' | 'one' | 'pol';

/** Two slits d mm apart (each SLIT_W wide): relative intensity at x mm on a screen L mm away. */
export const twoSlits = (x: number, d: number, nm: number, L = L_MM, a = SLIT_W): number => {
  const k = (Math.PI * x) / (nm * 1e-6 * L);
  return Math.cos(k * d) ** 2 * sinc2(k * a);
};

/** One slit a mm wide: relative intensity at x mm. */
export const oneSlit = (x: number, a: number, nm: number, L = L_MM): number => sinc2((Math.PI * a * x) / (nm * 1e-6 * L));

/** Fringe spacing Δx = λL/d, mm. */
export const spacing = (nm: number, d: number, L = L_MM): number => (nm * 1e-6 * L) / d;

/** Width of the central diffraction maximum 2λL/a, mm. */
export const centralWidth = (nm: number, a: number, L = L_MM): number => (2 * nm * 1e-6 * L) / a;

/** Malus's law: share of polarised light through an analyser turned by φ degrees. */
export const malus = (deg: number): number => Math.cos((deg * Math.PI) / 180) ** 2;

/** The right description of the screen for a set-up. */
export function seen(mode: Mode, nm: number, angle: number): (typeof SEEN)[number]['id'] {
  if (mode === 'pol') { const k = malus(angle); return k > 0.85 ? 'bright' : k < 0.05 ? 'dark' : 'dim'; }
  if (nm === 0) return 'colour';
  return mode === 'two' ? 'eq' : 'wide';
}

/** Wavelength, nm, from the length l mm of N fringe spacings with slits d mm apart: λ = (l/N)·d/L. */
export const lambdaFromFringes = (l: number, N: number, d: number, L = L_MM): number => ((l / N) * d * 1e6) / L;

/** Wavelength, nm, from the width l mm of the central band behind a slit a mm wide: λ = a·l/(2L). */
export const lambdaFromCentral = (l: number, a: number, L = L_MM): number => (a * l * 1e6) / (2 * L);
