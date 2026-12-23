/** 11.3A-1 The photoelectric effect: record the I(U) characteristic for mercury lines, find the stopping voltages, then h, A and ν₀ from the U_s(ν) graph. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import * as N from '../_lib/N-quantum';
import { LINES, CATHODES, photonEV, freq, stopV, current, fromGraph } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Фотоэффект құбылысын зерттеу: сынап шамының әртүрлі сызықтары үшін фотоэлементтің вольт-амперлік сипаттамасын алып, тежеуші кернеуді өлшеу, $U_"т"(ν)$ графигінен Планк тұрақтысын, шығу жұмысын және фотоэффектінің қызыл шекарасын анықтау.',
    equipment: ['Вакуумдық фотоэлемент (катод және сақина тәрізді анод)', 'Сынап шамы және жарық сүзгілері (365, 405, 436, 546, 577 нм)', 'Наноамперметр', 'Сандық вольтметр', 'Полярлығы ауыстырылатын реттелмелі ток көзі'],
    theory: [
      'Фотон энергиясы $E = hν$. Фотон металдағы электронға өз энергиясын түгел береді. Эйнштейн теңдеуі: $$hν = A + {mv_"max"^2}/2$$',
      'Анод пен катод арасына кері кернеу берілсе, электрондар тежеледі. Фототок нөлге айналатын кернеу — тежеуші кернеу $U_"т"$: $$eU_"т" = {mv_"max"^2}/2$$',
      'Демек $$U_"т" = h/e·ν - A/e$$ — жиіліктің сызықтық функциясы. Графиктің еңісі $k = h/e$, сондықтан $h = ek$. Түзудің $U_"т"$ осімен қиылысуы $-A/e$-ге тең, ал $ν$ осімен қиылысуы — қызыл шекара $ν_0 = A/h$.',
      'Жарық интенсивтілігі қанығу тогын ғана арттырады, тежеуші кернеу тек жиілікке тәуелді.',
    ],
    steps: [
      'Катод материалын және сүзгіні таңдаңыз. Кернеуді $+2 "В"$-тан бастап біртіндеп азайтып, $I(U)$ сипаттамасын түсіріңіз.',
      'Наноамперметр дәл $0,00 "нА"$ көрсете бастайтын кернеуді табыңыз. Вольтметрден тежеуші кернеуді оқыңыз.',
      'Оның шамасын енгізіп, «Кестеге жазу» батырмасын басыңыз. Бір катод үшін барлық сүзгілермен қайталаңыз.',
      '$U_"т"(ν)$ графигінің еңісінен $h$ мәнін, түзудің осьтермен қиылысуынан $A$ және $ν_0$ мәндерін табыңыз.',
      'Интенсивтілікті өзгертіп, тежеуші кернеудің өзгермейтінін тексеріңіз. Басқа катодпен қайталаңыз.',
    ],
    questions: [
      'Неге $I(U)$ қисықтары әртүрлі интенсивтілікте бір нүктеде нөлге айналады?',
      'Әртүрлі катодтар үшін $U_"т"(ν)$ түзулері параллель бола ма? Неге?',
      'Натрий катодында 577 нм сызығы неге фототок тудырмайды?',
      'Сіз алған $h$ мәні $6,63·10^{-34} "Дж·с"$-тан неше пайызға ерекшеленеді? Қателіктің себебі не?',
    ],
  },
  en: {
    aim: 'To investigate the photoelectric effect: take the current–voltage characteristic of a photocell for several lines of a mercury lamp, measure the stopping voltage, and find the Planck constant, the work function and the threshold frequency from the $U_"s"(ν)$ graph.',
    equipment: ['A vacuum photocell (cathode and ring anode)', 'A mercury lamp and filters (365, 405, 436, 546, 577 nm)', 'A nanoammeter', 'A digital voltmeter', 'An adjustable power supply with reversible polarity'],
    theory: [
      'A photon has energy $E = hν$. It gives all of it to one electron in the metal. Einstein’s equation: $$hν = A + {mv_"max"^2}/2$$',
      'A reverse voltage between the anode and the cathode slows the electrons down. The voltage at which the photocurrent becomes zero is the stopping voltage $U_"s"$: $$eU_"s" = {mv_"max"^2}/2$$',
      'So $$U_"s" = h/e·ν - A/e$$ is a linear function of frequency. The slope of the graph is $k = h/e$, so $h = ek$. The line crosses the $U_"s"$ axis at $-A/e$ and the $ν$ axis at the threshold frequency $ν_0 = A/h$.',
      'The intensity of light only raises the saturation current; the stopping voltage depends only on frequency.',
    ],
    steps: [
      'Choose the cathode and a filter. Lower the voltage step by step from $+2 "V"$ and trace the $I(U)$ characteristic.',
      'Find the voltage at which the nanoammeter just shows $0.00 "nA"$. Read the stopping voltage on the voltmeter.',
      'Enter its size and press "Record in the table". Repeat with every filter for the same cathode.',
      'From the slope of the $U_"s"(ν)$ graph find $h$; from where the line crosses the axes find $A$ and $ν_0$.',
      'Change the intensity and check that the stopping voltage stays the same. Repeat with another cathode.',
    ],
    questions: [
      'Why do the $I(U)$ curves for different intensities reach zero at the same point?',
      'Are the $U_"s"(ν)$ lines for different cathodes parallel? Why?',
      'Why does the 577 nm line give no photocurrent with a sodium cathode?',
      'By how many per cent does your $h$ differ from $6.63·10^{-34} "J·s"$? What causes the error?',
    ],
  },
};

const W = 900, H = 500;
const CATH = 368, AN = 240, MY = 165;
const ACC = 110 ** 2 / (2 * (CATH - AN - 8)); // px/s² per volt: an electron of energy eU just stops at the anode at −U
const PX = 490, PY = 40, PW = 380, PH = 250;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Сынап шамы, сүзгі, фотоэлемент, наноамперметр, вольтметр және I(U) сипаттамасы', cat: 'Катод', fil: 'Жарық сүзгісі', int: 'Интенсивтілік', U: 'Кернеу U', Us: 'Тежеуші кернеу Uт', V: 'В', nA: 'нА', nm: 'нм', need: 'Тежеуші кернеуді енгізіңіз.', none: 'Бұл сызық фототок тудырмайды: hν < A.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Uт = ${v} В. Ток дәл нөлге айналатын кернеуді іздеңіз.`, lamp: 'Hg шамы', cath: 'катод', an: 'анод', src: 'Ток көзі', vm: 'Вольтметр', am: 'Наноамперметр', plot: 'Фотоэлементтің I(U) сипаттамасы', clear: 'Қисықтарды өшіру', res: (h: string, a: string, n: string) => `Графиктен: $h ≈ ${h}·10^{-34} "Дж·с"$, $A ≈ ${a} "эВ"$, $ν_0 ≈ ${n}·10^{14} "Гц"$`, col: { n: '№', c: 'Катод', l: 'λ, нм', nu: 'ν, 10¹⁴ Гц', U: 'Uт, В', ch: 'Тексеру' }, chart: 'Тежеуші кернеудің жиілікке тәуелділігі', eV: 'эВ', Hz: 'Гц' },
      { scene: 'A mercury lamp, a filter, a photocell, a nanoammeter, a voltmeter and the I(U) characteristic', cat: 'Cathode', fil: 'Filter', int: 'Intensity', U: 'Voltage U', Us: 'Stopping voltage Us', V: 'V', nA: 'nA', nm: 'nm', need: 'Enter the stopping voltage.', none: 'This line gives no photocurrent: hν < A.', ok: 'Correct!', bad: (v: string) => `Wrong. Us = ${v} V. Look for the voltage at which the current just becomes zero.`, lamp: 'Hg lamp', cath: 'cathode', an: 'anode', src: 'Power supply', vm: 'Voltmeter', am: 'Nanoammeter', plot: 'I(U) characteristic of the photocell', clear: 'Clear the curves', res: (h: string, a: string, n: string) => `From the graph: $h ≈ ${h}·10^{-34} "J·s"$, $A ≈ ${a} "eV"$, $ν_0 ≈ ${n}·10^{14} "Hz"$`, col: { n: 'No.', c: 'Cathode', l: 'λ, nm', nu: 'ν, 10¹⁴ Hz', U: 'Us, V', ch: 'Check' }, chart: 'Stopping voltage against frequency', eV: 'eV', Hz: 'Hz' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ci = 0, li = 2, inten = 70, U = 2;
    const A = () => CATHODES[ci].A, lam = () => LINES[li].nm;
    const I = () => current(U, lam(), A(), inten, LINES[li].rel);
    const traces: Map<number, number>[] = LINES.map(() => new Map());
    const cSel = c.select<string>({ label: S.cat, options: CATHODES.map((x, i) => ({ value: String(i), text: x[L] })), value: '0', onChange: (v) => { ci = Number(v); traces.forEach((t) => t.clear()); usE.clear(); } });
    const fSel = c.select<string>({ label: S.fil, options: LINES.map((x, i) => ({ value: String(i), text: `${c.n(x.nm, 1)} ${S.nm}` })), value: '2', onChange: (v) => { li = Number(v); usE.clear(); } });
    const iS = c.slider({ label: S.int, unit: '%', min: 20, max: 100, step: 10, value: inten, onInput: (v) => (inten = v) });
    const uS = c.slider({ label: S.U, unit: S.V, min: -3, max: 2, step: 0.01, value: U, digits: 2, onInput: (v) => (U = v) });
    const usE = c.entry({ label: S.Us, unit: S.V });
    type Row = { c: number; l: number; Us: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = usE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const t = stopV(lam(), A());
      if (t <= 0) { c.msg.say(S.none); return; }
      const v = Math.abs(a), ok = Math.abs(v - t) <= 0.03;
      table.add({ c: ci, l: li, Us: v, ok });
      series[ci].points.push([freq(lam()) / 1e14, v]);
      const g = fromGraph(series[ci].points.map(([x, y]) => [x * 1e14, y]));
      if (g) { fit.points = [[g.nu0 / 1e14, 0], [9, (g.h / N.E) * 9e14 - g.A]]; res.set(S.res(c.n(g.h / 1e-34, 2), c.n(g.A, 2), c.n(g.nu0 / 1e14, 2))); }
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t, 2)));
      c.result({ cathode: CATHODES[ci].id, lambda_nm: lam(), Us_V: v });
    }, 'pri');
    const clrB = c.button(S.clear, () => traces.forEach((t) => t.clear()), 'ghost');
    const res = c.note('');
    c.panel(c.group('', cSel.el, fSel.el, iS.el), c.group('', uS.el, usE.el, c.acts(recB, clrB), res.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.c, cell: (r) => CATHODES[r.c][L] },
      { head: S.col.l, cell: (r) => c.n(LINES[r.l].nm, 1) },
      { head: S.col.nu, cell: (r) => c.n(freq(LINES[r.l].nm) / 1e14, 2) },
      { head: S.col.U, cell: (r) => c.n(r.Us, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('ν, 10¹⁴ Гц', 'ν, 10¹⁴ Hz'), yLabel: c.t('Uт, В', 'Us, V'), x: [4, 9], y: [0, 1.5], legend: true });
    const COLS = ['#d9822b', '#7a4fc2', '#2f8a4a', '#0b7285'];
    const series = CATHODES.map((x, i) => chart.add({ name: x.id, color: COLS[i], points: [], dots: true }));
    const fit = chart.add({ name: '', color: '#9aa1ad', points: [], dash: [6, 4] });

    type El = { x: number; y: number; v: number };
    const els: El[] = [];
    let acc = 0, shown = 0;
    c.view3d(() => ({ I: I(), U, nm: lam(), A: A(), inten }));
    c.loop((dt, T) => {
      const i = I();
      shown += (i - shown) * Math.min(1, dt * 8);
      traces[li].set(Math.round(U * 100), i);
      const ek = stopV(lam(), A());
      if (ek > 0) { acc += dt * 0.9 * i; while (acc > 1 && els.length < 60) { acc--; els.push({ x: CATH - 4, y: MY + (Math.random() - 0.5) * 80, v: -110 * Math.sqrt(Math.random() * ek + 0.01) }); } }
      for (const e of els) { e.v -= ACC * U * dt; e.x += e.v * dt; }
      for (let k = els.length - 1; k >= 0; k--) if (els[k].x <= AN + 8 || els[k].x > CATH) els.splice(k, 1);

      st.begin();
      // lamp, filter and beam
      const col = F.wavelengthColor(lam());
      kit.box(ctx, 20, 45, 120, 70, '#e9ecf1', D.line, 6);
      kit.circle(ctx, 120, 80, 13, 'rgba(200,210,255,0.9)', D.line);
      kit.txt(ctx, S.lamp, 62, 80, { size: 12, color: D.mute });
      kit.box(ctx, 152, 56, 14, 48, F.wavelengthColor(lam(), 0.8), D.line, 3);
      kit.txt(ctx, `λ = ${c.n(lam(), 1)} ${S.nm}`, 85, 135, { size: 12, weight: 600 });
      ctx.fillStyle = F.wavelengthColor(lam(), 0.06 + 0.22 * inten / 100);
      ctx.beginPath(); ctx.moveTo(166, 66); ctx.lineTo(166, 94); ctx.lineTo(CATH - 4, MY + 45); ctx.lineTo(CATH - 4, MY - 45); ctx.closePath(); ctx.fill();
      for (let k = 0; k < 5; k++) {
        const p = (T * 0.9 + k / 5) % 1, x = 170 + (CATH - 180) * p, y = 80 + (MY - 80) * p;
        ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
        for (let q = 0; q <= 10; q++) { const xx = x - 12 + q * 1.6, yy = y - 4 + q * 0.4 + Math.sin(q * 1.5 + T * 18) * 2.5; q ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
        ctx.stroke();
      }
      // photocell
      ctx.fillStyle = 'rgba(220,232,245,0.35)'; ctx.strokeStyle = D.glass; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(300, MY, 105, 80, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#b7bcc6'; ctx.beginPath(); ctx.ellipse(CATH + 6, MY, 16, 58, 0, Math.PI / 2, Math.PI * 1.5); ctx.fill(); ctx.strokeStyle = D.metalDark; ctx.stroke();
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(AN, MY, 6, 34, 0, 0, Math.PI * 2); ctx.stroke();
      kit.txt(ctx, `${S.cath} (${CATHODES[ci].id})`, CATH - 4, MY + 70, { size: 11, color: D.mute });
      kit.txt(ctx, S.an, AN, MY + 48, { size: 11, color: D.mute });
      for (const e of els) kit.circle(ctx, e.x, e.y, 2.8, '#2f6fdf', null);
      // circuit
      ctx.strokeStyle = D.line; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(AN, MY + 34); ctx.lineTo(AN, 268); ctx.lineTo(115, 268); ctx.lineTo(115, 296);
      ctx.moveTo(196, 318); ctx.lineTo(214, 318);
      ctx.moveTo(CATH + 6, MY + 58); ctx.lineTo(CATH + 6, 268); ctx.lineTo(400, 268); ctx.lineTo(400, 318); ctx.lineTo(364, 318);
      ctx.moveTo(236, 340); ctx.lineTo(236, 396); ctx.moveTo(342, 340); ctx.lineTo(342, 396); ctx.stroke();
      kit.box(ctx, 214, 296, 150, 44, '#f2f3f6', D.line, 4);
      kit.txt(ctx, S.src, 289, 309, { size: 11, color: D.mute });
      kit.txt(ctx, U >= 0 ? c.t('анод «+»', 'anode “+”') : c.t('анод «−»', 'anode “−”'), 289, 327, { size: 12, weight: 600, color: U < 0 ? D.red : D.green });
      N.lcd(ctx, 46, 296, 144, `${c.n(shown < 0.004 ? 0 : shown, 2)} ${S.nA}`, S.am);
      N.lcd(ctx, 216, 396, 146, `${c.n(U, 2)} ${S.V}`, S.vm);
      kit.txt(ctx, `ν = ${c.n(freq(lam()) / 1e14, 2)}·10¹⁴ ${S.Hz}`, 46, 420, { size: 12, align: 'left' });
      kit.txt(ctx, `hν = ${c.n(photonEV(lam()), 2)} ${S.eV}`, 46, 442, { size: 12, align: 'left' });
      kit.txt(ctx, `A (${CATHODES[ci].id}) = ${c.n(A(), 2)} ${S.eV}`, 46, 464, { size: 12, align: 'left' });
      // I(U) characteristic
      const { X, Y } = F.plotFrame(ctx, { x: PX, y: PY, w: PW, h: PH, x0: -3, x1: 2, y0: 0, y1: 30, xStep: 0.5, yStep: 5, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, нА', 'I, nA'), fmtX: (v) => c.n(v, 1), fmtY: (v) => c.n(v, 0) });
      kit.txt(ctx, S.plot, PX + PW / 2, PY - 24, { size: 12, weight: 600 });
      traces.forEach((t, k) => {
        if (t.size < 2) return;
        const pts = [...t.entries()].sort((a, b) => a[0] - b[0]);
        ctx.strokeStyle = F.wavelengthColor(LINES[k].nm); ctx.lineWidth = 2; ctx.beginPath();
        pts.forEach(([u, v], q) => (q ? ctx.lineTo(X(u / 100), Y(v)) : ctx.moveTo(X(u / 100), Y(v))));
        ctx.stroke();
      });
      kit.line(ctx, X(0), PY, X(0), PY + PH, D.mute, 1, [3, 3]);
      kit.circle(ctx, X(U), Y(i), 4.5, D.red, '#fff', 1.5);
      // legend of the filters
      LINES.forEach((l, k) => {
        const x = PX + 10 + k * 76;
        kit.box(ctx, x, 340, 14, 14, F.wavelengthColor(l.nm), null, 2);
        kit.txt(ctx, `${c.n(l.nm, 0)} ${S.nm}`, x + 20, 347, { size: 11, align: 'left', color: k === li ? D.ink : D.mute, weight: k === li ? 700 : 400 });
      });
      kit.txtWrap(ctx, c.t('Қисық кернеуді өзгерткен сайын сызылады. Ток нөлге айналатын нүкте — тежеуші кернеу.', 'The curve is drawn as you change the voltage. The point where the current becomes zero is the stopping voltage.'), PX, 380, PW, { size: 12, color: D.mute, align: 'left' });
    });
    c.msg.say(c.t('Кернеуді +2 В-тан бастап біртіндеп азайтып, токтың қалай өзгеретінін бақылаңыз.', 'Lower the voltage step by step from +2 V and watch how the current changes.'));
  },
});
