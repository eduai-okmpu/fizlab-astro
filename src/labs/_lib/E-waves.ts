/**
 * Drawing helpers shared by batch E (grade 9: conservation laws, oscillations
 * and waves): a stopwatch, an LCD readout, an oscilloscope screen, a dial
 * gauge, a cart on an air track and a horizontal spring balance.
 */
import { soundOn } from '../../kit/sound';
import * as kit from '../../kit';

type C2 = CanvasRenderingContext2D;
const D = kit.COL;

/** A stopwatch the student starts and stops. Reads in steps of 0.01 s. */
export class Watch {
  t = 0;
  on = false;
  tick(dt: number) { if (this.on) this.t += dt; }
  toggle() { this.on = !this.on; }
  reset() { this.on = false; this.t = 0; }
  get reading() { return Math.floor(this.t * 100 + 1e-6) / 100; }
}

/** A light LCD box with text, centred at (x, y). */
export function lcd(c: C2, x: number, y: number, w: number, text: string, o: { h?: number; size?: number; label?: string } = {}) {
  const h = o.h ?? 30;
  kit.box(c, x - w / 2, y - h / 2, w, h, '#e9f2e4', D.line, 4);
  kit.txt(c, text, x, y + 1, { size: o.size ?? 16, weight: 600, color: '#1f3b1a' });
  if (o.label) kit.txt(c, o.label, x, y - h / 2 - 9, { size: 11, color: D.mute });
}

/** A hand stopwatch centred at (x, y) showing `t` seconds. */
export function stopwatch(c: C2, x: number, y: number, t: number, lang: kit.Lang, running = false) {
  kit.box(c, x - 7, y - 58, 14, 12, D.metalDark, null, 2);
  kit.circle(c, x, y, 48, '#f2f3f6', D.line, 2.5);
  kit.circle(c, x, y, 40, '#fff', D.metal, 1);
  lcd(c, x, y + 2, 66, kit.num(t, 2, lang), { h: 24, size: 15 });
  kit.txt(c, lang === 'kk' ? 'с' : 's', x, y + 24, { size: 11, color: D.mute });
  kit.circle(c, x + 26, y - 26, 4, running ? D.red : D.metal, null);
}

/**
 * An oscilloscope screen: nx × ny divisions with 5 minor ticks on the axes.
 * Returns the division size in px.
 */
export function scopeGrid(c: C2, x: number, y: number, w: number, h: number, nx = 10, ny = 8) {
  kit.box(c, x - 14, y - 14, w + 28, h + 28, '#e6e8ee', D.line, 10);
  c.fillStyle = '#fbfdfb'; c.fillRect(x, y, w, h);
  const dx = w / nx, dy = h / ny;
  for (let i = 0; i <= nx; i++) kit.line(c, x + i * dx, y, x + i * dx, y + h, '#d5dbd6', 1);
  for (let j = 0; j <= ny; j++) kit.line(c, x, y + j * dy, x + w, y + j * dy, '#d5dbd6', 1);
  const cy = y + h / 2, cx = x + w / 2;
  for (let i = 0; i <= nx * 5; i++) kit.line(c, x + (i * dx) / 5, cy - 3, x + (i * dx) / 5, cy + 3, '#8b958d', 1);
  for (let j = 0; j <= ny * 5; j++) kit.line(c, cx - 3, y + (j * dy) / 5, cx + 3, y + (j * dy) / 5, '#8b958d', 1);
  c.strokeStyle = D.line; c.lineWidth = 1.5; c.strokeRect(x, y, w, h);
  return { dx, dy };
}

/** A trace on the scope: f(u) gives the value in divisions for u = 0…1 across the screen. */
export function scopeTrace(c: C2, x: number, y: number, w: number, h: number, ny: number, f: (u: number) => number, color: string, width = 2) {
  const dy = h / ny, cy = y + h / 2;
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.strokeStyle = color; c.lineWidth = width; c.beginPath();
  const n = Math.max(200, Math.round(w));
  for (let i = 0; i <= n; i++) {
    const u = i / n, Y = cy - f(u) * dy;
    i ? c.lineTo(x + u * w, Y) : c.moveTo(x + u * w, Y);
  }
  c.stroke(); c.restore();
}

/** A semicircular dial gauge centred at (x, y) with a needle at v on 0…max. */
export function dial(c: C2, x: number, y: number, r: number, v: number, max: number, o: { minor: number; major: number; unit: string; digits?: number; lang: kit.Lang }) {
  kit.box(c, x - r - 12, y - r - 12, 2 * r + 24, r + 34, '#f2f3f6', D.line, 8);
  c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r, Math.PI, 0); c.closePath(); c.fill();
  const n = Math.round(max / o.minor);
  for (let i = 0; i <= n; i++) {
    const val = i * o.minor, a = Math.PI + (val / max) * Math.PI;
    const maj = Math.abs(val / o.major - Math.round(val / o.major)) < 1e-6;
    const mid = !maj && Math.abs((2 * val) / o.major - Math.round((2 * val) / o.major)) < 1e-6;
    const r1 = r - (maj ? 12 : mid ? 8 : 5);
    kit.line(c, x + r1 * Math.cos(a), y + r1 * Math.sin(a), x + r * Math.cos(a), y + r * Math.sin(a), D.ink, maj ? 1.6 : 1);
    if (maj) kit.txt(c, kit.num(val, o.digits ?? 0, o.lang), x + (r - 22) * Math.cos(a), y + (r - 22) * Math.sin(a), { size: 10 });
  }
  const a = Math.PI + (Math.min(Math.max(v, 0), max * 1.02) / max) * Math.PI;
  kit.line(c, x, y, x + (r - 4) * Math.cos(a), y + (r - 4) * Math.sin(a), D.red, 2);
  kit.circle(c, x, y, 5, D.red, null);
  kit.txt(c, o.unit, x, y + 14, { size: 11, color: D.mute });
}

/** An air track (or bench) from x0 to x1 with its top at y. */
export function track(c: C2, x0: number, x1: number, y: number) {
  kit.box(c, x0, y, x1 - x0, 12, '#d4d8df', D.metalDark, 2);
  for (let x = x0 + 12; x < x1 - 6; x += 18) kit.circle(c, x, y + 6, 1.4, D.metalDark, null);
  kit.box(c, x0 + 10, y + 12, 12, 30, D.metal, D.metalDark, 1);
  kit.box(c, x1 - 22, y + 12, 12, 30, D.metal, D.metalDark, 1);
}

/** A glider (cart) whose bottom centre is at (x, y). */
export function cart(c: C2, x: number, y: number, w: number, h: number, color: string, label = '') {
  kit.box(c, x - w / 2, y - h, w, h, color, D.line, 4);
  kit.box(c, x - 6, y - h - 14, 12, 14, '#3d4048', null, 1);
  if (label) kit.txt(c, label, x, y - h / 2, { size: 12, weight: 600, color: '#fff' });
}

/** A light gate (photogate) standing over a track at x; top of the track at y. */
export function gate(c: C2, x: number, y: number, lit = false) {
  kit.box(c, x - 16, y - 92, 6, 92, '#596070', null, 1);
  kit.box(c, x + 10, y - 92, 6, 92, '#596070', null, 1);
  kit.box(c, x - 16, y - 96, 32, 8, '#596070', null, 2);
  kit.line(c, x - 10, y - 60, x + 10, y - 60, lit ? D.red : 'rgba(214,69,53,0.35)', 1.5, [3, 2]);
}

/**
 * A spring balance lying along +x from (x, y): the ring on the left, the hook
 * on the right. Shows force F on 0…max. Returns the hook x.
 */
export function hDyn(c: C2, x: number, y: number, F: number, max: number, o: { minor: number; major: number; len: number; unit: string }) {
  const len = o.len;
  kit.box(c, x, y - 18, len + 30, 36, '#f2f3f6', D.line, 6);
  c.fillStyle = '#fff'; c.fillRect(x + 12, y - 10, len + 6, 18);
  const px = len / max;
  kit.scale(c, { x: x + 15, y: y + 8, from: 0, to: max, px, minor: o.minor, major: o.major, side: 1, tick: 7, size: 9 });
  const xp = x + 15 + Math.min(F, max * 1.02) * px;
  c.fillStyle = D.red; c.beginPath(); c.moveTo(xp, y + 10); c.lineTo(xp - 5, y + 16); c.lineTo(xp + 5, y + 16); c.closePath(); c.fill();
  c.strokeStyle = D.metalDark; c.lineWidth = 2;
  c.beginPath(); c.arc(x - 6, y, 5, 0, Math.PI * 2); c.stroke();
  const hook = x + len + 30;
  c.beginPath(); c.moveTo(hook, y); c.lineTo(hook + 12, y); c.stroke();
  kit.txt(c, o.unit, x + len + 22, y - 12, { size: 9, color: D.mute });
  return hook + 12;
}

/** A bar for a diagram: value v drawn up (or down, if negative) from the base at scale px per unit. */
export function bar(c: C2, x: number, base: number, w: number, v: number, px: number, color: string, label: string, maxH = 1e9) {
  const hh = Math.max(-maxH, Math.min(maxH, v * px));
  c.fillStyle = color; c.fillRect(x, base - hh, w, hh);
  kit.line(c, x - 3, base, x + w + 3, base, D.line, 1.5);
  if (label) kit.txt(c, label, x + w / 2, base + (hh < 0 ? -10 : 12), { size: 11 });
}

/**
 * Drag on a canvas: `grab(x, y)` says whether to start, `move(x, y)` follows the
 * pointer, `drop(x, y)` ends. Coordinates are logical (stage units).
 */
export function drag(st: kit.Stage, grab: (x: number, y: number) => boolean, move: (x: number, y: number) => void, drop?: (x: number, y: number) => void) {
  let on = false, lx = 0, ly = 0;
  st.canvas.style.touchAction = 'none';
  st.canvas.addEventListener('pointerdown', (e) => {
    const [x, y] = st.point(e);
    if (!grab(x, y)) return;
    on = true; lx = x; ly = y; st.canvas.setPointerCapture?.(e.pointerId); move(x, y);
  });
  st.canvas.addEventListener('pointermove', (e) => { if (on) { [lx, ly] = st.point(e); move(lx, ly); } });
  const end = () => { if (on) { on = false; drop?.(lx, ly); } };
  st.canvas.addEventListener('pointerup', end);
  st.canvas.addEventListener('pointercancel', end);
}

/** A labelled text box (for words, not numbers). */
export function textBox(label: string, width = '9em') {
  const id = `t${Math.random().toString(36).slice(2, 8)}`;
  const box = kit.h('input', { id, type: 'text', class: 'kit-num', style: `width:${width};text-align:left`, autocomplete: 'off', spellcheck: 'false' });
  const el = kit.h('div', { class: 'kit-field' }, kit.h('label', { for: id, text: label }), box);
  return { el, box, get value() { return box.value; }, set value(v: string) { box.value = v; } };
}

/** A soft sine tone through Web Audio, if the browser has it; silent otherwise. */
export class Tone {
  private ac: AudioContext | null = null;
  private osc: OscillatorNode | null = null;
  private gain: GainNode | null = null;
  /** Start (or retune) the tone at f Hz and level 0…1. */
  set(f: number, level: number) {
    if (!soundOn()) { this.off(); return; }
    try {
      const AC = (globalThis as unknown as { AudioContext?: typeof AudioContext }).AudioContext;
      if (!AC) return;
      if (!this.ac) {
        this.ac = new AC(); this.gain = this.ac.createGain(); this.gain.gain.value = 0; this.gain.connect(this.ac.destination);
        this.osc = this.ac.createOscillator(); this.osc.type = 'sine'; this.osc.connect(this.gain); this.osc.start();
      }
      this.osc!.frequency.setTargetAtTime(f, this.ac.currentTime, 0.01);
      this.gain!.gain.setTargetAtTime(Math.max(0, Math.min(1, level)) * 0.15, this.ac.currentTime, 0.008);
    } catch { /* no sound */ }
  }
  /** Mute without closing. */
  off() { try { if (this.ac && this.gain) this.gain.gain.setTargetAtTime(0, this.ac.currentTime, 0.008); } catch { /* ignore */ } }
  /** Close the audio context. */
  close() { try { this.ac?.close(); } catch { /* ignore */ } this.ac = null; this.osc = null; this.gain = null; }
}

const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
/** "a·10ⁿ" with a superscript exponent and a decimal comma in Kazakh. */
export function sci(v: number, digits: number, lang: kit.Lang): string {
  if (!Number.isFinite(v) || v === 0) return kit.num(v, digits, lang);
  let e = Math.floor(Math.log10(Math.abs(v)));
  let m = v / 10 ** e;
  if (Math.abs(Number(m.toFixed(digits))) >= 10) { m /= 10; e += 1; }
  if (e === 0) return kit.num(m, digits, lang);
  const ex = String(e).split('').map((ch) => SUP[ch] ?? ch).join('');
  return `${kit.numShort(m, digits, lang)}·10${ex}`;
}

/** A loudspeaker facing right, centred at (x, y). */
export function speaker(c: C2, x: number, y: number, s = 1) {
  kit.box(c, x - 18 * s, y - 14 * s, 14 * s, 28 * s, '#596070', null, 2);
  c.fillStyle = '#868e96'; c.beginPath();
  c.moveTo(x - 4 * s, y - 12 * s); c.lineTo(x + 14 * s, y - 26 * s); c.lineTo(x + 14 * s, y + 26 * s); c.lineTo(x - 4 * s, y + 12 * s); c.closePath(); c.fill();
  c.strokeStyle = D.line; c.lineWidth = 1.5; c.stroke();
}

/** A microphone on a short stand, its head at (x, y), facing left. */
export function mic(c: C2, x: number, y: number) {
  kit.line(c, x + 6, y, x + 6, y + 60, D.metalDark, 3);
  kit.box(c, x - 14, y + 58, 40, 6, D.metalDark, null, 2);
  kit.box(c, x - 4, y - 8, 26, 16, '#495057', null, 7);
  kit.circle(c, x - 4, y, 9, '#adb5bd', D.line, 1.5);
}
