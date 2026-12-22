/**
 * "Real instrument" mode. Every reading is off by up to about one per cent, as with a school
 * instrument; the error stays the same while the student looks and changes with the next recorded
 * measurement. Checks of typed readings become looser by the same amount (slack).
 */
let on = false, seed = 1;
const G = globalThis as unknown as { fzTol?: number };
const subs = new Set<() => void>();
export const realOn = () => on;
export const onReal = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export function setReal(v: boolean): void { on = v; G.fzTol = v ? 0.03 : 0; reseed(); subs.forEach((f) => f()); }
/** The next measurement gets its own error. */
export function reseed(): void { seed = 1 + Math.random() * 1000; }
/** Extra tolerance for a reading of this true value. */
export const slack = (truth: number): number => (G.fzTol ?? 0) * Math.abs(truth || 0);

/** A smooth function of the value, so a dial, a display and the board agree on the same reading. */
export function noisy(v: number): number {
  if (!on || !Number.isFinite(v) || v === 0) return v;
  const u = Math.log(Math.abs(v)), e = Math.sin(seed + u * 2.1) * 0.7 + Math.sin(seed * 1.7 + u * 5.3) * 0.3;
  return v * (1 + 0.011 * e);
}
const UNIT = /[A-Za-zА-Яа-яӘәҒғҚқҢңӨөҰұҮүҺһІіµΩ°%‰]/;
/** The same for a written reading. Values the student has set (given) and plain counts stay exact. */
export function noisyText(s: string, given?: Set<string>): string {
  if (!on || !/\d/.test(s) || !UNIT.test(s)) return s;
  return s.replace(/(^|[^\d.,^_])(\d+)([.,](\d+))?(?!\d*\/)/g, (all, pre: string, int: string, frac: string | undefined, dec: string | undefined) => {
    const raw = int + (frac ?? ''); if (!dec && int.length < 3) return all; if (given?.has(raw)) return all;
    const v = Number(`${int}.${dec ?? 0}`), r = noisy(v).toFixed(dec?.length ?? 0);
    return pre + (frac ? r.replace('.', frac[0]) : r);
  });
}
