/**
 * Quality pass, worker L (grade 9, kinematics and astronomy): a lab stand
 * with a clamp, a tape measure along any direction, a small titled panel and
 * a check of a typed reading against the true value.
 * All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** Is a typed reading within half a scale division of the true value? */
export const withinHalf = (typed: number, truth: number, division: number): boolean => Math.abs(typed - truth) <= division / 2 + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(truth);

/** Round down to a step, as a digital display does (1,809 s shows 1,80 s with step 0,01). */
export const floorTo = (v: number, step: number): number => Math.floor(v / step + 1e-9) * step;

/** A laboratory stand: base on the floor at x, a rod up to `top`, a boss and a clamp reaching `arm` px to the right. */
export function labStand(c: C2, x: number, floor: number, top: number, clampY: number, arm: number) {
  kit.box(c, x - 34, floor - 9, 76, 9, D.metalDark, null, 2);
  kit.line(c, x, floor - 9, x, top, D.metalDark, 6);
  kit.box(c, x - 7, clampY - 8, 14, 16, '#5b616b', null, 2);
  kit.line(c, x, clampY, x + arm, clampY, D.metalDark, 4);
}

/**
 * A tape measure laid from (x, y) along screen angle a, `cm` centimetres
 * long, `px` pixels per centimetre, its marks hanging below the edge.
 * Numbers every `every` cm; millimetre marks only when `mm` is true.
 */
export function tape(c: C2, x: number, y: number, a: number, cm: number, px: number, o: { every?: number; mm?: boolean; h?: number; size?: number; k?: number; fmt?: (cm: number) => string } = {}) {
  const h = o.h ?? 18, every = o.every ?? 10, k = o.k ?? 1;
  c.save(); c.translate(x, y); c.rotate(a);
  c.fillStyle = '#f6e7b4'; c.fillRect(-4, 0, cm * px + 8, h);
  c.strokeStyle = '#b49a55'; c.lineWidth = 1.2 / k; c.strokeRect(-4, 0, cm * px + 8, h);
  const step = o.mm ? 0.1 : 1;
  for (let i = 0; i * step <= cm + 1e-9; i++) {
    const v = i * step, mm = Math.round(v * 10), X = v * px;
    const L = mm % 100 === 0 ? h * 0.62 : mm % 50 === 0 ? h * 0.48 : mm % 10 === 0 ? h * 0.34 : h * 0.2;
    kit.line(c, X, 0, X, L, D.ink, (mm % 10 === 0 ? 0.9 : 0.6) / k);
    if (mm % (every * 10) === 0) kit.txt(c, o.fmt ? o.fmt(v) : String(Math.round(v)), X, h * 0.8, { size: o.size ?? 8.5, color: D.ink });
  }
  c.restore();
}

/** A light panel with a small grey title written inside its top-left corner. */
export function panel(c: C2, x: number, y: number, w: number, h: number, title = '') {
  kit.box(c, x, y, w, h, '#f8f9fb', D.rule, 8);
  if (title) kit.txt(c, title, x + 10, y + 14, { size: 11, align: 'left', color: D.mute });
}

/** A vector's name with a small arrow drawn over it (canvas fonts do not draw the combining arrow well). */
export function vecName(c: C2, name: string, x: number, y: number, color: string, size = 15) {
  kit.txt(c, name, x, y, { size, color, weight: 700 });
  c.font = kit.FONT(size, 700);
  const w = Math.max(8, c.measureText(name).width), top = y - size * 0.62;
  kit.arrow(c, x - w / 2, top, x + w / 2 + 1, top, color, 1.3, 4);
}

/** The middle of a vector from p to q moved d px to its left (seen along the vector): a place for its name. */
export const sideOf = (p: [number, number], q: [number, number], d: number): [number, number] => {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
  return [(p[0] + q[0]) / 2 + ((q[1] - p[1]) / L) * d, (p[1] + q[1]) / 2 - ((q[0] - p[0]) / L) * d];
};
