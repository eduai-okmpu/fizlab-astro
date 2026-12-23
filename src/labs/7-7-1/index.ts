/** 7.7-1 Finding work from a graph: pull a block, trace F(x), find the area under it. */
import * as kit from '../../kit';
import { profile, area, forceAt, upTo, type Kind, type Pt } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Күш пен орын ауыстыру графигі бойынша механикалық жұмысты анықтауды үйрену.',
    equipment: ['Білеуше', 'Динамометр', 'Өлшеуіш сызғыш', 'Миллиметрлік қағаз (график)'],
    theory: [
      'Тұрақты күштің жұмысы: $$A = Fs$$ Мұнда $F$ — күш, $s$ — күш бағытындағы орын ауыстыру. Жұмыстың бірлігі — джоуль: $1$ Дж $= 1$ Н$·$м.',
      '$F(s)$ графигінде $A = Fs$ — тіктөртбұрыштың ауданы. Күш өзгерсе де, жұмыс график астындағы фигураның ауданына тең.',
      'Күш біркелкі $0$-ден $F$-ке дейін өссе, фигура — үшбұрыш: $$A = {Fs}/2$$',
    ],
    steps: [
      '«Тарту» батырмасын басыңыз. Білеуше жылжығанда динамометр көрсетуі графикке түседі.',
      'График астындағы фигураны тіктөртбұрыш пен үшбұрышқа бөліңіз. Тор бойынша $F$ мен $s$ мәндерін оқыңыз.',
      'Жұмысты есептеп, жауапты жазыңыз.',
      '«Жаңа тапсырма» арқылы графиктің төрт түрін де шешіңіз.',
    ],
    questions: [
      'Неге жұмыс график астындағы ауданға тең?',
      'Серіппені созғанда күш біркелкі өседі. Жұмыс неге $Fs$ емес, ${Fs}/2$-ге тең?',
      'Тордың бір кішкентай шаршысы қанша джоульге сәйкес келеді?',
    ],
  },
  en: {
    aim: 'To learn to find mechanical work from a graph of force against displacement.',
    equipment: ['A wooden block', 'A spring balance', 'A measuring ruler', 'Graph paper'],
    theory: [
      'The work of a constant force is $$A = Fs$$ where $F$ is the force and $s$ the displacement along the force. Work is measured in joules: $1$ J $= 1$ N$·$m.',
      'On an $F(s)$ graph, $A = Fs$ is the area of a rectangle. Even when the force changes, the work equals the area under the graph.',
      'When the force grows evenly from $0$ to $F$, the shape is a triangle: $$A = {Fs}/2$$',
    ],
    steps: [
      'Press "Pull". As the block moves, the balance reading is plotted on the graph.',
      'Split the shape under the graph into rectangles and triangles. Read $F$ and $s$ from the grid.',
      'Work out the work and enter your answer.',
      'Use "New task" to solve all four kinds of graph.',
    ],
    questions: [
      'Why is the work equal to the area under the graph?',
      'When a spring is stretched the force grows evenly. Why is the work ${Fs}/2$ and not $Fs$?',
      'How many joules does one small square of the grid stand for?',
    ],
  },
};

const W = 900, H = 460, PXM = 450, PXN = 25, MAXF = 6;
const KINDS: Kind[] = ['const', 'rise', 'step', 'fall'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Білеуше, динамометр және күш пен орын ауыстыру графигі', pull: 'Тарту', next: 'Жаңа тапсырма', A: 'Жұмыс A', need: 'Алдымен білеушені соңына дейін тартып, жұмысты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. A = ${v} Дж.`, kinds: { const: 'тұрақты күш', rise: 'біркелкі өсетін күш', step: 'секірмелі күш', fall: 'кемитін күш' }, col: { n: '№', k: 'График', s: 's, м', A: 'A, Дж', ch: 'Тексеру' }, zoom: 'Ұлғайтқыш', ax: 'F, Н', ax2: 's, м' },
      { scene: 'A block, a spring balance and a graph of force against displacement', pull: 'Pull', next: 'New task', A: 'Work A', need: 'First pull the block to the end, then enter the work.', ok: 'Correct!', bad: (v: string) => `Wrong. A = ${v} J.`, kinds: { const: 'constant force', rise: 'evenly growing force', step: 'force that jumps', fall: 'falling force' }, col: { n: 'No.', k: 'Graph', s: 's, m', A: 'A, J', ch: 'Check' }, zoom: 'Magnifier', ax: 'F, N', ax2: 's, m' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ki = 0, s = 1, F1 = 4, F2 = 2, pts: Pt[] = [], x = 0, moving = false, Fshow = 0;
    const newTask = (k?: number) => {
      ki = k ?? (ki + 1) % KINDS.length;
      s = kit.rand(0.6, 1.2, 0.2); F1 = kit.rand(2, 6, 1);
      do { F2 = kit.rand(1, 5, 1); } while (F2 === F1);
      pts = profile(KINDS[ki], s, F1, F2); x = 0; moving = false; aE.clear();
    };
    const pB = c.button(S.pull, () => { x = 0; moving = true; });
    const nB = c.button(S.next, () => newTask());
    const aE = c.entry({ label: S.A, unit: c.t('Дж', 'J') });
    type Row = { k: Kind; s: number; A: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = aE.read();
      if (a === null || x < s - 1e-9) { c.msg.say(S.need); return; }
      const A = area(pts), ok = Math.abs(a - A) <= 0.03 * A + kit.slack(A);
      table.add({ k: KINDS[ki], s, A: a, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(A, 2)));
      c.result({ kind: KINDS[ki], s, A: a });
    }, 'pri');
    c.panel(c.group('', c.acts(pB, nB)), c.group('', aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => S.kinds[r.k] },
      { head: S.col.s, cell: (r) => c.n(r.s, 1) },
      { head: S.col.A, cell: (r) => c.n(r.A, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    newTask(0);

    const TY = 140, X0 = 30;
    const balance = (x0: number, y: number, F: number) => {
      const len = MAXF * PXN;
      kit.box(ctx, x0, y - 14, len + 36, 28, '#f2f3f6', D.line, 6);
      ctx.fillStyle = '#fff'; ctx.fillRect(x0 + 12, y - 9, len + 8, 13);
      kit.scale(ctx, { x: x0 + 16, y: y + 4, from: 0, to: MAXF, px: PXN, minor: 0.2, major: 1, side: 1, tick: 8, size: 9 });
      const xp = x0 + 16 + Math.min(F, MAXF) * PXN;
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(xp, y + 8); ctx.lineTo(xp - 5, y + 14); ctx.lineTo(xp + 5, y + 14); ctx.closePath(); ctx.fill();
      kit.line(ctx, xp, y + 3, xp, y + 8, D.red, 2);
    };
    // graph
    const GX = 80, GY = 425, GPX = 450, GPN = 34;
    const gx = (v: number) => GX + v * GPX, gy = (f: number) => GY - f * GPN;
    c.view3d(() => ({ pts, x, F: Fshow, moving, s: pts[pts.length - 1][0] }));
    c.loop((dt) => {
      if (moving) { x = Math.min(s, x + dt * 0.25); if (x >= s) moving = false; }
      Fshow += (forceAt(pts, x) - Fshow) * Math.min(1, dt * 12);
      st.begin();
      // scene: table, ruler, block, balance
      kit.box(ctx, 10, TY, 860, 14, '#e9d8b4', D.woodDark, 2);
      kit.box(ctx, X0 + 52, TY + 16, 1.2 * PXM + 16, 26, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: X0 + 60, y: TY + 16, from: 0, to: 1.2, px: PXM, minor: 0.02, major: 0.1, side: 1, tick: 9, size: 10, fmt: (v: number) => c.n(v, 1) });
      const bx = X0 + x * PXM;
      kit.box(ctx, bx, TY - 40, 60, 40, '#c8964f', D.woodDark, 3);
      kit.line(ctx, bx + 60, TY - 20, bx + 80, TY - 20, '#555', 1.5);
      balance(bx + 80, TY - 20, Fshow);
      kit.txt(ctx, `s = ${c.n(s, 1)} ${c.t('м', 'm')}`, 20, 24, { size: 13, align: 'left', weight: 600 });
      kit.line(ctx, X0 + 60 + s * PXM, TY + 2, X0 + 60 + s * PXM, TY - 70, D.ac, 1.5, [5, 4]);
      kit.txt(ctx, c.t('мәре', 'finish'), X0 + 60 + s * PXM, TY - 78, { size: 11, color: D.ac });
      const xp = bx + 80 + 16 + Math.min(Fshow, MAXF) * PXN;
      kit.inset(ctx, [xp - 34, TY - 36, 68, 32], [660, 200, 220, 104], () => balance(bx + 80, TY - 20, Fshow), S.zoom);
      // graph grid
      for (let v = 0; v <= 1.2 + 1e-9; v += 0.1) kit.line(ctx, gx(v), gy(0), gx(v), gy(MAXF), Math.round(v * 10) % 5 === 0 ? '#adb5bd' : '#e9ecef', 1);
      for (let f = 0; f <= MAXF + 1e-9; f += 0.5) kit.line(ctx, gx(0), gy(f), gx(1.2), gy(f), f % 1 === 0 ? '#adb5bd' : '#e9ecef', 1);
      kit.line(ctx, gx(0), gy(0), gx(1.25), gy(0), D.ink, 1.5); kit.line(ctx, gx(0), gy(0), gx(0), gy(MAXF + 0.4), D.ink, 1.5);
      for (let v = 0; v <= 1.2 + 1e-9; v += 0.2) kit.txt(ctx, c.n(v, 1), gx(v), GY + 12, { size: 10 });
      for (let f = 0; f <= MAXF; f += 1) kit.txt(ctx, String(f), GX - 12, gy(f), { size: 10 });
      kit.txt(ctx, S.ax, GX + 8, gy(MAXF + 0.4), { size: 11, align: 'left' });
      kit.txt(ctx, S.ax2, gx(1.25) + 10, GY, { size: 11, align: 'left' });
      if (x > 0) {
        const part = upTo(pts, x);
        ctx.fillStyle = 'rgba(47,111,223,0.18)'; ctx.beginPath(); ctx.moveTo(gx(0), gy(0));
        for (const [px, pf] of part) ctx.lineTo(gx(px), gy(pf));
        ctx.lineTo(gx(x), gy(0)); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = D.ac; ctx.lineWidth = 2.5; ctx.beginPath();
        part.forEach(([px, pf], i) => (i ? ctx.lineTo(gx(px), gy(pf)) : ctx.moveTo(gx(px), gy(pf)))); ctx.stroke();
      }
    });
    c.msg.say(c.t('«Тарту» батырмасын басып, графикті салыңыз.', 'Press "Pull" to draw the graph.'));
  },
});
