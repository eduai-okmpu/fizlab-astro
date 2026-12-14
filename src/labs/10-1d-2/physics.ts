/** 10.1D-2 Types of equilibrium: a ball on a curved surface and a ruler on an axis; the shape of the potential energy near the equilibrium decides. */

/** Free-fall acceleration, m/s². */
export const G = 9.81;
/** Ruler length, m. */
export const ROD = 0.5;
/** Damping of the motion (rolling friction, friction at the axis), 1/s. */
export const DAMP = 0.7;

export type Kind = 'stable' | 'unstable' | 'neutral';
/** The six bodies: a ball on y = kx² (k in 1/m) or a ruler with its centre of mass a distance d (m) below the axis. */
export const CASES: { id: string; kind: 'ball' | 'rod'; p: number; type: Kind; kk: string; en: string }[] = [
  { id: 'bowl', kind: 'ball', p: 1.6, type: 'stable', kk: 'Шар ойыс ыдыстың түбінде', en: 'A ball at the bottom of a bowl' },
  { id: 'dome', kind: 'ball', p: -1.6, type: 'unstable', kk: 'Шар дөңес беттің төбесінде', en: 'A ball on top of a dome' },
  { id: 'flat', kind: 'ball', p: 0, type: 'neutral', kk: 'Шар горизонталь үстелде', en: 'A ball on a level table' },
  { id: 'hang', kind: 'rod', p: 0.12, type: 'stable', kk: 'Сызғыш, ось масса центрінен жоғары', en: 'A ruler, axis above the centre of mass' },
  { id: 'up', kind: 'rod', p: -0.12, type: 'unstable', kk: 'Сызғыш, ось масса центрінен төмен', en: 'A ruler, axis below the centre of mass' },
  { id: 'mid', kind: 'rod', p: 0, type: 'neutral', kk: 'Сызғыш, ось масса центрі арқылы өтеді', en: 'A ruler, axis through the centre of mass' },
];

/** Height of the surface y = kx², m. */
export const surface = (k: number, x: number): number => k * x * x;
/** Acceleration of a ball rolling on y = kx² (solid ball, g·5/7), with damping. */
export const ballAccel = (k: number, x: number, v: number): number => -(5 / 7) * G * (2 * k * x) / (1 + 4 * k * k * x * x) - DAMP * v;
/** Angular acceleration of a ruler on an axis, the centre of mass d below the axis: θ'' = −(mgd/I) sin θ, I = m(L²/12 + d²). */
export const rodAccel = (d: number, th: number, w: number): number => -(G * d / (ROD * ROD / 12 + d * d)) * Math.sin(th) - DAMP * w;
/** Potential energy per unit mass of the ball, J/kg: U = g·kx². */
export const ballEnergy = (k: number, x: number): number => G * surface(k, x);
/** Potential energy per unit mass of the ruler, J/kg: U = −g·d·cos θ. */
export const rodEnergy = (d: number, th: number): number => -G * d * Math.cos(th);
/** Type of equilibrium from the curvature of the potential energy at the equilibrium point. */
export const typeFrom = (curvature: number): Kind => (curvature > 1e-9 ? 'stable' : curvature < -1e-9 ? 'unstable' : 'neutral');
/** Curvature of the potential energy at the equilibrium (x = 0 or θ = 0) for a case. */
export const curvature = (kind: 'ball' | 'rod', p: number): number => (kind === 'ball' ? 2 * G * p : G * p);
/** One small step of the motion [position, speed] over dt (semi-implicit Euler). */
export const step = (kind: 'ball' | 'rod', p: number, q: number, v: number, dt: number): [number, number] => {
  const a = kind === 'ball' ? ballAccel(p, q, v) : rodAccel(p, q, v);
  const nv = v + a * dt;
  return [q + nv * dt, nv];
};
