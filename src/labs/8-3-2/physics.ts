/**
 * 8.3-2 Heat balance when hot water is poured into cold water in a calorimeter:
 * the heat given by the hot water equals the heat taken by the cold water and the cup
 * (plus what is lost to the air when the lid is off).
 */
export const C_WATER = 4200; // J/(kg·°C)

/** Calorimeter cups: specific heat c, J/(kg·°C), and mass, kg. */
export const CUPS = [
  { id: 'foam', kk: 'көбік пластик стақан', en: 'foam cup', c: 1300, m: 0.004 },
  { id: 'al', kk: 'алюминий стақан', en: 'aluminium cup', c: 920, m: 0.06 },
  { id: 'steel', kk: 'болат стақан', en: 'steel cup', c: 500, m: 0.12 },
];

/** Heat Q = c·m·Δt, J. */
export const heat = (c: number, m: number, dt: number): number => c * m * dt;

/**
 * Final temperature: hot water (mh, th) poured onto cold water (mc) in a cup (C = c·m) at tc.
 * A share `loss` of the heat given by the hot water escapes to the air.
 */
export function finalTemp(mh: number, th: number, mc: number, tc: number, C: number, loss = 0, c = C_WATER): number {
  const a = (1 - loss) * c * mh, b = c * mc + C;
  return (a * th + b * tc) / (a + b);
}

/** Heat given (by the hot water) and taken (by the cold water and the cup), J. */
export function balance(mh: number, th: number, mc: number, tc: number, C: number, theta: number, c = C_WATER) {
  const given = heat(c, mh, th - theta), water = heat(c, mc, theta - tc), cup = C * (theta - tc);
  return { given, water, cup, taken: water + cup };
}
