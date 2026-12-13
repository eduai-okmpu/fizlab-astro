/** 9.1A-6 Free fall: a strobe photograph of a falling ball against a ruler; read the positions and find g. */
import * as kit from '../../kit';
import { PLANETS, fallen, gFrom, fallTime, speedAt } from './physics';
import { mark } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Еркін түсетін шариктің стробоскоптық суреті бойынша қозғалыстың теңүдемелі екенін көрсету және еркін түсу үдеуін анықтау.',
    equipment: ['Тік сызғыш ($2$ м)', 'Шарик', 'Стробоскоп (жарқылдар арасы $τ$)', 'Фотокамера', 'Ауасыз камера (вакуум)'],
    theory: [
      'Ауа кедергісі болмаса, барлық денелер бірдей үдеумен түседі. Бұл — еркін түсу, оның үдеуі Жерде $g ≈ 9,8$ м/с².',
      'Тыныштықтан басталған еркін түсуде жол: $$s = {gt^2}/2$$ сондықтан $$g = {2s}/{t^2}$$',
      'Бірдей $τ$ уақыт аралықтарындағы жолдар $1 : 3 : 5 : 7 : …$ қатынасындай өседі, ал көршілес аралықтардың айырмасы тұрақты: $Δs = gτ^2$.',
    ],
    steps: [
      'Аспан денесін және жарқылдар арасындағы уақытты $τ$ таңдаңыз. «Тастау» батырмасын басыңыз.',
      'Жарқыл нөмірін $n$ таңдаңыз. Осы жарқылдағы шарик центрінің координатасын $s$ ұлғайтқыштағы сызғыштан оқып, енгізіңіз.',
      'Кестеде $t = nτ$ және $g = {2s}/{t^2}$ есептеледі. Әр түрлі $n$ үшін кемінде бес өлшеу жасаңыз.',
      'Басқа аспан денесімен қайталаңыз. $s(t)$ графиктерін салыстырыңыз.',
    ],
    questions: [
      'Шариктің бірдей уақыт аралықтарындағы жолдары қалай өзгереді? Бұл қозғалыстың түрі туралы не айтады?',
      'Әр түрлі $n$ үшін алынған $g$ мәндері бірдей ме? Ауытқудың себебі неде?',
      'Айда қауырсын мен балға бірдей түсе ме? Неге?',
      'Жерде $2$ м биіктіктен түсетін дененің соңғы жылдамдығы қандай?',
    ],
  },
  en: {
    aim: 'To show from a strobe photograph of a falling ball that free fall is uniformly accelerated, and to find the free-fall acceleration.',
    equipment: ['An upright ruler ($2$ m)', 'A ball', 'A strobe lamp (flashes every $τ$)', 'A camera', 'A vacuum chamber'],
    theory: [
      'Without air resistance all bodies fall with the same acceleration. This is free fall; on Earth its acceleration is $g ≈ 9.8$ m/s².',
      'For free fall from rest the distance is $$s = {gt^2}/2$$ so $$g = {2s}/{t^2}$$',
      'In equal time intervals $τ$ the distances grow as $1 : 3 : 5 : 7 : …$, and the difference of neighbouring intervals is constant: $Δs = gτ^2$.',
    ],
    steps: [
      'Choose the planet or moon and the time between flashes $τ$. Press "Drop".',
      'Choose the flash number $n$. Read the position $s$ of the centre of the ball in that flash on the ruler in the magnifier and enter it.',
      'The table works out $t = nτ$ and $g = {2s}/{t^2}$. Make at least five measurements for different $n$.',
      'Repeat on another body. Compare the $s(t)$ graphs.',
    ],
    questions: [
      'How do the distances in equal time intervals change? What does this say about the motion?',
      'Are the values of $g$ for different $n$ the same? What causes the differences?',
      'Would a feather and a hammer fall together on the Moon? Why?',
      'How fast is a body moving after falling $2$ m on Earth?',
    ],
  },
};

const W = 900, H = 500, RX = 330, Y0 = 50, PX = 200, BX = 300, HMAX = 2;
const TAUS = [0.05, 0.1, 0.2];
const COLORS = ['#2f6fdf', '#868e96', '#e8590c', '#9c36b5'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Стробоскоппен түсірілген түсіп бара жатқан шарик және тік сызғыш', pl: 'Аспан денесі', tau: 'Жарқылдар арасы τ', drop: 'Тастау', n: 'Жарқыл нөмірі n', s: 'Координата s', need: 'Шарикті тастап, жарқылдағы координатаны енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. s = ${v} см.`, zoom: 'Ұлғайтқыш', col: { n: '№', p: 'Дене', k: 'n', t: 't, с', s: 's, см', g: 'g = 2s/t², м/с²', ch: 'Тексеру' }, chart: 'Жолдың уақытқа тәуелділігі', strobe: 'стробоскоп', cut: 'Бұл жарқыл сызғыштан тыс; ең соңғысы алынды.', start: 'Аспан денесін таңдап, «Тастау» батырмасын басыңыз.' },
      { scene: 'A strobe photograph of a falling ball and an upright ruler', pl: 'Planet or moon', tau: 'Time between flashes τ', drop: 'Drop', n: 'Flash number n', s: 'Position s', need: 'Drop the ball, then enter the position in the flash.', ok: 'Correct!', bad: (v: string) => `Wrong. s = ${v} cm.`, zoom: 'Magnifier', col: { n: 'No.', p: 'Body', k: 'n', t: 't, s', s: 's, cm', g: 'g = 2s/t², m/s²', ch: 'Check' }, chart: 'Distance against time', strobe: 'strobe lamp', cut: 'That flash is below the ruler; the last one is shown.', start: 'Choose a body and press "Drop".' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 0, ti = 1, nSel = 3, t = 0, falling = false, shot = false;
    const g = () => PLANETS[pi].g, tau = () => TAUS[ti];
    const N = () => Math.floor(fallTime(g(), HMAX) / tau() + 1e-9);
    const n = () => Math.min(nSel, N());
    const reset = () => { t = 0; falling = false; shot = false; sE.clear(); };
    const pS = c.select<string>({ label: S.pl, options: PLANETS.map((p, i) => ({ value: String(i), text: p[c.lang] })), value: '0', onChange: (v) => { pi = Number(v); reset(); } });
    const tS = c.select<string>({ label: S.tau, options: TAUS.map((x, i) => ({ value: String(i), text: `${c.n(x, 2)} ${c.t('с', 's')}` })), value: '1', onChange: (v) => { ti = Number(v); reset(); } });
    const dB = c.button(S.drop, () => { reset(); falling = true; });
    const nS = c.slider({ label: S.n, unit: '', min: 1, max: 30, step: 1, value: nSel, onInput: (v) => { nSel = v; sE.clear(); if (v > N()) c.msg.say(S.cut); } });
    const sE = c.entry({ label: S.s, unit: c.t('см', 'cm') });
    type Row = { p: number; k: number; tau: number; s: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = sE.read();
      if (!shot || v === null) { c.msg.say(S.need); return; }
      const k = n(), s = fallen(g(), k * tau()) * 100, ok = Math.abs(v - s) <= 0.55;
      table.add({ p: pi, k, tau: tau(), s: v, ok });
      series[pi].points.push([k * tau(), v / 100]); series[pi].points.sort((a, b) => a[0] - b[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(s, 1)));
      c.result({ body: PLANETS[pi].id, n: k, t: k * tau(), s_cm: v, g: gFrom(v / 100, k * tau()) });
    }, 'pri');
    c.panel(c.group('', pS.el, tS.el, c.acts(dB)), c.group('', nS.el, sE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => PLANETS[r.p][c.lang] },
      { head: S.col.k, cell: (r) => String(r.k) },
      { head: S.col.t, cell: (r) => c.n(r.k * r.tau, 2) },
      { head: S.col.s, cell: (r) => c.n(r.s, 1) },
      { head: S.col.g, cell: (r) => c.n(gFrom(r.s / 100, r.k * r.tau), 2) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('t, с', 't, s'), yLabel: c.t('s, м', 's, m'), x: [0, 1.6], y: [0, 2], legend: true });
    const series = PLANETS.map((p, i) => chart.add({ name: p[c.lang], color: COLORS[i], points: [], dots: true }));
    PLANETS.forEach((p, i) => { const q: [number, number][] = []; for (let x = 0; x <= fallTime(p.g, HMAX) + 1e-9; x += 0.02) q.push([x, fallen(p.g, x)]); chart.add({ name: '', color: COLORS[i], points: q, dash: [4, 4] }); });
    chart.draw();

    const ruler = () => {
      kit.box(ctx, RX, Y0 - 10, 46, HMAX * PX + 20, '#f3e3b9', D.woodDark, 2);
      for (let i = 0; i <= HMAX * 100; i++) {
        const y = Y0 + (i / 100) * PX, L = i % 10 === 0 ? 14 : i % 5 === 0 ? 9 : 5;
        kit.line(ctx, RX, y, RX + L, y, D.ink, 0.6);
        if (i % 10 === 0) kit.txt(ctx, String(i), RX + 30, y, { size: 9 });
      }
    };
    const ball = (y: number, alpha: number, hl = false) => {
      ctx.globalAlpha = alpha; kit.circle(ctx, BX, y, 8, hl ? '#e8590c' : '#4f7cc9', D.line, 1); ctx.globalAlpha = 1;
      kit.line(ctx, BX - 12, y, RX + 2, y, hl ? D.red : 'rgba(61,64,72,0.35)', hl ? 1 : 0.6);
    };
    c.loop((dt) => {
      const T = fallTime(g(), HMAX);
      if (falling) { t = Math.min(T, t + dt * 0.3); if (t >= T) { falling = false; shot = true; c.msg.say(c.t('Сурет дайын. Жарқылды таңдап, координатаны оқыңыз.', 'The photo is ready. Choose a flash and read the position.')); } }
      st.begin();
      ctx.fillStyle = '#f1f3f6'; ctx.fillRect(220, 10, 190, H - 20);
      kit.txt(ctx, c.t('вакуум', 'vacuum'), 240, 24, { size: 10, color: D.mute, align: 'left' });
      ruler();
      kit.box(ctx, BX - 14, Y0 - 30, 28, 14, D.metalDark, null, 2);
      for (let k = 1; k * tau() <= t + 1e-9; k++) {
        const y = Y0 + fallen(g(), k * tau()) * PX;
        if (y > Y0 + HMAX * PX + 1e-6) break;
        ball(y, 0.85, shot && k === n());
        if (k % 5 === 0 || k < 5) kit.txt(ctx, String(k), BX - 26, y, { size: 9, color: D.mute, align: 'right' });
      }
      ball(Y0, 0.85);
      kit.txt(ctx, '0', BX - 26, Y0, { size: 9, color: D.mute, align: 'right' });
      if (falling) kit.circle(ctx, BX, Y0 + fallen(g(), t) * PX, 8, '#4f7cc9', D.line, 1);
      // strobe lamp and camera
      kit.box(ctx, 60, 200, 70, 46, '#495057', null, 6); kit.circle(ctx, 130, 223, 14, falling && (t / tau()) % 1 < 0.2 ? '#fff3bf' : '#e9ecef', D.line);
      kit.txt(ctx, S.strobe, 95, 262, { size: 11, color: D.mute });
      kit.txt(ctx, `τ = ${c.n(tau(), 2)} ${c.t('с', 's')}`, 95, 280, { size: 12 });
      kit.txt(ctx, `g = ${c.n(g(), 2)} ${c.t('м/с²', 'm/s²')}`, 95, 300, { size: 12, color: D.mute });
      if (shot) {
        const k = n(), y = Y0 + fallen(g(), k * tau()) * PX;
        kit.inset(ctx, [BX - 14, y - 18, 96, 36], [520, 40, 340, 128], () => { ruler(); ball(y, 1, true); }, S.zoom);
        kit.txt(ctx, `n = ${k},  t = nτ = ${c.n(k * tau(), 2)} ${c.t('с', 's')}`, 520, 196, { size: 14, align: 'left', weight: 600 });
        kit.txt(ctx, `v = ${c.n(speedAt(g(), k * tau()), 2)} ${c.t('м/с', 'm/s')}`, 520, 220, { size: 12, align: 'left', color: D.mute });
      }
      kit.txt(ctx, c.t('см', 'cm'), RX + 30, Y0 - 22, { size: 10, color: D.mute });
    });
    c.msg.say(S.start);
  },
});
