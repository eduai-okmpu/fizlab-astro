/** 11.2C-1 Time dilation and length contraction: a ship with a light clock flies between two planets (Earth stopwatch read), then is photographed over an Earth ruler. */
import * as kit from '../../kit';
import { gamma, dilated, contracted, halfShift, SHIPS } from './physics';
import { ship } from '../_lib/M-wave';
import { dial, lightClock } from '../_lib/Q-optics-rel';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жылдам қозғалатын кемедегі уақыттың баяулауын және кеме ұзындығының қысқаруын бақылау, Лоренц көбейткішінің $γ$ жылдамдыққа тәуелділігін тексеру.',
    equipment: ['Жарық сағаты бар ғарыш кемесі (модель)', 'Жердегі секундомер', 'Жердегі ұзын сызғыш (бөлік құны $1$ м) және фотокамера'],
    theory: [
      'Салыстырмалылықтың арнайы теориясының постулаттары: барлық инерциялық санақ жүйелерінде физика заңдары бірдей; вакуумдағы жарық жылдамдығы $c$ барлық инерциялық санақ жүйелерінде бірдей және жарық көзінің қозғалысына тәуелді емес.',
      'Жарық сағатында фотон екі айнаның арасында жүреді. Кемеде ол тік жолмен жүреді, ал Жерден қарағанда кеме қозғалып бара жатқандықтан, фотон көлбеу, ұзынырақ жолмен жүреді. Жарық жылдамдығы екі жүйеде де бірдей, сондықтан Жердегі сағат бойынша көбірек уақыт өтеді.',
      'Кемеде бір нүктеде болған екі оқиғаның арасындағы уақыт кеме сағатымен $Δt_0$ болсын (меншікті уақыт). Жердегі сағаттар бойынша бұл уақыт ұзағырақ: $$Δt = {Δt_0}/{√{1 - {v^2}/{c^2}}} = γ Δt_0$$',
      'Қозғалыстағы дененің қозғалыс бағытындағы ұзындығы қысқарады: $$l = l_0 √{1 - {v^2}/{c^2}} = {l_0}/γ$$ мұндағы $l_0$ — дененің меншікті ұзындығы, $γ = 1/{√{1 - {v^2}/{c^2}}}$ — Лоренц көбейткіші.',
    ],
    steps: [
      '«Уақыт» бөлімінде кеменің жылдамдығын $v$ орнатып, кемені ұшырыңыз. Кеме сағаты $Δt_0 = 10$ с көрсеткенде кеме $B$ планетасына жетеді.',
      'Жердегі секундомердің көрсетуін $Δt$ ұлғайтқыштан оқып, енгізіңіз де, кестеге жазыңыз. Кестеде $γ = {Δt}/{Δt_0}$ есептеледі.',
      '«Ұзындық» бөлімінде кемені таңдап, ұшырыңыз. Кеменің құйрығы сызғыштың нөлінен өткенде Жерден суретке түсіріледі. Сызғыш бойынша кеменің ұзындығын $l$ оқып, кестеге жазыңыз. Кестеде $γ = {l_0}/l$ есептеледі.',
      'Жылдамдықты өзгертіп, әр бөлімде кемінде 4 рет өлшеңіз. Өлшенген $γ$ мәндерін графиктегі формула қисығымен салыстырыңыз.',
    ],
    questions: [
      'Неліктен $v = 0,1c$ жылдамдықта уақыттың баяулауы мен ұзындықтың қысқаруы аз байқалады?',
      'Кемедегі ғарышкер өз сағатының баяу жүргенін байқай ма? Неге?',
      'Меншікті ұзындығы $100$ м кеме $0,8c$ жылдамдықпен ұшып барады. Жерден өлшенген оның ұзындығы қандай?',
      'Атмосфераның жоғарғы қабатында пайда болатын мюондардың өмір сүру уақыты $2,2$ мкс. Олар неліктен Жер бетіне дейін жете алады?',
    ],
  },
  en: {
    aim: 'To observe time dilation on a fast ship and the contraction of the ship’s length, and to check how the Lorentz factor $γ$ depends on speed.',
    equipment: ['A model spaceship with a light clock', 'A stopwatch on Earth', 'A long ruler on Earth (divisions of $1$ m) and a camera'],
    theory: [
      'The postulates of special relativity: the laws of physics are the same in all inertial frames of reference; the speed of light in a vacuum $c$ is the same in all inertial frames and does not depend on the motion of the source.',
      'In a light clock a photon travels between two mirrors. On the ship it goes straight up and down, but seen from Earth the ship moves on, so the photon travels along a slanted, longer path. The speed of light is the same in both frames, so more time passes on the Earth clock.',
      'Let two events at one place on the ship be $Δt_0$ apart by the ship’s clock (the proper time). By the Earth clocks the time between them is longer: $$Δt = {Δt_0}/{√{1 - {v^2}/{c^2}}} = γ Δt_0$$',
      'A moving body is shorter along its direction of motion: $$l = l_0 √{1 - {v^2}/{c^2}} = {l_0}/γ$$ where $l_0$ is the proper length of the body and $γ = 1/{√{1 - {v^2}/{c^2}}}$ is the Lorentz factor.',
    ],
    steps: [
      'In the "Time" part set the speed $v$ of the ship and launch it. The ship reaches planet $B$ when its clock shows $Δt_0 = 10$ s.',
      'Read the Earth stopwatch $Δt$ in the magnifier, enter it and record it. The table works out $γ = {Δt}/{Δt_0}$.',
      'In the "Length" part choose a ship and launch it. A photo is taken from Earth when the tail of the ship passes the zero of the ruler. Read the length $l$ of the ship on the ruler and record it. The table works out $γ = {l_0}/l$.',
      'Change the speed and measure at least 4 times in each part. Compare the measured values of $γ$ with the curve of the formula on the graph.',
    ],
    questions: [
      'Why are time dilation and length contraction hardly noticeable at $v = 0.1c$?',
      'Does the astronaut on the ship notice that their own clock runs slow? Why?',
      'A ship with a proper length of $100$ m flies at $0.8c$. What is its length measured from Earth?',
      'Muons made high in the atmosphere live for $2.2$ µs. Why can they still reach the ground?',
    ],
  },
};

const W = 900, H = 480, T0 = 10, PA = 90, PB = 560, SY = 100, RX = 90, RY = 330, PXM = 6;
type Part = 'time' | 'len';
const STARS = Array.from({ length: 40 }, (_, i) => [(i * 211) % 880 + 10, (i * 97) % 150 + 18] as [number, number]);

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Жарық сағаты бар ғарыш кемесі, Жердегі секундомер және сызғыш', part: 'Бөлім', parts: { time: 'Уақыт', len: 'Ұзындық' }, ship: 'Кеме', v: 'Жылдамдық v/c', go: 'Кемені ұшыру', dt: 'Секундомер Δt', l: 'Кеменің ұзындығы l', first: 'Алдымен кемені ұшырып, өлшеуді аяқтаңыз.', need: 'Мәнді жазыңыз.', ok: (g: string) => `Дұрыс! γ = ${g}.`, bad: (v: string) => `Дәл емес. Дұрыс мәні ≈ ${v}.`, zoom: 'Ұлғайтқыш', shipClock: 'Кеме сағаты', earth: 'Жердегі секундомер', onShip: 'кемеде', fromEarth: 'Жерден', photo: 'Жерден түсірілген сурет', arrived: 'Кеме B планетасына жетті.', col: { n: '№', p: 'Бөлім', b: 'v/c', m: 'Өлшенген мән', g: 'γ (өлшеу)', gt: 'γ (формула)', ch: 'Тексеру' }, chart: 'Лоренц көбейткішінің жылдамдыққа тәуелділігі', ax: ['v/c', 'γ'], formula: 'формула' },
      { scene: 'A spaceship with a light clock, a stopwatch and a ruler on Earth', part: 'Part', parts: { time: 'Time', len: 'Length' }, ship: 'Ship', v: 'Speed v/c', go: 'Launch the ship', dt: 'Stopwatch Δt', l: 'Length of the ship l', first: 'Launch the ship and finish the measurement first.', need: 'Enter the value.', ok: (g: string) => `Correct! γ = ${g}.`, bad: (v: string) => `Too far off. The right value is ≈ ${v}.`, zoom: 'Magnifier', shipClock: 'Ship clock', earth: 'Earth stopwatch', onShip: 'on the ship', fromEarth: 'from Earth', photo: 'Photo taken from Earth', arrived: 'The ship has reached planet B.', col: { n: 'No.', p: 'Part', b: 'v/c', m: 'Measured value', g: 'γ (measured)', gt: 'γ (formula)', ch: 'Check' }, chart: 'Lorentz factor against speed', ax: ['v/c', 'γ'], formula: 'formula' },
    );
    const sec = c.t('с', 's'), m = c.t('м', 'm');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let part: Part = 'time', si = 1, b = 0.6, T = 0, run = false, done = false, flash = 0;
    const tEnd = () => dilated(T0, b);
    const reset = () => { T = 0; run = false; done = false; tE.clear(); lE.clear(); };
    const sync = () => { shS.setDisabled(part !== 'len'); tE.el.hidden = part !== 'time'; lE.el.hidden = part !== 'len'; };
    const pS = c.select<Part>({ label: S.part, options: (['time', 'len'] as Part[]).map((p) => ({ value: p, text: S.parts[p] })), value: 'time', onChange: (v) => { part = v; reset(); sync(); } });
    const shS = c.select<string>({ label: S.ship, options: SHIPS.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '1', onChange: (v) => { si = Number(v); reset(); } });
    const bS = c.slider({ label: S.v, unit: 'c', min: 0.1, max: 0.98, step: 0.01, value: b, digits: 2, onInput: (v) => { b = v; reset(); } });
    const goB = c.button(S.go, () => { reset(); run = true; });
    const tE = c.entry({ label: S.dt, unit: sec });
    const lE = c.entry({ label: S.l, unit: m });
    type Row = { p: Part; b: number; v: number; l0: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!done) { c.msg.say(S.first); return; }
      const v = (part === 'time' ? tE : lE).read(), l0 = SHIPS[si].l0;
      if (v === null || v <= 0) { c.msg.say(S.need); return; }
      const tr = part === 'time' ? tEnd() : contracted(l0, b), g = part === 'time' ? v / T0 : l0 / v;
      const ok = Math.abs(v - tr) <= (part === 'time' ? 0.25 : 0.5) + 1e-9;
      table.add({ p: part, b, v, l0, ok });
      dots.points.push([b, g]); dots.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(g, 2)) : S.bad(c.n(tr, 1)));
      c.result({ part, beta: b, value: v, gamma: Number(g.toFixed(3)) });
    }, 'pri');
    c.panel(c.group('', pS.el, shS.el, bS.el, c.acts(goB)), c.group('', tE.el, lE.el, c.acts(recB)));
    sync();
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => S.parts[r.p] },
      { head: S.col.b, cell: (r) => c.n(r.b, 2) },
      { head: S.col.m, cell: (r) => (r.p === 'time' ? `Δt = ${c.n(r.v, 1)} ${sec}` : `l = ${c.n(r.v, 1)} ${m} (l₀ = ${r.l0} ${m})`) },
      { head: S.col.g, cell: (r) => c.n(r.p === 'time' ? r.v / T0 : r.l0 / r.v, 2) },
      { head: S.col.gt, cell: (r) => c.n(gamma(r.b), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.ax[0], yLabel: S.ax[1], x: [0, 1], y: [0, 6], legend: true });
    chart.add({ name: S.formula, color: '#adb5bd', points: Array.from({ length: 50 }, (_, i) => { const x = (i / 49) * 0.98; return [x, gamma(x)] as [number, number]; }) });
    const dots = chart.add({ name: c.t('өлшеу', 'measured'), color: D.ac, points: [], dots: true });

    const space = (y0: number, h: number) => {
      ctx.fillStyle = D.sky; ctx.fillRect(10, y0, 880, h);
      for (const [x, y] of STARS) if (y < h - 4) kit.circle(ctx, x, y0 + y, 1.2, '#9aa3b5', null);
    };

    const timePart = (dt: number) => {
      if (run) { T = Math.min(tEnd(), T + dt * Math.max(4, tEnd() / 8)); if (T >= tEnd()) { run = false; done = true; c.msg.say(S.arrived); } }
      const tau = T / gamma(b), x = PA + 40 + (PB - PA - 80) * (T / tEnd());
      space(10, 170);
      kit.circle(ctx, PA, SY, 30, '#8fb3d9', D.line); kit.txt(ctx, 'A', PA, SY, { size: 16, weight: 700 });
      kit.circle(ctx, PB, SY, 30, '#d9a98f', D.line); kit.txt(ctx, 'B', PB, SY, { size: 16, weight: 700 });
      ship(ctx, x, SY + 50, 90 / gamma(b), 28);
      lightClock(ctx, x - 8, SY + 50, 18, tau);
      kit.txt(ctx, `v = ${c.n(b, 2)}c,  γ = ?`, 620, 40, { size: 14, align: 'left', weight: 600 });
      // light clock in the two frames
      const gb = gamma(b) * b, L = Math.min(100, 110 / gb), hs = halfShift(L, b), yb = 430;
      kit.txt(ctx, S.onShip, 60, yb - L - 24, { size: 12, color: D.mute }); kit.txt(ctx, S.fromEarth, 120 + hs, yb - L - 24, { size: 12, color: D.mute });
      for (const [mx, my] of [[60, yb], [60, yb - L], [120, yb], [120 + hs, yb - L], [120 + 2 * hs, yb]] as [number, number][]) kit.line(ctx, mx - 14, my + (my === yb ? 4 : -4), mx + 14, my + (my === yb ? 4 : -4), '#5d7896', 3);
      kit.arrow(ctx, 56, yb, 56, yb - L, '#c78a00', 2, 8); kit.arrow(ctx, 64, yb - L, 64, yb, '#c78a00', 2, 8);
      kit.arrow(ctx, 120, yb, 120 + hs, yb - L, '#c78a00', 2, 8); kit.arrow(ctx, 120 + hs, yb - L, 120 + 2 * hs, yb, '#c78a00', 2, 8);
      kit.line(ctx, 120, yb + 12, 120 + hs, yb + 12, D.ac, 1.2); kit.line(ctx, 120 + hs, yb, 120 + hs, yb - L, D.mute, 1, [4, 3]);
      kit.txt(ctx, 'L', 44, yb - L / 2, { size: 12 }); kit.txt(ctx, 'L', 112 + hs, yb - L / 2 + 14, { size: 12, align: 'right' });
      kit.txt(ctx, 'v·Δt/2', 120 + hs / 2, yb + 26, { size: 11, color: D.ac });
      kit.txt(ctx, 'c·Δt/2', 134 + 1.5 * hs, yb - L / 2, { size: 11, color: '#c78a00', align: 'left' });
      kit.txt(ctx, 'Δt₀ = 2L/c', 20, 462, { size: 12, align: 'left' });
      // the clocks
      dial(ctx, 480, 340, 95, T, { full: 60, minor: 0.5, major: 5, unit: sec });
      kit.txt(ctx, S.earth, 480, 466, { size: 13, weight: 600 });
      // the magnifier looks at the tip of the hand and the nearest number on the dial
      const a = (T / 60) * Math.PI * 2 - Math.PI / 2, tx = 480 + Math.cos(a) * 80, ty = 340 + Math.sin(a) * 80;
      kit.inset(ctx, [tx - 34, ty - 24, 68, 48], [630, 200, 250, 176], () => dial(ctx, 480, 340, 95, T, { full: 60, minor: 0.5, major: 5 }), S.zoom);
      kit.box(ctx, 630, 392, 250, 44, '#1f2a1f', D.line, 4);
      kit.txt(ctx, `${c.n(tau, 1)} ${sec}`, 868, 414, { size: 20, weight: 700, color: '#8ef58e', align: 'right' });
      kit.txt(ctx, S.shipClock, 755, 452, { size: 12, color: D.mute });
    };

    const lenStep = (dt: number) => {
      if (run) { T += dt; if (T >= 2) { T = 2; run = false; done = true; flash = 1; } }
      flash = Math.max(0, flash - dt * 1.5);
    };
    const lenDraw = (zoom: boolean) => {
      const l0 = SHIPS[si].l0, lp = contracted(l0, b) * PXM, start = 10 - lp;
      const tail = run || done ? start + (RX - start) * (T / 2) : -400;
      space(10, 280);
      kit.box(ctx, RX - 8, RY, 120 * PXM + 16, 30, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: RX, y: RY, from: 0, to: 120, px: PXM, minor: 1, major: 10, side: -1, tick: 11, size: 10 });
      kit.txt(ctx, m, RX + 120 * PXM + 22, RY + 15, { size: 11, color: D.mute });
      if (tail > -300) {
        if (done && zoom) {
          // outline of the same ship at rest, for comparison
          ctx.strokeStyle = D.mute; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]); ctx.strokeRect(tail, 168, l0 * PXM, 24); ctx.setLineDash([]);
          kit.txt(ctx, c.t(`тыныштықтағы ұзындығы l₀ = ${l0} м`, `length at rest l₀ = ${l0} m`), tail + 4, 158, { size: 11, color: D.mute, align: 'left' });
        }
        ship(ctx, tail + lp / 2, 230, lp, 34);
        if (done) { kit.line(ctx, tail, 205, tail, RY, D.red, 1, [4, 3]); kit.line(ctx, tail + lp, 205, tail + lp, RY, D.red, 1, [4, 3]); }
      }
      if (!zoom) return tail + lp;
      if (flash > 0) { ctx.fillStyle = `rgba(255,255,255,${flash * 0.8})`; ctx.fillRect(10, 10, 880, 280); }
      kit.txt(ctx, `v = ${c.n(b, 2)}c,  l₀ = ${l0} ${m}`, 20, 34, { size: 14, align: 'left', weight: 600 });
      if (done) {
        kit.txt(ctx, S.photo, 20, 60, { size: 13, align: 'left', color: D.mute });
        const nx = tail + lp;
        kit.inset(ctx, [nx - 30, RY - 8, 60, 30], [560, 372, 320, 100], () => { lenDraw(false); }, S.zoom);
        kit.txtWrap(ctx, c.t('Сурет кеменің құйрығы сызғыштың нөлінен өткен сәтте Жерден түсірілді. Кеменің ұзындығын оның тұмсығының тұсынан оқыңыз.', 'The photo was taken from Earth as the tail of the ship passed the zero of the ruler. Read the length of the ship where its nose is.'), 20, 392, 500, { size: 12, color: D.mute, align: 'left' });
      }
      return tail + lp;
    };

    c.view3d(() => ({ part, b, T, run }));
    c.loop((dt) => { st.begin(); if (part === 'time') timePart(dt); else { lenStep(dt); lenDraw(true); } });
    c.msg.say(c.t('Жылдамдықты орнатып, «Кемені ұшыру» батырмасын басыңыз.', 'Set the speed and press "Launch the ship".'));
  },
});
