/** 8.1-2 Specific heat capacity of a solid: a hot metal body is dropped into water in a calorimeter. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { METALS, C_WATER, finalTemp, specificHeat, volumeCm3 } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Қатты дененің (металл цилиндрдің) меншікті жылусыйымдылығын калориметр көмегімен анықтау.',
    equipment: ['Калориметр', 'Термометрлер', 'Электронды таразы', 'Металл цилиндрлер', 'Қайнап тұрған суы бар стақан және электр плитка', 'Суық су'],
    theory: [
      'Ыстық дене суық суға салынғанда жылу ыстық денеден суға беріледі, температуралар теңескенде жылулық тепе-теңдік орнайды.',
      'Дененің берген жылуы: $Q_1 = c m (t_д - θ)$. Судың алған жылуы: $Q_2 = c_с m_с (θ - t_с)$. Жылу шығыны болмаса $Q_1 = Q_2$, сондықтан $$c = {c_с m_с (θ - t_с)}/{m (t_д - θ)}$$',
      'Мұнда $c_с = 4200$ Дж/(кг·°C) — судың меншікті жылусыйымдылығы, $t_д = 100$ °C — қайнаған судағы дененің температурасы. Калориметрдің өз жылусыйымдылығы ескерілмейді.',
    ],
    steps: [
      'Металды және дененің массасын таңдаңыз. Дененің массасын $m$ таразыдан оқыңыз.',
      'Калориметрдегі судың массасын $m_с$ белгілеңіз, судың бастапқы температурасын $t_с$ термометрден оқыңыз.',
      '«Қайнаған суға салу» батырмасын басып, денені $100$ °C-қа дейін қыздырыңыз, сосын «Калориметрге салу» батырмасын басыңыз.',
      'Термометр көрсетуі тұрақталғанда соңғы температура $θ$-ны оқып, кестеге жазыңыз. $c$ мәні есептеледі.',
      'Басқа металдармен қайталап, нәтижені кестедегі мәнмен салыстырыңыз.',
    ],
    questions: [
      'Қай металдың меншікті жылусыйымдылығы ең үлкен шықты?',
      'Неге денені калориметрге тез ауыстыру керек?',
      'Калориметрдің өз жылусыйымдылығын ескермеу нәтижені қалай өзгертеді: $c$ үлкен шыға ма, кіші шыға ма?',
      'Неге $θ$ мен $t_с$ айырмасы аз болса, өлшеу қателігі үлкейеді?',
    ],
  },
  en: {
    aim: 'To find the specific heat capacity of a solid (a metal cylinder) with a calorimeter.',
    equipment: ['A calorimeter', 'Thermometers', 'An electronic balance', 'Metal cylinders', 'A beaker of boiling water on a hot plate', 'Cold water'],
    theory: [
      'When a hot body is put into cold water, heat flows from the body to the water until their temperatures are equal: thermal equilibrium.',
      'Heat given by the body: $Q_1 = c m (t_b - θ)$. Heat taken by the water: $Q_2 = c_w m_w (θ - t_w)$. With no heat lost, $Q_1 = Q_2$, so $$c = {c_w m_w (θ - t_w)}/{m (t_b - θ)}$$',
      'Here $c_w = 4200$ J/(kg·°C) is the specific heat capacity of water and $t_b = 100$ °C is the temperature of the body in boiling water. The heat capacity of the calorimeter itself is neglected.',
    ],
    steps: [
      'Choose the metal and the mass of the body. Read the mass $m$ on the balance.',
      'Set the mass of water $m_w$ in the calorimeter and read its starting temperature $t_w$ on the thermometer.',
      'Press "Into boiling water" to heat the body to $100$ °C, then press "Into the calorimeter".',
      'When the thermometer stops changing, read the final temperature $θ$ and record it. The value of $c$ is worked out.',
      'Repeat with other metals and compare with the value from the table.',
    ],
    questions: [
      'Which metal has the largest specific heat capacity?',
      'Why must the body be moved into the calorimeter quickly?',
      'Neglecting the heat capacity of the calorimeter: does it make $c$ come out larger or smaller?',
      'Why is the error larger when $θ$ is close to $t_w$?',
    ],
  },
};

const W = 900, H = 460, FLOOR = 400;
const BEAK = { x: 150, bottom: 378 }, CAL = { x: 450, bottom: FLOOR }, BAL = { x: 760, y: 360 };
const TH = { min: 0, max: 60, minor: 0.5, major: 10 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Плиткадағы қайнаған су, калориметр, электронды таразы және металл цилиндр', metal: 'Металл', mass: 'Дененің массасы', mw: 'Судың массасы mс', boil: 'Қайнаған суға салу', drop: 'Калориметрге салу', th: 'Соңғы температура θ', zoom: 'Ұлғайтқыш', need: 'Алдымен денені калориметрге салып, температура тұрақталғанша күтіңіз, сосын θ-ны жазыңыз.', ok: 'Дұрыс оқылды!', bad: (v: string) => `Қате оқылды. θ = ${v} °C.`, ready: 'Металды таңдап, денені қайнаған суға салыңыз.', hot: 'Дене 100 °C-қа дейін қызды. Енді калориметрге салыңыз.', wait: 'Термометрді бақылаңыз: көрсетуі тұрақталғанша күтіңіз.', read: 'Температура тұрақталды. θ-ны оқып, кестеге жазыңыз.', col: { n: '№', m: 'Металл', mb: 'm, г', mw: 'mс, г', tw: 'tс, °C', th: 'θ, °C', c: 'c, Дж/(кг·°C)', ct: 'Кесте бойынша', ch: 'Тексеру' }, chart: 'Калориметрдегі судың температурасы', g: 'г', s: 'с', water: 'Су', boilT: 'Қайнаған су' },
      { scene: 'Boiling water on a hot plate, a calorimeter, an electronic balance and a metal cylinder', metal: 'Metal', mass: 'Mass of the body', mw: 'Mass of water mw', boil: 'Into boiling water', drop: 'Into the calorimeter', th: 'Final temperature θ', zoom: 'Magnifier', need: 'First drop the body into the calorimeter and wait until the temperature is steady, then enter θ.', ok: 'Read correctly!', bad: (v: string) => `Misread. θ = ${v} °C.`, ready: 'Choose a metal and put the body into boiling water.', hot: 'The body is at 100 °C. Now drop it into the calorimeter.', wait: 'Watch the thermometer: wait until the reading is steady.', read: 'The temperature is steady. Read θ and record it.', col: { n: 'No.', m: 'Metal', mb: 'm, g', mw: 'mw, g', tw: 'tw, °C', th: 'θ, °C', c: 'c, J/(kg·°C)', ct: 'Table value', ch: 'Check' }, chart: 'Temperature of the water in the calorimeter', g: 'g', s: 's', water: 'Water', boilT: 'Boiling water' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, mb = 150, mw = 150, tw = 20, tb = 20, Tc = 20, phase: 'bal' | 'move1' | 'boil' | 'move2' | 'cal' = 'bal', p = 0, clock = 0;
    let pos = { x: BAL.x, y: BAL.y - 12 };
    const metal = () => METALS[mi];
    const theta = () => finalTemp(metal().c, mb / 1000, 100, mw / 1000, tw);
    const reset = () => {
      phase = 'bal'; p = 0; clock = 0; tb = tw = kit.rand(17, 23, 1); Tc = tw; pos = { x: BAL.x, y: BAL.y - 12 };
      thE.clear(); curve.points.length = 0; chart.draw(); sync(); c.msg.say(S.ready);
    };
    const mSel = c.select<string>({ label: S.metal, options: METALS.map((m, i) => ({ value: String(i), text: m[c.lang] })), value: '0', onChange: (v) => { mi = Number(v); reset(); } });
    const bSel = c.select<string>({ label: S.mass, options: [100, 150, 200].map((m) => ({ value: String(m), text: `${m} ${S.g}` })), value: '150', onChange: (v) => { mb = Number(v); reset(); } });
    const wS = c.slider({ label: S.mw, unit: S.g, min: 100, max: 200, step: 10, value: mw, onInput: (v) => { mw = v; reset(); } });
    const boilB = c.button(S.boil, () => { if (phase === 'bal') { phase = 'move1'; p = 0; sync(); } });
    const dropB = c.button(S.drop, () => { if (phase === 'boil' && tb > 99.5) { phase = 'move2'; p = 0; sync(); c.msg.say(S.wait); } });
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    const thE = c.entry({ label: S.th, unit: '°C' });
    type Row = { m: number; mb: number; mw: number; tw: number; th: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = thE.read();
      if (a === null || phase !== 'cal' || Math.abs(Tc - theta()) > 0.05) { c.msg.say(S.need); return; }
      const ok = A.readOk(a, theta(), TH.minor);
      table.add({ m: mi, mb, mw, tw, th: a, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(theta(), 1)));
      c.result({ metal: metal().id, m_g: mb, mw_g: mw, tw_C: tw, theta_C: a, c: Math.round(specificHeat(mw / 1000, tw, mb / 1000, 100, a)) });
    }, 'pri');
    const sync = () => { boilB.disabled = phase !== 'bal'; dropB.disabled = !(phase === 'boil' && tb > 99.5); };
    c.panel(c.group('', mSel.el, bSel.el, wS.el), c.group('', c.acts(boilB, dropB, resB), thE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => METALS[r.m][c.lang] },
      { head: S.col.mb, cell: (r) => c.n(r.mb, 0) },
      { head: S.col.mw, cell: (r) => c.n(r.mw, 0) },
      { head: S.col.tw, cell: (r) => c.n(r.tw, 0) },
      { head: S.col.th, cell: (r) => c.n(r.th, 1) },
      { head: S.col.c, cell: (r) => (r.th > r.tw && r.th < 100 ? c.n(specificHeat(r.mw / 1000, r.tw, r.mb / 1000, 100, r.th), 0) : '—') },
      { head: S.col.ct, cell: (r) => c.n(METALS[r.m].c, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('τ, с', 'τ, s'), yLabel: 't, °C', x: [0, 20], y: [10, 50], autoX: true, autoY: true });
    const curve = chart.add({ name: '', color: D.ac, points: [] });

    const bodyH = () => 18 + volumeCm3(mb, metal().rho) * 0.5;
    const drawBody = (x: number, y: number, thread: boolean) => {
      const h = bodyH();
      if (thread) kit.line(ctx, x, y - h, x, y - h - 50, '#7a5c2e', 1.2);
      kit.box(ctx, x - 18, y - h, 36, h, metal().color, D.metalDark, 3);
    };
    let sample = 0;
    c.loop((dt, T) => {
      if (phase === 'move1' || phase === 'move2') {
        p = Math.min(1, p + dt / 1.4);
        const [a, b] = phase === 'move1' ? [{ x: BAL.x, y: BAL.y - 12 }, { x: BEAK.x, y: BEAK.bottom - 2 }] : [{ x: BEAK.x, y: BEAK.bottom - 2 }, { x: CAL.x - 20, y: CAL.bottom - 6 }];
        const q = kit.easeInOut(p);
        pos = { x: kit.lerp(a.x, b.x, q), y: kit.lerp(a.y, b.y, q) - Math.sin(q * Math.PI) * 190 };
        if (p >= 1) { phase = phase === 'move1' ? 'boil' : 'cal'; if (phase === 'boil') c.msg.say(c.t('Дене қайнаған суда қызып жатыр…', 'The body is heating in boiling water…')); clock = 0; sync(); }
      }
      if (phase === 'boil') { tb += (100 - tb) * Math.min(1, dt * 0.9); if (tb > 99.5 && dropB.disabled) { sync(); c.msg.say(S.hot); } }
      if (phase === 'cal') {
        const prev = Math.abs(Tc - theta()) > 0.05;
        Tc += (theta() - Tc) * Math.min(1, dt / 2.2); clock += dt * 4; sample += dt;
        if (sample > 0.25) { sample = 0; curve.points.push([clock, Tc]); chart.draw(); }
        if (prev && Math.abs(Tc - theta()) <= 0.05) c.msg.say(S.read);
      }
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      // boiling water on the hot plate
      A.hotplate(ctx, BEAK.x, BEAK.bottom, 160, true, T);
      A.beaker(ctx, BEAK.x, BEAK.bottom, 120, 140, 95, A.waterColor(100, 0.75));
      A.bubbles(ctx, BEAK.x - 55, BEAK.x + 55, BEAK.bottom - 95, BEAK.bottom - 4, T, 0.7);
      A.steam(ctx, BEAK.x, BEAK.bottom - 150, T, 0.8);
      A.thermometer(ctx, { x: BEAK.x + 40, top: 150, bottom: 320, t: 100, min: 0, max: 100, minor: 2, major: 20, label: S.boilT });
      // calorimeter
      const lvl = mw * 0.6;
      const inner = A.calorimeter(ctx, CAL.x, CAL.bottom, 120, 170, lvl, A.waterColor(Tc, 0.7));
      const tho = { x: CAL.x + 40, top: 110, bottom: 330, t: Tc, ...TH };
      A.thermometer(ctx, tho);
      kit.txt(ctx, `${c.t('mс', 'mw')} = ${mw} ${S.g}`, CAL.x, CAL.bottom + 22, { size: 13 });
      // balance
      const shown = phase === 'bal' ? c.n(mb, 1) : c.n(0, 1);
      A.balance(ctx, BAL.x, BAL.y, shown, S.g);
      // the body, drawn last
      if (phase === 'cal') drawBody(CAL.x - 20, inner.bottom, false);
      else drawBody(pos.x, pos.y, phase !== 'bal');
      A.thermoZoom(ctx, tho, [640, 20, 240, 130], S.zoom);
      kit.txt(ctx, `${metal()[c.lang]}, m = ${mb} ${S.g}`, 760, 180, { size: 13, weight: 600 });
      kit.txt(ctx, `${c.t('cс', 'cw')} = ${C_WATER} ${c.t('Дж/(кг·°C)', 'J/(kg·°C)')}`, 760, 202, { size: 12, color: D.mute });
    });
    reset();
  },
});
