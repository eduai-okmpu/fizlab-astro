/** 10.4B-2 Lenz's rule: predict the induced current and the motion of an aluminium ring, then check on a Lenz rocker. */
import * as kit from '../../kit';
import { SITUATIONS, current, force, facePole, type Pole, type Motion, type Ring, type Turn, type Force } from './physics';
import { drawBar } from '../_lib/C-magnet';
import { tag } from '../_lib/K-mag';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ленц ережесін тексеру: индукциялық токтың бағытын және оның магнитпен әсерлесуін алдын ала болжап, тәжірибеде тексеру.',
    equipment: ['Ленц құралы: тірек инеде еркін айналатын білікше, оның ұштарында тұйық және кесілген алюминий сақиналар', 'Жолақ магнит'],
    theory: [
      'Ленц ережесі: тұйық контурда пайда болатын индукциялық токтың магнит өрісі осы токты тудырған магнит ағынының өзгерісіне қарсы әрекет етеді. Фарадей заңындағы минус таңбасы осыны білдіреді: $$ε_i = -{ΔΦ}/{Δt}$$',
      'Магнит жақындағанда ағын артады, сондықтан сақинаның магнитке қараған беті магниттің полюсімен аттас полюске айналады да, сақина тебіледі. Магнит алыстағанда ағын кемиді, беті әр аттас полюске айналады да, сақина тартылады.',
      'Магнитке қараған бетінде ток сағат тіліне қарсы ағатын болса, ол бет — солтүстік ($N$) полюс, сағат тілімен ағатын болса — оңтүстік ($S$) полюс. Кесілген сақинада ЭҚК пайда болады, бірақ тізбек тұйық емес, ток жоқ.',
    ],
    steps: [
      '«Жаңа жағдай» батырмасын басыңыз: сақина, магниттің полюсі және қозғалыс бағыты беріледі.',
      'Ленц ережесі бойынша сақинадағы токтың бағытын (магнит жақтан қарағанда) және сақина не істейтінін болжаңыз.',
      '«Тексеру» батырмасын басыңыз. Тәжірибе көрсетіледі, болжам кестеге жазылып, тексеріледі.',
      'Барлық сегіз жағдайды тексеріп, қорытынды жасаңыз.',
    ],
    questions: [
      'Неге магнит жақындағанда тұйық сақина тебіледі, ал алыстағанда тартылады?',
      'Неге кесілген сақина магнитке әсер етпейді?',
      'Ленц ережесі энергияның сақталу заңымен қалай байланысты?',
      'Магнит жақындағанда сақинадағы токтың магнит өрісі магнит өрісімен бағыттас па, әлде қарама-қарсы ма?',
    ],
  },
  en: {
    aim: 'To test Lenz’s rule: to predict the direction of the induced current and how it interacts with the magnet, and then to check it in an experiment.',
    equipment: ['A Lenz rocker: a light beam turning freely on a needle, with a closed and a cut aluminium ring at its ends', 'A bar magnet'],
    theory: [
      'Lenz’s rule: the magnetic field of the induced current in a closed circuit opposes the change of magnetic flux that causes the current. This is what the minus sign in Faraday’s law means: $$ε_i = -{ΔΦ}/{Δt}$$',
      'When the magnet approaches, the flux grows, so the face of the ring turned to the magnet becomes a like pole and the ring is repelled. When the magnet moves away, the flux falls, the face becomes an unlike pole and the ring is attracted.',
      'If the current on the face turned to the magnet flows anticlockwise, that face is a north ($N$) pole; if clockwise, a south ($S$) pole. In the cut ring an EMF is induced, but the circuit is not closed, so no current flows.',
    ],
    steps: [
      'Press "New situation": the ring, the pole of the magnet and the direction of motion are given.',
      'Use Lenz’s rule to predict the direction of the current in the ring (as seen from the magnet) and what the ring will do.',
      'Press "Check". The experiment is shown, and your prediction goes into the table and is checked.',
      'Check all eight situations and write your conclusion.',
    ],
    questions: [
      'Why is the closed ring repelled by an approaching magnet and attracted by a receding one?',
      'Why does the cut ring not react to the magnet?',
      'How is Lenz’s rule connected with the law of conservation of energy?',
      'When the magnet approaches, is the field of the ring’s current in the same direction as the magnet’s field or opposite?',
    ],
  },
};

const W = 900, H = 460, PX = 290, PY = 200, L = 130, NEAR = 212, FAR = 330, VX = 740, VY = 175;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ленц құралы жоғарыдан: айналатын білікше, тұйық және кесілген сақиналар, жолақ магнит', I: 'Сақинадағы ток (магнит жақтан)', F: 'Сақина не істейді?', turns: { cw: 'сағат тілімен', ccw: 'сағат тіліне қарсы', none: 'ток жоқ' }, forces: { repel: 'тебіледі', attract: 'тартылады', none: 'қозғалмайды' }, rings: { closed: 'тұйық', cut: 'кесілген' }, moves: { in: 'жақындайды', out: 'алыстайды' }, fresh: 'Жаңа жағдай', check: 'Тексеру', task: (r: string, p: string, m: string) => `Сақина: ${r}. Магнит ${p} полюсімен ${m}.`, ok: 'Дұрыс болжам!', bad: (a: string, b: string) => `Болжам қате. Ток: ${a}, сақина ${b}.`, again: 'Жаңа жағдай алыңыз.', score: (a: number, b: number) => `Дұрыс: ${a} / ${b}`, view: 'Магнит жақтан қарағанда', face: 'Сақинаның беті', Bm: 'B магниттің', Bi: 'B индукциялық', hidden: 'Болжаңыз да, «Тексеру» басыңыз', up: 'жоғары — магниттен әрі қарай', pivot: 'тірек', col: { n: '№', r: 'Сақина', p: 'Полюс', m: 'Магнит', I: 'Болжам: ток', F: 'Болжам: сақина', a: 'Жауап', ch: 'Тексеру' } },
      { scene: 'A Lenz rocker from above: a turning beam, a closed ring and a cut ring, and a bar magnet', I: 'Current in the ring (seen from the magnet)', F: 'What does the ring do?', turns: { cw: 'clockwise', ccw: 'anticlockwise', none: 'no current' }, forces: { repel: 'repelled', attract: 'attracted', none: 'stays still' }, rings: { closed: 'closed', cut: 'cut' }, moves: { in: 'approaches', out: 'moves away' }, fresh: 'New situation', check: 'Check', task: (r: string, p: string, m: string) => `Ring: ${r}. The magnet, ${p} pole first, ${m}.`, ok: 'Your prediction is right!', bad: (a: string, b: string) => `Wrong prediction. Current: ${a}, the ring is ${b}.`, again: 'Get a new situation.', score: (a: number, b: number) => `Correct: ${a} of ${b}`, view: 'Seen from the magnet', face: 'Face of the ring', Bm: 'B of the magnet', Bi: 'B induced', hidden: 'Predict, then press "Check"', up: 'up = away from the magnet', pivot: 'pivot', col: { n: 'No.', r: 'Ring', p: 'Pole', m: 'Magnet', I: 'Predicted current', F: 'Predicted ring', a: 'Answer', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let sit = SITUATIONS[0], used = false, shown = false, t = 1, phi = 0, hold = 0, pred: { I: Turn; F: Force } = { I: 'cw', F: 'repel' };
    const fresh = () => { let n; do { n = SITUATIONS[Math.floor(Math.random() * SITUATIONS.length)]; } while (n === sit && SITUATIONS.length > 1); sit = n; used = false; shown = false; t = 0; phi = 0; say(); };
    const say = () => c.msg.say(S.task(S.rings[sit.r], sit.p, S.moves[sit.m]));
    const iS = c.select<Turn>({ label: S.I, options: (['cw', 'ccw', 'none'] as Turn[]).map((v) => ({ value: v, text: S.turns[v] })), value: 'cw', onChange: (v) => { pred.I = v; } });
    const fS = c.select<Force>({ label: S.F, options: (['repel', 'attract', 'none'] as Force[]).map((v) => ({ value: v, text: S.forces[v] })), value: 'repel', onChange: (v) => { pred.F = v; } });
    const newB = c.button(S.fresh, fresh);
    type Row = { p: Pole; m: Motion; r: Ring; I: Turn; F: Force; ok: boolean };
    const chkB = c.button(S.check, () => {
      if (used) { c.msg.say(S.again); return; }
      used = true; shown = true; t = 0; hold = 0;
      const tI = current(sit.p, sit.m, sit.r), tF = force(sit.p, sit.m, sit.r), ok = tI === pred.I && tF === pred.F;
      table.add({ ...sit, I: pred.I, F: pred.F, ok });
      c.msg.say(ok ? S.ok : S.bad(S.turns[tI], S.forces[tF]));
      c.result({ ring: sit.r, pole: sit.p, motion: sit.m, ok: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', c.acts(newB)), c.group('', iS.el, fS.el, c.acts(chkB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.r, cell: (r) => S.rings[r.r] },
      { head: S.col.p, cell: (r) => r.p },
      { head: S.col.m, cell: (r) => S.moves[r.m] },
      { head: S.col.I, cell: (r) => S.turns[r.I] },
      { head: S.col.F, cell: (r) => S.forces[r.F] },
      { head: S.col.a, cell: (r) => `${S.turns[current(r.p, r.m, r.r)]}; ${S.forces[force(r.p, r.m, r.r)]}` },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const ringEnd = (side: 1 | -1): [number, number] => [PX + side * L * Math.cos(phi), PY - side * L * Math.sin(phi)];
    c.loop((dt) => {
      const side: 1 | -1 = sit.r === 'closed' ? 1 : -1;
      const moving = shown && t < 1;
      if (shown && t < 1) t = Math.min(1, t + dt / 1.4);
      const f = force(sit.p, sit.m, sit.r), sgn = f === 'repel' ? 1 : f === 'attract' ? -1 : 0;
      const target = moving ? sgn * side * 0.22 : 0;
      if (!moving && shown) hold += dt;
      phi += (target - phi) * Math.min(1, dt * (moving ? 3 : hold > 1 ? 0.8 : 0));
      st.begin();
      kit.box(ctx, 14, 14, 556, 432, '#fbfbfc', D.rule, 6);
      // rocker: beam, pivot and the two rings seen edge-on from above
      const [rx, ry] = ringEnd(1), [lx, ly] = ringEnd(-1);
      kit.line(ctx, lx, ly, rx, ry, D.metalDark, 4);
      kit.circle(ctx, PX, PY, 7, '#5c6370', D.ink);
      kit.txt(ctx, S.pivot, PX, PY - 18, { size: 11, color: D.mute });
      for (const s of [1, -1] as const) {
        const [x, y] = s > 0 ? [rx, ry] : [lx, ly], a = -phi;
        ctx.save(); ctx.translate(x, y); ctx.rotate(a);
        kit.box(ctx, -32, -5, 64, 10, '#d5d9df', D.ink, 3);
        if (s < 0) { ctx.clearRect(-3, -6, 6, 12); ctx.fillStyle = '#fbfbfc'; ctx.fillRect(-3, -6, 6, 12); }
        ctx.restore();
        kit.txt(ctx, S.rings[s > 0 ? 'closed' : 'cut'], x, y - 24, { size: 12, color: D.mute });
      }
      // the magnet below the chosen ring, moving along the ring's axis
      const p = sit.m === 'in' ? kit.lerp(FAR, NEAR, shown ? t : 0) : kit.lerp(NEAR, FAR, shown ? t : 0);
      const mx = PX + side * L;
      drawBar(ctx, mx, p + 50, 100, 26, sit.p === 'N' ? -Math.PI / 2 : Math.PI / 2);
      kit.arrow(ctx, mx + 30, p + 30, mx + 30, p + (sit.m === 'in' ? -10 : 70), D.mute, 2);
      tag(ctx, S.task(S.rings[sit.r], sit.p, S.moves[sit.m]), 26, 34, D.ink, 12);
      const right = table.rows.filter((r) => r.ok).length;
      kit.txt(ctx, S.score(right, table.rows.length), 556, 34, { size: 13, weight: 600, align: 'right' });
      // view of the ring from the magnet: current, face pole and fields
      kit.box(ctx, 590, 14, 296, 432, '#fbfbfc', D.rule, 6);
      kit.txt(ctx, S.view, VX, 36, { size: 12, color: D.mute });
      ctx.lineWidth = 12; ctx.strokeStyle = '#d5d9df'; ctx.beginPath(); ctx.arc(VX, VY, 82, 0, Math.PI * 2); ctx.stroke();
      if (sit.r === 'cut') { ctx.strokeStyle = '#fbfbfc'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(VX, VY, 82, -0.06 - Math.PI / 2, 0.06 - Math.PI / 2); ctx.stroke(); }
      if (!shown) {
        kit.txt(ctx, '?', VX, VY, { size: 40, weight: 700, color: D.mute });
        kit.txtWrap(ctx, S.hidden, VX, 300, 260, { size: 13, color: D.mute });
      } else {
        const tI = current(sit.p, sit.m, sit.r), face = facePole(sit.p, sit.m, sit.r);
        if (tI !== 'none') for (let k = 0; k < 4; k++) {
          const a = k * Math.PI / 2 + 0.4, d = tI === 'cw' ? 0.5 : -0.5;
          kit.arrow(ctx, VX + 82 * Math.cos(a), VY + 82 * Math.sin(a), VX + 82 * Math.cos(a + d), VY + 82 * Math.sin(a + d), D.red, 3, 11);
        }
        kit.txt(ctx, face ?? 'I = 0', VX, VY, { size: face ? 40 : 18, weight: 700, color: face === 'N' ? '#d64535' : face === 'S' ? '#3b6fd8' : D.mute });
        kit.txt(ctx, `${S.face}: ${face ?? '—'}`, VX, VY + 112, { size: 12, color: D.mute });
        // field arrows: up on the screen = away from the magnet
        kit.txt(ctx, S.up, VX, VY + 136, { size: 11, color: D.mute });
        const bm = sit.p === 'N' ? -1 : 1, bi = face === null ? 0 : sit.m === 'in' ? -bm : bm;
        kit.arrow(ctx, 680, 380, 680, 380 + bm * 40, D.ac, 3);
        kit.txt(ctx, S.Bm, 680, 434, { size: 11, color: D.ac });
        if (bi) kit.arrow(ctx, 800, 380, 800, 380 + bi * 40, D.orange, 3);
        kit.txt(ctx, bi ? S.Bi : `${S.Bi} = 0`, 800, 434, { size: 11, color: D.orange });
      }
    });
    fresh();
  },
});
