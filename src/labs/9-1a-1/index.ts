/** 9.1A-1 A ball rolls from rest down a tilted chute to a stop: s read on the tape, t on the stopwatch, a = 2s/t². */
import * as kit from '../../kit';
import { rollAccel, timeFor, accelFrom, distance } from './physics';
import { stopwatch, mark } from '../_lib/D-mech';
import { loupe } from '../_lib/QA-E';
import { labStand, tape, floorTo, withinHalf } from '../_lib/QA-L';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Көлбеу науамен тыныштық күйден домалаған шариктің үдеуін жүрген жолы мен уақыты бойынша анықтау.',
    equipment: ['Көлбеу науа (ұзындығы $1,2$ м), бойына өлшеуіш лента жапсырылған', 'Штатив', 'Болат шарик', 'Металл цилиндр (тоқтатқыш)', 'Электрондық секундомер'],
    theory: [
      'Бастапқы жылдамдықсыз теңүдемелі қозғалыста дененің жүрген жолы уақыттың квадратына пропорционал: $$s = {at^2}/2$$',
      'Демек, жолды $s$ және уақытты $t$ өлшеп, үдеуді табуға болады: $$a = {2s}/{t^2}$$',
      'Науа неғұрлым көлбеу болса, шариктің үдеуі соғұрлым үлкен. Домалайтын шариктің үдеуі $g "sin " α$-дан аз, өйткені энергияның бір бөлігі шариктің айналуына жұмсалады.',
      'Стробоскоппен түсірілген суретте шариктің бірдей уақыт аралықтарындағы орындары көрінеді: олардың арасы біртіндеп ұлғаяды.',
    ],
    steps: [
      'Науаның көлбеулік бұрышын $α$ және тоқтатқыштың орнын таңдаңыз.',
      'Ұлғайтқыштағы лентадан тоқтатқыштың қызыл сызығына қарсы тұрған мәнді оқыңыз: бұл — шариктің жүретін жолы $s$ (см). Шарик лентаның нөлінен бастап домалайды.',
      '«Жіберу» батырмасын басыңыз. Шарик тоқтатқышқа соғылғанда секундомер тоқтайды. Уақытты $t$ секундомерден оқыңыз.',
      'Үдеуді $a = {2s}/{t^2}$ есептеңіз ($s$-ті метрге айналдырыңыз). $s$, $t$ және $a$ мәндерін енгізіп, кестеге жазыңыз.',
      'Бір бұрышта тоқтатқышты жылжытып, кемінде төрт рет өлшеңіз. $s(t^2)$ графигі түзу болуы тиіс. Басқа бұрышпен қайталаңыз.',
    ],
    questions: [
      'Бір бұрышта әр түрлі жолдар үшін алынған үдеулер бірдей ме? Бұл қозғалыстың қандай екенін көрсетеді?',
      'Науаның көлбеулігі артқанда үдеу қалай өзгерді? Кестедегі $a / "sin " α$ қатынасы бұрышқа тәуелді ме?',
      'Неліктен $s(t^2)$ графигі координаттар басынан өтетін түзу болады? Графиктің еңісі бойынша үдеуді табыңыз.',
      'Стробоскоп суретінде шариктің көршілес орындарының арасы қалай өзгереді? Неге?',
    ],
  },
  en: {
    aim: 'To find the acceleration of a ball that rolls from rest down a tilted chute, from the distance it covers and the time it takes.',
    equipment: ['A tilted chute ($1.2$ m long) with a measuring tape along it', 'A stand', 'A steel ball', 'A metal cylinder (a stop)', 'An electronic stopwatch'],
    theory: [
      'In uniformly accelerated motion from rest the distance is proportional to the square of the time: $$s = {at^2}/2$$',
      'So measuring the distance $s$ and the time $t$ gives the acceleration: $$a = {2s}/{t^2}$$',
      'The steeper the chute, the larger the acceleration. A rolling ball accelerates less than $g "sin " α$, because part of the energy goes into spinning the ball.',
      'A stroboscopic photograph shows where the ball is after equal time intervals: the gaps between the images grow steadily.',
    ],
    steps: [
      'Choose the tilt angle $α$ of the chute and the position of the stop.',
      'In the magnifier, read the tape opposite the red line of the stop: this is the distance $s$ (cm) the ball will roll. The ball starts at the zero of the tape.',
      'Press "Release". The stopwatch stops when the ball hits the stop. Read the time $t$ on the stopwatch.',
      'Work out $a = {2s}/{t^2}$ (change $s$ into metres). Enter $s$, $t$ and $a$ and record them in the table.',
      'Keep the angle, move the stop and measure at least four times. The $s(t^2)$ graph should be a straight line. Repeat with another angle.',
    ],
    questions: [
      'Are the accelerations for different distances at one angle the same? What does this say about the motion?',
      'How did the acceleration change when the chute was steeper? Does the ratio $a / "sin " α$ in the table depend on the angle?',
      'Why is the $s(t^2)$ graph a straight line through the origin? Find the acceleration from the slope of the graph.',
      'How do the gaps between neighbouring images in the stroboscopic picture change? Why?',
    ],
  },
};

const W = 900, H = 360, FLOOR = 332, EX = 806, LPX = 640, PCM = LPX / 120, CH = 28, R = 7, END = LPX + 14, FLASH = 0.2;
const COLORS = ['#2f6fdf', '#2b8a3e', '#e8590c', '#9c36b5', '#0b7285', '#c92a2a', '#5c940d', '#1864ab', '#d6336c'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативке бекітілген көлбеу науа, шарик, тоқтатқыш, науадағы лента және электрондық секундомер', ang: 'Көлбеулік бұрышы α', pos: 'Тоқтатқыштың орны', go: 'Жіберу', back: 'Қайтару', s: 'Жол s', t: 'Уақыт t', a: 'Үдеу a', need: 'Алдымен шарикті жіберіп, s, t және a мәндерін енгізіңіз.', ok: (a: string) => `Дұрыс! a = ${a} м/с².`, bad: (s: string, t: string, a: string) => `Қате. s = ${s} см, t = ${t} с, a ≈ ${a} м/с².`, sw: 'секундомер, с', col: { n: '№', al: 'α, °', s: 's, м', t: 't, с', t2: 't², с²', a: 'a, м/с²', k: 'a/sin α, м/с²', ch: 'Тексеру' }, chart: 'Жолдың уақыт квадратына тәуелділігі', start: 'Лентадан s-ті оқып, «Жіберу» батырмасын басыңыз.', read: 'Секундомерден уақытты оқыңыз.', stop: 'тоқтатқыш', zoom: 'Ұлғайтқыш: тоқтатқыш тұрған жердегі лента, см', info: 'Секундомер шарик жіберілгенде қосылады да, тоқтатқышқа соғылғанда тоқтайды.', ghost: 'шариктің әр 0,2 с сайынғы орны', cm: 'см' },
      { scene: 'A tilted chute held by a stand, a ball, a stop, the tape along the chute and an electronic stopwatch', ang: 'Tilt angle α', pos: 'Position of the stop', go: 'Release', back: 'Bring back', s: 'Distance s', t: 'Time t', a: 'Acceleration a', need: 'First release the ball, then enter s, t and a.', ok: (a: string) => `Correct! a = ${a} m/s².`, bad: (s: string, t: string, a: string) => `Wrong. s = ${s} cm, t = ${t} s, a ≈ ${a} m/s².`, sw: 'stopwatch, s', col: { n: 'No.', al: 'α, °', s: 's, m', t: 't, s', t2: 't², s²', a: 'a, m/s²', k: 'a/sin α, m/s²', ch: 'Check' }, chart: 'Distance against time squared', start: 'Read s on the tape, then press "Release".', read: 'Read the time on the stopwatch.', stop: 'stop', zoom: 'Magnifier: the tape at the stop, cm', info: 'The stopwatch starts when the ball is released and stops when it hits the stop.', ghost: 'the ball every 0.2 s', cm: 'cm' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ang = 4, sCm = 80, t = 0, rolling = false, done = false;
    const s = () => sCm / 100, a = () => rollAccel(ang), T = () => timeFor(s(), a());
    const shown = () => floorTo(t, 0.01);
    const back = () => { t = 0; rolling = false; done = false; sE.clear(); tE.clear(); aE.clear(); };
    const angS = c.slider({ label: S.ang, unit: '°', min: 2, max: 10, step: 1, value: ang, onInput: (v) => { ang = v; back(); } });
    const pS = c.slider({ label: S.pos, unit: S.cm, min: 30, max: 115, step: 1, value: sCm, onInput: (v) => { sCm = v; back(); } });
    const goB = c.button(S.go, () => { back(); rolling = true; });
    const bkB = c.button(S.back, back);
    const sE = c.entry({ label: S.s, unit: S.cm });
    const tE = c.entry({ label: S.t, unit: c.t('с', 's') });
    const aE = c.entry({ label: S.a, unit: c.t('м/с²', 'm/s²') });
    type Row = { ang: number; s: number; t: number; a: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const sv = sE.read(), tv = tE.read(), av = aE.read();
      if (!done || sv === null || tv === null || av === null) { c.msg.say(S.need); return; }
      const tt = shown(), at = accelFrom(s(), tt);
      const ok = withinHalf(sv, sCm, 1) && withinHalf(tv, tt, 0.01) && Math.abs(av - at) <= Math.max(0.01, at * 0.03) + kit.slack(at);
      table.add({ ang, s: sv / 100, t: tv, a: av, ok });
      let sr = series.get(ang);
      if (!sr) { sr = chart.add({ name: `α = ${ang}°`, color: COLORS[ang - 2], points: [], dots: true }); series.set(ang, sr); }
      sr.points.push([tv * tv, sv / 100]); sr.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(av, 3)) : S.bad(String(sCm), c.n(tt, 2), c.n(at, 3)));
      c.result({ angle: ang, s_m: sv / 100, t_s: tv, a: av });
    }, 'pri');
    c.panel(c.group('', angS.el, pS.el, c.acts(goB, bkB)), c.group('', sE.el, tE.el, aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.al, cell: (r) => String(r.ang) },
      { head: S.col.s, cell: (r) => c.n(r.s, 2) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.t2, cell: (r) => c.n(r.t * r.t, 2) },
      { head: S.col.a, cell: (r) => c.n(r.a, 3) },
      { head: S.col.k, cell: (r) => c.n(r.a / Math.sin((r.ang * Math.PI) / 180), 2) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('t², с²', 't², s²'), yLabel: c.t('s, м', 's, m'), x: [0, 10], y: [0, 1.2], autoX: true, legend: true });
    const series = new Map<number, kit.Series>();

    // the chute in its own frame: x along the chute from the tape zero, y down from the rolling surface
    const chute = (k: number) => {
      kit.box(ctx, -40, 0, END + 40, CH, '#cfd4dc', D.metalDark, 2);
      kit.line(ctx, -40, 3, END, 3, '#eef0f3', 2 / k);
      tape(ctx, 0, 5, 0, 120, PCM, k > 2 ? { every: 1, mm: true, size: 2.1, k, h: 18 } : { every: 10, size: 8.5, h: 18 });
      const sx = sCm * PCM;
      kit.box(ctx, sx, -24, 18, 24, '#9aa1ad', D.metalDark, 2);
      kit.box(ctx, sx + 4, -30, 10, 6, '#7d838e', null, 1);
      kit.line(ctx, sx, -24, sx, 24, D.red, (k > 2 ? 1.4 : 1.6) / k);
    };
    const ballAt = (x: number, fill: string, stroke: string, lw: number) => kit.circle(ctx, x, -R, R, fill, stroke, lw);

    c.view3d(() => ({ ang, s: s(), t, rolling, done, a: a(), T: T() }));
    c.loop((dt) => {
      if (rolling) { t = Math.min(T(), t + dt); if (t >= T()) { rolling = false; done = true; c.msg.say(S.read); } }
      st.begin();
      const rad = (ang * Math.PI) / 180, co = Math.cos(rad), si = Math.sin(rad);
      const ox = EX - (END * co - CH * si), oy = FLOOR - (END * si + CH * co);
      // table and stand
      kit.box(ctx, 20, FLOOR, W - 40, 16, D.table, D.line, 2);
      labStand(ctx, 64, FLOOR, oy - 46, oy + 6, ox - 64 - 30);
      // the chute with the ball, its strobe images and the stop
      ctx.save(); ctx.translate(ox, oy); ctx.rotate(rad);
      chute(1);
      kit.box(ctx, -2 * R - 6, -14, 4, 14, D.metalDark, null, 1);
      if (rolling || done) for (let k = 1; k * FLASH < t; k++) ballAt(-R + distance(a(), k * FLASH) * PCM * 100, 'rgba(47,111,223,0.08)', 'rgba(47,111,223,0.55)', 1);
      const x = -R + distance(a(), t) * PCM * 100;
      ballAt(x, '#b8bec8', D.metalDark, 1.5);
      const spin = x / R;
      kit.line(ctx, x, -R, x + R * 0.8 * Math.cos(spin), -R + R * 0.8 * Math.sin(spin), D.metalDark, 1.5);
      ctx.restore();
      // the angle between the table and the chute at its lower end
      ctx.strokeStyle = D.ac; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(EX, FLOOR, 74, Math.PI, Math.PI + rad); ctx.stroke();
      kit.txt(ctx, `α = ${ang}°`, EX + 12, FLOOR - 12, { size: 13, align: 'left', color: D.ac, weight: 600 });
      const sx = sCm * PCM, lx = ox + (sx + 9) * co + 34 * si, ly = oy + (sx + 9) * si - 34 * co - 6;
      kit.txt(ctx, S.stop, lx, ly, { size: 11, color: D.mute });
      // magnifier on the tape at the stop, turned so the tape reads level
      const mx = ox + sx * co - 14 * si, my = oy + sx * si + 14 * co;
      loupe(ctx, mx, my, 62, -rad, [24, 30, 360, 92], (k) => { ctx.save(); ctx.translate(ox, oy); ctx.rotate(rad); chute(k); ctx.restore(); }, S.zoom);
      // notes and the stopwatch
      kit.txtWrap(ctx, S.info, 420, 44, 270, { size: 12, color: D.mute, align: 'left' });
      kit.circle(ctx, 428, 98, R, 'rgba(47,111,223,0.08)', 'rgba(47,111,223,0.55)', 1);
      kit.txt(ctx, S.ghost, 442, 98, { size: 12, align: 'left', color: D.mute });
      stopwatch(ctx, 800, 82, c.n(shown(), 2), S.sw, rolling);
    });
    c.msg.say(S.start);
  },
});
