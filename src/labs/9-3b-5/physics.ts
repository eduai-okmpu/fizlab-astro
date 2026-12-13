/** 9.3B-5 Waves on a stretched cord: speed, wavelength and reflection from the far end. */
export type End = 'fixed' | 'loose' | 'none';

/** Speed of a wave on a cord v = √(F/μ), m/s. */
export const speed = (F: number, mu: number): number => Math.sqrt(F / mu);

/** Wavelength λ = v/ν, m. */
export const wavelength = (v: number, f: number): number => v / f;

/** Reflection factor of the far end: fixed end turns the wave over. */
export const reflect = (end: End): number => (end === 'fixed' ? -1 : end === 'loose' ? 1 : 0);

/**
 * Displacement of the cord at x (m) and time t (s). The source at x = 0 makes
 * y = A·sin 2πνt (or one pulse); the wave runs to the end at x = Len and back once.
 * `damp` is the loss per metre.
 */
export function shape(x: number, t: number, o: { A: number; f: number; v: number; Len: number; end: End; damp: number; pulse: boolean }): number {
  const src = (tau: number) => {
    if (tau < 0) return 0;
    if (o.pulse) { const T = 1 / o.f, u = (tau - T / 2) / (T / 4); return o.A * Math.exp(-u * u); }
    return o.A * Math.sin(2 * Math.PI * o.f * tau);
  };
  const r = reflect(o.end);
  const d1 = x, d2 = 2 * o.Len - x;
  return src(t - d1 / o.v) * Math.exp(-o.damp * d1) + r * src(t - d2 / o.v) * Math.exp(-o.damp * d2);
}

export const MU = 0.2; // kg/m, a heavy rubber cord
export const TENSIONS = [1, 2, 4]; // N
export const LEN = 3; // m
