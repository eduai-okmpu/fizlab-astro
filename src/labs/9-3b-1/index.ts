/** 9.3B-1 Finding the free-fall acceleration with a simple pendulum and a stopwatch. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { period, gFrom, step, PLANETS } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Математикалық маятниктің тербеліс периодын өлшеп, еркін түсу үдеуін анықтау.',
    equipment: ['Штатив', 'Жіпке ілінген шарик (математикалық маятник)', 'Өлшеуіш таспа', 'Секундомер'],
    theory: [
      'Математикалық маятник — созылмайтын жеңіл жіпке ілінген, өлшемдері жіптің ұзындығынан әлдеқайда кіші жүк. Кіші бұрыштарда оның тербеліс периоды: $$T = 2π√{l/g}$$',
      'Периодты дәлірек өлшеу үшін $N$ толық тербеліс уақытын $t$ өлшейді: $T = t/N$. Сонда еркін түсу үдеуі: $$g = {4π^2 l}/{T^2}$$',
      '$T^2$ шамасы $l$ ұзындыққа пропорционал, сондықтан $T^2(l)$ графигі түзу, оның еңісі ${4π^2}/g$ тең.',
    ],
    steps: [
      'Ғаламшарды, жіптің ұзындығын $l$ және ауытқу бұрышын (кіші, $5$–$10°$) таңдаңыз.',
      '«Жіберу» батырмасын басыңыз. Шарик шеткі нүктеде тұрғанда секундомерді қосып, $N$ толық тербелісті санаңыз да, секундомерді тоқтатыңыз.',
      'Секундомердің көрсетуін $t$ жазыңыз. Кестеде $T$ мен $g$ есептеледі.',
      'Әр түрлі ұзындықтар үшін қайталаңыз да, $T^2(l)$ графигін қарастырыңыз.',
    ],
    questions: [
      'Жердегі $g$ мәнін қандай дәлдікпен таптыңыз? Қателіктің негізгі көзі не?',
      'Неге бір тербелістің емес, $N$ тербелістің уақытын өлшейміз?',
      'Үлкен бұрыштарда период неге формуладан ұзағырақ болады?',
      'Айдағы маятниктің периоды Жердегіден неше есе үлкен?',
    ],
  },
  en: {
    aim: 'To measure the period of a simple pendulum and use it to find the free-fall acceleration.',
    equipment: ['A clamp stand', 'A small ball on a thread (a simple pendulum)', 'A tape measure', 'A stopwatch'],
    theory: [
      'A simple pendulum is a small load on a light thread that does not stretch. For small swings its period is $$T = 2π√{l/g}$$',
      'To measure the period more precisely, time $N$ full oscillations: $T = t/N$. Then the free-fall acceleration is $$g = {4π^2 l}/{T^2}$$',
      '$T^2$ is proportional to $l$, so the graph of $T^2$ against $l$ is a straight line with slope ${4π^2}/g$.',
    ],
    steps: [
      'Choose the planet, the length of the thread $l$ and a small angle ($5$–$10°$).',
      'Press "Release". Start the stopwatch when the ball is at an end of its swing, count $N$ full oscillations and stop the stopwatch.',
      'Enter the stopwatch reading $t$. The table works out $T$ and $g$.',
      'Repeat for different lengths and look at the graph of $T^2$ against $l$.',
    ],
    questions: [
      'How accurately did you find $g$ on Earth? What is the main source of error?',
      'Why do we time $N$ oscillations and not just one?',
      'Why is the period at large angles longer than the formula gives?',
      'How many times longer is the period of a pendulum on the Moon than on Earth?',
    ],
  },
};

const W = 900, H = 490, PX = 200, OX = 330, OY = 30, R = 12;
const COLORS = ['#2f6fdf', '#868e96', '#d9480f', '#7048e8'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативке ілінген маятник, өлшеуіш таспа және секундомер', pl: 'Ғаламшар', l: 'Жіп ұзындығы l', a: 'Ауытқу бұрышы', N: 'Тербеліс саны N', go: 'Жіберу', stop: 'Маятникті тоқтату', sw: 'Секундомер: қосу / тоқтату', sw0: 'Секундомерді нөлдеу', t: 'Секундомер көрсетуі t', need: 'Маятникті жіберіп, N тербеліс уақытын өлшеңіз де, t жазыңыз.', ok: (g: string) => `Жақсы өлшеу! g ≈ ${g} м/с².`, bad: (T: string) => `Период тым алшақ: T = ${T} с болуы керек. N тербелісті қайта санаңыз.`, col: { n: '№', p: 'Ғаламшар', l: 'l, м', N: 'N', t: 't, с', T: 'T, с', T2: 'T², с²', g: 'g, м/с²', ch: 'Тексеру' }, chart: 'Период квадратының жіп ұзындығына тәуелділігі' },
      { scene: 'A pendulum on a clamp stand, a tape measure and a stopwatch', pl: 'Planet', l: 'Thread length l', a: 'Angle', N: 'Oscillations N', go: 'Release', stop: 'Stop the pendulum', sw: 'Stopwatch: start / stop', sw0: 'Reset the stopwatch', t: 'Stopwatch reading t', need: 'Release the pendulum, time N oscillations, then enter t.', ok: (g: string) => `Good measurement! g ≈ ${g} m/s².`, bad: (T: string) => `The period is too far off: T should be ${T} s. Count the N oscillations again.`, col: { n: 'No.', p: 'Planet', l: 'l, m', N: 'N', t: 't, s', T: 'T, s', T2: 'T², s²', g: 'g, m/s²', ch: 'Check' }, chart: 'Square of the period against the length' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 0, l = 1, amp = 8, N = 10, s = { th: 0, w: 0 };
    const watch = new E.Watch();
    const g = () => PLANETS[pi].g;
    const pSel = c.select<string>({ label: S.pl, options: PLANETS.map((p, i) => ({ value: String(i), text: p[c.lang] })), value: '0', onChange: (v) => { pi = Number(v); s = { th: 0, w: 0 }; watch.reset(); } });
    const lS = c.slider({ label: S.l, unit: c.t('м', 'm'), min: 0.2, max: 2, step: 0.05, value: l, digits: 2, onInput: (v) => { l = v; s = { th: 0, w: 0 }; watch.reset(); } });
    const aS = c.slider({ label: S.a, unit: '°', min: 2, max: 30, step: 1, value: amp, onInput: (v) => { amp = v; } });
    const nSel = c.select<string>({ label: S.N, options: [5, 10, 20].map((q) => ({ value: String(q), text: String(q) })), value: '10', onChange: (v) => { N = Number(v); } });
    const goB = c.button(S.go, () => { s = { th: (amp * Math.PI) / 180, w: 0 }; });
    const stopB = c.button(S.stop, () => { s = { th: 0, w: 0 }; });
    const swB = c.button(S.sw, () => watch.toggle());
    const sw0B = c.button(S.sw0, () => watch.reset());
    const tE = c.entry({ label: S.t, unit: c.t('с', 's') });
    type Row = { pi: number; l: number; N: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const t = tE.read();
      if (t === null || t <= 0) { c.msg.say(S.need); return; }
      const T = t / N, Tt = period(l, g(), (amp * Math.PI) / 180), ok = Math.abs(T - Tt) <= 0.03 * Tt;
      table.add({ pi, l, N, t, ok });
      pts[pi].points.push([l, T * T]); pts[pi].points.sort((a, b) => a[0] - b[0]);
      lines[pi].points = [[0, 0], [2, (4 * Math.PI ** 2 * 2) / g()]];
      chart.draw();
      c.msg.say(ok ? S.ok(c.n(gFrom(l, T), 2)) : S.bad(c.n(Tt, 2)));
      c.result({ planet: PLANETS[pi].id, l, N, t, T, g: gFrom(l, T) });
    }, 'pri');
    c.panel(c.group('', pSel.el, lS.el, aS.el, c.acts(goB, stopB)), c.group('', nSel.el, c.acts(swB, sw0B), tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => PLANETS[r.pi][c.lang] },
      { head: S.col.l, cell: (r) => c.n(r.l, 2) },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.T, cell: (r) => c.n(r.t / r.N, 3) },
      { head: S.col.T2, cell: (r) => c.n((r.t / r.N) ** 2, 3) },
      { head: S.col.g, cell: (r) => c.n(gFrom(r.l, r.t / r.N), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('l, м', 'l, m'), yLabel: c.t('T², с²', 'T², s²'), x: [0, 2], y: [0, 10], autoY: true, legend: true });
    const lines = PLANETS.map((_, i) => chart.add({ name: '', color: COLORS[i], points: [], dash: [5, 4] }));
    const pts = PLANETS.map((p, i) => chart.add({ name: p[c.lang], color: COLORS[i], points: [], dots: true }));

    c.loop((dt) => {
      for (let i = 0; i < 4; i++) step(s, dt / 4, l, g());
      watch.tick(dt);
      st.begin();
      // stand
      kit.box(ctx, 140, OY - 12, 280, 12, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 140, OY - 12, 12, H - OY - 2, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 110, H - 16, 120, 14, '#9aa1ad', D.metalDark, 3);
      // tape measure from the pivot
      kit.box(ctx, 176, OY, 30, 2 * PX + 10, '#fff7d6', D.woodDark, 2);
      kit.scale(ctx, { x: 206, y: OY, from: 0, to: 2, px: PX, minor: 0.05, major: 0.5, vertical: true, down: true, side: -1, tick: 12, size: 11, fmt: (v) => c.n(v, 1) });
      kit.txt(ctx, c.t('м', 'm'), 191, OY + 2 * PX + 22, { size: 11, color: D.mute });
      kit.line(ctx, 206, OY + l * PX, OX - 20, OY + l * PX, D.mute, 1, [2, 4]);
      // protractor at the pivot
      ctx.strokeStyle = D.mute; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(OX, OY, 70, Math.PI / 2 - 0.6, Math.PI / 2 + 0.6); ctx.stroke();
      for (let d = -30; d <= 30; d += 5) { const a = Math.PI / 2 - (d * Math.PI) / 180, r1 = d % 10 ? 64 : 60; kit.line(ctx, OX + r1 * Math.cos(a), OY + r1 * Math.sin(a), OX + 70 * Math.cos(a), OY + 70 * Math.sin(a), D.mute, 1); }
      kit.line(ctx, OX, OY, OX, OY + l * PX + 30, D.rule, 1, [3, 3]);
      // pendulum
      const bx = OX + l * PX * Math.sin(s.th), by = OY + l * PX * Math.cos(s.th);
      kit.line(ctx, OX, OY, bx, by, '#555', 1.3);
      kit.circle(ctx, OX, OY, 4, D.metalDark, null);
      kit.circle(ctx, bx, by, R, '#d9480f', D.line);
      // stopwatch
      E.stopwatch(ctx, 700, 140, watch.reading, c.lang, watch.on);
      kit.txt(ctx, `${PLANETS[pi][c.lang]},  l = ${c.n(l, 2)} ${c.t('м', 'm')},  ${c.n(amp, 0)}°`, 700, 230, { size: 13 });
      kit.txt(ctx, `N = ${N}`, 700, 256, { size: 13, color: D.mute });
    });
    c.msg.say(c.t('Маятникті жіберіп, секундомермен N тербелістің уақытын өлшеңіз.', 'Release the pendulum and time N oscillations with the stopwatch.'));
  },
});
