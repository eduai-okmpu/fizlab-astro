/** 8.6-1 Field of a bar magnet (two-pole model) and the deflection of a compass in the Earth's field. */
export const K = 1e-7; // μ0/4π, T·m/A
export const B_EARTH = 20e-6; // T, horizontal part of the Earth's field
export const MOMENT = 1.0; // A·m², magnetic moment of the school bar magnet
export const POLE_GAP = 0.06; // m, distance between the poles of an 8 cm magnet

/** Field on the axis of a bar magnet at distance r (m) from its centre, T. */
export const axialField = (r: number, m = MOMENT, l = POLE_GAP): number => K * (m / l) * (1 / (r - l / 2) ** 2 - 1 / (r + l / 2) ** 2);

/** Far-field (point dipole) value on the axis, T: 2Km/r³. */
export const dipoleAxial = (r: number, m = MOMENT): number => (2 * K * m) / r ** 3;

/** Compass deflection from north, degrees, when a field B (T) acts at right angles to the Earth's field. */
export const deflection = (B: number, Be = B_EARTH): number => (Math.atan(B / Be) * 180) / Math.PI;

/** Field found back from a deflection angle (degrees), T. */
export const fieldFromAngle = (deg: number, Be = B_EARTH): number => Be * Math.tan((deg * Math.PI) / 180);
