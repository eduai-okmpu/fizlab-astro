/** 11.1A-5 Adding two harmonic oscillations along one line: equal frequencies with a phase difference, and beats. */

/** x(t) = A cos(2πft + φ) for one oscillation. */
export const osc = (A: number, f: number, phi: number, t: number): number => A * Math.cos(2 * Math.PI * f * t + phi);

/** Amplitude of the sum of two oscillations of the same frequency: A = √(A₁² + A₂² + 2A₁A₂cos Δφ). */
export const resultant = (A1: number, A2: number, dphi: number): number => Math.sqrt(Math.max(0, A1 * A1 + A2 * A2 + 2 * A1 * A2 * Math.cos(dphi)));

/** Initial phase of the sum (rad) when the first oscillation has phase 0. */
export const resultantPhase = (A1: number, A2: number, dphi: number): number => Math.atan2(A2 * Math.sin(dphi), A1 + A2 * Math.cos(dphi));

/** Beat frequency ν_b = |ν₁ − ν₂|, Hz. */
export const beatFreq = (f1: number, f2: number): number => Math.abs(f1 - f2);

/** Beat period T_b = 1/|ν₁ − ν₂|, s (Infinity for equal frequencies). */
export const beatPeriod = (f1: number, f2: number): number => (f1 === f2 ? Infinity : 1 / Math.abs(f1 - f2));

/** Slowly changing amplitude (envelope) of the sum of two oscillations at time t. */
export const envelope = (A1: number, A2: number, f1: number, f2: number, dphi: number, t: number): number =>
  resultant(A1, A2, 2 * Math.PI * (f2 - f1) * t + dphi);

/** Degrees to radians. */
export const rad = (deg: number): number => (deg * Math.PI) / 180;
