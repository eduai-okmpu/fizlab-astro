/** 11.3B-1 Continuous and line spectra: real emission lines of H, He, Na, Hg and Ne (nm, relative brightness), a lamp's continuous spectrum and sodium absorption. */

export type Line = { nm: number; I: number };
/** Visible emission lines of gases (NIST wavelengths in air, rounded to 0.01 nm). */
export const GASES: Record<string, Line[]> = {
  H: [{ nm: 656.28, I: 1 }, { nm: 486.13, I: 0.6 }, { nm: 434.05, I: 0.35 }, { nm: 410.17, I: 0.2 }],
  He: [{ nm: 706.52, I: 0.5 }, { nm: 667.82, I: 0.6 }, { nm: 587.56, I: 1 }, { nm: 501.57, I: 0.5 }, { nm: 492.19, I: 0.25 }, { nm: 471.31, I: 0.3 }, { nm: 447.15, I: 0.6 }],
  Na: [{ nm: 589.0, I: 1 }, { nm: 589.59, I: 0.9 }, { nm: 568.82, I: 0.15 }, { nm: 615.42, I: 0.15 }, { nm: 498.28, I: 0.1 }],
  Hg: [{ nm: 404.66, I: 0.6 }, { nm: 407.78, I: 0.2 }, { nm: 435.83, I: 1 }, { nm: 491.6, I: 0.12 }, { nm: 546.07, I: 1 }, { nm: 576.96, I: 0.6 }, { nm: 579.07, I: 0.6 }],
  Ne: [540.06, 585.25, 588.19, 594.48, 597.55, 603.0, 607.43, 609.62, 614.31, 616.36, 621.73, 626.65, 630.48, 633.44, 638.3, 640.22, 650.65, 659.9, 692.95, 703.24]
    .map((nm) => ({ nm, I: nm === 585.25 || nm === 640.22 ? 1 : nm === 540.06 ? 0.3 : 0.55 })),
};
export const ELEMENTS = ['H', 'He', 'Na', 'Hg', 'Ne'] as const;
export type El = (typeof ELEMENTS)[number];

export const LAM0 = 400, LAM1 = 720; // nm, range of the spectroscope scale

/** Relative brightness of an incandescent lamp's continuous spectrum (Planck, 2800 K), 1 at 720 nm. */
export function lampBrightness(nm: number, T = 2800): number {
  const f = (l: number) => 1 / (l ** 5 * Math.expm1(1.4388e7 / (l * T)));
  return f(nm) / f(LAM1);
}

/** The brightest line within tol nm of a reading, or null. Lines dimmer than 0.1 are not counted. */
export function lineNear(lines: Line[], nm: number, tol: number): Line | null {
  let best: Line | null = null;
  for (const l of lines) if (l.I >= 0.1 && Math.abs(l.nm - nm) <= tol && (!best || Math.abs(l.nm - nm) < Math.abs(best.nm - nm))) best = l;
  return best;
}

/** Which elements have a line within tol nm of every reading. */
export function candidates(readings: number[], tol: number): El[] {
  return ELEMENTS.filter((e) => readings.every((r) => lineNear(GASES[e], r, tol)));
}
