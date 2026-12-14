/** 10.4B-4 One machine, two jobs: turned by hand it is a generator (ε = NBSω·sin ωt); fed with a voltage it is a motor (U = kω + IR, back EMF kω). */
export const N = 200; // turns
export const B = 0.1; // T, field between the poles
export const AREA = 0.05 * 0.08; // m², coil frame 5 cm × 8 cm
export const K = N * B * AREA; // V·s/rad (= N·m/A), the machine constant NBS
export const R = 2; // Ω, armature resistance
export const J = 2e-4; // kg·m², rotor
export const M0 = 0.008; // N·m, dry friction
export const BV = 2e-4; // N·m·s, viscous friction

/** Flux linkage through the coil at angle θ (rad, 0 when the coil faces the poles), Wb. */
export const linkage = (th: number): number => K * Math.cos(th);

/** Generator EMF at angle θ turning at ω rad/s; with a commutator the output is rectified. */
export const genEmf = (th: number, w: number, commutator: boolean): number => {
  const e = K * w * Math.sin(th);
  return commutator ? Math.abs(e) : e;
};

/** Amplitude of the generator EMF at n revolutions per second, V: εmax = NBS·2πn. */
export const amplitude = (n: number): number => K * 2 * Math.PI * n;

/** Steady angular speed of the motor at supply voltage U, rad/s (0 if it cannot start). */
export const motorOmega = (U: number): number => Math.max(0, (U - (R * M0) / K) / (K + (R * BV) / K));

/** Motor current at supply U and speed ω, A: I = (U − kω)/R. */
export const motorCurrent = (U: number, w: number): number => (U - K * w) / R;

/** One time step of the motor rotor; returns the new speed. */
export function motorStep(U: number, w: number, dt: number): number {
  const M = K * motorCurrent(U, w) - BV * w;
  if (w <= 0 && M <= M0) return 0;
  const w2 = w + ((M - M0) / J) * dt;
  return Math.max(0, w2);
}

/** Oscilloscope volts per division that fit an amplitude into 3.5 of the 4 half-screen divisions. */
export function voltsPerDiv(a: number): number {
  return [0.2, 0.5, 1, 2, 5].find((s) => 3.5 * s >= a) ?? 5;
}
