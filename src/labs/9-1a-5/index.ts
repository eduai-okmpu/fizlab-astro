/** 9.1A-5 Drag two vectors on a grid; build their sum or difference and find the components and the length of the result. */
import * as kit from '../../kit';
import { add, sub, length, angle, type V } from './physics';
import { mark } from '../_lib/D-mech';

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
      'Векторлардың ұштарын тышқанмен жылжытып (немесе «Кездейсоқ векторлар» батырмасын басып), $a$ және $b$ векторларын орнатыңыз. Бір торкөз — бір бірлік.',
      'Амалды (қосу немесе азайту) және салу ережесін таңдаңыз.',
      'Нәтижелік вектордың проекцияларын $R_x$, $R_y$ торкөздерден санап, модулін $R$ есептеңіз де, енгізіңіз.',
      'Кестеге жазыңыз. Әр түрлі векторлармен кемінде төрт рет қайталаңыз.',
    ],
    questions: [
      'Үшбұрыш ережесі мен параллелограмм ережесі бірдей нәтиже бере ме?',
      'Қандай жағдайда $|a + b| = a + b$? Ал $|a + b| = |a - b|$ қашан орындалады?',
      'Вектор оське перпендикуляр болса, оның сол оське проекциясы неге тең?',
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
    ],
  },
};

const W = 900, H = 460, OX = 450, OY = 230, U = 26;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Торкөз, екі вектор және олардың қосындысы немесе айырмасы', op: 'Амал', ops: { add: 'Қосу: a + b', sub: 'Азайту: a − b' }, rule: 'Салу ережесі', rules: { tri: 'Үшбұрыш', par: 'Параллелограмм' }, rnd: 'Кездейсоқ векторлар', rx: 'Rx', ry: 'Ry', r: 'Модулі R', need: 'Rx, Ry және R мәндерін енгізіңіз.', ok: 'Дұрыс!', bad: (x: string, y: string, r: string) => `Қате. Rx = ${x}, Ry = ${y}, R = ${r}.`, col: { n: '№', a: 'a⃗', b: 'b⃗', op: 'Амал', rx: 'Rx', ry: 'Ry', r: 'R', al: 'α, °', ch: 'Тексеру' }, drag: 'Векторлардың ұштарын жылжытыңыз.' },
      { scene: 'A grid, two vectors and their sum or difference', op: 'Operation', ops: { add: 'Add: a + b', sub: 'Subtract: a − b' }, rule: 'Rule', rules: { tri: 'Triangle', par: 'Parallelogram' }, rnd: 'Random vectors', rx: 'Rx', ry: 'Ry', r: 'Size R', need: 'Enter Rx, Ry and R.', ok: 'Correct!', bad: (x: string, y: string, r: string) => `Wrong. Rx = ${x}, Ry = ${y}, R = ${r}.`, col: { n: 'No.', a: 'a⃗', b: 'b⃗', op: 'Operation', rx: 'Rx', ry: 'Ry', r: 'R', al: 'α, °', ch: 'Check' }, drag: 'Drag the tips of the vectors.' },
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
      const [rx, ry] = R(), ok = x === rx && y === ry && Math.abs(r - length(R())) <= 0.06;
      table.add({ a: [...a], b: [...b], op, x, y, r, ok });
      c.msg.say(ok ? S.ok : S.bad(String(rx), String(ry), c.n(length(R()), 2)));
      c.result({ ax: a[0], ay: a[1], bx: b[0], by: b[1], op, Rx: x, Ry: y, R: r });
    }, 'pri');
    c.panel(c.group('', oS.el, rS.el, c.acts(rnB)), c.group('', xE.el, yE.el, rE.el, c.acts(recB)));
    const vs = (v: V) => `(${v[0]}; ${v[1]})`;
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.a, cell: (r) => vs(r.a) },
      { head: S.col.b, cell: (r) => vs(r.b) },
      { head: S.col.op, cell: (r) => (r.op === 'add' ? 'a⃗ + b⃗' : 'a⃗ − b⃗') },
      { head: S.col.rx, cell: (r) => String(r.x) },
      { head: S.col.ry, cell: (r) => String(r.y) },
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
    c.loop(() => {
      st.begin();
      for (let i = -16; i <= 16; i++) kit.line(ctx, OX + i * U, OY - 8 * U, OX + i * U, OY + 8 * U, i ? D.rule : D.ink, i ? 1 : 1.4);
      for (let j = -8; j <= 8; j++) kit.line(ctx, OX - 16 * U, OY + j * U, OX + 16 * U, OY + j * U, j ? D.rule : D.ink, j ? 1 : 1.4);
      kit.txt(ctx, 'x', OX + 16 * U - 8, OY + 12, { size: 13, weight: 600 }); kit.txt(ctx, 'y', OX + 12, OY - 8 * U + 8, { size: 13, weight: 600 });
      for (let i = -16; i <= 16; i += 2) if (i) kit.txt(ctx, String(i), OX + i * U, OY + 12, { size: 9, color: D.mute });
      for (let j = -8; j <= 8; j += 2) if (j) kit.txt(ctx, String(j), OX - 10, OY - j * U, { size: 9, color: D.mute, align: 'right' });
      const O: [number, number] = [OX, OY], A = P(a), B = P(b), r = R(), Rp = P(r);
      const nb: V = op === 'add' ? b : [-b[0], -b[1]];
      if (rule === 'tri') {
        vec(A, P(add(a, nb)), op === 'add' ? '#5f8fe8' : D.violet, 2.2);
        if (op === 'sub') kit.txt(ctx, '−b⃗', (A[0] + Rp[0]) / 2 + 12, (A[1] + Rp[1]) / 2 - 10, { size: 13, color: D.violet, weight: 600 });
      } else {
        const NB = P(nb);
        if (op === 'sub') { vec(O, NB, D.violet, 2.2); kit.txt(ctx, '−b⃗', NB[0] + 14, NB[1] - 10, { size: 13, color: D.violet, weight: 600 }); }
        vec(A, Rp, D.mute, 1, [5, 4]); vec(NB, Rp, D.mute, 1, [5, 4]);
      }
      // projections of the result on the axes
      if (length(r)) {
        kit.line(ctx, Rp[0], Rp[1], Rp[0], OY, D.green, 1.2, [3, 3]); kit.line(ctx, Rp[0], Rp[1], OX, Rp[1], D.green, 1.2, [3, 3]);
        ctx.strokeStyle = D.green; ctx.lineWidth = 4; ctx.globalAlpha = 0.5;
        ctx.beginPath(); ctx.moveTo(OX, OY); ctx.lineTo(Rp[0], OY); ctx.moveTo(OX, OY); ctx.lineTo(OX, Rp[1]); ctx.stroke(); ctx.globalAlpha = 1;
        vec(O, Rp, D.green, 3.5);
      }
      vec(O, A, D.red); vec(O, B, D.ac);
      kit.circle(ctx, A[0], A[1], 6, '#fff', D.red, 2); kit.circle(ctx, B[0], B[1], 6, '#fff', D.ac, 2);
      kit.txt(ctx, 'a⃗', A[0] + 12, A[1] - 12, { size: 15, color: D.red, weight: 700 });
      kit.txt(ctx, 'b⃗', B[0] + 12, B[1] - 12, { size: 15, color: D.ac, weight: 700 });
      if (length(r)) kit.txt(ctx, 'R⃗', Rp[0] + 14, Rp[1] + 14, { size: 15, color: D.green, weight: 700 });
      kit.txt(ctx, `a⃗ = ${vs(a)},  |a⃗| = ${c.n(length(a), 2)}`, 16, 16, { size: 13, align: 'left', color: D.red, bg: 'rgba(255,255,255,0.9)' });
      kit.txt(ctx, `b⃗ = ${vs(b)},  |b⃗| = ${c.n(length(b), 2)}`, 16, 38, { size: 13, align: 'left', color: D.ac, bg: 'rgba(255,255,255,0.9)' });
      kit.txt(ctx, op === 'add' ? 'R⃗ = a⃗ + b⃗' : 'R⃗ = a⃗ − b⃗', 16, 60, { size: 13, align: 'left', color: D.green, weight: 600, bg: 'rgba(255,255,255,0.9)' });
    });
    c.msg.say(S.drag);
  },
});
