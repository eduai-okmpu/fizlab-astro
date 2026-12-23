/** 8.2-1 Specific latent heat of fusion of ice: melting ice at 0 °C in warm water in a calorimeter. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { thermoLoupe, thermoSpot, withinHalf, mark, scaleBack } from '../_lib/QA-P';
import { C_WATER, LAMBDA_ICE, finalTemp, latentHeat } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Калориметр көмегімен мұздың меншікті балқу жылуын анықтау.',
    equipment: ['Калориметр', 'Термометр', 'Электрондық таразы', 'Жылы су', 'Балқып жатқан мұз кесектері ($0$ °C)', 'Сүлгі'],
    theory: [
      'Балқу температурасындағы $1$ кг кристалл затты сұйыққа айналдыру үшін қажет жылу мөлшері меншікті балқу жылуы деп аталады: $Q = λ m$.',
      '$0$ °C-тағы мұз жылы суда балқиды. Жылы судың берген жылуы $Q_1 = c m_с (t_1 - θ)$ мұзды балқытуға $λ m_м$ және одан пайда болған суды $θ$-ға дейін жылытуға $c m_м θ$ жұмсалады.',
      'Жылу балансының теңдеуінен: $$λ = {c m_с (t_1 - θ) - c m_м θ}/{m_м}$$ мұнда $c = 4200$ Дж/(кг·°C). Калориметрдің жылусыйымдылығы ескерілмейді.',
    ],
    steps: [
      'Калориметрдегі жылы судың массасын $m_с$ белгілеңіз.',
      'Мұз кесектерінің массасын таңдап, $m_м$-ді таразыдан оқыңыз.',
      'Жылы судың бастапқы температурасын $t_1$ ұлғайтқыштан оқып, енгізіңіз.',
      '«Мұзды салу» батырмасын басыңыз. Мұз толық еріп, термометр тұрақталғанда соңғы температура $θ$-ны оқыңыз.',
      'Мәндерді кестеге жазыңыз, $λ$ есептеледі. Тәжірибені мұздың басқа массасымен қайталап, орташа мәнді табыңыз.',
    ],
    questions: [
      'Сіз алған $λ$ мәні кестедегі $3,4·10^5$ Дж/кг мәнінен қаншаға ерекшеленеді? Неліктен?',
      'Неге мұзды суға салар алдында сүлгімен құрғату керек?',
      'Мұз балқыған кезде оның температурасы неге өзгермейді?',
      'Калориметрдің жылусыйымдылығын ескермеу $λ$-ны үлкейте ме, кішірейте ме?',
    ],
  },
  en: {
    aim: 'To find the specific latent heat of fusion of ice with a calorimeter.',
    equipment: ['A calorimeter', 'A thermometer', 'An electronic balance', 'Warm water', 'Pieces of melting ice ($0$ °C)', 'A paper towel'],
    theory: [
      'The heat needed to turn $1$ kg of a crystalline solid at its melting point into liquid is the specific latent heat of fusion: $Q = λ m$.',
      'Ice at $0$ °C melts in warm water. The heat given by the warm water, $Q_1 = c m_w (t_1 - θ)$, is used to melt the ice, $λ m_i$, and to warm the meltwater to $θ$, $c m_i θ$.',
      'From the heat balance: $$λ = {c m_w (t_1 - θ) - c m_i θ}/{m_i}$$ where $c = 4200$ J/(kg·°C). The heat capacity of the calorimeter is neglected.',
    ],
    steps: [
      'Set the mass of warm water $m_w$ in the calorimeter.',
      'Choose the mass of the ice and read $m_i$ on the balance.',
      'Read the starting temperature of the warm water $t_1$ in the magnifier and type it in.',
      'Press "Add the ice". When all the ice has melted and the thermometer is steady, read the final temperature $θ$.',
      'Record the values; $λ$ is worked out. Repeat with another mass of ice and find the average.',
    ],
    questions: [
      'How far is your value of $λ$ from the table value $3.4·10^5$ J/kg? Why?',
      'Why should the ice be dried with a towel before it goes into the water?',
      'Why does the temperature of ice not change while it melts?',
      'Does neglecting the heat capacity of the calorimeter make $λ$ larger or smaller?',
    ],
  },
};

const W = 900, H = 460, FLOOR = 410;
const CAL = { x: 420, bottom: FLOOR }, BAL = { x: 170, y: 360 };
const TH = { min: 0, max: 60, minor: 0.5, major: 5 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Электрондық таразыдағы мұз кесектері, жылы суы бар калориметр және термометр', mw: 'Судың массасы mс', mi: 'Мұздың массасы', add: 'Мұзды салу', t1: 'Бастапқы температура t₁', th: 'Соңғы температура θ', zoom: 'Ұлғайтқыш', ready: 'Жылы судың температурасын оқып, мұзды салыңыз.', melt: 'Мұз балқып жатыр, термометрді бақылаңыз…', read: 'Мұз толық еріді, температура тұрақталды. θ-ны оқыңыз.', need: 'Алдымен мұзды салып, ол толық ерігенше күтіңіз. t₁ мен θ-ны енгізіңіз.', ok: (l: string) => `Дұрыс оқылды! λ = ${l} Дж/кг.`, bad: (a: string, b: string) => `Оқуда қате бар: t₁ = ${a} °C, θ = ${b} °C.`, col: { n: '№', mw: 'mс, г', mi: 'mм, г', t1: 't₁, °C', th: 'θ, °C', l: 'λ, кДж/кг', ch: 'Тексеру' }, chart: 'Калориметрдегі судың температурасы', g: 'г', ice: 'мұз 0 °C' },
      { scene: 'Pieces of ice on an electronic balance, a calorimeter with warm water and a thermometer', mw: 'Mass of water mw', mi: 'Mass of ice', add: 'Add the ice', t1: 'Starting temperature t₁', th: 'Final temperature θ', zoom: 'Magnifier', ready: 'Read the temperature of the warm water, then add the ice.', melt: 'The ice is melting, watch the thermometer…', read: 'All the ice has melted and the temperature is steady. Read θ.', need: 'First add the ice and wait until it has all melted. Type in t₁ and θ.', ok: (l: string) => `Read correctly! λ = ${l} J/kg.`, bad: (a: string, b: string) => `A reading is wrong: t₁ = ${a} °C, θ = ${b} °C.`, col: { n: 'No.', mw: 'mw, g', mi: 'mi, g', t1: 't₁, °C', th: 'θ, °C', l: 'λ, kJ/kg', ch: 'Check' }, chart: 'Temperature of the water in the calorimeter', g: 'g', ice: 'ice 0 °C' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mw = 200, mi = 30, t1 = 45, f = 0, Tth = 45, phase: 'ready' | 'move' | 'melt' | 'done' = 'ready', p = 0, clock = 0, sample = 0;
    const theta = () => finalTemp(mw / 1000, t1, mi / 1000);
    const waterT = () => (C_WATER * (mw / 1000) * t1 - LAMBDA_ICE * (mi / 1000) * f) / (C_WATER * ((mw + mi * f) / 1000));
    const reset = () => {
      phase = 'ready'; f = 0; p = 0; clock = 0; t1 = kit.rand(40, 55, 0.5); Tth = t1;
      e1.clear(); eT.clear(); curve.points.length = 0; chart.draw(); addB.disabled = false; c.msg.say(S.ready);
    };
    const wS = c.slider({ label: S.mw, unit: S.g, min: 150, max: 250, step: 10, value: mw, onInput: (v) => { mw = v; reset(); } });
    const iS = c.slider({ label: S.mi, unit: S.g, min: 20, max: 50, step: 5, value: mi, onInput: (v) => { mi = v; reset(); } });
    const addB = c.button(S.add, () => { if (phase === 'ready') { phase = 'move'; p = 0; addB.disabled = true; } });
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    const e1 = c.entry({ label: S.t1, unit: '°C' }), eT = c.entry({ label: S.th, unit: '°C' });
    type Row = { mw: number; mi: number; t1: number; th: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = e1.read(), b = eT.read();
      if (a === null || b === null || phase !== 'done' || Math.abs(Tth - theta()) > 0.05) { c.msg.say(S.need); return; }
      const ok = withinHalf(a, t1, TH.minor) && withinHalf(b, theta(), TH.minor);
      table.add({ mw, mi, t1: a, th: b, ok });
      const lam = latentHeat(mw / 1000, a, mi / 1000, b);
      c.msg.say(ok ? S.ok(c.n(lam, 0)) : S.bad(c.n(t1, 1), c.n(theta(), 1)));
      c.result({ mw_g: mw, mi_g: mi, t1_C: a, theta_C: b, lambda: Math.round(lam) });
    }, 'pri');
    c.panel(c.group('', wS.el, iS.el, c.acts(addB, resB)), c.group('', e1.el, eT.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.mw, cell: (r) => c.n(r.mw, 0) },
      { head: S.col.mi, cell: (r) => c.n(r.mi, 0) },
      { head: S.col.t1, cell: (r) => c.n(r.t1, 1) },
      { head: S.col.th, cell: (r) => c.n(r.th, 1) },
      { head: S.col.l, cell: (r) => c.n(latentHeat(r.mw / 1000, r.t1, r.mi / 1000, r.th) / 1000, 0) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('τ, с', 'τ, s'), yLabel: 't, °C', x: [0, 60], y: [0, 60], autoX: true });
    const curve = chart.add({ name: '', color: D.ac, points: [] });

    // ice cubes: positions relative to the group's anchor, sized by the remaining ice
    const cubes = (x: number, y: number, k: number) => {
      const n = Math.max(1, Math.round(mi / 10)), s = 16 * Math.cbrt(Math.max(0.02, k));
      for (let i = 0; i < n; i++) {
        const cx = x - (n - 1) * 11 + i * 22, cy = y - s / 2 - (i % 2) * 4;
        kit.box(ctx, cx - s / 2, cy - s / 2, s, s, 'rgba(225,240,252,0.95)', '#8fb7d9', 3);
      }
    };
    c.view3d(() => ({ mw, mi, t1, f, Tth, phase, p, th: theta(), tw: waterT() }));
    c.loop((dt, T) => {
      if (phase === 'move') {
        p = Math.min(1, p + dt / 1.2);
        if (p >= 1) { phase = 'melt'; c.msg.say(S.melt); }
      }
      if (phase === 'melt') {
        f = Math.min(1, f + dt * (0.25 * (1 - f) + 0.02));
        if (f >= 1) phase = 'done';
      }
      if (phase === 'melt' || phase === 'done') {
        const prev = Math.abs(Tth - theta()) > 0.05;
        Tth += (waterT() - Tth) * Math.min(1, dt / 0.8);
        clock += dt * 2; sample += dt;
        if (sample > 0.25) { sample = 0; curve.points.push([clock, Tth]); chart.draw(); }
        if (phase === 'done' && prev && Math.abs(Tth - theta()) <= 0.05) c.msg.say(S.read);
      } else Tth = t1;
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      const lvl = (mw + mi * f) * 0.55;
      const inner = A.calorimeter(ctx, CAL.x, CAL.bottom, 140, 190, lvl, A.waterColor(Tth, 0.65));
      const tho = { x: CAL.x + 45, top: 120, bottom: 350, t: Tth, ...TH };
      scaleBack(ctx, tho);
      A.thermometer(ctx, tho);
      kit.txt(ctx, `${c.t('mс', 'mw')} = ${mw} ${S.g}`, CAL.x, CAL.bottom + 24, { size: 13 });
      // balance with the ice, the ice on its way, or floating
      A.balance(ctx, BAL.x, BAL.y, phase === 'ready' ? c.n(mi, 1) : c.n(0, 1), S.g);
      if (phase === 'ready') cubes(BAL.x, BAL.y - 12, 1);
      else if (phase === 'move') {
        const q = kit.easeInOut(p);
        cubes(kit.lerp(BAL.x, CAL.x - 25, q), kit.lerp(BAL.y - 12, inner.bottom - lvl + 8, q) - Math.sin(q * Math.PI) * 160, 1);
      } else if (f < 1) cubes(CAL.x - 25, inner.bottom - lvl + 8 + Math.sin(T * 2) * 1.5, 1 - f);
      kit.txt(ctx, `${S.ice}`, BAL.x, BAL.y + 72, { size: 12, color: D.mute });
      thermoLoupe(ctx, [640, 40, 200, 170], { t: Tth, minor: TH.minor, major: TH.major, every: 1, span: 7, fmt: (v) => c.n(v, 0), label: S.zoom, unit: '°C', min: TH.min, max: TH.max, spot: thermoSpot(tho) });
      kit.box(ctx, 640, 250, 200, 76, '#fbfcfd', D.rule, 6);
      kit.txt(ctx, `c = ${C_WATER} ${c.t('Дж/(кг·°C)', 'J/(kg·°C)')}`, 654, 274, { size: 13, align: 'left' });
      kit.txt(ctx, `${c.t('λ (кесте)', 'λ (table)')} = ${c.n(LAMBDA_ICE / 1e5, 1)}·10⁵ ${c.t('Дж/кг', 'J/kg')}`, 654, 302, { size: 13, align: 'left', color: D.mute });
    });
    reset();
  },
});
