/** 10.1D-2 Types of equilibrium: push a ball on a bowl, a dome or a table, or a ruler on an axis; watch the motion and the potential energy curve, then name the type. */
import * as kit from '../../kit';
import { CASES, ROD, surface, ballEnergy, rodEnergy, step, type Kind } from './physics';
import { mark, plot } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тепе-теңдіктің түрлерін (орнықты, орнықсыз, талғаусыз) ажыратуды үйрену және оларды потенциалдық энергияның өзгерісімен байланыстыру.',
    equipment: ['Ойыс ыдыс, дөңес бет және горизонталь үстел', 'Болат шар', 'Тесіктері бар сызғыш және горизонталь ось'],
    theory: [
      'Денеге әсер ететін күштердің қосындысы мен күш моменттерінің қосындысы нөлге тең болса, дене тепе-теңдікте болады.',
      'Дене тепе-теңдік күйден сәл ауытқығанда өз орнына қайтса — тепе-теңдік орнықты, одан әрі алыстаса — орнықсыз, жаңа орнында тепе-теңдікте қалса — талғаусыз.',
      'Орнықты тепе-теңдікте потенциалдық энергия $E_p = mgh$ ең кіші, орнықсызда — ең үлкен, ал талғаусызда тұрақты болады.',
      'Осьте ілінген дене үшін: ось масса центрінен жоғары болса — тепе-теңдік орнықты, төмен болса — орнықсыз, масса центрі арқылы өтсе — талғаусыз.',
    ],
    steps: [
      'Тізімнен дененің жағдайын таңдаңыз.',
      '«Итеру» басып, денені тепе-теңдік күйден аздап ауытқытыңыз. Оның қозғалысын және оң жақтағы потенциалдық энергия графигіндегі нүктені бақылаңыз.',
      'Тепе-теңдіктің түрін таңдап, «Тексеру» басыңыз. Нәтиже кестеге жазылады.',
      'Алты жағдайдың бәрін зерттеңіз.',
    ],
    questions: [
      'Әр тепе-теңдік түрінде потенциалдық энергия графигі қандай пішінді болады?',
      'Неліктен ыдыстағы шар біраз тербеліп барып тоқтайды?',
      'Неліктен ось масса центрінен төмен орналасқан сызғыш ақырында төмен салбырап қалады?',
      'Күнделікті өмірден тепе-теңдіктің әр түріне бір мысал келтіріңіз.',
    ],
  },
  en: {
    aim: 'To learn to tell the types of equilibrium (stable, unstable, neutral) apart and to link them with how the potential energy changes.',
    equipment: ['A bowl, a dome and a level table', 'A steel ball', 'A ruler with holes and a horizontal axis'],
    theory: [
      'A body is in equilibrium when the forces on it add up to zero and the moments of the forces add up to zero.',
      'If a body moved slightly away from equilibrium comes back, the equilibrium is stable; if it moves further away, it is unstable; if it stays in equilibrium in its new place, it is neutral.',
      'In stable equilibrium the potential energy $E_p = mgh$ is smallest, in unstable equilibrium it is largest, and in neutral equilibrium it stays the same.',
      'For a body on an axis: if the axis is above the centre of mass the equilibrium is stable, if below it is unstable, and if it passes through the centre of mass it is neutral.',
    ],
    steps: [
      'Choose a situation from the list.',
      'Press “Push” to move the body a little out of equilibrium. Watch its motion and the point on the potential energy graph on the right.',
      'Choose the type of equilibrium and press “Check”. The result goes into the table.',
      'Study all six situations.',
    ],
    questions: [
      'What is the shape of the potential energy graph for each type of equilibrium?',
      'Why does the ball in the bowl swing for a while and then stop?',
      'Why does the ruler with its axis below the centre of mass end up hanging down?',
      'Give one everyday example of each type of equilibrium.',
    ],
  },
};

const W = 900, H = 440, X0 = 260, PXB = 600, PXR = 480, PV: [number, number] = [260, 220], EDGE = 0.36;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тепе-теңдіктегі дене (шар немесе осьтегі сызғыш) және оның потенциалдық энергиясының графигі', case: 'Жағдай', push: 'Итеру', reset: 'Орнына қою', ans: 'Тепе-теңдік түрі', check: 'Тексеру', types: { stable: 'орнықты', unstable: 'орнықсыз', neutral: 'талғаусыз' }, first: 'Алдымен денені итеріп, қозғалысын бақылаңыз.', ok: 'Дұрыс!', bad: (t: string) => `Қате. Бұл — ${t} тепе-теңдік.`, col: { n: '№', c: 'Жағдай', a: 'Жауабыңыз', t: 'Дұрыс жауап', ch: 'Тексеру' }, ep: 'Eₚ/m, Дж/кг', x: 'x, м', th: 'θ, рад', axis: 'ось', cm: 'масса центрі', off: 'Шар беттен домалап түсті.', start: 'Жағдайды таңдап, денені итеріңіз.' },
      { scene: 'A body in equilibrium (a ball or a ruler on an axis) and the graph of its potential energy', case: 'Situation', push: 'Push', reset: 'Put back', ans: 'Type of equilibrium', check: 'Check', types: { stable: 'stable', unstable: 'unstable', neutral: 'neutral' }, first: 'Push the body first and watch how it moves.', ok: 'Correct!', bad: (t: string) => `Wrong. This equilibrium is ${t}.`, col: { n: 'No.', c: 'Situation', a: 'Your answer', t: 'Correct answer', ch: 'Check' }, ep: 'Eₚ/m, J/kg', x: 'x, m', th: 'θ, rad', axis: 'axis', cm: 'centre of mass', off: 'The ball rolled off the surface.', start: 'Choose a situation and push the body.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ci = 0, q = 0, v = 0, pushed = false, off = false, ans: Kind = 'stable';
    const cs = () => CASES[ci];
    const reset = () => { q = 0; v = 0; pushed = false; off = false; };
    const cS = c.select<string>({ label: S.case, options: CASES.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (x) => { ci = Number(x); reset(); } });
    const pB = c.button(S.push, () => { if (off) reset(); v += cs().kind === 'ball' ? 0.2 : 1.2; pushed = true; }, 'pri');
    const rB = c.button(S.reset, reset);
    const aS = c.select<Kind>({ label: S.ans, options: (['stable', 'unstable', 'neutral'] as Kind[]).map((k) => ({ value: k, text: S.types[k] })), value: 'stable', onChange: (x) => { ans = x; } });
    type Row = { c: number; a: Kind };
    const kB = c.button(S.check, () => {
      if (!pushed) { c.msg.say(S.first); return; }
      table.add({ c: ci, a: ans });
      const ok = ans === cs().type;
      c.msg.say(ok ? S.ok : S.bad(S.types[cs().type]));
      c.result({ case: cs().id, answer: ans, correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', cS.el, c.acts(pB, rB)), c.group('', aS.el, c.acts(kB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.c, cell: (r) => CASES[r.c][c.lang] },
      { head: S.col.a, cell: (r) => S.types[r.a] },
      { head: S.col.t, cell: (r) => S.types[CASES[r.c].type] },
      { head: S.col.ch, cell: (r) => mark(r.a === CASES[r.c].type) },
    ]);

    const ballScene = (k: number) => {
      const Y0 = k > 0 ? 340 : k < 0 ? 190 : 300;
      const sy = (x: number) => Y0 - surface(k, x) * PXB;
      ctx.beginPath(); ctx.moveTo(X0 - 0.4 * PXB, 400);
      for (let i = 0; i <= 80; i++) { const x = -0.4 + i * 0.01; ctx.lineTo(X0 + x * PXB, sy(x)); }
      ctx.lineTo(X0 + 0.4 * PXB, 400); ctx.closePath();
      ctx.fillStyle = k ? '#e9ecef' : D.wood; ctx.fill(); ctx.strokeStyle = D.line; ctx.lineWidth = 2; ctx.stroke();
      const s = 2 * k * q, n = Math.hypot(1, s), R = 18;
      const bx = X0 + q * PXB - (s * R) / n, by = sy(q) - R / n;
      kit.circle(ctx, bx, by, R, '#adb5bd', D.ink, 1.5);
      const turn = (q * PXB) / R;
      kit.line(ctx, bx, by, bx + (R - 3) * Math.cos(turn), by + (R - 3) * Math.sin(turn), D.red, 2);
      kit.line(ctx, X0, Y0 + 6, X0, Y0 + 24, D.mute, 1, [3, 3]);
    };
    const rodScene = (d: number) => {
      const ux = Math.sin(q), uy = Math.cos(q), cmx = PV[0] + d * PXR * ux, cmy = PV[1] + d * PXR * uy, half = (ROD / 2) * PXR;
      kit.box(ctx, PV[0] - 70, PV[1] - 150, 140, 12, '#adb5bd', D.metalDark, 2);
      kit.box(ctx, PV[0] - 6, PV[1] - 140, 12, 140, '#ced4da', D.metalDark, 2);
      ctx.strokeStyle = '#f3e3b9'; ctx.lineWidth = 18; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cmx - half * ux, cmy - half * uy); ctx.lineTo(cmx + half * ux, cmy + half * uy); ctx.stroke();
      ctx.strokeStyle = D.woodDark; ctx.lineWidth = 1; ctx.lineCap = 'butt';
      for (let i = -5; i <= 5; i++) { const px = cmx + i * (half / 5.5) * ux, py = cmy + i * (half / 5.5) * uy; kit.line(ctx, px - 6 * uy, py + 6 * ux, px + 6 * uy, py - 6 * ux, D.woodDark, 0.8); }
      kit.circle(ctx, cmx, cmy, 6, D.red, null);
      kit.circle(ctx, PV[0], PV[1], 5, D.ink, null);
      kit.txt(ctx, S.cm, cmx + 14, cmy, { size: 11, color: D.red, align: 'left', bg: 'rgba(255,255,255,0.85)' });
      kit.txt(ctx, S.axis, PV[0] - 14, PV[1] - 12, { size: 11, color: D.mute, align: 'right' });
    };
    c.loop((dt) => {
      if (pushed && !off) {
        for (let i = 0; i < 8; i++) [q, v] = step(cs().kind, cs().p, q, v, dt / 8);
        if (cs().kind === 'ball' && Math.abs(q) > EDGE) { q = Math.sign(q) * EDGE; v = 0; off = true; c.msg.say(S.off); }
      }
      st.begin();
      kit.box(ctx, 20, 400, 520, 12, D.table, null, 0);
      if (cs().kind === 'ball') ballScene(cs().p); else rodScene(cs().p);
      // potential energy graph with the present state
      const ball = cs().kind === 'ball';
      const xr: [number, number] = ball ? [-0.4, 0.4] : [-3.2, 3.2], yr: [number, number] = ball ? [-3, 3] : [-1.5, 1.5];
      const U = (x: number) => (ball ? ballEnergy(cs().p, x) : rodEnergy(cs().p, x));
      const pts = Array.from({ length: 81 }, (_, i) => { const x = xr[0] + ((xr[1] - xr[0]) * i) / 80; return [x, U(x)] as [number, number]; });
      const m = plot(ctx, { x: 600, y: 60, w: 270, h: 280, xr, yr, xStep: ball ? 0.2 : 1, yStep: ball ? 1 : 0.5, xLabel: ball ? S.x : S.th, yLabel: S.ep, fmt: (x) => c.n(x, 1), lines: [{ pts, color: D.ac, width: 2.5 }] });
      const qq = ball ? q : Math.atan2(Math.sin(q), Math.cos(q));
      kit.circle(ctx, m.X(qq), m.Y(U(qq)), 7, D.red, '#fff', 2);
    });
    c.msg.say(S.start);
  },
});
