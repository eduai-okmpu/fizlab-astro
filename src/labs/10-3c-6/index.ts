/** 10.3C-6 The Joule–Lenz law: a heater coil in a calorimeter; Q = I²Rt is compared with the heat taken by the water. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as A from '../_lib/A-heat';
import * as Q from '../_lib/QA-J';
import { zoom } from '../_lib/QA-A';
import { tempLoss, RS, MASSES, T0, jouleHeat, heatTaken } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ток жүрген өткізгіште бөлінетін жылу мөлшерінің ток күшіне, кедергіге және уақытқа тәуелділігін зерттеп, Джоуль–Ленц заңын тексеру.',
    equipment: ['Қыздырғыш спиральдары бар калориметр ($R = 2$; $4$; $6$ Ом)', 'Су ($100$–$200$ г)', 'Реттелетін ток көзі, кілт, амперметр ($0$–$3$ А)', 'Термометр ($10$–$50$ °C)', 'Секундомер'],
    theory: [
      'Джоуль–Ленц заңы: ток жүрген өткізгіште бөлінетін жылу мөлшері ток күшінің квадратына, өткізгіштің кедергісіне және ток жүрген уақытқа тура пропорционал: $$Q = I^2 R t$$',
      'Бұл жылуды калориметрдегі су мен ыдыс алады: $$Q = (c_"с" m + C_"к") ΔT$$ мұндағы $c_"с" = 4200$ Дж/(кг·К), калориметр ыдысының жылусыйымдылығы $C_"к" = 46$ Дж/К.',
      'Жылу шығыны болмаса, екі шама тең болуы керек. Бірақ калориметр бөлме ауасына жылудың бір бөлігін береді, сондықтан қондырғының ПӘК-і $$η = {Q_"су"}/Q$$ $1$-ден аз болады. Ток күші $2$ есе артса, бірдей уақытта бөлінетін жылу $4$ есе артады.',
    ],
    steps: [
      'Спиральды, судың массасын және ток көзінің кернеуін таңдаңыз. «Қыздыру» батырмасын басыңыз. Секундомер уақыты $30$ есе жылдам өтеді.',
      'Кез келген сәтте қыздыруды тоқтатып, амперметр мен термометр көрсетулерін (ұлғайтқыш арқылы) енгізіңіз. Уақыт секундомерден автоматты жазылады.',
      'Кестеде $Q = I^2 R t$, судың алған жылуы және $η$ есептеледі. Графикте екі шама салыстырылады.',
      '«Жаңа су» батырмасымен тәжірибені басқа ток күшімен немесе басқа спиральмен қайталаңыз.',
    ],
    questions: [
      'Графиктегі нүктелер $Q_"су" = Q$ түзуіне жақын жатыр ма? Не туралы айтады?',
      'Ток күші $2$ есе артқанда су бірдей уақытта неше есе көп қызды?',
      'Сіздің өлшеулеріңізде $η$ неге тең болды? Ұзақ қыздырғанда ол неге азаяды?',
      'Неге электр желісіндегі сымдарды қыздырғыш спиральдан әлдеқайда жуан етіп жасайды?',
    ],
  },
  en: {
    aim: 'To study how the heat given out by a conductor carrying current depends on the current, the resistance and the time, and so to test the Joule–Lenz law.',
    equipment: ['A calorimeter with heater coils ($R = 2$, $4$ and $6$ Ω)', 'Water ($100$–$200$ g)', 'An adjustable supply, a switch and an ammeter ($0$–$3$ A)', 'A thermometer ($10$–$50$ °C)', 'A stopwatch'],
    theory: [
      'The Joule–Lenz law: the heat given out by a conductor carrying current is proportional to the square of the current, to the resistance and to the time: $$Q = I^2 R t$$',
      'This heat is taken by the water and the cup of the calorimeter: $$Q = (c_"w" m + C_"cup") ΔT$$ where $c_"w" = 4200$ J/(kg·K) and the heat capacity of the cup is $C_"cup" = 46$ J/K.',
      'Without heat losses the two would be equal. But the calorimeter gives part of the heat to the air in the room, so the efficiency of the set-up $$η = {Q_"water"}/Q$$ is less than $1$. Doubling the current gives $4$ times as much heat in the same time.',
    ],
    steps: [
      'Choose the coil, the mass of water and the supply voltage. Press “Heat”. The stopwatch runs $30$ times faster than real time.',
      'At any moment stop the heating and enter the ammeter and thermometer readings (use the magnifiers). The time is taken from the stopwatch.',
      'The table works out $Q = I^2 R t$, the heat taken by the water and $η$. The graph compares the two.',
      'Press “New water” and repeat with another current or another coil.',
    ],
    questions: [
      'Do the points on the graph lie close to the line $Q_"water" = Q$? What does this tell you?',
      'When the current was doubled, how many times more did the water warm up in the same time?',
      'What efficiency $η$ did you get? Why does it fall when the heating lasts longer?',
      'Why are mains cables made much thicker than the wire of a heater coil?',
    ],
  },
};

const W = 900, H = 460, SPEED = 30;
const SA: B.Scale = { max: 3, minor: 0.1, major: 0.5 };
const TH = { x: 110, top: 110, bottom: 380, min: 10, max: 50, minor: 0.5, major: 5 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Қыздырғышы бар калориметр, термометр, амперметр және секундомер', R: 'Спираль кедергісі R', m: 'Судың массасы m', U: 'Ток көзінің кернеуі U', ohm: 'Ом', g: 'г', V: 'В', A: 'А', heat: 'Қыздыру', stop: 'Тоқтату', fresh: 'Жаңа су', eI: 'Амперметр көрсетуі I', eT: 'Термометр көрсетуі T', zoom: 'Ұлғайтқыш', over: 'Ток амперметр шегінен асады! Кернеуді азайтыңыз.', hot: 'Су 48 °C-қа жетті. «Жаңа су» батырмасын басыңыз.', need: 'Қыздыруды тоқтатып, екі көрсетуді енгізіңіз.', ok: 'Дұрыс!', bad: (i: string, t: string) => `Қате. I = ${i} А, T = ${t} °C.`, col: { n: '№', R: 'R, Ом', m: 'm, г', I: 'I, А', tt: 't, с', T: 'T, °C', Q: 'Q = I²Rt, Дж', Qw: 'Q(су), Дж', eta: 'η, %', ch: 'Тексеру' }, chart: 'Судың алған жылуы мен Джоуль–Ленц жылуы', x10: 'Уақыт 30 есе жылдам', trace: 'Су температурасы T(t)' },
      { scene: 'A calorimeter with a heater, a thermometer, an ammeter and a stopwatch', R: 'Coil resistance R', m: 'Mass of water m', U: 'Supply voltage U', ohm: 'Ω', g: 'g', V: 'V', A: 'A', heat: 'Heat', stop: 'Stop', fresh: 'New water', eI: 'Ammeter reading I', eT: 'Thermometer reading T', zoom: 'Magnifier', over: 'The current is beyond the ammeter range! Lower the voltage.', hot: 'The water has reached 48 °C. Press “New water”.', need: 'Stop the heating and enter both readings.', ok: 'Correct!', bad: (i: string, t: string) => `Wrong. I = ${i} A, T = ${t} °C.`, col: { n: 'No.', R: 'R, Ω', m: 'm, g', I: 'I, A', tt: 't, s', T: 'T, °C', Q: 'Q = I²Rt, J', Qw: 'Q(water), J', eta: 'η, %', ch: 'Check' }, chart: 'Heat taken by the water and Joule–Lenz heat', x10: 'Time runs 30 times faster', trace: 'Water temperature T(t)' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let R = 4, m = 150, U = 8, on = false, t = 0, T = T0, shownI = 0, phase = 0;
    const I = () => U / R, Ion = () => (on ? I() : 0);
    let trace: [number, number][] = [[0, T0]];
    const fresh = () => { on = false; t = 0; T = T0; trace = [[0, T0]]; hB.textContent = S.heat; iE.clear(); tE.clear(); };
    const rS = c.select<string>({ label: S.R, options: RS.map((v) => ({ value: String(v), text: `${v} ${S.ohm}` })), value: String(R), onChange: (v) => { R = Number(v); fresh(); } });
    const mS = c.select<string>({ label: S.m, options: MASSES.map((v) => ({ value: String(v), text: `${v} ${S.g}` })), value: String(m), onChange: (v) => { m = Number(v); fresh(); } });
    const uS = c.slider({ label: S.U, unit: S.V, min: 2, max: 12, step: 0.5, value: U, digits: 1, onInput: (v) => { U = v; if (I() > SA.max) c.msg.say(S.over); if (t > 0) fresh(); } });
    const hB = c.button(S.heat, () => {
      if (!on && I() > SA.max) { c.msg.say(S.over); return; }
      if (!on && T > 48) { c.msg.say(S.hot); return; }
      on = !on; hB.textContent = on ? S.stop : S.heat;
    });
    const fB = c.button(S.fresh, fresh);
    const iE = c.entry({ label: S.eI, unit: S.A }), tE = c.entry({ label: S.eT, unit: '°C' });
    type Row = { R: number; m: number; I: number; t: number; T: number; ok: boolean };
    const pts = chartSeries();
    function chartSeries() { return { name: '', color: '#2f6fdf', points: [] as [number, number][], dots: true }; }
    const recB = c.button(c.w.record, () => {
      const i = iE.read(), T1 = tE.read();
      if (i === null || T1 === null || on || t <= 0) { c.msg.say(S.need); return; }
      const ok = B.readOk(i, I(), SA.minor) && A.readOk(T1, T, TH.minor);
      table.add({ R, m, I: i, t, T: T1, ok });
      pts.points.push([jouleHeat(i, R, t), heatTaken(m / 1000, T1 - T0)]);
      const mx = Math.max(...pts.points.flat()) * 1.1; ref.points = [[0, 0], [mx, mx]]; chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(I(), SA.minor), 1), c.n(kit.toDivision(T, TH.minor), 1)));
      c.result({ R, m_g: m, I: i, t_s: t, T: T1, Q_J: jouleHeat(i, R, t), Qwater_J: heatTaken(m / 1000, T1 - T0) });
    }, 'pri');
    c.panel(c.group('', rS.el, mS.el, uS.el, c.acts(hB, fB)), c.group('', iE.el, tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.R, cell: (r) => String(r.R) },
      { head: S.col.m, cell: (r) => String(r.m) },
      { head: S.col.I, cell: (r) => c.n(r.I, 1) },
      { head: S.col.tt, cell: (r) => c.n(r.t, 0) },
      { head: S.col.T, cell: (r) => c.n(r.T, 1) },
      { head: S.col.Q, cell: (r) => c.n(jouleHeat(r.I, r.R, r.t), 0) },
      { head: S.col.Qw, cell: (r) => c.n(heatTaken(r.m / 1000, r.T - T0), 0) },
      { head: S.col.eta, cell: (r) => c.n((100 * heatTaken(r.m / 1000, r.T - T0)) / jouleHeat(r.I, r.R, r.t), 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('Q = I²Rt, Дж', 'Q = I²Rt, J'), yLabel: c.t('Q(су), Дж', 'Q(water), J'), x: [0, 1000], y: [0, 1000], autoX: true, autoY: true });
    const ref = chart.add({ name: '', color: '#9aa0ab', points: [], dash: [5, 4] });
    chart.add(pts);

    c.view3d(() => ({ R, m, U, on, t, T, I: Ion() }));
    c.loop((dt) => {
      if (on) {
        t += dt * SPEED; T = tempLoss(I(), R, t, m / 1000);
        if (t - trace[trace.length - 1][0] > 5) trace.push([t, T]);
        if (T > 48) { on = false; hB.textContent = S.heat; c.msg.say(S.hot); }
      }
      shownI += (Ion() - shownI) * Math.min(1, dt * 6); phase += Ion() * 60 * dt;
      st.begin();
      kit.box(ctx, 14, 14, 872, 432, '#fff', D.rule, 8);
      // circuit
      if (on) B.flow(ctx, [[40, 40], [40, 80], [160, 80], [160, 380], [200, 380], [200, 90], [300, 90], [300, 40], [100, 40]], phase);
      B.cell(ctx, 40, 40, 100, 40);
      kit.txt(ctx, `${c.n(U, 1)} ${S.V}`, 70, 22, { size: 12 });
      B.key(ctx, 100, 40, 160, 40, on);
      B.meterSym(ctx, 170, 40, 230, 40, 'A'); B.wire(ctx, [[160, 40], [170, 40]]);
      B.wire(ctx, [[230, 40], [300, 40], [300, 90], [200, 90], [200, 250]]);
      B.wire(ctx, [[40, 40], [40, 80], [160, 80], [160, 250]]);
      // calorimeter, heater and thermometer
      const level = 60 + m * 0.4;
      A.calorimeter(ctx, 170, 420, 150, 170, level, A.waterColor(T));
      kit.line(ctx, 160, 240, 160, 362, D.ink, 2); kit.line(ctx, 200, 240, 200, 362, D.ink, 2);
      ctx.strokeStyle = on ? '#d64535' : '#8a5a2b'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(160, 362);
      for (let k = 0; k <= 8; k++) ctx.lineTo(160 + k * 5, k % 2 ? 404 : 366);
      ctx.stroke();
      kit.txt(ctx, `R = ${R} ${S.ohm}`, 300, 390, { size: 13, weight: 600, align: 'left' });
      kit.txt(ctx, `m = ${m} ${S.g}`, 300, 412, { size: 12, color: D.mute, align: 'left' });
      const th = { ...TH, t: T, label: '' };
      A.thermometer(ctx, th);
      // instruments
      Q.meterZ(ctx, { x: 480, y: 14, w: 200, h: 160 }, shownI, SA, { letter: 'A', unit: S.A, lang: c.lang }, [480, 204, 200, 80], S.zoom);
      B.stopwatch(ctx, 790, 70, t, c.lang, on);
      const ty = A.thermoY(th, T);
      zoom(ctx, [TH.x - 16, ty - 22, 50, 44], [740, 150, 130, 114], () => A.thermometer(ctx, th), S.zoom);
      kit.txt(ctx, S.x10, 790, 120, { size: 11, color: D.mute });
      const tm = Math.max(300, Math.ceil(t / 300) * 300);
      Q.miniPlot(ctx, { x: 520, y: 330, w: 340, h: 80, xr: [0, tm], yr: [10, 50], xStep: tm / 6, yStep: 10, xLabel: c.t('t, с', 't, s'), yLabel: 'T, °C', lang: c.lang, title: S.trace, sets: [{ pts: [], color: D.red, line: trace.concat([[t, T]]), solid: true }] });
    });
    c.msg.say(c.t('Спиральды таңдап, «Қыздыру» батырмасын басыңыз.', 'Choose a coil and press “Heat”.'));
  },
});
