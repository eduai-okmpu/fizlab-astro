/** 10.2C-4 Work of a gas: count the grid cells under the path on a p–V diagram and compare with the exact area. */
import * as kit from '../../kit';
import * as I from '../_lib/I-field';
import { pAt, endPressure, work, maxPressure, type Path, type Proc } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Газдың жұмысын $p–V$ диаграммасындағы процесс қисығының астындағы аудан бойынша анықтау.',
    equipment: ['Поршеньді цилиндрдегі ауа', 'Тор сызылған $p–V$ диаграмма (бір шаршы: $1$ л × $50$ кПа)', 'Калькулятор'],
    theory: [
      'Газ кеңейгенде поршеньді итереді. Көлем $ΔV$-ға аз өзгергенде газдың жұмысы $A = p ΔV$. Сондықтан толық жұмыс $p–V$ диаграммасындағы қисық астындағы ауданға тең.',
      'Изобаралық процесте $A = p(V_2 − V_1)$ — тіктөртбұрыштың ауданы. Сызықтық процесте аудан трапеция: $$A = {p_1 + p_2}/2 (V_2 − V_1)$$',
      'Изотермиялық және адиабаталық процестерде қисық астындағы ауданды торды санау арқылы бағалауға болады. Кеңейгенде $A > 0$, сығылғанда $A < 0$ (газдың өзіне жұмыс жасалады).',
      'Бірліктер: $1$ кПа · $1$ л $= 10^3$ Па · $10^{-3}$ м³ $= 1$ Дж. Тордың бір шаршысы $50$ Дж-ға сәйкес.',
    ],
    steps: [
      'Процесті таңдап, бастапқы күйді ($V_1$, $p_1$) және соңғы көлемді $V_2$ орнатыңыз. «Процесті көрсету» батырмасын басыңыз.',
      'Боялған аудандағы толық шаршыларды, сосын жартылай шаршыларды санаңыз (жартысынан үлкенін бір деп, кішісін есептемей).',
      'Жұмысты есептеңіз: $A = N · 50$ Дж. Сығылғанда минус таңбасын қойыңыз. Мәнді енгізіп, кестеге жазыңыз.',
      'Төрт процесті де зерттеп, бір $V_1$ мен $V_2$ үшін жұмыстарды салыстырыңыз.',
    ],
    questions: [
      'Бірдей $V_1$, $V_2$ және $p_1$ кезінде қай процесте газ ең көп жұмыс жасайды? Неге?',
      'Изохоралық процесте газдың жұмысы неге нөлге тең?',
      'Шаршыларды санау әдісінің қателігі неден туады? Оны қалай азайтуға болады?',
      'Газ кеңейіп, сосын басқа жолмен бастапқы күйіне қайтса, толық жұмыс неге тең болады?',
    ],
  },
  en: {
    aim: 'To find the work done by a gas from the area under the process curve on a $p–V$ diagram.',
    equipment: ['Air in a cylinder with a piston', 'A $p–V$ diagram with a grid (one square: $1$ L × $50$ kPa)', 'A calculator'],
    theory: [
      'When a gas expands it pushes the piston. For a small change of volume $ΔV$ the work of the gas is $A = p ΔV$, so the whole work equals the area under the curve on the $p–V$ diagram.',
      'At constant pressure $A = p(V_2 − V_1)$, the area of a rectangle. For a straight-line process the area is a trapezium: $$A = {p_1 + p_2}/2 (V_2 − V_1)$$',
      'For isothermal and adiabatic processes the area under the curve can be estimated by counting squares. On expansion $A > 0$, on compression $A < 0$ (work is done on the gas).',
      'Units: $1$ kPa · $1$ L $= 10^3$ Pa · $10^{-3}$ m³ $= 1$ J. One square of the grid stands for $50$ J.',
    ],
    steps: [
      'Choose a process, set the starting state ($V_1$, $p_1$) and the final volume $V_2$. Press "Show the process".',
      'Count the whole squares in the shaded area, then the part squares (count one if more than half is shaded, none if less).',
      'Work out $A = N · 50$ J. Put a minus sign for a compression. Type the value in and record it.',
      'Study all four processes and compare the work for the same $V_1$ and $V_2$.',
    ],
    questions: [
      'For the same $V_1$, $V_2$ and $p_1$, in which process does the gas do the most work? Why?',
      'Why is the work of a gas zero at constant volume?',
      'Where does the error of counting squares come from? How can it be made smaller?',
      'If a gas expands and then returns to its starting state by another path, what is the total work?',
    ],
  },
};

const W = 900, H = 480, GX = 70, GY = 30, PXV = 40, PXP = 0.8, VMAX = 10, PMAX = 500, CELL = 50;
const PROCS: Proc[] = ['p', 'T', 'S', 'L'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тор сызылған p–V диаграмма және поршеньді цилиндр', proc: 'Процесс', names: ['Изобаралық', 'Изотермиялық', 'Адиабаталық', 'Сызықтық'], V1: 'Бастапқы көлем V₁', V2: 'Соңғы көлем V₂', p1: 'Бастапқы қысым p₁', p2: 'Соңғы қысым p₂ (сызықтық)', show: 'Процесті көрсету', eA: 'Газдың жұмысы A', need: 'Жұмыстың мәнін енгізіңіз.', out: 'Қисық диаграммадан шығып кетеді. p₁ немесе көлемдердің қатынасын азайтыңыз.', ok: (a: string) => `Дұрыс! Дәл мәні A = ${a} Дж.`, bad: (a: string) => `Тексеріңіз. Дәл мәні A = ${a} Дж.`, exp: 'кеңею: A > 0', comp: 'сығылу: A < 0', cell: '1 шаршы = 50 Дж', col: { n: '№', p: 'Процесс', V: 'V₁ → V₂, л', P: 'p₁ → p₂, кПа', A: 'A (санау), Дж', Ae: 'A (дәл), Дж', ch: 'Тексеру' } },
      { scene: 'A p–V diagram with a grid and a cylinder with a piston', proc: 'Process', names: ['Isobaric', 'Isothermal', 'Adiabatic', 'Straight line'], V1: 'Starting volume V₁', V2: 'Final volume V₂', p1: 'Starting pressure p₁', p2: 'Final pressure p₂ (straight line)', show: 'Show the process', eA: 'Work of the gas A', need: 'Type in the work.', out: 'The curve leaves the diagram. Make p₁ or the volume ratio smaller.', ok: (a: string) => `Correct! The exact value is A = ${a} J.`, bad: (a: string) => `Check. The exact value is A = ${a} J.`, exp: 'expansion: A > 0', comp: 'compression: A < 0', cell: '1 square = 50 J', col: { n: 'No.', p: 'Process', V: 'V₁ → V₂, L', P: 'p₁ → p₂, kPa', A: 'A (counted), J', Ae: 'A (exact), J', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const o: Path = { proc: 'p', V1: 2, V2: 7, p1: 300, p2: 150 };
    let f = 1, runId = 0;
    const X = (V: number) => GX + V * PXV, Y = (p: number) => GY + (PMAX - p) * PXP;
    const fits = () => maxPressure(o) <= PMAX + 1e-9;
    const changed = () => { runId++; f = 1; eA.clear(); if (!fits()) c.msg.say(S.out); };
    const pS = c.select<string>({ label: S.proc, options: PROCS.map((_, i) => ({ value: String(i), text: S.names[i] })), value: '0', onChange: (v) => { o.proc = PROCS[Number(v)]; p2S.setDisabled(o.proc !== 'L'); changed(); } });
    const v1S = c.slider({ label: S.V1, unit: c.t('л', 'L'), min: 1, max: 9, step: 0.5, value: o.V1, digits: 1, onInput: (v) => { o.V1 = v; changed(); } });
    const v2S = c.slider({ label: S.V2, unit: c.t('л', 'L'), min: 1, max: 9.5, step: 0.5, value: o.V2, digits: 1, onInput: (v) => { o.V2 = v; changed(); } });
    const p1S = c.slider({ label: S.p1, unit: c.t('кПа', 'kPa'), min: 50, max: 450, step: 25, value: o.p1, onInput: (v) => { o.p1 = v; changed(); } });
    const p2S = c.slider({ label: S.p2, unit: c.t('кПа', 'kPa'), min: 50, max: 450, step: 25, value: o.p2, onInput: (v) => { o.p2 = v; changed(); } });
    p2S.setDisabled(true);
    const showB = c.button(S.show, () => { const id = ++runId; f = 0; kit.tween(2200, (k) => { if (id === runId) f = k; }); });
    const eA = c.entry({ label: S.eA, unit: c.t('Дж', 'J') });
    type Row = Path & { A: number; Ae: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!fits()) { c.msg.say(S.out); return; }
      const a = eA.read();
      if (a === null) { c.msg.say(S.need); return; }
      const Ae = work(o), ok = Math.abs(a - Ae) <= Math.max(CELL / 2, 0.05 * Math.abs(Ae));
      table.add({ ...o, p2: endPressure(o), A: a, Ae, ok });
      c.msg.say(ok ? S.ok(c.n(Ae, 0)) : S.bad(c.n(Ae, 0)));
      c.result({ process: o.proc, V1_L: o.V1, V2_L: o.V2, p1_kPa: o.p1, A_J: a, A_exact_J: Ae });
    }, 'pri');
    c.panel(c.group('', pS.el, v1S.el, v2S.el), c.group('', p1S.el, p2S.el, c.acts(showB)), c.group('', eA.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => S.names[PROCS.indexOf(r.proc)] },
      { head: S.col.V, cell: (r) => `${c.n(r.V1, 1)} → ${c.n(r.V2, 1)}` },
      { head: S.col.P, cell: (r) => `${c.n(r.p1, 0)} → ${c.n(r.p2, 0)}` },
      { head: S.col.A, cell: (r) => c.n(r.A, 0) },
      { head: S.col.Ae, cell: (r) => c.n(r.Ae, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    c.loop((_dt, T) => {
      st.begin();
      I.grid(ctx, GX, GY, VMAX * PXV, PMAX * PXP, PXV, { major: 1 });
      for (let v = 0; v <= VMAX; v++) kit.txt(ctx, String(v), X(v), Y(0) + 12, { size: 11, color: D.mute });
      for (let p = 0; p <= PMAX; p += 100) kit.txt(ctx, String(p), GX - 6, Y(p), { size: 11, color: D.mute, align: 'right' });
      kit.txt(ctx, c.t('V, л', 'V, L'), X(VMAX), Y(0) + 30, { size: 12, align: 'right', weight: 600 });
      kit.txt(ctx, c.t('p, кПа', 'p, kPa'), GX + 4, GY - 14, { size: 12, align: 'left', weight: 600 });
      const ok = fits(), Vf = o.V1 + (o.V2 - o.V1) * f, n = 120, clip = (p: number) => Math.min(p, PMAX + 20);
      ctx.save(); ctx.beginPath(); ctx.rect(GX, GY - 10, VMAX * PXV, PMAX * PXP + 10); ctx.clip();
      if (Math.abs(Vf - o.V1) > 1e-6) {
        ctx.fillStyle = o.V2 >= o.V1 ? 'rgba(47,138,74,0.22)' : 'rgba(214,69,53,0.22)';
        ctx.beginPath(); ctx.moveTo(X(o.V1), Y(0));
        for (let i = 0; i <= n; i++) { const V = o.V1 + ((Vf - o.V1) * i) / n; ctx.lineTo(X(V), Y(clip(pAt(o, V)))); }
        ctx.lineTo(X(Vf), Y(0)); ctx.closePath(); ctx.fill();
      }
      ctx.strokeStyle = ok ? D.red : D.orange; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let i = 0; i <= n; i++) { const V = o.V1 + ((o.V2 - o.V1) * i) / n; const yy = Y(clip(pAt(o, V))); i ? ctx.lineTo(X(V), yy) : ctx.moveTo(X(V), yy); }
      ctx.stroke(); ctx.restore();
      const pE = endPressure(o);
      kit.circle(ctx, X(o.V1), Y(o.p1), 5, D.ink, null); kit.txt(ctx, '1', X(o.V1) - 10, Y(o.p1) - 12, { size: 13, weight: 700 });
      if (pE <= PMAX) { kit.circle(ctx, X(o.V2), Y(pE), 5, D.ink, null); kit.txt(ctx, '2', X(o.V2) + 10, Y(pE) - 12, { size: 13, weight: 700 }); }
      if (f < 1) kit.circle(ctx, X(Vf), Y(clip(pAt(o, Vf))), 6, D.red, null);
      if (Math.abs(o.V2 - o.V1) > 0.1) {
        const yA = Y(0) - 16;
        kit.arrow(ctx, X(o.V1), yA, X(o.V2), yA, o.V2 > o.V1 ? D.green : D.red, 2, 9);
      }
      // cylinder on the right
      const cx = 700, top = 70, bottom = 380, pxL = (bottom - top - 30) / VMAX;
      const pressNow = pAt(o, Vf), Tk = 300 * (pressNow * Vf) / (o.p1 * o.V1);
      I.gasCylinder(ctx, { x: cx, w: 110, top, bottom, pistonY: bottom - Vf * pxL, T: Tk, t: T });
      kit.scale(ctx, { x: cx + 61, y: bottom, from: 0, to: VMAX, px: pxL, minor: 0.5, major: 2, vertical: true, side: 1, size: 10 });
      kit.txt(ctx, `V = ${c.n(Vf, 2)} ${c.t('л', 'L')}`, cx, 410, { size: 13, weight: 600 });
      kit.txt(ctx, `p = ${c.n(Math.min(pressNow, 9999), 0)} ${c.t('кПа', 'kPa')}`, cx, 432, { size: 13, weight: 600 });
      kit.txt(ctx, o.V2 >= o.V1 ? S.exp : S.comp, cx, 456, { size: 12, color: o.V2 >= o.V1 ? D.green : D.red });
      kit.txt(ctx, S.cell, 820, 40, { size: 11, color: D.mute });
      kit.box(ctx, 800, 52, 40, 40, 'rgba(47,138,74,0.18)', D.line, 0);
    });
    c.msg.say(c.t('Процесті және күйлерді таңдап, шаршыларды санаңыз.', 'Choose the process and the states, then count the squares.'));
  },
});
