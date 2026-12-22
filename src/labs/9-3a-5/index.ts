/** 9.3A-5 Conservation and transformation of energy: a skater rolling in a bowl, with and without friction. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { G, L, HB, height, slope, step, startX, potential, kinetic } from './physics';
import { zoomScale } from '../_lib/QA-M';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Дененің потенциалдық және кинетикалық энергияларының бір-біріне айналуын зерттеп, толық механикалық энергияның сақталу заңын тексеру.',
    equipment: ['Ойыс жол (рампа)', 'Скейтбордшы', 'Биіктік өлшейтін метрлік сызғыш', 'Жылдамдық датчигі'],
    theory: [
      'Жер бетінен $h$ биіктіктегі дененің потенциалдық энергиясы: $E_p = mgh$. Қозғалыстағы дененің кинетикалық энергиясы: $$E_k = {m v^2}/2$$',
      'Үйкеліс жоқ болса, толық механикалық энергия сақталады: $$E = E_p + E_k = "const"$$ Дене төмен түскенде потенциалдық энергия кинетикалық энергияға айналады, жоғары көтерілгенде — керісінше.',
      'Үйкеліс болса, механикалық энергияның бір бөлігі ішкі (жылу) энергияға $Q$ айналады, бірақ толық энергия сақталады: $E_0 = E_p + E_k + Q$.',
    ],
    steps: [
      'Скейтбордшының массасын, бастапқы биіктікті $h_0$ таңдаңыз, үйкелісті алып тастаңыз.',
      '«Бастау» батырмасын басыңыз да, бірнеше рет «Кідірту» арқылы қозғалысты тоқтатыңыз.',
      'Әр кідірісте сызғыштан биіктікті $h$, датчиктен жылдамдықты $v$ оқып, жазыңыз. Кестеде $E_p$, $E_k$ және олардың қосындысы есептеледі.',
      'Үйкелісті қосып, тәжірибені қайталаңыз. Энергия диаграммасын бақылаңыз.',
    ],
    questions: [
      'Үйкеліс жоқта $E_p + E_k$ қосындысы әр нүктеде қандай болды?',
      'Скейтбордшының жылдамдығы қай нүктеде ең үлкен? Неге?',
      'Үйкеліс болғанда механикалық энергия қайда кетеді?',
      'Скейтбордшының ең төменгі нүктедегі жылдамдығы массасына тәуелді ме?',
    ],
  },
  en: {
    aim: 'To study how potential and kinetic energy change into each other and to check the conservation of total mechanical energy.',
    equipment: ['A curved ramp (bowl)', 'A skateboarder', 'A metre stick for heights', 'A speed sensor'],
    theory: [
      'A body at height $h$ above the ground has potential energy $E_p = mgh$. A moving body has kinetic energy $$E_k = {m v^2}/2$$',
      'Without friction the total mechanical energy is kept: $$E = E_p + E_k = "const"$$ Going down, potential energy turns into kinetic energy; going up, the other way round.',
      'With friction part of the mechanical energy turns into internal (thermal) energy $Q$, but the total energy is kept: $E_0 = E_p + E_k + Q$.',
    ],
    steps: [
      'Choose the mass of the skater and the starting height $h_0$; switch friction off.',
      'Press "Start", then press "Pause" several times to stop the motion.',
      'At each pause read the height $h$ on the metre stick and the speed $v$ on the sensor and enter them. The table works out $E_p$, $E_k$ and their sum.',
      'Switch friction on and repeat. Watch the energy diagram.',
    ],
    questions: [
      'Without friction, what was $E_p + E_k$ at different points?',
      'Where is the skater fastest? Why?',
      'With friction, where does the mechanical energy go?',
      'Does the speed of the skater at the lowest point depend on the mass?',
    ],
  },
};

const W = 900, H = 470, CX = 330, BOT = 410, PXM = 50, MUS = [0, 0.04, 0.12];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ойыс жолдағы скейтбордшы, метрлік сызғыш, жылдамдық датчигі және энергия диаграммасы', h0: 'Бастапқы биіктік h₀', m: 'Масса', mu: 'Үйкеліс', mus: ['жоқ', 'аз', 'көп'], go: 'Бастау', pause: 'Кідірту', back: 'Қайта бастау', h: 'Биіктік h', v: 'Жылдамдық v', need: 'Қозғалысты кідіртіп, h пен v мәндерін жазыңыз.', ok: 'Дұрыс!', bad: (h: string, v: string) => `Қате. h = ${h} м, v = ${v} м/с.`, zoom: 'Сызғыш', heat: 'Q', speed: 'Жылдамдық датчигі', diag: 'Энергия диаграммасы', read: 'Кідіртілді: h мен v оқыңыз', moving: 'Қозғалыс жүріп жатыр', ready: '«Бастау» басыңыз', col: { n: '№', m: 'm, кг', mu: 'Үйкеліс', h: 'h, м', v: 'v, м/с', Ep: 'Ep, Дж', Ek: 'Ek, Дж', E: 'Ep + Ek, Дж', ch: 'Тексеру' }, chart: 'Энергияның биіктікке тәуелділігі' },
      { scene: 'A skater in a bowl, a metre stick, a speed sensor and an energy diagram', h0: 'Start height h₀', m: 'Mass', mu: 'Friction', mus: ['none', 'little', 'a lot'], go: 'Start', pause: 'Pause', back: 'Start again', h: 'Height h', v: 'Speed v', need: 'Pause the motion, then enter h and v.', ok: 'Correct!', bad: (h: string, v: string) => `Wrong. h = ${h} m, v = ${v} m/s.`, zoom: 'Stick', heat: 'Q', speed: 'Speed sensor', diag: 'Energy diagram', read: 'Paused: read h and v', moving: 'Moving', ready: 'Press “Start”', col: { n: 'No.', m: 'm, kg', mu: 'Friction', h: 'h, m', v: 'v, m/s', Ep: 'Ep, J', Ek: 'Ek, J', E: 'Ep + Ek, J', ch: 'Check' }, chart: 'Energy against height' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, J = c.t('Дж', 'J');
    let h0 = 4, m = 60, mi = 0, s = { x: startX(4), vs: 0 }, running = false, started = false;
    const reset = () => { s = { x: startX(h0), vs: 0 }; running = false; started = false; goB.textContent = S.go; hE.clear(); vE.clear(); };
    const hS = c.slider({ label: S.h0, unit: c.t('м', 'm'), min: 1, max: 5, step: 0.5, value: h0, onInput: (q) => { h0 = q; reset(); } });
    const mSel = c.select<string>({ label: S.m, options: [40, 60, 80].map((q) => ({ value: String(q), text: `${q} ${c.t('кг', 'kg')}` })), value: '60', onChange: (q) => { m = Number(q); reset(); } });
    const muSel = c.select<string>({ label: S.mu, options: MUS.map((_, i) => ({ value: String(i), text: S.mus[i] })), value: '0', onChange: (q) => { mi = Number(q); reset(); } });
    const goB = c.button(S.go, () => { running = !running; started = true; goB.textContent = running ? S.pause : S.go; });
    const backB = c.button(S.back, () => reset());
    const hE = c.entry({ label: S.h, unit: c.t('м', 'm') }), vE = c.entry({ label: S.v, unit: c.t('м/с', 'm/s') });
    type Row = { m: number; mi: number; h: number; v: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = hE.read(), b = vE.read();
      if (a === null || b === null || running || !started) { c.msg.say(S.need); return; }
      const ht = height(s.x), vt = Math.abs(s.vs), ok = Math.abs(a - ht) <= 0.05 + 1e-9 + kit.slack(ht) && Math.abs(b - vt) <= 0.06 + kit.slack(vt);
      table.add({ m, mi, h: a, v: b, ok });
      sEp.points.push([a, potential(m, a)]); sEk.points.push([a, kinetic(m, b)]); sE.points.push([a, potential(m, a) + kinetic(m, b)]);
      for (const q of [sEp, sEk, sE]) q.points.sort((p, r) => p[0] - r[0]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(ht, 2), c.n(vt, 1)));
      c.result({ m, friction: MUS[mi], h: a, v: b });
    }, 'pri');
    c.panel(c.group('', hS.el, mSel.el, muSel.el, c.acts(goB, backB)), c.group('', hE.el, vE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => String(r.m) },
      { head: S.col.mu, cell: (r) => S.mus[r.mi] },
      { head: S.col.h, cell: (r) => c.n(r.h, 1) },
      { head: S.col.v, cell: (r) => c.n(r.v, 1) },
      { head: S.col.Ep, cell: (r) => c.n(potential(r.m, r.h), 0) },
      { head: S.col.Ek, cell: (r) => c.n(kinetic(r.m, r.v), 0) },
      { head: S.col.E, cell: (r) => c.n(potential(r.m, r.h) + kinetic(r.m, r.v), 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('h, м', 'h, m'), yLabel: c.t('E, Дж', 'E, J'), x: [0, 5], y: [0, 2000], autoY: true, legend: true });
    const sEp = chart.add({ name: 'Ep', color: '#2f6fdf', points: [], dots: true });
    const sEk = chart.add({ name: 'Ek', color: '#e8590c', points: [], dots: true });
    const sE = chart.add({ name: 'Ep + Ek', color: D.ink, points: [], dots: true });
    chart.draw();

    const P = (x: number) => [CX + x * PXM, BOT - height(x) * PXM] as const;
    const stick = () => {
      kit.box(ctx, 26, BOT - HB * PXM - 12, 36, HB * PXM + 24, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: 30, y: BOT, from: 0, to: HB, px: PXM, minor: 0.1, major: 1, vertical: true, side: 1, tick: 10, size: 11 });
    };
    c.view3d(() => ({ h0, m, mi, x: s.x, vs: s.vs, running, started }));
    c.loop((dt) => {
      if (running) step(s, dt, MUS[mi]);
      const h = height(s.x), v = Math.abs(s.vs), E0 = potential(m, h0), Ep = potential(m, h), Ek = kinetic(m, v);
      st.begin();
      // the bowl
      ctx.fillStyle = D.sand; ctx.beginPath(); ctx.moveTo(CX - L * PXM, BOT + 30);
      for (let x = -L; x <= L + 1e-9; x += 0.1) ctx.lineTo(...P(x));
      ctx.lineTo(CX + L * PXM, BOT + 30); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = D.line; ctx.lineWidth = 3; ctx.beginPath();
      for (let x = -L; x <= L + 1e-9; x += 0.1) { const [px, py] = P(x); x === -L ? ctx.moveTo(px, py) : ctx.lineTo(px, py); }
      ctx.stroke();
      stick();
      kit.txt(ctx, c.t('h, м', 'h, m'), 44, BOT - HB * PXM - 24, { size: 11, color: D.mute });
      kit.line(ctx, 62, BOT - h0 * PXM, CX + startX(h0) * PXM, BOT - h0 * PXM, D.mute, 1, [2, 4]);
      // the skater, standing across the track
      const [px, py] = P(s.x), ang = Math.atan(slope(s.x));
      ctx.save(); ctx.translate(px, py); ctx.rotate(ang);
      kit.line(ctx, -16, -4, 16, -4, D.ink, 3); kit.circle(ctx, -10, -1, 3, D.ink, null); kit.circle(ctx, 10, -1, 3, D.ink, null);
      kit.box(ctx, -6, -36, 12, 30, '#2f6fdf', null, 4); kit.circle(ctx, 0, -44, 8, '#f0c8a8', D.line, 1);
      ctx.restore();
      const paused = !running && started;
      if (paused) kit.line(ctx, 62, py, px - 10, py, D.ac, 1, [4, 3]);
      zoomScale(ctx, [700, 300, 74, 150], { value: h, span: 1.2, minor: 0.1, major: 1, every: 0.5, vertical: true, reverse: true, fmt: (q) => c.n(q, 1), unit: c.t('м', 'm'), label: S.zoom, spot: paused ? [22, py - 14, 46, 28] : undefined, min: 0, max: HB, fill: '#f3e3b9' });
      E.lcd(ctx, 840, 345, 104, `${c.n(v, 1)} ${c.t('м/с', 'm/s')}`, { label: S.speed });
      kit.txtWrap(ctx, paused ? S.read : running ? S.moving : S.ready, 840, 384, 104, { size: 11, color: paused ? D.green : D.mute, align: 'center' });
      // energy diagram
      const k = 168 / E0, base = 212;
      kit.box(ctx, 690, 20, 200, 232, '#fff', D.rule, 6);
      kit.txt(ctx, S.diag, 790, 34, { size: 11, color: D.mute });
      E.bar(ctx, 705, base, 34, Ep, k, '#2f6fdf', 'Ep');
      E.bar(ctx, 750, base, 34, Ek, k, '#e8590c', 'Ek');
      E.bar(ctx, 795, base, 34, Math.max(0, E0 - Ep - Ek), k, D.red, S.heat);
      E.bar(ctx, 840, base, 34, E0, k, D.green, 'E₀');
      kit.txt(ctx, `E₀ = ${c.n(E0, 0)} ${J}`, 790, 240, { size: 12, color: D.mute });
      kit.txt(ctx, `m = ${m} ${c.t('кг', 'kg')},  g = ${c.n(G, 1)} ${c.t('Н/кг', 'N/kg')}`, 690, 272, { size: 12, align: 'left' });
    });
    c.msg.say(c.t('Биіктікті таңдап, «Бастау» батырмасын басыңыз.', 'Choose the height and press "Start".'));
  },
});
