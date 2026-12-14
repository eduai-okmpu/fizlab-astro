/** 9.2A-7 Weight in a lift: P = m(g + a) with a measured upward; in free fall a = −g and P = 0 (weightlessness). */

/** Free-fall acceleration, m/s². */
export const G = 9.81;

/** Lift motions: direction of the velocity (+1 up, −1 down, 0 at rest) and sign of the acceleration (+1 up, −1 down, 0). */
export const PHASES = [
  { id: 'rest', kk: 'Тыныштықта', en: 'At rest', v: 0, a: 0 },
  { id: 'up-start', kk: 'Жоғары, жылдамдайды', en: 'Up, speeding up', v: 1, a: 1 },
  { id: 'up-even', kk: 'Жоғары, бірқалыпты', en: 'Up, steady speed', v: 1, a: 0 },
  { id: 'up-stop', kk: 'Жоғары, тежеледі', en: 'Up, slowing down', v: 1, a: -1 },
  { id: 'down-start', kk: 'Төмен, жылдамдайды', en: 'Down, speeding up', v: -1, a: -1 },
  { id: 'down-even', kk: 'Төмен, бірқалыпты', en: 'Down, steady speed', v: -1, a: 0 },
  { id: 'down-stop', kk: 'Төмен, тежеледі', en: 'Down, slowing down', v: -1, a: 1 },
  { id: 'free', kk: 'Еркін түсу (арқан үзілді)', en: 'Free fall (cable broken)', v: -1, a: -1 },
];

/** Weight (reading of a balance) of a body of mass m in a lift with upward acceleration a: P = m(g + a), never below 0. */
export const weight = (m: number, a: number, g = G): number => Math.max(0, m * (g + a));
/** Overload: how many times the weight exceeds the weight at rest, n = (g + a)/g. */
export const overload = (a: number, g = G): number => (g + a) / g;
/** Upward acceleration of the lift from a balance reading P: a = P/m − g. */
export const accelFrom = (P: number, m: number, g = G): number => P / m - g;
/** Upward acceleration of a phase for an acceleration size a0 (free fall: −g). */
export const phaseAccel = (id: string, a0: number, g = G): number => {
  if (id === 'free') return -g;
  const p = PHASES.find((q) => q.id === id);
  return (p ? p.a : 0) * a0;
};
