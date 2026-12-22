/** 10.3C-3 EMF and internal resistance of a source: points (I, U) for several loads, a straight line U = ℰ − Ir through them. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as Q from '../_lib/QA-J';
import { SOURCES, current, terminal, emfFit, shortCircuit } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ток көзінің қысқыштарындағы кернеудің ток күшіне тәуелділігін өлшеп, графиктен ток көзінің ЭҚК-ін және ішкі кедергісін анықтау.',
    equipment: ['Ток көздері (белгісіз ЭҚК және ішкі кедергі)', 'Реостат ($1$–$20$ Ом)', 'Амперметр ($0$–$2$ А)', 'Вольтметр ($0$–$6$ В)', 'Кілт, жалғағыш сымдар'],
    theory: [
      'Толық тізбек үшін Ом заңы: $$I = ℰ/{R + r}$$ мұндағы $ℰ$ — ток көзінің ЭҚК-і, $r$ — оның ішкі кедергісі, $R$ — сыртқы тізбектің кедергісі.',
      'Ток жүргенде ток көзінің ішінде кернеудің бір бөлігі жоғалады, сондықтан қысқыштардағы кернеу $$U = ℰ - I r$$ $U(I)$ графигі — төмен қарай көлбеген түзу.',
      'Түзу $I = 0$ нүктесінде $U$ осін $ℰ$ мәнінде қияды, ал оның көлбеуі ішкі кедергіге тең: $$r = {ΔU}/{ΔI}$$ Түзуді $U = 0$ дейін созса, қысқа тұйықталу тогы шығады: $I_"қт" = ℰ/r$.',
    ],
    steps: [
      'Ток көзін таңдаңыз. Кілт ажыраулы тұрғанда вольтметр көрсетуін жазыңыз: бұл ЭҚК-ке жуық мән.',
      'Кілтті тұйықтаңыз. Реостаттың кедергісін өзгертіп, әр жолы вольтметр мен амперметр көрсетулерін енгізіңіз де, кестеге жазыңыз ($5$–$6$ нүкте).',
      'Графиктегі нүктелер арқылы түзу жүргізіледі. Одан табылған $ℰ$ мен $r$ мәндерін жазыңыз.',
      'Басқа ток көздері үшін қайталаңыз.',
    ],
    questions: [
      'Неге тізбек тұйықталғанда вольтметр көрсетуі азаяды?',
      'Әр ток көзінің ЭҚК-і мен ішкі кедергісі қандай болып шықты?',
      'Қай ток көзінің $U(I)$ графигі ең тік? Мұның мағынасы қандай?',
      'Ток көзін қысқа тұйықтау неге қауіпті? Табылған мәндер бойынша қысқа тұйықталу тогын есептеңіз.',
    ],
  },
  en: {
    aim: 'To measure how the voltage at the terminals of a source depends on the current and to find its EMF and internal resistance from the graph.',
    equipment: ['Sources (unknown EMF and internal resistance)', 'A rheostat ($1$–$20$ Ω)', 'An ammeter ($0$–$2$ A)', 'A voltmeter ($0$–$6$ V)', 'A switch and connecting wires'],
    theory: [
      'Ohm’s law for the complete circuit: $$I = ℰ/{R + r}$$ where $ℰ$ is the EMF of the source, $r$ its internal resistance and $R$ the resistance of the external circuit.',
      'While current flows, part of the voltage is lost inside the source, so the voltage at the terminals is $$U = ℰ - I r$$ The $U(I)$ graph is a straight line sloping down.',
      'The line cuts the $U$ axis at $I = 0$ at the value $ℰ$, and its slope equals the internal resistance: $$r = {ΔU}/{ΔI}$$ Extending the line to $U = 0$ gives the short-circuit current $I_"sc" = ℰ/r$.',
    ],
    steps: [
      'Choose a source. With the switch open, note the voltmeter reading: it is close to the EMF.',
      'Close the switch. Change the resistance of the rheostat; each time enter the voltmeter and ammeter readings and record them ($5$–$6$ points).',
      'A straight line is fitted through the points on the graph. Write down the $ℰ$ and $r$ found from it.',
      'Repeat for the other sources.',
    ],
    questions: [
      'Why does the voltmeter reading fall when the circuit is closed?',
      'What EMF and internal resistance did you find for each source?',
      'Which source has the steepest $U(I)$ graph? What does that mean?',
      'Why is it dangerous to short-circuit a source? Work out the short-circuit current from your values.',
    ],
  },
};

const W = 900, H = 450;
const SA: B.Scale = { max: 2, minor: 0.05, major: 0.5 }, SV: B.Scale = { max: 6, minor: 0.1, major: 1 };
const COLORS = ['#2f6fdf', '#d64535', '#2f8a4a'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ішкі кедергісі бар ток көзі, реостат, амперметр және вольтметр', src: 'Ток көзі', R: 'Реостат кедергісі R', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', U: 'Вольтметр көрсетуі U', I: 'Амперметр көрсетуі I', zoom: 'Ұлғайтқыш', V: 'В', A: 'А', ohm: 'Ом', need: 'Екі көрсетуді енгізіңіз.', ok: 'Дұрыс!', bad: (u: string, i: string) => `Қате. U = ${u} В, I = ${i} А.`, fit: (n: string, e: string, r: string, sc: string) => `${n}: ℰ = ${e} В, r = ${r} Ом, Iқт = ${sc} А`, col: { n: '№', s: 'Ток көзі', R: 'R, Ом', I: 'I, А', U: 'U, В', ch: 'Тексеру' }, chart: 'Қысқыштардағы кернеудің ток күшіне тәуелділігі', rh: 'Реостат' },
      { scene: 'A source with internal resistance, a rheostat, an ammeter and a voltmeter', src: 'Source', R: 'Rheostat resistance R', on: 'Close the switch', off: 'Open the switch', U: 'Voltmeter reading U', I: 'Ammeter reading I', zoom: 'Magnifier', V: 'V', A: 'A', ohm: 'Ω', need: 'Enter both readings.', ok: 'Correct!', bad: (u: string, i: string) => `Wrong. U = ${u} V, I = ${i} A.`, fit: (n: string, e: string, r: string, sc: string) => `${n}: ℰ = ${e} V, r = ${r} Ω, Isc = ${sc} A`, col: { n: 'No.', s: 'Source', R: 'R, Ω', I: 'I, A', U: 'U, V', ch: 'Check' }, chart: 'Terminal voltage against current', rh: 'Rheostat' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 0, R = 8, closed = false, shownI = 0, shownU = 0, phase = 0;
    const src = () => SOURCES[si];
    const I = () => (closed ? current(src().E, src().r, R) : 0), U = () => terminal(src().E, src().r, I());
    const name = (i: number) => `${S.src} ${i + 1}`;
    const clear = () => { uE.clear(); iE.clear(); };
    const sS = c.select<string>({ label: S.src, options: SOURCES.map((_, i) => ({ value: String(i), text: name(i) })), value: '0', onChange: (v) => { si = Number(v); clear(); } });
    const rS = c.slider({ label: S.R, unit: S.ohm, min: 1, max: 20, step: 0.5, value: R, digits: 1, onInput: (v) => { R = v; clear(); } });
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; clear(); });
    const uE = c.entry({ label: S.U, unit: S.V }), iE = c.entry({ label: S.I, unit: S.A });
    const fitN = c.note('');
    type Row = { si: number; R: number; I: number; U: number; ok: boolean };
    const series = new Map<number, kit.Series>(), lines = new Map<number, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), i = iE.read();
      if (u === null || i === null) { c.msg.say(S.need); return; }
      const ok = B.readOk(u, U(), SV.minor) && B.readOk(i, I(), SA.minor);
      table.add({ si, R: closed ? R : Infinity, I: i, U: u, ok });
      if (!series.has(si)) series.set(si, chart.add({ name: name(si), color: COLORS[si], points: [], dots: true }));
      const s = series.get(si)!; s.points.push([i, u]);
      const f = emfFit(s.points);
      if (f && f.r > 0) {
        if (!lines.has(si)) lines.set(si, chart.add({ name: '', color: COLORS[si], points: [], dash: [5, 4] }));
        const isc = shortCircuit(f.E, f.r);
        lines.get(si)!.points = [[0, f.E], [Math.min(isc, 2), f.E - f.r * Math.min(isc, 2)]];
        fitN.set(S.fit(name(si), c.n(f.E, 2), c.n(f.r, 2), c.n(isc, 1)));
      }
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(U(), SV.minor), 1), c.n(kit.toDivision(I(), SA.minor), 2)));
      c.result({ source: si + 1, R: closed ? R : 0, I: i, U: u });
    }, 'pri');
    c.panel(c.group('', sS.el, rS.el, c.acts(keyB)), c.group('', uE.el, iE.el, c.acts(recB), fitN.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => String(r.si + 1) },
      { head: S.col.R, cell: (r) => (Number.isFinite(r.R) ? c.n(r.R, 1) : '∞') },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.U, cell: (r) => c.n(r.U, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('I, А', 'I, A'), yLabel: c.t('U, В', 'U, V'), x: [0, 2], y: [0, 5], legend: true });

    c.view3d(() => ({ src: src(), si, R, closed, I: I(), U: U() }));
    c.loop((dt) => {
      shownI += (I() - shownI) * Math.min(1, dt * 6); shownU += (U() - shownU) * Math.min(1, dt * 6);
      phase += I() * 120 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 424, 422, '#fff', D.rule, 8);
      if (closed) B.flow(ctx, [[60, 90], [60, 60], [360, 60], [360, 280], [60, 280], [60, 250]], phase);
      // the source: EMF and internal resistance in a dashed box
      ctx.setLineDash([6, 4]); ctx.strokeStyle = D.mute; ctx.lineWidth = 1.2; ctx.strokeRect(28, 84, 64, 172); ctx.setLineDash([]);
      B.cell(ctx, 60, 250, 60, 180, { plusFirst: false, label: 'ℰ', side: 1 });
      B.resistor(ctx, 60, 180, 60, 90, 'r', '#fff', -1);
      kit.txt(ctx, name(si), 60, 300, { size: 11, color: D.mute });
      B.wire(ctx, [[60, 90], [60, 60], [130, 60]]); B.key(ctx, 130, 60, 200, 60, closed, 'K');
      B.wire(ctx, [[200, 60], [210, 60]]); B.meterSym(ctx, 210, 60, 270, 60, 'A'); B.wire(ctx, [[270, 60], [360, 60]]);
      B.rheostat(ctx, 360, 60, 360, 280, (R - 1) / 19, `R = ${c.n(R, 1)} ${S.ohm}`);
      B.wire(ctx, [[360, 280], [60, 280], [60, 250]]);
      B.wire(ctx, [[110, 60], [110, 110], [150, 110], [150, 140]]); B.meterSym(ctx, 150, 140, 150, 210, 'V'); B.wire(ctx, [[150, 210], [150, 280]]);
      B.node(ctx, 110, 60); B.node(ctx, 150, 280);
      B.rheostatPic(ctx, 130, 380, 220, (R - 1) / 19, S.rh);
      Q.meterPairZ(ctx, c.lang, shownI, SA, shownU, SV, { zoom: S.zoom });
      Q.miniPlot(ctx, { x: 520, y: 318, w: 340, h: 92, xr: [0, 2], yr: [0, 5], xStep: 0.5, yStep: 1, dx: 1, xLabel: c.t('I, А', 'I, A'), yLabel: c.t('U, В', 'U, V'), lang: c.lang, title: `${name(si)}: U(I)`, sets: [{ pts: series.get(si)?.points ?? [], color: COLORS[si], line: lines.get(si)?.points }] });
    });
    c.msg.say(c.t('Ток көзін таңдап, алдымен кілт ажыраулы кездегі кернеуді қараңыз.', 'Choose a source and first look at the voltage with the switch open.'));
  },
});
