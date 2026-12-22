/** 8.5-1 Build a circuit from the diagram by joining terminals with wires, then measure the current and the voltage. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/QA-J';
import { CELL, operate, checkCircuit, type Terminal, type Wire } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Сұлба бойынша электр тізбегін құрастыруды үйрену, амперметрмен ток күшін, вольтметрмен шамдағы кернеуді өлшеу.',
    equipment: ['Ток көзі (1–3 гальваникалық элемент, әрқайсысы $1,5$ В)', 'Кілт', 'Шам ($3,5$ В; $0,28$ А)', 'Амперметр ($0$–$0,6$ А)', 'Вольтметр ($0$–$6$ В)', 'Жалғағыш сымдар'],
    theory: [
      'Электр тізбегі ток көзінен, тұтынушыдан, кілттен және жалғағыш сымдардан тұрады. Ток бағыты ретінде ток көзінің «+» полюсінен «−» полюсіне қарай бағыт алынады.',
      'Амперметр тізбекке тізбектей қосылады, ток оның «+» қысқышына кіреді. Вольтметр тұтынушыға параллель қосылады, «+» қысқышы ток көзінің «+» жағына қаратылады.',
      'Аспаптың бөлік құны: $$C = {a_2 - a_1}/n$$ мұндағы $a_1$, $a_2$ — көрші екі сан, $n$ — олардың арасындағы бөліктер саны.',
    ],
    steps: [
      'Сұлбаны қараңыз. Бір қысқышты, сосын екіншісін басып, оларды сыммен қосыңыз.',
      'Ток көзі, кілт, амперметр және шам бір тұйық тізбек құрауы тиіс. Вольтметрді шамға параллель қосыңыз.',
      'Кілтті тұйықтаңыз. Амперметр мен вольтметрдің бөлік құнын анықтап, көрсетулерін енгізіңіз.',
      'Элементтер санын өзгертіп, өлшеуді қайталаңыз.',
    ],
    questions: [
      'Амперметрді шамға параллель қосуға неге болмайды?',
      'Аспаптың «+» және «−» қысқыштарын ауыстырып қосса, не болады?',
      'Ток көзіндегі элементтер саны артқанда шамдағы ток күші мен кернеу қалай өзгерді?',
    ],
  },
  en: {
    aim: 'To learn to build an electric circuit from a diagram, and to measure the current with an ammeter and the voltage across a lamp with a voltmeter.',
    equipment: ['A power source (1–3 cells of $1.5$ V each)', 'A switch', 'A lamp ($3.5$ V, $0.28$ A)', 'An ammeter ($0$–$0.6$ A)', 'A voltmeter ($0$–$6$ V)', 'Connecting wires'],
    theory: [
      'An electric circuit is made of a power source, a load, a switch and connecting wires. The direction of the current is taken from the "+" terminal of the source to the "−" terminal.',
      'The ammeter is connected in series, with the current entering its "+" terminal. The voltmeter is connected in parallel with the load, its "+" terminal on the side of the "+" of the source.',
      'The scale division of a meter is $$C = {a_2 - a_1}/n$$ where $a_1$ and $a_2$ are two neighbouring numbers and $n$ is the number of divisions between them.',
    ],
    steps: [
      'Look at the diagram. Click one terminal, then another, to join them with a wire.',
      'The source, the switch, the ammeter and the lamp must form one closed loop. Connect the voltmeter in parallel with the lamp.',
      'Close the switch. Work out the scale division of each meter and enter the readings.',
      'Change the number of cells and repeat.',
    ],
    questions: [
      'Why must the ammeter never be connected in parallel with the lamp?',
      'What happens if you swap the "+" and "−" terminals of a meter?',
      'How did the current and the voltage change when you added cells?',
    ],
  },
};

const W = 900, H = 500;
const SA: B.Scale = { max: 0.6, minor: 0.02, major: 0.1 }, SV: B.Scale = { max: 6, minor: 0.2, major: 1 };
const MA: B.MeterGeo = { x: 330, y: 262, w: 184, h: 156 }, MV: B.MeterGeo = { x: 690, y: 262, w: 184, h: 156 };
const TY = MA.y + MA.h - 13; // meter terminals
const TP: Record<Terminal, B.Pt> = {
  'bat+': [52, 380], 'bat-': [140, 380], key1: [206, 424], key2: [286, 424], lamp1: [566, 436], lamp2: [626, 436],
  'A+': [MA.x + 24, TY], 'A-': [MA.x + MA.w - 24, TY], 'V+': [MV.x + 24, TY], 'V-': [MV.x + MV.w - 24, TY],
};
const WIRE_COLORS = ['#d64535', '#1d2bd8', '#14110f', '#2f8a4a', '#d9822b', '#7a4fc2'];
const ANSWER: Wire[] = [['bat+', 'key1'], ['key2', 'A+'], ['A-', 'lamp1'], ['lamp2', 'bat-'], ['V+', 'lamp1'], ['V-', 'lamp2']];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Үстелде ток көзі, кілт, шам, амперметр және вольтметр; сол жақ жоғарыда тізбек сұлбасы', cells: 'Ток көзі', cell: (n: number) => `${n} элемент, ${c.n(n * CELL, 1)} В`, key: 'Кілтті тұйықтау', keyOff: 'Кілтті ажырату', undo: 'Соңғы сымды алу', clear: 'Барлық сымды алу', auto: 'Сұлба бойынша жалғау', I: 'Амперметр көрсетуі I', U: 'Вольтметр көрсетуі U', zoom: 'Ұлғайтқыш', diagram: 'Сұлба', check: 'Тізбекті тексеру', c1: 'Ток көзі, кілт, амперметр, шам — бір тұйық тізбек', c2: 'Амперметрдің «+» қысқышы «+» жақта', c3: 'Вольтметр шамға параллель, «+» қысқышы дұрыс', c4: 'Кілт тұйықталған', ok: 'Дұрыс!', bad: (i: string, u: string) => `Қате. I = ${i} А, U = ${u} В.`, need: 'Тізбекті дұрыс құрастырып, кілтті тұйықтаңыз және екі көрсетуді де енгізіңіз.', st: { ok: 'Тізбек дұрыс құрастырылды.', open: 'Тізбек тұйықталмаған.', short: 'Қысқа тұйықталу! Ток көзінің полюстерін тікелей жалғауға болмайды.', wrong: 'Бұл сұлбадағы тізбек емес. Сымдарды тексеріңіз.', amp: 'Амперметр кері қосылған: «+» қысқышын ток көзінің «+» жағына жалғаңыз.', volt: 'Вольтметр кері қосылған: қысқыштарын ауыстырыңыз.', nov: 'Вольтметрді шамға параллель қосыңыз.' }, pick: 'Екінші қысқышты таңдаңыз.', col: { n: '№', E: 'Ток көзі, В', I: 'I, А', U: 'U, В', ch: 'Тексеру' }, bat: 'Батарея', lampL: 'Шам' },
      { scene: 'On the bench: a power source, a switch, a lamp, an ammeter and a voltmeter; the circuit diagram at the top left', cells: 'Power source', cell: (n: number) => `${n} cell${n > 1 ? 's' : ''}, ${c.n(n * CELL, 1)} V`, key: 'Close the switch', keyOff: 'Open the switch', undo: 'Remove the last wire', clear: 'Remove all wires', auto: 'Connect as in the diagram', I: 'Ammeter reading I', U: 'Voltmeter reading U', zoom: 'Magnifier', diagram: 'Diagram', check: 'Circuit check', c1: 'Source, switch, ammeter and lamp in one loop', c2: 'Ammeter “+” towards the “+” of the source', c3: 'Voltmeter across the lamp, “+” the right way', c4: 'The switch is closed', ok: 'Correct!', bad: (i: string, u: string) => `Wrong. I = ${i} A, U = ${u} V.`, need: 'Build the circuit correctly, close the switch and enter both readings.', st: { ok: 'The circuit is built correctly.', open: 'The circuit is not closed.', short: 'Short circuit! Never join the terminals of the source directly.', wrong: 'This is not the circuit in the diagram. Check the wires.', amp: 'The ammeter is the wrong way round: join its "+" to the "+" side of the source.', volt: 'The voltmeter is the wrong way round: swap its wires.', nov: 'Connect the voltmeter in parallel with the lamp.' }, pick: 'Now choose the second terminal.', col: { n: 'No.', E: 'Source, V', I: 'I, A', U: 'U, V', ch: 'Check' }, bat: 'Battery', lampL: 'Lamp' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const wires: Wire[] = [];
    let n = 3, closed = false, sel: Terminal | null = null, shownI = 0, shownU = 0;
    const verdict = () => checkCircuit(wires);
    const live = () => { const v = verdict(); return closed && v.state === 'ok'; };
    const I = () => { const v = verdict(); return live() ? operate(n).I * (v.ampReversed ? -1 : 1) : 0; };
    const U = () => (live() ? operate(n).U * verdict().volt : 0);
    const status = () => {
      const v = verdict();
      if (v.state !== 'ok') return { text: S.st[v.state], col: v.state === 'open' ? D.mute : D.red };
      if (v.ampReversed) return { text: S.st.amp, col: D.red };
      if (v.volt < 0) return { text: S.st.volt, col: D.red };
      if (v.volt === 0) return { text: S.st.nov, col: D.orange };
      return { text: S.st.ok, col: D.green };
    };
    const changed = () => { iE.clear(); uE.clear(); c.msg.say(status().text); };
    const nSel = c.select<string>({ label: S.cells, options: [1, 2, 3].map((k) => ({ value: String(k), text: S.cell(k) })), value: '3', onChange: (v) => { n = Number(v); changed(); } });
    const keyB = c.button(S.key, () => { closed = !closed; keyB.textContent = closed ? S.keyOff : S.key; changed(); });
    const undoB = c.button(S.undo, () => { wires.pop(); sel = null; changed(); });
    const clrB = c.button(S.clear, () => { wires.length = 0; sel = null; changed(); });
    const autoB = c.button(S.auto, () => { wires.splice(0, wires.length, ...ANSWER); sel = null; changed(); });
    const iE = c.entry({ label: S.I, unit: c.t('А', 'A') }), uE = c.entry({ label: S.U, unit: c.t('В', 'V') });
    type Row = { E: number; I: number; U: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const i = iE.read(), u = uE.read(), v = verdict();
      if (i === null || u === null || !live() || v.ampReversed || v.volt !== 1) { c.msg.say(S.need); return; }
      const ok = B.readOk(i, I(), SA.minor) && B.readOk(u, U(), SV.minor);
      table.add({ E: n * CELL, I: i, U: u, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(I(), SA.minor), 2), c.n(kit.toDivision(U(), SV.minor), 1)));
      c.result({ cells: n, I: i, U: u });
    }, 'pri');
    c.panel(c.group('', nSel.el, c.acts(keyB), c.acts(undoB, clrB), c.acts(autoB)), c.group('', iE.el, uE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.E, cell: (r) => c.n(r.E, 1) },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    st.canvas.style.cursor = 'pointer';
    st.canvas.addEventListener('pointerdown', (e) => {
      const [x, y] = st.point(e);
      const t = (Object.keys(TP) as Terminal[]).find((k) => Math.hypot(TP[k][0] - x, TP[k][1] - y) < 14);
      if (!t) { if (x > 190 && x < 304 && y > 380 && y < 460) keyB.click(); return; }
      if (!sel) { sel = t; c.msg.say(S.pick); return; }
      if (sel !== t) { wires.push([sel, t]); changed(); }
      sel = null;
    });

    const diagram = () => {
      kit.box(ctx, 12, 12, 290, 200, '#fff', D.rule, 6);
      kit.txt(ctx, S.diagram, 22, 28, { size: 12, align: 'left', color: D.mute });
      B.cell(ctx, 50, 170, 50, 50, { n: 3, plusFirst: false });
      B.key(ctx, 50, 50, 150, 50, true);
      B.meterSym(ctx, 150, 50, 230, 50, 'A', false, true);
      B.lamp(ctx, 230, 50, 230, 170, 0);
      B.wire(ctx, [[230, 170], [50, 170]]);
      B.wire(ctx, [[230, 75], [280, 75], [280, 92]]); B.wire(ctx, [[280, 148], [280, 155], [230, 155]]);
      B.meterSym(ctx, 280, 92, 280, 148, 'V', false, true);
      B.node(ctx, 230, 75); B.node(ctx, 230, 155);
    };
    const wireDraw = (w: Wire, i: number) => {
      // a wire lies on the bench: it sags from one terminal to the other
      const [a, b] = [TP[w[0]], TP[w[1]]], mx = (a[0] + b[0]) / 2, my = Math.min(H - 10, Math.max(a[1], b[1]) + 30 + 0.12 * Math.abs(b[0] - a[0]));
      ctx.strokeStyle = WIRE_COLORS[i % WIRE_COLORS.length]; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(mx, my, b[0], b[1]); ctx.stroke();
    };
    c.view3d(() => ({ n, closed, wires, v: verdict(), I: shownI, U: shownU, live: live() }));
    c.loop((dt) => {
      shownI += (I() - shownI) * Math.min(1, dt * 6); shownU += (U() - shownU) * Math.min(1, dt * 6);
      st.begin();
      kit.box(ctx, 0, 462, W, 38, D.table, null, 0);
      wires.forEach(wireDraw); // wires lie on the bench, behind the instruments
      diagram();
      // battery
      kit.box(ctx, 24, 388, 144, 66, '#3f6fb5', D.ink, 6);
      kit.txt(ctx, S.bat, 96, 410, { size: 12, color: '#fff', weight: 600 });
      kit.txt(ctx, `${c.n(n * CELL, 1)} ${c.t('В', 'V')}`, 96, 432, { size: 13, color: '#fff', weight: 600 });
      kit.txt(ctx, '+', 52, 398, { size: 14, weight: 700, color: '#ffd0c8' }); kit.txt(ctx, '−', 140, 398, { size: 14, weight: 700, color: '#fff' });
      // switch
      kit.box(ctx, 192, 432, 110, 26, D.wood, D.woodDark, 4);
      kit.line(ctx, 206, 420, closed ? 284 : 272, closed ? 420 : 386, D.metalDark, 4);
      kit.box(ctx, 276, 420, 16, 6, D.metalDark, null, 1);
      kit.txt(ctx, 'K', 247, 474, { size: 12, color: D.mute });
      // lamp
      kit.box(ctx, 556, 440, 80, 20, D.wood, D.woodDark, 4);
      B.bulb(ctx, 596, 440, live() ? operate(n).U / 4 : 0);
      kit.txt(ctx, S.lampL, 596, 474, { size: 12, color: D.mute });
      // meters on the bench and their magnifiers (captions above the boxes)
      J.meterZ(ctx, MA, shownI, SA, { letter: 'A', unit: c.t('А', 'A'), lang: c.lang }, [318, 32, 190, 84], `${S.zoom}: A`);
      J.meterZ(ctx, MV, shownU, SV, { letter: 'V', unit: c.t('В', 'V'), lang: c.lang }, [318, 150, 190, 84], `${S.zoom}: V`);
      // terminals and wires
      for (const k of Object.keys(TP) as Terminal[]) {
        const [x, y] = TP[k];
        kit.circle(ctx, x, y, 6, '#d8b24a', D.ink, 1.5);
        if (k === sel) { ctx.strokeStyle = D.ac; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.stroke(); }
      }
      // what the circuit looks like now
      const s = status(), v = verdict();
      J.panel(ctx, 530, 14, 358, 220, S.check);
      kit.txtWrap(ctx, s.text, 546, 46, 326, { size: 14, color: s.col, align: 'left', weight: 600 });
      const marks: [boolean, string][] = [[v.state === 'ok', S.c1], [v.state === 'ok' && !v.ampReversed, S.c2], [v.state === 'ok' && v.volt === 1, S.c3], [closed, S.c4]];
      marks.forEach(([ok, t], i) => {
        kit.txt(ctx, ok ? '✓' : '○', 552, 100 + i * 30, { size: 15, weight: 700, color: ok ? D.green : D.mute });
        kit.txt(ctx, t, 572, 100 + i * 30, { size: 12, align: 'left', color: ok ? D.ink : D.mute });
      });
    });
    c.msg.say(c.t('Қысқыштарды басып, сұлба бойынша тізбекті құрастырыңыз.', 'Click the terminals to build the circuit from the diagram.'));
  },
});
