/** 8.2-3 Melting point of ice: the temperature of melting ice stays constant; salt lowers it. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { thermoLoupe, thermoSpot, withinHalf, mark } from '../_lib/QA-P';
import { addHeat, airHeat, meltPoint, type Mix } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Мұз балқыған кезде оның температурасы өзгермейтінін тексеру және мұзға тұз қосқанда балқу температурасының қалай өзгеретінін зерттеу.',
    equipment: ['Стақан', 'Ұсақталған мұз ($200$ г)', 'Ас тұзы', 'Термометр', 'Секундомер', 'Электр плитка'],
    theory: [
      'Кристалл дене белгілі температурада балқиды. Таза мұздың қалыпты қысымдағы балқу температурасы $0$ °C. Мұз толық еріп біткенше мұз бен судың қоспасының температурасы өзгермейді: берілген жылу балқуға жұмсалады, $Q = λ m$.',
      'Суда тұз еріген болса, мұз төменгі температурада балқиды. Балқу температурасының төмендеуі ерітіндідегі тұздың мөлшеріне тәуелді: $$Δt = K · {2 n}/{m_с}$$ мұнда $K = 1,86$ °C·кг/моль, $n$ — тұздың зат мөлшері, $m_с$ — судың массасы. Бірақ тұзды ерітінді $-21$ °C-тан төмен балқымайды.',
      'Тұз себілген мұз балқиды да, жылуды өзінен алып, қатты суиды. Қыста жолға тұз себу және балмұздақ жасауға арналған «суық қоспа» осыған негізделген.',
    ],
    steps: [
      'Тұздың массасын (алдымен $0$ г) және қыздыру тәсілін таңдап, «Бастау» батырмасын басыңыз.',
      'Секундомер әр $3$ мин сайын тоқтайды. Термометрді оқып, кестеге жазыңыз, тәжірибе жалғасады.',
      'Мұз толық ерігенше өлшеуді жалғастырыңыз. Графиктегі көлденең бөлікті табыңыз.',
      'Тәжірибені плиткамен, сосын $5$, $10$ және $20$ г тұзбен қайталаңыз. Графиктерді салыстырыңыз.',
    ],
    questions: [
      'Мұз еріп жатқанда таза мұз бен судың температурасы қандай болды? Плитканы қосу оны өзгертті ме?',
      'Тұз қосқанда мұздың балқу температурасы қалай өзгерді?',
      'Неге тұз себілген мұз бөлме жылуынсыз-ақ $0$ °C-тан төмен суиды?',
      'Неге қыста жолдарға тұз немесе құм-тұз қоспасы себеді?',
    ],
  },
  en: {
    aim: 'To check that the temperature of ice does not change while it melts, and to find out how adding salt changes the melting point.',
    equipment: ['A beaker', 'Crushed ice ($200$ g)', 'Table salt', 'A thermometer', 'A stopwatch', 'An electric hot plate'],
    theory: [
      'A crystalline solid melts at a definite temperature. Pure ice melts at $0$ °C at normal pressure. Until all of it has melted, the mixture of ice and water keeps this temperature: the heat goes into melting, $Q = λ m$.',
      'If salt is dissolved in the water, ice melts at a lower temperature. The drop in the melting point depends on how much salt the solution holds: $$Δt = K · {2 n}/{m_w}$$ where $K = 1.86$ °C·kg/mol, $n$ is the amount of salt and $m_w$ the mass of water. But brine never melts below $-21$ °C.',
      'Salted ice melts and takes the heat for this from itself, so it gets very cold. This is why salt is spread on winter roads, and how a "freezing mixture" for making ice cream works.',
    ],
    steps: [
      'Choose the mass of salt (first $0$ g) and the way of heating, then press "Start".',
      'The stopwatch stops every $3$ min. Read the thermometer and record it; the experiment then goes on.',
      'Keep measuring until all the ice has melted. Find the flat part of the graph.',
      'Repeat with the hot plate on, then with $5$, $10$ and $20$ g of salt. Compare the graphs.',
    ],
    questions: [
      'What was the temperature of pure ice and water while the ice was melting? Did switching on the hot plate change it?',
      'How did adding salt change the melting point of ice?',
      'Why does salted ice cool below $0$ °C even without the warmth of the room?',
      'Why are roads sprinkled with salt or a sand and salt mix in winter?',
    ],
  },
};

const W = 900, H = 460, FLOOR = 420, STEP = 180, SPEED = 40, END = 3600, ICE = 0.2;
const SALTS = [0, 5, 10, 20], COLORS = [kit.COL.ac, kit.COL.orange, kit.COL.green, kit.COL.violet, kit.COL.red];
const TH = { min: -30, max: 30, minor: 1, major: 10 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ұсақталған мұзы бар стақан, термометр, ұлғайтқыш және секундомер', salt: 'Тұздың массасы', heat: 'Қыздыру', air: 'бөлме ауасы ғана', plate: 'плитка қосулы (30 Вт)', go: 'Бастау', pause: 'Тоқтату', reading: 'Термометр көрсетуі t', zoom: 'Ұлғайтқыш', ready: 'Бастапқы температураны оқып, кестеге жазыңыз: тәжірибе басталады.', stop: (s: string) => `Секундомер ${s} мин-та тоқтады. Термометрді оқып, кестеге жазыңыз.`, need: 'Секундомер тоқтағанша күтіп, көрсетуді енгізіңіз.', ok: 'Дұрыс оқылды.', bad: (v: string) => `Қате оқылды: t = ${v} °C.`, end: 'Тәжірибе аяқталды. Басқа жағдайда қайталаңыз.', melted: 'Мұз толық еріді.', col: { n: '№', salt: 'Тұз, г', heat: 'Қыздыру', tau: 'τ, мин', t: 't, °C', ice: 'Мұз, г', ch: 'Тексеру' }, chart: 'Қоспа температурасының уақытқа тәуелділігі', min: 'мин', g: 'г', ice: 'мұз', water: 'су', tm: 'Ерітіндінің балқу температурасы', on: 'плитка', off: 'ауа' },
      { scene: 'A beaker of crushed ice, a thermometer, a magnifier and a stopwatch', salt: 'Mass of salt', heat: 'Heating', air: 'room air only', plate: 'hot plate on (30 W)', go: 'Start', pause: 'Pause', reading: 'Thermometer reading t', zoom: 'Magnifier', ready: 'Read the starting temperature and record it: the experiment starts.', stop: (s: string) => `The stopwatch stopped at ${s} min. Read the thermometer and record it.`, need: 'Wait until the stopwatch stops, then type the reading in.', ok: 'Read correctly.', bad: (v: string) => `Misread: t = ${v} °C.`, end: 'The experiment is over. Repeat it in other conditions.', melted: 'All the ice has melted.', col: { n: 'No.', salt: 'Salt, g', heat: 'Heating', tau: 'τ, min', t: 't, °C', ice: 'Ice, g', ch: 'Check' }, chart: 'Temperature of the mixture against time', min: 'min', g: 'g', ice: 'ice', water: 'water', tm: 'Melting point of the brine', on: 'plate', off: 'air' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let salt = 0, plate = false, tau = 0, run = false, held = true, Tth = -4, runs = 0;
    let mix: Mix = { ice: ICE, water: 0.002, salt: 0, t: -4 };
    let ser = { name: '', color: D.ac, points: [] as [number, number][], dots: true };
    const sync = () => { goB.textContent = run ? S.pause : S.go; goB.disabled = held || tau >= END; };
    const reset = () => {
      tau = 0; run = false; held = true;
      if (!ser.points.length) chart.remove(ser);
      mix = { ice: ICE - 0.002, water: 0.002, salt: salt / 1000, t: -4 };
      addHeat(mix, 0); Tth = -4; eT.clear();
      ser = chart.add({ name: `${salt} ${S.g}, ${plate ? S.on : S.off}`, color: COLORS[runs++ % COLORS.length], points: [], dots: true });
      chart.draw(); sync(); c.msg.say(S.ready);
    };
    const sSel = c.select<string>({ label: S.salt, options: SALTS.map((g) => ({ value: String(g), text: `${g} ${S.g}` })), value: '0', onChange: (v) => { salt = Number(v); reset(); } });
    const hSel = c.select<string>({ label: S.heat, options: [{ value: 'air', text: S.air }, { value: 'plate', text: S.plate }], value: 'air', onChange: (v) => { plate = v === 'plate'; reset(); } });
    const goB = c.button(S.go, () => { if (!held) { run = !run; sync(); } });
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    const eT = c.entry({ label: S.reading, unit: '°C' });
    type Row = { salt: number; plate: boolean; tau: number; t: number; ice: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = eT.read();
      if (a === null || !held) { c.msg.say(S.need); return; }
      const ok = withinHalf(a, mix.t, TH.minor);
      table.add({ salt, plate, tau, t: a, ice: mix.ice * 1000, ok });
      ser.points.push([tau / 60, a]); chart.draw();
      c.result({ salt_g: salt, plate: plate ? 1 : 0, tau_min: tau / 60, t_C: a, ok: ok ? 1 : 0 });
      eT.clear(); held = false;
      const over = tau >= END || (mix.ice <= 0 && mix.t > 15);
      if (over) { tau = END; run = false; c.msg.say(S.end); } else { run = true; c.msg.say(ok ? S.ok : S.bad(c.n(mix.t, 1))); }
      sync();
    }, 'pri');
    c.panel(c.group('', sSel.el, hSel.el, c.acts(goB, resB)), c.group('', eT.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.salt, cell: (r) => c.n(r.salt, 0) },
      { head: S.col.heat, cell: (r) => (r.plate ? S.on : S.off) },
      { head: S.col.tau, cell: (r) => c.n(r.tau / 60, 0) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.ice, cell: (r) => c.n(r.ice, 0) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('τ, мин', 'τ, min'), yLabel: 't, °C', x: [0, END / 60], y: [-25, 25], legend: true });

    c.view3d(() => ({ salt, plate, tau, run, held, Tth, mix }));
    c.loop((dt, T) => {
      if (run && !held) {
        const next = (Math.floor(tau / STEP + 1e-9) + 1) * STEP;
        let left = Math.min(next, tau + dt * SPEED) - tau;
        while (left > 1e-9) { const h = Math.min(1, left); addHeat(mix, (airHeat(mix.t) + (plate ? 30 : 0)) * h); tau += h; left -= h; }
        if (tau >= next - 1e-6) { tau = next; held = true; run = false; sync(); c.msg.say(S.stop(c.n(tau / 60, 0)) + (mix.ice <= 0 ? ' ' + S.melted : '')); }
      }
      Tth += (mix.t - Tth) * Math.min(1, dt * 3);
      if (held) Tth = mix.t;
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      const bx = 230, bb = FLOOR - 24;
      A.hotplate(ctx, bx, bb, 190, plate, T);
      const lev = 160 * mix.water / ICE + 2;
      A.beaker(ctx, bx, bb, 150, 180, lev, A.waterColor(Math.max(mix.t, 5), 0.55));
      const n = Math.round(30 * mix.ice / ICE);
      for (let i = 0; i < n; i++) {
        const cx = bx - 62 + ((i * 47) % 124), cy = bb - 8 - Math.floor(i / 6) * 11 - (i % 2) * 4;
        kit.box(ctx, cx - 7, Math.max(bb - 176, cy - 6), 14, 12, 'rgba(232,244,253,0.95)', '#8fb7d9', 3);
      }
      if (salt) for (let i = 0; i < salt * 2 && mix.ice > 0; i++) kit.circle(ctx, bx - 60 + ((i * 29) % 120), bb - 12 - ((i * 17) % Math.max(10, n * 2)), 1.4, '#fff', '#9aa0aa', 0.6);
      const tho = { x: bx + 30, top: 70, bottom: 330, t: Tth, ...TH };
      A.thermometer(ctx, tho);
      thermoLoupe(ctx, [440, 40, 190, 170], { t: Tth, minor: TH.minor, major: TH.major, every: 5, span: 16, fmt: (v) => c.n(v, 0), label: S.zoom, unit: '°C', min: TH.min, max: TH.max, spot: thermoSpot(tho) });
      kit.box(ctx, 700, 50, 170, 70, '#22303a', D.line, 8);
      const mm = Math.floor(tau / 60), ss = Math.round(tau % 60);
      kit.txt(ctx, `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, 785, 86, { size: 32, weight: 600, color: '#7ef2a8' });
      kit.txt(ctx, c.t('Секундомер (мин : с)', 'Stopwatch (min : s)'), 785, 136, { size: 12, color: D.mute });
      kit.box(ctx, 440, 262, 430, salt ? 84 : 60, '#fbfcfd', D.rule, 6);
      kit.txt(ctx, `${S.ice}: ${c.n(mix.ice * 1000, 0)} ${S.g}   ${S.water}: ${c.n(mix.water * 1000, 0)} ${S.g}   ${c.t("тұз", "salt")}: ${salt} ${S.g}`, 456, 284, { size: 13, align: 'left' });
      kit.txt(ctx, plate ? S.plate : S.air, 456, 308, { size: 12, align: 'left', color: D.mute });
      if (salt) kit.txt(ctx, `${c.t('Ерітіндіде', 'In the brine')}: ${c.n((100 * mix.salt) / (mix.salt + mix.water), 0)} % ${c.t('тұз', 'salt')}`, 456, 332, { size: 12, align: 'left', color: D.mute });
    });
    reset();
  },
});
