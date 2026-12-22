/** 8.2-4 Rate of evaporation: a dish of liquid on a balance; change one factor at a time. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { mark } from '../_lib/QA-P';
import { LIQUIDS, rate, dishArea } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Сұйықтың булану жылдамдығының сұйықтың тегіне, температурасына, бетінің ауданына, желге және ауаның ылғалдылығына тәуелділігін зерттеу.',
    equipment: ['Электронды таразы', 'Әртүрлі диаметрлі Петри табақшалары', 'Су және спирт', 'Жылытқыш төсеніш (термостат)', 'Желдеткіш', 'Гигрометр', 'Секундомер'],
    theory: [
      'Булану — сұйықтың бетінен молекулалардың ұшып шығуы. Бетінен тек ең шапшаң молекулалар ғана ұшып шыға алады, сондықтан буланғанда сұйық суиды.',
      'Булану жылдамдығы — уақыт бірлігінде буланған сұйықтың массасы: $$v = {Δm}/{τ}$$',
      'Булану жылдамдығы сұйықтың тегіне (молекулалардың тартылысына), температурасына, бетінің ауданына, сұйық үстіндегі ауаның қозғалысына және ауадағы будың мөлшеріне тәуелді. Ауадағы бу көп болса, молекулалардың біразы сұйыққа қайта оралады.',
    ],
    steps: [
      'Бастапқы жағдай: су, $20$ °C, табақшаның диаметрі $9$ см, жел жоқ, ылғалдылық $50\\%$. Таразының көрсетуін $m_1$ оқып, енгізіңіз де, «Бастау» батырмасын басыңыз.',
      'Таразы көрсетуінің азаюын бақылаңыз. $10$ мин өткенде секундомер тоқтайды: таразының көрсетуін $m_2$ оқып, енгізіңіз де, «Кестеге жазу» батырмасын басыңыз. Буланған масса $Δm = m_1 - m_2$ мен булану жылдамдығы есептеледі.',
      'Тек бір факторды өзгертіп, тәжірибені қайталаңыз: сұйықтың тегін, температурасын, ауданын, жел жылдамдығын, ылғалдылықты.',
      'Әр фактордың әсерін кестедегі нәтижелерді салыстырып анықтаңыз.',
    ],
    questions: [
      'Қай сұйық тезірек буланды? Неге?',
      'Неге дымқыл киім желді күні тез кебеді?',
      'Неге жаңбыр алдында (ылғалдылық жоғары) кір нашар кебеді?',
      'Неге ыстық шайды табақшаға құйса, ол тезірек суиды?',
    ],
  },
  en: {
    aim: 'To find out how the rate of evaporation depends on the kind of liquid, its temperature, its surface area, the wind and the humidity of the air.',
    equipment: ['An electronic balance', 'Petri dishes of different diameters', 'Water and alcohol', 'A heating pad with a thermostat', 'A fan', 'A hygrometer', 'A stopwatch'],
    theory: [
      'Evaporation is the escape of molecules from the surface of a liquid. Only the fastest molecules can escape, so a liquid cools as it evaporates.',
      'The rate of evaporation is the mass of liquid that evaporates per unit time: $$v = {Δm}/{τ}$$',
      'The rate depends on the kind of liquid (how strongly its molecules attract), its temperature, its surface area, the movement of the air above it and how much vapour is already in the air. If the air holds much vapour, some molecules return to the liquid.',
    ],
    steps: [
      'Starting set-up: water, $20$ °C, a $9$ cm dish, no wind, humidity $50\\%$. Read the balance $m_1$, type it in and press "Start".',
      'Watch the balance reading fall. After $10$ min the stopwatch stops: read the balance $m_2$, type it in and press "Record in the table". The evaporated mass $Δm = m_1 - m_2$ and the rate are worked out.',
      'Change only one factor and repeat: the liquid, its temperature, the area, the wind speed or the humidity.',
      'Compare the results in the table to find the effect of each factor.',
    ],
    questions: [
      'Which liquid evaporated faster? Why?',
      'Why does wet washing dry quickly on a windy day?',
      'Why does washing dry badly before rain, when the humidity is high?',
      'Why does hot tea cool faster when it is poured into a saucer?',
    ],
  },
};

const W = 900, H = 440, FLOOR = 400, RUN = 600, SPEED = 30, M0 = 30; // s, model s per real s, g of liquid
const DIAMS = [5, 9, 14];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { m1: 'Бастапқы көрсетуі m₁', m2: 'Соңғы көрсетуі m₂', read: 'Секундомер тоқтады. Таразының көрсетуін m₂ оқып, кестеге жазыңыз.', need: 'Алдымен тәжірибені соңына дейін жүргізіңіз.', needAll: 'Таразының екі көрсетуін де енгізіңіз: m₁ және m₂.', ok: (r: string) => `Дұрыс оқылды! Булану жылдамдығы ${r} г/сағ.`, bad: (v: string) => `Қате оқылды: ${v}.`, sw: 'Секундомер', balance: 'Таразы', pad: 'жылытқыш', scene: 'Таразыдағы сұйығы бар табақша, жылытқыш, желдеткіш және гигрометр', liq: 'Сұйық', t: 'Сұйықтың температурасы', d: 'Табақшаның диаметрі', v: 'Жел жылдамдығы', phi: 'Ауаның ылғалдылығы', cm: 'см', ms: 'м/с', go: 'Бастау', ready: 'Бір факторды таңдап, «Бастау» батырмасын басыңыз.', running: 'Булану жүріп жатыр…', done: (m: string) => `${m} г буланды. Нәтиже кестеге жазылды.`, dry: 'Табақша кеуіп қалды!', col: { n: '№', l: 'Сұйық', t: 't, °C', S: 'S, см²', v: 'v, м/с', phi: 'φ, %', tau: 'τ, мин', dm: 'Δm, г', r: 'Δm/τ, г/сағ' }, chart: 'Буланған массаның уақытқа тәуелділігі', fan: 'желдеткіш', hyg: 'гигрометр', room: 'бөлме 20 °C', g: 'г', min: 'мин' },
      { m1: 'Starting reading m₁', m2: 'Final reading m₂', read: 'The stopwatch has stopped. Read the balance m₂ and record it.', need: 'First run the experiment to the end.', needAll: 'Type in both balance readings: m₁ and m₂.', ok: (r: string) => `Read correctly! Evaporation rate ${r} g/h.`, bad: (v: string) => `Misread: ${v}.`, sw: 'Stopwatch', balance: 'Balance', pad: 'heating pad', scene: 'A dish of liquid on a balance, a heating pad, a fan and a hygrometer', liq: 'Liquid', t: 'Liquid temperature', d: 'Dish diameter', v: 'Wind speed', phi: 'Air humidity', cm: 'cm', ms: 'm/s', go: 'Start', ready: 'Change one factor and press "Start".', running: 'The liquid is evaporating…', done: (m: string) => `${m} g evaporated. The result is in the table.`, dry: 'The dish has dried out!', col: { n: 'No.', l: 'Liquid', t: 't, °C', S: 'S, cm²', v: 'v, m/s', phi: 'φ, %', tau: 'τ, min', dm: 'Δm, g', r: 'Δm/τ, g/h' }, chart: 'Evaporated mass against time', fan: 'fan', hyg: 'hygrometer', room: 'room 20 °C', g: 'g', min: 'min' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let li = 0, tl = 20, di = 1, v = 0, phi = 50, tau = 0, lost = 0, run = false, over = false, runs = 0, spin = 0, dish = 120;
    const parts: { x: number; y: number; vy: number }[] = [];
    let ser = { name: '', color: D.ac, points: [] as [number, number][] };
    const r = () => rate(LIQUIDS[li], dishArea(DIAMS[di] / 100), tl, v, phi / 100) * 1000; // g/s
    const shown = () => Math.round((dish + M0 - lost) * 100) / 100;
    let m1True = 0;
    const lock = (on: boolean) => { for (const x of [lSel, tS, dSel, vS, pS]) x.setDisabled(on); };
    const reset = () => { run = false; over = false; tau = 0; lost = 0; dish = kit.rand(110, 130, 0.01); goB.disabled = false; lock(false); m1E.clear(); m2E.clear(); c.msg.say(S.ready); };
    const lSel = c.select<string>({ label: S.liq, options: LIQUIDS.map((l, i) => ({ value: String(i), text: l[c.lang] })), value: '0', onChange: (x) => { li = Number(x); reset(); } });
    const tS = c.slider({ label: S.t, unit: '°C', min: 20, max: 60, step: 5, value: tl, onInput: (x) => { tl = x; reset(); } });
    const dSel = c.select<string>({ label: S.d, options: DIAMS.map((d, i) => ({ value: String(i), text: `${d} ${S.cm}` })), value: '1', onChange: (x) => { di = Number(x); reset(); } });
    const vS = c.slider({ label: S.v, unit: S.ms, min: 0, max: 3, step: 0.5, value: v, onInput: (x) => { v = x; reset(); } });
    const pS = c.slider({ label: S.phi, unit: '%', min: 20, max: 90, step: 10, value: phi, onInput: (x) => { phi = x; reset(); } });
    const goB = c.button(S.go, () => {
      if (run) return;
      if (over) reset();
      m1True = shown(); tau = 0; lost = 0; run = true; goB.disabled = true; lock(true); c.msg.say(S.running);
      ser = chart.add({ name: `${runs + 1}`, color: [D.ac, D.orange, D.green, D.violet, D.red][runs++ % 5], points: [[0, 0]] });
    }, 'pri');
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    const m1E = c.entry({ label: S.m1, unit: S.g }), m2E = c.entry({ label: S.m2, unit: S.g });
    type Row = { l: number; t: number; S: number; v: number; phi: number; tau: number; m1: number; m2: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!over) { c.msg.say(S.need); return; }
      const a = m1E.read(), b = m2E.read();
      if (a === null || b === null) { c.msg.say(S.needAll); return; }
      const ok1 = Math.abs(a - m1True) <= 0.006 + kit.slack(m1True), ok2 = Math.abs(b - shown()) <= 0.006 + kit.slack(shown());
      table.add({ l: li, t: tl, S: dishArea(DIAMS[di] / 100) * 1e4, v, phi, tau, m1: a, m2: b, ok: ok1 && ok2 });
      const bad = [ok1 ? '' : `m₁ = ${c.n(m1True, 2)} ${S.g}`, ok2 ? '' : `m₂ = ${c.n(shown(), 2)} ${S.g}`].filter(Boolean).join(', ');
      c.msg.say(bad ? S.bad(bad) : S.ok(c.n(((a - b) / tau) * 3600, 2)));
      c.result({ liquid: LIQUIDS[li].id, t_C: tl, d_cm: DIAMS[di], v_ms: v, phi: phi, tau_min: Math.round(tau / 6) / 10, m1_g: a, m2_g: b });
      over = false; lock(false);
    }, 'pri');
    c.panel(c.group('', lSel.el, tS.el, dSel.el), c.group('', vS.el, pS.el, c.acts(goB, resB)), c.group('', m1E.el, m2E.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (x) => LIQUIDS[x.l][c.lang] },
      { head: S.col.t, cell: (x) => c.n(x.t, 0) },
      { head: S.col.S, cell: (x) => c.n(x.S, 0) },
      { head: S.col.v, cell: (x) => c.n(x.v, 1) },
      { head: S.col.phi, cell: (x) => c.n(x.phi, 0) },
      { head: S.col.tau, cell: (x) => c.n(x.tau / 60, 1) },
      { head: 'm₁, ' + S.g, cell: (x) => c.n(x.m1, 2) },
      { head: 'm₂, ' + S.g, cell: (x) => c.n(x.m2, 2) },
      { head: S.col.dm, cell: (x) => c.n(x.m1 - x.m2, 2) },
      { head: S.col.r, cell: (x) => c.n(((x.m1 - x.m2) / x.tau) * 3600, 2) },
      { head: c.t('Тексеру', 'Check'), cell: (x) => mark(x.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('τ, мин', 'τ, min'), yLabel: c.t('Δm, г', 'Δm, g'), x: [0, RUN / 60], y: [0, 1], autoY: true, legend: true });

    const BX = 480, PAD = 334, FAN = { x: 110, y: 238, r: 58 };
    c.view3d(() => ({ liq: LIQUIDS[li], tl, d: DIAMS[di], v, phi, tau, m: shown(), run, over, spin }));
    c.loop((dt, T) => {
      if (run) {
        const h = Math.min(dt * SPEED, RUN - tau);
        lost = Math.min(M0, lost + r() * h); tau += h;
        ser.points.push([tau / 60, lost]); chart.draw();
        if (tau >= RUN - 1e-9 || lost >= M0) {
          run = false; over = true; goB.disabled = false;
          c.msg.say((lost >= M0 ? S.dry + ' ' : '') + S.read);
        }
      }
      // molecules leaving the surface, more when evaporation is faster
      const dw = DIAMS[di] * 18, top = PAD - 2;
      if (M0 - lost > 0.01 && Math.random() < Math.min(1, dt * (2 + 3000 * r()))) parts.push({ x: BX - dw / 2 + Math.random() * dw, y: top - 10, vy: 30 + Math.random() * 30 });
      for (const p of parts) { p.y -= p.vy * dt; p.x += v * 40 * dt; }
      for (let i = parts.length - 1; i >= 0; i--) if (parts[i].y < 40 || parts[i].x > 690) parts.splice(i, 1);
      if (parts.length > 140) parts.splice(0, parts.length - 140);
      spin += dt * v * 8;
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      // balance, heating pad, dish of liquid
      A.balance(ctx, BX, 360, c.n(shown(), 2), S.g, 300);
      kit.box(ctx, BX - dw / 2 - 14, PAD, dw + 28, 14, `rgba(230,90,60,${0.25 + 0.6 * (tl - 20) / 40})`, D.line, 3);
      kit.txt(ctx, `${S.pad}: ${tl} °C`, BX + dw / 2 + 22, PAD + 7, { size: 12, color: D.red, align: 'left' });
      const depth = 4 + 10 * (M0 - lost) / M0;
      ctx.fillStyle = li === 0 ? 'rgba(126,186,236,0.8)' : 'rgba(200,220,240,0.7)';
      ctx.fillRect(BX - dw / 2, PAD - 1 - depth, dw, depth);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(BX - dw / 2 - 5, PAD - 20); ctx.lineTo(BX - dw / 2, PAD - 1); ctx.lineTo(BX + dw / 2, PAD - 1); ctx.lineTo(BX + dw / 2 + 5, PAD - 20); ctx.stroke();
      for (const p of parts) kit.circle(ctx, p.x, p.y, 2.6, li === 0 ? '#4c8bd6' : D.violet, null);
      // fan on a stand, wind towards the dish
      kit.box(ctx, FAN.x - 34, FLOOR - 10, 68, 10, '#9aa1ad', D.metalDark, 3);
      kit.line(ctx, FAN.x, FLOOR - 10, FAN.x, FAN.y + FAN.r, D.metalDark, 8);
      kit.circle(ctx, FAN.x, FAN.y, FAN.r, '#f2f3f6', D.line, 2);
      for (let k = 0; k < 3; k++) { const a = spin + (k * 2 * Math.PI) / 3; ctx.fillStyle = '#b9c2d0'; ctx.beginPath(); ctx.ellipse(FAN.x + 27 * Math.cos(a), FAN.y + 27 * Math.sin(a), 25, 10, a, 0, Math.PI * 2); ctx.fill(); }
      kit.circle(ctx, FAN.x, FAN.y, 7, D.metalDark, null);
      for (let r2 = 30; r2 < FAN.r; r2 += 12) { ctx.strokeStyle = 'rgba(98,101,111,0.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(FAN.x, FAN.y, r2, 0, Math.PI * 2); ctx.stroke(); }
      kit.txt(ctx, `${S.fan}: ${c.n(v, 1)} ${S.ms}`, FAN.x, FAN.y - FAN.r - 16, { size: 12, weight: 600 });
      for (let k = 0; k < Math.round(v * 2); k++) { const y = 210 + k * 18, x0 = 190 + ((T * 70 + k * 23) % 90); kit.arrow(ctx, x0, y, x0 + 50, y + 8, D.mute, 1.5, 7); }
      // hygrometer and stopwatch
      kit.box(ctx, 720, 40, 150, 92, '#fafbfc', D.line, 8);
      kit.txt(ctx, S.hyg, 795, 60, { size: 12, color: D.mute });
      kit.txt(ctx, `φ = ${phi} %`, 795, 88, { size: 20, weight: 600, color: D.ac });
      kit.txt(ctx, S.room, 795, 114, { size: 12, color: D.mute });
      kit.txt(ctx, S.sw, 795, 154, { size: 12, color: D.mute });
      kit.box(ctx, 720, 166, 150, 56, '#22303a', null, 6);
      const mm = Math.floor(tau / 60), ss = Math.floor(tau % 60);
      kit.txt(ctx, `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, 795, 194, { size: 26, weight: 600, color: run ? '#ffb4a6' : '#7ef2a8' });
      kit.txt(ctx, S.balance, BX, FLOOR + 16, { size: 12, color: D.mute });
    });
    reset();
  },
});
