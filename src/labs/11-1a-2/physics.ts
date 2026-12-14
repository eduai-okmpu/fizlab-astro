/** 11.1A-2 Speed of sound by resonance in an air column closed by water (standing waves in a tube). */

/** Frequencies of the sound generator, Hz. */
export const FREQS = [256, 320, 384, 440, 512] as const;
/** Air temperatures, °C. */
export const TEMPS = [10, 20, 30] as const;
export const TUBE = 1.1; // m, length of the glass tube
export const RADIUS = 0.02; // m, inner radius of the tube
export const HALF = 0.006; // m, half-width of a resonance peak in length

/** Speed of sound in air at t °C, m/s: v = 331.3·√(1 + t/273.15). */
export const soundSpeed = (t: number): number => 331.3 * Math.sqrt(1 + t / 273.15);

/** Wavelength λ = v/f, m. */
export const wavelength = (v: number, f: number): number => v / f;

/** End correction at the open end, m: e ≈ 0.6·r. */
export const endCorrection = (r: number): number => 0.6 * r;

/** Air-column lengths that resonate (odd quarter-waves minus the end correction), m, up to Lmax. */
export function resonances(v: number, f: number, r = RADIUS, Lmax = TUBE): number[] {
  const out: number[] = [], lam = wavelength(v, f), e = endCorrection(r);
  for (let n = 1; ; n++) {
    const L = ((2 * n - 1) * lam) / 4 - e;
    if (L > Lmax) break;
    if (L > 0) out.push(L);
  }
  return out;
}

/** Loudness of the air column, 0…1, for a column of length L (m). */
export function loudness(L: number, v: number, f: number, r = RADIUS): number {
  let g = 0;
  for (const L0 of resonances(v, f, r)) g += 1 / (1 + ((L - L0) / HALF) ** 2);
  return Math.min(1, g);
}

/** Sound level at the microphone, dB: 40 dB of background, about 65 dB at resonance. */
export const level = (g: number): number => 40 + 10 * Math.log10(1 + 300 * g);

/** Speed of sound from two neighbouring resonance lengths: v = 2f(L₂ − L₁), m/s. */
export const speedFrom = (L1: number, L2: number, f: number): number => 2 * f * (L2 - L1);
