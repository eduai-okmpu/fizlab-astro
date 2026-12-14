/** 10.4B-3 Self-induction: when a coil is switched on, its current grows as I = (ε/R)(1 − e^(−t/τ)) with τ = L/R. */
export const EMF = 6; // V
export const R_COIL = 10; // Ω, resistance of the winding

/** Coils: inductance in henries (air core, open iron rod, closed iron core). */
export const COILS = [
  { id: 'air', kk: 'Өзексіз катушка', en: 'Coil without a core', L: 0.12, core: false },
  { id: 'rod', kk: 'Түзу темір өзекті', en: 'With a straight iron rod', L: 0.6, core: true },
  { id: 'closed', kk: 'Тұйық темір өзекті', en: 'With a closed iron core', L: 2.4, core: true },
];

/** Time constant, s: τ = L/R. */
export const tau = (L: number, R: number): number => L / R;

/** Current t seconds after the key is closed, A. */
export const rise = (t: number, L: number, R: number, E = EMF): number => (E / R) * (1 - Math.exp(-t / tau(L, R)));

/** Current t seconds after the key is opened, starting from I0 and decaying with resistance R, A. */
export const decay = (t: number, I0: number, L: number, R: number): number => I0 * Math.exp(-t / tau(L, R));

/** EMF of self-induction, V: ε = −L·ΔI/Δt (here at time t after closing). */
export const selfEmf = (t: number, L: number, R: number, E = EMF): number => -L * (E / R) * Math.exp(-t / tau(L, R)) / tau(L, R);

/** Inductance found from a measured time constant, H: L = τ·R. */
export const inductanceFrom = (tauS: number, R: number): number => tauS * R;

/** Oscilloscope time base, s per division: the smallest of 1-2-5 steps that shows 3τ on 10 divisions. */
export function timeBase(t: number): number {
  const steps = [0.5e-3, 1e-3, 2e-3, 5e-3, 10e-3, 20e-3, 50e-3, 100e-3];
  return steps.find((s) => 10 * s >= 3 * t) ?? steps[steps.length - 1];
}

/** Energy of the magnetic field of the coil, J: W = L·I²/2. */
export const fieldEnergy = (L: number, I: number): number => (L * I * I) / 2;
