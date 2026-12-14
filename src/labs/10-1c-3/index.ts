/** 10.1C-3 Conical pendulum: time 10 turns of a ball on a circle of radius R and compare 4π²mR/T² with mgR/h and with a spring balance pull. */
import * as kit from '../../kit';
import { G, LEN, height, period, forceFromMotion, forceFromGeometry, balancePull } from './physics';
import { stopwatch, mark } from '../_lib/D-mech';
import { stand, flatDyn } from '../_lib/G-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ауырлық және серпімділік күштерінің әсерінен шеңбер бойымен қозғалатын шарикке әсер ететін центрге тартқыш күшті екі тәсілмен анықтап, нәтижелерді салыстыру.',
    equipment: ['Штатив, жіп пен шарик (конустық маятник, $l = 0,60$ м)', 'Радиустары белгіленген шеңберлер сызылған қағаз', 'Динамометр (бөлік құны $0,02$ Н)', 'Секундомер, сызғыш, таразы'],
    theory: [
      'Шарик горизонталь шеңбер бойымен бірқалыпты қозғалады. Оған ауырлық күші $mg$ және жіптің серпімділік күші әсер етеді. Олардың тең әсерлі күші шеңбер центріне бағытталған — бұл центрге тартқыш күш.',
      'Қозғалыс бойынша: $N$ айналымның уақыты $t$ болса, $T = t/N$ және $$F = ma = {4π^2 m R}/{T^2}$$',
      'Күштер үшбұрышы мен жіп құрайтын үшбұрыш ұқсас, сондықтан $$F = {mgR}/h, h = √{l^2 - R^2}$$',
      'Тыныш тұрған шарикті динамометрмен горизонталь тартып, оны центрден $R$ қашықтыққа ауытқытсақ, динамометр дәл осы күшті көрсетеді.',
    ],
    steps: [
      'Шариктің массасын және шеңбердің радиусын $R$ таңдаңыз.',
      '«10 айналымды өлшеу» басыңыз. Секундомер көрсетуін $t$ енгізіңіз.',
      'Оң жақтағы динамометрдің көрсетуін $F_"дин"$ ұлғайтқыштан оқып, енгізіңіз. Кестеге жазыңыз.',
      'Радиусты өзгертіп, 4–5 өлшеу жасаңыз. Үш күшті салыстырып, $F(F_"дин")$ графигін қараңыз.',
    ],
    questions: [
      'Үш тәсілмен табылған центрге тартқыш күштер бір-біріне қаншалықты жақын?',
      'Шеңбердің радиусын арттырғанда айналу периоды қалай өзгерді?',
      'Шарикке қандай күштер әсер етеді? Центрге тартқыш күш — жеке күш пе?',
      'Өлшеу нәтижелеріне не көбірек қателік енгізеді?',
    ],
  },
  en: {
    aim: 'To find in two ways the centripetal force on a ball moving on a circle under gravity and the elastic force of a thread, and to compare the results.',
    equipment: ['A stand, a thread and a ball (a conical pendulum, $l = 0.60$ m)', 'A sheet with circles of known radius', 'A spring balance (division $0.02$ N)', 'A stopwatch, a ruler, a balance'],
    theory: [
      'The ball moves uniformly on a horizontal circle. Gravity $mg$ and the elastic force of the thread act on it. Their resultant points to the centre of the circle: this is the centripetal force.',
      'From the motion: if $N$ turns take the time $t$, then $T = t/N$ and $$F = ma = {4π^2 m R}/{T^2}$$',
      'The triangle of forces is similar to the triangle formed by the thread, so $$F = {mgR}/h, h = √{l^2 - R^2}$$',
      'If the ball at rest is pulled sideways by a spring balance until it is a distance $R$ from the centre, the balance shows the same force.',
    ],
    steps: [
      'Choose the mass of the ball and the radius of the circle $R$.',
      'Press “Time 10 turns”. Enter the stopwatch reading $t$.',
      'Read the spring balance on the right, $F_"bal"$, in the magnifier and enter it. Record.',
      'Change the radius and make 4–5 measurements. Compare the three forces and look at the graph $F(F_"bal")$.',
    ],
    questions: [
      'How close are the centripetal forces found in the three ways?',
      'How did the period change when the radius of the circle was increased?',
      'Which forces act on the ball? Is the centripetal force a separate force?',
      'What brings the largest error into the results?',
    ],
  },
};

const W = 900, H = 470, P1: [number, number] = [210, 48], PX = 450, P2: [number, number] = [520, 48], PX2 = 300, N = 10, FAST = 2;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Конустық маятник: шеңбер бойымен айналатын шарик, секундомер және шарикті горизонталь тартқан динамометр', m: 'Шарик массасы', R: 'Шеңбер радиусы R', go: '10 айналымды өлшеу', t: '10 айналым уақыты t', F: 'Динамометр көрсетуі Fдин', sec: 'с', N: 'Н', need: 't пен Fдин енгізіңіз (алдымен айналымдарды өлшеңіз).', ok: 'Дұрыс!', bad: (t: string, f: string) => `Қате. t = ${t} с, Fдин = ${f} Н.`, zoom: 'Ұлғайтқыш', turns: 'Айналым', col: { n: '№', m: 'm, кг', R: 'R, м', h: 'h, м', t: 't, с', T: 'T, с', Fm: '4π²mR/T², Н', Fg: 'mgR/h, Н', Fd: 'Fдин, Н', ch: 'Тексеру' }, chart: 'Қозғалыстан табылған күш пен динамометр көрсетуі', line: 'F = Fдин', pts: 'өлшеулер', bal: 'тыныштықтағы шарик пен динамометр', start: 'Масса мен радиусты таңдап, 10 айналымның уақытын өлшеңіз.' },
      { scene: 'A conical pendulum: a ball turning on a circle, a stopwatch and a spring balance pulling the ball sideways', m: 'Mass of the ball', R: 'Radius of the circle R', go: 'Time 10 turns', t: 'Time of 10 turns t', F: 'Spring balance reading Fbal', sec: 's', N: 'N', need: 'Enter t and Fbal (time the turns first).', ok: 'Correct!', bad: (t: string, f: string) => `Wrong. t = ${t} s, Fbal = ${f} N.`, zoom: 'Magnifier', turns: 'Turns', col: { n: 'No.', m: 'm, kg', R: 'R, m', h: 'h, m', t: 't, s', T: 'T, s', Fm: '4π²mR/T², N', Fg: 'mgR/h, N', Fd: 'Fbal, N', ch: 'Check' }, chart: 'Force from the motion against the spring balance reading', line: 'F = Fbal', pts: 'measurements', bal: 'the ball at rest and a spring balance', start: 'Choose the mass and the radius, then time 10 turns.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let m = 0.1, R = 0.15, phi = 0, tm = 0, state: 'idle' | 'run' | 'done' = 'idle';
    const T = () => period(LEN, R), tRead = () => Math.round(N * T() * 100) / 100, Fb = () => balancePull(m, LEN, R);
    const back = () => { state = 'idle'; tm = 0; tE.clear(); fE.clear(); };
    const mS = c.select<string>({ label: S.m, options: [50, 100, 150].map((g) => ({ value: String(g), text: `${g} ${c.t('г', 'g')}` })), value: '100', onChange: (q) => { m = Number(q) / 1000; back(); } });
    const rS = c.slider({ label: S.R, unit: c.t('м', 'm'), min: 0.05, max: 0.25, step: 0.05, value: R, digits: 2, onInput: (q) => { R = q; back(); } });
    const goB = c.button(S.go, () => { back(); state = 'run'; phi = 0; }, 'pri');
    const tE = c.entry({ label: S.t, unit: S.sec }), fE = c.entry({ label: S.F, unit: S.N });
    type Row = { m: number; R: number; t: number; F: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const t = tE.read(), F = fE.read();
      if (state !== 'done' || t === null || F === null || t <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(t - tRead()) <= 0.006 && Math.abs(F - Fb()) <= 0.0101;
      table.add({ m, R, t, F, ok });
      pts.points.push([F, forceFromMotion(m, R, t / N)]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tRead(), 2), c.n(Fb(), 2)));
      c.result({ m, R, t, T: t / N, F_motion: forceFromMotion(m, R, t / N), F_geom: forceFromGeometry(m, R, height(LEN, R)), F_bal: F, correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', mS.el, rS.el, c.acts(goB)), c.group('', tE.el, fE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => c.n(r.m, 2) },
      { head: S.col.R, cell: (r) => c.n(r.R, 2) },
      { head: S.col.h, cell: (r) => c.n(height(LEN, r.R), 3) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.T, cell: (r) => c.n(r.t / N, 3) },
      { head: S.col.Fm, cell: (r) => c.n(forceFromMotion(r.m, r.R, r.t / N), 3) },
      { head: S.col.Fg, cell: (r) => c.n(forceFromGeometry(r.m, r.R, height(LEN, r.R)), 3) },
      { head: S.col.Fd, cell: (r) => c.n(r.F, 2) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('Fдин, Н', 'Fbal, N'), yLabel: c.t('F, Н', 'F, N'), x: [0, 0.8], y: [0, 0.8], legend: true });
    chart.add({ name: S.line, color: '#adb5bd', points: [[0, 0], [0.8, 0.8]], dash: [5, 4] });
    const pts = chart.add({ name: S.pts, color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    const dyn = (bx: number, by: number) => flatDyn(ctx, bx + 8, by, 0, Fb(), { max: 1, minor: 0.02, major: 0.2, len: 150, fmt: (v) => c.n(v, 1), unit: S.N });
    c.loop((dt) => {
      if (state === 'run') {
        tm += dt * FAST; phi += (2 * Math.PI * dt * FAST) / T();
        if (tm >= N * T()) { tm = tRead(); state = 'done'; phi = 0; }
      } else if (state === 'idle') phi += (2 * Math.PI * dt) / T();
      st.begin();
      kit.box(ctx, 20, 400, 860, 12, D.table, null, 0);
      // left: the pendulum turning on its circle (side view in slight perspective)
      const h = height(LEN, R), yc = P1[1] + h * PX, rx = R * PX, ry = rx * 0.28;
      stand(ctx, P1[0] - 120, 400, P1[1] - 8, 128);
      kit.box(ctx, P1[0] - 140, yc + 10, 280, 6, '#fff', D.rule, 1);
      ctx.strokeStyle = D.mute; ctx.lineWidth = 1; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.ellipse(P1[0], yc, rx, ry, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      const bx = P1[0] + rx * Math.cos(phi), by = yc + ry * Math.sin(phi);
      kit.line(ctx, P1[0], P1[1], P1[0], yc, D.mute, 0.8, [2, 3]);
      kit.line(ctx, P1[0], yc, P1[0] + rx, yc, D.ac, 1);
      kit.txt(ctx, 'R', P1[0] + rx / 2, yc - 9, { size: 12, color: D.ac, weight: 600 });
      kit.txt(ctx, `h = ${c.n(h, 3)} ${c.t('м', 'm')}`, P1[0] - 8, (P1[1] + yc) / 2, { size: 12, align: 'right', bg: 'rgba(255,255,255,0.85)' });
      kit.line(ctx, P1[0], P1[1], bx, by, D.line, 1.2);
      kit.circle(ctx, P1[0], P1[1], 3.5, D.ink, null);
      kit.circle(ctx, bx, by, 9 + 2 * Math.sin(phi), '#e8590c', '#a33f06', 1.4);
      kit.txt(ctx, `l = ${c.n(LEN, 2)} ${c.t('м', 'm')},  R = ${c.n(R, 2)} ${c.t('м', 'm')}`, P1[0], yc + 36, { size: 12 });
      stopwatch(ctx, 400, 120, c.n(state === 'idle' ? 0 : Math.min(tm, tRead()), 2), c.t('секундомер, с', 'stopwatch, s'), state === 'run');
      kit.txt(ctx, `${S.turns}: ${state === 'idle' ? 0 : Math.min(N, Math.floor(tm / T() + 1e-6))} / ${N}`, 400, 208, { size: 13 });
      // right: the ball at rest pulled sideways by a spring balance
      const h2 = h * PX2, b2x = P2[0] + R * PX2, b2y = P2[1] + h2;
      kit.box(ctx, P2[0] - 40, P2[1] - 12, 80, 8, '#adb5bd', D.metalDark, 2);
      kit.line(ctx, P2[0], P2[1] - 4, P2[0], b2y + 14, D.mute, 0.8, [2, 3]);
      kit.line(ctx, P2[0], P2[1] - 4, b2x, b2y, D.line, 1.2);
      kit.circle(ctx, b2x, b2y, 8, '#e8590c', '#a33f06', 1.4);
      dyn(b2x, b2y);
      kit.txt(ctx, S.bal, 680, P2[1] - 22, { size: 11, color: D.mute });
      const pp = b2x + 8 + 196 - Math.min(Fb(), 1) * 150;
      kit.inset(ctx, [pp - 55, b2y - 18, 110, 36], [540, 270, 320, 110], () => dyn(b2x, b2y), S.zoom);
      kit.txt(ctx, `m = ${c.n(m * 1000, 0)} ${c.t('г', 'g')},  g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, 540, 391, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(S.start);
  },
});
