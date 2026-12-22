/** 10.2D-2 Surface tension by drop counting: read the burette before and after N drops, σ = ρgV/(Nπd). */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import * as Dm from '../_lib/D-mech';
import { LIQUIDS, D_TIP, dropVolume, sigmaFrom, slope0 } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Сұйықтың беттік керілу коэффициентін тамшыларды санау әдісімен анықтау.',
    equipment: ['Ұшының диаметрі $d = 2,0$ мм бюретка (бөлік құны $0,1$ мл)', 'Тамшы санағыш (фотодатчик)', 'Стақан', 'Су, сабын ерітіндісі, глицерин, спирт'],
    theory: [
      'Сұйық беті созылған жарғақ сияқты: оның шекарасының әр бөлігіне бетке жанама беттік керілу күші әсер етеді: $$F = σ l$$ мұндағы $σ$ — беттік керілу коэффициенті, Н/м, $l$ — шекараның ұзындығы.',
      'Бюретка ұшында тамшы өседі. Тамшы мойнының ұзындығы $l = π d$. Тамшының салмағы беттік керілу күшіне теңескенде тамшы үзіледі: $$m_1 g = σ π d$$',
      '$N$ тамшының жалпы көлемі $V$ болса, бір тамшының массасы $m_1 = {ρ V}/N$. Сондықтан $$σ = {ρ g V}/{N π d}$$',
    ],
    steps: [
      'Сұйықты таңдаңыз. Бюреткадағы сұйық деңгейінің бастапқы көрсетуін $V_1$ оқыңыз (бюретка шкаласы жоғарыдан төмен қарай өседі).',
      '«Кранды ашу» батырмасын басыңыз. $50…150$ тамшы аққан соң «Кранды жабу» басыңыз. Санағыштан $N$ мәнін оқыңыз.',
      'Соңғы көрсетуді $V_2$ оқыңыз. $V_1$, $V_2$ және $N$ мәндерін енгізіп, кестеге жазыңыз. $V = V_2 − V_1$.',
      'Кранды қайта ашып, тағы $40…50$ тамшыдан кейін $V_2$ мен $N$ жазыңыз ($V_1$ өзгермейді). Осылай үш-төрт нүкте алып, $V(N)$ графигін қараңыз. Тәжірибені басқа сұйықтармен қайталап, $σ$ мәндерін салыстырыңыз.',
    ],
    questions: [
      'Қай сұйықтың беттік керілуі ең үлкен? Ең кішісі қайсы?',
      'Сабын суға қосылғанда беттік керілу қалай өзгерді? Мұны кір жууда қалай пайдаланады?',
      'Бір сұйықпен әртүрлі $N$ үшін алынған $V(N)$ графигі түзу ме? Оның еңісінен бір тамшының көлемін және $σ$-ны табыңыз. Неге тамшылар санын көбейткенде дәлдік артады?',
      'Неге спирт тамшылары су тамшыларынан кіші болады?',
    ],
  },
  en: {
    aim: 'To find the surface tension of a liquid by counting drops.',
    equipment: ['A burette with a tip of diameter $d = 2.0$ mm (one division $0.1$ mL)', 'A drop counter (light gate)', 'A beaker', 'Water, soap solution, glycerol, ethanol'],
    theory: [
      'The surface of a liquid acts like a stretched skin: every part of its edge is pulled along the surface by the surface tension force $$F = σ l$$ where $σ$ is the surface tension, N/m, and $l$ the length of the edge.',
      'A drop grows at the tip of the burette. The length around its neck is $l = π d$. The drop breaks away when its weight equals the surface tension force: $$m_1 g = σ π d$$',
      'If $N$ drops have a total volume $V$, one drop has the mass $m_1 = {ρ V}/N$, so $$σ = {ρ g V}/{N π d}$$',
    ],
    steps: [
      'Choose a liquid. Read the starting level $V_1$ in the burette (the burette scale grows downwards).',
      'Press "Open the tap". After $50…150$ drops press "Close the tap" and read $N$ on the counter.',
      'Read the final level $V_2$. Type in $V_1$, $V_2$ and $N$ and record them. $V = V_2 − V_1$.',
      'Open the tap again and after another $40…50$ drops record $V_2$ and $N$ ($V_1$ stays the same). Take three or four points this way and look at the graph of $V$ against $N$. Repeat with the other liquids and compare the values of $σ$.',
    ],
    questions: [
      'Which liquid has the largest surface tension? Which has the smallest?',
      'How did soap change the surface tension of water? How is this used in washing?',
      'Is your graph of $V$ against $N$ for one liquid a straight line? Find the volume of one drop and $σ$ from its slope. Why does counting more drops make the result more precise?',
      'Why are drops of ethanol smaller than drops of water?',
    ],
  },
};

const W = 900, H = 500, BX = 170, B0 = 40, PXML = 28, VMAX = 10, TAP = B0 + VMAX * PXML + 20, TIP = TAP + 40, RATE = 5;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Бюретка, тамшы санағыш және стақан', liq: 'Сұйық', open: 'Кранды ашу', close: 'Кранды жабу', refill: 'Бюретканы толтыру', e1: 'Бастапқы көрсету V₁', e2: 'Соңғы көрсету V₂', eN: 'Тамшылар саны N', need: 'Үш мәнді де енгізіңіз.', closeFirst: 'Алдымен кранды жабыңыз.', few: 'Кемінде 20 тамшы ағызыңыз.', ok: 'Дұрыс!', bad: (a: string, b: string) => `Тексеріңіз: V₁ = ${a} мл, V₂ = ${b} мл.`, counter: 'Тамшы санағыш', zoom: 'Ұлғайтқыш', tip: 'Бюретка ұшы', ml: 'мл', col: { n: '№', l: 'Сұйық', N: 'N', V: 'V, мл', s: 'σ, мН/м', st: 'σ кесте, мН/м', ch: 'Тексеру' } },
      { scene: 'A burette, a drop counter and a beaker', liq: 'Liquid', open: 'Open the tap', close: 'Close the tap', refill: 'Refill the burette', e1: 'Starting reading V₁', e2: 'Final reading V₂', eN: 'Number of drops N', need: 'Type in all three values.', closeFirst: 'Close the tap first.', few: 'Let at least 20 drops fall.', ok: 'Correct!', bad: (a: string, b: string) => `Check: V₁ = ${a} mL, V₂ = ${b} mL.`, counter: 'Drop counter', zoom: 'Magnifier', tip: 'Burette tip', ml: 'mL', col: { n: 'No.', l: 'Liquid', N: 'N', V: 'V, mL', s: 'σ, mN/m', st: 'σ table, mN/m', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let li = 0, V1 = 1, n = 0, ph = 0, open = false, falling: number[] = [];
    const L = () => LIQUIDS[li], vd = () => dropVolume(L().sigma, L().rho) * 1e6; // mL
    const reading = () => V1 + (n + ph) * vd();
    const refill = () => { V1 = kit.rand(0.4, 1.6, 0.01); n = 0; ph = 0; open = false; falling = []; tapB.textContent = S.open; e1.clear(); e2.clear(); eN.clear(); };
    const lS = c.select<string>({ label: S.liq, options: LIQUIDS.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { li = Number(v); refill(); } });
    const tapB = c.button(S.open, () => { open = !open; tapB.textContent = open ? S.close : S.open; });
    const refB = c.button(S.refill, () => refill(), 'ghost');
    const e1 = c.entry({ label: S.e1, unit: S.ml }), e2 = c.entry({ label: S.e2, unit: S.ml }), eN = c.entry({ label: S.eN, unit: '' });
    type Row = { l: number; N: number; V: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (open) { c.msg.say(S.closeFirst); return; }
      if (n < 20) { c.msg.say(S.few); return; }
      const a = e1.read(), b = e2.read(), N = eN.read();
      if (a === null || b === null || N === null || N <= 0) { c.msg.say(S.need); return; }
      const ok = A.readOk(a, V1, 0.1) && A.readOk(b, reading(), 0.1) && N === n;
      table.add({ l: li, N, V: b - a, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(V1, 2), c.n(reading(), 2)));
      series[li].points.push([N, b - a]); chart.draw();
      const k = slope0(series[li].points);
      if (series[li].points.length >= 2) res.set(c.t(`${L().kk}: графиктің еңісі V₁ = ${c.n(k, 4)} мл, σ = ${c.n(sigmaFrom(k * 1e-6, 1, L().rho) * 1000, 1)} мН/м`, `${L().en}: slope of the graph V₁ = ${c.n(k, 4)} mL, σ = ${c.n(sigmaFrom(k * 1e-6, 1, L().rho) * 1000, 1)} mN/m`));
      c.result({ liquid: L().id, N, V_mL: b - a, sigma_mNm: sigmaFrom((b - a) * 1e-6, N, L().rho) * 1000 });
    }, 'pri');
    const res = c.note('');
    c.panel(c.group('', lS.el, c.acts(tapB, refB)), c.group('', e1.el, e2.el, eN.el, c.acts(recB), res.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => LIQUIDS[r.l][c.lang] },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.V, cell: (r) => c.n(r.V, 2) },
      { head: S.col.s, cell: (r) => (r.V > 0 ? c.n(sigmaFrom(r.V * 1e-6, r.N, LIQUIDS[r.l].rho) * 1000, 1) : '—') },
      { head: S.col.st, cell: (r) => c.n(LIQUIDS[r.l].sigma * 1000, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: c.t('Аққан көлемнің тамшылар санына тәуелділігі', 'Volume run out against the number of drops'), xLabel: 'N', yLabel: c.t('V, мл', 'V, mL'), x: [0, 150], y: [0, 6], autoX: true, autoY: true, legend: true });
    const series = LIQUIDS.map((x, i) => chart.add({ name: x[c.lang], color: ['#2f6fdf', '#0b7285', '#d9a400', '#7a4fc2'][i], points: [], dots: true }));

    const burette = (lev: number) => {
      const yl = B0 + lev * PXML;
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(BX - 12, B0 - 20, 24, TAP - B0 + 20);
      ctx.fillStyle = L().color; ctx.fillRect(BX - 12, yl, 24, TAP - yl);
      ctx.strokeStyle = D.waterLine; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(BX - 12, yl - 3); ctx.quadraticCurveTo(BX, yl + 4, BX + 12, yl - 3); ctx.stroke();
      kit.scale(ctx, { x: BX + 12, y: B0, from: 0, to: VMAX, px: PXML, minor: 0.1, major: 1, vertical: true, down: true, side: 1, tick: 9, size: 10 });
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.strokeRect(BX - 12, B0 - 20, 24, TAP - B0 + 20);
    };
    c.view3d(() => ({ L: L(), n, ph, open, V: reading() }));
    c.loop((dt) => {
      if (open && reading() < VMAX - 0.2) {
        ph += dt * RATE;
        while (ph >= 1) { ph -= 1; n++; falling.push(0); }
      } else if (open) { open = false; tapB.textContent = S.open; }
      falling = falling.map((y) => y + dt * 380).filter((y) => y < 70);
      st.begin();
      kit.box(ctx, 60, 20, 8, 470, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 60, 120, BX - 72, 8, '#c3c7cf', D.metalDark, 2);
      burette(reading());
      // tap and tip
      ctx.fillStyle = L().color; ctx.fillRect(BX - 3, TAP, 6, 40);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 1.5; ctx.strokeRect(BX - 3, TAP, 6, 40);
      kit.box(ctx, BX - 22, TAP + 8, 44, 10, open ? '#2f8a4a' : '#5c6370', D.ink, 3);
      const r = 2 + 6 * Math.cbrt(Math.max(ph, 0.02));
      kit.circle(ctx, BX, TIP + r - 1, r, L().color, D.waterLine, 1);
      for (const y of falling) kit.circle(ctx, BX, TIP + 10 + y, 5, L().color, D.waterLine, 1);
      // light gate
      kit.box(ctx, BX - 40, TIP + 30, 12, 26, '#2f3440', null, 2); kit.box(ctx, BX + 28, TIP + 30, 12, 26, '#2f3440', null, 2);
      kit.line(ctx, BX - 28, TIP + 43, BX + 28, TIP + 43, 'rgba(214,69,53,0.6)', 1.5, [3, 3]);
      A.beaker(ctx, BX, H - 6, 80, 40, 10 + Math.min(26, n * vd() * 0.6), L().color);
      // magnifier on the level, counter and the tip close-up
      const yl = B0 + reading() * PXML;
      kit.inset(ctx, [BX - 16, yl - 14, 70, 28], [300, 40, 240, 120], () => burette(reading()), S.zoom);
      Dm.readout(ctx, 300, 196, 240, S.counter, `N = ${n}`);
      kit.txt(ctx, S.tip, 710, 34, { size: 13, weight: 600 });
      kit.box(ctx, 600, 50, 220, 260, '#fff', D.line, 4);
      ctx.fillStyle = L().color; ctx.fillRect(690, 50, 40, 90);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 3; ctx.strokeRect(690, 50, 40, 90);
      const R2 = 18 + 40 * Math.cbrt(Math.max(ph, 0.02)), nk = 18 * (1 - 0.35 * ph);
      ctx.fillStyle = L().color; ctx.beginPath(); ctx.moveTo(690, 140); ctx.lineTo(710 - nk, 160); ctx.lineTo(710 + nk, 160); ctx.lineTo(730, 140); ctx.closePath(); ctx.fill();
      kit.circle(ctx, 710, 156 + R2, R2, L().color, D.waterLine, 1.5);
      kit.arrow(ctx, 650, 132, 688, 132, D.ink, 1.2, 6); kit.arrow(ctx, 770, 132, 732, 132, D.ink, 1.2, 6);
      kit.txt(ctx, `d = ${c.n(D_TIP * 1000, 1)} ${c.t('мм', 'mm')}`, 710, 118, { size: 12, weight: 600, bg: 'rgba(255,255,255,0.85)' });
      kit.arrow(ctx, 700 - nk, 176, 700 - nk, 150, D.red, 2, 7); kit.arrow(ctx, 720 + nk, 176, 720 + nk, 150, D.red, 2, 7);
      kit.arrow(ctx, 710, 156 + R2, 710, 156 + R2 + 34, D.green, 2.5, 8);
      kit.txt(ctx, 'σπd', 692 - nk, 170, { size: 12, color: D.red, align: 'right' });
      kit.txt(ctx, 'mg', 730, 156 + R2 + 24, { size: 12, color: D.green, align: 'left' });
      kit.txtWrap(ctx, c.t('Тамшы үзілер сәтте оның салмағы мойнын бойлай әсер ететін беттік керілу күшіне тең: mg = σπd.', 'At the moment a drop breaks away its weight equals the surface tension force around the neck: mg = σπd.'), 710, 336, 230, { size: 12, color: D.mute, align: 'center' });
      kit.txt(ctx, `ρ = ${c.n(L().rho, 0)} ${c.t('кг/м³', 'kg/m³')}`, 300, 300, { size: 13, align: 'left' });
      kit.txt(ctx, `g = ${c.n(9.81, 2)} ${c.t('м/с²', 'm/s²')}`, 300, 326, { size: 13, align: 'left' });
      kit.txt(ctx, `d = ${c.n(D_TIP * 1000, 1)} ${c.t('мм', 'mm')}`, 300, 352, { size: 13, align: 'left' });
      kit.txtWrap(ctx, c.t('Бюретка шкаласы жоғарыдан төмен өседі: аққан көлем V = V₂ − V₁.', 'The burette scale grows downwards: the volume run out is V = V₂ − V₁.'), 300, 390, 250, { size: 12, color: D.mute, align: 'left' });
    });
    refill();
    c.msg.say(c.t('Бастапқы деңгейді оқып, кранды ашыңыз.', 'Read the starting level and open the tap.'));
  },
});
