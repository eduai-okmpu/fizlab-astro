/** 9.3A-3 Conservation of momentum: measure the speeds of two gliders before and after they interact. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { after, total, MASSES, SPRING_E, type Kind } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Екі дененің өзара әрекеттесуіне дейінгі және одан кейінгі толық импульсін өлшеп, импульстің сақталу заңын тексеру.',
    equipment: ['Ауа жастықты жол', 'Екі арба және қосымша жүктер', 'Серпімді буферлер, пластилин, сығылған серіппе', 'Жылдамдықтың екі датчигі'],
    theory: [
      'Дененің импульсі — массасы мен жылдамдығының көбейтіндісі: $p = mv$. Импульс — векторлық шама, оның бағыты жылдамдықтың бағытымен бірдей.',
      'Сыртқы күштер әсер етпейтін (тұйық) жүйеде денелердің толық импульсі өзгермейді: $$m_1 v_1 + m_2 v_2 = m_1 v_1^′ + m_2 v_2^′$$',
      'Серіппе тыныштықтағы екі арбаны итергенде $p = 0$ болады, сондықтан кейін де $m_1 v_1^′ = -m_2 v_2^′$: арбалар қарама-қарсы жаққа қозғалады.',
    ],
    steps: [
      'Өзара әрекеттесу түрін, арбалардың массаларын және бастапқы жылдамдықтарын таңдаңыз.',
      '«Іске қосу» батырмасын басыңыз. Датчиктер арбалардың жылдамдықтарын әрекеттесуге дейін және кейін көрсетеді.',
      'Толық импульсті әрекеттесуге дейін $p$ және кейін $p^′$ есептеп, жазыңыз.',
      'Тәжірибені әр түрлі массалармен және әрекеттесу түрлерімен қайталаңыз. Графикте $p^′$ пен $p$ салыстырыңыз.',
    ],
    questions: [
      'Өлшеу нәтижелері бойынша импульс сақталды ма? Айырмашылықтың себебі неде?',
      'Серпімсіз соқтығысуда кинетикалық энергия сақтала ма?',
      'Серіппе итерген арбалардың қайсысы жылдамырақ қозғалды? Неге?',
    ],
  },
  en: {
    aim: 'To measure the total momentum of two bodies before and after they interact and to check the law of conservation of momentum.',
    equipment: ['An air track', 'Two gliders and extra masses', 'Elastic bumpers, modelling clay, a compressed spring', 'Two speed sensors'],
    theory: [
      'The momentum of a body is its mass times its velocity: $p = mv$. Momentum is a vector; it points the same way as the velocity.',
      'In a closed system (no outside forces) the total momentum does not change: $$m_1 v_1 + m_2 v_2 = m_1 v_1^′ + m_2 v_2^′$$',
      'When a spring pushes two gliders apart from rest, $p = 0$, so afterwards $m_1 v_1^′ = -m_2 v_2^′$: the gliders move in opposite directions.',
    ],
    steps: [
      'Choose the kind of interaction, the masses of the gliders and their starting speeds.',
      'Press "Run". The sensors show the speeds of the gliders before and after the interaction.',
      'Work out the total momentum before, $p$, and after, $p^′$, and enter both.',
      'Repeat with different masses and kinds of interaction. Compare $p^′$ with $p$ on the graph.',
    ],
    questions: [
      'Was momentum kept, judging by your measurements? Why do the values differ slightly?',
      'Is kinetic energy kept in an inelastic collision?',
      'Which glider moved faster after the spring pushed them apart? Why?',
    ],
  },
};

const W = 900, H = 380, X0 = 80, PX = 470, TY = 250, CW = 0.16, LEN = 1.56;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ауа жастықты жолдағы екі арба және жылдамдық датчиктері', kind: 'Әрекеттесу', kinds: { elastic: 'серпімді соқтығысу', inelastic: 'серпімсіз соқтығысу', explosion: 'серіппе итереді' }, m1: 'Масса m₁', m2: 'Масса m₂', v1: 'Жылдамдық v₁', v2: 'Жылдамдық v₂', run: 'Іске қосу', back: 'Қайта қою', p: 'Импульс дейін p', pa: 'Импульс кейін p′', need: 'Алдымен тәжірибе жасап, екі импульсті де жазыңыз.', ok: 'Дұрыс!', bad: (a: string, b: string) => `Қате. Датчиктер бойынша p = ${a}, p′ = ${b} кг·м/с.`, never: 'Арбалар соқтығыспайды: v₁ > v₂ болуы керек.', sensor: 'Датчик', col: { n: '№', k: 'Түрі', m: 'm₁; m₂, кг', v: 'v₁; v₂, м/с', u: 'v₁′; v₂′, м/с', p: 'p, кг·м/с', pa: 'p′, кг·м/с', ch: 'Тексеру' }, chart: 'Әрекеттесуден кейінгі және дейінгі толық импульс', vec: 'Импульс векторлары', bef: 'Дейін', aft: 'Кейін' },
      { scene: 'Two gliders on an air track with speed sensors', kind: 'Interaction', kinds: { elastic: 'elastic collision', inelastic: 'inelastic collision', explosion: 'spring pushes apart' }, m1: 'Mass m₁', m2: 'Mass m₂', v1: 'Speed v₁', v2: 'Speed v₂', run: 'Run', back: 'Put back', p: 'Momentum before p', pa: 'Momentum after p′', need: 'Run the experiment first, then enter both momenta.', ok: 'Correct!', bad: (a: string, b: string) => `Wrong. From the sensors p = ${a}, p′ = ${b} kg·m/s.`, never: 'The gliders never meet: v₁ must be greater than v₂.', sensor: 'Sensor', col: { n: 'No.', k: 'Kind', m: 'm₁; m₂, kg', v: 'v₁; v₂, m/s', u: 'v₁′; v₂′, m/s', p: 'p, kg·m/s', pa: 'p′, kg·m/s', ch: 'Check' }, chart: 'Total momentum after against total momentum before', vec: 'Momentum vectors', bef: 'Before', aft: 'After' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, ms = c.t('м/с', 'm/s'), kg = c.t('кг', 'kg');
    let kind: Kind = 'elastic', m1 = 0.4, m2 = 0.2, v1 = 0.4, v2 = 0;
    let x1 = 0, x2 = 0, w1 = 0, w2 = 0, running = false, hit = false, tHit = 0;
    let read: { v1: number; v2: number; u1: number; u2: number } | null = null, before: [number, number] = [0, 0];
    // sensors read to 0.01 m/s with a small random error
    const sense = (v: number) => Math.round((v * (1 + (Math.random() - 0.5) * 0.03)) * 100) / 100;
    const place = () => {
      const b1 = kind === 'explosion' ? 0 : v1, b2 = kind === 'explosion' ? 0 : v2;
      const tc = Math.min(1.5, (LEN / 2 - CW) / Math.max(Math.abs(b1), Math.abs(b2), 0.01));
      const meet = kind === 'explosion' || b1 > b2;
      x1 = LEN / 2 - CW / 2 - (meet ? b1 * tc : 0.3); x2 = LEN / 2 + CW / 2 - (meet ? b2 * tc : -0.3);
      w1 = b1; w2 = b2; before = [Math.round(b1 * 100) / 100, Math.round(b2 * 100) / 100];
      running = false; hit = false; tHit = 0; read = null; pE.clear(); paE.clear();
    };
    const sl = (label: string, unit: string, min: number, max: number, step: number, value: number, set: (v: number) => void) =>
      c.slider({ label, unit, min, max, step, value, digits: 2, onInput: (v) => { set(v); place(); } });
    const kSel = c.select<Kind>({ label: S.kind, options: (['elastic', 'inelastic', 'explosion'] as Kind[]).map((k) => ({ value: k, text: S.kinds[k] })), value: kind, onChange: (v) => { kind = v; v1S.setDisabled(v === 'explosion'); v2S.setDisabled(v === 'explosion'); place(); } });
    const mOpt = MASSES.map((q) => ({ value: String(q), text: `${c.n(q, 1)} ${kg}` }));
    const m1Sel = c.select<string>({ label: S.m1, options: mOpt, value: String(m1), onChange: (v) => { m1 = Number(v); place(); } });
    const m2Sel = c.select<string>({ label: S.m2, options: mOpt, value: String(m2), onChange: (v) => { m2 = Number(v); place(); } });
    const v1S = sl(S.v1, ms, 0.1, 0.6, 0.05, v1, (v) => (v1 = v)), v2S = sl(S.v2, ms, -0.4, 0.4, 0.05, v2, (v) => (v2 = v));
    const runB = c.button(S.run, () => { place(); if (kind !== 'explosion' && v1 <= v2) { c.msg.say(S.never); return; } running = true; });
    const backB = c.button(S.back, () => place());
    const pE = c.entry({ label: S.p, unit: c.t('кг·м/с', 'kg·m/s') }), paE = c.entry({ label: S.pa, unit: c.t('кг·м/с', 'kg·m/s') });
    type Row = { k: Kind; m1: number; m2: number; r: NonNullable<typeof read>; p: number; pa: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const p = pE.read(), pa = paE.read();
      if (p === null || pa === null || !read) { c.msg.say(S.need); return; }
      const tp = total(m1, read.v1, m2, read.v2), tpa = total(m1, read.u1, m2, read.u2);
      const ok = Math.abs(p - tp) <= 0.003 + kit.slack(tp) && Math.abs(pa - tpa) <= 0.003 + kit.slack(tpa);
      table.add({ k: kind, m1, m2, r: read, p, pa, ok });
      series.points.push([tp, tpa]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tp, 3), c.n(tpa, 3)));
      c.result({ kind, m1, m2, ...read, p, pa });
    }, 'pri');
    c.panel(c.group('', kSel.el, m1Sel.el, m2Sel.el, v1S.el, v2S.el, c.acts(runB, backB)), c.group('', pE.el, paE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => S.kinds[r.k] },
      { head: S.col.m, cell: (r) => `${c.n(r.m1, 1)}; ${c.n(r.m2, 1)}` },
      { head: S.col.v, cell: (r) => `${c.n(r.r.v1, 2)}; ${c.n(r.r.v2, 2)}` },
      { head: S.col.u, cell: (r) => `${c.n(r.r.u1, 2)}; ${c.n(r.r.u2, 2)}` },
      { head: S.col.p, cell: (r) => c.n(r.p, 3) },
      { head: S.col.pa, cell: (r) => c.n(r.pa, 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('p, кг·м/с', 'p, kg·m/s'), yLabel: c.t('p′, кг·м/с', 'p′, kg·m/s'), x: [-0.3, 0.7], y: [-0.3, 0.7] });
    chart.add({ name: '', color: D.mute, points: [[-0.3, -0.3], [0.7, 0.7]], dash: [5, 4] });
    const series = chart.add({ name: '', color: D.ac, points: [], dots: true });
    chart.draw();
    place();

    const X = (q: number) => X0 + q * PX;
    const sensor = (x: number, flip: boolean) => {
      kit.box(ctx, x - 16, TY - 40, 32, 30, '#596070', null, 4);
      kit.circle(ctx, x + (flip ? -16 : 16), TY - 25, 9, '#c9ced6', D.line);
    };
    c.view3d(() => ({ kind, m1, m2, v1, v2, x1, x2, w1, w2, running, hit, read }));
    c.loop((dt) => {
      if (running) {
        x1 += w1 * dt; x2 += w2 * dt;
        if (!hit && (kind === 'explosion' || x2 - x1 <= CW)) {
          [w1, w2] = after(kind, m1, v1, m2, v2, SPRING_E); hit = true; if (kind !== 'explosion') x1 = x2 - CW;
        }
        if (hit) tHit += dt;
        if (hit && !read && tHit > 0.3) read = { v1: before[0], v2: before[1], u1: sense(w1), u2: sense(w2) };
        if (x1 < CW / 2) { x1 = CW / 2; w1 = 0; } if (x2 > LEN - CW / 2) { x2 = LEN - CW / 2; w2 = 0; }
        if (kind === 'inelastic' && hit) { if (w1 === 0 || w2 === 0) w1 = w2 = 0; x2 = x1 + CW; }
        if (x2 < x1 + CW) x2 = x1 + CW;
        if (read && w1 === 0 && w2 === 0) running = false;
      }
      st.begin();
      E.track(ctx, X0 - 40, X(LEN) + 40, TY);
      sensor(X0 - 40, false); sensor(X(LEN) + 40, true);
      kit.txt(ctx, S.sensor, X0 - 40, TY - 52, { size: 11, color: D.mute }); kit.txt(ctx, S.sensor, X(LEN) + 40, TY - 52, { size: 11, color: D.mute });
      E.cart(ctx, X(x1), TY, CW * PX, 26 + m1 * 40, '#2f6fdf', `${c.n(m1, 1)} ${kg}`);
      E.cart(ctx, X(x2), TY, CW * PX, 26 + m2 * 40, '#2b8a3e', `${c.n(m2, 1)} ${kg}`);
      if (kind === 'explosion' && !hit) kit.spring(ctx, X(x1) + 20, TY - 14, X(x2) - 20, TY - 14, 6, 10, D.red);
      if (kind === 'inelastic' && hit) kit.box(ctx, X(x1) + (CW * PX) / 2 - 5, TY - 20, 10, 12, '#a17d55', null, 3);
      const f = (v: number | undefined) => (v === undefined ? '—' : `${c.n(v, 2)} ${ms}`);
      E.lcd(ctx, 160, 60, 190, `v₁ = ${f(read ? read.v1 : running || kind === 'explosion' ? before[0] : undefined)}`, { label: c.t('Дейін', 'Before') });
      E.lcd(ctx, 160, 110, 190, `v₂ = ${f(read ? read.v2 : running || kind === 'explosion' ? before[1] : undefined)}`);
      E.lcd(ctx, 400, 60, 190, `v₁′ = ${f(read?.u1)}`, { label: c.t('Кейін', 'After') });
      E.lcd(ctx, 400, 110, 190, `v₂′ = ${f(read?.u2)}`);
      kit.txt(ctx, `m₁ = ${c.n(m1, 1)} ${kg}`, 560, 60, { size: 13, align: 'left', color: '#2f6fdf' });
      kit.txt(ctx, `m₂ = ${c.n(m2, 1)} ${kg}`, 560, 110, { size: 13, align: 'left', color: '#2b8a3e' });
      kit.txt(ctx, S.kinds[kind], 880, 60, { size: 13, align: 'right', weight: 600 });
      // velocity arrows over the gliders
      const va = (x: number, v: number, col: string) => { if (Math.abs(v) > 0.005) kit.arrow(ctx, x, TY - 96, x + v * 160, TY - 96, col, 2.5, 9); };
      va(X(x1), w1, '#2f6fdf'); va(X(x2), w2, '#2b8a3e');
      // momentum vectors, head to tail: before and after
      const K = 380, OXp = 470;
      kit.txt(ctx, S.vec, OXp, 292, { size: 11, color: D.mute });
      kit.line(ctx, OXp, 300, OXp, 372, D.rule, 1, [3, 3]);
      const row = (y: number, a: number, b: number, lab: string) => {
        kit.txt(ctx, lab, 130, y, { size: 12, weight: 600, align: 'left' });
        const p1 = m1 * a, p2 = m2 * b;
        if (Math.abs(p1) > 1e-4) kit.arrow(ctx, OXp, y - 13, OXp + p1 * K, y - 13, '#2f6fdf', 2.5, 8);
        if (Math.abs(p2) > 1e-4) { kit.line(ctx, OXp + p1 * K, y - 13, OXp + p1 * K, y - 4, '#2b8a3e', 1, [2, 2]); kit.arrow(ctx, OXp + p1 * K, y - 4, OXp + (p1 + p2) * K, y - 4, '#2b8a3e', 2.5, 8); }
        if (Math.abs(p1 + p2) > 1e-4) kit.arrow(ctx, OXp, y + 8, OXp + (p1 + p2) * K, y + 8, D.ink, 3, 9);
        else kit.circle(ctx, OXp, y + 8, 3, D.ink, null);
      };
      const b1 = kind === 'explosion' ? 0 : v1, b2 = kind === 'explosion' ? 0 : v2;
      row(318, b1, b2, S.bef);
      if (read) row(356, read.u1, read.u2, S.aft);
      kit.txt(ctx, 'p₁', 830, 318, { size: 12, weight: 700, color: '#2f6fdf' }); kit.txt(ctx, 'p₂', 856, 318, { size: 12, weight: 700, color: '#2b8a3e' }); kit.txt(ctx, 'p', 880, 318, { size: 12, weight: 700, color: D.ink });
    });
    c.msg.say(c.t('Массалар мен жылдамдықтарды таңдап, «Іске қосу» батырмасын басыңыз.', 'Choose the masses and speeds, then press "Run".'));
  },
});
