/** 11.3C-2 Nuclear binding energy: from the masses of an atom, a hydrogen atom and a neutron find the mass defect and the binding energy per nucleon of many nuclei and build the binding energy curve. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { NUCLIDES, massDefect, bindingMeV, perNucleon, curve, sup, M_H, M_N, cardDefect, cardEps, cardMass } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Атом массаларынан ядроның масса ақауын және байланыс энергиясын есептеу, бір нуклонға келетін меншікті байланыс энергиясының массалық санға тәуелділік қисығын тұрғызу және одан ядролық энергияның көздерін түсіндіру.',
    equipment: ['Атом массаларының кестесі (масс-спектрометр деректері)', 'Ядро мен жеке нуклондарды салыстыратын «таразы» моделі', 'Калькулятор'],
    theory: [
      'Ядро $Z$ протон мен $N = A − Z$ нейтроннан тұрады. Ядроның массасы оны құрайтын жеке нуклондар массаларының қосындысынан аз. Айырмасы — масса ақауы: $$Δm = Z m_"H" + N m_n − M$$ мұндағы $M$ — атом массасы, $m_"H"$ — сутегі атомының массасы (электрондар массасы қысқарады).',
      'Ядроны жеке нуклондарға бөлу үшін жұмсалатын энергия — байланыс энергиясы. Эйнштейн формуласы бойынша $$E_"б" = Δm c^2$$ 1 м.а.б. массаға $931,5 "МэВ"$ энергия сәйкес келеді.',
      'Меншікті байланыс энергиясы $ε = E_"б"/A$ ядроның беріктігін көрсетеді. Ол темір мен никель маңында ең үлкен ($≈ 8,8 "МэВ"$).',
      'Сондықтан ауыр ядролардың бөлінуі де, жеңіл ядролардың бірігуі (синтезі) де энергия бөледі: екі жағдайда да нуклондар беріктеу байланысқан ядроларға өтеді.',
    ],
    steps: [
      'Ядроны таңдаңыз. Кестеден $Z$, $A$, атом массасы $M$, $m_"H"$ және $m_n$ мәндерін алыңыз.',
      'Масса ақауын $Δm$ (м.а.б., 6 таңбаға дейін) және меншікті байланыс энергиясын $ε = {Δm · 931,5 "МэВ"}/A$ есептеп, енгізіңіз.',
      '«Кестеге жазу» батырмасын басыңыз. Кемінде 8 ядро үшін қайталаңыз: жеңілдерін де, ауырларын да алыңыз.',
      'Графиктегі $ε(A)$ қисығын талдаңыз: оның ең үлкен мәні қай ядрода? Бөліну мен синтездің энергиясын бағалаңыз.',
    ],
    questions: [
      'Неге ядроның массасы оның нуклондары массаларының қосындысынан аз?',
      'Қай ядро ең берік? Қисықтың ең жоғарғы нүктесі қай $A$-да?',
      'Уран-235 ядросы шамамен екі бірдей ядроға бөлінгенде қанша энергия бөлінетінін графиктен бағалаңыз.',
      'Неге гелий-4 ядросы көршілерінен (литий, сутегі) әлдеқайда берік?',
    ],
  },
  en: {
    aim: 'To find the mass defect and the binding energy of a nucleus from atomic masses, build the curve of binding energy per nucleon against the mass number, and use it to explain where nuclear energy comes from.',
    equipment: ['A table of atomic masses (mass spectrometer data)', 'A model "balance" that compares a nucleus with its separate nucleons', 'A calculator'],
    theory: [
      'A nucleus is made of $Z$ protons and $N = A − Z$ neutrons. Its mass is less than the sum of the masses of its separate nucleons. The difference is the mass defect: $$Δm = Z m_"H" + N m_n − M$$ where $M$ is the atomic mass and $m_"H"$ is the mass of a hydrogen atom (the electron masses cancel).',
      'The energy needed to split a nucleus into separate nucleons is the binding energy. By Einstein’s formula $$E_b = Δm c^2$$ A mass of 1 u corresponds to $931.5 "MeV"$.',
      'The binding energy per nucleon $ε = E_b/A$ shows how strongly a nucleus holds together. It is largest near iron and nickel ($≈ 8.8 "MeV"$).',
      'So both the fission of heavy nuclei and the fusion of light nuclei release energy: in both cases the nucleons end up in more tightly bound nuclei.',
    ],
    steps: [
      'Choose a nucleus. Take $Z$, $A$, the atomic mass $M$, $m_"H"$ and $m_n$ from the data card.',
      'Work out the mass defect $Δm$ (in u, to 6 decimals) and the binding energy per nucleon $ε = {Δm · 931.5 "MeV"}/A$ and enter them.',
      'Press "Record in the table". Repeat for at least 8 nuclei, light and heavy ones.',
      'Study the curve $ε(A)$ on the graph: where is it highest? Estimate the energy of fission and of fusion.',
    ],
    questions: [
      'Why is the mass of a nucleus less than the sum of the masses of its nucleons?',
      'Which nucleus is the most tightly bound? At what $A$ is the top of the curve?',
      'Estimate from the graph how much energy is released when a uranium-235 nucleus splits into two roughly equal nuclei.',
      'Why is the helium-4 nucleus much more tightly bound than its neighbours (lithium, hydrogen)?',
    ],
  },
};

const W = 900, H = 480;
const PX = 520, PY = 50, PW = 350, PH = 330;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Ядро мен жеке нуклондар таразыда, атом массалары кестесі және меншікті байланыс энергиясының қисығы', nuc: 'Ядро', dm: 'Масса ақауы Δm', u: 'м.а.б.', eps: 'Меншікті байланыс энергиясы ε', MeV: 'МэВ', need: 'Δm және ε мәндерін енгізіңіз.', ok: 'Дұрыс!', bad: (d: string, e: string) => `Қате. Δm = ${d} м.а.б., ε = ${e} МэВ.`, half: (d: string, e: string) => `Δm: ${d}, ε: ${e}.`, nucleus: 'ядро', free: 'жеке нуклондар', card: 'Деректер', mH: 'm(¹H) = 1,007825 м.а.б.', mn: 'mₙ = 1,008665 м.а.б.', uc: '1 м.а.б. · c² = 931,5 МэВ', fus: 'синтез', fis: 'бөліну', yl: 'ε, МэВ', col: { i: '№', nu: 'Ядро', Z: 'Z', A: 'A', dm: 'Δm, м.а.б.', Eb: 'Eб, МэВ', e: 'ε, МэВ', ch: 'Тексеру' }, chart: 'Меншікті байланыс энергиясының массалық санға тәуелділігі', yes: '✓', no: '✗' },
      { scene: 'A nucleus and its separate nucleons on a balance, a table of atomic masses and the curve of binding energy per nucleon', nuc: 'Nucleus', dm: 'Mass defect Δm', u: 'u', eps: 'Binding energy per nucleon ε', MeV: 'MeV', need: 'Enter Δm and ε.', ok: 'Correct!', bad: (d: string, e: string) => `Wrong. Δm = ${d} u, ε = ${e} MeV.`, half: (d: string, e: string) => `Δm: ${d}, ε: ${e}.`, nucleus: 'nucleus', free: 'separate nucleons', card: 'Data', mH: 'm(¹H) = 1.007825 u', mn: 'mₙ = 1.008665 u', uc: '1 u · c² = 931.5 MeV', fus: 'fusion', fis: 'fission', yl: 'ε, MeV', col: { i: 'No.', nu: 'Nucleus', Z: 'Z', A: 'A', dm: 'Δm, u', Eb: 'Eb, MeV', e: 'ε, MeV', ch: 'Check' }, chart: 'Binding energy per nucleon against mass number', yes: '✓', no: '✗' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ni = 7, tilt = 0;
    const nu = () => NUCLIDES[ni];
    const name = (k: number) => `${sup(NUCLIDES[k].A)}${NUCLIDES[k].el}`;
    const nSel = c.select<string>({ label: S.nuc, options: NUCLIDES.map((x, i) => ({ value: String(i), text: `${name(i)} — ${x[L]}-${x.A}` })), value: '7', onChange: (v) => { ni = Number(v); dE.clear(); eE.clear(); } });
    const dE = c.entry({ label: S.dm, unit: S.u });
    const eE = c.entry({ label: S.eps, unit: S.MeV });
    type Row = { k: number; dm: number; e: number; okD: boolean; okE: boolean };
    const done: number[] = [];
    const recB = c.button(c.w.record, () => {
      const d = dE.read(), e = eE.read();
      if (d === null || e === null) { c.msg.say(S.need); return; }
      const x = nu(), td = cardDefect(x.Z, x.A, x.M), te = cardEps(x.Z, x.A, x.M);
      const okD = Math.abs(d - td) <= 3e-6 + kit.slack(td) || Math.abs(d - massDefect(x.Z, x.A, x.M)) <= 3e-6 + kit.slack(massDefect(x.Z, x.A, x.M));
      const okE = Math.abs(e - te) <= 0.01 + kit.slack(te) || Math.abs(e - perNucleon(x.Z, x.A, x.M)) <= 0.01 + kit.slack(perNucleon(x.Z, x.A, x.M));
      table.add({ k: ni, dm: d, e, okD, okE });
      pts.points.push([x.A, e]); pts.points.sort((a, b) => a[0] - b[0]);
      if (!done.includes(ni)) done.push(ni);
      chart.draw();
      c.msg.say(okD && okE ? S.ok : S.bad(c.n(td, 6), c.n(te, 3)));
      c.result({ nucleus: `${x.el}-${x.A}`, dm_u: d, eps_MeV: e });
    }, 'pri');
    c.panel(c.group('', nSel.el), c.group('', dE.el, eE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.i, cell: (_, i) => String(i + 1) },
      { head: S.col.nu, cell: (r) => name(r.k) },
      { head: S.col.Z, cell: (r) => String(NUCLIDES[r.k].Z) },
      { head: S.col.A, cell: (r) => String(NUCLIDES[r.k].A) },
      { head: S.col.dm, cell: (r) => `${c.n(r.dm, 6)} ${r.okD ? S.yes : S.no}` },
      { head: S.col.Eb, cell: (r) => c.n(r.e * NUCLIDES[r.k].A, 1) },
      { head: S.col.e, cell: (r) => `${c.n(r.e, 3)} ${r.okE ? S.yes : S.no}` },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'A', yLabel: S.yl, x: [0, 240], y: [0, 9.5] });
    chart.add({ name: '', color: '#9aa1ad', points: Array.from({ length: 119 }, (_, k) => [4 + k * 2, curve(4 + k * 2)] as [number, number]), dash: [5, 4] });
    const pts = chart.add({ name: '', color: D.red, points: [], dots: true });
    chart.draw();

    c.view3d(() => ({ nu: nu(), ni }));
    c.loop((dt) => {
      const x = nu(), N = x.A - x.Z, dm = massDefect(x.Z, x.A, x.M);
      const target = Math.min(0.12, (dm / (x.Z * M_H + N * M_N)) * 12);
      tilt += (target - tilt) * Math.min(1, dt * 4);
      st.begin();
      kit.txt(ctx, `${name(ni)} — ${x[L]}: Z = ${x.Z}, N = ${N}, A = ${x.A}`, 250, 24, { size: 15, weight: 700 });
      // balance: beam pivot, the free nucleons (heavier) go down on the right
      const bx = 250, by = 110, half = 170;
      const lx = bx - half * Math.cos(tilt), ly = by - half * Math.sin(tilt), rx = bx + half * Math.cos(tilt), ry = by + half * Math.sin(tilt);
      kit.box(ctx, bx - 8, by, 16, 150, D.metal, D.metalDark, 3);
      kit.box(ctx, bx - 60, by + 150, 120, 12, D.metalDark, null, 3);
      kit.line(ctx, lx, ly, rx, ry, D.metalDark, 6);
      kit.circle(ctx, bx, by, 6, D.ink, null);
      const pan = (px: number, py: number) => {
        kit.line(ctx, px, py, px - 56, py + 92, D.mute, 1); kit.line(ctx, px, py, px + 56, py + 92, D.mute, 1);
        ctx.strokeStyle = D.line; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px - 66, py + 92); ctx.quadraticCurveTo(px, py + 112, px + 66, py + 92); ctx.stroke();
        return py + 92;
      };
      const lp = pan(lx, ly), rp = pan(rx, ry);
      const r = Math.max(2.6, Math.min(9, 24 / (0.52 * Math.sqrt(x.A))));
      F.nucleus(ctx, lx, lp + 4 - 0.52 * r * Math.sqrt(x.A) - r, x.Z, N, r);
      // a heap of separate nucleons (at most 21 drawn)
      const shown = Math.min(21, x.A), zs = Math.round((shown * x.Z) / x.A);
      for (let i = 0; i < shown; i++) { const row = Math.floor(i / 7), col = i % 7; F.nucleon(ctx, rx - 42 + col * 14 + (row % 2) * 7, rp - 8 - row * 12, 6, i < zs); }
      kit.txt(ctx, S.nucleus, lx, lp + 26, { size: 12, color: D.mute });
      kit.txt(ctx, `${x.Z} p + ${N} n`, rx, lp + 26 + (rp - lp), { size: 12, color: D.mute });
      kit.txt(ctx, S.free, rx, rp + 42, { size: 11, color: D.mute });
      // data card
      kit.box(ctx, 30, 330, 440, 130, '#fbfbfc', D.line, 6);
      kit.txt(ctx, S.card, 44, 346, { size: 12, weight: 700, align: 'left' });
      const rows = [`M(${name(ni)}) = ${c.n(cardMass(x.M), 6)} ${S.u}`, S.mH, S.mn, S.uc];
      rows.forEach((s, i) => kit.txt(ctx, s, 44, 372 + i * 22, { size: 14, align: 'left', weight: i === 0 ? 600 : 400 }));
      // binding curve
      const f = F.plotFrame(ctx, { x: PX, y: PY, w: PW, h: PH, x0: 0, x1: 240, y0: 0, y1: 10, xStep: 40, yStep: 2, xLabel: 'A', yLabel: S.yl, fmtX: (v) => c.n(v, 0), fmtY: (v) => c.n(v, 0) });
      ctx.strokeStyle = '#9aa1ad'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.beginPath();
      for (let A = 4; A <= 240; A += 2) A === 4 ? ctx.moveTo(f.X(A), f.Y(curve(A))) : ctx.lineTo(f.X(A), f.Y(curve(A)));
      ctx.stroke(); ctx.setLineDash([]);
      for (const k of done) { const y = NUCLIDES[k]; kit.circle(ctx, f.X(y.A), f.Y(perNucleon(y.Z, y.A, y.M)), 4.5, D.red, null); kit.txt(ctx, name(k), f.X(y.A) + 4, f.Y(perNucleon(y.Z, y.A, y.M)) + 12, { size: 10, align: 'left', color: D.mute }); }
      kit.line(ctx, f.X(x.A), PY, f.X(x.A), PY + PH, 'rgba(29,43,216,0.5)', 1, [3, 3]);
      kit.arrow(ctx, f.X(10), f.Y(5.2), f.X(50), f.Y(5.2), D.green, 2, 8); kit.txt(ctx, S.fus, f.X(12), f.Y(4.6), { size: 12, color: D.green, align: 'left' });
      kit.arrow(ctx, f.X(230), f.Y(5.2), f.X(130), f.Y(5.2), D.orange, 2, 8); kit.txt(ctx, S.fis, f.X(228), f.Y(4.6), { size: 12, color: D.orange, align: 'right' });
      kit.txt(ctx, c.t(`Eб = Δm·c²: ${done.includes(ni) ? c.n(bindingMeV(x.Z, x.A, x.M), 1) + ' МэВ' : '?'}`, `Eb = Δm·c²: ${done.includes(ni) ? c.n(bindingMeV(x.Z, x.A, x.M), 1) + ' MeV' : '?'}`), PX + PW / 2, H - 22, { size: 13, color: D.ink });
    });
    c.msg.say(c.t('Масса ақауын және меншікті байланыс энергиясын есептеңіз.', 'Work out the mass defect and the binding energy per nucleon.'));
  },
});
