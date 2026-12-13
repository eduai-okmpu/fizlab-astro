/** 9.1A-1 A ball rolls from rest down a tilted chute to a stop: find its acceleration from a = 2s/t². */
import * as kit from '../../kit';
import { rollAccel, timeFor, accelFrom, distance } from './physics';
import { stopwatch, mark } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Көлбеу науамен тыныштық күйден домалаған шариктің үдеуін жол мен уақыт бойынша анықтау.',
    equipment: ['Көлбеу науа (ұзындығы $1,2$ м) және штатив', 'Болат шарик', 'Металл цилиндр (тоқтатқыш)', 'Өлшеуіш лента', 'Секундомер'],
    theory: [
      'Бастапқы жылдамдықсыз теңүдемелі қозғалыста дененің жүрген жолы уақыттың квадратына пропорционал: $$s = {at^2}/2$$',
      'Демек, жолды $s$ және уақытты $t$ өлшеп, үдеуді табуға болады: $$a = {2s}/{t^2}$$',
      'Науа неғұрлым көлбеу болса, шариктің үдеуі соғұрлым үлкен. Домалайтын шариктің үдеуі $g "sin " α$-дан аз, өйткені энергияның бір бөлігі айналуға жұмсалады.',
    ],
    steps: [
      'Науаның көлбеулік бұрышын $α$ және тоқтатқышқа дейінгі жолды $s$ таңдаңыз.',
      '«Жіберу» батырмасын басыңыз. Шарик тоқтатқышқа соғылғанда секундомер тоқтайды. Уақытты $t$ секундомерден оқыңыз.',
      'Үдеуді $a = {2s}/{t^2}$ есептеп, $t$ мен $a$ мәндерін енгізіңіз де, кестеге жазыңыз.',
      'Бір бұрышта жолды өзгертіп, кемінде үш рет өлшеңіз. График $s(t^2)$ түзу сызық болуы тиіс. Басқа бұрышпен қайталаңыз.',
    ],
    questions: [
      'Бір бұрышта әр түрлі жолдар үшін алынған үдеулер бірдей ме? Бұл қозғалыстың қандай екенін көрсетеді?',
      'Науаның көлбеулігі артқанда үдеу қалай өзгерді?',
      'Неліктен $s(t^2)$ графигі координаттар басынан өтетін түзу болады? Оның еңісі неге тең?',
      'Өлшеу дәлдігін қалай арттыруға болады?',
    ],
  },
  en: {
    aim: 'To find the acceleration of a ball that rolls from rest down a tilted chute, from the distance and the time.',
    equipment: ['A tilted chute ($1.2$ m long) on a stand', 'A steel ball', 'A metal cylinder (a stop)', 'A measuring tape', 'A stopwatch'],
    theory: [
      'In uniformly accelerated motion from rest the distance is proportional to the square of the time: $$s = {at^2}/2$$',
      'So measuring the distance $s$ and the time $t$ gives the acceleration: $$a = {2s}/{t^2}$$',
      'The steeper the chute, the larger the acceleration. A rolling ball accelerates less than $g "sin " α$, because part of the energy goes into spinning.',
    ],
    steps: [
      'Choose the tilt angle $α$ of the chute and the distance $s$ to the stop.',
      'Press "Release". The stopwatch stops when the ball hits the stop. Read the time $t$ on the stopwatch.',
      'Work out $a = {2s}/{t^2}$, enter $t$ and $a$, and record them in the table.',
      'Keep the angle and change the distance; measure at least three times. The $s(t^2)$ graph should be a straight line. Repeat with another angle.',
    ],
    questions: [
      'Are the accelerations for different distances at one angle the same? What does this say about the motion?',
      'How did the acceleration change when the chute was steeper?',
      'Why is the $s(t^2)$ graph a straight line through the origin? What is its slope?',
      'How could you make the measurement more accurate?',
    ],
  },
};

const W = 900, H = 420, X0 = 70, Y0 = 120, LPX = 640, PX = LPX / 1.2, R = 10;
const COLORS = ['#2f6fdf', '#2b8a3e', '#e8590c', '#9c36b5', '#0b7285', '#c92a2a', '#5c940d', '#1864ab', '#d6336c'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Көлбеу науа, шарик, тоқтатқыш және секундомер', ang: 'Көлбеулік бұрышы α', s: 'Тоқтатқышқа дейінгі жол s', go: 'Жіберу', back: 'Қайтару', t: 'Уақыт t', a: 'Үдеу a = 2s/t²', need: 'Алдымен шарикті жіберіп, t мен a мәндерін енгізіңіз.', ok: 'Дұрыс!', bad: (t: string, a: string) => `Қате. t = ${t} с, a = ${a} м/с².`, sw: 'секундомер, с', col: { n: '№', al: 'α, °', s: 's, м', t: 't, с', t2: 't², с²', a: 'a, м/с²', ch: 'Тексеру' }, chart: 'Жолдың уақыт квадратына тәуелділігі', start: 'Бұрыш пен жолды таңдап, «Жіберу» батырмасын басыңыз.', m: 'м', stop: 'тоқтатқыш' },
      { scene: 'A tilted chute, a ball, a stop and a stopwatch', ang: 'Tilt angle α', s: 'Distance to the stop s', go: 'Release', back: 'Bring back', t: 'Time t', a: 'Acceleration a = 2s/t²', need: 'First release the ball, then enter t and a.', ok: 'Correct!', bad: (t: string, a: string) => `Wrong. t = ${t} s, a = ${a} m/s².`, sw: 'stopwatch, s', col: { n: 'No.', al: 'α, °', s: 's, m', t: 't, s', t2: 't², s²', a: 'a, m/s²', ch: 'Check' }, chart: 'Distance against time squared', start: 'Choose the angle and the distance, then press "Release".', m: 'm', stop: 'stop' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ang = 4, s = 0.8, t = 0, rolling = false, done = false;
    const a = () => rollAccel(ang), T = () => timeFor(s, a());
    const back = () => { t = 0; rolling = false; done = false; tE.clear(); aE.clear(); };
    const angS = c.slider({ label: S.ang, unit: '°', min: 2, max: 10, step: 1, value: ang, onInput: (v) => { ang = v; back(); } });
    const sS = c.slider({ label: S.s, unit: S.m, min: 0.3, max: 1.2, step: 0.05, value: s, digits: 2, onInput: (v) => { s = v; back(); } });
    const goB = c.button(S.go, () => { back(); rolling = true; });
    const bkB = c.button(S.back, back);
    const tE = c.entry({ label: S.t, unit: c.t('с', 's') });
    const aE = c.entry({ label: S.a, unit: c.t('м/с²', 'm/s²') });
    type Row = { ang: number; s: number; t: number; a: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const tv = tE.read(), av = aE.read();
      if (!done || tv === null || av === null) { c.msg.say(S.need); return; }
      const tt = Math.round(T() * 100) / 100, at = accelFrom(s, tt);
      const ok = Math.abs(tv - tt) <= 0.006 && Math.abs(av - at) <= Math.max(0.02, at * 0.03);
      table.add({ ang, s, t: tv, a: av, ok });
      let sr = series.get(ang);
      if (!sr) { sr = chart.add({ name: `α = ${ang}°`, color: COLORS[ang - 2], points: [], dots: true }); series.set(ang, sr); }
      sr.points.push([tv * tv, s]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tt, 2), c.n(at, 3)));
      c.result({ angle: ang, s, t: tv, a: av });
    }, 'pri');
    c.panel(c.group('', angS.el, sS.el, c.acts(goB, bkB)), c.group('', tE.el, aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.al, cell: (r) => String(r.ang) },
      { head: S.col.s, cell: (r) => c.n(r.s, 2) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.t2, cell: (r) => c.n(r.t * r.t, 2) },
      { head: S.col.a, cell: (r) => c.n(r.a, 3) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('t², с²', 't², s²'), yLabel: c.t('s, м', 's, m'), x: [0, 12], y: [0, 1.2], autoX: true, legend: true });
    const series = new Map<number, kit.Series>();

    c.loop((dt) => {
      if (rolling) { t = Math.min(T(), t + dt); if (t >= T()) { rolling = false; done = true; c.msg.say(c.t('Секундомерден уақытты оқыңыз.', 'Read the time on the stopwatch.')); } }
      st.begin();
      const rad = (ang * Math.PI) / 180, ex = X0 + LPX * Math.cos(rad), ey = Y0 + LPX * Math.sin(rad), floor = 380;
      kit.box(ctx, 20, floor, W - 40, 14, D.table, D.line, 2);
      // stand under the raised end, a block under the low end
      kit.box(ctx, X0 - 30, floor - 8, 60, 8, D.metalDark, null, 2);
      kit.line(ctx, X0 - 14, floor - 8, X0 - 14, Y0 - 30, D.metalDark, 5);
      kit.box(ctx, X0 - 24, Y0 + 2, 30, 10, D.metalDark, null, 2);
      kit.box(ctx, ex - 30, ey + 6, 60, floor - ey - 6, D.wood, D.woodDark, 2);
      ctx.save(); ctx.translate(X0, Y0); ctx.rotate(rad);
      kit.box(ctx, -6, 0, LPX + 12, 14, '#d0d4db', D.metalDark, 2);
      ctx.fillStyle = '#f3e3b9'; ctx.fillRect(0, 14, LPX, 20);
      for (let i = 0; i <= 120; i++) {
        const xx = i * (PX / 100), L = i % 10 === 0 ? 10 : i % 5 === 0 ? 7 : 4;
        kit.line(ctx, xx, 14, xx, 14 + L, D.ink, 1);
        if (i % 10 === 0) kit.txt(ctx, c.n(i / 100, 1), xx, 28, { size: 9 });
      }
      const sx = R + s * PX + R;
      kit.box(ctx, sx, -22, 16, 22, '#9aa1ad', D.metalDark, 3);
      const x = R + distance(a(), t) * PX;
      kit.circle(ctx, x, -R, R, '#b8bec8', D.metalDark, 1.5);
      const spin = x / R;
      kit.line(ctx, x, -R, x + R * 0.8 * Math.cos(spin), -R + R * 0.8 * Math.sin(spin), D.metalDark, 1.5);
      ctx.restore();
      const stx = X0 + (s * PX + 2 * R + 8) * Math.cos(rad), sty = Y0 + (s * PX + 2 * R + 8) * Math.sin(rad);
      kit.txt(ctx, S.stop, stx, sty - 40, { size: 11, color: D.mute });
      kit.txt(ctx, `s = ${c.n(s, 2)} ${S.m}`, X0 + 40, Y0 - 50, { size: 14, weight: 600, align: 'left' });
      kit.txt(ctx, `α = ${ang}°`, ex - 50, ey + 30, { size: 13, align: 'right' });
      ctx.strokeStyle = D.ac; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(ex, ey + 4, 60, Math.PI, Math.PI + rad); ctx.stroke();
      kit.line(ctx, ex - 80, ey + 4, ex, ey + 4, D.mute, 1, [4, 3]);
      stopwatch(ctx, 790, 110, c.n(Math.floor(t * 100) / 100, 2), S.sw, rolling);
    });
    c.msg.say(S.start);
  },
});
