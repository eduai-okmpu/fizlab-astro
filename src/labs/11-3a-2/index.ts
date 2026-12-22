/** 11.3A-2 Black-body radiation: compare Planck's curve with the classical one, read the radiometer at several temperatures and find σ from P(T⁴). */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import * as N from '../_lib/N-quantum';
import { planck, rayleighJeans, peakNm, detectorPower, sigmaFrom, rangeFor, fitOrigin, R } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Абсолют қара дененің сәуле шығаруын зерттеу: Планк заңы мен классикалық Рэлей–Джинс заңын салыстыру, радиометрмен сәуле қуатының температураға тәуелділігін өлшеп, Стефан–Больцман тұрақтысын анықтау.',
    equipment: ['Абсолют қара дененің моделі (кішкене тесігі бар қыздырылатын қуыс пеш)', 'Оптикалық пирометр', 'Термобағаналы радиометр (ауқымы ауыстырылатын)', 'Спектрометр'],
    theory: [
      'Классикалық физика бойынша (Рэлей–Джинс заңы) $$M_λ = {2πckT}/{λ^4}$$ Қысқа толқындарда бұл шама шексіз өседі: «ультракүлгін апат». Тәжірибеде олай болмайды.',
      'Планк сәуле энергиясы кванттармен шығарылады деп болжады: $E = hν$. Сонда $$M_λ = {2πhc^2}/{λ^5}·1/{e^{{hc}/{λkT}} - 1}$$ Бұл формула тәжірибемен толық сәйкес келеді.',
      'Спектрдің максимумы Вин заңына бағынады: $λ_"max" = b/T$, $b = 2,9·10^{-3} "м·К"$. Ал 1 м² беттің толық сәуле шығарғыштығы: $$M = σT^4$$',
      'Пеш тесігінің ауданы $S_1$, радиометр қабылдағышының ауданы $S_2$, ара қашықтық $r$ болса, қабылдағышқа түсетін қуат: $$P = {σT^4 S_1 S_2}/{πr^2}$$ мұндағы $S_1 = S_2 = 1 "см²"$, $r = 25 "см"$.',
    ],
    steps: [
      'Пештің температурасын $800 "К"$-нен бастап таңдаңыз. Спектрдегі Планк қисығы мен классикалық қисықты салыстырыңыз.',
      'Радиометр тілінің көрсетуін ұлғайтқыштан оқыңыз (ауқым өзі ауысады) және оны енгізіңіз.',
      '«Кестеге жазу» батырмасын басыңыз. Кемінде 6 түрлі температурада қайталаңыз.',
      '$P(T^4)$ графигі координат басынан өтетін түзу бола ма? Кестедегі $σ$ мәндерінің орташасын табыңыз.',
    ],
    questions: [
      'Классикалық теорияның қисығы қай толқын ұзындықтарында Планк қисығымен сәйкес келеді, қай жерде мүлде ажырайды?',
      'Неге Планк гипотезасы «ультракүлгін апатты» болдырмайды?',
      'Температура 800 К-нен 1600 К-ге дейін артқанда радиометр көрсетуі неше есе артады?',
      'Сіз тапқан $σ$ мәні $5,67·10^{-8} "Вт/(м²·К⁴)"$-тан қаншалықты ерекшеленеді?',
    ],
  },
  en: {
    aim: 'To study black-body radiation: compare Planck’s law with the classical Rayleigh–Jeans law, measure with a radiometer how the radiated power depends on temperature, and find the Stefan–Boltzmann constant.',
    equipment: ['A black-body model (a heated cavity furnace with a small opening)', 'An optical pyrometer', 'A thermopile radiometer (with range switch)', 'A spectrometer'],
    theory: [
      'Classical physics (the Rayleigh–Jeans law) gives $$M_λ = {2πckT}/{λ^4}$$ At short wavelengths this grows without limit: the “ultraviolet catastrophe”. Experiment shows nothing of the kind.',
      'Planck assumed that radiation is given off in quanta of energy $E = hν$. Then $$M_λ = {2πhc^2}/{λ^5}·1/{e^{{hc}/{λkT}} - 1}$$ This formula agrees with experiment completely.',
      'The peak of the spectrum follows Wien’s law $λ_"max" = b/T$, $b = 2.9·10^{-3} "m·K"$. The total exitance of 1 m² of surface is $$M = σT^4$$',
      'If the opening of the furnace has area $S_1$, the radiometer’s detector has area $S_2$ and they are $r$ apart, the power on the detector is $$P = {σT^4 S_1 S_2}/{πr^2}$$ where $S_1 = S_2 = 1 "cm²"$ and $r = 25 "cm"$.',
    ],
    steps: [
      'Choose the furnace temperature, starting from $800 "K"$. Compare Planck’s curve with the classical one on the spectrum.',
      'Read the radiometer needle in the magnifier (the range switches by itself) and enter the reading.',
      'Press "Record in the table". Repeat for at least 6 temperatures.',
      'Is the graph of $P(T^4)$ a straight line through the origin? Find the mean of the $σ$ values in the table.',
    ],
    questions: [
      'At which wavelengths does the classical curve agree with Planck’s curve, and where does it fail completely?',
      'Why does Planck’s hypothesis remove the “ultraviolet catastrophe”?',
      'How many times does the radiometer reading grow when the temperature rises from 800 K to 1600 K?',
      'How far is your value of $σ$ from $5.67·10^{-8} "W/(m²·K⁴)"$?',
    ],
  },
};

const W = 900, H = 480;
const PX = 470, PY = 44, PW = 400, PH = 250, XMAX = 10000;
const MX = 330, MY = 385, MW = 170;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Қара дене пеші, радиометр және сәуле шығару спектрі', T: 'Температура T', K: 'К', cl: 'Классикалық қисық', show: 'көрсету', hide: 'жасыру', P: 'Радиометр көрсетуі P', mW: 'мВт', need: 'Радиометр көрсетуін енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Радиометр ${v} мВт көрсетеді.`, furn: 'Пеш', det: 'Радиометр', pyr: 'Пирометр', planck: 'Планк заңы', rj: 'Рэлей–Джинс', cat: 'ультракүлгін апат', vis: 'көрінетін', range: (v: string) => `ауқым 0…${v} мВт`, peak: (v: string) => `λmax = ${v} нм`, col: { n: '№', T: 'T, К', P: 'P, мВт', T4: 'T⁴, 10¹² К⁴', s: 'σ, 10⁻⁸ Вт/(м²·К⁴)', ch: 'Тексеру' }, chart: 'Радиометр көрсетуінің T⁴-ке тәуелділігі', mean: (v: string) => `Орташа $σ ≈ ${v}·10^{-8} "Вт/(м²·К⁴)"$`, y: 'Mλ, кВт/(м²·мкм)', x: 'λ, нм' },
      { scene: 'A black-body furnace, a radiometer and the radiation spectrum', T: 'Temperature T', K: 'K', cl: 'Classical curve', show: 'show', hide: 'hide', P: 'Radiometer reading P', mW: 'mW', need: 'Enter the radiometer reading.', ok: 'Correct!', bad: (v: string) => `Wrong. The radiometer shows ${v} mW.`, furn: 'Furnace', det: 'Radiometer', pyr: 'Pyrometer', planck: 'Planck’s law', rj: 'Rayleigh–Jeans', cat: 'ultraviolet catastrophe', vis: 'visible', range: (v: string) => `range 0…${v} mW`, peak: (v: string) => `λmax = ${v} nm`, col: { n: 'No.', T: 'T, K', P: 'P, mW', T4: 'T⁴, 10¹² K⁴', s: 'σ, 10⁻⁸ W/(m²·K⁴)', ch: 'Check' }, chart: 'Radiometer reading against T⁴', mean: (v: string) => `Mean $σ ≈ ${v}·10^{-8} "W/(m²·K⁴)"$`, y: 'Mλ, kW/(m²·µm)', x: 'λ, nm' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let T = 1200, showRJ = true, shown = 0;
    const tS = c.slider({ label: S.T, unit: S.K, min: 800, max: 2500, step: 50, value: T, onInput: (v) => { T = v; pE.clear(); } });
    const rSel = c.select<string>({ label: S.cl, options: [{ value: '1', text: S.show }, { value: '0', text: S.hide }], value: '1', onChange: (v) => (showRJ = v === '1') });
    const pE = c.entry({ label: S.P, unit: S.mW });
    type Row = { T: number; P: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = pE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const t = detectorPower(T), rg = rangeFor(t), ok = N.withinHalf(a, t, rg.minor);
      table.add({ T, P: a, ok });
      dots.points.push([T ** 4 / 1e12, a]);
      const k = fitOrigin(dots.points);
      line.points = [[0, 0], [40, k * 40]];
      chart.draw();
      const sig = table.rows.reduce((s, r) => s + sigmaFrom(r.P, r.T), 0) / table.rows.length;
      mean.set(S.mean(c.n(sig / 1e-8, 2)));
      c.msg.say(ok ? S.ok : S.bad(c.n(t, 1)));
      c.result({ T_K: T, P_mW: a });
    }, 'pri');
    const mean = c.note('');
    c.panel(c.group('', tS.el, rSel.el), c.group('', pE.el, c.acts(recB), mean.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.T, cell: (r) => c.n(r.T, 0) },
      { head: S.col.P, cell: (r) => c.n(r.P, 2) },
      { head: S.col.T4, cell: (r) => c.n(r.T ** 4 / 1e12, 2) },
      { head: S.col.s, cell: (r) => c.n(sigmaFrom(r.P, r.T) / 1e-8, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('T⁴, 10¹² К⁴', 'T⁴, 10¹² K⁴'), yLabel: c.t('P, мВт', 'P, mW'), x: [0, 40], y: [0, 120], legend: true });
    const dots = chart.add({ name: c.t('өлшеу', 'measured'), color: '#d64535', points: [], dots: true });
    const line = chart.add({ name: c.t('түзу', 'line'), color: '#9aa1ad', points: [], dash: [6, 4] });

    const niceStep = (span: number) => { const raw = span / 5, p = 10 ** Math.floor(Math.log10(raw)), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
    c.view3d(() => ({ T }));
    c.loop((dt, time) => {
      const P = detectorPower(T), rg = rangeFor(P);
      shown += (P - shown) * Math.min(1, dt * 4);
      st.begin();
      // furnace with a glowing opening, pyrometer
      kit.box(ctx, 30, 110, 170, 150, '#7b6a5a', D.line, 6);
      kit.box(ctx, 46, 126, 138, 118, '#3a302a', null, 4);
      ctx.fillStyle = F.tempColor(T); ctx.globalAlpha = Math.min(1, (T - 650) / 900);
      ctx.beginPath(); ctx.arc(115, 185, 46, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
      kit.box(ctx, 196, 175, 14, 20, F.tempColor(T), D.line, 2);
      kit.txt(ctx, S.furn, 115, 276, { size: 12, color: D.mute });
      N.lcd(ctx, 46, 40, 136, `${c.n(T, 0)} ${S.K}`, S.pyr);
      // radiation to the detector at distance r
      for (let k = 0; k < 4; k++) {
        const p = (time * 0.8 + k / 4) % 1, x = 216 + p * 150;
        ctx.strokeStyle = 'rgba(217,130,43,0.6)'; ctx.lineWidth = 2; ctx.beginPath();
        for (let q = 0; q <= 10; q++) ctx.lineTo(x + q * 2, 185 + Math.sin(q * 1.4 - time * 16) * 3);
        ctx.stroke();
      }
      kit.arrow(ctx, 210, 222, 380, 222, D.mute, 1.2, 7); kit.arrow(ctx, 380, 222, 210, 222, D.mute, 1.2, 7);
      kit.txt(ctx, `r = ${c.n(R * 100, 0)} ${c.t('см', 'cm')}`, 295, 236, { size: 11, color: D.mute });
      ctx.fillStyle = '#c9ced6'; ctx.beginPath(); ctx.moveTo(380, 165); ctx.lineTo(410, 150); ctx.lineTo(410, 220); ctx.lineTo(380, 205); ctx.closePath(); ctx.fill(); ctx.strokeStyle = D.line; ctx.stroke();
      kit.box(ctx, 374, 172, 8, 26, '#1f1f1f', null, 1);
      kit.txt(ctx, S.det, 400, 140, { size: 12, color: D.mute });
      kit.line(ctx, 410, 185, 430, 185, D.line, 2); kit.line(ctx, 430, 185, 430, 300, D.line, 2); kit.line(ctx, 430, 300, MX + 40, 300, D.line, 2); kit.line(ctx, MX + 40, 300, MX + 40, MY - 61, D.line, 2);
      const meter = () => F.meter(ctx, { x: MX, y: MY, w: MW, value: shown, max: rg.max, minor: rg.minor, major: rg.major, unit: S.mW, fmt: (v) => c.n(v, rg.major < 1 ? 1 : 0) });
      meter();
      kit.txt(ctx, S.range(c.n(rg.max, 0)), MX, MY + MW * 0.36 + 14, { size: 11, color: D.mute });
      kit.inset(ctx, [MX - 58, MY - 52, 116, 50], [30, 320, 200, 100], meter, c.t('Ұлғайтқыш', 'Magnifier'));
      // spectrum: Planck and the classical curve
      const pk = planck(peakNm(T), T), y1 = pk * 1.2 / 1000, ys = niceStep(y1);
      const { X, Y } = F.plotFrame(ctx, { x: PX, y: PY, w: PW, h: PH, x0: 0, x1: XMAX, y0: 0, y1, xStep: 2000, yStep: ys, xLabel: S.x, yLabel: S.y, fmtX: (v) => c.n(v, 0), fmtY: (v) => c.n(v, ys < 1 ? 1 : 0) });
      ctx.fillStyle = 'rgba(122,79,194,0.08)'; ctx.fillRect(X(380), PY, X(750) - X(380), PH);
      for (let nm = 380; nm < 750; nm += 6) { ctx.fillStyle = F.wavelengthColor(nm, 0.9); ctx.fillRect(X(nm), PY + PH - 6, X(nm + 6) - X(nm) + 0.5, 6); }
      kit.txt(ctx, S.vis, X(750) + 4, PY + PH - 12, { size: 10, color: D.mute, align: 'left' });
      ctx.save(); ctx.beginPath(); ctx.rect(PX, PY, PW, PH); ctx.clip();
      if (showRJ) {
        ctx.strokeStyle = D.ac; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath();
        for (let i = 0; i <= 200; i++) { const nm = 300 + (i / 200) * (XMAX - 300), v = Math.min(y1 * 3, rayleighJeans(nm, T) / 1000); i ? ctx.lineTo(X(nm), Y(v)) : ctx.moveTo(X(nm), Y(v)); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.fillStyle = 'rgba(217,130,43,0.18)'; ctx.strokeStyle = D.orange; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(X(0), Y(0));
      for (let i = 1; i <= 250; i++) { const nm = (i / 250) * XMAX; ctx.lineTo(X(nm), Y(planck(nm, T) / 1000)); }
      ctx.lineTo(X(XMAX), Y(0)); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      const xp = X(Math.min(XMAX, peakNm(T)));
      kit.line(ctx, xp, Y(pk / 1000), xp, PY + PH, D.orange, 1, [3, 3]);
      kit.txt(ctx, S.peak(c.n(peakNm(T), 0)), Math.min(xp + 6, PX + PW - 90), Y(pk / 1000) - 12, { size: 11, align: 'left', color: D.orange, weight: 600, bg: 'rgba(255,255,255,0.85)' });
      // legend under the plot, so it never meets the peak label
      const LY = PY + PH + 48;
      kit.line(ctx, PX, LY, PX + 24, LY, D.orange, 2.5); kit.txt(ctx, S.planck, PX + 30, LY, { size: 12, align: 'left' });
      if (showRJ) {
        kit.line(ctx, PX + 170, LY, PX + 194, LY, D.ac, 2, [6, 4]); kit.txt(ctx, S.rj, PX + 200, LY, { size: 12, align: 'left' });
        // where the classical curve leaves the top of the plot
        let xe = XMAX; for (let nm = 300; nm <= XMAX; nm += 20) if (rayleighJeans(nm, T) / 1000 <= y1) { xe = nm; break; }
        kit.txt(ctx, `${S.cat} ↑`, Math.min(X(xe) + 4, PX + PW - 4), PY + 12, { size: 11, align: X(xe) + 140 > PX + PW ? 'right' : 'left', color: D.ac, weight: 600, bg: 'rgba(255,255,255,0.85)' });
      }
      kit.txtWrap(ctx, c.t(`Шыңдағы фотон энергиясы hν = ${c.n(N.HC / peakNm(T), 2)} эВ. Қисық астындағы аудан — толық сәуле шығарғыштық M; ол T⁴-ке пропорционал.`, `Photon energy at the peak hν = ${c.n(N.HC / peakNm(T), 2)} eV. The area under the curve is the total exitance M, which grows as T⁴.`), PX, PY + PH + 76, PW, { size: 12, color: D.mute, align: 'left' });
    });
    c.msg.say(c.t('Температураны өзгертіп, радиометр көрсетуін оқыңыз.', 'Change the temperature and read the radiometer.'));
  },
});
