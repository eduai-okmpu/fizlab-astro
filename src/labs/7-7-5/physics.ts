/** 7.7-5 A person's power climbing stairs: N = mgh/t, with h = n·h₁. */
export const G = 9.8;
export const climbHeight = (n: number, h1Cm: number): number => (n * h1Cm) / 100;
export const climbWork = (m: number, h: number): number => m * G * h;
export const climbPower = (m: number, n: number, h1Cm: number, t: number): number => climbWork(m, climbHeight(n, h1Cm)) / t;
/** Seconds per step. */
export const PACE = { walk: 0.7, run: 0.33 } as const;
