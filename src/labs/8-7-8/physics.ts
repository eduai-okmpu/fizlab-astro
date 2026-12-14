/** 8.7-8 The eye and the camera as lenses that form a real image: the eye changes its power, the camera moves its lens. */
export const EYES = [
  { id: 'normal', kk: 'Қалыпты көз', en: 'Normal eye', v: 17.0 },
  { id: 'myopia', kk: 'Алыстан көрмейтін көз (миопия)', en: 'Short-sighted eye (myopia)', v: 18.0 },
  { id: 'hyper', kk: 'Жақыннан көрмейтін көз (гиперметропия)', en: 'Long-sighted eye (hyperopia)', v: 16.0 },
] as const;
export const D_RELAX = 1000 / 17; // dioptres, relaxed eye (reduced eye model, lens–retina 17 mm)
export const AMPL = 4; // dioptres of accommodation (adult)
export const CAM_F = 50; // mm, camera lens

/** Power the eye would need, dioptres, to focus an object at d metres on a retina v mm behind the lens. */
export const needPower = (d: number, v: number): number => 1 / d + 1000 / v;

/** Power the eye actually takes (it can only change within its range), plus glasses, dioptres. */
export const eyePower = (d: number, v: number, glasses = 0): number => Math.min(D_RELAX + AMPL, Math.max(D_RELAX, needPower(d, v) - glasses)) + glasses;

/** Where the image forms behind the eye lens, mm, for an object at d metres and total power P. */
export const imageMm = (d: number, P: number): number => 1000 / (P - 1 / d);

/** Lens-to-sensor distance of the camera, mm, to focus an object at d metres. */
export const cameraMm = (d: number, f = CAM_F): number => 1 / (1 / f - 1 / (d * 1000));

/** Far point and near point of an eye, metres (Infinity if it sees far away sharply). */
export function range(v: number): [number, number] {
  const far = 1 / (D_RELAX - 1000 / v), near = 1 / (D_RELAX + AMPL - 1000 / v);
  return [far <= 0 ? Infinity : far, near <= 0 ? Infinity : near];
}

/** Glasses, dioptres, that let the eye see at infinity (myopia) or read at 0.25 m (hyperopia). */
export function glassesFor(v: number): number {
  if (v > 17.01) return 1000 / v - D_RELAX;
  if (v < 16.99) return needPower(0.25, v) - (D_RELAX + AMPL);
  return 0;
}

/** Pupil diameter, mm, from the light level 0 (dark) … 1 (bright sun). */
export const pupil = (light: number): number => 8 - 6 * light;
