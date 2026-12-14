/** 8.2-2 Heating curve: a solid is heated at constant power, melts, the liquid warms and boils. */

/** Substances: c of the solid and the liquid, J/(kg·°C); λ, J/kg; melting and boiling points, °C; L, J/kg. */
export const SUBSTANCES = [
  { id: 'ice', kk: 'мұз', en: 'ice', cs: 2100, cl: 4200, lambda: 3.4e5, tm: 0, tb: 100, L: 2.3e6, t0: -20, range: [-30, 110] as [number, number] },
  { id: 'naph', kk: 'нафталин', en: 'naphthalene', cs: 1300, cl: 1700, lambda: 1.5e5, tm: 80, tb: 218, L: 3.4e5, t0: 20, range: [0, 140] as [number, number] },
];
export type Substance = (typeof SUBSTANCES)[number];

export interface State { t: number; solid: number; gas: number; phase: 'solid' | 'melting' | 'liquid' | 'boiling' }

/** State of m kg of the substance after it has taken heat Q, J (no losses), starting as a solid at s.t0. */
export function stateAfter(s: Substance, m: number, Q: number): State {
  const q1 = s.cs * m * (s.tm - s.t0), q2 = s.lambda * m, q3 = s.cl * m * (s.tb - s.tm), q4 = s.L * m;
  if (Q <= q1) return { t: s.t0 + Q / (s.cs * m), solid: 1, gas: 0, phase: 'solid' };
  if (Q <= q1 + q2) return { t: s.tm, solid: 1 - (Q - q1) / q2, gas: 0, phase: 'melting' };
  if (Q <= q1 + q2 + q3) return { t: s.tm + (Q - q1 - q2) / (s.cl * m), solid: 0, gas: 0, phase: 'liquid' };
  return { t: s.tb, solid: 0, gas: Math.min(1, (Q - q1 - q2 - q3) / q4), phase: 'boiling' };
}

/** Time, s, a heater of power P needs to melt the whole solid once it reaches the melting point: τ = λm/P. */
export const meltTime = (s: Substance, m: number, P: number): number => (s.lambda * m) / P;

/** Heat Q = c·m·Δt, J. */
export const heat = (c: number, m: number, dt: number): number => c * m * dt;
