/** 9.3B-8 A load on a spring: stiffness from the stretch, period from a stopwatch, and how the period depends on mass and stiffness. */
import * as kit from '../../kit';
import * as G_ from '../_lib/QA-G';
import * as Hh from '../_lib/QA-H';
import * as M from '../_lib/QA-M';
import * as N_ from '../_lib/QA-N';
import { G, stretch, kFrom, period, step, SPRINGS, MASSES } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Серіппелі маятниктің тербеліс периодының жүктің массасы мен серіппенің қатаңдығына тәуелділігін зерттеу.',
    equipment: ['Штатив', 'Қатаңдығы әртүрлі үш серіппе', 'Массалары белгілі жүктер жиыны', 'Сызғыш', 'Секундомер'],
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

const W = 900, H = 490, X0 = 300, TOP = 40, P0 = 132, PX = 1000, RX = 352, N = 10, BETA = 0.04, PULL = 0.03;
const NAMES = ['A', 'B', 'C'], COLORS = ['#2f6fdf', '#d9480f', '#2b8a3e'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативке ілінген серіппе мен жүк, сызғыш, ұлғайтқыш, секундомер және тербеліс графигі', sp: 'Серіппе', m: 'Жүктің массасы m', pull: 'Жүкті тартып жіберу', calm: 'Жүкті тоқтату', sw: 'Секундомер: қосу / тоқтату', sw0: 'Секундомерді нөлдеу', dl: 'Созылу Δl', t: `${N} тербеліс уақыты t`, need: 'Созылуды см-мен және 10 тербеліс уақытын секундпен жазыңыз.', ok: (k: string) => `Жақсы өлшеу! k ≈ ${k} Н/м.`, badL: (v: string) => `Созылу дұрыс оқылмады: Δl ≈ ${v} см. Жүк тоқтағанда сызғышты қайта оқыңыз.`, badT: (v: string) => `Уақыт дәл емес: t ≈ ${v} с. Санағыш 10 көрсеткенде секундомерді тоқтатыңыз.`, lens: 'Ұлғайтқыш', watch: 'Секундомер', cnt: 'Толық тербелістер', zero: '0 — жүксіз серіппенің ұшы', tr: 'Жүктің ығысуы x, см (соңғы 6 с)', card: 'Жүк', col: { n: '№', sp: 'Серіппе', m: 'm, кг', dl: 'Δl, см', k: 'k, Н/м', t: 't, с', T: 'T, с', Tf: 'T (формула), с', c1: 'Δl', c2: 't' }, chart: 'Периодтың массаға тәуелділігі' },
      { scene: 'A spring and a load on a clamp stand, a ruler, a magnifier, a stopwatch and a graph of the motion', sp: 'Spring', m: 'Mass of the load m', pull: 'Pull and release the load', calm: 'Stop the load', sw: 'Stopwatch: start / stop', sw0: 'Reset the stopwatch', dl: 'Stretch Δl', t: `Time of ${N} oscillations t`, need: 'Enter the stretch in cm and the time of 10 oscillations in seconds.', ok: (k: string) => `Good measurement! k ≈ ${k} N/m.`, badL: (v: string) => `The stretch is off: Δl ≈ ${v} cm. Read the ruler again with the load at rest.`, badT: (v: string) => `The time is off: t ≈ ${v} s. Stop the stopwatch when the counter shows 10.`, lens: 'Magnifier', watch: 'Stopwatch', cnt: 'Full oscillations', zero: '0 is the end of the spring with no load', tr: 'Displacement of the load x, cm (last 6 s)', card: 'Load', col: { n: 'No.', sp: 'Spring', m: 'm, kg', dl: 'Δl, cm', k: 'k, N/m', t: 't, s', T: 'T, s', Tf: 'T (formula), s', c1: 'Δl', c2: 't' }, chart: 'Period against mass' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, cm = c.t('см', 'cm'), g = c.t('г', 'g');
    let si = 0, m = 0.1, s = { x: 0, v: 0 }, t = 0, acc = 0, ph = 0, wT = 0, wOn = false;
    let buf: [number, number][] = [];
    const k = () => SPRINGS[si];
    const phase = () => Math.atan2(-s.v / Math.sqrt(k() / m), s.x);
    const resetW = () => { wOn = false; wT = 0; acc = 0; };
    const rest = () => { s = { x: 0, v: 0 }; resetW(); };
    const spSel = c.select<string>({ label: S.sp, options: NAMES.map((n, i) => ({ value: String(i), text: n })), value: '0', onChange: (v) => { si = Number(v); rest(); } });
    const mSel = c.select<string>({ label: S.m, options: MASSES.map((q) => ({ value: String(q), text: `${Math.round(q * 1000)} ${g}` })), value: String(m), onChange: (v) => { m = Number(v); rest(); } });
    const pullB = c.button(S.pull, () => { s = { x: PULL, v: 0 }; ph = phase(); });
    const calmB = c.button(S.calm, rest);
    const swB = c.button(S.sw, () => { wOn = !wOn; });
    const sw0B = c.button(S.sw0, resetW);
    const lE = c.entry({ label: S.dl, unit: cm });
    const tE = c.entry({ label: S.t, unit: c.t('с', 's') });
    type Row = { si: number; m: number; dl: number; t: number; okL: boolean; okT: boolean };
    const recB = c.button(c.w.record, () => {
      const dl = lE.read(), tt = tE.read();
      if (dl === null || tt === null || dl <= 0 || tt <= 0) { c.msg.say(S.need); return; }
      const dlT = stretch(m, k()) * 100, tT = N * period(m, k());
      const okL = M.withinHalf(dl, dlT, 0.5), okT = Math.abs(tt - tT) <= Math.max(0.15, 0.02 * tT) + kit.slack(tT);
      table.add({ si, m, dl, t: tt, okL, okT });
      pts[si].points.push([m, tt / N]); pts[si].points.sort((a, b) => a[0] - b[0]);
      const kk = kFrom(m, dl / 100);
      curves[si].points = []; for (let x = 0.02; x <= 0.3001; x += 0.01) curves[si].points.push([x, period(x, kk)]);
      chart.draw();
      c.msg.say(okL && okT ? S.ok(c.n(kk, 1)) : !okL ? S.badL(c.n(dlT, 1)) : S.badT(c.n(tT, 2)));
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
      { head: S.col.c1, cell: (r) => (r.okL ? '✓' : '✗') },
      { head: S.col.c2, cell: (r) => (r.okT ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('m, кг', 'm, kg'), yLabel: c.t('T, с', 'T, s'), x: [0, 0.3], y: [0, 1.2], legend: true });
    const curves = NAMES.map((_, i) => chart.add({ name: '', color: COLORS[i], points: [], dash: [5, 4] }));
    const pts = NAMES.map((n, i) => chart.add({ name: `${S.sp} ${n}`, color: COLORS[i], points: [], dots: true }));

    c.view3d(() => ({ si, k: k(), m, x: s.x, wT, wOn }));
    c.loop((dt) => {
      const n = 4;
      for (let i = 0; i < n; i++) {
        step(s, dt / n, k(), m, BETA);
        const p = phase();
        let d = p - ph; if (d < -Math.PI) d += 2 * Math.PI; if (d > Math.PI) d -= 2 * Math.PI;
        if (wOn && Math.abs(s.x) + Math.abs(s.v) > 1e-6) acc += d;
        ph = p;
      }
      t += dt; if (wOn) wT += dt;
      buf.push([t, s.x * 100]); while (buf.length && buf[0][0] < t - 6) buf.shift();
      const py = P0 + (stretch(m, k()) + s.x) * PX, full = Math.max(0, Math.floor(acc / (2 * Math.PI) + 1e-6));
      st.begin();
      N_.stand(ctx, 110, TOP, H, X0 + 30);
      // ruler: its zero is level with the end of the spring with no load
      kit.box(ctx, RX - 8, P0 - 16, 50, 30 * 10 + 32, '#f6ecd0', D.woodDark, 2);
      kit.scale(ctx, { x: RX, y: P0, from: 0, to: 30, px: 10, minor: 0.5, major: 5, vertical: true, down: true, side: 1, tick: 12, size: 10 });
      kit.txt(ctx, cm, RX + 17, P0 - 26, { size: 10, color: D.mute });
      kit.txt(ctx, S.zero, RX - 4, P0 + 340, { size: 11, color: D.mute, align: 'left' });
      // spring, pointer and load
      kit.spring(ctx, X0, TOP + 18, X0, py, 16, 22, COLORS[si]);
      kit.txt(ctx, `${S.sp} ${NAMES[si]}`, X0 - 56, TOP + 50, { size: 12, color: D.mute });
      kit.line(ctx, X0, py, RX - 2, py, D.red, 1.5);
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(RX - 1, py); ctx.lineTo(RX - 10, py - 4); ctx.lineTo(RX - 10, py + 4); ctx.closePath(); ctx.fill();
      kit.weight(ctx, X0, py, `${Math.round(m * 1000)} ${g}`, 16 + m * 100, 44);
      // magnifier on the pointer
      const v = (py - P0) / 10;
      M.zoomScale(ctx, [432, 150, 100, 230], { value: v, span: 5, minor: 0.5, major: 1, fmt: (q) => c.n(q, 0), vertical: true, unit: cm, label: S.lens, spot: [RX - 12, py - 14, 48, 28], min: 0, max: 30 });
      // stopwatch, counter, trace
      N_.watch(ctx, 640, 118, 1.2, Math.floor(wT * 100 + 1e-6) / 100, c.lang, wOn, S.watch);
      N_.counter(ctx, 812, 58, 116, S.cnt, String(full), full >= N && wOn ? D.red : '#1f3b1a');
      Hh.stripChart(ctx, 596, 244, 284, 130, buf.map(([a, b]) => [a - (buf[0]?.[0] ?? 0), b] as [number, number]), { t1: 6, y0: -4, y1: 4, ystep: 2, lang: c.lang, title: S.tr, color: COLORS[si] });
      G_.infoCard(ctx, 572, 404, 308, [[`m = ${c.n(m, 2)} ${c.t('кг', 'kg')}      g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, D.ink, true]], { title: S.card });
    });
    c.msg.say(c.t('Жүк тыныш тұрғанда созылуды оқыңыз, сосын тартып жіберіп, 10 тербелістің уақытын өлшеңіз.', 'Read the stretch with the load at rest, then pull it, release it and time 10 oscillations.'));
  },
});
