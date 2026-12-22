/** 7.2-5 Measuring the volume of a body with a measuring cylinder (displacement). */
import * as kit from '../../kit';
import { BODIES, CYLINDERS, levelWith, bodyVolume, spills, type BodyId } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Өлшеуіш цилиндр (мензурка) көмегімен қатты дененің көлемін анықтау.',
    equipment: ['Өлшеуіш цилиндр', 'Су', 'Жіпке байланған денелер: металл цилиндр, тас, шыны шарик'],
    theory: [
      'Суға толық батырылған дене өз көлеміне тең көлемдегі суды ығыстырады, сондықтан су деңгейі көтеріледі.',
      'Дененің көлемі: $$V = V_2 - V_1$$ мұндағы $V_1$ — бастапқы су көлемі, $V_2$ — дене батырылғандағы көлем.',
      'Көрсетуді сұйық бетінің ортасы (мениск) бойынша, көзді шкала деңгейінде ұстап оқиды. $1$ мл $= 1$ см³.',
    ],
    steps: [
      'Цилиндр мен денені таңдаңыз. Цилиндрге су құйыңыз.',
      'Ұлғайтқыштан бастапқы көлемді $V_1$ оқып жазыңыз.',
      '«Денені батыру» батырмасын басыңыз да, $V_2$ көлемін жазыңыз.',
      '«Кестеге жазу» батырмасын басыңыз. Әр денені кемінде бір рет өлшеңіз.',
    ],
    questions: [
      'Неге дене суға толық батуы керек?',
      'Бастапқы су көлемін өзгерткенде дене көлемі өзгерді ме?',
      'Суда жүзетін дененің (мысалы, тығынның) көлемін қалай өлшеуге болады?',
    ],
  },
  en: {
    aim: 'To find the volume of a solid body with a measuring cylinder.',
    equipment: ['Measuring cylinder', 'Water', 'Bodies on threads: a metal cylinder, a stone, a glass marble'],
    theory: [
      'A body fully under water pushes aside water equal to its own volume, so the water level rises.',
      'The volume of the body: $$V = V_2 - V_1$$ where $V_1$ is the water volume at the start and $V_2$ the volume with the body in.',
      'Read the level at the middle of the curved surface (meniscus) with your eye level with the scale. $1$ mL $= 1$ cm³.',
    ],
    steps: [
      'Choose a cylinder and a body. Pour water into the cylinder.',
      'Read the starting volume $V_1$ in the magnifier and enter it.',
      'Press "Lower the body" and enter the volume $V_2$.',
      'Press "Record in the table". Measure each body at least once.',
    ],
    questions: [
      'Why must the body be fully under water?',
      'Did the body’s volume change when you started with a different amount of water?',
      'How could you measure the volume of a body that floats, such as a cork?',
    ],
  },
};

const W = 900, H = 400, CX = 240, BOT = 370, CH = 320, CW = 84;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Өлшеуіш цилиндр, жіпке ілінген дене және ұлғайтқыш', cyl: 'Цилиндр', body: 'Дене', water: 'Құйылатын су', lower: 'Денені батыру', lift: 'Денені шығару', V1: 'V₁', V2: 'V₂', zoom: 'Ұлғайтқыш', need: 'V₁ мен V₂-ні жазыңыз.', spill: 'Су цилиндрден асып төгіледі: суды азайтыңыз.', ok: (v: string) => `Дене көлемі V = ${v} см³. Өлшеу дұрыс.`, bad: (v: string) => `V = ${v} см³, бірақ көрсетулерді қайта тексеріңіз.`, col: { n: '№', b: 'Дене', c: 'c, мл', V1: 'V₁, мл', V2: 'V₂, мл', V: 'V, см³', ch: 'Тексеру' } },
      { scene: 'A measuring cylinder, a body on a thread and a magnifier', cyl: 'Cylinder', body: 'Body', water: 'Water poured in', lower: 'Lower the body', lift: 'Lift the body out', V1: 'V₁', V2: 'V₂', zoom: 'Magnifier', need: 'Enter V₁ and V₂.', spill: 'The water would overflow: pour in less.', ok: (v: string) => `Body volume V = ${v} cm³. Correct.`, bad: (v: string) => `V = ${v} cm³, but check your readings again.`, col: { n: 'No.', b: 'Body', c: 'c, mL', V1: 'V₁, mL', V2: 'V₂, mL', V: 'V, cm³', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx;
    let ci = 0, body: BodyId = 'metal', V1 = 52.3, depth = 0, target = 0, busy = false;
    const Vb = {} as Record<BodyId, number>;
    for (const b of BODIES) Vb[b.id] = kit.rand(b.min, b.max, 0.1);
    const ml = c.t('мл', 'mL');
    const cS = c.select({ label: S.cyl, options: CYLINDERS.map((x, i) => ({ value: String(i), text: `${x.max} ${ml}, c = ${x.c} ${ml}` })), value: '0', onChange: (v) => { ci = Number(v); wS.set(Math.min(V1, CYLINDERS[ci].max * 0.7)); } });
    const bS = c.select<BodyId>({ label: S.body, options: BODIES.map((b) => ({ value: b.id, text: b[c.lang] })), value: body, onChange: (v) => { body = v; } });
    const wS = c.slider({ label: S.water, unit: ml, min: 20, max: 175, step: 0.1, value: V1, digits: 1, onInput: (v) => { const lim = CYLINDERS[ci].max * 0.8; V1 = Math.min(v, lim); if (v > lim) wS.set(lim, true); } });
    const lowB = c.button(S.lower, () => {
      if (target === 0 && spills(V1, Vb[body], CYLINDERS[ci].max)) { c.msg.say(S.spill); return; }
      target = target ? 0 : 1; busy = true; sync();
    });
    const v1B = c.entry({ label: S.V1, unit: ml }), v2B = c.entry({ label: S.V2, unit: ml });
    type Row = { b: BodyId; c: number; V1: number; V2: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = v1B.read(), b = v2B.read();
      if (a === null || b === null) { c.msg.say(S.need); return; }
      const cc = CYLINDERS[ci].c;
      const ok = Math.abs(a - V1) <= cc / 2 + 1e-6 + kit.slack(V1) && Math.abs(b - levelWith(V1, Vb[body])) <= cc / 2 + 1e-6 + kit.slack(levelWith(V1, Vb[body]));
      table.add({ b: body, c: cc, V1: a, V2: b, ok });
      const v = c.n(bodyVolume(a, b), cc < 1 ? 1 : 0);
      c.msg.say(ok ? S.ok(v) : S.bad(v));
      c.result({ body, V1_mL: a, V2_mL: b, V_cm3: bodyVolume(a, b) });
    }, 'pri');
    c.panel(c.group('', cS.el, bS.el, wS.el, c.acts(lowB)), c.group('', v1B.el, v2B.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.b, cell: (r) => BODIES.find((b) => b.id === r.b)![c.lang] },
      { head: S.col.c, cell: (r) => c.n(r.c, 0) },
      { head: S.col.V1, cell: (r) => c.n(r.V1, 0) }, { head: S.col.V2, cell: (r) => c.n(r.V2, 0) },
      { head: S.col.V, cell: (r) => c.n(r.V2 - r.V1, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    function sync() {
      const inside = depth > 0 || target > 0;
      cS.setDisabled(inside); bS.setDisabled(inside); wS.setDisabled(inside);
      lowB.textContent = target ? S.lift : S.lower;
      lowB.disabled = busy;
    }

    const shape = (id: BodyId, x: number, y: number) => {
      // y = bottom of the body
      if (id === 'metal') { kit.box(ctx, x - 16, y - 54, 32, 54, '#a7adb7', kit.COL.metalDark, 4); return y - 54; }
      if (id === 'stone') { ctx.fillStyle = '#8d8a83'; ctx.strokeStyle = '#5d5a54'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x - 24, y - 12); ctx.quadraticCurveTo(x - 30, y - 44, x - 4, y - 52); ctx.quadraticCurveTo(x + 28, y - 50, x + 26, y - 20); ctx.quadraticCurveTo(x + 20, y + 2, x - 4, y); ctx.quadraticCurveTo(x - 20, y, x - 24, y - 12); ctx.fill(); ctx.stroke(); return y - 50; }
      kit.circle(ctx, x, y - 15, 15, 'rgba(150,200,190,0.85)', '#5f8f86'); return y - 30;
    };
    const drawScene = (level: number) => {
      const cy = CYLINDERS[ci];
      const g = kit.cylinder(ctx, { x: CX, bottom: BOT, w: CW, h: CH, max: cy.max, volume: level, minor: cy.c, major: cy.major, unit: ml });
      // the body on its thread
      const hangTop = 20, yRest = BOT - CH - 30, yIn = BOT - 6;
      const yb = kit.lerp(yRest, yIn, depth);
      kit.line(ctx, CX, hangTop, CX, yb - 40, '#555', 1);
      const top = shape(body, CX, yb);
      kit.line(ctx, CX, Math.min(top + 2, yb - 40), CX, top + 2, '#555', 1);
      // water in front of the submerged part
      if (depth > 0) { ctx.fillStyle = 'rgba(126,186,236,0.35)'; ctx.fillRect(g.left, g.level, CW, BOT - g.level); }
    };
    c.view3d(() => ({ cy: CYLINDERS[ci], V1, Vb: Vb[body], depth, body, name: BODIES.find((q) => q.id === body)![c.lang] }));
    c.loop((dt) => {
      const sp = dt / 1.6;
      if (depth < target) depth = Math.min(target, depth + sp); else if (depth > target) depth = Math.max(target, depth - sp);
      if (busy && depth === target) { busy = false; sync(); }
      const sub = Math.max(0, Math.min(1, (depth - 0.55) / 0.4));
      const level = V1 + Vb[body] * sub;
      st.begin();
      drawScene(level);
      const pxPer = CH / CYLINDERS[ci].max, ly = BOT - level * pxPer;
      kit.inset(ctx, [CX - CW / 2 - 14, ly - 22, 70, 44], [460, 60, 400, 250], () => drawScene(level), S.zoom);
    });
    c.msg.say(c.t('Су құйып, V₁-ді оқыңыз, содан кейін денені батырыңыз.', 'Pour in water, read V₁, then lower the body.'));
    sync();
  },
});
