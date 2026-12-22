/** 9.4B-6 Radiation shielding: count α, β and γ radiation behind paper, aluminium and lead; find the half-value thickness. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { MATERIALS, SOURCES, BACKGROUND, countRate, transmission, halfValue, range, type Ray, type Mat } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'α-, β- және γ-сәулелердің қағаз, алюминий және қорғасын арқылы өту қабілетін салыстыру, жартылай әлсірету қалыңдығын анықтау және радиациядан қорғану тәсілдерін түсіну.',
    equipment: ['Радиоактивті көздер: ²⁴¹Am (α), ⁹⁰Sr/⁹⁰Y (β), ⁶⁰Co (γ)', 'Қағаз, алюминий және қорғасын пластиналары', 'Гейгер санағышы', 'Секундомер'],
    theory: [
      'α-бөлшектер (гелий ядролары) затты қатты иондайды және тез тоқтайды: оларды қағаз парағы немесе адам терісінің беткі қабаты ұстайды.',
      'β-бөлшектер (электрондар) бірнеше миллиметр алюминийде тоқтайды. Олар үшін жеңіл материалдар (пластмасса, алюминий) жақсы: қорғасында β-бөлшектер тежелу рентген сәулесін шығарады.',
      'γ-сәулелер толық тоқтамайды, тек әлсірейді: $$N = N_0·e^{-μd}$$ Сәулені екі есе әлсірететін қалыңдық — жартылай әлсірету қалыңдығы: $$d_{1/2} = {"ln"2}/μ$$ ⁶⁰Co γ-сәулесі үшін қорғасында ол шамамен $10 "мм"$, алюминийде шамамен $47 "мм"$.',
      'Санағыш фондық сәулеленуді де тіркейді (шамамен $0,4$ импульс/с), сондықтан өлшеу нәтижесінен фонды шегеру керек.',
    ],
    steps: [
      'Сәуле көзін және пластина материалын таңдаңыз. Алдымен пластинасыз ($d = 0$) 10 секунд санап, нәтижені кестеге жазыңыз.',
      'Пластина қалыңдығын біртіндеп арттырып, әр қалыңдықта 10 с бойғы импульстер санын $N$ өлшеп, жазыңыз.',
      'Графиктен импульстер саны екі есе азаятын қалыңдықты $d_{1/2}$ табыңыз ($N_ф ≈ 4$ фонды шегеріңіз) және енгізіп, тексеріңіз.',
      'Тәжірибені үш сәуле түрі мен үш материал үшін қайталап, қай материал қай сәулеге жақсы қорғаныс болатынын салыстырыңыз.',
    ],
    questions: [
      'Неге α-сәуле көзі денеден тыс тұрғанда қауіпсіз, ал ішке түскенде өте қауіпті?',
      'β-сәуледен қорғану үшін неге қорғасыннан гөрі алюминийді немесе пластмассаны қолданған жөн?',
      'γ-сәулені 1000 есе әлсірету үшін қорғасын қабатының қалыңдығы қандай болуы керек? ($2^{10} ≈ 1000$)',
      'Радиациядан қорғанудың үш негізгі тәсілін (уақыт, қашықтық, экран) мысалдармен түсіндіріңіз.',
    ],
  },
  en: {
    aim: 'To compare how α, β and γ radiation pass through paper, aluminium and lead, find the half-value thickness and understand how people protect themselves from radiation.',
    equipment: ['Radioactive sources: ²⁴¹Am (α), ⁹⁰Sr/⁹⁰Y (β), ⁶⁰Co (γ)', 'Paper, aluminium and lead plates', 'A Geiger counter', 'A stopwatch'],
    theory: [
      'α particles (helium nuclei) ionise strongly and stop quickly: a sheet of paper or the outer layer of skin stops them.',
      'β particles (electrons) stop in a few millimetres of aluminium. Light materials (plastic, aluminium) are best: in lead, β particles produce braking X-rays.',
      'γ-rays are never stopped completely, only weakened: $$N = N_0·e^{-μd}$$ The thickness that halves the radiation is the half-value thickness: $$d_{1/2} = {"ln"2}/μ$$ For the γ-rays of ⁶⁰Co it is about $10 "mm"$ of lead and about $47 "mm"$ of aluminium.',
      'The counter also picks up background radiation (about $0.4$ counts per second), so subtract the background from your results.',
    ],
    steps: [
      'Choose the source and the plate material. First count for 10 seconds with no plate ($d = 0$) and record the result.',
      'Increase the plate thickness step by step; at each thickness count for 10 s and record $N$.',
      'Find on the graph the thickness $d_{1/2}$ at which the count halves (subtract the background $N_b ≈ 4$), enter it and check it.',
      'Repeat for the three kinds of radiation and the three materials, and compare which material shields which radiation best.',
    ],
    questions: [
      'Why is an α source fairly safe outside the body but very dangerous inside it?',
      'Why is aluminium or plastic better than lead for shielding β radiation?',
      'How thick must a lead shield be to weaken γ-rays 1000 times? ($2^{10} ≈ 1000$)',
      'Explain the three main ways of protection from radiation (time, distance, shielding) with examples.',
    ],
  },
};

const W = 900, H = 400, SX = 90, SY = 200, PX = 300, TX = 600;
const COLOR: Record<Ray, string> = { alpha: '#d64535', beta: '#1d2bd8', gamma: '#7a4fc2' };
const SLAB: Record<Mat, string> = { paper: '#f6efd9', al: '#cfd4db', pb: '#6b7180' };
type Pt = { x: number; y: number; stop: number; vy: number };

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Радиоактивті көз, пластина және Гейгер санағышы', src: 'Сәуле көзі', mat: 'Пластина материалы', d: 'Пластина қалыңдығы d', h: 'Жартылай әлсірету қалыңдығы d½', count: 'Санау (10 с)', check: 'Тексеру', mm: 'мм', need: 'd½ мәнін енгізіңіз.', first: 'Алдымен 10 секунд санаңыз.', busy: 'Санау жүріп жатыр…', ok: 'Дұрыс!', bad: (v: string) => `Қате. d½ ≈ ${v} мм.`, alphaOk: 'Дұрыс: α-бөлшектерді жұқа қабат толық тоқтатады.', far: (v: string) => `Бұл материал γ-сәулені әлсіз тоқтатады: d½ ≈ ${v} мм, яғни 60 мм-ден көп.`, t: 't', s: 'с', geig: 'Гейгер санағышы', bg: 'фон ≈ 4 имп. / 10 с', col: { n: '№', r: 'Сәуле', m: 'Материал', d: 'd, мм', N: 'N, имп. / 10 с', Nn: 'N − Nф', rel: 'N / N₀' }, chart: 'Импульстер санының пластина қалыңдығына тәуелділігі' },
      { scene: 'A radioactive source, a plate and a Geiger counter', src: 'Source', mat: 'Plate material', d: 'Plate thickness d', h: 'Half-value thickness d½', count: 'Count (10 s)', check: 'Check', mm: 'mm', need: 'Enter d½.', first: 'Count for 10 seconds first.', busy: 'Counting…', ok: 'Correct!', bad: (v: string) => `Wrong. d½ ≈ ${v} mm.`, alphaOk: 'Correct: a thin layer stops α particles completely.', far: (v: string) => `This material hardly stops γ-rays: d½ ≈ ${v} mm, more than 60 mm.`, t: 't', s: 's', geig: 'Geiger counter', bg: 'background ≈ 4 counts / 10 s', col: { n: 'No.', r: 'Radiation', m: 'Material', d: 'd, mm', N: 'N, counts / 10 s', Nn: 'N − Nb', rel: 'N / N₀' }, chart: 'Counts against plate thickness' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 2, mi = 2, d = 0, tC = -1, N = 0, last: number | null = null, flash = 0, spawn = 0;
    let pts: Pt[] = [];
    const ray = () => SOURCES[si].id, mat = () => MATERIALS[mi].id;
    const slabW = () => (d > 0 ? 4 + Math.min(d, 60) * 2.2 : 0);
    const newRun = () => { tC = -1; last = null; N = 0; };
    const changeKind = () => { newRun(); hE.clear(); chart.clear(); n0 = null; pts = []; };
    let n0: number | null = null;
    const sSel = c.select<string>({ label: S.src, options: SOURCES.map((x, i) => ({ value: String(i), text: `${x[L]} (${x.src}, ${c.n(x.MeV, 2)} ${c.t('МэВ', 'MeV')})` })), value: '2', onChange: (v) => { si = Number(v); changeKind(); } });
    const mSel = c.select<string>({ label: S.mat, options: MATERIALS.map((x, i) => ({ value: String(i), text: x[L] })), value: '2', onChange: (v) => { mi = Number(v); changeKind(); } });
    const dS = c.slider({ label: S.d, unit: S.mm, min: 0, max: 60, step: 0.05, value: 0, digits: 2, onInput: (v) => { d = v; newRun(); } });
    const countB = c.button(S.count, () => { tC = 0; N = 0; last = null; });
    type Row = { r: Ray; m: Mat; d: number; N: number; N0: number | null };
    const recB = c.button(c.w.record, () => {
      if (last === null) { c.msg.say(tC >= 0 ? S.busy : S.first); return; }
      if (d === 0) n0 = last;
      table.add({ r: ray(), m: mat(), d, N: last, N0: n0 });
      line.points.push([d, last]); line.points.sort((a, b) => a[0] - b[0]); chart.draw();
      c.result({ radiation: ray(), material: mat(), d_mm: d, counts_10s: last });
    }, 'pri');
    const hE = c.entry({ label: S.h, unit: S.mm });
    const chkB = c.button(S.check, () => {
      const v = hE.read();
      if (v === null) { c.msg.say(S.need); return; }
      const t = halfValue(ray(), mat());
      if (ray() === 'alpha') c.msg.say(v <= 0.1 ? S.alphaOk : S.bad(c.n(t, 3)));
      else if (t > 60) c.msg.say(S.far(c.n(t, 0)));
      else c.msg.say(Math.abs(v - t) <= 0.15 * t + kit.slack(t) ? `${S.ok} d½ = ${c.n(t, t < 1 ? 3 : 1)} ${S.mm}` : S.bad(c.n(t, t < 1 ? 3 : 1)));
      c.result({ radiation: ray(), material: mat(), half_value_mm: v });
    });
    c.panel(c.group('', sSel.el, mSel.el, dS.el), c.group('', c.acts(countB, recB), hE.el, c.acts(chkB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.r, cell: (r) => SOURCES.find((x) => x.id === r.r)![L] },
      { head: S.col.m, cell: (r) => MATERIALS.find((x) => x.id === r.m)![L] },
      { head: S.col.d, cell: (r) => c.n(r.d, 2) },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.Nn, cell: (r) => String(Math.max(0, r.N - 4)) },
      { head: S.col.rel, cell: (r) => (r.N0 ? c.n(Math.max(0, r.N - 4) / Math.max(1, r.N0 - 4), 3) : '—') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('d, мм', 'd, mm'), yLabel: c.t('N, имп. / 10 с', 'N, counts / 10 s'), x: [0, 1], y: [0, 3200], autoX: true });
    const line = chart.add({ name: '', color: '#d64535', points: [], dots: true });

    c.view3d(() => ({ src: SOURCES[si], mat: MATERIALS[mi], d, tC, N, last }));
    c.loop((dt, T) => {
      // counting: 10 s of counting shown in 2 s
      if (tC >= 0 && last === null) {
        const sd = Math.min(dt * 5, 10 - tC);
        const k = F.poisson(countRate(ray(), mat(), d) * sd);
        if (k > 0) flash = 0.08;
        N += k; tC += sd;
        if (tC >= 10 - 1e-9) last = N;
      }
      flash = Math.max(0, flash - dt);
      // particles for the picture (not the count)
      spawn += dt * 22;
      while (spawn >= 1) {
        spawn--;
        const pass = Math.random() < transmission(ray(), mat(), d);
        const depth = ray() === 'alpha' ? 0 : Math.random();
        pts.push({ x: SX + 22, y: SY + (Math.random() - 0.5) * 14, vy: (Math.random() - 0.5) * 40, stop: pass ? TX + 10 : PX + depth * slabW() });
      }
      const v = ray() === 'alpha' ? 160 : ray() === 'beta' ? 260 : 340;
      pts.forEach((p) => { p.x = Math.min(p.stop, p.x + v * dt); p.y += p.vy * dt; });
      pts = pts.filter((p) => p.x < p.stop);
      st.begin();
      // bench
      kit.box(ctx, 30, SY + 70, 640, 10, D.table, null, 2);
      // source in a lead holder
      kit.box(ctx, SX - 50, SY - 34, 70, 68, '#585e6b', D.line, 6);
      kit.box(ctx, SX + 8, SY - 10, 14, 20, '#f2c14e', D.line, 3);
      kit.txt(ctx, SOURCES[si].src, SX - 15, SY + 50, { size: 13, weight: 700 });
      kit.txt(ctx, SOURCES[si][L], SX - 15, SY - 48, { size: 13, weight: 600, color: COLOR[ray()] });
      // shield plate in a holder on a stand
      const w = slabW();
      kit.box(ctx, PX - 10, SY + 66, Math.max(w, 20) + 20, 6, D.metalDark, null, 2);
      kit.line(ctx, PX - 6, SY + 66, PX - 6, SY - 86, D.metal, 3); kit.line(ctx, PX + Math.max(w, 20) + 6, SY + 66, PX + Math.max(w, 20) + 6, SY - 86, D.metal, 3);
      if (w > 0) {
        kit.box(ctx, PX, SY - 80, w, 150, SLAB[mat()], D.line, 2);
        if (mat() === 'paper') for (let yy = SY - 70; yy < SY + 70; yy += 10) kit.line(ctx, PX + 2, yy, PX + w - 2, yy, '#e2d6b2', 1);
        kit.txt(ctx, MATERIALS[mi][L], PX + w / 2, SY - 92, { size: 12, weight: 600 });
      } else kit.txt(ctx, c.t('пластина жоқ', 'no plate'), PX + 20, SY - 92, { size: 12, color: D.mute });
      kit.txt(ctx, `d = ${c.n(d, 2)} ${S.mm}`, PX + Math.max(w, 40) / 2, SY + 92, { size: 13, weight: 600 });
      // particles
      for (const p of pts) {
        if (ray() === 'gamma') { ctx.strokeStyle = COLOR.gamma; ctx.lineWidth = 1.6; ctx.beginPath(); for (let k = 0; k <= 10; k++) ctx.lineTo(p.x - 20 + k * 2, p.y + Math.sin(k * 1.5 + T * 30) * 3); ctx.stroke(); }
        else kit.circle(ctx, p.x, p.y, ray() === 'alpha' ? 4.5 : 2.5, COLOR[ray()], null);
      }
      // Geiger counter
      const shown = last ?? (tC >= 0 ? N : 0);
      F.geiger(ctx, { x: 770, y: 316, count: String(shown), label: tC >= 0 ? `${S.t} = ${c.n(Math.min(tC, 10), 1)} ${S.s}` : '', tubeX: TX, tubeY: SY, flash });
      kit.txt(ctx, S.geig, 770, 372, { size: 12, color: D.mute });
      // info card: what has been measured so far
      kit.box(ctx, 690, 40, 196, 110, '#fbfbfd', D.line, 8);
      kit.txt(ctx, c.t('Санау уақыты: 10 с', 'Counting time: 10 s'), 704, 62, { size: 12, align: 'left', weight: 600 });
      kit.txt(ctx, S.bg, 704, 86, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, n0 !== null ? `N₀ = ${n0} (${c.t('пластинасыз', 'no plate')})` : c.t('N₀ (d = 0): әлі жазылмаған', 'N₀ (d = 0): not recorded'), 704, 110, { size: 12, align: 'left', color: n0 !== null ? D.ink : D.mute });
      if (n0 !== null && last !== null && d > 0) kit.txt(ctx, `N / N₀ ≈ ${c.n(Math.max(0, last - 4) / Math.max(1, n0 - 4), 2)}`, 704, 134, { size: 12, align: 'left', weight: 600, color: D.ac });
    });
    c.msg.say(c.t('Сәуле көзін таңдап, алдымен пластинасыз санаңыз.', 'Choose a source and first count with no plate.'));
  },
});
