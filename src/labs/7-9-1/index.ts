/** 7.9-1 Find the centre of mass of a flat plate by hanging it from two or three holes and drawing plumb lines. */
import * as kit from '../../kit';
import { SHAPES, centroid, hangAngle, cross, type P } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жазық фигураның масса центрін тәжірибе арқылы табу.',
    equipment: ['Картоннан қиылған жазық фигуралар', 'Штатив пен түйреуіш', 'Тіктеуіш (жіпке ілінген жүк)', 'Қарындаш пен сызғыш'],
    theory: [
      'Масса центрі — дененің барлық бөлшектеріне әсер ететін ауырлық күштерінің тең әрекетті күші түсірілген нүкте.',
      'Бір нүктеден ілінген дене масса центрі ілу нүктесінің дәл астына келгенде тепе-теңдікте тұрады. Сондықтан тіктеуіштің сызығы масса центрі арқылы өтеді.',
      'Екі түрлі нүктеден ілгенде жүргізілген екі сызықтың қиылысу нүктесі — масса центрі.',
    ],
    steps: [
      'Фигураны таңдап, бірінші тесікті таңдаңыз. «Ілу» батырмасын басыңыз.',
      'Фигура тербелуін тоқтатқанда «Сызық жүргізу» батырмасын басыңыз: тіктеуіш бойымен сызық сызылады.',
      'Басқа тесіктен іліп, тағы бір сызық жүргізіңіз. Үшінші тесікпен тексеріңіз.',
      'Оң жақтағы торкөз бойынша сызықтардың қиылысу нүктесінің координаталарын $x$ және $y$ (см) оқып жазыңыз.',
      'Басқа фигуралармен қайталаңыз.',
    ],
    questions: [
      'Үшінші сызық та сол нүкте арқылы өте ме? Неге?',
      'Масса центрі фигураның сыртында бола ма? «L» фигурасын қараңыз.',
      'Масса центрі арқылы ілінген фигура қандай күйде тұрады?',
    ],
  },
  en: {
    aim: 'To find the centre of mass of a flat shape by experiment.',
    equipment: ['Flat shapes cut out of card', 'A stand and a pin', 'A plumb line (a weight on a thread)', 'A pencil and a ruler'],
    theory: [
      'The centre of mass is the point where the total force of gravity on all parts of a body acts.',
      'A body hung from one point comes to rest when its centre of mass is straight below the pin. So the plumb line passes through the centre of mass.',
      'Hang the body from two different points: the two lines cross at the centre of mass.',
    ],
    steps: [
      'Choose a shape and the first hole. Press "Hang".',
      'When the shape stops swinging, press "Draw line": a line is drawn along the plumb line.',
      'Hang it from another hole and draw one more line. Check with the third hole.',
      'Use the grid on the right to read the coordinates $x$ and $y$ (cm) of the point where the lines cross, and enter them.',
      'Repeat with the other shapes.',
    ],
    questions: [
      'Does the third line pass through the same point? Why?',
      'Can the centre of mass lie outside the shape? Look at the "L" shape.',
      'How does a shape hung through its centre of mass behave?',
    ],
  },
};

const W = 900, H = 420, S = 14; // px per cm
const PIN: P = [280, 70];
const FLAT: P = [560, 330];

export default kit.defineLab({
  sheet,
  mount(c) {
    const T = c.t(
      { scene: 'Түйреуішке ілінген жазық фигура, тіктеуіш және торкөзді парақ', shape: 'Фигура', hole: 'Тесік', hang: 'Ілу', draw: 'Сызық жүргізу', clr: 'Тазалау', x: 'Қиылысу нүктесі x', y: 'Қиылысу нүктесі y', need: 'Алдымен екі түрлі тесіктен сызық жүргізіңіз.', wait: 'Фигура әлі тербеліп тұр.', hangFirst: 'Алдымен фигураны іліңіз.', ok: 'Дұрыс! Бұл — масса центрі.', bad: (x: string, y: string) => `Қате. Масса центрі: x = ${x} см, y = ${y} см.`, shapes: { L: '«L» пішінді', tri: 'Үшбұрыш', plate: 'Бесбұрыш' }, flat: 'Үстелдегі фигура (торкөз 1 см)', col: { n: '№', s: 'Фигура', k: 'Сызық саны', x: 'x, см', y: 'y, см', ch: 'Тексеру' } },
      { scene: 'A flat shape hung on a pin, a plumb line and squared paper', shape: 'Shape', hole: 'Hole', hang: 'Hang', draw: 'Draw line', clr: 'Clear', x: 'Crossing point x', y: 'Crossing point y', need: 'First draw lines from two different holes.', wait: 'The shape is still swinging.', hangFirst: 'Hang the shape first.', ok: 'Correct! This is the centre of mass.', bad: (x: string, y: string) => `Wrong. The centre of mass is at x = ${x} cm, y = ${y} cm.`, shapes: { L: '"L" shape', tri: 'Triangle', plate: 'Pentagon' }, flat: 'The shape on the table (1 cm squares)', col: { n: 'No.', s: 'Shape', k: 'Lines', x: 'x, cm', y: 'y, cm', ch: 'Check' } },
    );
    const st = c.stage(W, H, T.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 0, hi = 0, hung = -1, ang = 0, angV = 0, lines: number[] = [];
    const sh = () => SHAPES[si];
    const sSel = c.select<string>({ label: T.shape, options: SHAPES.map((s, i) => ({ value: String(i), text: T.shapes[s.key as keyof typeof T.shapes] })), value: '0', onChange: (v) => { si = Number(v); hung = -1; lines = []; xE.clear(); yE.clear(); } });
    const hSel = c.select<string>({ label: T.hole, options: [0, 1, 2].map((i) => ({ value: String(i), text: `${i + 1}` })), value: '0', onChange: (v) => { hi = Number(v); } });
    const hB = c.button(T.hang, () => {
      const target = hangAngle(sh().holes[hi], centroid(sh().pts));
      hung = hi; ang = target + (Math.random() < 0.5 ? -1 : 1) * kit.rand(0.5, 0.8, 0.01); angV = 0;
    });
    const dB = c.button(T.draw, () => {
      if (hung < 0) { c.msg.say(T.hangFirst); return; }
      if (Math.abs(angV) > 0.02 || Math.abs(ang - hangAngle(sh().holes[hung], centroid(sh().pts))) > 0.01) { c.msg.say(T.wait); return; }
      if (!lines.includes(hung)) lines.push(hung);
    });
    const cB = c.button(T.clr, () => { lines = []; });
    const xE = c.entry({ label: T.x, unit: c.t('см', 'cm') });
    const yE = c.entry({ label: T.y, unit: c.t('см', 'cm') });
    type Row = { s: number; k: number; x: number; y: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const x = xE.read(), y = yE.read();
      if (x === null || y === null || lines.length < 2) { c.msg.say(T.need); return; }
      const [cx, cy] = centroid(sh().pts), ok = Math.abs(x - cx) <= 0.3 + kit.slack(cx) && Math.abs(y - cy) <= 0.3 + kit.slack(cy);
      table.add({ s: si, k: lines.length, x, y, ok });
      c.msg.say(ok ? T.ok : T.bad(c.n(cx, 1), c.n(cy, 1)));
      c.result({ shape: sh().key, x, y });
    }, 'pri');
    c.panel(c.group('', sSel.el, hSel.el, c.acts(hB, dB, cB)), c.group('', xE.el, yE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: T.col.n, cell: (_, i) => String(i + 1) },
      { head: T.col.s, cell: (r) => T.shapes[SHAPES[r.s].key as keyof typeof T.shapes] },
      { head: T.col.k, cell: (r) => String(r.k) },
      { head: T.col.x, cell: (r) => c.n(r.x, 1) },
      { head: T.col.y, cell: (r) => c.n(r.y, 1) },
      { head: T.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    /** A plumb line through hole i, as two far points of the line in shape coordinates. */
    const lineOf = (i: number): [P, P] => {
      const h = sh().holes[i], cm = centroid(sh().pts), dx = cm[0] - h[0], dy = cm[1] - h[1], k = 40 / Math.hypot(dx, dy);
      return [[h[0] - dx * k, h[1] - dy * k], [h[0] + dx * k, h[1] + dy * k]];
    };
    const plate = (holeMark: boolean) => {
      const s = sh();
      ctx.beginPath(); s.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x * S, -y * S) : ctx.moveTo(x * S, -y * S))); ctx.closePath();
      ctx.fillStyle = '#e9d8b4'; ctx.fill(); ctx.strokeStyle = D.woodDark; ctx.lineWidth = 2; ctx.stroke();
      ctx.save(); ctx.clip();
      for (const i of lines) { const [a, b] = lineOf(i); kit.line(ctx, a[0] * S, -a[1] * S, b[0] * S, -b[1] * S, D.ac, 1.6); }
      ctx.restore();
      s.holes.forEach(([x, y], i) => { kit.circle(ctx, x * S, -y * S, 4, '#fff', D.line, 1.2); if (holeMark) kit.txt(ctx, String(i + 1), x * S + 10, -y * S - 8, { size: 11, color: D.mute }); });
    };

    c.view3d(() => ({ si, sh: sh(), hi, hung, ang, lines, name: T.shapes[sh().key as keyof typeof T.shapes] }));
    c.loop((dt) => {
      const s = sh(), cm = centroid(s.pts);
      if (hung >= 0) {
        const target = hangAngle(s.holes[hung], cm);
        const acc = -18 * Math.sin(ang - target) - 1.6 * angV;
        angV += acc * dt; ang += angV * dt;
      }
      st.begin();
      // stand
      kit.box(ctx, 40, 40, 14, 360, D.metal, D.metalDark, 2);
      kit.box(ctx, 20, 392, 120, 12, D.metal, D.metalDark, 2);
      kit.box(ctx, 54, PIN[1] - 4, PIN[0] - 54, 8, D.metal, D.metalDark, 2);
      // hanging plate
      if (hung >= 0) {
        const h = s.holes[hung];
        ctx.save(); ctx.translate(PIN[0], PIN[1]); ctx.rotate(ang); ctx.translate(-h[0] * S, h[1] * S);
        plate(false);
        ctx.restore();
        kit.line(ctx, PIN[0], PIN[1], PIN[0], 380, '#444', 1);
        kit.circle(ctx, PIN[0], 386, 6, '#555', null);
      } else {
        kit.txt(ctx, c.t('Тесікті таңдап, «Ілу» батырмасын басыңыз', 'Choose a hole and press "Hang"'), PIN[0], 220, { size: 13, color: D.mute });
      }
      kit.circle(ctx, PIN[0], PIN[1], 4, D.metalDark, null);
      // flat view with grid
      kit.txt(ctx, T.flat, 660, 24, { size: 12, color: D.mute });
      ctx.save(); ctx.translate(FLAT[0], FLAT[1]);
      ctx.strokeStyle = D.rule; ctx.lineWidth = 1;
      for (let i = 0; i <= 16; i++) { ctx.beginPath(); ctx.moveTo(i * S, 0); ctx.lineTo(i * S, -15 * S); ctx.stroke(); }
      for (let j = 0; j <= 15; j++) { ctx.beginPath(); ctx.moveTo(0, -j * S); ctx.lineTo(16 * S, -j * S); ctx.stroke(); }
      plate(true);
      ctx.restore();
      kit.scale(ctx, { x: FLAT[0], y: FLAT[1] + 2, from: 0, to: 16, px: S, minor: 1, major: 2, side: -1, tick: 6, size: 10 });
      kit.scale(ctx, { x: FLAT[0] - 2, y: FLAT[1], from: 0, to: 15, px: S, minor: 1, major: 2, vertical: true, side: -1, tick: 6, size: 10 });
      if (lines.length >= 2) {
        const [a1, a2] = lineOf(lines[0]), [b1, b2] = lineOf(lines[1]), p = cross(a1, a2, b1, b2);
        if (p) kit.circle(ctx, FLAT[0] + p[0] * S, FLAT[1] - p[1] * S, 3, D.red, null);
      }
    });
    c.msg.say(c.t('Фигура мен тесікті таңдап, «Ілу» батырмасын басыңыз.', 'Choose a shape and a hole, then press "Hang".'));
  },
});
