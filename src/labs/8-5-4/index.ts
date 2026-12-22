/** 8.5-4 Parallel connection: the same voltage on both branches, the currents add up. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/QA-J';
import { lines } from '../_lib/QA-Q';
import { R1S, R2S, voltage, branch, total } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Өткізгіштерді параллель жалғағандағы ток күшін, кернеуді және кедергіні зерттеу.',
    equipment: ['Ток көзі ($4,5$ В)', 'Екі резистор', 'Екі шекті амперметр ($0$–$0,6$ А және $0$–$1,5$ А)', 'Вольтметр ($0$–$6$ В)', 'Кілт, жалғағыш сымдар'],
    theory: [
      'Параллель жалғанған өткізгіштердің ұштары екі ортақ түйінге қосылады, сондықтан олардағы кернеу бірдей: $$U = U_1 = U_2$$',
      'Тармақталмаған бөліктегі ток күші тармақтардағы ток күштерінің қосындысына тең: $$I = I_1 + I_2$$',
      'Жалпы кедергі: $$1/R = 1/R_1 + 1/R_2$$ Ол ең кіші кедергіден де кіші болады.',
    ],
    steps: [
      'Резисторларды таңдап, кілтті тұйықтаңыз. Вольтметр тармақталған бөлікке параллель қосылған.',
      'Амперметрді алдымен тармақталмаған бөлікке, сосын $R_1$ тармағына, соңында $R_2$ тармағына қойыңыз.',
      'Әр жолы амперметрдің өлшеу шегін таңдаңыз: тілше шкаладан шықпайтын ең кіші шек дәлірек. Амперметр мен вольтметрдің көрсетулерін енгізіңіз.',
      '$I_1 + I_2$ қосындысын $I$-мен салыстырып, $R = U/I$ бойынша жалпы кедергіні табыңыз.',
    ],
    questions: [
      'Тармақтардағы ток күштерінің қосындысы негізгі сымдағы ток күшіне тең болды ма?',
      'Кедергісі кіші тармақтағы ток күші үлкен бе, әлде кіші ме?',
      'Кестеңіз бойынша жалпы кедергіні $R = U/I$ тауып, $1/R = 1/{R_1} + 1/{R_2}$ формуласымен есептелген мәнмен салыстырыңыз.',
      'Неге үйдегі электр құралдары параллель қосылады?',
    ],
  },
  en: {
    aim: 'To study the current, the voltage and the resistance when conductors are connected in parallel.',
    equipment: ['A power source ($4.5$ V)', 'Two resistors', 'An ammeter with two ranges ($0$–$0.6$ A and $0$–$1.5$ A)', 'A voltmeter ($0$–$6$ V)', 'A switch and connecting wires'],
    theory: [
      'Conductors in parallel are joined between the same two junctions, so the voltage across them is the same: $$U = U_1 = U_2$$',
      'The current in the main wire is the sum of the currents in the branches: $$I = I_1 + I_2$$',
      'The total resistance is found from $$1/R = 1/R_1 + 1/R_2$$ It is smaller than the smallest of the resistances.',
    ],
    steps: [
      'Choose the resistors and close the switch. The voltmeter is connected across the branches.',
      'Put the ammeter first in the main wire, then in the branch with $R_1$, then in the branch with $R_2$.',
      'Each time choose the range of the ammeter: the smallest range that keeps the needle on the scale is the most precise. Enter the ammeter and voltmeter readings.',
      'Compare $I_1 + I_2$ with $I$ and find the total resistance from $R = U/I$.',
    ],
    questions: [
      'Was the sum of the branch currents equal to the current in the main wire?',
      'Is the current larger or smaller in the branch with the smaller resistance?',
      'From your table find the total resistance $R = U/I$ and compare it with the value from $1/R = 1/{R_1} + 1/{R_2}$.',
      'Why are the appliances in a home connected in parallel?',
    ],
  },
};

const W = 900, H = 440;
const RANGES: Record<string, B.Scale> = { '0.6': { max: 0.6, minor: 0.02, major: 0.1 }, '1.5': { max: 1.5, minor: 0.05, major: 0.5 } };
const SV: B.Scale = { max: 6, minor: 0.2, major: 1 };
type APos = 'main' | 'b1' | 'b2';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Параллель жалғанған екі резистордың сұлбасы, амперметр және вольтметр', R1: 'Резистор R₁', R2: 'Резистор R₂', a: 'Амперметрдің орны', as: { main: 'тармақталмаған бөлікте', b1: 'R₁ тармағында', b2: 'R₂ тармағында' }, on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', I: 'Амперметр көрсетуі I', U: 'Вольтметр көрсетуі U', zoom: 'Ұлғайтқыш', ohm: 'Ом', need: 'Кілтті тұйықтап, екі көрсетуді де енгізіңіз.', ok: 'Дұрыс!', bad: (i: string, u: string) => `Қате. I = ${i} А, U = ${u} В.`, range: 'Амперметрдің өлшеу шегі', over: 'Тілше шкаладан шықты: үлкен шекті таңдаңыз!', A: 'А', byF: 'формула бойынша', col: { n: '№', R: 'R₁; R₂, Ом', a: 'Амперметр', I: 'I, А', U: 'U, В', r: 'U/I, Ом', ch: 'Тексеру' } },
      { scene: 'Diagram of two resistors in parallel with an ammeter and a voltmeter', R1: 'Resistor R₁', R2: 'Resistor R₂', a: 'Ammeter position', as: { main: 'in the main wire', b1: 'in the R₁ branch', b2: 'in the R₂ branch' }, on: 'Close the switch', off: 'Open the switch', I: 'Ammeter reading I', U: 'Voltmeter reading U', zoom: 'Magnifier', ohm: 'Ω', need: 'Close the switch and enter both readings.', ok: 'Correct!', bad: (i: string, u: string) => `Wrong. I = ${i} A, U = ${u} V.`, range: 'Ammeter range', over: 'The needle is off the scale: choose the larger range!', A: 'A', byF: 'from the formula', col: { n: 'No.', R: 'R₁; R₂, Ω', a: 'Ammeter', I: 'I, A', U: 'U, V', r: 'U/I, Ω', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let rg = '1.5', r1 = 0, r2 = 1, ap: APos = 'main', closed = false, p0 = 0, p1 = 0, p2 = 0, shownI = 0, shownU = 0;
    const R1 = () => R1S[r1], R2 = () => R2S[r2];
    const U = () => (closed ? voltage(R1(), R2()) : 0);
    const I = () => (ap === 'main' ? (closed ? total(R1(), R2()) : 0) : branch(ap === 'b1' ? R1() : R2(), U()));
    const clear = () => { iE.clear(); uE.clear(); };
    const r1S = c.select<string>({ label: S.R1, options: R1S.map((r, i) => ({ value: String(i), text: `${r} ${S.ohm}` })), value: '0', onChange: (v) => { r1 = Number(v); clear(); } });
    const r2S = c.select<string>({ label: S.R2, options: R2S.map((r, i) => ({ value: String(i), text: `${r} ${S.ohm}` })), value: '1', onChange: (v) => { r2 = Number(v); clear(); } });
    const aS = c.select<APos>({ label: S.a, options: (['main', 'b1', 'b2'] as APos[]).map((p) => ({ value: p, text: S.as[p] })), value: 'main', onChange: (v) => { ap = v; clear(); } });
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; clear(); });
    const iE = c.entry({ label: S.I, unit: c.t('А', 'A') }), uE = c.entry({ label: S.U, unit: c.t('В', 'V') });
    const rgS = c.select<string>({ label: S.range, options: [{ value: '0.6', text: c.t('0–0,6 А', '0–0.6 A') }, { value: '1.5', text: c.t('0–1,5 А', '0–1.5 A') }], value: '1.5', onChange: (v) => { rg = v; clear(); } });
    type Row = { R1: number; R2: number; a: APos; I: number; U: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const i = iE.read(), u = uE.read();
      if (i === null || u === null || !closed) { c.msg.say(S.need); return; }
      const SA = RANGES[rg];
      if (I() > SA.max) { c.msg.say(S.over); return; }
      const ok = B.readOk(i, I(), SA.minor) && B.readOk(u, U(), SV.minor);
      table.add({ R1: R1(), R2: R2(), a: ap, I: i, U: u, ok });
      summary();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(I(), SA.minor), 2), c.n(kit.toDivision(U(), SV.minor), 1)));
      c.result({ R1: R1(), R2: R2(), ammeter: ap, I: i, U: u });
    }, 'pri');
    const sum = c.note('');
    const summary = () => {
      const rows = table.rows.filter((r) => r.R1 === R1() && r.R2 === R2()), last = (p: APos) => [...rows].reverse().find((r) => r.a === p);
      const m = last('main'), a = last('b1'), b = last('b2'), out: string[] = [];
      if (m && a && b) out.push(`$I_1 + I_2 = ${c.n(a.I + b.I, 2)}$ ${S.A}, $I = ${c.n(m.I, 2)}$ ${S.A}`);
      if (m && m.I > 0) { const Rp = 1 / (1 / R1() + 1 / R2()); out.push(`$R = U/I = ${c.n(m.U / m.I, 1)}$ ${S.ohm}; ${S.byF}: ${c.n(Rp, 1)} ${S.ohm}`); }
      sum.set(lines(out));
    };
    c.panel(c.group('', r1S.el, r2S.el, aS.el, c.acts(keyB)), c.group('', rgS.el, iE.el, uE.el, c.acts(recB), sum.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.R, cell: (r) => `${r.R1}; ${r.R2}` },
      { head: S.col.a, cell: (r) => S.as[r.a] },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.r, cell: (r) => (r.I > 0 ? c.n(r.U / r.I, 1) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const mainIn: B.Pt[] = [[60, 170], [60, 90], [240, 90]], mainOut: B.Pt[] = [[240, 340], [60, 340], [60, 280]];
    const b1: B.Pt[] = [[240, 90], [240, 340]], b2: B.Pt[] = [[240, 90], [350, 90], [350, 340], [240, 340]];
    c.view3d(() => ({ R1: R1(), R2: R2(), ap, closed, I: shownI, U: shownU, rg, u0: U() }));
    c.loop((dt) => {
      shownI += (I() - shownI) * Math.min(1, dt * 6); shownU += (U() - shownU) * Math.min(1, dt * 6);
      const Iu = U();
      p0 += (closed ? total(R1(), R2()) : 0) * 70 * dt; p1 += branch(R1(), Iu) * 70 * dt; p2 += branch(R2(), Iu) * 70 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 424, 412, '#fff', D.rule, 8);
      if (closed) { B.flow(ctx, mainIn, p0); B.flow(ctx, mainOut, p0); B.flow(ctx, b1, p1); B.flow(ctx, b2, p2); }
      B.cell(ctx, 60, 280, 60, 170, { n: 3, plusFirst: false, label: c.t('4,5 В', '4.5 V'), side: -1 });
      B.wire(ctx, [[60, 170], [60, 90], [80, 90]]);
      B.key(ctx, 80, 90, 130, 90, closed, 'K');
      ap === 'main' ? B.meterSym(ctx, 150, 90, 215, 90, 'A') : B.wire(ctx, [[150, 90], [215, 90]]);
      B.wire(ctx, [[130, 90], [150, 90]]); B.wire(ctx, [[215, 90], [415, 90], [415, 190]]);
      ap === 'b1' ? B.meterSym(ctx, 240, 100, 240, 165, 'A') : B.wire(ctx, [[240, 100], [240, 165]]);
      ap === 'b2' ? B.meterSym(ctx, 350, 100, 350, 165, 'A') : B.wire(ctx, [[350, 100], [350, 165]]);
      B.wire(ctx, [[240, 90], [240, 100]]); B.wire(ctx, [[350, 90], [350, 100]]);
      B.resistor(ctx, 240, 165, 240, 300, `R₁ = ${R1()} ${S.ohm}`);
      B.resistor(ctx, 350, 165, 350, 300, `R₂ = ${R2()} ${S.ohm}`);
      B.wire(ctx, [[240, 300], [240, 340]]); B.wire(ctx, [[350, 300], [350, 340]]);
      B.wire(ctx, [[415, 250], [415, 340], [60, 340], [60, 280]]);
      B.meterSym(ctx, 415, 190, 415, 250, 'V');
      for (const [x, y] of [[240, 90], [350, 90], [240, 340], [350, 340]] as B.Pt[]) B.node(ctx, x, y);
      J.meterPairZ(ctx, c.lang, shownI, RANGES[rg], shownU, SV, { zoom: S.zoom });
      kit.txt(ctx, `${S.range}: 0…${c.n(RANGES[rg].max, 1)} ${S.A}`, 667, 352, { size: 13, color: D.mute });
      if (I() > RANGES[rg].max) kit.txt(ctx, S.over, 667, 384, { size: 13, weight: 600, color: D.red });
      kit.txt(ctx, `R₁ = ${R1()} ${S.ohm}    R₂ = ${R2()} ${S.ohm}`, 667, 300, { size: 15, weight: 600 });
      kit.txt(ctx, `${S.a}: ${S.as[ap]}`, 667, 330, { size: 13, color: D.mute });
    });
    c.msg.say(c.t('Кілтті тұйықтап, амперметрді негізгі сымға және әр тармаққа қойып көріңіз.', 'Close the switch and put the ammeter in the main wire and in each branch.'));
  },
});
