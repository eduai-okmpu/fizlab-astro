/** 11.2B-1 Refractive index of a glass plate by the circle method: n = sin α / sin β = AE/CD for a circle of radius R about the point of entry. */
export const RAD = Math.PI / 180;

/** Plates: refractive index (the unknown one is set at random). */
export const PLATES = [
  { id: 'crown', kk: 'Крон шыны', en: 'Crown glass', n: 1.52, tint: 'rgba(170,215,225,0.45)' },
  { id: 'flint', kk: 'Флинт шыны', en: 'Flint glass', n: 1.62, tint: 'rgba(185,200,235,0.5)' },
  { id: 'acryl', kk: 'Органикалық шыны', en: 'Acrylic', n: 1.49, tint: 'rgba(200,225,240,0.45)' },
  { id: 'x', kk: 'Белгісіз пластинка', en: 'Unknown plate', n: 0, tint: 'rgba(190,230,210,0.45)' },
] as const;

/** Angle of refraction β, degrees, for light entering a medium n from air at α degrees. */
export const refractAngle = (a: number, n: number): number => Math.asin(Math.sin(a * RAD) / n) / RAD;

/** The two segments, mm, cut by a circle of radius R mm: AE = R sin α (in air), CD = R sin β (in glass). */
export function segments(a: number, n: number, R: number): { AE: number; CD: number } {
  return { AE: R * Math.sin(a * RAD), CD: R * Math.sin(refractAngle(a, n) * RAD) };
}

/** Refractive index from the measured segments: n = AE/CD. */
export const indexFrom = (AE: number, CD: number): number => AE / CD;

/** Sideways shift of the ray leaving a plate of thickness h: h·sin(α − β)/cos β. */
export const shift = (a: number, n: number, h: number): number => {
  const b = refractAngle(a, n);
  return (h * Math.sin((a - b) * RAD)) / Math.cos(b * RAD);
};

/** A random refractive index for the unknown plate (1.45…1.75, two decimals). */
export const randomN = (r = Math.random()): number => Math.round((1.45 + r * 0.3) * 100) / 100;
