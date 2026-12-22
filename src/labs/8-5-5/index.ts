/** 8.5-5 Measure the power of a lamp (P = UI) and the work of the current over a timed interval (A = UIt). */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/QA-J';
import { RHEO_MAX, LAMP, lampCurrent, lampVoltage, power, work } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Шамдағы электр тогының қуаты мен жұмысын амперметр, вольтметр және секундомер арқылы анықтау.',
    equipment: ['Ток көзі ($4,5$ В)', 'Шам ($3,5$ В; $0,28$ А)', 'Реостат ($20$ Ом)', 'Амперметр ($0$–$0,6$ А)', 'Вольтметр ($0$–$6$ В)', 'Секундомер, кілт, сымдар'],
    theory: [
      'Ток қуаты кернеу мен ток күшінің көбейтіндісіне тең: $$P = UI$$ Қуаттың өлшем бірлігі — ватт: $1$ Вт $= 1$ В $·$ $1$ А.',
      'Ток $t$ уақыт ішінде атқаратын жұмыс: $$A = UIt = Pt$$ Жұмыстың өлшем бірлігі — джоуль: $1$ Дж $= 1$ Вт $·$ $1$ с.',
    ],
    steps: [
      'Кілтті тұйықтаңыз. Реостат арқылы шамның жарықтығын реттеңіз.',
      'Амперметр мен вольтметрдің көрсетулерін оқып, $U$ және $I$ мәндерін енгізіңіз.',
      'Секундомерді іске қосып, біраз уақыттан соң тоқтатыңыз. Уақыт $t$ кестеге жазылады.',
      'Кестеде $P = UI$ және $A = UIt$ есептеледі. Реостаттың басқа күйлерінде қайталаңыз.',
    ],
    questions: [
      'Шамның кернеуі артқанда оның қуаты және жарықтығы қалай өзгерді?',
      'Шамның қуаты оның паспорттағы мәнімен ($3,5$ В · $0,28$ А) сәйкес келе ме?',
      'Кестеңіз бойынша шам қылының кедергісін $R = U/I$ есептеңіз. Кернеу артқанда ол қалай өзгерді? Неге?',
      'Электр энергиясы үшін төлемде неге киловатт-сағат қолданылады?',
    ],
  },
  en: {
    aim: 'To find the power and the work of the electric current in a lamp with an ammeter, a voltmeter and a stopwatch.',
    equipment: ['A power source ($4.5$ V)', 'A lamp ($3.5$ V, $0.28$ A)', 'A rheostat ($20$ Ω)', 'An ammeter ($0$–$0.6$ A)', 'A voltmeter ($0$–$6$ V)', 'A stopwatch, a switch and wires'],
    theory: [
      'The power of the current is the product of the voltage and the current: $$P = UI$$ Power is measured in watts: $1$ W $= 1$ V $·$ $1$ A.',
      'The work done by the current in time $t$ is $$A = UIt = Pt$$ Work is measured in joules: $1$ J $= 1$ W $·$ $1$ s.',
    ],
    steps: [
      'Close the switch. Set the brightness of the lamp with the rheostat.',
      'Read the ammeter and the voltmeter and enter $U$ and $I$.',
      'Start the stopwatch and stop it after a while. The time $t$ goes into the table.',
      'The table works out $P = UI$ and $A = UIt$. Repeat for other rheostat settings.',
    ],
    questions: [
      'How did the power and the brightness of the lamp change as its voltage grew?',
      'Does the power of the lamp agree with its rating ($3.5$ V · $0.28$ A)?',
      'From your table work out the resistance of the filament $R = U/I$. How did it change as the voltage grew? Why?',
      'Why are electricity bills worked out in kilowatt-hours?',
    ],
  },
};

const W = 900, H = 440;
const SA: B.Scale = { max: 0.6, minor: 0.02, major: 0.1 }, SV: B.Scale = { max: 6, minor: 0.2, major: 1 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Шам, реостат, амперметр, вольтметр және секундомері бар тізбек сұлбасы', rh: 'Реостат кедергісі', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', go: 'Секундомерді қосу', halt: 'Секундомерді тоқтату', I: 'Амперметр көрсетуі I', U: 'Вольтметр көрсетуі U', zoom: 'Ұлғайтқыш', ohm: 'Ом', need: 'Кілтті тұйықтап, уақытты өлшеп, секундомерді тоқтатыңыз және екі көрсетуді енгізіңіз.', ok: 'Дұрыс!', bad: (u: string, i: string) => `Қате. U = ${u} В, I = ${i} А.`, col: { n: '№', U: 'U, В', I: 'I, А', R: 'R = U/I, Ом', t: 't, с', P: 'P = UI, Вт', A: 'A = UIt, Дж', ch: 'Тексеру' }, chart: 'Шам қуатының кернеуге тәуелділігі', lamp: 'Шам', rheo: 'Реостат', sw: 'Секундомер' },
      { scene: 'Diagram of a circuit with a lamp, a rheostat, an ammeter, a voltmeter and a stopwatch', rh: 'Rheostat resistance', on: 'Close the switch', off: 'Open the switch', go: 'Start the stopwatch', halt: 'Stop the stopwatch', I: 'Ammeter reading I', U: 'Voltmeter reading U', zoom: 'Magnifier', ohm: 'Ω', need: 'Close the switch, time an interval, stop the stopwatch and enter both readings.', ok: 'Correct!', bad: (u: string, i: string) => `Wrong. U = ${u} V, I = ${i} A.`, col: { n: 'No.', U: 'U, V', I: 'I, A', R: 'R = U/I, Ω', t: 't, s', P: 'P = UI, W', A: 'A = UIt, J', ch: 'Check' }, chart: 'Power of the lamp against voltage', lamp: 'Lamp', rheo: 'Rheostat', sw: 'Stopwatch' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let Rrh = 10, closed = false, running = false, t = 0, phase = 0, shownI = 0, shownU = 0;
    const U = () => (closed ? lampVoltage(Rrh) : 0), I = () => lampCurrent(U());
    const clear = () => { iE.clear(); uE.clear(); };
    const rS = c.slider({ label: S.rh, unit: S.ohm, min: 0, max: RHEO_MAX, step: 1, value: Rrh, onInput: (v) => { Rrh = v; clear(); } });
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; if (!closed) running = false; clear(); });
    const swB = c.button(S.go, () => { if (!running) { t = 0; running = true; } else running = false; swB.textContent = running ? S.halt : S.go; });
    const uE = c.entry({ label: S.U, unit: c.t('В', 'V') }), iE = c.entry({ label: S.I, unit: c.t('А', 'A') });
    type Row = { U: number; I: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), i = iE.read();
      if (u === null || i === null || !closed || running || t <= 0) { c.msg.say(S.need); return; }
      const ok = B.readOk(u, U(), SV.minor) && B.readOk(i, I(), SA.minor);
      table.add({ U: u, I: i, t, ok });
      dots.points.push([u, power(u, i)]); dots.points.sort((p, q) => p[0] - q[0]); join.points = dots.points; chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(U(), SV.minor), 1), c.n(kit.toDivision(I(), SA.minor), 2)));
      c.result({ U: u, I: i, t, P: power(u, i), A: work(u, i, t) });
    }, 'pri');
    c.panel(c.group('', rS.el, c.acts(keyB), c.acts(swB)), c.group('', uE.el, iE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
      { head: S.col.R, cell: (r) => (r.I > 0 ? c.n(r.U / r.I, 1) : '—') },
      { head: S.col.P, cell: (r) => c.n(power(r.U, r.I), 2) },
      { head: S.col.A, cell: (r) => c.n(work(r.U, r.I, r.t), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('P, Вт', 'P, W'), x: [0, 5], y: [0, 1.4] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    const join = chart.add({ name: '', color: '#2f6fdf', points: [], dash: [4, 4] });
    chart.draw();

    const loop: B.Pt[] = [[70, 180], [70, 80], [320, 80], [320, 330], [70, 330], [70, 230]];
    c.view3d(() => ({ Rrh, closed, running, t, I: shownI, U: shownU }));
    c.loop((dt) => {
      if (running) t += dt;
      shownI += (I() - shownI) * Math.min(1, dt * 6); shownU += (U() - shownU) * Math.min(1, dt * 6);
      phase += I() * 220 * dt;
      const glow = power(U(), I()) / (LAMP.U * LAMP.I);
      st.begin();
      kit.box(ctx, 14, 14, 424, 412, '#fff', D.rule, 8);
      if (closed) B.flow(ctx, loop, phase);
      B.cell(ctx, 70, 330, 70, 80, { n: 3, plusFirst: false, label: c.t('4,5 В', '4.5 V'), side: -1 });
      B.wire(ctx, [[70, 80], [90, 80]]); B.wire(ctx, [[150, 80], [180, 80]]); B.wire(ctx, [[300, 80], [320, 80], [320, 140]]);
      B.key(ctx, 90, 80, 150, 80, closed, 'K');
      B.rheostat(ctx, 180, 80, 300, 80, Rrh / RHEO_MAX, `${S.rheo}, ${Rrh} ${S.ohm}`);
      B.lamp(ctx, 320, 140, 320, 270, glow, S.lamp);
      B.wire(ctx, [[320, 270], [320, 330]]);
      B.meterSym(ctx, 320, 330, 70, 330, 'A');
      B.wire(ctx, [[320, 140], [410, 140], [410, 175]]); B.wire(ctx, [[410, 235], [410, 270], [320, 270]]);
      B.meterSym(ctx, 410, 175, 410, 235, 'V');
      B.node(ctx, 320, 140); B.node(ctx, 320, 270);
      J.meterPairZ(ctx, c.lang, shownI, SA, shownU, SV, { zoom: S.zoom });
      B.bulb(ctx, 580, 404, glow);
      kit.txt(ctx, `${S.lamp}: ${c.n(LAMP.U, 1)} ${c.t('В', 'V')}; ${c.n(LAMP.I, 2)} ${c.t('А', 'A')}`, 580, 422, { size: 11, color: D.mute });
      B.stopwatch(ctx, 770, 360, t, c.lang, running);
      kit.txt(ctx, S.sw, 770, 418, { size: 11, color: D.mute });
    });
    c.msg.say(c.t('Кілтті тұйықтап, шамның жарықтығын реостатпен реттеңіз.', 'Close the switch and set the brightness of the lamp with the rheostat.'));
  },
});
