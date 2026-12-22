/** 7.4-5 Density of alloys; the crown problem. */
import * as kit from '../../kit';
import { PAIRS, alloyVolume, alloyDensity, fractionFromDensity } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Екі металдан тұратын қорытпаның тығыздығы құрамына қалай тәуелді екенін зерттеу және тығыздық бойынша қорытпаның құрамын анықтау.',
    equipment: ['Екі металдың кесектері', 'Балқыту пеші (экранда)', 'Таразы', 'Өлшеуіш цилиндр'],
    theory: [
      'Қорытпаның массасы мен көлемі құраушылардың массалары мен көлемдерінің қосындысына тең: $$ρ = {m_1 + m_2}/{V_1 + V_2}$$',
      'Әр металдың көлемі $V = m/ρ$. Сондықтан қорытпаның тығыздығы екі металдың тығыздықтарының арасында болады.',
      'Архимед патшаның тәжін осылай тексерген: тәждің тығыздығы таза алтынның тығыздығынан ($19,3$ г/см³) кіші болса, оған күміс қосылған.',
    ],
    steps: [
      'Металдар жұбын таңдаңыз. Бірінші металдың массалық үлесін $w$ белгілеңіз (қорытпа массасы $500$ г).',
      '«Балқыту» батырмасын басыңыз. Таразы мен цилиндрден $m$ мен $V$-ны оқып, тығыздықты есептеп жазыңыз.',
      'Үлесті өзгертіп, кемінде 4 қорытпа жасаңыз. График $ρ(w)$ сызылады.',
      '«Тәж» тапсырмасын орындаңыз: тәждің тығыздығы бойынша ондағы алтынның үлесін графиктен табыңыз.',
    ],
    questions: [
      'Үлес $w$ өскенде тығыздық қалай өзгерді? График түзу ме?',
      'Неге қорытпаның тығыздығы металдардың тығыздықтарының арифметикалық ортасына тең емес?',
      'Тәжде алтын қанша болды? Шебер патшаны алдады ма?',
    ],
  },
  en: {
    aim: 'To study how the density of an alloy of two metals depends on its make-up, and to find the make-up of an alloy from its density.',
    equipment: ['Pieces of two metals', 'A furnace (on screen)', 'A balance', 'A measuring cylinder'],
    theory: [
      'The mass and the volume of an alloy are the sums of the masses and volumes of its parts: $$ρ = {m_1 + m_2}/{V_1 + V_2}$$',
      'The volume of each metal is $V = m/ρ$, so the density of the alloy lies between the densities of the two metals.',
      'This is how Archimedes tested the king’s crown: if the crown is less dense than pure gold ($19.3$ g/cm³), silver was added.',
    ],
    steps: [
      'Choose a pair of metals. Set the mass fraction $w$ of the first metal (the alloy has a mass of $500$ g).',
      'Press "Melt". Read $m$ and $V$ from the balance and the cylinder, work out the density and enter it.',
      'Change the fraction and make at least 4 alloys. The $ρ(w)$ graph is drawn.',
      'Do the "Crown" task: use the crown’s density and the graph to find how much gold it contains.',
    ],
    questions: [
      'How did the density change as $w$ grew? Is the graph a straight line?',
      'Why is the density of an alloy not the plain mean of the two densities?',
      'How much gold was in the crown? Did the goldsmith cheat the king?',
    ],
  },
};

const W = 900, H = 330, M = 500;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Екі металдың кесектері, балқыған қорытпа, таразы және өлшеуіш цилиндр', pair: 'Металдар', w: 'Бірінші металдың үлесі w', melt: 'Балқыту', rho: 'Қорытпаның тығыздығы ρ', crown: 'Тәж тапсырмасы', wE: 'Тәждегі алтын үлесі', need: 'Алдымен балқытып, ρ мәнін жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. ρ = ${v} г/см³.`, cOk: (v: string) => `Дұрыс! Тәжде ${v}% алтын бар.`, cBad: (v: string) => `Қате. Тәждегі алтын үлесі шамамен ${v}%.`, cNeed: 'Алдымен «Тәж тапсырмасы» батырмасын басыңыз.', col: { n: '№', w: 'w, %', m: 'm, г', V: 'V, см³', r: 'ρ, г/см³', ch: 'Тексеру' }, chart: 'Қорытпа тығыздығының құрамға тәуелділігі', cx: 'w, %', cy: 'ρ, г/см³', meas: 'өлшеу', crownT: 'Тәж' },
      { scene: 'Pieces of two metals, the melted alloy, a balance and a measuring cylinder', pair: 'Metals', w: 'Fraction of the first metal w', melt: 'Melt', rho: 'Density of the alloy ρ', crown: 'Crown task', wE: 'Fraction of gold in the crown', need: 'Melt an alloy first, then enter ρ.', ok: 'Correct!', bad: (v: string) => `Wrong. ρ = ${v} g/cm³.`, cOk: (v: string) => `Correct! The crown is ${v}% gold.`, cBad: (v: string) => `Wrong. The crown is about ${v}% gold.`, cNeed: 'Press "Crown task" first.', col: { n: 'No.', w: 'w, %', m: 'm, g', V: 'V, cm³', r: 'ρ, g/cm³', ch: 'Check' }, chart: 'Density of the alloy against its make-up', cx: 'w, %', cy: 'ρ, g/cm³', meas: 'measured', crownT: 'Crown' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 0, w = 0.5, melted = false, anim = 0, crown: { m: number; V: number; w: number } | null = null;
    const pair = () => PAIRS[pi];
    const pS = c.select<string>({ label: S.pair, options: PAIRS.map((p, i) => ({ value: String(i), text: `${p.a[c.lang]} + ${p.b[c.lang]}` })), value: '0', onChange: (v) => { pi = Number(v); melted = false; crown = null; pts.points.length = 0; drawTheory(); } });
    const wS = c.slider({ label: S.w, unit: '%', min: 0, max: 100, step: 5, value: 50, onInput: (v) => { w = v / 100; melted = false; } });
    const mB = c.button(S.melt, () => { melted = true; anim = 0; crown = null; rE.clear(); });
    const rE = c.entry({ label: S.rho, unit: c.t('г/см³', 'g/cm³') });
    type Row = { w: number; V: number; r: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = rE.read();
      if (a === null || !melted) { c.msg.say(S.need); return; }
      const V = Math.round(alloyVolume(M, w, pair().a.rho, pair().b.rho)), r = M / V, ok = Math.abs(a - r) <= 0.03 * r + kit.slack(r);
      table.add({ w, V, r: a, ok });
      pts.points.push([w * 100, a]); pts.points.sort((x, y) => x[0] - y[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(r, 2)));
      c.result({ w, rho: a });
    }, 'pri');
    const cB = c.button(S.crown, () => {
      pi = 0; (pS.el.querySelector('select') as HTMLSelectElement).value = '0';
      const cw = kit.rand(0.55, 0.9, 0.01), m = kit.rand(900, 1100, 1);
      crown = { m, V: Math.round(alloyVolume(m, cw, PAIRS[0].a.rho, PAIRS[0].b.rho) * 10) / 10, w: cw };
      melted = false; cE.clear(); drawTheory();
    });
    const cE = c.entry({ label: S.wE, unit: '%' });
    const ccB = c.button(c.t('Тексеру', 'Check'), () => {
      const a = cE.read();
      if (a === null || !crown) { c.msg.say(S.cNeed); return; }
      const f = fractionFromDensity(crown.m / crown.V, PAIRS[0].a.rho, PAIRS[0].b.rho) * 100;
      c.msg.say(Math.abs(a - f) <= 5 + kit.slack(f) ? S.cOk(c.n(f, 0)) : S.cBad(c.n(f, 0)));
      c.result({ crown_gold_percent: a });
    });
    c.panel(c.group('', pS.el, wS.el, c.acts(mB)), c.group('', rE.el, c.acts(recB)), c.group('', c.acts(cB), cE.el, c.acts(ccB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.w, cell: (r) => c.n(r.w * 100, 0) },
      { head: S.col.m, cell: () => c.n(M, 0) },
      { head: S.col.V, cell: (r) => c.n(r.V, 0) },
      { head: S.col.r, cell: (r) => c.n(r.r, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.cx, yLabel: S.cy, x: [0, 100], y: [6, 20], legend: true });
    const theo = chart.add({ name: c.t('теория', 'theory'), color: '#9aa0aa', points: [], dash: [5, 4] });
    const pts = chart.add({ name: S.meas, color: D.ac, points: [], dots: true });
    function drawTheory() {
      const p = pair();
      theo.points = Array.from({ length: 21 }, (_, i) => [i * 5, alloyDensity(i / 20, p.a.rho, p.b.rho)] as [number, number]);
      chart.setY(Math.floor(Math.min(p.a.rho, p.b.rho)) - 1, Math.ceil(Math.max(p.a.rho, p.b.rho)) + 1);
    }
    drawTheory();

    c.view3d(() => ({ p: pair(), w, melted, anim, crown, M }));
    c.loop((dt) => {
      anim = Math.min(1, anim + dt * 0.8);
      st.begin();
      const p = pair();
      if (crown) {
        // the crown on the balance, and its volume in the cylinder
        const x = 220, y = 200;
        ctx.fillStyle = '#f2c94c'; ctx.strokeStyle = '#a87f00'; ctx.lineWidth = 2; ctx.beginPath();
        ctx.moveTo(x - 70, y + 40); ctx.lineTo(x - 70, y - 20); ctx.lineTo(x - 40, y + 10); ctx.lineTo(x, y - 40); ctx.lineTo(x + 40, y + 10); ctx.lineTo(x + 70, y - 20); ctx.lineTo(x + 70, y + 40); ctx.closePath(); ctx.fill(); ctx.stroke();
        for (const dx of [-70, 0, 70]) kit.circle(ctx, x + dx, y + (dx ? -24 : -44), 6, '#e03131', '#a61e1e', 1);
        kit.txt(ctx, `${S.crownT}: m = ${c.n(crown.m, 0)} ${c.t('г', 'g')}, V = ${c.n(crown.V, 1)} ${c.t('см³', 'cm³')}`, x, y + 80, { size: 15, weight: 600 });
        kit.txt(ctx, c.t('Таза алтын: 19,3 г/см³, таза күміс: 10,5 г/см³', 'Pure gold: 19.3 g/cm³, pure silver: 10.5 g/cm³'), x, y + 104, { size: 12, color: D.mute });
        return;
      }
      // two piles of metal
      const m1 = M * w, m2 = M - m1;
      const pile = (x: number, m: number, col: string, name: string, rho: number) => {
        const V = m / rho, s = 14 + Math.cbrt(V) * 9;
        if (m > 0) kit.box(ctx, x - s / 2, 150 - s, s, s, col, D.line, 3);
        kit.txt(ctx, `${name}: ${c.n(m, 0)} ${c.t('г', 'g')}`, x, 172, { size: 12 });
        kit.txt(ctx, `ρ = ${c.n(rho, 1)}`, x, 190, { size: 11, color: D.mute });
      };
      const k = melted ? Math.min(1, anim * 2) : 0;
      ctx.globalAlpha = 1 - k;
      pile(90, m1, p.a.color, p.a[c.lang], p.a.rho);
      pile(230, m2, p.b.color, p.b[c.lang], p.b.rho);
      ctx.globalAlpha = 1;
      // crucible
      kit.box(ctx, 330, 90, 120, 70, '#e9ecef', D.metalDark, 10);
      if (melted) {
        const glow = Math.sin(anim * Math.PI);
        ctx.fillStyle = `rgba(255,${Math.round(150 + 60 * (1 - glow))},60,${0.5 + 0.5 * glow})`; ctx.fillRect(338, 120, 104, 34);
      }
      kit.txt(ctx, c.t('Пеш', 'Furnace'), 390, 80, { size: 12, color: D.mute });
      if (melted && anim >= 1) {
        const V = Math.round(alloyVolume(M, w, p.a.rho, p.b.rho));
        // ingot on a balance
        kit.box(ctx, 500, 250, 150, 22, '#e9ecef', D.metalDark, 6);
        kit.box(ctx, 535, 230, 80, 20, p.a.color, D.line, 3);
        kit.box(ctx, 535, 278, 80, 24, '#1b1e23', '#1b1e23', 4);
        kit.txt(ctx, `${c.n(M, 1)} ${c.t('г', 'g')}`, 575, 290, { size: 14, weight: 600, color: '#69db7c' });
        // displaced water
        const g = kit.cylinder(ctx, { x: 780, bottom: 310, w: 60, h: 260, max: 100, volume: 20 + V, minor: 1, major: 10, unit: c.t('мл', 'mL') });
        kit.box(ctx, 765, 296, 30, 12, p.a.color, D.line, 2);
        kit.txt(ctx, `V₁ = 20 ${c.t('мл', 'mL')}`, 780, 24, { size: 12, color: D.mute });
        kit.inset(ctx, [750, g.level - 14, 50, 28], [640, 40, 110, 70], () => kit.cylinder(ctx, { x: 780, bottom: 310, w: 60, h: 260, max: 100, volume: 20 + V, minor: 1, major: 10 }), c.t('Ұлғайтқыш', 'Magnifier'));
      }
    });
    c.msg.say(c.t('Үлесті таңдап, «Балқыту» батырмасын басыңыз.', 'Choose the fraction and press "Melt".'));
  },
});
