/** 11.3B-4 The Franck–Hertz experiment: anode current against accelerating voltage; maxima are ΔE/e apart (4.9 V for mercury, about 18.7 V for neon). */
import { HC, fitLine } from '../_lib/N-quantum.ts';
export { fitLine };

/** Gases: first excitation energy ΔE (eV), contact potential Uc (V), largest voltage (V), current scale (nA per V^1.5). */
export const GASES = [
  { id: 'Hg', kk: 'Сынап буы', en: 'Mercury vapour', dE: 4.89, Uc: 2.0, Umax: 30, a: 0.5 },
  { id: 'Ne', kk: 'Неон', en: 'Neon', dE: 18.7, Uc: 2.0, Umax: 80, a: 0.12 },
];
type Gas = (typeof GASES)[number];

/** Share of electrons reaching the anode at U: drops after each multiple of ΔE (inelastic collisions). */
export function modulation(U: number, g: Gas): number {
  const x = (U - g.Uc) / g.dE;
  if (x <= 1) return 1;
  const f = x - Math.floor(x);
  const s = f < 0.22 ? Math.cos((Math.PI * f) / 0.44) ** 2 : ((f - 0.22) / 0.78) ** 2;
  return 0.3 + 0.7 * s;
}
/** Anode current, nA, at accelerating voltage U. */
export const current = (U: number, g: Gas): number => g.a * Math.max(0, U - g.Uc) ** 1.5 * modulation(U, g);

/** Voltages of the current maxima (scanned every 0.01 V), V. */
export function peaks(g: Gas): number[] {
  const out: number[] = [];
  let prev = current(0, g), cur = current(0.01, g);
  for (let U = 0.02; U <= g.Umax + 1e-9; U += 0.01) {
    const next = current(U, g);
    if (cur > prev && cur >= next && U > g.Uc + g.dE * 0.5) out.push(Math.round((U - 0.01) * 100) / 100);
    prev = cur; cur = next;
  }
  return out;
}
/** Index (1, 2, …) and voltage of the maximum nearest to U. */
export function nearestPeak(U: number, g: Gas): { k: number; U: number } {
  const p = peaks(g);
  let k = 0;
  p.forEach((v, i) => { if (Math.abs(v - U) < Math.abs(p[k] - U)) k = i; });
  return { k: k + 1, U: p[k] };
}
/** Wavelength of light given off when the atom returns from the excited level, nm. */
export const emission = (dE: number): number => HC / dE;
/** ΔE from the maxima: slope of U_k against k. */
export const spacing = (pts: [number, number][]): number => fitLine(pts).b;
