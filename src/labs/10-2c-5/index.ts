/** 10.2C-5 The Carnot cycle on a p–V diagram: heat meters give Q₁ and Q₂, the student finds η and compares with 1 − T₂/T₁. */
import * as kit from '../../kit';
import * as I from '../_lib/I-field';
import * as Dm from '../_lib/D-mech';
import * as A from '../_lib/A-heat';
import { NU, R, corners, at, heatIn, heatOut, carnot, type Cycle } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Идеал жылу машинасының Карно циклін зерттеп, оның ПӘК-інің қыздырғыш пен суытқыштың температураларына тәуелділігін анықтау.',
    equipment: ['Поршеньді цилиндрдегі бір атомды идеал газ ($ν = 0,1$ моль)', 'Қыздырғыш ($T_1$) және суытқыш ($T_2$)', 'Жылу оқшаулағыш тұғыр', 'Жылу мөлшерінің екі есептегіші (бөлік құны $0,1$ Дж)'],
    theory: [
      'Карно циклі екі изотермадан және екі адиабатадан тұрады. $1 → 2$: газ қыздырғыштан $Q_1$ жылу алып, $T_1$ температурада кеңейеді. $2 → 3$: адиабаталық кеңейіп, $T_2$-ге дейін суиды. $3 → 4$: $T_2$ температурада сығылып, суытқышқа $Q_2$ жылу береді. $4 → 1$: адиабаталық сығылып, бастапқы күйге оралады.',
      'Бір циклдегі газдың жұмысы $A = Q_1 − Q_2$ — диаграммадағы цикл ауданы. Жылу машинасының ПӘК-і: $$η = A/{Q_1} = {Q_1 − Q_2}/{Q_1}$$',
      'Карно циклінің ПӘК-і тек температураларға тәуелді және берілген $T_1$, $T_2$ үшін ең үлкен: $$η = 1 − {T_2}/{T_1}$$',
    ],
    steps: [
      'Қыздырғыштың $T_1$ және суытқыштың $T_2$ температураларын, изотермиялық кеңею кезіндегі көлемнің өзгеру еселігін $V_2/V_1$ таңдаңыз.',
      '«Циклді бастау» батырмасын басып, газдың күйі диаграмма бойымен қалай өзгеретінін бақылаңыз.',
      'Цикл аяқталған соң есептегіштерден $Q_1$ және $Q_2$ мәндерін оқып, енгізіңіз де, «Кестеге жазу» батырмасын басыңыз. Кесте $A = Q_1 − Q_2$ және $η = {Q_1 − Q_2}/{Q_1}$ есептейді.',
      'Тәжірибені әртүрлі $T_1$ және $T_2$ үшін, сондай-ақ бірдей температураларда әртүрлі $V_2/V_1$ үшін қайталап, $η$ мен $1 − T_2/T_1$ мәндерін салыстырыңыз.',
    ],
    questions: [
      'Кестеңіз бойынша ПӘК көлемнің өзгеру еселігіне $V_2/V_1$ тәуелді ме? $Q_1$ мен $A$ ше? Неге?',
      'Жылу машинасының ПӘК-ін арттыру үшін не істеу керек?',
      'Неге ешбір жылу машинасының ПӘК-і $100$ %-ке жете алмайды?',
      'Өлшенген $η$ мәндеріңіз $1 − T_2/T_1$ түзуіне қаншалықты жақын жатыр? Графиктен қандай қорытынды шығады?',
    ],
  },
  en: {
    aim: 'To study the Carnot cycle of an ideal heat engine and to find how its efficiency depends on the temperatures of the heater and the cooler.',
    equipment: ['A monatomic ideal gas ($ν = 0.1$ mol) in a cylinder with a piston', 'A heater ($T_1$) and a cooler ($T_2$)', 'An insulating stand', 'Two heat counters (one division $0.1$ J)'],
    theory: [
      'The Carnot cycle is made of two isotherms and two adiabats. $1 → 2$: the gas takes heat $Q_1$ from the heater and expands at $T_1$. $2 → 3$: it expands adiabatically and cools to $T_2$. $3 → 4$: it is compressed at $T_2$ and gives heat $Q_2$ to the cooler. $4 → 1$: it is compressed adiabatically back to the start.',
      'The work of the gas in one cycle is $A = Q_1 − Q_2$, the area of the cycle on the diagram. The efficiency of a heat engine is $$η = A/{Q_1} = {Q_1 − Q_2}/{Q_1}$$',
      'The efficiency of the Carnot cycle depends only on the temperatures and is the largest possible for given $T_1$ and $T_2$: $$η = 1 − {T_2}/{T_1}$$',
    ],
    steps: [
      'Choose the heater temperature $T_1$, the cooler temperature $T_2$ and the volume ratio $V_2/V_1$ of the isothermal expansion.',
      'Press "Run the cycle" and watch how the state of the gas moves around the diagram.',
      'When the cycle is over, read $Q_1$ and $Q_2$ on the counters, type them in and press "Record in the table". The table works out $A = Q_1 − Q_2$ and $η = {Q_1 − Q_2}/{Q_1}$.',
      'Repeat for different $T_1$ and $T_2$, and for different $V_2/V_1$ at the same temperatures, and compare $η$ with $1 − T_2/T_1$.',
    ],
    questions: [
      'From your table, does the efficiency depend on the volume ratio $V_2/V_1$? Do $Q_1$ and $A$? Why?',
      'What must be done to raise the efficiency of a heat engine?',
      'Why can no heat engine reach an efficiency of $100$ %?',
      'How close do your measured values of $η$ lie to the line $1 − T_2/T_1$? What does the graph show?',
    ],
  },
};

const W = 900, H = 480, PX = { x: 64, y: 30, w: 430, h: 330 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Карно циклінің p–V диаграммасы, поршеньді цилиндр, қыздырғыш, суытқыш және жылу есептегіштері', T1: 'Қыздырғыш температурасы T₁', T2: 'Суытқыш температурасы T₂', r: 'Көлем еселігі V₂/V₁', run: 'Циклді бастау', e1: 'Есептегіш Q₁', e2: 'Есептегіш Q₂', need: 'Q₁ мен Q₂ мәндерін енгізіңіз.', first: 'Алдымен толық циклді өткізіңіз.', ok: (e: string, ec: string) => `Дұрыс оқылды! η = ${e}, 1 − T₂/T₁ = ${ec}.`, bad: (a: string, b: string) => `Қайта оқыңыз: Q₁ = ${a} Дж, Q₂ = ${b} Дж.`, hot: 'Қыздырғыш', cold: 'Суытқыш', ins: 'Оқшаулағыш', stages: ['1 → 2: изотермиялық кеңею', '2 → 3: адиабаталық кеңею', '3 → 4: изотермиялық сығылу', '4 → 1: адиабаталық сығылу'], col: { n: '№', T1: 'T₁, К', T2: 'T₂, К', r: 'V₂/V₁', Q1: 'Q₁, Дж', Q2: 'Q₂, Дж', A: 'A, Дж', e: 'η (өлшеу)', ec: '1 − T₂/T₁', ch: 'Тексеру' }, chart: 'ПӘК-тің T₂/T₁ қатынасына тәуелділігі', q1: 'Q₁ (қыздырғыштан алынды)', q2: 'Q₂ (суытқышқа берілді)', meas: 'өлшеу', gas: 'Карно циклі' },
      { scene: 'The p–V diagram of the Carnot cycle, a cylinder with a piston, a heater, a cooler and heat counters', T1: 'Heater temperature T₁', T2: 'Cooler temperature T₂', r: 'Volume ratio V₂/V₁', run: 'Run the cycle', e1: 'Counter Q₁', e2: 'Counter Q₂', need: 'Type in Q₁ and Q₂.', first: 'Run a whole cycle first.', ok: (e: string, ec: string) => `Read correctly! η = ${e}, 1 − T₂/T₁ = ${ec}.`, bad: (a: string, b: string) => `Read again: Q₁ = ${a} J, Q₂ = ${b} J.`, hot: 'Heater', cold: 'Cooler', ins: 'Insulator', stages: ['1 → 2: isothermal expansion', '2 → 3: adiabatic expansion', '3 → 4: isothermal compression', '4 → 1: adiabatic compression'], col: { n: 'No.', T1: 'T₁, K', T2: 'T₂, K', r: 'V₂/V₁', Q1: 'Q₁, J', Q2: 'Q₂, J', A: 'A, J', e: 'η (measured)', ec: '1 − T₂/T₁', ch: 'Check' }, chart: 'Efficiency against T₂/T₁', q1: 'Q₁ (taken from the heater)', q2: 'Q₂ (given to the cooler)', meas: 'measured', gas: 'The Carnot cycle' },
    );
    const J = c.t('Дж', 'J'), Ku = c.t('К', 'K');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const cy: Cycle = { T1: 500, T2: 300, r: 2 };
    let s = 0, runId = 0, done = false;
    const changed = () => { runId++; s = 0; done = false; e1.clear(); e2.clear(); };
    const t1S = c.slider({ label: S.T1, unit: Ku, min: 400, max: 600, step: 10, value: cy.T1, onInput: (v) => { cy.T1 = v; changed(); } });
    const t2S = c.slider({ label: S.T2, unit: Ku, min: 250, max: 350, step: 10, value: cy.T2, onInput: (v) => { cy.T2 = v; changed(); } });
    const rS = c.slider({ label: S.r, unit: '', min: 1.5, max: 2.5, step: 0.1, value: cy.r, digits: 1, onInput: (v) => { cy.r = v; changed(); } });
    const runB = c.button(S.run, () => { changed(); const id = runId; kit.tween(8000, (k) => { if (id === runId) { s = 4 * k; if (k >= 1) done = true; } }, kit.linear); });
    const e1 = c.entry({ label: S.e1, unit: J }), e2 = c.entry({ label: S.e2, unit: J });
    type Row = Cycle & { Q1: number; Q2: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!done) { c.msg.say(S.first); return; }
      const a = e1.read(), b = e2.read();
      if (a === null || b === null || a <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - heatIn(cy)) <= 0.05 + 1e-9 + kit.slack(heatIn(cy)) && Math.abs(b - heatOut(cy)) <= 0.05 + 1e-9 + kit.slack(heatOut(cy));
      table.add({ ...cy, Q1: a, Q2: b, ok });
      const e = (a - b) / a;
      dots.points.push([cy.T2 / cy.T1, e]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(e, 3), c.n(carnot(cy.T1, cy.T2), 3)) : S.bad(c.n(heatIn(cy), 1), c.n(heatOut(cy), 1)));
      c.result({ T1_K: cy.T1, T2_K: cy.T2, ratio: cy.r, Q1_J: a, Q2_J: b, eta: e });
    }, 'pri');
    c.panel(c.group('', t1S.el, t2S.el, rS.el, c.acts(runB)), c.group('', e1.el, e2.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.T1, cell: (r) => c.n(r.T1, 0) },
      { head: S.col.T2, cell: (r) => c.n(r.T2, 0) },
      { head: S.col.r, cell: (r) => c.n(r.r, 1) },
      { head: S.col.Q1, cell: (r) => c.n(r.Q1, 1) },
      { head: S.col.Q2, cell: (r) => c.n(r.Q2, 1) },
      { head: S.col.A, cell: (r) => c.n(r.Q1 - r.Q2, 1) },
      { head: S.col.e, cell: (r) => c.n((r.Q1 - r.Q2) / r.Q1, 3) },
      { head: S.col.ec, cell: (r) => c.n(carnot(r.T1, r.T2), 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'T₂/T₁', yLabel: 'η', x: [0.4, 0.9], y: [0, 0.6], legend: true });
    chart.add({ name: '1 − T₂/T₁', color: D.mute, points: [[0.4, 0.6], [0.9, 0.1]], dash: [6, 4] });
    const dots = chart.add({ name: S.meas, color: D.red, points: [], dots: true });
    chart.draw();

    c.view3d(() => ({ cy: { ...cy }, s, done }));
    c.loop((_dt, T) => {
      st.begin();
      const v = corners(cy), stage = Math.min(3, Math.floor(s)), p = at(cy, Math.min(s, 3.9999));
      const curve = (a: number, b: number, n = 40): [number, number][] => Array.from({ length: n + 1 }, (_, i) => { const q = at(cy, a + ((b - a) * i) / n * 0.99999); return [q.V, q.p]; });
      const lines = [0, 1, 2, 3].map((i) => ({ pts: curve(i, i + 1), color: i % 2 ? D.violet : i === 0 ? D.red : D.ac, width: 2.2 }));
      const xMax = Math.ceil(v[2] + 0.5), yMax = Math.ceil(at(cy, 0).p / 100) * 100 + 50;
      const pl = Dm.plot(ctx, { ...PX, xr: [0, xMax], yr: [0, yMax], xStep: 1, yStep: yMax > 400 ? 100 : 50, xLabel: c.t('V, л', 'V, L'), yLabel: c.t('p, кПа', 'p, kPa'), fmt: (x) => c.n(x, 0), lines });
      ctx.fillStyle = 'rgba(122,79,194,0.10)'; ctx.beginPath();
      [0, 1, 2, 3].forEach((i) => curve(i, i + 1).forEach(([V, P], j) => (i === 0 && j === 0 ? ctx.moveTo(pl.X(V), pl.Y(P)) : ctx.lineTo(pl.X(V), pl.Y(P)))));
      ctx.closePath(); ctx.fill();
      kit.txt(ctx, `A = Q₁ − Q₂`, pl.X((v[0] + v[2]) / 2), pl.Y((at(cy, 0.5).p + at(cy, 2.5).p) / 2), { size: 12, color: D.violet, weight: 600 });
      v.forEach((V, i) => { const q = at(cy, i); kit.circle(ctx, pl.X(V), pl.Y(q.p), 4, D.ink, null); kit.txt(ctx, String(i + 1), pl.X(V) + (i === 1 || i === 2 ? 10 : -10), pl.Y(q.p) + (i < 2 ? -12 : 12), { size: 13, weight: 700 }); });
      if (s > 0 && !done) kit.circle(ctx, pl.X(p.V), pl.Y(p.p), 6, D.red, null);
      const m1 = at(cy, 0.5), m3 = at(cy, 2.5);
      kit.txt(ctx, `T₁ = ${c.n(cy.T1, 0)} ${Ku}`, pl.X(m1.V) + 10, pl.Y(m1.p) - 12, { size: 12, color: D.red, align: 'left', weight: 600, bg: 'rgba(255,255,255,0.85)' });
      kit.txt(ctx, `T₂ = ${c.n(cy.T2, 0)} ${Ku}`, pl.X(m3.V) - 6, pl.Y(m3.p) + 18, { size: 12, color: D.ac, align: 'left', weight: 600, bg: 'rgba(255,255,255,0.85)' });
      // cylinder on a reservoir, with a thermometer of the gas
      const cx = 620, top = 56, bottom = 300, pxL = (bottom - top - 20) / 10;
      kit.txt(ctx, s > 0 && !done ? S.stages[stage] : S.gas, 690, 22, { size: 13, weight: 600, color: D.ac });
      I.gasCylinder(ctx, { x: cx, w: 100, top, bottom, pistonY: bottom - p.V * pxL, T: p.T, t: T, n: 20 });
      A.thermometer(ctx, { x: 720, top: 70, bottom: 270, t: p.T, min: 200, max: 650, minor: 10, major: 50, unit: Ku });
      const res = s > 0 && !done ? stage : -1;
      if (res === 0) I.reservoir(ctx, cx - 80, bottom + 8, 160, 46, true, S.hot, `T₁ = ${c.n(cy.T1, 0)} ${Ku}`);
      else if (res === 2) I.reservoir(ctx, cx - 80, bottom + 8, 160, 46, false, S.cold, `T₂ = ${c.n(cy.T2, 0)} ${Ku}`);
      else { kit.box(ctx, cx - 80, bottom + 8, 160, 46, '#f1e6c9', D.woodDark, 6); kit.txt(ctx, S.ins, cx, bottom + 31, { size: 12, color: D.woodDark }); }
      if (res === 0) I.heatArrow(ctx, cx - 70, bottom + 4, cx - 70, bottom - 50, D.red, 'Q₁');
      if (res === 2) I.heatArrow(ctx, cx - 70, bottom - 50, cx - 70, bottom + 4, D.ac, 'Q₂');
      // heat counters
      const q1 = s >= 1 ? heatIn(cy) : NU * R * cy.T1 * Math.log(p.V / v[0]);
      const q2 = s >= 3 ? heatOut(cy) : s >= 2 ? NU * R * cy.T2 * Math.log(v[2] / p.V) : 0;
      Dm.readout(ctx, 540, 380, 160, S.q1, `${c.n(q1, 1)} ${J}`);
      Dm.readout(ctx, 718, 380, 160, S.q2, `${c.n(q2, 1)} ${J}`);
      kit.txt(ctx, `ν = ${c.n(NU, 1)} ${c.t('моль', 'mol')},  V₁ = 1 ${c.t('л', 'L')}`, 710, 452, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('Температураларды таңдап, «Циклді бастау» батырмасын басыңыз.', 'Choose the temperatures and press "Run the cycle".'));
  },
});
