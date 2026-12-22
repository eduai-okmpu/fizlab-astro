/** 10.2D-3 Capillary action: five glass tubes in a dish; read the height with a ruler and check h ∝ 1/r. */
import * as kit from '../../kit';
import { LIQUIDS, RADII, height, sigmaFrom } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Капиллярлардағы сұйық бағанының биіктігінің капилляр радиусына және сұйықтың түріне тәуелділігін зерттеу.',
    equipment: ['Ішкі радиустары $0,25…1,0$ мм бес шыны капилляр', 'Сұйық құйылған кең ыдыс', 'Миллиметрлік сызғыш', 'Су, сабын ерітіндісі, спирт, сынап'],
    theory: [
      'Сұйық ыдыс қабырғасын жұғатын болса (су мен шыны), жіңішке түтікте ойыс менискус пайда болады да, сұйық көтеріледі. Жұқпайтын сұйық (сынап пен шыны) дөңес менискус түзіп, төмен түседі.',
      'Беттік керілу күшінің вертикаль құраушысы $2πr σ "cos" θ$ көтерілген бағанның салмағымен теңеседі: $ρ g π r^2 h$. Бұдан Жюрен формуласы: $$h = {2 σ "cos" θ}/{ρ g r}$$ мұндағы $θ$ — жұғу бұрышы.',
      'Демек, $h$ капилляр радиусына кері пропорционал: $h · r = "const"$. $h(1/r)$ графигі — түзу сызық.',
    ],
    steps: [
      'Сұйықты таңдаңыз. Капиллярды таңдаңыз (тізімнен немесе түтікті басу арқылы).',
      'Менискус төменгі нүктесінің (сынапта жоғарғы нүктесінің) ыдыстағы сұйық бетінен биіктігін $h$ сызғыштан оқыңыз. Сұйық төмен түссе, $h$ теріс болады.',
      'Мәнді енгізіп, кестеге жазыңыз. Бес капиллярдың бәрін өлшеңіз.',
      'Кестеде $σ = {ρ g r h}/{2 "cos" θ}$ есептеледі. Оны кесте мәнімен салыстырыңыз. Басқа сұйықпен қайталаңыз.',
    ],
    questions: [
      'Капилляр радиусы екі есе кемігенде сұйық бағанының биіктігі қалай өзгерді?',
      'Неге сынап капиллярда төмен түседі?',
      'Қай сұйық ең биік көтеріледі? Мұны $σ$ және $ρ$ арқылы түсіндіріңіз.',
      'Табиғатта және тұрмыста капиллярлық құбылыстардың қандай мысалдарын білесіз?',
    ],
  },
  en: {
    aim: 'To study how the height of a liquid column in a capillary depends on the radius of the capillary and on the liquid.',
    equipment: ['Five glass capillaries with inner radii $0.25…1.0$ mm', 'A wide dish of liquid', 'A ruler marked in millimetres', 'Water, soap solution, ethanol, mercury'],
    theory: [
      'If a liquid wets the wall (water and glass), a concave meniscus forms in a narrow tube and the liquid rises. A non-wetting liquid (mercury and glass) forms a convex meniscus and sinks.',
      'The vertical part of the surface tension force $2πr σ "cos" θ$ balances the weight of the raised column $ρ g π r^2 h$. This gives Jurin’s law: $$h = {2 σ "cos" θ}/{ρ g r}$$ where $θ$ is the contact angle.',
      'So $h$ is inversely proportional to the radius: $h · r = "const"$. The graph of $h$ against $1/r$ is a straight line.',
    ],
    steps: [
      'Choose a liquid. Choose a capillary (from the list or by clicking a tube).',
      'Read on the ruler the height $h$ of the lowest point of the meniscus (for mercury the highest point) above the liquid in the dish. If the liquid sinks, $h$ is negative.',
      'Type the value in and record it. Measure all five capillaries.',
      'The table works out $σ = {ρ g r h}/{2 "cos" θ}$. Compare it with the table value. Repeat with another liquid.',
    ],
    questions: [
      'How did the height of the column change when the radius was halved?',
      'Why does mercury sink in a capillary?',
      'Which liquid rises highest? Explain using $σ$ and $ρ$.',
      'What examples of capillary action do you know in nature and in everyday life?',
    ],
  },
};

const W = 900, H = 480, SURF = 300, PXMM = 3.4, TX = [110, 180, 250, 320, 390], RX = 450, TTOP = 50, TBOT = 420;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Сұйығы бар ыдыстағы бес шыны капилляр және миллиметрлік сызғыш', liq: 'Сұйық', tube: 'Капилляр радиусы', eh: 'Биіктік h', need: 'Биіктікті енгізіңіз.', ok: 'Дұрыс!', bad: (h: string) => `Қате. h = ${h} мм.`, zoom: 'Ұлғайтқыш', click: 'Түтікті басып таңдаңыз', col: { n: '№', l: 'Сұйық', r: 'r, мм', ir: '1/r, мм⁻¹', h: 'h, мм', s: 'σ, мН/м', st: 'σ кесте, мН/м', ch: 'Тексеру' }, chart: 'Биіктіктің 1/r-ге тәуелділігі', mm: 'мм' },
      { scene: 'Five glass capillaries in a dish of liquid and a millimetre ruler', liq: 'Liquid', tube: 'Capillary radius', eh: 'Height h', need: 'Type in the height.', ok: 'Correct!', bad: (h: string) => `Wrong. h = ${h} mm.`, zoom: 'Magnifier', click: 'Click a tube to choose it', col: { n: 'No.', l: 'Liquid', r: 'r, mm', ir: '1/r, mm⁻¹', h: 'h, mm', s: 'σ, mN/m', st: 'σ table, mN/m', ch: 'Check' }, chart: 'Height against 1/r', mm: 'mm' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let li = 0, ti = 0;
    const L = () => LIQUIDS[li];
    const hmm = (i: number) => height(L().sigma, L().theta, L().rho, RADII[i] * 1e-3) * 1000;
    const lS = c.select<string>({ label: S.liq, options: LIQUIDS.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { li = Number(v); eH.clear(); } });
    const tS = c.select<string>({ label: S.tube, options: RADII.map((r, i) => ({ value: String(i), text: `${c.n(r, 2)} ${S.mm}` })), value: '0', onChange: (v) => { ti = Number(v); eH.clear(); } });
    const eH = c.entry({ label: S.eh, unit: S.mm });
    type Row = { l: number; t: number; h: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const h = eH.read();
      if (h === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(h - hmm(ti)) <= 0.5 + 1e-9 + kit.slack(hmm(ti));
      table.add({ l: li, t: ti, h, ok });
      series[li].points.push([1 / RADII[ti], h]); series[li].points.sort((a, b) => a[0] - b[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(hmm(ti), 1)));
      c.result({ liquid: L().id, r_mm: RADII[ti], h_mm: h });
    }, 'pri');
    c.panel(c.group('', lS.el, tS.el), c.group('', eH.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => LIQUIDS[r.l][c.lang] },
      { head: S.col.r, cell: (r) => c.n(RADII[r.t], 2) },
      { head: S.col.ir, cell: (r) => c.n(1 / RADII[r.t], 2) },
      { head: S.col.h, cell: (r) => c.n(r.h, 0) },
      { head: S.col.s, cell: (r) => { const l = LIQUIDS[r.l]; return c.n(sigmaFrom(r.h * 1e-3, RADII[r.t] * 1e-3, l.rho, l.theta) * 1000, 1); } },
      { head: S.col.st, cell: (r) => c.n(LIQUIDS[r.l].sigma * 1000, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('1/r, мм⁻¹', '1/r, mm⁻¹'), yLabel: c.t('h, мм', 'h, mm'), x: [0, 4.5], y: [-30, 70], legend: true });
    const series = LIQUIDS.map((l, i) => chart.add({ name: l[c.lang], color: ['#2f6fdf', '#0b7285', '#d9a400', '#868e96'][i], points: [], dots: true }));
    st.canvas.addEventListener('pointerdown', (e) => {
      const [x, y] = st.point(e);
      const i = TX.findIndex((tx) => Math.abs(x - tx) < 20);
      if (i >= 0 && y > TTOP && y < TBOT) { ti = i; (tS.el.querySelector('select') as HTMLSelectElement).value = String(i); tS.value = String(i); eH.clear(); }
    });

    const ruler = () => {
      kit.box(ctx, RX, 40, 40, 380, '#f3e3b9', D.woodDark, 2);
      for (let mm = -30; mm <= 70; mm++) {
        const y = SURF - mm * PXMM, L5 = mm % 10 === 0 ? 14 : mm % 5 === 0 ? 10 : 6;
        kit.line(ctx, RX, y, RX + L5, y, D.ink, 1);
        if (mm % 10 === 0) kit.txt(ctx, String(mm), RX + 28, y, { size: 10 });
      }
    };
    const scene = () => {
      // dish and liquid
      ctx.fillStyle = L().color; ctx.fillRect(70, SURF, 360, 130);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(70, SURF - 30); ctx.lineTo(70, SURF + 130); ctx.lineTo(430, SURF + 130); ctx.lineTo(430, SURF - 30); ctx.stroke();
      kit.line(ctx, 430, SURF, RX + 40, SURF, D.ac, 1, [4, 3]);
      RADII.forEach((r, i) => {
        const w = 8 + r * 10, x = TX[i], h = hmm(i), top = SURF - h * PXMM, wet = L().theta < 90;
        ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillRect(x - w / 2, TTOP, w, SURF - TTOP);
        ctx.fillStyle = L().color; ctx.fillRect(x - w / 2, top, w, TBOT - top);
        if (h < 0) { ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fillRect(x - w / 2, SURF, w, top - SURF); }
        ctx.strokeStyle = D.waterLine; ctx.lineWidth = 1.2; ctx.beginPath();
        ctx.moveTo(x - w / 2, top + (wet ? -3 : 3)); ctx.quadraticCurveTo(x, top + (wet ? 4 : -4), x + w / 2, top + (wet ? -3 : 3)); ctx.stroke();
        ctx.strokeStyle = i === ti ? D.ac : D.glass; ctx.lineWidth = i === ti ? 2.2 : 1.5;
        ctx.strokeRect(x - w / 2 - 2, TTOP, w + 4, TBOT - TTOP);
      });
    };
    c.view3d(() => ({ L: L(), ti, h: RADII.map((_, i) => hmm(i)) }));
    c.loop(() => {
      st.begin();
      scene(); ruler();
      const x = TX[ti], top = SURF - hmm(ti) * PXMM;
      kit.line(ctx, x + 10, top, RX, top, D.red, 1, [3, 3]);
      kit.txt(ctx, `r = ${c.n(RADII[ti], 2)} ${S.mm}`, x, TTOP - 14, { size: 12, weight: 600, color: D.ac });
      kit.inset(ctx, [RX - 40, top - 15, 90, 30], [540, 30, 340, 120], () => { scene(); ruler(); kit.line(ctx, x + 10, top, RX, top, D.red, 0.6, [2, 2]); }, S.zoom);
      kit.txt(ctx, `ρ = ${c.n(L().rho, 0)} ${c.t('кг/м³', 'kg/m³')},  σ = ${c.n(L().sigma * 1000, 1)} ${c.t('мН/м', 'mN/m')}`, 560, 236, { size: 13, align: 'left' });
      kit.txt(ctx, S.click, 250, 465, { size: 12, color: D.mute });
      // close-up of the meniscus with the surface tension force at the wall
      const bx = 560, by = 288, bw = 320, bh = 176, wl = 670, wr = 790, yl = by + 92, th = L().theta, wet = th < 90;
      kit.box(ctx, bx, by, bw, bh, '#fff', D.line, 4);
      kit.txt(ctx, c.t('Мениск (қима)', 'The meniscus (section)'), bx + 10, by + 14, { size: 12, weight: 600, align: 'left' });
      const sag = 26 * Math.cos((th * Math.PI) / 180), edge = yl - sag;
      ctx.fillStyle = L().color; ctx.beginPath(); ctx.moveTo(wl, edge); ctx.quadraticCurveTo((wl + wr) / 2, yl + sag, wr, edge); ctx.lineTo(wr, by + bh - 6); ctx.lineTo(wl, by + bh - 6); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = D.waterLine; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(wl, edge); ctx.quadraticCurveTo((wl + wr) / 2, yl + sag, wr, edge); ctx.stroke();
      kit.line(ctx, wl, by + 24, wl, by + bh - 6, D.glass, 3); kit.line(ctx, wr, by + 24, wr, by + bh - 6, D.glass, 3);
      const sn = Math.sin((th * Math.PI) / 180), cs = Math.cos((th * Math.PI) / 180), Lf = 44;
      kit.arrow(ctx, wl + 3, edge, wl + 3 + sn * Lf, edge - cs * Lf, D.red, 2.2, 8);
      kit.arrow(ctx, wr - 3, edge, wr - 3 - sn * Lf, edge - cs * Lf, D.red, 2.2, 8);
      kit.txt(ctx, 'F = σ·2πr', wr + 12, edge - (cs >= 0 ? 30 : -30), { size: 12, color: D.red, align: 'left', weight: 600 });
      kit.txt(ctx, `θ = ${c.n(th, 0)}°`, wl - 10, edge, { size: 12, align: 'right' });
      kit.txt(ctx, wet ? c.t('сұйық шыныны жуады: бағана көтеріледі', 'the liquid wets the glass: the column rises') : c.t('сұйық шыныны жумайды: бағана түседі', 'the liquid does not wet the glass: the column sinks'), bx + bw / 2, by + bh - 14, { size: 11, color: D.mute, bg: 'rgba(255,255,255,0.85)' });
    });
    c.msg.say(c.t('Капиллярды таңдап, сұйық бағанының биіктігін сызғыштан оқыңыз.', 'Choose a capillary and read the height of the column on the ruler.'));
  },
});
