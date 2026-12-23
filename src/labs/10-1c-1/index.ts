/** 10.1C-1 A block slides down an inclined chute: measure a = 2s/t² and find the friction coefficient μ = tan α − a/(g cos α). */
import * as kit from '../../kit';
import { G, BLOCKS, rad, slides, accel, accelFrom, timeTo, muFrom } from './physics';
import { stopwatch, mark } from '../_lib/D-mech';
import { incline, tilted } from '../_lib/G-mech';
import { force, angleArc } from '../_lib/QA-G';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Көлбеу науамен сырғанайтын дененің қозғалысын зерттеу: оның үдеуін өлшеп, сырғанау үйкелісінің коэффициентін анықтау.',
    equipment: ['Бұрышы өзгертілетін ағаш науа', 'Ағаш, алюминий және пластмасса білеушелер', 'Фотоқақпа мен электрондық секундомер', 'Транспортир'],
    theory: [
      'Білеушеге ауырлық күші $mg$, тіректің реакция күші $N$ және үйкеліс күші $F_"үйк" = μN$ әсер етеді. Науа бойымен Ньютонның екінші заңы: $$ma = mg "sin" α - μ mg "cos" α$$',
      'Демек үдеу массаға тәуелсіз: $a = g("sin" α - μ "cos" α)$. Одан үйкеліс коэффициенті: $$μ = "tg" α - a/{g "cos" α}$$',
      'Үдеуді жол мен уақыттан табады: $a = {2s}/{t^2}$.',
      'Тыныштық үйкелісінің коэффициенті $μ_0$ сырғанау үйкелісінікінен сәл үлкен, сондықтан білеуше $"tg" α > μ_0$ болғанда ғана қозғала бастайды.',
    ],
    steps: [
      'Білеушені және науаның бұрышын $α$ таңдаңыз. Білеуше қозғалмаса, бұрышты арттырыңыз.',
      'Фотоқақпаның орнын $s$ орнатып, «Жіберу» басыңыз. Секундомер көрсетуін $t$ енгізіп, кестеге жазыңыз.',
      'Кестеде $a$ мен $μ$ есептеледі. Бұрышты өзгертіп, 4–5 өлшеу жасаңыз: $μ$ бұрышқа тәуелді ме?',
      'Басқа білеушемен қайталаңыз. Білеуше қозғала бастайтын ең кіші бұрышты табыңыз.',
    ],
    questions: [
      'Үйкеліс коэффициенті көлбеулік бұрышына тәуелді ме?',
      'Білеушенің үдеуі оның массасына неге тәуелді емес?',
      'Білеуше қозғала бастайтын бұрыш бойынша тыныштық үйкелісінің коэффициентін қалай табуға болады?',
      'Білеушелерді үйкеліс коэффициенті бойынша ретке келтіріңіз.',
    ],
  },
  en: {
    aim: 'To study the motion of a block sliding down an inclined chute: measure its acceleration and find the coefficient of sliding friction.',
    equipment: ['A wooden chute with adjustable angle', 'Wooden, aluminium and plastic blocks', 'A photogate with an electronic timer', 'A protractor'],
    theory: [
      'The block feels gravity $mg$, the normal force $N$ and friction $F_"fr" = μN$. Newton’s second law along the chute: $$ma = mg "sin" α - μ mg "cos" α$$',
      'So the acceleration does not depend on the mass: $a = g("sin" α - μ "cos" α)$. The friction coefficient is then $$μ = "tan" α - a/{g "cos" α}$$',
      'The acceleration comes from the distance and the time: $a = {2s}/{t^2}$.',
      'The coefficient of static friction $μ_0$ is a little larger than the sliding one, so the block starts to move only when $"tan" α > μ_0$.',
    ],
    steps: [
      'Choose a block and the angle of the chute $α$. If the block does not move, increase the angle.',
      'Set the photogate position $s$ and press “Release”. Enter the timer reading $t$ and record it.',
      'The table works out $a$ and $μ$. Change the angle and make 4–5 measurements: does $μ$ depend on the angle?',
      'Repeat with another block. Find the smallest angle at which the block starts to slide.',
    ],
    questions: [
      'Does the friction coefficient depend on the angle of the slope?',
      'Why does the acceleration of the block not depend on its mass?',
      'How can the coefficient of static friction be found from the angle at which the block starts to move?',
      'Put the blocks in order of their friction coefficients.',
    ],
  },
};

const W = 900, H = 470, XB = 850, FLOOR = 440, L = 560, PX = 520, S0 = 60, BW = 56, BH = 26;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Көлбеу ағаш науа, білеуше, оған әсер ететін күштер, фотоқақпа және секундомер', blk: 'Білеуше', ang: 'Науаның бұрышы α', s: 'Фотоқақпаға дейін s', m: 'м', go: 'Жіберу', back: 'Орнына қою', t: 'Секундомер көрсетуі t', sec: 'с', need: 'Білеушені жіберіп, уақытты енгізіңіз.', stays: (a: string) => `Білеуше орнында тұр: tg α = ${a} тыныштық үйкелісінің коэффициентінен кіші. Бұрышты арттырыңыз.`, ok: (m: string) => `Дұрыс! μ = ${m}.`, bad: (t: string) => `Қате. t = ${t} с.`, gate: 'фотоқақпа', fr: 'Fүйк', col: { n: '№', b: 'Білеуше', a: 'α, °', s: 's, м', t: 't, с', acc: 'a = 2s/t², м/с²', mu: 'μ', ch: 'Тексеру' }, chart: 'Үйкеліс коэффициентінің бұрышқа тәуелділігі', start: 'Білеуше пен бұрышты таңдап, білеушені жіберіңіз.' },
      { scene: 'An inclined wooden chute, a block with the forces on it, a photogate and a timer', blk: 'Block', ang: 'Angle of the chute α', s: 'Distance to photogate s', m: 'm', go: 'Release', back: 'Put back', t: 'Timer reading t', sec: 's', need: 'Release the block, then enter the time.', stays: (a: string) => `The block stays put: tan α = ${a} is less than the coefficient of static friction. Increase the angle.`, ok: (m: string) => `Correct! μ = ${m}.`, bad: (t: string) => `Wrong. t = ${t} s.`, gate: 'photogate', fr: 'Ffr', col: { n: 'No.', b: 'Block', a: 'α, °', s: 's, m', t: 't, s', acc: 'a = 2s/t², m/s²', mu: 'μ', ch: 'Check' }, chart: 'Friction coefficient against angle', start: 'Choose a block and the angle, then release the block.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let bi = 0, ang = 25, s = 0.6, x = 0, v = 0, tg = 0, tm = 0, state: 'ready' | 'run' | 'done' = 'ready';
    const b = () => BLOCKS[bi];
    const back = () => { state = 'ready'; x = 0; v = 0; tg = 0; tm = 0; tE.clear(); goB.textContent = S.go; };
    const bS = c.select<string>({ label: S.blk, options: BLOCKS.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '0', onChange: (q) => { bi = Number(q); back(); } });
    const aS = c.slider({ label: S.ang, unit: '°', min: 10, max: 45, step: 1, value: ang, onInput: (q) => { ang = q; back(); } });
    const sS = c.slider({ label: S.s, unit: S.m, min: 0.3, max: 0.8, step: 0.1, value: s, digits: 1, onInput: (q) => { s = q; back(); } });
    const goB = c.button(S.go, () => {
      if (state !== 'ready') { back(); return; }
      if (!slides(ang, b().mus)) { c.msg.say(S.stays(c.n(Math.tan(rad(ang)), 2))); return; }
      state = 'run'; goB.textContent = S.back;
    }, 'pri');
    const tE = c.entry({ label: S.t, unit: S.sec });
    type Row = { b: number; ang: number; s: number; t: number; ok: boolean };
    const series = BLOCKS.map(() => null as kit.Series | null);
    const recB = c.button(c.w.record, () => {
      const t = tE.read();
      if (!tg || t === null || t <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(t - tg) <= 0.0015 + kit.slack(tg), mu = muFrom(ang, accelFrom(s, t));
      table.add({ b: bi, ang, s, t, ok });
      const sr = series[bi] ??= chart.add({ name: b()[c.lang], color: ['#9c6b30', '#868e96', '#1c7ed6'][bi], points: [], dots: true });
      sr.points.push([ang, mu]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(mu, 2)) : S.bad(c.n(tg, 3)));
      c.result({ block: b().id, angle: ang, s, t, a: accelFrom(s, t), mu, correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', bS.el, aS.el, sS.el, c.acts(goB)), c.group('', tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.b, cell: (r) => BLOCKS[r.b][c.lang] },
      { head: S.col.a, cell: (r) => c.n(r.ang, 0) },
      { head: S.col.s, cell: (r) => c.n(r.s, 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 3) },
      { head: S.col.acc, cell: (r) => c.n(accelFrom(r.s, r.t), 2) },
      { head: S.col.mu, cell: (r) => c.n(muFrom(r.ang, accelFrom(r.s, r.t)), 2) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('α, °', 'α, °'), yLabel: 'μ', x: [0, 50], y: [0, 0.5], legend: true });

    // free-body diagram of the block in a card: mg, N and friction, drawn to one scale
    const fbd = (al: number, moving: boolean) => {
      const x = 636, y = 18, w = 252, h = 186, cx = x + 124, cy = y + 100, K = 70, sn = Math.sin(al), cs = Math.cos(al);
      kit.box(ctx, x, y, w, h, '#fbfcfd', D.rule, 6);
      kit.txt(ctx, c.t('Білеушеге әсер ететін күштер', 'Forces on the block'), x + 10, y + 13, { size: 11, color: D.mute, align: 'left' });
      // a short piece of the chute under the block: u along the slope (down), n out of the surface
      const u: [number, number] = [cs, sn], n: [number, number] = [sn, -cs];
      const base: [number, number] = [cx - n[0] * 13, cy - n[1] * 13];
      kit.line(ctx, base[0] - 92 * u[0], base[1] - 92 * u[1], base[0] + 92 * u[0], base[1] + 92 * u[1], D.woodDark, 3);
      tilted(ctx, cx, cy, al, () => kit.box(ctx, -22, -13, 44, 26, b().color, D.line, 2));
      const lo: [number, number] = [base[0] + 60 * u[0], base[1] + 60 * u[1]];
      kit.line(ctx, lo[0] - 40, lo[1], lo[0] + 28, lo[1], D.mute, 1, [3, 3]);
      angleArc(ctx, lo[0], lo[1], 22, Math.PI, Math.PI + al, 'α', D.ac);
      const fr = moving ? b().mu * cs : sn;
      force(ctx, cx, cy, 0, K, D.red, 'mg', { size: 12 });
      force(ctx, cx, cy, n[0] * K * cs, n[1] * K * cs, D.green, 'N', { size: 12 });
      force(ctx, base[0] - 18 * u[0], base[1] - 18 * u[1], -u[0] * K * fr, -u[1] * K * fr, D.orange, S.fr, { size: 12, off: 20 });
      kit.txt(ctx, moving ? 'F = μN' : 'F ≤ μ₀N', x + w - 10, y + h - 13, { size: 12, align: 'right', color: D.orange, weight: 600 });
    };
    c.view3d(() => ({ b: b(), ang, s, x, v, tg, tm, state }));
    c.loop((dt) => {
      const a = accel(ang, b().mu, b().mus), end = (L - 14 - S0 - BW) / PX;
      if (state === 'run') {
        tm += dt; v += a * dt; x += v * dt;
        if (!tg && x >= s) tg = timeTo(s, a);
        if (x >= end) { x = end; state = 'done'; }
      }
      st.begin();
      kit.box(ctx, 20, FLOOR, W - 40, 10, D.table, null, 0);
      const al = rad(ang), inc = incline(ctx, XB, FLOOR, L, al, { marks: 0.1 * PX });
      // distances along the chute from the block's front edge at the start
      for (let k = 0; k <= 8; k += 2) { const p = inc.at(S0 + BW + k * 0.1 * PX, -24); kit.txt(ctx, c.n(k / 10, 1), p[0], p[1], { size: 10, color: D.woodDark }); }
      tilted(ctx, ...inc.at(L - 14), al, () => kit.box(ctx, 0, -18, 8, 18, '#495057', null, 1));
      tilted(ctx, ...inc.at(S0 + BW + s * PX), al, () => {
        kit.box(ctx, -16, -72, 32, 10, '#343a40', null, 3);
        kit.box(ctx, -16, -64, 6, 64, '#343a40', null, 1); kit.box(ctx, 10, -64, 6, 64, '#343a40', null, 1);
        kit.line(ctx, -10, -14, 10, -14, 'rgba(214,69,53,0.8)', 1.5);
      });
      const gp = inc.at(S0 + BW + s * PX, 86);
      kit.txt(ctx, S.gate, Math.min(gp[0], 885 - 30), gp[1], { size: 11, color: D.mute });
      // the block (its front edge starts at the 0 mark)
      tilted(ctx, ...inc.at(S0 + x * PX), al, () => { kit.box(ctx, 0, -BH, BW, BH, b().color, D.line, 2); kit.line(ctx, BW, -BH, BW, 0, D.red, 2); });
      const moving = slides(ang, b().mus);
      fbd(al, moving);
      const shown = tg || (state === 'run' ? tm : 0);
      stopwatch(ctx, 110, 82, c.n(shown, 3), c.t('секундомер, с', 'timer, s'), state === 'run' && !tg);
      kit.txt(ctx, `${b()[c.lang]}`, 196, 40, { size: 14, align: 'left', weight: 600 });
      kit.txt(ctx, `α = ${ang}°,  s = ${c.n(s, 1)} ${S.m}`, 196, 64, { size: 13, align: 'left' });
      kit.txt(ctx, `${c.t('tg', 'tan')} α = ${c.n(Math.tan(al), 3)}`, 196, 86, { size: 13, align: 'left', color: D.mute });
      kit.txt(ctx, `g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, 196, 108, { size: 13, align: 'left', color: D.mute });
    });
    c.msg.say(S.start);
  },
});
