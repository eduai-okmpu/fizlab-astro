/** 10.1B-4 Kinematics of rotation: time N turns of a turntable, then find T, ν, ω and, for points at different radii, v = ωr and a = ω²r. */
import * as kit from '../../kit';
import { RPM, RADII, period, freq, omega, speed, centripetal, periodFromRpm } from './physics';
import { stopwatch, mark } from '../_lib/D-mech';
import { infoCard } from '../_lib/QA-G';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Айналмалы қозғалысты сипаттайтын шамаларды — период, жиілік, бұрыштық жылдамдық, сызықтық жылдамдық және центрге тартқыш үдеуді — тәжірибе жүзінде анықтау.',
    equipment: ['Айналу жылдамдығы ауыстырылатын айналмалы диск (радиусы $15$ см)', 'Дискідегі $5$, $10$ және $15$ см қашықтықтағы белгілер', 'Фотодатчик пен электрондық секундомер'],
    theory: [
      'Бірқалыпты айналғанда дене бір толық айналымды $T$ период ішінде жасайды. $N$ айналым уақыты $t$ болса: $$T = t/N, ν = 1/T$$',
      'Бұрыштық жылдамдық — бірлік уақытта бұрылатын бұрыш: $$ω = {2π}/T = 2πν$$ Ол дискінің барлық нүктелері үшін бірдей.',
      'Радиусы $r$ шеңбер бойымен қозғалатын нүктенің сызықтық жылдамдығы шеңберге жанама бағытталған, ал үдеуі центрге бағытталған: $$v = ωr, a = {v^2}/r = ω^2 r$$',
    ],
    steps: [
      'Дискінің айналу жылдамдығын таңдаңыз (айн/мин).',
      '«5 айналымды өлшеу» басыңыз. Белгі фотодатчиктен өткенде секундомер іске қосылып, 5 айналымнан кейін тоқтайды. Уақытты $t$ енгізіңіз.',
      'Нүктенің радиусын $r$ таңдап, кестеге жазыңыз. Кестеде $T$, $ν$, $ω$, $v$, $a$ есептеледі. Үш нүкте үшін де жазыңыз.',
      'Басқа айналу жылдамдығымен қайталаңыз. $v(r)$ графигін қараңыз.',
    ],
    questions: [
      'Дискінің әр нүктесі үшін қандай шамалар бірдей, қайсылары әр түрлі?',
      '$v(r)$ графигі қандай? Оның көлбеулігі неге тең?',
      'Өлшенген жиілікті дискінің номинал жылдамдығымен (айн/мин) салыстырыңыз. Неге сәл айырмашылық бар?',
      'Айналу жиілігін екі есе арттырғанда шеттегі нүктенің үдеуі қанша есе өзгереді?',
    ],
  },
  en: {
    aim: 'To find by experiment the quantities that describe rotation: period, frequency, angular speed, linear speed and centripetal acceleration.',
    equipment: ['A turntable with selectable speed (radius $15$ cm)', 'Marks on the disc at $5$, $10$ and $15$ cm from the centre', 'A light sensor with an electronic timer'],
    theory: [
      'In uniform rotation a body makes one full turn in the period $T$. If $N$ turns take the time $t$: $$T = t/N, ν = 1/T$$',
      'The angular speed is the angle turned per unit time: $$ω = {2π}/T = 2πν$$ It is the same for every point of the disc.',
      'A point moving on a circle of radius $r$ has a linear velocity along the tangent and an acceleration towards the centre: $$v = ωr, a = {v^2}/r = ω^2 r$$',
    ],
    steps: [
      'Choose the speed of the turntable (rpm).',
      'Press “Time 5 turns”. The timer starts when the mark passes the light sensor and stops after 5 turns. Enter the time $t$.',
      'Choose the radius $r$ of a point and record. The table works out $T$, $ν$, $ω$, $v$ and $a$. Record all three points.',
      'Repeat with another speed. Look at the graph of $v(r)$.',
    ],
    questions: [
      'Which quantities are the same for every point of the disc, and which are different?',
      'What does the graph of $v(r)$ look like? What is its slope equal to?',
      'Compare the measured frequency with the nominal speed of the turntable (rpm). Why is there a small difference?',
      'How many times does the acceleration of a point on the rim change when the frequency is doubled?',
    ],
  },
};

const W = 900, H = 480, CX = 250, CY = 245, PXM = 1200, N = 5, COLORS = ['#2f6fdf', '#2b8a3e', '#e8590c'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Жоғарыдан қарағандағы айналмалы диск, белгілер, фотодатчик және секундомер', rpm: 'Айналу жылдамдығы', u: 'айн/мин', go: '5 айналымды өлшеу', t: '5 айналым уақыты t', sec: 'с', r: 'Нүкте радиусы r', cm: 'см', need: 'Алдымен 5 айналымның уақытын өлшеп, енгізіңіз.', ok: 'Дұрыс!', bad: (t: string) => `Қате. t = ${t} с.`, wait: 'Белгі датчиктен өтуін күтіңіз…', turns: 'Айналым', sensor: 'датчик', col: { n: '№', rpm: 'n, айн/мин', t: 't, с', T: 'T, с', nu: 'ν, Гц', w: 'ω, рад/с', r: 'r, м', v: 'v = ωr, м/с', a: 'a = ω²r, м/с²', ch: 'Тексеру' }, chart: 'Сызықтық жылдамдықтың радиусқа тәуелділігі', start: 'Жылдамдықты таңдап, 5 айналымның уақытын өлшеңіз.' },
      { scene: 'A turntable seen from above, marked points, a light sensor and a timer', rpm: 'Turntable speed', u: 'rpm', go: 'Time 5 turns', t: 'Time of 5 turns t', sec: 's', r: 'Radius of the point r', cm: 'cm', need: 'Time 5 turns first, then enter the time.', ok: 'Correct!', bad: (t: string) => `Wrong. t = ${t} s.`, wait: 'Waiting for the mark to pass the sensor…', turns: 'Turns', sensor: 'sensor', col: { n: 'No.', rpm: 'n, rpm', t: 't, s', T: 'T, s', nu: 'ν, Hz', w: 'ω, rad/s', r: 'r, m', v: 'v = ωr, m/s', a: 'a = ω²r, m/s²', ch: 'Check' }, chart: 'Linear speed against radius', start: 'Choose the speed and time 5 turns.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const drift = RPM.map(() => 1 + kit.rand(-0.015, 0.015));
    let si = 1, ri = 2, phi = 0, state: 'idle' | 'arm' | 'run' | 'done' = 'idle', tm = 0, turns = 0;
    const Ttrue = () => periodFromRpm(RPM[si] * drift[si]);
    const tRead = () => Math.round(N * Ttrue() * 100) / 100;
    const sS = c.select<string>({ label: S.rpm, options: RPM.map((v, i) => ({ value: String(i), text: `${i ? c.n(v, 0) : '33⅓'} ${S.u}` })), value: '1', onChange: (q) => { si = Number(q); state = 'idle'; tm = 0; turns = 0; tE.clear(); } });
    const goB = c.button(S.go, () => { state = 'arm'; tm = 0; turns = 0; tE.clear(); c.msg.say(S.wait); }, 'pri');
    const tE = c.entry({ label: S.t, unit: S.sec });
    const rS = c.select<string>({ label: S.r, options: RADII.map((r, i) => ({ value: String(i), text: `${c.n(r * 100, 0)} ${S.cm}` })), value: '2', onChange: (q) => { ri = Number(q); } });
    type Row = { rpm: number; t: number; r: number; ok: boolean };
    const series = new Map<number, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const t = tE.read();
      if (state !== 'done' || t === null || t <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(t - tRead()) <= 0.006 + kit.slack(tRead()), r = RADII[ri], w = omega(period(t, N));
      table.add({ rpm: RPM[si], t, r, ok });
      if (!series.has(si)) series.set(si, chart.add({ name: `${si ? c.n(RPM[si], 0) : '33⅓'} ${S.u}`, color: COLORS[si], points: [], dots: true }));
      const sr = series.get(si)!; sr.points.push([r, speed(w, r)]); sr.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tRead(), 2)));
      c.result({ rpm: RPM[si], t, T: period(t, N), omega: w, r, v: speed(w, r), a: centripetal(w, r), correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', sS.el, c.acts(goB)), c.group('', tE.el, rS.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.rpm, cell: (r) => c.n(r.rpm, 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.T, cell: (r) => c.n(period(r.t, N), 3) },
      { head: S.col.nu, cell: (r) => c.n(freq(period(r.t, N)), 3) },
      { head: S.col.w, cell: (r) => c.n(omega(period(r.t, N)), 2) },
      { head: S.col.r, cell: (r) => c.n(r.r, 2) },
      { head: S.col.v, cell: (r) => c.n(speed(omega(period(r.t, N)), r.r), 3) },
      { head: S.col.a, cell: (r) => c.n(centripetal(omega(period(r.t, N)), r.r), 2) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('r, м', 'r, m'), yLabel: c.t('v, м/с', 'v, m/s'), x: [0, 0.16], y: [0, 1.4], legend: true });

    const crossedFlash = (a: number) => a < 0.25;
    c.view3d(() => ({ si, ri, phi, state, tm, turns, T: Ttrue() }));
    c.loop((dt) => {
      const T = Ttrue(), dphi = (2 * Math.PI * dt) / T, prev = phi;
      phi += dphi;
      const crossed = Math.floor(phi / (2 * Math.PI)) > Math.floor(prev / (2 * Math.PI));
      if (state === 'arm' && crossed) { state = 'run'; tm = (phi % (2 * Math.PI)) / (2 * Math.PI) * T; turns = 0; }
      else if (state === 'run') { tm += dt; if (crossed) turns++; if (turns >= N) { state = 'done'; tm = tRead(); } }
      st.begin();
      // turntable
      kit.box(ctx, CX - 215, CY - 215, 430, 430, '#e9ecef', D.line, 12);
      kit.circle(ctx, CX, CY, 186, '#495057', D.ink, 2);
      kit.circle(ctx, CX, CY, 180, '#212529', null);
      for (let g = 60; g < 178; g += 8) kit.circle(ctx, CX, CY, g, 'rgba(0,0,0,0)', 'rgba(255,255,255,0.07)', 1);
      kit.circle(ctx, CX, CY, 50, '#ffe066', '#d9a400', 1);
      kit.circle(ctx, CX, CY, 5, '#adb5bd', D.ink, 1);
      const a = phi % (2 * Math.PI), ux = Math.cos(a), uy = Math.sin(a);
      kit.line(ctx, CX + 50 * ux, CY + 50 * uy, CX + 186 * ux, CY + 186 * uy, 'rgba(255,255,255,0.5)', 1, [4, 4]);
      kit.line(ctx, CX + 176 * ux - 8 * uy, CY + 176 * uy + 8 * ux, CX + 186 * ux - 8 * uy, CY + 186 * uy + 8 * ux, '#fff', 4);
      RADII.forEach((r, i) => {
        const px = CX + r * PXM * ux, py = CY + r * PXM * uy;
        kit.circle(ctx, px, py, i === ri ? 7 : 5, i === ri ? D.red : '#f8f9fa', D.ink, 1);
      });
      // velocity and acceleration of the chosen point
      const r = RADII[ri], w = omega(T), px = CX + r * PXM * ux, py = CY + r * PXM * uy;
      kit.arrow(ctx, px, py, px - uy * speed(w, r) * 90, py + ux * speed(w, r) * 90, '#2f9e44', 2.5, 9);
      kit.arrow(ctx, px, py, px - ux * Math.min(160, centripetal(w, r) * 9), py - uy * Math.min(160, centripetal(w, r) * 9), '#e8590c', 2.5, 9);
      kit.txt(ctx, 'v', px - uy * (speed(w, r) * 90 + 12), py + ux * (speed(w, r) * 90 + 12), { size: 13, weight: 700, color: '#2f9e44' });
      kit.txt(ctx, 'a', px - ux * 14 + uy * 12, py - uy * 14 - ux * 12, { size: 13, weight: 700, color: '#e8590c' });
      // light sensor at angle 0
      kit.box(ctx, CX + 192, CY - 14, 30, 28, '#343a40', null, 4);
      kit.circle(ctx, CX + 196, CY, 3, crossedFlash(a) ? D.red : '#868e96', null);
      kit.txt(ctx, S.sensor, CX + 207, CY + 26, { size: 10, color: D.mute });
      // timer and counter
      stopwatch(ctx, 600, 105, c.n(state === 'idle' || state === 'arm' ? 0 : tm, 2), c.t('секундомер, с', 'timer, s'), state === 'run');
      kit.txt(ctx, `${S.turns}: ${state === 'run' || state === 'done' ? turns : 0} / ${N}`, 600, 196, { size: 13 });
      infoCard(ctx, 480, 236, 390, [
        [`${S.rpm}: ${si ? c.n(RPM[si], 0) : '33⅓'} ${S.u}`, D.ink, true],
        [`r = ${c.n(r * 100, 0)} ${S.cm}`, D.red, true],
        '', '',
      ], { size: 13, gap: 24 });
      kit.arrow(ctx, 494, 307, 530, 307, '#2f9e44', 2.5, 8); kit.txt(ctx, c.t('жылдамдық v', 'velocity v'), 540, 307, { size: 13, align: 'left' });
      kit.arrow(ctx, 494, 331, 530, 331, '#e8590c', 2.5, 8); kit.txt(ctx, c.t('центрге тартқыш үдеу a', 'centripetal acceleration a'), 540, 331, { size: 13, align: 'left' });
      // a transparent ruler over the record, from the centre to the left edge (cm)
      ctx.save(); ctx.globalAlpha = 0.88;
      kit.box(ctx, CX - 0.16 * PXM - 6, CY + 6, 0.16 * PXM + 12, 26, '#fff8e1', D.woodDark, 2);
      ctx.restore();
      for (let mm = 0; mm <= 160; mm += 5) {
        const xx = CX - mm * PXM / 1000, Lk = mm % 50 === 0 ? 11 : mm % 10 === 0 ? 7 : 4;
        kit.line(ctx, xx, CY + 6, xx, CY + 6 + Lk, D.ink, mm % 10 ? 0.6 : 1);
        if (mm % 50 === 0) kit.txt(ctx, String(mm / 10), xx, CY + 24, { size: 10 });
      }
      kit.txt(ctx, S.cm, CX - 0.16 * PXM - 2, CY + 42, { size: 10, color: D.mute, align: 'left' });
    });
    c.msg.say(S.start);
  },
});
