/** 10.3B-2 Capacitors in series and in parallel. Capacities in µF, voltages in V. */
export const CAPS = [1, 2, 3, 4, 6, 10]; // µF, capacitors in the kit
export type Conn = 'single' | 'series' | 'parallel';

/** Capacitance of two capacitors in series: 1/C = 1/C1 + 1/C2. */
export const series = (C1: number, C2: number): number => (C1 * C2) / (C1 + C2);
/** Capacitance of two capacitors in parallel: C = C1 + C2. */
export const parallel = (C1: number, C2: number): number => C1 + C2;
/** Capacitance of the connection. */
export const total = (conn: Conn, C1: number, C2: number): number => (conn === 'single' ? C1 : conn === 'series' ? series(C1, C2) : parallel(C1, C2));
/** Voltages [U1, U2] across the two capacitors when the connection is charged to U (U2 = 0 if C2 is not connected). */
export function voltages(conn: Conn, C1: number, C2: number, U: number): [number, number] {
  if (conn === 'single') return [U, 0];
  if (conn === 'parallel') return [U, U];
  return [(U * C2) / (C1 + C2), (U * C1) / (C1 + C2)];
}
/** Charge given by the source, µC (C in µF). */
export const charge = (C: number, U: number): number => C * U;
