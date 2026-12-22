/** 9.3B-4 Free and forced oscillations of a load on a spring driven by a motor; the resonance curve A(ν). */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as M from '../_lib/QA-M';
import { amplitude, steady, betaOf, step, F0, DRIVE, QS } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Серіппедегі жүктің еркін және еріксіз тербелістерін бақылау, еріксіз тербелістер амплитудасының сыртқы күш жиілігіне тәуелділігін өлшеп, резонанс құбылысын зерттеу.',
    equipment: ['Серіппеге ілінген жүк', 'Жиілігі реттелетін электр қозғалтқышы (эксцентригі бар)', 'Сызғыш (шкала)', 'Әр түрлі өшу беретін қалақшалар'],
    theory: [
      'Еркін тербелістер жүйені тепе-теңдіктен шығарып, өз еркіне жібергенде пайда болады. Олардың жиілігі — жүйенің меншікті жиілігі: $$ν_0 = 1/{2π}√{k/m}$$ Үйкеліс болғандықтан еркін тербелістер өшеді.',
      'Еріксіз тербелістер периодты сыртқы күштің әсерінен болады. Орныққан еріксіз тербелістердің жиілігі сыртқы күштің жиілігіне $ν$ тең.',
      'Сыртқы күштің жиілігі меншікті жиілікке жақындағанда амплитуда күрт өседі. Бұл — резонанс: $ν ≈ ν_0$. Өшу аз болған сайын резонанстық амплитуда үлкен, ал резонанс қисығы жіңішке болады.',
      'Жүктің көрсеткіші қозғалғанда шкаладағы екі қызыл белгі оның шеткі орындарын көрсетеді. Шкала жоғарыдан төмен қарай өседі: жоғарғы белгі $x_{min}$, төменгі белгі $x_{max}$. Амплитуда: $$A = {x_{max} - x_{min}}/2$$',
    ],
    steps: [
      '«Еркін тербелістер» режимінде жүкті тартып жіберіп, тербелістің өшуін және периодын графиктен бақылаңыз.',
      '«Еріксіз тербелістер» режиміне ауысып, өшуді және қозғалтқыш жиілігін $ν$ таңдаңыз.',
      'Тербелістер орныққанша күтіңіз (немесе «Орныққан режимге өту» батырмасын басыңыз). Ұлғайтқыштар арқылы екі белгіні $x_{min}$ және $x_{max}$ ($0,5$ см дәлдікпен) оқып жазыңыз.',
      '«Кестеге жазу» батырмасын басыңыз: кестеде $A$ есептеледі. $0,3$–$2$ Гц аралығында әр түрлі жиіліктер үшін қайталаңыз, резонанс маңында жиі өлшеңіз.',
      'Басқа өшу үшін резонанс қисығын салып, салыстырыңыз.',
    ],
    questions: [
      'Қандай жиілікте амплитуда ең үлкен болды? Оны меншікті жиілікпен салыстырыңыз.',
      'Өшу артқанда резонанс қисығы қалай өзгерді?',
      'Жиілік өте аз және өте үлкен болғанда жүк қозғалтқышқа қатысты қалай қозғалады?',
      'Резонанстың пайдалы және зиянды мысалдарын келтіріңіз.',
    ],
  },
  en: {
    aim: 'To watch free and forced oscillations of a load on a spring, measure how the amplitude of forced oscillations depends on the driving frequency, and study resonance.',
    equipment: ['A load on a spring', 'An electric motor with an eccentric and adjustable frequency', 'A ruler (scale)', 'Vanes that give different damping'],
    theory: [
      'Free oscillations happen when a system is moved from equilibrium and left alone. Their frequency is the natural frequency of the system: $$ν_0 = 1/{2π}√{k/m}$$ Because of friction, free oscillations die away.',
      'Forced oscillations are caused by a periodic external force. Once they settle, their frequency equals the frequency of the force $ν$.',
      'When the driving frequency comes close to the natural frequency, the amplitude grows sharply. This is resonance: $ν ≈ ν_0$. The weaker the damping, the higher and narrower the resonance curve.',
      'Two red markers on the scale show the extreme positions of the pointer of the load. The scale grows downwards: the upper marker is $x_{min}$, the lower one is $x_{max}$. The amplitude is $$A = {x_{max} - x_{min}}/2$$',
    ],
    steps: [
      'In "Free oscillations" pull the load and release it; watch on the graph how the oscillations die away and what their period is.',
      'Switch to "Forced oscillations" and choose the damping and the motor frequency $ν$.',
      'Wait until the oscillations settle (or press "Skip to the steady state"). Read the two markers $x_{min}$ and $x_{max}$ through the magnifiers (to $0.5$ cm) and enter them.',
      'Press "Record in the table": it works out $A$. Repeat for frequencies from $0.3$ to $2$ Hz, more often near the resonance.',
      'Draw the resonance curve for another damping and compare.',
    ],
    questions: [
      'At what frequency was the amplitude largest? Compare it with the natural frequency.',
      'How did the resonance curve change with stronger damping?',
      'How does the load move compared with the motor at very low and at very high frequencies?',
      'Give useful and harmful examples of resonance.',
    ],
  },
};

const W = 900, H = 470, CX = 250, YEQ = 290, PX = 12, SX = 330, TR = [480, 40, 400, 170] as const;
const COLORS = ['#2f6fdf', '#2b8a3e', '#d9480f'];
type Mode = 'forced' | 'free';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Қозғалтқыш тербелтетін серіппедегі жүк, шкала, тербеліс графигі', mode: 'Режим', modes: { forced: 'Еріксіз тербелістер', free: 'Еркін тербелістер' }, q: 'Өшу', qs: ['әлсіз', 'орташа', 'күшті'], f: 'Қозғалтқыш жиілігі ν', pull: 'Жүкті тартып жіберу', skip: 'Орныққан режимге өту', x1: 'Жоғарғы белгі x_min', x2: 'Төменгі белгі x_max', need: 'Еріксіз тербелістер режимінде екі белгінің көрсетуін см-мен жазыңыз.', ok: (a: string) => `Дұрыс оқылды! A = ${a} см.`, bad: (a: string, b: string) => `Белгілер дұрыс оқылмады: x_min ≈ ${a} см, x_max ≈ ${b} см.`, unsteady: (a: string) => `Оқу дұрыс, бірақ тербеліс әлі орнықпаған (орныққанда A ≈ ${a} см). Күтіп, қайта өлшеңіз.`, up: 'жоғарғы белгі', down: 'төменгі белгі', info: 'Қозғалтқыш', motor: 'қозғалтқыш', load: 'жүк', lens: 'Ұлғайтқыш', tr: 'Соңғы 5 с (бір тор — 1 с)', col: { n: '№', q: 'Өшу', f: 'ν, Гц', x1: 'x_min, см', x2: 'x_max, см', A: 'A, см', ch: 'Тексеру' }, chart: 'Резонанс қисығы: амплитуданың жиілікке тәуелділігі' },
      { scene: 'A load on a spring driven by a motor, a scale and a graph of the motion', mode: 'Mode', modes: { forced: 'Forced oscillations', free: 'Free oscillations' }, q: 'Damping', qs: ['weak', 'medium', 'strong'], f: 'Motor frequency ν', pull: 'Pull and release the load', skip: 'Skip to the steady state', x1: 'Upper marker x_min', x2: 'Lower marker x_max', need: 'In forced oscillations, enter both marker readings in cm.', ok: (a: string) => `Read correctly! A = ${a} cm.`, bad: (a: string, b: string) => `The markers are misread: x_min ≈ ${a} cm, x_max ≈ ${b} cm.`, unsteady: (a: string) => `Read correctly, but the oscillations have not settled yet (when steady, A ≈ ${a} cm). Wait and measure again.`, up: 'upper marker', down: 'lower marker', info: 'Motor', motor: 'motor', load: 'load', lens: 'Magnifier', tr: 'Last 5 s (one square is 1 s)', col: { n: 'No.', q: 'Damping', f: 'ν, Hz', x1: 'x_min, cm', x2: 'x_max, cm', A: 'A, cm', ch: 'Check' }, chart: 'Resonance curve: amplitude against frequency' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, Hz = c.t('Гц', 'Hz'), cmU = c.t('см', 'cm');
    const w0 = 2 * Math.PI * F0;
    let mode: Mode = 'forced', qi = 0, f = 0.6, s = { x: 0, v: 0, t: 0 };
    let buf: [number, number, number][] = [];
    const beta = () => betaOf(w0, QS[qi]);
    const opts = () => ({ w0, beta: beta(), a: DRIVE, w: 2 * Math.PI * f, drive: mode === 'forced' });
    const restart = () => { buf = []; };
    const mSel = c.select<Mode>({ label: S.mode, options: (['forced', 'free'] as Mode[]).map((m) => ({ value: m, text: S.modes[m] })), value: mode, onChange: (v) => { mode = v; restart(); } });
    const qSel = c.select<string>({ label: S.q, options: QS.map((q, i) => ({ value: String(i), text: `${S.qs[i]} (Q = ${q})` })), value: '0', onChange: (v) => { qi = Number(v); restart(); } });
    const fS = c.slider({ label: S.f, unit: Hz, min: 0.3, max: 2, step: 0.02, value: f, digits: 2, onInput: (v) => { f = v; restart(); } });
    const pullB = c.button(S.pull, () => { s.x = 6; s.v = 0; restart(); });
    const skipB = c.button(S.skip, () => {
      if (mode === 'free') { s.x = 0; s.v = 0; } else { const q = steady(DRIVE, w0, beta(), 2 * Math.PI * f, s.t); s.x = q.x; s.v = q.v; }
      restart();
    });
    const e1 = c.entry({ label: S.x1, unit: cmU }), e2 = c.entry({ label: S.x2, unit: cmU });
    let rHi = 12, rLo = 12;
    type Row = { qi: number; f: number; x1: number; x2: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const x1 = e1.read(), x2 = e2.read();
      if (x1 === null || x2 === null || x2 < x1 || mode !== 'forced') { c.msg.say(S.need); return; }
      const ok = M.withinHalf(x1, rHi, 0.5) && M.withinHalf(x2, rLo, 0.5), A = (x2 - x1) / 2;
      const At = amplitude(DRIVE, w0, beta(), 2 * Math.PI * f), steadyOk = Math.abs(A - At) <= Math.max(0.3, 0.06 * At);
      table.add({ qi, f, x1, x2, ok: ok && steadyOk });
      pts[qi].points.push([f, A]); pts[qi].points.sort((a, b) => a[0] - b[0]);
      if (!curves[qi].points.length) for (let x = 0.3; x <= 2.0001; x += 0.01) curves[qi].points.push([x, amplitude(DRIVE, w0, beta(), 2 * Math.PI * x)]);
      chart.draw();
      c.msg.say(!ok ? S.bad(c.n(rHi, 1), c.n(rLo, 1)) : steadyOk ? S.ok(c.n(A, 2)) : S.unsteady(c.n(At, 1)));
      c.result({ Q: QS[qi], f_Hz: f, xmin_cm: x1, xmax_cm: x2, A_cm: A });
    }, 'pri');
    c.panel(c.group('', mSel.el, qSel.el, fS.el, c.acts(pullB, skipB)), c.group('', e1.el, e2.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.q, cell: (r) => `${S.qs[r.qi]} (Q = ${QS[r.qi]})` },
      { head: S.col.f, cell: (r) => c.n(r.f, 2) },
      { head: S.col.x1, cell: (r) => c.n(r.x1, 1) },
      { head: S.col.x2, cell: (r) => c.n(r.x2, 1) },
      { head: S.col.A, cell: (r) => c.n((r.x2 - r.x1) / 2, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('ν, Гц', 'ν, Hz'), yLabel: c.t('A, см', 'A, cm'), x: [0.3, 2], y: [0, 11], legend: true });
    const curves = QS.map((_, i) => chart.add({ name: '', color: COLORS[i], points: [], dash: [5, 4] }));
    const pts = QS.map((q, i) => chart.add({ name: `Q = ${q}`, color: COLORS[i], points: [], dots: true }));

    const scaleY = (y: number) => YEQ - 144 + y; // scale reading 0…24 cm from the top
    const sceneScale = (hi: number, lo: number) => {
      kit.line(ctx, SX + 19, 42, SX + 19, YEQ - 152, D.metalDark, 2.5);
      kit.box(ctx, SX - 4, YEQ - 152, 46, 304, '#fff7d6', D.woodDark, 2);
      kit.scale(ctx, { x: SX, y: scaleY(0), from: 0, to: 24, px: PX, minor: 0.5, major: 2, vertical: true, down: true, side: 1, tick: 10, size: 10 });
      for (const y of [hi, lo]) { ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(SX - 1, y); ctx.lineTo(SX - 10, y - 5); ctx.lineTo(SX - 10, y + 5); ctx.closePath(); ctx.fill(); }
    };

    c.view3d(() => ({ mode, Q: QS[qi], f, x: s.x, t: s.t, w0, beta: beta() }));
    c.loop((dt) => {
      step(s, dt, opts());
      const wd = 2 * Math.PI * f, yd = mode === 'forced' ? DRIVE * Math.cos(wd * s.t) : 0;
      buf.push([s.t, s.x, yd]);
      while (buf.length && buf[0][0] < s.t - 5) buf.shift();
      const win = Math.max(1.5, 1.2 / f);
      let xmax = -1e9, xmin = 1e9;
      for (const [t, x] of buf) if (t >= s.t - win) { xmax = Math.max(xmax, x); xmin = Math.min(xmin, x); }
      st.begin();
      // beam, motor with an eccentric, rod
      kit.box(ctx, 120, 30, 280, 12, '#c3c7cf', D.metalDark, 2);
      kit.circle(ctx, CX, 64, 20, '#dee2e6', D.line, 1.5);
      const ph = mode === 'forced' ? wd * s.t : 0, pin: [number, number] = [CX + DRIVE * PX * Math.sin(ph), 64 + DRIVE * PX * Math.cos(ph)];
      kit.circle(ctx, pin[0], pin[1], 3, D.ink, null);
      const sy = 108 + yd * PX;
      kit.line(ctx, pin[0], pin[1], CX, sy, D.metalDark, 3);
      kit.box(ctx, CX - 12, sy - 4, 24, 8, D.metalDark, null, 2);
      kit.txt(ctx, `${S.motor}: ${mode === 'forced' ? `${c.n(f, 2)} ${Hz}` : '—'}`, CX + 30, 64, { size: 12, align: 'left', color: D.mute });
      // spring and load (x down is positive)
      const ly = YEQ + kit.clamp(s.x, -12, 11.5) * PX;
      kit.spring(ctx, CX, sy + 4, CX, ly - 20, 14, 18);
      kit.box(ctx, CX - 24, ly - 20, 48, 40, '#868e96', D.line, 4);
      kit.box(ctx, CX - 34, ly + 4, 68, 4, '#adb5bd', null, 1);
      kit.line(ctx, CX + 24, ly, SX - 2, ly, D.ink, 1.5);
      const hi = scaleY(144 + xmin * PX), lo = scaleY(144 + xmax * PX);
      sceneScale(hi, lo);
      rHi = 12 + xmin; rLo = 12 + xmax;
      // magnifiers on the two markers
      const zs = (y: number, v: number, lab: string, x: number) => M.zoomScale(ctx, [x, 262, 118, 168], { value: v, span: 3, minor: 0.5, major: 1, fmt: (q) => c.n(q, 0), vertical: true, unit: cmU, label: lab, spot: [SX - 12, y - 12, 50, 24], min: 0, max: 24 });
      zs(hi, rHi, S.up, 480); zs(lo, rLo, S.down, 616);
      // trace of the last 5 s, both on the same scale (cm)
      const [tx, ty, tw, th] = TR;
      kit.box(ctx, tx, ty, tw, th, '#fbfcfd', D.line, 4);
      for (let k = 1; k < 5; k++) kit.line(ctx, tx + (k * tw) / 5, ty, tx + (k * tw) / 5, ty + th, D.rule, 1);
      kit.line(ctx, tx, ty + th / 2, tx + tw, ty + th / 2, D.rule, 1);
      const kk = (th / 2 - 6) / 12;
      const plot = (i: 1 | 2, col: string) => {
        ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
        buf.forEach((p, j) => { const X = tx + tw - ((s.t - p[0]) / 5) * tw, Y = ty + th / 2 + kit.clamp(p[i] * kk, -th / 2 + 2, th / 2 - 2); j ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
        ctx.stroke();
      };
      if (mode === 'forced') plot(2, D.mute);
      plot(1, '#2f6fdf');
      kit.txt(ctx, S.tr, tx, ty + th + 12, { size: 11, color: D.mute, align: 'left' });
      kit.txt(ctx, `— ${S.load}`, tx + tw, ty + th + 12, { size: 11, color: '#2f6fdf', align: 'right' });
      if (mode === 'forced') kit.txt(ctx, `— ${S.motor}`, tx + tw - 70, ty + th + 12, { size: 11, color: D.mute, align: 'right' });
      kit.box(ctx, 752, 262, 128, 168, '#fbfcfd', D.rule, 8);
      kit.txt(ctx, S.info, 762, 276, { size: 11, color: D.mute, align: 'left' });
      E.lcd(ctx, 816, 316, 108, mode === 'forced' ? `${c.n(f, 2)} ${Hz}` : '—', { size: 17 });
      kit.txt(ctx, `a = ${c.n(DRIVE, 1)} ${cmU}`, 816, 352, { size: 12, color: D.mute });
      kit.txt(ctx, `${S.q}:`, 816, 382, { size: 12, color: D.mute });
      kit.txt(ctx, `${S.qs[qi]} (Q = ${QS[qi]})`, 816, 402, { size: 12, weight: 600 });
    });
    c.msg.say(c.t('Қозғалтқыш жиілігін өзгертіп, тербелістер орныққанда амплитуданы өлшеңіз.', 'Change the motor frequency and measure the amplitude once the oscillations settle.'));
  },
});
