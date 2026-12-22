/** 10.3B-2 Capacitors in series and in parallel: measure the capacitance of the connection and the voltage on each capacitor. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/J-circuit';
import * as Q from '../_lib/QA-J';
import { CAPS, type Conn, total, voltages, charge } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Конденсаторларды тізбектей және параллель жалғағанда жалпы электрсыйымдылық пен әр конденсатордағы кернеудің қалай анықталатынын тәжірибе жүзінде тексеру.',
    equipment: ['Конденсаторлар жиыны ($1$–$10$ мкФ)', 'Реттелетін ток көзі ($0$–$12$ В)', 'Екі позициялы ауыстырып-қосқыш', 'Сыйымдылық өлшегіш (мультиметр)', 'Екі вольтметр ($0$–$12$ В)', 'Жалғағыш сымдар'],
    theory: [
      'Параллель жалғағанда барлық конденсаторлардағы кернеу бірдей, ал зарядтар қосылады: $q = q_1 + q_2$. Сондықтан $$C = C_1 + C_2$$',
      'Тізбектей жалғағанда әр конденсатордың заряды бірдей, ал кернеулер қосылады: $U = U_1 + U_2$. Сондықтан $$1/C = 1/C_1 + 1/C_2$$ Тізбектей жалғанған конденсаторлардың жалпы сыйымдылығы ең кіші сыйымдылықтан да кіші.',
      'Тізбектей жалғағанда кернеу сыйымдылыққа кері пропорционал бөлінеді: $$U_1 = {U C_2}/{C_1 + C_2}$$ Ток көзінен алынған заряд $q = C U$.',
    ],
    steps: [
      'Жалғау тәсілін және $C_1$, $C_2$ конденсаторларын таңдаңыз. Ауыстырып-қосқышты «Өлшегіш» күйіне қойып, сыйымдылық өлшегіштің көрсетуін енгізіңіз.',
      'Ауыстырып-қосқышты «Ток көзі» күйіне қойыңыз. Конденсаторлар зарядталады. $V_1$ және $V_2$ вольтметрлерінің көрсетуін ұлғайтқыштар арқылы оқып, енгізіңіз.',
      'Нәтижені кестеге жазыңыз. Кестедегі өлшенген сыйымдылықты формуламен есептелгенмен салыстырыңыз.',
      'Тізбектей және параллель жалғауды бірнеше жұп конденсатормен қайталаңыз.',
    ],
    questions: [
      'Тізбектей жалғағанда жалпы сыйымдылық неге ең кіші сыйымдылықтан да кіші болады?',
      'Тізбектей жалғағанда сыйымдылығы кіші конденсаторға кернеудің көбі ме, азы ма түседі? Өлшеулеріңізде $U_1 + U_2 = U$ орындала ма?',
      '$2$ мкФ және $6$ мкФ конденсаторлар $12$ В кернеуге тізбектей жалғанды. Әрқайсысындағы кернеу қандай?',
      'Конденсатордың тесілу кернеуі шектеулі болса, тізбектей жалғаудың қандай пайдасы бар?',
    ],
  },
  en: {
    aim: 'To check by experiment how the total capacitance and the voltage on each capacitor are found when capacitors are connected in series and in parallel.',
    equipment: ['A set of capacitors ($1$–$10$ µF)', 'An adjustable power supply ($0$–$12$ V)', 'A two-way switch', 'A capacitance meter (multimeter)', 'Two voltmeters ($0$–$12$ V)', 'Connecting wires'],
    theory: [
      'In parallel, all the capacitors have the same voltage and their charges add: $q = q_1 + q_2$. So $$C = C_1 + C_2$$',
      'In series, every capacitor has the same charge and the voltages add: $U = U_1 + U_2$. So $$1/C = 1/C_1 + 1/C_2$$ The total capacitance of capacitors in series is smaller than the smallest of them.',
      'In series, the voltage divides in inverse proportion to the capacitances: $$U_1 = {U C_2}/{C_1 + C_2}$$ The charge taken from the source is $q = C U$.',
    ],
    steps: [
      'Choose the connection and the capacitors $C_1$ and $C_2$. Turn the switch to “Meter” and enter the reading of the capacitance meter.',
      'Turn the switch to “Supply”. The capacitors charge. Read voltmeters $V_1$ and $V_2$ through the magnifiers and enter the readings.',
      'Record the result. Compare the measured capacitance in the table with the value from the formula.',
      'Repeat for the series and parallel connections with several pairs of capacitors.',
    ],
    questions: [
      'Why is the total capacitance in series smaller than the smallest capacitance?',
      'In series, does the smaller capacitor take more or less of the voltage? Do your readings give $U_1 + U_2 = U$?',
      'A $2$ µF and a $6$ µF capacitor are connected in series to $12$ V. What is the voltage on each?',
      'If a capacitor can only stand a limited voltage, how can a series connection help?',
    ],
  },
};

const W = 900, H = 460;
const SV: B.Scale = { max: 12, minor: 0.2, major: 2 };
type Pos = 'meter' | 'supply';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Конденсаторлар, ток көзі, ауыстырып-қосқыш, сыйымдылық өлшегіш және екі вольтметр', conn: 'Жалғау', single: 'Бір конденсатор', series: 'Тізбектей', parallel: 'Параллель', C1: 'Конденсатор C₁', C2: 'Конденсатор C₂', U: 'Ток көзінің кернеуі U', pos: 'Ауыстырып-қосқыш', meter: 'Өлшегіш', supply: 'Ток көзі', eC: 'Өлшегіш көрсетуі C', eU: 'V₁ вольтметрінің көрсетуі', eU2: 'V₂ вольтметрінің көрсетуі', uF: 'мкФ', V: 'В', zoom: 'Ұлғайтқыш', need: 'Көрсетулерді енгізіңіз: өлшегіш, V₁ және V₂ (бір конденсаторда V₂ қажет емес).', ok: 'Дұрыс!', bad: (s: string) => `Қате. Дұрыс мәндер: ${s}.`, col: { n: '№', k: 'Жалғау', C1: 'C₁, мкФ', C2: 'C₂, мкФ', C: 'C, мкФ', Ct: 'C (есеп), мкФ', U: 'U, В', U1: 'U₁, В', U2: 'U₂, В', q: 'q = CU, мкКл', ch: 'Тексеру' }, src: 'Ток көзі' },
      { scene: 'Capacitors, a power supply, a two-way switch, a capacitance meter and two voltmeters', conn: 'Connection', single: 'One capacitor', series: 'In series', parallel: 'In parallel', C1: 'Capacitor C₁', C2: 'Capacitor C₂', U: 'Supply voltage U', pos: 'Switch', meter: 'Meter', supply: 'Supply', eC: 'Meter reading C', eU: 'Voltmeter V₁ reading', eU2: 'Voltmeter V₂ reading', uF: 'µF', V: 'V', zoom: 'Magnifier', need: 'Enter the readings: the meter, V₁ and V₂ (V₂ is not needed with one capacitor).', ok: 'Correct!', bad: (s: string) => `Wrong. The right values are ${s}.`, col: { n: 'No.', k: 'Connection', C1: 'C₁, µF', C2: 'C₂, µF', C: 'C, µF', Ct: 'C (calc.), µF', U: 'U, V', U1: 'U₁, V', U2: 'U₂, V', q: 'q = CU, µC', ch: 'Check' }, src: 'Power supply' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let conn: Conn = 'series', C1 = 2, C2 = 6, U = 12, pos: Pos = 'meter', u1 = 0, u2 = 0;
    const names: Record<Conn, string> = { single: S.single, series: S.series, parallel: S.parallel };
    const clear = () => { cE.clear(); uE.clear(); u2E.clear(); };
    const kS = c.select<Conn>({ label: S.conn, options: (['series', 'parallel', 'single'] as Conn[]).map((v) => ({ value: v, text: names[v] })), value: conn, onChange: (v) => { conn = v; clear(); } });
    const opts = CAPS.map((v) => ({ value: String(v), text: `${v} ${S.uF}` }));
    const c1S = c.select<string>({ label: S.C1, options: opts, value: String(C1), onChange: (v) => { C1 = Number(v); clear(); } });
    const c2S = c.select<string>({ label: S.C2, options: opts, value: String(C2), onChange: (v) => { C2 = Number(v); clear(); } });
    const uS = c.slider({ label: S.U, unit: S.V, min: 2, max: 12, step: 1, value: U, onInput: (v) => { U = v; uE.clear(); u2E.clear(); } });
    const pS = c.select<Pos>({ label: S.pos, options: [{ value: 'meter', text: S.meter }, { value: 'supply', text: S.supply }], value: pos, onChange: (v) => { pos = v; } });
    const cE = c.entry({ label: S.eC, unit: S.uF }), uE = c.entry({ label: S.eU, unit: S.V }), u2E = c.entry({ label: S.eU2, unit: S.V });
    type Row = { conn: Conn; C1: number; C2: number; C: number; U: number; U1: number; U2: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const cv = cE.read(), uv = uE.read(), u2 = conn === 'single' ? 0 : u2E.read();
      if (cv === null || uv === null || u2 === null) { c.msg.say(S.need); return; }
      const Ct = total(conn, C1, C2), [U1, U2] = voltages(conn, C1, C2, U);
      const ok = B.readOk(cv, Math.round(Ct * 100) / 100, 0.01) && B.readOk(uv, U1, SV.minor) && B.readOk(u2, U2, SV.minor);
      table.add({ conn, C1, C2, C: cv, U, U1: uv, U2: u2, ok });
      c.msg.say(ok ? S.ok : S.bad(`C = ${c.n(Ct, 2)} ${S.uF}, U₁ = ${c.n(kit.toDivision(U1, SV.minor), 1)} ${S.V}${conn === 'single' ? '' : `, U₂ = ${c.n(kit.toDivision(U2, SV.minor), 1)} ${S.V}`}`));
      c.result({ connection: conn, C1, C2, C: cv, U, U1: uv, q: charge(cv, U) });
    }, 'pri');
    c.panel(c.group('', kS.el, c1S.el, c2S.el, uS.el, pS.el), c.group('', cE.el, uE.el, u2E.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => names[r.conn] },
      { head: S.col.C1, cell: (r) => String(r.C1) },
      { head: S.col.C2, cell: (r) => (r.conn === 'single' ? '—' : String(r.C2)) },
      { head: S.col.C, cell: (r) => c.n(r.C, 2) },
      { head: S.col.Ct, cell: (r) => c.n(total(r.conn, r.C1, r.C2), 2) },
      { head: S.col.U, cell: (r) => c.n(r.U, 0) },
      { head: S.col.U1, cell: (r) => c.n(r.U1, 1) },
      { head: S.col.U2, cell: (r) => (r.conn === 'single' ? '—' : c.n(r.U2, 1)) },
      { head: S.col.q, cell: (r) => c.n(charge(r.C, r.U), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const L: B.Pt = [200, 190], R: B.Pt = [420, 190];
    const lbl = (C: number, i: number) => `C${i === 1 ? '₁' : '₂'} = ${C} ${S.uF}`;
    const vm = (x1: number, x2: number, y: number, yTo: number, letter: string) => {
      B.wire(ctx, [[x1, yTo], [x1, y], [x1 + 8, y]]); B.wire(ctx, [[x2 - 8, y], [x2, y], [x2, yTo]]);
      B.meterSym(ctx, x1 + 8, y, x2 - 8, y, letter);
      B.node(ctx, x1, yTo); B.node(ctx, x2, yTo);
    };
    c.view3d(() => ({ conn, C1, C2, U, pos, u1, u2 }));
    c.loop((dt) => {
      const [t1, t2] = pos === 'supply' ? voltages(conn, C1, C2, U) : [0, 0];
      u1 += (t1 - u1) * Math.min(1, dt * 4); u2 += (t2 - u2) * Math.min(1, dt * 4);
      st.begin();
      kit.box(ctx, 14, 14, 450, 432, '#fff', D.rule, 8);
      // network
      if (conn === 'series') {
        J.capSym(ctx, L[0], 190, 310, 190, lbl(C1, 1), 1); J.capSym(ctx, 310, 190, R[0], 190, lbl(C2, 2), 1);
        vm(225, 295, 120, 190, 'V₁'); vm(335, 405, 120, 190, 'V₂');
      } else if (conn === 'parallel') {
        B.wire(ctx, [[200, 150], [200, 230]]); B.wire(ctx, [[420, 150], [420, 230]]); B.node(ctx, 200, 190); B.node(ctx, 420, 190);
        J.capSym(ctx, 200, 150, 420, 150, lbl(C1, 1), -1); J.capSym(ctx, 200, 230, 420, 230, lbl(C2, 2), 1);
        vm(240, 380, 90, 150, 'V₁'); vm(240, 380, 300, 230, 'V₂');
      } else {
        J.capSym(ctx, L[0], 190, R[0], 190, lbl(C1, 1), 1);
        vm(260, 360, 120, 190, 'V₁');
      }
      // two-way switch, supply and meter
      B.wire(ctx, [[R[0], 190], [R[0], 400], [60, 400], [60, 340]]);
      B.cell(ctx, 60, 340, 60, 150, { plusFirst: false });
      kit.txt(ctx, `${c.n(U, 0)} ${S.V}`, 50, 262, { size: 13, align: 'right' });
      B.wire(ctx, [[60, 150], [150, 150]]);
      B.wire(ctx, [[150, 230], [120, 230], [120, 270]]); B.meterSym(ctx, 120, 270, 120, 340, 'C'); B.wire(ctx, [[120, 340], [120, 400]]); B.node(ctx, 120, 400);
      kit.circle(ctx, 150, 150, 3.5, '#fff', D.ink, 1.5); kit.circle(ctx, 150, 230, 3.5, '#fff', D.ink, 1.5);
      kit.line(ctx, L[0], 190, 150, pos === 'supply' ? 150 : 230, D.ink, 2.5); kit.circle(ctx, L[0], 190, 3.5, D.ink, null);
      kit.txt(ctx, S.supply, 150, 134, { size: 11, color: D.mute }); kit.txt(ctx, S.meter, 158, 248, { size: 11, align: 'left', color: D.mute });
      // instruments
      Q.meterZ(ctx, { x: 480, y: 14, w: 196, h: 160 }, u1, SV, { letter: 'V₁', unit: S.V, lang: c.lang }, [480, 196, 196, 76], S.zoom);
      Q.meterZ(ctx, { x: 690, y: 14, w: 196, h: 160 }, u2, SV, { letter: 'V₂', unit: S.V, lang: c.lang }, [690, 196, 196, 76], S.zoom);
      const reading = pos === 'meter' ? c.n(total(conn, C1, C2), 2) : '- - -';
      Q.dmm(ctx, 740, 280, reading, S.uF, 'C');
      kit.box(ctx, 500, 300, 200, 110, '#eceef2', D.line, 6);
      kit.txt(ctx, S.src, 600, 318, { size: 11, color: D.mute });
      kit.box(ctx, 540, 334, 120, 36, '#22303a', null, 4);
      kit.txt(ctx, `${c.n(U, 1)} ${S.V}`, 600, 352, { size: 18, weight: 700, color: '#7ef2a8' });
      kit.circle(ctx, 530, 392, 6, D.red, D.ink, 1); kit.circle(ctx, 670, 392, 6, '#2f3440', D.ink, 1);
    });
    c.msg.say(c.t('Алдымен сыйымдылықты өлшеңіз, содан кейін ауыстырып-қосқышты ток көзіне қойыңыз.', 'First measure the capacitance, then turn the switch to the supply.'));
  },
});
