/** 9.3B-10 Free oscillations in an LC circuit: the period on an oscilloscope against Thomson's formula, and the exchange of electric and magnetic energy. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { thomson, omega, charge, current, electric, magnetic, U0, LS, CS } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тербелмелі контурдағы еркін электромагниттік тербелістерді бақылау: периодты осциллографпен өлшеп, Томсон формуласымен салыстыру; электр және магнит өрістері энергияларының бір-біріне айналуын көру.',
    equipment: ['Ток көзі ($U_0 = 10$ В)', 'Екі жақты кілт', 'Сыйымдылығы әртүрлі конденсаторлар', 'Темір өзекті катушкалар', 'Осциллограф'],
    theory: [
      'Тербелмелі контур — конденсатор мен катушкадан тұратын тұйық тізбек. Зарядталған конденсатор катушка арқылы разрядталады, катушканың өздік индукциясы токтың бірден өзгеруіне кедергі жасайды, сондықтан заряд пен ток периодты түрде өзгереді.',
      'Конденсатордың электр өрісінің энергиясы $W_C = {q^2}/{2C}$, катушканың магнит өрісінің энергиясы $W_L = {Li^2}/2$. Кедергі болмаса, толық энергия сақталады: $${q^2}/{2C} + {Li^2}/2 = {CU_0^2}/2$$',
      'Еркін тербелістердің периоды Томсон формуласымен анықталады: $$T = 2π√{LC}$$',
      'Нақты контурда сымдардың кедергісі $R$ болады, энергия жылуға айналып, тербелістер өшеді.',
    ],
    steps: [
      'Катушканы $L$ және конденсаторды $C$ таңдаңыз. Кілтті 1-жағдайға қойып, конденсаторды зарядтаңыз.',
      'Кілтті 2-жағдайға ауыстырыңыз. Конденсатордағы зарядтың, катушкадағы токтың және энергия бағандарының өзгерісін бақылаңыз (анимация баяулатылған).',
      'Осциллограф экранынан бір толық тербеліске келетін бөліктер санын санап, периодты $T$ (мс) табыңыз. «Кестеге жазу» батырмасын басыңыз.',
      'Әр катушка үшін түрлі сыйымдылықтармен қайталаңыз. Өлшенген периодты $2π√{LC}$ мәнімен салыстырыңыз.',
    ],
    questions: [
      'Конденсатордың сыйымдылығы $4$ есе артқанда период неше есе өзгерді?',
      'Ток күші қай сәтте ең үлкен? Сол сәтте конденсатордың заряды неге тең?',
      'Энергия бағандары бір периодта неше рет алмасады? Неліктен?',
      'Кедергі $R$ артқанда тербелістер неліктен тез өшеді? Энергия қайда кетеді?',
    ],
  },
  en: {
    aim: 'To observe free electromagnetic oscillations in an LC circuit: measure the period with an oscilloscope, compare it with Thomson\'s formula, and watch the energy of the electric and magnetic fields turn into each other.',
    equipment: ['A power supply ($U_0 = 10$ V)', 'A two-way switch', 'Capacitors of different capacitance', 'Coils with iron cores', 'An oscilloscope'],
    theory: [
      'An oscillating (LC) circuit is a closed circuit made of a capacitor and a coil. A charged capacitor discharges through the coil; the self-induction of the coil stops the current from changing at once, so the charge and the current change periodically.',
      'The energy of the electric field of the capacitor is $W_C = {q^2}/{2C}$, the energy of the magnetic field of the coil is $W_L = {Li^2}/2$. With no resistance the total energy is conserved: $${q^2}/{2C} + {Li^2}/2 = {CU_0^2}/2$$',
      'The period of free oscillations is given by Thomson\'s formula: $$T = 2π√{LC}$$',
      'A real circuit has a resistance $R$; energy turns into heat and the oscillations die away.',
    ],
    steps: [
      'Choose the coil $L$ and the capacitor $C$. Put the switch in position 1 to charge the capacitor.',
      'Move the switch to position 2. Watch the charge on the capacitor, the current in the coil and the energy bars change (the animation is slowed down).',
      'On the oscilloscope screen count the divisions in one full oscillation and find the period $T$ (ms). Press "Record in the table".',
      'Repeat for each coil with different capacitors. Compare the measured period with $2π√{LC}$.',
    ],
    questions: [
      'How many times did the period change when the capacitance grew $4$ times?',
      'When is the current largest? What is the charge on the capacitor at that moment?',
      'How many times per period do the energy bars swap? Why?',
      'Why do the oscillations die away faster when the resistance $R$ is larger? Where does the energy go?',
    ],
  },
};

const W = 900, H = 520, SX = 54, SY = 318, SW = 600, SH = 180, NY = 8, VD = 5;
const TDIV = [2, 5, 10, 20, 50], COLORS = ['#2f6fdf', '#d9480f', '#2b8a3e'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ток көзі, екі жақты кілт, конденсатор мен катушкадан тұратын тербелмелі контур, энергия бағандары және осциллограф', L: 'Катушка индуктивтілігі L', C: 'Конденсатор сыйымдылығы C', R: 'Контур кедергісі R', td: 'Уақыт масштабы', p1: 'Кілт → 1 (зарядтау)', p2: 'Кілт → 2 (контур)', T: 'Период T', need: 'Алдымен кілтті 2-жағдайға қойып, экраннан периодты мс-пен оқыңыз.', ok: 'Дұрыс өлшедіңіз!', bad: (v: string) => `Дәл емес: T ≈ ${v} мс. Бір толық тербелістегі бөліктерді қайта санаңыз.`, en: 'Энергия, мДж', slow: (k: string) => `Анимация ${k} есе баяулатылған`, uc: 'конденсатордағы кернеу', ic: 'ток (масштабсыз)', col: { n: '№', L: 'L, Гн', C: 'C, мкФ', R: 'R, Ом', T: 'T, мс', Tt: '2π√(LC), мс', ch: 'Тексеру' }, chart: 'Периодтың сыйымдылыққа тәуелділігі' },
      { scene: 'A power supply, a two-way switch, an LC circuit of a capacitor and a coil, energy bars and an oscilloscope', L: 'Coil inductance L', C: 'Capacitance C', R: 'Circuit resistance R', td: 'Time scale', p1: 'Switch → 1 (charge)', p2: 'Switch → 2 (circuit)', T: 'Period T', need: 'First put the switch in position 2, then read the period on the screen in ms.', ok: 'Measured correctly!', bad: (v: string) => `Too far off: T ≈ ${v} ms. Count the divisions in one full oscillation again.`, en: 'Energy, mJ', slow: (k: string) => `Animation slowed down ${k} times`, uc: 'capacitor voltage', ic: 'current (not to scale)', col: { n: 'No.', L: 'L, H', C: 'C, µF', R: 'R, Ω', T: 'T, ms', Tt: '2π√(LC), ms', ch: 'Check' }, chart: 'Period against capacitance' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, msU = c.t('мс', 'ms'), dv = c.t('бөл.', 'div');
    let li = 1, C = CS[1], R = 2, td = 10, pos: 1 | 2 = 1, ts = 0;
    const L = () => LS[li];
    const q0 = () => C * U0;
    const Tr = () => (2 * Math.PI) / omega(L(), C, R) * 1000; // ms
    const reset = () => { pos = 1; ts = 0; };
    const lSel = c.select<string>({ label: S.L, options: LS.map((q, i) => ({ value: String(i), text: `${c.n(q, 1)} ${c.t('Гн', 'H')}` })), value: String(li), onChange: (v) => { li = Number(v); reset(); } });
    const cSel = c.select<string>({ label: S.C, options: CS.map((q) => ({ value: String(q), text: `${Math.round(q * 1e6)} ${c.t('мкФ', 'µF')}` })), value: String(C), onChange: (v) => { C = Number(v); reset(); } });
    const rS = c.slider({ label: S.R, unit: c.t('Ом', 'Ω'), min: 0, max: 20, step: 1, value: R, onInput: (v) => { R = v; ts = 0; } });
    const tSel = c.select<string>({ label: S.td, options: TDIV.map((q) => ({ value: String(q), text: `${q} ${msU}/${dv}` })), value: String(td), onChange: (v) => { td = Number(v); } });
    const p1B = c.button(S.p1, reset);
    const p2B = c.button(S.p2, () => { pos = 2; ts = 0; });
    const tE = c.entry({ label: S.T, unit: msU });
    type Row = { li: number; C: number; R: number; T: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const T = tE.read();
      if (T === null || T <= 0 || pos !== 2) { c.msg.say(S.need); return; }
      const Tt = Tr(), ok = Math.abs(T - Tt) <= Math.max(td / 10, 0.03 * Tt) + kit.slack(Tt);
      table.add({ li, C, R, T, ok });
      pts[li].points.push([C * 1e6, T]); pts[li].points.sort((a, b) => a[0] - b[0]);
      if (!lines[li].points.length) for (let x = 50; x <= 850; x += 10) lines[li].points.push([x, thomson(L(), x * 1e-6) * 1000]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(Tt, 1)));
      c.result({ L_H: L(), C_uF: C * 1e6, R_Ohm: R, T_ms: T, T_thomson_ms: thomson(L(), C) * 1000 });
    }, 'pri');
    c.panel(c.group('', lSel.el, cSel.el, rS.el, c.acts(p1B, p2B)), c.group('', tSel.el, tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.L, cell: (r) => c.n(LS[r.li], 1) },
      { head: S.col.C, cell: (r) => String(Math.round(r.C * 1e6)) },
      { head: S.col.R, cell: (r) => String(r.R) },
      { head: S.col.T, cell: (r) => c.n(r.T, 1) },
      { head: S.col.Tt, cell: (r) => c.n(thomson(LS[r.li], r.C) * 1000, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('C, мкФ', 'C, µF'), yLabel: c.t('T, мс', 'T, ms'), x: [0, 850], y: [0, 200], legend: true });
    const lines = LS.map((_, i) => chart.add({ name: '', color: COLORS[i], points: [], dash: [5, 4] }));
    const pts = LS.map((q, i) => chart.add({ name: `L = ${c.n(q, 1)} ${c.t('Гн', 'H')}`, color: COLORS[i], points: [], dots: true }));

    const wire = (pts: number[][]) => { ctx.strokeStyle = D.line; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };

    c.view3d(() => ({ L: L(), C, R, pos, ts, td, T: Tr() }));
    c.loop((dt) => {
      const T = Tr() / 1000, slow = 4 / T; // one period lasts about 4 s on screen
      if (pos === 2) ts += dt / slow;
      const q = pos === 2 ? charge(q0(), L(), C, R, ts) : q0(), i = pos === 2 ? current(q0(), L(), C, R, ts) : 0;
      const imax = U0 * Math.sqrt(C / L()), qn = q / q0(), inrm = i / imax;
      st.begin();
      // circuit: battery (x 60), capacitor (x 200), coil (x 340); top wire y 60, bottom y 270
      wire([[60, 140], [60, 60], [168, 60]]); wire([[232, 60], [340, 60], [340, 110]]); wire([[340, 230], [340, 270], [60, 270], [60, 172]]);
      wire([[200, 270], [200, 182]]); wire([[200, 92], [200, 150]]);
      kit.line(ctx, 44, 146, 76, 146, D.ink, 2); kit.line(ctx, 52, 166, 68, 166, D.ink, 4);
      kit.txt(ctx, `U₀ = ${U0} ${c.t('В', 'V')}`, 68, 200, { size: 12, align: 'left' }); kit.txt(ctx, '+', 86, 142, { size: 12 });
      kit.circle(ctx, 168, 60, 4, '#fff', D.ink); kit.circle(ctx, 232, 60, 4, '#fff', D.ink); kit.circle(ctx, 200, 92, 4, D.ink, null);
      kit.line(ctx, 200, 92, pos === 1 ? 170 : 230, 63, D.ink, 3);
      kit.txt(ctx, '1', 168, 44, { size: 12, weight: 600 }); kit.txt(ctx, '2', 232, 44, { size: 12, weight: 600 });
      // capacitor plates, charges and field
      kit.box(ctx, 166, 147, 68, 5, D.ink, null, 1); kit.box(ctx, 166, 180, 68, 5, D.ink, null, 1);
      const nq = Math.round(Math.abs(qn) * 6);
      for (let k = 0; k < nq; k++) {
        const x = 172 + k * 11;
        kit.txt(ctx, qn > 0 ? '+' : '−', x, 139, { size: 12, weight: 700, color: D.red }); kit.txt(ctx, qn > 0 ? '−' : '+', x, 194, { size: 12, weight: 700, color: D.ac });
        kit.line(ctx, x, 154, x, 178, `rgba(214,69,53,${(0.25 + 0.6 * Math.abs(qn)).toFixed(2)})`, 1.2);
      }
      kit.txt(ctx, `C = ${Math.round(C * 1e6)} ${c.t('мкФ', 'µF')}`, 200, 214, { size: 12 });
      // coil with its magnetic field
      const a = Math.abs(inrm);
      if (a > 0.03) for (let k = 1; k <= 3; k++) { ctx.strokeStyle = `rgba(29,43,216,${(0.6 * a).toFixed(2)})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(340, 170, 22 + k * 14, 70 + k * 8, 0, 0, Math.PI * 2); ctx.stroke(); }
      for (let y = 114; y < 230; y += 9) { ctx.strokeStyle = 'rgba(184,116,42,0.45)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(340, y, 18, 4, 0, Math.PI, 2 * Math.PI); ctx.stroke(); }
      kit.box(ctx, 333, 104, 14, 132, '#868e96', D.metalDark, 2);
      for (let y = 114; y < 230; y += 9) { ctx.strokeStyle = '#b8742a'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(340, y, 18, 4, 0, 0, Math.PI); ctx.stroke(); }
      kit.txt(ctx, `L = ${c.n(L(), 1)} ${c.t('Гн', 'H')}`, 420, 248, { size: 12 });
      kit.txt(ctx, `R = ${R} ${c.t('Ом', 'Ω')}`, 420, 266, { size: 12, color: D.mute });
      // current arrow on the top wire (positive i flows leftwards into the upper plate)
      if (pos === 2 && a > 0.03) { const s = -Math.sign(i) * (10 + 24 * a); kit.arrow(ctx, 290 - s / 2, 48, 290 + s / 2, 48, D.orange, 2.5, 9); }
      kit.txt(ctx, `i = ${c.n(i, 3)} ${c.t('А', 'A')}`, 290, 30, { size: 12, color: D.orange });
      // energy bars
      const W0 = electric(q0(), C), px = 170 / W0, Wc = electric(q, C), Wl = magnetic(i, L());
      kit.txt(ctx, S.en, 540, 40, { size: 12, weight: 600 });
      E.bar(ctx, 470, 250, 36, Wc, px, '#e64980', 'W_C', 180); E.bar(ctx, 522, 250, 36, Wl, px, '#2f6fdf', 'W_L', 180); E.bar(ctx, 574, 250, 36, Wc + Wl, px, '#adb5bd', 'W', 180);
      [Wc, Wl, Wc + Wl].forEach((v, k) => kit.txt(ctx, c.n(v * 1000, 1), 488 + k * 52, 250 - Math.min(180, v * px) - 10, { size: 11, color: D.mute }));
      // oscilloscope: capacitor voltage from the moment of switching
      E.scopeGrid(ctx, SX, SY, SW, SH, 10, NY);
      const span = (10 * td) / 1000, shown = pos === 2 ? Math.min(1, ts / span) : 0;
      if (shown > 0) {
        E.scopeTrace(ctx, SX, SY, SW * shown, SH, NY, (u) => charge(q0(), L(), C, R, u * shown * span) / C / VD, '#2b8a3e', 2.2);
        E.scopeTrace(ctx, SX, SY, SW * shown, SH, NY, (u) => (2 * current(q0(), L(), C, R, u * shown * span)) / imax, 'rgba(217,130,43,0.7)', 1.5);
      } else E.scopeTrace(ctx, SX, SY, SW, SH, NY, () => U0 / VD, '#2b8a3e', 2.2);
      // the scope's settings and legend, to the right of the screen
      kit.box(ctx, 690, SY - 14, 190, SH + 28, '#fbfcfd', D.rule, 8);
      kit.txt(ctx, c.t('Осциллограф', 'Oscilloscope'), 702, SY + 2, { size: 11, color: D.mute, align: 'left' });
      E.lcd(ctx, 785, SY + 48, 166, `${td} ${msU}/${dv}`, { size: 15, label: c.t('уақыт бойынша', 'time') });
      E.lcd(ctx, 785, SY + 102, 166, `${VD} ${c.t('В', 'V')}/${dv}`, { size: 15, label: c.t('кернеу бойынша', 'voltage') });
      kit.line(ctx, 704, SY + 140, 724, SY + 140, '#2b8a3e', 2.5); kit.txt(ctx, S.uc, 730, SY + 140, { size: 11, align: 'left', color: D.ink });
      kit.line(ctx, 704, SY + 160, 724, SY + 160, D.orange, 2); kit.txt(ctx, S.ic, 730, SY + 160, { size: 11, align: 'left', color: D.ink });
      // readouts
      E.lcd(ctx, 770, 80, 200, `t = ${c.n(ts * 1000, 1)} ${msU}`, { size: 16, label: c.t('Кілт 2-ге қосылғаннан бергі уақыт', 'Time since switching to 2') });
      E.lcd(ctx, 770, 150, 200, `u = ${c.n(q / C, 2)} ${c.t('В', 'V')}`, { size: 16, label: S.uc });
      kit.txt(ctx, S.slow(c.n(slow, 0)), 770, 200, { size: 12, color: D.mute });
      kit.txt(ctx, `${c.t('Кілт', 'Switch')}: ${pos}`, 770, 226, { size: 13, weight: 600, color: pos === 2 ? D.green : D.mute });
    });
    c.msg.say(c.t('Конденсаторды зарядтап, кілтті 2-жағдайға ауыстырыңыз да, осциллографтан периодты өлшеңіз.', 'Charge the capacitor, move the switch to position 2 and measure the period on the oscilloscope.'));
  },
});
