/** 10.2C-5 The Carnot cycle on a p–V diagram: heat meters give Q₁ and Q₂, the student finds η and compares with 1 − T₂/T₁. */
import * as kit from '../../kit';
import * as I from '../_lib/I-field';
import * as Dm from '../_lib/D-mech';
import { NU, R, corners, at, heatIn, heatOut, cycleWork, carnot, type Cycle } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Идеал жылу машинасының Карно циклін зерттеп, оның ПӘК-інің қыздырғыш пен суытқыштың температураларына тәуелділігін анықтау.',
    equipment: ['Поршеньді цилиндрдегі бір атомды идеал газ ($ν = 0,1$ моль)', 'Қыздырғыш ($T_1$) және суытқыш ($T_2$)', 'Жылу оқшаулағыш тұғыр', 'Жылу мөлшерінің екі есептегіші'],
    theory: [
      'Карно циклі екі изотермадан және екі адиабатадан тұрады. $1 → 2$: газ қыздырғыштан $Q_1$ жылу алып, $T_1$ температурада кеңейеді. $2 → 3$: адиабаталық кеңейіп, $T_2$-ге дейін суиды. $3 → 4$: $T_2$ температурада сығылып, суытқышқа $Q_2$ жылу береді. $4 → 1$: адиабаталық сығылып, бастапқы күйге оралады.',
      'Бір циклдегі газдың жұмысы $A = Q_1 − Q_2$ — диаграммадағы цикл ауданы. Жылу машинасының ПӘК-і: $$η = A/{Q_1} = {Q_1 − Q_2}/{Q_1}$$',
      'Карно циклінің ПӘК-і тек температураларға тәуелді және берілген $T_1$, $T_2$ үшін ең үлкен: $$η = 1 − {T_2}/{T_1}$$',
    ],
    steps: [
      'Қыздырғыштың $T_1$ және суытқыштың $T_2$ температураларын, изотермиялық кеңею кезіндегі көлемнің өзгеру еселігін $V_2/V_1$ таңдаңыз.',
      '«Циклді бастау» батырмасын басып, газдың күйі диаграмма бойымен қалай өзгеретінін бақылаңыз.',
      'Есептегіштерден $Q_1$ және $Q_2$ мәндерін оқып, $η = {Q_1 − Q_2}/{Q_1}$ есептеңіз. Мәнді енгізіп, кестеге жазыңыз.',
      'Тәжірибені әртүрлі $T_1$ және $T_2$ үшін қайталап, $η$ мен $1 − T_2/T_1$ мәндерін салыстырыңыз.',
    ],
    questions: [
      'ПӘК көлемнің өзгеру еселігіне $V_2/V_1$ тәуелді ме? Неге?',
      'Жылу машинасының ПӘК-ін арттыру үшін не істеу керек?',
      'Неге ешбір жылу машинасының ПӘК-і $100$ %-ке жете алмайды?',
      'Қыздырғыштың температурасы $T_1 = 500$ К, суытқыштікі $T_2 = 300$ К. Ең үлкен ПӘК қандай?',
    ],
  },
  en: {
    aim: 'To study the Carnot cycle of an ideal heat engine and to find how its efficiency depends on the temperatures of the heater and the cooler.',
    equipment: ['A monatomic ideal gas ($ν = 0.1$ mol) in a cylinder with a piston', 'A heater ($T_1$) and a cooler ($T_2$)', 'An insulating stand', 'Two heat counters'],
    theory: [
      'The Carnot cycle is made of two isotherms and two adiabats. $1 → 2$: the gas takes heat $Q_1$ from the heater and expands at $T_1$. $2 → 3$: it expands adiabatically and cools to $T_2$. $3 → 4$: it is compressed at $T_2$ and gives heat $Q_2$ to the cooler. $4 → 1$: it is compressed adiabatically back to the start.',
      'The work of the gas in one cycle is $A = Q_1 − Q_2$, the area of the cycle on the diagram. The efficiency of a heat engine is $$η = A/{Q_1} = {Q_1 − Q_2}/{Q_1}$$',
      'The efficiency of the Carnot cycle depends only on the temperatures and is the largest possible for given $T_1$ and $T_2$: $$η = 1 − {T_2}/{T_1}$$',
    ],
    steps: [
      'Choose the heater temperature $T_1$, the cooler temperature $T_2$ and the volume ratio $V_2/V_1$ of the isothermal expansion.',
      'Press "Run the cycle" and watch how the state of the gas moves around the diagram.',
      'Read $Q_1$ and $Q_2$ on the counters and work out $η = {Q_1 − Q_2}/{Q_1}$. Type it in and record it.',
      'Repeat for different $T_1$ and $T_2$ and compare $η$ with $1 − T_2/T_1$.',
    ],
    questions: [
      'Does the efficiency depend on the volume ratio $V_2/V_1$? Why?',
      'What must be done to raise the efficiency of a heat engine?',
      'Why can no heat engine reach an efficiency of $100$ %?',
      'The heater is at $T_1 = 500$ K and the cooler at $T_2 = 300$ K. What is the largest possible efficiency?',
    ],
  },
};

const W = 900, H = 480, PX = { x: 70, y: 30, w: 420, h: 330 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Карно циклінің p–V диаграммасы, поршеньді цилиндр, қыздырғыш және суытқыш', T1: 'Қыздырғыш температурасы T₁', T2: 'Суытқыш температурасы T₂', r: 'Көлем еселігі V₂/V₁', run: 'Циклді бастау', eta: 'ПӘК η', need: 'ПӘК мәнін енгізіңіз (0 мен 1 арасында).', first: 'Алдымен толық циклді өткізіңіз.', ok: (e: string) => `Дұрыс! η = 1 − T₂/T₁ = ${e}.`, bad: (e: string) => `Тексеріңіз: η = ${e}.`, hot: 'Қыздырғыш', cold: 'Суытқыш', ins: 'Оқшаулағыш', stages: ['1 → 2: изотермиялық кеңею', '2 → 3: адиабаталық кеңею', '3 → 4: изотермиялық сығылу', '4 → 1: адиабаталық сығылу'], col: { n: '№', T1: 'T₁, К', T2: 'T₂, К', Q1: 'Q₁, Дж', Q2: 'Q₂, Дж', A: 'A, Дж', e: 'η (өлшеу)', ec: '1 − T₂/T₁', ch: 'Тексеру' }, chart: 'ПӘК-тің T₂/T₁ қатынасына тәуелділігі' },
      { scene: 'The p–V diagram of the Carnot cycle, a cylinder with a piston, a heater and a cooler', T1: 'Heater temperature T₁', T2: 'Cooler temperature T₂', r: 'Volume ratio V₂/V₁', run: 'Run the cycle', eta: 'Efficiency η', need: 'Type in the efficiency (between 0 and 1).', first: 'Run a whole cycle first.', ok: (e: string) => `Correct! η = 1 − T₂/T₁ = ${e}.`, bad: (e: string) => `Check: η = ${e}.`, hot: 'Heater', cold: 'Cooler', ins: 'Insulator', stages: ['1 → 2: isothermal expansion', '2 → 3: adiabatic expansion', '3 → 4: isothermal compression', '4 → 1: adiabatic compression'], col: { n: 'No.', T1: 'T₁, K', T2: 'T₂, K', Q1: 'Q₁, J', Q2: 'Q₂, J', A: 'A, J', e: 'η (measured)', ec: '1 − T₂/T₁', ch: 'Check' }, chart: 'Efficiency against T₂/T₁' },
    );
    const J = c.t('Дж', 'J');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const cy: Cycle = { T1: 500, T2: 300, r: 2 };
    let s = 0, runId = 0, done = false;
    const changed = () => { runId++; s = 0; done = false; eE.clear(); };
    const t1S = c.slider({ label: S.T1, unit: c.t('К', 'K'), min: 400, max: 600, step: 10, value: cy.T1, onInput: (v) => { cy.T1 = v; changed(); } });
    const t2S = c.slider({ label: S.T2, unit: c.t('К', 'K'), min: 250, max: 350, step: 10, value: cy.T2, onInput: (v) => { cy.T2 = v; changed(); } });
    const rS = c.slider({ label: S.r, unit: '', min: 1.5, max: 2.5, step: 0.1, value: cy.r, digits: 1, onInput: (v) => { cy.r = v; changed(); } });
    const runB = c.button(S.run, () => { changed(); const id = runId; kit.tween(8000, (k) => { if (id === runId) { s = 4 * k; if (k >= 1) done = true; } }, kit.linear); });
    const eE = c.entry({ label: S.eta, unit: '' });
    type Row = Cycle & { e: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!done) { c.msg.say(S.first); return; }
      const e = eE.read();
      if (e === null || e < 0 || e > 1) { c.msg.say(S.need); return; }
      const ec = carnot(cy.T1, cy.T2), ok = Math.abs(e - ec) <= 0.01;
      table.add({ ...cy, e, ok });
      dots.points.push([cy.T2 / cy.T1, e]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(ec, 3)) : S.bad(c.n(ec, 3)));
      c.result({ T1_K: cy.T1, T2_K: cy.T2, Q1_J: heatIn(cy), Q2_J: heatOut(cy), eta: e });
    }, 'pri');
    c.panel(c.group('', t1S.el, t2S.el, rS.el, c.acts(runB)), c.group('', eE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.T1, cell: (r) => c.n(r.T1, 0) },
      { head: S.col.T2, cell: (r) => c.n(r.T2, 0) },
      { head: S.col.Q1, cell: (r) => c.n(heatIn(r), 1) },
      { head: S.col.Q2, cell: (r) => c.n(heatOut(r), 1) },
      { head: S.col.A, cell: (r) => c.n(cycleWork(r), 1) },
      { head: S.col.e, cell: (r) => c.n(r.e, 3) },
      { head: S.col.ec, cell: (r) => c.n(carnot(r.T1, r.T2), 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'T₂/T₁', yLabel: 'η', x: [0.3, 0.9], y: [0, 0.7], legend: true });
    chart.add({ name: '1 − T₂/T₁', color: D.mute, points: [[0.3, 0.7], [0.9, 0.1]], dash: [6, 4] });
    const dots = chart.add({ name: c.t('өлшеу', 'measured'), color: D.red, points: [], dots: true });

    c.loop((_dt, T) => {
      st.begin();
      const v = corners(cy), stage = Math.min(3, Math.floor(s)), p = at(cy, Math.min(s, 3.9999));
      const curve = (a: number, b: number, n = 40): [number, number][] => Array.from({ length: n + 1 }, (_, i) => { const q = at(cy, a + ((b - a) * i) / n * 0.99999); return [q.V, q.p]; });
      const lines = [0, 1, 2, 3].map((i) => ({ pts: curve(i, i + 1), color: i % 2 ? D.violet : i === 0 ? D.red : D.ac, width: 2.2 }));
      const pl = Dm.plot(ctx, { ...PX, xr: [0, 10], yr: [0, 520], xStep: 1, yStep: 100, xLabel: c.t('V, л', 'V, L'), yLabel: c.t('p, кПа', 'p, kPa'), fmt: (x) => c.n(x, 0), lines });
      ctx.fillStyle = 'rgba(122,79,194,0.10)'; ctx.beginPath();
      [0, 1, 2, 3].forEach((i) => curve(i, i + 1).forEach(([V, P], j) => (i === 0 && j === 0 ? ctx.moveTo(pl.X(V), pl.Y(P)) : ctx.lineTo(pl.X(V), pl.Y(P)))));
      ctx.closePath(); ctx.fill();
      v.forEach((V, i) => { const q = at(cy, i); kit.circle(ctx, pl.X(V), pl.Y(q.p), 4, D.ink, null); kit.txt(ctx, String(i + 1), pl.X(V) + (i < 2 ? 10 : -10), pl.Y(q.p) - 12, { size: 13, weight: 700 }); });
      if (s > 0 && !done) kit.circle(ctx, pl.X(p.V), pl.Y(p.p), 6, D.red, null);
      kit.txt(ctx, `T₁ = ${c.n(cy.T1, 0)} ${c.t('К', 'K')}`, pl.X(v[0] + (v[1] - v[0]) / 2) + 10, pl.Y(at(cy, 0.5).p) - 16, { size: 11, color: D.red, align: 'left' });
      kit.txt(ctx, `T₂ = ${c.n(cy.T2, 0)} ${c.t('К', 'K')}`, pl.X(at(cy, 2.5).V), pl.Y(at(cy, 2.5).p) - 16, { size: 11, color: D.ac });
      // cylinder on a reservoir
      const cx = 640, top = 56, bottom = 300, pxL = (bottom - top - 20) / 10;
      I.gasCylinder(ctx, { x: cx, w: 100, top, bottom, pistonY: bottom - p.V * pxL, T: p.T, t: T, n: 20 });
      const res = s > 0 && !done ? stage : -1;
      if (res === 0) I.reservoir(ctx, cx - 80, bottom + 6, 160, 50, true, S.hot, `T₁ = ${c.n(cy.T1, 0)} ${c.t('К', 'K')}`);
      else if (res === 2) I.reservoir(ctx, cx - 80, bottom + 6, 160, 50, false, S.cold, `T₂ = ${c.n(cy.T2, 0)} ${c.t('К', 'K')}`);
      else { kit.box(ctx, cx - 80, bottom + 6, 160, 50, '#f1e6c9', D.woodDark, 6); kit.txt(ctx, S.ins, cx, bottom + 31, { size: 12, color: D.woodDark }); }
      if (res === 0) I.heatArrow(ctx, cx + 100, bottom + 30, cx + 100, bottom - 40, D.red, 'Q₁');
      if (res === 2) I.heatArrow(ctx, cx + 100, bottom - 40, cx + 100, bottom + 30, D.ac, 'Q₂');
      kit.txt(ctx, s > 0 && !done ? S.stages[stage] : '', cx, 12, { size: 13, weight: 600, color: D.ac });
      kit.txt(ctx, `T = ${c.n(p.T, 0)} ${c.t('К', 'K')}`, cx - 58, 120, { size: 12, align: 'right' });
      // heat counters
      const q1 = s >= 1 ? heatIn(cy) : NU * R * cy.T1 * Math.log(p.V / v[0]);
      const q2 = s >= 3 ? heatOut(cy) : s >= 2 ? NU * R * cy.T2 * Math.log(v[2] / p.V) : 0;
      Dm.readout(ctx, 560, 380, 150, `Q₁ (${S.hot.toLowerCase()})`, `${c.n(q1, 1)} ${J}`);
      Dm.readout(ctx, 730, 380, 150, `Q₂ (${S.cold.toLowerCase()})`, `${c.n(q2, 1)} ${J}`);
      kit.txt(ctx, `ν = ${c.n(NU, 1)} ${c.t('моль', 'mol')}`, 280, 420, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('Температураларды таңдап, «Циклді бастау» батырмасын басыңыз.', 'Choose the temperatures and press "Run the cycle".'));
  },
});
