/** 7.3-1 Position against time. Motion is a list of stages, each with a speed and a duration. */
export interface Stage { v: number; dt: number }

/** Position at time t for motion that starts at x0 and goes through the stages in turn. */
export function position(x0: number, stages: Stage[], t: number): number {
  let x = x0, left = t;
  for (const s of stages) {
    const d = Math.min(left, s.dt);
    x += s.v * d; left -= d;
    if (left <= 0) break;
  }
  if (left > 0 && stages.length) x += stages[stages.length - 1].v * left;
  return x;
}

/** Speed from two points of a position–time graph: v = (x₂ − x₁) / (t₂ − t₁). */
export const slope = (t1: number, x1: number, t2: number, x2: number): number => (x2 - x1) / (t2 - t1);

/** Total time of the stages. */
export const duration = (stages: Stage[]): number => stages.reduce((a, s) => a + s.dt, 0);
