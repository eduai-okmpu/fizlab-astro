/** 7.9-5 Lift a load with a fixed pulley and with a movable pulley; compare the force and the rope travel. */
import * as kit from '../../kit';
import { G, BLOCK, LOADS, ropeForce, ropeTravel, forceGain, type Mode } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Қозғалмайтын және жылжымалы блоктың күштен беретін ұтысын және жіптің жүрген жолын салыстыру.',
    equipment: ['Қозғалмайтын блок', 'Жылжымалы блок (массасы 40 г)', 'Жіп', 'Жүктер жиынтығы', 'Динамометр (5 Н)', 'Сызғыштар'],
    theory: [
      'Қозғалмайтын блок күштен ұтыс бермейді, ол тек күштің бағытын өзгертеді: $F = P$, $s = h$.',
      'Жылжымалы блок жүкті екі жіппен ұстайды, сондықтан күштен шамамен екі есе ұтыс береді, бірақ жіптің ұшы екі есе ұзақ жол жүреді: $$F = {P + P_"б"}/2, s = 2h$$ Мұндағы $P_"б"$ — блоктың өз салмағы.',
      'Күштен ұтыс: $$k = P/F$$',
    ],
    steps: [
      'Блок түрін және жүкті таңдаңыз. Жүктің салмағы $P = mg$.',
      'Көтеру биіктігін $h$ таңдап, «Көтеру» батырмасын басыңыз. Динамометрдің көрсетуін $F$, жүктің көтерілу биіктігін $h$ және жіптің ұшының жүрген жолын $s$ сызғыштардан оқыңыз.',
      'Күштен ұтысты $k = P/F$ есептеп, кестеге жазыңыз.',
      'Әр түрлі жүктермен және екі блокпен де қайталаңыз.',
    ],
    questions: [
      'Қай блок күштен ұтыс берді? Неге ұтыс дәл 2-ге тең болмады?',
      'Жылжымалы блокта $s$ пен $h$ қалай байланысты?',
      'Неге жылжымалы блокпен жеңіл жүкті көтергенде ұтыс азаяды?',
    ],
  },
  en: {
    aim: 'To compare the gain in force and the rope travel of a fixed pulley and a movable pulley.',
    equipment: ['A fixed pulley', 'A movable pulley (mass 40 g)', 'A rope', 'A set of masses', 'A spring balance (5 N)', 'Rulers'],
    theory: [
      'A fixed pulley gives no gain in force. It only changes the direction of the force: $F = P$, $s = h$.',
      'A movable pulley holds the load with two strands of rope, so it roughly halves the force, but the rope end travels twice as far: $$F = {P + P_"p"}/2, s = 2h$$ Here $P_"p"$ is the weight of the pulley itself.',
      'The gain in force is $$k = P/F$$',
    ],
    steps: [
      'Choose the pulley and the load. The weight of the load is $P = mg$.',
      'Choose the height $h$ and press "Lift". Read the spring balance $F$, the rise of the load $h$ and the travel of the rope end $s$ on the rulers.',
      'Work out the gain in force $k = P/F$ and enter it.',
      'Repeat with different loads and with both pulleys.',
    ],
    questions: [
      'Which pulley gave a gain in force? Why was the gain not exactly 2?',
      'How are $s$ and $h$ related for the movable pulley?',
      'Why is the gain smaller for a light load on a movable pulley?',
    ],
  },
};

const W = 900, H = 465, PXCM = 5, LEN = 110, MAXF = 5, R = 26;
const FX = 420, FY = 80, RING0 = 112, LOAD0 = 340, MY0 = 280;
const COLORS = ['#2f6fdf', '#2b8a3e'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const T = c.t(
      { scene: 'Блок, жүк, динамометр және екі сызғыш', mode: 'Блок', modes: { fixed: 'Қозғалмайтын блок', movable: 'Жылжымалы блок' }, m: 'Жүк', h: 'Көтеру биіктігі h', lift: 'Көтеру', down: 'Түсіру', k: 'Күштен ұтыс k = P/F', need: 'Алдымен жүкті көтеріп, ұтысты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. k = ${v}.`, zoom: 'Ұлғайтқыш', col: { n: '№', b: 'Блок', P: 'P, Н', F: 'F, Н', h: 'h, см', s: 's, см', k: 'P/F', sh: 's/h', ch: 'Тексеру' }, chart: 'Динамометр көрсетуі мен жүк салмағы' },
      { scene: 'A pulley, a load, a spring balance and two rulers', mode: 'Pulley', modes: { fixed: 'Fixed pulley', movable: 'Movable pulley' }, m: 'Load', h: 'Lift height h', lift: 'Lift', down: 'Lower', k: 'Gain in force k = P/F', need: 'First lift the load, then enter the gain.', ok: 'Correct!', bad: (v: string) => `Wrong. k = ${v}.`, zoom: 'Magnifier', col: { n: 'No.', b: 'Pulley', P: 'P, N', F: 'F, N', h: 'h, cm', s: 's, cm', k: 'P/F', sh: 's/h', ch: 'Check' }, chart: 'Spring balance reading against the load' },
    );
    const st = c.stage(W, H, T.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Mode = 'fixed', mi = 1, hT = 10, y = 0, lifting = false, done = false;
    const reset = () => { y = 0; lifting = false; done = false; kE.clear(); };
    const modeSel = c.select<Mode>({ label: T.mode, options: (['fixed', 'movable'] as Mode[]).map((m) => ({ value: m, text: T.modes[m] })), value: 'fixed', onChange: (v) => { mode = v; reset(); } });
    const mSel = c.select<string>({ label: T.m, options: LOADS.map((m, i) => ({ value: String(i), text: `${m * 1000} ${c.t('г', 'g')}` })), value: '1', onChange: (v) => { mi = Number(v); reset(); } });
    const hS = c.slider({ label: T.h, unit: c.t('см', 'cm'), min: 5, max: 15, step: 1, value: hT, onInput: (v) => { hT = v; reset(); } });
    const lB = c.button(T.lift, () => { reset(); lifting = true; });
    const dB = c.button(T.down, () => reset());
    const kE = c.entry({ label: T.k });
    type Row = { mode: Mode; m: number; h: number; k: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = kE.read();
      if (a === null || !done) { c.msg.say(T.need); return; }
      const k = forceGain(mode, LOADS[mi]), ok = Math.abs(a - k) <= 0.05 + kit.slack(k);
      table.add({ mode, m: LOADS[mi], h: hT, k: a, ok });
      const s = series[mode === 'fixed' ? 0 : 1];
      s.points.push([LOADS[mi] * G, ropeForce(mode, LOADS[mi])]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? T.ok : T.bad(c.n(k, 2)));
      c.result({ pulley: mode, P: LOADS[mi] * G, F: ropeForce(mode, LOADS[mi]), h: hT, s: ropeTravel(mode, hT), k: a });
    }, 'pri');
    c.panel(c.group('', modeSel.el, mSel.el, hS.el, c.acts(lB, dB)), c.group('', kE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: T.col.n, cell: (_, i) => String(i + 1) },
      { head: T.col.b, cell: (r) => T.modes[r.mode] },
      { head: T.col.P, cell: (r) => c.n(r.m * G, 2) },
      { head: T.col.F, cell: (r) => c.n(ropeForce(r.mode, r.m), 2) },
      { head: T.col.h, cell: (r) => c.n(r.h, 0) },
      { head: T.col.s, cell: (r) => c.n(ropeTravel(r.mode, r.h), 0) },
      { head: T.col.k, cell: (r) => c.n(r.k, 2) },
      { head: T.col.sh, cell: (r) => c.n(ropeTravel(r.mode, r.h) / r.h, 0) },
      { head: T.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: T.chart, xLabel: c.t('P, Н', 'P, N'), yLabel: c.t('F, Н', 'F, N'), x: [0, 5], y: [0, 5], legend: true });
    const series = (['fixed', 'movable'] as Mode[]).map((m, i) => chart.add({ name: T.modes[m], color: COLORS[i], points: [], dots: true }));
    (['fixed', 'movable'] as Mode[]).forEach((m, i) => chart.add({ name: '', color: COLORS[i], points: [[0, ropeForce(m, 0)], [5, ropeForce(m, 5 / G)]], dash: [5, 4] }));
    chart.draw();

    const pulley = (x: number, yy: number) => { kit.circle(ctx, x, yy, R, '#e7e9ee', D.metalDark, 2); kit.circle(ctx, x, yy, 4, D.metalDark, null); };
    c.view3d(() => ({ mode, m: LOADS[mi], mi, y, lifting, done, F: ropeForce(mode, LOADS[mi]), s: ropeTravel(mode, y) }));
    c.loop((dt) => {
      if (lifting) { y = Math.min(hT, y + 4 * dt); if (y >= hT) { lifting = false; done = true; } }
      const m = LOADS[mi], F = ropeForce(mode, m), s = ropeTravel(mode, y);
      st.begin();
      kit.box(ctx, 0, 0, W, 22, '#d0d4db', null, 0);
      for (let x = 0; x < W; x += 14) kit.line(ctx, x, 22, x + 8, 12, D.metalDark, 1);
      // fixed pulley
      kit.line(ctx, FX, 22, FX, FY, D.metalDark, 3);
      pulley(FX, FY);
      // rope end and spring balance, pulled down
      const ring = RING0 + s * PXCM, top = ring + 18;
      kit.line(ctx, FX + R, FY, FX + R, ring - 5, '#7a5c2e', 2);
      kit.dynamometer(ctx, FX + R, top, F, MAXF, { minor: 0.1, major: 1, len: LEN, unit: c.t('Н', 'N') });
      const hookEnd = top + LEN + 44;
      kit.box(ctx, FX + R - 14, hookEnd - 4, 28, 22, '#f1c27d', D.line, 8);
      if (lifting) kit.arrow(ctx, FX + R + 40, hookEnd - 30, FX + R + 40, hookEnd + 10, D.ac, 2.5);
      // ruler for s
      const sx = FX + R + 80;
      kit.box(ctx, sx - 2, RING0 - 6, 34, 32 * PXCM + 12, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: sx, y: RING0, from: 0, to: 32, px: PXCM, minor: 1, major: 5, vertical: true, down: true, side: 1, tick: 7, size: 10 });
      kit.line(ctx, FX + R + 6, ring, sx, ring, D.ac, 1, [3, 3]);
      kit.txt(ctx, `s, ${c.t('см', 'cm')}`, sx + 16, RING0 - 16, { size: 11, color: D.mute });
      // load side
      let loadTop: number, lx: number;
      if (mode === 'fixed') {
        lx = FX - R; loadTop = LOAD0 - y * PXCM;
        kit.line(ctx, lx, FY, lx, loadTop, '#7a5c2e', 2);
      } else {
        const mx = FX - 2 * R, my = MY0 - y * PXCM;
        kit.line(ctx, FX - 3 * R, 22, FX - 3 * R, my, '#7a5c2e', 2);
        kit.line(ctx, FX - R, FY, FX - R, my, '#7a5c2e', 2);
        ctx.strokeStyle = '#7a5c2e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mx, my, R, 0, Math.PI); ctx.stroke();
        pulley(mx, my);
        kit.line(ctx, mx, my, mx, my + R + 24, D.metalDark, 2);
        lx = mx; loadTop = my + R + 24;
      }
      const bh = 28 + mi * 6;
      kit.box(ctx, lx - 24, loadTop, 48, bh, '#9aa1ad', D.metalDark, 3);
      kit.txt(ctx, `${m * 1000} ${c.t('г', 'g')}`, lx, loadTop + bh / 2, { size: 11, color: '#fff', weight: 600 });
      // ruler for h, zero at the starting bottom of the load
      const bottom0 = (mode === 'fixed' ? LOAD0 : MY0 + R + 24) + bh, hx = FX - 3 * R - 70;
      kit.box(ctx, hx - 32, bottom0 - 17 * PXCM, 34, 17 * PXCM + 6, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: hx, y: bottom0, from: 0, to: 16, px: PXCM, minor: 1, major: 5, vertical: true, side: -1, tick: 7, size: 10 });
      kit.line(ctx, hx, loadTop + bh, lx - 24, loadTop + bh, D.ac, 1, [3, 3]);
      kit.txt(ctx, `h, ${c.t('см', 'cm')}`, hx - 16, bottom0 - 17 * PXCM - 12, { size: 11, color: D.mute });
      // magnifier
      const py = top + 16 + (F * LEN) / MAXF;
      kit.inset(ctx, [FX + R - 30, py - 16, 60, 32], [650, 60, 230, 124], () => kit.dynamometer(ctx, FX + R, top, F, MAXF, { minor: 0.1, major: 1, len: LEN, unit: c.t('Н', 'N') }), T.zoom);
      kit.txt(ctx, `P = mg = ${c.n(m * G, 2)} ${c.t('Н', 'N')}`, 650, 210, { size: 13, align: 'left' });
      if (mode === 'movable') kit.txt(ctx, `${c.t('Блок', 'Pulley')}: ${BLOCK * 1000} ${c.t('г', 'g')}`, 650, 232, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Блок пен жүкті таңдап, «Көтеру» батырмасын басыңыз.', 'Choose a pulley and a load, then press "Lift".'));
  },
});
