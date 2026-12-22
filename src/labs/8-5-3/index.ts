/** 8.5-3 Series connection: the same current everywhere, voltages add up, resistances add up. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/QA-J';
import { lines } from '../_lib/QA-Q';
import { R1S, R2S, current, drop } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Өткізгіштерді тізбектей жалғағандағы ток күшін, кернеуді және кедергіні зерттеу.',
    equipment: ['Ток көзі ($4,5$ В)', 'Екі резистор', 'Амперметр ($0$–$1$ А)', 'Вольтметр ($0$–$6$ В)', 'Кілт, жалғағыш сымдар'],
    theory: [
      'Тізбектей жалғанған өткізгіштерде тармақталу жоқ, сондықтан ток күші тізбектің барлық бөлігінде бірдей: $$I = I_1 = I_2$$',
      'Жалпы кернеу жеке бөліктердегі кернеулердің қосындысына тең: $$U = U_1 + U_2$$',
      'Жалпы кедергі: $$R = R_1 + R_2$$ Әр бөліктің кедергісін Ом заңынан табады: $R = U/I$.',
    ],
    steps: [
      'Резисторларды таңдап, кілтті тұйықтаңыз.',
      'Амперметрді тізбектің үш түрлі жеріне қойып, оның көрсетуін оқыңыз.',
      'Вольтметрді алдымен $R_1$-ге, сосын $R_2$-ге, соңында екеуіне бірге параллель жалғап, кернеуді өлшеңіз.',
      'Кестедегі $U/I$ бағанынан $R_1$, $R_2$ және жалпы кедергіні тауып, формулаларды тексеріңіз.',
    ],
    questions: [
      'Амперметрдің орнын ауыстырғанда оның көрсетуі өзгерді ме? Неге?',
      '$U_1 + U_2$ қосындысы жалпы кернеуге тең болды ма?',
      'Кестеңіз бойынша жалпы кедергіні $R = U/I$ тауып, оны $R_1 + R_2$ қосындысымен салыстырыңыз.',
      'Тізбектегі бір шам күйіп кетсе, екіншісі неге сөнеді?',
    ],
  },
  en: {
    aim: 'To study the current, the voltage and the resistance when conductors are connected in series.',
    equipment: ['A power source ($4.5$ V)', 'Two resistors', 'An ammeter ($0$–$1$ A)', 'A voltmeter ($0$–$6$ V)', 'A switch and connecting wires'],
    theory: [
      'Conductors in series have no branches, so the current is the same in every part of the circuit: $$I = I_1 = I_2$$',
      'The total voltage is the sum of the voltages across the parts: $$U = U_1 + U_2$$',
      'The total resistance is $$R = R_1 + R_2$$ The resistance of each part comes from Ohm’s law: $R = U/I$.',
    ],
    steps: [
      'Choose the resistors and close the switch.',
      'Put the ammeter in three different places in the circuit and read it.',
      'Connect the voltmeter across $R_1$, then across $R_2$, then across both, and measure the voltage.',
      'Use the $U/I$ column of the table to find $R_1$, $R_2$ and the total resistance, and check the formulas.',
    ],
    questions: [
      'Did the ammeter reading change when you moved the ammeter? Why?',
      'Was $U_1 + U_2$ equal to the total voltage?',
      'From your table find the total resistance $R = U/I$ and compare it with $R_1 + R_2$.',
      'Why does the second lamp go out when one lamp in a series circuit burns out?',
    ],
  },
};

const W = 900, H = 440;
const SA: B.Scale = { max: 1, minor: 0.02, major: 0.2 }, SV: B.Scale = { max: 6, minor: 0.2, major: 1 };
type APos = 'a1' | 'a2' | 'a3';
type VPos = 'v1' | 'v2' | 'v12';
const VNODES: Record<VPos, [number, number]> = { v1: [390, 262], v2: [198, 82], v12: [390, 82] };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тізбектей жалғанған екі резистордың сұлбасы, амперметр және вольтметр', R1: 'Резистор R₁', R2: 'Резистор R₂', a: 'Амперметрдің орны', as: { a1: 'R₁-ге дейін', a2: 'R₁ мен R₂ арасында', a3: 'R₂-ден кейін' }, v: 'Вольтметр қосылған', vs: { v1: 'R₁ ұштарына', v2: 'R₂ ұштарына', v12: 'екеуінің ұштарына' }, on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', I: 'Амперметр көрсетуі I', U: 'Вольтметр көрсетуі U', zoom: 'Ұлғайтқыш', ohm: 'Ом', need: 'Кілтті тұйықтап, екі көрсетуді де енгізіңіз.', ok: 'Дұрыс!', bad: (i: string, u: string) => `Қате. I = ${i} А, U = ${u} В.`, V: 'В', allI: 'Амперметр үш жерде', col: { n: '№', R: 'R₁; R₂, Ом', a: 'Амперметр', v: 'Вольтметр', I: 'I, А', U: 'U, В', r: 'U/I, Ом', ch: 'Тексеру' } },
      { scene: 'Diagram of two resistors in series with an ammeter and a voltmeter', R1: 'Resistor R₁', R2: 'Resistor R₂', a: 'Ammeter position', as: { a1: 'before R₁', a2: 'between R₁ and R₂', a3: 'after R₂' }, v: 'Voltmeter across', vs: { v1: 'R₁', v2: 'R₂', v12: 'both resistors' }, on: 'Close the switch', off: 'Open the switch', I: 'Ammeter reading I', U: 'Voltmeter reading U', zoom: 'Magnifier', ohm: 'Ω', need: 'Close the switch and enter both readings.', ok: 'Correct!', bad: (i: string, u: string) => `Wrong. I = ${i} A, U = ${u} V.`, V: 'V', allI: 'Ammeter in three places', col: { n: 'No.', R: 'R₁; R₂, Ω', a: 'Ammeter', v: 'Voltmeter', I: 'I, A', U: 'U, V', r: 'U/I, Ω', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let r1 = 1, r2 = 1, ap: APos = 'a1', vp: VPos = 'v1', closed = false, phase = 0, shownI = 0, shownU = 0;
    const R1 = () => R1S[r1], R2 = () => R2S[r2];
    const I = () => (closed ? current(R1(), R2()) : 0);
    const U = () => drop(vp === 'v1' ? R1() : vp === 'v2' ? R2() : R1() + R2(), I());
    const clear = () => { iE.clear(); uE.clear(); };
    const r1S = c.select<string>({ label: S.R1, options: R1S.map((r, i) => ({ value: String(i), text: `${r} ${S.ohm}` })), value: '1', onChange: (v) => { r1 = Number(v); clear(); } });
    const r2S = c.select<string>({ label: S.R2, options: R2S.map((r, i) => ({ value: String(i), text: `${r} ${S.ohm}` })), value: '1', onChange: (v) => { r2 = Number(v); clear(); } });
    const aS = c.select<APos>({ label: S.a, options: (['a1', 'a2', 'a3'] as APos[]).map((p) => ({ value: p, text: S.as[p] })), value: 'a1', onChange: (v) => { ap = v; clear(); } });
    const vS = c.select<VPos>({ label: S.v, options: (['v1', 'v2', 'v12'] as VPos[]).map((p) => ({ value: p, text: S.vs[p] })), value: 'v1', onChange: (v) => { vp = v; clear(); } });
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; clear(); });
    const iE = c.entry({ label: S.I, unit: c.t('А', 'A') }), uE = c.entry({ label: S.U, unit: c.t('В', 'V') });
    type Row = { R1: number; R2: number; a: APos; v: VPos; I: number; U: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const i = iE.read(), u = uE.read();
      if (i === null || u === null || !closed) { c.msg.say(S.need); return; }
      const ok = B.readOk(i, I(), SA.minor) && B.readOk(u, U(), SV.minor);
      table.add({ R1: R1(), R2: R2(), a: ap, v: vp, I: i, U: u, ok });
      summary();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(I(), SA.minor), 2), c.n(kit.toDivision(U(), SV.minor), 1)));
      c.result({ R1: R1(), R2: R2(), ammeter: ap, voltmeter: vp, I: i, U: u });
    }, 'pri');
    const sum = c.note('');
    const summary = () => {
      const rows = table.rows.filter((r) => r.R1 === R1() && r.R2 === R2()), last = (v: VPos) => [...rows].reverse().find((r) => r.v === v);
      const a = last('v1'), b = last('v2'), t = last('v12'), out: string[] = [];
      if (a && b && t) out.push(`$U_1 + U_2 = ${c.n(a.U + b.U, 1)}$ ${S.V}, $U = ${c.n(t.U, 1)}$ ${S.V}`);
      if (t && t.I > 0) out.push(`$R = U/I = ${c.n(t.U / t.I, 1)}$ ${S.ohm}, $R_1 + R_2 = ${R1() + R2()}$ ${S.ohm}`);
      const Is = new Set(rows.map((r) => r.a));
      if (Is.size === 3) out.push(`${S.allI}: ${(['a1', 'a2', 'a3'] as APos[]).map((p) => c.n([...rows].reverse().find((r) => r.a === p)!.I, 2)).join('; ')} ${c.t('А', 'A')}`);
      sum.set(lines(out));
    };
    c.panel(c.group('', r1S.el, r2S.el, aS.el, vS.el, c.acts(keyB)), c.group('', iE.el, uE.el, c.acts(recB), sum.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.R, cell: (r) => `${r.R1}; ${r.R2}` },
      { head: S.col.a, cell: (r) => S.as[r.a] },
      { head: S.col.v, cell: (r) => S.vs[r.v] },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.r, cell: (r) => (r.I > 0 ? c.n(r.U / r.I, 1) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const loop: B.Pt[] = [[60, 140], [60, 90], [400, 90], [400, 340], [60, 340], [60, 250]];
    c.view3d(() => ({ R1: R1(), R2: R2(), ap, vp, closed, I: shownI, U: shownU, i0: I() }));
    c.loop((dt) => {
      shownI += (I() - shownI) * Math.min(1, dt * 6); shownU += (U() - shownU) * Math.min(1, dt * 6);
      phase += I() * 90 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 424, 412, '#fff', D.rule, 8);
      if (closed) B.flow(ctx, loop, phase);
      B.cell(ctx, 60, 250, 60, 140, { n: 3, plusFirst: false, label: c.t('4,5 В', '4.5 V'), side: -1 });
      B.wire(ctx, [[60, 140], [60, 90], [75, 90]]);
      B.key(ctx, 75, 90, 125, 90, closed, 'K');
      ap === 'a1' ? B.meterSym(ctx, 150, 90, 220, 90, 'A') : B.wire(ctx, [[150, 90], [220, 90]]);
      B.wire(ctx, [[125, 90], [150, 90]]); B.wire(ctx, [[220, 90], [400, 90], [400, 340], [390, 340]]);
      B.resistor(ctx, 390, 340, 262, 340, `R₁ = ${R1()} ${S.ohm}`);
      ap === 'a2' ? B.meterSym(ctx, 262, 340, 198, 340, 'A') : B.wire(ctx, [[262, 340], [198, 340]]);
      B.resistor(ctx, 198, 340, 82, 340, `R₂ = ${R2()} ${S.ohm}`);
      B.wire(ctx, [[82, 340], [60, 340], [60, 330]]);
      ap === 'a3' ? B.meterSym(ctx, 60, 330, 60, 262, 'A') : B.wire(ctx, [[60, 330], [60, 262]]);
      B.wire(ctx, [[60, 262], [60, 250]]);
      const [xa, xb] = VNODES[vp], xm = (xa + xb) / 2;
      B.wire(ctx, [[xa, 340], [xa, 395], [xm + 28, 395]]); B.wire(ctx, [[xm - 28, 395], [xb, 395], [xb, 340]]);
      B.meterSym(ctx, xm + 28, 395, xm - 28, 395, 'V');
      B.node(ctx, xa, 340); B.node(ctx, xb, 340);
      J.meterPairZ(ctx, c.lang, shownI, SA, shownU, SV, { zoom: S.zoom });
      kit.txt(ctx, `R₁ = ${R1()} ${S.ohm}    R₂ = ${R2()} ${S.ohm}`, 667, 300, { size: 15, weight: 600 });
      kit.txt(ctx, `${S.a}: ${S.as[ap]}`, 667, 330, { size: 13, color: D.mute });
      kit.txt(ctx, `${S.v}: ${S.vs[vp]}`, 667, 352, { size: 13, color: D.mute });
    });
    c.msg.say(c.t('Кілтті тұйықтап, амперметр мен вольтметрді әр түрлі жерге қосып көріңіз.', 'Close the switch and try the ammeter and the voltmeter in different places.'));
  },
});
