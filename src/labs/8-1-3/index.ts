/** 8.1-3 Heat needed to warm water by 20 °C for different masses: an immersion heater, a stopwatch, a thermometer. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { POWER, C_WATER, tempAfter, heaterHeat } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Денені бірдей температураға қыздыру үшін қажет жылу мөлшерінің дене массасына тәуелділігін зерттеу.',
    equipment: ['Калориметр', 'Электр қыздырғыш (қуаты $250$ Вт)', 'Термометр', 'Секундомер', 'Электронды таразы', 'Су'],
    theory: [
      'Қыздырғыш уақыт бірлігінде бірдей жылу береді. Оның $τ$ уақыт ішінде берген жылу мөлшері: $$Q = P τ$$',
      'Денені қыздыруға кететін жылу мөлшері: $$Q = c m Δt$$ Егер $Δt$ бірдей болса, $Q$ массаға тура пропорционал: массасы екі есе көп суға екі есе көп жылу керек.',
    ],
    steps: [
      'Судың массасын $m$ таңдаңыз (таразы көрсетеді). Бастапқы температура $t_0$-ді термометрден оқыңыз.',
      'Қыздырғышты қосыңыз, секундомер іске қосылады. Термометр $t_0 + 20$ °C көрсеткенде қыздырғышты өшіріңіз.',
      'Соңғы температураны $t$ термометрден оқып, кестеге жазыңыз. $Q = P τ$ есептеледі.',
      'Тәжірибені $4$–$5$ түрлі массамен қайталаңыз. $Q(m)$ графигін қарап, қорытынды жасаңыз.',
    ],
    questions: [
      'Масса екі есе артқанда жылу мөлшері қалай өзгерді?',
      '$Q(m)$ графигі неге координат басынан өтетін түзу болады?',
      'Кестедегі $Q/(m Δt)$ қатынасы неге тең шықты? Ол қандай шама?',
      'Жылу шығыны болса, өлшенген $Q$ қалай өзгереді?',
    ],
  },
  en: {
    aim: 'To find how the heat needed to warm a body by the same number of degrees depends on its mass.',
    equipment: ['A calorimeter', 'An electric immersion heater ($250$ W)', 'A thermometer', 'A stopwatch', 'An electronic balance', 'Water'],
    theory: [
      'The heater gives the same heat every second. In a time $τ$ it gives $$Q = P τ$$',
      'The heat needed to warm a body is $$Q = c m Δt$$ For the same $Δt$, $Q$ is proportional to the mass: twice as much water needs twice as much heat.',
    ],
    steps: [
      'Choose the mass of water $m$ (shown on the balance). Read the starting temperature $t_0$ on the thermometer.',
      'Switch the heater on; the stopwatch starts. When the thermometer shows $t_0 + 20$ °C, switch the heater off.',
      'Read the final temperature $t$ and record it. The heat $Q = P τ$ is worked out.',
      'Repeat with $4$–$5$ different masses. Look at the $Q(m)$ graph and draw a conclusion.',
    ],
    questions: [
      'How did the heat change when the mass was doubled?',
      'Why is the $Q(m)$ graph a straight line through the origin?',
      'What value did $Q/(m Δt)$ in the table come out to? What quantity is it?',
      'If some heat is lost, how does the measured $Q$ change?',
    ],
  },
};

const W = 900, H = 450, FLOOR = 420, SPEED = 8;
const CAL = { x: 330 }, BAL = { x: 330, y: 380 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Таразыдағы калориметр, ішінде су мен электр қыздырғыш, термометр және секундомер', m: 'Судың массасы m', on: 'Қыздырғышты қосу', off: 'Қыздырғышты өшіру', t: 'Соңғы температура t', zoom: 'Ұлғайтқыш', need: 'Алдымен суды қыздырып, қыздырғышты өшіріңіз, сосын t-ны жазыңыз.', ok: 'Дұрыс оқылды!', bad: (v: string) => `Қате оқылды. t = ${v} °C.`, ready: (t0: string) => `Бастапқы температура ${t0} °C. Қыздырғышты қосып, термометр 20 °C-қа артқанда өшіріңіз.`, hot: 'Су тым ыстық, қыздырғыш өшірілді.', col: { n: '№', m: 'm, г', t0: 't₀, °C', t: 't, °C', dt: 'Δt, °C', tau: 'τ, с', Q: 'Q = Pτ, кДж', k: 'Q/(mΔt), Дж/(кг·°C)', ch: 'Тексеру' }, chart: 'Жылу мөлшерінің массаға тәуелділігі', g: 'г', s: 'с', supply: 'Қоректендіру көзі' },
      { scene: 'A calorimeter on a balance with water and an immersion heater, a thermometer and a stopwatch', m: 'Mass of water m', on: 'Switch the heater on', off: 'Switch the heater off', t: 'Final temperature t', zoom: 'Magnifier', need: 'First heat the water and switch the heater off, then enter t.', ok: 'Read correctly!', bad: (v: string) => `Misread. t = ${v} °C.`, ready: (t0: string) => `Starting temperature ${t0} °C. Switch the heater on and off again when the reading has risen by 20 °C.`, hot: 'The water is too hot; the heater was switched off.', col: { n: 'No.', m: 'm, g', t0: 't₀, °C', t: 't, °C', dt: 'Δt, °C', tau: 'τ, s', Q: 'Q = Pτ, kJ', k: 'Q/(mΔt), J/(kg·°C)', ch: 'Check' }, chart: 'Heat against mass', g: 'g', s: 's', supply: 'Power supply' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let m = 200, t0 = 20, tau = 0, on = false;
    const temp = () => tempAfter(t0, tau, m / 1000);
    const reset = () => { on = false; tau = 0; t0 = kit.rand(17, 23, 1); tE.clear(); sync(); c.msg.say(S.ready(c.n(t0, 0))); };
    const mS = c.slider({ label: S.m, unit: S.g, min: 100, max: 500, step: 50, value: m, onInput: (v) => { m = v; reset(); } });
    const onB = c.button(S.on, () => { on = !on; sync(); });
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    const tE = c.entry({ label: S.t, unit: '°C' });
    type Row = { m: number; t0: number; t: number; tau: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = tE.read();
      if (a === null || on || tau <= 0) { c.msg.say(S.need); return; }
      const ok = A.readOk(a, temp(), 1);
      table.add({ m, t0, t: a, tau, ok });
      dots.points.push([m, heaterHeat(tau) / 1000]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(temp(), 1)));
      c.result({ m_g: m, t0_C: t0, t_C: a, tau_s: Math.round(tau * 10) / 10, Q_J: Math.round(heaterHeat(tau)) });
    }, 'pri');
    const sync = () => { onB.textContent = on ? S.off : S.on; mS.setDisabled(on); };
    c.panel(c.group('', mS.el, c.acts(onB, resB)), c.group('', tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => c.n(r.m, 0) },
      { head: S.col.t0, cell: (r) => c.n(r.t0, 0) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
      { head: S.col.dt, cell: (r) => c.n(r.t - r.t0, 1) },
      { head: S.col.tau, cell: (r) => c.n(r.tau, 1) },
      { head: S.col.Q, cell: (r) => c.n(heaterHeat(r.tau) / 1000, 1) },
      { head: S.col.k, cell: (r) => (r.t > r.t0 ? c.n(heaterHeat(r.tau) / ((r.m / 1000) * (r.t - r.t0)), 0) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('m, г', 'm, g'), yLabel: c.t('Q, кДж', 'Q, kJ'), x: [0, 500], y: [0, 50], autoY: true });
    chart.add({ name: '', color: D.mute, points: [[0, 0], [500, (C_WATER * 0.5 * 20) / 1000]], dash: [5, 4] });
    const dots = chart.add({ name: '', color: D.ac, points: [], dots: true });
    chart.draw();

    c.loop((dt, T) => {
      if (on) { tau += dt * SPEED; if (temp() >= 95) { on = false; sync(); c.msg.say(S.hot); } }
      const t = temp();
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      // power supply and wires
      kit.box(ctx, 40, 320, 120, 70, '#eef0f4', D.line, 6);
      kit.txt(ctx, S.supply, 100, 306, { size: 12, color: D.mute });
      kit.txt(ctx, `${POWER} ${c.t('Вт', 'W')}`, 100, 345, { size: 15, weight: 600 });
      kit.circle(ctx, 140, 372, 6, on ? '#ff5a3c' : '#9a9da6', D.line);
      ctx.strokeStyle = '#333'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(150, 330); ctx.bezierCurveTo(220, 250, 250, 160, 300, 170); ctx.stroke();
      ctx.strokeStyle = D.red; ctx.beginPath(); ctx.moveTo(150, 340); ctx.bezierCurveTo(230, 270, 260, 170, 310, 172); ctx.stroke();
      // balance with the calorimeter
      const pan = A.balance(ctx, BAL.x, BAL.y, c.n(m, 1), S.g, 190);
      const lvl = 30 + m * 0.25;
      const inner = A.calorimeter(ctx, CAL.x, pan, 140, 180, lvl, A.waterColor(t, 0.7));
      // immersion heater: rod and coil
      kit.line(ctx, CAL.x - 25, 168, CAL.x - 25, inner.bottom - 40, D.metalDark, 4);
      ctx.strokeStyle = on ? '#d64535' : D.metalDark; ctx.lineWidth = 3; ctx.beginPath();
      for (let i = 0; i <= 40; i++) { const y = inner.bottom - 40 + (i / 40) * 30, x = CAL.x - 25 + 14 * Math.sin(i * 0.8); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke();
      if (on) A.bubbles(ctx, CAL.x - 40, CAL.x - 10, inner.bottom - lvl, inner.bottom - 10, T, 0.2);
      const tho = { x: CAL.x + 40, top: 80, bottom: 330, t, min: 0, max: 100, minor: 1, major: 10 };
      A.thermometer(ctx, tho);
      A.stopwatch(ctx, 590, 150, 70, tau, S.s);
      kit.txt(ctx, `τ = ${c.n(tau, 1)} ${S.s}`, 590, 250, { size: 14, weight: 600 });
      A.thermoZoom(ctx, tho, [700, 30, 180, 150], S.zoom);
      kit.txt(ctx, `t₀ = ${c.n(t0, 0)} °C`, 790, 210, { size: 14 });
      kit.txt(ctx, `m = ${m} ${S.g}`, 790, 232, { size: 13, color: D.mute });
    });
    reset();
  },
});
