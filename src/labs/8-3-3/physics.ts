/**
 * 8.3-3 The four-stroke petrol engine. The crank angle φ (0…720°) sets the
 * piston position and the stroke; the ideal Otto cycle gives the pressure.
 * The measured model has an 80 mm bore and stroke: the student reads the
 * piston depth (mm) and the gas pressure (MPa) and builds the p–V diagram.
 */
export type Stroke = 'intake' | 'compression' | 'power' | 'exhaust';
export const STROKES: Stroke[] = ['intake', 'compression', 'power', 'exhaust'];
export const GAMMA = 1.4;

/** Stroke at crank angle φ, degrees (0 = top dead centre at the start of intake). */
export const strokeAt = (phi: number): Stroke => STROKES[Math.floor((((phi % 720) + 720) % 720) / 180)];

/** Valves at angle φ: intake open in the intake stroke, exhaust open in the exhaust stroke. */
export const valves = (phi: number) => ({ intake: strokeAt(phi) === 'intake', exhaust: strokeAt(phi) === 'exhaust' });

/** Distance of the piston pin from the crank axis, for crank radius r and rod length l: x = r·cosφ + √(l² − r²sin²φ). */
export const pistonX = (phi: number, r: number, l: number): number => {
  const a = (phi * Math.PI) / 180;
  return r * Math.cos(a) + Math.sqrt(l * l - (r * Math.sin(a)) ** 2);
};

/** Cylinder volume as a share of the largest volume, for compression ratio eps. */
export const volumeShare = (phi: number, eps: number, r = 1, l = 3.5): number => {
  const sweep = (l + r - pistonX(phi, r, l)) / (2 * r); // 0 at top, 1 at bottom
  const vc = 1 / eps;
  return vc + (1 - vc) * sweep;
};

/** Ideal Otto-cycle pressure, in atmospheres, at angle φ; the fuel burns at top dead centre and multiplies the pressure by `boost`. */
export function pressure(phi: number, eps: number, boost = 3.5): number {
  const s = strokeAt(phi), v = volumeShare(phi, eps);
  if (s === 'intake' || s === 'exhaust') return 1;
  if (s === 'compression') return Math.pow(1 / v, GAMMA);
  return boost * Math.pow(eps, GAMMA) * Math.pow(1 / (eps * v), GAMMA);
}

/** Efficiency of the ideal Otto cycle: η = 1 − 1/ε^(γ−1). */
export const ottoEfficiency = (eps: number): number => 1 - 1 / eps ** (GAMMA - 1);

/** Engine speed in revolutions per minute to power strokes per second (one in two turns). */
export const powerStrokes = (rpm: number): number => rpm / 120;

/* ---- the measured model: a cylinder 80 mm across with an 80 mm stroke ---- */

/** Bore (diameter of the cylinder) and stroke of the model engine, mm. */
export const BORE = 80;
export const STROKE_MM = 80;
/** Rod length over crank radius, as in volumeShare. */
export const ROD = 3.5;
/** Atmospheric pressure, MPa. */
export const P_ATM = 0.1;
/** Temperature of the fresh mixture, K, and its rise when it burns at top dead centre, K. */
export const T_IN = 300;
export const DT_BURN = 1400;

/** Height of the combustion chamber (piston at top dead centre), mm: h₂ = s/(ε − 1), so that ε = (h₂ + s)/h₂. */
export const chamber = (eps: number, s = STROKE_MM): number => s / (eps - 1);

/** Distance from the cylinder head to the piston crown at crank angle φ, mm. */
export const depth = (phi: number, eps: number, s = STROKE_MM): number => chamber(eps, s) + s * ((ROD + 1 - pistonX(phi, 1, ROD)) / 2);

/** Area of the piston, cm²: S = πd²/4. */
export const pistonArea = (d = BORE): number => (Math.PI * (d / 10) ** 2) / 4;

/** Volume of gas above the piston when the crown is h mm below the head, cm³: V = S·h. */
export const cylVolume = (h: number, d = BORE): number => pistonArea(d) * (h / 10);

/**
 * Absolute gas pressure in the cylinder at crank angle φ, MPa: atmospheric in
 * the intake and exhaust strokes, the mixture squeezed without heat exchange
 * (p·V^γ = const) in compression, and in the power stroke the burnt gas,
 * heated by DT_BURN at top dead centre, expanding the same way.
 */
export function gasPressure(phi: number, eps: number): number {
  const s = strokeAt(phi), v = volumeShare(phi, eps);
  if (s === 'intake' || s === 'exhaust') return P_ATM;
  if (s === 'compression') return P_ATM * Math.pow(1 / v, GAMMA);
  const T2 = T_IN * eps ** (GAMMA - 1), p3 = P_ATM * eps ** GAMMA * ((T2 + DT_BURN) / T2);
  return p3 * Math.pow(1 / (eps * v), GAMMA);
}

/** Compression ratio from the largest and the smallest volume, ε = V₁/V₂. */
export const ratioFrom = (V1: number, V2: number): number => V1 / V2;
