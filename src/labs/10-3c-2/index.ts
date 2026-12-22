/** 10.3C-2 Mixed connection of conductors: R1 in series with R2∥R3; one ammeter and one voltmeter are moved around the circuit. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as Q from '../_lib/QA-J';
import { E, RES, solve } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Өткізгіштерді аралас жалғағанда тізбектің әр бөлігіндегі ток күші мен кернеуді өлшеп, тізбектей және параллель жалғау заңдылықтарын тексеру, тізбектің жалпы кедергісін анықтау.',
    equipment: ['Ток көзі ($ℰ = 12$ В)', 'Резисторлар ($10$–$60$ Ом)', 'Амперметр ($0$–$1$ А)', 'Вольтметр ($0$–$12$ В)', 'Кілт, жалғағыш сымдар'],
    theory: [
      'Тізбектей жалғағанда ток күші бірдей, кернеулер қосылады: $U = U_1 + U_2$, $R = R_1 + R_2$.',
      'Параллель жалғағанда кернеу бірдей, токтар қосылады: $I = I_2 + I_3$, ал кедергі $$R_{23} = {R_2 R_3}/{R_2 + R_3}$$',
      'Аралас жалғауда тізбекті бөліктерге бөліп есептейді. $R_1$ резисторы $R_2$ мен $R_3$ параллель тобымен тізбектей жалғанса: $$R = R_1 + {R_2 R_3}/{R_2 + R_3}$$ ал ток күші $I = ℰ/R$.',
    ],
    steps: [
      'Резисторлардың кедергілерін таңдап, кілтті тұйықтаңыз.',
      'Амперметрді кезекпен $A$, $A_2$, $A_3$ орындарына қойып, үш ток күшін оқып енгізіңіз.',
      'Вольтметрді кезекпен $R_1$-ге және параллель топқа жалғап, $U_1$ мен $U_{23}$ кернеулерін оқып енгізіңіз.',
      'Нәтижені кестеге жазыңыз. Кестеде $I_2 + I_3$, $U_1 + U_{23}$ және $R = ℰ/I$ есептеледі. Басқа резисторлармен қайталаңыз.',
    ],
    questions: [
      'Тәжірибеде $I = I_2 + I_3$ теңдігі орындалды ма? Неге?',
      '$U_1 + U_{23}$ қосындысы неге тең болды?',
      'Өлшенген $R = ℰ/I$ кедергіні формуламен есептелгенмен салыстырыңыз.',
      'Параллель тармақтардағы токтар кедергілермен қалай байланысқан?',
    ],
  },
  en: {
    aim: 'To measure the current and voltage in each part of a mixed connection of conductors, check the laws of series and parallel connection, and find the total resistance of the circuit.',
    equipment: ['A power supply ($ℰ = 12$ V)', 'Resistors ($10$–$60$ Ω)', 'An ammeter ($0$–$1$ A)', 'A voltmeter ($0$–$12$ V)', 'A switch and connecting wires'],
    theory: [
      'In series the current is the same and the voltages add: $U = U_1 + U_2$, $R = R_1 + R_2$.',
      'In parallel the voltage is the same and the currents add: $I = I_2 + I_3$, while the resistance is $$R_{23} = {R_2 R_3}/{R_2 + R_3}$$',
      'A mixed connection is worked out part by part. If $R_1$ is in series with the parallel pair $R_2$ and $R_3$, then $$R = R_1 + {R_2 R_3}/{R_2 + R_3}$$ and the current is $I = ℰ/R$.',
    ],
    steps: [
      'Choose the resistances and close the switch.',
      'Put the ammeter in turn at $A$, $A_2$ and $A_3$, and read and enter the three currents.',
      'Connect the voltmeter in turn across $R_1$ and across the parallel pair, and read and enter $U_1$ and $U_{23}$.',
      'Record the result. The table works out $I_2 + I_3$, $U_1 + U_{23}$ and $R = ℰ/I$. Repeat with other resistors.',
    ],
    questions: [
      'Did the experiment give $I = I_2 + I_3$? Why?',
      'What did the sum $U_1 + U_{23}$ come to?',
      'Compare the measured $R = ℰ/I$ with the value from the formula.',
      'How are the currents in the parallel branches related to their resistances?',
    ],
  },
};

const W = 900, H = 450;
const SA: B.Scale = { max: 1, minor: 0.02, major: 0.2 }, SV: B.Scale = { max: 12, minor: 0.2, major: 2 };
type APos = 'A' | 'A2' | 'A3';
type VPos = 'V1' | 'V23';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Аралас жалғанған үш резистор, жылжымалы амперметр мен вольтметр', R: (i: string) => `Резистор R${i}`, ohm: 'Ом', V: 'В', A: 'А', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', ap: 'Амперметрдің орны', vp: 'Вольтметр', v1: 'R₁ резисторында', v23: 'параллель топта', data: 'Аспаптардың орны', todo: 'Бір жазба үшін бес көрсету керек: I, I₂, I₃, U₁, U₂₃.', aNow: 'Амперметр', vNow: 'Вольтметр', aWhat: { A: 'жалпы ток', A2: 'R₂ тармағындағы ток', A3: 'R₃ тармағындағы ток' } as Record<APos, string>, zoom: 'Ұлғайтқыш', need: 'Кілтті тұйықтап, бес көрсетудің бәрін енгізіңіз.', ok: 'Дұрыс!', bad: (s: string) => `Қате көрсетулер бар. Дұрыс мәндер: ${s}.`, col: { n: '№', R: 'R₁; R₂; R₃, Ом', I: 'I, А', I2: 'I₂, А', I3: 'I₃, А', s: 'I₂ + I₃, А', U1: 'U₁, В', U23: 'U₂₃, В', su: 'U₁ + U₂₃, В', RR: 'R = ℰ/I, Ом', ch: 'Тексеру' } },
      { scene: 'Three resistors in a mixed connection with a movable ammeter and voltmeter', R: (i: string) => `Resistor R${i}`, ohm: 'Ω', V: 'V', A: 'A', on: 'Close the switch', off: 'Open the switch', ap: 'Ammeter position', vp: 'Voltmeter across', v1: 'Resistor R₁', v23: 'The parallel pair', data: 'Where the meters are', todo: 'One record needs five readings: I, I₂, I₃, U₁, U₂₃.', aNow: 'Ammeter', vNow: 'Voltmeter', aWhat: { A: 'total current', A2: 'current in R₂', A3: 'current in R₃' } as Record<APos, string>, zoom: 'Magnifier', need: 'Close the switch and enter all five readings.', ok: 'Correct!', bad: (s: string) => `Some readings are wrong. The right values are ${s}.`, col: { n: 'No.', R: 'R₁; R₂; R₃, Ω', I: 'I, A', I2: 'I₂, A', I3: 'I₃, A', s: 'I₂ + I₃, A', U1: 'U₁, V', U23: 'U₂₃, V', su: 'U₁ + U₂₃, V', RR: 'R = ℰ/I, Ω', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let R1 = 20, R2 = 30, R3 = 60, closed = false, ap: APos = 'A', vp: VPos = 'V1', shownI = 0, shownU = 0, phase = 0;
    const sol = () => solve(R1, R2, R3);
    const aVal = () => (closed ? sol()[ap === 'A' ? 'I' : ap === 'A2' ? 'I2' : 'I3'] : 0);
    const vVal = () => (closed ? sol()[vp === 'V1' ? 'U1' : 'U23'] : 0);
    const ents = { I: c.entry({ label: 'I', unit: S.A }), I2: c.entry({ label: 'I₂', unit: S.A }), I3: c.entry({ label: 'I₃', unit: S.A }), U1: c.entry({ label: 'U₁', unit: S.V }), U23: c.entry({ label: 'U₂₃', unit: S.V }) };
    const clear = () => Object.values(ents).forEach((e) => e.clear());
    const rSel = (i: string, v: number, set: (x: number) => void) => c.select<string>({ label: S.R(i), options: RES.map((r) => ({ value: String(r), text: `${r} ${S.ohm}` })), value: String(v), onChange: (x) => { set(Number(x)); clear(); } });
    const r1S = rSel('₁', R1, (x) => (R1 = x)), r2S = rSel('₂', R2, (x) => (R2 = x)), r3S = rSel('₃', R3, (x) => (R3 = x));
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; });
    const aS = c.select<APos>({ label: S.ap, options: (['A', 'A2', 'A3'] as APos[]).map((v) => ({ value: v, text: v === 'A' ? 'A' : `A${v === 'A2' ? '₂' : '₃'}` })), value: ap, onChange: (v) => { ap = v; } });
    const vS = c.select<VPos>({ label: S.vp, options: [{ value: 'V1', text: S.v1 }, { value: 'V23', text: S.v23 }], value: vp, onChange: (v) => { vp = v; } });
    type Row = { R: [number, number, number]; I: number; I2: number; I3: number; U1: number; U23: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const r = { I: ents.I.read(), I2: ents.I2.read(), I3: ents.I3.read(), U1: ents.U1.read(), U23: ents.U23.read() };
      if (!closed || Object.values(r).some((v) => v === null)) { c.msg.say(S.need); return; }
      const s = sol();
      const ok = (['I', 'I2', 'I3'] as const).every((q) => B.readOk(r[q]!, s[q], SA.minor)) && (['U1', 'U23'] as const).every((q) => B.readOk(r[q]!, s[q], SV.minor));
      table.add({ R: [R1, R2, R3], I: r.I!, I2: r.I2!, I3: r.I3!, U1: r.U1!, U23: r.U23!, ok });
      const ta = (v: number) => c.n(kit.toDivision(v, SA.minor), 2), tv = (v: number) => c.n(kit.toDivision(v, SV.minor), 1);
      c.msg.say(ok ? S.ok : S.bad(`I = ${ta(s.I)}, I₂ = ${ta(s.I2)}, I₃ = ${ta(s.I3)}, U₁ = ${tv(s.U1)}, U₂₃ = ${tv(s.U23)}`));
      c.result({ R1, R2, R3, I: r.I!, I2: r.I2!, I3: r.I3!, U1: r.U1!, U23: r.U23!, R: r.I! > 0 ? E / r.I! : 0 });
    }, 'pri');
    c.panel(c.group('', r1S.el, r2S.el, r3S.el, c.acts(keyB), aS.el, vS.el), c.group('', ...Object.values(ents).map((e) => e.el), c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.R, cell: (r) => r.R.join('; ') },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.I2, cell: (r) => c.n(r.I2, 2) },
      { head: S.col.I3, cell: (r) => c.n(r.I3, 2) },
      { head: S.col.s, cell: (r) => c.n(r.I2 + r.I3, 2) },
      { head: S.col.U1, cell: (r) => c.n(r.U1, 1) },
      { head: S.col.U23, cell: (r) => c.n(r.U23, 1) },
      { head: S.col.su, cell: (r) => c.n(r.U1 + r.U23, 1) },
      { head: S.col.RR, cell: (r) => (r.I > 0 ? c.n(E / r.I, 1) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const seg = (on: boolean, x1: number, y1: number, x2: number, y2: number, l: string) => (on ? B.meterSym(ctx, x1, y1, x2, y2, l) : B.wire(ctx, [[x1, y1], [x2, y2]]));
    c.view3d(() => ({ R1, R2, R3, closed, ap, vp, a: aVal(), v: vVal(), sol: sol() }));
    c.loop((dt) => {
      const s = sol();
      shownI += (aVal() - shownI) * Math.min(1, dt * 6); shownU += (vVal() - shownU) * Math.min(1, dt * 6);
      phase += (closed ? s.I : 0) * 120 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 436, 422, '#fff', D.rule, 8);
      if (closed) {
        B.flow(ctx, [[50, 80], [300, 80], [300, 300], [50, 300], [50, 80]], phase);
        B.flow(ctx, [[300, 80], [370, 80], [370, 300], [300, 300]], phase * s.I3 / s.I);
      }
      B.cell(ctx, 50, 300, 50, 80, { plusFirst: false });
      kit.txt(ctx, `${E} ${S.V}`, 62, 224, { size: 13, align: 'left' });
      B.key(ctx, 50, 80, 110, 80, closed, 'K');
      seg(ap === 'A', 110, 80, 170, 80, 'A');
      B.resistor(ctx, 170, 80, 290, 80, 'R₁', '#fff', 1);
      B.wire(ctx, [[290, 80], [370, 80]]); B.node(ctx, 300, 80);
      seg(ap === 'A2', 300, 100, 300, 160, 'A₂'); B.wire(ctx, [[300, 80], [300, 100]]);
      seg(ap === 'A3', 370, 100, 370, 160, 'A₃'); B.wire(ctx, [[370, 80], [370, 100]]);
      B.resistor(ctx, 300, 160, 300, 300, 'R₂', '#fff', 1);
      B.resistor(ctx, 370, 160, 370, 300, 'R₃', '#fff', -1);
      B.wire(ctx, [[370, 300], [50, 300]]); B.node(ctx, 300, 300);
      if (vp === 'V1') {
        B.wire(ctx, [[185, 80], [185, 40], [200, 40]]); B.meterSym(ctx, 200, 40, 260, 40, 'V'); B.wire(ctx, [[260, 40], [275, 40], [275, 80]]);
        B.node(ctx, 185, 80); B.node(ctx, 275, 80);
      } else {
        B.wire(ctx, [[370, 80], [425, 80], [425, 155]]); B.meterSym(ctx, 425, 155, 425, 225, 'V'); B.wire(ctx, [[425, 225], [425, 300], [370, 300]]);
        B.node(ctx, 370, 80); B.node(ctx, 370, 300);
      }
      kit.txt(ctx, `R₁ = ${R1} ${S.ohm},   R₂ = ${R2} ${S.ohm},   R₃ = ${R3} ${S.ohm}`, 232, 360, { size: 14 });
      kit.txt(ctx, `ℰ = ${E} ${S.V}`, 232, 388, { size: 13, color: D.mute });
      Q.panel(ctx, 452, 300, 430, 124, S.data);
      kit.txt(ctx, `${S.aNow}: ${ap === 'A' ? 'A' : ap === 'A2' ? 'A₂' : 'A₃'} — ${S.aWhat[ap]}`, 468, 340, { size: 13, align: 'left', color: D.ac });
      kit.txt(ctx, `${S.vNow}: ${vp === 'V1' ? 'U₁' : 'U₂₃'} — ${vp === 'V1' ? S.v1 : S.v23}`, 468, 366, { size: 13, align: 'left', color: D.ac });
      kit.txt(ctx, S.todo, 468, 400, { size: 11, align: 'left', color: D.mute });
      Q.meterPairZ(ctx, c.lang, shownI, SA, shownU, SV, { zoom: S.zoom, aLetter: ap === 'A' ? 'A' : ap === 'A2' ? 'A₂' : 'A₃' });
    });
    c.msg.say(c.t('Кілтті тұйықтап, амперметр мен вольтметрді кезекпен жылжытыңыз.', 'Close the switch and move the ammeter and the voltmeter in turn.'));
  },
});
