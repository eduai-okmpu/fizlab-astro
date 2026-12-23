/** 9.1A-5 Drag two vectors on a grid; build their sum or difference and find the components and the length of the result. */
import * as kit from '../../kit';
import { add, sub, length, angle, type V } from './physics';
import { mark } from '../_lib/D-mech';
import { vecName, sideOf } from '../_lib/QA-L';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Векторларды үшбұрыш және параллелограмм ережелерімен қосуды, азайтуды және векторды координаталар осьтеріне проекциялауды үйрену.',
    equipment: ['Торкөз қағаздағы координаталар жүйесі', 'Жылжымалы екі вектор $a$ және $b$'],
    theory: [
      'Векторлық шама сан мәнімен және бағытымен сипатталады (орын ауыстыру, жылдамдық, күш). Вектордың осьтерге проекциялары: $$a_x = a "cos " α, a_y = a "sin " α$$',
      'Үшбұрыш ережесі: $b$ векторының басын $a$ векторының ұшына қояды, қосынды $a$-ның басынан $b$-ның ұшына бағытталады. Параллелограмм ережесі де сол нәтижені береді.',
      'Қосындының проекциялары қосылғыштар проекцияларының қосындысына тең: $R_x = a_x + b_x$, $R_y = a_y + b_y$. Модулі: $$R = √{R_x^2 + R_y^2}$$',
      'Айырма: $a - b = a + (-b)$, мұндағы $-b$ — $b$-ға қарама-қарсы вектор.',
    ],
    steps: [
      'Векторлардың ұштарын тінтуірмен жылжытып (немесе «Кездейсоқ векторлар» батырмасын басып), $a$ және $b$ векторларын орнатыңыз. Бір торкөз — бір бірлік.',
      'Амалды (қосу немесе азайту) және салу ережесін таңдаңыз.',
      'Нәтижелік вектордың проекцияларын $R_x$, $R_y$ торкөздерден санап, модулін $R$ есептеңіз де, енгізіңіз.',
      'Кестеге жазыңыз. Әртүрлі векторлармен кемінде төрт рет қайталаңыз.',
    ],
    questions: [
      'Үшбұрыш ережесі мен параллелограмм ережесі бірдей нәтиже бере ме?',
      'Қандай жағдайда $|a + b| = a + b$? Ал $|a + b| = |a - b|$ қашан орындалады?',
      'Вектор оське перпендикуляр болса, оның сол оське проекциясы неге тең?',
      'Кестедегі әр қосу үшін $R$ мен $a + b$ (модульдердің қосындысы) мәндерін салыстырыңыз. Қайсысы үлкен және олар қашан тең болады?',
    ],
  },
  en: {
    aim: 'To learn to add and subtract vectors by the triangle and parallelogram rules and to find the components of a vector along the axes.',
    equipment: ['A coordinate grid', 'Two vectors $a$ and $b$ that can be dragged'],
    theory: [
      'A vector quantity has a size and a direction (displacement, velocity, force). Its components along the axes are $$a_x = a "cos " α, a_y = a "sin " α$$',
      'Triangle rule: put the tail of $b$ at the tip of $a$; the sum goes from the tail of $a$ to the tip of $b$. The parallelogram rule gives the same result.',
      'The components of the sum are the sums of the components: $R_x = a_x + b_x$, $R_y = a_y + b_y$. Its size is $$R = √{R_x^2 + R_y^2}$$',
      'Difference: $a - b = a + (-b)$, where $-b$ is the vector opposite to $b$.',
    ],
    steps: [
      'Drag the tips of the vectors (or press "Random vectors") to set $a$ and $b$. One grid square is one unit.',
      'Choose the operation (add or subtract) and the rule for drawing it.',
      'Count the components of the result $R_x$, $R_y$ on the grid, work out its size $R$ and enter them.',
      'Record them. Repeat at least four times with different vectors.',
    ],
    questions: [
      'Do the triangle rule and the parallelogram rule give the same result?',
      'When is $|a + b| = a + b$? When is $|a + b| = |a - b|$?',
      'If a vector is perpendicular to an axis, what is its component along that axis?',
      'For each sum in your table compare $R$ with $a + b$ (the sum of the sizes). Which is larger, and when are they equal?',
    ],
  },
};

const W = 900, H = 460, OX = 450, OY = 230, U = 26;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Торкөз, екі вектор және олардың қосындысы немесе айырмасы', op: 'Амал', ops: { add: 'Қосу: a + b', sub: 'Азайту: a − b' }, rule: 'Салу ережесі', rules: { tri: 'Үшбұрыш', par: 'Параллелограмм' }, rnd: 'Кездейсоқ векторлар', rx: 'Rx', ry: 'Ry', r: 'Модулі R', need: 'Rx, Ry және R мәндерін енгізіңіз.', ok: 'Дұрыс!', bad: (x: string, y: string, r: string) => `Қате. Rx = ${x}, Ry = ${y}, R = ${r}.`, col: { n: '№', a: 'a⃗', b: 'b⃗', op: 'Амал', rx: 'Rx', ry: 'Ry', r: 'R', al: 'α, °', ch: 'Тексеру' }, cell: '1 торкөз = 1 бірлік', drag: 'Векторлардың ұштарын жылжытыңыз.' },
      { scene: 'A grid, two vectors and their sum or difference', op: 'Operation', ops: { add: 'Add: a + b', sub: 'Subtract: a − b' }, rule: 'Rule', rules: { tri: 'Triangle', par: 'Parallelogram' }, rnd: 'Random vectors', rx: 'Rx', ry: 'Ry', r: 'Size R', need: 'Enter Rx, Ry and R.', ok: 'Correct!', bad: (x: string, y: string, r: string) => `Wrong. Rx = ${x}, Ry = ${y}, R = ${r}.`, col: { n: 'No.', a: 'a⃗', b: 'b⃗', op: 'Operation', rx: 'Rx', ry: 'Ry', r: 'R', al: 'α, °', ch: 'Check' }, cell: '1 grid square = 1 unit', drag: 'Drag the tips of the vectors.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let a: V = [5, 2], b: V = [2, 3], op: 'add' | 'sub' = 'add', rule: 'tri' | 'par' = 'tri', drag: 'a' | 'b' | null = null;
    const R = () => (op === 'add' ? add(a, b) : sub(a, b));
    const clearE = () => { xE.clear(); yE.clear(); rE.clear(); };
    const oS = c.select<'add' | 'sub'>({ label: S.op, options: [{ value: 'add', text: S.ops.add }, { value: 'sub', text: S.ops.sub }], value: 'add', onChange: (v) => { op = v; clearE(); } });
    const rS = c.select<'tri' | 'par'>({ label: S.rule, options: [{ value: 'tri', text: S.rules.tri }, { value: 'par', text: S.rules.par }], value: 'tri', onChange: (v) => { rule = v; } });
    const ri = (m: number) => Math.round(Math.random() * 2 * m) - m;
    const rnB = c.button(S.rnd, () => { a = [ri(7), ri(4)]; b = [ri(7), ri(4)]; if (!length(a)) a = [3, 1]; if (!length(b)) b = [1, 3]; clearE(); });
    const xE = c.entry({ label: S.rx, unit: '' }), yE = c.entry({ label: S.ry, unit: '' }), rE = c.entry({ label: S.r, unit: '' });
    type Row = { a: V; b: V; op: 'add' | 'sub'; x: number; y: number; r: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const x = xE.read(), y = yE.read(), r = rE.read();
      if (x === null || y === null || r === null) { c.msg.say(S.need); return; }
      const [rx, ry] = R(), ok = x === rx && y === ry && Math.abs(r - length(R())) <= 0.06 + kit.slack(length(R()));
      table.add({ a: [...a], b: [...b], op, x, y, r, ok });
      c.msg.say(ok ? S.ok : S.bad(sg(rx), sg(ry), c.n(length(R()), 2)));
      c.result({ ax: a[0], ay: a[1], bx: b[0], by: b[1], op, Rx: x, Ry: y, R: r });
    }, 'pri');
    c.panel(c.group('', oS.el, rS.el, c.acts(rnB)), c.group('', xE.el, yE.el, rE.el, c.acts(recB)));
    const sg = (x: number) => (x < 0 ? `−${-x}` : String(x));
    const vs = (v: V) => `(${sg(v[0])}; ${sg(v[1])})`;
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.a, cell: (r) => vs(r.a) },
      { head: S.col.b, cell: (r) => vs(r.b) },
      { head: S.col.op, cell: (r) => (r.op === 'add' ? 'a⃗ + b⃗' : 'a⃗ − b⃗') },
      { head: S.col.rx, cell: (r) => sg(r.x) },
      { head: S.col.ry, cell: (r) => sg(r.y) },
      { head: S.col.r, cell: (r) => c.n(r.r, 2) },
      { head: S.col.al, cell: (r) => c.n(angle(r.op === 'add' ? add(r.a, r.b) : sub(r.a, r.b)), 0) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);

    const P = (v: V): [number, number] => [OX + v[0] * U, OY - v[1] * U];
    const snap = (x: number, y: number): V => [kit.clamp(Math.round((x - OX) / U), -8, 8), kit.clamp(Math.round((OY - y) / U), -4, 4)];
    st.canvas.style.touchAction = 'none';
    st.canvas.addEventListener('pointerdown', (e) => {
      const [x, y] = st.point(e), [ax, ay] = P(a), [bx, by] = P(b);
      drag = Math.hypot(x - ax, y - ay) < 18 ? 'a' : Math.hypot(x - bx, y - by) < 18 ? 'b' : null;
      if (drag) st.canvas.setPointerCapture?.(e.pointerId);
    });
    st.canvas.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const [x, y] = st.point(e), v = snap(x, y);
      if (!length(v)) return;
      if (drag === 'a') a = v; else b = v;
      clearE();
    });
    const end = () => { drag = null; };
    st.canvas.addEventListener('pointerup', end); st.canvas.addEventListener('pointercancel', end);

    const vec = (from: [number, number], to: [number, number], col: string, w = 3, dash?: number[]) => {
      if (dash) { kit.line(ctx, from[0], from[1], to[0], to[1], col, 1.8, dash); return; }
      kit.arrow(ctx, from[0], from[1], to[0], to[1], col, w, 12);
    };
    c.view3d(() => ({ a, b, op, rule, R: R() }));
    c.loop(() => {
      st.begin();
      for (let i = -16; i <= 16; i++) if (i) kit.line(ctx, OX + i * U, OY - 8 * U, OX + i * U, OY + 8 * U, '#e6e8ed', 1);
      for (let j = -8; j <= 8; j++) if (j) kit.line(ctx, OX - 16 * U, OY + j * U, OX + 16 * U, OY + j * U, '#e6e8ed', 1);
      kit.arrow(ctx, OX - 16 * U, OY, OX + 16 * U + 14, OY, D.ink, 1.4, 9); kit.arrow(ctx, OX, OY + 8 * U, OX, OY - 8 * U - 14, D.ink, 1.4, 9);
      kit.txt(ctx, 'x', OX + 16 * U + 14, OY + 14, { size: 14, weight: 600 }); kit.txt(ctx, 'y', OX - 14, OY - 8 * U - 10, { size: 14, weight: 600 });
      for (let i = -14; i <= 14; i += 2) if (i) kit.txt(ctx, String(i), OX + i * U, OY + 13, { size: 11, color: D.mute });
      for (let j = -8; j <= 8; j += 2) if (j) kit.txt(ctx, String(j), OX - 7, OY - j * U, { size: 11, color: D.mute, align: 'right' });
      kit.txt(ctx, '0', OX - 7, OY + 12, { size: 11, color: D.mute, align: 'right' });
      const O: [number, number] = [OX, OY], A = P(a), B = P(b), r = R(), Rp = P(r);
      const nb: V = op === 'add' ? b : [-b[0], -b[1]];
      if (rule === 'tri') {
        const col = op === 'add' ? '#5f8fe8' : D.violet, E = P(add(a, nb));
        vec(A, E, col, 2.2);
        const [lx, ly] = sideOf(A, E, -16);
        vecName(ctx, op === 'add' ? 'b' : '−b', lx, ly, col, 14);
      } else {
        const NB = P(nb);
        if (op === 'sub') { vec(O, NB, D.violet, 2.2); const [lx, ly] = sideOf(O, NB, -16); vecName(ctx, '−b', lx, ly, D.violet, 14); }
        vec(A, Rp, D.mute, 1, [5, 4]); vec(NB, Rp, D.mute, 1, [5, 4]);
      }
      // projections of the result on the axes
      if (length(r)) {
        kit.line(ctx, Rp[0], Rp[1], Rp[0], OY, D.green, 1.2, [3, 3]); kit.line(ctx, Rp[0], Rp[1], OX, Rp[1], D.green, 1.2, [3, 3]);
        ctx.strokeStyle = D.green; ctx.lineWidth = 5; ctx.globalAlpha = 0.45;
        ctx.beginPath(); ctx.moveTo(OX, OY); ctx.lineTo(Rp[0], OY); ctx.moveTo(OX, OY); ctx.lineTo(OX, Rp[1]); ctx.stroke(); ctx.globalAlpha = 1;
        if (r[0]) kit.txt(ctx, 'Rx', (OX + Rp[0]) / 2, OY + (r[1] >= 0 ? 26 : -12), { size: 12, color: D.green, weight: 600 });
        if (r[1]) kit.txt(ctx, 'Ry', OX + (r[0] >= 0 ? -22 : 22), (OY + Rp[1]) / 2, { size: 12, color: D.green, weight: 600 });
        vec(O, Rp, D.green, 3.5);
      }
      vec(O, A, D.red); vec(O, B, D.ac);
      kit.circle(ctx, A[0], A[1], 6, '#fff', D.red, 2); kit.circle(ctx, B[0], B[1], 6, '#fff', D.ac, 2);
      const [ax, ay] = sideOf(O, A, 15), [bx, by] = sideOf(O, B, 15);
      vecName(ctx, 'a', ax, ay, D.red); vecName(ctx, 'b', bx, by, D.ac);
      if (length(r)) { const [rx, ry] = sideOf(O, Rp, -16); vecName(ctx, 'R', rx, ry, D.green); }
      kit.txt(ctx, `a = ${vs(a)},  |a| = ${c.n(length(a), 2)}`, 16, 18, { size: 13, align: 'left', color: D.red, bg: 'rgba(255,255,255,0.9)' });
      kit.txt(ctx, `b = ${vs(b)},  |b| = ${c.n(length(b), 2)}`, 16, 40, { size: 13, align: 'left', color: D.ac, bg: 'rgba(255,255,255,0.9)' });
      kit.txt(ctx, op === 'add' ? 'R = a + b' : 'R = a − b', 16, 62, { size: 13, align: 'left', color: D.green, weight: 600, bg: 'rgba(255,255,255,0.9)' });
      kit.txt(ctx, S.cell, W - 16, H - 14, { size: 11, align: 'right', color: D.mute, bg: 'rgba(255,255,255,0.9)' });
    });
    c.msg.say(S.drag);
  },
});
