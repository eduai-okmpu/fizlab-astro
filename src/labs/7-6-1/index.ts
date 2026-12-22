/** 7.6-1 Archimedes' law with a spring balance, a beaker and an overflow spout. */
import * as kit from '../../kit';
import { LIQUIDS, BODIES, weightInAir, weightInLiquid, displacedWeight } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Сұйыққа батырылған денеге әсер ететін ығыстырушы күшті өлшеу және оның ығыстырылған сұйықтың салмағына тең екенін тексеру.',
    equipment: ['Динамометрлер ($4$ Н және $10$ Н)', 'Алюминий және болат цилиндрлер', 'Құйғыш ыдыс және өлшеуіш стақан', 'Су, тұзды су, май, спирт'],
    theory: [
      'Сұйыққа батырылған денеге жоғары бағытталған ығыстырушы (Архимед) күші әсер етеді. Оны динамометр көрсетулерінің айырмасымен табады: $$F_А = P_"ауа" - P_"сұйық"$$',
      'Архимед заңы: ығыстырушы күш дене ығыстырған сұйықтың салмағына тең: $$F_А = ρ_"с" g V_"б"$$ мұндағы $V_"б"$ — дененің сұйыққа батқан бөлігінің көлемі.',
    ],
    steps: [
      'Денені таңдап, оның ауадағы салмағын $P_"ауа"$ динамометрден оқыңыз.',
      'Батыру тереңдігін өзгертіп, денені сұйыққа біртіндеп батырыңыз. Әр жолы динамометр көрсетуін $P_"сұйық"$ жазыңыз.',
      'Өлшеуіш стақанға аққан сұйықтың көлемін оқып, оның салмағын кестеден $F_А$-мен салыстырыңыз.',
      'Сұйықты ауыстырып, тәжірибені қайталаңыз. График $F_А(V_"б")$ сызылады.',
    ],
    questions: [
      'Ығыстырушы күш батқан бөліктің көлеміне қалай тәуелді?',
      'Көлемдері бірдей алюминий мен болат цилиндрлерге әсер ететін ығыстырушы күштер бірдей ме?',
      'Қай сұйықта ығыстырушы күш ең үлкен? Неге?',
    ],
  },
  en: {
    aim: 'To measure the buoyant force on a body in a liquid and to check that it equals the weight of the liquid the body pushes aside.',
    equipment: ['Spring balances ($4$ N and $10$ N)', 'Aluminium and steel cylinders', 'An overflow can and a measuring beaker', 'Water, salt water, oil, alcohol'],
    theory: [
      'A body in a liquid is pushed up by the buoyant (Archimedes) force. It is the difference between the spring balance readings: $$F_A = P_"air" - P_"liquid"$$',
      'Archimedes’ law: the buoyant force equals the weight of the liquid the body pushes aside: $$F_A = ρ_"l" g V_"sub"$$ where $V_"sub"$ is the volume of the part of the body under the liquid.',
    ],
    steps: [
      'Choose a body and read its weight in air $P_"air"$ on the spring balance.',
      'Change the depth and lower the body into the liquid step by step. Each time enter the reading $P_"liquid"$.',
      'Read the volume of liquid that ran into the beaker and compare its weight with $F_A$ in the table.',
      'Change the liquid and repeat. The $F_A(V_"sub")$ graph is drawn.',
    ],
    questions: [
      'How does the buoyant force depend on the volume of the part under the liquid?',
      'Is the buoyant force the same on aluminium and steel cylinders of the same volume?',
      'In which liquid is the buoyant force largest? Why?',
    ],
  },
};

const W = 900, H = 520, LEN = 160;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Динамометрге ілінген цилиндр, құйғыш ыдыс және өлшеуіш стақан', body: 'Дене', liq: 'Сұйық', depth: 'Батыру', P: 'Динамометр көрсетуі P', need: 'Көрсетуді жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. P = ${v} Н.`, col: { n: '№', l: 'Сұйық', V: 'Vб, см³', P: 'P, Н', F: 'FА = Pауа − P, Н', W: 'Ығыст. сұйық салмағы, Н', ch: 'Тексеру' }, chart: 'Ығыстырушы күштің батқан бөлік көлеміне тәуелділігі', zoom: 'Ұлғайтқыш', air: 'Ауада' },
      { scene: 'A cylinder on a spring balance, an overflow can and a measuring beaker', body: 'Body', liq: 'Liquid', depth: 'Depth', P: 'Balance reading P', need: 'Enter the reading.', ok: 'Correct!', bad: (v: string) => `Wrong. P = ${v} N.`, col: { n: 'No.', l: 'Liquid', V: 'Vsub, cm³', P: 'P, N', F: 'FA = Pair − P, N', W: 'Weight of liquid pushed aside, N', ch: 'Check' }, chart: 'Buoyant force against volume under the liquid', zoom: 'Magnifier', air: 'In air' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let bi = 0, li = 0, frac = 0, shown = 0, out = 0;
    const b = () => BODIES[bi], l = () => LIQUIDS[li];
    const Vsub = () => Math.round(b().V * frac);
    const reading = () => weightInLiquid(b().V, b().rho, l().rho, Vsub());
    const reset = () => { frac = 0; dS.set(0, true); out = 0; pE.clear(); };
    const bS = c.select<string>({ label: S.body, options: BODIES.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { bi = Number(v); reset(); } });
    const lS = c.select<string>({ label: S.liq, options: LIQUIDS.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { li = Number(v); reset(); } });
    const dS = c.slider({ label: S.depth, unit: '%', min: 0, max: 100, step: 25, value: 0, onInput: (v) => { frac = v / 100; pE.clear(); } });
    const pE = c.entry({ label: S.P, unit: c.t('Н', 'N') });
    type Row = { l: number; Vs: number; P: number; Pa: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = pE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - reading()) <= range().minor / 2 + 0.005 + kit.slack(reading());
      table.add({ l: li, Vs: Vsub(), P: a, Pa: weightInAir(b().V, b().rho), ok });
      const s = series[li]; s.points.push([Vsub(), weightInAir(b().V, b().rho) - a]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(reading(), 2)));
      c.result({ body: b().id, liquid: l().id, Vsub: Vsub(), P: a });
    }, 'pri');
    c.panel(c.group('', bS.el, lS.el, dS.el), c.group('', pE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => LIQUIDS[r.l][c.lang] },
      { head: S.col.V, cell: (r) => c.n(r.Vs, 0) },
      { head: S.col.P, cell: (r) => c.n(r.P, 2) },
      { head: S.col.F, cell: (r) => c.n(r.Pa - r.P, 2) },
      { head: S.col.W, cell: (r) => c.n(displacedWeight(LIQUIDS[r.l].rho, r.Vs), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('Vб, см³', 'Vsub, cm³'), yLabel: c.t('FА, Н', 'FA, N'), x: [0, 100], y: [0, 1.4], legend: true });
    const series = LIQUIDS.map((x) => chart.add({ name: x[c.lang], color: ['#2f6fdf', '#0b7285', '#d9a400', '#868e96'][LIQUIDS.indexOf(x)], points: [], dots: true }));

    const range = () => (b().rho > 5000 ? { max: 10, minor: 0.1, major: 1 } : { max: 4, minor: 0.05, major: 0.5 });
    c.view3d(() => ({ frac, V: b().V, id: b().id, liq: l().id, rho: l().rho, max: range().max, Pa: weightInAir(b().V, b().rho), Pl: (q: number) => weightInLiquid(b().V, b().rho, l().rho, b().V * q) }));
    c.loop((dt) => {
      shown += (reading() - shown) * Math.min(1, dt * 5);
      out += (Vsub() - out) * Math.min(1, dt * 2);
      st.begin();
      kit.box(ctx, 90, 8, 10, H - 24, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 90, 8, 230, 10, '#c3c7cf', D.metalDark, 2);
      const X = 280, r = range();
      const bh = b().V * 1.1, bw = 56;
      const CANB = H - 30, CANH = 140, lip = CANB - CANH + 20;
      const bodyTop = lip - bh + frac * bh;
      const dynTop = bodyTop - 20 - (LEN + 44);
      kit.line(ctx, X, 18, X, dynTop - 23, '#555', 1.2);
      const hook = kit.dynamometer(ctx, X, dynTop, shown, r.max, { minor: r.minor, major: r.major, len: LEN, unit: c.t('Н', 'N') });
      kit.line(ctx, X, hook, X, bodyTop, '#555', 1.2);
      ctx.fillStyle = l().color; ctx.fillRect(X - 80, lip, 160, CANB - lip);
      kit.box(ctx, X - bw / 2, bodyTop, bw, bh, b().color, D.metalDark, 3);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(X - 80, CANB - CANH); ctx.lineTo(X - 80, CANB); ctx.lineTo(X + 80, CANB); ctx.lineTo(X + 80, CANB - CANH); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(X + 80, lip - 3); ctx.lineTo(X + 122, lip + 8); ctx.moveTo(X + 80, lip + 6); ctx.lineTo(X + 118, lip + 16); ctx.stroke();
      const BX = X + 176, BH = 100, bottom = CANB;
      const beaker = () => kit.cylinder(ctx, { x: BX, bottom, w: 56, h: BH, max: 100, volume: out, minor: 2, major: 20, unit: c.t('мл', 'mL'), liquid: l().color });
      const g = beaker();
      if (Math.abs(out - Vsub()) > 0.5) { ctx.strokeStyle = l().color; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X + 120, lip + 12); ctx.quadraticCurveTo(BX, lip + 10, BX, g.level); ctx.stroke(); }
      const yp = dynTop + 16 + Math.min(shown, r.max) * (LEN / r.max);
      kit.inset(ctx, [X - 24, yp - 16, 70, 32], [560, 24, 300, 140], () => { kit.dynamometer(ctx, X, dynTop, shown, r.max, { minor: r.minor, major: r.major, len: LEN }); }, S.zoom);
      kit.inset(ctx, [BX - 34, g.level - 12, 72, 24], [600, 190, 240, 80], beaker, S.zoom);
      kit.txt(ctx, `${S.air}: P = ${c.n(weightInAir(b().V, b().rho), 2)} ${c.t('Н', 'N')}`, 600, 310, { size: 13, align: 'left' });
      kit.txt(ctx, `ρ = ${c.n(l().rho, 0)} ${c.t('кг/м³', 'kg/m³')}`, 600, 332, { size: 13, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Денені таңдап, оның ауадағы салмағын оқыңыз, сосын батырыңыз.', 'Choose a body, read its weight in air, then lower it.'));
  },
});
