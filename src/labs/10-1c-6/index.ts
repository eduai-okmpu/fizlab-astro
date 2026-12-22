/** 10.1C-6 Conservation of angular momentum: a person on a turning platform moves two dumbbells in and out; measure the period of a turn and check that L = Iω stays the same. */
import * as kit from '../../kit';
import { I0, MD, R_OUT, inertia, momentum, omegaAfter, energy, period, omegaFrom } from './physics';
import { stopwatch, mark } from '../_lib/D-mech';
import { discSide } from '../_lib/G-mech';
import { infoCard } from '../_lib/QA-G';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Импульс моментінің сақталу заңын тексеру: айналатын жүйенің инерция моменті өзгергенде бұрыштық жылдамдығы қалай өзгеретінін зерттеу.',
    equipment: ['Айналмалы орындық (Жуковский орындығы), $I_0 = 2,0$ кг·м²', 'Әрқайсысы $2$ кг екі гантель', 'Айналым уақытын өлшейтін датчик пен секундомер'],
    theory: [
      'Айналатын дененің импульс моменті $$L = Iω$$ мұндағы $I$ — инерция моменті, $ω$ — бұрыштық жылдамдық.',
      'Жүйеге сыртқы күштер моменті әсер етпесе, оның импульс моменті сақталады: $$I_1 ω_1 = I_2 ω_2$$',
      'Гантельдерді осьтен $r$ қашықтықта ұстағанда: $I = I_0 + 2m r^2$. Қолды бүккенде $I$ кемиді, сондықтан $ω$ артады.',
      'Айналу энергиясы $E = {Iω^2}/2 = {L^2}/{2I}$ бұл кезде артады: оны адам гантельдерді өзіне тартқанда атқарған жұмысы береді.',
    ],
    steps: [
      'Қолды созып ($r = 0,8$ м), бастапқы бұрыштық жылдамдықты таңдаңыз да, «Айналдыру» басыңыз.',
      'Секундомер әр толық айналымның уақытын $T$ көрсетеді. Оны енгізіп, кестеге жазыңыз.',
      'Айналым кезінде гантельдердің қашықтығын $r$ өзгертіңіз. Бір толық айналымды күтіп, жаңа $T$ мәнін жазыңыз.',
      'Кестеде $I$, $ω$, $L$ және $E$ есептеледі. $L$ тұрақты ма? $E$ қалай өзгереді?',
    ],
    questions: [
      'Гантельдерді оське жақындатқанда бұрыштық жылдамдық неге артады?',
      'Импульс моменті барлық өлшеулерде бірдей шықты ма?',
      'Айналу энергиясы неге өзгереді? Энергияның сақталу заңы бұзыла ма?',
      'Мәнерлеп сырғанаушы спортшы айналғанда неге қолын бауырына жинайды?',
    ],
  },
  en: {
    aim: 'To check the law of conservation of angular momentum: study how the angular speed of a turning system changes when its moment of inertia changes.',
    equipment: ['A rotating stool (Zhukovsky stool), $I_0 = 2.0$ kg·m²', 'Two dumbbells of $2$ kg each', 'A sensor that times each turn, and a timer'],
    theory: [
      'The angular momentum of a turning body is $$L = Iω$$ where $I$ is the moment of inertia and $ω$ the angular speed.',
      'If no external torque acts on a system, its angular momentum is conserved: $$I_1 ω_1 = I_2 ω_2$$',
      'With the dumbbells held at distance $r$ from the axis, $I = I_0 + 2m r^2$. Bending the arms makes $I$ smaller, so $ω$ grows.',
      'The rotational energy $E = {Iω^2}/2 = {L^2}/{2I}$ then grows: it comes from the work the person does pulling the dumbbells in.',
    ],
    steps: [
      'With the arms out ($r = 0.8$ m) choose the starting angular speed and press “Spin”.',
      'The timer shows the time $T$ of each full turn. Enter it and record it.',
      'While turning, change the distance of the dumbbells $r$. Wait for one full turn and record the new $T$.',
      'The table works out $I$, $ω$, $L$ and $E$. Is $L$ constant? How does $E$ change?',
    ],
    questions: [
      'Why does the angular speed grow when the dumbbells are brought closer to the axis?',
      'Was the angular momentum the same in all your measurements?',
      'Why does the rotational energy change? Is the law of conservation of energy broken?',
      'Why does a figure skater pull in the arms when spinning?',
    ],
  },
};

const W = 900, H = 460, CX = 240, FY = 410, PXM = 140, HY = 170, TX = 770, TY = 150, PXT = 110;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Айналмалы орындықта гантель ұстап тұрған адам, айналым датчигі және секундомер', w0: 'Бастапқы ω₀ (қол созулы)', rad: 'рад/с', go: 'Айналдыру', stop: 'Тоқтату', r: 'Гантельдер қашықтығы r', m: 'м', T: 'Бір айналым уақыты T', sec: 'с', need: 'Айналдырып, r өзгергеннен кейінгі толық айналым уақытын енгізіңіз.', ok: (l: string) => `Дұрыс! L = ${l} кг·м²/с.`, bad: (t: string) => `Қате. T = ${t} с.`, wait: 'Жаңа толық айналымды күтіңіз…', lap: 'соңғы айналым, с', col: { n: '№', r: 'r, м', I: 'I, кг·м²', T: 'T, с', w: 'ω = 2π/T, рад/с', L: 'L = Iω, кг·м²/с', E: 'E = Iω²/2, Дж', ch: 'Тексеру' }, chart: 'Импульс моментінің гантельдер қашықтығына тәуелділігі', sensor: 'датчик', start: 'Бастапқы жылдамдықты таңдап, орындықты айналдырыңыз.' },
      { scene: 'A person on a rotating stool holding dumbbells, a turn sensor and a timer', w0: 'Starting ω₀ (arms out)', rad: 'rad/s', go: 'Spin', stop: 'Stop', r: 'Dumbbell distance r', m: 'm', T: 'Time of one turn T', sec: 's', need: 'Spin the stool and enter the time of a full turn made after r was changed.', ok: (l: string) => `Correct! L = ${l} kg·m²/s.`, bad: (t: string) => `Wrong. T = ${t} s.`, wait: 'Wait for a new full turn…', lap: 'last turn, s', col: { n: 'No.', r: 'r, m', I: 'I, kg·m²', T: 'T, s', w: 'ω = 2π/T, rad/s', L: 'L = Iω, kg·m²/s', E: 'E = Iω²/2, J', ch: 'Check' }, chart: 'Angular momentum against the dumbbell distance', sensor: 'sensor', start: 'Choose the starting speed and spin the stool.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let w0 = 1.5, r = R_OUT, rr = R_OUT, L = 0, phi = 0, tLap = 0, lap = 0, clean = false;
    const w = () => (L ? omegaAfter(L, inertia(rr)) : 0);
    const lapTruth = () => Math.round(period(omegaAfter(L, inertia(r))) * 100) / 100;
    const wS = c.slider({ label: S.w0, unit: S.rad, min: 1, max: 2.5, step: 0.5, value: w0, digits: 1, onInput: (q) => { w0 = q; } });
    const goB = c.button(S.go, () => {
      if (L) { L = 0; lap = 0; goB.textContent = S.go; return; }
      r = rr = R_OUT; rS.set(R_OUT, true); L = momentum(inertia(R_OUT), w0); phi = 0; tLap = 0; lap = 0; clean = true; tE.clear(); goB.textContent = S.stop;
    }, 'pri');
    const rS = c.slider({ label: S.r, unit: S.m, min: 0.2, max: R_OUT, step: 0.1, value: R_OUT, digits: 1, onInput: (q) => { r = q; clean = false; lap = 0; tE.clear(); if (L) c.msg.say(S.wait); } });
    const tE = c.entry({ label: S.T, unit: S.sec });
    type Row = { r: number; T: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const T = tE.read();
      if (!L || !lap || T === null || T <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(T - lapTruth()) <= 0.006 + kit.slack(lapTruth()), I = inertia(r), Lm = momentum(I, omegaFrom(T));
      table.add({ r, T, ok });
      pts.points.push([r, Lm]); pts.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(Lm, 2)) : S.bad(c.n(lapTruth(), 2)));
      c.result({ r, I, T, omega: omegaFrom(T), L: Lm, E: energy(I, omegaFrom(T)), correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', wS.el, c.acts(goB)), c.group('', rS.el, tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.r, cell: (q) => c.n(q.r, 1) },
      { head: S.col.I, cell: (q) => c.n(inertia(q.r), 2) },
      { head: S.col.T, cell: (q) => c.n(q.T, 2) },
      { head: S.col.w, cell: (q) => c.n(omegaFrom(q.T), 2) },
      { head: S.col.L, cell: (q) => c.n(momentum(inertia(q.r), omegaFrom(q.T)), 2) },
      { head: S.col.E, cell: (q) => c.n(energy(inertia(q.r), omegaFrom(q.T)), 1) },
      { head: S.col.ch, cell: (q) => mark(q.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('r, м', 'r, m'), yLabel: c.t('L, кг·м²/с', 'L, kg·m²/s'), x: [0, 0.9], y: [0, 15], legend: false });
    const pts = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });

    c.view3d(() => ({ w: w(), r, rr, L, phi, w0 }));
    c.loop((dt) => {
      const prev = rr;
      rr += kit.clamp(r - rr, -0.6 * dt, 0.6 * dt);
      if (rr !== prev) clean = false;
      if (L) {
        const before = phi;
        phi += w() * dt; tLap += dt;
        if (Math.floor(phi / (2 * Math.PI)) > Math.floor(before / (2 * Math.PI))) {
          lap = clean ? lapTruth() : 0;
          tLap = 0; clean = rr === r;
          if (lap) c.msg.say(`${S.lap}: ${c.n(lap, 2)}`);
        }
      }
      st.begin();
      kit.box(ctx, 20, FY + 10, 440, 10, D.table, null, 0);
      // the stool: a base, an axle and a turning disc with a red mark
      kit.box(ctx, CX - 90, FY, 180, 10, '#868e96', null, 3);
      kit.box(ctx, CX - 10, FY - 38, 20, 38, D.metalDark, null, 2);
      discSide(ctx, CX, FY - 46, 112, 22, '#dee2e6', 10);
      const ux = Math.cos(phi), uz = Math.sin(phi);
      kit.circle(ctx, CX + 108 * ux, FY - 46 + 20 * uz, 5, uz > -0.2 ? D.red : '#f1a9a0', null);
      // the person, seen from the side: the arms swing round with the stool
      const shoulder = HY + 22, arms = [1, -1].map((sg) => ({ x: CX + sg * rr * PXM * ux, z: sg * uz }));
      arms.sort((p, q) => p.z - q.z);
      const arm = (a: { x: number; z: number }) => {
        ctx.strokeStyle = '#3f6aa8'; ctx.lineWidth = 10; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(CX + Math.sign(a.x - CX) * 14, shoulder); ctx.lineTo(a.x, shoulder + 5 * a.z); ctx.stroke(); ctx.lineCap = 'butt';
        const k = 1 + 0.18 * a.z, y = shoulder + 5 * a.z;
        kit.box(ctx, a.x - 4 * k, y - 15 * k, 8 * k, 30 * k, '#495057', D.ink, 2);
        kit.box(ctx, a.x - 9 * k, y - 15 * k, 18 * k, 8 * k, '#343a40', null, 2);
        kit.box(ctx, a.x - 9 * k, y + 7 * k, 18 * k, 8 * k, '#343a40', null, 2);
      };
      arm(arms[0]);
      // legs and shoes
      ctx.strokeStyle = '#2f3440'; ctx.lineWidth = 13; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(CX - 11, FY - 56); ctx.lineTo(CX - 9, HY + 112); ctx.moveTo(CX + 11, FY - 56); ctx.lineTo(CX + 9, HY + 112); ctx.stroke();
      ctx.lineCap = 'butt';
      kit.box(ctx, CX - 26, FY - 60, 22, 9, '#1d2027', null, 4); kit.box(ctx, CX + 4, FY - 60, 22, 9, '#1d2027', null, 4);
      // torso, neck and head
      kit.box(ctx, CX - 24, HY + 8, 48, 108, '#4a77b8', '#33598f', 14);
      kit.box(ctx, CX - 6, HY - 6, 12, 16, '#e7b893', null, 3);
      kit.circle(ctx, CX, HY - 24, 21, '#f0c8a8', '#c49a7a', 1);
      ctx.fillStyle = '#5b4636'; ctx.beginPath(); ctx.arc(CX, HY - 28, 21, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
      arm(arms[1]);
      // sensor beside the disc
      kit.box(ctx, CX + 124, FY - 62, 22, 26, '#343a40', null, 3);
      kit.circle(ctx, CX + 126, FY - 49, 3, Math.abs(Math.atan2(uz, ux)) < 0.25 && L ? D.red : '#868e96', null);
      kit.txt(ctx, S.sensor, CX + 135, FY - 24, { size: 10, color: D.mute });
      // top view: the platform, the arms and the dumbbells turning at ω
      kit.box(ctx, TX - 115, TY - 128, 232, 252, '#fbfcfd', D.rule, 6);
      kit.txt(ctx, c.t('Жоғарыдан қарағанда', 'Seen from above'), TX - 105, TY - 114, { size: 11, color: D.mute, align: 'left' });
      kit.circle(ctx, TX, TY, 0.8 * PXT + 16, 'rgba(0,0,0,0)', D.rule, 1);
      ctx.setLineDash([3, 4]); kit.circle(ctx, TX, TY, rr * PXT, 'rgba(0,0,0,0)', D.ac, 1); ctx.setLineDash([]);
      kit.circle(ctx, TX, TY, 52, '#e9ecef', D.line, 1.5);
      const dx = Math.cos(-phi), dy = Math.sin(-phi), ex = TX + rr * PXT * dx, ey = TY + rr * PXT * dy, fx = TX - rr * PXT * dx, fy = TY - rr * PXT * dy;
      ctx.strokeStyle = '#3f6aa8'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(fx, fy); ctx.stroke(); ctx.lineCap = 'butt';
      ctx.fillStyle = '#4a77b8'; ctx.beginPath(); ctx.ellipse(TX, TY, 27, 13, -phi, 0, Math.PI * 2); ctx.fill();
      kit.circle(ctx, TX, TY, 12, '#f0c8a8', '#c49a7a', 1);
      for (const [px, py] of [[ex, ey], [fx, fy]]) kit.circle(ctx, px, py, 9, '#495057', D.ink, 1.5);
      kit.circle(ctx, TX + 52 * Math.cos(-phi + 0.9), TY + 52 * Math.sin(-phi + 0.9), 4, D.red, null);
      kit.line(ctx, TX, TY, ex, ey, D.ac, 1);
      kit.txt(ctx, 'r', (TX + ex) / 2 - 8 * dy, (TY + ey) / 2 + 8 * dx, { size: 13, weight: 700, color: D.ac });
      // turning arrow (the stool turns anticlockwise seen from above)
      const RA = 0.8 * PXT + 22;
      ctx.strokeStyle = D.violet; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(TX, TY, RA, 0.55, -0.25, true); ctx.stroke();
      kit.arrow(ctx, TX + RA * Math.cos(-0.15), TY + RA * Math.sin(-0.15), TX + RA * Math.cos(-0.4), TY + RA * Math.sin(-0.4), D.violet, 2, 9);
      kit.txt(ctx, 'ω', TX + 92, TY + 84, { size: 15, weight: 700, color: D.violet });
      // sensor display and values
      stopwatch(ctx, 540, 96, lap ? c.n(lap, 2) : '—', S.lap, !!L && !lap);
      const I = inertia(rr);
      infoCard(ctx, 470, 296, 410, [
        [`r = ${c.n(rr, 2)} ${S.m},  I = I₀ + 2mr² = ${c.n(I, 2)} ${c.t('кг·м²', 'kg·m²')}`, D.ink, true],
        [`I₀ = ${c.n(I0, 1)} ${c.t('кг·м²', 'kg·m²')},  m = ${c.n(MD, 0)} ${c.t('кг', 'kg')} ${c.t('(бір гантель)', '(each dumbbell)')}`, D.mute],
      ], { size: 13 });
    });
    c.msg.say(S.start);
  },
});
