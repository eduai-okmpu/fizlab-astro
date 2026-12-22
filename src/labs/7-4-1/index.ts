/** 7.4-1 Finding the density of solids and liquids with a balance and a measuring cylinder. */
import * as kit from '../../kit';
import { SOLIDS, LIQUIDS, density, mass, toSI, closest, type Material } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Қатты денелер мен сұйықтардың тығыздығын таразы және өлшеуіш цилиндр арқылы анықтау, затты тығыздық кестесінен табу.',
    equipment: ['Электрондық таразы (дәлдігі $0,1$ г)', 'Өлшеуіш цилиндр ($250$ мл)', 'Әр түрлі заттан жасалған цилиндрлер', 'Сұйықтар: су, май, тұзды су, спирт', 'Жіңішке ине (суда жүзетін денені толық батыру үшін)'],
    theory: [
      'Тығыздық — көлем бірлігіндегі масса: $$ρ = m/V$$',
      'Бірліктері: $1$ г/см³ $= 1000$ кг/м³. Мысалы, судың тығыздығы $1$ г/см³ $= 1000$ кг/м³.',
      'Қатты дененің көлемі: $V = V_2 - V_1$. Сұйықтың массасы: $m = m_2 - m_1$, мұндағы $m_1$ — бос цилиндрдің, $m_2$ — сұйығы бар цилиндрдің массасы.',
    ],
    steps: [
      'Зерттелетін денені немесе сұйықты таңдаңыз.',
      'Қатты дене: таразыға қойып массасын оқыңыз, сосын суы бар цилиндрге салып, $V_1$ мен $V_2$-ні оқыңыз.',
      'Сұйық: бос цилиндрдің массасын оқыңыз, сұйық құйып, көлемі мен жалпы массасын оқыңыз.',
      'Тығыздықты г/см³-пен есептеп жазыңыз да, «Кестеге жазу» батырмасын басыңыз. Кесте бойынша затты анықтаңыз.',
    ],
    questions: [
      'Қай зат ең тығыз болды? Қайсысы суда жүзеді деп ойлайсыз?',
      'Дененің өлшемі екі есе үлкен болса, тығыздығы өзгере ме?',
      'Нәтижеңізді кг/м³-ге айналдырыңыз.',
    ],
  },
  en: {
    aim: 'To find the density of solids and liquids with a balance and a measuring cylinder, and to identify the substance from a density table.',
    equipment: ['Electronic balance (reads to $0.1$ g)', 'Measuring cylinder ($250$ mL)', 'Cylinders made of different materials', 'Liquids: water, oil, salt water, alcohol', 'A thin needle (to push a floating body fully under water)'],
    theory: [
      'Density is the mass of a unit volume: $$ρ = m/V$$',
      'Units: $1$ g/cm³ $= 1000$ kg/m³. For example, water has a density of $1$ g/cm³ $= 1000$ kg/m³.',
      'Volume of a solid: $V = V_2 - V_1$. Mass of a liquid: $m = m_2 - m_1$, where $m_1$ is the empty cylinder and $m_2$ the cylinder with the liquid.',
    ],
    steps: [
      'Choose the solid or the liquid to study.',
      'Solid: put it on the balance and read its mass, then lower it into the cylinder of water and read $V_1$ and $V_2$.',
      'Liquid: read the mass of the empty cylinder, pour in the liquid and read its volume and the total mass.',
      'Work out the density in g/cm³, enter it and press "Record in the table". Identify the substance from the table.',
    ],
    questions: [
      'Which substance was the densest? Which one do you think will float in water?',
      'If the body were twice as big, would its density change?',
      'Convert your result to kg/m³.',
    ],
  },
};

const W = 900, H = 400, CYL_EMPTY = 142.6;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Электрондық таразы, өлшеуіш цилиндр және зерттелетін дене', what: 'Зерттелетін зат', solids: 'Қатты денелер', liquids: 'Сұйықтар', body: 'дене', step: 'Келесі қадам', back: 'Басына', rho: 'Тығыздық ρ', need: 'Тығыздықты жазыңыз.', ok: (n: string, si: string) => `Дұрыс! ρ ≈ ${si} кг/м³. Бұл — ${n}.`, bad: (v: string) => `Қате. Есептеуді тексеріңіз: ρ = ${v} г/см³.`, col: { n: '№', z: 'Зат', m: 'm, г', V: 'V, см³', r: 'ρ, г/см³', ch: 'Тексеру' }, tab: 'Тығыздық кестесі, г/см³', st: ['Денені таразыға қойыңыз', 'Массасын оқыңыз', 'Цилиндрге су құйылды: V₁', 'Денені суға батырыңыз: V₂'], sl: ['Бос цилиндр таразыда: m₁', 'Сұйық құйылды: V және m₂'] },
      { scene: 'An electronic balance, a measuring cylinder and the body under study', what: 'Substance', solids: 'Solids', liquids: 'Liquids', body: 'body', step: 'Next step', back: 'Start again', rho: 'Density ρ', need: 'Enter the density.', ok: (n: string, si: string) => `Correct! ρ ≈ ${si} kg/m³. It is ${n}.`, bad: (v: string) => `Wrong. Check your working: ρ = ${v} g/cm³.`, col: { n: 'No.', z: 'Substance', m: 'm, g', V: 'V, cm³', r: 'ρ, g/cm³', ch: 'Check' }, tab: 'Density table, g/cm³', st: ['Put the body on the balance', 'Read its mass', 'Water poured in: V₁', 'Lower the body: V₂'], sl: ['Empty cylinder on the balance: m₁', 'Liquid poured in: V and m₂'] },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const ALL = [...SOLIDS, ...LIQUIDS];
    let mat: Material = SOLIDS[0], V = 0, V1 = 0, Vliq = 0, step = 0, anim = 0;
    const fresh = () => {
      step = 0; anim = 0;
      V = kit.rand(mat.rho > 8 ? 8 : 14, mat.rho > 8 ? 18 : 40, 1);   // cm³ of the solid
      V1 = kit.rand(90, 120, 1);                                          // water in the cylinder
      Vliq = kit.rand(120, 200, 2);                                       // liquid poured in
      rE.clear();
    };
    // Samples are numbered so the student has to identify them from the density table.
    const label = (m: Material) => { const i = ALL.indexOf(m); return i < SOLIDS.length ? `${c.t('Дене', 'Body')} ${i + 1}` : `${c.t('Сұйық', 'Liquid')} ${i - SOLIDS.length + 1}`; };
    const mS = c.select<string>({ label: S.what, options: ALL.map((m) => ({ value: m.id, text: label(m) })), value: mat.id, onChange: (id) => { mat = ALL.find((m) => m.id === id)!; fresh(); } });
    const stepB = c.button(S.step, () => { const max = mat.liquid ? 1 : 3; if (step < max) { step++; anim = 0; } });
    const backB = c.button(S.back, fresh);
    const rE = c.entry({ label: S.rho, unit: c.t('г/см³', 'g/cm³') });
    type Row = { label: string; m: number; V: number; r: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = rE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const m = mass(mat.rho, mat.liquid ? Vliq : V), vol = mat.liquid ? Vliq : V;
      const r = density(Math.round(m * 10) / 10, vol), ok = Math.abs(a - r) <= 0.05 * r + 0.02 + kit.slack(r);
      const found = closest(mat.liquid ? LIQUIDS : SOLIDS, a);
      table.add({ label: label(mat), m: Math.round(m * 10) / 10, V: vol, r: a, ok });
      c.msg.say(ok ? S.ok(found[c.lang], c.n(toSI(a), 0)) : S.bad(c.n(r, 2)));
      c.result({ sample: mat.id, rho: a });
    }, 'pri');
    c.panel(c.group('', mS.el, c.acts(stepB, backB)), c.group('', rE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.z, cell: (r) => r.label },
      { head: S.col.m, cell: (r) => c.n(r.m, 1) },
      { head: S.col.V, cell: (r) => c.n(r.V, 0) },
      { head: S.col.r, cell: (r) => c.n(r.r, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    fresh();

    const scaleAt = (x: number, y: number, reading: number) => {
      kit.box(ctx, x - 90, y, 180, 26, '#e9ecef', D.metalDark, 6);
      kit.box(ctx, x - 70, y - 6, 140, 8, '#ced4da', D.metalDark, 3);
      kit.box(ctx, x - 42, y + 30, 84, 24, '#1b1e23', '#1b1e23', 4);
      kit.txt(ctx, `${c.n(reading, 1)} ${c.t('г', 'g')}`, x, y + 42, { size: 15, weight: 600, color: '#69db7c' });
    };
    const block = (x: number, bottom: number, vol: number) => {
      const w = 34, h = Math.max(14, (vol / 40) * 70);
      kit.box(ctx, x - w / 2, bottom - h, w, h, mat.color, D.line, 3);
      return bottom - h;
    };
    c.view3d(() => ({ mat, V, V1, Vliq, step, anim, label: label(mat), m: mass(mat.rho, mat.liquid ? Vliq : V), dry: CYL_EMPTY }));
    c.loop((dt) => {
      anim = Math.min(1, anim + dt * 1.2);
      st.begin();
      const CX = 560, BOT = 340, CW = 80, CH = 280, MAX = 250;
      if (!mat.liquid) {
        // left: balance with the body (steps 0–1)
        const onPan = step === 1;
        scaleAt(200, 300, onPan ? Math.round(mass(mat.rho, V) * 10 * Math.min(1, anim * 3)) / 10 : 0);
        if (step <= 1) block(200, onPan ? 294 : 200, V);
        // right: cylinder (steps 2–3)
        const level = step >= 3 ? V1 + V * Math.min(1, anim * 1.5) : step >= 2 ? V1 * Math.min(1, anim * 1.5) : 0;
        const g = kit.cylinder(ctx, { x: CX, bottom: BOT, w: CW, h: CH, max: MAX, volume: level, minor: 2, major: 50, unit: c.t('мл', 'mL') });
        if (step >= 2) {
          const yb = step >= 3 ? kit.lerp(40, BOT - 4, Math.min(1, anim * 1.5)) : 40;
          kit.line(ctx, CX, 10, CX, yb - 40, '#555', 1);
          const top = block(CX, yb, V);
          if (yb > g.level) { ctx.fillStyle = 'rgba(126,186,236,0.35)'; ctx.fillRect(CX - 17, Math.max(g.level, top), 34, yb - Math.max(g.level, top)); }
          kit.inset(ctx, [CX - CW / 2 - 6, g.level - 18, 60, 36], [680, 60, 200, 120], () => {
            kit.cylinder(ctx, { x: CX, bottom: BOT, w: CW, h: CH, max: MAX, volume: level, minor: 2, major: 50 });
          }, c.t('Ұлғайтқыш', 'Magnifier'));
        }
      } else {
        // liquid: cylinder on the balance
        const poured = step >= 1 ? Vliq * Math.min(1, anim * 1.5) : 0;
        scaleAt(CX, BOT + 6, CYL_EMPTY + Math.round(mass(mat.rho, poured) * 10) / 10);
        const g = kit.cylinder(ctx, { x: CX, bottom: BOT, w: CW, h: CH, max: MAX, volume: poured, minor: 2, major: 50, unit: c.t('мл', 'mL'), liquid: mat.color });
        if (step >= 1) kit.inset(ctx, [CX - CW / 2 - 6, g.level - 18, 60, 36], [680, 60, 200, 120], () => {
          kit.cylinder(ctx, { x: CX, bottom: BOT, w: CW, h: CH, max: MAX, volume: poured, minor: 2, major: 50, liquid: mat.color });
        }, c.t('Ұлғайтқыш', 'Magnifier'));
      }
      // density table on the left
      const list = mat.liquid ? LIQUIDS : SOLIDS;
      kit.txt(ctx, S.tab, 20, 24, { align: 'left', size: 13, weight: 600 });
      list.forEach((m, i) => kit.txt(ctx, `${m[c.lang]} — ${c.n(m.rho, m.rho < 1 ? 2 : 1)}`, 20, 48 + i * 20, { align: 'left', size: 12, color: D.mute }));
      const steps = mat.liquid ? S.sl : S.st;
      const k = mat.liquid ? Math.min(step, 1) : step;
      kit.txt(ctx, `${k + 1}. ${steps[k]}`, 20, H - 16, { align: 'left', size: 13, color: D.ac });
    });
    c.msg.say(c.t('Үлгіні таңдап, «Келесі қадам» батырмасын басыңыз.', 'Choose a sample and press "Next step".'));
  },
});
