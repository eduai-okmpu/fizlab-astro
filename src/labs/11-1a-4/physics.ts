/** 11.1A-4 Standing waves on a string driven by a vibrator (Melde's experiment). */
export const G = 9.8; // m/s²
export const MU = 1e-3; // kg/m, linear density of the cord
export const DELTA = 0.06; // loss factor of the string: sets the height and width of the resonances
export const A_DRIVE = 1; // mm, amplitude of the vibrator

/** String lengths between the vibrator and the pulley, m. */
export const LENGTHS = [1.0, 1.2, 1.5] as const;
/** Hanging masses that stretch the string, kg. */
export const LOADS = [0.05, 0.1, 0.2] as const;

/** Speed of a wave on a string v = √(F/μ), m/s. */
export const waveSpeed = (F: number, mu = MU): number => Math.sqrt(F / mu);

/** Frequency of the n-th standing wave fₙ = n·v/(2L), Hz. */
export const harmonic = (n: number, L: number, v: number): number => (n * v) / (2 * L);

/** Wavelength of the n-th standing wave λ = 2L/n, m. */
export const lambdaN = (n: number, L: number): number => (2 * L) / n;

/** Resonance gain: amplitude of the largest antinode divided by the vibrator amplitude. */
export const gain = (f: number, L: number, v: number): number => 1 / Math.sqrt(Math.sin((2 * Math.PI * f * L) / v) ** 2 + Math.sinh(DELTA) ** 2);

/** Amplitude of the string at distance x from the vibrator, mm: A_DRIVE at x = 0, zero at the fixed end x = L. */
export const profile = (x: number, f: number, L: number, v: number): number =>
  A_DRIVE * Math.sqrt(Math.sin((2 * Math.PI * f * (L - x)) / v) ** 2 + Math.sinh((DELTA * (L - x)) / L) ** 2) * gain(f, L, v);

/** Number of the standing wave nearest to frequency f (0 below the first). */
export const nearest = (f: number, L: number, v: number): number => Math.round((2 * L * f) / v);
