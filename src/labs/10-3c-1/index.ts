/** 10.3C-1 Ohm's law for part of a circuit: a potentiometer sets the voltage on an unknown resistor; R comes from the slope of I(U). */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/J-circuit';
import * as Q from '../_lib/QA-J';
import { E, RX, divider, current, fromSlope } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тізбек бөлігі үшін Ом заңын тексеру: белгісіз резистордағы ток күшінің кернеуге тәуелділігін өлшеп, вольт-амперлік сипаттаманың көлбеуі бойынша кедергіні анықтау.',
    equipment: ['Ток көзі ($ℰ = 6$ В)', 'Потенциометр ретінде жалғанған реостат ($20$ Ом)', 'Белгісіз резисторлар $R_1$, $R_2$, $R_3$', 'Амперметр ($0$–$0,6$ А), вольтметр ($0$–$6$ В)', 'Кілт, жалғағыш сымдар'],
    theory: [
      'Тізбек бөлігі үшін Ом заңы: $$I = U/R$$ Кедергі тұрақты болса, ток күші кернеуге тура пропорционал, ал $I(U)$ графигі — координат басынан өтетін түзу.',
      'Түзудің көлбеуі $I/U = 1/R$, сондықтан кедергіні графиктен табуға болады: $$R = {ΔU}/{ΔI}$$ Бірнеше нүкте бойынша табылған кедергі бір өлшеуден дәлірек.',
      'Кернеуді реттеу үшін реостатты потенциометр (кернеу бөлгіш) ретінде жалғайды: жүгірткіні жылжытып, резисторға $0$-ден $ℰ$-ге дейін кез келген кернеу беруге болады.',
    ],
    steps: [
      'Белгісіз резисторды таңдап, кілтті тұйықтаңыз.',
      'Потенциометр жүгірткісін жылжытып, кернеуді біртіндеп арттырыңыз. Әр жолы вольтметр мен амперметр көрсетулерін енгізіп, кестеге жазыңыз ($5$–$6$ нүкте).',
      'Графиктегі нүктелер арқылы түзу жүргізіледі. Оның көлбеуінен табылған кедергіні кестедегі $U/I$ мәндерімен салыстырыңыз.',
      'Басқа резисторлармен қайталаңыз.',
    ],
    questions: [
      'Тәжірибе Ом заңын растады ма? Мұны график қалай көрсетеді?',
      'Үш резистордың кедергісі қандай болып шықты? Қайсысының графигі ең тік?',
      'Неге кедергіні бір өлшеуден емес, графиктің көлбеуінен табу дәлірек?',
      'Жүгірткі жылжығанда резистордағы кернеу неге оның орнына тура пропорционал өзгермейді?',
    ],
  },
  en: {
    aim: 'To test Ohm’s law for part of a circuit: measure how the current in an unknown resistor depends on the voltage and find its resistance from the slope of the current–voltage graph.',
    equipment: ['A power supply ($ℰ = 6$ V)', 'A rheostat ($20$ Ω) connected as a potentiometer', 'Unknown resistors $R_1$, $R_2$, $R_3$', 'An ammeter ($0$–$0.6$ A) and a voltmeter ($0$–$6$ V)', 'A switch and connecting wires'],
    theory: [
      'Ohm’s law for part of a circuit: $$I = U/R$$ For a fixed resistance the current is directly proportional to the voltage, and the $I(U)$ graph is a straight line through the origin.',
      'The slope of the line is $I/U = 1/R$, so the resistance can be found from the graph: $$R = {ΔU}/{ΔI}$$ A resistance found from several points is more accurate than one from a single reading.',
      'To vary the voltage the rheostat is connected as a potentiometer (voltage divider): moving its slider gives the resistor any voltage from $0$ to $ℰ$.',
    ],
    steps: [
      'Choose an unknown resistor and close the switch.',
      'Move the potentiometer slider to raise the voltage step by step. Each time enter the voltmeter and ammeter readings and record them ($5$–$6$ points).',
      'A straight line is fitted through the points on the graph. Compare the resistance from its slope with the $U/I$ values in the table.',
      'Repeat with the other resistors.',
    ],
    questions: [
      'Did the experiment confirm Ohm’s law? How does the graph show it?',
      'What resistances did you find for the three resistors? Which graph is steepest?',
      'Why is it more accurate to find the resistance from the slope of the graph than from one reading?',
      'Why does the voltage on the resistor not change in direct proportion to the slider position?',
    ],
  },
};

const W = 900, H = 450;
const SA: B.Scale = { max: 0.6, minor: 0.02, major: 0.1 }, SV: B.Scale = { max: 6, minor: 0.2, major: 1 };
const COLORS = ['#2f6fdf', '#d64535', '#2f8a4a'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ток көзі, потенциометр, белгісіз резистор, амперметр және вольтметр', R: 'Белгісіз резистор', k: 'Жүгірткінің орны', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', U: 'Вольтметр көрсетуі U', I: 'Амперметр көрсетуі I', zoom: 'Ұлғайтқыш', V: 'В', A: 'А', ohm: 'Ом', need: 'Кілтті тұйықтап, екі көрсетуді енгізіңіз.', ok: 'Дұрыс!', bad: (u: string, i: string) => `Қате. U = ${u} В, I = ${i} А.`, fit: (r: string, n: string) => `${r} резисторы: графиктің көлбеуі бойынша R = ${n} Ом`, col: { n: '№', R: 'Резистор', U: 'U, В', I: 'I, А', r: 'U/I, Ом', ch: 'Тексеру' }, chart: 'Ток күшінің кернеуге тәуелділігі', pot: 'Потенциометр' },
      { scene: 'A supply, a potentiometer, an unknown resistor, an ammeter and a voltmeter', R: 'Unknown resistor', k: 'Slider position', on: 'Close the switch', off: 'Open the switch', U: 'Voltmeter reading U', I: 'Ammeter reading I', zoom: 'Magnifier', V: 'V', A: 'A', ohm: 'Ω', need: 'Close the switch and enter both readings.', ok: 'Correct!', bad: (u: string, i: string) => `Wrong. U = ${u} V, I = ${i} A.`, fit: (r: string, n: string) => `Resistor ${r}: from the slope of the graph R = ${n} Ω`, col: { n: 'No.', R: 'Resistor', U: 'U, V', I: 'I, A', r: 'U/I, Ω', ch: 'Check' }, chart: 'Current against voltage', pot: 'Potentiometer' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ri = 0, k = 0.3, closed = false, shownI = 0, shownU = 0, phase = 0;
    const U = () => (closed ? divider(k, RX[ri]) : 0), I = () => current(U(), RX[ri]);
    const name = (i: number) => `R${['₁', '₂', '₃'][i]}`;
    const clear = () => { uE.clear(); iE.clear(); };
    const rS = c.select<string>({ label: S.R, options: RX.map((_, i) => ({ value: String(i), text: name(i) })), value: '0', onChange: (v) => { ri = Number(v); clear(); } });
    const kS = c.slider({ label: S.k, unit: '%', min: 0, max: 100, step: 5, value: 30, onInput: (v) => { k = v / 100; clear(); } });
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; clear(); });
    const uE = c.entry({ label: S.U, unit: S.V }), iE = c.entry({ label: S.I, unit: S.A });
    const fitN = c.note('');
    type Row = { ri: number; U: number; I: number; ok: boolean };
    const series = new Map<number, kit.Series>();
    const fits = new Map<number, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), i = iE.read();
      if (u === null || i === null || !closed) { c.msg.say(S.need); return; }
      const ok = B.readOk(u, U(), SV.minor) && B.readOk(i, I(), SA.minor);
      table.add({ ri, U: u, I: i, ok });
      if (!series.has(ri)) series.set(ri, chart.add({ name: name(ri), color: COLORS[ri], points: [], dots: true }));
      const s = series.get(ri)!; s.points.push([u, i]);
      const f = J.fitLine(s.points);
      if (f && f.b > 0) {
        if (!fits.has(ri)) fits.set(ri, chart.add({ name: '', color: COLORS[ri], points: [], dash: [5, 4] }));
        fits.get(ri)!.points = [[0, f.a], [6, f.a + 6 * f.b]];
        fitN.set(S.fit(name(ri), c.n(fromSlope(f.b), 1)));
      }
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(U(), SV.minor), 1), c.n(kit.toDivision(I(), SA.minor), 2)));
      c.result({ resistor: name(ri), U: u, I: i, UoverI: i > 0 ? u / i : 0 });
    }, 'pri');
    c.panel(c.group('', rS.el, kS.el, c.acts(keyB)), c.group('', uE.el, iE.el, c.acts(recB), fitN.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.R, cell: (r) => name(r.ri) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.r, cell: (r) => (r.I > 0 ? c.n(r.U / r.I, 1) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, А', 'I, A'), x: [0, 6], y: [0, 0.6], legend: true });

    c.view3d(() => ({ R: RX[ri], ri, k, closed, U: U(), I: I() }));
    c.loop((dt) => {
      shownI += (I() - shownI) * Math.min(1, dt * 6); shownU += (U() - shownU) * Math.min(1, dt * 6);
      phase += I() * 150 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 424, 422, '#fff', D.rule, 8);
      const wy = 187 - 44 * k;
      if (closed) B.flow(ctx, [[170, wy], [200, wy], [200, 100], [330, 100], [330, 270], [130, 270]], phase);
      B.cell(ctx, 50, 270, 50, 60, { plusFirst: false });
      kit.txt(ctx, `${E} ${S.V}`, 62, 196, { size: 13, align: 'left' });
      B.key(ctx, 50, 60, 130, 60, closed, 'K');
      B.resistor(ctx, 130, 60, 130, 270);
      kit.arrow(ctx, 172, wy, 142, wy, D.ink, 1.8, 8);
      B.wire(ctx, [[170, wy], [200, wy], [200, 100], [222, 100]]); B.meterSym(ctx, 222, 100, 282, 100, 'A'); B.wire(ctx, [[282, 100], [330, 100]]);
      B.resistor(ctx, 330, 100, 330, 270, `${name(ri)} = ?`, '#fff', 1);
      B.wire(ctx, [[330, 130], [390, 130], [390, 155]]); B.meterSym(ctx, 390, 155, 390, 215, 'V'); B.wire(ctx, [[390, 215], [390, 240], [330, 240]]);
      B.node(ctx, 330, 130); B.node(ctx, 330, 240);
      B.wire(ctx, [[330, 270], [50, 270]]); B.node(ctx, 130, 270);
      B.rheostatPic(ctx, 80, 350, 280, k, S.pot);
      Q.meterPairZ(ctx, c.lang, shownI, SA, shownU, SV, { zoom: S.zoom });
      const pts = series.get(ri)?.points ?? [], fl = fits.get(ri)?.points;
      Q.miniPlot(ctx, { x: 520, y: 318, w: 340, h: 92, xr: [0, 6], yr: [0, 0.6], xStep: 1, yStep: 0.2, dy: 1, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, А', 'I, A'), lang: c.lang, title: `${name(ri)}: I(U)`, sets: [{ pts, color: COLORS[ri], line: fl }] });
    });
    c.msg.say(c.t('Резисторды таңдап, кілтті тұйықтаңыз және жүгірткіні жылжытыңыз.', 'Choose a resistor, close the switch and move the slider.'));
  },
});
