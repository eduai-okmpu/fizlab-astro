/** 9.3B-9 Sound on an oscilloscope: pitch is set by frequency, loudness by amplitude. */

/** Period T = 1/ν, in ms for ν in Hz. */
export const periodMs = (f: number): number => 1000 / f;

/** Frequency from a period in ms, Hz. */
export const freqFrom = (Tms: number): number => 1000 / Tms;

/** Microphone voltage amplitude at distance r (m) from a source that gives U1 at 1 m: U ∝ 1/r. */
export const voltageAt = (U1: number, r: number): number => U1 / r;

/** Sound level difference in decibels between amplitudes A and A0: 20·lg(A/A0). */
export const decibels = (A: number, A0: number): number => 20 * Math.log10(A / A0);

/** Wavelength in air λ = v/ν, m (v = 340 m/s). */
export const wavelength = (f: number, v = 340): number => v / f;

export const SOURCES = [
  { id: 'gen', kk: 'Дыбыс генераторы', en: 'Signal generator', f: 0, U1: 0 },
  { id: 'fork256', kk: 'Камертон 1', en: 'Tuning fork 1', f: 256, U1: 40 },
  { id: 'fork440', kk: 'Камертон 2', en: 'Tuning fork 2', f: 440, U1: 30 },
  { id: 'fork512', kk: 'Камертон 3', en: 'Tuning fork 3', f: 512, U1: 25 },
  { id: 'whistle', kk: 'Ысқырық', en: 'Whistle', f: 1250, U1: 60 },
];
