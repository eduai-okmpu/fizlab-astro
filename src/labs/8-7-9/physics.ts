/** 8.7-9 Shadows: a ball of diameter D lit by a source of diameter a; the shadow on a screen. Distances from the source, cm. */

/** Diameter of the full shadow (umbra) on the screen, cm (0 if there is none). */
export const umbra = (a: number, D: number, l: number, L: number): number => Math.max(0, a + ((D - a) * L) / l);

/** Outer diameter of the partial shadow (penumbra) on the screen, cm. */
export const penumbra = (a: number, D: number, l: number, L: number): number => -a + ((D + a) * L) / l;

/** Shadow of a point source: D·L/l. */
export const pointShadow = (D: number, l: number, L: number): number => (D * L) / l;
