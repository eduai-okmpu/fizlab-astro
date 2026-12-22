/** 8.5-9 Ohm's law for a section of a circuit: adjustable supply, resistance box, ammeter with two ranges and a voltmeter. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import { meterPairZ, miniPlot } from '../_lib/QA-J';
import { BOX, U_MAX, current, resistance } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тізбек бөлігіндегі ток күшінің кернеуге және кедергіге тәуелділігін тәжірибе жүзінде анықтап, Ом заңын тексеру.',
    equipment: ['Реттелетін ток көзі ($0$–$6$ В)', 'Кедергілер магазині ($2$–$20$ Ом)', 'Екі шегі бар амперметр ($0$–$0,6$ А және $0$–$3$ А)', 'Вольтметр ($0$–$6$ В)', 'Кілт, жалғағыш сымдар'],
    theory: [
      'Тізбек бөлігі үшін Ом заңы: өткізгіштегі ток күші оның ұштарындағы кернеуге тура пропорционал, кедергісіне кері пропорционал: $$I = U/R$$',
      'Кедергі тұрақты болса, $I(U)$ графигі — координат басынан өтетін түзу. Кедергі неғұрлым үлкен болса, түзу соғұрлым жатық.',
      'Кедергінің өлшем бірлігі — ом: $1$ Ом $= {1 "В"}/{1 "А"}$.',
      'Амперметрдің өлшеу шегін ток күшіне сай таңдайды: шамалы токты $0,6$ А шегінде дәлірек өлшеуге болады, ал ток $0,6$ А-ден асса, $3$ А шегіне ауыстырады.',
    ],
    steps: [
      'Кедергілер магазинінен $R$ кедергіні таңдап, кілтті тұйықтаңыз.',
      'Ток көзінің кернеуін біртіндеп арттырыңыз. Әр жолы вольтметр мен амперметрдің көрсетулерін енгізіп, кестеге жазыңыз. Амперметрдің шегін дұрыс таңдаңыз.',
      'Басқа кедергімен қайталаңыз. Графикте әр кедергіге өз түзуі сызылады.',
      'Кернеуді тұрақты ұстап, кедергіні өзгертіңіз: ток күші қалай өзгереді? Кестедегі $U/I$ бағанын $R$-мен салыстырыңыз.',
    ],
    questions: [
      'Кедергі тұрақты болғанда ток күші кернеуге қалай тәуелді? Мұны график қалай көрсетеді?',
      'Кернеу тұрақты болғанда ток күші кедергіге қалай тәуелді?',
      'Қай кедергінің $I(U)$ графигі ең тік? Неге?',
      'Кернеу $6$ В, кедергі $4$ Ом болса, амперметрдің қай шегін таңдау керек?',
    ],
  },
  en: {
    aim: 'To find by experiment how the current in a section of a circuit depends on the voltage and on the resistance, and so to test Ohm’s law.',
    equipment: ['An adjustable power supply ($0$–$6$ V)', 'A resistance box ($2$–$20$ Ω)', 'An ammeter with two ranges ($0$–$0.6$ A and $0$–$3$ A)', 'A voltmeter ($0$–$6$ V)', 'A switch and connecting wires'],
    theory: [
      'Ohm’s law for a section of a circuit: the current in a conductor is directly proportional to the voltage across it and inversely proportional to its resistance: $$I = U/R$$',
      'For a fixed resistance the $I(U)$ graph is a straight line through the origin. The larger the resistance, the less steep the line.',
      'Resistance is measured in ohms: $1$ Ω $= {1 "V"}/{1 "A"}$.',
      'Choose the ammeter range to suit the current: a small current is read more precisely on the $0.6$ A range; if the current is more than $0.6$ A, switch to the $3$ A range.',
    ],
    steps: [
      'Choose a resistance $R$ on the resistance box and close the switch.',
      'Raise the supply voltage step by step. Each time enter the voltmeter and ammeter readings and record them. Choose the right ammeter range.',
      'Repeat with another resistance. The graph gets a separate line for each resistance.',
      'Keep the voltage fixed and change the resistance: how does the current change? Compare the $U/I$ column with $R$.',
    ],
    questions: [
      'How does the current depend on the voltage when the resistance is fixed? How does the graph show this?',
      'How does the current depend on the resistance when the voltage is fixed?',
      'For which resistance is the $I(U)$ graph steepest? Why?',
      'With $6$ V across $4$ Ω, which ammeter range should you choose?',
    ],
  },
};

const W = 900, H = 440;
const RANGES: Record<string, B.Scale> = { '0.6': { max: 0.6, minor: 0.02, major: 0.1 }, '3': { max: 3, minor: 0.1, major: 0.5 } };
const SV: B.Scale = { max: 6, minor: 0.2, major: 1 };
const COLORS = ['#2f6fdf', '#d64535', '#2f8a4a', '#d9822b', '#7a4fc2', '#1b9aaa', '#8a5a2b'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Реттелетін ток көзі, кедергілер магазині, амперметр және вольтметрі бар тізбек', R: 'Кедергі R', Us: 'Ток көзінің кернеуі', rng: 'Амперметр шегі', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', U: 'Вольтметр көрсетуі U', I: 'Амперметр көрсетуі I', zoom: 'Ұлғайтқыш', ohm: 'Ом', V: 'В', A: 'А', over: 'Ток амперметр шегінен асып кетті! 3 А шегіне ауыстырыңыз.', need: 'Кілтті тұйықтап, екі көрсетуді енгізіңіз.', ok: 'Дұрыс!', bad: (u: string, i: string) => `Қате. U = ${u} В, I = ${i} А.`, col: { n: '№', R: 'R, Ом', U: 'U, В', I: 'I, А', r: 'U/I, Ом', ch: 'Тексеру' }, chart: 'Ток күшінің кернеуге тәуелділігі', supply: 'Ток көзі', box: 'Кедергілер магазині', yours: 'Сіздің өлшеулеріңіз' },
      { scene: 'A circuit with an adjustable supply, a resistance box, an ammeter and a voltmeter', R: 'Resistance R', Us: 'Supply voltage', rng: 'Ammeter range', on: 'Close the switch', off: 'Open the switch', U: 'Voltmeter reading U', I: 'Ammeter reading I', zoom: 'Magnifier', ohm: 'Ω', V: 'V', A: 'A', over: 'The current is beyond the ammeter range! Switch to the 3 A range.', need: 'Close the switch and enter both readings.', ok: 'Correct!', bad: (u: string, i: string) => `Wrong. U = ${u} V, I = ${i} A.`, col: { n: 'No.', R: 'R, Ω', U: 'U, V', I: 'I, A', r: 'U/I, Ω', ch: 'Check' }, chart: 'Current against voltage', supply: 'Power supply', box: 'Resistance box', yours: 'Your measurements' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let R = 5, Us = 2, rng = '0.6', closed = false, shownI = 0, shownU = 0, phase = 0;
    const U = () => (closed ? Us : 0), I = () => current(U(), R);
    const clear = () => { uE.clear(); iE.clear(); };
    const warn = () => { if (I() > RANGES[rng].max) c.msg.say(S.over); };
    const rS = c.select<string>({ label: S.R, options: BOX.map((r) => ({ value: String(r), text: `${r} ${S.ohm}` })), value: '5', onChange: (v) => { R = Number(v); clear(); warn(); } });
    const uS = c.slider({ label: S.Us, unit: S.V, min: 0, max: U_MAX, step: 0.4, value: Us, digits: 1, onInput: (v) => { Us = v; clear(); warn(); } });
    const aS = c.select<string>({ label: S.rng, options: [{ value: '0.6', text: c.t('0–0,6 А', '0–0.6 A') }, { value: '3', text: '0–3 ' + S.A }], value: rng, onChange: (v) => { rng = v; clear(); warn(); } });
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; clear(); warn(); });
    const uE = c.entry({ label: S.U, unit: S.V }), iE = c.entry({ label: S.I, unit: S.A });
    type Row = { R: number; U: number; I: number; ok: boolean };
    const series = new Map<number, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), i = iE.read();
      if (u === null || i === null || !closed) { c.msg.say(S.need); return; }
      if (I() > RANGES[rng].max) { c.msg.say(S.over); return; }
      const sA = RANGES[rng], ok = B.readOk(u, U(), SV.minor) && B.readOk(i, I(), sA.minor);
      table.add({ R, U: u, I: i, ok });
      if (!series.has(R)) series.set(R, chart.add({ name: `${R} ${S.ohm}`, color: COLORS[BOX.indexOf(R)], points: [[0, 0]] }));
      const s = series.get(R)!; s.points.push([u, i]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(U(), SV.minor), 1), c.n(kit.toDivision(I(), sA.minor), 2)));
      c.result({ R, U: u, I: i, UoverI: i > 0 ? resistance(u, i) : 0 });
    }, 'pri');
    c.panel(c.group('', rS.el, uS.el, aS.el, c.acts(keyB)), c.group('', uE.el, iE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.R, cell: (r) => String(r.R) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.r, cell: (r) => (r.I > 0 ? c.n(resistance(r.U, r.I), 1) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, А', 'I, A'), x: [0, 6], y: [0, 1], autoY: true, legend: true });

    const loop: B.Pt[] = [[60, 250], [60, 70], [360, 70], [360, 250], [60, 250]];
    c.view3d(() => ({ R, Us, rng: RANGES[rng].max, closed, I: shownI, U: shownU }));
    c.loop((dt) => {
      const sA = RANGES[rng];
      shownI += (I() - shownI) * Math.min(1, dt * 6); shownU += (U() - shownU) * Math.min(1, dt * 6);
      phase += I() * 120 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 424, 412, '#fff', D.rule, 8);
      if (closed) B.flow(ctx, loop, phase);
      B.cell(ctx, 60, 250, 60, 70, { plusFirst: false, label: '0–6 ' + S.V, side: -1 });
      B.key(ctx, 60, 70, 140, 70, closed, 'K');
      B.wire(ctx, [[140, 70], [360, 70]]);
      B.resistor(ctx, 360, 70, 360, 230, `R = ${R} ${S.ohm}`, '#fff', 1);
      B.wire(ctx, [[360, 100], [410, 100], [410, 120]]); B.wire(ctx, [[410, 180], [410, 200], [360, 200]]);
      B.meterSym(ctx, 410, 120, 410, 180, 'V');
      B.node(ctx, 360, 100); B.node(ctx, 360, 200);
      B.wire(ctx, [[360, 230], [360, 250], [240, 250]]); B.wire(ctx, [[180, 250], [60, 250]]);
      B.meterSym(ctx, 240, 250, 180, 250, 'A');
      // supply with a knob, resistance box with its plug
      kit.box(ctx, 40, 300, 150, 100, '#eceef2', D.line, 6);
      kit.txt(ctx, S.supply, 115, 316, { size: 11, color: D.mute });
      kit.circle(ctx, 115, 360, 24, '#2f3440', D.ink, 1.5);
      const a = -2.4 + (4.8 * Us) / U_MAX;
      kit.line(ctx, 115, 360, 115 + Math.sin(a) * 20, 360 - Math.cos(a) * 20, '#fff', 3);
      kit.circle(ctx, 60, 386, 5, D.red, D.ink, 1); kit.circle(ctx, 170, 386, 5, '#2f3440', D.ink, 1);
      kit.box(ctx, 210, 300, 210, 100, '#d8b98c', D.woodDark, 6);
      kit.txt(ctx, S.box, 315, 316, { size: 11, color: '#5a4228' });
      BOX.forEach((r, i) => {
        const x = 230 + i * 28.5, on = r === R;
        kit.circle(ctx, x, 352, 8, on ? '#2f3440' : '#c9ccd3', D.ink, 1.2);
        kit.txt(ctx, String(r), x, 376, { size: 11, weight: on ? 700 : 400, color: on ? D.ink : '#5a4228' });
      });
      meterPairZ(ctx, c.lang, Math.min(shownI, sA.max * 1.04), sA, shownU, SV, { zoom: S.zoom });
      const yTop = Math.max(0.6, ...[...series.values()].flatMap((q) => q.points.map((p) => p[1])));
      const yr = yTop > 1.5 ? 3 : yTop > 0.6 ? 1.5 : 0.6;
      miniPlot(ctx, { x: 504, y: 318, w: 366, h: 82, xr: [0, 6], yr: [0, yr], xStep: 1, yStep: yr / 3, dy: yr === 0.6 ? 1 : 1, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, А', 'I, A'), lang: c.lang, title: S.yours, sets: [...series.entries()].map(([r, q]) => ({ pts: q.points.slice(1) as [number, number][], color: COLORS[BOX.indexOf(r)] })) });
      if (I() > sA.max) kit.txt(ctx, '!', 552, 120, { size: 28, weight: 700, color: D.red });
    });
    c.msg.say(c.t('Кедергіні таңдап, кілтті тұйықтаңыз және кернеуді біртіндеп арттырыңыз.', 'Choose a resistance, close the switch and raise the voltage step by step.'));
  },
});
