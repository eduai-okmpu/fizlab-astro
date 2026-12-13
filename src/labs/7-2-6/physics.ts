/** 7.2-6 Vernier caliper (0.1 mm) and micrometer (0.01 mm). */
export type Tool = 'caliper' | 'micrometer';

export const TOOLS: Record<Tool, { least: number; min: number; max: number; step: number }> = {
  caliper: { least: 0.1, min: 5, max: 45, step: 0.1 },
  micrometer: { least: 0.01, min: 0.5, max: 19.9, step: 0.01 },
};

const r = (v: number, d: number) => Math.round(v * 10 ** d) / 10 ** d;

/** Caliper: whole millimetres on the main scale and the vernier line that lines up. */
export function caliperParts(L: number): { main: number; k: number } {
  const t = Math.round(L * 10);
  return { main: Math.floor(t / 10), k: t % 10 };
}
export const caliperValue = (main: number, k: number): number => r(main + k * 0.1, 1);

/** Micrometer: sleeve reading (step 0.5 mm) and the thimble line (0…49) on the reading line. */
export function micrometerParts(L: number): { sleeve: number; k: number } {
  const t = Math.round(L * 100);
  return { sleeve: Math.floor(t / 50) * 0.5, k: t % 50 };
}
export const micrometerValue = (sleeve: number, k: number): number => r(sleeve + k * 0.01, 2);

/** A reading is right when it equals the size to the instrument's least count. */
export const readingOk = (tool: Tool, reading: number, L: number): boolean =>
  Math.abs(reading - L) < TOOLS[tool].least / 2;

/** Position (mm) of vernier line k when the zero of the vernier sits at L: lines are 0.9 mm apart. */
export const vernierLine = (L: number, k: number): number => L + k * 0.9;
