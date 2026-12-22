/** 9.1A-8 A car moves in stages; x(t), v(t) and a(t) are drawn live. Read the slope and the area of the v(t) graph. */
import * as kit from '../../kit';
import { STAGE_T, stateAt, totalTime, displacement, speeds, randomProgramme, type Stage } from './physics';
import { plot, mark } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жылдамдық пен үдеудің уақытқа тәуелділік графиктерін салу және оқу: $v(t)$ графигінің еңісі бойынша үдеуді, ал астындағы аудан бойынша орын ауыстыруды табу.',
    equipment: ['Жол және автомобиль моделі', '$x(t)$, $v(t)$, $a(t)$ графиктерін салатын құрылғы'],
    theory: [
      'Теңүдемелі қозғалыста $a(t)$ графигі — уақыт осіне параллель түзу, ал $v(t)$ графигі — көлбеу түзу: $v = v_0 + at$.',
      '$v(t)$ графигінің еңісі үдеуге тең: $$a = {Δv}/{Δt}$$ Түзу өссе $a > 0$, кемісе $a < 0$, горизонталь болса $a = 0$.',
      '$v(t)$ графигінің астындағы аудан сан жағынан орын ауыстыруға тең. Трапеция үшін: $$s = {(v_0 + v)t}/2$$',
      '$x(t)$ графигі теңүдемелі қозғалыста — парабола бөлігі, бірқалыпты қозғалыста — түзу.',
    ],
    steps: [
      '«Зерттеу» режимінде әр кезеңнің үдеуін $a_1$, $a_2$, $a_3$ және бастапқы жылдамдықты $v_0$ таңдап, «Бастау» батырмасын басыңыз. Үш графиктің пішінін салыстырыңыз.',
      '«Тапсырма» режиміне ауысып, «Жаңа тапсырма» батырмасын басыңыз. Қозғалыс бағдарламасы жасырын.',
      'Қозғалыс аяқталған соң, $v(t)$ графигінен көрсетілген кезеңдегі үдеуді (еңісті) және $12$ с ішіндегі орын ауыстыруды (ауданды) табыңыз.',
      'Мәндерді енгізіп, кестеге жазыңыз. Сонда жасырылған $x(t)$ және $a(t)$ графиктері ашылады: жауабыңызды солармен салыстырыңыз. Кемінде үш тапсырма орындаңыз.',
    ],
    questions: [
      'Үдеу нөлге тең кезеңде $v(t)$ және $x(t)$ графиктері қандай болады?',
      '$v(t)$ графигі бойынша орын ауыстыруды қалай табасыз?',
      'Тежелу кезеңінде $a(t)$ графигі уақыт осінің қай жағында жатады?',
      'Тапсырмада $v(t)$ графигінің ауданы бойынша тапқан $s$ мәнін кестеге жазғаннан кейін ашылатын $x(t)$ графигінің соңғы мәнімен салыстырыңыз. Неге олар тең?',
    ],
  },
  en: {
    aim: 'To draw and read velocity–time and acceleration–time graphs: find the acceleration from the slope of the $v(t)$ graph and the displacement from the area under it.',
    equipment: ['A road and a model car', 'A recorder that draws the $x(t)$, $v(t)$ and $a(t)$ graphs'],
    theory: [
      'In uniformly accelerated motion the $a(t)$ graph is a line parallel to the time axis and the $v(t)$ graph is a sloping line: $v = v_0 + at$.',
      'The slope of the $v(t)$ graph is the acceleration: $$a = {Δv}/{Δt}$$ A rising line means $a > 0$, a falling one $a < 0$, a level one $a = 0$.',
      'The area under the $v(t)$ graph equals the displacement. For a trapezium: $$s = {(v_0 + v)t}/2$$',
      'In uniformly accelerated motion the $x(t)$ graph is part of a parabola; in uniform motion it is a straight line.',
    ],
    steps: [
      'In "Explore" mode choose the acceleration of each stage $a_1$, $a_2$, $a_3$ and the starting speed $v_0$, then press "Start". Compare the shapes of the three graphs.',
      'Switch to "Task" mode and press "New task". The motion programme is hidden.',
      'When the motion is over, use the $v(t)$ graph to find the acceleration (slope) in the stage asked and the displacement in $12$ s (area).',
      'Enter the values and record them. The hidden $x(t)$ and $a(t)$ graphs then appear: compare your answers with them. Do at least three tasks.',
    ],
    questions: [
      'What do the $v(t)$ and $x(t)$ graphs look like in a stage with zero acceleration?',
      'How do you find the displacement from the $v(t)$ graph?',
      'On which side of the time axis does the $a(t)$ graph lie while the car brakes?',
      'In a task, compare the $s$ you found from the area under $v(t)$ with the last value of the $x(t)$ graph, which appears after you record. Why are they equal?',
    ],
  },
};

const W = 900, H = 500;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Жолдағы автомобиль және оның x(t), v(t), a(t) графиктері', mode: 'Режим', modes: { explore: 'Зерттеу', task: 'Тапсырма' }, v0: 'Бастапқы жылдамдық v₀', a: (k: number) => `${k}-кезеңдегі үдеу a${'₁₂₃'[k - 1]}`, go: 'Бастау', nw: 'Жаңа тапсырма', ak: (k: number) => `${k}-кезеңдегі үдеу`, s: 'Орын ауыстыру s (12 с)', need: 'Тапсырманы бастап, қозғалыс аяқталған соң мәндерді енгізіңіз.', ok: 'Дұрыс!', bad: (a: string, s: string) => `Қате. a = ${a} м/с², s = ${s} м.`, col: { n: '№', k: 'Кезең', a: 'a, м/с²', s: 's, м', ra: 'Дұрыс a', rs: 'Дұрыс s', ch: 'Тексеру' }, ask: (k: number) => `Тапсырма: ${k}-кезеңдегі үдеуді және 12 с ішіндегі орын ауыстыруды табыңыз.`, stage: 'кезең', hidden: 'Бұл график жауапты кестеге жазғаннан кейін ашылады.', start: 'Үдеулерді таңдап, «Бастау» батырмасын басыңыз.' },
      { scene: 'A car on a road and its x(t), v(t), a(t) graphs', mode: 'Mode', modes: { explore: 'Explore', task: 'Task' }, v0: 'Starting speed v₀', a: (k: number) => `Acceleration in stage ${k}, a${'₁₂₃'[k - 1]}`, go: 'Start', nw: 'New task', ak: (k: number) => `Acceleration in stage ${k}`, s: 'Displacement s (12 s)', need: 'Start a task and enter the values when the motion is over.', ok: 'Correct!', bad: (a: string, s: string) => `Wrong. a = ${a} m/s², s = ${s} m.`, col: { n: 'No.', k: 'Stage', a: 'a, m/s²', s: 's, m', ra: 'Right a', rs: 'Right s', ch: 'Check' }, ask: (k: number) => `Task: find the acceleration in stage ${k} and the displacement in 12 s.`, stage: 'stage', hidden: 'This graph appears after you record your answer.', start: 'Choose the accelerations and press "Start".' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: 'explore' | 'task' = 'explore', v0 = 2, acc = [1, 0, -0.5], hidden = randomProgramme(), ask = 1, t = 0, running = false, finished = false, shown = false;
    const prog = (): { v0: number; stages: Stage[] } => (mode === 'task' ? hidden : { v0, stages: acc.map((a) => ({ a, dt: STAGE_T })) });
    const restart = () => { t = 0; running = true; finished = false; };
    const mS = c.select<'explore' | 'task'>({ label: S.mode, options: [{ value: 'explore', text: S.modes.explore }, { value: 'task', text: S.modes.task }], value: 'explore', onChange: (v) => { mode = v; t = 0; running = false; finished = false; for (const s of [vS, ...aS]) s.setDisabled(v === 'task'); if (v === 'task') newTask(); } });
    const vS = c.slider({ label: S.v0, unit: c.t('м/с', 'm/s'), min: 0, max: 6, step: 1, value: v0, onInput: (v) => { v0 = v; restart(); } });
    const aS = [1, 2, 3].map((k) => c.slider({ label: S.a(k), unit: c.t('м/с²', 'm/s²'), min: -2, max: 2, step: 0.5, value: acc[k - 1], onInput: (v) => { acc[k - 1] = v; restart(); } }));
    const goB = c.button(S.go, restart);
    const newTask = () => { hidden = randomProgramme(); ask = 1 + Math.floor(Math.random() * 3); shown = false; aE.clear(); sE.clear(); restart(); c.msg.say(S.ask(ask)); };
    const nB = c.button(S.nw, () => { if (mode !== 'task') { mode = 'task'; (mS.el.querySelector('select') as HTMLSelectElement).value = 'task'; mS.value = 'task'; for (const s of [vS, ...aS]) s.setDisabled(true); } newTask(); });
    const aE = c.entry({ label: S.ak(1), unit: c.t('м/с²', 'm/s²') });
    const sE = c.entry({ label: S.s, unit: c.t('м', 'm') });
    type Row = { k: number; a: number; s: number; ra: number; rs: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = aE.read(), s = sE.read();
      if (mode !== 'task' || !finished || a === null || s === null) { c.msg.say(S.need); return; }
      const ra = hidden.stages[ask - 1].a, rs = displacement(hidden.v0, hidden.stages);
      const ok = Math.abs(a - ra) <= 0.05 + kit.slack(ra) && Math.abs(s - rs) <= Math.max(0.5, rs * 0.02) + kit.slack(rs);
      table.add({ k: ask, a, s, ra, rs, ok }); shown = true;
      c.msg.say(ok ? S.ok : S.bad(c.n(ra, 1), c.n(rs, 1)));
      c.result({ stage: ask, a, s, rightA: ra, rightS: rs });
    }, 'pri');
    const aLabel = aE.el.querySelector('label') as HTMLElement;
    c.panel(c.group('', mS.el, vS.el, ...aS.map((s) => s.el), c.acts(goB, nB)), c.group('', aE.el, sE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => String(r.k) },
      { head: S.col.a, cell: (r) => c.n(r.a, 1) },
      { head: S.col.s, cell: (r) => c.n(r.s, 1) },
      { head: S.col.ra, cell: (r) => c.n(r.ra, 1) },
      { head: S.col.rs, cell: (r) => c.n(r.rs, 1) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);

    const nice = (v: number, s: number) => Math.ceil(v / s) * s;
    // a graph kept hidden during a task until the answer is recorded
    const hide = (x: number, name: string) => {
      kit.box(ctx, x, 150, 230, 290, '#f5f6f8', D.rule, 4);
      kit.txt(ctx, name, x + 115, 270, { size: 22, color: '#c3c7cf', weight: 700 });
      kit.txtWrap(ctx, S.hidden, x + 115, 300, 200, { size: 12, color: D.mute, align: 'center' });
    };
    c.view3d(() => ({ mode, v0, acc, hidden, t, running, finished, shown }));
    c.loop((dt) => {
      aLabel.textContent = S.ak(ask);
      const p = prog(), TT = totalTime(p.stages);
      if (running) { t = Math.min(TT, t + dt * 1.5); if (t >= TT) { running = false; finished = true; } }
      const pts: [number, number, number, number][] = [];
      for (let q = 0; q <= TT + 1e-9; q += 0.1) pts.push([q, ...stateAt(p.v0, p.stages, q)]);
      const xs = pts.map((q) => q[1]), vs = speeds(p.v0, p.stages);
      const xmin = Math.min(0, ...xs), xmax = Math.max(10, ...xs), vmin = Math.min(0, ...vs), vmax = Math.max(2, ...vs);
      const [x, v, a] = stateAt(p.v0, p.stages, t);
      st.begin();
      // road and car
      ctx.fillStyle = '#868e96'; ctx.fillRect(20, 40, 860, 36);
      for (let q = 20; q < 880; q += 36) kit.line(ctx, q, 58, q + 18, 58, '#fff', 2);
      const rx = (X: number) => 60 + ((X - xmin) / (xmax - xmin)) * 780;
      kit.box(ctx, rx(x) - 26, 18, 52, 22, '#2f6fdf', D.line, 6);
      kit.circle(ctx, rx(x) - 14, 42, 6, '#343a40', null); kit.circle(ctx, rx(x) + 14, 42, 6, '#343a40', null);
      const open = mode === 'explore' || shown;
      kit.txt(ctx, open ? `t = ${c.n(t, 1)} ${c.t('с', 's')}   x = ${c.n(x, 1)} ${c.t('м', 'm')}   v = ${c.n(v, 1)} ${c.t('м/с', 'm/s')}` : `t = ${c.n(t, 1)} ${c.t('с', 's')}`, 450, 98, { size: 13 });
      const sub = (pick: number): [number, number][] => pts.filter((q) => q[0] <= t + 1e-9).map((q) => [q[0], q[pick]]);
      const fmt = (q: number) => kit.numShort(q, 1, c.lang);
      const xr: [number, number] = [Math.floor(xmin / 10) * 10, nice(xmax, 10)];
      if (open) plot(ctx, { x: 50, y: 150, w: 230, h: 290, xr: [0, TT], yr: xr, xStep: 2, yStep: xr[1] - xr[0] > 60 ? 20 : 10, xLabel: c.t('t, с', 't, s'), yLabel: c.t('x, м', 'x, m'), fmt, lines: [{ pts: sub(1), color: D.violet }] });
      else hide(50, 'x(t)');
      const vr: [number, number] = [Math.floor(vmin), nice(vmax + 0.5, 2)];
      const vp = plot(ctx, { x: 345, y: 150, w: 230, h: 290, xr: [0, TT], yr: vr, xStep: 2, yStep: 1, xLabel: c.t('t, с', 't, s'), yLabel: c.t('v, м/с', 'v, m/s'), fmt, lines: [{ pts: sub(2), color: D.ac, width: 2.5 }] });
      for (let k = 1; k < 3; k++) kit.line(ctx, vp.X(k * STAGE_T), 150, vp.X(k * STAGE_T), 440, D.orange, 1, [4, 3]);
      for (let k = 0; k < 3; k++) kit.txt(ctx, `${k + 1}`, vp.X((k + 0.5) * STAGE_T), 162, { size: 11, color: k + 1 === ask && mode === 'task' ? D.red : D.orange, weight: 700 });
      if (open) plot(ctx, { x: 640, y: 150, w: 230, h: 290, xr: [0, TT], yr: [-2.5, 2.5], xStep: 2, yStep: 0.5, xLabel: c.t('t, с', 't, s'), yLabel: c.t('a, м/с²', 'a, m/s²'), fmt, lines: [{ pts: sub(3), color: D.red }] });
      else hide(640, 'a(t)');
      if (mode === 'explore') kit.txt(ctx, `a = ${c.n(a, 1)} ${c.t('м/с²', 'm/s²')}`, 755, 476, { size: 12, color: D.mute });
      else kit.txt(ctx, S.ask(ask), 450, 484, { size: 12, color: D.red });
    });
    c.msg.say(S.start);
  },
});
