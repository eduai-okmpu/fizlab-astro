/** 8.5-8 A slide rheostat controls the current in a circuit: read the ammeter and voltmeter at several slider positions. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import { meterPairZ, miniPlot } from '../_lib/QA-J';
import { RHEO_MAX, R_LOAD, rheoR, current, loadVoltage } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Реостаттың көмегімен тізбектегі ток күшін реттеуді үйрену және ток күшінің реостат кедергісіне тәуелділігін зерттеу.',
    equipment: ['Ток көзі ($4,5$ В)', 'Жүгірткілі реостат ($30$ Ом)', 'Резистор ($10$ Ом)', 'Амперметр ($0$–$0,6$ А)', 'Вольтметр ($0$–$6$ В)', 'Кілт, жалғағыш сымдар'],
    theory: [
      'Реостат — кедергісі реттелетін резистор. Керамика түтікке оралған сымның бойымен жүгірткі сырғиды; ток сымның тек бір бөлігі арқылы өтеді. Сымның ұзындығы артқанда кедергі артады: $$R = {ρ l}/S$$',
      'Тізбектей жалғанған тізбектегі ток күші: $$I = "ℰ"/{R + R_"р" + r}$$ мұндағы $R_"р"$ — реостаттың тізбекке қосылған бөлігінің кедергісі, $r$ — ток көзінің ішкі кедергісі.',
      'Реостат кедергісі артқанда ток күші азаяды, резистордағы кернеу $U = IR$ де азаяды.',
    ],
    steps: [
      'Реостаттың жүгірткісін (тінтуірмен немесе жүгірткімен) оң жақ шетке, ең үлкен кедергіге қойып, кілтті тұйықтаңыз.',
      'Амперметр мен вольтметрдің көрсетулерін оқып енгізіңіз және кестеге жазыңыз.',
      'Жүгірткіні солға қарай бірнеше қадаммен жылжытып, өлшеулерді қайталаңыз.',
      'Графиктен ток күшінің реостат кедергісіне тәуелділігін қараңыз. Кестедегі $R = U/I$ бағанын тексеріңіз.',
    ],
    questions: [
      'Жүгірткіні солға жылжытқанда ток күші қалай өзгерді? Неге?',
      'Осы тізбекте реостат ток күшін қандай шектерде реттей алады?',
      'Резистордың кедергісі $U/I$ реостаттың күйіне тәуелді ме?',
      'Реостатты тізбекке қосқанда оның жүгірткісін неге алдымен ең үлкен кедергіге қояды?',
    ],
  },
  en: {
    aim: 'To learn to control the current in a circuit with a rheostat and to study how the current depends on the resistance of the rheostat.',
    equipment: ['A power supply ($4.5$ V)', 'A slide rheostat ($30$ Ω)', 'A resistor ($10$ Ω)', 'An ammeter ($0$–$0.6$ A)', 'A voltmeter ($0$–$6$ V)', 'A switch and connecting wires'],
    theory: [
      'A rheostat is a variable resistor. A slider moves along a wire wound on a ceramic tube, and the current flows through only part of the wire. A longer wire has a larger resistance: $$R = {ρ l}/S$$',
      'The current in this series circuit is $$I = "ℰ"/{R + R_"rh" + r}$$ where $R_"rh"$ is the resistance of the part of the rheostat in the circuit and $r$ is the internal resistance of the supply.',
      'When the rheostat resistance grows, the current falls, and so does the voltage across the resistor, $U = IR$.',
    ],
    steps: [
      'Move the rheostat slider (drag it or use the slider control) to the right end, the largest resistance, and close the switch.',
      'Read the ammeter and the voltmeter, enter the readings and record them.',
      'Move the slider to the left in several steps and repeat the measurements.',
      'Use the graph to see how the current depends on the rheostat resistance. Check the $R = U/I$ column of the table.',
    ],
    questions: [
      'How did the current change as you moved the slider to the left? Why?',
      'Between what limits can the rheostat change the current in this circuit?',
      'Does the resistance of the resistor $U/I$ depend on the rheostat setting?',
      'Why is the rheostat set to its largest resistance before the circuit is switched on?',
    ],
  },
};

const W = 900, H = 440, PX = 90, PY = 330, PW = 280;
const SA: B.Scale = { max: 0.6, minor: 0.02, major: 0.1 }, SV: B.Scale = { max: 6, minor: 0.2, major: 1 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ток көзі, кілт, реостат, резистор, амперметр және вольтметрі бар тізбек және реостаттың суреті', k: 'Жүгірткінің орны', pct: '%', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', U: 'Вольтметр көрсетуі U', I: 'Амперметр көрсетуі I', zoom: 'Ұлғайтқыш', ohm: 'Ом', need: 'Кілтті тұйықтап, екі көрсетуді енгізіңіз.', ok: 'Дұрыс!', bad: (u: string, i: string) => `Қате. U = ${u} В, I = ${i} А.`, col: { n: '№', Rr: 'Rр, Ом', U: 'U, В', I: 'I, А', R: 'R = U/I, Ом', ch: 'Тексеру' }, chart: 'Ток күшінің реостат кедергісіне тәуелділігі', rheo: 'Реостат', pic: (r: string) => `Реостаттың тізбектегі бөлігі: ${r} Ом`, drag: 'Жүгірткіні сүйреңіз', src: '4,5 В', yours: 'Сіздің өлшеулеріңіз' },
      { scene: 'A circuit with a supply, a switch, a rheostat, a resistor, an ammeter and a voltmeter, and a picture of the rheostat', k: 'Slider position', pct: '%', on: 'Close the switch', off: 'Open the switch', U: 'Voltmeter reading U', I: 'Ammeter reading I', zoom: 'Magnifier', ohm: 'Ω', need: 'Close the switch and enter both readings.', ok: 'Correct!', bad: (u: string, i: string) => `Wrong. U = ${u} V, I = ${i} A.`, col: { n: 'No.', Rr: 'Rrh, Ω', U: 'U, V', I: 'I, A', R: 'R = U/I, Ω', ch: 'Check' }, chart: 'Current against rheostat resistance', rheo: 'Rheostat', pic: (r: string) => `Part of the rheostat in the circuit: ${r} Ω`, drag: 'Drag the slider', src: '4.5 V', yours: 'Your measurements' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let k = 1, closed = false, shownI = 0, shownU = 0, phase = 0, drag = false;
    const Rr = () => rheoR(k), I = () => (closed ? current(Rr()) : 0), U = () => (closed ? loadVoltage(Rr()) : 0);
    const clear = () => { uE.clear(); iE.clear(); };
    const kS = c.slider({ label: S.k, unit: S.pct, min: 0, max: 100, step: 5, value: 100, onInput: (v) => { k = v / 100; clear(); } });
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; clear(); });
    const uE = c.entry({ label: S.U, unit: c.t('В', 'V') }), iE = c.entry({ label: S.I, unit: c.t('А', 'A') });
    type Row = { Rr: number; U: number; I: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), i = iE.read();
      if (u === null || i === null || !closed) { c.msg.say(S.need); return; }
      const ok = B.readOk(u, U(), SV.minor) && B.readOk(i, I(), SA.minor);
      table.add({ Rr: Rr(), U: u, I: i, ok });
      dots.points.push([Rr(), i]); dots.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(U(), SV.minor), 1), c.n(kit.toDivision(I(), SA.minor), 2)));
      c.result({ Rrh: Rr(), U: u, I: i });
    }, 'pri');
    c.panel(c.group('', kS.el, c.acts(keyB)), c.group('', uE.el, iE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.Rr, cell: (r) => c.n(r.Rr, 1) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.R, cell: (r) => (r.I > 0 ? c.n(r.U / r.I, 1) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('Rр, Ом', 'Rrh, Ω'), yLabel: c.t('I, А', 'I, A'), x: [0, RHEO_MAX], y: [0, 0.5] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    chart.add({ name: '', color: '#2f6fdf', points: Array.from({ length: 31 }, (_, i) => [i, current(i)] as [number, number]), dash: [5, 4] });
    chart.draw();

    // drag the slider of the rheostat picture
    const sx = () => PX + 6 + (PW - 12) * k;
    st.canvas.style.cursor = 'grab';
    st.canvas.addEventListener('pointerdown', (e) => { const [x, y] = st.point(e); if (Math.abs(x - sx()) < 24 && y > PY - 40 && y < PY + 30) drag = true; });
    const move = (e: PointerEvent) => { if (drag) { const [x] = st.point(e); kS.set(((x - PX - 6) / (PW - 12)) * 100); } };
    const up = () => { drag = false; };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    c.onDestroy(() => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); });

    const loop: B.Pt[] = [[60, 250], [60, 70], [360, 70], [360, 250], [60, 250]];
    c.view3d(() => ({ k, Rr: Rr(), closed, I: shownI, U: shownU }));
    c.loop((dt) => {
      shownI += (I() - shownI) * Math.min(1, dt * 6); shownU += (U() - shownU) * Math.min(1, dt * 6);
      phase += I() * 300 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 424, 412, '#fff', D.rule, 8);
      if (closed) B.flow(ctx, loop, phase);
      B.cell(ctx, 60, 250, 60, 70, { n: 3, plusFirst: false, label: S.src, side: -1 });
      B.key(ctx, 60, 70, 140, 70, closed, 'K');
      B.wire(ctx, [[140, 70], [160, 70]]); B.wire(ctx, [[300, 70], [360, 70]]);
      B.rheostat(ctx, 160, 70, 300, 70, k, S.rheo);
      B.resistor(ctx, 360, 70, 360, 230, `R = ${R_LOAD} ${S.ohm}`, '#fff', 1);
      B.wire(ctx, [[360, 100], [410, 100], [410, 120]]); B.wire(ctx, [[410, 180], [410, 200], [360, 200]]);
      B.meterSym(ctx, 410, 120, 410, 180, 'V');
      B.node(ctx, 360, 100); B.node(ctx, 360, 200);
      B.wire(ctx, [[360, 230], [360, 250], [240, 250]]); B.wire(ctx, [[180, 250], [60, 250]]);
      B.meterSym(ctx, 240, 250, 180, 250, 'A');
      // picture of the rheostat
      B.rheostatPic(ctx, PX, PY, PW, k, S.pic(c.n(Rr(), 1)));
      kit.txt(ctx, S.drag, PX + PW / 2, PY - 46, { size: 11, color: D.mute });
      meterPairZ(ctx, c.lang, shownI, SA, shownU, SV, { zoom: S.zoom });
      miniPlot(ctx, { x: 504, y: 318, w: 366, h: 82, xr: [0, 30], yr: [0, 0.5], xStep: 5, yStep: 0.1, dy: 1, xLabel: c.t('Rр, Ом', 'Rrh, Ω'), yLabel: c.t('I, А', 'I, A'), lang: c.lang, title: S.yours, sets: [{ pts: dots.points as [number, number][], color: '#2f6fdf' }] });
    });
    c.msg.say(c.t('Кілтті тұйықтап, реостаттың жүгірткісін жылжытыңыз.', 'Close the switch and move the rheostat slider.'));
  },
});
