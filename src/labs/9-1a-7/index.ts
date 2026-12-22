/** 9.1A-7 A body on a turntable: time ten turns, then find the period, the speed and the centripetal acceleration. */
import * as kit from '../../kit';
import { periodFromRpm, periodFrom, speed, centripetal, omega } from './physics';
import { stopwatch, lcd, mark } from '../_lib/D-mech';
import { panel, floorTo, withinHalf } from '../_lib/QA-L';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Шеңбер бойымен бірқалыпты қозғалатын дененің айналу периодын өлшеп, сызықтық жылдамдығын және центрге тартқыш үдеуін анықтау.',
    equipment: ['Айналмалы диск (айналу жиілігі 1–5 күйлі реттегішпен өзгереді)', 'Дискіге бекітілген шағын дене', 'Сызғыш', 'Секундомер', 'Айналым санағышы'],
    theory: [
      'Шеңбер бойымен бірқалыпты қозғалыста жылдамдықтың модулі тұрақты, ал бағыты үздіксіз өзгереді: жылдамдық шеңберге жанама бағытталған.',
      'Период — бір толық айналым уақыты: $T = t/N$. Сызықтық жылдамдық: $$v = {2πr}/T$$',
      'Жылдамдық бағытының өзгеруі центрге тартқыш үдеуді тудырады. Жылдамдықтың өзгерісі $Δv$ шеңбердің центріне бағытталған, сондықтан үдеу де центрге бағытталады: $$a = {v^2}/r = {4π^2 r}/{T^2}$$',
    ],
    steps: [
      'Реттегіштің күйін және дененің центрден қашықтығын $r$ таңдаңыз. Дискінің айналу жиілігі белгісіз, оны өлшеу керек.',
      '«10 айналымды өлшеу» батырмасын басыңыз. Санағыш $10$ болғанда секундомер тоқтайды. Уақытты $t$ оқып, енгізіңіз.',
      'Кестеде $T = t/N$, айналу жиілігі $n = 60/T$ (айн/мин), $v$ және $a$ есептеледі. Реттегішті өзгертпей, $r$-дің үш-төрт мәні үшін өлшеңіз.',
      'Реттегіштің күйін өзгертіп, қайталаңыз. $a(r)$ графигін талдаңыз.',
    ],
    questions: [
      'Бір дискідегі әр түрлі нүктелердің периодтары мен жылдамдықтары бірдей ме?',
      'Тұрақты периодта центрге тартқыш үдеу радиусқа қалай тәуелді?',
      'Кестеден айналу жиілігі шамамен 2 есе өзгеше екі күйді табыңыз. Бірдей $r$ кезінде үдеу қанша есе өзгерді?',
      'Неліктен жылдамдығы тұрақты дененің үдеуі болады?',
    ],
  },
  en: {
    aim: 'To measure the period of a body moving uniformly in a circle and to find its speed and centripetal acceleration.',
    equipment: ['A turntable (its speed is set by a regulator with positions 1–5)', 'A small body fixed on the turntable', 'A ruler', 'A stopwatch', 'A turn counter'],
    theory: [
      'In uniform circular motion the size of the velocity stays the same, but its direction changes all the time: the velocity is along the tangent to the circle.',
      'The period is the time of one full turn: $T = t/N$. The linear speed is $$v = {2πr}/T$$',
      'The change of direction of the velocity means a centripetal acceleration. The change of velocity $Δv$ points to the centre of the circle, so the acceleration does too: $$a = {v^2}/r = {4π^2 r}/{T^2}$$',
    ],
    steps: [
      'Choose the regulator position and the distance $r$ of the body from the centre. The speed of the turntable is unknown: you have to measure it.',
      'Press "Time 10 turns". The stopwatch stops when the counter shows $10$. Read the time $t$ and enter it.',
      'The table works out $T = t/N$, the rotation rate $n = 60/T$ (rpm), $v$ and $a$. Keep the regulator position and measure for three or four values of $r$.',
      'Change the regulator position and repeat. Study the $a(r)$ graph.',
    ],
    questions: [
      'Are the periods and the speeds of different points of the turntable the same?',
      'At a fixed period, how does the centripetal acceleration depend on the radius?',
      'Find two regulator positions in your table whose rotation rates differ about 2 times. At the same $r$, by how many times did the acceleration change?',
      'Why does a body moving at constant speed have an acceleration?',
    ],
  },
};

const W = 900, H = 440, CX = 226, CY = 220, PX = 700, NT = 10;
const RPMS = [12, 16, 24, 33, 45];
const COLORS = ['#2f6fdf', '#2b8a3e', '#e8590c', '#9c36b5', '#0b7285'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Айналмалы диск, дене, жылдамдық пен үдеу векторлары, секундомер және айналым санағышы', rpm: 'Реттегіш күйі', r: 'Центрден қашықтық r', go: '10 айналымды өлшеу', t: '10 айналым уақыты t', need: 'Алдымен 10 айналымды өлшеп, уақытты енгізіңіз.', ok: (n: string) => `Дұрыс! n ≈ ${n} айн/мин.`, bad: (v: string) => `Қате. t = ${v} с.`, col: { n: '№', f: 'Күйі', r: 'r, м', t: 't, с', T: 'T, с', rpm: 'n, айн/мин', v: 'v, м/с', a: 'a, м/с²', ch: 'Тексеру' }, chart: 'Центрге тартқыш үдеудің радиусқа тәуелділігі', pos: 'күйі', turns: 'айналым', sw: 'секундомер, с', start: 'Реттегіш күйі мен радиусты таңдап, 10 айналымның уақытын өлшеңіз.', done: '10 айналым аяқталды. Уақытты оқыңыз.', vel: 'жылдамдық v⃗', acc: 'центрге тартқыш үдеу a⃗', dv: 'Жылдамдық бағыты өзгереді: Δv⃗ центрге бағытталған', scale: 'Дискідегі белгілер әр 5 см сайын', reg: 'реттегіш' },
      { scene: 'A turntable, a body, the velocity and acceleration vectors, a stopwatch and a turn counter', rpm: 'Regulator position', r: 'Distance from the centre r', go: 'Time 10 turns', t: 'Time of 10 turns t', need: 'First time 10 turns, then enter the time.', ok: (n: string) => `Correct! n ≈ ${n} rpm.`, bad: (v: string) => `Wrong. t = ${v} s.`, col: { n: 'No.', f: 'Position', r: 'r, m', t: 't, s', T: 'T, s', rpm: 'n, rpm', v: 'v, m/s', a: 'a, m/s²', ch: 'Check' }, chart: 'Centripetal acceleration against radius', pos: 'position', turns: 'turns', sw: 'stopwatch, s', start: 'Choose the regulator position and the radius, then time 10 turns.', done: '10 turns done. Read the time.', vel: 'velocity v⃗', acc: 'centripetal acceleration a⃗', dv: 'The velocity turns: Δv⃗ points to the centre', scale: 'Marks on the disc every 5 cm', reg: 'regulator' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let fi = 2, r = 0.15, phi = 0, t = 0, timing = false, done = false;
    const T = () => periodFromRpm(RPMS[fi]);
    const reset = () => { t = 0; timing = false; done = false; tE.clear(); };
    const fS = c.select<string>({ label: S.rpm, options: RPMS.map((_, i) => ({ value: String(i), text: `${i + 1}` })), value: '2', onChange: (v) => { fi = Number(v); reset(); } });
    const rS = c.slider({ label: S.r, unit: c.t('м', 'm'), min: 0.05, max: 0.25, step: 0.05, value: r, digits: 2, onInput: (v) => { r = v; reset(); } });
    const goB = c.button(S.go, () => { reset(); timing = true; phi = 0; });
    const tE = c.entry({ label: S.t, unit: c.t('с', 's') });
    type Row = { f: number; r: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = tE.read();
      if (!done || v === null || v <= 0) { c.msg.say(S.need); return; }
      const tt = floorTo(T() * NT, 0.01), ok = withinHalf(v, tt, 0.01);
      table.add({ f: fi, r, t: v, ok });
      const Tm = periodFrom(v, NT);
      series[fi].points.push([r, centripetal(speed(r, Tm), r)]); series[fi].points.sort((a, b) => a[0] - b[0]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(60 / Tm, 1)) : S.bad(c.n(tt, 2)));
      c.result({ position: fi + 1, r, t10: v, T: Tm, v: speed(r, Tm), a: centripetal(speed(r, Tm), r) });
    }, 'pri');
    c.panel(c.group('', fS.el, rS.el, c.acts(goB)), c.group('', tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.f, cell: (r) => String(r.f + 1) },
      { head: S.col.r, cell: (r) => c.n(r.r, 2) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.T, cell: (r) => c.n(periodFrom(r.t, NT), 3) },
      { head: S.col.rpm, cell: (r) => c.n(60 / periodFrom(r.t, NT), 1) },
      { head: S.col.v, cell: (r) => c.n(speed(r.r, periodFrom(r.t, NT)), 3) },
      { head: S.col.a, cell: (r) => c.n(centripetal(speed(r.r, periodFrom(r.t, NT)), r.r), 3) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('r, м', 'r, m'), yLabel: c.t('a, м/с²', 'a, m/s²'), x: [0, 0.25], y: [0, 6], legend: true });
    const series = RPMS.map((_, i) => chart.add({ name: `${S.pos} ${i + 1}`, color: COLORS[i], points: [], dots: true }));

    c.view3d(() => ({ rpm: RPMS[fi], r, phi, t, timing, done, T: T() }));
    c.loop((dt) => {
      const Tp = T(), k = Math.max(1, Tp / 1.5), sdt = dt * k;
      if (timing) { t = Math.min(Tp * NT, t + sdt); if (t >= Tp * NT) { timing = false; done = true; c.msg.say(S.done); } }
      phi = timing || done ? (2 * Math.PI * t) / Tp : phi + omega(Tp) * sdt;
      st.begin();
      // the turntable on its base, with a regulator knob
      kit.box(ctx, CX - 202, CY - 202, 404, 404, '#e9ecef', D.line, 14);
      kit.circle(ctx, CX + 176, CY + 176, 14, '#adb5bd', D.metalDark, 1.5);
      const ka = -Math.PI * 0.75 + fi * (Math.PI * 0.375);
      kit.line(ctx, CX + 176, CY + 176, CX + 176 + 10 * Math.cos(ka), CY + 176 + 10 * Math.sin(ka), D.ink, 2);
      kit.txt(ctx, `${S.reg}: ${fi + 1}`, CX + 156, CY + 176, { size: 11, align: 'right', color: D.mute });
      kit.circle(ctx, CX, CY, 182, '#343a40', null);
      for (let q = 40; q < 180; q += 12) kit.circle(ctx, CX, CY, q, 'rgba(0,0,0,0)', 'rgba(255,255,255,0.07)', 1);
      ctx.save(); ctx.translate(CX, CY); ctx.rotate(phi);
      kit.line(ctx, 0, 0, 182, 0, 'rgba(255,255,255,0.3)', 2);
      for (let q = 1; q <= 5; q++) kit.line(ctx, q * 0.05 * PX, -6, q * 0.05 * PX, 6, '#fff', 1.4);
      ctx.restore();
      kit.circle(ctx, CX, CY, 8, D.metal, D.metalDark);
      // the circle the body moves along, the body and its vectors (lengths in proportion)
      kit.circle(ctx, CX, CY, r * PX, 'rgba(0,0,0,0)', 'rgba(255,212,59,0.6)', 1.2);
      const bx = CX + r * PX * Math.cos(phi), by = CY + r * PX * Math.sin(phi);
      const v = speed(r, Tp), a = centripetal(v, r), vl = Math.max(20, v * 90), al = Math.max(20, a * 18);
      kit.arrow(ctx, bx, by, bx - Math.sin(phi) * vl, by + Math.cos(phi) * vl, '#74c0fc', 3, 10);
      kit.arrow(ctx, bx, by, bx - Math.cos(phi) * al, by - Math.sin(phi) * al, '#ff8787', 3, 10);
      kit.box(ctx, bx - 9, by - 9, 18, 18, '#ffd43b', '#fab005', 3);
      // radius, legend and instruments
      kit.txt(ctx, `r = ${c.n(r, 2)} ${c.t('м', 'm')}`, 470, 34, { size: 15, align: 'left', weight: 700 });
      kit.txt(ctx, S.scale, 470, 56, { size: 12, align: 'left', color: D.mute });
      kit.arrow(ctx, 470, 86, 506, 86, '#74c0fc', 3, 10); kit.txt(ctx, S.vel, 516, 86, { size: 12, align: 'left' });
      kit.arrow(ctx, 470, 108, 506, 108, '#ff8787', 3, 10); kit.txt(ctx, S.acc, 516, 108, { size: 12, align: 'left' });
      stopwatch(ctx, 560, 196, c.n(floorTo(t, 0.01), 2), S.sw, timing);
      lcd(ctx, 744, 196, 90, String(Math.min(NT, Math.floor(t / Tp + 1e-9))), 20, '#ffd43b');
      kit.txt(ctx, S.turns, 744, 226, { size: 11, color: D.mute });
      // why the acceleration points to the centre: two velocities a short time apart and their difference
      panel(ctx, 456, 286, 424, 140, S.dv);
      const ox = 560, oy = 376, R0 = 44, d = 1.1;
      kit.circle(ctx, ox, oy, R0, 'rgba(0,0,0,0)', D.rule, 1.2);
      kit.circle(ctx, ox, oy, 2.5, D.ink, null);
      const p1 = [ox + R0 * Math.cos(-Math.PI / 2 - d / 2), oy + R0 * Math.sin(-Math.PI / 2 - d / 2)], p2 = [ox + R0 * Math.cos(-Math.PI / 2 + d / 2), oy + R0 * Math.sin(-Math.PI / 2 + d / 2)];
      const L = 40, v1 = [Math.cos(-d / 2) * L, Math.sin(-d / 2) * L], v2 = [Math.cos(d / 2) * L, Math.sin(d / 2) * L];
      kit.arrow(ctx, p1[0], p1[1], p1[0] + v1[0], p1[1] + v1[1], '#4dabf7', 2.2, 8);
      kit.arrow(ctx, p2[0], p2[1], p2[0] + v2[0], p2[1] + v2[1], '#1c7ed6', 2.2, 8);
      kit.txt(ctx, 'v₁', p1[0] - 10, p1[1] - 12, { size: 12, color: '#4dabf7', weight: 700 });
      kit.txt(ctx, 'v₂', p2[0] + v2[0] + 12, p2[1] + v2[1] + 4, { size: 12, color: '#1c7ed6', weight: 700 });
      // the triangle of velocities: v₂ = v₁ + Δv, Δv points to the centre
      const tx = 700, ty = 336;
      kit.arrow(ctx, tx, ty, tx + v1[0] * 1.3, ty + v1[1] * 1.3, '#4dabf7', 2.2, 8);
      kit.arrow(ctx, tx, ty, tx + v2[0] * 1.3, ty + v2[1] * 1.3, '#1c7ed6', 2.2, 8);
      kit.arrow(ctx, tx + v1[0] * 1.3, ty + v1[1] * 1.3, tx + v2[0] * 1.3, ty + v2[1] * 1.3, D.red, 2.2, 8);
      kit.txt(ctx, 'Δv', tx + (v1[0] + v2[0]) * 0.65 + 18, ty + (v1[1] + v2[1]) * 0.65, { size: 12, color: D.red, weight: 700 });
      kit.txt(ctx, 'v₂ = v₁ + Δv', tx + 30, ty + 66, { size: 12, color: D.mute });
    });
    c.msg.say(S.start);
  },
});
