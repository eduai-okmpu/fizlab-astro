/** 8.2-2 Heating curve: read the thermometer every 30 s while ice (or naphthalene) is heated, melts and boils. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { thermoLoupe, thermoSpot, withinHalf, mark } from '../_lib/QA-P';
import { SUBSTANCES, stateAfter } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Қатты затты қыздырғанда оның температурасының уақытқа тәуелділік графигін алып, фазалық ауысу кезіндегі температураның тұрақтылығын байқау.',
    equipment: ['Электр плитка', 'Стақан', 'Ұсақталған мұз (немесе нафталин)', 'Термометр', 'Секундомер'],
    theory: [
      'Қыздырғыш затқа бірдей уақытта бірдей жылу береді: $Q = P τ$. Қатты дене қызған кезде оның температурасы артады: $Q = c m Δt$.',
      'Кристалл дене белгілі бір температурада балқиды. Балқу кезінде берілген жылу кристалдық торды бұзуға жұмсалады, сондықтан температура өзгермейді: $Q = λ m$.',
      'Сұйық қайнау температурасына жеткенде тағы да температура тұрақты болады: жылу буға айналуға жұмсалады, $Q = L m$. Графиктегі көлбеу бөліктер — қызу, көлденең бөліктер — фазалық ауысу.',
    ],
    steps: [
      'Затты таңдаңыз. Бастапқы температураны оқып, кестеге жазыңыз: қыздыру басталады. Секундомер әр $30$ с сайын өздігінен тоқтайды («Тоқтату» батырмасымен кез келген уақытта кідіртуге болады).',
      'Секундомер тоқтағанда термометр көрсетуін ұлғайтқыштан оқып, енгізіңіз де, кестеге жазыңыз. Тәжірибе әрі қарай жалғасады.',
      'Кестедегі нүктелерден $t(τ)$ графигі салынады. Тәжірибе біткенше өлшеуді жалғастырыңыз.',
      'Графиктен балқу және қайнау температураларын, балқу уақытын анықтаңыз.',
    ],
    questions: [
      'Графиктің қай бөлігінде зат қатты, қай бөлігінде сұйық күйде болды?',
      'Балқу кезінде жылу берілсе де, неге температура өзгермейді?',
      'Неге мұздың қызу бөлігі судың қызу бөлігінен тік?',
      'Қай фазалық ауысуға көбірек уақыт кетті және неге?',
    ],
  },
  en: {
    aim: 'To plot how the temperature of a solid changes with time as it is heated, and to see that the temperature stays constant during a change of state.',
    equipment: ['An electric hot plate', 'A beaker', 'Crushed ice (or naphthalene)', 'A thermometer', 'A stopwatch'],
    theory: [
      'The heater gives the substance the same heat in the same time: $Q = P τ$. While a solid warms up its temperature rises: $Q = c m Δt$.',
      'A crystalline solid melts at a definite temperature. While it melts, the heat breaks up the crystal lattice and the temperature does not change: $Q = λ m$.',
      'When the liquid reaches its boiling point, the temperature stays constant again: the heat turns liquid into vapour, $Q = L m$. Sloping parts of the graph are warming; flat parts are changes of state.',
    ],
    steps: [
      'Choose the substance. Read the starting temperature and record it: the heating starts. The stopwatch stops by itself every $30$ s (you can also pause it with "Pause").',
      'When it stops, read the thermometer in the magnifier, type the reading in and record it. The heating then goes on.',
      'The graph $t(τ)$ is plotted from your readings. Keep measuring until the experiment ends.',
      'From the graph find the melting and boiling points and how long the melting took.',
    ],
    questions: [
      'In which part of the graph was the substance solid, and in which liquid?',
      'Why does the temperature not change during melting, although heat is still supplied?',
      'Why is the warming part for ice steeper than the warming part for water?',
      'Which change of state took longer, and why?',
    ],
  },
};

const W = 900, H = 460, FLOOR = 420, STEP = 30, SPEED = 10;
const SET = [{ m: 0.1, P: 200, end: 600, minor: 1, major: 10 }, { m: 0.05, P: 40, end: 390, minor: 1, major: 10 }];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Электр плиткадағы стақан, термометр, ұлғайтқыш және секундомер', sub: 'Зат', go: 'Бастау', pause: 'Тоқтату', reading: 'Термометр көрсетуі t', zoom: 'Ұлғайтқыш', ready: 'Алдымен бастапқы температураны оқып, кестеге жазыңыз. Сосын қыздыру басталады.', stop: (s: string) => `Секундомер ${s} с-та тоқтады. Термометрді оқып, кестеге жазыңыз.`, need: 'Секундомер тоқтағанша күтіп, көрсетуді енгізіңіз.', ok: 'Дұрыс оқылды. Тәжірибе жалғасады.', bad: (v: string) => `Қате оқылды: t = ${v} °C. Тәжірибе жалғасады.`, end: 'Тәжірибе аяқталды. Графикті талдаңыз.', state: { solid: 'қатты', melting: 'балқу', liquid: 'сұйық', boiling: 'қайнау' }, col: { n: '№', tau: 'τ, с', t: 't, °C', s: 'Күйі', ch: 'Тексеру' }, chart: 'Температураның уақытқа тәуелділігі', s: 'с', P: 'P', W: 'Вт', kg: 'кг' },
      { scene: 'A beaker on an electric hot plate, a thermometer, a magnifier and a stopwatch', sub: 'Substance', go: 'Start', pause: 'Pause', reading: 'Thermometer reading t', zoom: 'Magnifier', ready: 'First read the starting temperature and record it. Then the heating starts.', stop: (s: string) => `The stopwatch stopped at ${s} s. Read the thermometer and record it.`, need: 'Wait until the stopwatch stops, then type the reading in.', ok: 'Read correctly. The heating goes on.', bad: (v: string) => `Misread: t = ${v} °C. The heating goes on.`, end: 'The experiment is over. Analyse the graph.', state: { solid: 'solid', melting: 'melting', liquid: 'liquid', boiling: 'boiling' }, col: { n: 'No.', tau: 'τ, s', t: 't, °C', s: 'State', ch: 'Check' }, chart: 'Temperature against time', s: 's', P: 'P', W: 'W', kg: 'kg' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 0, tau = 0, run = false, held = false, Tth = SUBSTANCES[0].t0;
    const sub = () => SUBSTANCES[si], set = () => SET[si];
    const state = () => stateAfter(sub(), set().m, set().P * tau);
    const sync = () => { goB.textContent = run ? S.pause : S.go; goB.disabled = held || tau >= set().end; };
    const reset = () => {
      tau = 0; run = false; held = true; Tth = sub().t0; eT.clear(); dots.points.length = 0;
      chart.setY(sub().range[0], sub().range[1]); chart.setX(0, set().end); sync(); c.msg.say(S.ready);
    };
    const sel = c.select<string>({ label: S.sub, options: SUBSTANCES.map((s, i) => ({ value: String(i), text: s[c.lang] })), value: '0', onChange: (v) => { si = Number(v); reset(); } });
    const goB = c.button(S.go, () => { if (!held) { run = !run; sync(); } });
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    const eT = c.entry({ label: S.reading, unit: '°C' });
    type Row = { tau: number; t: number; ph: keyof typeof S.state; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = eT.read();
      if (a === null || !held) { c.msg.say(S.need); return; }
      const truth = state().t, ok = withinHalf(a, truth, set().minor);
      table.add({ tau, t: a, ph: state().phase, ok });
      dots.points.push([tau, a]); chart.draw();
      c.result({ substance: sub().id, tau_s: tau, t_C: a, ok: ok ? 1 : 0 });
      eT.clear(); held = false;
      if (tau >= set().end) { run = false; c.msg.say(S.end); } else { run = true; c.msg.say(ok ? S.ok : S.bad(c.n(truth, 1))); }
      sync();
    }, 'pri');
    c.panel(c.group('', sel.el, c.acts(goB, resB)), c.group('', eT.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.tau, cell: (r) => c.n(r.tau, 0) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.s, cell: (r) => S.state[r.ph] },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('τ, с', 'τ, s'), yLabel: 't, °C', x: [0, 600], y: [-30, 110] });
    const dots = chart.add({ name: '', color: D.ac, points: [], dots: true });

    c.view3d(() => ({ sub: sub(), tau, run, held, Tth, st: state(), set: set() }));
    c.loop((dt, T) => {
      if (run && !held) {
        const next = (Math.floor(tau / STEP + 1e-9) + 1) * STEP;
        tau = Math.min(next, tau + dt * SPEED);
        if (tau >= next - 1e-9) { tau = next; held = true; run = false; sync(); c.msg.say(S.stop(c.n(tau, 0))); }
      }
      const s = state();
      Tth += (s.t - Tth) * Math.min(1, dt * 6);
      if (held) Tth = s.t;
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      const bx = 260, bb = FLOOR - 24;
      A.hotplate(ctx, bx, bb, 190, tau > 0 && tau < set().end, T);
      // contents: liquid below, solid chunks on top, both shrinking as it boils away
      const full = 120 * (1 - 0.25 * s.gas), liq = full * (1 - s.solid);
      const liqCol = si === 0 ? A.waterColor(s.t, 0.7) : 'rgba(240,226,170,0.8)';
      A.beaker(ctx, bx, bb, 150, 170, liq, liqCol);
      const solidCol = si === 0 ? 'rgba(225,240,252,0.95)' : '#f3f1ea', edge = si === 0 ? '#8fb7d9' : '#b9b3a2';
      // lumps of the solid: ice floats on its meltwater, naphthalene lies on the bottom
      const nChunks = Math.round(28 * s.solid), base = si === 0 ? bb - liq + 6 : bb - 2;
      for (let i = 0; i < nChunks; i++) {
        const row = Math.floor(i / 7), col = i % 7;
        const cx = bx - 62 + col * 19 + (row % 2) * 8, cy = base - 8 - row * 13;
        const w = 15 + ((i * 7) % 5), h = 12 + ((i * 3) % 4);
        kit.box(ctx, cx - w / 2, Math.max(bb - 166, cy - h / 2), w, h, solidCol, edge, 4);
      }
      if (s.phase === 'boiling') { A.bubbles(ctx, bx - 65, bx + 65, bb - liq, bb - 4, T, 0.8); A.steam(ctx, bx, bb - 180, T, 0.9, 80); }
      const r = sub().range;
      const tho = { x: bx + 40, top: 70, bottom: 330, t: Tth, min: r[0], max: r[1], minor: set().minor, major: set().major };
      A.thermometer(ctx, tho);
      thermoLoupe(ctx, [470, 40, 180, 170], { t: Tth, minor: set().minor, major: set().major, every: 5, span: 16, fmt: (v) => c.n(v, 0), label: S.zoom, unit: '°C', min: r[0], max: r[1], spot: thermoSpot(tho) });
      A.stopwatch(ctx, 780, 124, 78, tau, S.s);
      kit.txt(ctx, c.t('Секундомер', 'Stopwatch'), 780, 228, { size: 12, color: kit.COL.mute });
      kit.box(ctx, 470, 262, 400, 92, '#fbfcfd', D.rule, 6);
      kit.txt(ctx, `${sub()[c.lang]}: m = ${c.n(set().m, 2)} ${S.kg}`, 486, 284, { size: 13, align: 'left' });
      kit.txt(ctx, `${S.P} = ${set().P} ${S.W}`, 486, 308, { size: 13, align: 'left', color: D.mute });
      kit.txt(ctx, `${c.t('Байқау', 'You see')}: ${S.state[s.phase]}`, 486, 334, { size: 14, weight: 600, align: 'left', color: s.phase === 'melting' || s.phase === 'boiling' ? D.orange : D.ac });
    });
    reset();
  },
});
