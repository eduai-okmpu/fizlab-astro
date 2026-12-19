/**
 * Quality pass B (grade 11 waves and optics): small drawing helpers shared by
 * the reworked labs 11-1C and 11-2A/B.
 */
import * as kit from '../../kit';
type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/**
 * A see-through school protractor about (x, y), radius r: its zero along the canvas angle a0 (rad),
 * degrees growing clockwise on screen up to `deg`, ticks every degree, numbers every 10°.
 */
export function protractor(c: C2, x: number, y: number, r: number, a0: number, deg = 90) {
  const a1 = a0 + (deg * Math.PI) / 180, band = 30;
  c.save();
  c.fillStyle = 'rgba(255,252,236,0.78)'; c.strokeStyle = 'rgba(120,110,80,0.7)'; c.lineWidth = 1;
  c.beginPath(); c.arc(x, y, r, a0, a1); c.arc(x, y, r - band, a1, a0, true); c.closePath(); c.fill(); c.stroke();
  for (let d = 0; d <= deg; d++) {
    const t = a0 + (d * Math.PI) / 180, L = d % 10 === 0 ? 11 : d % 5 === 0 ? 7 : 4;
    kit.line(c, x + Math.cos(t) * r, y + Math.sin(t) * r, x + Math.cos(t) * (r - L), y + Math.sin(t) * (r - L), D.ink, d % 10 === 0 ? 1.1 : 0.6);
    if (d % 10 === 0) kit.txt(c, String(d), x + Math.cos(t) * (r - 20), y + Math.sin(t) * (r - 20), { size: 9, color: D.ink });
  }
  kit.line(c, x, y, x + Math.cos(a0) * r, y + Math.sin(a0) * r, 'rgba(120,110,80,0.6)', 1);
  kit.circle(c, x, y, 3, D.ink, null);
  c.restore();
}

/** A rounded info card with lines of text; the first line bold. */
export function card(c: C2, x: number, y: number, w: number, lines: string[], o: { size?: number; gap?: number; title?: string } = {}) {
  const size = o.size ?? 14, gap = o.gap ?? size + 12, top = o.title ? 26 : 12;
  const h = top + lines.length * gap + 4;
  kit.box(c, x, y, w, h, D.soft, D.rule, 6);
  if (o.title) kit.txt(c, o.title, x + 14, y + 15, { size: 11, color: D.mute, align: 'left' });
  lines.forEach((s, i) => kit.txt(c, s, x + 14, y + top + gap / 2 + i * gap, { size, align: 'left', weight: i === 0 ? 600 : 400 }));
  return h;
}
