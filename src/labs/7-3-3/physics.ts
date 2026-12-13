/** 7.3-3 Average speed = whole distance ÷ whole time (not the mean of the speeds). */
export interface Leg { s: number; v: number }

export const legTime = (l: Leg): number => l.s / l.v;
export const totalDistance = (legs: Leg[]): number => legs.reduce((a, l) => a + l.s, 0);
export const totalTime = (legs: Leg[]): number => legs.reduce((a, l) => a + legTime(l), 0);
export const averageSpeed = (legs: Leg[]): number => totalDistance(legs) / totalTime(legs);
/** The common mistake: the plain mean of the speeds. */
export const meanOfSpeeds = (legs: Leg[]): number => legs.reduce((a, l) => a + l.v, 0) / legs.length;

/** Where the rider is after time t: leg index and distance from the start. */
export function where(legs: Leg[], t: number): { i: number; d: number } {
  let d = 0, left = t;
  for (let i = 0; i < legs.length; i++) {
    const lt = legTime(legs[i]);
    if (left <= lt) return { i, d: d + legs[i].v * left };
    left -= lt; d += legs[i].s;
  }
  return { i: legs.length - 1, d };
}
