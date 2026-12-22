/**
 * Quality pass, worker H (grade 10: conservation laws, fluids, kinetic theory,
 * gas laws): small drawing helpers shared by the reworked labs 10-1E, 10-1F,
 * 10-2A and 10-2B. All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/**
 * A short wooden scale whose zero is at x0 and whose values grow to the LEFT
 * (a compression scale): cm numbers, half-cm and mm ticks, `cm` long.
 */
export function leftScale(c: C2, x0: number, y: number, cm: number, px: number, o: { h?: number; unit?: string } = {}) {
  const h = o.h ?? 26;
  kit.box(c, x0 - cm * px - 10, y, cm * px + 20, h, '#f3e3b9', D.woodDark, 2);
  for (let mm = 0; mm <= cm * 10; mm++) {
    const X = x0 - (mm / 10) * px, L = mm % 10 === 0 ? 11 : mm % 5 === 0 ? 8 : 4;
    if (px < 25 && mm % 10 !== 0 && mm % 5 !== 0) continue;
    kit.line(c, X, y, X, y + L, D.ink, mm % 10 === 0 ? 1.2 : 0.8);
    const every = px < 16 ? 2 : 1;
    if (mm % (10 * every) === 0) kit.txt(c, String(mm / 10), X, y + 19, { size: 10 });
  }
  if (o.unit) kit.txt(c, o.unit, x0 - cm * px - 14, y + h / 2, { size: 10, color: D.mute, align: 'right' });
}

/** A rounded card of label–value lines (labels muted on the left, values bold on the right). */
export function infoCard(c: C2, x: number, y: number, w: number, rows: [string, string][], o: { title?: string; size?: number; gap?: number } = {}) {
  const size = o.size ?? 13, gap = o.gap ?? size + 10, top = o.title ? 26 : 8;
  const h = top + rows.length * gap + 6;
  kit.box(c, x, y, w, h, D.soft, D.rule, 6);
  if (o.title) kit.txt(c, o.title, x + 12, y + 15, { size: 11, color: D.mute, align: 'left' });
  rows.forEach(([a, b], i) => {
    const yy = y + top + gap / 2 + i * gap;
    kit.txt(c, a, x + 12, yy, { size, color: D.mute, align: 'left' });
    kit.txt(c, b, x + w - 12, yy, { size, weight: 600, align: 'right' });
  });
  return h;
}

/**
 * A small live strip chart in a framed box: points [t, y] drawn as a line, an
 * optional dashed reference level, numbered y ticks every `ystep`.
 */
export function stripChart(c: C2, x: number, y: number, w: number, h: number, pts: [number, number][], o: { t1: number; y0: number; y1: number; ystep: number; ref?: number; color?: string; lang: kit.Lang; title?: string; xl?: string; digits?: number }) {
  kit.box(c, x, y, w, h, '#fff', D.line, 4);
  const X = (t: number) => x + (t / o.t1) * w, Y = (v: number) => y + h - ((v - o.y0) / (o.y1 - o.y0)) * h;
  for (let v = Math.ceil(o.y0 / o.ystep) * o.ystep; v <= o.y1 + 1e-9; v += o.ystep) {
    kit.line(c, x, Y(v), x + w, Y(v), D.rule, 1);
    kit.txt(c, kit.num(v, o.digits ?? 0, o.lang), x - 5, Y(v), { size: 10, color: D.mute, align: 'right' });
  }
  if (o.ref !== undefined && o.ref > o.y0 && o.ref < o.y1) kit.line(c, x, Y(o.ref), x + w, Y(o.ref), D.green, 1.4, [6, 4]);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.strokeStyle = o.color ?? D.ac; c.lineWidth = 2; c.beginPath();
  pts.forEach(([t, v], i) => (i ? c.lineTo(X(t), Y(v)) : c.moveTo(X(t), Y(v))));
  c.stroke(); c.restore();
  if (o.title) kit.txt(c, o.title, x, y - 10, { size: 11, color: D.mute, align: 'left' });
  if (o.xl) kit.txt(c, o.xl, x + w, y + h + 11, { size: 10, color: D.mute, align: 'right' });
}

/** True when a typed reading is within half a scale division of the true value. */
export const withinHalf = (typed: number, truth: number, division: number): boolean => Math.abs(typed - truth) <= division / 2 + 1e-9 + ((globalThis as any).fzTol ?? 0) * Math.abs(truth);

/**
 * A horizontal syringe like H-gas's, but its scale is printed along the top edge of the
 * barrel with the numbers above it, so the plunger never hides a number. Barrel from x to
 * x + len (0…max mL), nozzle on the left, plunger face at volume v. Returns the face x.
 */
export function syringeTop(c: C2, x: number, y: number, len: number, max: number, v: number, o: { minor: number; major: number; unit: string; gas?: string; lang: kit.Lang }) {
  const px = len / max, hh = 26, face = x + v * px;
  c.fillStyle = o.gas ?? 'rgba(200,220,245,0.55)'; c.fillRect(x, y - hh, v * px, 2 * hh);
  kit.box(c, face, y - hh + 2, 10, 2 * hh - 4, '#4a4f5a', null, 2);
  kit.box(c, face + 10, y - 5, len, 10, '#d5d8de', D.metalDark, 2);
  kit.box(c, face + 10 + len, y - 26, 10, 52, '#b9bec7', D.metalDark, 2);
  c.strokeStyle = D.glass; c.lineWidth = 2; c.strokeRect(x, y - hh, len + 4, 2 * hh);
  kit.box(c, x + len + 4, y - hh - 4, 8, 2 * hh + 8, '#e3e5ea', D.glass, 2);
  kit.box(c, x - 26, y - 5, 26, 10, '#e3e5ea', D.glass, 2);
  kit.scale(c, { x, y: y - hh, from: 0, to: max, px, minor: o.minor, major: o.major, side: 1, tick: 9, size: 11, fmt: (q) => kit.num(q, 0, o.lang) });
  kit.txt(c, o.unit, x + len + 26, y - hh - 17, { size: 11, color: D.mute, align: 'left' });
  return face;
}

/**
 * The region around an H-gas gauge's needle tip for a magnifier: wider than H-gas's
 * gaugeSpot and reaching in to the numbers, so a whole number is usually in view.
 */
export function gaugeSpotWide(x: number, y: number, r: number, v: number, min: number, max: number): [number, number, number, number] {
  const a = Math.PI * 0.75 + 1.5 * Math.PI * ((kit.clamp(v, min, max) - min) / (max - min));
  const tx = x + (r - 17) * Math.cos(a), ty = y + (r - 17) * Math.sin(a);
  return [tx - 36, ty - 27, 72, 54];
}
