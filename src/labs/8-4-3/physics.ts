/** 8.4-3 Charging by friction (rod and cloth) and by contact (identical metal spheres); charge counted in a Faraday pail. */
export const E = 1.602e-19; // C, elementary charge
export const N0 = 6; // strokes after which the rod has about 63 % of its largest charge

/** Rod-and-cloth pairs: sign of the rod after rubbing and its largest charge, C. */
export const PAIRS = [
  { id: 'glass', rodKk: 'шыны таяқша', rodEn: 'glass rod', clothKk: 'жібек', clothEn: 'silk', sign: 1, qmax: 50e-9, color: '#bfe0f0' },
  { id: 'ebonite', rodKk: 'эбонит таяқша', rodEn: 'ebonite rod', clothKk: 'жүн', clothEn: 'fur', sign: -1, qmax: 50e-9, color: '#3b3b44' },
  { id: 'poly', rodKk: 'полиэтилен таяқша', rodEn: 'polythene rod', clothKk: 'жүн мата', clothEn: 'wool cloth', sign: -1, qmax: 40e-9, color: '#e9e4d8' },
] as const;

/** Charge of the rod after n strokes, C; the cloth always has the opposite charge. */
export const rubCharge = (sign: number, qmax: number, n: number): number => sign * qmax * (1 - Math.exp(-n / N0));
/** Number of electrons that make up the charge q (gained if q < 0, lost if q > 0). */
export const electrons = (q: number): number => Math.round(Math.abs(q) / E);
/** Two identical metal spheres touch: the total charge is shared equally. */
export const share = (q1: number, q2: number): [number, number] => [(q1 + q2) / 2, (q1 + q2) / 2];
/** A Faraday pail shows the total charge of everything put inside it, C. */
export const pail = (...qs: number[]): number => qs.reduce((a, b) => a + b, 0);
