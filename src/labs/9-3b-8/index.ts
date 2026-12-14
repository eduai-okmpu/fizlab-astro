/** 9.3B-8 A load on a spring: stiffness from the stretch, period from a stopwatch, and how the period depends on mass and stiffness. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { G, stretch, kFrom, period, step, SPRINGS, MASSES } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Серіппелі маятниктің тербеліс периодының жүктің массасы мен серіппенің қатаңдығына тәуелділігін зерттеу.',
    equipment: ['Штатив', 'Қатаңдығы әр түрлі үш серіппе', 'Массалары белгілі жүктер жиыны', 'Сызғыш', 'Секундомер'],
    theory: [
      'Серіппеге ілінген жүк тепе-теңдікте тұрғанда серпімділік күші ауырлық күшін теңгереді: $kΔl = mg$. Осыдан серіппенің қатаңдығы: $$k = {mg}/{Δl}$$',
      'Жүкті төмен тартып жіберсе, ол тепе-теңдік күйі маңында тербеледі. Серіппелі маятниктің тербеліс периоды: $$T = 2π√{m/k}$$',
      'Период тербеліс амплитудасына тәуелді емес. Массаны $4$ есе арттырса, период $2$ есе артады; қатаңдықты $4$ есе арттырса, период $2$ есе кемиді.',
      'Периодты дәлірек өлшеу үшін $N$ тербелістің уақытын $t$ өлшейді: $T = t/N$.',
    ],
    steps: [
      'Серіппені және жүктің массасын $m$ таңдаңыз. Жүк тыныш тұрғанда сызғыштан серіппенің созылуын $Δl$ оқып жазыңыз (ұлғайтқышты пайдаланыңыз).',
      '«Жүкті тартып жіберу» батырмасын басыңыз. Секундомерді қосып, $N = 10$ толық тербелістен кейін тоқтатыңыз. Уақытты $t$ жазыңыз.',
      '«Кестеге жазу» батырмасын басыңыз: кестеде $k = {mg}/{Δl}$, $T = t/N$ және формула бойынша период $2π√{m/k}$ есептеледі.',
      'Бір серіппе үшін бес түрлі массамен, сосын басқа серіппелермен қайталаңыз. $T(m)$ графигін салыстырыңыз.',
    ],
    questions: [
      'Масса артқанда период қалай өзгереді? Масса $4$ есе артқанда период неше есе өзгерді?',
      'Қатаң серіппеде жүк тезірек тербеле ме, баяу ма? Неліктен?',
      'Өлшенген период пен $T = 2π√{m/k}$ формуласы бойынша есептелген мәндер сәйкес келді ме?',
      'Серіппелі маятниктің периоды Айда Жердегіден өзгеше бола ма? Жауабыңызды түсіндіріңіз.',
    ],
  },
  en: {
    aim: 'To investigate how the period of a mass on a spring depends on the mass of the load and the stiffness of the spring.',
    equipment: ['A clamp stand', 'Three springs of different stiffness', 'A set of loads of known mass', 'A ruler', 'A stopwatch'],
    theory: [
      'When a load hangs at rest on a spring, the elastic force balances its weight: $kΔl = mg$. So the stiffness of the spring is $$k = {mg}/{Δl}$$',
      'If the load is pulled down and released, it oscillates about the rest position. The period of a mass on a spring is $$T = 2π√{m/k}$$',
      'The period does not depend on the amplitude. Making the mass $4$ times larger doubles the period; making the stiffness $4$ times larger halves it.',
      'To measure the period more precisely, time $N$ oscillations: $T = t/N$.',
    ],
    steps: [
      'Choose a spring and the mass $m$. With the load at rest, read the stretch of the spring $Δl$ on the ruler (use the magnifier).',
      'Press "Pull and release the load". Start the stopwatch, stop it after $N = 10$ full oscillations and enter the time $t$.',
      'Press "Record in the table": it works out $k = {mg}/{Δl}$, $T = t/N$ and the period from the formula $2π√{m/k}$.',
      'Repeat with five masses on one spring, then with the other springs. Compare the graphs of $T$ against $m$.',
    ],
    questions: [
      'How does the period change as the mass grows? How many times did it change when the mass grew $4$ times?',
      'Does a load oscillate faster or slower on a stiffer spring? Why?',
      'Did the measured period agree with the period from $T = 2π√{m/k}$?',
      'Would a mass on a spring have a different period on the Moon? Explain.',
    ],
  },
};

const W = 900, H = 480, X0 = 300, TOP = 46, P0 = 126, PX = 1000, RX = 360, N = 10, BETA = 0.04, PULL = 0.03;
const NAMES = ['A', 'B', 'C'], COLORS = ['#2f6fdf', '#d9480f', '#2b8a3e'];
const TR = [620, 150, 250, 100];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативке ілінген серіппе мен жүк, сызғыш, ұлғайтқыш, секундомер және тербеліс графигі', sp: 'Серіппе', m: 'Жүктің массасы m', pull: 'Жүкті тартып жіберу', calm: 'Жүкті тоқтату', sw: 'Секундомер: қосу / тоқтату', sw0: 'Секундомерді нөлдеу', dl: 'Созылу Δl', t: `${N} тербеліс уақыты t`, need: 'Созылуды см-мен және 10 тербеліс уақытын секундпен жазыңыз.', ok: 'Жақсы өлшеу!', badL: (v: string) => `Созылу дұрыс оқылмады: Δl ≈ ${v} см. Жүк тоқтағанда сызғышты қайта оқыңыз.`, badT: (v: string) => `Уақыт алшақ: t ≈ ${v} с. Секундомерді қайта қосып, 10 тербелісті санаңыз.`, lens: 'Ұлғайтқыш', cnt: 'Тербеліс саны', tr: 'Жүктің орны, соңғы 5 с', col: { n: '№', sp: 'Серіппе', m: 'm, кг', dl: 'Δl, см', k: 'k, Н/м', t: 't, с', T: 'T, с', Tf: 'T (формула), с', ch: 'Тексеру' }, chart: 'Периодтың массаға тәуелділігі' },
      { scene: 'A spring and a load on a clamp stand, a ruler, a magnifier, a stopwatch and a graph of the motion', sp: 'Spring', m: 'Mass of the load m', pull: 'Pull and release the load', calm: 'Stop the load', sw: 'Stopwatch: start / stop', sw0: 'Reset the stopwatch', dl: 'Stretch Δl', t: `Time of ${N} oscillations t`, need: 'Enter the stretch in cm and the time of 10 oscillations in seconds.', ok: 'Good measurement!', badL: (v: string) => `The stretch is off: Δl ≈ ${v} cm. Read the ruler again with the load at rest.`, badT: (v: string) => `The time is off: t ≈ ${v} s. Restart the stopwatch and count 10 oscillations.`, lens: 'Magnifier', cnt: 'Oscillations', tr: 'Position of the load, last 5 s', col: { n: 'No.', sp: 'Spring', m: 'm, kg', dl: 'Δl, cm', k: 'k, N/m', t: 't, s', T: 'T, s', Tf: 'T (formula), s', ch: 'Check' }, chart: 'Period against mass' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, cm = c.t('см', 'cm'), g = c.t('г', 'g');
    let si = 0, m = 0.1, s = { x: 0, v: 0 }, t = 0, count = 0;
    let buf: [number, number][] = [];
    const watch = new E.Watch();
    const k = () => SPRINGS[si];
    const rest = () => { s = { x: 0, v: 0 }; buf = []; };
    const spSel = c.select<string>({ label: S.sp, options: NAMES.map((n, i) => ({ value: String(i), text: n })), value: '0', onChange: (v) => { si = Number(v); rest(); watch.reset(); } });
    const mSel = c.select<string>({ label: S.m, options: MASSES.map((q) => ({ value: String(q), text: `${Math.round(q * 1000)} ${g}` })), value: String(m), onChange: (v) => { m = Number(v); rest(); watch.reset(); } });
    const pullB = c.button(S.pull, () => { s = { x: PULL, v: 0 }; });
    const calmB = c.button(S.calm, rest);
    const swB = c.button(S.sw, () => { if (!watch.on && watch.t === 0) count = 0; watch.toggle(); });
    const sw0B = c.button(S.sw0, () => { watch.reset(); count = 0; });
    const lE = c.entry({ label: S.dl, unit: cm });
    const tE = c.entry({ label: S.t, unit: c.t('с', 's') });
    type Row = { si: number; m: number; dl: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const dl = lE.read(), tt = tE.read();
      if (dl === null || tt === null || dl <= 0 || tt <= 0) { c.msg.say(S.need); return; }
      const dlT = stretch(m, k()) * 100, tT = N * period(m, k());
      const okL = Math.abs(dl - dlT) <= 0.25, okT = Math.abs(tt - tT) <= Math.max(0.2, 0.03 * tT);
      table.add({ si, m, dl, t: tt, ok: okL && okT });
      pts[si].points.push([m, tt / N]); pts[si].points.sort((a, b) => a[0] - b[0]);
      const kk = kFrom(m, dl / 100);
      curves[si].points = []; for (let x = 0.02; x <= 0.3001; x += 0.01) curves[si].points.push([x, period(x, kk)]);
      chart.draw();
      c.msg.say(okL && okT ? S.ok : !okL ? S.badL(c.n(dlT, 1)) : S.badT(c.n(tT, 2)));
      c.result({ spring: NAMES[si], m_kg: m, dl_cm: dl, k_Nm: kk, t_s: tt, T_s: tt / N });
    }, 'pri');
    c.panel(c.group('', spSel.el, mSel.el, c.acts(pullB, calmB)), c.group('', c.acts(swB, sw0B), lE.el, tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.sp, cell: (r) => NAMES[r.si] },
      { head: S.col.m, cell: (r) => c.n(r.m, 2) },
      { head: S.col.dl, cell: (r) => c.n(r.dl, 1) },
      { head: S.col.k, cell: (r) => c.n(kFrom(r.m, r.dl / 100), 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.T, cell: (r) => c.n(r.t / N, 3) },
      { head: S.col.Tf, cell: (r) => c.n(period(r.m, kFrom(r.m, r.dl / 100)), 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('m, кг', 'm, kg'), yLabel: c.t('T, с', 'T, s'), x: [0, 0.3], y: [0, 1.2], legend: true });
    const curves = NAMES.map((_, i) => chart.add({ name: '', color: COLORS[i], points: [], dash: [5, 4] }));
    const pts = NAMES.map((n, i) => chart.add({ name: `${S.sp} ${n}`, color: COLORS[i], points: [], dots: true }));

    const ruler = (py: number) => {
      kit.box(ctx, RX - 8, P0 - 14, 48, 30 * 10 + 28, '#fff7d6', D.woodDark, 2);
      kit.scale(ctx, { x: RX, y: P0, from: 0, to: 30, px: 10, minor: 0.5, major: 5, vertical: true, down: true, side: 1, tick: 12, size: 10 });
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(RX - 1, py); ctx.lineTo(RX - 10, py - 4); ctx.lineTo(RX - 10, py + 4); ctx.closePath(); ctx.fill();
    };

    c.loop((dt) => {
      const prev = s.x;
      step(s, dt, k(), m, BETA);
      t += dt; watch.tick(dt);
      if (watch.on && prev < 0 && s.x >= 0 && Math.abs(s.v) > 0.005) count++;
      buf.push([t, s.x]); while (buf.length && buf[0][0] < t - 5) buf.shift();
      const py = P0 + (stretch(m, k()) + s.x) * PX;
      st.begin();
      // stand
      kit.box(ctx, 140, TOP - 14, 200, 12, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 140, TOP - 14, 12, H - TOP, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 100, H - 16, 130, 14, '#9aa1ad', D.metalDark, 3);
      kit.circle(ctx, X0, TOP - 2, 4, D.metalDark, null);
      // spring, pointer and load
      kit.spring(ctx, X0, TOP, X0, py, 16, 22, COLORS[si]);
      kit.txt(ctx, `${S.sp} ${NAMES[si]}`, X0 - 52, TOP + 30, { size: 12, color: D.mute });
      kit.line(ctx, X0, py, RX - 4, py, D.red, 1.5);
      kit.weight(ctx, X0, py, `${Math.round(m * 1000)} ${g}`, 16 + m * 100, 44);
      ruler(py);
      kit.txt(ctx, cm, RX + 20, P0 - 22, { size: 11, color: D.mute });
      // magnifier around the pointer
      kit.inset(ctx, [RX - 14, py - 18, 52, 36], [440, 40, 150, 104], () => ruler(py), S.lens);
      // trace of the motion
      const [tx, ty, tw, th] = TR;
      kit.box(ctx, tx, ty, tw, th, '#fbfcfd', D.line, 4);
      for (let q = 1; q < 5; q++) kit.line(ctx, tx + (q * tw) / 5, ty, tx + (q * tw) / 5, ty + th, D.rule, 1);
      kit.line(ctx, tx, ty + th / 2, tx + tw, ty + th / 2, D.rule, 1);
      ctx.strokeStyle = COLORS[si]; ctx.lineWidth = 2; ctx.beginPath();
      buf.forEach(([bt, bx], j) => { const X = tx + tw - ((t - bt) / 5) * tw, Y = ty + th / 2 + kit.clamp((bx / PULL) * (th / 2 - 6), -th / 2 + 2, th / 2 - 2); j ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
      ctx.stroke();
      kit.txt(ctx, S.tr, tx, ty + th + 14, { size: 11, color: D.mute, align: 'left' });
      // stopwatch and counter
      E.stopwatch(ctx, 520, 330, watch.reading, c.lang, watch.on);
      E.lcd(ctx, 745, 330, 120, String(count), { label: S.cnt, size: 18 });
      kit.txt(ctx, `m = ${c.n(m, 2)} ${c.t('кг', 'kg')},  g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, 640, 420, { size: 13 });
    });
    c.msg.say(c.t('Жүк тыныш тұрғанда созылуды оқыңыз, сосын тартып жіберіп, 10 тербелістің уақытын өлшеңіз.', 'Read the stretch with the load at rest, then pull it, release it and time 10 oscillations.'));
  },
});
