/** 10.1D-3 The rule of moments: put bricks on a plank on a fulcrum, release the supports and balance it; then find an unknown mass from m·d = mx·dx. */
import * as kit from '../../kit';
import { G, MASSES, MYSTERY, moment, tips, unknownMass } from './physics';
import { mark } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Күш моменттерінің ережесін тексеру: тіреуге қойылған тақтайдың тепе-теңдік шартын зерттеу және белгісіз массаны анықтау.',
    equipment: ['Ортасынан тіреуге қойылған тақтай (ұзындығы $2$ м, белгілері әр $10$ см сайын)', 'Массалары белгілі кірпіштер ($0,5$–$3$ кг)', 'Массасы белгісіз жәшік'],
    theory: [
      'Күш моменті — күштің оның иініне көбейтіндісі: $M = Fd$. Иін — айналу осінен күштің әсер ету сызығына дейінгі ең қысқа қашықтық.',
      'Кірпіштің салмағы $mg$, сондықтан тіреуден $d$ қашықтықта тұрған кірпіштің моменті $$M = mgd$$',
      'Күш моменттерінің ережесі: тақтай тепе-теңдікте болады, егер оны сағат тілімен бұратын моменттер қарсы бұратын моменттерге тең болса: $$m_1 g d_1 = m_2 g d_2$$',
      'Сондықтан белгісіз масса: $$m_x = {m d}/{d_x}$$',
    ],
    steps: [
      'Сол және оң жаққа кірпіш қойып, олардың массасы мен тіреуден қашықтығын таңдаңыз.',
      '«Тіректерді алу» басыңыз. Тақтай қай жаққа ауатынын байқап, кестеге жазыңыз. Кестеде $M_1$ мен $M_2$ есептеледі.',
      'Қашықтықтарды өзгертіп, тақтайды теңестіріңіз. Тепе-теңдікте $M_1 = M_2$ екенін тексеріңіз.',
      '«Белгісіз масса» режимінде кірпішті жылжытып, тақтайды жәшікпен теңестіріңіз. $m_x$ мәнін есептеп енгізіңіз де, кестеге жазыңыз.',
    ],
    questions: [
      'Тақтай қандай шартта тепе-теңдікте болады?',
      'Бір кірпішті тіреуден екі есе алыс қойса, оның моменті қалай өзгереді?',
      'Жеңіл бала ауыр ересекпен әткеншекте қалай теңесе алады?',
      'Күш моменттерінің ережесі күнделікті өмірдегі қандай құралдарда қолданылады?',
    ],
  },
  en: {
    aim: 'To check the rule of moments: study the condition for a plank on a fulcrum to balance and find an unknown mass.',
    equipment: ['A plank on a central fulcrum (length $2$ m, marks every $10$ cm)', 'Bricks of known mass ($0.5$–$3$ kg)', 'A box of unknown mass'],
    theory: [
      'The moment of a force is the force times its arm: $M = Fd$. The arm is the shortest distance from the axis of rotation to the line of action of the force.',
      'A brick weighs $mg$, so a brick at distance $d$ from the fulcrum has the moment $$M = mgd$$',
      'The rule of moments: the plank balances when the moments turning it clockwise equal the moments turning it anticlockwise: $$m_1 g d_1 = m_2 g d_2$$',
      'So an unknown mass is $$m_x = {m d}/{d_x}$$',
    ],
    steps: [
      'Put a brick on each side and choose its mass and its distance from the fulcrum.',
      'Press “Remove supports”. See which way the plank tips and record it. The table works out $M_1$ and $M_2$.',
      'Change the distances until the plank balances. Check that $M_1 = M_2$ in balance.',
      'In the “Unknown mass” mode balance the box, work out $m_x$, enter it and record it.',
    ],
    questions: [
      'Under what condition does the plank balance?',
      'How does the moment of a brick change when it is put twice as far from the fulcrum?',
      'How can a light child balance a heavy adult on a seesaw?',
      'Which everyday tools use the rule of moments?',
    ],
  },
};

const W = 900, H = 400, CX = 450, PY = 250, PX = 380, LIM = 0.16;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тіреуге қойылған тақтай, оның екі жағындағы кірпіштер', mode: 'Режим', modes: ['Массалары белгілі', 'Белгісіз масса'], m1: 'Сол жақ кірпіш m₁', d1: 'Сол жақ қашықтық d₁', m2: 'Оң жақ кірпіш m₂', d2: 'Оң жақ қашықтық d₂', kg: 'кг', m: 'м', rel: 'Тіректерді алу', hold: 'Тіректерді қою', mx: 'Есептелген масса mₓ', need: 'Алдымен тіректерді алып, тақтайды бақылаңыз.', needX: 'Тақтайды теңестіріп, mₓ енгізіңіз.', state: ['Сол жағы төмен түсті', 'Тепе-теңдікте', 'Оң жағы төмен түсті'], ok: 'Тамаша! Масса дұрыс табылды.', bad: (v: string) => `Қате. mₓ = ${v} кг.`, col: { n: '№', m1: 'm₁, кг', d1: 'd₁, м', M1: 'M₁ = m₁gd₁, Н·м', m2: 'm₂, кг', d2: 'd₂, м', M2: 'M₂ = m₂gd₂, Н·м', s: 'Тақтай', ch: 'Тексеру' }, chart: 'Тепе-теңдік кезіндегі сол және оң жақ моменттер', line: 'M₁ = M₂', pts: 'тепе-теңдік', start: 'Кірпіштерді орналастырып, тіректерді алыңыз.' },
      { scene: 'A plank on a fulcrum with bricks on both sides', mode: 'Mode', modes: ['Known masses', 'Unknown mass'], m1: 'Left brick m₁', d1: 'Left distance d₁', m2: 'Right brick m₂', d2: 'Right distance d₂', kg: 'kg', m: 'm', rel: 'Remove supports', hold: 'Put supports back', mx: 'Calculated mass mₓ', need: 'Remove the supports first and watch the plank.', needX: 'Balance the plank, then enter mₓ.', state: ['Left side went down', 'Balanced', 'Right side went down'], ok: 'Well done! The mass is right.', bad: (v: string) => `Wrong. mₓ = ${v} kg.`, col: { n: 'No.', m1: 'm₁, kg', d1: 'd₁, m', M1: 'M₁ = m₁gd₁, N·m', m2: 'm₂, kg', d2: 'd₂, m', M2: 'M₂ = m₂gd₂, N·m', s: 'Plank', ch: 'Check' }, chart: 'Left and right moments in balance', line: 'M₁ = M₂', pts: 'balanced', start: 'Place the bricks and remove the supports.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode = 0, m1 = 2, d1 = 0.3, m2 = 1.5, d2 = 0.4, mx = MYSTERY[Math.floor(Math.random() * MYSTERY.length)], free = false, ang = 0, om = 0;
    const left = () => (mode ? mx : m1);
    const dir = () => tips(moment(left(), d1), moment(m2, d2));
    const hold = () => { free = false; relB.textContent = S.rel; };
    const mOpts = MASSES.map((m) => ({ value: String(m), text: `${c.n(m, 1)} ${S.kg}` }));
    const modeS = c.select<string>({ label: S.mode, options: S.modes.map((t, i) => ({ value: String(i), text: t })), value: '0', onChange: (q) => { mode = Number(q); m1S.setDisabled(mode === 1); xE.el.style.display = mode ? '' : 'none'; if (mode) mx = MYSTERY[Math.floor(Math.random() * MYSTERY.length)]; hold(); } });
    const m1S = c.select<string>({ label: S.m1, options: mOpts, value: '2', onChange: (q) => { m1 = Number(q); hold(); } });
    const d1S = c.slider({ label: S.d1, unit: S.m, min: 0.1, max: 1.0, step: 0.1, value: d1, digits: 1, onInput: (q) => { d1 = q; hold(); } });
    const m2S = c.select<string>({ label: S.m2, options: mOpts, value: '1.5', onChange: (q) => { m2 = Number(q); hold(); } });
    const d2S = c.slider({ label: S.d2, unit: S.m, min: 0.1, max: 1.0, step: 0.1, value: d2, digits: 1, onInput: (q) => { d2 = q; hold(); } });
    const relB = c.button(S.rel, () => { free = !free; relB.textContent = free ? S.hold : S.rel; if (free) c.msg.say(S.state[dir() + 1]); }, 'pri');
    const xE = c.entry({ label: S.mx, unit: S.kg });
    xE.el.style.display = 'none';
    type Row = { x: boolean; m1: number; d1: number; m2: number; d2: number; s: number; guess: number | null };
    const recB = c.button(c.w.record, () => {
      if (!free) { c.msg.say(S.need); return; }
      let guess: number | null = null;
      if (mode) {
        guess = xE.read();
        if (dir() !== 0 || guess === null) { c.msg.say(S.needX); return; }
        c.msg.say(Math.abs(guess - unknownMass(m2, d2, d1)) <= 0.01 + kit.slack(unknownMass(m2, d2, d1)) ? S.ok : S.bad(c.n(unknownMass(m2, d2, d1), 2)));
      }
      table.add({ x: !!mode, m1: left(), d1, m2, d2, s: dir(), guess });
      if (dir() === 0) { pts.points.push([moment(left(), d1), moment(m2, d2)]); chart.draw(); }
      c.result({ mode: mode ? 'unknown' : 'known', m1: left(), d1, m2, d2, M1: moment(left(), d1), M2: moment(m2, d2), tips: dir() });
    });
    c.panel(c.group('', modeS.el, m1S.el, d1S.el, m2S.el, d2S.el), c.group('', c.acts(relB), xE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m1, cell: (r) => (r.x ? `mₓ = ${r.guess === null ? '?' : c.n(r.guess, 2)}` : c.n(r.m1, 1)) },
      { head: S.col.d1, cell: (r) => c.n(r.d1, 1) },
      { head: S.col.M1, cell: (r) => (r.x ? (r.guess === null ? '?' : c.n(moment(r.guess, r.d1), 2)) : c.n(moment(r.m1, r.d1), 2)) },
      { head: S.col.m2, cell: (r) => c.n(r.m2, 1) },
      { head: S.col.d2, cell: (r) => c.n(r.d2, 1) },
      { head: S.col.M2, cell: (r) => c.n(moment(r.m2, r.d2), 2) },
      { head: S.col.s, cell: (r) => S.state[r.s + 1] },
      { head: S.col.ch, cell: (r) => (r.x ? mark(r.guess !== null && Math.abs(r.guess - unknownMass(r.m2, r.d2, r.d1)) <= 0.01) : '—') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('M₁, Н·м', 'M₁, N·m'), yLabel: c.t('M₂, Н·м', 'M₂, N·m'), x: [0, 30], y: [0, 30], legend: true });
    chart.add({ name: S.line, color: '#adb5bd', points: [[0, 0], [30, 30]], dash: [5, 4] });
    const pts = chart.add({ name: S.pts, color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    const brick = (d: number, m: number, side: -1 | 1, label: string, color: string) => {
      const w = 34 + m * 6, h = 18 + m * 8, x = side * d * PX;
      kit.box(ctx, x - w / 2, -8 - h, w, h, color, D.line, 3);
      ctx.save(); ctx.translate(x, -8 - h / 2); ctx.rotate(-ang); kit.txt(ctx, label, 0, 0, { size: 12, weight: 700, color: '#fff' }); ctx.restore();
    };
    c.view3d(() => ({ mode, left: left(), d1, m2, d2, ang, free }));
    c.loop((dt) => {
      const target = free ? dir() * LIM : 0;
      if (free && dir() !== 0) { om += Math.sign(target - ang) * 1.6 * dt; ang += om * dt; if ((dir() > 0 && ang >= target) || (dir() < 0 && ang <= target)) { ang = target; om = 0; } }
      else { ang += (target - ang) * Math.min(1, dt * 6); om = 0; }
      st.begin();
      kit.box(ctx, 20, 360, W - 40, 12, D.table, null, 0);
      // fulcrum and supports
      ctx.fillStyle = '#868e96'; ctx.beginPath(); ctx.moveTo(CX, PY + 8); ctx.lineTo(CX - 46, 360); ctx.lineTo(CX + 46, 360); ctx.closePath(); ctx.fill();
      if (!free) for (const s of [-1, 1]) kit.box(ctx, CX + s * 0.95 * PX - 8, PY + 12, 16, 360 - PY - 12, '#ced4da', D.metalDark, 2);
      // plank with marks and bricks, tilted together
      ctx.save(); ctx.translate(CX, PY); ctx.rotate(ang);
      kit.box(ctx, -1.02 * PX, -8, 2.04 * PX, 16, D.wood, D.woodDark, 3);
      for (let i = -10; i <= 10; i++) {
        kit.line(ctx, i * 0.1 * PX, -8, i * 0.1 * PX, i % 5 ? -2 : 4, D.woodDark, 1);
        if (i && i % 2 === 0 && Math.abs(i) < 10) kit.txt(ctx, c.n(Math.abs(i) / 10, 1), i * 0.1 * PX, 18, { size: 10, color: D.mute });
      }
      brick(d1, left(), -1, mode ? '?' : `${c.n(m1, 1)} ${S.kg}`, mode ? D.violet : '#c0504d');
      brick(d2, m2, 1, `${c.n(m2, 1)} ${S.kg}`, '#4f7cc9');
      ctx.restore();
      kit.circle(ctx, CX, PY, 4, D.ink, null);
      const M1 = moment(left(), d1), M2 = moment(m2, d2), MX = 30;
      // two curved arrows round the fulcrum: the left side turns the plank anticlockwise, the right side clockwise
      const R = 118, top = -Math.PI / 2, gap = 0.06;
      const turn = (M: number, side: -1 | 1, col: string, label: string) => {
        const span = 0.2 + 0.95 * Math.min(1, M / MX), a0 = top + side * gap, a1 = a0 + side * span;
        ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(CX, PY, R, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke();
        const ex = CX + R * Math.cos(a1), ey = PY + R * Math.sin(a1), tx = -Math.sin(a1) * side, ty = Math.cos(a1) * side;
        kit.arrow(ctx, ex - tx * 10, ey - ty * 10, ex + tx * 4, ey + ty * 4, col, 3, 11);
        kit.txt(ctx, label, CX + side * 150, PY - R - 14, { size: 13, weight: 600, color: col, align: side < 0 ? 'right' : 'left' });
      };
      turn(mode ? MX * 0.25 : M1, -1, mode ? D.violet : '#c0504d', mode ? 'M₁ = ?' : `M₁ = m₁gd₁ = ${c.n(M1, 2)} ${c.t('Н·м', 'N·m')}`);
      turn(M2, 1, '#4f7cc9', `M₂ = m₂gd₂ = ${c.n(M2, 2)} ${c.t('Н·м', 'N·m')}`);
      kit.txt(ctx, `d₁ = ${c.n(d1, 1)} ${S.m}`, 60, 40, { size: 14, align: 'left' });
      kit.txt(ctx, `d₂ = ${c.n(d2, 1)} ${S.m}`, 840, 40, { size: 14, align: 'right' });
      kit.txt(ctx, `g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, CX, 40, { size: 13, color: D.mute });
      if (free) kit.txt(ctx, S.state[dir() + 1], CX, 70, { size: 14, weight: 600, color: dir() ? D.red : D.green });
    });
    c.msg.say(S.start);
  },
});
