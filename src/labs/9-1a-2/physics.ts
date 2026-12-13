/** 9.1A-2 A ball leaves a table edge horizontally and falls to the floor. Air resistance is neglected. */
export const G = 9.81; // m/s²

/** Release heights on the curved chute, m (marks 1…5). */
export const MARKS = [0.05, 0.09, 0.13, 0.17, 0.21];

/** Speed of a solid ball after rolling down a height hr without slipping: v = √(10/7·g·hr). */
export const launchSpeed = (hr: number): number => Math.sqrt((10 / 7) * G * hr);
/** Time to fall a height h from rest vertically: t = √(2h/g). */
export const fallTime = (h: number): number => Math.sqrt((2 * h) / G);
/** Horizontal range on the floor: l = v0·√(2h/g). */
export const range = (v0: number, h: number): number => v0 * fallTime(h);
/** Launch speed found from the range and the height: v0 = l·√(g/2h). */
export const speedFrom = (l: number, h: number): number => l / fallTime(h);
/** Position after time t: x = v0·t, y (drop below the edge) = gt²/2. */
export const position = (v0: number, t: number): [number, number] => [v0 * t, (G * t * t) / 2];
/** Speed at landing: v = √(v0² + 2gh). */
export const landingSpeed = (v0: number, h: number): number => Math.sqrt(v0 * v0 + 2 * G * h);
