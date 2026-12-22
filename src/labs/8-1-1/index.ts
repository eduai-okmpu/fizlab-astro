/**
 * 8.1-1 Comparing heat when mixing water (or other liquids) at different
 * temperatures: hot liquid warmed on a hot plate and cold liquid are poured
 * into a calorimeter; θ is recorded and Q₁ = c₁m₁(t₁ − θ), Q₂ = c₂m₂(θ − t₂)
 * are compared. Built on kit.defineLab with a Kazakh and English worksheet.
 */
import * as kit from '../../kit';
import { LIQUIDS, liquid, massKg, mixTemperature, heat, heatStep, relax, type LiquidId, type Portion } from './physics';
import { STR, SHEET } from './strings';
import * as A from '../_lib/A-heat';
import { thermoLoupe, thermoSpot, withinHalf, mark } from '../_lib/QA-P';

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
const DIV = 1;              // °C per division of the thermometers
/** The three thermometers: in the hot beaker, in the calorimeter, in the cold beaker. */
const TH = {
  hot: { x: REST.hot.x + 32, top: 150, bottom: 328 },
  cal: { x: CAL.x, top: 150, bottom: 342 },
  cold: { x: REST.cold.x + 30, top: 172, bottom: 350 },
};
const LOUPE: Record<'hot' | 'cal' | 'cold', [number, number, number, number]> = {
  hot: [117, 18, 150, 92], cal: [375, 18, 150, 92], cold: [695, 18, 150, 92],
};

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

export default kit.defineLab({
  sheet: SHEET,
  mount(c) {
    const lang = c.lang;
    const S = STR[lang];
    const L = kit.unit('L', lang);
    const n1 = (v: number) => c.n(v, 1);
    const lname = (id: LiquidId) => liquid(id)[lang];
    const motion = kit.reducedMotion() ? 0.15 : 1;
    const stage = c.stage(W, H, S.scene);
    const msg = c.msg;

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
      const tS = c.slider({ label: S.temp, unit: '°C', min: 0, max: 100, step: 1, value: v.t, onInput: (x) => { v.t = x; fitBp(v, tS); } });
      const vS = c.slider({ label: S.volume, unit: L, min: 0.2, max: 3, step: 0.1, value: v.V, onInput: (x) => { v.V = x; } });
      const lS = c.select<LiquidId>({ label: S.liquid, options: liqOpts, value: v.liq, onChange: (x) => { v.liq = x; fitBp(v, tS); sync(); } });
      const pourB = c.button(S.pour, () => pour(v));
      const group = c.group(title, lS.el, vS.el, tS.el);
      return { tS, vS, lS, pourB, group };
    };
    const ch = mk(hot, S.hot), cc = mk(cold, S.cold);
    const heatB = c.button(S.heatOn, () => { heating = !heating; if (heating) msg.say(S.heating); sync(); });
    ch.group.append(c.acts(heatB, ch.pourB));
    cc.group.append(c.acts(cc.pourB));
    const resetB = c.button(S.reset, () => reset(), 'ghost');
    const panel = c.panel(ch.group, cc.group, c.acts(resetB));

    /* ---------- readings, results and charts ---------- */
    const e1 = c.entry({ label: S.r1, unit: '°C' }), e2 = c.entry({ label: S.r2, unit: '°C' }), eT = c.entry({ label: S.rT, unit: '°C' });
    const recB = c.button(c.w.record, () => record(), 'pri');
    const readG = c.group(S.readings, e1.el, e2.el, eT.el, c.acts(recB));
    panel.append(readG);
    type Row = { l1: LiquidId; V1: number; t1: number; l2: LiquidId; V2: number; t2: number; th: number; Q1: number; Q2: number; ok: boolean };
    const kJ = (q: number) => c.n(q / 1000, 1);
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l1, cell: (r) => lname(r.l1) }, { head: S.col.V1, cell: (r) => n1(r.V1) }, { head: S.col.t1, cell: (r) => n1(r.t1) },
      { head: S.col.l2, cell: (r) => lname(r.l2) }, { head: S.col.V2, cell: (r) => n1(r.V2) }, { head: S.col.t2, cell: (r) => n1(r.t2) },
      { head: S.col.th, cell: (r) => n1(r.th) },
      { head: S.col.q1, cell: (r) => kJ(r.Q1) }, { head: S.col.q2, cell: (r) => kJ(r.Q2) },
      { head: S.col.d, cell: (r) => (r.Q1 > 0 ? c.n((100 * Math.abs(r.Q1 - r.Q2)) / r.Q1, 0) : '—') },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.chartX, yLabel: S.chartY, x: [0, 20], y: [0, 100], autoX: true });
    const line = chart.add({ name: 'θ', color: '#1d2bd8', points: [] });
    const qChart = c.chart({ title: S.qChart, xLabel: S.qX, yLabel: S.qY, x: [0, 50], y: [0, 50], autoX: true, autoY: true, legend: true });
    const eqLine = qChart.add({ name: S.qEq, color: '#62656f', points: [[0, 0], [50, 50]], dash: [5, 4] });
    const qDots = qChart.add({ name: S.qDots, color: '#d64535', points: [], dots: true });
    let read = { t1: ROOM_T, t2: ROOM_T };

    function record() {
      const a = e1.read(), b = e2.read(), d = eT.read();
      if (!done) { msg.say(S.notYet); return; }
      if (a === null || b === null || d === null) { msg.say(S.needAll); return; }
      const h = cal.parts.find((x) => x.side === 'hot')!, k = cal.parts.find((x) => x.side === 'cold')!;
      const th = mixTemperature(cal.parts);
      const ok1 = withinHalf(a, read.t1, DIV), ok2 = withinHalf(b, read.t2, DIV), ok3 = withinHalf(d, th, DIV);
      const Q1 = heat(h.c, h.m, a - d), Q2 = heat(k.c, k.m, d - b);
      table.add({ l1: h.liq, V1: h.V, t1: a, l2: k.liq, V2: k.V, t2: b, th: d, Q1, Q2, ok: ok1 && ok2 && ok3 });
      qDots.points.push([Q1 / 1000, Q2 / 1000]);
      const top = Math.max(...qDots.points.flat(), 1) * 1.1;
      eqLine.points[1] = [top, top]; qChart.draw();
      c.result({ liquid1: h.liq, V1_L: h.V, t1_C: a, liquid2: k.liq, V2_L: k.V, t2_C: b, theta_C: d, Q1_J: Math.round(Q1), Q2_J: Math.round(Q2) });
      const bad = [ok1 ? '' : `t₁ = ${n1(read.t1)} °C`, ok2 ? '' : `t₂ = ${n1(read.t2)} °C`, ok3 ? '' : `θ = ${n1(th)} °C`].filter(Boolean);
      msg.say(bad.length ? S.misread(bad.join(', ')) : `${S.allOk} ${S.again}`);
    }

    /* ---------- behaviour ---------- */
    function sync() {
      for (const [v, k] of [[hot, ch], [cold, cc]] as const) {
        const lock = v.poured || busy || (v === hot && heating);
        k.tS.setDisabled(lock); k.vS.setDisabled(lock); k.lS.setDisabled(lock);
        k.pourB.disabled = v.poured || busy || (v === hot && heating);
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
      if (!c.alive()) return;
      await kit.tween(ms(350), (q) => { p.a = dir * (20 + 45 * q); });
      const V0 = v.V, l = liquid(v.liq), c0 = cal.V;
      if (v === hot) read.t1 = v.t; else read.t2 = v.t;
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
      for (const [v, k] of [[hot, ch], [cold, cc]] as const) {
        v.poured = false; v.pose = null; v.V = k.vS.value; v.liq = k.lS.value; v.t = Math.min(k.tS.value, liquid(v.liq).bp);
      }
      cal.V = 0; cal.T = ROOM_T; cal.parts.length = 0;
      read = { t1: hot.t, t2: cold.t };
      e1.clear(); e2.clear(); eT.clear();
      line.points.length = 0; chart.draw();
      msg.say(S.ready);
      sync();
    }

    function finish() {
      cal.T = mixTemperature(cal.parts); done = true;
      line.points.push([chartT, cal.T]); chartOn = false; chart.draw();
      msg.say(S.steady);
    }

    /* ---------- drawing ---------- */
    const ctx = stage.ctx;
    const fmt0 = (v: number) => c.n(v, 0);
    const thermo = (k: 'hot' | 'cal' | 'cold', T: number, name: string) => {
      const o = { ...TH[k], t: T, min: 0, max: 100, minor: DIV, major: 10, label: name };
      A.thermometer(ctx, o);
      thermoLoupe(ctx, LOUPE[k], { t: T, minor: DIV, major: 10, every: 5, span: 12, fmt: fmt0, label: `${S.zoom}: ${name}`, unit: '°C', min: 0, max: 100, spot: thermoSpot(o) });
    };
    /** A laboratory stand on the table at x0 whose clamp holds a thermometer at (tx, y). */
    const clampStand = (x0: number, tx: number, y: number) => {
      kit.box(ctx, x0 - 22, TABLE - 7, 44, 7, '#9aa1ad', '#6f7580', 2);
      kit.line(ctx, x0, TABLE - 7, x0, y - 22, '#6f7580', 5);
      kit.line(ctx, x0, y, tx + (tx < x0 ? 8 : -8), y, '#6f7580', 4);
      kit.box(ctx, tx - 9, y - 5, 18, 10, '#b9bec7', '#6f7580', 3);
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
      ctx.strokeStyle = '#9a9da6'; ctx.lineWidth = 1; ctx.fillStyle = '#62656f'; ctx.font = '11px "Golos Text", system-ui, sans-serif';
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
        for (const p of cal.parts) { const q = liqRGB(p.liq, cal.T); acc.forEach((_, i) => (acc[i] += q[i] * p.V)); tw += p.V; }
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
      ctx.font = '14px "Golos Text", system-ui, sans-serif'; ctx.fillStyle = '#62656f'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(S.hot, REST.hot.x, TABLE + 14); ctx.fillText(S.cal, CAL.x, TABLE + 14); ctx.fillText(S.cold, REST.cold.x, TABLE + 14);
      ctx.fillText(`${S.time}: ${n1(time)} ${kit.unit('s', lang)}`, CAL.x, TABLE + 38);
      drawPlate(T); drawCal(); drawSteam(T);
      // resting beakers, then the thermometers dipping into them, then a beaker in the air
      for (const v of [hot, cold]) if (!v.poured && !v.pose) drawBeaker(v);
      clampStand(270, TH.hot.x, TH.hot.top - 10); clampStand(832, TH.cold.x, TH.cold.top - 10);
      thermo('hot', hot.t, 't₁'); thermo('cal', cal.T, 'θ'); thermo('cold', cold.t, 't₂');
      drawStream();
      for (const v of [hot, cold]) if (v.pose) drawBeaker(v);
    };

    /* ---------- loop ---------- */
    let sample = 0;
    c.view3d(() => ({ hot, cold, cal, heating, busy, done, time, room: ROOM_T, act: streamFrom?.side ?? null }));
    c.loop((dt, T) => {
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

    reset();
  },
});
