/** 9.3A-2 Work of a constant force compared with the change in kinetic energy of a glider. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { work, speedAfter, kinetic, gateTime, speedFromGate, FLAG, MASSES } from './physics';
import { hBalance } from '../_lib/QA-M';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тұрақты күштің жұмысын дененің кинетикалық энергиясының өзгерісімен салыстыру.',
    equipment: ['Ауа жастықты жол', 'Жалауы бар арба (жалау ені $2$ см)', 'Динамометр', 'Оптикалық қақпа және электрондық секундомер', 'Өлшеуіш сызғыш'],
    theory: [
      'Тұрақты $F$ күш денені $s$ қашықтыққа орын ауыстырғанда атқаратын жұмыс: $$A = F s$$',
      'Кинетикалық энергия туралы теорема: денеге әсер ететін барлық күштердің жұмысы оның кинетикалық энергиясының өзгерісіне тең: $$A = {m v^2}/2 - {m v_0^2}/2$$ Арба тыныштық күйден қозғалса, $v_0 = 0$.',
      'Арбаның жылдамдығын оптикалық қақпа өлшейді: ені $d$ жалау сәулені $Δt$ уақыт жабады, сондықтан $$v = d/{Δt}$$',
    ],
    steps: [
      'Арбаның массасын, тарту күшін $F$ және жолды $s$ таңдаңыз.',
      '«Тарту» батырмасын басыңыз. Динамометр $s$ жол бойы тұрақты күшпен тартады, сосын арба қақпадан өтеді.',
      'Секундомерден $Δt$ уақытын оқып, жылдамдықты $v = d/{Δt}$ есептеңіз де, жазыңыз.',
      'Кестеде $A = Fs$ мен $ΔE_k = {mv^2}/2$ мәндерін салыстырыңыз. Тәжірибені әр түрлі $F$, $s$ және $m$ үшін қайталаңыз.',
    ],
    questions: [
      'Күштің жұмысы мен кинетикалық энергияның өзгерісі өзара қандай қатынаста?',
      'Күшті екі есе арттырсақ, арбаның жылдамдығы неше есе өседі?',
      'Үйкеліс болса, $Fs$ пен $ΔE_k$ арасындағы айырмашылық қайда кетеді?',
    ],
  },
  en: {
    aim: 'To compare the work done by a constant force with the change in the kinetic energy of a body.',
    equipment: ['An air track', 'A glider with a flag (flag width $2$ cm)', 'A spring balance', 'A light gate with an electronic timer', 'A metre rule'],
    theory: [
      'The work done by a constant force $F$ that moves a body a distance $s$ is $$A = F s$$',
      'The work–energy theorem: the work done by all forces on a body equals the change in its kinetic energy: $$A = {m v^2}/2 - {m v_0^2}/2$$ If the glider starts from rest, $v_0 = 0$.',
      'The light gate measures the speed: a flag of width $d$ blocks the beam for a time $Δt$, so $$v = d/{Δt}$$',
    ],
    steps: [
      'Choose the mass of the glider, the pulling force $F$ and the distance $s$.',
      'Press "Pull". The spring balance pulls with a constant force over the distance $s$, then the glider passes the light gate.',
      'Read the time $Δt$ on the timer, work out the speed $v = d/{Δt}$ and enter it.',
      'Compare $A = Fs$ with $ΔE_k = {mv^2}/2$ in the table. Repeat for different $F$, $s$ and $m$.',
    ],
    questions: [
      'How does the work of the force compare with the change in kinetic energy?',
      'If the force is doubled, how many times faster does the glider move?',
      'With friction, where would the difference between $Fs$ and $ΔE_k$ go?',
    ],
  },
};

const W = 900, H = 380, X0 = 70, PX = 520, TY = 230, LEN = 1.4, GAP = 0.03;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ауа жастықты жолдағы арба, динамометр, оптикалық қақпа және секундомер', m: 'Арба массасы', F: 'Тарту күші F', s: 'Жол s', pull: 'Тарту', back: 'Қайта қою', v: 'Есептелген жылдамдық v', need: 'Алдымен арбаны тартып, v жылдамдығын жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. v = d/Δt = ${v} м/с.`, gate: 'Оптикалық қақпа', timer: 'Секундомер', hand: 'қол', col: { n: '№', m: 'm, кг', F: 'F, Н', s: 's, м', A: 'A = Fs, Дж', t: 'Δt, мс', v: 'v, м/с', E: 'ΔEk = mv²/2, Дж', ch: 'Тексеру' }, chart: 'Кинетикалық энергияның өзгерісі мен жұмыс' },
      { scene: 'A glider on an air track, a spring balance, a light gate and a timer', m: 'Glider mass', F: 'Pulling force F', s: 'Distance s', pull: 'Pull', back: 'Put back', v: 'Your speed v', need: 'Pull the glider first, then enter v.', ok: 'Correct!', bad: (v: string) => `Wrong. v = d/Δt = ${v} m/s.`, gate: 'Light gate', timer: 'Timer', hand: 'hand', col: { n: 'No.', m: 'm, kg', F: 'F, N', s: 's, m', A: 'A = Fs, J', t: 'Δt, ms', v: 'v, m/s', E: 'ΔEk = mv²/2, J', ch: 'Check' }, chart: 'Change in kinetic energy against the work done' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let m = MASSES[1], F = 0.6, s = 0.6, x = 0, v = 0, phase: 'rest' | 'pull' | 'coast' | 'end' = 'rest', dtShown = 0;
    const reset = () => { x = 0; v = 0; phase = 'rest'; dtShown = 0; vE.clear(); };
    const mSel = c.select<string>({ label: S.m, options: MASSES.map((q, i) => ({ value: String(i), text: `${c.n(q, 1)} ${c.t('кг', 'kg')}` })), value: '1', onChange: (q) => { m = MASSES[Number(q)]; reset(); } });
    const fS = c.slider({ label: S.F, unit: c.t('Н', 'N'), min: 0.2, max: 2, step: 0.1, value: F, onInput: (q) => { F = q; reset(); } });
    const sS = c.slider({ label: S.s, unit: c.t('м', 'm'), min: 0.2, max: 1, step: 0.1, value: s, onInput: (q) => { s = q; reset(); } });
    const pullB = c.button(S.pull, () => { reset(); phase = 'pull'; });
    const backB = c.button(S.back, () => reset());
    const vE = c.entry({ label: S.v, unit: c.t('м/с', 'm/s') });
    type Row = { m: number; F: number; s: number; dt: number; v: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = vE.read();
      if (a === null || !dtShown) { c.msg.say(S.need); return; }
      const vt = speedFromGate(FLAG, dtShown / 1000), ok = Math.abs(a - vt) <= 0.01 * vt + 0.002 + kit.slack(vt);
      table.add({ m, F, s, dt: dtShown, v: a, ok });
      series.points.push([work(F, s), kinetic(m, a)]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(vt, 3)));
      c.result({ m, F, s, A: work(F, s), dt_ms: dtShown, v: a, dEk: kinetic(m, a) });
    }, 'pri');
    c.panel(c.group('', mSel.el, fS.el, sS.el, c.acts(pullB, backB)), c.group('', vE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => c.n(r.m, 1) },
      { head: S.col.F, cell: (r) => c.n(r.F, 1) },
      { head: S.col.s, cell: (r) => c.n(r.s, 1) },
      { head: S.col.A, cell: (r) => c.n(work(r.F, r.s), 3) },
      { head: S.col.t, cell: (r) => c.n(r.dt, 2) },
      { head: S.col.v, cell: (r) => c.n(r.v, 3) },
      { head: S.col.E, cell: (r) => c.n(kinetic(r.m, r.v), 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('A, Дж', 'A, J'), yLabel: c.t('ΔEk, Дж', 'ΔEk, J'), x: [0, 2], y: [0, 2] });
    chart.add({ name: '', color: D.mute, points: [[0, 0], [2, 2]], dash: [5, 4] });
    const series = chart.add({ name: '', color: D.ac, points: [], dots: true });
    chart.draw();

    const X = (q: number) => X0 + q * PX;
    c.view3d(() => ({ m, F, s, x, v, phase, dt: dtShown }));
    c.loop((dt) => {
      if (phase === 'pull') { v += (F / m) * dt; x += v * dt; if (x >= s) { x = s; v = speedAfter(F, s, m); phase = 'coast'; } }
      else if (phase === 'coast') {
        x += v * dt;
        if (!dtShown && x > s + GAP + FLAG) dtShown = Math.round(gateTime(FLAG, v) * 1e5) / 100;
        if (x >= LEN - 0.12) { x = LEN - 0.12; phase = 'end'; if (!dtShown) dtShown = Math.round(gateTime(FLAG, v) * 1e5) / 100; }
      }
      st.begin();
      E.track(ctx, X0 - 50, X(LEN) + 10, TY);
      // metre rule under the track
      kit.box(ctx, X0 - 8, TY + 48, LEN * PX + 16, 30, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: X0, y: TY + 48, from: 0, to: LEN, px: PX, minor: 0.01, major: 0.1, side: -1, tick: 10, size: 10, fmt: (q) => c.n(q, 1) });
      kit.line(ctx, X(s), TY + 46, X(s), TY - 6, D.red, 1.5, [4, 3]);
      kit.txt(ctx, `s = ${c.n(s, 1)} ${c.t('м', 'm')}`, X(s), TY + 92, { size: 12, color: D.red });
      // light gate just after s
      const gx = X(s + GAP), lit = x > s + GAP - FLAG / 2 && x < s + GAP + FLAG / 2;
      E.gate(ctx, gx, TY, lit);
      // glider: the flag (at x) sits in its middle
      const cx = X(x);
      E.cart(ctx, cx, TY, 80, 28 + m * 30, '#2f6fdf', `${c.n(m, 1)} ${c.t('кг', 'kg')}`);
      kit.box(ctx, cx - (FLAG * PX) / 2, TY - 70, FLAG * PX, 28, '#333', null, 1);
      // a rod on the glider carries the thread high enough for the spring balance to pass over the light gate
      const PY = TY - 120;
      kit.line(ctx, cx + 30, TY - 30, cx + 30, PY, D.metalDark, 2.5);
      if (phase === 'rest' || phase === 'pull') {
        const hook = hBalance(ctx, cx + 62, PY, F, 2, { minor: 0.05, major: 0.5, len: 120, unit: c.t('Н', 'N'), fmt: (q) => c.n(q, q % 1 ? 1 : 0) });
        kit.line(ctx, cx + 30, PY, cx + 56, PY, D.line, 1.2);
        kit.box(ctx, hook, PY - 12, 34, 24, '#f1c27d', D.line, 9);
        if (phase === 'pull') kit.arrow(ctx, cx + 62, PY - 30, cx + 62 + 30 + F * 20, PY - 30, D.red, 2.5, 9);
        if (phase === 'pull') kit.txt(ctx, 'F', cx + 66 + 30 + F * 20, PY - 30, { size: 13, weight: 700, color: D.red, align: 'left' });
      }
      // timer
      E.lcd(ctx, 790, 352, 150, dtShown ? `Δt = ${c.n(dtShown, 2)} ${c.t('мс', 'ms')}` : `Δt = —`, { label: `${S.timer} (${S.gate.toLowerCase()})` });
      kit.line(ctx, gx + 13, TY, gx + 13, TY + 30, D.line, 1, [2, 3]); kit.line(ctx, gx + 13, TY + 30, 884, TY + 30, D.line, 1, [2, 3]); kit.line(ctx, 884, TY + 30, 884, 352, D.line, 1, [2, 3]); kit.line(ctx, 884, 352, 866, 352, D.line, 1, [2, 3]);
      kit.txt(ctx, `d = ${c.n(FLAG * 100, 0)} ${c.t('см', 'cm')}`, 660, 352, { size: 12, color: D.mute });
      kit.txt(ctx, `F = ${c.n(F, 1)} ${c.t('Н', 'N')},  m = ${c.n(m, 1)} ${c.t('кг', 'kg')}`, 20, 22, { size: 14, weight: 600, align: 'left' });
    });
    c.msg.say(c.t('Күш пен жолды таңдап, «Тарту» батырмасын басыңыз.', 'Choose the force and the distance, then press "Pull".'));
  },
});
