/** 9.1A-8 Straight-line motion made of stages of constant acceleration; x(t), v(t), a(t). */
export interface Stage { a: number; dt: number }
export const STAGE_T = 4; // s, length of each stage

/** Position, velocity and acceleration at time t (after the last stage the body keeps its speed). */
export function stateAt(v0: number, stages: Stage[], t: number): [number, number, number] {
  let x = 0, v = v0, left = Math.max(0, t);
  for (const s of stages) {
    if (left <= s.dt) return [x + v * left + (s.a * left * left) / 2, v + s.a * left, s.a];
    x += v * s.dt + (s.a * s.dt * s.dt) / 2; v += s.a * s.dt; left -= s.dt;
  }
  return [x + v * Math.max(0, left), v, 0];
}
/** Total duration of the stages. */
export const totalTime = (stages: Stage[]): number => stages.reduce((s, q) => s + q.dt, 0);
/** Displacement over all the stages (area under the v(t) graph). */
export const displacement = (v0: number, stages: Stage[]): number => stateAt(v0, stages, totalTime(stages))[0];
/** Acceleration from the v(t) graph: the slope a = Δv/Δt. */
export const slope = (v1: number, v2: number, dt: number): number => (v2 - v1) / dt;
/** Velocity at the start of each stage and at the end. */
export const speeds = (v0: number, stages: Stage[]): number[] => {
  const out = [v0]; let v = v0;
  for (const s of stages) { v += s.a * s.dt; out.push(v); }
  return out;
};

/** A random three-stage programme with round numbers, in which the body never moves backwards. */
export function randomProgramme(r: () => number = Math.random): { v0: number; stages: Stage[] } {
  const A = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2];
  for (let k = 0; k < 500; k++) {
    const v0 = [0, 2, 4][Math.floor(r() * 3) % 3];
    const stages = [0, 1, 2].map(() => ({ a: A[Math.floor(r() * A.length) % A.length], dt: STAGE_T }));
    const vs = speeds(v0, stages);
    if (vs.every((v) => v >= 0 && v <= 14) && stages.some((s) => s.a !== 0)) return { v0, stages };
  }
  return { v0: 2, stages: [{ a: 1, dt: STAGE_T }, { a: 0, dt: STAGE_T }, { a: -1.5, dt: STAGE_T }] };
}
