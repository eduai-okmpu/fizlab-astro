/**
 * Drawing helpers shared by the labs: text, arrows, springs, rulers, scales,
 * vessels. All take the 2D context and logical coordinates.
 */
type C2 = CanvasRenderingContext2D;

export const COL = {
  ink: '#14110f', mute: '#62656f', rule: '#e3e4e9', line: '#3d4048', soft: '#f5f6f8',
  ac: '#1d2bd8', red: '#d64535', green: '#2f8a4a', orange: '#d9822b', violet: '#7a4fc2',
  water: 'rgba(126,186,236,0.8)', waterLine: '#5c95c8', glass: '#3d4048',
  wood: '#c8a272', woodDark: '#9b7a4f', metal: '#a7adb7', metalDark: '#6f7580',
  table: '#d9dbe1', sky: '#eef3fb', grass: '#cfe3c3', sand: '#ead9b0',
} as const;

export const FONT = (size = 13, weight = 400) => `${weight} ${size}px "Golos Text", system-ui, sans-serif`;

export function txt(c: C2, s: string, x: number, y: number, o: {
  size?: number; weight?: number; color?: string; align?: CanvasTextAlign; base?: CanvasTextBaseline; bg?: string;
} = {}) {
  c.font = FONT(o.size ?? 13, o.weight ?? 400);
  c.textAlign = o.align ?? 'center';
  c.textBaseline = o.base ?? 'middle';
  if (o.bg) {
    const w = c.measureText(s).width, h = (o.size ?? 13) + 6;
    const x0 = o.align === 'left' ? x - 3 : o.align === 'right' ? x - w - 3 : x - w / 2 - 3;
    const y0 = o.base === 'top' ? y - 2 : o.base === 'bottom' ? y - h + 2 : y - h / 2;
    c.fillStyle = o.bg; c.fillRect(x0, y0, w + 6, h);
  }
  c.fillStyle = o.color ?? COL.ink;
  c.fillText(s, x, y);
}

export function line(c: C2, x1: number, y1: number, x2: number, y2: number, color: string = COL.line, w = 1.5, dash?: number[]) {
  c.strokeStyle = color; c.lineWidth = w; c.setLineDash(dash ?? []);
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  c.setLineDash([]);
}

export function arrow(c: C2, x1: number, y1: number, x2: number, y2: number, color: string = COL.ac, w = 2.5, head = 10) {
  const a = Math.atan2(y2 - y1, x2 - x1), len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 1) return;
  const hd = Math.min(head, len * 0.6);
  c.strokeStyle = color; c.fillStyle = color; c.lineWidth = w;
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - Math.cos(a) * hd * 0.8, y2 - Math.sin(a) * hd * 0.8); c.stroke();
  c.beginPath(); c.moveTo(x2, y2);
  c.lineTo(x2 - hd * Math.cos(a - 0.4), y2 - hd * Math.sin(a - 0.4));
  c.lineTo(x2 - hd * Math.cos(a + 0.4), y2 - hd * Math.sin(a + 0.4));
  c.closePath(); c.fill();
}

/** A coil spring from (x, y1) down to (x, y2), or along any segment. */
export function spring(c: C2, x1: number, y1: number, x2: number, y2: number, coils = 12, width = 14, color: string = COL.line) {
  const len = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1);
  const ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux;
  const lead = Math.min(10, len * 0.1), body = len - 2 * lead;
  c.strokeStyle = color; c.lineWidth = 1.8; c.beginPath();
  c.moveTo(x1, y1); c.lineTo(x1 + ux * lead, y1 + uy * lead);
  const n = coils * 2;
  for (let i = 1; i < n; i++) {
    const s = lead + (body * i) / n, side = i % 2 ? 1 : -1;
    c.lineTo(x1 + ux * s + nx * side * width / 2, y1 + uy * s + ny * side * width / 2);
  }
  c.lineTo(x1 + ux * (len - lead), y1 + uy * (len - lead)); c.lineTo(x2, y2);
  c.stroke();
}

export function box(c: C2, x: number, y: number, w: number, h: number, fill: string, stroke: string | null = COL.line, r = 3) {
  c.fillStyle = fill;
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1.6; c.stroke(); }
}

export function circle(c: C2, x: number, y: number, r: number, fill: string, stroke: string | null = COL.line, w = 1.5) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill; c.fill();
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = w; c.stroke(); }
}

/** Hooked slotted mass ("гиря") hanging from (x, y). Returns its bottom y. */
export function weight(c: C2, x: number, y: number, label: string, h = 30, w = 34) {
  c.strokeStyle = COL.line; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 8); c.stroke();
  box(c, x - w / 2, y + 8, w, h, '#b9bec7');
  txt(c, label, x, y + 8 + h / 2, { size: 11, weight: 600 });
  return y + 8 + h;
}

/**
 * A straight scale with ticks: from (x, y) along +x (horizontal) or −y
 * (vertical, values grow upward). `px` is the length per unit.
 */
export function scale(c: C2, o: {
  x: number; y: number; from: number; to: number; px: number; minor: number; major: number;
  vertical?: boolean; down?: boolean; side?: 1 | -1; fmt?: (v: number) => string; color?: string; tick?: number; size?: number;
}) {
  const col = o.color ?? COL.line, side = o.side ?? 1, tk = o.tick ?? 8;
  c.strokeStyle = col; c.lineWidth = 1;
  const n = Math.round((o.to - o.from) / o.minor);
  for (let i = 0; i <= n; i++) {
    const v = o.from + i * o.minor, d = (v - o.from) * o.px;
    const isMaj = Math.abs(v / o.major - Math.round(v / o.major)) < 1e-6;
    const isMid = !isMaj && Math.abs((2 * v) / o.major - Math.round((2 * v) / o.major)) < 1e-6;
    const L = isMaj ? tk : isMid ? tk * 0.7 : tk * 0.45;
    c.beginPath();
    const vy = o.down ? o.y + d : o.y - d;
    if (o.vertical) { c.moveTo(o.x, vy); c.lineTo(o.x + side * L, vy); }
    else { c.moveTo(o.x + d, o.y); c.lineTo(o.x + d, o.y - side * L); }
    c.stroke();
    if (isMaj) {
      const s = o.fmt ? o.fmt(v) : String(Math.round(v * 1000) / 1000);
      if (o.vertical) txt(c, s, o.x + side * (tk + 4), o.down ? o.y + d : o.y - d, { size: o.size ?? 11, align: side > 0 ? 'left' : 'right', color: COL.mute });
      else txt(c, s, o.x + d, o.y - side * (tk + 8), { size: o.size ?? 11, color: COL.mute });
    }
  }
}

/** A wooden ruler, horizontal, with cm numbers and mm ticks. */
export function ruler(c: C2, x: number, y: number, cm: number, pxPerCm: number, o: { mm?: boolean; h?: number } = {}) {
  const h = o.h ?? 30;
  box(c, x - 8, y, cm * pxPerCm + 16, h, '#f3e3b9', COL.woodDark, 2);
  c.strokeStyle = COL.ink; c.lineWidth = 1;
  const step = o.mm === false ? 1 : 0.1;
  for (let v = 0; v <= cm + 1e-9; v += step) {
    const X = x + v * pxPerCm, r = Math.round(v * 10);
    const L = r % 10 === 0 ? 12 : r % 5 === 0 ? 8 : 5;
    c.beginPath(); c.moveTo(X, y); c.lineTo(X, y + L); c.stroke();
    if (r % 10 === 0) txt(c, String(Math.round(v)), X, y + 21, { size: 10 });
  }
}

/** Measuring cylinder; returns geometry so callers can draw bodies inside. */
export function cylinder(c: C2, o: {
  x: number; bottom: number; w: number; h: number; max: number; volume: number; minor: number; major: number;
  liquid?: string; unit?: string;
}) {
  const left = o.x - o.w / 2, top = o.bottom - o.h, pxPer = o.h / o.max;
  c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(left, top, o.w, o.h);
  const lev = o.bottom - o.volume * pxPer;
  if (o.volume > 0) {
    c.fillStyle = o.liquid ?? COL.water; c.fillRect(left, lev, o.w, o.bottom - lev);
    // meniscus
    c.strokeStyle = COL.waterLine; c.lineWidth = 1.5; c.beginPath();
    c.moveTo(left, lev - 3); c.quadraticCurveTo(o.x, lev + 3, left + o.w, lev - 3); c.stroke();
  }
  scale(c, { x: left, y: o.bottom, from: 0, to: o.max, px: pxPer, minor: o.minor, major: o.major, vertical: true, side: 1, tick: 10, size: 10 });
  c.strokeStyle = COL.glass; c.lineWidth = 2;
  c.beginPath(); c.moveTo(left - 5, top - 2); c.lineTo(left, top); c.lineTo(left, o.bottom); c.lineTo(left + o.w, o.bottom); c.lineTo(left + o.w, top); c.stroke();
  box(c, o.x - o.w / 2 - 14, o.bottom, o.w + 28, 7, '#c9ccd3', COL.glass, 2);
  if (o.unit) txt(c, o.unit, left + o.w - 6, top + 12, { size: 11, align: 'right', color: COL.mute });
  return { left, top, pxPer, level: lev };
}

/**
 * Spring balance (dynamometer) hanging from (x, top). Shows force F on a
 * scale 0…max with `minor` divisions. Returns the hook's y.
 */
export function dynamometer(c: C2, x: number, top: number, F: number, max: number, o: { minor?: number; major?: number; len?: number; unit?: string } = {}) {
  const len = o.len ?? 170, minor = o.minor ?? max / 20, w = 46;
  box(c, x - w / 2, top, w, len + 30, '#f2f3f6', COL.line, 6);
  c.fillStyle = '#fff'; c.fillRect(x - 6, top + 14, 22, len + 4);
  const px = len / max;
  const major = o.major ?? (minor * 5 >= max / 2 ? minor * 2 : minor * 5);
  scale(c, { x: x + 4, y: top + 16, from: 0, to: max, px, minor, major, vertical: true, down: true, side: 1, tick: 7, size: 9 });
  const yp = top + 16 + Math.min(F, max * 1.02) * px;
  c.fillStyle = COL.red; c.beginPath(); c.moveTo(x - 10, yp); c.lineTo(x + 2, yp - 5); c.lineTo(x + 2, yp + 5); c.closePath(); c.fill();
  c.strokeStyle = COL.metalDark; c.lineWidth = 2;
  c.beginPath(); c.moveTo(x, top - 14); c.lineTo(x, top); c.stroke();
  c.beginPath(); c.arc(x, top - 18, 5, 0, Math.PI * 2); c.stroke();
  const hookY = top + len + 30;
  c.beginPath(); c.moveTo(x, hookY); c.lineTo(x, hookY + 10); c.arc(x - 4, hookY + 10, 4, 0, Math.PI); c.stroke();
  if (o.unit) txt(c, o.unit, x - 14, top + len + 24, { size: 10, color: COL.mute });
  return hookY + 14;
}

/**
 * A magnified view: draws `fn` (which paints in scene coordinates) so that
 * the scene rectangle `src` fills the box `dst`, framed.
 */
export function inset(c: C2, src: [number, number, number, number], dst: [number, number, number, number], fn: () => void, label?: string) {
  const [sx, sy, sw, sh] = src, [dx, dy, dw, dh] = dst;
  c.save();
  c.fillStyle = '#fff'; c.fillRect(dx, dy, dw, dh);
  c.beginPath(); c.rect(dx, dy, dw, dh); c.clip();
  const k = Math.min(dw / sw, dh / sh);
  c.translate(dx - sx * k + (dw - sw * k) / 2, dy - sy * k + (dh - sh * k) / 2);
  c.scale(k, k);
  fn();
  c.restore();
  c.strokeStyle = COL.line; c.lineWidth = 1.5; c.strokeRect(dx, dy, dw, dh);
  if (label) txt(c, label, dx + 6, dy + 12, { size: 11, align: 'left', color: COL.mute, bg: 'rgba(255,255,255,0.85)' });
  c.strokeStyle = 'rgba(29,43,216,0.5)'; c.lineWidth = 1; c.setLineDash([4, 3]); c.strokeRect(sx, sy, sw, sh); c.setLineDash([]);
}

/** Text wrapped to a width; lines go downward from y. Returns the number of lines. */
export function txtWrap(c: C2, s: string, x: number, y: number, maxW: number, o: { size?: number; color?: string; align?: CanvasTextAlign; lineH?: number; weight?: number } = {}) {
  c.font = FONT(o.size ?? 12, o.weight ?? 400);
  const words = s.split(' '), lines: string[] = [];
  let cur = '';
  for (const wd of words) {
    const t = cur ? cur + ' ' + wd : wd;
    if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = wd; } else cur = t;
  }
  if (cur) lines.push(cur);
  const lh = o.lineH ?? (o.size ?? 12) * 1.3;
  lines.forEach((l, i) => txt(c, l, x, y + i * lh, { size: o.size ?? 12, color: o.color, align: o.align, weight: o.weight }));
  return lines.length;
}
