/** 9.1A-6 Free fall: a strobe photograph of a falling ball against a ruler; read the positions and find g. */
import * as kit from '../../kit';
import { PLANETS, fallen, gFrom, fallTime } from './physics';
import { mark } from '../_lib/D-mech';
import { magnifier } from '../_lib/QA-E';
import { withinHalf, panel } from '../_lib/QA-L';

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

const W = 900, H = 500, RX = 250, Y0 = 56, PX = 200, BX = 212, HMAX = 2, BR = 7;
const TAUS = [0.05, 0.1, 0.2];
const COLORS = ['#2f6fdf', '#868e96', '#e8590c', '#9c36b5'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ауасы сорылған түтіктегі түсіп бара жатқан шариктің стробоскоптық суреті және тік сызғыш', pl: 'Аспан денесі', tau: 'Жарқылдар арасы τ', drop: 'Тастау', n: 'Жарқыл нөмірі n', s: 'Координата s', need: 'Шарикті тастап, жарқылдағы координатаны енгізіңіз.', ok: (g: string) => `Дұрыс! g ≈ ${g} м/с².`, bad: (v: string) => `Қате. s ≈ ${v} см.`, zoom: 'Ұлғайтқыш: таңдалған жарқылдағы шарик және сызғыш, см', col: { n: '№', p: 'Дене', k: 'n', t: 't, с', s: 's, см', g: 'g = 2s/t², м/с²', ch: 'Тексеру' }, chart: 'Жолдың уақытқа тәуелділігі', strobe: 'стробоскоп', magnet: 'электромагнит', cut: 'Бұл жарқыл сызғыштан тыс; ең соңғысы алынды.', start: 'Аспан денесін таңдап, «Тастау» батырмасын басыңыз.', ready: 'Сурет дайын. Жарқылды таңдап, координатаны оқыңыз.', none: 'Сурет әлі түсірілмеген', bars: 'Көршілес жарқылдар арасындағы жолдар (1-ден 8-ге дейін)', tube: 'вакуум', cm: 'см' },
      { scene: 'A strobe photograph of a ball falling in an evacuated tube, and an upright ruler', pl: 'Planet or moon', tau: 'Time between flashes τ', drop: 'Drop', n: 'Flash number n', s: 'Position s', need: 'Drop the ball, then enter the position in the flash.', ok: (g: string) => `Correct! g ≈ ${g} m/s².`, bad: (v: string) => `Wrong. s ≈ ${v} cm.`, zoom: 'Magnifier: the ball in the chosen flash and the ruler, cm', col: { n: 'No.', p: 'Body', k: 'n', t: 't, s', s: 's, cm', g: 'g = 2s/t², m/s²', ch: 'Check' }, chart: 'Distance against time', strobe: 'strobe lamp', magnet: 'electromagnet', cut: 'That flash is below the ruler; the last one is shown.', start: 'Choose a body and press "Drop".', ready: 'The photo is ready. Choose a flash and read the position.', none: 'No photograph yet', bars: 'Distances between neighbouring flashes (1st to 8th)', tube: 'vacuum', cm: 'cm' },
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
    const sE = c.entry({ label: S.s, unit: S.cm });
    type Row = { p: number; k: number; tau: number; s: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = sE.read();
      if (!shot || v === null || v <= 0) { c.msg.say(S.need); return; }
      const k = n(), s = fallen(g(), k * tau()) * 100, ok = withinHalf(v, s, 1);
      table.add({ p: pi, k, tau: tau(), s: v, ok });
      series[pi].points.push([k * tau(), v / 100]); series[pi].points.sort((a, b) => a[0] - b[0]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(gFrom(v / 100, k * tau()), 2)) : S.bad(c.n(s, 1)));
      c.result({ body: PLANETS[pi].id, n: k, t: k * tau(), s_cm: v, g: Number(gFrom(v / 100, k * tau()).toFixed(3)) });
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

    // the ruler behind the tube: zero level with the centre of the ball at rest
    const ruler = (k: number) => {
      ctx.fillStyle = '#f6e7b4'; ctx.fillRect(RX, Y0 - 12, 44, HMAX * PX + 24);
      ctx.strokeStyle = '#b49a55'; ctx.lineWidth = 1.2 / k; ctx.strokeRect(RX, Y0 - 12, 44, HMAX * PX + 24);
      for (let i = 0; i <= HMAX * 100; i++) {
        const y = Y0 + (i / 100) * PX, L = i % 10 === 0 ? 16 : i % 5 === 0 ? 11 : 7;
        kit.line(ctx, RX, y, RX + L, y, D.ink, 0.8 / k);
        if (i % 10 === 0) kit.txt(ctx, String(i), RX + 31, y, { size: k < 3 ? 9 : 2.8 });
        else if (k >= 3 && i % 5 === 0) kit.txt(ctx, String(i), RX + 31, y, { size: 2.5, color: D.mute });
      }
    };
    const ball = (y: number, hl: boolean, k = 1) => {
      kit.circle(ctx, BX, y, BR, hl ? '#e8590c' : 'rgba(79,124,201,0.85)', D.line, 1 / k);
      kit.line(ctx, BX + BR, y, RX, y, hl ? D.red : 'rgba(61,64,72,0.3)', (hl ? 1.2 : 0.6) / k, hl ? undefined : [2, 2]);
    };
    c.view3d(() => ({ g: g(), planet: PLANETS[pi], tau: tau(), n: n(), N: N(), t, falling, shot }));
    c.loop((dt) => {
      const T = fallTime(g(), HMAX);
      if (falling) { t = Math.min(T, t + dt * 0.3); if (t >= T) { falling = false; shot = true; c.msg.say(S.ready); } }
      st.begin();
      // the evacuated glass tube with the electromagnet at the top
      kit.box(ctx, 176, 30, 128, H - 44, 'rgba(225,234,246,0.55)', '#9fb3cc', 14);
      kit.txt(ctx, S.tube, 240, H - 26, { size: 11, color: D.mute });
      kit.box(ctx, BX - 16, 26, 32, 18, '#8a5a2b', D.line, 3);
      kit.txt(ctx, S.magnet, BX - 26, 18, { size: 11, color: D.mute, align: 'left' });
      ruler(1);
      kit.txt(ctx, S.cm, RX + 22, Y0 - 22, { size: 10, color: D.mute });
      const N0 = N();
      for (let k = 1; k * tau() <= t + 1e-9 && k <= N0; k++) {
        const y = Y0 + fallen(g(), k * tau()) * PX;
        ball(y, shot && k === n());
        if (N0 <= 12 || k < 5 || k % 5 === 0) kit.txt(ctx, String(k), BX - 14, y, { size: 9, color: D.mute, align: 'right' });
      }
      if (!falling && !shot) ball(Y0, false);
      else kit.txt(ctx, '0', BX - 14, Y0, { size: 9, color: D.mute, align: 'right' });
      if (falling) kit.circle(ctx, BX, Y0 + fallen(g(), t) * PX, BR, '#4f7cc9', D.line, 1);
      // the strobe lamp: it flashes every τ while the ball falls
      const flash = falling && (t / tau()) % 1 < 0.25;
      if (flash) { ctx.fillStyle = 'rgba(255,236,153,0.35)'; ctx.beginPath(); ctx.moveTo(120, 236); ctx.lineTo(178, 60); ctx.lineTo(178, H - 30); ctx.closePath(); ctx.fill(); }
      kit.box(ctx, 40, 214, 72, 44, '#495057', null, 6); kit.circle(ctx, 114, 236, 13, flash ? '#fff3bf' : '#e9ecef', D.line);
      kit.box(ctx, 64, 258, 12, 40, D.metalDark, null, 2); kit.box(ctx, 46, 296, 48, 8, D.metalDark, null, 2);
      kit.txt(ctx, S.strobe, 76, 318, { size: 11, color: D.mute });
      kit.txt(ctx, `τ = ${c.n(tau(), 2)} ${c.t('с', 's')}`, 76, 338, { size: 13, weight: 600 });
      // the magnifier and the flash data
      const k = n(), y = Y0 + fallen(g(), k * tau()) * PX;
      if (shot) magnifier(ctx, [BX + 2, y - 13, 84, 26], [350, 40, 336, 104], (q) => { ruler(q); ball(y, true, q); }, S.zoom);
      else { panel(ctx, 350, 40, 336, 104); kit.txt(ctx, S.none, 518, 92, { size: 13, color: D.mute }); kit.txt(ctx, S.zoom, 352, 31, { size: 11, align: 'left', color: D.mute }); }
      panel(ctx, 702, 40, 178, 104);
      kit.txt(ctx, `n = ${k}`, 716, 66, { size: 15, align: 'left', weight: 700 });
      kit.txt(ctx, `t = nτ = ${c.n(k * tau(), 2)} ${c.t('с', 's')}`, 716, 94, { size: 13, align: 'left' });
      kit.txt(ctx, PLANETS[pi][c.lang], 716, 122, { size: 13, align: 'left', color: D.mute });
      // distances between neighbouring flashes: they grow as 1 : 3 : 5 : …
      panel(ctx, 350, 172, 530, 260, S.bars);
      const shown = shot ? Math.min(8, N0) : 0, top = Math.max(1e-6, fallen(g(), shown * tau()) - fallen(g(), (shown - 1) * tau()));
      for (let i = 1; i <= 8; i++) {
        const x = 350 + 30 + (i - 1) * 62, base = 404;
        kit.line(ctx, x - 4, base, x + 40, base, D.rule, 1);
        if (i <= shown) {
          const d = fallen(g(), i * tau()) - fallen(g(), (i - 1) * tau()), hh = (d / top) * 190;
          kit.box(ctx, x, base - hh, 36, hh, 'rgba(47,111,223,0.55)', '#1c4fa8', 2);
        }
        kit.txt(ctx, `${i}`, x + 18, base + 12, { size: 11, color: D.mute });
      }
    });
    c.msg.say(S.start);
  },
});
