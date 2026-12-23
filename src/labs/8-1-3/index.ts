/** 8.1-3 Heat needed to warm water by 20 °C for different masses: an immersion heater, a stopwatch, a thermometer. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { thermoLoupe, thermoSpot, withinHalf, mark, supply, heaterCalorimeter } from '../_lib/QA-P';
import { POWER, C_WATER, tempAfter, heaterHeat } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Денені бірдей температураға қыздыру үшін қажет жылу мөлшерінің дене массасына тәуелділігін зерттеу.',
    equipment: ['Калориметр', 'Электр қыздырғыш (қуаты $250$ Вт)', 'Термометр', 'Секундомер', 'Электрондық таразы', 'Су'],
    theory: [
      'Қыздырғыш уақыт бірлігінде бірдей жылу береді. Оның $τ$ уақыт ішінде берген жылу мөлшері: $$Q = P τ$$',
      'Денені қыздыруға кететін жылу мөлшері: $$Q = c m Δt$$ Егер $Δt$ бірдей болса, $Q$ массаға тура пропорционал: массасы екі есе көп суға екі есе көп жылу керек.',
    ],
    steps: [
      'Судың массасын $m$ таңдаңыз (таразы көрсетеді). Бастапқы температура $t_0$-ді ұлғайтқыштан оқып, енгізіңіз.',
      '«Қыздырғышты қосу» батырмасын басыңыз, секундомер іске қосылады. Термометр $t_0 + 20$ °C көрсеткенде «Қыздырғышты өшіру» батырмасын басыңыз, секундомер тоқтайды.',
      'Соңғы температураны $t$ және секундомердің көрсетуін $τ$ оқып (үлкен тіл — секунд, кіші циферблат — минут), енгізіңіз де, «Кестеге жазу» батырмасын басыңыз. Көрсетулер тексеріледі (✓/✗), $Q = P τ$ есептеледі.',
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
      'Choose the mass of water $m$ (shown on the balance). Read the starting temperature $t_0$ in the magnifier and type it in.',
      'Press "Switch the heater on"; the stopwatch starts. When the thermometer shows $t_0 + 20$ °C, press "Switch the heater off"; the stopwatch stops.',
      'Read the final temperature $t$ and the stopwatch $τ$ (the long hand counts seconds, the small dial minutes), type them in and press "Record in the table". Your readings are checked (✓/✗) and $Q = P τ$ is worked out.',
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

const W = 900, H = 450, FLOOR = 420, SPEED = 8, DIV = 1;
const CAL = { x: 360 }, BAL = { x: 360, y: 380 }, SW = { x: 630, y: 200, r: 92 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Таразыдағы калориметр, ішінде су мен электр қыздырғыш, термометр, секундомер және қоректендіру көзі', m: 'Судың массасы m', on: 'Қыздырғышты қосу', off: 'Қыздырғышты өшіру', t0: 'Бастапқы температура t₀', t: 'Соңғы температура t', tau: 'Секундомер τ', zoom: 'Ұлғайтқыш: термометр', need: 'Алдымен суды қыздырып, қыздырғышты өшіріңіз.', needAll: 'Үш көрсетуді де енгізіңіз: t₀, t және τ.', ok: (q: string) => `Барлығы дұрыс оқылды! Q = ${q} кДж.`, bad: (v: string) => `Қате оқылды: ${v}.`, ready: 'Бастапқы температураны t₀ оқып, қыздырғышты қосыңыз. Термометр 20 °C-қа артқанда өшіріңіз.', hot: 'Су тым ыстық, қыздырғыш өшірілді.', col: { n: '№', m: 'm, г', t0: 't₀, °C', t: 't, °C', dt: 'Δt, °C', tau: 'τ, с', Q: 'Q = Pτ, кДж', k: 'Q/(mΔt), Дж/(кг·°C)', ch: 'Тексеру' }, chart: 'Жылу мөлшерінің массаға тәуелділігі', ref: 'Δt = 20 °C үшін теория', meas: 'өлшеулер', g: 'г', s: 'с', supply: 'Қоректендіру көзі', sw: 'Секундомер', W: 'Вт' },
      { scene: 'A calorimeter on a balance with water and an immersion heater, a thermometer, a stopwatch and a power supply', m: 'Mass of water m', on: 'Switch the heater on', off: 'Switch the heater off', t0: 'Starting temperature t₀', t: 'Final temperature t', tau: 'Stopwatch τ', zoom: 'Magnifier: thermometer', need: 'First heat the water and switch the heater off.', needAll: 'Type in all three readings: t₀, t and τ.', ok: (q: string) => `All readings are correct! Q = ${q} kJ.`, bad: (v: string) => `Misread: ${v}.`, ready: 'Read the starting temperature t₀ and switch the heater on. Switch it off when the reading has risen by 20 °C.', hot: 'The water is too hot; the heater was switched off.', col: { n: 'No.', m: 'm, g', t0: 't₀, °C', t: 't, °C', dt: 'Δt, °C', tau: 'τ, s', Q: 'Q = Pτ, kJ', k: 'Q/(mΔt), J/(kg·°C)', ch: 'Check' }, chart: 'Heat against mass', ref: 'theory for Δt = 20 °C', meas: 'measurements', g: 'g', s: 's', supply: 'Power supply', sw: 'Stopwatch', W: 'W' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let m = 200, t0 = 20, tau = 0, on = false;
    const temp = () => tempAfter(t0, tau, m / 1000);
    const reset = () => { on = false; tau = 0; t0 = kit.rand(17, 23, 1); t0E.clear(); tE.clear(); tauE.clear(); sync(); c.msg.say(S.ready); };
    const mS = c.slider({ label: S.m, unit: S.g, min: 100, max: 500, step: 50, value: m, onInput: (v) => { m = v; reset(); } });
    const onB = c.button(S.on, () => { on = !on; sync(); });
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    const t0E = c.entry({ label: S.t0, unit: '°C' }), tE = c.entry({ label: S.t, unit: '°C' }), tauE = c.entry({ label: S.tau, unit: S.s });
    type Row = { m: number; t0: number; t: number; tau: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (on || tau <= 0) { c.msg.say(S.need); return; }
      const a = t0E.read(), b = tE.read(), d = tauE.read();
      if (a === null || b === null || d === null) { c.msg.say(S.needAll); return; }
      const ok1 = withinHalf(a, t0, DIV), ok2 = withinHalf(b, temp(), DIV), ok3 = Math.abs(d - tau) <= 1 + kit.slack(tau);
      table.add({ m, t0: a, t: b, tau: d, ok: ok1 && ok2 && ok3 });
      dots.points.push([m, heaterHeat(d) / 1000]); chart.draw();
      const bad = [ok1 ? '' : `t₀ = ${c.n(t0, 0)} °C`, ok2 ? '' : `t = ${c.n(temp(), 1)} °C`, ok3 ? '' : `τ = ${c.n(tau, 0)} ${S.s}`].filter(Boolean).join(', ');
      c.msg.say(bad ? S.bad(bad) : S.ok(c.n(heaterHeat(d) / 1000, 1)));
      c.result({ m_g: m, t0_C: a, t_C: b, tau_s: d, Q_J: Math.round(heaterHeat(d)) });
    }, 'pri');
    const sync = () => { onB.textContent = on ? S.off : S.on; onB.setAttribute('aria-pressed', String(on)); mS.setDisabled(on || tau > 0); };
    c.panel(c.group('', mS.el, c.acts(onB, resB)), c.group('', t0E.el, tE.el, tauE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => c.n(r.m, 0) },
      { head: S.col.t0, cell: (r) => c.n(r.t0, 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
      { head: S.col.dt, cell: (r) => c.n(r.t - r.t0, 1) },
      { head: S.col.tau, cell: (r) => c.n(r.tau, 0) },
      { head: S.col.Q, cell: (r) => c.n(heaterHeat(r.tau) / 1000, 1) },
      { head: S.col.k, cell: (r) => (r.t > r.t0 ? c.n(heaterHeat(r.tau) / ((r.m / 1000) * (r.t - r.t0)), 0) : '—') },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('m, г', 'm, g'), yLabel: c.t('Q, кДж', 'Q, kJ'), x: [0, 500], y: [0, 45], autoY: true, legend: true });
    chart.add({ name: S.ref, color: D.mute, points: [[0, 0], [500, (C_WATER * 0.5 * 20) / 1000]], dash: [5, 4] });
    const dots = chart.add({ name: S.meas, color: D.ac, points: [], dots: true });
    chart.draw();

    c.view3d(() => ({ m, t0, tau, on, T: temp() }));
    c.loop((dt, T) => {
      if (on) { tau += dt * SPEED; if (temp() >= 95) { on = false; sync(); c.msg.say(S.hot); } }
      const t = temp();
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      const rig = heaterCalorimeter(ctx, CAL.x, BAL.y, { w: 140, h: 180, level: 30 + m * 0.25, color: A.waterColor(t, 0.7), on, T, mass: c.n(m, 1), unit: S.g });
      supply(ctx, 40, 300, on, `${POWER} ${S.W}`, S.supply, rig.lead[0], rig.lead[1]);
      const tho = { x: CAL.x + 40, top: 70, bottom: 330, t, min: 0, max: 100, minor: DIV, major: 10 };
      A.thermometer(ctx, tho);
      A.stopwatch(ctx, SW.x, SW.y, SW.r, tau, S.s);
      kit.txt(ctx, S.sw, SW.x, SW.y + SW.r + 24, { size: 12, color: D.mute });
      thermoLoupe(ctx, [745, 40, 135, 170], { t, minor: DIV, major: 10, every: 5, span: 16, fmt: (v) => c.n(v, 0), label: S.zoom, unit: '°C', min: 0, max: 100, spot: thermoSpot(tho) });
    });
    reset();
  },
});
