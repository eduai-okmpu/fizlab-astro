/** 10.1C-3 A conical pendulum: a ball on a thread moves on a horizontal circle; the centripetal force from the motion is compared with mgR/h and with a spring balance. */

/** Free-fall acceleration, m/s². */
export const G = 9.81;
/** Thread length (pivot to the centre of the ball), m. */
export const LEN = 0.60;

/** Height of the pivot above the plane of the circle: h = √(l² − R²). */
export const height = (l: number, R: number): number => Math.sqrt(l * l - R * R);
/** Period of a conical pendulum: T = 2π√(h/g). */
export const period = (l: number, R: number, g = G): number => 2 * Math.PI * Math.sqrt(height(l, R) / g);
/** Centripetal force found from the motion: F = 4π²mR/T². */
export const forceFromMotion = (m: number, R: number, T: number): number => (4 * Math.PI * Math.PI * m * R) / (T * T);
/** Resultant of gravity and thread tension from the geometry: F = mgR/h. */
export const forceFromGeometry = (m: number, R: number, h: number, g = G): number => (m * g * R) / h;
/** Horizontal pull of a spring balance that holds the ball at rest at distance R from the vertical: F = mg tan θ = mgR/h. */
export const balancePull = (m: number, l: number, R: number, g = G): number => forceFromGeometry(m, R, height(l, R), g);
/** Thread tension: T = mgl/h. */
export const tension = (m: number, l: number, R: number, g = G): number => (m * g * l) / height(l, R);
/** Speed of the ball on the circle: v = 2πR/T. */
export const speed = (R: number, T: number): number => (2 * Math.PI * R) / T;
