/** 9.1A-4 Relativity of motion: a boat crosses a river, seen from the bank and from a raft drifting with the water. */
import * as kit from '../../kit';
import { WIDTH, bankVelocity, crossTime, drift, bankSpeed } from './physics';
import { lcd, mark } from '../_lib/D-mech';
import { magnifier } from '../_lib/QA-E';
import { floorTo, withinHalf } from '../_lib/QA-L';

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
      '«Жүзу» батырмасын басыңыз. Қайық қарсы жағаға жеткенде, өту уақытын $t$ секундомерден, ығысуды $x$ жағадағы сызғыштан (ұлғайтқыштағы қызыл сызық) оқыңыз. Сызғыштың нөлі A нүктесінің тура қарсысында.',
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
      'Press "Sail". When the boat reaches the far bank, read the crossing time $t$ on the stopwatch and the drift $x$ on the ruler along the bank (the red line in the magnifier). The zero of the ruler is straight across from point A.',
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

const W = 900, H = 460, PX = 4, AX = 240, TOP = 64, BOT = TOP + WIDTH * PX, K = 26;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Өзен, қайық, сал, жағадағы сызғыш және секундомер', u: 'Қайық жылдамдығы (суға қатысты) u', v: 'Ағыс жылдамдығы v', th: 'Ағысқа қарсы бұрыш θ', fr: 'Санақ жүйесі', frames: { bank: 'Жаға', raft: 'Сал' }, go: 'Жүзу', back: 'Қайтару', x: 'Ығысу x', t: 'Өту уақыты t', need: 'Қайық қарсы жағаға жеткен соң x пен t мәндерін енгізіңіз.', ok: 'Дұрыс!', bad: (x: string, t: string) => `Қате. x ≈ ${x} м, t = ${t} с.`, zoom: 'Ұлғайтқыш: қайық жеткен жердегі сызғыш, м', col: { n: '№', u: 'u, м/с', v: 'v, м/с', th: 'θ, °', t: 't, с', x: 'x, м', vb: 'vж, м/с', vf: '|u⃗ + v⃗|, м/с', ch: 'Тексеру' }, chart: 'Ығысудың ағыс жылдамдығына тәуелділігі (θ = 0)', raft: 'сал', st: 'өту уақыты, с', m: 'м', start: 'Жылдамдықтарды таңдап, «Жүзу» батырмасын басыңыз.', landed: 'Қайық жетті. x пен t мәндерін оқыңыз.', fast: 'Уақыт 6 есе жылдамдатылған.', seen: { bank: 'Жағадағы бақылаушы көретін траектория', raft: 'Салдағы бақылаушы көретін траектория' }, lg: [['u⃗', 'қайықтың суға қатысты жылдамдығы'], ['v⃗', 'ағыстың (судың) жағаға қатысты жылдамдығы'], ['u⃗ + v⃗', 'қайықтың жағаға қатысты жылдамдығы']] },
      { scene: 'A river, a boat, a raft, a ruler along the bank and a stopwatch', u: 'Boat speed (relative to water) u', v: 'Current speed v', th: 'Angle upstream θ', fr: 'Frame of reference', frames: { bank: 'Bank', raft: 'Raft' }, go: 'Sail', back: 'Bring back', x: 'Drift x', t: 'Crossing time t', need: 'When the boat lands, enter x and t.', ok: 'Correct!', bad: (x: string, t: string) => `Wrong. x ≈ ${x} m, t = ${t} s.`, zoom: 'Magnifier: the ruler where the boat landed, m', col: { n: 'No.', u: 'u, m/s', v: 'v, m/s', th: 'θ, °', t: 't, s', x: 'x, m', vb: 'vb, m/s', vf: '|u⃗ + v⃗|, m/s', ch: 'Check' }, chart: 'Drift against current speed (θ = 0)', raft: 'raft', st: 'crossing time, s', m: 'm', start: 'Choose the speeds and press "Sail".', landed: 'The boat has landed. Read x and t.', fast: 'Time runs 6 times faster.', seen: { bank: 'The path seen by an observer on the bank', raft: 'The path seen by an observer on the raft' }, lg: [['u⃗', 'velocity of the boat relative to the water'], ['v⃗', 'velocity of the current relative to the bank'], ['u⃗ + v⃗', 'velocity of the boat relative to the bank']] },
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
      if (!done || xv === null || tv === null || tv <= 0) { c.msg.say(S.need); return; }
      const xt = drift(u, v, th), tt = floorTo(t, 0.1), ok = withinHalf(xv, xt, 1) && withinHalf(tv, tt, 0.1);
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

    // the ruler along the far bank, zero straight across from A; sh moves it in the raft frame
    const ruler = (sh: number, k: number) => {
      const y = TOP - 26;
      ctx.fillStyle = '#f6e7b4'; ctx.fillRect(AX - 58 * PX + sh, y, 220 * PX, 24);
      ctx.strokeStyle = '#b49a55'; ctx.lineWidth = 1 / k; ctx.strokeRect(AX - 58 * PX + sh, y, 220 * PX, 24);
      for (let m = -56; m <= 160; m++) {
        const X = AX + m * PX + sh, L = m % 10 === 0 ? 10 : m % 5 === 0 ? 7 : 4;
        kit.line(ctx, X, y + 24, X, y + 24 - L, D.ink, (m % 10 === 0 ? 1 : 0.7) / k);
        if (k > 2 ? m % 5 === 0 : m % 10 === 0) kit.txt(ctx, String(m), X, y + 7, { size: k > 2 ? 3 : 9 });
      }
    };
    // a rowing boat seen from above, bow pointing along screen angle a
    const boat = (x: number, y: number, a: number) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      ctx.fillStyle = '#e8590c'; ctx.strokeStyle = '#8f3a08'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(18, 0); ctx.quadraticCurveTo(8, -8, -14, -7); ctx.lineTo(-16, 0); ctx.lineTo(-14, 7); ctx.quadraticCurveTo(8, 8, 18, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      kit.line(ctx, -4, -6, -4, 6, '#8f3a08', 2); kit.line(ctx, 5, -6, 5, 6, '#8f3a08', 2);
      ctx.restore();
    };
    c.view3d(() => ({ u, v, th, frame, t, sailing, done }));
    c.loop((dt) => {
      const T = crossTime(u, th), rad = (th * Math.PI) / 180;
      if (sailing) { t = Math.min(T, t + dt * 6); if (t >= T) { sailing = false; done = true; c.msg.say(S.landed); } }
      const [vx, vy] = bankVelocity(u, v, th);
      const sh = frame === 'raft' ? -v * t * PX : 0; // in the raft frame the banks slide back
      st.begin();
      // banks and water
      ctx.fillStyle = D.grass; ctx.fillRect(0, 0, W, TOP); ctx.fillRect(0, BOT, W, 46);
      ctx.fillStyle = 'rgba(126,186,236,0.55)'; ctx.fillRect(0, TOP, W, BOT - TOP);
      const wsh = frame === 'raft' ? 0 : (v * t * PX) % 60;
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.5;
      for (let y = TOP + 22, r = 0; y < BOT; y += 36, r++) for (let x = -60; x < W + 60; x += 60) { const x0 = x + wsh + (r % 2) * 30; ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo(x0 + 10, y - 5, x0 + 20, y); ctx.stroke(); }
      ruler(sh, 1);
      // A on the near bank and the point straight across from it
      kit.line(ctx, AX + sh, BOT, AX + sh, TOP, 'rgba(61,64,72,0.35)', 1, [5, 5]);
      kit.circle(ctx, AX + sh, BOT + 6, 5, D.ink, null); kit.txt(ctx, 'A', AX + sh - 14, BOT + 16, { size: 13, weight: 700 });
      // the raft drifts with the water
      const rx = 90 + (frame === 'raft' ? 0 : v * t * PX), ry = BOT - 30;
      for (let i = 0; i < 4; i++) kit.box(ctx, rx - 22, ry - 12 + i * 6, 44, 6, D.wood, D.woodDark, 3);
      kit.line(ctx, rx, ry, rx, ry - 22, D.ink, 1.5); ctx.fillStyle = D.red; ctx.fillRect(rx, ry - 22, 12, 8);
      kit.txt(ctx, S.raft, rx, ry + 22, { size: 11, color: D.ink });
      // the path of the boat in the chosen frame
      const relx = (q: number) => (frame === 'raft' ? -u * Math.sin(rad) * q : vx * q);
      ctx.fillStyle = 'rgba(29,43,216,0.5)';
      for (let i = 1; i * T / 30 < t; i++) { const q = (i * T) / 30; ctx.beginPath(); ctx.arc(AX + relx(q) * PX, BOT - vy * q * PX, 2.4, 0, 7); ctx.fill(); }
      const bx = AX + relx(t) * PX, by = BOT - vy * t * PX;
      boat(bx, Math.max(TOP + 8, by - 8 * (t / T)), -Math.PI / 2 - rad);
      // velocity arrows from the boat
      const ux = -u * Math.sin(rad) * K, uy = -u * Math.cos(rad) * K;
      if (!done) kit.arrow(ctx, bx, by, bx + ux, by + uy, D.red, 2.2, 9);
      if (!done && frame === 'bank' && v > 0) {
        kit.arrow(ctx, bx, by, bx + v * K, by, D.ac, 2.2, 9);
        kit.line(ctx, bx + ux, by + uy, bx + ux + v * K, by + uy, D.ac, 1, [3, 3]);
        kit.arrow(ctx, bx, by, bx + vx * K, by - vy * K, D.green, 2.6, 10);
      }
      // what is seen, the legend, the stopwatch and the magnifier
      kit.txt(ctx, S.seen[frame], W - 16, BOT - 14, { size: 12, align: 'right', color: '#1c4fa8', weight: 600 });
      S.lg.forEach(([sym, txt], i) => {
        const y = BOT + 64 + i * 22;
        kit.txt(ctx, sym, 20, y, { size: 13, align: 'left', weight: 700, color: [D.red, D.ac, D.green][i] });
        kit.txt(ctx, txt, 74, y, { size: 12, align: 'left', color: D.mute });
      });
      lcd(ctx, 470, BOT + 84, 110, c.n(floorTo(t, 0.1), 1), 16);
      kit.txt(ctx, S.st, 470, BOT + 112, { size: 11, color: D.mute });
      kit.txt(ctx, S.fast, 470, BOT + 58, { size: 11, color: D.mute });
      if (done) {
        const lx = AX + drift(u, v, th) * PX + sh;
        magnifier(ctx, [lx - 39, TOP - 27, 78, 25], [590, BOT + 68, 290, 88], (k) => { ruler(sh, k); kit.line(ctx, lx, TOP - 27, lx, TOP + 2, D.red, 1.4 / k); }, S.zoom);
        kit.line(ctx, lx, TOP - 27, lx, TOP + 4, D.red, 1.4);
      }
    });
    c.msg.say(S.start);
  },
});
