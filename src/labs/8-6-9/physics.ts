/** 8.6-9 Faraday's experiment: a magnet moved in a coil changes the magnetic flux and drives an induced current through a galvanometer. */
export const MU0 = 4e-7 * Math.PI;
export const MOMENT = 1.0; // A·m², school bar magnet
export const RADIUS = 0.025; // m, mean radius of the turns
export const LENGTH = 0.06; // m, length of the winding
export const R_G = 500; // Ω, galvanometer
export const R_TURN = 0.05; // Ω, wire of one turn

/** Flux through one loop of radius a from a magnet (point dipole) on its axis at distance z, Wb. */
export const loopFlux = (z: number, a = RADIUS, m = MOMENT): number => (MU0 * m * a * a) / (2 * (a * a + z * z) ** 1.5);

/** Flux linkage NΦ of a coil of N turns spread over LENGTH, magnet centre x metres from the coil centre, Wb. */
export function linkage(N: number, x: number): number {
  const K = 40;
  let s = 0;
  for (let i = 0; i < K; i++) s += loopFlux(x - LENGTH / 2 + (LENGTH * (i + 0.5)) / K);
  return (N * s) / K;
}

/** Induced EMF, V, when the magnet at x moves with velocity v (m/s, + towards larger x): ε = −dΨ/dt. */
export const emf = (N: number, x: number, v: number): number => (-(linkage(N, x + 1e-4) - linkage(N, x - 1e-4)) / 2e-4) * v;

/** Resistance of the circuit, Ω. */
export const resistance = (N: number): number => R_G + R_TURN * N;

/** Induced current, A; pole = +1 for the N pole leading, −1 for the S pole. */
export const current = (N: number, x: number, v: number, pole: 1 | -1 = 1): number => (pole * emf(N, x, v)) / resistance(N);

/** Largest current while the magnet is pushed at speed v into the coil from far away, A (magnitude). */
export function peakCurrent(N: number, v: number): number {
  let best = 0;
  for (let x = -0.2; x <= 0; x += 0.0005) best = Math.max(best, Math.abs(current(N, x, v)));
  return best;
}
