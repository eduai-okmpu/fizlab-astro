/** 7.8-2 Kinetic and potential energy: a ball rolling in a U-shaped track, with live energy bars. */
import * as kit from '../../kit';
import { G, trackY, potential, kinetic, step } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Дененің қозғалысы кезінде кинетикалық және потенциалдық энергияның бір-біріне айналуын зерттеу.',
    equipment: ['U-тәрізді науа', 'Шар (массасы әртүрлі)', 'Тік сызғыш', 'Жылдамдық датчигі'],
    theory: [
      'Жерден $h$ биіктікке көтерілген дененің потенциалдық энергиясы: $$E_p = mgh$$',
      'Қозғалып бара жатқан дененің кинетикалық энергиясы: $$E_k = {mv^2}/2$$',
      'Шар төмен түскенде $E_p$ кемиді, $E_k$ артады. Үйкеліс болмаса, олардың қосындысы — толық механикалық энергия $E = E_p + E_k$ — өзгермейді.',
    ],
    steps: [
      'Шардың массасын және бастапқы биіктігін $h_0$ таңдап, «Жіберу» батырмасын басыңыз.',
      'Шар науаның әр жерінде тұрғанда «Тоқтату» батырмасын басыңыз. Сызғыштан биіктікті $h$, датчиктен жылдамдықты $v$ оқыңыз.',
      'Кинетикалық энергияны $E_k$ есептеп жазыңыз. Кестеде $E_p$ мен толық энергия $E$ есептеледі.',
      'Үйкелісті қосып, тәжірибені қайталаңыз. Толық энергия қалай өзгереді?',
    ],
    questions: [
      'Шар қай нүктеде ең үлкен жылдамдыққа ие болады? Неге?',
      'Үйкеліс жоқ кезде толық энергия өзгерді ме?',
      'Үйкеліс бар кезде механикалық энергия қайда кетеді?',
    ],
  },
  en: {
    aim: 'To study how kinetic and potential energy turn into each other as a body moves.',
    equipment: ['A U-shaped track', 'Balls of different mass', 'An upright ruler', 'A speed sensor'],
    theory: [
      'A body raised to a height $h$ above the ground has potential energy $$E_p = mgh$$',
      'A moving body has kinetic energy $$E_k = {mv^2}/2$$',
      'As the ball rolls down, $E_p$ falls and $E_k$ grows. With no friction, their sum, the total mechanical energy $E = E_p + E_k$, stays the same.',
    ],
    steps: [
      'Choose the ball’s mass and the starting height $h_0$, then press "Release".',
      'Press "Pause" with the ball at different places on the track. Read the height $h$ on the ruler and the speed $v$ on the sensor.',
      'Work out the kinetic energy $E_k$ and enter it. The table works out $E_p$ and the total energy $E$.',
      'Turn on friction and repeat. How does the total energy change?',
    ],
    questions: [
      'Where on the track is the ball fastest? Why?',
      'Did the total energy change with no friction?',
      'With friction, where does the mechanical energy go?',
    ],
  },
};

const W = 900, H = 440, CX = 330, GY = 400, PX = 230, MASSES = [0.2, 0.5, 1];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'U-тәрізді науада домалайтын шар және энергия бағандары', m: 'Масса', h0: 'Бастапқы биіктік h₀', fr: 'Үйкеліс', off: 'жоқ', on: 'бар', go: 'Жіберу', pause: 'Тоқтату', cont: 'Жалғастыру', Ek: 'Кинетикалық энергия Eₖ', need: 'Алдымен шарды тоқтатып, Eₖ-ны жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Eₖ = ${v} Дж.`, col: { n: '№', m: 'm, кг', h: 'h, м', v: 'v, м/с', Ep: 'Eₚ, Дж', Ek: 'Eₖ, Дж', E: 'E, Дж', ch: 'Тексеру' }, speed: 'Жылдамдық', heat: 'Жылу Q', total: 'Толық E', zoom: 'Ұлғайтқыш', chart: 'Кинетикалық энергияның биіктікке тәуелділігі' },
      { scene: 'A ball rolling in a U-shaped track and energy bars', m: 'Mass', h0: 'Starting height h₀', fr: 'Friction', off: 'off', on: 'on', go: 'Release', pause: 'Pause', cont: 'Continue', Ek: 'Kinetic energy Eₖ', need: 'First pause the ball, then enter Eₖ.', ok: 'Correct!', bad: (v: string) => `Wrong. Eₖ = ${v} J.`, col: { n: 'No.', m: 'm, kg', h: 'h, m', v: 'v, m/s', Ep: 'Eₚ, J', Ek: 'Eₖ, J', E: 'E, J', ch: 'Check' }, speed: 'Speed', heat: 'Heat Q', total: 'Total E', zoom: 'Magnifier', chart: 'Kinetic energy against height' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 1, h0 = 1, mu = 0, x = -Math.sqrt(1 / 1.2), u = 0, running = false, paused = false, heat = 0;
    const reset = () => { x = -Math.sqrt(h0 / 1.2); u = 0; running = false; paused = false; heat = 0; pB.textContent = S.pause; eE.clear(); };
    const mSel = c.select<string>({ label: S.m, options: MASSES.map((m, i) => ({ value: String(i), text: `${c.n(m, 1)} ${c.t('кг', 'kg')}` })), value: '1', onChange: (v) => { mi = Number(v); reset(); } });
    const hS = c.slider({ label: S.h0, unit: c.t('м', 'm'), min: 0.3, max: 1.2, step: 0.1, value: h0, onInput: (v) => { h0 = v; reset(); } });
    const fSel = c.select<string>({ label: S.fr, options: [{ value: '0', text: S.off }, { value: '1', text: S.on }], value: '0', onChange: (v) => { mu = v === '1' ? 0.04 : 0; reset(); } });
    const gB = c.button(S.go, () => { reset(); running = true; });
    const pB = c.button(S.pause, () => { if (!running && !paused) return; paused = !paused; running = !paused; pB.textContent = paused ? S.cont : S.pause; eE.clear(); });
    const eE = c.entry({ label: S.Ek, unit: c.t('Дж', 'J') });
    const m = () => MASSES[mi];
    const hNow = () => Math.round(trackY(x) * 100) / 100;
    const vNow = () => Math.round(Math.abs(u) * 100) / 100;
    type Row = { m: number; h: number; v: number; Ek: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = eE.read();
      if (a === null || !paused) { c.msg.say(S.need); return; }
      const Ek = kinetic(m(), vNow()), ok = Math.abs(a - Ek) <= Math.max(0.03 * Ek, 0.01) + kit.slack(Ek);
      table.add({ m: m(), h: hNow(), v: vNow(), Ek: a, ok });
      series[mi].points.push([hNow(), a]); series[mi].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(Ek, 2)));
      c.result({ m: m(), h: hNow(), v: vNow(), Ek: a });
    }, 'pri');
    c.panel(c.group('', mSel.el, hS.el, fSel.el, c.acts(gB, pB)), c.group('', eE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => c.n(r.m, 1) },
      { head: S.col.h, cell: (r) => c.n(r.h, 2) },
      { head: S.col.v, cell: (r) => c.n(r.v, 2) },
      { head: S.col.Ep, cell: (r) => c.n(potential(r.m, r.h), 2) },
      { head: S.col.Ek, cell: (r) => c.n(r.Ek, 2) },
      { head: S.col.E, cell: (r) => c.n(potential(r.m, r.h) + r.Ek, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('h, м', 'h, m'), yLabel: c.t('Eₖ, Дж', 'Eₖ, J'), x: [0, 1.2], y: [0, 12], legend: true });
    const series = MASSES.map((mm, i) => chart.add({ name: `${c.n(mm, 1)} ${c.t('кг', 'kg')}`, color: ['#2f6fdf', '#2b8a3e', '#e8590c'][i], points: [], dots: true }));

    const X = (xm: number) => CX + xm * PX, Y = (ym: number) => GY - ym * PX;
    const rulerDraw = () => {
      kit.box(ctx, 30, Y(1.3), 34, 1.3 * PX, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: 64, y: GY, from: 0, to: 1.3, px: PX, minor: 0.01, major: 0.1, vertical: true, side: -1, tick: 8, size: 10, fmt: (v: number) => c.n(v, 1) });
    };
    c.view3d(() => ({ x, u, m: m(), mi, h0, heat, mu, running }));
    c.loop((dt) => {
      if (running) {
        const n = 20, h = dt / n;
        for (let i = 0; i < n; i++) { const r = step(x, u, h, m(), mu); x = r[0]; u = r[1]; heat += r[2]; }
        if (mu > 0 && Math.abs(u) < 0.005 && Math.abs(x) < 0.02) running = false;
      }
      st.begin();
      rulerDraw();
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 6; ctx.beginPath();
      for (let xm = -1.05; xm <= 1.05 + 1e-9; xm += 0.02) { const px = X(xm), py = Y(trackY(xm)); if (xm === -1.05) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.stroke();
      const r = 6 + mi * 3, s = 2.4 * x, nx = -s / Math.sqrt(1 + s * s), ny = 1 / Math.sqrt(1 + s * s);
      const bx = X(x) + nx * (r + 3), by = Y(trackY(x)) - ny * (r + 3);
      kit.circle(ctx, bx, by, r, '#ffd43b', D.ink, 1.5);
      kit.line(ctx, 64, Y(trackY(x)), X(x), Y(trackY(x)), D.ac, 1, [4, 3]);
      if (paused) kit.inset(ctx, [30, Y(trackY(x)) - 18, 80, 36], [620, 230, 160, 72], rulerDraw, S.zoom);
      // speed sensor and energy bars
      kit.box(ctx, 620, 20, 250, 50, '#212529', null, 8);
      kit.txt(ctx, `${S.speed}: ${c.n(Math.abs(u), 2)} ${c.t('м/с', 'm/s')}`, 745, 46, { size: 17, color: '#69db7c', weight: 700 });
      const Ep = potential(m(), trackY(x)), Ek = kinetic(m(), u), E0 = potential(m(), h0), BH = 120, base = 210;
      const bars: [string, number, string][] = [['Eₚ', Ep, '#2f6fdf'], ['Eₖ', Ek, '#2b8a3e'], [S.heat, heat, '#868e96'], [S.total, Ep + Ek + heat, '#495057']];
      bars.forEach(([name, val, col], i) => {
        const bx2 = 630 + i * 62, hh = E0 > 0 ? (val / E0) * BH : 0;
        kit.box(ctx, bx2, base - hh, 40, hh, col, null, 2);
        kit.line(ctx, bx2 - 4, base, bx2 + 44, base, D.ink, 1);
        kit.txt(ctx, name, bx2 + 20, base + 12, { size: 11 });
      });
      kit.txt(ctx, `g = ${c.n(G, 1)} ${c.t('Н/кг', 'N/kg')}`, 620, 330, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Массаны және биіктікті таңдап, «Жіберу» батырмасын басыңыз.', 'Choose the mass and height, then press "Release".'));
  },
});
