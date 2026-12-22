/** 8.5-6 Resistance of equal wires of different materials: measure R = U/I and find the resistivity. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import { meterPairZ } from '../_lib/QA-J';
import { MATERIALS, L, D as DIAM, area, resistance, current, resistivity } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ұзындығы мен көлденең қимасы бірдей, әр түрлі материалдан жасалған өткізгіштердің кедергісін салыстыру және меншікті кедергіні анықтау.',
    equipment: ['Реттелетін ток көзі ($0,5$–$4,5$ В)', 'Тақтадағы бес сым: мыс, алюминий, темір, константан, нихром ($l = 1$ м, $d = 0,2$ мм)', 'Көп шекті амперметр ($0,3$ А және $3$ А)', 'Көп шекті вольтметр ($3$ В және $15$ В)', 'Кілт, жалғағыш сымдар'],
    theory: [
      'Өткізгіштің кедергісі оның ұзындығына, көлденең қимасының ауданына және материалына тәуелді: $$R = ρ l/S$$ мұндағы $ρ$ — меншікті кедергі.',
      'Дөңгелек сымның көлденең қимасы: $$S = {π d^2}/4$$ Кедергіні амперметр мен вольтметрдің көрсетулерінен табады: $R = U/I$, сосын $$ρ = {R S}/l$$',
    ],
    steps: [
      'Сымды таңдап, кілтті тұйықтаңыз. Ток көзінің кернеуін және аспаптардың өлшеу шегін таңдаңыз: тілше шкаладан шықпауы, бірақ мүмкіндігінше көп ауытқуы керек.',
      'Амперметр мен вольтметрдің көрсетулерін енгізіңіз. Кестеде $R = U/I$ және $ρ = {RS}/l$ есептеледі.',
      'Бес сымның бәрін өлшеп, алынған $ρ$ мәндерін кестедегі анықтамалық мәндермен салыстырыңыз.',
    ],
    questions: [
      'Қай материалдың кедергісі ең аз, қайсысының ең үлкен?',
      'Неге электр сымдарын мыстан немесе алюминийден, ал қыздырғыш спиральдарды нихромнан жасайды?',
      'Өлшеу шегін дұрыс таңдау өлшеу дәлдігіне қалай әсер етеді?',
    ],
  },
  en: {
    aim: 'To compare the resistance of wires of the same length and cross-section made of different materials, and to find their resistivity.',
    equipment: ['An adjustable power supply ($0.5$–$4.5$ V)', 'Five wires on a board: copper, aluminium, iron, constantan, nichrome ($l = 1$ m, $d = 0.2$ mm)', 'A two-range ammeter ($0.3$ A and $3$ A)', 'A two-range voltmeter ($3$ V and $15$ V)', 'A switch and connecting wires'],
    theory: [
      'The resistance of a conductor depends on its length, its cross-sectional area and its material: $$R = ρ l/S$$ where $ρ$ is the resistivity.',
      'The cross-section of a round wire is $$S = {π d^2}/4$$ The resistance comes from the meter readings, $R = U/I$, and then $$ρ = {R S}/l$$',
    ],
    steps: [
      'Choose a wire and close the switch. Choose the supply voltage and the range of each meter: the needle must stay on the scale but swing as far as possible.',
      'Enter the ammeter and voltmeter readings. The table works out $R = U/I$ and $ρ = {RS}/l$.',
      'Measure all five wires and compare your $ρ$ with the reference values in the table.',
    ],
    questions: [
      'Which material has the smallest resistance, and which the largest?',
      'Why are power cables made of copper or aluminium, but heating coils of nichrome?',
      'How does choosing the right meter range affect the accuracy of a measurement?',
    ],
  },
};

const W = 900, H = 460;
const AR: Record<string, B.Scale> = { '0.3': { max: 0.3, minor: 0.01, major: 0.1 }, '3': { max: 3, minor: 0.1, major: 1 } };
const VR: Record<string, B.Scale> = { '3': { max: 3, minor: 0.1, major: 1 }, '15': { max: 15, minor: 0.5, major: 5 } };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тақтадағы бес сым, тізбек сұлбасы, амперметр және вольтметр', wire: 'Сым', E: 'Ток көзінің кернеуі', aR: 'Амперметр шегі', vR: 'Вольтметр шегі', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', I: 'Амперметр көрсетуі I', U: 'Вольтметр көрсетуі U', zoom: 'Ұлғайтқыш', over: 'Тілше шкаладан шығып кетті! Өлшеу шегін үлкейтіңіз немесе кернеуді азайтыңыз.', need: 'Кілтті тұйықтап, екі көрсетуді де енгізіңіз.', ok: 'Дұрыс!', bad: (u: string, i: string) => `Қате. U = ${u} В, I = ${i} А.`, col: { n: '№', m: 'Материал', I: 'I, А', U: 'U, В', R: 'R = U/I, Ом', rho: 'ρ = RS/l, Ом·мм²/м', ref: 'ρ (кестеден)', ch: 'Тексеру' }, chart: 'Сым кедергісінің меншікті кедергіге тәуелділігі', board: 'Әр сым: l = 1 м, d = 0,2 мм;  ρ — Ом·мм²/м' },
      { scene: 'Five wires on a board, the circuit diagram, an ammeter and a voltmeter', wire: 'Wire', E: 'Supply voltage', aR: 'Ammeter range', vR: 'Voltmeter range', on: 'Close the switch', off: 'Open the switch', I: 'Ammeter reading I', U: 'Voltmeter reading U', zoom: 'Magnifier', over: 'The needle is off the scale! Choose a larger range or lower the voltage.', need: 'Close the switch and enter both readings.', ok: 'Correct!', bad: (u: string, i: string) => `Wrong. U = ${u} V, I = ${i} A.`, col: { n: 'No.', m: 'Material', I: 'I, A', U: 'U, V', R: 'R = U/I, Ω', rho: 'ρ = RS/l, Ω·mm²/m', ref: 'ρ (reference)', ch: 'Check' }, chart: 'Resistance of the wire against resistivity', board: 'Each wire: l = 1 m, d = 0.2 mm;  ρ in Ω·mm²/m' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, E = 1.5, aR = '3', vR = '3', closed = false, phase = 0, shownI = 0, shownU = 0;
    const R = () => resistance(MATERIALS[mi].rho);
    const I = () => (closed ? current(R(), E) : 0), U = () => I() * R();
    const sA = () => AR[aR], sV = () => VR[vR];
    const over = () => I() > sA().max || U() > sV().max;
    const changed = () => { iE.clear(); uE.clear(); if (over()) c.msg.say(S.over); };
    const mS = c.select<string>({ label: S.wire, options: MATERIALS.map((m, i) => ({ value: String(i), text: m[c.lang] })), value: '0', onChange: (v) => { mi = Number(v); changed(); } });
    const eS = c.slider({ label: S.E, unit: c.t('В', 'V'), min: 0.5, max: 4.5, step: 0.1, value: E, onInput: (v) => { E = v; changed(); } });
    const aS = c.select<string>({ label: S.aR, options: ['0.3', '3'].map((k) => ({ value: k, text: `${c.n(Number(k), k === '3' ? 0 : 1)} ${c.t('А', 'A')}` })), value: '3', onChange: (v) => { aR = v; changed(); } });
    const vS = c.select<string>({ label: S.vR, options: ['3', '15'].map((k) => ({ value: k, text: `${k} ${c.t('В', 'V')}` })), value: '3', onChange: (v) => { vR = v; changed(); } });
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; changed(); });
    const uE = c.entry({ label: S.U, unit: c.t('В', 'V') }), iE = c.entry({ label: S.I, unit: c.t('А', 'A') });
    type Row = { m: number; I: number; U: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), i = iE.read();
      if (u === null || i === null || !closed || i <= 0) { c.msg.say(S.need); return; }
      if (over()) { c.msg.say(S.over); return; }
      const ok = B.readOk(u, U(), sV().minor) && B.readOk(i, I(), sA().minor);
      table.add({ m: mi, I: i, U: u, ok });
      dots.points.push([MATERIALS[mi].rho, u / i]); dots.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(U(), sV().minor), 2), c.n(kit.toDivision(I(), sA().minor), 2)));
      c.result({ material: MATERIALS[mi].id, I: i, U: u, R: u / i, rho: resistivity(u / i) });
    }, 'pri');
    c.panel(c.group('', mS.el, eS.el, aS.el, vS.el, c.acts(keyB)), c.group('', uE.el, iE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => MATERIALS[r.m][c.lang] },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.U, cell: (r) => c.n(r.U, 2) },
      { head: S.col.R, cell: (r) => c.n(r.U / r.I, 2) },
      { head: S.col.rho, cell: (r) => c.n(resistivity(r.U / r.I), 3) },
      { head: S.col.ref, cell: (r) => c.n(MATERIALS[r.m].rho, 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('ρ, Ом·мм²/м', 'ρ, Ω·mm²/m'), yLabel: c.t('R, Ом', 'R, Ω'), x: [0, 1.2], y: [0, 40] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    chart.add({ name: '', color: '#2f6fdf', points: [[0, 0], [1.2, (1.2 * L) / area(DIAM)]], dash: [5, 4] });
    chart.draw();

    const loop: B.Pt[] = [[70, 180], [70, 80], [320, 80], [320, 300], [70, 300], [70, 230]];
    c.view3d(() => ({ mat: MATERIALS[mi], E, aR, vR, sA: sA(), sV: sV(), closed, I: shownI, U: shownU, over: over() }));
    c.loop((dt) => {
      shownI += (I() - shownI) * Math.min(1, dt * 6); shownU += (U() - shownU) * Math.min(1, dt * 6);
      phase += Math.min(I(), 3) * 40 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 424, 300, '#fff', D.rule, 8);
      if (closed) B.flow(ctx, loop, phase);
      B.cell(ctx, 70, 300, 70, 80, { n: 1, plusFirst: false, label: `${c.n(E, 1)} ${c.t('В', 'V')}`, side: -1 });
      B.wire(ctx, [[70, 80], [100, 80]]); B.key(ctx, 100, 80, 160, 80, closed, 'K');
      B.meterSym(ctx, 190, 80, 260, 80, 'A'); B.wire(ctx, [[160, 80], [190, 80]]); B.wire(ctx, [[260, 80], [320, 80], [320, 130]]);
      B.resistor(ctx, 320, 130, 320, 250, MATERIALS[mi][c.lang], MATERIALS[mi].color);
      B.wire(ctx, [[320, 250], [320, 300], [70, 300]]);
      B.wire(ctx, [[320, 130], [400, 130], [400, 160]]); B.wire(ctx, [[400, 220], [400, 250], [320, 250]]);
      B.meterSym(ctx, 400, 160, 400, 220, 'V');
      B.node(ctx, 320, 130); B.node(ctx, 320, 250);
      meterPairZ(ctx, c.lang, shownI, sA(), shownU, sV(), { zoom: S.zoom });
      // the board with five wires
      kit.box(ctx, 14, 326, W - 28, 122, '#e8d3a8', D.woodDark, 6);
      MATERIALS.forEach((m, i) => {
        const y = 346 + i * 20, on = i === mi;
        kit.line(ctx, 160, y, 800, y, m.color, on ? 3.5 : 2.5);
        if (on && closed) B.flow(ctx, [[160, y], [800, y]], phase, 'rgba(214,69,53,0.85)', 30);
        kit.circle(ctx, 160, y, 5, on ? D.red : '#c9ccd3', D.ink, 1.2); kit.circle(ctx, 800, y, 5, on ? D.ink : '#c9ccd3', D.ink, 1.2);
        kit.txt(ctx, m[c.lang], 146, y, { size: 12, align: 'right', weight: on ? 700 : 400 });
        kit.txt(ctx, `ρ = ${c.n(m.rho, 3)}`, 814, y, { size: 11, align: 'left', color: D.mute });
      });
      kit.txt(ctx, S.board, 480, 440, { size: 11, color: D.mute });
      if (over()) kit.txt(ctx, '!', 667, 300, { size: 22, weight: 700, color: D.red });
    });
    c.msg.say(c.t('Сымды таңдап, кілтті тұйықтаңыз. Аспаптың өлшеу шегін дұрыс таңдаңыз.', 'Choose a wire and close the switch. Choose the right range for each meter.'));
  },
});
