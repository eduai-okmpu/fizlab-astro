/** 10.1C-5 The Amontons–Coulomb law: pull a block steadily with a spring balance, read the sliding friction, vary the load, the face and the surface. */
import * as kit from '../../kit';
import { BLOCK, SURFACES, FACES, normal, sliding, muFrom, pullReading } from './physics';
import { mark, plot } from '../_lib/D-mech';
import { springBalance, force } from '../_lib/QA-G';
import { magnifier } from '../_lib/QA-E';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Сырғанау үйкеліс күшінің тіректің реакция күшіне тура пропорционал екенін және жанасу ауданына тәуелсіз екенін тексеру (Кулон–Амонтон заңы), үйкеліс коэффициентін анықтау.',
    equipment: ['Ағаш білеуше ($m = 120$ г, өлшемі $12 × 6 × 3$ см)', 'Әрқайсысы $100$ г жүктер', 'Ағаш тақтай, шыны және зімпара қағазы', 'Динамометр (бөлік құны $0,1$ Н)'],
    theory: [
      'Білеушені горизонталь бет бойымен бірқалыпты сүйрегенде динамометрдің тарту күші сырғанау үйкеліс күшіне тең болады.',
      'Кулон–Амонтон заңы: сырғанау үйкеліс күші тіректің реакция күшіне тура пропорционал және жанасу ауданына тәуелсіз: $$F_"үйк" = μN, N = mg$$',
      'Үйкеліс коэффициенті $μ = F_"үйк"/N$ жанасатын беттердің материалы мен өңделуіне тәуелді.',
      'Білеуше орнынан қозғалар алдында динамометр сәл үлкен күш көрсетеді: бұл — тыныштық үйкелісінің ең үлкен мәні $F_"max" = μ_0 N$.',
    ],
    steps: [
      'Бетті және білеушенің жатқан жағын таңдаңыз. «Тарту» басыңыз.',
      'Білеуше бірқалыпты сырғанағанда динамометр көрсетуін $F$ ұлғайтқыштан оқып, енгізіңіз де, кестеге жазыңыз.',
      'Білеушеге $100$ г-нан жүк қосып, өлшеуді қайталаңыз. $F(N)$ графигі мен оның көлбеулігін қараңыз.',
      'Білеушені кіші жағына қойып, үйкеліс күші өзгере ме, тексеріңіз. Басқа беттермен қайталаңыз.',
    ],
    questions: [
      '$F(N)$ графигі қандай? Оның көлбеулігі неге тең?',
      'Жанасу ауданы екі есе кішірейгенде үйкеліс күші өзгерді ме?',
      'Білеуше қозғала бастағанда динамометр неге үлкенірек күш көрсетеді?',
      'Үш беттің үйкеліс коэффициенттерін салыстырыңыз.',
    ],
  },
  en: {
    aim: 'To check that the force of sliding friction is directly proportional to the normal force and does not depend on the contact area (the Amontons–Coulomb law), and to find the coefficient of friction.',
    equipment: ['A wooden block ($m = 120$ g, $12 × 6 × 3$ cm)', 'Masses of $100$ g each', 'A wooden board, glass and sandpaper', 'A spring balance (division $0.1$ N)'],
    theory: [
      'When the block is pulled steadily along a horizontal surface, the pull of the spring balance equals the force of sliding friction.',
      'The Amontons–Coulomb law: sliding friction is directly proportional to the normal force and does not depend on the contact area: $$F_"fr" = μN, N = mg$$',
      'The coefficient of friction $μ = F_"fr"/N$ depends on the materials of the surfaces and how they are finished.',
      'Just before the block starts to move the balance shows a slightly larger force: this is the greatest static friction $F_"max" = μ_0 N$.',
    ],
    steps: [
      'Choose the surface and the face the block lies on. Press “Pull”.',
      'When the block slides steadily, read the balance $F$ in the magnifier, enter it and record it.',
      'Add $100$ g masses to the block and repeat. Look at the graph of $F(N)$ and its slope.',
      'Put the block on its small face and check whether the friction changes. Repeat with the other surfaces.',
    ],
    questions: [
      'What does the graph of $F(N)$ look like? What is its slope?',
      'Did the friction change when the contact area was halved?',
      'Why does the balance show a larger force just as the block starts to move?',
      'Compare the friction coefficients of the three surfaces.',
    ],
  },
};

const W = 900, H = 410, BY = 340, X0 = 200, BW = 120, SPEED = 60, TMAX = 6;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Горизонталь бет бойымен динамометрмен сүйретілген білеуше және динамометр шкаласының ұлғайтқышы', surf: 'Бет', face: 'Білеушенің жағы', add: 'Қосымша жүк', g: 'г', go: 'Тарту', back: 'Орнына қою', F: 'Динамометр көрсетуі F', N: 'Н', need: 'Білеуше бірқалыпты сырғанағанда көрсетуді енгізіңіз.', ok: (m: string) => `Дұрыс! μ = ${m}.`, bad: (f: string) => `Қате. F = ${f} Н.`, peak: (f: string) => `Білеуше ${f} Н күште орнынан қозғалды (тыныштық үйкелісінің ең үлкен мәні).`, zoom: 'Ұлғайтқыш', col: { n: '№', s: 'Бет', f: 'Жағы', S: 'S, см²', m: 'm, кг', N: 'N = mg, Н', F: 'F, Н', mu: 'μ = F/N', ch: 'Тексеру' }, big: 'үлкен', small: 'кіші', chart: 'Үйкеліс күшінің тіректің реакция күшіне тәуелділігі', start: 'Бет пен жүкті таңдап, білеушені тартыңыз.' },
      { scene: 'A block pulled along a horizontal surface by a spring balance, and a magnifier on the balance scale', surf: 'Surface', face: 'Face of the block', add: 'Extra load', g: 'g', go: 'Pull', back: 'Put back', F: 'Spring balance reading F', N: 'N', need: 'Enter the reading while the block slides steadily.', ok: (m: string) => `Correct! μ = ${m}.`, bad: (f: string) => `Wrong. F = ${f} N.`, peak: (f: string) => `The block started to move at ${f} N (the greatest static friction).`, zoom: 'Magnifier', col: { n: 'No.', s: 'Surface', f: 'Face', S: 'S, cm²', m: 'm, kg', N: 'N = mg, N', F: 'F, N', mu: 'μ = F/N', ch: 'Check' }, big: 'large', small: 'small', chart: 'Friction against the normal force', start: 'Choose the surface and the load, then pull the block.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 0, fi = 0, add = 0, tm = 0, x = 0, state: 'ready' | 'pull' | 'end' = 'ready', told = false;
    const sf = () => SURFACES[si], Nf = () => normal(BLOCK + add / 1000);
    const reading = () => (state === 'ready' ? { F: 0, sliding: false, tStart: 0 } : pullReading(tm, sf().mu, sf().mus, Nf()));
    const back = () => { state = 'ready'; tm = 0; x = 0; told = false; trace.length = 0; fE.clear(); goB.textContent = S.go; };
    const trace: [number, number][] = [];
    const sS = c.select<string>({ label: S.surf, options: SURFACES.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '0', onChange: (q) => { si = Number(q); back(); } });
    const fS = c.select<string>({ label: S.face, options: FACES.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '0', onChange: (q) => { fi = Number(q); back(); } });
    const aS = c.slider({ label: S.add, unit: S.g, min: 0, max: 300, step: 100, value: 0, onInput: (q) => { add = q; back(); } });
    const goB = c.button(S.go, () => { if (state === 'ready') { state = 'pull'; goB.textContent = S.back; } else back(); }, 'pri');
    const fE = c.entry({ label: S.F, unit: S.N });
    type Row = { s: number; f: number; m: number; F: number; ok: boolean };
    const series = SURFACES.map(() => null as kit.Series | null);
    const recB = c.button(c.w.record, () => {
      const F = fE.read(), r = reading();
      if (!r.sliding || tm - r.tStart < 1 || F === null) { c.msg.say(S.need); return; }
      const truth = sliding(sf().mu, Nf()), ok = Math.abs(F - truth) <= 0.05 + 1e-9 + kit.slack(truth), m = BLOCK + add / 1000;
      table.add({ s: si, f: fi, m, F, ok });
      const sr = series[si] ??= chart.add({ name: sf()[c.lang], color: ['#9c6b30', '#1c7ed6', '#5f3dc4'][si], points: [], dots: true });
      sr.points.push([Nf(), F]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(muFrom(F, Nf()), 2)) : S.bad(c.n(truth, 2)));
      c.result({ surface: sf().id, face: FACES[fi].id, m, N: Nf(), F, mu: muFrom(F, Nf()), correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', sS.el, fS.el, aS.el, c.acts(goB)), c.group('', fE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => SURFACES[r.s][c.lang] },
      { head: S.col.f, cell: (r) => (r.f ? S.small : S.big) },
      { head: S.col.S, cell: (r) => c.n(FACES[r.f].area, 0) },
      { head: S.col.m, cell: (r) => c.n(r.m, 2) },
      { head: S.col.N, cell: (r) => c.n(normal(r.m), 2) },
      { head: S.col.F, cell: (r) => c.n(r.F, 1) },
      { head: S.col.mu, cell: (r) => c.n(muFrom(r.F, normal(r.m)), 2) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('N, Н', 'N, N'), yLabel: c.t('F, Н', 'F, N'), x: [0, 4.5], y: [0, 2.5], legend: true });

    const dyn = (hx: number, F: number, k = 1) => springBalance(ctx, hx, BY - 16, 0, F, { max: 4, minor: 0.1, major: 1, len: 200, fmt: (v) => c.n(v, 0), unit: S.N, k });
    c.view3d(() => ({ sf: sf(), fi, add, x, state, Nf: Nf(), F: reading().F }));
    c.loop((dt) => {
      const r0 = reading();
      if (state === 'pull') {
        tm += dt;
        const r = reading();
        if (r.sliding) { x += SPEED * dt; if (!told) { told = true; c.msg.say(S.peak(c.n(sliding(sf().mus, Nf()), 1))); } }
        if (x > 220) { x = 220; state = 'end'; }
        if (tm <= TMAX) trace.push([tm, r.F]);
      }
      const F = state === 'end' ? sliding(sf().mu, Nf()) : r0.F;
      st.begin();
      // the board on the table
      kit.box(ctx, 20, BY, 860, 16, sf().color, D.line, 2);
      if (sf().id === 'paper') { ctx.fillStyle = 'rgba(60,40,20,0.25)'; for (let i = 0; i < 300; i++) ctx.fillRect(22 + ((i * 97) % 856), BY + 2 + ((i * 7) % 12), 1.5, 1.5); }
      kit.box(ctx, 20, BY + 16, 860, H - BY - 16, D.table, null, 0);
      // block with its load
      const fh = FACES[fi].h, bx = X0 + x;
      kit.box(ctx, bx, BY - fh, BW, fh, D.wood, D.woodDark, 2);
      for (let i = 0; i < add / 100; i++) { kit.box(ctx, bx + 14 + i * 32, BY - fh - 20, 28, 20, '#b9bec7', D.line, 2); kit.txt(ctx, '100', bx + 28 + i * 32, BY - fh - 10, { size: 9, weight: 600 }); }
      kit.txt(ctx, `S = ${FACES[fi].area} ${c.t('см²', 'cm²')}`, bx + BW / 2, BY - fh / 2, { size: 11, weight: 600 });
      // spring balance hooked to the block and the hand that pulls it
      const hook = bx + BW + 4, d = dyn(hook, F);
      kit.line(ctx, bx + BW, BY - 16, hook, BY - 16, D.metalDark, 2);
      kit.box(ctx, d.far[0] + 4, BY - 28, 36, 24, '#f0c8a8', '#c49a7a', 9);
      // the pull and the friction on the block (same scale: 70 px per newton)
      force(ctx, bx + BW / 2, BY - fh - (add ? 34 : 12), F * 70, 0, D.ac, c.t('F', 'F'), { size: 12 });
      if ((r0.sliding || state === 'end') && F > 0.02) {
        kit.arrow(ctx, bx + BW / 2, BY - 5, bx + BW / 2 - F * 70, BY - 5, D.orange, 2.4, 9);
        kit.txt(ctx, c.t('Fүйк', 'Ffr'), bx + BW / 2 - F * 70, BY + 9, { size: 12, weight: 700, color: D.orange, bg: 'rgba(255,255,255,0.75)' });
      }
      // magnifier on the pointer
      const pp = d.pointer[0];
      magnifier(ctx, [pp - 36, BY - 36, 72, 40], [560, 34, 320, 160], (k) => dyn(hook, F, k), S.zoom);
      // the reading against time: it rises, peaks when the block starts, then stays at μN
      const g = plot(ctx, { x: 70, y: 40, w: 420, h: 170, xr: [0, TMAX], yr: [0, 3], xStep: 1, yStep: 0.5, xLabel: c.t('t, с', 't, s'), yLabel: c.t('F, Н', 'F, N'), fmt: (v) => c.n(v, v % 1 ? 1 : 0), lines: [{ pts: trace, color: D.red, width: 2 }] });
      if (trace.length) { const [tl, Fl] = trace[trace.length - 1]; kit.circle(ctx, g.X(tl), g.Y(Fl), 3.5, D.red, null); }
      kit.txt(ctx, `m = ${c.n(BLOCK + add / 1000, 2)} ${c.t('кг', 'kg')},  N = mg = ${c.n(Nf(), 2)} ${S.N}`, 560, 210, { size: 13, align: 'left' });
      kit.txt(ctx, `v = ${(state === 'pull' && r0.sliding) ? c.n(SPEED / 1000, 2) : c.n(0, 2)} ${c.t('м/с', 'm/s')}`, 560, 230, { size: 13, align: 'left', color: D.mute });
    });
    c.msg.say(S.start);
  },
});
