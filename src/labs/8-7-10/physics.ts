/** 8.7-10 The law of reflection: the angle of reflection equals the angle of incidence, both from the normal. */
export const RAD = Math.PI / 180;

/** Angle of reflection, degrees, for an angle of incidence a: β = α. */
export const reflectionAngle = (a: number): number => a;

/** Direction of the reflected ray for a mirror at angle phi (rad), as an angle (rad), from the incoming direction angle d (rad). */
export const reflectedDir = (d: number, phi: number): number => 2 * phi - d;

/** Angle between the incident and reflected rays, degrees: 2α. */
export const between = (a: number): number => 2 * a;

/** Turning a mirror by δ turns the reflected ray by 2δ. */
export const rayTurn = (delta: number): number => 2 * delta;
