/** 8.5-7 Power of two different lamps connected in series and in parallel: read U and I, work out P = UI. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import { meterPairZ } from '../_lib/QA-J';
import { bar } from '../_lib/QA-G';
import { LAMPS, series, parallel, power, resistance } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Номиналды қуаттары әр түрлі екі шамды тізбектей және параллель жалғағанда олардың тұтынатын қуатын өлшеп, салыстыру.',
    equipment: ['Ток көзі ($6$ В)', 'L1 шамы ($6$ В; $3$ Вт) және L2 шамы ($6$ В; $1,2$ Вт)', 'Амперметр ($0$–$0,6$ А)', 'Вольтметр ($0$–$6$ В)', 'Кілт, жалғағыш сымдар'],
    theory: [
      'Шамның тұтынатын қуаты: $$P = UI = I^2 R = {U^2}/R$$',
      'Тізбектей жалғағанда шамдардан бірдей ток өтеді, сондықтан кедергісі үлкен шамның қуаты үлкен: $P = I^2 R$. Номиналды қуаты аз шамның кедергісі үлкен: $$R = {U_"ном"^2}/{P_"ном"}$$',
      'Параллель жалғағанда шамдардың кернеуі бірдей, сондықтан кедергісі кіші шамның қуаты үлкен: $P = {U^2}/R$.',
      'Қызған қылдың кедергісі суық қылдың кедергісінен әлдеқайда үлкен, сондықтан $R = U/I$ кернеу өскен сайын артады.',
    ],
    steps: [
      'Жалғау тәсілін таңдап, кілтті тұйықтаңыз. Шамдардың жарықтығын салыстырыңыз.',
      'Өлшенетін шамды таңдаңыз: амперметр оның тогын, вольтметр оның кернеуін көрсетеді.',
      'Амперметр мен вольтметрдің көрсетулерін оқып енгізіңіз және кестеге жазыңыз. Екінші шам үшін қайталаңыз.',
      'Екінші жалғау тәсілі үшін өлшеулерді қайталаңыз. Кестеде $P = UI$ және $R = U/I$ есептеледі.',
    ],
    questions: [
      'Тізбектей жалғағанда қай шам жарығырақ жанады? Неге?',
      'Параллель жалғағанда қай шам жарығырақ жанады? Неге?',
      'Шамдардың номиналды мәндері бойынша олардың кедергісін есептеңіз. Неге өлшенген кедергі одан өзгеше?',
      'Үйдегі электр аспаптары неге параллель жалғанады?',
    ],
  },
  en: {
    aim: 'To measure and compare the power of two lamps with different ratings when they are connected in series and in parallel.',
    equipment: ['A power supply ($6$ V)', 'Lamp L1 ($6$ V, $3$ W) and lamp L2 ($6$ V, $1.2$ W)', 'An ammeter ($0$–$0.6$ A)', 'A voltmeter ($0$–$6$ V)', 'A switch and connecting wires'],
    theory: [
      'The power taken by a lamp is $$P = UI = I^2 R = {U^2}/R$$',
      'In series the same current flows through both lamps, so the lamp with the larger resistance has the larger power: $P = I^2 R$. The lamp with the smaller rated power has the larger resistance: $$R = {U_"rated"^2}/{P_"rated"}$$',
      'In parallel both lamps have the same voltage, so the lamp with the smaller resistance has the larger power: $P = {U^2}/R$.',
      'A hot filament has a much larger resistance than a cold one, so $R = U/I$ grows with the voltage.',
    ],
    steps: [
      'Choose the connection and close the switch. Compare how brightly the lamps glow.',
      'Choose the lamp to measure: the ammeter shows its current and the voltmeter its voltage.',
      'Read the ammeter and the voltmeter, enter the readings and record them. Repeat for the other lamp.',
      'Repeat the measurements for the other connection. The table works out $P = UI$ and $R = U/I$.',
    ],
    questions: [
      'Which lamp glows more brightly in series? Why?',
      'Which lamp glows more brightly in parallel? Why?',
      'Work out the resistance of each lamp from its rating. Why is the measured resistance different?',
      'Why are the appliances in a home connected in parallel?',
    ],
  },
};

const W = 900, H = 440;
const SA: B.Scale = { max: 0.6, minor: 0.02, major: 0.1 }, SV: B.Scale = { max: 6, minor: 0.2, major: 1 };
type Mode = 'ser' | 'par';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Екі шам, амперметр, вольтметр және кілті бар тізбек сұлбасы', mode: 'Жалғау', ser: 'Тізбектей', par: 'Параллель', lamp: 'Өлшенетін шам', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', U: 'Вольтметр көрсетуі U', I: 'Амперметр көрсетуі I', zoom: 'Ұлғайтқыш', need: 'Кілтті тұйықтап, екі көрсетуді енгізіңіз.', ok: 'Дұрыс!', bad: (u: string, i: string) => `Қате. U = ${u} В, I = ${i} А.`, col: { n: '№', m: 'Жалғау', l: 'Шам', U: 'U, В', I: 'I, А', P: 'P = UI, Вт', R: 'R = U/I, Ом', ch: 'Тексеру' }, rate: ['номиналы 6 В; 3 Вт', 'номиналы 6 В; 1,2 Вт'], src: '6 В', pw: 'P = UI (сіздің өлшеулеріңіз)' },
      { scene: 'Diagram of a circuit with two lamps, an ammeter, a voltmeter and a switch', mode: 'Connection', ser: 'Series', par: 'Parallel', lamp: 'Lamp to measure', on: 'Close the switch', off: 'Open the switch', U: 'Voltmeter reading U', I: 'Ammeter reading I', zoom: 'Magnifier', need: 'Close the switch and enter both readings.', ok: 'Correct!', bad: (u: string, i: string) => `Wrong. U = ${u} V, I = ${i} A.`, col: { n: 'No.', m: 'Connection', l: 'Lamp', U: 'U, V', I: 'I, A', P: 'P = UI, W', R: 'R = U/I, Ω', ch: 'Check' }, rate: ['rated 6 V, 3 W', 'rated 6 V, 1.2 W'], src: '6 V', pw: 'P = UI (from your readings)' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Mode = 'ser', li = 0, closed = false, shownI = 0, shownU = 0;
    const last: Record<string, number> = {};
    const ph = [0, 0, 0];
    const state = () => {
      if (!closed) return { U: [0, 0], I: [0, 0] };
      if (mode === 'ser') { const s = series(); return { U: s.U, I: [s.I, s.I] }; }
      const p = parallel(); return { U: [p.U, p.U], I: p.I };
    };
    const clear = () => { uE.clear(); iE.clear(); };
    const mS = c.select<Mode>({ label: S.mode, options: [{ value: 'ser', text: S.ser }, { value: 'par', text: S.par }], value: mode, onChange: (v) => { mode = v; clear(); } });
    const lS = c.select<string>({ label: S.lamp, options: [{ value: '0', text: 'L1' }, { value: '1', text: 'L2' }], value: '0', onChange: (v) => { li = Number(v); clear(); } });
    const keyB = c.button(S.on, () => { closed = !closed; keyB.textContent = closed ? S.off : S.on; clear(); });
    const uE = c.entry({ label: S.U, unit: c.t('В', 'V') }), iE = c.entry({ label: S.I, unit: c.t('А', 'A') });
    type Row = { m: Mode; l: number; U: number; I: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const u = uE.read(), i = iE.read(), s = state();
      if (u === null || i === null || !closed) { c.msg.say(S.need); return; }
      const ok = B.readOk(u, s.U[li], SV.minor) && B.readOk(i, s.I[li], SA.minor);
      table.add({ m: mode, l: li, U: u, I: i, ok });
      last[`${mode}${li}`] = power(u, i);
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(s.U[li], SV.minor), 1), c.n(kit.toDivision(s.I[li], SA.minor), 2)));
      c.result({ connection: mode, lamp: `L${li + 1}`, U: u, I: i, P: power(u, i) });
    }, 'pri');
    c.panel(c.group('', mS.el, lS.el, c.acts(keyB)), c.group('', uE.el, iE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => S[r.m] },
      { head: S.col.l, cell: (r) => `L${r.l + 1}` },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.P, cell: (r) => c.n(power(r.U, r.I), 2) },
      { head: S.col.R, cell: (r) => (r.I > 0 ? c.n(resistance(r.U, r.I), 1) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const LX = [200, 340]; // lamp columns in parallel
    const drawSeries = (glow: number[]) => {
      if (closed) B.flow(ctx, [[60, 330], [60, 110], [400, 110], [400, 330], [60, 330]], ph[0]);
      B.cell(ctx, 60, 330, 60, 110, { n: 4, plusFirst: false, label: S.src, side: -1 });
      B.key(ctx, 60, 110, 140, 110, closed, 'K');
      B.lamp(ctx, 150, 110, 260, 110, glow[0], 'L1', -1);
      B.lamp(ctx, 260, 110, 370, 110, glow[1], 'L2', -1);
      B.wire(ctx, [[140, 110], [150, 110]]); B.wire(ctx, [[370, 110], [400, 110], [400, 190]]);
      B.meterSym(ctx, 400, 190, 400, 250, 'A');
      B.wire(ctx, [[400, 250], [400, 330], [60, 330]]);
      const a = li ? 260 : 150, b = li ? 370 : 260;
      B.wire(ctx, [[a + 12, 110], [a + 12, 60], [a + 25, 60]]); B.wire(ctx, [[b - 25, 60], [b - 12, 60], [b - 12, 110]]);
      B.meterSym(ctx, a + 25, 60, b - 25, 60, 'V');
      B.node(ctx, a + 12, 110); B.node(ctx, b - 12, 110);
    };
    const drawParallel = (glow: number[]) => {
      if (closed) {
        B.flow(ctx, [[LX[0], 330], [60, 330], [60, 110], [LX[0], 110]], ph[0] + ph[1]);
        B.flow(ctx, [[LX[0], 110], [LX[1], 110], [LX[1], 330], [LX[0], 330]], ph[1]);
        B.flow(ctx, [[LX[0], 110], [LX[0], 330]], ph[0]);
      }
      B.cell(ctx, 60, 330, 60, 110, { n: 4, plusFirst: false, label: S.src, side: -1 });
      B.key(ctx, 60, 110, 140, 110, closed, 'K');
      B.wire(ctx, [[140, 110], [LX[1], 110]]); B.wire(ctx, [[LX[1], 330], [60, 330]]);
      for (let k = 0; k < 2; k++) {
        const x = LX[k];
        B.lamp(ctx, x, 110, x, 230, glow[k], `L${k + 1}`, 1);
        if (k === li) B.meterSym(ctx, x, 250, x, 310, 'A'); else B.wire(ctx, [[x, 250], [x, 310]]);
        B.wire(ctx, [[x, 230], [x, 250]]); B.wire(ctx, [[x, 310], [x, 330]]);
      }
      const x = LX[li];
      B.wire(ctx, [[x, 130], [x + 48, 130], [x + 48, 140]]); B.wire(ctx, [[x + 48, 200], [x + 48, 214], [x, 214]]);
      B.meterSym(ctx, x + 48, 140, x + 48, 200, 'V');
      B.node(ctx, x, 130); B.node(ctx, x, 214); B.node(ctx, LX[0], 110); B.node(ctx, LX[0], 330);
    };
    c.view3d(() => ({ mode, li, closed, I: shownI, U: shownU }));
    c.loop((dt) => {
      const s = state();
      shownI += (s.I[li] - shownI) * Math.min(1, dt * 6); shownU += (s.U[li] - shownU) * Math.min(1, dt * 6);
      ph[0] += s.I[0] * 300 * dt; ph[1] += s.I[1] * 300 * dt;
      const glow = [0, 1].map((k) => Math.min(1.1, power(s.U[k], s.I[k]) / LAMPS[0].P) ** 0.6);
      st.begin();
      kit.box(ctx, 14, 14, 424, 412, '#fff', D.rule, 8);
      mode === 'ser' ? drawSeries(glow) : drawParallel(glow);
      kit.txt(ctx, mode === 'ser' ? S.ser : S.par, 226, 392, { size: 13, weight: 600, color: D.mute });
      meterPairZ(ctx, c.lang, shownI, SA, shownU, SV, { zoom: S.zoom });
      // the two lamps, and the power of each found from your own readings in series and in parallel
      kit.box(ctx, 452, 290, 430, 146, '#fbfcfd', D.rule, 8);
      kit.txt(ctx, S.pw, 866, 302, { size: 11, align: 'right', color: D.mute });
      for (let k = 0; k < 2; k++) {
        const y0 = 316 + k * 64;
        ctx.save(); ctx.beginPath(); ctx.rect(453, 291, 428, 144); ctx.clip(); B.bulb(ctx, 488, y0 + 50, glow[k]); ctx.restore();
        kit.txt(ctx, `L${k + 1}: ${S.rate[k]}`, 530, y0 - 4, { size: 11, align: 'left', color: D.ink });
        (['ser', 'par'] as Mode[]).forEach((m, j) => {
          const P = last[`${m}${k}`];
          bar(ctx, 530, y0 + 8 + j * 22, 346, S[m], P ?? 0, 3.5, P === undefined ? '—' : `${c.n(P, 2)} ${c.t('Вт', 'W')}`, m === 'ser' ? D.orange : D.ac, 84);
        });
      }
    });
    c.msg.say(c.t('Жалғау тәсілін таңдап, кілтті тұйықтаңыз.', 'Choose the connection and close the switch.'));
  },
});
