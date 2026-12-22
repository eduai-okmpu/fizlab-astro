/** 7.9-6 Golden rule of mechanics: what a simple machine gains in force it loses in distance, so F·s = P·h. */
import * as kit from '../../kit';
import { G, MACHINES, GAINS, LEVER_SHORT, effort, effortPath, usefulWork, effortWork, leverAngle, type Machine } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жай механизмдер жұмыстан ұтыс бермейтінін, яғни механиканың «алтын ережесін» тексеру.',
    equipment: ['Иінтірек', 'Полиспаст (блоктар жүйесі)', 'Көлбеу жазықтық', 'Жүктер', 'Динамометр', 'Сызғыш'],
    theory: [
      'Жай механизм күштен $k$ есе ұтыс берсе, күш түсірілген нүкте $k$ есе ұзақ жол жүреді: $$F = P/k, s = kh$$',
      'Сондықтан жұмыстар тең (үйкеліс пен механизмнің салмағы ескерілмесе): $$Fs = Ph$$',
      'Бұл — механиканың «алтын ережесі»: күштен қанша есе ұтсақ, жолдан сонша есе ұтыламыз. Жай механизмдердің ешқайсысы жұмыстан ұтыс бермейді.',
    ],
    steps: [
      'Механизмді, күштен ұтысты $k$, жүктің массасын $m$ және көтеру биіктігін $h$ таңдаңыз.',
      '«Іске қосу» батырмасын басыңыз. Динамометр көрсетуін $F$ және күш түсірілген нүктенің жолын $s$ оқыңыз.',
      'Толық жұмысты $A = Fs$ есептеп жазыңыз. Кестеде оны пайдалы жұмыспен $Ph$ салыстырыңыз.',
      'Үш механизмнің әрқайсысымен әр түрлі $k$ үшін қайталаңыз.',
    ],
    questions: [
      '$Fs$ пен $Ph$ туралы қандай қорытынды жасадыңыз?',
      'Онда жай механизмдер не үшін қажет?',
      'Нақты механизмде $Fs$ неге $Ph$-тан сәл үлкен болады?',
    ],
  },
  en: {
    aim: 'To check that simple machines give no gain in work: the "golden rule" of mechanics.',
    equipment: ['A lever', 'A block and tackle (a set of pulleys)', 'An inclined plane', 'Masses', 'A spring balance', 'A ruler'],
    theory: [
      'If a simple machine makes the force $k$ times smaller, the point where the force acts moves $k$ times further: $$F = P/k, s = kh$$',
      'So the work is the same (ignoring friction and the weight of the machine): $$Fs = Ph$$',
      'This is the "golden rule" of mechanics: whatever you gain in force, you lose in distance. No simple machine gives a gain in work.',
    ],
    steps: [
      'Choose the machine, the gain in force $k$, the mass $m$ of the load and the height $h$.',
      'Press "Run". Read the spring balance $F$ and the distance $s$ moved by the point where the force acts.',
      'Work out the total work $A = Fs$ and enter it. In the table, compare it with the useful work $Ph$.',
      'Repeat for each of the three machines with different $k$.',
    ],
    questions: [
      'What did you find about $Fs$ and $Ph$?',
      'Then why do we use simple machines at all?',
      'Why is $Fs$ a little bigger than $Ph$ for a real machine?',
    ],
  },
};

const W = 900, H = 420;

export default kit.defineLab({
  sheet,
  mount(c) {
    const T = c.t(
      { scene: 'Жай механизм жүкті көтереді: иінтірек, полиспаст немесе көлбеу жазықтық', mach: 'Механизм', machs: { lever: 'Иінтірек', pulleys: 'Полиспаст', plane: 'Көлбеу жазықтық' }, k: 'Күштен ұтыс k', m: 'Жүк массасы m', h: 'Биіктік h', run: 'Іске қосу', back: 'Қайтару', A: 'Толық жұмыс A = Fs', need: 'Алдымен механизмді іске қосып, жұмысты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Fs = ${v} Дж.`, col: { n: '№', mc: 'Механизм', k: 'k', P: 'P, Н', h: 'h, м', F: 'F, Н', s: 's, м', Ph: 'Ph, Дж', Fs: 'Fs, Дж', ch: 'Тексеру' }, chart: 'Толық жұмыс пен пайдалы жұмыс', dyn: 'Динамометр', path: 'Күштің жолы' },
      { scene: 'A simple machine lifts a load: a lever, a block and tackle or an inclined plane', mach: 'Machine', machs: { lever: 'Lever', pulleys: 'Block and tackle', plane: 'Inclined plane' }, k: 'Gain in force k', m: 'Load mass m', h: 'Height h', run: 'Run', back: 'Back', A: 'Total work A = Fs', need: 'First run the machine, then enter the work.', ok: 'Correct!', bad: (v: string) => `Wrong. Fs = ${v} J.`, col: { n: 'No.', mc: 'Machine', k: 'k', P: 'P, N', h: 'h, m', F: 'F, N', s: 's, m', Ph: 'Ph, J', Fs: 'Fs, J', ch: 'Check' }, chart: 'Total work against useful work', dyn: 'Spring balance', path: 'Path of the force' },
    );
    const st = c.stage(W, H, T.scene);
    const ctx = st.ctx, D = kit.COL;
    let mc: Machine = 'lever', k = 2, m = 0.5, h = 0.1, p = 0, running = false, done = false;
    const reset = () => { p = 0; running = false; done = false; aE.clear(); };
    const mcSel = c.select<Machine>({ label: T.mach, options: MACHINES.map((x) => ({ value: x, text: T.machs[x] })), value: 'lever', onChange: (v) => { mc = v; reset(); } });
    const kSel = c.select<string>({ label: T.k, options: GAINS.map((g) => ({ value: String(g), text: String(g) })), value: '2', onChange: (v) => { k = Number(v); reset(); } });
    const mS = c.slider({ label: T.m, unit: c.t('кг', 'kg'), min: 0.2, max: 1, step: 0.1, value: m, onInput: (v) => { m = v; reset(); } });
    const hS = c.slider({ label: T.h, unit: c.t('м', 'm'), min: 0.05, max: 0.15, step: 0.01, value: h, onInput: (v) => { h = v; reset(); } });
    const rB = c.button(T.run, () => { reset(); running = true; });
    const bB = c.button(T.back, () => reset());
    const aE = c.entry({ label: T.A, unit: c.t('Дж', 'J') });
    type Row = { mc: Machine; k: number; m: number; h: number; A: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = aE.read();
      if (a === null || !done) { c.msg.say(T.need); return; }
      const A = effortWork(m, h, k), ok = Math.abs(a - A) <= Math.max(0.03 * A, 0.005) + kit.slack(A);
      table.add({ mc, k, m, h, A: a, ok });
      pts.points.push([usefulWork(m, h), a]); pts.points.sort((q, r) => q[0] - r[0]); chart.draw();
      c.msg.say(ok ? T.ok : T.bad(c.n(A, 3)));
      c.result({ machine: mc, k, P: m * G, h, F: effort(m, k), s: effortPath(h, k), A: a });
    }, 'pri');
    c.panel(c.group('', mcSel.el, kSel.el, c.acts(rB, bB)), c.group('', mS.el, hS.el), c.group('', aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: T.col.n, cell: (_, i) => String(i + 1) },
      { head: T.col.mc, cell: (r) => T.machs[r.mc] },
      { head: T.col.k, cell: (r) => String(r.k) },
      { head: T.col.P, cell: (r) => c.n(r.m * G, 2) },
      { head: T.col.h, cell: (r) => c.n(r.h, 2) },
      { head: T.col.F, cell: (r) => c.n(effort(r.m, r.k), 2) },
      { head: T.col.s, cell: (r) => c.n(effortPath(r.h, r.k), 2) },
      { head: T.col.Ph, cell: (r) => c.n(usefulWork(r.m, r.h), 3) },
      { head: T.col.Fs, cell: (r) => c.n(r.A, 3) },
      { head: T.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: T.chart, xLabel: c.t('Ph, Дж', 'Ph, J'), yLabel: c.t('Fs, Дж', 'Fs, J'), x: [0, 1.5], y: [0, 1.5], legend: true });
    const pts = chart.add({ name: c.t('Өлшеулер', 'Measurements'), color: '#2f6fdf', points: [], dots: true });
    chart.add({ name: 'Fs = Ph', color: '#adb5bd', points: [[0, 0], [1.5, 1.5]], dash: [5, 4] });
    chart.draw();

    const load = (x: number, yTop: number) => { kit.box(ctx, x - 22, yTop, 44, 34, '#9aa1ad', D.metalDark, 3); kit.txt(ctx, `${c.n(m, 1)} ${c.t('кг', 'kg')}`, x, yTop + 17, { size: 11, color: '#fff', weight: 600 }); };
    const hand = (x: number, y: number) => kit.box(ctx, x - 14, y, 28, 20, '#f1c27d', D.line, 8);
    c.view3d(() => ({ mc, k, m, h, p, done, name: T.machs[mc] }));
    c.loop((dt) => {
      if (running) { p = Math.min(1, p + dt / 2.5); if (p >= 1) { running = false; done = true; } }
      const hy = h * p, sy = k * hy, F = effort(m, k);
      st.begin();
      kit.box(ctx, 0, 380, 620, 40, D.table, null, 0);
      if (mc === 'lever') {
        const PX = 220, cx = 220, cy = 190, a = leverAngle(hy);
        const L1 = LEVER_SHORT * PX, L2 = k * LEVER_SHORT * PX;
        kit.box(ctx, cx - 18, cy, 36, 190, D.metal, D.metalDark, 2);
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
        kit.box(ctx, -L1 - 10, -6, L1 + L2 + 20, 12, D.wood, D.woodDark, 3);
        ctx.restore();
        kit.circle(ctx, cx, cy, 6, D.metalDark, null);
        const lx = cx - L1 * Math.cos(a), ly = cy - L1 * Math.sin(a), rx = cx + L2 * Math.cos(a), ry = cy + L2 * Math.sin(a);
        kit.line(ctx, lx, ly, lx, ly + 20, D.line, 1.5); load(lx, ly + 20);
        kit.line(ctx, rx, ry, rx, ry + 30, D.line, 1.5); hand(rx, ry + 30);
        kit.arrow(ctx, rx + 24, ry, rx + 24, ry + 40, D.red, 2, 7);
      } else if (mc === 'pulleys') {
        const PX = 300, topY = 60, bot0 = 280, by = bot0 - hy * PX, gap = 26, x0 = 230 - ((k - 1) * gap) / 2;
        kit.box(ctx, 0, 0, 620, 22, '#d0d4db', null, 0);
        kit.box(ctx, x0 - 20, topY - 14, (k - 1) * gap + 40, 28, '#e7e9ee', D.metalDark, 6);
        kit.line(ctx, 230, 22, 230, topY - 14, D.metalDark, 3);
        for (let i = 0; i < k; i++) kit.line(ctx, x0 + i * gap, topY + 14, x0 + i * gap, by - 12, '#7a5c2e', 2);
        kit.box(ctx, x0 - 20, by - 12, (k - 1) * gap + 40, 24, '#e7e9ee', D.metalDark, 6);
        kit.line(ctx, 230, by + 12, 230, by + 30, D.metalDark, 2); load(230, by + 30);
        const ex = x0 + (k - 1) * gap + 60, ey = 150 + sy * PX;
        kit.line(ctx, x0 + (k - 1) * gap + 20, topY, ex, topY, '#7a5c2e', 2);
        kit.line(ctx, ex, topY, ex, ey, '#7a5c2e', 2); hand(ex, ey);
        kit.arrow(ctx, ex + 24, ey - 20, ex + 24, ey + 20, D.red, 2, 7);
        kit.txt(ctx, c.t(`${k} жіп`, `${k} strands`), x0 - 30, (topY + by) / 2, { size: 12, color: D.mute, align: 'right' });
      } else {
        const PX = 700, x0 = 60, y0 = 380, Lm = k * h, cos = Math.sqrt(Lm * Lm - h * h) / Lm, al = Math.asin(h / Lm);
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + Lm * cos * PX, y0 - h * PX); ctx.lineTo(x0 + Lm * cos * PX, y0); ctx.closePath();
        ctx.fillStyle = '#e9d8b4'; ctx.fill(); ctx.strokeStyle = D.woodDark; ctx.lineWidth = 2; ctx.stroke();
        ctx.save(); ctx.translate(x0, y0); ctx.rotate(-al);
        const bx = sy * PX;
        kit.box(ctx, Math.min(bx, Lm * PX - 46), -30, 44, 30, '#9aa1ad', D.metalDark, 3);
        kit.txt(ctx, `${c.n(m, 1)} ${c.t('кг', 'kg')}`, Math.min(bx, Lm * PX - 46) + 22, -15, { size: 11, color: '#fff', weight: 600 });
        kit.arrow(ctx, Math.min(bx, Lm * PX - 46) + 50, -15, Math.min(bx, Lm * PX - 46) + 90, -15, D.red, 2, 7);
        ctx.restore();
        kit.txt(ctx, `L = ${c.n(Lm, 2)} ${c.t('м', 'm')}`, x0 + (Lm * cos * PX) / 2, y0 + 20, { size: 12, color: D.mute });
      }
      // readouts
      const pane = (y: number, label: string, v: string) => { kit.box(ctx, 650, y, 230, 58, '#212529', null, 8); kit.txt(ctx, label, 765, y + 16, { size: 11, color: '#adb5bd' }); kit.txt(ctx, v, 765, y + 40, { size: 20, color: '#69db7c', weight: 700 }); };
      pane(30, `P = mg`, `${c.n(m * G, 2)} ${c.t('Н', 'N')}`);
      pane(100, T.dyn, running || done ? `${c.n(F, 2)} ${c.t('Н', 'N')}` : `0 ${c.t('Н', 'N')}`);
      pane(170, c.t('Жүктің көтерілуі', 'Rise of the load'), `${c.n(hy, 3)} ${c.t('м', 'm')}`);
      pane(240, T.path, `${c.n(sy, 3)} ${c.t('м', 'm')}`);
    });
    c.msg.say(c.t('Механизмді таңдап, «Іске қосу» батырмасын басыңыз.', 'Choose a machine and press "Run".'));
  },
});
