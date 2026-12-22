/** 8.4-4 Coulomb's law: force between two small charged balls on stands, measured with a force sensor. */
export const K = 8.99e9; // N·m²/C²

/** Coulomb force on the second ball along the line from the first, N: positive = repulsion, negative = attraction. */
export const force = (q1: number, q2: number, r: number): number => (K * q1 * q2) / (r * r);
/** F·r², N·m²: the same at every distance for fixed charges. */
export const fr2 = (F: number, r: number): number => F * r * r;
/** Coulomb constant back from a measurement: k = F r²/(q₁q₂), N·m²/C². */
export const kFrom = (F: number, r: number, q1: number, q2: number): number => (F * r * r) / (q1 * q2);
/** Radius of each metal ball, m. */
export const BALL_R = 0.015;
/** Field at which air breaks down (sparks), V/m. */
export const E_BREAK = 3e6;
/** Field at the surface of a ball of radius R carrying q, V/m: E = k|q|/R². */
export const surfaceField = (q: number, R = BALL_R): number => (K * Math.abs(q)) / (R * R);
