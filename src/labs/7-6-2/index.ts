/** 7.6-2 Conditions for floating: drop cubes of different materials into different liquids. */
import * as kit from '../../kit';
import { SOLIDS, LIQUIDS, outcome, submergedFraction } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Дененің сұйықта жүзу, қалқу немесе бату шартын анықтау; жүзіп жүрген дененің батқан бөлігі тығыздықтарға қалай тәуелді екенін зерттеу.',
    equipment: ['Қыры $10$ см кубтар: тығын, қарағай, емен, мұз, органикалық шыны, алюминий, болат', 'Сұйықтар: спирт, май, су, тұзды су, сынап', 'Кубтың қырындағы шкала'],
    theory: [
      'Сұйықтағы денеге екі күш әсер етеді: ауырлық күші $mg$ және ығыстырушы күш $F_А$.',
      'Егер $ρ_"дене" < ρ_"сұйық"$ болса, дене қалқып шығып, бетте жүзеді; $ρ_"дене" = ρ_"сұйық"$ болса, сұйықтың ішінде кез келген жерде тұрады; $ρ_"дене" > ρ_"сұйық"$ болса, батып кетеді.',
      'Жүзіп жүрген дене үшін $mg = F_А$, сондықтан батқан бөліктің үлесі: $$h/a = ρ_"дене"/ρ_"сұйық"$$',
    ],
    steps: [
      'Куб пен сұйықты таңдап, «Тастау» батырмасын басыңыз.',
      'Куб тоқтағанда оның батқан бөлігінің тереңдігін $h$ кубтың қырындағы шкаладан ұлғайтқыш арқылы оқыңыз. Батып кетсе, $h = 10$ см.',
      'Жазыңыз. Кестеде $h/a$ және $ρ_"дене"/ρ_"сұйық"$ есептеледі.',
      'Әртүрлі кубтар мен сұйықтармен кемінде 6 тәжірибе жасаңыз.',
    ],
    questions: [
      'Дене қандай жағдайда жүзеді, қандай жағдайда батады?',
      'Графиктегі нүктелер қандай түзудің бойында жатыр? Неге?',
      'Неге болат кеме суда жүзеді, ал болат шар сынапта жүзеді?',
    ],
  },
  en: {
    aim: 'To find when a body floats, hangs or sinks in a liquid, and how the part of a floating body under the surface depends on the densities.',
    equipment: ['$10$ cm cubes of cork, pine, oak, ice, perspex, aluminium and steel', 'Liquids: alcohol, oil, water, salt water, mercury', 'A scale on the side of each cube'],
    theory: [
      'Two forces act on a body in a liquid: the force of gravity $mg$ and the buoyant force $F_A$.',
      'If $ρ_"body" < ρ_"liquid"$ the body rises and floats at the surface; if $ρ_"body" = ρ_"liquid"$ it stays anywhere inside the liquid; if $ρ_"body" > ρ_"liquid"$ it sinks.',
      'For a floating body $mg = F_A$, so the part under the surface is $$h/a = ρ_"body"/ρ_"liquid"$$',
    ],
    steps: [
      'Choose a cube and a liquid and press "Drop".',
      'When the cube is still, read the depth $h$ of its part under the surface on the scale on its side, through the magnifier. If it sinks, $h = 10$ cm.',
      'Enter it. The table works out $h/a$ and $ρ_"body"/ρ_"liquid"$.',
      'Do at least 6 runs with different cubes and liquids.',
    ],
    questions: [
      'When does a body float, and when does it sink?',
      'What line do the points on the graph lie on? Why?',
      'Why does a steel ship float in water, and a steel ball float in mercury?',
    ],
  },
};

const W = 900, H = 440, A = 10, PX = 12; // cube side cm, px per cm

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Сұйығы бар ыдыс және оған тасталған куб', body: 'Куб', liq: 'Сұйық', drop: 'Тастау', h: 'Батқан тереңдік h', need: 'Куб тоқтағанда h-ты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. h = ${v} см.`, res: { floats: 'жүзеді', hovers: 'қалқиды', sinks: 'батады' }, col: { n: '№', b: 'Куб', l: 'Сұйық', h: 'h, см', f: 'h/a', r: 'ρд/ρс', o: 'Нәтиже', ch: 'Тексеру' }, chart: 'Батқан бөлік үлесінің тығыздықтар қатынасына тәуелділігі', zoom: 'Ұлғайтқыш' },
      { scene: 'A tank of liquid and a cube dropped into it', body: 'Cube', liq: 'Liquid', drop: 'Drop', h: 'Depth under surface h', need: 'Enter h when the cube is still.', ok: 'Correct!', bad: (v: string) => `Wrong. h = ${v} cm.`, res: { floats: 'floats', hovers: 'hangs', sinks: 'sinks' }, col: { n: 'No.', b: 'Cube', l: 'Liquid', h: 'h, cm', f: 'h/a', r: 'ρb/ρl', o: 'Result', ch: 'Check' }, chart: 'Part under the surface against the ratio of densities', zoom: 'Magnifier' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let bi = 1, li = 2, d = -6, vel = 0, dropped = false, still = false;
    const b = () => SOLIDS[bi], l = () => LIQUIDS[li];
    const DEPTH = 26; // liquid depth, cm
    const eq = () => (outcome(b().rho, l().rho) === 'sinks' ? DEPTH : A * submergedFraction(b().rho, l().rho));
    const reset = () => { d = -6; vel = 0; dropped = false; still = false; hE.clear(); };
    const bS = c.select<string>({ label: S.body, options: SOLIDS.map((x, i) => ({ value: String(i), text: `${x[c.lang]} (${x.rho} ${c.t('кг/м³', 'kg/m³')})` })), value: '1', onChange: (v) => { bi = Number(v); reset(); } });
    const lS = c.select<string>({ label: S.liq, options: LIQUIDS.map((x, i) => ({ value: String(i), text: `${x[c.lang]} (${x.rho} ${c.t('кг/м³', 'kg/m³')})` })), value: '2', onChange: (v) => { li = Number(v); reset(); } });
    const dB = c.button(S.drop, () => { reset(); dropped = true; });
    const hE = c.entry({ label: S.h, unit: c.t('см', 'cm') });
    type Row = { b: number; l: number; h: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = hE.read();
      if (a === null || !still) { c.msg.say(S.need); return; }
      const h = Math.min(A, eq()), ok = Math.abs(a - h) <= 0.2 + kit.slack(h);
      table.add({ b: bi, l: li, h: a, ok });
      pts.points.push([b().rho / l().rho, a / A]); pts.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say((ok ? S.ok : S.bad(c.n(h, 1))) + ' ' + c.t('Куб ', 'The cube ') + S.res[outcome(b().rho, l().rho)] + '.');
      c.result({ body: b().id, liquid: l().id, h: a });
    }, 'pri');
    c.panel(c.group('', bS.el, lS.el, c.acts(dB)), c.group('', hE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.b, cell: (r) => SOLIDS[r.b][c.lang] },
      { head: S.col.l, cell: (r) => LIQUIDS[r.l][c.lang] },
      { head: S.col.h, cell: (r) => c.n(r.h, 1) },
      { head: S.col.f, cell: (r) => c.n(r.h / A, 2) },
      { head: S.col.r, cell: (r) => c.n(SOLIDS[r.b].rho / LIQUIDS[r.l].rho, 2) },
      { head: S.col.o, cell: (r) => S.res[outcome(SOLIDS[r.b].rho, LIQUIDS[r.l].rho)] },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('ρд/ρс', 'ρb/ρl'), yLabel: 'h/a', x: [0, 2], y: [0, 1.2], legend: true });
    chart.add({ name: c.t('теория', 'theory'), color: '#9aa0aa', points: [[0, 0], [1, 1], [2, 1]], dash: [5, 4] });
    const pts = chart.add({ name: c.t('өлшеу', 'measured'), color: D.ac, points: [], dots: true });

    c.view3d(() => ({ b: b(), l: l(), d, dropped, still, h: Math.min(A, eq()) }));
    c.loop((dt) => {
      // d = depth of the cube's bottom below the surface, cm; damped motion towards equilibrium
      if (dropped && !still) {
        const target = eq();
        if (d < 0) vel += 980 * dt * 0.05;
        else if (target >= DEPTH) vel += 40 * dt;
        else vel += (target - d) * 60 * dt - vel * 4 * dt;
        d += vel * dt * 4;
        if (target >= DEPTH && d >= DEPTH) { d = DEPTH; vel = 0; still = true; }
        if (target < DEPTH && d >= 0 && Math.abs(d - target) < 0.02 && Math.abs(vel) < 0.05) { d = target; vel = 0; still = true; }
      }
      st.begin();
      const TX = 120, TW = 360, SURF = 120, BOT = SURF + DEPTH * PX;
      ctx.fillStyle = l().color; ctx.fillRect(TX, SURF, TW, BOT - SURF);
      const cx = TX + TW / 2 - (A * PX) / 2, top = SURF + Math.min(d, DEPTH) * PX - A * PX;
      const cube = () => {
        if (top + A * PX > SURF) { ctx.fillStyle = l().color; }
        kit.box(ctx, cx, top, A * PX, A * PX, b().color, D.line, 2);
        kit.scale(ctx, { x: cx + A * PX, y: top + A * PX, from: 0, to: A, px: PX, minor: 0.1, major: 1, vertical: true, side: -1, tick: 9, size: 9 });
      };
      cube();
      const wTop = Math.max(SURF, top), wBot = top + A * PX;
      if (wBot > wTop) { ctx.fillStyle = l().color; ctx.fillRect(cx, wTop, A * PX, wBot - wTop); }
      kit.line(ctx, TX, SURF, TX + TW, SURF, D.waterLine, 1.5);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2.5; ctx.beginPath();
      ctx.moveTo(TX, SURF - 60); ctx.lineTo(TX, BOT); ctx.lineTo(TX + TW, BOT); ctx.lineTo(TX + TW, SURF - 60); ctx.stroke();
      if (still && d < DEPTH) kit.inset(ctx, [cx + A * PX - 40, SURF - 16, 56, 32], [560, 60, 300, 170], () => { cube(); kit.line(ctx, TX, SURF, TX + TW, SURF, D.waterLine, 2); }, S.zoom);
      if (still) kit.txt(ctx, `${c.t('Куб', 'The cube')} ${S.res[outcome(b().rho, l().rho)]}`, 710, 270, { size: 16, weight: 600 });
    });
    c.msg.say(c.t('Куб пен сұйықты таңдап, «Тастау» батырмасын басыңыз.', 'Choose a cube and a liquid and press "Drop".'));
  },
});
