/** 10.3C-5 Kirchhoff's laws: a two-loop circuit with two sources; three centre-zero ammeters; node and loop sums. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as Q from '../_lib/QA-J';
import { RES, currents, nodeSum, loopDrop } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Екі ток көзі бар тармақталған тізбектегі токтарды өлшеп, Кирхгофтың бірінші (түйіндер) және екінші (контурлар) заңдарын тексеру.',
    equipment: ['Екі реттелетін ток көзі $ℰ_1$ және $ℰ_2$ ($0$–$12$ В)', 'Резисторлар $R_1$, $R_2$, $R_3$ ($10$–$50$ Ом)', 'Нөлі ортада тұрған үш амперметр ($-1$…$+1$ А)', 'Жалғағыш сымдар'],
    theory: [
      'Кирхгофтың бірінші заңы (түйіндер заңы): түйінге кіретін токтардың қосындысы одан шығатын токтардың қосындысына тең. Біздің тізбектің жоғарғы түйіні үшін: $$I_1 + I_2 = I_3$$',
      'Кирхгофтың екінші заңы (контурлар заңы): тұйық контурдағы кернеу түсулерінің қосындысы осы контурдағы ЭҚК-тердің алгебралық қосындысына тең: $$ℰ_1 = I_1 R_1 + I_3 R_3$$ $$ℰ_2 = I_2 R_2 + I_3 R_3$$',
      'Токтың оң бағыты алдын ала таңдалады (сызбадағы көрсеткілер). Ток шын мәнінде қарсы бағытта жүрсе, амперметр теріс мән көрсетеді: оны таңбасымен жазу керек.',
    ],
    steps: [
      'Ток көздерінің ЭҚК-ін және резисторлардың кедергілерін таңдаңыз.',
      'Үш амперметрдің көрсетулерін (ұлғайтқыш арқылы) таңбасымен енгізіп, кестеге жазыңыз.',
      'Кестеде $I_1 + I_2 - I_3$ және екі контур үшін $I R$ қосындылары есептеледі. Оларды $0$-мен және $ℰ_1$, $ℰ_2$-мен салыстырыңыз.',
      'ЭҚК-терді өзгертіп, токтардың біреуі теріс болатын жағдайды табыңыз да, өлшеуді қайталаңыз.',
    ],
    questions: [
      'Тәжірибеде $I_1 + I_2 = I_3$ теңдігі орындалды ма? Бұл қандай сақталу заңының салдары?',
      'Екі контур үшін $I R$ қосындылары ЭҚК-ке тең болды ма?',
      'Қандай жағдайда $I_2$ теріс болды? Бұл кезде екінші ток көзі не істейді?',
      '$ℰ_1 = ℰ_2$ және $R_1 = R_2$ болса, токтар туралы не айтуға болады?',
    ],
  },
  en: {
    aim: 'To measure the currents in a branched circuit with two sources and check Kirchhoff’s first (junction) and second (loop) laws.',
    equipment: ['Two adjustable sources $ℰ_1$ and $ℰ_2$ ($0$–$12$ V)', 'Resistors $R_1$, $R_2$, $R_3$ ($10$–$50$ Ω)', 'Three centre-zero ammeters ($-1$…$+1$ A)', 'Connecting wires'],
    theory: [
      'Kirchhoff’s first law (the junction law): the sum of the currents flowing into a junction equals the sum of the currents flowing out. For the top junction of our circuit: $$I_1 + I_2 = I_3$$',
      'Kirchhoff’s second law (the loop law): round any closed loop, the sum of the voltage drops equals the algebraic sum of the EMFs in it: $$ℰ_1 = I_1 R_1 + I_3 R_3$$ $$ℰ_2 = I_2 R_2 + I_3 R_3$$',
      'A positive direction is chosen for each current in advance (the arrows on the diagram). If the current really flows the other way, the ammeter shows a negative value: record it with its sign.',
    ],
    steps: [
      'Choose the EMFs of the sources and the resistances.',
      'Enter the readings of the three ammeters (use the magnifiers) with their signs and record them.',
      'The table works out $I_1 + I_2 - I_3$ and the sums of $I R$ for the two loops. Compare them with $0$ and with $ℰ_1$ and $ℰ_2$.',
      'Change the EMFs until one of the currents is negative, and measure again.',
    ],
    questions: [
      'Did the experiment give $I_1 + I_2 = I_3$? Which conservation law does this follow from?',
      'Were the sums of $I R$ for the two loops equal to the EMFs?',
      'When was $I_2$ negative? What is the second source doing then?',
      'What can you say about the currents if $ℰ_1 = ℰ_2$ and $R_1 = R_2$?',
    ],
  },
};

const W = 900, H = 450;
const SA: B.Range = { min: -1, max: 1, minor: 0.05, major: 0.5, digits: 1 };
const MET: B.MeterGeo[] = [0, 1, 2].map((i) => ({ x: 452 + i * 146, y: 14, w: 140, h: 124 }));

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Екі ток көзі, үш резистор және нөлі ортада тұрған үш амперметрі бар тізбек', laws: 'Осы тізбек үшін Кирхгоф заңдары', junction: 'Жоғарғы түйін:', loop: (i: number) => `${i}-контур (ℰ${i === 1 ? '₁' : '₂'}, R${i === 1 ? '₁' : '₂'}, R₃):`, sign: 'Тілше солға ауытқыса, ток көк бағыттамаға қарсы жүреді: оны минус таңбасымен жазыңыз.', E: (i: string) => `ЭҚК ℰ${i}`, R: (i: string) => `Резистор R${i}`, V: 'В', A: 'А', ohm: 'Ом', zoom: 'Ұлғайтқыш', need: 'Үш амперметрдің көрсетулерін таңбасымен енгізіңіз.', ok: 'Дұрыс!', bad: (s: string) => `Қате көрсетулер бар. Дұрыс мәндер: ${s}.`, col: { n: '№', E: 'ℰ₁; ℰ₂, В', R: 'R₁; R₂; R₃, Ом', I1: 'I₁, А', I2: 'I₂, А', I3: 'I₃, А', s: 'I₁ + I₂ − I₃, А', l1: 'I₁R₁ + I₃R₃, В', l2: 'I₂R₂ + I₃R₃, В', ch: 'Тексеру' }, dir: 'Көрсеткілер — токтың оң бағыты' },
      { scene: 'A circuit with two sources, three resistors and three centre-zero ammeters', laws: 'Kirchhoff’s laws for this circuit', junction: 'Top junction:', loop: (i: number) => `Loop ${i} (ℰ${i === 1 ? '₁' : '₂'}, R${i === 1 ? '₁' : '₂'}, R₃):`, sign: 'If a needle swings to the left, the current flows against the blue arrow: write it with a minus sign.', E: (i: string) => `EMF ℰ${i}`, R: (i: string) => `Resistor R${i}`, V: 'V', A: 'A', ohm: 'Ω', zoom: 'Magnifier', need: 'Enter the readings of all three ammeters with their signs.', ok: 'Correct!', bad: (s: string) => `Some readings are wrong. The right values are ${s}.`, col: { n: 'No.', E: 'ℰ₁; ℰ₂, V', R: 'R₁; R₂; R₃, Ω', I1: 'I₁, A', I2: 'I₂, A', I3: 'I₃, A', s: 'I₁ + I₂ − I₃, A', l1: 'I₁R₁ + I₃R₃, V', l2: 'I₂R₂ + I₃R₃, V', ch: 'Check' }, dir: 'Arrows show the positive direction of each current' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let E1 = 12, E2 = 4, R1 = 20, R2 = 10, R3 = 30;
    const shown = [0, 0, 0], ph = [0, 0, 0];
    const cur = () => currents(E1, E2, R1, R2, R3);
    const ents = [c.entry({ label: 'I₁', unit: S.A }), c.entry({ label: 'I₂', unit: S.A }), c.entry({ label: 'I₃', unit: S.A })];
    const clear = () => ents.forEach((e) => e.clear());
    const eS = (i: string, v: number, set: (x: number) => void) => c.slider({ label: S.E(i), unit: S.V, min: 0, max: 12, step: 1, value: v, onInput: (x) => { set(x); clear(); } });
    const rS = (i: string, v: number, set: (x: number) => void) => c.select<string>({ label: S.R(i), options: RES.map((r) => ({ value: String(r), text: `${r} ${S.ohm}` })), value: String(v), onChange: (x) => { set(Number(x)); clear(); } });
    const e1 = eS('₁', E1, (x) => (E1 = x)), e2 = eS('₂', E2, (x) => (E2 = x));
    const r1 = rS('₁', R1, (x) => (R1 = x)), r2 = rS('₂', R2, (x) => (R2 = x)), r3 = rS('₃', R3, (x) => (R3 = x));
    type Row = { E: [number, number]; R: [number, number, number]; I: [number, number, number]; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = ents.map((e) => e.read());
      if (v.some((x) => x === null)) { c.msg.say(S.need); return; }
      const s = cur(), truth = [s.I1, s.I2, s.I3];
      const ok = v.every((x, i) => B.readOk(x!, truth[i], SA.minor));
      table.add({ E: [E1, E2], R: [R1, R2, R3], I: v as [number, number, number], ok });
      c.msg.say(ok ? S.ok : S.bad(truth.map((t, i) => `I${['₁', '₂', '₃'][i]} = ${c.n(kit.toDivision(t, SA.minor), 2)}`).join(', ')));
      c.result({ E1, E2, R1, R2, R3, I1: v[0]!, I2: v[1]!, I3: v[2]! });
    }, 'pri');
    c.panel(c.group('', e1.el, e2.el, r1.el, r2.el, r3.el), c.group('', ...ents.map((e) => e.el), c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.E, cell: (r) => r.E.join('; ') },
      { head: S.col.R, cell: (r) => r.R.join('; ') },
      { head: S.col.I1, cell: (r) => c.n(r.I[0], 2) },
      { head: S.col.I2, cell: (r) => c.n(r.I[1], 2) },
      { head: S.col.I3, cell: (r) => c.n(r.I[2], 2) },
      { head: S.col.s, cell: (r) => c.n(nodeSum(r.I[0], r.I[1], r.I[2]), 2) },
      { head: S.col.l1, cell: (r) => c.n(loopDrop(r.I[0], r.R[0], r.I[2], r.R[2]), 1) },
      { head: S.col.l2, cell: (r) => c.n(loopDrop(r.I[1], r.R[1], r.I[2], r.R[2]), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const paths: B.Pt[][] = [[[240, 330], [70, 330], [70, 70], [240, 70]], [[240, 330], [410, 330], [410, 70], [240, 70]], [[240, 70], [240, 330]]];
    c.view3d(() => ({ E1, E2, R1, R2, R3, cur: cur() }));
    c.loop((dt) => {
      const s = cur(), I = [s.I1, s.I2, s.I3];
      st.begin();
      kit.box(ctx, 14, 14, 430, 422, '#fff', D.rule, 8);
      I.forEach((v, i) => { ph[i] += v * 120 * dt; shown[i] += (v - shown[i]) * Math.min(1, dt * 6); if (Math.abs(v) > 1e-4) B.flow(ctx, paths[i], ph[i]); });
      // branch 1
      B.cell(ctx, 70, 330, 70, 230, { plusFirst: false });
      kit.txt(ctx, `ℰ₁ = ${E1} ${S.V}`, 86, 306, { size: 13, align: 'left' });
      B.resistor(ctx, 70, 230, 70, 100, `R₁ = ${R1} ${S.ohm}`, '#fff', 1);
      B.wire(ctx, [[70, 100], [70, 70], [110, 70]]); B.meterSym(ctx, 110, 70, 170, 70, 'A₁'); B.wire(ctx, [[170, 70], [240, 70]]);
      // branch 2
      B.cell(ctx, 410, 330, 410, 230, { plusFirst: false, label: `ℰ₂ = ${E2} ${S.V}`, side: 1 });
      B.resistor(ctx, 410, 230, 410, 100, `R₂ = ${R2} ${S.ohm}`, '#fff', -1);
      B.wire(ctx, [[410, 100], [410, 70], [370, 70]]); B.meterSym(ctx, 370, 70, 310, 70, 'A₂'); B.wire(ctx, [[310, 70], [240, 70]]);
      // middle branch
      B.wire(ctx, [[240, 70], [240, 95]]); B.meterSym(ctx, 240, 95, 240, 155, 'A₃');
      B.resistor(ctx, 240, 155, 240, 330, `R₃ = ${R3} ${S.ohm}`, '#fff', -1);
      B.wire(ctx, [[70, 330], [410, 330]]); B.node(ctx, 240, 70); B.node(ctx, 240, 330);
      // positive directions
      kit.arrow(ctx, 115, 46, 165, 46, D.ac, 1.6, 8); kit.txt(ctx, 'I₁', 140, 34, { size: 12, color: D.ac });
      kit.arrow(ctx, 365, 46, 315, 46, D.ac, 1.6, 8); kit.txt(ctx, 'I₂', 340, 34, { size: 12, color: D.ac });
      kit.arrow(ctx, 216, 100, 216, 150, D.ac, 1.6, 8); kit.txt(ctx, 'I₃', 204, 125, { size: 12, color: D.ac, align: 'right' });
      kit.txt(ctx, S.dir, 229, 380, { size: 12, color: D.mute });
      // ammeters
      MET.forEach((m, i) => {
        Q.dialCZ(ctx, m, shown[i], SA, { letter: `A${['₁', '₂', '₃'][i]}`, unit: S.A, lang: c.lang }, [m.x, m.y + 146, m.w, 70], S.zoom);
      });
      // the laws for this circuit
      Q.panel(ctx, 452, 250, 430, 186, S.laws);
      kit.txt(ctx, S.junction, 468, 288, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, 'I₁ + I₂ = I₃', 666, 288, { size: 14, weight: 600, align: 'left' });
      kit.txt(ctx, S.loop(1), 468, 324, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, 'ℰ₁ = I₁R₁ + I₃R₃', 666, 324, { size: 14, weight: 600, align: 'left' });
      kit.txt(ctx, S.loop(2), 468, 360, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, 'ℰ₂ = I₂R₂ + I₃R₃', 666, 360, { size: 14, weight: 600, align: 'left' });
      kit.txtWrap(ctx, S.sign, 468, 396, 400, { size: 11, color: D.mute, align: 'left' });
    });
    c.msg.say(c.t('Ток көздері мен резисторларды таңдап, үш амперметрдің көрсетулерін енгізіңіз.', 'Choose the sources and resistors and enter the readings of the three ammeters.'));
  },
});
