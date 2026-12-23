/** 9.4A-2 Thermal radiation: read the peak of a black-body spectrum at several temperatures and check Wien's law. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { planck, peakNm, power, plotRange, BODIES, WIEN } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Абсолют қара дененің сәуле шығару спектрін зерттеу: спектр максимумының толқын ұзындығы температураға қалай тәуелді екенін анықтап, Виннің ығысу заңын тексеру.',
    equipment: ['Абсолют қара дененің моделі (температурасы реттелетін қыздырғыш)', 'Спектрометр (спектрлік сәуле шығару графигі)', 'Жылжымалы курсор'],
    theory: [
      'Кез келген қызған дене электромагниттік толқындар шығарады. Бұл — жылулық сәуле шығару. Суық денелер негізінен инфрақызыл сәуле шығарады, қатты қызған денелер көрінетін жарық шығарады.',
      'Спектр максимумына сәйкес толқын ұзындығы температураға кері пропорционал (Виннің ығысу заңы): $$λ_"max" = b/T$$ мұндағы $b = 2,9·10^{-3} "м·К"$.',
      '1 м² беттің бір секундта шығаратын толық қуаты температураның төртінші дәрежесіне пропорционал (Стефан–Больцман заңы): $$P = σT^4$$ $σ = 5,67·10^{-8} "Вт/(м²·К⁴)"$.',
      'Планк сәуле энергиясы $E = hν$ үлестермен (кванттармен) шығарылады деп болжап, спектрдің пішінін дәл түсіндірді. Кванттық физика осыдан басталды.',
    ],
    steps: [
      'Температураны немесе дайын денені таңдаңыз. Спектрдің пішініне және дененің түсіне назар аударыңыз.',
      'Графикті басып немесе тінтуірмен сүйреп, курсорды спектр максимумына қойыңыз. $λ_"max"$ мәнін оқыңыз.',
      'Оны енгізіп, «Кестеге жазу» батырмасын басыңыз. Кемінде 5 түрлі температурада қайталаңыз.',
      'Кестеде $λ_"max"·T$ көбейтіндісін салыстырыңыз. График $λ_"max"(1/T)$ түзу бола ма? Оның еңісі $b$-ға тең.',
    ],
    questions: [
      'Температура артқанда спектр максимумы қалай ығысады? Неге қызған темір алдымен қызыл, сосын ақ-сары болып жарқырайды?',
      'Неге адам денесінің сәулесін көзбен көрмейміз, бірақ тепловизор көреді?',
      'Сириус пен Күннің қайсысы көгілдір көрінеді? Неге?',
      'Температура 2 есе артса, 1 м² беттің шығаратын қуаты неше есе артады?',
    ],
  },
  en: {
    aim: 'To study the radiation spectrum of a black body: find how the wavelength of the peak depends on temperature and check Wien’s displacement law.',
    equipment: ['A black-body model (a heater with adjustable temperature)', 'A spectrometer (graph of spectral radiation)', 'A movable cursor'],
    theory: [
      'Every warm body gives off electromagnetic waves: thermal radiation. Cool bodies give off mostly infrared; very hot bodies also give off visible light.',
      'The wavelength of the peak of the spectrum is inversely proportional to the temperature (Wien’s displacement law): $$λ_"max" = b/T$$ where $b = 2.9·10^{-3} "m·K"$.',
      'The total power given off by 1 m² of surface grows as the fourth power of temperature (Stefan–Boltzmann law): $$P = σT^4$$ $σ = 5.67·10^{-8} "W/(m²·K⁴)"$.',
      'Planck explained the exact shape of the spectrum by assuming that radiation is given off in portions (quanta) of energy $E = hν$. This was the start of quantum physics.',
    ],
    steps: [
      'Choose a temperature or a ready body. Notice the shape of the spectrum and the colour of the body.',
      'Click or drag on the graph to put the cursor on the peak of the spectrum. Read $λ_"max"$.',
      'Enter it and press "Record in the table". Repeat for at least 5 temperatures.',
      'Compare the products $λ_"max"·T$ in the table. Is the graph of $λ_"max"(1/T)$ a straight line? Its slope equals $b$.',
    ],
    questions: [
      'How does the peak move when the temperature rises? Why does heated iron glow first red and then yellowish white?',
      'Why can we not see the radiation of the human body with our eyes, while a thermal camera can?',
      'Which looks bluish, Sirius or the Sun? Why?',
      'If the temperature doubles, how many times more power does 1 m² of surface give off?',
    ],
  },
};

const W = 900, H = 440;
const PX = 330, PY = 40, PW = 540, PH = 330;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Қызған дене және оның спектрлік сәуле шығару графигі', T: 'Температура T', body: 'Дене', custom: 'Өз мәнім', lmax: 'Спектр максимумы λmax', need: 'λmax мәнін енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. λmax ≈ ${v} нм. Курсорды қисықтың ең биік нүктесіне қойыңыз.`, vis: 'көрінетін', ir: 'инфрақызыл', uv: 'УК', cur: (l: string, p: string) => `Курсор: λ = ${l} нм, ${p} % максимумнан`, y: 'Сәуле шығару (максимумға қатысты)', x: 'λ, нм', P: (v: string) => `1 м² беттің қуаты: ${v}`, col: { n: '№', T: 'T, К', l: 'λmax, нм', lT: 'λmax·T, 10⁻³ м·К', P: 'P = σT⁴, Вт/м²', ch: 'Тексеру' }, chart: 'Спектр максимумының 1/T-ге тәуелділігі', K: 'К' },
      { scene: 'A hot body and its spectral radiation graph', T: 'Temperature T', body: 'Body', custom: 'My own value', lmax: 'Peak of the spectrum λmax', need: 'Enter λmax.', ok: 'Correct!', bad: (v: string) => `Wrong. λmax ≈ ${v} nm. Put the cursor on the highest point of the curve.`, vis: 'visible', ir: 'infrared', uv: 'UV', cur: (l: string, p: string) => `Cursor: λ = ${l} nm, ${p} % of the peak`, y: 'Radiation (relative to the peak)', x: 'λ, nm', P: (v: string) => `Power of 1 m² of surface: ${v}`, col: { n: 'No.', T: 'T, K', l: 'λmax, nm', lT: 'λmax·T, 10⁻³ m·K', P: 'P = σT⁴, W/m²', ch: 'Check' }, chart: 'Peak wavelength against 1/T', K: 'K' },
    );
    const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    const sci = (v: number) => { const e = Math.floor(Math.log10(v)); return `${c.n(v / 10 ** e, 2)}·10${String(e).split('').map((d) => SUP[Number(d)]).join('')}`; };
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let T = 5778, cur = 300, Tshow = T;
    const bSel = c.select<string>({ label: S.body, options: [{ value: '-1', text: S.custom }, ...BODIES.map((b, i) => ({ value: String(i), text: `${b[L]} (${b.T} ${S.K})` }))], value: '4', onChange: (v) => { if (v !== '-1') tS.set(BODIES[Number(v)].T); } });
    const tS = c.slider({ label: S.T, unit: S.K, min: 300, max: 12000, step: 10, value: T, onInput: (v) => { T = v; lE.clear(); cur = Math.min(cur, plotRange(T)); const sel = bSel.el.querySelector('select')!; if (!BODIES.some((b) => b.T === v)) sel.value = '-1'; } });
    const lE = c.entry({ label: S.lmax, unit: c.t('нм', 'nm') });
    type Row = { T: number; l: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = lE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const t = peakNm(T), ok = Math.abs(a - t) <= 0.04 * t + kit.slack(t);
      table.add({ T, l: a, ok });
      dots.points.push([1000 / T, a / 1000]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t, 0)));
      c.result({ T_K: T, lambda_max_nm: a });
    }, 'pri');
    c.panel(c.group('', bSel.el, tS.el), c.group('', lE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.T, cell: (r) => c.n(r.T, 0) },
      { head: S.col.l, cell: (r) => c.n(r.l, 0) },
      { head: S.col.lT, cell: (r) => c.n((r.l * 1e-9 * r.T) / 1e-3, 2) },
      { head: S.col.P, cell: (r) => sci(power(r.T)) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('1/T, 10⁻³ К⁻¹', '1/T, 10⁻³ K⁻¹'), yLabel: c.t('λmax, мкм', 'λmax, µm'), x: [0, 3.4], y: [0, 10], legend: true });
    const dots = chart.add({ name: c.t('өлшеу', 'measured'), color: '#d64535', points: [], dots: true });
    chart.add({ name: 'λmax = b/T', color: '#9aa1ad', points: [[0, 0], [3.4, WIEN * 1e3 * 3.4]], dash: [6, 4] });

    F.dragger(st, {
      pick: (x, y) => (x >= PX && x <= PX + PW && y >= PY - 10 && y <= PY + PH + 10 ? 1 : null),
      move: (_, x) => { cur = Math.max(0, Math.min(1, (x - PX) / PW)) * plotRange(T); },
      drop: () => {},
    });

    c.view3d(() => ({ T, cur }));
    c.loop((dt) => {
      Tshow += (T - Tshow) * Math.min(1, dt * 6);
      st.begin();
      // the hot body
      const glow = Math.min(1, Math.max(0, (Tshow - 750) / 1500));
      const g = ctx.createRadialGradient(150, 170, 10, 150, 170, 120);
      g.addColorStop(0, F.tempColor(Tshow).replace('rgb', 'rgba').replace(')', `,${0.6 * glow})`));
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(30, 50, 240, 240);
      kit.circle(ctx, 150, 170, 62, glow > 0 ? F.tempColor(Tshow) : '#5a5f68', D.line, 2);
      if (glow < 0.15) kit.txt(ctx, c.t('көзге көрінбейді', 'no visible glow'), 150, 170, { size: 12, color: '#fff' });
      kit.txt(ctx, `T = ${c.n(T, 0)} ${S.K}`, 150, 260, { size: 16, weight: 700 });
      kit.txt(ctx, `t = ${c.n(T - 273, 0)} °C`, 150, 284, { size: 13, color: D.mute });
      const p = power(T);
      kit.txt(ctx, S.P(p >= 1e6 ? `${c.n(p / 1e6, 1)} ${c.t('МВт/м²', 'MW/m²')}` : p >= 1e3 ? `${c.n(p / 1e3, 1)} ${c.t('кВт/м²', 'kW/m²')}` : `${c.n(p, 0)} ${c.t('Вт/м²', 'W/m²')}`), 150, 320, { size: 12 });
      // spectrum
      const xr = plotRange(T), pk = planck(peakNm(T), T);
      const step = xr / 10;
      const { X, Y } = F.plotFrame(ctx, { x: PX, y: PY, w: PW, h: PH, x0: 0, x1: xr, y0: 0, y1: 1.1, xStep: step, yStep: 0.2, xLabel: S.x, yLabel: S.y, fmtX: (v) => c.n(v, 0), fmtY: (v) => c.n(v * 100, 0) + ' %' });
      if (xr > 380) {
        const a = X(380), b = X(Math.min(750, xr));
        for (let x = a; x < b; x += 2) { ctx.fillStyle = F.wavelengthColor(380 + ((x - a) / (b - a)) * (Math.min(750, xr) - 380), 0.35); ctx.fillRect(x, PY, 2.5, PH); }
        if (b - a > 40) kit.txt(ctx, S.vis, (a + b) / 2, PY + 12, { size: 11, color: D.mute });
        if (X(xr) - b > 80) kit.txt(ctx, S.ir + ' →', b + 50, PY + 12, { size: 11, color: D.mute });
      }
      ctx.strokeStyle = D.red; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let i = 0; i <= 270; i++) { const nm = Math.max(1, (i / 270) * xr), y = planck(nm, T) / pk; i ? ctx.lineTo(X(nm), Y(y)) : ctx.moveTo(X(nm), Y(y)); }
      ctx.stroke();
      // cursor
      const yc = planck(Math.max(cur, 1), T) / pk;
      kit.line(ctx, X(cur), PY, X(cur), PY + PH, D.ac, 1.5, [5, 4]);
      kit.circle(ctx, X(cur), Y(yc), 4, D.ac, null);
      kit.txt(ctx, S.cur(c.n(cur, 0), c.n(yc * 100, 1)), PX + PW, PY - 22, { size: 12, align: 'right', color: D.ac, weight: 600 });
    });
    c.msg.say(c.t('Курсорды спектр максимумына сүйреп апарыңыз.', 'Drag the cursor to the peak of the spectrum.'));
  },
});
