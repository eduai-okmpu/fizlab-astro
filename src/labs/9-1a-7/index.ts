/** 9.1A-7 A body on a turntable: time ten turns, then find the period, the speed and the centripetal acceleration. */
import * as kit from '../../kit';
import { periodFromRpm, periodFrom, speed, centripetal, omega } from './physics';
import { stopwatch, lcd, mark } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Шеңбер бойымен бірқалыпты қозғалатын дененің айналу периодын өлшеп, сызықтық жылдамдығын және центрге тартқыш үдеуін анықтау.',
    equipment: ['Айналмалы диск (жиілігі реттеледі)', 'Дискіге бекітілген шағын дене', 'Сызғыш', 'Секундомер', 'Айналым санағышы'],
    theory: [
      'Шеңбер бойымен бірқалыпты қозғалыста жылдамдықтың модулі тұрақты, ал бағыты үздіксіз өзгереді: жылдамдық шеңберге жанама бағытталған.',
      'Период — бір толық айналым уақыты: $T = t/N$. Сызықтық жылдамдық: $$v = {2πr}/T$$',
      'Жылдамдық бағытының өзгеруі центрге тартқыш үдеуді тудырады. Ол шеңбердің центріне бағытталған: $$a = {v^2}/r = {4π^2 r}/{T^2}$$',
    ],
    steps: [
      'Айналу жиілігін және дененің центрден қашықтығын $r$ таңдаңыз.',
      '«10 айналымды өлшеу» батырмасын басыңыз. Санағыш $10$ болғанда секундомер тоқтайды. Уақытты $t$ оқып, енгізіңіз.',
      'Кестеде $T$, $v$ және $a$ есептеледі. Жиілікті өзгертпей, $r$-дің үш-төрт мәні үшін өлшеңіз.',
      'Жиілікті өзгертіп, қайталаңыз. $a(r)$ графигін талдаңыз.',
    ],
    questions: [
      'Бір дискідегі әр түрлі нүктелердің периодтары мен жылдамдықтары бірдей ме?',
      'Тұрақты периодта центрге тартқыш үдеу радиусқа қалай тәуелді?',
      'Айналу жиілігі 2 есе артса, үдеу қанша есе өседі?',
      'Неліктен жылдамдығы тұрақты дененің үдеуі болады?',
    ],
  },
  en: {
    aim: 'To measure the period of a body moving uniformly in a circle and to find its speed and centripetal acceleration.',
    equipment: ['A turntable (adjustable speed)', 'A small body fixed on the turntable', 'A ruler', 'A stopwatch', 'A turn counter'],
    theory: [
      'In uniform circular motion the size of the velocity stays the same, but its direction changes all the time: the velocity is along the tangent to the circle.',
      'The period is the time of one full turn: $T = t/N$. The linear speed is $$v = {2πr}/T$$',
      'The change of direction of the velocity means a centripetal acceleration. It points to the centre of the circle: $$a = {v^2}/r = {4π^2 r}/{T^2}$$',
    ],
    steps: [
      'Choose the rotation speed and the distance $r$ of the body from the centre.',
      'Press "Time 10 turns". The stopwatch stops when the counter shows $10$. Read the time $t$ and enter it.',
      'The table works out $T$, $v$ and $a$. Keep the rotation speed and measure for three or four values of $r$.',
      'Change the rotation speed and repeat. Study the $a(r)$ graph.',
    ],
    questions: [
      'Are the periods and the speeds of different points of the turntable the same?',
      'At a fixed period, how does the centripetal acceleration depend on the radius?',
      'If the rotation speed doubles, how many times larger is the acceleration?',
      'Why does a body moving at constant speed have an acceleration?',
    ],
  },
};

const W = 900, H = 440, CX = 260, CY = 220, PX = 700, NT = 10;
const RPMS = [10, 15, 20, 30, 45];
const COLORS = ['#2f6fdf', '#2b8a3e', '#e8590c', '#9c36b5', '#0b7285'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Айналмалы диск, дене, жылдамдық пен үдеу векторлары, секундомер және айналым санағышы', rpm: 'Айналу жиілігі', r: 'Центрден қашықтық r', go: '10 айналымды өлшеу', t: '10 айналым уақыты t', need: 'Алдымен 10 айналымды өлшеп, уақытты енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. t = ${v} с.`, col: { n: '№', f: 'n, айн/мин', r: 'r, м', t: 't, с', T: 'T, с', v: 'v, м/с', a: 'a, м/с²', ch: 'Тексеру' }, chart: 'Центрге тартқыш үдеудің радиусқа тәуелділігі', perMin: 'айн/мин', turns: 'айналым', sw: 'секундомер, с', start: 'Жиілік пен радиусты таңдап, 10 айналымның уақытын өлшеңіз.' },
      { scene: 'A turntable, a body, the velocity and acceleration vectors, a stopwatch and a turn counter', rpm: 'Rotation speed', r: 'Distance from the centre r', go: 'Time 10 turns', t: 'Time of 10 turns t', need: 'First time 10 turns, then enter the time.', ok: 'Correct!', bad: (v: string) => `Wrong. t = ${v} s.`, col: { n: 'No.', f: 'n, rpm', r: 'r, m', t: 't, s', T: 'T, s', v: 'v, m/s', a: 'a, m/s²', ch: 'Check' }, chart: 'Centripetal acceleration against radius', perMin: 'rpm', turns: 'turns', sw: 'stopwatch, s', start: 'Choose the speed and the radius, then time 10 turns.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let fi = 2, r = 0.15, phi = 0, t = 0, timing = false, done = false;
    const T = () => periodFromRpm(RPMS[fi]);
    const reset = () => { t = 0; timing = false; done = false; tE.clear(); };
    const fS = c.select<string>({ label: S.rpm, options: RPMS.map((x, i) => ({ value: String(i), text: `${x} ${S.perMin}` })), value: '2', onChange: (v) => { fi = Number(v); reset(); } });
    const rS = c.slider({ label: S.r, unit: c.t('м', 'm'), min: 0.05, max: 0.25, step: 0.05, value: r, digits: 2, onInput: (v) => { r = v; reset(); } });
    const goB = c.button(S.go, () => { reset(); timing = true; phi = 0; });
    const tE = c.entry({ label: S.t, unit: c.t('с', 's') });
    type Row = { f: number; r: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = tE.read();
      if (!done || v === null) { c.msg.say(S.need); return; }
      const tt = T() * NT, ok = Math.abs(v - tt) <= 0.006;
      table.add({ f: fi, r, t: v, ok });
      const Tm = periodFrom(v, NT);
      series[fi].points.push([r, centripetal(speed(r, Tm), r)]); series[fi].points.sort((a, b) => a[0] - b[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tt, 2)));
      c.result({ rpm: RPMS[fi], r, t10: v, T: Tm, v: speed(r, Tm), a: centripetal(speed(r, Tm), r) });
    }, 'pri');
    c.panel(c.group('', fS.el, rS.el, c.acts(goB)), c.group('', tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.f, cell: (r) => String(RPMS[r.f]) },
      { head: S.col.r, cell: (r) => c.n(r.r, 2) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.T, cell: (r) => c.n(periodFrom(r.t, NT), 3) },
      { head: S.col.v, cell: (r) => c.n(speed(r.r, periodFrom(r.t, NT)), 3) },
      { head: S.col.a, cell: (r) => c.n(centripetal(speed(r.r, periodFrom(r.t, NT)), r.r), 3) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('r, м', 'r, m'), yLabel: c.t('a, м/с²', 'a, m/s²'), x: [0, 0.25], y: [0, 6], legend: true });
    const series = RPMS.map((x, i) => chart.add({ name: `${x} ${S.perMin}`, color: COLORS[i], points: [], dots: true }));

    c.loop((dt) => {
      const Tp = T(), k = Math.max(1, Tp / 1.5), sdt = dt * k;
      if (timing) { t = Math.min(Tp * NT, t + sdt); if (t >= Tp * NT) { timing = false; done = true; c.msg.say(c.t('10 айналым аяқталды. Уақытты оқыңыз.', '10 turns done. Read the time.')); } }
      phi = timing || done ? (2 * Math.PI * t) / Tp : phi + omega(Tp) * sdt;
      st.begin();
      // turntable
      kit.box(ctx, CX - 200, CY - 200, 400, 400, '#e9ecef', D.line, 14);
      kit.circle(ctx, CX, CY, 182, '#343a40', null);
      for (let q = 40; q < 180; q += 12) kit.circle(ctx, CX, CY, q, 'rgba(0,0,0,0)', 'rgba(255,255,255,0.08)', 1);
      ctx.save(); ctx.translate(CX, CY); ctx.rotate(phi);
      kit.line(ctx, 0, 0, 182, 0, 'rgba(255,255,255,0.25)', 2);
      for (let q = 1; q <= 5; q++) { kit.line(ctx, q * 0.05 * PX, -5, q * 0.05 * PX, 5, '#fff', 1); }
      ctx.restore();
      kit.circle(ctx, CX, CY, 8, D.metal, D.metalDark);
      // path of the body
      kit.circle(ctx, CX, CY, r * PX, 'rgba(0,0,0,0)', 'rgba(255,212,59,0.6)', 1.2);
      const bx = CX + r * PX * Math.cos(phi), by = CY + r * PX * Math.sin(phi);
      kit.line(ctx, CX, CY, bx, by, 'rgba(255,255,255,0.5)', 1, [3, 3]);
      const v = speed(r, Tp), a = centripetal(v, r);
      const vl = 30 + v * 50, al = 20 + a * 12;
      kit.arrow(ctx, bx, by, bx - Math.sin(phi) * vl, by + Math.cos(phi) * vl, '#74c0fc', 3, 11);
      kit.arrow(ctx, bx, by, bx - Math.cos(phi) * al, by - Math.sin(phi) * al, '#ff8787', 3, 11);
      kit.box(ctx, bx - 9, by - 9, 18, 18, '#ffd43b', '#fab005', 3);
      kit.txt(ctx, 'v⃗', bx - Math.sin(phi) * (vl + 14), by + Math.cos(phi) * (vl + 14), { size: 14, color: '#1971c2', weight: 700, bg: 'rgba(255,255,255,0.8)' });
      // legend and instruments
      kit.txt(ctx, `r = ${c.n(r, 2)} ${c.t('м', 'm')}`, 500, 40, { size: 14, align: 'left', weight: 600 });
      kit.txt(ctx, `${RPMS[fi]} ${S.perMin}`, 500, 64, { size: 13, align: 'left', color: D.mute });
      kit.arrow(ctx, 500, 100, 540, 100, '#74c0fc', 3, 10); kit.txt(ctx, c.t('жылдамдық', 'velocity'), 550, 100, { size: 12, align: 'left' });
      kit.arrow(ctx, 500, 124, 540, 124, '#ff8787', 3, 10); kit.txt(ctx, c.t('центрге тартқыш үдеу', 'centripetal acceleration'), 550, 124, { size: 12, align: 'left' });
      stopwatch(ctx, 590, 260, c.n(Math.floor(t * 100) / 100, 2), S.sw, timing);
      lcd(ctx, 780, 260, 90, String(Math.min(NT, Math.floor(t / Tp + 1e-9))), 20, '#ffd43b');
      kit.txt(ctx, S.turns, 780, 294, { size: 11, color: D.mute });
    });
    c.msg.say(S.start);
  },
});
