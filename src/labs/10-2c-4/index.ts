/** 10.2C-4 Work of a gas: expand the gas step by step, read the manometer and the volume scale, plot p(V) and find the work as the area under the measured curve. */
import * as kit from '../../kit';
import * as I from '../_lib/I-field';
import * as Hg from '../_lib/H-gas';
import { pAt, work, trapezoid, GAUGE, VSCALE, type Path, type Proc } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Газды баяу кеңейте отырып, оның қысымын әртүрлі көлемдерде өлшеу, $p–V$ диаграммасын салу және газдың жұмысын қисық астындағы аудан ретінде анықтау.',
    equipment: ['Поршеньді цилиндрдегі ауа', 'Манометр ($0…400$ кПа, бөлік құны $5$ кПа)', 'Цилиндрдегі көлем шкаласы ($0…8$ л, бөлік құны $0,1$ л)', 'Тор сызылған $p–V$ диаграмма (бір шаршы: $1$ л × $50$ кПа $= 50$ Дж)'],
    theory: [
      'Газ кеңейгенде поршеньді итереді. Көлем $ΔV$-ға аз өзгергенде газдың жұмысы $ΔA = p ΔV$. Сондықтан толық жұмыс $p–V$ диаграммасындағы қисық астындағы ауданға тең.',
      'Өлшенген нүктелер арасындағы әр жолақты трапеция деп алуға болады: $$ΔA_i = {p_{i−1} + p_i}/2 (V_i − V_{i−1})$$ Барлық жолақтарды қосып, $A = ΣΔA_i$ табамыз. Нүктелер жиі болған сайын нәтиже дәлірек.',
      'Дәл мәндер: изобаралық процесте $A = p(V_2 − V_1)$, изотермиялық процесте $A = p_1 V_1 "ln" {V_2}/{V_1}$, адиабаталық процесте $$A = {p_1 V_1 − p_2 V_2}/{γ − 1}$$ мұндағы ауа үшін $γ = 1,4$.',
      'Бірліктер: $1$ кПа · $1$ л $= 10^3$ Па · $10^{−3}$ м³ $= 1$ Дж.',
    ],
    steps: [
      'Процесті және бастапқы қысымды $p_1$ таңдаңыз. Поршень $V_1 = 2$ л күйінде тұр. Манометр мен көлем шкаласын оқып, енгізіңіз де, «Кестеге жазу» батырмасын басыңыз.',
      '«Газдың көлемі» жүгірткісімен көлемді $0,5…1$ л-ге арттырып, қайтадан $V$ пен $p$ оқып, жазыңыз. $8$ л-ге дейін кемінде алты нүкте жазыңыз.',
      'Кестеде әр жолақтың жұмысы $ΔA$ мен жиынтық жұмыс $A$ есептеледі; диаграммада сіздің трапецияларыңыз боялады. Оны дәл мәнмен салыстырыңыз.',
      'Басқа процестермен қайталап, бірдей $V_1$, $V_2$ және $p_1$ кезіндегі жұмыстарды салыстырыңыз.',
    ],
    questions: [
      'Бірдей $V_1$, $V_2$ және $p_1$ кезінде қай процесте газ ең көп жұмыс жасады? Мұны диаграммамен түсіндіріңіз.',
      'Трапециялар әдісімен табылған жұмыс дәл мәннен қаншаға ерекшеленді? Изотермиялық процесте ол неге сәл үлкен шығады?',
      'Өлшеу нүктелерін екі есе жиілетсе, қателік қалай өзгереді?',
      'Газ кеңейіп, сосын басқа жолмен бастапқы күйіне қайтса, толық жұмыс неге тең болады?',
    ],
  },
  en: {
    aim: 'To expand a gas slowly, measure its pressure at several volumes, draw the $p–V$ diagram and find the work of the gas as the area under the measured curve.',
    equipment: ['Air in a cylinder with a piston', 'A pressure gauge ($0…400$ kPa, one division $5$ kPa)', 'A volume scale on the cylinder ($0…8$ L, one division $0.1$ L)', 'A $p–V$ diagram with a grid (one square: $1$ L × $50$ kPa $= 50$ J)'],
    theory: [
      'When a gas expands it pushes the piston. For a small change of volume $ΔV$ the work of the gas is $ΔA = p ΔV$, so the whole work equals the area under the curve on the $p–V$ diagram.',
      'Each strip between two measured points can be taken as a trapezium: $$ΔA_i = {p_{i−1} + p_i}/2 (V_i − V_{i−1})$$ Adding all the strips gives $A = ΣΔA_i$. The closer the points, the better the result.',
      'Exact values: at constant pressure $A = p(V_2 − V_1)$, at constant temperature $A = p_1 V_1 "ln" {V_2}/{V_1}$, in an adiabatic process $$A = {p_1 V_1 − p_2 V_2}/{γ − 1}$$ where $γ = 1.4$ for air.',
      'Units: $1$ kPa · $1$ L $= 10^3$ Pa · $10^{−3}$ m³ $= 1$ J.',
    ],
    steps: [
      'Choose the process and the starting pressure $p_1$. The piston is at $V_1 = 2$ L. Read the gauge and the volume scale, type them in and press "Record in the table".',
      'With the slider "Volume of the gas" raise the volume by $0.5…1$ L, read $V$ and $p$ again and record them. Record at least six points up to $8$ L.',
      'The table works out the work of each strip $ΔA$ and the total work $A$; your trapezia are shaded on the diagram. Compare the total with the exact value.',
      'Repeat with the other processes and compare the work for the same $V_1$, $V_2$ and $p_1$.',
    ],
    questions: [
      'For the same $V_1$, $V_2$ and $p_1$, in which process did the gas do the most work? Explain with the diagram.',
      'By how much did the work found from trapezia differ from the exact value? Why is it a little too large for the isothermal process?',
      'If you took twice as many points, how would the error change?',
      'If a gas expands and then returns to its starting state by another path, what is the total work?',
    ],
  },
};

const W = 900, H = 480, GX = 66, GY = 34, PXV = 52, PXP = 0.9, VMAX = 8, PMAX = 400;
const CXc = 600, CW = 90, CB = 420, PXL = 38, GXc = 800, GYc = 100, GR = 60;
const PROCS: Proc[] = ['p', 'T', 'S'];
const COLS = ['#d64535', '#1d2bd8', '#7a4fc2'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тор сызылған p–V диаграмма, поршеньді цилиндр, көлем шкаласы және манометр', proc: 'Процесс', names: ['Изобаралық', 'Изотермиялық', 'Адиабаталық'], p1: 'Бастапқы қысым p₁', V: 'Газдың көлемі', eV: 'Көлем V', eP: 'Қысым p', need: 'V мен p мәндерін енгізіңіз.', back: 'Көлемді тек арттырыңыз: газ кеңейеді.', same: 'Бұл көлемде өлшеу жазылған. Көлемді өзгертіңіз.', ok: 'Дұрыс оқылды!', bad: (v: string, p: string) => `Қайта оқыңыз: V = ${v} л, p = ${p} кПа.`, res: (a: string, e: string, d: string) => `Трапециялар бойынша A = ${a} Дж, дәл мәні ${e} Дж, айырмасы ${d} %.`, cell: '1 шаршы = 50 Дж', gauge: 'Манометр', zP: 'Манометр', zV: 'Көлем', fresh: 'Жаңа процесс', col: { n: '№', p: 'Процесс', V: 'V, л', P: 'p, кПа', d: 'ΔA, Дж', A: 'A, Дж', ch: 'Тексеру' }, chart: 'Өлшенген қысымның көлемге тәуелділігі', theo: 'теория' },
      { scene: 'A p–V diagram with a grid, a cylinder with a piston, a volume scale and a pressure gauge', proc: 'Process', names: ['Isobaric', 'Isothermal', 'Adiabatic'], p1: 'Starting pressure p₁', V: 'Volume of the gas', eV: 'Volume V', eP: 'Pressure p', need: 'Type in V and p.', back: 'Only raise the volume: the gas expands.', same: 'This volume is already recorded. Change the volume.', ok: 'Read correctly!', bad: (v: string, p: string) => `Read again: V = ${v} L, p = ${p} kPa.`, res: (a: string, e: string, d: string) => `From the trapezia A = ${a} J, exact value ${e} J, difference ${d} %.`, cell: '1 square = 50 J', gauge: 'Pressure gauge', zP: 'Gauge', zV: 'Volume', fresh: 'New process', col: { n: 'No.', p: 'Process', V: 'V, L', P: 'p, kPa', d: 'ΔA, J', A: 'A, J', ch: 'Check' }, chart: 'Measured pressure against volume', theo: 'theory' },
    );
    const Lu = c.t('л', 'L'), kPa = c.t('кПа', 'kPa');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const o: Path = { proc: 'p', V1: 2, V2: 8, p1: 250, p2: 0 };
    let pi = 0, V = 2, run = 0, Vs = 2;
    const X = (v: number) => GX + v * PXV, Y = (p: number) => GY + (PMAX - p) * PXP;
    const p = () => pAt(o, V);
    type Row = { run: number; pi: number; p1: number; V: number; P: number; ok: boolean };
    const mine = () => table.rows.filter((r) => r.run === run).map((r) => [r.V, r.P] as [number, number]);
    const fresh = () => { run++; V = o.V1; vS.set(V, true); eV.clear(); eP.clear(); res.set(''); };
    const pS = c.select<string>({ label: S.proc, options: PROCS.map((_, i) => ({ value: String(i), text: S.names[i] })), value: '0', onChange: (v) => { pi = Number(v); o.proc = PROCS[pi]; fresh(); } });
    const p1S = c.slider({ label: S.p1, unit: kPa, min: 100, max: 300, step: 25, value: o.p1, onInput: (v) => { o.p1 = v; fresh(); } });
    const vS = c.slider({ label: S.V, unit: Lu, min: 2, max: 8, step: 0.5, value: V, digits: 1, onInput: (v) => { V = v; } });
    const newB = c.button(S.fresh, () => fresh(), 'ghost');
    const eV = c.entry({ label: S.eV, unit: Lu }), eP = c.entry({ label: S.eP, unit: kPa });
    const res = c.note('');
    const recB = c.button(c.w.record, () => {
      const v = eV.read(), pr = eP.read();
      if (v === null || pr === null) { c.msg.say(S.need); return; }
      const prev = table.rows.filter((r) => r.run === run);
      if (prev.length && V < prev[prev.length - 1].V - 1e-9) { c.msg.say(S.back); return; }
      if (prev.some((r) => Math.abs(r.V - V) < 0.05 && Math.abs(r.V - v) < 0.05)) { c.msg.say(S.same); return; }
      const ok = Math.abs(v - V) <= VSCALE.minor / 2 + 1e-9 + kit.slack(V) && Math.abs(pr - p()) <= GAUGE.minor / 2 + 1e-9 + kit.slack(p());
      table.add({ run, pi, p1: o.p1, V: v, P: pr, ok });
      series[pi].points.push([v, pr]); chart.draw();
      const pts = mine();
      if (pts.length >= 2) {
        const A = trapezoid(pts), Ae = work({ ...o, V1: pts[0][0], V2: pts[pts.length - 1][0], p1: pAt(o, pts[0][0]) });
        res.set(S.res(c.n(A, 0), c.n(Ae, 0), c.n((Math.abs(A - Ae) / Math.max(Math.abs(Ae), 1e-9)) * 100, 1)));
      }
      c.msg.say(ok ? S.ok : S.bad(c.n(V, 1), c.n(p(), 0)));
      c.result({ process: o.proc, p1_kPa: o.p1, V_L: v, p_kPa: pr });
    }, 'pri');
    c.panel(c.group('', pS.el, p1S.el, c.acts(newB)), c.group('', vS.el, eV.el, eP.el, c.acts(recB), res.el));
    const strip = (r: Row, i: number) => { const q = table.rows[i - 1]; return q && q.run === r.run ? ((q.P + r.P) / 2) * (r.V - q.V) : null; };
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => S.names[r.pi] },
      { head: S.col.V, cell: (r) => c.n(r.V, 1) },
      { head: S.col.P, cell: (r) => c.n(r.P, 0) },
      { head: S.col.d, cell: (r, i) => { const d = strip(r, i); return d === null ? '—' : c.n(d, 0); } },
      { head: S.col.A, cell: (r, i) => { let s = 0, k = i; while (k > 0 && table.rows[k - 1].run === r.run) { s += strip(table.rows[k], k) ?? 0; k--; } return k === i ? '0' : c.n(s, 0); } },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: `V, ${Lu}`, yLabel: `p, ${kPa}`, x: [0, 8], y: [0, 300], autoY: true, legend: true });
    const series = PROCS.map((_, i) => chart.add({ name: S.names[i], color: COLS[i], points: [], dots: true }));

    c.view3d(() => ({ o: { ...o }, V, p: p() }));
    c.loop((_dt, T) => {
      st.begin();
      Vs += (V - Vs) * 0.15;
      // p–V diagram with its grid of 50 J squares
      ctx.fillStyle = '#fbfcfe'; ctx.fillRect(GX, GY, VMAX * PXV, PMAX * PXP);
      for (let v = 1; v < VMAX; v++) kit.line(ctx, X(v), GY, X(v), Y(0), '#dde0e7', 1);
      for (let v = 0; v <= VMAX; v++) kit.txt(ctx, String(v), X(v), Y(0) + 12, { size: 11, color: D.mute });
      for (let q = 0; q <= PMAX; q += 100) kit.txt(ctx, String(q), GX - 6, Y(q), { size: 11, color: D.mute, align: 'right' });
      for (let q = 50; q < PMAX; q += 50) kit.line(ctx, GX, Y(q), GX + VMAX * PXV, Y(q), '#dde0e7', 1);
      ctx.strokeStyle = D.line; ctx.lineWidth = 1; ctx.strokeRect(GX, GY, VMAX * PXV, PMAX * PXP);
      kit.txt(ctx, `V, ${Lu}`, X(VMAX), Y(0) + 30, { size: 12, align: 'right', weight: 600 });
      kit.txt(ctx, `p, ${kPa}`, GX + 4, GY - 16, { size: 12, align: 'left', weight: 600 });
      // the path gone so far and the student's trapezia
      ctx.strokeStyle = 'rgba(214,69,53,0.75)'; ctx.lineWidth = 2; ctx.beginPath();
      for (let i = 0; i <= 120; i++) { const v = o.V1 + ((Vs - o.V1) * i) / 120; i ? ctx.lineTo(X(v), Y(pAt(o, v))) : ctx.moveTo(X(v), Y(pAt(o, v))); }
      ctx.stroke();
      const pts = mine();
      for (let i = 1; i < pts.length; i++) {
        const [a, b] = [pts[i - 1], pts[i]];
        ctx.fillStyle = i % 2 ? 'rgba(47,138,74,0.22)' : 'rgba(47,138,74,0.34)';
        ctx.beginPath(); ctx.moveTo(X(a[0]), Y(0)); ctx.lineTo(X(a[0]), Y(Math.min(a[1], PMAX))); ctx.lineTo(X(b[0]), Y(Math.min(b[1], PMAX))); ctx.lineTo(X(b[0]), Y(0)); ctx.closePath(); ctx.fill();
        kit.line(ctx, X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), D.green, 2);
      }
      for (const [v, q] of pts) kit.circle(ctx, X(v), Y(q), 4, D.green, null);
      kit.circle(ctx, X(Vs), Y(pAt(o, Vs)), 6, D.red, '#fff', 1.5);
      kit.box(ctx, X(VMAX) - 130, GY + 8, 122, 26, 'rgba(255,255,255,0.92)', D.rule, 4);
      kit.box(ctx, X(VMAX) - 124, GY + 14, 14, 14, 'rgba(47,138,74,0.3)', D.line, 0);
      kit.txt(ctx, S.cell, X(VMAX) - 104, GY + 21, { size: 11, align: 'left', color: D.mute });
      // cylinder with the volume scale, and the manometer on a hose
      const top = CB - (VMAX + 0.6) * PXL, py = CB - Vs * PXL, l = CXc - CW / 2;
      I.gasCylinder(ctx, { x: CXc, w: CW, top, bottom: CB, pistonY: py, T: 300 * (pAt(o, Vs) * Vs) / (o.p1 * o.V1), t: T, n: 22 });
      kit.scale(ctx, { x: l - 6, y: CB, from: 0, to: VMAX, px: PXL, minor: VSCALE.minor, major: VSCALE.major, vertical: true, side: -1, size: 10 });
      kit.txt(ctx, `V, ${Lu}`, l - 26, top - 4, { size: 11, color: D.mute });
      kit.line(ctx, l - 16, py, l + 6, py, D.red, 1.5);
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(l + CW + 2, CB - 8); ctx.lineTo(700, CB - 8); ctx.lineTo(700, GYc); ctx.lineTo(GXc - GR - 7, GYc); ctx.stroke();
      const gv = pAt(o, Vs), go = { max: GAUGE.max, minor: GAUGE.minor, major: GAUGE.major, unit: kPa, lang: c.lang };
      kit.txt(ctx, S.gauge, GXc, GYc - GR - 20, { size: 12, weight: 600 });
      Hg.gauge(ctx, GXc, GYc, GR, gv, go);
      const gs = Hg.gaugeSpot(GXc, GYc, GR, gv, 0, GAUGE.max);
      kit.inset(ctx, [gs[0] + gs[2] / 2 - 30, gs[1] + gs[3] / 2 - 18, 60, 36], [720, 190, 160, 96], () => Hg.gauge(ctx, GXc, GYc, GR, gv, { ...go, unit: '' }), S.zP);
      kit.inset(ctx, [l - 40, py - 15, 50, 30], [720, 300, 160, 96], () => {
        kit.scale(ctx, { x: l - 6, y: CB, from: 0, to: VMAX, px: PXL, minor: VSCALE.minor, major: VSCALE.major, vertical: true, side: -1, size: 10 });
        for (let k = 1; k < VMAX * 10; k++) if (k % 10 && k % 5 === 0) kit.txt(ctx, c.n(k / 10, 1), l - 18, CB - (k / 10) * PXL, { size: 5, color: D.mute, align: 'right' });
        kit.line(ctx, l - 16, py, l + 6, py, D.red, 0.8); kit.line(ctx, l - 2, top, l - 2, CB, D.ink, 3);
      }, S.zV);
      kit.txt(ctx, `${S.names[pi]}, p₁ = ${c.n(o.p1, 0)} ${kPa}`, 800, 420, { size: 13, weight: 600, color: COLS[pi] });
    });
    c.msg.say(c.t('Алдымен V₁ = 2 л кезіндегі қысымды өлшеп, кестеге жазыңыз.', 'First measure the pressure at V₁ = 2 L and record it.'));
  },
});
