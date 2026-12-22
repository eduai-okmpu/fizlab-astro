/** 7.7-5 A person's power climbing stairs: count the steps, measure one, time the climb. */
import * as kit from '../../kit';
import { G, PACE, climbHeight, climbWork, climbPower } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Адамның баспалдақпен көтерілгендегі қуатын анықтау және жүріп пен жүгіріп көтерілгендегі қуатты салыстыру.',
    equipment: ['Баспалдақ', 'Сызғыш', 'Секундомер', 'Таразы (адамның массасы)'],
    theory: [
      'Баспалдақпен көтерілгенде адам өз салмағын $h$ биіктікке көтереді: $$A = mgh$$',
      'Биіктік — бір баспалдақтың биіктігі мен баспалдақтар санының көбейтіндісі: $h = n h_1$.',
      'Қуат: $$N = A/t = {mgh}/t$$',
    ],
    steps: [
      'Өз массаңызды $m$ орнатыңыз. Сызғыштан бір баспалдақтың биіктігін $h_1$ миллиметрге дейін дәл оқыңыз.',
      'Баспалдақ санын $n$ санаңыз. Қарқынды таңдап, «Бастау» батырмасын басыңыз.',
      'Секундомерден уақытты $t$ оқыңыз. $h$, $A$, $N$ есептеп, қуатты жазыңыз.',
      'Жүріп және жүгіріп көтерілгендегі қуатты салыстырыңыз.',
    ],
    questions: [
      'Жүгіріп көтерілгенде жұмыс өзгере ме? Ал қуат ше?',
      'Сіздің қуатыңыз неше «ат күшіне» тең ($1$ ат күші $≈ 736$ Вт)?',
      'Неге бір баспалдақты емес, барлық баспалдақты өлшеу дәлірек?',
    ],
  },
  en: {
    aim: 'To find a person’s power when climbing stairs and to compare walking up with running up.',
    equipment: ['A staircase', 'A ruler', 'A stopwatch', 'Bathroom scales (for the person’s mass)'],
    theory: [
      'Climbing stairs, a person lifts their own weight through a height $h$: $$A = mgh$$',
      'The height is the height of one step times the number of steps: $h = n h_1$.',
      'The power is $$N = A/t = {mgh}/t$$',
    ],
    steps: [
      'Set your own mass $m$. Read the height of one step $h_1$ on the ruler, to the nearest millimetre.',
      'Count the steps $n$. Choose a pace and press "Start".',
      'Read the time $t$ on the stopwatch. Work out $h$, $A$ and $N$, and enter the power.',
      'Compare your power walking up and running up.',
    ],
    questions: [
      'Does the work change when you run up? And the power?',
      'How many "horsepower" is your power ($1$ horsepower $≈ 736$ W)?',
      'Why is it more accurate to measure all the steps rather than one?',
    ],
  },
};

const W = 900, H = 460, BX = 60, BY = 430, RISE_PX = 300;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Баспалдақ, сызғыш және секундомер', m: 'Массаңыз m', pace: 'Қарқын', walk: 'жүріп', run: 'жүгіріп', go: 'Бастау', next: 'Басқа баспалдақ', N: 'Қуат N', need: 'Алдымен көтеріліп, қуатты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. N ≈ ${v} Вт.`, col: { n: '№', m: 'm, кг', k: 'n', h1: 'h₁, см', h: 'h, м', t: 't, с', A: 'A, Дж', N: 'N, Вт', p: 'Қарқын', ch: 'Тексеру' }, zoom: 'Ұлғайтқыш: бір баспалдақ' },
      { scene: 'A staircase, a ruler and a stopwatch', m: 'Your mass m', pace: 'Pace', walk: 'walking', run: 'running', go: 'Start', next: 'Another staircase', N: 'Power N', need: 'First climb the stairs, then enter the power.', ok: 'Correct!', bad: (v: string) => `Wrong. N ≈ ${v} W.`, col: { n: 'No.', m: 'm, kg', k: 'n', h1: 'h₁, cm', h: 'h, m', t: 't, s', A: 'A, J', N: 'N, W', p: 'Pace', ch: 'Check' }, zoom: 'Magnifier: one step' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let m = 50, run = false, n = 16, h1 = 16.5, per = PACE.walk, prog = 0, going = false, done = false, clock = 0;
    const reset = () => { prog = 0; going = false; done = false; clock = 0; nE.clear(); };
    const newStairs = () => { n = kit.rand(12, 22, 1); h1 = kit.rand(14.5, 18, 0.1); reset(); };
    const mS = c.slider({ label: S.m, unit: c.t('кг', 'kg'), min: 30, max: 90, step: 1, value: m, onInput: (v) => { m = v; nE.clear(); } });
    const pSel = c.select<string>({ label: S.pace, options: [{ value: 'w', text: S.walk }, { value: 'r', text: S.run }], value: 'w', onChange: (v) => { run = v === 'r'; reset(); } });
    const gB = c.button(S.go, () => { reset(); per = (run ? PACE.run : PACE.walk) * kit.rand(0.92, 1.08, 0.01); going = true; });
    const xB = c.button(S.next, () => newStairs());
    const nE = c.entry({ label: S.N, unit: c.t('Вт', 'W') });
    type Row = { m: number; n: number; h1: number; t: number; N: number; run: boolean; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = nE.read();
      if (a === null || !done) { c.msg.say(S.need); return; }
      const t = Math.round(clock * 100) / 100, N = climbPower(m, n, h1, t), ok = Math.abs(a - N) <= 0.05 * N + kit.slack(N);
      table.add({ m, n, h1, t, N: a, run, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(N, 0)));
      c.result({ m, n, h1_cm: h1, t, N: a });
    }, 'pri');
    c.panel(c.group('', mS.el, pSel.el, c.acts(gB, xB)), c.group('', nE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => (r.run ? S.run : S.walk) },
      { head: S.col.m, cell: (r) => String(r.m) },
      { head: S.col.k, cell: (r) => String(r.n) },
      { head: S.col.h1, cell: (r) => c.n(r.h1, 1) },
      { head: S.col.h, cell: (r) => c.n(climbHeight(r.n, r.h1), 2) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.A, cell: (r) => c.n(climbWork(r.m, climbHeight(r.n, r.h1)), 0) },
      { head: S.col.N, cell: (r) => c.n(r.N, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    newStairs();

    const person = (x: number, y: number, phase: number) => {
      const sw = Math.sin(phase * Math.PI * 2) * 8;
      kit.line(ctx, x, y - 34, x - 6 + sw, y, D.ink, 3); kit.line(ctx, x, y - 34, x + 6 - sw, y, D.ink, 3);
      kit.line(ctx, x, y - 34, x + 2, y - 64, D.ink, 3);
      kit.line(ctx, x + 2, y - 58, x - 8 - sw, y - 40, D.ink, 2.5); kit.line(ctx, x + 2, y - 58, x + 12 + sw, y - 42, D.ink, 2.5);
      kit.circle(ctx, x + 3, y - 72, 8, '#f1c27d', D.ink, 1.5);
    };
    c.view3d(() => ({ m, run, n, h1, prog, t: clock, going, done }));
    c.loop((dt) => {
      if (going) { clock += dt; prog = Math.min(n, clock / per); if (prog >= n) { going = false; done = true; clock = n * per; } }
      st.begin();
      const rise = RISE_PX / n, run_ = Math.min(26, 440 / n);
      ctx.fillStyle = '#e9ecef'; ctx.strokeStyle = D.metalDark; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(BX, BY);
      for (let i = 0; i < n; i++) { ctx.lineTo(BX + 40 + i * run_, BY - i * rise); ctx.lineTo(BX + 40 + i * run_, BY - (i + 1) * rise); }
      ctx.lineTo(BX + 40 + n * run_ + 60, BY - n * rise); ctx.lineTo(BX + 40 + n * run_ + 60, BY); ctx.closePath(); ctx.fill(); ctx.stroke();
      const k = Math.floor(prog), f = prog - k;
      const px = prog <= 0 ? BX + 20 : BX + 40 + (k + f) * run_ - run_ / 2, py = BY - Math.min(n, k + (f > 0.5 ? 1 : 0)) * rise;
      person(Math.min(px, BX + 40 + n * run_ + 20), py, prog);
      // magnifier with one step and a ruler
      const ZX = 640, ZY = 120, ZP = 9;
      kit.box(ctx, ZX - 20, ZY - 40, 250, 260, '#fff', D.line, 8);
      kit.txt(ctx, S.zoom, ZX + 105, ZY - 24, { size: 11, color: D.mute });
      const sb = ZY + 200, stp = sb - h1 * ZP;
      ctx.fillStyle = '#e9ecef'; ctx.fillRect(ZX + 70, stp, 140, h1 * ZP);
      ctx.fillRect(ZX + 150, stp - 20, 60, 20);
      kit.line(ctx, ZX - 10, sb, ZX + 210, sb, D.metalDark, 2);
      kit.line(ctx, ZX + 70, sb, ZX + 70, stp, D.metalDark, 2); kit.line(ctx, ZX + 70, stp, ZX + 210, stp, D.metalDark, 2);
      kit.box(ctx, ZX + 34, sb - 20 * ZP, 32, 20 * ZP, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: ZX + 66, y: sb, from: 0, to: 20, px: ZP, minor: 0.1, major: 1, vertical: true, side: -1, tick: 9, size: 9, fmt: (v: number) => (v % 5 === 0 ? String(v) : '') });
      kit.txt(ctx, c.t('см', 'cm'), ZX + 50, sb - 20 * ZP - 10, { size: 10, color: D.mute });
      // stopwatch
      kit.box(ctx, 640, 380, 200, 60, '#212529', null, 10);
      kit.txt(ctx, `${c.n(clock, 2)} ${c.t('с', 's')}`, 740, 411, { size: 26, color: '#69db7c', weight: 700 });
      kit.txt(ctx, `g = ${c.n(G, 1)} ${c.t('Н/кг', 'N/kg')}`, 30, 30, { size: 13, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Баспалдақтарды санап, біреуін өлшеңіз, содан кейін «Бастау» басыңыз.', 'Count the steps, measure one, then press "Start".'));
  },
});
