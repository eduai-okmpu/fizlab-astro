/** 10.3C-3 EMF and internal resistance of a source from its U(I) line: U = ℰ − I·r. */
export const SOURCES = [
  { E: 4.5, r: 1.5 }, // a flat battery of three cells
  { E: 3.0, r: 0.8 }, // two cells
  { E: 1.5, r: 0.6 }, // one cell
]; // hidden from the student

/** Current in a circuit with load R: Ohm's law for the complete circuit, A. */
export const current = (E: number, r: number, R: number): number => E / (R + r);
/** Voltage at the terminals of the source while current I flows, V. */
export const terminal = (E: number, r: number, I: number): number => E - I * r;
/** Short-circuit current, A. */
export const shortCircuit = (E: number, r: number): number => E / r;
/** EMF and internal resistance from measured points (I, U) by a least-squares line U = ℰ − r·I; null if fewer than 2 distinct currents. */
export function emfFit(pts: [number, number][]): { E: number; r: number } | null {
  const n = pts.length;
  if (n < 2) return null;
  let sx = 0, sy = 0, sxx = 0, sxy = 0;
  for (const [x, y] of pts) { sx += x; sy += y; sxx += x * x; sxy += x * y; }
  const den = n * sxx - sx * sx;
  if (Math.abs(den) < 1e-12) return null;
  const b = (n * sxy - sx * sy) / den;
  return { E: (sy - b * sx) / n, r: -b };
}
