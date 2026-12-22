/** 7.4-4 Density of an irregularly shaped body using an overflow can. */
import * as kit from '../../kit';
import { ROCKS, overflow, density, toKgM3 } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Пішіні дұрыс емес дененің тығыздығын құйғыш ыдыс (төгу ыдысы) арқылы анықтап, оның қандай заттан жасалғанын табу.',
    equipment: ['Электрондық таразы', 'Құйғыш (төгу) ыдыс', 'Өлшеуіш цилиндр ($100$ мл)', 'Жіпке байланған тастар', 'Су'],
    theory: [
      'Пішіні дұрыс емес дененің көлемін сызғышпен өлшеу мүмкін емес. Оны ыдыстан ығыстырылған су арқылы табады: төгілген судың көлемі дене көлеміне тең.',
      'Тығыздық: $$ρ = m/V$$ Бірліктерді ауыстыру: $1$ г/см³ $= 1000$ кг/м³.',
    ],
    steps: [
      'Тасты таңдап, таразыда массасын $m$ оқыңыз.',
      'Құйғыш ыдыс түтігінен су ағуы тоқтағанша толтырылған. Тасты ақырын батырыңыз: ығыстырылған су цилиндрге ағады.',
      'Цилиндрдегі судың көлемін $V$ оқыңыз.',
      'Тығыздықты есептеп жазыңыз да, кестеден тастың түрін анықтаңыз.',
    ],
    questions: [
      'Неге құйғыш ыдыс алдын ала түтікке дейін толтырылуы керек?',
      'Тасқа ауа көпіршіктері жабысып қалса, нәтиже қалай өзгереді?',
      'Тасыңыздың тығыздығын кг/м³-пен жазыңыз.',
    ],
  },
  en: {
    aim: 'To find the density of an irregularly shaped body with an overflow can and identify what it is made of.',
    equipment: ['Electronic balance', 'Overflow can', 'Measuring cylinder ($100$ mL)', 'Stones on threads', 'Water'],
    theory: [
      'The volume of an irregular body cannot be measured with a ruler. It is found from the water it pushes out: the water that overflows has the same volume as the body.',
      'Density: $$ρ = m/V$$ Converting units: $1$ g/cm³ $= 1000$ kg/m³.',
    ],
    steps: [
      'Choose a stone and read its mass $m$ on the balance.',
      'The overflow can is filled until water stops running out of the spout. Lower the stone gently: the water pushed out runs into the cylinder.',
      'Read the volume $V$ of water in the cylinder.',
      'Work out the density, enter it and identify the rock from the table.',
    ],
    questions: [
      'Why must the overflow can be filled up to the spout first?',
      'How would air bubbles stuck to the stone change the result?',
      'Write the density of your stone in kg/m³.',
    ],
  },
};

const W = 900, H = 400;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Таразы, суы бар құйғыш ыдыс, жіпке ілінген тас және өлшеуіш цилиндр', stone: 'Тас', lower: 'Тасты батыру', again: 'Қайта бастау', rho: 'Тығыздық ρ', need: 'Тығыздықты жазыңыз.', ok: (n: string, si: string) => `Дұрыс! ρ ≈ ${si} кг/м³ — бұл ${n}.`, bad: (v: string) => `Қате. ρ = ${v} г/см³ болуы керек.`, tab: 'Тығыздық кестесі, г/см³', col: { n: '№', s: 'Тас', m: 'm, г', V: 'V, см³', r: 'ρ, г/см³', z: 'Зат', ch: 'Тексеру' }, zoom: 'Ұлғайтқыш' },
      { scene: 'A balance, an overflow can of water, a stone on a thread and a measuring cylinder', stone: 'Stone', lower: 'Lower the stone', again: 'Start again', rho: 'Density ρ', need: 'Enter the density.', ok: (n: string, si: string) => `Correct! ρ ≈ ${si} kg/m³: it is ${n}.`, bad: (v: string) => `Wrong. It should be ρ = ${v} g/cm³.`, tab: 'Density table, g/cm³', col: { n: 'No.', s: 'Stone', m: 'm, g', V: 'V, cm³', r: 'ρ, g/cm³', z: 'Rock', ch: 'Check' }, zoom: 'Magnifier' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ri = 0, V = 0, m = 0, depth = 0, target = 0, out = 0;
    const fresh = () => {
      V = kit.rand(18, 60, 1); m = Math.round(ROCKS[ri].rho * V * 10) / 10;
      depth = 0; target = 0; out = 0; rE.clear(); lowB.disabled = false;
      shape = Array.from({ length: 9 }, (_, i) => 0.75 + 0.25 * Math.sin(i * 2.3 + V));
    };
    let shape: number[] = [];
    const sS = c.select<string>({ label: S.stone, options: ROCKS.map((r, i) => ({ value: String(i), text: `${S.stone} ${i + 1}` })), value: '0', onChange: (v) => { ri = Number(v); fresh(); } });
    const lowB = c.button(S.lower, () => { target = 1; lowB.disabled = true; });
    const agB = c.button(S.again, fresh);
    const rE = c.entry({ label: S.rho, unit: c.t('г/см³', 'g/cm³') });
    type Row = { i: number; m: number; V: number; r: number; z: string; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = rE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const r = density(m, V), ok = Math.abs(a - r) <= 0.04 * r + 0.02 + kit.slack(r);
      const best = ROCKS.reduce((b, x) => (Math.abs(x.rho - a) < Math.abs(b.rho - a) ? x : b));
      table.add({ i: ri + 1, m, V, r: a, z: best[c.lang], ok });
      c.msg.say(ok ? S.ok(best[c.lang], c.n(toKgM3(a), 0)) : S.bad(c.n(r, 2)));
      c.result({ stone: ri + 1, rho: a });
    }, 'pri');
    c.panel(c.group('', sS.el, c.acts(lowB, agB)), c.group('', rE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => `${S.stone} ${r.i}` },
      { head: S.col.m, cell: (r) => c.n(r.m, 1) },
      { head: S.col.V, cell: (r) => c.n(r.V, 0) },
      { head: S.col.r, cell: (r) => c.n(r.r, 2) },
      { head: S.col.z, cell: (r) => r.z },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    fresh();

    const stone = (x: number, y: number, k = 1) => {
      const R = 10 + Math.cbrt(V) * 4.2 * k;
      ctx.fillStyle = ROCKS[ri].color; ctx.strokeStyle = '#3d4048'; ctx.lineWidth = 1.2;
      ctx.beginPath();
      shape.forEach((f, i) => { const a = (i / shape.length) * Math.PI * 2; const px = x + Math.cos(a) * R * f * 1.15, py = y + Math.sin(a) * R * f * 0.85; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); });
      ctx.closePath(); ctx.fill(); ctx.stroke();
      return R;
    };
    c.view3d(() => ({ m, V, depth, out, color: ROCKS[ri].color, ri }));
    c.loop((dt) => {
      if (depth < target) depth = Math.min(1, depth + dt * 0.6);
      const sub = Math.max(0, Math.min(1, (depth - 0.45) / 0.45));
      out += (overflow(V) * sub - out) * Math.min(1, dt * 1.5);
      st.begin();
      // balance with the stone (mass shown while the stone is still on it)
      const onScale = depth === 0;
      kit.box(ctx, 80, 330, 160, 24, '#e9ecef', D.metalDark, 6);
      kit.box(ctx, 120, 358, 80, 26, '#1b1e23', '#1b1e23', 4);
      kit.txt(ctx, `${c.n(onScale ? m : 0, 1)} ${c.t('г', 'g')}`, 160, 371, { size: 14, weight: 600, color: '#69db7c' });
      if (onScale) stone(160, 310);
      // overflow can
      const CANX = 420, CANW = 140, CANB = 340, CANH = 180, lip = CANB - CANH + 30;
      ctx.fillStyle = 'rgba(126,186,236,0.5)'; ctx.fillRect(CANX - CANW / 2, lip, CANW, CANB - lip);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(CANX - CANW / 2, CANB - CANH); ctx.lineTo(CANX - CANW / 2, CANB); ctx.lineTo(CANX + CANW / 2, CANB); ctx.lineTo(CANX + CANW / 2, CANB - CANH); ctx.stroke();
      // spout
      ctx.beginPath(); ctx.moveTo(CANX + CANW / 2, lip - 4); ctx.lineTo(CANX + CANW / 2 + 70, lip + 26); ctx.moveTo(CANX + CANW / 2, lip + 8); ctx.lineTo(CANX + CANW / 2 + 66, lip + 36); ctx.stroke();
      // stone on a thread going into the can
      if (!onScale) {
        const ys = kit.lerp(60, CANB - 40, depth);
        kit.line(ctx, CANX, 10, CANX, ys - 20, '#555', 1);
        stone(CANX, ys);
      }
      // water running out
      const running = sub > 0 && Math.abs(out - overflow(V) * sub) > 0.3;
      const CYX = 700, CYB = 360, CYH = 260;
      if (running) { ctx.strokeStyle = 'rgba(92,149,200,0.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(CANX + CANW / 2 + 68, lip + 32); ctx.quadraticCurveTo(CYX, lip + 40, CYX, CYB - CYH); ctx.stroke(); }
      const g = kit.cylinder(ctx, { x: CYX, bottom: CYB, w: 56, h: CYH, max: 100, volume: out, minor: 1, major: 10, unit: c.t('мл', 'mL') });
      if (sub >= 1 && !running) kit.inset(ctx, [CYX - 34, g.level - 16, 56, 32], [760, 40, 130, 90], () => kit.cylinder(ctx, { x: CYX, bottom: CYB, w: 56, h: CYH, max: 100, volume: out, minor: 1, major: 10 }), S.zoom);
      // density table
      kit.txt(ctx, S.tab, 20, 22, { align: 'left', size: 13, weight: 600 });
      ROCKS.forEach((r, i) => kit.txt(ctx, `${r[c.lang]} — ${c.n(r.rho, 1)}`, 20, 44 + i * 19, { align: 'left', size: 12, color: D.mute }));
    });
    c.msg.say(c.t('Тастың массасын оқыңыз, сосын оны батырыңыз.', 'Read the mass of the stone, then lower it in.'));
  },
});
