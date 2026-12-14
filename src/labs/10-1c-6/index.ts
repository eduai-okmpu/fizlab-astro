/** 10.1C-6 Conservation of angular momentum: a person on a turning platform moves two dumbbells in and out; measure the period of a turn and check that L = Iω stays the same. */
import * as kit from '../../kit';
import { I0, MD, R_OUT, inertia, momentum, omegaAfter, energy, period, omegaFrom } from './physics';
import { stopwatch, mark } from '../_lib/D-mech';
import { discSide } from '../_lib/G-mech';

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

const W = 900, H = 460, CX = 260, FY = 400, PXM = 210, HY = 190;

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
      const ok = Math.abs(T - lapTruth()) <= 0.006, I = inertia(r), Lm = momentum(I, omegaFrom(T));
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
      // platform
      kit.box(ctx, CX - 12, FY - 40, 24, 40, D.metalDark, null, 2);
      kit.box(ctx, CX - 90, FY, 180, 10, '#868e96', null, 3);
      discSide(ctx, CX, FY - 46, 120, 24, '#dee2e6', 10);
      const ux = Math.cos(phi), uz = Math.sin(phi);
      kit.circle(ctx, CX + 116 * ux, FY - 46 + 22 * uz, 5, uz > -0.2 ? D.red : '#f1a9a0', null);
      // the person: legs, body, head, arms and dumbbells (depth makes the far one look smaller)
      ctx.strokeStyle = '#3d4048'; ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(CX - 14, FY - 52); ctx.lineTo(CX - 8, HY + 90); ctx.moveTo(CX + 14, FY - 52); ctx.lineTo(CX + 8, HY + 90); ctx.stroke();
      ctx.strokeStyle = '#4a6fa5'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(CX, HY + 84); ctx.lineTo(CX, HY + 14); ctx.stroke();
      ctx.lineCap = 'butt';
      kit.circle(ctx, CX, HY - 28, 22, '#f0c8a8', '#c49a7a', 1);
      const arms = [1, -1].map((s) => ({ x: CX + s * rr * PXM * ux, z: s * uz }));
      arms.sort((a, b) => a.z - b.z);
      for (const a of arms) {
        ctx.strokeStyle = '#4a6fa5'; ctx.lineWidth = 9; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(CX, HY + 14); ctx.lineTo(a.x, HY + 14 + 6 * a.z); ctx.stroke(); ctx.lineCap = 'butt';
        const k = 1 + 0.15 * a.z;
        kit.box(ctx, a.x - 7 * k, HY + 2 + 6 * a.z, 14 * k, 24 * k, '#495057', D.ink, 2);
      }
      // sensor and timer
      kit.box(ctx, CX + 132, FY - 60, 22, 26, '#343a40', null, 3);
      kit.txt(ctx, S.sensor, CX + 143, FY - 22, { size: 10, color: D.mute });
      stopwatch(ctx, 620, 100, lap ? c.n(lap, 2) : '—', S.lap, !!L && !lap);
      const I = inertia(rr);
      kit.txt(ctx, `r = ${c.n(rr, 2)} ${S.m},  I = I₀ + 2mr² = ${c.n(I, 2)} ${c.t('кг·м²', 'kg·m²')}`, 480, 210, { size: 13, align: 'left' });
      kit.txt(ctx, `I₀ = ${c.n(I0, 1)} ${c.t('кг·м²', 'kg·m²')},  m = ${c.n(MD, 0)} ${c.t('кг', 'kg')}`, 480, 234, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, 'ω', 490, 258, { size: 12, align: 'left', color: D.mute });
      // bar: how fast it turns now
      const wn = w();
      kit.box(ctx, 510, 250, 300, 14, '#f1f3f5', D.rule, 3);
      kit.box(ctx, 510, 250, Math.min(300, wn * 30), 14, '#74c0fc', null, 3);
    });
    c.msg.say(S.start);
  },
});
