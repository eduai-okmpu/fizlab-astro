/** 10.1B-1 A cart rolls from rest down an inclined plane; a photogate stops the timer after a distance s, and a = 2s/t². */
import * as kit from '../../kit';
import { G, accel, ideal, timeTo, accelFrom, rad } from './physics';
import { plot, stopwatch, trolley, mark } from '../_lib/D-mech';
import { incline, tilted } from '../_lib/G-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Көлбеу жазықтықпен тыныштық күйден қозғалған арбашаның үдеуін анықтау және оның көлбеулік бұрышына тәуелділігін зерттеу.',
    equipment: ['Бұрышы өзгертілетін көлбеу науа (ұзындығы $1,2$ м, бөліктері $10$ см)', 'Арбаша', 'Фотоқақпа мен электрондық секундомер', 'Транспортир'],
    theory: [
      'Арбаша тыныштық күйден бірқалыпты үдемелі қозғалады: $$s = {at^2}/2$$ Сондықтан $s$ жолды және оны жүру уақытын $t$ өлшеп, үдеуді табуға болады: $$a = {2s}/{t^2}$$',
      'Үйкеліс болмаса, көлбеу жазықтықтағы дененің үдеуі тек бұрышқа тәуелді: $a = g "sin" α$. Шынайы арбашаға аздаған кедергі әсер етеді, сондықтан үдеу сәл кіші: $a = g("sin" α - μ "cos" α)$.',
      'Сол себепті $a("sin" α)$ графигі — түзу, ал оның көлбеулігі $g$-ге жақын.',
    ],
    steps: [
      'Науаның көлбеулік бұрышын $α$ және фотоқақпаның орнын $s$ таңдаңыз.',
      '«Жіберу» батырмасын басыңыз. Арбаша фотоқақпадан өткенде секундомер тоқтайды. Көрсетуді $t$ енгізіп, кестеге жазыңыз.',
      'Бір бұрышта $s$-ті өзгертіп, үдеудің жолға тәуелсіз екенін тексеріңіз.',
      'Бұрышты өзгертіп, 5–6 өлшеу жасаңыз. $a("sin" α)$ графигін $g "sin" α$ түзуімен салыстырыңыз.',
    ],
    questions: [
      'Бір бұрышта фотоқақпаны алыстатқанда уақыт пен үдеу қалай өзгереді?',
      'Өлшенген үдеу неліктен $g "sin" α$-дан сәл кіші?',
      'Графиктің көлбеулігінен еркін түсу үдеуін қалай бағалауға болады?',
      'Бұрыш $90°$ болғанда арбаша қалай қозғалар еді?',
    ],
  },
  en: {
    aim: 'To find the acceleration of a cart rolling from rest down an inclined plane and to study how it depends on the angle of the slope.',
    equipment: ['An inclined track with adjustable angle (length $1.2$ m, marks every $10$ cm)', 'A cart', 'A photogate with an electronic timer', 'A protractor'],
    theory: [
      'Starting from rest, the cart moves with uniform acceleration: $$s = {at^2}/2$$ So measuring the distance $s$ and the time $t$ gives the acceleration: $$a = {2s}/{t^2}$$',
      'Without friction the acceleration on a slope depends only on the angle: $a = g "sin" α$. A real cart feels a small resistance, so its acceleration is a little smaller: $a = g("sin" α - μ "cos" α)$.',
      'This is why the graph of $a("sin" α)$ is a straight line with a slope close to $g$.',
    ],
    steps: [
      'Choose the angle of the slope $α$ and the position of the photogate $s$.',
      'Press “Release”. The timer stops when the cart passes the photogate. Enter the reading $t$ and record it.',
      'At one angle change $s$ and check that the acceleration does not depend on the distance.',
      'Change the angle and make 5–6 measurements. Compare the graph of $a("sin" α)$ with the line $g "sin" α$.',
    ],
    questions: [
      'At one angle, how do the time and the acceleration change when the photogate is moved further away?',
      'Why is the measured acceleration a little smaller than $g "sin" α$?',
      'How can you estimate the free-fall acceleration from the slope of the graph?',
      'How would the cart move if the angle were $90°$?',
    ],
  },
};

const W = 900, H = 460, XB = 840, FLOOR = 430, L = 620, PX = 480, S0 = 70, CW = 64;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Көлбеу науа, арбаша, фотоқақпа және электрондық секундомер', ang: 'Көлбеулік бұрышы α', s: 'Фотоқақпаға дейін s', m: 'м', go: 'Жіберу', back: 'Орнына қою', t: 'Секундомер көрсетуі t', sec: 'с', need: 'Арбашаны жіберіп, уақытты енгізіңіз.', ok: (a: string) => `Дұрыс! a = ${a} м/с².`, bad: (t: string) => `Қате. t = ${t} с.`, gate: 'фотоқақпа', col: { n: '№', a: 'α, °', sin: 'sin α', s: 's, м', t: 't, с', acc: 'a = 2s/t², м/с²', g: 'g sin α, м/с²', ch: 'Тексеру' }, chart: 'Үдеудің sin α шамасына тәуелділігі', meas: 'өлшенген', th: 'g sin α', start: 'Бұрыш пен фотоқақпаның орнын таңдап, арбашаны жіберіңіз.' },
      { scene: 'An inclined track, a cart, a photogate and an electronic timer', ang: 'Angle of slope α', s: 'Distance to photogate s', m: 'm', go: 'Release', back: 'Put back', t: 'Timer reading t', sec: 's', need: 'Release the cart, then enter the time.', ok: (a: string) => `Correct! a = ${a} m/s².`, bad: (t: string) => `Wrong. t = ${t} s.`, gate: 'photogate', col: { n: 'No.', a: 'α, °', sin: 'sin α', s: 's, m', t: 't, s', acc: 'a = 2s/t², m/s²', g: 'g sin α, m/s²', ch: 'Check' }, chart: 'Acceleration against sin α', meas: 'measured', th: 'g sin α', start: 'Choose the angle and the photogate position, then release the cart.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ang = 15, s = 0.8, x = 0, v = 0, tg = 0, tm = 0, state: 'ready' | 'run' | 'done' = 'ready';
    const back = () => { state = 'ready'; x = 0; v = 0; tg = 0; tm = 0; trace.length = 0; tE.clear(); goB.textContent = S.go; };
    const trace: [number, number][] = [];
    const aS = c.slider({ label: S.ang, unit: '°', min: 5, max: 30, step: 1, value: ang, onInput: (q) => { ang = q; back(); } });
    const sS = c.slider({ label: S.s, unit: S.m, min: 0.3, max: 1.0, step: 0.1, value: s, digits: 1, onInput: (q) => { s = q; back(); } });
    const goB = c.button(S.go, () => { if (state === 'ready') { state = 'run'; goB.textContent = S.back; } else back(); }, 'pri');
    const tE = c.entry({ label: S.t, unit: S.sec });
    type Row = { ang: number; s: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const t = tE.read();
      if (!tg || t === null || t <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(t - tg) <= 0.0015 + kit.slack(tg);
      table.add({ ang, s, t, ok });
      meas.points.push([Math.sin(rad(ang)), accelFrom(s, t)]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(accelFrom(s, t), 2)) : S.bad(c.n(tg, 3)));
      c.result({ angle: ang, s, t, a: accelFrom(s, t), correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', aS.el, sS.el, c.acts(goB)), c.group('', tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.a, cell: (r) => c.n(r.ang, 0) },
      { head: S.col.sin, cell: (r) => c.n(Math.sin(rad(r.ang)), 3) },
      { head: S.col.s, cell: (r) => c.n(r.s, 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 3) },
      { head: S.col.acc, cell: (r) => c.n(accelFrom(r.s, r.t), 2) },
      { head: S.col.g, cell: (r) => c.n(ideal(r.ang), 2) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'sin α', yLabel: c.t('a, м/с²', 'a, m/s²'), x: [0, 0.55], y: [0, 5.5], legend: true });
    chart.add({ name: S.th, color: '#adb5bd', points: [[0, 0], [0.55, 0.55 * G]], dash: [5, 4] });
    const meas = chart.add({ name: S.meas, color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    c.view3d(() => ({ ang, s, x, v, tg, tm, state }));
    c.loop((dt) => {
      const a = accel(ang), end = (L - S0 - 20) / PX;
      if (state === 'run') {
        tm += dt; v += a * dt; x += v * dt;
        if (!tg && x >= s) tg = timeTo(s, a);
        if (x >= end) { x = end; state = 'done'; }
        trace.push([tm, x]);
      }
      st.begin();
      kit.box(ctx, 20, FLOOR, W - 40, 10, D.table, null, 0);
      const al = rad(ang), inc = incline(ctx, XB, FLOOR, L, al);
      // tape along the track: marks every 10 cm from the start line, numbers every 20 cm under it
      for (let k = 0; k <= 10; k++) {
        kit.line(ctx, ...inc.at(S0 + k * 0.1 * PX), ...inc.at(S0 + k * 0.1 * PX, k % 5 ? 5 : 9), D.woodDark, 1);
        if (k % 2 === 0) kit.txt(ctx, c.n(k / 10, 1), ...inc.at(S0 + k * 0.1 * PX, -24), { size: 10, color: D.woodDark });
      }
      // end stop
      tilted(ctx, ...inc.at(L - 14), al, () => kit.box(ctx, 0, -18, 8, 18, '#495057', null, 1));
      // photogate across the track
      tilted(ctx, ...inc.at(S0 + s * PX), al, () => {
        kit.box(ctx, -16, -70, 32, 10, '#343a40', null, 3);
        kit.box(ctx, -16, -62, 6, 62, '#343a40', null, 1); kit.box(ctx, 10, -62, 6, 62, '#343a40', null, 1);
        kit.line(ctx, -10, -40, 10, -40, 'rgba(214,69,53,0.7)', 1.5);
      });
      const gp = inc.at(S0 + s * PX, 78);
      kit.txt(ctx, S.gate, gp[0], gp[1], { size: 10, color: D.mute });
      // the cart: its front edge is at the distance x from the start line
      tilted(ctx, ...inc.at(S0 + x * PX - CW), al, () => trolley(ctx, 0, 0, CW, 20, '#4f7cc9'));
      const shown = tg || (state === 'run' ? tm : 0);
      stopwatch(ctx, 120, 82, c.n(shown, 3), c.t('секундомер, с', 'timer, s'), state === 'run' && !tg);
      kit.txt(ctx, `α = ${ang}°,  s = ${c.n(s, 1)} ${S.m}`, 210, 46, { size: 14, align: 'left' });
      kit.txt(ctx, `sin α = ${c.n(Math.sin(al), 3)}`, 210, 68, { size: 13, align: 'left', color: D.mute });
      kit.txt(ctx, `g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, 210, 90, { size: 13, align: 'left', color: D.mute });
      // the distance travelled against time during the run: a parabola s = at²/2
      const tmax = Math.max(1, Math.ceil(timeTo(end, a) * 2) / 2);
      const g = plot(ctx, { x: 560, y: 34, w: 300, h: 150, xr: [0, tmax], yr: [0, 1.2], xStep: tmax > 2 ? 0.5 : 0.25, yStep: 0.4, xLabel: c.t('t, с', 't, s'), yLabel: c.t('x, м', 'x, m'), fmt: (q) => c.n(q, Math.abs(q * 4 - Math.round(q * 4)) < 1e-6 && q % 0.5 ? 2 : 1), lines: [{ pts: trace, color: '#4f7cc9', width: 2.2 }] });
      kit.line(ctx, g.X(0), g.Y(s), g.X(tmax), g.Y(s), D.red, 1, [4, 3]);
      kit.txt(ctx, S.gate, g.X(tmax) - 4, g.Y(s) - 8, { size: 10, color: D.red, align: 'right' });
      if (tg) kit.circle(ctx, g.X(tg), g.Y(s), 4, D.red, null);
    });
    c.msg.say(S.start);
  },
});
