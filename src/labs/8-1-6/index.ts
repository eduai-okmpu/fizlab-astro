/** 8.1-6 Conduction along four rods with wax-held pins, convection in two beakers, radiation absorbed by three cans. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { RODS, CANS, PINS, WAX, ROD_L, T_AIR, diffusivity, lossRate, rodStep, rodAt, waterLayers, canRate } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жылу берілудің үш түрін — жылуөткізгіштікті, конвекцияны және сәуле шығаруды бақылап, салыстыру.',
    equipment: ['Мыс, алюминий, болат және шыны стерженьдер, балауызбен бекітілген түйреуіштер', 'Жанарғы', 'Суы бар екі стақан, бояу түйіршіктері', 'Шам', 'Қара, ақ және жылтыр құтылар', 'Термометрлер', 'Секундомер'],
    theory: [
      'Жылуөткізгіштік — жылудың дененің ыстық бөлігінен суық бөлігіне бөлшектердің соқтығысуы арқылы берілуі. Металдар жылуды жақсы, шыны, ағаш, ауа нашар өткізеді.',
      'Конвекция — сұйық пен газда жылудың заттың өз ағынымен тасымалдануы. Жылы сұйықтың тығыздығы аз, сондықтан ол жоғары көтеріледі. Ыдысты төменнен қыздыру керек.',
      'Сәуле шығару — жылудың электромагниттік толқындармен берілуі. Ол вакуумда да жүреді. Қара беттер сәулені жақсы жұтады, ақ және жылтыр беттер шағылдырады.',
      'Жылуөткізгіштік жылдамдығын $a = k/{ρ c}$ шамасы сипаттайды: $k$ — жылуөткізгіштік коэффициенті, $ρ$ — тығыздық, $c$ — меншікті жылусыйымдылық.',
    ],
    steps: [
      '«Жылуөткізгіштік» режимінде «Бастау» батырмасын басыңыз. Түйреуіштер қай стерженьнен бұрын түсетінін бақылаңыз.',
      'Уақыт өткенде «Кестеге жазу» батырмасын басып, әр стерженьнен түскен түйреуіш санын жазыңыз.',
      '«Конвекция» режимінде төменнен және жоғарыдан қыздырылған суды салыстырыңыз: бояудың қозғалысын және жоғарғы, төменгі термометрлерді бақылаңыз.',
      '«Сәуле шығару» режимінде үш құтыдағы судың температурасын салыстырыңыз.',
    ],
    questions: [
      'Қай заттың жылуөткізгіштігі ең үлкен, қайсысының ең кіші?',
      'Неге жоғарыдан қыздырылған ыдыстағы су төменде суық күйінде қалды?',
      'Неге жазда ақ киім кию жайлы? Термостың қабырғасы неге жылтыр?',
      'Күннің жылуы Жерге қай тәсілмен жетеді?',
    ],
  },
  en: {
    aim: 'To observe and compare the three kinds of heat transfer: conduction, convection and radiation.',
    equipment: ['Copper, aluminium, steel and glass rods with pins held by wax', 'A burner', 'Two beakers of water, dye crystals', 'A lamp', 'Black, white and shiny cans', 'Thermometers', 'A stopwatch'],
    theory: [
      'Conduction is heat passing from the hot part of a body to the cold part through collisions of its particles. Metals conduct heat well; glass, wood and air conduct it poorly.',
      'Convection is heat carried by the flow of a liquid or gas itself. Warm liquid is less dense, so it rises. A vessel has to be heated from below.',
      'Radiation is heat carried by electromagnetic waves. It works even in a vacuum. Black surfaces absorb radiation well; white and shiny surfaces reflect it.',
      'How fast heat spreads by conduction is described by $a = k/{ρ c}$, where $k$ is the thermal conductivity, $ρ$ the density and $c$ the specific heat capacity.',
    ],
    steps: [
      'In "Conduction" mode press "Start". Watch which rod drops its pins first.',
      'After a while press "Record" to note how many pins have dropped from each rod.',
      'In "Convection" mode compare water heated from below and from above: watch the dye and the top and bottom thermometers.',
      'In "Radiation" mode compare the water temperature in the three cans.',
    ],
    questions: [
      'Which material conducts heat best and which worst?',
      'Why did the water at the bottom stay cold when the beaker was heated from above?',
      'Why are white clothes comfortable in summer? Why is the wall of a vacuum flask shiny?',
      'How does the heat of the Sun reach the Earth?',
    ],
  },
};

type Mode = 'cond' | 'conv' | 'rad';
const W = 900, H = 460, FLOOR = 440, X0 = 140, PXM = 3000;
const SPEED: Record<Mode, number> = { cond: 10, conv: 10, rad: 60 };
const TMAX: Record<Mode, number> = { cond: 600, conv: 600, rad: 3600 };
const heatCol = (T: number, base: string) => (T < 30 ? base : `rgba(214,69,53,${kit.clamp((T - 30) / 200, 0.15, 1)})`);

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Жылу берілу түрлері: стерженьдер, суы бар стақандар немесе шам мен құтылар', mode: 'Режим', modes: { cond: 'Жылуөткізгіштік', conv: 'Конвекция', rad: 'Сәуле шығару' }, start: 'Бастау', pause: 'Тоқтату', below: 'Төменнен қыздыру', above: 'Жоғарыдан қыздыру', top: 'жоғары', bot: 'төмен', pins: 'түйреуіш', col: { n: '№', m: 'Режим', tau: 'τ, с', r: 'Нәтиже' }, chart: 'Температураның уақытқа тәуелділігі (жылуөткізгіштікте — жалыннан 6 см қашықтықта)', s: 'с', ready: 'Режимді таңдап, «Бастау» батырмасын басыңыз.', lamp: 'Шам' },
      { scene: 'Kinds of heat transfer: rods, beakers of water, or a lamp and cans', mode: 'Mode', modes: { cond: 'Conduction', conv: 'Convection', rad: 'Radiation' }, start: 'Start', pause: 'Pause', below: 'Heated from below', above: 'Heated from above', top: 'top', bot: 'bottom', pins: 'pins', col: { n: 'No.', m: 'Mode', tau: 'τ, s', r: 'Result' }, chart: 'Temperature against time (for conduction: 6 cm from the flame)', s: 's', ready: 'Choose a mode and press "Start".', lamp: 'Lamp' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Mode = 'cond', run = false, tau = 0, sample = 0;
    let rods: number[][] = [], fallen: number[][] = [], fallY: number[][] = [], layers: [number, number][] = [], cans: number[] = [];
    const dye = Array.from({ length: 70 }, (_, i) => ({ u: (i * 0.618) % 1, v: (i * 0.377) % 1, s: 0.4 + (i % 7) * 0.08 }));
    const reset = () => {
      run = false; tau = 0; sample = 0;
      rods = RODS.map(() => new Array(41).fill(T_AIR)); fallen = RODS.map(() => PINS.map(() => -1)); fallY = RODS.map(() => PINS.map(() => 0));
      layers = [[T_AIR, T_AIR], [T_AIR, T_AIR]]; cans = CANS.map(() => T_AIR);
      for (const s of curves) s.points.length = 0;
      for (const s of curves) chart.remove(s);
      curves.length = 0;
      const names = mode === 'cond' ? RODS.map((r) => r[c.lang]) : mode === 'conv' ? [`${S.below}, ${S.top}`, `${S.below}, ${S.bot}`, `${S.above}, ${S.top}`, `${S.above}, ${S.bot}`] : CANS.map((k) => k[c.lang]);
      const cols = ['#c7794a', '#2f6fdf', '#62656f', '#2f8a4a'];
      names.forEach((n, i) => curves.push(chart.add({ name: n, color: cols[i], points: [] })));
      chart.setY(mode === 'rad' ? 15 : 0, mode === 'cond' ? 300 : mode === 'conv' ? 100 : 35);
      chart.setX(0, TMAX[mode]);
      sync(); c.msg.say(S.ready);
    };
    const mSel = c.select<Mode>({ label: S.mode, options: (['cond', 'conv', 'rad'] as Mode[]).map((m) => ({ value: m, text: S.modes[m] })), value: 'cond', onChange: (v) => { mode = v; reset(); } });
    const runB = c.button(S.start, () => { if (tau < TMAX[mode]) { run = !run; sync(); } });
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    type Row = { m: Mode; tau: number; r: string };
    const deg = (v: number) => `${c.n(v, 1)} °C`;
    const summary = (): string => mode === 'cond'
      ? RODS.map((r, i) => `${r[c.lang]}: ${fallen[i].filter((f) => f >= 0).length}`).join('; ') + ` (${S.pins})`
      : mode === 'conv' ? [S.below, S.above].map((n, i) => `${n}: ${S.top} ${deg(layers[i][0])}, ${S.bot} ${deg(layers[i][1])}`).join('; ')
        : CANS.map((k, i) => `${k[c.lang]} ${deg(cans[i])}`).join('; ');
    const recB = c.button(c.w.record, () => { table.add({ m: mode, tau, r: summary() }); c.result({ mode, tau_s: Math.round(tau), result: summary() }); }, 'pri');
    const sync = () => { runB.textContent = run ? S.pause : S.start; };
    c.panel(c.group('', mSel.el, c.acts(runB, resB)), c.group('', c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => S.modes[r.m] },
      { head: S.col.tau, cell: (r) => c.n(r.tau, 0) },
      { head: S.col.r, cell: (r) => r.r },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('τ, с', 'τ, s'), yLabel: 't, °C', x: [0, 600], y: [0, 300], legend: true });
    const curves: kit.Series[] = [];

    const step = (dt: number) => {
      tau += dt;
      if (mode === 'cond') RODS.forEach((r, i) => {
        rodStep(rods[i], diffusivity(r.k, r.rho, r.c), lossRate(r.rho, r.c), dt);
        PINS.forEach((x, j) => { if (fallen[i][j] < 0 && rodAt(rods[i], x) >= WAX) fallen[i][j] = tau; });
      });
      else if (mode === 'conv') layers = layers.map((l, i) => waterLayers(l[0], l[1], 100, i ? 'above' : 'below', 0.25, dt));
      else cans = cans.map((T, i) => T + canRate(CANS[i].a, T) * dt);
    };
    const record = () => {
      const v = mode === 'cond' ? rods.map((T) => rodAt(T, 0.06)) : mode === 'conv' ? [layers[0][0], layers[0][1], layers[1][0], layers[1][1]] : cans;
      v.forEach((y, i) => curves[i].points.push([tau, y])); chart.draw();
    };
    const drawCond = (T: number, dt: number) => {
      kit.box(ctx, 60, 390, 70, 40, '#9aa1ad', D.metalDark, 4);
      kit.box(ctx, 88, 130, 14, 262, '#b9bec7', D.metalDark, 3);
      RODS.forEach((r, i) => {
        const y = 110 + i * 70, temps = rods[i];
        A.flame(ctx, 95, y + 16, 46, T + i, 14);
        for (let k = 0; k < temps.length - 1; k++) { const x = X0 + (k / (temps.length - 1)) * ROD_L * PXM; ctx.fillStyle = heatCol(temps[k], r.color); ctx.fillRect(x, y - 5, (ROD_L * PXM) / (temps.length - 1) + 0.5, 10); }
        ctx.strokeStyle = D.metalDark; ctx.lineWidth = 1; ctx.strokeRect(X0 - 40, y - 5, ROD_L * PXM + 40, 10);
        kit.txt(ctx, r[c.lang], X0 + ROD_L * PXM + 14, y, { size: 13, align: 'left', weight: 600 });
        PINS.forEach((x, j) => {
          const px = X0 + x * PXM;
          if (fallen[i][j] < 0) { kit.circle(ctx, px, y + 8, 5, '#f3e2a2', '#c9b46a', 1); kit.line(ctx, px, y + 10, px, y + 38, D.metalDark, 2); return; }
          fallY[i][j] = Math.min(FLOOR - 4 - (y + 38), fallY[i][j] + dt * 260);
          kit.line(ctx, px, y + 10 + fallY[i][j], px, y + 38 + fallY[i][j], D.metalDark, 2);
        });
      });
      kit.txt(ctx, `τ = ${c.n(tau, 0)} ${S.s}`, 760, 50, { size: 15, weight: 600 });
    };
    const drawConv = (T: number) => {
      [0, 1].forEach((i) => {
        const x = 230 + i * 420, bottom = 360, w = 200, h = 220, top = bottom - 190;
        const [tt, tb] = layers[i];
        const g = ctx.createLinearGradient(0, top, 0, bottom); g.addColorStop(0, A.waterColor(tt, 0.75)); g.addColorStop(1, A.waterColor(tb, 0.75));
        ctx.fillStyle = g; ctx.fillRect(x - w / 2, top, w, bottom - top);
        A.beaker(ctx, x, bottom, w, h, 0);
        for (const p of dye) {
          let px: number, py: number;
          if (i === 0) { const a = p.u * Math.PI * 2 + T * p.s * (run ? 1 : 0.05), rx = 0.36 * p.s + 0.04, ry = 0.38 * p.s + 0.05; px = x - w * 0.18 + Math.cos(a) * w * rx; py = (top + bottom) / 2 - Math.sin(a) * (bottom - top) * ry; }
          else { px = x - w / 2 + 10 + p.u * (w - 20) + 4 * Math.sin(T * p.s + p.v * 9); py = top + 6 + p.v * 46 * (0.6 + 0.4 * Math.sin(T * 0.3 + p.u)); }
          kit.circle(ctx, px, py, 2.6, 'rgba(122,79,194,0.75)', null);
        }
        if (i === 0) { A.stand(ctx, x, bottom, 210, FLOOR); kit.box(ctx, x - 75, 412, 30, 28, '#9aa1ad', D.metalDark, 3); if (run) A.flame(ctx, x - 60, 412, 44, T, 11); }
        else { ctx.strokeStyle = run ? D.red : D.metalDark; ctx.lineWidth = 3; ctx.beginPath(); for (let k = 0; k <= 50; k++) { const xx = x - 60 + k * 2.4, yy = top + 18 + 6 * Math.sin(k * 0.9); k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); kit.line(ctx, x - 60, top + 18, x - 60, top - 60, D.metalDark, 3); kit.box(ctx, x - w / 2, bottom, w, FLOOR - bottom, '#e9ebf0', D.line, 2); }
        A.thermometer(ctx, { x: x + 70, top: top - 70, bottom: top + 10, t: tt, min: 0, max: 100, minor: 5, major: 50, unit: '' });
        A.thermometer(ctx, { x: x + 30, top: bottom - 150, bottom: bottom - 40, t: tb, min: 0, max: 100, minor: 5, major: 50, unit: '' });
        kit.txt(ctx, `${S.top}: ${deg(tt)}`, x - w / 2 - 8, top - 62, { size: 12, align: 'left', bg: 'rgba(255,255,255,0.8)' });
        kit.txt(ctx, `${S.bot}: ${deg(tb)}`, x - w / 2 - 8, top - 44, { size: 12, align: 'left', bg: 'rgba(255,255,255,0.8)' });
        kit.txt(ctx, i ? S.above : S.below, x, 40, { size: 14, weight: 600 });
      });
    };
    const drawRad = (T: number) => {
      const L = { x: 450, y: 110 };
      kit.circle(ctx, L.x, L.y, 26, run ? '#ffe8a3' : '#f2f3f6', D.line, 1.5);
      kit.box(ctx, L.x - 10, L.y - 50, 20, 24, D.metal, D.metalDark, 2);
      kit.txt(ctx, S.lamp, L.x, L.y - 64, { size: 13, color: D.mute });
      CANS.forEach((k, i) => {
        const a = (Math.PI / 180) * (150 - i * 60), x = L.x + 250 * Math.cos(a), y = L.y + 230 * Math.sin(a) + 20;
        if (run) for (let r = 0; r < 3; r++) { const f = ((T * 0.6 + r / 3) % 1); kit.arrow(ctx, L.x + (x - L.x) * (0.15 + 0.5 * f), L.y + (y - 40 - L.y) * (0.15 + 0.5 * f), L.x + (x - L.x) * (0.25 + 0.5 * f), L.y + (y - 40 - L.y) * (0.25 + 0.5 * f), 'rgba(217,130,43,0.7)', 2, 8); }
        kit.box(ctx, x - 32, y - 40, 64, 90, k.color, D.line, 4);
        if (k.id === 'shiny') { ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(x - 20, y - 36, 8, 82); }
        A.thermometer(ctx, { x: x + 14, top: y - 120, bottom: y + 10, t: cans[i], min: 10, max: 40, minor: 1, major: 10, unit: '' });
        kit.txt(ctx, `${k[c.lang]}: ${deg(cans[i])}`, x, y + 70, { size: 13, weight: 600, bg: 'rgba(255,255,255,0.85)' });
      });
      kit.txt(ctx, `τ = ${c.n(tau / 60, 1)} ${c.t('мин', 'min')}`, 780, 40, { size: 15, weight: 600 });
    };
    c.loop((dt, T) => {
      if (run) {
        const d = Math.min(dt * SPEED[mode], TMAX[mode] - tau);
        step(d); sample += d;
        if (sample >= TMAX[mode] / 120) { sample = 0; record(); }
        if (tau >= TMAX[mode] - 1e-6) { run = false; sync(); }
      }
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      if (mode === 'cond') drawCond(T, dt); else if (mode === 'conv') drawConv(T); else drawRad(T);
    });
    reset();
  },
});
