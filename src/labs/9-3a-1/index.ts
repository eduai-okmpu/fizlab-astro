/** 9.3A-1 Problems on collisions: predict the speeds after a collision, then run it on an air track. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { after, momentum, kinetic, problem, type Kind } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Импульстің және энергияның сақталу заңдарын қолданып, екі дененің соқтығысуынан кейінгі жылдамдықтарын есептеу және тәжірибемен тексеру.',
    equipment: ['Ауа жастықты жол', 'Массалары әр түрлі екі арба', 'Серпімді буферлер және пластилин', 'Жылдамдық датчиктері'],
    theory: [
      'Дененің импульсі: $p = mv$. Тұйық жүйеде денелердің толық импульсі сақталады: $$m_1 v_1 + m_2 v_2 = m_1 v_1^′ + m_2 v_2^′$$',
      'Серпімсіз соқтығысуда денелер бірігіп, бірге қозғалады: $$v^′ = {m_1 v_1 + m_2 v_2}/{m_1 + m_2}$$ Кинетикалық энергияның бір бөлігі ішкі энергияға айналады.',
      'Серпімді соқтығысуда кинетикалық энергия да сақталады: $$v_1^′ = {(m_1 - m_2) v_1 + 2 m_2 v_2}/{m_1 + m_2}, v_2^′ = {(m_2 - m_1) v_2 + 2 m_1 v_1}/{m_1 + m_2}$$',
      'Оңға бағытталған жылдамдық оң, солға бағытталған жылдамдық теріс таңбамен жазылады.',
    ],
    steps: [
      'Соқтығысу түрін таңдап, «Жаңа есеп» батырмасын басыңыз немесе массалар мен жылдамдықтарды өзіңіз қойыңыз.',
      'Соқтығысудан кейінгі жылдамдықтарды $v_1^′$ және $v_2^′$ дәптерде есептеп, жауапты ($0,01$ м/с дәлдікпен) жазыңыз.',
      '«Тексеру» батырмасын басыңыз: жауабыңыз кестеге жазылады.',
      '«Іске қосу» батырмасымен соқтығысуды бақылап, импульс пен энергия диаграммаларын салыстырыңыз.',
    ],
    questions: [
      'Қай соқтығысуда толық импульс сақталды? Ал кинетикалық энергия ше?',
      'Массалары бірдей арбалар серпімді соқтығысқанда не болады?',
      'Серпімсіз соқтығысуда «жоғалған» кинетикалық энергия қайда кетеді?',
      'Жеңіл арба тыныш тұрған ауыр арбаға соқтығысса, ол қай жаққа қозғалады?',
    ],
  },
  en: {
    aim: 'To use the conservation of momentum and energy to work out the speeds of two bodies after a collision, and to check the answer by experiment.',
    equipment: ['An air track', 'Two gliders of different mass', 'Elastic bumpers and modelling clay', 'Speed sensors'],
    theory: [
      'The momentum of a body is $p = mv$. In a closed system the total momentum stays the same: $$m_1 v_1 + m_2 v_2 = m_1 v_1^′ + m_2 v_2^′$$',
      'In an inelastic collision the bodies stick and move together: $$v^′ = {m_1 v_1 + m_2 v_2}/{m_1 + m_2}$$ Part of the kinetic energy becomes internal energy.',
      'In an elastic collision the kinetic energy is kept too: $$v_1^′ = {(m_1 - m_2) v_1 + 2 m_2 v_2}/{m_1 + m_2}, v_2^′ = {(m_2 - m_1) v_2 + 2 m_1 v_1}/{m_1 + m_2}$$',
      'A velocity to the right is positive, a velocity to the left is negative.',
    ],
    steps: [
      'Choose the kind of collision and press "New problem", or set the masses and speeds yourself.',
      'Work out the speeds after the collision $v_1^′$ and $v_2^′$ in your notebook and enter them (to $0.01$ m/s).',
      'Press "Check": your answer goes into the table.',
      'Press "Run" to watch the collision and compare the momentum and energy diagrams.',
    ],
    questions: [
      'In which collision was the total momentum kept? And the kinetic energy?',
      'What happens when gliders of equal mass collide elastically?',
      'Where does the "lost" kinetic energy go in an inelastic collision?',
      'If a light glider hits a heavy glider at rest, which way does the light one move afterwards?',
    ],
  },
};

const W = 900, H = 430, X0 = 60, PX = 500, TY = 190, CW = 0.16, LEN = 1.56;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ауа жастықты жолдағы екі арба, импульс және энергия диаграммалары', kind: 'Соқтығысу', kinds: { elastic: 'серпімді', inelastic: 'серпімсіз' }, m1: 'Масса m₁', m2: 'Масса m₂', v1: 'Жылдамдық v₁', v2: 'Жылдамдық v₂', u1: 'Есептелген v₁′', u2: 'Есептелген v₂′', newP: 'Жаңа есеп', run: 'Іске қосу', check: 'Тексеру', need: 'Екі жылдамдықты да жазыңыз.', ok: 'Дұрыс! Енді соқтығысуды іске қосып көріңіз.', bad: (a: string, b: string) => `Қате. Дұрысы: v₁′ = ${a} м/с, v₂′ = ${b} м/с.`, never: 'Арбалар соқтығыспайды: v₁ > v₂ болуы керек.', before: 'Соқтығысуға дейін', after: 'Соқтығысудан кейін', p: 'Импульс p, кг·м/с', E: 'Кинетикалық энергия, Дж', loss: 'Ішкі энергияға айналды', col: { n: '№', k: 'Түрі', m: 'm₁; m₂, кг', v: 'v₁; v₂, м/с', u: 'Сіздің v₁′; v₂′, м/с', p: 'p дейін, кг·м/с', pa: 'p кейін, кг·м/с', ch: 'Тексеру' } },
      { scene: 'Two gliders on an air track with momentum and energy diagrams', kind: 'Collision', kinds: { elastic: 'elastic', inelastic: 'inelastic' }, m1: 'Mass m₁', m2: 'Mass m₂', v1: 'Speed v₁', v2: 'Speed v₂', u1: 'Your v₁′', u2: 'Your v₂′', newP: 'New problem', run: 'Run', check: 'Check', need: 'Enter both speeds.', ok: 'Correct! Now run the collision.', bad: (a: string, b: string) => `Wrong. The answer is v₁′ = ${a} m/s, v₂′ = ${b} m/s.`, never: 'The gliders never meet: v₁ must be greater than v₂.', before: 'Before the collision', after: 'After the collision', p: 'Momentum p, kg·m/s', E: 'Kinetic energy, J', loss: 'Turned into internal energy', col: { n: 'No.', k: 'Kind', m: 'm₁; m₂, kg', v: 'v₁; v₂, m/s', u: 'Your v₁′; v₂′, m/s', p: 'p before, kg·m/s', pa: 'p after, kg·m/s', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, ms = c.t('м/с', 'm/s'), kg = c.t('кг', 'kg');
    let kind: Kind = 'elastic', m1 = 0.4, m2 = 0.2, v1 = 0.5, v2 = -0.2;
    let x1 = 0, x2 = 0, w1 = 0, w2 = 0, running = false, hit = false;
    const place = () => {
      // start so that the gliders meet in the middle of the track
      const tc = Math.min(1.5, (LEN / 2 - CW) / Math.max(Math.abs(v1), Math.abs(v2), 0.01));
      x1 = LEN / 2 - CW / 2 - (v1 > v2 ? v1 * tc : 0.3); x2 = LEN / 2 + CW / 2 - (v1 > v2 ? v2 * tc : -0.3);
      w1 = v1; w2 = v2; running = false; hit = false;
    };
    const sl = (label: string, unit: string, min: number, max: number, step: number, value: number, set: (v: number) => void) =>
      c.slider({ label, unit, min, max, step, value, digits: 1, onInput: (v) => { set(v); place(); u1E.clear(); u2E.clear(); } });
    const kSel = c.select<Kind>({ label: S.kind, options: (['elastic', 'inelastic'] as Kind[]).map((k) => ({ value: k, text: S.kinds[k] })), value: kind, onChange: (v) => { kind = v; place(); } });
    const m1S = sl(S.m1, kg, 0.1, 1, 0.1, m1, (v) => (m1 = v)), m2S = sl(S.m2, kg, 0.1, 1, 0.1, m2, (v) => (m2 = v));
    const v1S = sl(S.v1, ms, -0.8, 0.8, 0.1, v1, (v) => (v1 = v)), v2S = sl(S.v2, ms, -0.8, 0.8, 0.1, v2, (v) => (v2 = v));
    const newB = c.button(S.newP, () => {
      const p = problem();
      m1 = p.m1; m2 = p.m2; v1 = p.v1; v2 = p.v2;
      m1S.set(m1, true); m2S.set(m2, true); v1S.set(v1, true); v2S.set(v2, true);
      place(); u1E.clear(); u2E.clear();
    });
    const runB = c.button(S.run, () => { place(); if (v1 <= v2) { c.msg.say(S.never); return; } running = true; });
    const u1E = c.entry({ label: S.u1, unit: ms }), u2E = c.entry({ label: S.u2, unit: ms });
    type Row = { k: Kind; m1: number; m2: number; v1: number; v2: number; a: number; b: number; ok: boolean };
    const chkB = c.button(S.check, () => {
      const a = u1E.read(), b = u2E.read();
      if (a === null || b === null) { c.msg.say(S.need); return; }
      if (v1 <= v2) { c.msg.say(S.never); return; }
      const [t1, t2] = after(kind, m1, v1, m2, v2), ok = Math.abs(a - t1) <= 0.011 + kit.slack(t1) && Math.abs(b - t2) <= 0.011 + kit.slack(t2);
      table.add({ k: kind, m1, m2, v1, v2, a, b, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(t1, 2), c.n(t2, 2)));
      c.result({ kind, m1, m2, v1, v2, u1: a, u2: b });
    }, 'pri');
    c.panel(c.group('', kSel.el, m1S.el, v1S.el, m2S.el, v2S.el, c.acts(newB, runB)), c.group('', u1E.el, u2E.el, c.acts(chkB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => S.kinds[r.k] },
      { head: S.col.m, cell: (r) => `${c.n(r.m1, 1)}; ${c.n(r.m2, 1)}` },
      { head: S.col.v, cell: (r) => `${c.n(r.v1, 1)}; ${c.n(r.v2, 1)}` },
      { head: S.col.u, cell: (r) => `${c.n(r.a, 2)}; ${c.n(r.b, 2)}` },
      { head: S.col.p, cell: (r) => c.n(momentum(r.m1, r.v1) + momentum(r.m2, r.v2), 3) },
      { head: S.col.pa, cell: (r) => { const [p, q] = after(r.k, r.m1, r.v1, r.m2, r.v2); return c.n(momentum(r.m1, p) + momentum(r.m2, q), 3); } },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    place();

    const vArrow = (x: number, v: number, col: string, y: number, lab: string) => {
      if (Math.abs(v) > 0.005) kit.arrow(ctx, x, y, kit.clamp(x + v * 110, 10, W - 10), y, col, 2.5, 9);
      kit.txt(ctx, `${lab} = ${c.n(v, 2)} ${ms}`, x, y - 14, { size: 12, color: col });
    };
    const diagram = (x: number, title: string, a: number, b: number, done: boolean) => {
      kit.txt(ctx, title, x + 95, 262, { size: 12, weight: 600 });
      const base = 340, pMax = Math.max(Math.abs(m1 * v1), Math.abs(m2 * v2), Math.abs(m1 * v1 + m2 * v2), 0.01);
      const pp = 55 / pMax, ep = 55 / Math.max(kinetic(m1, v1) + kinetic(m2, v2), 1e-4);
      if (!done) { kit.txt(ctx, '?', x + 95, base, { size: 28, color: D.mute }); return; }
      const p1 = momentum(m1, a), p2 = momentum(m2, b);
      E.bar(ctx, x, base, 22, p1, pp, '#2f6fdf', 'p₁', 60); E.bar(ctx, x + 28, base, 22, p2, pp, '#2b8a3e', 'p₂', 60); E.bar(ctx, x + 56, base, 22, p1 + p2, pp, D.ink, 'p', 60);
      E.bar(ctx, x + 110, base, 22, kinetic(m1, a), ep, '#f08c00', 'E₁', 60); E.bar(ctx, x + 138, base, 22, kinetic(m2, b), ep, '#e8590c', 'E₂', 60);
      E.bar(ctx, x + 166, base, 22, kinetic(m1, a) + kinetic(m2, b), ep, D.violet, 'E', 60);
      kit.txt(ctx, `p = ${c.n(p1 + p2, 3)} ${c.t('кг·м/с', 'kg·m/s')}`, x + 40, base + 50, { size: 11, color: D.mute });
      kit.txt(ctx, `E = ${c.n(kinetic(m1, a) + kinetic(m2, b), 4)} ${c.t('Дж', 'J')}`, x + 150, base + 50, { size: 11, color: D.mute });
    };

    c.view3d(() => ({ kind, m1, m2, v1, v2, x1, x2, w1, w2, running, hit }));
    c.loop((dt) => {
      if (running) {
        x1 += w1 * dt; x2 += w2 * dt;
        if (!hit && x2 - x1 <= CW) { [w1, w2] = after(kind, m1, v1, m2, v2); hit = true; x1 = x2 - CW; }
        if (x1 < CW / 2) { x1 = CW / 2; w1 = 0; } if (x2 > LEN - CW / 2) { x2 = LEN - CW / 2; w2 = 0; }
        if (kind === 'inelastic' && hit) { if (w1 === 0 || w2 === 0) w1 = w2 = 0; x2 = x1 + CW; }
        if (x2 < x1 + CW) x2 = x1 + CW;
        if (hit && w1 === 0 && w2 === 0) running = false;
      }
      st.begin();
      E.track(ctx, X0 - 20, X0 + LEN * PX + 20, TY);
      const X = (x: number) => X0 + x * PX;
      E.cart(ctx, X(x1), TY, CW * PX, 26 + m1 * 20, '#2f6fdf', `${c.n(m1, 1)} ${kg}`);
      E.cart(ctx, X(x2), TY, CW * PX, 26 + m2 * 20, '#2b8a3e', `${c.n(m2, 1)} ${kg}`);
      if (hit && kind === 'inelastic') kit.box(ctx, X(x1) + CW * PX / 2 - 5, TY - 18, 10, 12, '#a17d55', null, 3);
      // speeds before the collision, and just after it (kept after a glider reaches an end stop)
      const [u1, u2] = after(kind, m1, v1, m2, v2);
      vArrow(X(x1), hit ? u1 : v1, '#2f6fdf', TY - 80, hit ? 'v₁′' : 'v₁');
      vArrow(X(x2), hit ? u2 : v2, '#2b8a3e', TY - 110, hit ? 'v₂′' : 'v₂');
      for (const ex of [X(0) - 6, X(LEN)]) kit.box(ctx, ex, TY - 16, 6, 16, '#495057', null, 2);
      kit.txt(ctx, `${S.kinds[kind]}: m₁ = ${c.n(m1, 1)} ${kg}, v₁ = ${c.n(v1, 1)} ${ms};  m₂ = ${c.n(m2, 1)} ${kg}, v₂ = ${c.n(v2, 1)} ${ms}`, 20, 20, { size: 14, weight: 600, align: 'left' });
      diagram(140, S.before, v1, v2, true);
      const [a, b] = after(kind, m1, v1, m2, v2);
      diagram(520, S.after, a, b, hit);
      kit.line(ctx, 450, 255, 450, 410, D.rule, 1.5);
      kit.txt(ctx, `${S.p}   ·   ${S.E}`, 450, 420, { size: 11, color: D.mute });
      if (hit && kind === 'inelastic') kit.txt(ctx, `${S.loss}: ${c.n(kinetic(m1, v1) + kinetic(m2, v2) - kinetic(m1 + m2, a), 4)} ${c.t('Дж', 'J')}`, 880, 262, { size: 11, align: 'right', color: D.red });
    });
    c.msg.say(c.t('Есепті шығарып, жауапты жазыңыз, сосын соқтығысуды іске қосыңыз.', 'Solve the problem, enter the answer, then run the collision.'));
  },
});
