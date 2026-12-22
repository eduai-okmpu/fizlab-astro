/** 8.1-6 Conduction along four rods with wax-held pins, convection in two beakers, radiation absorbed by three cans. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { RODS, CANS, PINS, WAX, ROD_L, T_AIR, diffusivity, lossRate, rodStep, rodAt, waterLayers, canRate } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жылу берілудің үш түрін — жылуөткізгіштікті, конвекцияны және сәуле шығаруды бақылап, салыстыру.',
    equipment: ['Мыс, алюминий, болат және шыны стерженьдер, балауызбен бекітілген түйреуіштер', 'Жанарғы қыздыратын металл блок', 'Суы бар екі стақан, бояу түйіршіктері', 'Шам', 'Қара, ақ және жылтыр құтылар', 'Термометрлер', 'Секундомер'],
    theory: [
      'Жылуөткізгіштік — жылудың дененің ыстық бөлігінен суық бөлігіне бөлшектердің соқтығысуы арқылы берілуі. Металдар жылуды жақсы, шыны, ағаш, ауа нашар өткізеді.',
      'Конвекция — сұйық пен газда жылудың заттың өз ағынымен тасымалдануы. Жылы сұйықтың тығыздығы аз, сондықтан ол жоғары көтеріледі. Ыдысты төменнен қыздыру керек.',
      'Сәуле шығару — жылудың электромагниттік толқындармен берілуі. Ол вакуумда да жүреді. Қара беттер сәулені жақсы жұтады, ақ және жылтыр беттер шағылдырады.',
      'Жылуөткізгіштік жылдамдығын $a = k/{ρ c}$ шамасы сипаттайды: $k$ — жылуөткізгіштік коэффициенті, $ρ$ — тығыздық, $c$ — меншікті жылусыйымдылық.',
    ],
    steps: [
      '«Жылуөткізгіштік» режимінде «Бастау» батырмасын басыңыз. Стерженьдердің ұштары ыстық блокта. Түйреуіштер қай стерженьнен бұрын түсетінін бақылаңыз.',
      'Әр түйреуіштің түскен уақыты секундомер бойынша графикке түседі. Тәжірибе біткенде «Кестеге жазу» батырмасын басып, әр стерженьнің түйреуіштері қашан түскенін жазыңыз.',
      '«Конвекция» режимінде төменнен және жоғарыдан қыздырылған суды салыстырыңыз: бояудың қозғалысын және жоғарғы, төменгі термометрлерді бақылаңыз.',
      '«Сәуле шығару» режимінде үш құтыдағы судың температурасын салыстырыңыз.',
    ],
    questions: [
      'Кестедегі уақыттар бойынша қай заттың жылуөткізгіштігі ең үлкен, қайсысының ең кіші? $6$ см-дегі түйреуіш мыс пен болатта қанша секундта түсті?',
      'Неге жоғарыдан қыздырылған ыдыстағы су төменде суық күйінде қалды?',
      'Неге жазда ақ киім кию жайлы? Термостың қабырғасы неге жылтыр?',
      'Күннің жылуы Жерге қай тәсілмен жетеді?',
    ],
  },
  en: {
    aim: 'To observe and compare the three kinds of heat transfer: conduction, convection and radiation.',
    equipment: ['Copper, aluminium, steel and glass rods with pins held by wax', 'A metal block heated by a burner', 'Two beakers of water, dye crystals', 'A lamp', 'Black, white and shiny cans', 'Thermometers', 'A stopwatch'],
    theory: [
      'Conduction is heat passing from the hot part of a body to the cold part through collisions of its particles. Metals conduct heat well; glass, wood and air conduct it poorly.',
      'Convection is heat carried by the flow of a liquid or gas itself. Warm liquid is less dense, so it rises. A vessel has to be heated from below.',
      'Radiation is heat carried by electromagnetic waves. It works even in a vacuum. Black surfaces absorb radiation well; white and shiny surfaces reflect it.',
      'How fast heat spreads by conduction is described by $a = k/{ρ c}$, where $k$ is the thermal conductivity, $ρ$ the density and $c$ the specific heat capacity.',
    ],
    steps: [
      'In "Conduction" mode press "Start". The ends of the rods sit in the hot block. Watch which rod drops its pins first.',
      'The time each pin drops, read from the stopwatch, goes onto the graph. When the run is over, press "Record in the table" to note when the pins of each rod dropped.',
      'In "Convection" mode compare water heated from below and from above: watch the dye and the top and bottom thermometers.',
      'In "Radiation" mode compare the water temperature in the three cans.',
    ],
    questions: [
      'From the times in your table, which material conducts heat best and which worst? How many seconds did the pin at $6$ cm take on copper and on steel?',
      'Why did the water at the bottom stay cold when the beaker was heated from above?',
      'Why are white clothes comfortable in summer? Why is the wall of a vacuum flask shiny?',
      'How does the heat of the Sun reach the Earth?',
    ],
  },
};

type Mode = 'cond' | 'conv' | 'rad';
const W = 900, H = 460, FLOOR = 440, X0 = 126, PXM = 3000;
const SPEED: Record<Mode, number> = { cond: 10, conv: 10, rad: 60 };
const TMAX: Record<Mode, number> = { cond: 600, conv: 600, rad: 3600 };
const ROD_COLS = ['#c7794a', '#2f6fdf', '#62656f', '#2f8a4a'];
const heatCol = (T: number, base: string) => (T < 30 ? base : `rgba(214,69,53,${kit.clamp((T - 30) / 200, 0.15, 1)})`);

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Жылу берілу түрлері: ыстық блоктағы стерженьдер, суы бар стақандар немесе шам мен құтылар', mode: 'Режим', modes: { cond: 'Жылуөткізгіштік', conv: 'Конвекция', rad: 'Сәуле шығару' }, start: 'Бастау', pause: 'Тоқтату', below: 'Төменнен қыздыру', above: 'Жоғарыдан қыздыру', top: 'жоғары', bot: 'төмен', col: { n: '№', m: 'Режим', tau: 'τ, с', r: 'Нәтиже' }, chartX: 'Түйреуіштің түсу уақыты (жылуөткізгіштік)', chartT: 'Температураның уақытқа тәуелділігі (конвекция, сәуле шығару)', s: 'с', min: 'мин', ready: 'Режимді таңдап, «Бастау» батырмасын басыңыз.', lamp: 'Шам', block: 'ыстық блок', sw: 'Секундомер', cm: 'см', none: 'түспеді', burner: 'жанарғы', heater: 'қыздырғыш', cards: 'Термометрлердің көрсетулері' },
      { scene: 'Kinds of heat transfer: rods in a hot block, beakers of water, or a lamp and cans', mode: 'Mode', modes: { cond: 'Conduction', conv: 'Convection', rad: 'Radiation' }, start: 'Start', pause: 'Pause', below: 'Heated from below', above: 'Heated from above', top: 'top', bot: 'bottom', col: { n: 'No.', m: 'Mode', tau: 'τ, s', r: 'Result' }, chartX: 'When the pins dropped (conduction)', chartT: 'Temperature against time (convection, radiation)', s: 's', min: 'min', ready: 'Choose a mode and press "Start".', lamp: 'Lamp', block: 'hot block', sw: 'Stopwatch', cm: 'cm', none: 'still on', burner: 'burner', heater: 'heater', cards: 'Thermometer readings' },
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
      for (const s2 of pinDots) s2.points.length = 0;
      for (const s2 of curves) chart.remove(s2);
      curves.length = 0;
      if (mode !== 'cond') {
        const names = mode === 'conv' ? [`${S.below}, ${S.top}`, `${S.below}, ${S.bot}`, `${S.above}, ${S.top}`, `${S.above}, ${S.bot}`] : CANS.map((k) => k[c.lang]);
        names.forEach((n, i) => curves.push(chart.add({ name: n, color: ROD_COLS[i], points: [] })));
        chart.setY(mode === 'rad' ? 15 : 0, mode === 'conv' ? 100 : 35);
        chart.setX(0, TMAX[mode] / (mode === 'rad' ? 60 : 1));
      }
      pinChart.draw(); chart.draw(); sync(); c.msg.say(S.ready);
    };
    const mSel = c.select<Mode>({ label: S.mode, options: (['cond', 'conv', 'rad'] as Mode[]).map((m) => ({ value: m, text: S.modes[m] })), value: 'cond', onChange: (v) => { mode = v; reset(); } });
    const runB = c.button(S.start, () => { if (tau < TMAX[mode]) { run = !run; sync(); } });
    const resB = c.button(c.w.reset, () => reset(), 'ghost');
    type Row = { m: Mode; tau: number; r: string };
    const deg = (v: number) => `${c.n(v, 1)} °C`;
    const rows = (): string[] => mode === 'cond'
      ? RODS.map((r, i) => `${r[c.lang]}: ` + PINS.map((x, j) => `${c.n(x * 100, 0)} ${S.cm} → ${fallen[i][j] >= 0 ? `${c.n(fallen[i][j], 0)} ${S.s}` : S.none}`).join('; '))
      : mode === 'conv' ? [S.below, S.above].map((n, i) => `${n}: ${S.top} ${deg(layers[i][0])}, ${S.bot} ${deg(layers[i][1])}`)
        : [CANS.map((k, i) => `${k[c.lang]} ${deg(cans[i])}`).join('; ')];
    const recB = c.button(c.w.record, () => { for (const r of rows()) table.add({ m: mode, tau, r }); c.result({ mode, tau_s: Math.round(tau), result: rows().join(' | ') }); }, 'pri');
    const sync = () => { runB.textContent = run ? S.pause : S.start; runB.setAttribute('aria-pressed', String(run)); };
    c.panel(c.group('', mSel.el, c.acts(runB, resB)), c.group('', c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => S.modes[r.m] },
      { head: S.col.tau, cell: (r) => c.n(r.tau, 0) },
      { head: S.col.r, cell: (r) => r.r },
    ]);
    const pinChart = c.chart({ title: S.chartX, xLabel: c.t('x, см', 'x, cm'), yLabel: c.t('τ, с', 'τ, s'), x: [0, 16], y: [0, 300], autoY: true, legend: true });
    const pinDots = RODS.map((r, i) => pinChart.add({ name: r[c.lang], color: ROD_COLS[i], points: [], dots: true }));
    const chart = c.chart({ title: S.chartT, xLabel: c.t('τ, с (сәуле: мин)', 'τ, s (radiation: min)'), yLabel: 't, °C', x: [0, 600], y: [0, 100], legend: true });
    const curves: kit.Series[] = [];

    const step = (dt: number) => {
      tau += dt;
      if (mode === 'cond') RODS.forEach((r, i) => {
        rodStep(rods[i], diffusivity(r.k, r.rho, r.c), lossRate(r.rho, r.c), dt);
        PINS.forEach((x, j) => { if (fallen[i][j] < 0 && rodAt(rods[i], x) >= WAX) { fallen[i][j] = tau; pinDots[i].points.push([x * 100, tau]); pinChart.draw(); } });
      });
      else if (mode === 'conv') layers = layers.map((l, i) => waterLayers(l[0], l[1], 100, i ? 'above' : 'below', 0.25, dt));
      else cans = cans.map((T, i) => T + canRate(CANS[i].a, T) * dt);
    };
    const sampleT = () => {
      const v = mode === 'conv' ? [layers[0][0], layers[0][1], layers[1][0], layers[1][1]] : cans;
      v.forEach((y, i) => curves[i].points.push([mode === 'rad' ? tau / 60 : tau, y])); chart.draw();
    };
    const clock = (x: number, y: number, text: string) => {
      kit.box(ctx, x, y, 150, 74, '#e9eaee', D.line, 8);
      kit.txt(ctx, S.sw, x + 75, y + 13, { size: 11, color: D.mute });
      kit.box(ctx, x + 12, y + 24, 126, 38, '#dfe8d8', D.line, 4);
      kit.txt(ctx, text, x + 75, y + 44, { size: 22, weight: 600, color: run ? '#8a2a1f' : '#1f3b2a' });
    };
    const mmss = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
    const drawCond = (T: number, dt: number) => {
      // the hot block and the burner under it
      const g = ctx.createLinearGradient(0, 356, 0, 80); g.addColorStop(0, '#e2502c'); g.addColorStop(1, '#f0a35a');
      ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(70, 80, 52, 276, 5); ctx.fill(); ctx.strokeStyle = D.metalDark; ctx.lineWidth = 1.6; ctx.stroke();
      kit.txt(ctx, S.block, 8, 66, { size: 11, color: D.mute, align: 'left' });
      kit.box(ctx, 66, FLOOR - 40, 60, 40, '#9aa1ad', D.metalDark, 4);
      kit.box(ctx, 88, FLOOR - 56, 16, 16, D.metalDark, null, 2);
      A.flame(ctx, 96, FLOOR - 56, 34, T, 11);
      kit.txt(ctx, S.burner, 96, FLOOR - 20, { size: 11, color: '#fff' });
      // a centimetre scale above the rods
      kit.scale(ctx, { x: X0, y: 78, from: 0, to: 20, px: PXM / 100, minor: 1, major: 3, side: 1, tick: 8, size: 10 });
      kit.txt(ctx, S.cm, X0 - 8, 60, { size: 10, color: D.mute, align: 'right' });
      RODS.forEach((r, i) => {
        const y = 120 + i * 70, temps = rods[i], seg = (ROD_L * PXM) / (temps.length - 1);
        for (let k = 0; k < temps.length - 1; k++) { ctx.fillStyle = heatCol(temps[k], r.color); ctx.fillRect(X0 + k * seg, y - 5, seg + 0.5, 10); }
        ctx.strokeStyle = D.metalDark; ctx.lineWidth = 1; ctx.strokeRect(X0 - 10, y - 5, ROD_L * PXM + 10, 10);
        kit.txt(ctx, r[c.lang], X0 + ROD_L * PXM + 14, y, { size: 13, align: 'left', weight: 600, color: ROD_COLS[i] });
        PINS.forEach((x, j) => {
          const px = X0 + x * PXM;
          if (fallen[i][j] < 0) { kit.circle(ctx, px, y + 8, 5, '#f3e2a2', '#c9b46a', 1); kit.line(ctx, px, y + 11, px, y + 36, D.metalDark, 2); return; }
          const drop = FLOOR - 3 - (y + 11);
          fallY[i][j] = Math.min(drop, fallY[i][j] + dt * 320);
          const yy = y + 11 + fallY[i][j];
          if (fallY[i][j] >= drop) kit.line(ctx, px - 12 + i * 4, FLOOR - 3, px + 12 + i * 4, FLOOR - 4, ROD_COLS[i], 2.4);
          else kit.line(ctx, px, yy, px, yy + 25, D.metalDark, 2);
        });
      });
      clock(740, 4, mmss(tau));
    };
    const drawConv = (T: number) => {
      [0, 1].forEach((i) => {
        const x = 220 + i * 440, bottom = 350, w = 200, h = 230, top = bottom - 200;
        const [tt, tb] = layers[i];
        const g = ctx.createLinearGradient(0, top, 0, bottom); g.addColorStop(0, A.waterColor(tt, 0.75)); g.addColorStop(1, A.waterColor(tb, 0.75));
        ctx.fillStyle = g; ctx.fillRect(x - w / 2, top, w, bottom - top);
        for (const p of dye) {
          let px: number, py: number;
          if (i === 0) { const a = p.u * Math.PI * 2 + T * p.s * (run ? 1 : 0.05), rx = 0.36 * p.s + 0.04, ry = 0.38 * p.s + 0.05; px = x - w * 0.12 + Math.cos(a) * w * rx; py = (top + bottom) / 2 - Math.sin(a) * (bottom - top) * ry; }
          else { px = x - w / 2 + 10 + p.u * (w - 20) + 4 * Math.sin(T * p.s + p.v * 9); py = top + 8 + p.v * 46 * (0.6 + 0.4 * Math.sin(T * 0.3 + p.u)); }
          kit.circle(ctx, px, py, 2.6, 'rgba(122,79,194,0.75)', null);
        }
        A.beaker(ctx, x, bottom, w, h, 0);
        if (i === 0) {
          A.stand(ctx, x, bottom, 210, FLOOR);
          kit.box(ctx, x - 22, FLOOR - 30, 44, 30, '#9aa1ad', D.metalDark, 3);
          if (run) A.flame(ctx, x, FLOOR - 30, 44, T, 11);
          kit.txt(ctx, S.burner, x + 30, FLOOR - 14, { size: 11, color: D.mute, align: 'left' });
        } else {
          ctx.strokeStyle = run ? D.red : D.metalDark; ctx.lineWidth = 3; ctx.beginPath();
          for (let k = 0; k <= 50; k++) { const xx = x - 86 + k * 2.4, yy = top + 16 + 6 * Math.sin(k * 0.9); k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
          ctx.stroke(); kit.line(ctx, x - 86, top + 16, x - 86, top - 50, D.metalDark, 3);
          kit.txt(ctx, S.heater, x - 80, top - 40, { size: 11, color: D.mute, align: 'left' });
          kit.box(ctx, x - w / 2 - 4, bottom, w + 8, FLOOR - bottom, '#e9ebf0', D.line, 2);
        }
        // two thermometers: one bulb in the top layer, one near the bottom
        A.thermometer(ctx, { x: x + 28, top: top - 104, bottom: top + 2, t: tt, min: 0, max: 100, minor: 5, major: 50, unit: '' });
        A.thermometer(ctx, { x: x + 72, top: top - 40, bottom: bottom - 34, t: tb, min: 0, max: 100, minor: 5, major: 50, unit: '' });
        kit.txt(ctx, i ? S.above : S.below, x - 30, 26, { size: 14, weight: 600 });
        kit.box(ctx, x - w / 2 - 6, 44, 114, 44, '#fbfcfd', D.rule, 6);
        kit.txt(ctx, `${S.top}: ${deg(tt)}`, x - w / 2 + 4, 58, { size: 12, align: 'left' });
        kit.txt(ctx, `${S.bot}: ${deg(tb)}`, x - w / 2 + 4, 76, { size: 12, align: 'left' });
      });
      clock(372, 4, mmss(tau));
    };
    const drawRad = (T: number) => {
      const L = { x: 450, y: 82 };
      kit.line(ctx, L.x, 0, L.x, L.y - 40, D.metalDark, 2);
      ctx.fillStyle = '#d0d4db'; ctx.beginPath(); ctx.moveTo(L.x - 16, L.y - 40); ctx.lineTo(L.x + 16, L.y - 40); ctx.lineTo(L.x + 40, L.y - 8); ctx.lineTo(L.x - 40, L.y - 8); ctx.closePath(); ctx.fill(); ctx.strokeStyle = D.metalDark; ctx.lineWidth = 1.5; ctx.stroke();
      if (run) { ctx.fillStyle = 'rgba(255,214,90,0.25)'; ctx.beginPath(); ctx.arc(L.x, L.y + 6, 46, 0, Math.PI * 2); ctx.fill(); }
      kit.circle(ctx, L.x, L.y + 6, 24, run ? '#ffe8a3' : '#f2f3f6', D.line, 1.5);
      kit.txt(ctx, S.lamp, L.x + 52, L.y - 26, { size: 12, color: D.mute, align: 'left' });
      CANS.forEach((k, i) => {
        const x = 190 + i * 260, y = 336;
        if (run) for (let r = 0; r < 3; r++) { const f = (T * 0.6 + r / 3) % 1, ax = L.x + (x - L.x) * (0.2 + 0.55 * f), ay = L.y + 30 + (y - 60 - L.y - 30) * (0.2 + 0.55 * f); kit.arrow(ctx, ax, ay, ax + (x - L.x) * 0.1, ay + (y - 90 - L.y) * 0.1, 'rgba(217,130,43,0.7)', 2, 8); }
        kit.box(ctx, x - 40, y - 56, 80, 110, k.color, D.line, 5);
        ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(x - 40, y - 56, 80, 8);
        if (k.id === 'shiny') { ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillRect(x - 26, y - 46, 9, 96); }
        A.thermometer(ctx, { x: x + 18, top: y - 196, bottom: y - 62, t: cans[i], min: 10, max: 40, minor: 1, major: 10, unit: '' });
        kit.txt(ctx, `${k[c.lang]}: ${deg(cans[i])}`, x, y + 80, { size: 13, weight: 600 });
      });
      clock(740, 4, mmss(tau));
    };
    c.view3d(() => ({ mode, run, tau, rods, fallen, layers, cans }));
    c.loop((dt, T) => {
      if (run) {
        const d = Math.min(dt * SPEED[mode], TMAX[mode] - tau);
        step(d); sample += d;
        if (mode !== 'cond' && sample >= TMAX[mode] / 120) { sample = 0; sampleT(); }
        if (tau >= TMAX[mode] - 1e-6) { run = false; sync(); }
      }
      st.begin();
      kit.box(ctx, 0, FLOOR, W, 6, D.table, null, 0);
      if (mode === 'cond') drawCond(T, dt); else if (mode === 'conv') drawConv(T); else drawRad(T);
    });
    reset();
  },
});
