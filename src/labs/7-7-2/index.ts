/** 7.7-2 Comparing the work of gravity and of friction along different paths. */
import * as kit from '../../kit';
import { G, MASS, MU, GRAVITY_PATHS, TABLE_PATHS, pathLength, pointAt, gravityWork, frictionWork, type Pt } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ауырлық күшінің жұмысы мен үйкеліс күшінің жұмысының дене жүретін жолға қалай тәуелді екенін салыстыру.',
    equipment: ['Білеуше', 'Динамометр', 'Өлшеуіш таспа', 'Көлбеу науа және баспалдақ', 'Үстел'],
    theory: [
      'Дене $h$ биіктікке төмен түскенде ауырлық күшінің жұмысы: $$A = mgh$$ Ол дененің қандай жолмен түскеніне тәуелсіз, тек бастапқы және соңғы биіктікке тәуелді. Дене жоғары көтерілсе, жұмыс теріс.',
      'Үйкеліс күші қозғалысқа әрқашан қарсы бағытталған, сондықтан оның жұмысы теріс және жолдың ұзындығына тәуелді: $$A = −F_"үйк" L$$',
      'Тұйық жолмен қайта оралғанда ауырлық күшінің жұмысы нөлге тең, ал үйкеліс күшінің жұмысы нөлге тең емес.',
    ],
    steps: [
      '«Ауырлық күші» режимінде динамометрден білеушенің салмағын $P = mg$, сызғыштан биіктікті $h$ оқыңыз.',
      'Жолды таңдап, «Қозғалту» батырмасын басыңыз. Таспа жүрілген жолды $L$ көрсетеді. Ауырлық күшінің жұмысын есептеп жазыңыз.',
      '«Үйкеліс күші» режимінде білеушені үстел бетімен әр жолмен A нүктесінен B нүктесіне сүйреңіз. Динамометрден $F_"үйк"$ оқып, $A = −F_"үйк" L$ есептеңіз.',
      'Графикте екі күштің жұмысын жол ұзындығымен салыстырыңыз.',
    ],
    questions: [
      'Ауырлық күшінің жұмысы жолдың пішініне тәуелді ме?',
      'Неге үйкеліс күшінің жұмысы әрқашан теріс?',
      'Білеуше орнына қайта оралғанда әр күштің жұмысы неге тең болды?',
    ],
  },
  en: {
    aim: 'To compare how the work of gravity and the work of friction depend on the path a body takes.',
    equipment: ['A wooden block', 'A spring balance', 'A measuring tape', 'A slope and steps', 'A table'],
    theory: [
      'When a body comes down a height $h$, the work of gravity is $$A = mgh$$ It does not depend on the path, only on the starting and finishing heights. When the body goes up, the work is negative.',
      'Friction always acts against the motion, so its work is negative and depends on the length of the path: $$A = −F_"fr" L$$',
      'On a closed path back to the start, the work of gravity is zero, but the work of friction is not.',
    ],
    steps: [
      'In "Gravity" mode, read the block’s weight $P = mg$ on the balance and the height $h$ on the ruler.',
      'Choose a path and press "Move". The tape shows the distance $L$ travelled. Work out the work of gravity and enter it.',
      'In "Friction" mode, drag the block across the table from A to B along each path. Read $F_"fr"$ on the balance and work out $A = −F_"fr" L$.',
      'On the graph, compare the work of the two forces with the length of the path.',
    ],
    questions: [
      'Does the work of gravity depend on the shape of the path?',
      'Why is the work of friction always negative?',
      'What was the work of each force when the block came back to where it started?',
    ],
  },
};

const W = 900, H = 440;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Білеуше, динамометр және әртүрлі жолдар', mode: 'Күш', grav: 'Ауырлық күші', fric: 'Үйкеліс күші', path: 'Жол', move: 'Қозғалту', A: 'Жұмыс A', need: 'Алдымен білеушені қозғалтып, жұмысты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. A = ${v} Дж.`, gp: { vertical: 'тік төмен', steep: 'тік көлбеу (45°)', gentle: 'жайпақ көлбеу (30°)', stairs: 'баспалдақпен', back: 'төмен және кері жоғары' }, tp: { straight: 'түзу', corner: 'бұрышпен айналып', zigzag: 'иректеп', back: 'барып-қайту' }, col: { n: '№', f: 'Күш', p: 'Жол', L: 'L, м', A: 'A, Дж', ch: 'Тексеру' }, tape: 'Таспа', dyn: 'Динамометр', zoom: 'Ұлғайтқыш', chart: 'Жұмыстың жол ұзындығына тәуелділігі' },
      { scene: 'A block, a spring balance and different paths', mode: 'Force', grav: 'Gravity', fric: 'Friction', path: 'Path', move: 'Move', A: 'Work A', need: 'First move the block, then enter the work.', ok: 'Correct!', bad: (v: string) => `Wrong. A = ${v} J.`, gp: { vertical: 'straight down', steep: 'steep slope (45°)', gentle: 'gentle slope (30°)', stairs: 'down the steps', back: 'down and back up' }, tp: { straight: 'straight', corner: 'round a corner', zigzag: 'zigzag', back: 'there and back' }, col: { n: 'No.', f: 'Force', p: 'Path', L: 'L, m', A: 'A, J', ch: 'Check' }, tape: 'Tape', dyn: 'Spring balance', zoom: 'Magnifier', chart: 'Work against path length' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let grav = true, pi = 0, l = 0, moving = false, done = false, Fshow = 0;
    const paths = () => (grav ? GRAVITY_PATHS : TABLE_PATHS);
    const pts = (): Pt[] => paths()[pi].pts;
    const names = () => (grav ? S.gp : S.tp) as Record<string, string>;
    const reset = () => { l = 0; moving = false; done = false; aE.clear(); };
    const fill = () => pathSel.el.querySelector('select')!.replaceChildren(...paths().map((p, i) => { const o = document.createElement('option'); o.value = String(i); o.textContent = names()[p.key]; return o; }));
    const modeSel = c.select<string>({ label: S.mode, options: [{ value: 'g', text: S.grav }, { value: 'f', text: S.fric }], value: 'g', onChange: (v) => { grav = v === 'g'; pi = 0; fill(); reset(); } });
    const pathSel = c.select<string>({ label: S.path, options: GRAVITY_PATHS.map((p, i) => ({ value: String(i), text: S.gp[p.key as keyof typeof S.gp] })), value: '0', onChange: (v) => { pi = Number(v); reset(); } });
    const mB = c.button(S.move, () => { reset(); moving = true; });
    const aE = c.entry({ label: S.A, unit: c.t('Дж', 'J') });
    const Ffr = MU * MASS * G;
    const truth = () => (grav ? gravityWork(MASS, pts()) : frictionWork(Ffr, pts()));
    type Row = { g: boolean; key: string; L: number; A: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = aE.read();
      if (a === null || !done) { c.msg.say(S.need); return; }
      const A = truth(), ok = Math.abs(a - A) <= Math.max(0.03 * Math.abs(A), 0.03) + kit.slack(A);
      const L = pathLength(pts());
      table.add({ g: grav, key: paths()[pi].key, L, A: a, ok });
      (grav ? gS : fS).points.push([L, a]); (grav ? gS : fS).points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(A, 2)));
      c.result({ force: grav ? 'gravity' : 'friction', path: paths()[pi].key, L, A: a });
    }, 'pri');
    c.panel(c.group('', modeSel.el, pathSel.el, c.acts(mB)), c.group('', aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.f, cell: (r) => (r.g ? S.grav : S.fric) },
      { head: S.col.p, cell: (r) => (r.g ? (S.gp as Record<string, string>)[r.key] : (S.tp as Record<string, string>)[r.key]) },
      { head: S.col.L, cell: (r) => c.n(r.L, 2) },
      { head: S.col.A, cell: (r) => c.n(r.A, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('L, м', 'L, m'), yLabel: c.t('A, Дж', 'A, J'), x: [0, 1.8], y: [-3.5, 3], legend: true });
    const gS = chart.add({ name: S.grav, color: '#2f6fdf', points: [], dots: true });
    const fS = chart.add({ name: S.fric, color: '#c92a2a', points: [], dots: true });

    const drawPath = (p: Pt[], map: (q: Pt) => Pt, color: string, w: number, dash?: number[]) => {
      ctx.strokeStyle = color; ctx.lineWidth = w; ctx.setLineDash(dash ?? []); ctx.beginPath();
      p.forEach((q, i) => { const [X, Y] = map(q); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); ctx.stroke(); ctx.setLineDash([]);
    };
    const balance = (x0: number, y: number, F: number) => {
      const PXN = 50, MAX = 4, len = MAX * PXN;
      kit.box(ctx, x0, y - 14, len + 36, 28, '#f2f3f6', D.line, 6);
      ctx.fillStyle = '#fff'; ctx.fillRect(x0 + 12, y - 9, len + 8, 13);
      kit.scale(ctx, { x: x0 + 16, y: y + 4, from: 0, to: MAX, px: PXN, minor: 0.1, major: 1, side: 1, tick: 8, size: 9 });
      const xp = x0 + 16 + F * PXN;
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(xp, y + 8); ctx.lineTo(xp - 5, y + 14); ctx.lineTo(xp + 5, y + 14); ctx.closePath(); ctx.fill();
      kit.line(ctx, xp, y + 3, xp, y + 8, D.red, 2);
      return xp;
    };
    c.view3d(() => ({ grav, pts: pts(), l, F: Fshow, done, name: names()[paths()[pi].key] }));
    c.loop((dt) => {
      const L = pathLength(pts());
      if (moving) { l = Math.min(L, l + dt * (grav ? 0.3 : 0.12)); if (l >= L) { moving = false; done = true; } }
      Fshow += ((grav ? 0 : moving ? Ffr : 0) - Fshow) * Math.min(1, dt * 8);
      st.begin();
      const tape = `${S.tape}: L = ${c.n(l, 2)} ${c.t('м', 'm')}`;
      if (grav) {
        const PX = 400, AX = 150, GY = 380;
        const map = (q: Pt): Pt => [AX + q[0] * PX, GY - q[1] * PX];
        kit.box(ctx, 20, GY, 560, 14, '#dee2e6', D.line, 0);
        kit.box(ctx, 40, GY - 0.5 * PX, AX - 40, 0.5 * PX, '#f1f3f5', D.line, 0);
        kit.box(ctx, 52, GY - 0.6 * PX, 30, 0.6 * PX, '#f3e3b9', D.woodDark, 2);
        kit.scale(ctx, { x: 82, y: GY, from: 0, to: 0.6, px: PX, minor: 0.01, major: 0.1, vertical: true, side: -1, tick: 8, size: 10, fmt: (v: number) => c.n(v, 1) });
        for (const [i, p] of GRAVITY_PATHS.entries()) if (i !== pi) drawPath(p.pts, map, '#ced4da', 2, [5, 4]);
        drawPath(pts(), map, D.ac, 3);
        const [X, Y] = map(pointAt(pts(), l));
        kit.box(ctx, X - 18, Y - 22, 36, 22, '#c8964f', D.woodDark, 2);
        kit.arrow(ctx, X, Y - 11, X, Y + 40, D.red, 2); kit.txt(ctx, 'mg', X + 8, Y + 34, { size: 12, color: D.red, align: 'left' });
        kit.txt(ctx, 'A', AX - 10, GY - 0.5 * PX - 30, { size: 14, weight: 700 });
        kit.txt(ctx, 'h', 100, GY - 0.25 * PX, { size: 14, weight: 600, color: D.mute });
        // weighing on a dynamometer
        const hook = kit.dynamometer(ctx, 700, 40, MASS * G, 10, { minor: 0.1, major: 1, len: 220, unit: c.t('Н', 'N') });
        kit.line(ctx, 700, hook, 700, hook + 10, '#555', 1.5);
        kit.box(ctx, 682, hook + 10, 36, 22, '#c8964f', D.woodDark, 2);
        kit.inset(ctx, [672, 40 + 16 + 4.9 * 22 - 18, 56, 36], [770, 120, 120, 78], () => kit.dynamometer(ctx, 700, 40, MASS * G, 10, { minor: 0.1, major: 1, len: 220, unit: c.t('Н', 'N') }), S.zoom);
        kit.txt(ctx, tape, 600, 400, { size: 13, align: 'left', weight: 600 });
      } else {
        const PX = 600, AX = 100, AY = 330;
        const map = (q: Pt): Pt => [AX + q[0] * PX, AY - q[1] * PX];
        kit.box(ctx, 40, 80, 620, 300, '#efe1c4', D.woodDark, 6);
        for (const [i, p] of TABLE_PATHS.entries()) if (i !== pi) drawPath(p.pts, map, 'rgba(0,0,0,0.15)', 2, [5, 4]);
        drawPath(pts(), map, D.ac, 3);
        kit.txt(ctx, 'A', AX - 18, AY + 4, { size: 14, weight: 700 }); kit.txt(ctx, 'B', AX + 0.8 * PX + 18, AY + 4, { size: 14, weight: 700 });
        const [X, Y] = map(pointAt(pts(), l));
        kit.box(ctx, X - 16, Y - 12, 32, 24, '#c8964f', D.woodDark, 2);
        kit.txt(ctx, `m = ${c.n(MASS * 1000, 0)} ${c.t('г', 'g')}`, 50, 64, { size: 13, align: 'left', weight: 600 });
        kit.txt(ctx, S.dyn, 680, 60, { size: 12, align: 'left', color: D.mute });
        const xp = balance(680, 100, Fshow);
        kit.inset(ctx, [xp - 30, 86, 60, 30], [690, 150, 180, 90], () => balance(680, 100, Fshow), S.zoom);
        kit.txt(ctx, tape, 680, 290, { size: 13, align: 'left', weight: 600 });
      }
    });
    c.msg.say(c.t('Жолды таңдап, «Қозғалту» батырмасын басыңыз.', 'Choose a path and press "Move".'));
  },
});
