/** 10.4B-2 Lenz's rule: the induced current opposes the change of flux that causes it. A closed ring is repelled by an approaching magnet and attracted by a receding one; a magnet falling through a metal tube is braked by eddy currents. */
export type Pole = 'N' | 'S';
export type Motion = 'in' | 'out';
export type Ring = 'closed' | 'cut';
export type Turn = 'cw' | 'ccw' | 'none';
export type Force = 'repel' | 'attract' | 'none';

/** Change of the flux through the ring: +1 when it grows (magnet approaches), −1 when it falls. */
export const fluxChange = (m: Motion): 1 | -1 => (m === 'in' ? 1 : -1);

/** The pole that the ring's face turned to the magnet becomes, or null when no current can flow. */
export function facePole(p: Pole, m: Motion, r: Ring): Pole | null {
  if (r === 'cut') return null;
  return fluxChange(m) > 0 ? p : p === 'N' ? 'S' : 'N';
}

/** Direction of the induced current as seen from the magnet: a north face has an anticlockwise current. */
export function current(p: Pole, m: Motion, r: Ring): Turn {
  const f = facePole(p, m, r);
  return f === null ? 'none' : f === 'N' ? 'ccw' : 'cw';
}

/** What the ring does: like poles facing repel, unlike attract. */
export function force(p: Pole, m: Motion, r: Ring): Force {
  const f = facePole(p, m, r);
  return f === null ? 'none' : f === p ? 'repel' : 'attract';
}

/** All eight situations, for a quiz. */
export const SITUATIONS: { p: Pole; m: Motion; r: Ring }[] = (['N', 'S'] as Pole[]).flatMap((p) => (['in', 'out'] as Motion[]).flatMap((m) => (['closed', 'cut'] as Ring[]).map((r) => ({ p, m, r }))));

/* ---- Magnet falling through a conducting tube: eddy currents brake it (Lenz's rule in numbers). ---- */
export const G = 9.81; // m/s²
export const MU0 = 4e-7 * Math.PI; // T·m/A
export const H_TUBE = 1.0; // m, distance between the two light gates
export const M_MAG = 0.0102; // kg, NdFeB cylinder Ø12 mm × 12 mm
export const MOMENT = 1.35; // A·m², magnetic moment of that magnet (Br ≈ 1,25 T)
export const COIL_N = 200; // turns of the pick-up coil round the middle of the tube
export const COIL_A = 0.009; // m, radius of the pick-up coil
export const R_LOOP = 1000; // Ω, coil + galvanometer
export const SIGMA_CU = 5.96e7; // S/m
const V_REF = 0.12, D_REF = 1.5e-3; // m/s and m: steady speed in a copper tube with a 1,5 mm wall

/** Tubes: conductivity σ (S/m) and the share of eddy currents left (a lengthwise slit breaks the rings). */
export const TUBES = [
  { id: 'cu', kk: 'Мыс', en: 'Copper', sigma: SIGMA_CU, keep: 1, color: '#c8743a' },
  { id: 'al', kk: 'Алюминий', en: 'Aluminium', sigma: 3.77e7, keep: 1, color: '#b9bec7' },
  { id: 'brass', kk: 'Жез', en: 'Brass', sigma: 1.5e7, keep: 1, color: '#d4b44a' },
  { id: 'steel', kk: 'Тот баспайтын болат', en: 'Stainless steel', sigma: 1.4e6, keep: 1, color: '#8d98a8' },
  { id: 'slit', kk: 'Тілігі бар мыс', en: 'Copper with a slit', sigma: SIGMA_CU, keep: 0.06, color: '#c8743a' },
  { id: 'pvc', kk: 'Пластик', en: 'Plastic', sigma: 0, keep: 1, color: '#dfe6ee' },
] as const;
export type Tube = (typeof TUBES)[number];

/** Braking coefficient k (N·s/m) in F = k·v: proportional to σ and to the wall thickness d (m). */
export const braking = (t: { sigma: number; keep: number }, d: number): number => ((M_MAG * G) / V_REF) * ((t.sigma * t.keep * d) / (SIGMA_CU * D_REF));

/** Steady (terminal) speed v = mg/k, m/s; Infinity in a tube that does not conduct. */
export const terminal = (k: number): number => (k > 0 ? (M_MAG * G) / k : Infinity);

/** Speed after falling for t seconds from rest: v = v_t(1 − e^(−gt/v_t)). */
export const speedAt = (t: number, vt: number): number => (Number.isFinite(vt) ? vt * (1 - Math.exp((-G * t) / vt)) : G * t);

/** Distance fallen after t seconds from rest, m. */
export const fallen = (t: number, vt: number): number => (Number.isFinite(vt) ? vt * t - ((vt * vt) / G) * (1 - Math.exp((-G * t) / vt)) : (G * t * t) / 2);

/** Time to fall the height h from rest, s (bisection on fallen()). */
export function fallTime(vt: number, h = H_TUBE): number {
  let a = 0, b = 1;
  while (fallen(b, vt) < h) b *= 2;
  for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (fallen(m, vt) < h) a = m; else b = m; }
  return (a + b) / 2;
}

/**
 * EMF in the pick-up coil, V, when the magnet is z metres past the coil centre (z < 0: still above it)
 * and falls at v m/s. `northDown` = the magnet falls north pole first. Positive EMF drives the current
 * that makes the coil's upper face a north pole.
 */
export function coilEmf(z: number, v: number, northDown: boolean): number {
  const u = z / COIL_A, phi0 = (MU0 * MOMENT) / (2 * COIL_A);
  const dPhiDz = phi0 * (-3 * z) / (COIL_A * COIL_A) * (1 + u * u) ** -2.5; // flux for a moment pointing up
  const s = northDown ? -1 : 1;
  return -COIL_N * s * dPhiDz * v;
}

/** Braking coefficient from a measured fall time: k = mg/v with v = h/t (valid when the speed is steady). */
export const brakingFrom = (t: number, h = H_TUBE): number => (M_MAG * G * t) / h;
