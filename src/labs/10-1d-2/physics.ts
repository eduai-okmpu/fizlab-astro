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

/** Blocks for the tipping test: base b and height h, m. */
export const BLOCKS = [
  { id: 'cube', b: 0.10, h: 0.10, kk: 'Куб, 10 × 10 см', en: 'Cube, 10 × 10 cm' },
  { id: 'tall', b: 0.06, h: 0.18, kk: 'Биік білеуше, 6 × 18 см', en: 'Tall block, 6 × 18 cm' },
  { id: 'flat', b: 0.18, h: 0.08, kk: 'Жалпақ білеуше, 18 × 8 см', en: 'Flat block, 18 × 8 cm' },
];
/** Height of the centre of mass of a b × h block tilted by θ (rad) about its lower edge, m: y = (b/2) sin θ + (h/2) cos θ. */
export const comHeight = (b: number, h: number, th: number): number => (b / 2) * Math.sin(th) + (h / 2) * Math.cos(th);
/** Horizontal distance from the edge to the centre of mass (positive while it is still over the base), m. */
export const comLever = (b: number, h: number, th: number): number => (b / 2) * Math.cos(th) - (h / 2) * Math.sin(th);
/** Tipping angle in degrees: the block falls over once tg θ > b/h, θ = arctg(b/h). */
export const tipAngle = (b: number, h: number): number => (Math.atan(b / h) * 180) / Math.PI;
/** Angular acceleration of a block turning about its lower edge: θ'' = −(3g/(b² + h²))·lever (I = m(b² + h²)/3). */
export const tipAccel = (b: number, h: number, th: number): number => (-3 * G * comLever(b, h, th)) / (b * b + h * h);
