/** 10.1D-2 Types of equilibrium: push a ball on a bowl, a dome or a table, or a ruler on an axis and name the type; then measure the tipping angle of blocks with a base. */
import * as kit from '../../kit';
import { CASES, ROD, G, BLOCKS, surface, ballEnergy, rodEnergy, step, comHeight, comLever, tipAngle, tipAccel, type Kind } from './physics';
import { mark, plot } from '../_lib/D-mech';
import { protractor } from '../_lib/QA-B';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тепе-теңдіктің түрлерін (орнықты, орнықсыз, талғаусыз) ажыратуды үйрену, оларды потенциалдық энергияның өзгерісімен байланыстыру және тіреу ауданы бар дененің аударылу бұрышын өлшеу.',
    equipment: ['Ойыс ыдыс, дөңес бет және горизонталь үстел', 'Болат шар', 'Тесіктері бар сызғыш және горизонталь ось', 'Куб және екі білеуше, транспортир'],
    theory: [
      'Денеге әсер ететін күштердің қосындысы мен күш моменттерінің қосындысы нөлге тең болса, дене тепе-теңдікте болады.',
      'Дене тепе-теңдік күйден сәл ауытқығанда өз орнына қайтса — тепе-теңдік орнықты, одан әрі алыстаса — орнықсыз, жаңа орнында тепе-теңдікте қалса — талғаусыз.',
      'Орнықты тепе-теңдікте потенциалдық энергия $E_p = mgh$ ең кіші, орнықсызда — ең үлкен, ал талғаусызда тұрақты болады.',
      'Осьте ілінген дене үшін: ось масса центрінен жоғары болса — тепе-теңдік орнықты, төмен болса — орнықсыз, масса центрі арқылы өтсе — талғаусыз.',
      'Тіреу ауданы бар дене (үстелдегі білеуше) масса центрінен түсірілген тік сызық тіреу ауданының ішінде болғанда орнына қайтады. Ені $b$, биіктігі $h$ білеушені қырынан еңкейткенде масса центрі ең жоғары көтерілетін бұрыш — орнықсыз тепе-теңдік. Одан асса, білеуше аударылады: $$"tg" θ_к = b/h$$',
    ],
    steps: [
      'Тізімнен дененің жағдайын таңдаңыз.',
      '«Итеру» басып, денені тепе-теңдік күйден аздап ауытқытыңыз. Оның қозғалысын және оң жақтағы потенциалдық энергия графигіндегі нүктені бақылаңыз.',
      'Тепе-теңдіктің түрін таңдап, «Тексеру» басыңыз. Нәтиже кестеге жазылады.',
      'Алты жағдайдың бәрін зерттеңіз.',
      '«Тіреу ауданы бар дене» режимінде білеушені таңдаңыз. Еңкейту бұрышын $θ$ біртіндеп арттырып, әр жолы «Жіберу» басыңыз. Білеуше аударылатын ең кіші бұрышты $θ_к$ тауып, енгізіңіз де, кестеге жазыңыз. Кестеде ол $"arctg"(b/h)$ мәнімен салыстырылады.',
    ],
    questions: [
      'Әр тепе-теңдік түрінде потенциалдық энергия графигі қандай пішінді болады?',
      'Неліктен ыдыстағы шар біраз тербеліп барып тоқтайды?',
      'Неліктен ось масса центрінен төмен орналасқан сызғыш ақырында төмен салбырап қалады?',
      'Үш білеушенің қайсысы ең орнықты болды? Өлшенген $θ_к$ бұрыштары $b/h$ қатынасына қалай тәуелді?',
    ],
  },
  en: {
    aim: 'To learn to tell the types of equilibrium (stable, unstable, neutral) apart, to link them with how the potential energy changes and to measure the tipping angle of a body standing on a base.',
    equipment: ['A bowl, a dome and a level table', 'A steel ball', 'A ruler with holes and a horizontal axis', 'A cube, two blocks and a protractor'],
    theory: [
      'A body is in equilibrium when the forces on it add up to zero and the moments of the forces add up to zero.',
      'If a body moved slightly away from equilibrium comes back, the equilibrium is stable; if it moves further away, it is unstable; if it stays in equilibrium in its new place, it is neutral.',
      'In stable equilibrium the potential energy $E_p = mgh$ is smallest, in unstable equilibrium it is largest, and in neutral equilibrium it stays the same.',
      'For a body on an axis: if the axis is above the centre of mass the equilibrium is stable, if below it is unstable, and if it passes through the centre of mass it is neutral.',
      'A body standing on a base (a block on a table) comes back as long as the vertical line through its centre of mass stays inside the base. When a block of width $b$ and height $h$ is tilted on its edge, the angle at which its centre of mass is highest is an unstable equilibrium. Beyond it the block falls over: $$"tg" θ_c = b/h$$',
    ],
    steps: [
      'Choose a situation from the list.',
      'Press “Push” to move the body a little out of equilibrium. Watch its motion and the point on the potential energy graph on the right.',
      'Choose the type of equilibrium and press “Check”. The result goes into the table.',
      'Study all six situations.',
      'In the “Body on a base” mode choose a block. Increase the tilt angle $θ$ step by step and press “Let go” each time. Find the smallest angle $θ_c$ at which the block falls over, enter it and record it. The table compares it with $"arctg"(b/h)$.',
    ],
    questions: [
      'What is the shape of the potential energy graph for each type of equilibrium?',
      'Why does the ball in the bowl swing for a while and then stop?',
      'Why does the ruler with its axis below the centre of mass end up hanging down?',
      'Which of the three blocks was the most stable? How do your measured angles $θ_c$ depend on the ratio $b/h$?',
    ],
  },
};

const W = 900, H = 440, X0 = 260, PXB = 600, PXR = 480, PV: [number, number] = [260, 220], EDGE = 0.36;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тепе-теңдіктегі дене (шар немесе осьтегі сызғыш) және оның потенциалдық энергиясының графигі', case: 'Жағдай', push: 'Итеру', reset: 'Орнына қою', ans: 'Тепе-теңдік түрі', check: 'Тексеру', types: { stable: 'орнықты', unstable: 'орнықсыз', neutral: 'талғаусыз' }, first: 'Алдымен денені итеріп, қозғалысын бақылаңыз.', ok: 'Дұрыс!', bad: (t: string) => `Қате. Бұл — ${t} тепе-теңдік.`, col: { n: '№', c: 'Жағдай', a: 'Жауабыңыз', t: 'Дұрыс жауап', ch: 'Тексеру' }, ep: 'Eₚ/m, Дж/кг', x: 'x, м', th: 'θ, рад', axis: 'ось', cm: 'масса центрі', off: 'Шар беттен домалап түсті.', start: 'Жағдайды таңдап, денені итеріңіз.', mode: 'Режим', modes: ['Шар және сызғыш', 'Тіреу ауданы бар дене'], blk: 'Дене', tilt: 'Еңкейту бұрышы θ', go: 'Жіберу', tc: 'Аударылу бұрышы θк', back: 'Білеуше орнына қайтты.', fell: 'Білеуше аударылды.', hold: 'Білеуше осы күйде тепе-теңдікте тұр (орнықсыз тепе-теңдік).', needT: 'Аударылу бұрышын енгізіңіз.', okT: 'Дұрыс!', badT: (v: string) => `Дәл емес. θк = ${v}°.`, t2: 'Аударылу бұрышын өлшеу', col2: { n: '№', b: 'Дене', bb: 'b, см', h: 'h, см', m: 'θк (өлшенген), °', th: 'arctg(b/h), °', ch: 'Тексеру' }, deg: 'θ, °', base: 'тіреу ауданы', unst: 'θк' },
      { scene: 'A body in equilibrium (a ball or a ruler on an axis) and the graph of its potential energy', case: 'Situation', push: 'Push', reset: 'Put back', ans: 'Type of equilibrium', check: 'Check', types: { stable: 'stable', unstable: 'unstable', neutral: 'neutral' }, first: 'Push the body first and watch how it moves.', ok: 'Correct!', bad: (t: string) => `Wrong. This equilibrium is ${t}.`, col: { n: 'No.', c: 'Situation', a: 'Your answer', t: 'Correct answer', ch: 'Check' }, ep: 'Eₚ/m, J/kg', x: 'x, m', th: 'θ, rad', axis: 'axis', cm: 'centre of mass', off: 'The ball rolled off the surface.', start: 'Choose a situation and push the body.', mode: 'Mode', modes: ['Ball and ruler', 'Body on a base'], blk: 'Body', tilt: 'Tilt angle θ', go: 'Let go', tc: 'Tipping angle θc', back: 'The block came back.', fell: 'The block fell over.', hold: 'The block stays in this position (unstable equilibrium).', needT: 'Enter the tipping angle.', okT: 'Correct!', badT: (v: string) => `Too far off. θc = ${v}°.`, t2: 'Measuring the tipping angle', col2: { n: 'No.', b: 'Body', bb: 'b, cm', h: 'h, cm', m: 'θc (measured), °', th: 'arctg(b/h), °', ch: 'Check' }, deg: 'θ, °', base: 'base', unst: 'θc' },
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
    // body on a base: tilt it on its edge and let go
    let mode = 0, bi = 0, th = 0, tw = 0, free = false;
    const blk = () => BLOCKS[bi];
    const rad = (d: number) => (d * Math.PI) / 180;
    const hold = (d: number) => { th = rad(d); tw = 0; free = false; };
    const mS = c.select<string>({ label: S.mode, options: S.modes.map((t, i) => ({ value: String(i), text: t })), value: '0', onChange: (x) => { mode = Number(x); show(); } });
    const bS = c.select<string>({ label: S.blk, options: BLOCKS.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (x) => { bi = Number(x); tS.set(0, true); hold(0); tE.clear(); } });
    const tS = c.slider({ label: S.tilt, unit: '°', min: 0, max: 80, step: 1, value: 0, onInput: (d) => hold(d) });
    const gB = c.button(S.go, () => { if (th > 0 && th < Math.PI / 2 - 1e-6) { free = true; tw = 0; } }, 'pri');
    const tE = c.entry({ label: S.tc, unit: '°' });
    type Row2 = { b: number; m: number };
    const recB = c.button(c.w.record, () => {
      const m = tE.read();
      if (m === null || m <= 0 || m >= 90) { c.msg.say(S.needT); return; }
      table2.add({ b: bi, m });
      const T = tipAngle(blk().b, blk().h), ok = Math.abs(m - T) <= 1 + 1e-9 + kit.slack(T);
      c.msg.say(ok ? S.okT : S.badT(c.n(T, 1)));
      c.result({ block: blk().id, measured: m, theory: Number(T.toFixed(2)), correct: ok ? 1 : 0 });
    });
    const ballUi = [cS.el, pB, rB, aS.el, kB], blockUi = [bS.el, tS.el, gB, tE.el, recB];
    const show = () => {
      for (const e of ballUi) e.style.display = mode ? 'none' : '';
      for (const e of blockUi) e.style.display = mode ? '' : 'none';
      c.msg.say(mode ? c.t('Білеушені еңкейтіп, «Жіберу» басыңыз.', 'Tilt the block and press “Let go”.') : S.start);
    };
    c.panel(c.group('', mS.el, cS.el, bS.el, tS.el, c.acts(pB, rB, gB)), c.group('', aS.el, c.acts(kB), tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.c, cell: (r) => CASES[r.c][c.lang] },
      { head: S.col.a, cell: (r) => S.types[r.a] },
      { head: S.col.t, cell: (r) => S.types[CASES[r.c].type] },
      { head: S.col.ch, cell: (r) => mark(r.a === CASES[r.c].type) },
    ]);
    const table2 = c.table<Row2>([
      { head: S.col2.n, cell: (_, i) => String(i + 1) },
      { head: S.col2.b, cell: (r) => BLOCKS[r.b][c.lang] },
      { head: S.col2.bb, cell: (r) => c.n(BLOCKS[r.b].b * 100, 0) },
      { head: S.col2.h, cell: (r) => c.n(BLOCKS[r.b].h * 100, 0) },
      { head: S.col2.m, cell: (r) => c.n(r.m, 0) },
      { head: S.col2.th, cell: (r) => c.n(tipAngle(BLOCKS[r.b].b, BLOCKS[r.b].h), 1) },
      { head: S.col2.ch, cell: (r) => mark(Math.abs(r.m - tipAngle(BLOCKS[r.b].b, BLOCKS[r.b].h)) <= 1 + 1e-9) },
    ], S.t2);
    show();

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
    const PIV: [number, number] = [330, 372], SC = 1100;
    const blockScene = (dt: number) => {
      const { b, h } = blk(), T = rad(tipAngle(b, h));
      if (free) {
        for (let i = 0; i < 8; i++) { tw += tipAccel(b, h, th) * dt / 8; th += tw * dt / 8; }
        if (th <= 0) { th = 0; tw = 0; free = false; c.msg.say(S.back); }
        else if (th >= Math.PI / 2) { th = Math.PI / 2; tw = 0; free = false; c.msg.say(S.fell); }
        else if (Math.abs(comLever(b, h, th)) < 1e-4 && Math.abs(tw) < 1e-3) { free = false; c.msg.say(S.hold); }
      }
      kit.box(ctx, 20, PIV[1], 560, 14, D.wood, D.woodDark, 2);
      // the block turned by θ about its right lower edge
      ctx.save(); ctx.translate(...PIV); ctx.rotate(th);
      kit.box(ctx, -b * SC, -h * SC, b * SC, h * SC, '#c9a06a', D.woodDark, 3);
      ctx.strokeStyle = 'rgba(155,122,79,0.35)'; ctx.lineWidth = 1;
      for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.moveTo(-b * SC + 4, -h * SC * k / 5); ctx.lineTo(-4, -h * SC * k / 5 + 3); ctx.stroke(); }
      ctx.restore();
      // the centre of mass and the vertical through it
      const lx = comLever(b, h, th), cmx = PIV[0] - lx * SC, cmy = PIV[1] - comHeight(b, h, th) * SC;
      const inside = lx > 1e-4;
      kit.line(ctx, cmx, cmy, cmx, PIV[1], inside ? D.green : D.red, 1.5, [5, 4]);
      kit.circle(ctx, cmx, cmy, 5, D.red, '#fff', 1.5);
      kit.txt(ctx, S.cm, cmx - 10, cmy - 14, { size: 11, color: D.red, align: 'right', bg: 'rgba(255,255,255,0.85)' });
      kit.circle(ctx, PIV[0], PIV[1], 4, D.ink, null);
      // the base on the table at the start: from the edge back by b
      if (th > 0 && th < Math.PI / 2) kit.line(ctx, PIV[0] - b * SC * Math.cos(th), PIV[1] + 8, PIV[0], PIV[1] + 8, D.green, 3);
      // a protractor on the right of the edge: the block's right face turns away from the vertical by θ
      protractor(ctx, PIV[0], PIV[1], 104, -Math.PI / 2, 90);
      kit.line(ctx, PIV[0], PIV[1], PIV[0] + 112 * Math.sin(th), PIV[1] - 112 * Math.cos(th), D.ac, 1.6);
      kit.txt(ctx, `θ = ${c.n((th * 180) / Math.PI, 0)}°`, 40, 40, { size: 15, weight: 600, align: 'left' });
      kit.txt(ctx, `${blk()[c.lang]}`, 40, 64, { size: 13, align: 'left', color: D.mute });
      // potential energy per unit mass against θ: a hump at θк
      const pts = Array.from({ length: 91 }, (_, i) => [i, G * comHeight(b, h, rad(i))] as [number, number]);
      const g = plot(ctx, { x: 600, y: 60, w: 270, h: 280, xr: [0, 90], yr: [0, 1], xStep: 15, yStep: 0.2, xLabel: S.deg, yLabel: S.ep, fmt: (x) => (x >= 1 || x === 0 ? c.n(x, 0) : c.n(x, 1)), lines: [{ pts, color: D.ac, width: 2.5 }] });
      void T;
      kit.circle(ctx, g.X((th * 180) / Math.PI), g.Y(G * comHeight(b, h, th)), 7, D.red, '#fff', 2);
    };
    c.view3d(() => ({ cs: cs(), q, v, mode, th, free, blk: blk() }));
    c.loop((dt) => {
      if (mode === 1) { st.begin(); blockScene(dt); return; }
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
