/** 8.6-8 A DC motor: a coil turns between the poles of a magnet; the commutator reverses the current in it every half turn. */
export const AREA = 0.04 * 0.03; // m², coil frame 4 cm × 3 cm
export const SIDE = 0.04; // m, length of a coil side that lies across the field
export const R = 4; // Ω, coil, brushes, battery and wires
export const J = 4e-4; // kg·m², rotor with its small fan
export const M_FR = 0.002; // N·m, dry friction in the bearings
export const B_LOAD = 2e-3; // N·m·s, air drag on the fan

/** Ampère force on one side of the coil, N: F = N·B·I·l. */
export const sideForce = (N: number, B: number, I: number, l = SIDE): number => N * B * I * l;

/** Largest torque on the coil (plane along the field), N·m: M = N·B·I·S. */
export const maxTorque = (N: number, B: number, I: number, S = AREA): number => N * B * I * S;

/** Current from the battery, A, at coil angle th (rad, 0: plane along the field) and speed w (rad/s); the back EMF is rectified by the commutator. */
export function current(U: number, N: number, B: number, w: number, th: number, commutator: boolean): number {
  const e = N * B * AREA * w * Math.cos(th);
  return (U - (commutator ? Math.sign(Math.cos(th)) * e : e)) / R;
}

/** Torque on the coil, N·m: with the commutator it always turns the same way. */
export function torque(U: number, N: number, B: number, w: number, th: number, commutator: boolean): number {
  const I = current(U, N, B, w, th, commutator), c = Math.cos(th);
  return N * B * AREA * I * (commutator ? Math.abs(c) : c);
}

/** One time step of the rotor: returns the new angle and speed. Dry friction holds it still if the torque is too small. */
export function step(th: number, w: number, U: number, N: number, B: number, commutator: boolean, dt: number): [number, number] {
  const M = torque(U, N, B, w, th, commutator) - B_LOAD * w;
  if (w === 0) {
    if (Math.abs(M) <= M_FR) return [th, 0];
    const w1 = ((M - M_FR * Math.sign(M)) / J) * dt;
    return [th + w1 * dt, w1];
  }
  let w2 = w + ((M - M_FR * Math.sign(w)) / J) * dt;
  if (Math.sign(w2) !== Math.sign(w)) w2 = 0;
  return [th + w2 * dt, w2];
}

/** Steady speed with the commutator, rad/s (torque averaged over a turn); 0 if the motor cannot start. */
export function steadyOmega(U: number, N: number, B: number): number {
  const k = N * B * AREA, w = ((2 * k * U) / (Math.PI * R) - M_FR) / ((k * k) / (2 * R) + B_LOAD);
  return Math.max(0, w);
}

/** Revolutions per second from angular speed. */
export const revs = (w: number): number => w / (2 * Math.PI);
