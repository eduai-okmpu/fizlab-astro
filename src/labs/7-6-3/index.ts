/** 7.6-3 Communicating vessels: one liquid stands at the same level; two liquids stand at heights in inverse ratio to their densities. */
import * as kit from '../../kit';
import { OILS, levels, densityFrom } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Қатынас ыдыстардағы біртекті сұйықтың деңгейлерін салыстыру және әр түрлі сұйықтар құйылғанда бағаналар биіктігінің тығыздықтарға тәуелділігін анықтау.',
    equipment: ['Пішіні әр түрлі қатынас ыдыстар', 'U-тәрізді түтік және сызғыштар', 'Су, өсімдік майы, керосин'],
    theory: [
      'Түбі арқылы жалғасқан ыдыстар қатынас ыдыстар деп аталады. Біртекті сұйық олардың барлығында ыдыстардың пішініне қарамастан бір деңгейде тұрады.',
      'Араласпайтын екі сұйық құйылса, екі сұйықтың шекарасы деңгейіндегі қысымдар тең: $$ρ_1 g h_1 = ρ_2 g h_2$$ демек $$h_1/h_2 = ρ_2/ρ_1$$ Тығыздығы кіші сұйықтың бағанасы биік болады.',
    ],
    steps: [
      '«Пішіні әр түрлі ыдыстар» күйінде су құйып, деңгейлерді салыстырыңыз.',
      '«U-түтік» күйіне ауысыңыз. Сол жақ иінге май құйып, май бағанасының биіктігін $h_"м"$ белгілеңіз.',
      'Шекарадан бастап оң жақ иіндегі су бағанасының биіктігін $h_"с"$ ұлғайтқыштардан оқып жазыңыз.',
      'Май мөлшерін өзгертіп, кемінде 4 өлшеу жасаңыз. Кестеде майдың тығыздығы $$ρ_"м" = {ρ_"с" h_"с"}/{h_"м"}$$ есептеледі.',
    ],
    questions: [
      'Пішіні әр түрлі ыдыстарда су деңгейі бірдей ме?',
      'Қай иінде сұйық бағанасы биік: майлы ма, сулы ма? Неге?',
      'Сіз тапқан майдың тығыздығы қандай? Шәйнек, су мұнарасы, шлюз қатынас ыдыстарға қалай мысал бола алады?',
    ],
  },
  en: {
    aim: 'To compare the levels of one liquid in communicating vessels, and to find how the heights of two different liquids depend on their densities.',
    equipment: ['Communicating vessels of different shapes', 'A U-tube and rulers', 'Water, vegetable oil, kerosene'],
    theory: [
      'Vessels joined at the bottom are called communicating vessels. One liquid stands at the same level in all of them, whatever their shape.',
      'With two liquids that do not mix, the pressures at the level of their boundary are equal: $$ρ_1 g h_1 = ρ_2 g h_2$$ so $$h_1/h_2 = ρ_2/ρ_1$$ The less dense liquid stands in a taller column.',
    ],
    steps: [
      'In "Vessels of different shapes", pour in water and compare the levels.',
      'Switch to "U-tube". Pour oil into the left arm and set the height of the oil column $h_"o"$.',
      'Read through the magnifiers the height $h_"w"$ of the water column in the right arm, measured from the boundary, and enter it.',
      'Change the amount of oil and take at least 4 readings. The table works out the density of the oil, $$ρ_"o" = {ρ_"w" h_"w"}/{h_"o"}$$',
    ],
    questions: [
      'Is the water level the same in vessels of different shapes?',
      'In which arm is the column taller, with oil or with water? Why?',
      'What density did you find for the oil? How are a kettle, a water tower and a canal lock examples of communicating vessels?',
    ],
  },
};

const W = 900, H = 460, PX = 11, BASE = 420, L0 = 12;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Қатынас ыдыстар және U-тәрізді түтік', mode: 'Ыдыстар', shapes: 'пішіні әр түрлі ыдыстар', u: 'U-түтік', water: 'Су көлемі', oil: 'Екінші сұйық', ho: 'Бағана биіктігі hм', hw: 'Су бағанасы hс', need: 'U-түтікте h-ты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. hс = ${v} см.`, same: 'Барлық ыдыста су бір деңгейде.', col: { n: '№', l: 'Сұйық', o: 'hм, см', w: 'hс, см', r: 'ρм = ρс·hс/hм, кг/м³', ch: 'Тексеру' }, chart: 'Су бағанасының май бағанасына тәуелділігі', zoom: 'Ұлғайтқыш' },
      { scene: 'Communicating vessels and a U-tube', mode: 'Vessels', shapes: 'vessels of different shapes', u: 'U-tube', water: 'Amount of water', oil: 'Second liquid', ho: 'Column height ho', hw: 'Water column hw', need: 'Use the U-tube and enter h.', ok: 'Correct!', bad: (v: string) => `Wrong. hw = ${v} cm.`, same: 'The water stands at one level in all the vessels.', col: { n: 'No.', l: 'Liquid', o: 'ho, cm', w: 'hw, cm', r: 'ρo = ρw·hw/ho, kg/m³', ch: 'Check' }, chart: 'Water column against oil column', zoom: 'Magnifier' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: 's' | 'u' = 'u', fill = 0.5, oi = 0, hOil = 8, shownFill = 0.5, shownOil = 0;
    const mS = c.select<string>({ label: S.mode, options: [{ value: 'u', text: S.u }, { value: 's', text: S.shapes }], value: 'u', onChange: (v) => { mode = v as 's' | 'u'; if (mode === 's') c.msg.say(S.same); } });
    const wS = c.slider({ label: S.water, unit: '%', min: 10, max: 90, step: 5, value: 50, onInput: (v) => { fill = v / 100; } });
    const oS = c.select<string>({ label: S.oil, options: OILS.map((o, i) => ({ value: String(i), text: o[c.lang] })), value: '0', onChange: (v) => { oi = Number(v); hE.clear(); } });
    const hS = c.slider({ label: S.ho, unit: c.t('см', 'cm'), min: 2, max: 16, step: 1, value: hOil, onInput: (v) => { hOil = v; hE.clear(); } });
    const hE = c.entry({ label: S.hw, unit: c.t('см', 'cm') });
    type Row = { l: number; o: number; w: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = hE.read();
      if (a === null || mode !== 'u') { c.msg.say(S.need); return; }
      const L = levels(L0, hOil, OILS[oi].rho), hw = L.waterTop - L.boundary, ok = Math.abs(a - hw) <= 0.15 + kit.slack(hw);
      table.add({ l: oi, o: hOil, w: a, ok });
      series[oi].points.push([hOil, a]); series[oi].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(hw, 1)));
      c.result({ liquid: OILS[oi].id, h_oil: hOil, h_water: a });
    }, 'pri');
    c.panel(c.group('', mS.el, wS.el), c.group('', oS.el, hS.el, hE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => OILS[r.l][c.lang] },
      { head: S.col.o, cell: (r) => c.n(r.o, 1) },
      { head: S.col.w, cell: (r) => c.n(r.w, 1) },
      { head: S.col.r, cell: (r) => c.n(densityFrom(r.w, r.o), 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('hм, см', 'ho, cm'), yLabel: c.t('hс, см', 'hw, cm'), x: [0, 16], y: [0, 16], legend: true });
    const series = OILS.map((o, i) => chart.add({ name: o[c.lang], color: ['#d9a400', '#9c36b5'][i], points: [], dots: true }));

    const water = 'rgba(126,186,236,0.6)';
    const vRuler = (x: number) => {
      kit.box(ctx, x - 2, BASE - 30 * PX - 10, 34, 30 * PX + 20, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x, y: BASE, from: 0, to: 30, px: PX, minor: 0.1, major: 1, vertical: true, side: 1, tick: 9, size: 9 });
    };
    c.view3d(() => ({ mode, fill: shownFill, h: shownOil, oil: OILS[oi] }));
    c.loop((dt) => {
      shownFill += (fill - shownFill) * Math.min(1, dt * 3);
      shownOil += (hOil - shownOil) * Math.min(1, dt * 3);
      st.begin();
      if (mode === 's') {
        // three different vessels joined by a pipe; the level is the same in all
        const lv = BASE - 30 - shownFill * 300;
        const pipe = BASE - 10;
        ctx.fillStyle = water; ctx.fillRect(120, pipe - 10, 620, 20);
        const shapes: [number, number, number][] = [[160, 40, 60], [360, 110, 110], [600, 20, 140]]; // x, bottom width, top width
        for (const [x, wb, wt] of shapes) {
          const top = BASE - 340;
          const wAt = (y: number) => wb + ((wt - wb) * (BASE - y)) / (BASE - top);
          ctx.fillStyle = water; ctx.beginPath();
          ctx.moveTo(x - wb / 2, BASE); ctx.lineTo(x + wb / 2, BASE); ctx.lineTo(x + wAt(lv) / 2, lv); ctx.lineTo(x - wAt(lv) / 2, lv); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = D.glass; ctx.lineWidth = 2.5; ctx.beginPath();
          ctx.moveTo(x - wt / 2, top); ctx.lineTo(x - wb / 2, BASE); ctx.lineTo(x + wb / 2, BASE); ctx.lineTo(x + wt / 2, top); ctx.stroke();
        }
        kit.line(ctx, 80, lv, 820, lv, D.red, 1, [6, 5]);
        kit.txt(ctx, S.same, W / 2, 30, { size: 14, weight: 600 });
        return;
      }
      // U-tube with water and a second liquid in the left arm
      const L = levels(L0, shownOil, OILS[oi].rho);
      const XL = 300, XR = 520, TW = 34, Y = (h: number) => BASE - h * PX;
      ctx.fillStyle = water;
      ctx.fillRect(XL - TW / 2, Y(L.boundary), TW, BASE - Y(L.boundary));
      ctx.fillRect(XR - TW / 2, Y(L.waterTop), TW, BASE - Y(L.waterTop));
      ctx.fillRect(XL - TW / 2, BASE, XR - XL + TW, 24);
      ctx.fillStyle = OILS[oi].color; ctx.fillRect(XL - TW / 2, Y(L.oilTop), TW, Y(L.boundary) - Y(L.oilTop));
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2.5; ctx.beginPath();
      ctx.moveTo(XL - TW / 2, Y(30)); ctx.lineTo(XL - TW / 2, BASE + 24); ctx.lineTo(XR + TW / 2, BASE + 24); ctx.lineTo(XR + TW / 2, Y(30));
      ctx.moveTo(XL + TW / 2, Y(30)); ctx.lineTo(XL + TW / 2, BASE); ctx.lineTo(XR - TW / 2, BASE); ctx.lineTo(XR - TW / 2, Y(30)); ctx.stroke();
      vRuler(XL + TW / 2 + 4); vRuler(XR + TW / 2 + 4);
      kit.line(ctx, XL - TW / 2, Y(L.boundary), XR + TW / 2 + 40, Y(L.boundary), D.red, 1, [5, 4]);
      const zoomL = () => { vRuler(XL + TW / 2 + 4); ctx.fillStyle = OILS[oi].color; ctx.fillRect(XL - TW / 2, Y(L.oilTop), TW, Y(L.boundary) - Y(L.oilTop)); ctx.fillStyle = water; ctx.fillRect(XL - TW / 2, Y(L.boundary), TW, BASE - Y(L.boundary)); };
      const zoomR = () => { vRuler(XR + TW / 2 + 4); ctx.fillStyle = water; ctx.fillRect(XR - TW / 2, Y(L.waterTop), TW, BASE - Y(L.waterTop)); kit.line(ctx, XR - TW / 2, Y(L.boundary), XR + TW / 2 + 40, Y(L.boundary), D.red, 1, [5, 4]); };
      kit.inset(ctx, [XL - 18, Y(L.boundary) - 14, 64, 28], [620, 230, 250, 110], zoomL, S.zoom);
      kit.inset(ctx, [XR - 18, Y(L.waterTop) - 14, 64, 28], [620, 60, 250, 110], zoomR, S.zoom);
      kit.txt(ctx, c.t('шекара', 'boundary'), XL - TW / 2 - 8, Y(L.boundary), { size: 11, color: D.red, align: 'right' });
    });
    c.msg.say(c.t('Сол жақ иінге екінші сұйық құйылды. Бағаналардың биіктігін өлшеңіз.', 'The second liquid is in the left arm. Measure the heights of the columns.'));
  },
});
