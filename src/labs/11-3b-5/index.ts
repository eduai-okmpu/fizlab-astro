/** 11.3B-5 How a laser works: pump a four-level medium in a resonator, read the output power against the pump power and find the threshold and the slope efficiency. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { sci } from '../_lib/Q-optics-rel';
import { MEDIA, MIRRORS, output, inversion, photonEV, photonRate, fromPoints } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Лазердің жұмыс принципін зерттеу: белсенді ортаны айдау қуатын өзгертіп, лазер сәулесінің қуатын өлшеу, генерация табалдырығын және пайдалы әрекет коэффициентін анықтау, шығыс айнаның шағылу коэффициентінің әсерін бақылау.',
    equipment: ['Белсенді орта (Nd:YAG кристалы немесе гелий-неон газы)', 'Айдау көзі (жартылай өткізгіш диодтар немесе газ разряды)', 'Оптикалық резонатор: толық шағылдыратын айна және жартылай мөлдір шығыс айна', 'Лазер сәулесінің қуат өлшегіші'],
    theory: [
      'Қозған атом фотонды өздігінен (спонтанды) шығара алады. Ал қозған атомның жанынан дәл сондай энергиялы фотон өтсе, атом тура сондай екінші фотонды шығарады — еріксіз (индукцияланған) сәуле шығару. Екі фотонның жиілігі, фазасы және бағыты бірдей.',
      'Күшейту үшін жоғарғы деңгейдегі атомдар төменгідегіден көп болуы керек — инверсиялық қоныстану. Оны айдау (жарықпен немесе разрядпен) жасайды. Төрт деңгейлі жүйеде атомдар ұзақ өмір сүретін метатұрақты $E_2$ деңгейде жиналады.',
      'Екі айна арасында фотондар көп рет жүріп, күшейеді. Күшейту шығындардан асқанда ғана генерация басталады — айдаудың табалдырық қуаты $P_"т"$. Одан жоғары: $$P_"шығ" = η(P_"айд" - P_"т")$$',
      'Лазер сәулесі монохромат, когерентті, тар бағытталған. Фотон энергиясы $E = {hc}/λ$.',
    ],
    steps: [
      'Белсенді ортаны және шығыс айнаның шағылу коэффициентін $R$ таңдаңыз.',
      'Айдау қуатын нөлден біртіндеп арттырыңыз. Спонтанды сәуле шығарудан генерацияға өтуді бақылаңыз.',
      'Әр қуатта қуат өлшегіштің көрсетуін ұлғайтқыштан оқып, енгізіңіз. «Кестеге жазу» батырмасын басыңыз (кемінде 6 нүкте, табалдырықтан төмен де).',
      'Графиктен табалдырық қуатын $P_"т"$ және еңісті $η$ табыңыз. Басқа $R$ үшін қайталаңыз.',
    ],
    questions: [
      'Неге табалдырықтан төмен лазер сәулесі жоқ, бірақ орта әлсіз жарқырайды?',
      'Табалдырықтан жоғары инверсия неге артпайды?',
      'Шығыс айнаның $R$ коэффициенті кемігенде табалдырық пен еңіс қалай өзгерді? Неге?',
      'Неге гелий-неон лазері $R = 95 "%"$ айнамен жұмыс істемейді?',
    ],
  },
  en: {
    aim: 'To study how a laser works: change the pump power of the active medium, measure the power of the laser beam, find the threshold and the slope efficiency, and see how the reflectance of the output mirror affects them.',
    equipment: ['An active medium (an Nd:YAG crystal or a helium–neon gas)', 'A pump (semiconductor diodes or a gas discharge)', 'An optical resonator: a fully reflecting mirror and a partly transparent output mirror', 'A laser power meter'],
    theory: [
      'An excited atom can give off a photon by itself (spontaneous emission). But if a photon of just that energy passes an excited atom, the atom gives off a second, identical photon: stimulated emission. The two photons have the same frequency, phase and direction.',
      'To amplify light there must be more atoms in the upper level than in the lower one: a population inversion. Pumping (by light or a discharge) makes it. In a four-level system the atoms gather in the long-lived metastable level $E_2$.',
      'Between two mirrors the photons travel back and forth many times and are amplified. Lasing starts only when the gain exceeds the losses: the threshold pump power $P_"th"$. Above it $$P_"out" = η(P_"pump" - P_"th")$$',
      'Laser light is monochromatic, coherent and narrowly directed. One photon has energy $E = {hc}/λ$.',
    ],
    steps: [
      'Choose the active medium and the reflectance $R$ of the output mirror.',
      'Raise the pump power step by step from zero. Watch the change from spontaneous emission to lasing.',
      'At each power read the power meter in the magnifier and enter the reading. Press "Record in the table" (at least 6 points, some below the threshold).',
      'From the graph find the threshold power $P_"th"$ and the slope $η$. Repeat for another $R$.',
    ],
    questions: [
      'Why is there no laser beam below the threshold, while the medium still glows faintly?',
      'Why does the inversion not grow above the threshold?',
      'How did the threshold and the slope change when $R$ became smaller? Why?',
      'Why does the helium–neon laser not work with a 95 % mirror?',
    ],
  },
};

const W = 900, H = 480;
const M1 = 60, M2 = 520, RY = 135;
const MX = 700, MY = 140, MW = 170;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Лазер резонаторы, белсенді орта, айдау көзі, қуат өлшегіш және энергия деңгейлері', med: 'Белсенді орта', R: 'Шығыс айна R', P: 'Айдау қуаты', Wt: 'Вт', mW: 'мВт', out: 'Лазер қуаты (өлшегіш)', need: 'Өлшегіштің көрсетуін енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Өлшегіш ${v} мВт көрсетеді.`, hr: 'айна R = 100 %', oc: (r: string) => `шығыс айна R = ${r} %`, pump: 'айдау', on: 'ГЕНЕРАЦИЯ БАР', off: 'Генерация жоқ: тек спонтанды сәуле', meter: 'Қуат өлшегіш', mag: 'Ұлғайтқыш', lev: 'Төрт деңгейлі жүйе', inv: 'инверсия', fast: 'жылдам ауысу', las: 'лазерлік ауысу', col: { n: '№', m: 'Орта', R: 'R, %', P: 'Pайд, Вт', o: 'Pшығ, мВт', ch: 'Тексеру' }, chart: 'Лазер қуатының айдау қуатына тәуелділігі', res: (t: string, e: string) => `Графиктен: $P_"т" ≈ ${t} "Вт"$, $η ≈ ${e} "%"$` },
      { scene: 'A laser resonator, an active medium, a pump, a power meter and the energy levels', med: 'Active medium', R: 'Output mirror R', P: 'Pump power', Wt: 'W', mW: 'mW', out: 'Laser power (meter)', need: 'Enter the meter reading.', ok: 'Correct!', bad: (v: string) => `Wrong. The meter shows ${v} mW.`, hr: 'mirror R = 100 %', oc: (r: string) => `output mirror R = ${r} %`, pump: 'pump', on: 'LASING', off: 'No lasing: spontaneous emission only', meter: 'Power meter', mag: 'Magnifier', lev: 'Four-level system', inv: 'inversion', fast: 'fast decay', las: 'laser transition', col: { n: 'No.', m: 'Medium', R: 'R, %', P: 'Ppump, W', o: 'Pout, mW', ch: 'Check' }, chart: 'Laser power against pump power', res: (t: string, e: string) => `From the graph: $P_"th" ≈ ${t} "W"$, $η ≈ ${e} "%"$` },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, ri = 1, P = 0, shown = 0;
    const m = () => MEDIA[mi], R = () => MIRRORS[ri];
    const rng = () => { const x = m().meter; return { max: x.max * 1000, minor: x.minor * 1000, major: x.major * 1000 }; };
    const pS = c.slider({ label: S.P, unit: S.Wt, min: 0, max: 10, step: 0.1, value: 0, onInput: (v) => { P = Math.min(v, m().Pmax); if (v > m().Pmax) pS.set(P, true); oE.clear(); } });
    const range = pS.el.querySelector('input[type=range]') as HTMLInputElement | null;
    const mSel = c.select<string>({ label: S.med, options: MEDIA.map((x, i) => ({ value: String(i), text: x[L] })), value: '0', onChange: (v) => { mi = Number(v); if (range) range.max = String(m().Pmax); P = Math.min(P, m().Pmax); pS.set(P, true); oE.clear(); } });
    if (range) range.max = String(m().Pmax);
    const rSel = c.select<string>({ label: S.R, options: MIRRORS.map((r, i) => ({ value: String(i), text: `${c.n(r * 100, 0)} %` })), value: '1', onChange: (v) => { ri = Number(v); oE.clear(); } });
    const oE = c.entry({ label: S.out, unit: S.mW });
    type Row = { m: number; r: number; P: number; o: number; ok: boolean };
    const key = (a: number, b: number) => a * 3 + b;
    const recB = c.button(c.w.record, () => {
      const a = oE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const t = output(m(), R(), P) * 1000, ok = Math.abs(a - t) <= rng().minor / 2 + 1e-9 + kit.slack(t);
      table.add({ m: mi, r: ri, P, o: a, ok });
      const s = sers[key(mi, ri)];
      s.points.push([P, mi === 0 ? a / 1000 : a]); s.points.sort((x, y) => x[0] - y[0]);
      const f = fromPoints(s.points.map(([x, y]) => [x, mi === 0 ? y : y / 1000]));
      if (f) res.set(S.res(c.n(f.th, 2), c.n(f.s * 100, mi === 0 ? 0 : 2)));
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t, mi === 0 ? 0 : 1)));
      c.result({ medium: m().id, R: R(), Ppump_W: P, Pout_mW: a });
    }, 'pri');
    const res = c.note('');
    c.panel(c.group('', mSel.el, rSel.el, pS.el), c.group('', oE.el, c.acts(recB), res.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => MEDIA[r.m].id },
      { head: S.col.R, cell: (r) => c.n(MIRRORS[r.r] * 100, 0) },
      { head: S.col.P, cell: (r) => c.n(r.P, 1) },
      { head: S.col.o, cell: (r) => c.n(r.o, r.m === 0 ? 0 : 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('Pайд, Вт', 'Ppump, W'), yLabel: c.t('Pшығ: Nd:YAG — Вт, He-Ne — мВт', 'Pout: Nd:YAG in W, He-Ne in mW'), x: [0, 10], y: [0, 1.5], autoY: true, legend: true });
    const COLS = ['#d64535', '#d9822b', '#7a4fc2', '#2f8a4a', '#1d2bd8', '#0b7285'];
    const sers = MEDIA.flatMap((x, i) => MIRRORS.map((r, j) => chart.add({ name: `${x.id} ${c.n(r * 100, 0)}%`, color: COLS[i * 3 + j], points: [] })));

    const ph: { x: number; y: number; vx: number; vy: number; t: number }[] = [];
    const atoms = Array.from({ length: 70 }, (_, i) => ({ x: 130 + (i % 14) * 23 + (Math.floor(i / 14) % 2) * 11, y: RY - 18 + Math.floor(i / 14) * 9, r: Math.random() }));
    const meter = (v: number) => { const g = rng(); F.meter(ctx, { x: MX, y: MY, w: MW, value: v, max: g.max, minor: g.minor, major: g.major, unit: S.mW, fmt: (x) => c.n(x, 0) }); };
    c.view3d(() => ({ m: m(), R: R(), P }));
    c.loop((dt, T) => {
      const Pout = output(m(), R(), P), inv = inversion(m(), R(), P), lasing = Pout > 0;
      shown += (Pout * 1000 - shown) * Math.min(1, dt * 5);
      // spontaneous photons in random directions
      if (P > 0 && Math.random() < dt * 30 * inv) { const a = Math.random() * Math.PI * 2, at = atoms[Math.floor(Math.random() * atoms.length)]; ph.push({ x: at.x, y: at.y, vx: Math.cos(a) * 160, vy: Math.sin(a) * 160, t: 1 }); }
      for (const p of ph) { p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; }
      for (let k = ph.length - 1; k >= 0; k--) if (ph[k].t <= 0) ph.splice(k, 1);
      st.begin();
      // resonator
      kit.box(ctx, M1 - 8, RY - 50, 10, 100, '#c9ced6', D.line, 2);
      kit.box(ctx, M2, RY - 50, 10, 100, 'rgba(201,206,214,0.55)', D.line, 2);
      kit.txt(ctx, S.hr, M1, RY - 64, { size: 11, color: D.mute });
      kit.txt(ctx, S.oc(c.n(R() * 100, 0)), M2 + 5, RY - 64, { size: 11, color: D.mute });
      kit.box(ctx, 115, RY - 26, 345, 52, mi === 0 ? 'rgba(214,170,200,0.35)' : 'rgba(255,140,150,0.18)', D.line, mi === 0 ? 4 : 20);
      for (const a of atoms) kit.circle(ctx, a.x, a.y, 3.2, a.r < 0.12 + 0.55 * inv ? D.red : '#b9bec7', null);
      // pump
      if (mi === 0) for (let k = 0; k < 6; k++) { kit.box(ctx, 140 + k * 55, RY + 50, 30, 14, '#3d4048', null, 2); if (P > 0) kit.arrow(ctx, 155 + k * 55, RY + 48, 155 + k * 55, RY + 30, `rgba(217,130,43,${0.3 + 0.07 * P})`, 2, 7); }
      else { kit.box(ctx, 140, RY + 32, 20, 12, D.metalDark, null, 2); kit.box(ctx, 415, RY + 32, 20, 12, D.metalDark, null, 2); if (P > 0) { ctx.fillStyle = `rgba(255,110,140,${0.06 + 0.03 * P})`; ctx.fillRect(117, RY - 24, 341, 48); } }
      kit.txt(ctx, `${S.pump}: ${c.n(P, 1)} ${S.Wt}`, 288, RY + 80, { size: 12, color: D.orange, weight: 600 });
      ctx.save(); ctx.beginPath(); ctx.rect(70, 50, 440, 170); ctx.clip();
      for (const p of ph) kit.circle(ctx, p.x, p.y, 2, `rgba(214,69,53,${p.t})`, null);
      ctx.restore();
      const lc = mi === 0 ? '#8a3324' : F.wavelengthColor(m().nm);
      if (lasing) {
        const k = Math.min(1, shown / rng().max);
        kit.line(ctx, M1 + 2, RY, M2, RY, lc, 2 + 6 * k);
        for (let q = 0; q < 8; q++) { const x = M1 + ((T * 380 + q * 60) % (2 * (M2 - M1))); kit.circle(ctx, x < M2 - M1 ? M1 + x : 2 * M2 - M1 - x, RY + (q % 3 - 1) * 5, 2.5, '#fff', null); }
        kit.line(ctx, M2 + 10, RY, MX - MW / 2, RY, lc, 1.5 + 4 * k);
        kit.txt(ctx, `${c.n(m().nm, 1)} ${c.t('нм', 'nm')}`, 565, RY - 14, { size: 11, color: D.mute });
      }
      kit.txt(ctx, lasing ? S.on : S.off, 288, 30, { size: 14, weight: 700, color: lasing ? D.green : D.mute });
      meter(shown);
      kit.txt(ctx, S.meter, MX, MY + 76, { size: 12, color: D.mute });
      kit.inset(ctx, [MX - 55, MY - 52, 110, 48], [640, 240, 240, 105], () => meter(shown), S.mag);
      // energy levels and populations
      kit.txt(ctx, S.lev, 30, 270, { size: 12, weight: 600, align: 'left' });
      const lv = [{ y: 450, n: 'E₀' }, { y: 410, n: 'E₁' }, { y: 330, n: 'E₂' }, { y: 300, n: 'E₃' }];
      for (const l of lv) { kit.line(ctx, 60, l.y, 200, l.y, D.line, 2); kit.txt(ctx, l.n, 48, l.y, { size: 12, align: 'right' }); }
      kit.arrow(ctx, 80, 450, 80, 302, D.orange, 2, 8); kit.txt(ctx, S.pump, 86, 380, { size: 11, align: 'left', color: D.orange });
      kit.arrow(ctx, 150, 300, 165, 328, D.mute, 1.2, 6); kit.txt(ctx, S.fast, 205, 300, { size: 10, align: 'left', color: D.mute });
      kit.arrow(ctx, 180, 332, 180, 408, lc, 3, 9); kit.txt(ctx, S.las, 205, 370, { size: 10, align: 'left', color: D.ink });
      kit.arrow(ctx, 150, 412, 165, 448, D.mute, 1.2, 6); kit.txt(ctx, S.fast, 205, 432, { size: 10, align: 'left', color: D.mute });
      // populations of the two laser levels
      const n2 = 0.03 + 0.6 * inv, n1 = 0.03;
      kit.txt(ctx, c.t('Деңгейлердегі атомдар саны', 'Atoms on the levels'), 330, 300, { size: 11, align: 'left', color: D.mute });
      kit.txt(ctx, 'N₂', 322, 330, { size: 12, align: 'right' }); kit.txt(ctx, 'N₁', 322, 410, { size: 12, align: 'right' });
      kit.box(ctx, 330, 330 - 5, 120 * n2, 10, D.red, null, 2); kit.box(ctx, 330, 410 - 5, 120 * n1, 10, '#9aa1ad', null, 2);
      kit.txt(ctx, inv > 0 ? `N₂ > N₁: ${S.inv}` : c.t('айдау жоқ: N₂ ≈ N₁ ≈ 0', 'no pump: N₂ ≈ N₁ ≈ 0'), 330, 370, { size: 12, align: 'left', color: inv > 0 ? D.red : D.mute, weight: 600 });
      const rate = Pout > 0 ? sci(photonRate(Pout, m().nm), 1, L) : '0';
      kit.txtWrap(ctx, c.t(`Фотон энергиясы ${c.n(photonEV(m().nm), 2)} эВ. Секундына шамамен ${rate} фотон шығады.`, `Photon energy ${c.n(photonEV(m().nm), 2)} eV. About ${rate} photons leave per second.`), 520, 400, 360, { size: 12, color: D.mute, align: 'left' });
    });
    c.msg.say(c.t('Айдау қуатын нөлден біртіндеп арттырыңыз.', 'Raise the pump power step by step from zero.'));
  },
});
