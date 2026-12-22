/** 10.1E-1 A compressed spring launches a cart: compare the work of the elastic force with the cart's kinetic energy. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as G from '../_lib/H-gas';
import * as Q from '../_lib/QA-H';
import { zoom } from '../_lib/QA-A';
import { SPRINGS, MASSES, FLAG, springForce, workFromForce, launchSpeed, gateTime, kinetic } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Серіппенің серпімділік күшінің жұмысын өлшеп, оны серіппе итерген арбаның кинетикалық энергиясының өзгерісімен салыстыру.',
    equipment: ['Ауа жастықты жол және арба', 'Қатаңдығы әр түрлі үш серіппе', 'Динамометр ($10$ Н) және сызғыш', 'Фотодатчик пен электрондық секундомер, жалауша ($5$ см)'],
    theory: [
      'Серіппе $x$ шамаға сығылғанда серпімділік күші $F = kx$ болады. Серіппе түзелгенде күш $F$-тен $0$-ге дейін біркелкі кемиді, сондықтан оның жұмысы: $$A = {Fx}/2 = {kx^2}/2$$',
      'Тыныштықтағы арбаның кинетикалық энергиясының өзгерісі: $$ΔE_k = {mv^2}/2$$ мұндағы $v = d/{Δt}$ — жалауша енінің $d$ фотодатчикті жабу уақытына $Δt$ қатынасы.',
      'Кинетикалық энергия туралы теорема бойынша денеге әсер ететін күштің жұмысы оның кинетикалық энергиясының өзгерісіне тең: $A = ΔE_k$.',
    ],
    steps: [
      'Серіппе мен арбаның массасын таңдаңыз. «Сығылу x» жүгірткісімен серіппені сығыңыз да, $x$ шамасын арбаның астындағы шкаладан тексеріңіз.',
      'Сығылған серіппенің серпімділік күшін $F$ динамометрден (ұлғайтқыштан) оқып, «Серпімділік күші F» өрісіне жазыңыз.',
      '«Босату» батырмасын басыңыз. Секундомер жалаушаның фотодатчикті жабу уақытын $Δt$ көрсетеді.',
      '$v = d/{Δt}$ және $ΔE_k = {mv^2}/2$ есептеп, жазыңыз. Кестеде $A = {Fx}/2$ шығады. Тәжірибені әр түрлі $x$ үшін қайталаңыз.',
    ],
    questions: [
      'Серпімділік күшінің жұмысы мен кинетикалық энергияның өзгерісі тең болды ма? Айырмашылықтың себебі неде?',
      'Сығылуды $2$ есе арттырғанда арбаның жылдамдығы қалай өзгереді? Неге?',
      'Неге серпімділік күшінің жұмысын $A = Fx$ деп есептеуге болмайды?',
      'Жолда үйкеліс болса, $ΔE_k$ пен $A$ қалай қатынасар еді?',
    ],
  },
  en: {
    aim: 'To measure the work of the elastic force of a spring and to compare it with the change in kinetic energy of the cart the spring launches.',
    equipment: ['An air track and a cart', 'Three springs of different stiffness', 'A spring balance ($10$ N) and a ruler', 'A light gate with an electronic timer, a flag ($5$ cm)'],
    theory: [
      'A spring compressed by $x$ pushes with the elastic force $F = kx$. As it straightens, the force falls evenly from $F$ to $0$, so its work is $$A = {Fx}/2 = {kx^2}/2$$',
      'The change in kinetic energy of a cart that starts at rest is $$ΔE_k = {mv^2}/2$$ where $v = d/{Δt}$ is the width of the flag $d$ divided by the time $Δt$ it blocks the light gate.',
      'By the work–energy theorem, the work of the force on a body equals the change in its kinetic energy: $A = ΔE_k$.',
    ],
    steps: [
      'Choose the spring and the mass of the cart. Compress the spring with the "Compression x" slider and check $x$ on the scale under the cart.',
      'Read the elastic force $F$ of the compressed spring on the spring balance (in the magnifier) and enter it in the "Elastic force F" box.',
      'Press "Release". The timer shows the time $Δt$ the flag blocks the light gate.',
      'Work out $v = d/{Δt}$ and $ΔE_k = {mv^2}/2$ and enter it. The table gives $A = {Fx}/2$. Repeat for other values of $x$.',
    ],
    questions: [
      'Was the work of the elastic force equal to the change in kinetic energy? Why do they differ slightly?',
      'How does the speed of the cart change when the compression is doubled? Why?',
      'Why can the work of the elastic force not be found as $A = Fx$?',
      'If there were friction on the track, how would $ΔE_k$ compare with $A$?',
    ],
  },
};

const W = 900, H = 420, TY = 320, WALL = 70, L0 = 150, CW = 80, PXM = 1000, GATE = 680;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ауа жастықты жолдағы арба, сығылған серіппе, динамометр және фотодатчик', spring: 'Серіппе', sp: (i: number) => `№${i + 1} серіппе`, m: 'Арба массасы', x: 'Сығылу x', go: 'Босату', back: 'Қайта сығу', F: 'Серпімділік күші F', Ek: 'Кинетикалық энергия ΔEk', need: 'Алдымен арбаны босатып, F пен ΔEk мәндерін жазыңыз.', ok: 'Дұрыс!', bad: (f: string, e: string) => `Қате. F = ${f} Н, ΔEk = ${e} Дж.`, zoom: 'Ұлғайтқыш', gate: 'Фотодатчик', flag: 'd = 5 см', col: { n: '№', m: 'm, кг', x: 'x, см', F: 'F, Н', A: 'A = Fx/2, Дж', t: 'Δt, мс', E: 'ΔEk, Дж', ch: 'Тексеру' }, chart: 'Кинетикалық энергия өзгерісі мен серпімділік күші жұмысы' },
      { scene: 'A cart on an air track, a compressed spring, a spring balance and a light gate', spring: 'Spring', sp: (i: number) => `spring No. ${i + 1}`, m: 'Mass of the cart', x: 'Compression x', go: 'Release', back: 'Compress again', F: 'Elastic force F', Ek: 'Kinetic energy ΔEk', need: 'Release the cart first, then enter F and ΔEk.', ok: 'Correct!', bad: (f: string, e: string) => `Wrong. F = ${f} N, ΔEk = ${e} J.`, zoom: 'Magnifier', gate: 'Light gate', flag: 'd = 5 cm', col: { n: 'No.', m: 'm, kg', x: 'x, cm', F: 'F, N', A: 'A = Fx/2, J', t: 'Δt, ms', E: 'ΔEk, J', ch: 'Check' }, chart: 'Change in kinetic energy against work of the elastic force' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ki = 1, m = 0.4, x = 0.04, s = 0, v = 0, state: 'held' | 'run' = 'held', dt0: number | null = null, dynOff = 0;
    const k = () => SPRINGS[ki];
    const reset = () => { state = 'held'; s = -x; v = 0; dt0 = null; dynOff = 0; fE.clear(); eE.clear(); };
    const kSel = c.select<string>({ label: S.spring, options: SPRINGS.map((_, i) => ({ value: String(i), text: S.sp(i) })), value: '1', onChange: (q) => { ki = Number(q); reset(); } });
    const mSel = c.select<string>({ label: S.m, options: MASSES.map((q) => ({ value: String(q), text: `${c.n(q, 1)} ${c.t('кг', 'kg')}` })), value: '0.4', onChange: (q) => { m = Number(q); reset(); } });
    const xS = c.slider({ label: S.x, unit: c.t('см', 'cm'), min: 1, max: 6, step: 0.5, value: 4, onInput: (q) => { x = q / 100; reset(); } });
    const goB = c.button(S.go, () => { if (state === 'held') state = 'run'; });
    const backB = c.button(S.back, reset, 'ghost');
    const fE = c.entry({ label: S.F, unit: c.t('Н', 'N') }), eE = c.entry({ label: S.Ek, unit: c.t('Дж', 'J') });
    type Row = { m: number; x: number; F: number; t: number; E: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const F = fE.read(), Ek = eE.read();
      if (F === null || Ek === null || dt0 === null) { c.msg.say(S.need); return; }
      const tE = kinetic(m, FLAG / dt0), tF = springForce(k(), x);
      const ok = Math.abs(F - tF) <= 0.1 + 1e-9 + kit.slack(tF) && Math.abs(Ek - tE) <= tE * 0.03 + 0.0005 + kit.slack(tE);
      table.add({ m, x, F, t: dt0, E: Ek, ok });
      pts.points.push([workFromForce(F, x), Ek]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tF, 1), c.n(tE, 3)));
      c.result({ k: k(), m, x_cm: x * 100, F, dt_ms: dt0 * 1000, Ek });
    }, 'pri');
    c.panel(c.group('', kSel.el, mSel.el, xS.el, c.acts(goB, backB)), c.group('', fE.el, eE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => c.n(r.m, 1) },
      { head: S.col.x, cell: (r) => c.n(r.x * 100, 1) },
      { head: S.col.F, cell: (r) => c.n(r.F, 1) },
      { head: S.col.A, cell: (r) => c.n(workFromForce(r.F, r.x), 3) },
      { head: S.col.t, cell: (r) => c.n(r.t * 1000, 1) },
      { head: S.col.E, cell: (r) => c.n(r.E, 3) },
      { head: S.col.ch, cell: (r) => G.mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('A, Дж', 'A, J'), yLabel: c.t('ΔEk, Дж', 'ΔEk, J'), x: [0, 0.3], y: [0, 0.3] });
    chart.add({ name: '', color: D.mute, points: [[0, 0], [0.3, 0.3]], dash: [5, 4] });
    const pts = chart.add({ name: '', color: D.red, points: [], dots: true });
    chart.draw();
    reset();

    c.view3d(() => ({ k: k(), m, x, s, v, state, dt0 }));
    c.loop((dt) => {
      if (state === 'run') {
        for (let i = 0; i < 10; i++) {
          const h = dt / 10, a = s < 0 ? (-k() * s) / m : 0;
          v += a * h; s += v * h;
        }
        dynOff = Math.min(1, dynOff + dt * 3);
        const tail = WALL + L0 + s * PXM + CW / 2 - FLAG * PXM / 2;
        if (dt0 === null && tail > GATE) dt0 = Math.round(gateTime(FLAG, launchSpeed(k(), x, m)) * 1e4) / 1e4;
        if (WALL + L0 + s * PXM + CW > 850) { s = (850 - CW - WALL - L0) / PXM; v = 0; }
      }
      st.begin();
      E.track(ctx, 40, 870, TY);
      kit.box(ctx, 50, TY - 70, WALL - 50, 70, D.metal, D.metalDark, 2);
      const cx = WALL + L0 + s * PXM, comp = Math.max(0, -s);
      kit.spring(ctx, WALL, TY - 26, Math.min(cx, WALL + L0), TY - 26, 9, 22 - 6 * comp / 0.06, ['#2f6fdf', '#2b8a3e', D.red][ki]);
      kit.box(ctx, Math.min(cx, WALL + L0) - 4, TY - 40, 6, 28, D.metalDark, null, 2);
      E.cart(ctx, cx + CW / 2, TY, CW, 44, '#4f7cc9', `${c.n(m, 1)} ${c.t('кг', 'kg')}`);
      kit.box(ctx, cx + CW / 2 - FLAG * PXM / 2, TY - 74, FLAG * PXM, 16, '#22303a', null, 1);
      kit.txt(ctx, S.flag, cx + CW / 2, TY - 86, { size: 11, color: D.mute });
      E.gate(ctx, GATE, TY, dt0 === null && Math.abs(cx + CW / 2 - GATE) < FLAG * PXM / 2);
      kit.txt(ctx, S.gate, GATE, TY - 106, { size: 11, color: D.mute });
      // compression scale: its zero is where the cart's back face stands when the spring is free
      Q.leftScale(ctx, WALL + L0, TY + 40, 8, PXM / 100, { unit: c.t('см', 'cm') });
      if (state === 'held') kit.line(ctx, cx, TY - 2, cx, TY + 40, D.red, 1.4, [3, 3]);
      kit.txt(ctx, c.t('сығылу x', 'compression x'), WALL + L0 - 40, TY + 80, { size: 11, color: D.mute });
      if (dynOff < 1) {
        ctx.save(); ctx.globalAlpha = 1 - dynOff; ctx.translate(0, -dynOff * 120);
        const F = springForce(k(), comp);
        E.hDyn(ctx, cx + CW + 8, TY - 26, F, 10, { minor: 0.2, major: 1, len: 220, unit: c.t('Н', 'N') });
        kit.box(ctx, cx + CW + 8 + 268, TY - 40, 30, 28, '#f0c8a8', '#c49a7a', 10);
        ctx.restore();
        const xp = cx + CW + 8 + 15 + Math.min(F, 10.2) * 22;
        if (dynOff === 0) zoom(ctx, [xp - 30, TY - 46, 60, 38], [40, 34, 300, 150], () => E.hDyn(ctx, cx + CW + 8, TY - 26, F, 10, { minor: 0.2, major: 1, len: 220, unit: '' }), S.zoom);
      }
      E.lcd(ctx, 680, 62, 220, dt0 === null ? 'Δt = —' : `Δt = ${c.n(dt0 * 1000, 1)} ${c.t('мс', 'ms')}`, { label: c.t('Фотодатчиктің секундомері', 'Light-gate timer'), h: 36, size: 18 });
      kit.line(ctx, GATE, 80, GATE, TY - 120, D.mute, 1, [2, 3]);
      Q.infoCard(ctx, 400, 34, 170, [[c.t('арба', 'cart'), `m = ${c.n(m, 1)} ${c.t('кг', 'kg')}`], [c.t('жалауша', 'flag'), `d = ${c.n(FLAG * 100, 1)} ${c.t('см', 'cm')}`]]);
    });
    c.msg.say(c.t('Серіппені сығып, динамометрден F оқыңыз, сосын арбаны босатыңыз.', 'Compress the spring, read F on the spring balance, then release the cart.'));
  },
});
