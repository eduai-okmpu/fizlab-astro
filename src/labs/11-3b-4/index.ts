/** 11.3B-4 The Franck–Hertz experiment: trace the anode current against the accelerating voltage, read the voltages of the maxima and find the excitation energy of mercury or neon. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import * as N from '../_lib/N-quantum';
import { GASES, current, peaks, nearestPeak, emission, spacing } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Франк–Герц тәжірибесін жасау: анод тогының үдетуші кернеуге тәуелділігін алып, ток максимумдарының кернеулерін өлшеу және атомның бірінші қозу энергиясын анықтау, сол арқылы атом энергиясының дискреттілігіне көз жеткізу.',
    equipment: ['Сынап буы немесе неон толтырылған Франк–Герц шамы (катод, тор, анод)', 'Үдетуші кернеу көзі (0–80 В)', 'Аз тежеуші кернеу көзі (1,5 В)', 'Сандық вольтметр және наноамперметр'],
    theory: [
      'Катодтан ұшқан электрондар катод пен тор арасында $U$ кернеумен үдетіледі, ал тор мен анод арасында әлсіз тежеледі. Анодқа тек энергиясы жеткілікті электрондар жетеді.',
      'Электронның энергиясы атомның бірінші қозу энергиясынан $ΔE$ аз болса, соқтығысу серпімді: электрон энергиясын жоғалтпайды. Энергиясы $ΔE$-ге жеткенде электрон атомды қоздырып, энергиясын түгел беріп жібереді де, анодқа жете алмайды — ток кемиді.',
      'Сондықтан ток максимумдары бірдей $ΔU$ аралықпен қайталанады: $$ΔE = eΔU$$ Сынап үшін $ΔU ≈ 4,9 "В"$. Бұл — атом энергиясы тек белгілі бір мәндерді қабылдайтынының тікелей дәлелі.',
      'Қозған атом $ΔE$ энергиялы фотон шығарады: $$λ = {hc}/{ΔE}$$ Сынап үшін бұл ультракүлгін сәуле $λ ≈ 254 "нм"$. Неонда қоздыру аймақтары қызғылт сары жарқырайды.',
    ],
    steps: [
      'Газды таңдаңыз. Кернеуді нөлден бастап біртіндеп арттырып, $I(U)$ қисығын толық түсіріңіз.',
      'Әр максимумның маңында кернеуді ақырын өзгертіп, ток ең үлкен болатын $U$ мәнін вольтметрден оқыңыз.',
      'Оны енгізіп, «Кестеге жазу» батырмасын басыңыз. Барлық максимумдарды жазыңыз.',
      'Максимум нөмірі $k$ бойынша $U_k$ графигінің еңісінен $ΔU$ және $ΔE$ табыңыз. Шығарылатын жарықтың толқын ұзындығын есептеңіз.',
    ],
    questions: [
      'Неге бірінші максимум $ΔU$ емес, сәл үлкенірек кернеуде байқалады?',
      'Неге ток нөлге дейін түспейді?',
      'Кестеңіздегі көрші максимумдардың орташа $ΔU$ аралығы бойынша сынап атомының қозу энергиясын $ΔE$ және шығарылатын сәуленің толқын ұзындығын $λ$ табыңыз. Оны $253,7 "нм"$-мен салыстырыңыз.',
      'Бұл тәжірибе Бор постулаттарының қайсысын растайды?',
    ],
  },
  en: {
    aim: 'To do the Franck–Hertz experiment: take the anode current against the accelerating voltage, measure the voltages of the current maxima and find the first excitation energy of the atom, which shows that atomic energy is discrete.',
    equipment: ['A Franck–Hertz tube filled with mercury vapour or neon (cathode, grid, anode)', 'An accelerating voltage supply (0–80 V)', 'A small retarding voltage supply (1.5 V)', 'A digital voltmeter and a nanoammeter'],
    theory: [
      'Electrons leaving the cathode are accelerated by a voltage $U$ between the cathode and the grid and slightly slowed between the grid and the anode. Only electrons with enough energy reach the anode.',
      'While an electron has less energy than the first excitation energy of the atom $ΔE$, its collisions are elastic: it keeps its energy. Once its energy reaches $ΔE$, it excites an atom, gives away all that energy and can no longer reach the anode, so the current falls.',
      'So the current maxima repeat at equal steps $ΔU$: $$ΔE = eΔU$$ For mercury $ΔU ≈ 4.9 "V"$. This is direct proof that the energy of an atom takes only certain values.',
      'An excited atom gives off a photon of energy $ΔE$: $$λ = {hc}/{ΔE}$$ For mercury this is ultraviolet, $λ ≈ 254 "nm"$. In neon the excitation zones glow orange.',
    ],
    steps: [
      'Choose the gas. Raise the voltage step by step from zero and trace the whole $I(U)$ curve.',
      'Near each maximum change the voltage slowly and read on the voltmeter the $U$ at which the current is largest.',
      'Enter it and press "Record in the table". Record all the maxima.',
      'From the slope of the graph of $U_k$ against the number of the maximum $k$ find $ΔU$ and $ΔE$. Work out the wavelength of the light given off.',
    ],
    questions: [
      'Why is the first maximum seen at a slightly higher voltage than $ΔU$?',
      'Why does the current not fall to zero?',
      'From the mean spacing $ΔU$ of neighbouring maxima in your table, find the excitation energy $ΔE$ of the mercury atom and the wavelength $λ$ of the light it gives off. Compare it with $253.7 "nm"$.',
      'Which of Bohr’s postulates does this experiment confirm?',
    ],
  },
};

const W = 900, H = 480;
const KX = 60, GX = 330, AX = 380, TY = 140;
const PX = 480, PY = 44, PW = 390, PH = 250;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Франк–Герц шамы, вольтметр, наноамперметр және анод тогының кернеуге тәуелділігі', gas: 'Газ', U: 'Үдетуші кернеу U', V: 'В', nA: 'нА', Uk: 'Максимум кернеуі Uk', need: 'Максимум кернеуін енгізіңіз.', ok: (k: number) => `Дұрыс! Бұл ${k}-максимум.`, bad: (v: string) => `Қате. Жақын максимум U ≈ ${v} В-та.`, cath: 'катод', grid: 'тор', an: 'анод', vm: 'Вольтметр', am: 'Наноамперметр', clr: 'Қисықты өшіру', uv: 'УК сәуле (көрінбейді)', glow: 'жарқыраған қабаттар', col: { n: '№', g: 'Газ', k: 'k', U: 'Uk, В', d: 'ΔU, В', ch: 'Тексеру' }, chart: 'Максимум кернеуінің нөміріне тәуелділігі', res: (d: string, l: string) => `Графиктен: $ΔU ≈ ${d} "В"$, $ΔE ≈ ${d} "эВ"$, $λ = {hc}/{ΔE} ≈ ${l} "нм"$` },
      { scene: 'A Franck–Hertz tube, a voltmeter, a nanoammeter and the anode current against voltage', gas: 'Gas', U: 'Accelerating voltage U', V: 'V', nA: 'nA', Uk: 'Voltage of a maximum Uk', need: 'Enter the voltage of a maximum.', ok: (k: number) => `Correct! This is maximum number ${k}.`, bad: (v: string) => `Wrong. The nearest maximum is at U ≈ ${v} V.`, cath: 'cathode', grid: 'grid', an: 'anode', vm: 'Voltmeter', am: 'Nanoammeter', clr: 'Clear the curve', uv: 'UV light (invisible)', glow: 'glowing layers', col: { n: 'No.', g: 'Gas', k: 'k', U: 'Uk, V', d: 'ΔU, V', ch: 'Check' }, chart: 'Voltage of a maximum against its number', res: (d: string, l: string) => `From the graph: $ΔU ≈ ${d} "V"$, $ΔE ≈ ${d} "eV"$, $λ = {hc}/{ΔE} ≈ ${l} "nm"$` },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let gi = 0, U = 0, shown = 0;
    const NPK = GASES.map((x) => peaks(x).length);
    const g = () => GASES[gi];
    const trace: Map<number, number>[] = GASES.map(() => new Map());
    const uS = c.slider({ label: S.U, unit: S.V, min: 0, max: 80, step: 0.1, value: 0, onInput: (v) => { U = Math.min(v, g().Umax); if (v > g().Umax) uS.set(U, true); } });
    const range = uS.el.querySelector('input[type=range]') as HTMLInputElement | null;
    const gSel = c.select<string>({ label: S.gas, options: GASES.map((x, i) => ({ value: String(i), text: x[L] })), value: '0', onChange: (v) => { gi = Number(v); if (range) range.max = String(g().Umax); U = Math.min(U, g().Umax); uS.set(U, true); kE.clear(); } });
    if (range) range.max = String(g().Umax);
    const kE = c.entry({ label: S.Uk, unit: S.V });
    type Row = { g: number; k: number; U: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = kE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const p = nearestPeak(a, g()), ok = Math.abs(a - p.U) <= 0.25 + kit.slack(p.U);
      table.add({ g: gi, k: p.k, U: a, ok });
      table.rows.sort((x, y) => x.g - y.g || x.U - y.U); table.add(table.rows.pop()!);
      series[gi].points.push([p.k, a]);
      const pts = series[gi].points;
      if (new Set(pts.map((q) => q[0])).size >= 2) { const d = spacing(pts); res.set(S.res(c.n(d, 2), c.n(emission(d), 0))); }
      chart.draw();
      c.msg.say(ok ? S.ok(p.k) : S.bad(c.n(p.U, 1)));
      c.result({ gas: g().id, k: p.k, Uk_V: a });
    }, 'pri');
    const clrB = c.button(S.clr, () => trace[gi].clear(), 'ghost');
    const res = c.note('');
    c.panel(c.group('', gSel.el, uS.el, c.acts(clrB)), c.group('', kE.el, c.acts(recB), res.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.g, cell: (r) => GASES[r.g].id },
      { head: S.col.k, cell: (r) => String(r.k) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.d, cell: (r, i) => { const p = table.rows[i - 1]; return p && p.g === r.g && r.k - p.k === 1 ? c.n(r.U - p.U, 1) : '—'; } },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'k', yLabel: c.t('Uk, В', 'Uk, V'), x: [0, 6], y: [0, 80], legend: true });
    const series = GASES.map((x, i) => chart.add({ name: x.id, color: i ? '#d9822b' : '#7a4fc2', points: [], dots: true }));

    type El = { x: number; y: number; e: number };
    const els: El[] = [];
    const flashes: { x: number; y: number; t: number }[] = [];
    let acc = 0;
    c.view3d(() => ({ U, g: g() }));
    c.loop((dt, T) => {
      const gas = g(), I = current(U, gas);
      shown += (I - shown) * Math.min(1, dt * 8);
      trace[gi].set(Math.round(U * 10), I);
      // electrons: energy grows along the gap; at ΔE they excite an atom and start again
      const Ue = Math.max(0, U - gas.Uc);
      acc += dt * 25; while (acc > 1 && els.length < 50) { acc--; els.push({ x: KX + 10, y: TY + (Math.random() - 0.5) * 60, e: 0 }); }
      for (const e of els) {
        const v = 40 + 160 * Math.sqrt(Math.max(e.e, 0.3) / Math.max(gas.dE, 1));
        const nx = e.x + v * dt;
        e.e += (Ue * (nx - e.x)) / (GX - KX - 10);
        e.x = nx;
        if (e.e >= gas.dE && e.x < GX) { flashes.push({ x: e.x, y: e.y, t: 0.5 }); e.e = 0; }
      }
      for (let k = els.length - 1; k >= 0; k--) if (els[k].x > AX - 4 || (els[k].x > GX + 6 && els[k].e < 1.5 && Math.random() < 0.4)) els.splice(k, 1);
      for (const f of flashes) f.t -= dt;
      for (let k = flashes.length - 1; k >= 0; k--) if (flashes[k].t <= 0) flashes.splice(k, 1);

      st.begin();
      // the tube
      ctx.fillStyle = 'rgba(220,232,245,0.35)'; ctx.strokeStyle = D.glass; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(30, TY - 55, 380, 110, 40); ctx.fill(); ctx.stroke();
      if (gas.id === 'Ne' && Ue > gas.dE) for (let k = 1; k * gas.dE <= Ue; k++) {
        const x = KX + 10 + ((k * gas.dE) / Ue) * (GX - KX - 10);
        const gr = ctx.createLinearGradient(x - 14, 0, x + 14, 0); gr.addColorStop(0, 'rgba(255,120,50,0)'); gr.addColorStop(0.5, 'rgba(255,120,50,0.55)'); gr.addColorStop(1, 'rgba(255,120,50,0)');
        ctx.fillStyle = gr; ctx.fillRect(x - 14, TY - 45, 28, 90);
      }
      kit.box(ctx, KX - 6, TY - 30, 10, 60, '#8d939e', D.metalDark, 2);
      ctx.strokeStyle = D.orange; ctx.lineWidth = 1.5; ctx.beginPath(); for (let k = 0; k <= 8; k++) ctx.lineTo(KX - 14 + (k % 2) * 5, TY - 24 + k * 6); ctx.stroke();
      for (let y = TY - 40; y <= TY + 40; y += 8) kit.line(ctx, GX, y, GX, y + 4, D.metalDark, 2);
      kit.box(ctx, AX, TY - 36, 8, 72, '#8d939e', D.metalDark, 2);
      kit.txt(ctx, S.cath, KX - 8, TY + 68, { size: 11, color: D.mute, align: 'right' }); kit.txt(ctx, S.grid, GX - 8, TY + 68, { size: 11, color: D.mute, align: 'right' }); kit.txt(ctx, S.an, AX + 14, TY + 68, { size: 11, color: D.mute, align: 'left' });
      for (const e of els) kit.circle(ctx, e.x, e.y, 2.6, '#2f6fdf', null);
      for (const f of flashes) kit.circle(ctx, f.x, f.y, 3 + 6 * (0.5 - f.t), gas.id === 'Ne' ? `rgba(255,120,50,${f.t * 1.6})` : `rgba(122,79,194,${f.t * 1.6})`, null);
      kit.txt(ctx, gas.id === 'Ne' ? S.glow : `${S.uv}, λ ≈ ${c.n(emission(gas.dE), 0)} ${c.t('нм', 'nm')}`, 220, TY - 70, { size: 11, color: gas.id === 'Ne' ? D.orange : D.violet });
      // circuit: the source U between cathode and grid with the voltmeter across it;
      // anode → nanoammeter → retarding cell (1,5 V) → grid
      ctx.strokeStyle = D.line; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(KX, TY + 30); ctx.lineTo(KX, 250); ctx.lineTo(150, 250); ctx.moveTo(250, 250); ctx.lineTo(GX, 250); ctx.lineTo(GX, TY + 44);
      ctx.moveTo(120, 250); ctx.lineTo(120, 323); ctx.lineTo(134, 323);
      ctx.moveTo(280, 250); ctx.lineTo(280, 323); ctx.lineTo(266, 323);
      ctx.moveTo(AX + 4, TY + 36); ctx.lineTo(AX + 4, 296);
      ctx.moveTo(AX + 4, 358); ctx.lineTo(AX + 4, 404); ctx.lineTo(352, 404);
      ctx.moveTo(338, 404); ctx.lineTo(300, 404); ctx.lineTo(300, 250);
      ctx.stroke();
      kit.line(ctx, 352, 392, 352, 416, D.ink, 2); kit.line(ctx, 344, 397, 344, 411, D.ink, 4);
      kit.txt(ctx, c.t('тежеуші 1,5 В', 'retarding 1.5 V'), 344, 432, { size: 11, color: D.mute });
      for (const [x, y] of [[120, 250], [280, 250], [300, 250]] as [number, number][]) kit.circle(ctx, x, y, 3, D.line, null);
      kit.box(ctx, 150, 234, 100, 32, '#f2f3f6', D.line, 4); kit.txt(ctx, `U: 0…${gas.Umax} ${S.V}`, 200, 250, { size: 12, weight: 600 });
      N.lcd(ctx, 140, 306, 120, `${c.n(U, 1)} ${S.V}`, S.vm);
      N.lcd(ctx, AX - 60, 306, 120, `${c.n(shown, 1)} ${S.nA}`, S.am);
      kit.txtWrap(ctx, c.t('Анодқа тек тордан кейін 1,5 эВ-тан көп энергиясы қалған электрондар жетеді.', 'Only electrons with more than 1.5 eV left after the grid reach the anode.'), 30, 392, 250, { size: 11, color: D.mute, align: 'left' });
      // I(U) curve
      const imax = gas.a * (gas.Umax - gas.Uc) ** 1.5;
      const ys = imax > 60 ? 20 : 10;
      const { X, Y } = F.plotFrame(ctx, { x: PX, y: PY, w: PW, h: PH, x0: 0, x1: gas.Umax, y0: 0, y1: Math.ceil(imax / ys) * ys, xStep: gas.Umax > 40 ? 10 : 5, yStep: ys, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('I, нА', 'I, nA'), fmtX: (v) => c.n(v, 0), fmtY: (v) => c.n(v, 0) });
      const pts = [...trace[gi].entries()].sort((a, b) => a[0] - b[0]);
      ctx.strokeStyle = gas.id === 'Ne' ? D.orange : D.violet; ctx.lineWidth = 2; ctx.beginPath();
      pts.forEach(([u, v], q) => (q ? ctx.lineTo(X(u / 10), Y(v)) : ctx.moveTo(X(u / 10), Y(v))));
      ctx.stroke();
      kit.circle(ctx, X(U), Y(I), 4.5, D.red, '#fff', 1.5);
      kit.txtWrap(ctx, c.t(`Қисық кернеуді өзгерткен сайын сызылады. Бұл газда ${NPK[gi]} максимум бар.`, `The curve is drawn as you change the voltage. This gas shows ${NPK[gi]} maxima.`), PX, PY + PH + 50, PW, { size: 12, color: D.mute, align: 'left' });
      kit.txtWrap(ctx, c.t('Максимумды дәл табу үшін кернеуді 0,1 В-тан өзгертіп, ток ең үлкен болатын мәнді іздеңіз.', 'To find a maximum exactly, change the voltage in 0.1 V steps and look for the largest current.'), PX, PY + PH + 100, PW, { size: 12, color: D.mute, align: 'left' });
    });
    c.msg.say(c.t('Кернеуді нөлден бастап біртіндеп арттырыңыз.', 'Raise the voltage step by step from zero.'));
  },
});
