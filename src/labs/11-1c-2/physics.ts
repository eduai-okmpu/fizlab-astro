/** 11.1C-2 Amplitude modulation of a carrier by an audio signal, and detection with a diode and an RC filter. */
export const FC = 100e3; // Hz, carrier frequency of the model transmitter
export const SPAN = 2e-3; // s, time across the oscilloscope screen (10 div × 0.2 ms)
export const RLOAD = 10e3; // Ω, load resistor of the detector
/** Capacitors of the detector's filter, F. */
export const CAPS = [1e-9, 10e-9, 220e-9] as const;
export const VDIV = 1; // V per division on both scopes
export const MINOR = 0.2; // smallest graticule step, div

/** Modulation depth from the set amplitudes: m = U_m/U_c. */
export const depth = (Uc: number, Um: number): number => Um / Uc;

/** Modulation depth from the envelope read on a scope: m = (U_max − U_min)/(U_max + U_min). */
export const depthFrom = (Umax: number, Umin: number): number => (Umax - Umin) / (Umax + Umin);

/** Amplitude of the modulated signal at time t: U_c + U_m·sin(2πν_m t), V (may go negative when over-modulated). */
export const envelope = (Uc: number, Um: number, fm: number, t: number): number => Uc + Um * Math.sin(2 * Math.PI * fm * t);

/** The modulated (AM) signal u = (U_c + U_m·sin 2πν_m t)·sin 2πν_c t, V. */
export const am = (Uc: number, Um: number, fm: number, t: number, fc = FC): number => envelope(Uc, Um, fm, t) * Math.sin(2 * Math.PI * fc * t);

/** Time constant of the filter τ = RC, s. */
export const tau = (C: number, R = RLOAD): number => R * C;

/**
 * Output of an ideal diode with an RC load (a peak detector) over one screen:
 * the capacitor charges to every positive peak at once and discharges through R between them.
 * Returns n + 1 samples for t = 0…SPAN, after a run-in of one screen (t < 0) so it starts settled.
 */
export function detect(Uc: number, Um: number, fm: number, C: number, n = 4000, fc = FC): number[] {
  const dt = SPAN / n, k = Math.exp(-dt / tau(C)), out: number[] = [];
  let v = 0;
  for (let i = -n; i <= n; i++) {
    const u = am(Uc, Um, fm, i * dt, fc);
    v = u > v ? u : v * k;
    if (i >= 0) out.push(v);
  }
  return out;
}

/** Largest and smallest values of the envelope, V: U_c ± U_m. */
export const extremes = (Uc: number, Um: number): [number, number] => [Uc + Um, Math.abs(Uc - Um)];

/** True when the signal is over-modulated (m > 1) and the sound is distorted. */
export const overModulated = (Uc: number, Um: number): boolean => Um > Uc + 1e-9;

/** True when the filter discharges fast enough to follow the envelope: τ ≤ √(1 − m²)/(2πν_m m). */
export const follows = (Uc: number, Um: number, fm: number, C: number): boolean => {
  const m = Math.min(1, depth(Uc, Um));
  return m <= 0 || tau(C) <= Math.sqrt(1 - m * m) / (2 * Math.PI * fm * m);
};
