/** 7.3-5 Distance and displacement: a walk through a street grid. */
import * as kit from '../../kit';
import { pathLength, displacement, neighbours, type Pt } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жол мен орын ауыстырудың айырмашылығын түсіну, оларды өлшеп салыстыру.',
    equipment: ['Қала кварталдарының картасы (бір квартал $100$ м)', 'Мектептен үйге баратын маршрут'],
    theory: [
      'Жол $s$ — дененің траекториясының ұзындығы. Ол тек артады, теріс болмайды.',
      'Орын ауыстыру — бастапқы нүктені соңғы нүктемен қосатын бағытталған кесінді. Оның модулі: $$|r| = √{Δx^2 + Δy^2}$$',
      'Әрқашан $|r| ≤ s$. Дене бастапқы орнына қайтса, орын ауыстыру нөлге тең.',
    ],
    steps: [
      'Тапсырманы таңдаңыз. Карта бойынша А нүктесінен бастап көршілес қиылыстарды басып, жолды салыңыз.',
      'Экранда жолдың ұзындығы $s$ және орын ауыстыру векторы көрсетіледі.',
      'Орын ауыстыру модулін $|r|$ есептеп жазыңыз да, «Кестеге жазу» батырмасын басыңыз.',
      'Үш тапсырманың бәрін орындаңыз: қысқа жол, ұзын жол және үйге қайту.',
    ],
    questions: [
      'Қай жағдайда жол орын ауыстыру модуліне тең болады?',
      'Б нүктесіне әр түрлі жолмен барғанда орын ауыстыру өзгерді ме?',
      'Таксиге жол үшін төлейміз бе, әлде орын ауыстыру үшін бе?',
    ],
  },
  en: {
    aim: 'To understand the difference between distance and displacement, and to measure and compare them.',
    equipment: ['A map of city blocks (one block is $100$ m)', 'A route from school to home'],
    theory: [
      'Distance $s$ is the length of the path. It only grows and is never negative.',
      'Displacement is the arrow from the starting point to the end point. Its size: $$|r| = √{Δx^2 + Δy^2}$$',
      'Always $|r| ≤ s$. If the body comes back to where it started, the displacement is zero.',
    ],
    steps: [
      'Choose a task. Starting at A, click neighbouring crossings on the map to draw the route.',
      'The screen shows the distance $s$ and the displacement arrow.',
      'Work out the size of the displacement $|r|$, enter it and press "Record in the table".',
      'Do all three tasks: a short route, a long route and a round trip home.',
    ],
    questions: [
      'When is the distance equal to the size of the displacement?',
      'Did the displacement change when you reached B by different routes?',
      'Does a taxi charge for distance or for displacement?',
    ],
  },
};

type Task = 'short' | 'long' | 'round';
const W = 900, H = 460, NX = 9, NY = 6, CELL = 66, OX = 70, OY = 50, BLOCK = 100;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Көшелер торы бар қала картасы, А және Б нүктелері', task: 'Тапсырма', t1: 'Б-ға ең қысқа жолмен бар', t2: 'Б-ға ұзынырақ жолмен бар (кемінде 1200 м)', t3: 'Дүкенге барып, А-ға қайт', undo: 'Соңғы қадамды өшіру', clr: 'Жолды тазалау', r: 'Орын ауыстыру |r|', need: 'Алдымен жолды салып, |r| мәнін жазыңыз.', notEnd: 'Жол тапсырмадағы нүктеде аяқталуы керек.', tooShort: 'Бұл жол тым қысқа: кемінде 1200 м болсын.', noShop: 'Алдымен дүкенге (Д) барыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. |r| = ${v} м.`, click: 'Көршілес қиылысты басыңыз.', col: { n: '№', t: 'Тапсырма', s: 's, м', r: '|r|, м', ch: 'Тексеру' }, shop: 'Д' },
      { scene: 'A city map with a grid of streets and points A and B', task: 'Task', t1: 'Go to B by the shortest route', t2: 'Go to B by a longer route (at least 1200 m)', t3: 'Go to the shop and back to A', undo: 'Undo last step', clr: 'Clear the route', r: 'Displacement |r|', need: 'Draw the route first, then enter |r|.', notEnd: 'The route must end at the point in the task.', tooShort: 'This route is too short: make it at least 1200 m.', noShop: 'Visit the shop (S) first.', ok: 'Correct!', bad: (v: string) => `Wrong. |r| = ${v} m.`, click: 'Click a neighbouring crossing.', col: { n: 'No.', t: 'Task', s: 's, m', r: '|r|, m', ch: 'Check' }, shop: 'S' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const A: Pt = [1, 4], B: Pt = [7, 1], SHOP: Pt = [5, 4];
    let task: Task = 'short';
    let path: Pt[] = [A];
    const tS = c.select<Task>({ label: S.task, options: [{ value: 'short', text: S.t1 }, { value: 'long', text: S.t2 }, { value: 'round', text: S.t3 }], value: task, onChange: (a) => { task = a; path = [A]; rE.clear(); } });
    const uB = c.button(S.undo, () => { if (path.length > 1) path.pop(); });
    const cB = c.button(S.clr, () => { path = [A]; });
    const rE = c.entry({ label: S.r, unit: c.t('м', 'm') });
    type Row = { task: Task; s: number; r: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = rE.read();
      if (a === null || path.length < 2) { c.msg.say(S.need); return; }
      const end = path[path.length - 1], goal = task === 'round' ? A : B;
      if (end[0] !== goal[0] || end[1] !== goal[1]) { c.msg.say(S.notEnd); return; }
      const s = pathLength(path) * BLOCK, r = displacement(path) * BLOCK;
      if (task === 'long' && s < 1200 - 1e-6) { c.msg.say(S.tooShort); return; }
      if (task === 'round' && !path.some((p) => p[0] === SHOP[0] && p[1] === SHOP[1])) { c.msg.say(S.noShop); return; }
      const ok = Math.abs(a - r) <= 1 + kit.slack(r);
      table.add({ task, s, r: a, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(r, 0)));
      c.result({ task, s_m: s, r_m: a });
    }, 'pri');
    c.panel(c.group('', tS.el, c.acts(uB, cB)), c.group('', rE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.t, cell: (r) => (r.task === 'short' ? S.t1 : r.task === 'long' ? S.t2 : S.t3) },
      { head: S.col.s, cell: (r) => c.n(r.s, 0) },
      { head: S.col.r, cell: (r) => c.n(r.r, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const P = (p: Pt): [number, number] => [OX + p[0] * CELL, OY + p[1] * CELL];
    st.canvas.addEventListener('click', (e) => {
      const [x, y] = st.point(e);
      const gx = Math.round((x - OX) / CELL), gy = Math.round((y - OY) / CELL);
      if (gx < 0 || gx >= NX || gy < 0 || gy >= NY) return;
      if (Math.hypot(x - P([gx, gy])[0], y - P([gx, gy])[1]) > 24) return;
      tap([gx, gy]);
    });
    function tap(q: Pt) {
      const last = path[path.length - 1];
      if (path.length > 1 && q[0] === path[path.length - 2][0] && q[1] === path[path.length - 2][1]) { path.pop(); return; }
      if (neighbours(last, q)) path.push(q); else c.msg.say(S.click);
    }
    c.view3d(() => ({ path, task, tap: (q: Pt) => tap(q) }));
    c.loop(() => {
      st.begin();
      // blocks
      for (let i = 0; i < NX - 1; i++) for (let j = 0; j < NY - 1; j++) {
        const [x, y] = P([i, j]);
        kit.box(ctx, x + 9, y + 9, CELL - 18, CELL - 18, (i + j) % 3 ? '#eef0f3' : '#e6f0e0', '#d0d4da', 4);
      }
      // streets
      for (let i = 0; i < NX; i++) kit.line(ctx, P([i, 0])[0], P([i, 0])[1], P([i, NY - 1])[0], P([i, NY - 1])[1], '#c3c8d0', 2);
      for (let j = 0; j < NY; j++) kit.line(ctx, P([0, j])[0], P([0, j])[1], P([NX - 1, j])[0], P([NX - 1, j])[1], '#c3c8d0', 2);
      for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) kit.circle(ctx, P([i, j])[0], P([i, j])[1], 4, '#fff', '#adb5bd', 1);
      // scale bar
      kit.line(ctx, OX, H - 24, OX + CELL, H - 24, D.ink, 2);
      kit.txt(ctx, `${BLOCK} ${c.t('м', 'm')}`, OX + CELL / 2, H - 12, { size: 11 });
      // route
      ctx.strokeStyle = '#e8590c'; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.beginPath();
      path.forEach((p, i) => { const [x, y] = P(p); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.stroke();
      // displacement arrow
      if (path.length > 1 && displacement(path) > 0) {
        const [x1, y1] = P(path[0]), [x2, y2] = P(path[path.length - 1]);
        kit.arrow(ctx, x1, y1, x2, y2, D.ac, 2.5, 12);
      }
      // points
      for (const [p, lab, col] of [[A, 'A', D.ac], [B, 'B', '#2b8a3e'], [SHOP, S.shop, '#7048e8']] as const) {
        const [x, y] = P(p as Pt);
        kit.circle(ctx, x, y, 13, col as string, null);
        kit.txt(ctx, lab as string, x, y, { size: 13, weight: 700, color: '#fff' });
      }
      const s = pathLength(path) * BLOCK;
      kit.box(ctx, W - 230, 14, 210, 52, 'rgba(255,255,255,0.95)', D.rule, 6);
      kit.txt(ctx, `${c.t('Жол', 'Distance')} s = ${c.n(s, 0)} ${c.t('м', 'm')}`, W - 125, 32, { size: 14, weight: 600, color: '#e8590c' });
      kit.txt(ctx, c.t('Көк нұсқар — орын ауыстыру', 'Blue arrow: displacement'), W - 125, 52, { size: 11, color: D.ac });
    });
    c.msg.say(c.t('А нүктесінен бастап, қиылыстарды басып жүріңіз.', 'Start at A and click the crossings to walk.'));
  },
});
