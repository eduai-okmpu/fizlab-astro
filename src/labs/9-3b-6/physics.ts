/** 9.3B-6 How a phone sends speech: an analogue signal is sampled, coded in bits and rebuilt. */

/** A speech-like analogue signal (−1…1) at time t in ms: tones of 300, 800 and 1400 Hz. */
export const signal = (t: number): number =>
  0.5 * Math.sin(2 * Math.PI * 0.3 * t) + 0.3 * Math.sin(2 * Math.PI * 0.8 * t + 1) + 0.15 * Math.sin(2 * Math.PI * 1.4 * t + 2);

export const FMAX = 1400; // Hz, the highest tone in the signal

/** Sample times (ms) in [0, T] for a sampling rate fs (Hz). */
export const sampleTimes = (fs: number, T: number): number[] => {
  const dt = 1000 / fs, out: number[] = [];
  for (let t = 0; t <= T + 1e-9; t += dt) out.push(t);
  return out;
};

/** Level number (0 … 2ⁿ−1) of a value v in −1…1 for n bits. */
export const level = (v: number, bits: number): number => {
  const N = 2 ** bits;
  return Math.max(0, Math.min(N - 1, Math.floor(((v + 1) / 2) * N)));
};

/** The value a level stands for (the middle of its band). */
export const levelValue = (k: number, bits: number): number => -1 + ((k + 0.5) * 2) / 2 ** bits;

/** A level written as n binary digits. */
export const binary = (k: number, bits: number): string => k.toString(2).padStart(bits, '0');

/** The rebuilt signal at t (ms) from levels taken at fs (Hz): ideal low-pass (sinc) interpolation. */
export function rebuild(t: number, levels: number[], fs: number, bits: number): number {
  const dt = 1000 / fs;
  let s = 0;
  for (let i = 0; i < levels.length; i++) {
    const u = (t - i * dt) / dt;
    s += levelValue(levels[i], bits) * (Math.abs(u) < 1e-9 ? 1 : Math.sin(Math.PI * u) / (Math.PI * u));
  }
  return s;
}

/** Bit rate, bits per second. */
export const bitRate = (fs: number, bits: number): number => fs * bits;

/** Root-mean-square error of the rebuilt signal in the middle of the window, % of full scale. */
export function errorPct(fs: number, bits: number, T = 20): number {
  const lv = sampleTimes(fs, T).map((t) => level(signal(t), bits));
  let s = 0, n = 0;
  for (let t = T * 0.25; t <= T * 0.75; t += 0.02) { const e = rebuild(t, lv, fs, bits) - signal(t); s += e * e; n++; }
  return (Math.sqrt(s / n) / 2) * 100;
}

/** Least sampling rate that keeps every tone: twice the highest frequency. */
export const nyquist = (fmax: number): number => 2 * fmax;
