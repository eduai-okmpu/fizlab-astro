/**
 * Quality pass, worker Q (grade 8: thermodynamics, electrostatics, direct
 * current): several lines of text with formulas for a note under the
 * controls, and small drawing helpers shared by the reworked 8.3–8.5 labs.
 * All drawing takes the 2D context and logical coordinates.
 */
import * as kit from '../../kit';
import * as A from './A-heat';
import { zoom } from './QA-A';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** Several lines (each may hold $…$ formulas) as one node for a note's set(). */
export function lines(texts: string[]): Node {
  const box = document.createElement('div');
  for (const t of texts) { const d = document.createElement('div'); d.append(kit.rich(t)); box.append(d); }
  return box;
}

/** A thin pipe or wire along a path, with round joins. */
export function pipe(c: C2, pts: [number, number][], color = '#b5651d', w = 3) {
  c.strokeStyle = color; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
}

/** A horizontal energy bar: caption on the left, a bar of value/max of width w, the value on the right. */
export function energyBar(c: C2, x: number, y: number, w: number, caption: string, value: number, max: number, text: string, color: string, capW = 92) {
  kit.txt(c, caption, x, y, { size: 12, align: 'left', color: D.ink });
  kit.box(c, x + capW, y - 8, w, 16, '#eef0f3', null, 3);
  kit.box(c, x + capW, y - 8, Math.max(1, Math.min(1, value / max) * w), 16, color, null, 3);
  kit.txt(c, text, x + capW + w + 8, y, { size: 12, align: 'left', weight: 600 });
}

/** A thermometer magnifier like A.thermoZoom, but its caption is written above the frame, never over the scale. */
export function thermoZ(c: C2, o: A.ThermoOpts, dst: [number, number, number, number], label: string) {
  const y = A.thermoY(o, o.t), h = Math.max(28, (dst[3] / dst[2]) * 64);
  zoom(c, [o.x - 18, y - h / 2, 64, h], dst, () => A.thermometer(c, { ...o, label: undefined }), label);
}
