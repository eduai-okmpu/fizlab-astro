/** 8.4-2 A home-made electroscope: two foil leaves on a wire, charged by contact or by induction. */
export const K = 8.99e9; // N·m²/C²
export const G = 9.8; // m/s²
export const LEAF = { m: 5e-6, l: 0.04 }; // one foil leaf: 5 mg, 4 cm
export const BETA = 0.5; // share of the rod's charge that a touching rod pushes onto the leaves by induction
export const D_IND = 0.05; // m, distance at which induction falls to half
export const SHARE = 0.3; // part of the charge difference that flows when the rod touches the knob

/**
 * Angle of each leaf to the vertical for a total charge q on the two leaves,
 * rad: the leaves (q/2 each, 2l·sin α apart at their ends) repel until
 * K(q/2)²/r² = mg·tg α.
 */
export function leafAngle(q: number): number {
  if (Math.abs(q) < 1e-15) return 0;
  const f = (a: number) => (K * (q / 2) ** 2) / (2 * LEAF.l * Math.sin(a)) ** 2 - LEAF.m * G * Math.tan(a);
  let lo = 1e-6, hi = (85 * Math.PI) / 180;
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; f(m) > 0 ? (lo = m) : (hi = m); }
  return (lo + hi) / 2;
}
/** Charge that a charged rod d metres from the knob pushes down to the leaves (same sign as the rod), C. */
export const induced = (qRod: number, d: number): number => (BETA * qRod) / (1 + (d / D_IND) ** 2);
/** Charge on the leaves: the electroscope's own charge plus the induced part, C. */
export const leafCharge = (qE: number, qRod: number, d: number): number => qE + induced(qRod, d);
/** The rod touches the knob: part of the charge flows; returns [electroscope, rod]. Total charge is kept. */
export function contact(qE: number, qRod: number, share = SHARE): [number, number] {
  const dq = share * (qRod - qE);
  return [qE + dq, qRod - dq];
}
/** With a finger on the knob, charge flows to or from the earth until the leaves are neutral; returns the electroscope's charge, C. */
export const grounded = (qRod: number, d: number): number => -induced(qRod, d);
