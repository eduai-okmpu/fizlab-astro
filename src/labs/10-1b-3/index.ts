/** 10.1B-3 Independence of motions: a dropped ball and a ball launched horizontally, photographed every 0.1 s; read their drops and the horizontal distance. */
import * as kit from '../../kit';
import { G, FLASH, HEIGHT, drop, across, fallTime, flashCount } from './physics';
import { mark } from '../_lib/D-mech';
import { vRuler, hTape } from '../_lib/QA-G';
import { magnifier } from '../_lib/QA-E';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Қозғалыстың тәуелсіздік принципін тексеру: горизонталь лақтырылған дененің тік қозғалысы еркін түсетін дененің қозғалысындай, ал горизонталь қозғалысы бірқалыпты екенін көрсету.',
    equipment: ['Екі шарикті бір мезетте жіберетін құрылғы', 'Стробоскоп (жарқылдар арасы $0,1$ с)', 'Тік және еденге төселген сызғыштар (бөлік құны $1$ см)'],
    theory: [
      'Күрделі қозғалысты бір-біріне тәуелсіз қарапайым қозғалыстардың қосындысы ретінде қарастыруға болады. Әр қозғалыс басқасы болмағандай жүреді.',
      'Горизонталь лақтырылған шарик тік бойымен еркін түседі, ал горизонталь бойымен оған күш әсер етпейді, сондықтан ол бірқалыпты қозғалады: $$y = {gt^2}/2, x = v_0 t$$',
      'Сондықтан бір биіктіктен бір мезетте жіберілген екі шарик — тік түскені де, горизонталь лақтырылғаны да — еденге бірге жетеді: $$t = √{{2h}/g}$$',
    ],
    steps: [
      'Горизонталь жылдамдықты $v_0$ таңдап, «Жіберу» батырмасын басыңыз. Стробоскоп әр $0,1$ с сайын шариктердің кескінін түсіреді.',
      'Жарқыл нөмірін $k$ таңдаңыз. Сол кездегі шариктердің түсу тереңдігін $y$ тік сызғыштан, ал екінші шариктің горизонталь ығысуын $x$ еден сызғышынан ұлғайтқышпен оқыңыз.',
      '$y$ мен $x$ енгізіп, кестеге жазыңыз. Барлық жарқылдар үшін қайталаңыз.',
      '$v_0$-ді өзгертіп, тәжірибені қайталаңыз. $y(t)$ мен $x(t)$ графиктерін қараңыз.',
    ],
    questions: [
      'Бір жарқылда екі шариктің биіктіктері неге бірдей?',
      'Горизонталь жылдамдықты арттырғанда түсу уақыты өзгере ме?',
      'Тең уақыт аралықтарында шариктің горизонталь және тік ығысулары қалай өзгереді?',
      'Мылтықтан горизонталь атылған оқ пен сол мезетте қолдан түсірілген оқ қайсысы жерге бұрын жетеді?',
    ],
  },
  en: {
    aim: 'To check the principle of independence of motions: show that a ball launched horizontally falls vertically just like a dropped ball, while its horizontal motion is uniform.',
    equipment: ['A device that releases two balls at the same moment', 'A stroboscope (flashes every $0.1$ s)', 'A vertical ruler and a floor ruler (division $1$ cm)'],
    theory: [
      'A complicated motion can be treated as the sum of simple motions that do not affect each other. Each motion goes on as if the other were not there.',
      'A ball launched horizontally falls freely along the vertical, while no force acts on it along the horizontal, so it moves uniformly: $$y = {gt^2}/2, x = v_0 t$$',
      'So two balls released from the same height at the same moment, one dropped and one launched horizontally, reach the floor together: $$t = √{{2h}/g}$$',
    ],
    steps: [
      'Choose the horizontal speed $v_0$ and press “Release”. The stroboscope takes a picture of the balls every $0.1$ s.',
      'Choose the flash number $k$. Read how far the balls have dropped, $y$, on the vertical ruler and the horizontal distance $x$ of the second ball on the floor ruler, using the magnifiers.',
      'Enter $y$ and $x$ and record them. Repeat for every flash.',
      'Change $v_0$ and repeat. Look at the graphs of $y(t)$ and $x(t)$.',
    ],
    questions: [
      'Why are the two balls at the same height at every flash?',
      'Does the time of fall change when the horizontal speed is increased?',
      'How do the horizontal and the vertical displacements change over equal time intervals?',
      'A bullet is fired horizontally and another is dropped from the hand at the same moment. Which reaches the ground first?',
    ],
  },
};

const W = 900, H = 480, TOP = 70, PX = 200, FLOOR = TOP + HEIGHT * PX, AX = 170, BX = 200, R = 8, SLOW = 0.3;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Бір мезетте жіберілген екі шариктің стробоскоптық суреті, тік және еден сызғыштары', v: 'Горизонталь жылдамдық v₀', go: 'Жіберу', k: 'Жарқыл нөмірі k', y: 'Түсу тереңдігі y', x: 'Горизонталь ығысу x', cm: 'см', need: 'Шариктерді жіберіп, y пен x енгізіңіз.', ok: 'Дұрыс!', bad: (y: string, x: string) => `Қате. y = ${y} см, x = ${x} см.`, zA: 'y — тік сызғыш', zB: 'x — еден сызғышы', col: { n: '№', v: 'v₀, м/с', k: 'k', t: 't, с', y: 'y, см', gy: 'gt²/2, см', x: 'x, см', vx: 'v₀t, см', ch: 'Тексеру' }, chart: 'Шариктің тік және горизонталь ығысулары', sy: 'y (тік)', sx: 'x (горизонталь)', fall: (t: string) => `Түсу уақыты ${t} с: екі шарик еденге бірге жетті.`, start: 'Жылдамдықты таңдап, шариктерді жіберіңіз.' },
      { scene: 'A flash photo of two balls released at the same moment, a vertical ruler and a floor ruler', v: 'Horizontal speed v₀', go: 'Release', k: 'Flash number k', y: 'Drop y', x: 'Horizontal distance x', cm: 'cm', need: 'Release the balls, then enter y and x.', ok: 'Correct!', bad: (y: string, x: string) => `Wrong. y = ${y} cm, x = ${x} cm.`, zA: 'y — vertical ruler', zB: 'x — floor ruler', col: { n: 'No.', v: 'v₀, m/s', k: 'k', t: 't, s', y: 'y, cm', gy: 'gt²/2, cm', x: 'x, cm', vx: 'v₀t, cm', ch: 'Check' }, chart: 'Vertical and horizontal displacements of the ball', sy: 'y (vertical)', sx: 'x (horizontal)', fall: (t: string) => `Fall time ${t} s: both balls reached the floor together.`, start: 'Choose the speed and release the balls.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const NF = flashCount(HEIGHT), TF = fallTime(HEIGHT);
    let v0 = 2, k = 3, tm = 0, run = false, done = false;
    const back = () => { run = false; done = false; tm = 0; yE.clear(); xE.clear(); };
    const vS = c.slider({ label: S.v, unit: c.t('м/с', 'm/s'), min: 0, max: 3, step: 0.5, value: v0, digits: 1, onInput: (q) => { v0 = q; back(); theory(); } });
    const goB = c.button(S.go, () => { back(); run = true; }, 'pri');
    const kS = c.select<string>({ label: S.k, options: Array.from({ length: NF }, (_, i) => ({ value: String(i + 1), text: `${i + 1} (t = ${c.n((i + 1) * FLASH, 1)} ${c.t('с', 's')})` })), value: '3', onChange: (q) => { k = Number(q); yE.clear(); xE.clear(); } });
    const yE = c.entry({ label: S.y, unit: S.cm }), xE = c.entry({ label: S.x, unit: S.cm });
    type Row = { v: number; k: number; y: number; x: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const y = yE.read(), x = xE.read();
      if (!done || y === null || x === null) { c.msg.say(S.need); return; }
      const t = k * FLASH, ty = drop(t) * 100, tx = across(v0, t) * 100;
      const ok = Math.abs(y - ty) <= 1 + 1e-9 + kit.slack(ty) && Math.abs(x - tx) <= 1 + 1e-9 + kit.slack(tx);
      table.add({ v: v0, k, y, x, ok });
      dy.points.push([t, y]); dx.points.push([t, x]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(ty, 0), c.n(tx, 0)));
      c.result({ v0, k, t, y_cm: y, x_cm: x, correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', vS.el, c.acts(goB)), c.group('', kS.el, yE.el, xE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.v, cell: (r) => c.n(r.v, 1) },
      { head: S.col.k, cell: (r) => String(r.k) },
      { head: S.col.t, cell: (r) => c.n(r.k * FLASH, 1) },
      { head: S.col.y, cell: (r) => c.n(r.y, 0) },
      { head: S.col.gy, cell: (r) => c.n(drop(r.k * FLASH) * 100, 1) },
      { head: S.col.x, cell: (r) => c.n(r.x, 0) },
      { head: S.col.vx, cell: (r) => c.n(across(r.v, r.k * FLASH) * 100, 1) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('t, с', 't, s'), yLabel: c.t('см', 'cm'), x: [0, 0.65], y: [0, 200], legend: true });
    const cy = chart.add({ name: '', color: '#a5d8ff', points: [] }), cx = chart.add({ name: '', color: '#ffd8a8', points: [] });
    const dy = chart.add({ name: S.sy, color: '#1c7ed6', points: [], dots: true }), dx = chart.add({ name: S.sx, color: D.orange, points: [], dots: true });
    const theory = () => {
      cy.points = Array.from({ length: 14 }, (_, i) => [i * 0.05, drop(i * 0.05) * 100] as [number, number]);
      cx.points = [[0, 0], [0.65, across(v0, 0.65) * 100]]; chart.draw();
    };
    theory();

    const vR = (k = 1) => vRuler(ctx, 144, TOP, 0, 180, 2, { minor: 1, major: 10, every: 10, fmt: (v) => String(v), size: k > 1 ? 14 : 9, k, w: 40 });
    const fR = (k = 1) => hTape(ctx, BX, FLOOR, 0, 200, 2, { minor: 1, major: 10, every: k > 1 ? 10 : 20, fmt: (v) => String(v), size: k > 1 ? 14 : 9, k, h: 30, fill: '#f3e3b9', edge: D.woodDark });
    const ball = (x: number, y: number, col: string, alpha = 1, ring = false) => {
      ctx.globalAlpha = alpha; kit.circle(ctx, x, y, R, col, D.ink, 1); ctx.globalAlpha = 1;
      kit.circle(ctx, x, y, 1.6, D.ink, null);
      if (ring) kit.circle(ctx, x, y, R + 4, 'rgba(0,0,0,0)', D.red, 1.5);
    };
    const images = (upto: number) => {
      for (let j = 1; j <= NF; j++) {
        const t = j * FLASH;
        if (t > upto + 1e-9) break;
        const y = TOP + drop(t) * PX;
        ball(AX, y, '#74c0fc', 0.55, done && j === k);
        ball(BX + across(v0, t) * PX, y, '#ffa94d', 0.55, done && j === k);
      }
    };
    const guides = () => {
      if (!done) return;
      const t = k * FLASH, y = TOP + drop(t) * PX, xb = BX + across(v0, t) * PX;
      kit.line(ctx, 144, y, xb, y, D.red, 1, [4, 3]);
      kit.line(ctx, xb, y, xb, FLOOR, D.red, 1, [4, 3]);
    };
    c.view3d(() => ({ v0, kf: k, tm, run, done }));
    c.loop((dt) => {
      if (run) { tm += dt * SLOW; if (tm >= TF) { tm = TF; run = false; done = true; c.msg.say(S.fall(c.n(TF, 2))); } }
      st.begin();
      ctx.fillStyle = D.table; ctx.fillRect(0, FLOOR, W, H - FLOOR);
      vR(); fR();
      // release device
      kit.box(ctx, AX - 20, TOP - 36, BX - AX + 40, 20, '#868e96', D.ink, 3);
      kit.line(ctx, BX - 14, TOP - 16, BX - 14, TOP + 4, D.ink, 3);
      kit.txt(ctx, `${S.cm}`, 124, TOP - 16, { size: 10, color: D.mute });
      images(run || done ? tm : -1);
      guides();
      // the balls now
      const y = TOP + drop(tm) * PX;
      ball(AX, y, '#1c7ed6'); ball(BX + across(v0, tm) * PX, y, '#e8590c');
      kit.txt(ctx, 'A', AX - 18, TOP + 2, { size: 12, weight: 700, color: '#1c7ed6' });
      kit.txt(ctx, 'B', BX + 18, TOP - 6, { size: 12, weight: 700, color: '#e8590c' });
      // magnifiers
      const t = k * FLASH, yk = TOP + drop(t) * PX, xk = BX + across(v0, t) * PX;
      const scene = (k: number) => { ctx.fillStyle = D.table; ctx.fillRect(0, FLOOR, W, 60); vR(k); fR(k); images(done ? TF : -1); guides(); };
      magnifier(ctx, [112, yk - 18, 64, 36], [640, 34, 240, 135], scene, S.zA);
      magnifier(ctx, [xk - 22, FLOOR - 12, 44, 30], [640, 206, 240, 160], scene, S.zB);
      kit.txt(ctx, `v₀ = ${c.n(v0, 1)} ${c.t('м/с', 'm/s')},  h = ${c.n(HEIGHT, 1)} ${c.t('м', 'm')}`, 640, 395, { size: 13, align: 'left' });
      kit.txt(ctx, `Δt = ${c.n(FLASH, 1)} ${c.t('с', 's')},  g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, 640, 418, { size: 13, align: 'left', color: D.mute });
    });
    c.msg.say(S.start);
  },
});
