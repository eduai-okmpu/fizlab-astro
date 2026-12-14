/** 8.2-5 Three states of matter: which state a substance is in at a temperature, and how fast its particles move. */
export const R = 8.314; // J/(mol·K)

/** Substances at normal pressure: melting and boiling points, K, and molar mass, kg/mol. */
export const SUBSTANCES = [
  { id: 'water', kk: 'су', en: 'water', tm: 273.15, tb: 373.15, M: 0.018, color: '#4c8bd6' },
  { id: 'argon', kk: 'аргон', en: 'argon', tm: 83.8, tb: 87.3, M: 0.040, color: '#7a4fc2' },
  { id: 'oxygen', kk: 'оттегі', en: 'oxygen', tm: 54.4, tb: 90.2, M: 0.032, color: '#2f8a4a' },
  { id: 'mercury', kk: 'сынап', en: 'mercury', tm: 234.3, tb: 629.9, M: 0.2006, color: '#8d939e' },
];
export type Substance = (typeof SUBSTANCES)[number];
export type Phase = 'solid' | 'liquid' | 'gas';
export const PHASES: Phase[] = ['solid', 'liquid', 'gas'];

/** State at temperature T, K, at normal atmospheric pressure. */
export const phaseAt = (s: Substance, T: number): Phase => (T < s.tm ? 'solid' : T < s.tb ? 'liquid' : 'gas');

/** Root-mean-square speed of the particles, m/s: v = √(3RT/M). */
export const rmsSpeed = (T: number, M: number): number => Math.sqrt((3 * R * T) / M);

/** Kelvin from degrees Celsius. */
export const toKelvin = (t: number): number => t + 273.15;
