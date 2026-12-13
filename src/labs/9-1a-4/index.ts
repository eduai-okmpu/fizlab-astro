/** 9.1A-4 Relativity of motion: a boat crosses a river, seen from the bank and from a raft drifting with the water. */
import * as kit from '../../kit';
import { WIDTH, bankVelocity, crossTime, drift, bankSpeed, straightHeading } from './physics';
import { lcd, mark } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Қозғалыстың салыстырмалылығын зерттеу: өзеннен өткен қайықтың жағамен және сумен салыстырғандағы қозғалысын салыстыру, жылдамдықтарды қосу заңын тексеру.',
    equipment: ['Өзен моделі (ені $60$ м)', 'Қайық', 'Сал (сумен бірге ағатын санақ жүйесі)', 'Жағадағы сызғыш', 'Секундомер'],
    theory: [
      'Дененің траекториясы, жылдамдығы және орын ауыстыруы санақ жүйесіне тәуелді. Бұл — қозғалыстың салыстырмалылығы.',
      'Жылдамдықтарды қосудың классикалық заңы: қайықтың жағаға қатысты жылдамдығы оның суға қатысты жылдамдығы $u$ мен ағыс жылдамдығының $v$ векторлық қосындысына тең.',
      'Қайық ағысқа перпендикуляр жүзсе: $$t = d/u, x = vt, v_"ж" = √{u^2 + v^2}$$ Мұндағы $x$ — қайықтың ағыспен ығысуы.',
    ],
    steps: [
      'Қайықтың суға қатысты жылдамдығын $u$, ағыс жылдамдығын $v$ және бағыт бұрышын $θ$ таңдаңыз.',
      '«Жүзу» батырмасын басыңыз. Қайық қарсы жағаға жеткенде, өту уақытын $t$ секундомерден, ығысуды $x$ жағадағы сызғыштан оқыңыз.',
      'Мәндерді енгізіп, кестеге жазыңыз. Кестеде жағаға қатысты жылдамдық $v_"ж" = {√{d^2 + x^2}}/t$ есептеледі.',
      'Санақ жүйесін «Сал» етіп ауыстырып, траекторияны салыстырыңыз. Қайық тура қарсы жағаға жетуі үшін бұрышты табыңыз.',
    ],
    questions: [
      'Салдағы бақылаушыға қайықтың траекториясы қандай болып көрінеді? Ал жағадағы бақылаушыға?',
      'Ағыс жылдамдығы өту уақытына әсер ете ме? Неге?',
      'Қайық тура қарсы жағаға жетуі үшін қандай бұрышпен жүзу керек? $u < v$ болса, бұл мүмкін бе?',
    ],
  },
  en: {
    aim: 'To study the relativity of motion: compare how a boat crossing a river moves relative to the bank and to the water, and check the law of adding velocities.',
    equipment: ['A river model ($60$ m wide)', 'A boat', 'A raft (a frame of reference drifting with the water)', 'A ruler along the bank', 'A stopwatch'],
    theory: [
      'The path, the velocity and the displacement of a body depend on the frame of reference. This is the relativity of motion.',
      'The classical law of adding velocities: the boat’s velocity relative to the bank is the vector sum of its velocity relative to the water $u$ and the velocity of the current $v$.',
      'If the boat heads straight across: $$t = d/u, x = vt, v_"b" = √{u^2 + v^2}$$ where $x$ is how far the current carries the boat downstream.',
    ],
    steps: [
      'Choose the boat’s speed relative to the water $u$, the speed of the current $v$ and the heading angle $θ$.',
      'Press "Sail". When the boat reaches the far bank, read the crossing time $t$ on the stopwatch and the drift $x$ on the ruler along the bank.',
      'Enter the values and record them. The table works out the speed relative to the bank $v_"b" = {√{d^2 + x^2}}/t$.',
      'Switch the frame to "Raft" and compare the paths. Find the angle at which the boat lands straight across.',
    ],
    questions: [
      'What does the boat’s path look like to an observer on the raft? And to one on the bank?',
      'Does the speed of the current change the crossing time? Why?',
      'At what angle must the boat head to land straight across? Is it possible if $u < v$?',
    ],
  },
};

const W = 900, H = 440, PX = 3, AX = 220, BOT = 320, TOP = BOT - WIDTH * PX;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Өзен, қайық, сал, жағадағы сызғыш және секундомер', u: 'Қайық жылдамдығы (суға қатысты) u', v: 'Ағыс жылдамдығы v', th: 'Ағысқа қарсы бұрыш θ', fr: 'Санақ жүйесі', frames: { bank: 'Жаға', raft: 'Сал' }, go: 'Жүзу', back: 'Қайтару', x: 'Ығысу x', t: 'Өту уақыты t', need: 'Қайық қарсы жағаға жеткен соң x пен t мәндерін енгізіңіз.', ok: 'Дұрыс!', bad: (x: string, t: string) => `Қате. x = ${x} м, t = ${t} с.`, zoom: 'Ұлғайтқыш', col: { n: '№', u: 'u, м/с', v: 'v, м/с', th: 'θ, °', t: 't, с', x: 'x, м', vb: 'vж, м/с', vf: '|u⃗ + v⃗|, м/с', ch: 'Тексеру' }, chart: 'Ығысудың ағыс жылдамдығына тәуелділігі (θ = 0)', raft: 'сал', st: 'өту уақыты, с', m: 'м', straight: (a: string) => `Тура өту бұрышы: ${a}°`, never: 'Тура өту мүмкін емес: v > u', start: 'Жылдамдықтарды таңдап, «Жүзу» батырмасын басыңыз.' },
      { scene: 'A river, a boat, a raft, a ruler along the bank and a stopwatch', u: 'Boat speed (relative to water) u', v: 'Current speed v', th: 'Angle upstream θ', fr: 'Frame of reference', frames: { bank: 'Bank', raft: 'Raft' }, go: 'Sail', back: 'Bring back', x: 'Drift x', t: 'Crossing time t', need: 'When the boat lands, enter x and t.', ok: 'Correct!', bad: (x: string, t: string) => `Wrong. x = ${x} m, t = ${t} s.`, zoom: 'Magnifier', col: { n: 'No.', u: 'u, m/s', v: 'v, m/s', th: 'θ, °', t: 't, s', x: 'x, m', vb: 'vb, m/s', vf: '|u⃗ + v⃗|, m/s', ch: 'Check' }, chart: 'Drift against current speed (θ = 0)', raft: 'raft', st: 'crossing time, s', m: 'm', straight: (a: string) => `Straight-across angle: ${a}°`, never: 'Straight across is impossible: v > u', start: 'Choose the speeds and press "Sail".' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let u = 2, v = 1, th = 0, frame: 'bank' | 'raft' = 'bank', t = 0, sailing = false, done = false;
    const back = () => { t = 0; sailing = false; done = false; xE.clear(); tE.clear(); };
    const uS = c.slider({ label: S.u, unit: c.t('м/с', 'm/s'), min: 1, max: 3, step: 0.5, value: u, onInput: (x) => { u = x; back(); } });
    const vS = c.slider({ label: S.v, unit: c.t('м/с', 'm/s'), min: 0, max: 2.5, step: 0.5, value: v, onInput: (x) => { v = x; back(); } });
    const thS = c.slider({ label: S.th, unit: '°', min: 0, max: 40, step: 5, value: th, onInput: (x) => { th = x; back(); } });
    const fS = c.select<'bank' | 'raft'>({ label: S.fr, options: [{ value: 'bank', text: S.frames.bank }, { value: 'raft', text: S.frames.raft }], value: 'bank', onChange: (x) => { frame = x; } });
    const goB = c.button(S.go, () => { back(); sailing = true; });
    const bkB = c.button(S.back, back);
    const xE = c.entry({ label: S.x, unit: S.m });
    const tE = c.entry({ label: S.t, unit: c.t('с', 's') });
    type Row = { u: number; v: number; th: number; t: number; x: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const xv = xE.read(), tv = tE.read();
      if (!done || xv === null || tv === null) { c.msg.say(S.need); return; }
      const xt = drift(u, v, th), tt = crossTime(u, th), ok = Math.abs(xv - xt) <= 0.6 && Math.abs(tv - tt) <= 0.15;
      table.add({ u, v, th, t: tv, x: xv, ok });
      if (th === 0) { series[u * 2 - 2].points.push([v, xv]); series[u * 2 - 2].points.sort((a, b) => a[0] - b[0]); chart.draw(); }
      c.msg.say(ok ? S.ok : S.bad(c.n(xt, 1), c.n(tt, 1)));
      c.result({ u, v, theta: th, t: tv, x: xv });
    }, 'pri');
    c.panel(c.group('', uS.el, vS.el, thS.el, fS.el, c.acts(goB, bkB)), c.group('', xE.el, tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.u, cell: (r) => c.n(r.u, 1) },
      { head: S.col.v, cell: (r) => c.n(r.v, 1) },
      { head: S.col.th, cell: (r) => String(r.th) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
      { head: S.col.x, cell: (r) => c.n(r.x, 0) },
      { head: S.col.vb, cell: (r) => c.n(Math.hypot(WIDTH, r.x) / r.t, 2) },
      { head: S.col.vf, cell: (r) => c.n(bankSpeed(r.u, r.v, r.th), 2) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('v, м/с', 'v, m/s'), yLabel: c.t('x, м', 'x, m'), x: [0, 2.5], y: [0, 160], legend: true });
    const series = [1, 1.5, 2, 2.5, 3].map((uu, i) => chart.add({ name: `u = ${c.n(uu, 1)}`, color: ['#2f6fdf', '#2b8a3e', '#e8590c', '#9c36b5', '#0b7285'][i], points: [], dots: true }));

    const ruler = (sh: number) => {
      kit.box(ctx, AX - 66 * PX + sh, TOP - 26, 250 * PX, 24, '#f3e3b9', D.woodDark, 2);
      for (let m = -60; m <= 180; m++) {
        const X = AX + m * PX + sh, L = m % 10 === 0 ? 12 : m % 5 === 0 ? 8 : 4;
        kit.line(ctx, X, TOP - 2, X, TOP - 2 - L, D.ink, 0.8);
        if (m % 20 === 0) kit.txt(ctx, String(m), X, TOP - 19, { size: 9 });
      }
    };
    c.loop((dt) => {
      const T = crossTime(u, th);
      if (sailing) { t = Math.min(T, t + dt * 6); if (t >= T) { sailing = false; done = true; c.msg.say(c.t('Қайық жетті. x пен t мәндерін оқыңыз.', 'The boat has landed. Read x and t.')); } }
      const [vx, vy] = bankVelocity(u, v, th);
      const sh = frame === 'raft' ? -v * t * PX : 0; // in the raft frame the banks slide back
      st.begin();
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
      ctx.fillStyle = D.grass; ctx.fillRect(0, TOP - 60, W, 60); ctx.fillRect(0, BOT, W, 60);
      ctx.fillStyle = 'rgba(126,186,236,0.55)'; ctx.fillRect(0, TOP, W, BOT - TOP);
      const wsh = frame === 'raft' ? 0 : (v * t * PX) % 60;
      for (let y = TOP + 20; y < BOT; y += 36) for (let x = -60; x < W + 60; x += 60) { ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + wsh + (y % 72 ? 30 : 0), y); ctx.quadraticCurveTo(x + wsh + 10 + (y % 72 ? 30 : 0), y - 5, x + wsh + 20 + (y % 72 ? 30 : 0), y); ctx.stroke(); }
      ruler(sh);
      kit.circle(ctx, AX + sh, BOT + 6, 5, D.red, null); kit.txt(ctx, 'A', AX + sh, BOT + 22, { size: 12, weight: 600 });
      // the raft drifts with the water
      const rx = 90 + (frame === 'raft' ? 0 : v * t * PX);
      kit.box(ctx, rx - 20, BOT - 40, 40, 16, D.wood, D.woodDark, 2); kit.txt(ctx, S.raft, rx, BOT - 50, { size: 10, color: D.mute });
      // path of the boat in the chosen frame
      const relx = (q: number) => (frame === 'raft' ? -u * Math.sin((th * Math.PI) / 180) * q : vx * q);
      ctx.fillStyle = 'rgba(29,43,216,0.45)';
      for (let q = 0; q < t; q += T / 40) { ctx.beginPath(); ctx.arc(AX + relx(q) * PX, BOT - vy * q * PX, 2.5, 0, 7); ctx.fill(); }
      const bx = AX + relx(t) * PX, by = BOT - vy * t * PX;
      ctx.save(); ctx.translate(bx, by); ctx.rotate((-th * Math.PI) / 180);
      ctx.fillStyle = '#d64535'; ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(7, 4); ctx.lineTo(5, 12); ctx.lineTo(-5, 12); ctx.lineTo(-7, 4); ctx.closePath(); ctx.fill();
      ctx.restore();
      // velocity arrows
      const k = 18;
      kit.arrow(ctx, bx, by, bx - u * Math.sin((th * Math.PI) / 180) * k, by - u * Math.cos((th * Math.PI) / 180) * k, D.red, 2, 8);
      if (frame === 'bank') { kit.arrow(ctx, bx, by, bx + v * k, by, D.ac, 2, 8); kit.arrow(ctx, bx, by, bx + vx * k, by - vy * k, D.green, 2.5, 9); }
      ctx.restore();
      kit.txt(ctx, `u⃗`, 30, 30, { size: 13, color: D.red, weight: 600 }); kit.txt(ctx, c.t('қайық – су', 'boat – water'), 50, 30, { size: 11, align: 'left', color: D.mute });
      kit.txt(ctx, `v⃗`, 30, 48, { size: 13, color: D.ac, weight: 600 }); kit.txt(ctx, c.t('су – жаға', 'water – bank'), 50, 48, { size: 11, align: 'left', color: D.mute });
      kit.txt(ctx, `u⃗ + v⃗`, 170, 30, { size: 13, color: D.green, weight: 600 }); kit.txt(ctx, c.t('қайық – жаға', 'boat – bank'), 200, 30, { size: 11, align: 'left', color: D.mute });
      const a = straightHeading(u, v);
      kit.txt(ctx, Number.isFinite(a) ? S.straight(c.n(a, 1)) : S.never, 170, 48, { size: 11, align: 'left', color: D.mute });
      lcd(ctx, 820, 30, 100, c.n(Math.floor(t * 10) / 10, 1), 15);
      kit.txt(ctx, S.st, 820, 58, { size: 10, color: D.mute });
      if (done) {
        const lx = AX + drift(u, v, th) * PX + sh;
        kit.inset(ctx, [lx - 24, TOP - 30, 48, 36], [640, 340, 120, 90], () => { ruler(sh); kit.line(ctx, lx, TOP - 30, lx, TOP + 6, D.red, 0.8); }, S.zoom);
      }
    });
    c.msg.say(S.start);
  },
});
