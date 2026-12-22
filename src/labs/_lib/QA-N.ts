/**
 * Quality pass, worker N (grade 9: oscillations and waves): a clamp stand with
 * an arm and a clamp, a shaded pendulum bob, a protractor scale under a pivot,
 * a stopwatch drawn at any size and a small framed counter.
 * All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';
import * as E from './E-waves';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** A clamp stand: base under x0, rod up to `top`, an arm out to `armTo` with a clamp block where the thread hangs (at armTo − 30). */
export function stand(c: C2, x0: number, top: number, bottom: number, armTo: number) {
  kit.box(c, x0 - 60, bottom - 14, 150, 14, '#9aa1ad', D.metalDark, 4);
  kit.box(c, x0 - 5, top - 6, 10, bottom - top - 8, '#c3c7cf', D.metalDark, 2);
  kit.box(c, x0 - 9, top - 2, 18, 18, '#7d8490', D.metalDark, 2);
  kit.box(c, x0 + 9, top + 2, armTo - x0 - 9, 9, '#c3c7cf', D.metalDark, 2);
  kit.box(c, armTo - 44, top - 4, 28, 22, '#7d8490', D.metalDark, 3);
}

/** A ball with a soft highlight, centred at (x, y). */
export function bob(c: C2, x: number, y: number, r: number, color: string) {
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.15, x, y, r);
  g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, color); g.addColorStop(1, color);
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  c.strokeStyle = D.line; c.lineWidth = 1.2; c.stroke();
}

/** A protractor arc of radius r under a pivot at (x, y): ticks every degree up to ±max, numbers every 10°. */
export function protractor(c: C2, x: number, y: number, r: number, max: number, lang: kit.Lang) {
  c.fillStyle = 'rgba(236,241,250,0.7)'; c.beginPath(); c.moveTo(x, y);
  c.arc(x, y, r, Math.PI / 2 - (max * Math.PI) / 180, Math.PI / 2 + (max * Math.PI) / 180); c.closePath(); c.fill();
  for (let d = -max; d <= max; d++) {
    const a = Math.PI / 2 - (d * Math.PI) / 180, L = d % 10 === 0 ? 10 : d % 5 === 0 ? 7 : 4;
    kit.line(c, x + (r - L) * Math.cos(a), y + (r - L) * Math.sin(a), x + r * Math.cos(a), y + r * Math.sin(a), D.mute, d % 10 === 0 ? 1.2 : 0.8);
    if (d % 10 === 0 && d !== 0) kit.txt(c, kit.num(Math.abs(d), 0, lang) + '°', x + (r + 12) * Math.cos(a), y + (r + 10) * Math.sin(a), { size: 10, color: D.mute });
  }
  c.strokeStyle = D.mute; c.lineWidth = 1; c.beginPath();
  c.arc(x, y, r, Math.PI / 2 - (max * Math.PI) / 180, Math.PI / 2 + (max * Math.PI) / 180); c.stroke();
}

/** The stopwatch of E-waves drawn `k` times larger, centred at (x, y), with a caption above it. */
export function watch(c: C2, x: number, y: number, k: number, t: number, lang: kit.Lang, running: boolean, caption = '') {
  c.save(); c.translate(x, y); c.scale(k, k);
  E.stopwatch(c, 0, 0, t, lang, running);
  c.restore();
  if (caption) kit.txt(c, caption, x, y - 66 * k, { size: 12, color: D.mute });
}

/** A framed counter (caption above, big number), centred at x with its top at y. */
export function counter(c: C2, x: number, y: number, w: number, caption: string, value: string, color = '#1f3b1a') {
  kit.txt(c, caption, x, y + 8, { size: 12, color: D.mute });
  kit.box(c, x - w / 2, y + 18, w, 40, '#e9f2e4', D.line, 5);
  kit.txt(c, value, x, y + 39, { size: 22, weight: 700, color });
}

/** A light framed panel with a small grey title at its top-left. */
export function panel(c: C2, x: number, y: number, w: number, h: number, title = '') {
  kit.box(c, x, y, w, h, '#fbfcfd', D.rule, 8);
  if (title) kit.txt(c, title, x + 10, y + 14, { size: 11, align: 'left', color: D.mute });
}
