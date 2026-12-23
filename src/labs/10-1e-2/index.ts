/** 10.1E-2 Two pucks collide on an air table: momentum is kept, kinetic energy only when the collision is elastic. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as G from '../_lib/H-gas';
import { RADIUS, MASSES, contactNormal, collide, momentum, kinetic, angleDeg, type V2 } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Шайбалардың серпімді және серпімсіз соқтығысуын зерттеу: импульстің сақталатынын, ал кинетикалық энергия тек серпімді соқтығысуда сақталатынын тексеру.',
    equipment: ['Ауа жастықты үстел', 'Массалары әртүрлі екі шайба', 'Серпімділігі әртүрлі буферлер', 'Жылдамдықты өлшейтін бейнекамера'],
    theory: [
      'Тұйық жүйеде толық импульс векторы сақталады: $$m_1 v_1 + m_2 v_2 = m_1 u_1 + m_2 u_2$$ Бұл — векторлық теңдік: шайбалар бұрышпен соқтығысқанда импульс векторлары үшбұрыш құрайды.',
      'Серпімді соқтығысуда кинетикалық энергия да сақталады: $E_k = E_k^′$. Серпімсіз соқтығысуда энергияның бір бөлігі ішкі энергияға айналады: $$Q = E_k - E_k^′$$',
      'Қалпына келу коэффициенті $e$ — соқтығысу сызығы бойындағы салыстырмалы жылдамдықтардың қатынасы: $e = 1$ серпімді, $e = 0$ абсолют серпімсіз соқтығысу. Маңдайма-маңдай соқтығысуда тыныштықтағы шайбамен сақталатын энергия үлесі: $${E_k^′}/{E_k} = 1 - {(1 - e^2) m_2}/{m_1 + m_2}$$',
    ],
    steps: [
      'Шайбалардың массаларын, бірінші шайбаның жылдамдығын $v_1$, көздеу қашықтығын $b$ және серпімділікті $e$ таңдаңыз.',
      '«Іске қосу» батырмасын басыңыз. Камера соқтығысудан кейінгі жылдамдықтарды $u_1$, $u_2$ көрсетеді.',
      'Соқтығысудан кейінгі кинетикалық энергияны $E_k^′ = {m_1 u_1^2}/2 + {m_2 u_2^2}/2$ есептеп, жазыңыз.',
      'Импульстер диаграммасынан $p_1^′ + p_2^′ = p$ векторлық қосынды екенін тексеріңіз. $e$ мәнін өзгертіп, ${E_k^′}/{E_k}$ графигін салыңыз.',
    ],
    questions: [
      'Барлық тәжірибеде импульс сақталды ма? Ал кинетикалық энергия ше?',
      'Серпімсіз соқтығысуда «жоғалған» энергия қайда кетеді?',
      'Массалары бірдей шайбалар серпімді қиғаш соқтығысқанда олардың жылдамдықтары арасындағы бұрыш неге тең?',
      'Маңдайма-маңдай абсолют серпімсіз соқтығысуда шайбалар қалай қозғалады?',
    ],
  },
  en: {
    aim: 'To study elastic and inelastic collisions of pucks: to check that momentum is always kept and kinetic energy only in an elastic collision.',
    equipment: ['An air table', 'Two pucks of different mass', 'Bumpers of different elasticity', 'A video camera that measures speeds'],
    theory: [
      'In a closed system the total momentum vector is kept: $$m_1 v_1 + m_2 v_2 = m_1 u_1 + m_2 u_2$$ This is a vector equation: when the pucks hit at an angle, the momentum vectors form a triangle.',
      'In an elastic collision kinetic energy is kept too: $E_k = E_k^′$. In an inelastic one part of it becomes internal energy: $$Q = E_k - E_k^′$$',
      'The coefficient of restitution $e$ is the ratio of the relative speeds along the line of impact: $e = 1$ elastic, $e = 0$ perfectly inelastic. In a head-on collision with a puck at rest the share of energy kept is $${E_k^′}/{E_k} = 1 - {(1 - e^2) m_2}/{m_1 + m_2}$$',
    ],
    steps: [
      'Choose the masses, the speed of the first puck $v_1$, the aiming distance $b$ and the elasticity $e$.',
      'Press "Run". The camera shows the speeds after the collision, $u_1$ and $u_2$.',
      'Work out the kinetic energy after the collision, $E_k^′ = {m_1 u_1^2}/2 + {m_2 u_2^2}/2$, and enter it.',
      'Check on the momentum diagram that the vectors add up: $p_1^′ + p_2^′ = p$. Change $e$ and plot ${E_k^′}/{E_k}$.',
    ],
    questions: [
      'Was momentum kept in every run? And kinetic energy?',
      'Where does the "lost" energy go in an inelastic collision?',
      'When pucks of equal mass collide elastically at an angle, what is the angle between their velocities afterwards?',
      'How do the pucks move after a head-on perfectly inelastic collision?',
    ],
  },
};

const STROBE = 0.2;
const W = 900, H = 480, PX = 300, TX = 30, TY = 40, TW = 570, TH = 400, CY = TY + TH / 2, X2 = 0.95, DX = 680, DY = 265;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ауа жастықты үстелдегі екі шайба, импульстер диаграммасы және энергия бағандары', m1: 'Масса m₁', m2: 'Масса m₂', v1: 'Жылдамдық v₁', b: 'Көздеу қашықтығы b', e: 'Серпімділік e', run: 'Іске қосу', back: 'Қайта қою', Ek: 'Энергия кейін Ek′', need: 'Алдымен соқтығысты көріп, Ek′ мәнін жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Ek′ = ${v} Дж.`, before: 'дейін', after: 'кейін', diag: 'Импульстер', en: 'Кинетикалық энергия', col: { n: '№', m: 'm₁; m₂, кг', e: 'e', u: 'u₁; u₂, м/с', p: 'p; p′, кг·м/с', E: 'Ek; Ek′, Дж', k: 'Ek′/Ek', ch: 'Тексеру' }, chart: 'Сақталған энергия үлесінің серпімділікке тәуелділігі' },
      { scene: 'Two pucks on an air table, a momentum diagram and energy bars', m1: 'Mass m₁', m2: 'Mass m₂', v1: 'Speed v₁', b: 'Aiming distance b', e: 'Elasticity e', run: 'Run', back: 'Put back', Ek: 'Energy after Ek′', need: 'Watch the collision first, then enter Ek′.', ok: 'Correct!', bad: (v: string) => `Wrong. Ek′ = ${v} J.`, before: 'before', after: 'after', diag: 'Momenta', en: 'Kinetic energy', col: { n: 'No.', m: 'm₁; m₂, kg', e: 'e', u: 'u₁; u₂, m/s', p: 'p; p′, kg·m/s', E: 'Ek; Ek′, J', k: 'Ek′/Ek', ch: 'Check' }, chart: 'Share of kinetic energy kept against elasticity' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, ms = c.t('м/с', 'm/s'), kg = c.t('кг', 'kg');
    let m1 = 0.2, m2 = 0.2, v1 = 0.6, b = 0.05, e = 1, running = false;
    let p1: V2 = [0, 0], p2: V2 = [0, 0], w1: V2 = [0, 0], w2: V2 = [0, 0], res: [V2, V2] | null = null, clock = 0;
    const trail: V2[][] = [[], []], flash: V2[][] = [[], []];
    const place = () => {
      p1 = [0.22, b]; p2 = [X2, 0]; w1 = [v1, 0]; w2 = [0, 0]; res = null; running = false;
      trail[0].length = trail[1].length = 0; flash[0].length = flash[1].length = 0; clock = 0; eE.clear();
    };
    const mOpt = MASSES.map((q) => ({ value: String(q), text: `${c.n(q, 1)} ${kg}` }));
    const m1S = c.select<string>({ label: S.m1, options: mOpt, value: '0.2', onChange: (q) => { m1 = Number(q); place(); } });
    const m2S = c.select<string>({ label: S.m2, options: mOpt, value: '0.2', onChange: (q) => { m2 = Number(q); place(); } });
    const vS = c.slider({ label: S.v1, unit: ms, min: 0.2, max: 1, step: 0.05, value: v1, digits: 2, onInput: (q) => { v1 = q; place(); } });
    const bS = c.slider({ label: S.b, unit: c.t('см', 'cm'), min: 0, max: 12, step: 1, value: 5, digits: 0, onInput: (q) => { b = q / 100; place(); } });
    const eS = c.slider({ label: S.e, unit: '', min: 0, max: 1, step: 0.1, value: 1, onInput: (q) => { e = q; place(); } });
    const runB = c.button(S.run, () => { if (!running && !res) running = true; });
    const backB = c.button(S.back, place, 'ghost');
    const eE = c.entry({ label: S.Ek, unit: c.t('Дж', 'J') });
    type Row = { m1: number; m2: number; e: number; u1: V2; u2: V2; p: number; pa: number; E: number; Ea: number; ok: boolean };
    const len = (v: V2) => Math.hypot(v[0], v[1]);
    const recB = c.button(c.w.record, () => {
      const a = eE.read();
      if (a === null || !res) { c.msg.say(S.need); return; }
      const [u1, u2] = res, Ek0 = kinetic(m1, [v1, 0]);
      const r1 = Math.round(len(u1) * 100) / 100, r2 = Math.round(len(u2) * 100) / 100;
      const Ea = (m1 * r1 * r1 + m2 * r2 * r2) / 2;
      const ok = Math.abs(a - Ea) <= Ea * 0.03 + 0.0005 + kit.slack(Ea);
      const pa = momentum(m1, u1), pb = momentum(m2, u2);
      table.add({ m1, m2, e, u1, u2, p: m1 * v1, pa: Math.hypot(pa[0] + pb[0], pa[1] + pb[1]), E: Ek0, Ea: a, ok });
      dots.points.push([e, a / Ek0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(Ea, 4)));
      c.result({ m1, m2, v1, b_cm: b * 100, e, u1: r1, u2: r2, Ek_after: a });
    }, 'pri');
    c.panel(c.group('', m1S.el, m2S.el, vS.el, bS.el, eS.el, c.acts(runB, backB)), c.group('', eE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => `${c.n(r.m1, 1)}; ${c.n(r.m2, 1)}` },
      { head: S.col.e, cell: (r) => c.n(r.e, 1) },
      { head: S.col.u, cell: (r) => `${c.n(len(r.u1), 2)}; ${c.n(len(r.u2), 2)}` },
      { head: S.col.p, cell: (r) => `${c.n(r.p, 3)}; ${c.n(r.pa, 3)}` },
      { head: S.col.E, cell: (r) => `${c.n(r.E, 4)}; ${c.n(r.Ea, 4)}` },
      { head: S.col.k, cell: (r) => c.n(r.Ea / r.E, 2) },
      { head: S.col.ch, cell: (r) => G.mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'e', yLabel: 'Ek′/Ek', x: [0, 1], y: [0, 1.1] });
    const dots = chart.add({ name: '', color: D.ac, points: [], dots: true });
    place();

    const sx = (x: number) => TX + x * PX, sy = (y: number) => CY - y * PX;
    const vArrow = (from: [number, number], p: V2, k: number, col: string, label: string, side = 1) => {
      const to: [number, number] = [from[0] + p[0] * k, from[1] - p[1] * k];
      kit.arrow(ctx, from[0], from[1], to[0], to[1], col, 2.5, 9);
      const L = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1, nx = (to[1] - from[1]) / L, ny = -(to[0] - from[0]) / L;
      if (label) kit.txt(ctx, label, (from[0] + to[0]) / 2 + side * nx * 13, (from[1] + to[1]) / 2 + side * ny * 13, { size: 12, color: col, weight: 600 });
      return to;
    };
    c.view3d(() => ({ m1, m2, p1, p2, w1, w2, v1, b, e, running }));
    c.loop((dt) => {
      if (running) {
        for (let i = 0; i < 8; i++) {
          const h = dt / 8;
          p1 = [p1[0] + w1[0] * h, p1[1] + w1[1] * h]; p2 = [p2[0] + w2[0] * h, p2[1] + w2[1] * h];
          if (!res && Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) <= 2 * RADIUS) {
            p1 = [p2[0] - contactNormal(b)[0] * 2 * RADIUS, p2[1] - contactNormal(b)[1] * 2 * RADIUS];
            // keep the speeds just after the hit; w1, w2 may later be stopped by the rim
            res = collide(m1, m2, w1, w2, contactNormal(b), e); w1 = [...res[0]]; w2 = [...res[1]];
          }
          for (const [p, w] of [[p1, w1], [p2, w2]] as [V2, V2][]) {
            if (p[0] < RADIUS || p[0] > TW / PX - RADIUS || Math.abs(p[1]) > TH / 2 / PX - RADIUS) { w[0] = 0; w[1] = 0; }
          }
        }
        trail[0].push([...p1]); trail[1].push([...p2]);
        clock += dt;
        if (clock >= STROBE) { clock -= STROBE; flash[0].push([...p1]); flash[1].push([...p2]); }
        if (len(w1) + len(w2) < 1e-6) running = false;
      }
      st.begin();
      kit.box(ctx, TX - 10, TY - 10, TW + 20, TH + 20, '#cfd3da', D.metalDark, 8);
      kit.box(ctx, TX, TY, TW, TH, '#f4f7fb', null, 2);
      for (let x = TX + 15; x < TX + TW; x += 30) for (let y = TY + 15; y < TY + TH; y += 30) kit.circle(ctx, x, y, 1.1, '#c3c9d2', null);
      trail.forEach((t, i) => { if (t.length > 1) { ctx.strokeStyle = i ? 'rgba(43,138,62,0.5)' : 'rgba(47,111,223,0.5)'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.beginPath(); t.forEach(([x, y], j) => (j ? ctx.lineTo(sx(x), sy(y)) : ctx.moveTo(sx(x), sy(y)))); ctx.stroke(); ctx.setLineDash([]); } });
      // stroboscope flashes every 0.2 s: faint copies of the pucks
      flash.forEach((f, i) => f.forEach(([x, y]) => { kit.circle(ctx, sx(x), sy(y), RADIUS * PX, 'rgba(255,255,255,0)', i ? 'rgba(43,138,62,0.22)' : 'rgba(47,111,223,0.22)', 1); kit.circle(ctx, sx(x), sy(y), 3, i ? '#2b8a3e' : '#2f6fdf', null); }));
      kit.circle(ctx, sx(p1[0]), sy(p1[1]), RADIUS * PX, '#2f6fdf', D.line, 2);
      kit.circle(ctx, sx(p2[0]), sy(p2[1]), RADIUS * PX, '#2b8a3e', D.line, 2);
      kit.txt(ctx, `${c.n(m1, 1)}`, sx(p1[0]), sy(p1[1]), { size: 11, weight: 600, color: '#fff' });
      kit.txt(ctx, `${c.n(m2, 1)}`, sx(p2[0]), sy(p2[1]), { size: 11, weight: 600, color: '#fff' });
      if (!running && !res) {
        kit.line(ctx, sx(0.22), sy(0), sx(X2), sy(0), D.mute, 1, [3, 4]);
        kit.arrow(ctx, sx(p1[0]) + 26, sy(p1[1]), sx(p1[0]) + 26 + v1 * 90, sy(p1[1]), D.red, 2.5, 9);
        if (b > 0) { kit.line(ctx, sx(0.12), sy(0), sx(0.12), sy(b), D.red, 1.5); kit.txt(ctx, 'b', sx(0.12) - 10, sy(b / 2), { size: 12, color: D.red }); }
      }
      kit.txt(ctx, c.t('Стробоскоп жыпылықтары арасы 0,2 с', 'Strobe flashes every 0.2 s'), TX, TY + TH + 24, { size: 11, color: D.mute, align: 'left' });
      const f = (u: V2 | undefined) => (u ? `${c.n(len(u), 2)} ${ms}, ${c.n(angleDeg(u), 0)}°` : '—');
      E.lcd(ctx, 760, 40, 230, `v₁ = ${c.n(v1, 2)} ${ms}`, { h: 26, size: 14 });
      E.lcd(ctx, 760, 74, 230, `u₁ = ${f(res?.[0])}`, { h: 26, size: 14 });
      E.lcd(ctx, 760, 108, 230, `u₂ = ${f(res?.[1])}`, { h: 26, size: 14 });
      kit.txt(ctx, S.diag, DX - 30, 150, { size: 12, weight: 600, align: 'left' });
      const P = m1 * v1, k = 130 / P;
      const o: [number, number] = [DX, DY];
      // in a head-on hit all three vectors lie on one line, so the sum p₁′ + p₂′ is drawn just above p
      const flat = !!res && Math.abs(res[0][1]) + Math.abs(res[1][1]) < 1e-3;
      vArrow(o, [P, 0], k, D.ac, 'p', flat ? -1 : 1);
      if (res) { const t = vArrow([o[0], o[1] - (flat ? 22 : 0)], momentum(m1, res[0]), k, '#2f6fdf', 'p₁′'); vArrow(t, momentum(m2, res[1]), k, '#2b8a3e', 'p₂′'); }
      kit.txt(ctx, S.en, DX - 30, 405, { size: 12, weight: 600, align: 'left' });
      const Ek0 = kinetic(m1, [v1, 0]), bw = 150 / Ek0;
      kit.box(ctx, DX + 40, 422, Ek0 * bw, 14, D.ac, null, 2); kit.txt(ctx, S.before, DX + 34, 429, { size: 11, align: 'right' });
      if (res) {
        const a1 = kinetic(m1, res[0]) * bw, a2 = kinetic(m2, res[1]) * bw;
        kit.box(ctx, DX + 40, 444, a1, 14, '#2f6fdf', null, 2); kit.box(ctx, DX + 40 + a1, 444, a2, 14, '#2b8a3e', null, 2);
        kit.txt(ctx, S.after, DX + 34, 451, { size: 11, align: 'right' });
      }
      kit.line(ctx, DX + 190, 418, DX + 190, 462, D.mute, 1, [3, 3]);
    });
    c.msg.say(c.t('Массаларды, жылдамдықты және серпімділікті таңдап, «Іске қосу» батырмасын басыңыз.', 'Choose the masses, speed and elasticity, then press "Run".'));
  },
});
