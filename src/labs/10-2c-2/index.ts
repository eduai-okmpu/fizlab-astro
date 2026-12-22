/** 10.2C-2 Molar heat capacities of metals: method of mixtures, then C = cM compared with 3R (Dulong–Petit). */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import * as QI from '../_lib/QA-I';
import { METALS, R, M_SAMPLE, M_WATER, M_CUP, T_HOT, specific, molar, finalTemp, specificFrom } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Әртүрлі металдардың меншікті жылусыйымдылығын калориметр арқылы анықтап, олардың мольдік жылусыйымдылықтарын салыстыру.',
    equipment: ['Массасы $200$ г металл үлгілер', 'Қайнап тұрған суы бар стақан және электр плита', 'Алюминий ішкі ыдысы бар калориметр ($m_к = 50$ г) және $150$ г су', 'Термометр ($15…40$ °C, бөлік құны $0,2$ °C)'],
    theory: [
      'Қайнаған судан ($t_2 = 100$ °C) алынған үлгі калориметрдегі суға ($t_1$) салынады. Жылу балансы: $$c m (t_2 − θ) = (c_с m_с + c_к m_к)(θ − t_1)$$ мұндағы $θ$ — орныққан температура. Бұдан $$c = {(c_с m_с + c_к m_к)(θ − t_1)}/{m (t_2 − θ)}$$',
      'Мольдік жылусыйымдылық — бір моль заттың температурасын $1$ К-ге арттыруға қажет жылу: $$C = c M$$ мұндағы $M$ — мольдік масса.',
      'Дюлонг–Пти заңы: бөлме температурасында көптеген қатты металдардың мольдік жылусыйымдылығы шамамен бірдей: $$C ≈ 3R ≈ 25$$ Дж/(моль·К). Кристалдағы әр атом үш бағытта тербеледі, әр тербеліске орта есеппен $kT$ энергия келеді.',
    ],
    steps: [
      'Металды таңдаңыз. Калориметрдегі судың бастапқы температурасын $t_1$ оқып, енгізіңіз.',
      '«Калориметрге салу» батырмасын басыңыз. Температура орныққанша күтіп, $θ$ мәнін оқыңыз (ұлғайтқышты пайдаланыңыз).',
      '«Кестеге жазу» батырмасын басыңыз. Кестеде $c$ және $C = cM$ есептеледі.',
      'Барлық металдармен қайталап, $C$ мәндерін $3R$-мен салыстырыңыз.',
    ],
    questions: [
      'Қай металдың меншікті жылусыйымдылығы ең үлкен, қайсысының ең кіші? Бұл олардың мольдік массасымен қалай байланысты?',
      'Мольдік жылусыйымдылықтар бір-біріне қаншалықты жақын шықты? $3R$-дан ауытқуы қанша пайыз?',
      'Неге қорғасынмен жүргізген өлшеудің салыстырмалы қателігі үлкенірек?',
      'Дюлонг–Пти заңы бойынша белгісіз металдың мольдік массасын қалай бағалауға болады?',
    ],
  },
  en: {
    aim: 'To find the specific heat capacities of several metals with a calorimeter and to compare their molar heat capacities.',
    equipment: ['Metal samples of mass $200$ g', 'A beaker of boiling water on a hot plate', 'A calorimeter with an aluminium inner cup ($m_c = 50$ g) and $150$ g of water', 'A thermometer ($15…40$ °C, one division $0.2$ °C)'],
    theory: [
      'A sample taken from boiling water ($t_2 = 100$ °C) is dropped into the water of a calorimeter ($t_1$). The heat balance is $$c m (t_2 − θ) = (c_w m_w + c_c m_c)(θ − t_1)$$ where $θ$ is the final steady temperature. So $$c = {(c_w m_w + c_c m_c)(θ − t_1)}/{m (t_2 − θ)}$$',
      'The molar heat capacity is the heat needed to warm one mole of a substance by $1$ K: $$C = c M$$ where $M$ is the molar mass.',
      'The Dulong–Petit law: at room temperature the molar heat capacities of most solid metals are nearly the same: $$C ≈ 3R ≈ 25$$ J/(mol·K). Each atom of the crystal vibrates in three directions, and each vibration holds on average the energy $kT$.',
    ],
    steps: [
      'Choose a metal. Read the starting temperature $t_1$ of the calorimeter water and type it in.',
      'Press "Drop into the calorimeter". Wait until the temperature is steady and read $θ$ (use the magnifier).',
      'Press "Record in the table". The table works out $c$ and $C = cM$.',
      'Repeat with every metal and compare the values of $C$ with $3R$.',
    ],
    questions: [
      'Which metal has the largest specific heat and which the smallest? How is this linked to their molar masses?',
      'How close to each other are the molar heat capacities? By what percentage do they differ from $3R$?',
      'Why is the relative error larger for the measurement with lead?',
      'How can the Dulong–Petit law be used to estimate the molar mass of an unknown metal?',
    ],
  },
};

const W = 900, H = 480, TH = { min: 15, max: 40, minor: 0.2, major: 5 };
const HX = 150, HY = 300, CX = 430, CB = 450;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Қайнап тұрған судағы металл үлгі, калориметр және термометр', metal: 'Металл', drop: 'Калориметрге салу', again: 'Жаңа тәжірибе', e1: 'Бастапқы температура t₁', e2: 'Орныққан температура θ', zoom: 'Ұлғайтқыш', need: 'Екі мәнді де енгізіңіз.', wait: 'Температура әлі өзгеріп жатыр. Күтіңіз.', drop1: 'Алдымен үлгіні калориметрге салыңыз.', ok: 'Дұрыс!', bad: (a: string, b: string) => `Тексеріңіз: t₁ = ${a} °C, θ = ${b} °C.`, boil: 'қайнаған су, 100 °C', cal: 'калориметр', col: { n: '№', m: 'Металл', M: 'M, г/моль', t1: 't₁, °C', th: 'θ, °C', c: 'c, Дж/(кг·К)', C: 'C = cM, Дж/(моль·К)', ch: 'Тексеру' }, chart: 'Мольдік жылусыйымдылық және 3R' },
      { scene: 'A metal sample in boiling water, a calorimeter and a thermometer', metal: 'Metal', drop: 'Drop into the calorimeter', again: 'New run', e1: 'Starting temperature t₁', e2: 'Final temperature θ', zoom: 'Magnifier', need: 'Type in both values.', wait: 'The temperature is still changing. Wait.', drop1: 'First drop the sample into the calorimeter.', ok: 'Correct!', bad: (a: string, b: string) => `Check: t₁ = ${a} °C, θ = ${b} °C.`, boil: 'boiling water, 100 °C', cal: 'calorimeter', col: { n: 'No.', m: 'Metal', M: 'M, g/mol', t1: 't₁, °C', th: 'θ, °C', c: 'c, J/(kg·K)', C: 'C = cM, J/(mol·K)', ch: 'Check' }, chart: 'Molar heat capacity and 3R' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, t1 = 20, theta = 20, Tw = 20, p = 0, dropped = false, run = 0;
    const m = () => METALS[mi];
    const fresh = () => {
      t1 = Math.round(kit.rand(17, 22) * 5) / 5;
      theta = finalTemp(specific(m().C, m().M), M_SAMPLE, T_HOT, t1);
      Tw = t1; p = 0; dropped = false; run++; e1.clear(); e2.clear();
      c.msg.say(c.t('Бастапқы температураны оқып, үлгіні калориметрге салыңыз.', 'Read the starting temperature, then drop the sample in.'));
    };
    const settled = () => dropped && p >= 1 && Math.abs(Tw - theta) < 0.02;
    const mS = c.select<string>({ label: S.metal, options: METALS.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { mi = Number(v); fresh(); } });
    const dropB = c.button(S.drop, () => { if (!dropped) { dropped = true; const id = run; kit.tween(1200, (k) => { if (id === run) p = k; }); } });
    const newB = c.button(S.again, () => fresh(), 'ghost');
    const e1 = c.entry({ label: S.e1, unit: '°C' }), e2 = c.entry({ label: S.e2, unit: '°C' });
    type Row = { m: number; t1: number; th: number; c: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!dropped) { c.msg.say(S.drop1); return; }
      if (!settled()) { c.msg.say(S.wait); return; }
      const a = e1.read(), b = e2.read();
      if (a === null || b === null) { c.msg.say(S.need); return; }
      const ok = A.readOk(a, t1, TH.minor) && A.readOk(b, theta, TH.minor);
      const cc = b > a && b < T_HOT ? specificFrom(a, b) : 0;
      table.add({ m: mi, t1: a, th: b, c: cc, ok });
      dots.points.push([m().M, molar(cc, m().M)]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t1, 1), c.n(theta, 1)));
      c.result({ metal: m().id, t1_C: a, theta_C: b, c: cc, C: molar(cc, m().M) });
    }, 'pri');
    c.panel(c.group('', mS.el, c.acts(dropB, newB)), c.group('', e1.el, e2.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => METALS[r.m][c.lang] },
      { head: S.col.M, cell: (r) => c.n(METALS[r.m].M, 1) },
      { head: S.col.t1, cell: (r) => c.n(r.t1, 1) },
      { head: S.col.th, cell: (r) => c.n(r.th, 1) },
      { head: S.col.c, cell: (r) => c.n(r.c, 0) },
      { head: S.col.C, cell: (r) => c.n(molar(r.c, METALS[r.m].M), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('M, г/моль', 'M, g/mol'), yLabel: c.t('C, Дж/(моль·К)', 'C, J/(mol·K)'), x: [0, 220], y: [0, 40], legend: true });
    chart.add({ name: '3R', color: D.mute, points: [[0, 3 * R], [220, 3 * R]], dash: [6, 4] });
    const dots = chart.add({ name: c.t('өлшеу', 'measured'), color: D.red, points: [], dots: true });

    c.view3d(() => ({ met: m(), t1, theta, Tw, p, dropped }));
    c.loop((dt, T) => {
      if (dropped && p >= 1) Tw += (theta - Tw) * Math.min(1, dt * 0.9);
      if (dropped && p >= 1 && Math.abs(Tw - theta) < 0.02 && Tw !== theta) { Tw = theta; c.msg.say(c.t('Температура орнықты. θ мәнін оқыңыз.', 'The temperature is steady. Read θ.')); }
      st.begin();
      // boiling water on a hot plate
      A.hotplate(ctx, HX, 420, 150, true, T);
      A.beaker(ctx, HX, 420, 110, 130, 100, A.waterColor(100));
      A.bubbles(ctx, HX - 50, HX + 50, 320, 416, T, 0.8);
      A.steam(ctx, HX, 286, T, 0.8, 70);
      kit.txt(ctx, S.boil, HX, 456, { size: 12, color: D.mute });
      // stand with the thread
      kit.box(ctx, 40, 60, 8, 380, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 40, 60, 400, 8, '#c3c7cf', D.metalDark, 2);
      const sx = kit.lerp(HX, CX - 30, p), sy = kit.lerp(HY + 60, CB - 60, p) - Math.sin(p * Math.PI) * 220;
      kit.line(ctx, sx, 68, sx, sy - 16, '#555', 1.2);
      kit.box(ctx, sx - 16, sy - 16, 32, 32, m().color, D.metalDark, 3);
      // calorimeter with its thermometer
      A.calorimeter(ctx, CX, CB, 120, 140, 96, A.waterColor(Tw), false);
      kit.txt(ctx, S.cal, CX, CB + 18, { size: 12, color: D.mute });
      const th = { x: CX + 34, top: 90, bottom: 380, t: Tw, ...TH };
      A.thermometer(ctx, th);
      QI.thermoZoomN(ctx, th, [690, 20, 190, 260], S.zoom, 1, 0, c.lang);
      kit.txt(ctx, `m = ${c.n(M_SAMPLE * 1000, 0)} ${c.t('г', 'g')}`, 700, 320, { size: 13, align: 'left' });
      kit.txt(ctx, `${c.t('су', 'water')}: ${c.n(M_WATER * 1000, 0)} ${c.t('г', 'g')}`, 700, 344, { size: 13, align: 'left' });
      kit.txt(ctx, `${c.t('ыдыс (Al)', 'cup (Al)')}: ${c.n(M_CUP * 1000, 0)} ${c.t('г', 'g')}`, 700, 368, { size: 13, align: 'left' });
      kit.txt(ctx, `M = ${c.n(m().M, 2)} ${c.t('г/моль', 'g/mol')}`, 700, 392, { size: 13, align: 'left', color: D.ac });
    });
    fresh();
  },
});
