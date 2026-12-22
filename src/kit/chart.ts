import { createStage } from './stage';
import { num } from './format';
import type { Lang } from './types';

export interface Series { name: string; color: string; points: [number, number][]; dots?: boolean; dash?: number[] }

/**
 * A small line chart on Canvas 2D: axes with round ticks, any number of
 * series, redrawn on demand. Enough for T(t), x(t), U(I) and the like.
 */
export function lineChart(parent: HTMLElement, o: {
  label: string; xLabel: string; yLabel: string; lang: Lang;
  x: [number, number]; y: [number, number]; autoX?: boolean; autoY?: boolean; legend?: boolean;
}) {
  const st = createStage(parent, 640, 240, o.label);
  st.canvas.classList.add('kit-chart');
  const series: Series[] = [];
  const pad = { l: 48, r: 14, t: 14, b: 34 };
  const niceStep = (span: number) => {
    const raw = span / 6, p = 10 ** Math.floor(Math.log10(raw)), m = raw / p;
    return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
  };
  const dig = (st: number) => Math.max(0, Math.min(4, -Math.floor(Math.log10(st) + 1e-9)));
  const draw = () => {
    const c = st.begin();
    let [x0, x1] = o.x; let [y0, y1] = o.y;
    if (o.autoX) for (const s of series) for (const [x] of s.points) { x1 = Math.max(x1, x); x0 = Math.min(x0, x); }
    if (o.autoY) for (const s of series) for (const [, y] of s.points) { y1 = Math.max(y1, y); y0 = Math.min(y0, y); }
    if (o.autoY && y1 > o.y[1]) y1 = y1 + (y1 - y0) * 0.08;
    const W = st.w - pad.l - pad.r, H = st.h - pad.t - pad.b;
    const X = (x: number) => pad.l + ((x - x0) / (x1 - x0 || 1)) * W;
    const Y = (y: number) => pad.t + (1 - (y - y0) / (y1 - y0 || 1)) * H;
    c.font = '12px "Golos Text", system-ui, sans-serif';
    c.lineWidth = 1;
    const sx = niceStep(x1 - x0), sy = niceStep(y1 - y0);
    c.fillStyle = '#62656f'; c.strokeStyle = '#e3e4e9';
    c.textAlign = 'center'; c.textBaseline = 'top';
    for (let x = Math.ceil(x0 / sx) * sx; x <= x1 + 1e-9; x += sx) {
      c.beginPath(); c.moveTo(X(x), pad.t); c.lineTo(X(x), pad.t + H); c.stroke();
      c.fillText(num(x, dig(sx), o.lang), X(x), pad.t + H + 6);
    }
    c.textAlign = 'right'; c.textBaseline = 'middle';
    for (let y = Math.ceil(y0 / sy) * sy; y <= y1 + 1e-9; y += sy) {
      c.beginPath(); c.moveTo(pad.l, Y(y)); c.lineTo(pad.l + W, Y(y)); c.stroke();
      c.fillText(num(y, dig(sy), o.lang), pad.l - 6, Y(y));
    }
    c.strokeStyle = '#14110f';
    c.beginPath(); c.moveTo(pad.l, pad.t); c.lineTo(pad.l, pad.t + H); c.lineTo(pad.l + W, pad.t + H); c.stroke();
    c.fillStyle = '#14110f'; c.textAlign = 'right'; c.textBaseline = 'bottom';
    c.fillText(o.xLabel, pad.l + W, st.h - 1);
    c.textAlign = 'left'; c.textBaseline = 'top';
    c.fillText(o.yLabel, pad.l + 6, pad.t);
    for (const s of series) {
      if (s.dots) {
        c.fillStyle = s.color;
        for (const [x, y] of s.points) { c.beginPath(); c.arc(X(x), Y(y), 4, 0, Math.PI * 2); c.fill(); }
        continue;
      }
      if (s.points.length < 2) continue;
      c.strokeStyle = s.color; c.lineWidth = 2.2; c.setLineDash(s.dash ?? []); c.beginPath();
      s.points.forEach(([x, y], i) => (i ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y))));
      c.stroke(); c.setLineDash([]);
    }
    if (o.legend) {
      // Right-aligned rows that wrap, so long series names stay inside the chart.
      const items = series.filter((s) => s.name).map((s) => ({ s, w: c.measureText(s.name!).width + 30 }));
      const rows: (typeof items)[] = [[]];
      let used = 0;
      for (const it of items) {
        if (used + it.w > W - 8 && rows[rows.length - 1].length) { rows.push([]); used = 0; }
        rows[rows.length - 1].push(it); used += it.w;
      }
      c.textAlign = 'right'; c.textBaseline = 'middle';
      rows.forEach((row, r) => {
        let lx = pad.l + W - 4; const y = pad.t + 8 + r * 16;
        for (const { s, w } of [...row].reverse()) {
          c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(lx - w + 4, y - 7, w, 14);
          c.fillStyle = '#14110f'; c.fillText(s.name!, lx, y);
          const sw = lx - (w - 30) - 8; c.fillStyle = s.color; c.fillRect(sw - 14, y - 2, 14, 4);
          lx -= w + 4;
        }
      });
    }
  };
  st.onResize = draw;
  draw();
  return {
    el: st.canvas,
    add(s: Series) { series.push(s); return s; },
    remove(s: Series) { const i = series.indexOf(s); if (i >= 0) series.splice(i, 1); draw(); },
    setX(a: number, b: number) { o.x = [a, b]; draw(); },
    setY(a: number, b: number) { o.y = [a, b]; draw(); },
    clear() { for (const s of series) s.points.length = 0; draw(); },
    draw,
    destroy: st.destroy,
  };
}
