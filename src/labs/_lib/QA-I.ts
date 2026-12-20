/**
 * Helpers for the grade 10 quality pass, batch I (thermodynamics, liquids and
 * solids, electrostatics): a full-circle protractor around a probe, a framed
 * title for instruments, a labelled thermometer magnifier and a gauge magnifier.
 */
import * as kit from '../../kit';
import * as A from './A-heat';
import * as Hg from './H-gas';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;
const RAD = Math.PI / 180;

/** Screen point on a circle of radius r around (x, y) at angle deg, counted anticlockwise from +x (screen y grows down). */
export const onRing = (x: number, y: number, r: number, deg: number): [number, number] => [x + r * Math.cos(deg * RAD), y - r * Math.sin(deg * RAD)];

/**
 * A full-circle protractor centred at (x, y), radius r: ticks every 5°, longer
 * every 10°, numbers every 30°, angles anticlockwise from the +x direction.
 */
export function ring(c: C2, x: number, y: number, r: number, o: { fill?: string; size?: number } = {}) {
  c.fillStyle = o.fill ?? 'rgba(255,255,255,0.82)';
  c.beginPath(); c.arc(x, y, r + 1, 0, Math.PI * 2); c.arc(x, y, r - 22, 0, Math.PI * 2, true); c.fill();
  c.strokeStyle = D.ink; c.lineWidth = 1;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  for (let d = 0; d < 360; d += 5) {
    const L = d % 30 === 0 ? 9 : d % 10 === 0 ? 6 : 3.5;
    const [x1, y1] = onRing(x, y, r, d), [x2, y2] = onRing(x, y, r - L, d);
    c.lineWidth = d % 30 === 0 ? 1.2 : 0.7;
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    if (d % 30 === 0) { const [tx, ty] = onRing(x, y, r - 16, d); kit.txt(c, String(d), tx, ty, { size: o.size ?? 8, color: D.ink }); }
  }
}

/** The scene rectangle around the point of the ring at angle deg, for a magnifier. */
export function ringSpot(x: number, y: number, r: number, deg: number, w = 40, h = 22): [number, number, number, number] {
  const [px, py] = onRing(x, y, r - 6, deg);
  return [px - w / 2, py - h / 2, w, h];
}

/** A caption drawn above an instrument box, outside its face, so it never covers the scale. */
export function caption(c: C2, s: string, x: number, y: number, color: string = D.mute) {
  kit.txt(c, s, x, y, { size: 12, weight: 600, color });
}

/**
 * A thermometer magnifier that also writes a number next to every whole degree
 * (or every `every` units), so fine scales (0.2 °C) can be read in the zoom.
 */
export function thermoZoomN(c: C2, o: A.ThermoOpts, dst: [number, number, number, number], label: string, every = 1, digits = 0, lang: kit.Lang = 'kk') {
  const y = A.thermoY(o, o.t), h = Math.max(28, (dst[3] / dst[2]) * 64);
  const min = o.min ?? 0, max = o.max ?? 100, px = (o.bottom - o.top) / (max - min);
  kit.inset(c, [o.x - 18, y - h / 2, 64, h], dst, () => {
    A.thermometer(c, { ...o, label: undefined });
    for (let v = Math.ceil(min / every) * every; v <= max + 1e-9; v += every) {
      const yy = o.bottom - (v - min) * px;
      if (Math.abs(yy - y) > h || Math.abs(v / (o.major ?? 10) - Math.round(v / (o.major ?? 10))) < 1e-6) continue;
      kit.txt(c, kit.num(v, digits, lang), o.x + 22, yy, { size: 4.2, color: D.ac, align: 'left' });
    }
  }, label);
}

/** A round manometer with a magnifier of its needle tip. */
export function gaugeWithZoom(c: C2, x: number, y: number, r: number, v: number, o: Parameters<typeof Hg.gauge>[4], dst: [number, number, number, number], label: string) {
  Hg.gauge(c, x, y, r, v, o);
  const s = Hg.gaugeSpot(x, y, r, v, o.min ?? 0, o.max);
  const k = dst[3] / dst[2], w = 56, h = w * k;
  kit.inset(c, [s[0] + s[2] / 2 - w / 2, s[1] + s[3] / 2 - h / 2, w, h], dst, () => Hg.gauge(c, x, y, r, v, o), label);
}
