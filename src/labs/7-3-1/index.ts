/** 7.3-1 Investigating the position–time graph of a toy car. */
import * as kit from '../../kit';
import { position, slope, type Stage } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Дененің координатасының уақытқа тәуелділік графигін тұрғызып, графиктен жылдамдықты анықтау.',
    equipment: ['Метр белгілері бар жол (0–10 м)', 'Ойыншық машина', 'Секундомер (әр секунд сайын координатаны жазады)'],
    theory: [
      'Координата $x$ — дененің санақ басынан қашықтығы. Бірқалыпты қозғалыста: $$x = x_0 + v t$$',
      'Графиктегі түзудің еңісі жылдамдыққа тең: $$v = {x_2 - x_1}/{t_2 - t_1}$$ Түзу төмендесе, дене кері бағытта қозғалады ($v < 0$), горизонталь түзу — дене тұр.',
    ],
    steps: [
      'Қозғалыс түрін, бастапқы координатаны $x_0$ және жылдамдықты $v$ таңдаңыз.',
      '«Бастау» батырмасын басыңыз. Әр секунд сайын $t$ пен $x$ кестеге жазылады, график сызылады.',
      'Графиктен екі нүкте алып, жылдамдықты есептеңіз де, оны жазып тексеріңіз.',
      'Жылдамдықты өзгертіп, тәжірибені қайталаңыз. Графиктердің еңісін салыстырыңыз.',
    ],
    questions: [
      'Жылдамдық артқанда график қалай өзгерді?',
      'Машина кері жүргенде графиктің түрі қандай?',
      '«Жүр — тоқта — жүр» қозғалысының графигінде тоқтау бөлігі қалай көрінеді?',
    ],
  },
  en: {
    aim: 'To plot the position–time graph of a moving body and find its speed from the graph.',
    equipment: ['A track marked in metres (0–10 m)', 'A toy car', 'A stopwatch that records the position every second'],
    theory: [
      'The position $x$ is the distance of the body from the origin. For uniform motion: $$x = x_0 + v t$$',
      'The slope of the graph equals the speed: $$v = {x_2 - x_1}/{t_2 - t_1}$$ A falling line means the body moves backwards ($v < 0$); a flat line means it is standing still.',
    ],
    steps: [
      'Choose the kind of motion, the starting position $x_0$ and the speed $v$.',
      'Press "Start". Every second $t$ and $x$ go into the table and the graph is drawn.',
      'Take two points on the graph, work out the speed, enter it and check it.',
      'Change the speed and repeat. Compare how steep the graphs are.',
    ],
    questions: [
      'How did the graph change when the speed increased?',
      'What does the graph look like when the car moves backwards?',
      'In a "go — stop — go" motion, how does the stop show on the graph?',
    ],
  },
};

type Kind = 'uniform' | 'stop' | 'back';
const W = 900, H = 230, X0 = 60, PX = 76, TRACK = 150, TMAX = 10;
const COLORS = ['#1d2bd8', '#d9480f', '#2b8a3e', '#7048e8', '#c2255c'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Метр белгілері бар жолдағы ойыншық машина және секундомер', kind: 'Қозғалыс', k1: 'бірқалыпты', k2: 'жүр — тоқта — жүр', k3: 'алға, сосын кері', x0: 'Бастапқы координата x₀', v: 'Жылдамдық v', vEnt: 'Графиктен табылған v', check: 'Тексеру', need: 'Алдымен тәжірибе жасап, v мәнін жазыңыз.', ok: (v: string) => `Дұрыс: v = ${v} м/с.`, bad: (v: string) => `Қате. Графиктің бірінші бөлігінің еңісі ${v} м/с.`, col: { n: 'Өлшеу', t: 't, с', x: 'x, м' }, chart: 'Координатаның уақытқа тәуелділігі', cx: 't, с', cy: 'x, м', run: 'өлшеу', end: 'Тәжірибе аяқталды. Графиктен жылдамдықты табыңыз.' },
      { scene: 'A toy car on a track marked in metres, with a stopwatch', kind: 'Motion', k1: 'uniform', k2: 'go — stop — go', k3: 'forward, then back', x0: 'Starting position x₀', v: 'Speed v', vEnt: 'v found from the graph', check: 'Check', need: 'Run the experiment first, then enter v.', ok: (v: string) => `Correct: v = ${v} m/s.`, bad: (v: string) => `Wrong. The slope of the first part of the graph is ${v} m/s.`, col: { n: 'Run', t: 't, s', x: 'x, m' }, chart: 'Position against time', cx: 't, s', cy: 'x, m', run: 'run', end: 'Finished. Find the speed from the graph.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let kind: Kind = 'uniform', x0 = 1, v = 0.8, t = 0, running = false, runNo = 0, lastSec = -1, lastV: number | null = null;
    let stages: Stage[] = [];
    const build = (): Stage[] => kind === 'uniform' ? [{ v, dt: TMAX }] : kind === 'stop' ? [{ v, dt: 3 }, { v: 0, dt: 3 }, { v, dt: 4 }] : [{ v, dt: 5 }, { v: -v, dt: 5 }];
    const fits = () => { const s = build(); for (let k = 0; k <= TMAX; k++) { const x = position(x0, s, k); if (x < -0.01 || x > 10.01) return false; } return true; };
    const kS = c.select<Kind>({ label: S.kind, options: [{ value: 'uniform', text: S.k1 }, { value: 'stop', text: S.k2 }, { value: 'back', text: S.k3 }], value: kind, onChange: (k) => { kind = k; if (k === 'back' && v < 0) vS.set(Math.abs(v)); clampV(); } });
    const xS = c.slider({ label: S.x0, unit: c.t('м', 'm'), min: 0, max: 10, step: 0.5, value: x0, digits: 1, onInput: (a) => { x0 = a; clampV(); } });
    const vS = c.slider({ label: S.v, unit: c.t('м/с', 'm/s'), min: -1, max: 1, step: 0.1, value: v, digits: 1, onInput: (a) => { v = a; clampV(); } });
    function clampV() {
      // keep the car on the track for the whole run
      let guard = 0;
      while (!fits() && guard++ < 25) { v = Math.round((v - Math.sign(v || 1) * 0.1) * 10) / 10; }
      vS.set(v, true);
      if (!running) { t = 0; }
    }
    const goB = c.button(c.w.start, () => {
      stages = build(); t = 0; lastSec = -1; running = true; runNo++; lastV = v;
      series = chart.add({ name: `${S.run} ${runNo} (v = ${c.n(v, 1)})`, color: COLORS[(runNo - 1) % COLORS.length], points: [], dots: true });
      sync();
    }, 'pri');
    const vE = c.entry({ label: S.vEnt, unit: c.t('м/с', 'm/s') });
    const chB = c.button(S.check, () => {
      const a = vE.read();
      if (a === null || lastV === null) { c.msg.say(S.need); return; }
      const s = build();
      const right = slope(0, position(x0, s, 0), 1, position(x0, s, 1));
      c.msg.say(Math.abs(a - right) < 0.051 + kit.slack(right) ? S.ok(c.n(right, 1)) : S.bad(c.n(right, 1)));
      c.result({ v_from_graph: a });
    });
    c.panel(c.group('', kS.el, xS.el, vS.el, c.acts(goB)), c.group('', vE.el, c.acts(chB)));
    type Row = { run: number; t: number; x: number };
    const table = c.table<Row>([
      { head: S.col.n, cell: (r) => String(r.run) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.x, cell: (r) => c.n(r.x, 1) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.cx, yLabel: S.cy, x: [0, TMAX], y: [0, 10], legend: true });
    let series = chart.add({ name: '', color: D.ac, points: [] });
    chart.remove(series);
    chart.draw();
    function sync() { for (const el of [kS, xS, vS]) el.setDisabled(running); goB.disabled = running; }

    const car = (x: number, dir: number) => {
      const X = X0 + x * PX, y = TRACK;
      ctx.save(); ctx.translate(X, y); if (dir < 0) ctx.scale(-1, 1);
      kit.box(ctx, -26, -30, 52, 20, '#e8590c', '#a4400a', 6);
      kit.box(ctx, -14, -42, 26, 14, '#ffd8a8', '#a4400a', 4);
      kit.circle(ctx, -15, -8, 8, '#333', null); kit.circle(ctx, 15, -8, 8, '#333', null);
      ctx.restore();
      kit.line(ctx, X, y + 4, X, y + 18, D.red, 2);
    };
    c.view3d(() => ({ kind, x0, t, running, runNo, lastSec, st: running || t > 0 ? stages : build() }));
    c.loop((dt) => {
      if (running) {
        t = Math.min(TMAX, t + dt);
        const sec = Math.floor(t + 1e-9);
        while (lastSec < sec) {
          lastSec++;
          const x = position(x0, stages, lastSec);
          table.add({ run: runNo, t: lastSec, x });
          series.points.push([lastSec, x]); chart.draw();
        }
        if (t >= TMAX) { running = false; sync(); c.msg.say(S.end); }
      }
      st.begin();
      const s = running || t > 0 ? stages : build();
      const x = position(x0, s, t);
      // track
      kit.box(ctx, X0 - 20, TRACK, 10 * PX + 40, 12, '#d8dbe1', D.metalDark, 2);
      kit.scale(ctx, { x: X0, y: TRACK + 12, from: 0, to: 10, px: PX, minor: 0.5, major: 1, side: -1, tick: 12, size: 13 });
      kit.txt(ctx, c.t('x, м', 'x, m'), X0 + 10 * PX + 30, TRACK + 34, { size: 12, color: D.mute });
      // the trail of marks left each second
      for (let k = 0; k <= Math.min(lastSec, TMAX) && (running || t > 0); k++) {
        const X = X0 + position(x0, s, k) * PX;
        kit.circle(ctx, X, TRACK - 60 + (k % 2) * 6, 3, D.ac, null);
      }
      const vNow = position(x0, s, t + 0.01) - position(x0, s, t);
      car(x, vNow < -1e-6 ? -1 : 1);
      kit.txt(ctx, `t = ${c.n(t, 1)} ${c.t('с', 's')}`, W - 20, 24, { align: 'right', size: 16, weight: 600 });
      kit.txt(ctx, `x = ${c.n(x, 2)} ${c.t('м', 'm')}`, W - 20, 48, { align: 'right', size: 14, color: D.mute });
    });
    c.msg.say(c.t('Қозғалысты баптап, «Бастау» батырмасын басыңыз.', 'Set up the motion and press "Start".'));
  },
});
