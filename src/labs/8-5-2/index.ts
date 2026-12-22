/** 8.5-2 How the current through a resistor depends on the voltage across it. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/QA-J';
import { RESISTORS, RHEO_MAX, current, voltage, resistanceFromGraph } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Өткізгіштегі ток күшінің оның ұштарындағы кернеуге тәуелділігін зерттеу.',
    equipment: ['Ток көзі ($6$ В)', 'Реостат ($0$–$50$ Ом)', 'Резисторлар ($10$, $20$, $30$ Ом)', 'Амперметр ($0$–$0,6$ А)', 'Вольтметр ($0$–$6$ В)', 'Кілт, жалғағыш сымдар'],
    theory: [
      'Амперметр тізбекке тізбектей, вольтметр зерттелетін өткізгішке параллель қосылады. Реостат тізбектегі ток күшін өзгертеді.',
      'Металл өткізгіштегі ток күші оның ұштарындағы кернеуге тура пропорционал: $$I = U/R$$ Мұндағы $R$ — өткізгіштің кедергісі. Кедергіні өлшеулерден табады: $$R = U/I$$',
    ],
    steps: [
      'Резисторды таңдап, кілтті тұйықтаңыз.',
      'Реостаттың кедергісін өзгертіп, тізбектегі ток күші мен резистордағы кернеуді өзгертіңіз.',
      'Амперметр мен вольтметрдің көрсетулерін ұлғайтқыш арқылы оқып, $I$ және $U$ мәндерін енгізіңіз.',
      'Әр резистор үшін кемінде 4 өлшеу жасаңыз. $I(U)$ графигі сызылады, ал оның еңісінен кедергі $R = U/I$ табылады.',
    ],
    questions: [
      '$I(U)$ графигі қандай сызық болды? Ол координат басынан өте ме?',
      'Қай резистордың графигі ең тік? Неге?',
      'Әр өлшеудегі $U/I$ қатынасы туралы не айтуға болады?',
    ],
  },
  en: {
    aim: 'To find out how the current in a conductor depends on the voltage across it.',
    equipment: ['A power source ($6$ V)', 'A rheostat ($0$–$50$ Ω)', 'Resistors ($10$, $20$, $30$ Ω)', 'An ammeter ($0$–$0.6$ A)', 'A voltmeter ($0$–$6$ V)', 'A switch and connecting wires'],
    theory: [
      'The ammeter is connected in series and the voltmeter in parallel with the conductor under test. The rheostat changes the current in the circuit.',
      'The current in a metal conductor is directly proportional to the voltage across it: $$I = U/R$$ where $R$ is the resistance of the conductor. The resistance is found from the readings: $$R = U/I$$',
    ],
    steps: [
      'Choose a resistor and close the switch.',
      'Change the resistance of the rheostat to change the current in the circuit and the voltage across the resistor.',
      'Read the ammeter and the voltmeter in the magnifiers and enter $I$ and $U$.',
      'Make at least 4 measurements for each resistor. The $I(U)$ graph is drawn and the resistance $R = U/I$ is found from its slope.',
    ],
    questions: [
      'What kind of line is the $I(U)$ graph? Does it pass through the origin?',
      'Which resistor has the steepest graph? Why?',
      'What can you say about the ratio $U/I$ in each measurement?',
    ],
  },
};

const W = 900, H = 440;
const SA: B.Scale = { max: 0.6, minor: 0.02, major: 0.1 }, SV: B.Scale = { max: 6, minor: 0.2, major: 1 };
const COLORS = ['#2f6fdf', '#2b8a3e', '#d9822b'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тізбек сұлбасы, амперметр, вольтметр және реостат', R: 'Резистор', rh: 'Реостат кедергісі', key: 'Кілт', on: 'Тұйықтау', off: 'Ажырату', U: 'Вольтметр көрсетуі U', I: 'Амперметр көрсетуі I', need: 'Кілтті тұйықтап, екі көрсетуді де енгізіңіз.', ok: 'Дұрыс!', bad: (u: string, i: string) => `Қате. U = ${u} В, I = ${i} А.`, zoom: 'Ұлғайтқыш', ohm: 'Ом', col: { n: '№', R: 'R, Ом', U: 'U, В', I: 'I, А', r: 'U/I, Ом', ch: 'Тексеру' }, chart: 'Ток күшінің кернеуге тәуелділігі', rheo: 'Реостат', fromG: 'Графиктің еңісінен кедергі' },
      { scene: 'Circuit diagram, an ammeter, a voltmeter and a rheostat', R: 'Resistor', rh: 'Rheostat resistance', key: 'Switch', on: 'Close', off: 'Open', U: 'Voltmeter reading U', I: 'Ammeter reading I', need: 'Close the switch and enter both readings.', ok: 'Correct!', bad: (u: string, i: string) => `Wrong. U = ${u} V, I = ${i} A.`, zoom: 'Magnifier', ohm: 'Ω', col: { n: 'No.', R: 'R, Ω', U: 'U, V', I: 'I, A', r: 'U/I, Ω', ch: 'Check' }, chart: 'Current against voltage', rheo: 'Rheostat', fromG: 'Resistance from the slope' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ri = 0, k = 0.5, closed = false, phase = 0, shownI = 0, shownU = 0;
    const R = () => RESISTORS[ri], Rrh = () => RHEO_MAX * k;
    const I = () => (closed ? current(R(), Rrh()) : 0), U = () => (closed ? voltage(R(), Rrh()) : 0);
    const clear = () => { uE.clear(); iE.clear(); };
    const rSel = c.select<string>({ label: S.R, options: RESISTORS.map((r, i) => ({ value: String(i), text: `${r} ${S.ohm}` })), value: '0', onChange: (v) => { ri = Number(v); clear(); } });
    const kS = c.slider({ label: S.rh, unit: S.ohm, min: 0, max: RHEO_MAX, step: 2, value: 26, onInput: (v) => { k = v / RHEO_MAX; clear(); } });
    k = 26 / RHEO_MAX;
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; clear(); });
    const uE = c.entry({ label: S.U, unit: c.t('В', 'V') }), iE = c.entry({ label: S.I, unit: c.t('А', 'A') });
    type Row = { R: number; U: number; I: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), i = iE.read();
      if (u === null || i === null || !closed) { c.msg.say(S.need); return; }
      const ok = B.readOk(u, U(), SV.minor) && B.readOk(i, I(), SA.minor);
      table.add({ R: R(), U: u, I: i, ok });
      const s = series[ri]; s.points.push([u, i]); s.points.sort((p, q) => p[0] - q[0]);
      chart.draw();
      const rg = resistanceFromGraph(s.points);
      if (s.points.length >= 2 && rg) {
        slopes[ri] = rg;
        // the straight line through the origin that fits the student's points best
        if (!lines[ri]) lines[ri] = chart.add({ name: '', color: COLORS[ri], points: [], dash: [5, 4] });
        lines[ri]!.points = [[0, 0], [6, 6 / rg]];
        chart.draw();
      }
      const parts = slopes.map((v, j) => (v ? `${RESISTORS[j]} ${S.ohm} → ${c.n(v, 1)} ${S.ohm}` : '')).filter(Boolean);
      res.set(parts.length ? `${S.fromG}: ${parts.join(';  ')}` : '');
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(U(), SV.minor), 1), c.n(kit.toDivision(I(), SA.minor), 2)));
      c.result({ R: R(), U: u, I: i });
    }, 'pri');
    const res = c.note('');
    const slopes: number[] = [];
    c.panel(c.group('', rSel.el, kS.el, c.acts(keyB)), c.group('', uE.el, iE.el, c.acts(recB), res.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.R, cell: (r) => String(r.R) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.r, cell: (r) => (r.I > 0 ? c.n(r.U / r.I, 1) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, А', 'I, A'), x: [0, 6], y: [0, 0.7], legend: true });
    const series = RESISTORS.map((r, i) => chart.add({ name: `${r} ${S.ohm}`, color: COLORS[i], points: [], dots: true }));
    const lines: (kit.Series | undefined)[] = [];
    chart.draw();

    const loop: B.Pt[] = [[70, 180], [70, 80], [320, 80], [320, 330], [70, 330], [70, 230]];
    c.view3d(() => ({ ri, R: R(), k, closed, I: shownI, U: shownU }));
    c.loop((dt) => {
      shownI += (I() - shownI) * Math.min(1, dt * 6); shownU += (U() - shownU) * Math.min(1, dt * 6);
      phase += I() * 90 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 424, 412, '#fff', D.rule, 8);
      if (closed) B.flow(ctx, loop, phase);
      B.wire(ctx, [[70, 80], [90, 80]]); B.wire(ctx, [[150, 80], [180, 80]]); B.wire(ctx, [[300, 80], [320, 80], [320, 140]]);
      B.cell(ctx, 70, 330, 70, 80, { n: 4, label: '6 ' + c.t('В', 'V'), plusFirst: false });
      B.key(ctx, 90, 80, 150, 80, closed, 'K');
      B.rheostat(ctx, 180, 80, 300, 80, k, S.rheo);
      B.resistor(ctx, 320, 140, 320, 270, `R = ${R()} ${S.ohm}`);
      B.wire(ctx, [[320, 270], [320, 330]]);
      B.meterSym(ctx, 320, 330, 70, 330, 'A', true, true);
      B.wire(ctx, [[320, 140], [410, 140], [410, 175]]); B.wire(ctx, [[410, 235], [410, 270], [320, 270]]);
      B.meterSym(ctx, 410, 175, 410, 235, 'V', true, true);
      B.node(ctx, 320, 140); B.node(ctx, 320, 270);
      J.meterPairZ(ctx, c.lang, shownI, SA, shownU, SV, { zoom: S.zoom });
      B.rheostatPic(ctx, 500, 352, 320, k, `${S.rheo}: ${c.n(k * RHEO_MAX, 0)} ${S.ohm} (0…${RHEO_MAX} ${S.ohm})`);
    });
    c.msg.say(c.t('Резисторды таңдап, кілтті тұйықтаңыз да, аспаптардың көрсетулерін оқыңыз.', 'Choose a resistor, close the switch and read the meters.'));
  },
});
