/** 8.1-2 Specific heat capacity of a solid: a hot metal body is dropped into water in a calorimeter. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { thermoLoupe, thermoSpot, withinHalf, mark, scaleBack } from '../_lib/QA-P';
import { METALS, finalTemp, specificHeat, volumeCm3 } from './physics';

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
      'Металды, дененің массасын және калориметрдегі судың массасын $m_с$ таңдаңыз. Дененің массасын $m$ таразыдан оқыңыз.',
      'Калориметрдегі судың бастапқы температурасын $t_с$ ұлғайтқыштан оқып, енгізіңіз (термометрдің бөлік құны $0,5$ °C).',
      '«Қайнаған суға салу» батырмасын басып, денені $100$ °C-қа дейін қыздырыңыз, сосын «Калориметрге салу» батырмасын басыңыз.',
      'Термометр көрсетуі тұрақталғанда соңғы температура $θ$-ны оқып, енгізіңіз де, «Кестеге жазу» батырмасын басыңыз. Көрсетулер тексеріледі (✓/✗), $c$ есептеледі.',
      'Басқа металдармен және массалармен қайталап, нәтижені кестедегі мәнмен салыстырыңыз.',
    ],
    questions: [
      'Өлшеген $c$ мәндеріңіз кестедегі мәндерден неше пайызға ауытқыды? Қай металдың меншікті жылусыйымдылығы ең үлкен шықты?',
      'Неге денені калориметрге тез ауыстыру керек?',
      'Калориметрдің өз жылусыйымдылығын ескермеу нәтижені қалай өзгертеді: $c$ үлкен шыға ма, кіші шыға ма?',
      'Қорғасын денемен жасалған өлшеуде $θ - t_с$ айырмасы қандай болды? Неге бұл айырма аз болса, $c$-ның қателігі үлкейеді? Оны қалай азайтуға болады?',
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
      'Choose the metal, the mass of the body and the mass of water $m_w$ in the calorimeter. Read the mass of the body $m$ on the balance.',
      'Read the starting temperature of the water $t_w$ in the magnifier and type it in (the thermometer has $0.5$ °C divisions).',
      'Press "Into boiling water" to heat the body to $100$ °C, then press "Into the calorimeter".',
      'When the thermometer stops changing, read the final temperature $θ$, type it in and press "Record in the table". Your readings are checked (✓/✗) and $c$ is worked out.',
      'Repeat with other metals and masses and compare with the value from the table.',
    ],
    questions: [
      'By how many per cent did your values of $c$ differ from the table values? Which metal has the largest specific heat capacity?',
      'Why must the body be moved into the calorimeter quickly?',
      'Neglecting the heat capacity of the calorimeter: does it make $c$ come out larger or smaller?',
      'What was $θ - t_w$ in your run with the lead body? Why is the error in $c$ larger when this difference is small? How could you make it larger?',
    ],
  },
};

const W = 900, H = 460, FLOOR = 410, PLATE = FLOOR - 22;
const BEAK = { x: 140, bottom: PLATE }, CAL = { x: 420, bottom: FLOOR }, BAL = { x: 770, y: 368 };
const TH = { min: 0, max: 50, minor: 0.5, major: 5 };
const ROD = { x: 270, top: 70 }; // the stand that holds the thread above the boiling water

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Плиткадағы қайнаған су, калориметр, электронды таразы және металл цилиндр', metal: 'Металл', mass: 'Дененің массасы', mw: 'Судың массасы mс', boil: 'Қайнаған суға салу', drop: 'Калориметрге салу', tw: 'Судың бастапқы температурасы tс', th: 'Соңғы температура θ', zoom: 'Ұлғайтқыш', need: 'Алдымен денені калориметрге салып, температура тұрақталғанша күтіңіз.', needAll: 'Екі көрсетуді де енгізіңіз: tс және θ.', ok: (v: string) => `Дұрыс оқылды! c = ${v} Дж/(кг·°C).`, bad: (v: string) => `Қате оқылды: ${v}. Ұлғайтқышқа қайта қараңыз.`, ready: 'Судың температурасын tс оқып, денені қайнаған суға салыңыз.', heating: 'Дене қайнаған суда қызып жатыр…', hot: 'Дене 100 °C-қа дейін қызды. Енді калориметрге салыңыз.', wait: 'Термометрді бақылаңыз: көрсетуі тұрақталғанша күтіңіз.', read: 'Температура тұрақталды. θ-ны оқып, кестеге жазыңыз.', col: { n: '№', m: 'Металл', mb: 'm, г', mw: 'mс, г', tw: 'tс, °C', th: 'θ, °C', c: 'c, Дж/(кг·°C)', ct: 'Кесте бойынша', d: 'Ауытқу, %', ch: 'Тексеру' }, chart: 'Калориметрдегі судың температурасы', g: 'г', water: 'су', boilT: 'Қайнаған су, 100 °C', cal: 'Калориметр', bal: 'Таразы' },
      { scene: 'Boiling water on a hot plate, a calorimeter, an electronic balance and a metal cylinder', metal: 'Metal', mass: 'Mass of the body', mw: 'Mass of water mw', boil: 'Into boiling water', drop: 'Into the calorimeter', tw: 'Starting water temperature tw', th: 'Final temperature θ', zoom: 'Magnifier', need: 'First drop the body into the calorimeter and wait until the temperature is steady.', needAll: 'Type in both readings: tw and θ.', ok: (v: string) => `Read correctly! c = ${v} J/(kg·°C).`, bad: (v: string) => `Misread: ${v}. Look at the magnifier again.`, ready: 'Read the water temperature tw, then put the body into boiling water.', heating: 'The body is heating in boiling water…', hot: 'The body is at 100 °C. Now drop it into the calorimeter.', wait: 'Watch the thermometer: wait until the reading is steady.', read: 'The temperature is steady. Read θ and record it.', col: { n: 'No.', m: 'Metal', mb: 'm, g', mw: 'mw, g', tw: 'tw, °C', th: 'θ, °C', c: 'c, J/(kg·°C)', ct: 'Table value', d: 'Difference, %', ch: 'Check' }, chart: 'Temperature of the water in the calorimeter', g: 'g', water: 'water', boilT: 'Boiling water, 100 °C', cal: 'Calorimeter', bal: 'Balance' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, mb = 150, mw = 150, tw = 20, tb = 20, Tc = 20, phase: 'bal' | 'move1' | 'boil' | 'move2' | 'cal' = 'bal', p = 0, clock = 0, sample = 0;
    let pos = { x: BAL.x, y: BAL.y - 12 };
    const metal = () => METALS[mi];
    const theta = () => finalTemp(metal().c, mb / 1000, 100, mw / 1000, tw);
    const steady = () => phase === 'cal' && Math.abs(Tc - theta()) <= 0.05;
    const reset = () => {
      phase = 'bal'; p = 0; clock = 0; tb = 20; tw = kit.rand(17, 23, 0.5); Tc = tw; pos = { x: BAL.x, y: BAL.y - 12 };
      twE.clear(); thE.clear(); curve.points.length = 0; chart.draw(); sync(); c.msg.say(S.ready);
    };
    const mSel = c.select<string>({ label: S.metal, options: METALS.map((m, i) => ({ value: String(i), text: m[c.lang] })), value: '0', onChange: (v) => { mi = Number(v); reset(); } });
    const bSel = c.select<string>({ label: S.mass, options: [100, 150, 200].map((m) => ({ value: String(m), text: `${m} ${S.g}` })), value: '150', onChange: (v) => { mb = Number(v); reset(); } });
    const wS = c.slider({ label: S.mw, unit: S.g, min: 100, max: 200, step: 10, value: mw, onInput: (v) => { mw = v; reset(); } });
    const boilB = c.button(S.boil, () => { if (phase === 'bal') { phase = 'move1'; p = 0; sync(); } });
    const dropB = c.button(S.drop, () => { if (phase === 'boil' && tb > 99.5) { phase = 'move2'; p = 0; sync(); c.msg.say(S.wait); } });
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    const twE = c.entry({ label: S.tw, unit: '°C' });
    const thE = c.entry({ label: S.th, unit: '°C' });
    type Row = { m: number; mb: number; mw: number; tw: number; th: number; ok: boolean };
    const cOf = (r: Row) => specificHeat(r.mw / 1000, r.tw, r.mb / 1000, 100, r.th);
    const recB = c.button(c.w.record, () => {
      const a = twE.read(), b = thE.read();
      if (!steady()) { c.msg.say(S.need); return; }
      if (a === null || b === null) { c.msg.say(S.needAll); return; }
      const ok1 = withinHalf(a, tw, TH.minor), ok2 = withinHalf(b, theta(), TH.minor);
      const row = { m: mi, mb, mw, tw: a, th: b, ok: ok1 && ok2 };
      table.add(row);
      const bad = [ok1 ? '' : `tс = ${c.n(tw, 1)} °C`, ok2 ? '' : `θ = ${c.n(theta(), 1)} °C`].filter(Boolean).join(', ');
      c.msg.say(bad ? S.bad(bad) : S.ok(b > a && b < 100 ? c.n(cOf(row), 0) : '—'));
      c.result({ metal: metal().id, m_g: mb, mw_g: mw, tw_C: a, theta_C: b, c: b > a && b < 100 ? Math.round(cOf(row)) : 0 });
    }, 'pri');
    const sync = () => {
      boilB.disabled = phase !== 'bal'; dropB.disabled = !(phase === 'boil' && tb > 99.5);
      mSel.setDisabled(phase !== 'bal'); bSel.setDisabled(phase !== 'bal'); wS.setDisabled(phase !== 'bal');
    };
    c.panel(c.group('', mSel.el, bSel.el, wS.el, c.acts(boilB, dropB, resB)), c.group('', twE.el, thE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => METALS[r.m][c.lang] },
      { head: S.col.mb, cell: (r) => c.n(r.mb, 0) },
      { head: S.col.mw, cell: (r) => c.n(r.mw, 0) },
      { head: S.col.tw, cell: (r) => c.n(r.tw, 1) },
      { head: S.col.th, cell: (r) => c.n(r.th, 1) },
      { head: S.col.c, cell: (r) => (r.th > r.tw && r.th < 100 ? c.n(cOf(r), 0) : '—') },
      { head: S.col.ct, cell: (r) => c.n(METALS[r.m].c, 0) },
      { head: S.col.d, cell: (r) => (r.th > r.tw && r.th < 100 ? c.n((100 * (cOf(r) - METALS[r.m].c)) / METALS[r.m].c, 0) : '—') },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('τ, с', 'τ, s'), yLabel: 't, °C', x: [0, 20], y: [15, 30], autoX: true, autoY: true });
    const curve = chart.add({ name: '', color: D.ac, points: [] });

    const bodyH = () => 16 + volumeCm3(mb, metal().rho) * 0.45;
    const drawBody = (x: number, bottom: number, threadTo: number | null) => {
      const h = bodyH();
      if (threadTo !== null) kit.line(ctx, x, bottom - h, x, threadTo, '#7a5c2e', 1.3);
      kit.box(ctx, x - 17, bottom - h, 34, h, metal().color, D.metalDark, 3);
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x - 11, bottom - h + 3, 5, h - 6);
      kit.circle(ctx, x, bottom - h - 3, 3, 'none', D.metalDark, 1.2);
    };
    c.view3d(() => ({ met: metal(), mb, mw, tw, tb, Tc, phase, p, clock }));
    c.loop((dt, T) => {
      const aY = BAL.y - 12, bY = BEAK.bottom - 6, cY = CAL.bottom - 10;
      if (phase === 'move1' || phase === 'move2') {
        p = Math.min(1, p + dt / 1.4);
        const [a, b] = phase === 'move1' ? [{ x: BAL.x, y: aY }, { x: BEAK.x, y: bY }] : [{ x: BEAK.x, y: bY }, { x: CAL.x - 22, y: cY }];
        const q = kit.easeInOut(p);
        pos = { x: kit.lerp(a.x, b.x, q), y: kit.lerp(a.y, b.y, q) - Math.sin(q * Math.PI) * 170 };
        if (p >= 1) { phase = phase === 'move1' ? 'boil' : 'cal'; if (phase === 'boil') c.msg.say(S.heating); clock = 0; sync(); }
      }
      if (phase === 'boil') { tb += (100 - tb) * Math.min(1, dt * 0.9); if (tb > 99.5 && dropB.disabled) { sync(); c.msg.say(S.hot); } }
      if (phase === 'cal') {
        const prev = !steady();
        Tc += (theta() - Tc) * Math.min(1, dt / 1.5); clock += dt * 4; sample += dt;
        if (sample > 0.25) { sample = 0; curve.points.push([clock, Tc]); chart.draw(); }
        if (prev && steady()) c.msg.say(S.read);
      }
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      // boiling water on the hot plate, a stand holding the thread
      A.hotplate(ctx, BEAK.x, PLATE, 170, true, T);
      A.beaker(ctx, BEAK.x, BEAK.bottom, 130, 150, 100, A.waterColor(100, 0.75));
      A.bubbles(ctx, BEAK.x - 60, BEAK.x + 60, BEAK.bottom - 100, BEAK.bottom - 4, T, 0.7);
      A.steam(ctx, BEAK.x, BEAK.bottom - 156, T, 0.8);
      A.thermometer(ctx, { x: BEAK.x - 40, top: 130, bottom: 350, t: 100, min: 0, max: 100, minor: 2, major: 20 });
      kit.box(ctx, ROD.x - 24, FLOOR - 7, 48, 7, '#9aa1ad', D.metalDark, 2);
      kit.line(ctx, ROD.x, FLOOR - 7, ROD.x, ROD.top, D.metalDark, 5);
      kit.line(ctx, ROD.x, ROD.top + 6, BEAK.x - 6, ROD.top + 6, D.metalDark, 4);
      kit.txt(ctx, S.boilT, BEAK.x, FLOOR + 26, { size: 12, color: D.mute });
      // calorimeter with water, thermometer and the body
      const inner = A.calorimeter(ctx, CAL.x, CAL.bottom, 130, 175, mw * 0.62, A.waterColor(Tc, 0.7));
      if (phase === 'cal') drawBody(CAL.x - 24, inner.bottom, null);
      const tho = { x: CAL.x + 36, top: 112, bottom: 338, t: Tc, ...TH };
      scaleBack(ctx, tho);
      A.thermometer(ctx, tho);
      kit.txt(ctx, `${S.cal}: ${c.t('mс', 'mw')} = ${mw} ${S.g}`, CAL.x, FLOOR + 26, { size: 12, color: D.mute });
      // balance
      A.balance(ctx, BAL.x, BAL.y, phase === 'bal' ? c.n(mb, 1) : c.n(0, 1), S.g, 160);
      kit.txt(ctx, `${S.bal}: ${metal()[c.lang]}`, BAL.x, FLOOR + 26, { size: 12, color: D.mute });
      // the body on the balance, on its way (on the thread) or in the boiling water
      if (phase === 'bal') drawBody(BAL.x, BAL.y - 12, null);
      else if (phase === 'boil') drawBody(BEAK.x, BEAK.bottom - 6, ROD.top + 6);
      else if (phase !== 'cal') drawBody(pos.x, pos.y, Math.min(pos.y - bodyH() - 30, ROD.top + 6));
      thermoLoupe(ctx, [600, 26, 170, 132], { t: Tc, minor: TH.minor, major: TH.major, every: 1, span: 7, fmt: (v) => c.n(v, 0), label: `${S.zoom}: ${c.t('калориметрдегі термометр', 'calorimeter thermometer')}`, unit: '°C', min: TH.min, max: TH.max, spot: thermoSpot(tho) });
    });
    reset();
  },
});
