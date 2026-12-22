/** 11.3B-6 A particle in a potential well: read the energy levels of an electron in wells of different width, plot Eₙ against n²/L² and find h²/(8m); look at the standing waves and the probability of finding the electron. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { energy, wavelengthN, psi, probability, photonNm, axis, fitOrigin, K } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Шексіз терең потенциалдық шұңқырдағы электронның энергия деңгейлерін зерттеу: деңгей энергиясының кванттық санға және шұңқыр еніне тәуелділігін өлшеу, $h^2/{8m}$ тұрақтысын табу, толқындық функция мен бөлшекті табу ықтималдығын бақылау.',
    equipment: ['Шұңқырдағы электронның компьютерлік моделі', 'Энергия шкаласы (эВ) және ұлғайтқыш', 'Ықтималдықты өлшейтін жылжымалы «детектор» аймағы'],
    theory: [
      'Ені $L$ шұңқыр ішінде электронға күш әсер етпейді, ал оның қабырғаларынан шыға алмайды. Де Бройль толқыны шұңқырда тұрғын толқын түзеді: шұңқырға бүтін сан жарты толқын сияды, $$L = n λ/2, n = 1, 2, 3, …$$',
      'Импульс $p = h/λ$, энергия $E = p^2/{2m}$ болғандықтан, электрон энергиясы тек дискретті мәндерді қабылдайды: $$E_n = {n^2 h^2}/{8mL^2}$$ Ең төменгі энергия $E_1$ нөлге тең емес — бөлшек шұңқырда тыныш тұра алмайды.',
      'Толқындық функция $ψ_n = √{2/L} "sin" {nπx}/L$. Электронды $x$ нүктесінің маңынан табу ықтималдығы $|ψ_n|^2$-қа пропорционал: $n$ деңгейде $n − 1$ түйін бар, онда электрон ешқашан табылмайды.',
      'Электрон $m$ деңгейден $n$ деңгейге көшкенде энергиясы $E_m − E_n$ фотон шығарады, оның толқын ұзындығы $λ = {hc}/{E_m − E_n}$.',
    ],
    steps: [
      'Шұңқыр енін $L$ және кванттық санды $n$ таңдаңыз. Қызыл деңгейдің энергиясын шкаладан (ұлғайтқыштан) оқып, енгізіңіз.',
      '«Кестеге жазу» батырмасын басыңыз. Әртүрлі $n$ және әртүрлі $L$ үшін кемінде 6 өлшеу жасаңыз.',
      '$E_n$-нің $n^2/L^2$-қа тәуелділік графигін қараңыз. Түзудің еңісі $k = h^2/{8m}$; одан электрон массасын табыңыз.',
      'Детектор аймағын тінтуірмен жылжытып, электронды шұңқырдың әр бөлігінен табу ықтималдығын әр деңгей үшін салыстырыңыз.',
    ],
    questions: [
      'Шұңқыр енін 2 есе кішірейткенде деңгейлер энергиясы қалай өзгерді? Неге?',
      'Неге электронның ең төменгі энергиясы нөлге тең емес?',
      '$n = 2$ деңгейде электронды шұңқырдың дәл ортасынан табу ықтималдығы неге нөлге тең?',
      'Шұңқыр кеңейген сайын деңгейлер бір-біріне жақындайды. Үлкен денелер үшін бұл нені білдіреді?',
    ],
  },
  en: {
    aim: 'To study the energy levels of an electron in an infinitely deep potential well: measure how the energy of a level depends on the quantum number and on the width of the well, find the constant $h^2/{8m}$, and look at the wave function and the probability of finding the particle.',
    equipment: ['A computer model of an electron in a well', 'An energy scale (eV) with a magnifier', 'A movable "detector" region that measures probability'],
    theory: [
      'Inside a well of width $L$ no force acts on the electron, but it cannot leave through the walls. Its de Broglie wave forms a standing wave: a whole number of half-waves fits into the well, $$L = n λ/2, n = 1, 2, 3, …$$',
      'Since the momentum is $p = h/λ$ and the energy is $E = p^2/{2m}$, the energy of the electron takes only discrete values: $$E_n = {n^2 h^2}/{8mL^2}$$ The lowest energy $E_1$ is not zero: the particle can never be at rest in the well.',
      'The wave function is $ψ_n = √{2/L} "sin" {nπx}/L$. The probability of finding the electron near a point $x$ is proportional to $|ψ_n|^2$. Level $n$ has $n − 1$ nodes, where the electron is never found.',
      'When the electron goes from level $m$ down to level $n$, it gives off a photon of energy $E_m − E_n$ and wavelength $λ = {hc}/{E_m − E_n}$.',
    ],
    steps: [
      'Choose the width of the well $L$ and the quantum number $n$. Read the energy of the red level on the scale (in the magnifier) and enter it.',
      'Press "Record in the table". Make at least 6 measurements for different $n$ and different $L$.',
      'Look at the graph of $E_n$ against $n^2/L^2$. The slope of the line is $k = h^2/{8m}$; find the mass of the electron from it.',
      'Drag the detector region with the mouse and compare the probability of finding the electron in different parts of the well for each level.',
    ],
    questions: [
      'How did the energies of the levels change when the well became 2 times narrower? Why?',
      'Why is the lowest energy of the electron not zero?',
      'Why is the probability of finding the electron exactly in the middle of the well zero on level $n = 2$?',
      'The levels come closer together as the well gets wider. What does this mean for large bodies?',
    ],
  },
};

const W = 900, H = 480;
const AX = 100, Y0 = 440, Y1 = 70, CX = 340, PXNM = 200, WAVE = 22;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Потенциалдық шұңқыр, энергия деңгейлері, толқындық функциялар және энергия шкаласы', L: 'Шұңқыр ені L', n: 'Кванттық сан n', nm: 'нм', eV: 'эВ', view: 'Көрсету', psi: 'Толқындық функция ψ', psi2: 'Ықтималдық тығыздығы |ψ|²', En: 'Деңгей энергиясы Eₙ', need: 'Деңгей энергиясын енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Деңгей энергиясы ≈ ${v} эВ.`, E: 'E, эВ', mag: 'Ұлғайтқыш', det: 'детектор', wall: 'U = ∞', drag: 'Детекторды тінтуірмен жылжытыңыз', col: { i: '№', L: 'L, нм', n: 'n', x: 'n²/L², нм⁻²', E: 'Eₙ, эВ', ch: 'Тексеру' }, chart: 'Деңгей энергиясының n²/L²-қа тәуелділігі', res: (k: string, m: string) => `Графиктен: $k ≈ ${k} "эВ·нм"^2$, $m = h^2/{8k} ≈ ${m}·10^{-31} "кг"$` },
      { scene: 'A potential well, energy levels, wave functions and an energy scale', L: 'Width of the well L', n: 'Quantum number n', nm: 'nm', eV: 'eV', view: 'Show', psi: 'Wave function ψ', psi2: 'Probability density |ψ|²', En: 'Energy of the level Eₙ', need: 'Enter the energy of the level.', ok: 'Correct!', bad: (v: string) => `Wrong. The energy of the level is ≈ ${v} eV.`, E: 'E, eV', mag: 'Magnifier', det: 'detector', wall: 'U = ∞', drag: 'Drag the detector with the mouse', col: { i: 'No.', L: 'L, nm', n: 'n', x: 'n²/L², nm⁻²', E: 'Eₙ, eV', ch: 'Check' }, chart: 'Energy of a level against n²/L²', res: (k: string, m: string) => `From the graph: $k ≈ ${k} "eV·nm"^2$, $m = h^2/{8k} ≈ ${m}·10^{-31} "kg"$` },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let L = 1, n = 1, sq = false, u = 0.5;
    const lS = c.slider({ label: S.L, unit: S.nm, min: 0.4, max: 2, step: 0.05, value: 1, digits: 2, onInput: (v) => { L = v; eE.clear(); } });
    const nS = c.slider({ label: S.n, unit: '', min: 1, max: 5, step: 1, value: 1, onInput: (v) => { n = v; eE.clear(); } });
    const vSel = c.select<'p' | 'q'>({ label: S.view, options: [{ value: 'p', text: S.psi }, { value: 'q', text: S.psi2 }], value: 'p', onChange: (v) => { sq = v === 'q'; } });
    const eE = c.entry({ label: S.En, unit: S.eV });
    type Row = { L: number; n: number; E: number; ok: boolean };
    const ax = () => axis(energy(n + 1, L));
    const dig = (v: number) => Math.max(0, Math.min(3, -Math.floor(Math.log10(v) + 1e-9)));
    const recB = c.button(c.w.record, () => {
      const a = eE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const t = energy(n, L), g = ax(), ok = Math.abs(a - t) <= g.minor / 2 + 1e-9 + kit.slack(t);
      table.add({ L, n, E: a, ok });
      pts.points.push([(n * n) / (L * L), a]);
      const k = fitOrigin(pts.points);
      const xm = Math.max(...pts.points.map((q) => q[0])) * 1.05;
      fit.points = [[0, 0], [xm, xm * k]];
      res.set(S.res(c.n(k, 3), c.n((6.62607015e-34 ** 2 / (8 * k * 1.602176634e-19 * 1e-18)) * 1e31, 1)));
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t, dig(g.minor) + 1)));
      c.result({ L_nm: L, n, E_eV: a });
    }, 'pri');
    const res = c.note('');
    c.panel(c.group('', lS.el, nS.el, vSel.el), c.group('', eE.el, c.acts(recB), res.el));
    const table = c.table<Row>([
      { head: S.col.i, cell: (_, i) => String(i + 1) },
      { head: S.col.L, cell: (r) => c.n(r.L, 2) },
      { head: S.col.n, cell: (r) => String(r.n) },
      { head: S.col.x, cell: (r) => c.n((r.n * r.n) / (r.L * r.L), 2) },
      { head: S.col.E, cell: (r) => c.n(r.E, 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('n²/L², нм⁻²', 'n²/L², nm⁻²'), yLabel: S.E, x: [0, 10], y: [0, 4], autoX: true, autoY: true });
    const fit = chart.add({ name: '', color: D.ac, points: [], dash: [6, 4] });
    const pts = chart.add({ name: '', color: D.red, points: [], dots: true });

    const yOf = (E: number) => Y0 - (E / ax().max) * (Y0 - Y1);
    const x0 = () => CX - (L * PXNM) / 2, x1 = () => CX + (L * PXNM) / 2;
    F.dragger(st, {
      pick: (x, y) => (x >= x0() - 10 && x <= x1() + 10 && y > Y1 && y < Y0 ? 1 : null),
      move: (_, x) => { u = Math.max(0.125, Math.min(0.875, (x - x0()) / (x1() - x0()))); },
      drop: () => {},
    });
    const scaleAt = () => {
      const g = ax();
      kit.line(ctx, AX, Y0, AX, Y1 - 6, D.ink, 1.5);
      kit.scale(ctx, { x: AX, y: Y0, from: 0, to: g.max, px: (Y0 - Y1) / g.max, minor: g.minor, major: g.major, vertical: true, side: -1, tick: 10, size: 10, fmt: (v) => c.n(v, dig(g.major)) });
      const y = yOf(energy(n, L));
      kit.line(ctx, AX + 1, y, x0(), y, D.red, 1.5, [4, 3]);
    };
    c.view3d(() => ({ L, n, sq, u }));
    c.loop((_, T) => {
      st.begin();
      const g = ax(), a = x0(), b = x1();
      kit.txt(ctx, S.E, AX, Y1 - 22, { size: 12, weight: 600 });
      scaleAt();
      // walls and floor
      ctx.fillStyle = '#dfe3ea'; ctx.fillRect(a - 26, Y1 - 10, 26, Y0 - Y1 + 10); ctx.fillRect(b, Y1 - 10, 26, Y0 - Y1 + 10);
      kit.line(ctx, a, Y1 - 10, a, Y0, D.ink, 2.5); kit.line(ctx, b, Y1 - 10, b, Y0, D.ink, 2.5); kit.line(ctx, a, Y0, b, Y0, D.ink, 2.5);
      kit.txt(ctx, S.wall, a - 13, Y1 - 22, { size: 10, color: D.mute }); kit.txt(ctx, S.wall, b + 13, Y1 - 22, { size: 10, color: D.mute });
      kit.arrow(ctx, a, Y0 + 16, b, Y0 + 16, D.mute, 1, 6); kit.arrow(ctx, b, Y0 + 16, a, Y0 + 16, D.mute, 1, 6);
      kit.txt(ctx, `L = ${c.n(L, 2)} ${S.nm}`, CX, Y0 + 30, { size: 12, bg: '#fff' });
      // detector band
      const da = a + (u - 0.125) * (b - a), db = a + (u + 0.125) * (b - a);
      ctx.fillStyle = 'rgba(29,43,216,0.08)'; ctx.fillRect(da, Y1, db - da, Y0 - Y1);
      kit.line(ctx, da, Y1, da, Y0, 'rgba(29,43,216,0.45)', 1, [3, 3]); kit.line(ctx, db, Y1, db, Y0, 'rgba(29,43,216,0.45)', 1, [3, 3]);
      kit.txt(ctx, S.det, (da + db) / 2, Y1 + 8, { size: 10, color: D.ac });
      // levels with their waves
      const levels: number[] = [];
      for (let k = 1; energy(k, L) <= g.max + 1e-9 && k <= 12; k++) levels.push(k);
      levels.forEach((k, i) => {
        const y = yOf(energy(k, L)), sel = k === n;
        const gap = Math.min(i > 0 ? y - yOf(energy(k - 1, L)) : Y0 - y, i < levels.length - 1 ? yOf(energy(k, L)) - yOf(energy(k + 1, L)) : 60);
        kit.line(ctx, a, y, b, y, sel ? D.red : '#9aa1ad', sel ? 2 : 1.2);
        kit.txt(ctx, `n = ${k}`, b + 34, y, { size: 11, align: 'left', color: sel ? D.red : D.mute });
        const amp = Math.min(WAVE, Math.abs(gap) * 0.42);
        if (amp < 4) return;
        ctx.strokeStyle = sel ? D.ac : 'rgba(29,43,216,0.35)'; ctx.lineWidth = sel ? 2.2 : 1.2; ctx.beginPath();
        for (let j = 0; j <= 120; j++) {
          const f = j / 120, p = psi(k, f * L, L) / Math.SQRT2;
          const v = sq ? p * p : p * Math.cos(T * 2 * k * k * 0.6);
          const X = a + f * (b - a), Y = y - amp * v;
          j ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
        }
        ctx.stroke();
      });
      // magnifier on the scale
      const yl = yOf(energy(n, L));
      kit.inset(ctx, [AX - 46, yl - 22, 70, 44], [610, 56, 260, 150], () => {
        // finer labels in the magnifier: every second small division is numbered
        kit.line(ctx, AX, Y0, AX, Y1 - 6, D.ink, 1.5);
        kit.scale(ctx, { x: AX, y: Y0, from: 0, to: g.max, px: (Y0 - Y1) / g.max, minor: g.minor, major: 2 * g.minor, vertical: true, side: -1, tick: 7, size: 3.6, fmt: (v) => c.n(v, dig(g.minor * 2)) });
        kit.line(ctx, AX + 1, yl, x0(), yl, D.red, 0.8, [2, 1.5]);
      }, S.mag);
      // facts on the right
      const P = probability(n, u - 0.125, u + 0.125), lam = wavelengthN(n, L);
      const lines = [
        `λₙ = 2L/n = ${c.n(lam, 2)} ${S.nm}`,
        c.t(`Детектордағы ықтималдық: P = ${c.n(P, 2)}`, `Probability in the detector: P = ${c.n(P, 2)}`),
        n > 1 ? c.t(`Фотон (n = ${n} → ${n - 1}): λ = ${c.n(photonNm(n, n - 1, L), 0)} нм`, `Photon (n = ${n} → ${n - 1}): λ = ${c.n(photonNm(n, n - 1, L), 0)} nm`) : c.t('Негізгі күй: төмен деңгей жоқ', 'Ground state: no lower level'),
        c.t(`Түйіндер саны: n − 1 = ${n - 1}`, `Number of nodes: n − 1 = ${n - 1}`),
      ];
      lines.forEach((s, i) => kit.txt(ctx, s, 610, 236 + i * 24, { size: 13, align: 'left', color: i === 1 ? D.ac : D.ink }));
      kit.box(ctx, 610, 336, 260 * P, 12, 'rgba(29,43,216,0.55)', null, 2); kit.box(ctx, 610, 336, 260, 12, 'transparent', D.line, 2);
      kit.txt(ctx, S.drag, 610, 372, { size: 11, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Қызыл деңгейдің энергиясын ұлғайтқыштан оқыңыз.', 'Read the energy of the red level in the magnifier.'));
  },
});
