/** 8.1-7 Diffusion of two gases after a partition is lifted, and the Brownian motion of a large particle. */
import * as kit from '../../kit';
import { stripChart } from '../_lib/QA-H';
import { rmsSpeed, modelSpeed, modelFreePath, mixedShare, diffusionRatio } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Диффузия мен Броун қозғалысын модельде бақылап, диффузия жылдамдығының температураға тәуелділігін зерттеу.',
    equipment: ['Екі газы бар ыдыстың моделі (ортасында бөгет)', 'Броун бөлшегі бар микроскоп көрінісінің моделі', 'Температура реттегіші', 'Секундомер'],
    theory: [
      'Заттың молекулалары үздіксіз және ретсіз қозғалады. Сондықтан жанасқан екі зат бір-біріне өздігінен араласады. Бұл құбылыс диффузия деп аталады.',
      'Температура артқанда молекулалардың жылдамдығы артады: $$v = √{{3 R T}/M}$$ мұндағы $T$ — абсолют температура, $M$ — мольдік масса. Сондықтан ыстық газда диффузия тезірек жүреді.',
      'Броун қозғалысы — сұйықтағы не газдағы ұсақ бөлшектің молекулалардың соққыларынан болатын ретсіз қозғалысы. Ол молекулалардың қозғалысын дәлелдейді.',
    ],
    steps: [
      '«Диффузия» режимінде температураны таңдап, «Бөгетті алу» батырмасын басыңыз.',
      'Қызыл молекулалардың оң жақ бөлікке өтуін бақылаңыз. Олардың $40\\%$-ы өткенде араласу уақыты $τ$ кестеге өздігінен жазылады.',
      'Тәжірибені $200$, $300$, $400$, $500$, $600$ К температурада қайталап, $τ(T)$ графигін қараңыз.',
      '«Броун қозғалысы» режимінде үлкен бөлшектің ізін бақылап, температура артқанда қозғалыс қалай өзгеретінін сипаттаңыз.',
    ],
    questions: [
      'Температура артқанда араласу уақыты қалай өзгерді? Неге?',
      'Неге қатты денелерде диффузия өте баяу жүреді?',
      'Броун бөлшегінің қозғалысы неге ретсіз? Оны не қозғайды?',
      'Күнделікті өмірден диффузияның екі мысалын келтіріңіз.',
    ],
  },
  en: {
    aim: 'To observe diffusion and Brownian motion in a model and to find how the rate of diffusion depends on temperature.',
    equipment: ['A model of a box with two gases and a partition', 'A model of a microscope view with a Brownian particle', 'A temperature control', 'A stopwatch'],
    theory: [
      'The molecules of a substance move all the time, at random. So two substances in contact mix by themselves. This is called diffusion.',
      'When the temperature rises, the molecules move faster: $$v = √{{3 R T}/M}$$ where $T$ is the absolute temperature and $M$ the molar mass. So diffusion is faster in a hot gas.',
      'Brownian motion is the random motion of a small particle in a liquid or gas caused by molecules hitting it. It is evidence that molecules move.',
    ],
    steps: [
      'In "Diffusion" mode choose the temperature and press "Lift the partition".',
      'Watch the red molecules move into the right half. When $40\\%$ of them have crossed, the mixing time $τ$ is recorded by itself.',
      'Repeat at $200$, $300$, $400$, $500$ and $600$ K and look at the $τ(T)$ graph.',
      'In "Brownian motion" mode follow the track of the large particle and describe how the motion changes when the temperature rises.',
    ],
    questions: [
      'How did the mixing time change when the temperature rose? Why?',
      'Why is diffusion very slow in solids?',
      'Why is the motion of a Brownian particle random? What moves it?',
      'Give two examples of diffusion from everyday life.',
    ],
  },
};

type Mode = 'diff' | 'brown';
const W = 900, H = 440, BX = 30, BY = 44, BW = 440, BH = 370, MID = BX + BW / 2, N = 240;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Екі газы бар ыдыс моделі немесе микроскоп астындағы Броун бөлшегі', mode: 'Режим', modes: { diff: 'Диффузия', brown: 'Броун қозғалысы' }, T: 'Температура T', lift: 'Бөгетті алу', reset: 'Қайта бастау', clear: 'Ізді өшіру', hist: 'Оң жаққа өткен қызыл молекулалар үлесі, %', mixed: 'Оң жаққа өткен қызыл молекулалар', done: (t: string) => `Араласу уақыты τ = ${t} с жазылды. Басқа температурада қайталаңыз.`, ready: 'Температураны таңдап, бөгетті алыңыз.', brown: 'Үлкен бөлшектің ізін бақылаңыз. Температураны өзгертіп көріңіз.', col: { n: '№', m: 'Режим', T: 'T, К', tau: 'τ, с', r: 'Нәтиже' }, chart: 'Араласу уақытының температураға тәуелділігі', v: 'Азот молекулаларының орташа жылдамдығы', s: 'с', shift: 'Бөлшектің орын ауыстыруы', model: 'модель уақыты', gasA: 'газ 1', gasB: 'газ 2' },
      { scene: 'A model box with two gases, or a Brownian particle under a microscope', mode: 'Mode', modes: { diff: 'Diffusion', brown: 'Brownian motion' }, T: 'Temperature T', lift: 'Lift the partition', reset: 'Start again', clear: 'Clear the track', hist: 'Share of red molecules on the right, %', mixed: 'Red molecules now on the right', done: (t: string) => `Mixing time τ = ${t} s recorded. Repeat at another temperature.`, ready: 'Choose the temperature and lift the partition.', brown: 'Follow the track of the large particle. Try changing the temperature.', col: { n: 'No.', m: 'Mode', T: 'T, K', tau: 'τ, s', r: 'Result' }, chart: 'Mixing time against temperature', v: 'Average speed of nitrogen molecules', s: 's', shift: 'Displacement of the particle', model: 'model time', gasA: 'gas 1', gasB: 'gas 2' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Mode = 'diff', T = 300, open = false, tau = 0, logged = false;
    const xs: number[] = [], ys: number[] = [], ang: number[] = [], red: boolean[] = [];
    let hist: [number, number][] = [], histT = 0;
    let big = { x: 0, y: 0, vx: 0, vy: 0, x0: 0, y0: 0 }, trail: [number, number][] = [];
    const reset = () => {
      open = false; tau = 0; logged = false; trail = []; hist = [[0, 0]]; histT = 0;
      for (let i = 0; i < N; i++) {
        red[i] = i % 2 === 0;
        xs[i] = mode === 'diff' ? (red[i] ? BX + 6 + Math.random() * (BW / 2 - 12) : MID + 6 + Math.random() * (BW / 2 - 12)) : BX + 6 + Math.random() * (BW - 12);
        ys[i] = BY + 6 + Math.random() * (BH - 12); ang[i] = Math.random() * Math.PI * 2;
      }
      big = { x: MID, y: BY + BH / 2, vx: 0, vy: 0, x0: MID, y0: BY + BH / 2 };
      sync(); c.msg.say(mode === 'diff' ? S.ready : S.brown);
    };
    const mSel = c.select<Mode>({ label: S.mode, options: (['diff', 'brown'] as Mode[]).map((m) => ({ value: m, text: S.modes[m] })), value: 'diff', onChange: (v) => { mode = v; reset(); } });
    const tS = c.slider({ label: S.T, unit: c.t('К', 'K'), min: 200, max: 600, step: 50, value: T, onInput: (v) => { T = v; if (mode === 'diff') reset(); } });
    const liftB = c.button(S.lift, () => { if (mode === 'diff') { open = true; sync(); } else trail = []; });
    const resB = c.button(S.reset, () => reset(), 'ghost');
    type Row = { m: Mode; T: number; tau: number; r: string };
    const share = () => mixedShare(xs, red, MID);
    const recB = c.button(c.w.record, () => {
      const r = mode === 'diff' ? `${S.mixed}: ${c.n(share() * 100, 0)} %` : `${S.shift}: ${c.n(Math.hypot(big.x - big.x0, big.y - big.y0) / 10, 1)} ${c.t('мкм', 'μm')}`;
      table.add({ m: mode, T, tau, r }); c.result({ mode, T_K: T, tau_s: Math.round(tau * 10) / 10, result: r });
    });
    const sync = () => { liftB.textContent = mode === 'diff' ? S.lift : S.clear; liftB.disabled = mode === 'diff' && open; };
    c.panel(c.group('', mSel.el, tS.el, c.acts(liftB, resB)), c.group('', c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => S.modes[r.m] },
      { head: S.col.T, cell: (r) => c.n(r.T, 0) },
      { head: S.col.tau, cell: (r) => c.n(r.tau, 1) },
      { head: S.col.r, cell: (r) => r.r },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('T, К', 'T, K'), yLabel: c.t('τ, с', 'τ, s'), x: [150, 650], y: [0, 30], autoY: true });
    const dots = chart.add({ name: '', color: D.ac, points: [], dots: true });

    const walk = (dt: number) => {
      const v = modelSpeed(T), lam = modelFreePath(T), pTurn = 1 - Math.exp((-v * dt) / lam);
      for (let i = 0; i < N; i++) {
        if (Math.random() < pTurn) ang[i] = Math.random() * Math.PI * 2;
        let x = xs[i] + Math.cos(ang[i]) * v * dt, y = ys[i] + Math.sin(ang[i]) * v * dt;
        const wall = mode === 'diff' && !open;
        if (x < BX + 3 || x > BX + BW - 3 || (wall && (xs[i] < MID) !== (x < MID))) { ang[i] = Math.PI - ang[i]; x = xs[i]; }
        if (y < BY + 3 || y > BY + BH - 3) { ang[i] = -ang[i]; y = ys[i]; }
        xs[i] = x; ys[i] = y;
      }
    };
    c.view3d(() => ({ mode, T, open, tau, xs, ys, red, big, trail, share: share(), box: [BX, BY, BW, BH] }));
    c.loop((dt) => {
      walk(mode === 'brown' ? dt * 3 : dt);
      if (mode === 'diff' && open) {
        tau += dt; histT += dt;
        if (histT >= 0.2) { histT = 0; hist.push([tau, share() * 100]); }
        if (!logged && share() >= 0.4) {
          logged = true; table.add({ m: 'diff', T, tau, r: `${S.mixed}: 40 %` });
          dots.points.push([T, tau]); chart.draw();
          c.msg.say(S.done(c.n(tau, 1))); c.result({ mode, T_K: T, tau_s: Math.round(tau * 10) / 10 });
        }
      }
      if (mode === 'brown') {
        tau += dt;
        const g = 1.5, sig = 22 * Math.sqrt(T / 300) * Math.sqrt(2 * g);
        const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
        big.vx += -g * big.vx * dt + sig * Math.sqrt(dt) * gauss(); big.vy += -g * big.vy * dt + sig * Math.sqrt(dt) * gauss();
        big.x += big.vx * dt; big.y += big.vy * dt;
        if (big.x < BX + 16 || big.x > BX + BW - 16) { big.vx = -big.vx; big.x = kit.clamp(big.x, BX + 16, BX + BW - 16); }
        if (big.y < BY + 16 || big.y > BY + BH - 16) { big.vy = -big.vy; big.y = kit.clamp(big.y, BY + 16, BY + BH - 16); }
        trail.push([big.x, big.y]); if (trail.length > 3000) trail.shift();
      }
      st.begin();
      kit.box(ctx, BX - 4, BY - 4, BW + 8, BH + 8, mode === 'brown' ? '#f7fbff' : '#fbfbfd', D.line, 6);
      for (let i = 0; i < N; i++) kit.circle(ctx, xs[i], ys[i], mode === 'brown' ? 2 : 3.2, mode === 'brown' ? 'rgba(98,101,111,0.6)' : red[i] ? D.red : '#2f6fdf', null);
      if (mode === 'diff') {
        if (!open) kit.box(ctx, MID - 3, BY - 4, 6, BH + 8, D.metalDark, null, 1);
        else kit.line(ctx, MID, BY, MID, BY + BH, D.mute, 1, [4, 4]);
        kit.txt(ctx, S.gasA, BX + BW / 4, BY - 20, { size: 13, weight: 600, color: D.red });
        kit.txt(ctx, S.gasB, BX + (3 * BW) / 4, BY - 20, { size: 13, weight: 600, color: '#2f6fdf' });
        const f = share();
        kit.txt(ctx, S.mixed, 500, 190, { size: 13, align: 'left' });
        kit.box(ctx, 500, 206, 360, 22, '#f2f3f6', D.line, 4);
        kit.box(ctx, 500, 206, 360 * Math.min(1, f / 0.5), 22, 'rgba(214,69,53,0.6)', null, 4);
        kit.line(ctx, 500 + 360 * 0.8, 200, 500 + 360 * 0.8, 234, D.ink, 1.5, [3, 3]);
        kit.txt(ctx, `${c.n(f * 100, 0)} %`, 680, 217, { size: 13, weight: 600 });
        kit.txt(ctx, '40 %', 500 + 360 * 0.8, 246, { size: 11, color: D.mute });
        kit.txt(ctx, `τ = ${c.n(tau, 1)} ${S.s} (${S.model})`, 500, 276, { size: 14, align: 'left', weight: 600 });
        kit.txt(ctx, `D / D₃₀₀ ≈ ${c.n(diffusionRatio(T), 2)}`, 500, 300, { size: 13, align: 'left', color: D.mute });
        const tEnd = Math.max(20, Math.ceil(tau / 10) * 10);
        stripChart(ctx, 530, 336, 330, 70, hist, { t1: tEnd, y0: 0, y1: 50, ystep: 25, ref: 40, color: D.red, lang: c.lang, title: S.hist, xl: `τ, ${S.s} (0…${c.n(tEnd, 0)})` });
      } else {
        ctx.strokeStyle = 'rgba(29,43,216,0.55)'; ctx.lineWidth = 1.3; ctx.beginPath();
        trail.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
        kit.circle(ctx, big.x, big.y, 12, '#d9a400', '#9b7a4f', 1.5);
        kit.line(ctx, BX + 20, BY + BH - 16, BX + 120, BY + BH - 16, D.ink, 2);
        kit.txt(ctx, c.t('10 мкм', '10 μm'), BX + 70, BY + BH - 28, { size: 11 });
        kit.txt(ctx, `${S.shift}: ${c.n(Math.hypot(big.x - big.x0, big.y - big.y0) / 10, 1)} ${c.t('мкм', 'μm')}`, 500, 190, { size: 13, align: 'left' });
        kit.txt(ctx, `τ = ${c.n(tau, 1)} ${S.s}`, 500, 214, { size: 14, align: 'left', weight: 600 });
      }
      kit.txt(ctx, `T = ${c.n(T, 0)} ${c.t('К', 'K')}  (t = ${c.n(T - 273, 0)} °C)`, 500, 70, { size: 16, align: 'left', weight: 600 });
      kit.txt(ctx, `${S.v}:`, 500, 104, { size: 13, align: 'left', color: D.mute });
      kit.txt(ctx, `v ≈ ${c.n(rmsSpeed(T), 0)} ${c.t('м/с', 'm/s')}`, 500, 128, { size: 15, align: 'left' });
    });
    reset();
  },
});
