/** 9.4A-4 Rutherford scattering: an α particle moving past a nucleus under Coulomb repulsion. Lengths in fm. */
export const KE2 = 1.44; // MeV·fm, e²/(4πε₀)

/** Target nuclei: charge number Z and mass number A. */
export const TARGETS = [
  { id: 'Au', kk: 'Алтын', en: 'Gold', Z: 79, A: 197 },
  { id: 'Ag', kk: 'Күміс', en: 'Silver', Z: 47, A: 108 },
  { id: 'Cu', kk: 'Мыс', en: 'Copper', Z: 29, A: 64 },
  { id: 'Al', kk: 'Алюминий', en: 'Aluminium', Z: 13, A: 27 },
];

/** Closest distance (fm) an α particle of energy E (MeV) reaches in a head-on collision: d = k·2Ze²/E. */
export const closestApproach = (Z: number, E: number): number => (KE2 * 2 * Z) / E;
/** Radius of a nucleus, fm: R ≈ 1.2·A^(1/3). */
export const nuclearRadius = (A: number): number => 1.2 * Math.cbrt(A);
/** Scattering angle, degrees, for impact parameter b (fm): tan(θ/2) = d/(2b). */
export const scatterAngle = (b: number, d: number): number => (2 * Math.atan2(d, 2 * b) * 180) / Math.PI;

/**
 * Path of the α particle: starts far to the left at height b, moves right with
 * unit speed, pushed by a = (d/2)·r/r³ (this follows from m·a = k·2Ze²/r² with
 * E = mv²/2). Returns the points inside radius `keep` and the final angle (degrees).
 */
export function trajectory(b: number, d: number, keep = 400): { pts: [number, number][]; angle: number } {
  const R0 = 6000;
  let x = -Math.sqrt(Math.max(R0 * R0 - b * b, 0)), y = b, vx = 1, vy = 0;
  const pts: [number, number][] = [];
  const acc = (x: number, y: number): [number, number] => { const r = Math.hypot(x, y), k = d / 2 / (r * r * r); return [k * x, k * y]; };
  let [ax, ay] = acc(x, y);
  for (let i = 0; i < 200000; i++) {
    const r = Math.hypot(x, y);
    if (r > R0 && x * vx + y * vy > 0) break;
    const dt = Math.max(0.002, Math.min(20, 0.01 * r));
    vx += ax * dt / 2; vy += ay * dt / 2;
    x += vx * dt; y += vy * dt;
    [ax, ay] = acc(x, y);
    vx += ax * dt / 2; vy += ay * dt / 2;
    if (Math.hypot(x, y) < keep) pts.push([x, y]);
  }
  return { pts, angle: (Math.atan2(vy, vx) * 180) / Math.PI };
}

/** Which of the angle bins 0–10°, 10–30°, 30–90°, 90–180° an angle falls in. */
export const angleBin = (deg: number): number => (Math.abs(deg) < 10 ? 0 : Math.abs(deg) < 30 ? 1 : Math.abs(deg) < 90 ? 2 : 3);
