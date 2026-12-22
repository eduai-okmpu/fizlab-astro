/** 7.2-4 Estimating measurement uncertainty with rulers of different scale division. */
import * as kit from '../../kit';
import { mean, instrumentError, spread, relative } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Бір дененің ұзындығын бөлік құндары әртүрлі сызғыштармен бірнеше рет өлшеп, өлшеу қателігін бағалау.',
    equipment: ['Ағаш білеуше', 'Бөлік құны 1 см, 0,5 см және 1 мм сызғыштар'],
    theory: [
      'Ұзындық екі ұшының көрсетулерінің айырмасына тең: $L = x_2 - x_1$.',
      'Бірнеше өлшеудің орташа мәні: $$⟨L⟩ = {L_1 + L_2 + … + L_N}/N$$',
      'Абсолют қателік: $ΔL = c/2$. Салыстырмалы қателік: $$ε = {ΔL}/{⟨L⟩}·100%$$ Нәтиже: $L = ⟨L⟩ ± ΔL$.',
    ],
    steps: [
      'Сызғышты таңдаңыз. Білеушенің сол жақ ұшының $x_1$ және оң жақ ұшының $x_2$ көрсетуін ұлғайтқыштан оқып жазыңыз.',
      '«Кестеге жазу» батырмасын басыңыз. «Қайта қою» арқылы білеушені сызғыштың басқа жеріне қойып, тағы өлшеңіз.',
      'Әр сызғышпен кемінде 3 рет өлшеңіз.',
      'Әр сызғыш үшін $⟨L⟩$, $ΔL$ және $ε$ мәндерін салыстырыңыз.',
    ],
    questions: [
      'Қай сызғышпен өлшегенде салыстырмалы қателік ең аз болды?',
      'Неге өлшеуді бірнеше рет қайталайды?',
      'Білеушенің ұзындығын $L = ⟨L⟩ ± ΔL$ түрінде жазыңыз.',
    ],
  },
  en: {
    aim: 'To measure the length of one object several times with rulers of different division and to estimate the uncertainty.',
    equipment: ['Wooden block', 'Rulers with divisions of 1 cm, 0.5 cm and 1 mm'],
    theory: [
      'The length is the difference of the readings at the two ends: $L = x_2 - x_1$.',
      'The mean of several measurements: $$⟨L⟩ = {L_1 + L_2 + … + L_N}/N$$',
      'Absolute uncertainty: $ΔL = c/2$. Relative uncertainty: $$ε = {ΔL}/{⟨L⟩}·100%$$ Result: $L = ⟨L⟩ ± ΔL$.',
    ],
    steps: [
      'Choose a ruler. Read the left end $x_1$ and the right end $x_2$ of the block in the magnifiers and enter them.',
      'Press "Record in the table". Use "Move the block" to place it elsewhere on the ruler and measure again.',
      'Measure at least 3 times with each ruler.',
      'Compare $⟨L⟩$, $ΔL$ and $ε$ for the three rulers.',
    ],
    questions: [
      'With which ruler was the relative uncertainty smallest?',
      'Why are measurements repeated several times?',
      'Write the length of the block as $L = ⟨L⟩ ± ΔL$.',
    ],
  },
};

const W = 900, H = 330, X0 = 70, PXC = 50, RY = 250;
const RULERS = [{ c: 1, k: '1 см', e: '1 cm' }, { c: 0.5, k: '0,5 см', e: '0.5 cm' }, { c: 0.1, k: '1 мм', e: '1 mm' }];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Сызғыштағы ағаш білеуше және екі ұшының ұлғайтылған көрінісі', ruler: 'Сызғыштың бөлік құны', x1: 'Сол ұшы x₁', x2: 'Оң ұшы x₂', move: 'Қайта қою', need: 'x₁ мен x₂-ні жазыңыз.', warn: 'Көрсетулерді қайта тексеріңіз: айырма бір бөліктен асады.', left: 'сол ұшы', right: 'оң ұшы', sum: (r: string, m: string, d: string, e: string, n: number) => `${r}: N = ${n}, ⟨L⟩ = ${m} см, ΔL = ${d} см, ε = ${e} %`, col: { n: '№', c: 'c', x1: 'x₁, см', x2: 'x₂, см', L: 'L, см' }, chart: 'Өлшеу нәтижелері', cx: 'өлшеу №', cy: 'L, см' },
      { scene: 'A wooden block on a ruler, with magnified views of both ends', ruler: 'Ruler division', x1: 'Left end x₁', x2: 'Right end x₂', move: 'Move the block', need: 'Enter x₁ and x₂.', warn: 'Check the readings again: they are off by more than one division.', left: 'left end', right: 'right end', sum: (r: string, m: string, d: string, e: string, n: number) => `${r}: N = ${n}, ⟨L⟩ = ${m} cm, ΔL = ${d} cm, ε = ${e} %`, col: { n: 'No.', c: 'c', x1: 'x₁, cm', x2: 'x₂, cm', L: 'L, cm' }, chart: 'Measurement results', cx: 'measurement No.', cy: 'L, cm' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx;
    const Ltrue = kit.rand(6.2, 11.8, 0.001);
    let ri = 0, start = kit.rand(0.5, 2.5, 0.001);
    const rS = c.select({ label: S.ruler, options: RULERS.map((r, i) => ({ value: String(i), text: c.t(r.k, r.e) })), value: '0', onChange: (v) => { ri = Number(v); x1B.clear(); x2B.clear(); } });
    const x1B = c.entry({ label: S.x1, unit: c.t('см', 'cm') }), x2B = c.entry({ label: S.x2, unit: c.t('см', 'cm') });
    const moveB = c.button(S.move, () => { start = kit.rand(0.5, 14.5 - Ltrue, 0.001); x1B.clear(); x2B.clear(); });
    type Row = { ri: number; x1: number; x2: number };
    const sumEl = c.note();
    const recB = c.button(c.w.record, () => {
      const a = x1B.read(), b = x2B.read();
      if (a === null || b === null) { c.msg.say(S.need); return; }
      const cc = RULERS[ri].c;
      table.add({ ri, x1: a, x2: b });
      const bad = Math.abs(a - start) > cc + 1e-9 || Math.abs(b - (start + Ltrue)) > cc + 1e-9;
      c.msg.say(bad ? S.warn : `L = ${c.n(b - a, 2)} ${c.t('см', 'cm')}`);
      series[ri].points.push([table.rows.length, b - a]); chart.draw();
      summary();
      c.result({ c_cm: cc, x1_cm: a, x2_cm: b, L_cm: b - a });
    }, 'pri');
    c.panel(c.group('', rS.el, c.acts(moveB)), c.group('', x1B.el, x2B.el, c.acts(recB)));
    c.work.append(sumEl.el);
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.c, cell: (r) => c.t(RULERS[r.ri].k, RULERS[r.ri].e) },
      { head: S.col.x1, cell: (r) => c.n(r.x1, 2) }, { head: S.col.x2, cell: (r) => c.n(r.x2, 2) },
      { head: S.col.L, cell: (r) => c.n(r.x2 - r.x1, 2) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.cx, yLabel: S.cy, x: [0, 10], y: [Math.floor(Ltrue) - 1, Math.ceil(Ltrue) + 1], autoX: true, legend: true });
    const series = RULERS.map((r, i) => chart.add({ name: c.t(r.k, r.e), color: ['#d9822b', '#2f8a4a', '#1d2bd8'][i], points: [], dots: true }));
    function summary() {
      const lines: string[] = [];
      RULERS.forEach((r, i) => {
        const xs = table.rows.filter((x) => x.ri === i).map((x) => x.x2 - x.x1);
        if (!xs.length) return;
        const m = mean(xs), d = instrumentError(r.c);
        lines.push(S.sum(c.t(r.k, r.e), c.n(m, 2), c.n(d, 2), c.n(relative(d, m), 1), xs.length) + (xs.length > 1 ? c.t(`, шашырау ${c.n(spread(xs), 2)} см`, `, spread ${c.n(spread(xs), 2)} cm`) : ''));
      });
      sumEl.el.replaceChildren(...lines.map((l) => kit.h('div', { text: l })));
    }
    const drawScene = () => {
      kit.box(ctx, X0 - 10, RY, 15 * PXC + 20, 34, '#f3e3b9', kit.COL.woodDark, 2);
      const cc = RULERS[ri].c;
      kit.scale(ctx, { x: X0, y: RY, from: 0, to: 15, px: PXC, minor: cc, major: 1, side: -1, tick: 14, size: 11 });
      const bx = X0 + start * PXC, bw = Ltrue * PXC;
      kit.box(ctx, bx, RY - 44, bw, 44, '#d8b07a', kit.COL.woodDark, 1);
      for (let k = 1; k < 5; k++) kit.line(ctx, bx + 4, RY - 44 + k * 9, bx + bw - 4, RY - 44 + k * 9 + (k % 2 ? 2 : -2), 'rgba(140,100,60,0.35)', 1);
    };
    c.view3d(() => ({ start, L: Ltrue, c: RULERS[ri].c, name: c.t(RULERS[ri].k, RULERS[ri].e), n: table.rows.length }));
    c.loop(() => {
      st.begin();
      drawScene();
      const bx = X0 + start * PXC, bw = Ltrue * PXC;
      kit.inset(ctx, [bx - 30, RY - 50, 60, 70], [20, 10, 300, 160], drawScene, S.left);
      kit.inset(ctx, [bx + bw - 30, RY - 50, 60, 70], [580, 10, 300, 160], drawScene, S.right);
      kit.txt(ctx, c.t('см', 'cm'), X0 + 15 * PXC + 2, RY + 46, { size: 11, color: kit.COL.mute });
    });
    c.msg.say(c.t('Ұлғайтқыштардан екі ұшының көрсетулерін оқыңыз.', 'Read both ends in the magnifiers.'));
  },
});
