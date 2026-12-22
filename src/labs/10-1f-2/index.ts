/** 10.1F-2 Water flows through a pipe with a narrowing: pressure tubes show that pressure falls where the flow is faster. */
import * as kit from '../../kit';
import * as G from '../_lib/H-gas';
import { zoom as zoomBox } from '../_lib/QA-A';
import { D_WIDE, HEAD, NARROW, area, speed, pressureDrop, tubeHeight, fromHeights } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ағыс үзіліссіздігі теңдеуін және Бернулли теңдеуін тексеру: құбырдың жіңішке бөлігінде ағыс жылдамырақ, ал қысым төмен болатынын көрсету.',
    equipment: ['Су құйылған бак (деңгейі тұрақты)', 'Жіңішкерген жері бар көлденең құбыр (Вентури түтігі)', 'Үш манометрлік (пьезометрлік) түтік', 'Шығынды реттейтін шүмек және шығын өлшегіш'],
    theory: [
      'Сұйық шығыны — уақыт бірлігінде құбырдың қимасы арқылы ағатын көлем: $Q = vS$. Сұйық сығылмайтын болғандықтан, барлық қимада шығын бірдей (үзіліссіздік теңдеуі): $$v_1 S_1 = v_2 S_2$$',
      'Бернулли теңдеуі (көлденең құбыр үшін): $$p_1 + {ρ v_1^2}/2 = p_2 + {ρ v_2^2}/2$$ Ағыс жылдам жерде статикалық қысым аз болады.',
      'Түтіктегі су бағанасының биіктігі статикалық қысымды көрсетеді: $p = ρgh$. Сондықтан $$ρ g (h_1 - h_2) = {ρ (v_2^2 - v_1^2)}/2$$',
    ],
    steps: [
      'Шүмекпен су шығынын $Q$ және құбырдың жіңішке бөлігінің диаметрін $d_2$ таңдаңыз.',
      'Кең бөліктегі $h_1$ және жіңішке бөліктегі $h_2$ су бағаналарының биіктігін ұлғайтқыштан оқып, жазыңыз.',
      'Кестеде $v_1 = Q/{S_1}$, $v_2 = Q/{S_2}$ және екі жолмен табылған қысымдар айырмасы $Δp$ шығады.',
      'Шығынды және диаметрді өзгертіп, тәжірибені қайталаңыз. Графикте өлшенген $Δp$ пен Бернулли теңдеуі берген $Δp$ салыстырыңыз.',
    ],
    questions: [
      'Құбырдың қай бөлігінде су жылдамырақ ағады? Ол үзіліссіздік теңдеуімен келісе ме?',
      'Неге жіңішке бөліктегі түтікте су деңгейі төмен?',
      'Үшінші түтіктегі су деңгейі бірінші түтіктегіге неге тең? Нақты құбырда да солай бола ма?',
      'Бернулли заңының тұрмыста және техникада қолданылуына мысал келтіріңіз.',
    ],
  },
  en: {
    aim: 'To test the continuity equation and Bernoulli’s equation: to show that in the narrow part of a pipe the flow is faster and the pressure is lower.',
    equipment: ['A water tank kept at a constant level', 'A level pipe with a narrowing (Venturi tube)', 'Three pressure (piezometer) tubes', 'A tap to set the flow rate and a flow meter'],
    theory: [
      'The flow rate is the volume that passes through a cross-section each second: $Q = vS$. Water hardly compresses, so the flow rate is the same in every section (continuity equation): $$v_1 S_1 = v_2 S_2$$',
      'Bernoulli’s equation for a level pipe: $$p_1 + {ρ v_1^2}/2 = p_2 + {ρ v_2^2}/2$$ Where the flow is faster, the static pressure is lower.',
      'The height of water in a tube shows the static pressure: $p = ρgh$. So $$ρ g (h_1 - h_2) = {ρ (v_2^2 - v_1^2)}/2$$',
    ],
    steps: [
      'Set the flow rate $Q$ with the tap and choose the diameter $d_2$ of the narrow part.',
      'Read the water heights $h_1$ (wide part) and $h_2$ (narrow part) in the magnifiers and enter them.',
      'The table gives $v_1 = Q/{S_1}$, $v_2 = Q/{S_2}$ and the pressure difference $Δp$ found in two ways.',
      'Change the flow rate and the diameter and repeat. Compare the measured $Δp$ with Bernoulli’s $Δp$ on the graph.',
    ],
    questions: [
      'In which part of the pipe does the water flow faster? Does this agree with the continuity equation?',
      'Why is the water level lower in the tube on the narrow part?',
      'Why is the level in the third tube the same as in the first? Would it be so in a real pipe?',
      'Give examples of Bernoulli’s law in everyday life and in engineering.',
    ],
  },
};

const W = 900, H = 470, AX = 400, PXC = 7.5, PXH = 4, TOP = 124, T1 = 210, T2 = 450, T3 = 720, NA = 380, NB = 520;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Су багі, жіңішкерген жері бар құбыр және үш манометрлік түтік', Q: 'Шығын Q', d2: 'Жіңішке бөліктің диаметрі d₂', h1: 'Биіктік h₁', h2: 'Биіктік h₂', need: 'Екі биіктікті де жазыңыз.', ok: 'Дұрыс оқылды!', bad: (a: string, b: string) => `Қате. h₁ = ${a} см, h₂ = ${b} см.`, zoom: (i: number) => `${i}-түтік`, tank: 'бак', tap: 'шүмек', energy: 'бактағы су деңгейі', col: { n: '№', Q: 'Q, л/с', d: 'd₂, см', v: 'v₁; v₂, м/с', h: 'h₁; h₂, см', dp: 'ρg(h₁ − h₂), Па', b: 'ρ(v₂² − v₁²)/2, Па', ch: 'Тексеру' }, chart: 'Өлшенген қысымдар айырмасы мен Бернулли теңдеуі берген айырма' },
      { scene: 'A water tank, a pipe with a narrowing and three pressure tubes', Q: 'Flow rate Q', d2: 'Diameter of the narrow part d₂', h1: 'Height h₁', h2: 'Height h₂', need: 'Enter both heights.', ok: 'Read correctly!', bad: (a: string, b: string) => `Wrong. h₁ = ${a} cm, h₂ = ${b} cm.`, zoom: (i: number) => `tube ${i}`, tank: 'tank', tap: 'tap', energy: 'water level in the tank', col: { n: 'No.', Q: 'Q, L/s', d: 'd₂, cm', v: 'v₁; v₂, m/s', h: 'h₁; h₂, cm', dp: 'ρg(h₁ − h₂), Pa', b: 'ρ(v₂² − v₁²)/2, Pa', ch: 'Check' }, chart: 'Measured pressure difference against Bernoulli’s pressure difference' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let Q = 0.0003, d2 = 0.02;
    const v1 = () => speed(Q, D_WIDE), v2 = () => speed(Q, d2);
    const h1 = () => tubeHeight(v1()) * 100, h2 = () => tubeHeight(v2()) * 100;
    const shown = [h1(), h2(), h1()];
    const qS = c.slider({ label: S.Q, unit: c.t('л/с', 'L/s'), min: 0.1, max: 0.6, step: 0.05, value: 0.3, digits: 2, onInput: (q) => { Q = q / 1000; clear(); } });
    const dSel = c.select<string>({ label: S.d2, options: NARROW.map((q) => ({ value: String(q), text: `${c.n(q, 1)} ${c.t('см', 'cm')}` })), value: '2', onChange: (q) => { d2 = Number(q) / 100; clear(); } });
    const e1 = c.entry({ label: S.h1, unit: c.t('см', 'cm') }), e2 = c.entry({ label: S.h2, unit: c.t('см', 'cm') });
    const clear = () => { e1.clear(); e2.clear(); };
    type Row = { Q: number; d2: number; h1: number; h2: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = e1.read(), b = e2.read();
      if (a === null || b === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - h1()) <= 0.5 + 1e-9 + kit.slack(h1()) && Math.abs(b - h2()) <= 0.5 + 1e-9 + kit.slack(h2());
      table.add({ Q, d2, h1: a, h2: b, ok });
      pts.points.push([pressureDrop(v1(), v2()), fromHeights((a - b) / 100)]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(h1(), 1), c.n(h2(), 1)));
      c.result({ Q_Ls: Q * 1000, d2_cm: d2 * 100, h1: a, h2: b });
    }, 'pri');
    c.panel(c.group('', qS.el, dSel.el), c.group('', e1.el, e2.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.Q, cell: (r) => c.n(r.Q * 1000, 2) },
      { head: S.col.d, cell: (r) => c.n(r.d2 * 100, 1) },
      { head: S.col.v, cell: (r) => `${c.n(speed(r.Q, D_WIDE), 2)}; ${c.n(speed(r.Q, r.d2), 2)}` },
      { head: S.col.h, cell: (r) => `${c.n(r.h1, 1)}; ${c.n(r.h2, 1)}` },
      { head: S.col.dp, cell: (r) => c.n(fromHeights((r.h1 - r.h2) / 100), 0) },
      { head: S.col.b, cell: (r) => c.n(pressureDrop(speed(r.Q, D_WIDE), speed(r.Q, r.d2)), 0) },
      { head: S.col.ch, cell: (r) => G.mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('Бернулли бойынша Δp, Па', 'Δp from Bernoulli, Pa'), yLabel: c.t('ρgΔh, Па', 'ρgΔh, Pa'), x: [0, 6000], y: [0, 6000] });
    chart.add({ name: '', color: D.mute, points: [[0, 0], [6000, 6000]], dash: [5, 4] });
    const pts = chart.add({ name: '', color: D.red, points: [], dots: true });
    chart.draw();

    const R1 = (D_WIDE * 100 * PXC) / 2;
    const rad = (x: number) => {
      const R2 = (d2 * 100 * PXC) / 2;
      if (x < NA - 50 || x > NB + 50) return R1;
      if (x >= NA && x <= NB) return R2;
      const u = x < NA ? (NA - x) / 50 : (x - NB) / 50;
      return R2 + (R1 - R2) * u;
    };
    // tracer specks spread at random over the pipe (f is the share of the local radius)
    const flow = Array.from({ length: 150 }, () => ({ x: 92 + Math.random() * 758, f: (Math.random() * 2 - 1) * 0.85 }));
    const tube = (x: number, h: number) => {
      const yTop = AX - R1, lev = AX - h * PXH;
      ctx.fillStyle = D.water; ctx.fillRect(x - 6, lev, 12, yTop - lev + 2);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(x - 7, TOP); ctx.lineTo(x - 7, yTop); ctx.moveTo(x + 7, TOP); ctx.lineTo(x + 7, yTop); ctx.stroke();
      kit.line(ctx, x - 6, lev, x + 6, lev, D.waterLine, 1.5);
      kit.box(ctx, x + 9, TOP - 4, 30, AX - R1 - TOP + 4, '#fbf3dc', D.woodDark, 1);
      // the scale counts from the pipe axis, so it starts at the top of the pipe (4 cm)
      kit.scale(ctx, { x: x + 9, y: AX - 4 * PXH, from: 4, to: 70, px: PXH, minor: 1, major: 10, vertical: true, side: 1, tick: 7, size: 9 });
    };
    c.view3d(() => ({ Q, d2, v1: v1(), v2: v2(), h1: h1(), h2: h2() }));
    c.loop((dt) => {
      const target = [h1(), h2(), h1()];
      shown.forEach((v, i) => (shown[i] = v + (target[i] - v) * Math.min(1, dt * 3)));
      for (const p of flow) {
        const d = (2 * rad(p.x)) / PXC / 100;
        p.x += speed(Q, d) * 120 * dt;
        if (p.x > 850) p.x -= 758;
      }
      st.begin();
      // tank with a constant level
      const lvl = AX - HEAD * 100 * PXH;
      ctx.fillStyle = D.water; ctx.fillRect(22, lvl, 70, AX + R1 - lvl);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(22, lvl - 30); ctx.lineTo(22, AX + R1 + 10); ctx.lineTo(92, AX + R1 + 10); ctx.lineTo(92, AX + R1); ctx.moveTo(92, AX - R1); ctx.lineTo(92, lvl - 30); ctx.stroke();
      kit.txt(ctx, S.tank, 57, lvl - 40, { size: 11, color: D.mute });
      kit.line(ctx, 92, lvl, 860, lvl, D.ac, 1, [6, 5]);
      kit.txt(ctx, S.energy, 894, lvl - 14, { size: 11, color: D.ac, align: 'right' });
      // the pipe
      ctx.fillStyle = 'rgba(126,186,236,0.55)'; ctx.beginPath();
      for (let x = 92; x <= 850; x += 4) ctx.lineTo(x, AX - rad(x));
      for (let x = 850; x >= 92; x -= 4) ctx.lineTo(x, AX + rad(x));
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2.2;
      for (const s of [-1, 1]) { ctx.beginPath(); for (let x = 92; x <= 850; x += 4) { const yy = AX + s * rad(x); x === 92 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
      for (const p of flow) kit.circle(ctx, p.x, AX + p.f * rad(p.x), 2, '#1c5fa8', null);
      kit.box(ctx, 846, AX - R1 - 14, 14, 2 * R1 + 28, D.metal, D.metalDark, 3);
      kit.txt(ctx, S.tap, 853, AX + R1 + 26, { size: 11, color: D.mute });
      ctx.fillStyle = D.water; ctx.fillRect(862, AX - 4, 8, 50);
      tube(T1, shown[0]); tube(T2, shown[1]); tube(T3, shown[2]);
      kit.txt(ctx, 'h₁', T1 - 20, AX - shown[0] * PXH, { size: 12, weight: 600, align: 'right' });
      kit.txt(ctx, 'h₂', T2 - 20, AX - shown[1] * PXH, { size: 12, weight: 600, align: 'right' });
      kit.txt(ctx, `v₁ = ${c.n(v1(), 2)} ${c.t('м/с', 'm/s')}`, T1, AX + R1 + 22, { size: 12 });
      kit.txt(ctx, `v₂ = ${c.n(v2(), 2)} ${c.t('м/с', 'm/s')}`, T2, AX + R1 + 22, { size: 12 });
      kit.txt(ctx, `d₁ = ${c.n(D_WIDE * 100, 0)} ${c.t('см', 'cm')}, S₁ = ${c.n(area(D_WIDE) * 1e4, 1)} ${c.t('см²', 'cm²')}`, T1, AX + R1 + 42, { size: 11, color: D.mute });
      kit.txt(ctx, `d₂ = ${c.n(d2 * 100, 1)} ${c.t('см', 'cm')}, S₂ = ${c.n(area(d2) * 1e4, 2)} ${c.t('см²', 'cm²')}`, T2, AX + R1 + 42, { size: 11, color: D.mute });
      // magnifiers beside tubes 1 and 2: always tall enough to show a numbered mark
      const zoom = (x: number, h: number, dst: [number, number, number, number], i: number) => zoomBox(ctx, [x - 12, AX - h * PXH - 28, 80, 56], dst, () => tube(x, h), S.zoom(i));
      zoom(T1, shown[0], [258, 20, 170, 112], 1);
      zoom(T2, shown[1], [498, 20, 170, 112], 2);
    });
    c.msg.say(c.t('Шығын мен диаметрді таңдап, түтіктердегі су биіктігін оқыңыз.', 'Choose the flow rate and diameter, then read the water heights in the tubes.'));
  },
});
