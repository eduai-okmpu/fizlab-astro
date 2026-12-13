/**
 * 8.1-1 Comparing heat when mixing water (or other liquids) at different
 * temperatures. Moved from the single-file Physics Room prototype onto the
 * shared kit: same physics, light site design, Kazakh and English.
 */
import * as kit from '../../kit';
import type { LabModule, Lang } from '../../kit';
import { LIQUIDS, liquid, massKg, mixTemperature, heatStep, relax, type LiquidId, type Portion } from './physics';
import { STR } from './strings';

/* ---------- scene geometry (logical px) ---------- */
const W = 900, H = 470;
const PX = 34;              // px of height per litre in a beaker
const BW = 110, BH = 112;   // beaker inner width and height (3.3 L)
const CW = 120, CH = 193;   // calorimeter inner width and height (6.2 L)
const TABLE = 382;          // table top
const PLATE = 360;          // hot plate top
const REST = { hot: { x: 160, y: PLATE }, cold: { x: 740, y: TABLE } };
const CAL = { x: 450, y: TABLE };
const ROOM_T = 20;

type Side = 'hot' | 'cold';
interface Vessel { side: Side; liq: LiquidId; V: number; t: number; poured: boolean; pose: { px: number; py: number; a: number } | null }
interface Part extends Portion { V: number; liq: LiquidId; side: Side }

/* ---------- colours ---------- */
const TINT: Partial<Record<LiquidId, [number, number, number]>> = {
  alcohol: [196, 218, 236], glycerin: [214, 199, 238], kerosene: [190, 222, 166], oil: [238, 198, 92], milk: [238, 232, 214],
};
const COLD_RGB: [number, number, number] = [126, 186, 236], HOT_RGB: [number, number, number] = [236, 128, 116];
const tempRGB = (T: number) => { const p = kit.clamp((T - 10) / 80, 0, 1); return COLD_RGB.map((v, i) => kit.lerp(v, HOT_RGB[i], p)) as [number, number, number]; };
const liqRGB = (id: LiquidId, T: number) => TINT[id] ?? tempRGB(T);
const rgb = (c: number[], a = 1) => `rgba(${c.map(Math.round).join(',')},${a})`;

/* ---------- geometry helpers ---------- */
type Pt = [number, number];
/** Part of a polygon below the horizontal line y = ys (canvas y grows down). */
function clipBelow(poly: Pt[], ys: number): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const ain = a[1] >= ys, bin = b[1] >= ys;
    if (ain) out.push(a);
    if (ain !== bin) { const k = (ys - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * k, ys]); }
  }
  return out;
}
const area = (p: Pt[]) => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; };
/** The liquid's shape in a (possibly tilted) beaker: surface stays level. */
function liquidShape(inner: Pt[], volArea: number): Pt[] {
  if (volArea <= 0.5) return [];
  let lo = Math.min(...inner.map((p) => p[1])), hi = Math.max(...inner.map((p) => p[1]));
  if (area(inner) <= volArea) return inner;
  for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; area(clipBelow(inner, m)) > volArea ? (lo = m) : (hi = m); }
  return clipBelow(inner, (lo + hi) / 2);
}

const lab: LabModule & { _stop?: () => void; _alive?: boolean } = {
  mount(el, opts) {
    const lang: Lang = opts.lang;
    const S = STR[lang];
    const L = kit.unit('L', lang);
    const n1 = (v: number) => kit.num(v, 1, lang);
    const lname = (id: LiquidId) => liquid(id)[lang];
    const motion = kit.reducedMotion() ? 0.15 : 1;
    lab._alive = true;

    el.classList.add('is-live');
    const root = kit.h('div', { class: 'kit-lab' });
    el.replaceChildren(root);
    const stage = kit.createStage(root, W, H, S.scene);
    const msg = kit.status();
    root.append(msg.el);

    /* ---------- state ---------- */
    const hot: Vessel = { side: 'hot', liq: 'water', V: 1.5, t: 20, poured: false, pose: null };
    const cold: Vessel = { side: 'cold', liq: 'water', V: 1.5, t: 20, poured: false, pose: null };
    const cal = { V: 0, T: ROOM_T, parts: [] as Part[] };
    let heating = false, busy = false, done = false, time = 0, chartT = 0, chartOn = false;
    let streamFrom: Vessel | null = null;

    /* ---------- controls ---------- */
    const liqOpts = LIQUIDS.map((l) => ({ value: l.id, text: l[lang] }));
    const fitBp = (v: Vessel, s: kit.Slider) => { const bp = liquid(v.liq).bp; if (v.t > bp) { v.t = bp; s.set(bp, true); } };
    const mk = (v: Vessel, title: string) => {
      const tS = kit.slider({ label: S.temp, unit: '°C', min: 0, max: 100, step: 1, value: v.t, lang, onInput: (x) => { v.t = x; fitBp(v, tS); } });
      const vS = kit.slider({ label: S.volume, unit: L, min: 0.2, max: 3, step: 0.1, value: v.V, lang, onInput: (x) => { v.V = x; } });
      const lS = kit.select<LiquidId>({ label: S.liquid, options: liqOpts, value: v.liq, onChange: (x) => { v.liq = x; fitBp(v, tS); sync(); } });
      const pourB = kit.button(S.pour, () => pour(v));
      const group = kit.h('div', { class: 'kit-group' }, kit.h('h3', { text: title }), lS.el, vS.el, tS.el);
      return { tS, vS, lS, pourB, group };
    };
    const ch = mk(hot, S.hot), cc = mk(cold, S.cold);
    const heatB = kit.button(S.heatOn, () => { heating = !heating; if (heating) msg.say(S.heating); sync(); });
    ch.group.append(kit.h('div', { class: 'kit-acts' }, heatB, ch.pourB));
    cc.group.append(kit.h('div', { class: 'kit-acts' }, cc.pourB));
    const resetB = kit.button(S.reset, () => reset(), 'ghost');
    root.append(kit.h('div', { class: 'kit-panel' }, ch.group, cc.group), kit.h('div', { class: 'kit-acts' }, resetB));

    /* ---------- chart and results ---------- */
    const chartBox = kit.h('section', { class: 'kit-group' }, kit.h('h3', { text: S.chart }));
    root.append(chartBox);
    const chart = kit.lineChart(chartBox, { label: S.chart, xLabel: S.chartX, yLabel: S.chartY, lang, x: [0, 20], y: [0, 100], autoX: true });
    const line = chart.add({ name: 'θ', color: '#1d2bd8', points: [] });

    type Row = { l1: LiquidId; V1: number; t1: number; l2: LiquidId; V2: number; t2: number; th: number };
    const table = kit.resultsTable<Row>({
      title: S.results, empty: S.empty, lang,
      labels: { copy: S.copy, copied: S.copied, clear: S.clear, copyFail: S.copyFail },
      columns: [
        { head: S.col.n, cell: (_, i) => String(i + 1) },
        { head: S.col.l1, cell: (r) => lname(r.l1) }, { head: S.col.V1, cell: (r) => n1(r.V1) }, { head: S.col.t1, cell: (r) => n1(r.t1) },
        { head: S.col.l2, cell: (r) => lname(r.l2) }, { head: S.col.V2, cell: (r) => n1(r.V2) }, { head: S.col.t2, cell: (r) => n1(r.t2) },
        { head: S.col.th, cell: (r) => n1(r.th) },
      ],
    });
    root.append(table.el);

    /* ---------- behaviour ---------- */
    function sync() {
      for (const [v, c] of [[hot, ch], [cold, cc]] as const) {
        const lock = v.poured || busy || (v === hot && heating);
        c.tS.setDisabled(lock); c.vS.setDisabled(lock); c.lS.setDisabled(lock);
        c.pourB.disabled = v.poured || busy || (v === hot && heating);
      }
      heatB.disabled = hot.poured || busy || (!heating && hot.t >= liquid(hot.liq).bp);
      heatB.textContent = heating ? S.heatOff : S.heatOn;
      heatB.setAttribute('aria-pressed', String(heating));
      resetB.disabled = busy;
    }

    async function pour(v: Vessel) {
      if (v.poured || busy) return;
      busy = true; sync();
      const dir = v.side === 'hot' ? 1 : -1;
      const lipLocal: Pt = [dir * BW / 2, -BH];
      const rest = REST[v.side];
      const from: Pt = [rest.x + lipLocal[0], rest.y + lipLocal[1]];
      const to: Pt = [CAL.x - dir * 34, CAL.y - CH - 22];
      v.pose = { px: from[0], py: from[1], a: 0 };
      const p = v.pose, ms = (x: number) => x * motion;
      await kit.tween(ms(550), (q) => { p.px = kit.lerp(from[0], to[0], q); p.py = kit.lerp(from[1], to[1], q) - Math.sin(q * Math.PI) * 30; p.a = dir * 20 * q; });
      if (!lab._alive) return;
      await kit.tween(ms(350), (q) => { p.a = dir * (20 + 45 * q); });
      const V0 = v.V, l = liquid(v.liq), c0 = cal.V;
      cal.parts.push({ c: l.c, m: massKg(V0, l), t: v.t, V: V0, liq: v.liq, side: v.side });
      if (!chartOn) { chartOn = true; chartT = 0; line.points.length = 0; }
      streamFrom = v;
      await kit.tween(ms(1300), (q) => { v.V = V0 * (1 - q); cal.V = c0 + V0 * q; p.a = dir * (65 + 45 * q); }, kit.linear);
      streamFrom = null; v.poured = true; v.V = 0;
      await kit.tween(ms(700), (q) => { p.px = kit.lerp(to[0], from[0], q); p.py = kit.lerp(to[1], from[1], q); p.a = dir * 110 * (1 - q); });
      v.pose = null;
      busy = false;
      msg.say(cal.parts.length === 2 ? S.mixing : S.poured(v === hot ? S.hot : S.cold));
      sync();
    }

    function reset() {
      if (busy) return;
      heating = false; done = false; time = 0; chartOn = false;
      for (const [v, c] of [[hot, ch], [cold, cc]] as const) {
        v.poured = false; v.pose = null; v.V = c.vS.value; v.liq = c.lS.value; v.t = Math.min(c.tS.value, liquid(v.liq).bp);
      }
      cal.V = 0; cal.T = ROOM_T; cal.parts.length = 0;
      chart.clear();
      msg.say(S.ready);
      sync();
    }

    function finish() {
      const h = cal.parts.find((x) => x.side === 'hot')!, c = cal.parts.find((x) => x.side === 'cold')!;
      const th = mixTemperature(cal.parts);
      cal.T = th; done = true;
      line.points.push([chartT, th]); chartOn = false; chart.draw();
      const row: Row = { l1: h.liq, V1: h.V, t1: h.t, l2: c.liq, V2: c.V, t2: c.t, th };
      table.add(row);
      opts.onResult?.({ values: { liquid1: h.liq, V1_L: h.V, t1_C: h.t, liquid2: c.liq, V2_L: c.V, t2_C: c.t, theta_C: th } });
      msg.say(`${S.eq(n1(th))} ${S.again}`);
    }

    /* ---------- drawing ---------- */
    const ctx = stage.ctx;
    const thermo = (x: number, top: number, bot: number, T: number, label: string, labelY?: number) => {
      const span = bot - top, Y = (t: number) => bot - (kit.clamp(t, 0, 100) / 100) * span;
      ctx.lineWidth = 1.4; ctx.strokeStyle = '#8a8d97'; ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.roundRect(x - 5, top - 8, 10, span + 14, 5); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, bot + 12, 9, 0, Math.PI * 2); ctx.fillStyle = '#d64535'; ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#d64535'; ctx.fillRect(x - 2.5, Y(T), 5, bot + 6 - Y(T));
      ctx.strokeStyle = '#8a8d97'; ctx.lineWidth = 1;
      for (let t = 0; t <= 100; t += 10) { const y = Y(t); ctx.beginPath(); ctx.moveTo(x + 5, y); ctx.lineTo(x + (t % 50 ? 9 : 12), y); ctx.stroke(); }
      ctx.fillStyle = '#14110f'; ctx.font = '600 14px Inter, system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText(`${label} = ${n1(T)} °C`, x, labelY ?? top - 12);
    };
    const beakerPath = (pts: Pt[], lip: number) => {
      // open-top glass: left lip, walls, bottom, right lip
      const [tl, tr, br, bl] = pts;
      ctx.beginPath();
      ctx.moveTo(tl[0] - lip, tl[1] - 2); ctx.lineTo(tl[0], tl[1]); ctx.lineTo(bl[0], bl[1]); ctx.lineTo(br[0], br[1]); ctx.lineTo(tr[0], tr[1]); ctx.lineTo(tr[0] + lip, tr[1] - 2);
    };
    const xf = (v: Vessel) => {
      // local beaker coords (origin bottom centre) → world
      if (!v.pose) { const r = REST[v.side]; return (p: Pt): Pt => [r.x + p[0], r.y + p[1]]; }
      const dir = v.side === 'hot' ? 1 : -1, lip: Pt = [dir * BW / 2, -BH];
      const a = (v.pose.a * Math.PI) / 180, cs = Math.cos(a), sn = Math.sin(a), { px, py } = v.pose;
      return (p: Pt): Pt => { const dx = p[0] - lip[0], dy = p[1] - lip[1]; return [px + dx * cs - dy * sn, py + dx * sn + dy * cs]; };
    };
    const drawBeaker = (v: Vessel) => {
      const f = xf(v);
      const inner: Pt[] = [f([-BW / 2, -BH]), f([BW / 2, -BH]), f([BW / 2, 0]), f([-BW / 2, 0])];
      const shape = liquidShape(inner, v.V * PX * BW);
      if (shape.length > 2) {
        ctx.beginPath(); shape.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
        ctx.fillStyle = rgb(liqRGB(v.liq, v.t), 0.85); ctx.fill();
      }
      // scale marks (1, 2, 3 L)
      ctx.strokeStyle = '#9a9da6'; ctx.lineWidth = 1; ctx.fillStyle = '#62656f'; ctx.font = '11px Inter, system-ui, sans-serif';
      for (let l = 1; l <= 3; l++) {
        const a = f([-BW / 2, -l * PX]), b = f([-BW / 2 + 14, -l * PX]);
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        if (!v.pose) { ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(`${l} ${L}`, b[0] + 4, b[1]); }
      }
      beakerPath(inner, 6); ctx.strokeStyle = '#3d4048'; ctx.lineWidth = 2.2; ctx.stroke();
    };
    const drawCal = () => {
      const x0 = CAL.x - CW / 2, x1 = CAL.x + CW / 2, b = CAL.y - 6, top = b - CH;
      // outer jacket
      ctx.fillStyle = '#eceef2'; ctx.strokeStyle = '#3d4048'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(x0 - 16, top - 8, CW + 32, CH + 14, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fbfbfc'; ctx.fillRect(x0, top, CW, CH);
      const level = (cal.V * PX * BW) / CW;
      if (level > 0.5) {
        const acc = [0, 0, 0]; let tw = 0;
        for (const p of cal.parts) { const c = liqRGB(p.liq, cal.T); acc.forEach((_, i) => (acc[i] += c[i] * p.V)); tw += p.V; }
        ctx.fillStyle = rgb(tw ? acc.map((v) => v / tw) : tempRGB(cal.T), 0.85);
        ctx.fillRect(x0, b - level, CW, level);
      }
      ctx.strokeStyle = '#3d4048'; ctx.strokeRect(x0, top, CW, CH);
    };
    const drawPlate = (T: number) => {
      ctx.fillStyle = '#3d4048'; ctx.beginPath(); ctx.roundRect(REST.hot.x - 78, PLATE, 156, TABLE - PLATE, 4); ctx.fill();
      ctx.fillStyle = heating ? `rgba(235,80,50,${0.55 + 0.25 * Math.sin(T * 6)})` : '#6b6e76';
      ctx.fillRect(REST.hot.x - 64, PLATE + 3, 128, 5);
    };
    const drawSteam = (T: number) => {
      const k = kit.clamp((hot.t - 55) / 35, 0, 1) * (hot.pose || hot.V < 0.2 ? 0 : 1);
      if (!k) return;
      const topY = PLATE - hot.V * PX;
      ctx.strokeStyle = `rgba(140,145,155,${0.5 * k})`; ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        const ph = (T * 0.8 + i / 3) % 1, x = REST.hot.x - 30 + i * 30, y = topY - 10 - ph * 50;
        ctx.globalAlpha = Math.sin(ph * Math.PI);
        ctx.beginPath(); ctx.moveTo(x, y + 18); ctx.bezierCurveTo(x - 8, y + 10, x + 8, y + 6, x, y - 4); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };
    const drawStream = () => {
      const v = streamFrom; if (!v || !v.pose || v.V <= 0.01) return;
      const lip = [v.pose.px, v.pose.py], surf = CAL.y - 6 - (cal.V * PX * BW) / CW;
      const dir = v.side === 'hot' ? 1 : -1;
      ctx.strokeStyle = rgb(liqRGB(v.liq, v.t), 0.9); ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(lip[0], lip[1]); ctx.quadraticCurveTo(lip[0] + dir * 10, lip[1] + 10, lip[0] + dir * 12, surf); ctx.stroke();
      ctx.lineCap = 'butt';
    };
    const draw = (T: number) => {
      stage.begin();
      ctx.fillStyle = '#d9dbe1'; ctx.fillRect(0, TABLE, W, 4);
      ctx.font = '14px Inter, system-ui, sans-serif'; ctx.fillStyle = '#62656f'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(S.hot, REST.hot.x, TABLE + 14); ctx.fillText(S.cal, CAL.x, TABLE + 14); ctx.fillText(S.cold, REST.cold.x, TABLE + 14);
      ctx.fillText(`${S.time}: ${n1(time)} ${kit.unit('s', lang)}`, CAL.x, TABLE + 56);
      drawPlate(T); drawCal(); drawSteam(T);
      thermo(REST.hot.x + 92, 210, 348, hot.t, 't₁');
      thermo(REST.cold.x - 92, 232, 370, cold.t, 't₂');
      thermo(CAL.x, 150, 350, cal.T, 'θ', TABLE + 52);
      drawStream();
      // a beaker in the air is drawn last, over everything
      for (const v of [hot, cold].sort((a, b) => Number(!!a.pose) - Number(!!b.pose))) if (!v.poured || v.pose) drawBeaker(v);
    };

    /* ---------- loop ---------- */
    let sample = 0;
    const stopLoop = kit.startLoop((dt, T) => {
      if (heating && !hot.poured) {
        const l = liquid(hot.liq);
        hot.t = heatStep(hot.t, l, hot.V, dt);
        if (Math.round(hot.t) !== ch.tS.value) ch.tS.set(Math.round(hot.t), true);
        if (hot.t >= l.bp) { heating = false; ch.tS.set(Math.round(hot.t), true); msg.say(S.boiled(lname(hot.liq), String(l.bp))); sync(); }
      }
      if (cal.parts.length && !done) {
        const target = mixTemperature(cal.parts);
        const both = cal.parts.length === 2;
        cal.T = relax(cal.T, target, dt, both ? 2.2 : 0.5);
        if (both) { time += dt; if (!busy && Math.abs(target - cal.T) < 0.05) finish(); }
      }
      if (chartOn) {
        chartT += dt; sample += dt;
        if (sample >= 0.1) { sample = 0; line.points.push([chartT, cal.T]); chart.draw(); }
      }
      draw(T);
    });

    lab._stop = () => { stopLoop(); chart.destroy(); stage.destroy(); };
    reset();
  },
  destroy() {
    lab._alive = false;
    lab._stop?.();
  },
};

export default lab;
