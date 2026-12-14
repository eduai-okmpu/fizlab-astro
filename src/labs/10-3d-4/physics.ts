/** 10.3D-4 Resistance of metals against temperature, and superconductivity below a critical temperature Tc. */
export const I_PROBE = 10e-3; // A, measuring current of the four-probe circuit
export const SAMPLES = [
  { id: 'copper', R300: 100, Rres: 1, T0: 60, Tc: 0, linear: false }, // ordinary metal: never superconducts
  { id: 'mercury', R300: 100, Rres: 0.5, T0: 30, Tc: 4.15, linear: false }, // Kamerlingh Onnes, 1911
  { id: 'ybco', R300: 50, Rres: 0, T0: 1, Tc: 92, linear: true }, // high-temperature superconductor YBa₂Cu₃O₇
] as const; // resistances in mΩ
export type SampleId = (typeof SAMPLES)[number]['id'];
type Sample = (typeof SAMPLES)[number];

/** Lattice (phonon) part of the resistivity, shaped like T⁵ when cold and like T when warm; 1 at 300 K. */
export const lattice = (T: number, T0: number): number => {
  const f = (t: number) => (t * (t / T0) ** 4) / (1 + (t / T0) ** 4);
  return f(T) / f(300);
};
/** Resistance of a sample at absolute temperature T, mΩ (0 below Tc). */
export function resistance(s: Sample, T: number): number {
  if (T < s.Tc) return 0;
  if (s.linear) return (s.R300 * T) / 300;
  return s.Rres + (s.R300 - s.Rres) * lattice(T, s.T0);
}
/** The sample by id. */
export const sample = (id: SampleId): Sample => SAMPLES.find((s) => s.id === id)!;
/** Voltage across the sample in the four-probe circuit, mV (R in mΩ). */
export const probeU = (R: number): number => I_PROBE * R;
/** Resistance from the measured voltage, mΩ (U in mV). */
export const fromU = (U: number): number => U / I_PROBE;
