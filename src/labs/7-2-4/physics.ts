/** 7.2-4 Estimating measurement uncertainty: mean, absolute and relative error. */
export const mean = (xs: number[]): number => xs.reduce((a, b) => a + b, 0) / (xs.length || 1);

/** Instrument (absolute) uncertainty: half the scale division. */
export const instrumentError = (c: number): number => c / 2;

/** Mean absolute deviation of repeated readings (random spread). */
export const spread = (xs: number[]): number => { const m = mean(xs); return mean(xs.map((x) => Math.abs(x - m))); };

/** Relative uncertainty in per cent: ε = ΔL / L · 100 %. */
export const relative = (dL: number, L: number): number => (100 * dL) / L;

/** A reading taken with a ruler of division c: the nearest mark. */
export const read = (x: number, c: number): number => Math.round(x / c) * c;
