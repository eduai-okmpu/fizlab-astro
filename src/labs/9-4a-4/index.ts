/** 9.4A-4 Rutherford's experiment: α particles scattered by a nucleus; measure the angle against the impact parameter. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { TARGETS, closestApproach, nuclearRadius, scatterAngle, trajectory, angleBin } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Резерфорд тәжірибесінің моделінде α-бөлшектердің атом ядросынан шашырауын зерттеу: шашырау бұрышының көздеу қашықтығына және бөлшек энергиясына тәуелділігін анықтау.',
    equipment: ['α-бөлшектер көзі (энергиясы 2–8 МэВ)', 'Жұқа металл фольга (алтын, күміс, мыс, алюминий)', 'Шашырау бұрышын өлшейтін детектор (гониометр)', 'Санағыш'],
    theory: [
      '1909–1911 жылдары Гейгер мен Марсден алтын фольгаға α-бөлшектер ағынын бағыттады. Бөлшектердің көбі бағытын өзгертпей өтті, бірақ шамамен 8000-ның біреуі 90°-тан үлкен бұрышқа шашырады.',
      'Резерфорд мұны былай түсіндірді: атомның оң заряды мен массасының барлығы дерлік өте кішкентай ядрода жиналған. α-бөлшек ядроның Кулондық тебу күшінің әсерінен гипербола бойымен қозғалады: $$F = k{2Ze^2}/{r^2}$$',
      'Маңдайма-маңдай соқтығысқанда бөлшек ядроға ең жақын $d$ қашықтыққа дейін келеді: $$E = k{2Ze^2}/d$$ Мұндағы $ke^2 = 1,44 "МэВ·фм"$, $1 "фм" = 10^{-15} "м"$.',
      'Көздеу қашықтығы $b$ (бөлшектің бастапқы түзуінен ядроға дейінгі қашықтық) кішірейген сайын шашырау бұрышы $θ$ артады: $$tg {θ/2} = d/{2b}$$',
    ],
    steps: [
      'Фольга металын және α-бөлшектердің энергиясын таңдаңыз. Экранда ядро мен оның масштабы көрсетілген.',
      'Көздеу қашықтығын $b$ орнатып, «Бір бөлшек» батырмасын басыңыз. Оң жақтағы гониометрден шашырау бұрышын $θ$ оқыңыз.',
      'Бұрышты енгізіп, кестеге жазыңыз. $b$ мәнін өзгертіп, кемінде 6 өлшеу жасаңыз. График $θ(b)$ салынады.',
      '«Шоқ (300 бөлшек)» батырмасымен көп бөлшекті жіберіп, қандай бөлігі үлкен бұрышқа шашырайтынын санаңыз.',
      'Металды немесе энергияны өзгертіп, бірдей $b$ кезінде бұрыштарды салыстырыңыз.',
    ],
    questions: [
      'Неге α-бөлшектердің басым көпшілігі фольгадан бағытын өзгертпей өтеді? Бұл атом құрылысы туралы не айтады?',
      'Бөлшектің энергиясын арттырса, шашырау бұрышы қалай өзгереді? Неге?',
      'Неге алюминий ядросынан шашырау бұрыштары алтынға қарағанда кіші?',
      'Ядроның радиусы мен ең жақын қашықтықты $d$ салыстырыңыз. Резерфорд ядро өлшемін қалай бағалай алды?',
    ],
  },
  en: {
    aim: 'To study the scattering of α particles by an atomic nucleus in a model of Rutherford’s experiment: find how the scattering angle depends on the impact parameter and on the energy of the particle.',
    equipment: ['A source of α particles (energy 2–8 MeV)', 'Thin metal foil (gold, silver, copper, aluminium)', 'A detector that measures the scattering angle (goniometer)', 'A counter'],
    theory: [
      'In 1909–1911 Geiger and Marsden aimed a beam of α particles at a gold foil. Most particles went straight through, but about one in 8000 was turned through more than 90°.',
      'Rutherford explained it: almost all the positive charge and mass of an atom is packed into a tiny nucleus. Pushed by the Coulomb repulsion of the nucleus, an α particle moves along a hyperbola: $$F = k{2Ze^2}/{r^2}$$',
      'In a head-on collision the particle gets as close as a distance $d$: $$E = k{2Ze^2}/d$$ Here $ke^2 = 1.44 "MeV·fm"$ and $1 "fm" = 10^{-15} "m"$.',
      'The smaller the impact parameter $b$ (the distance from the particle’s starting line to the nucleus), the larger the scattering angle $θ$: $$tan {θ/2} = d/{2b}$$',
    ],
    steps: [
      'Choose the foil metal and the energy of the α particles. The screen shows the nucleus and its scale.',
      'Set the impact parameter $b$ and press "One particle". Read the scattering angle $θ$ on the goniometer on the right.',
      'Enter the angle and record it. Change $b$ and make at least 6 measurements. The $θ(b)$ graph is drawn.',
      'Press "Beam (300 particles)" to send many particles and count what share of them is turned through large angles.',
      'Change the metal or the energy and compare the angles at the same $b$.',
    ],
    questions: [
      'Why do almost all α particles pass through the foil without turning? What does this say about the structure of the atom?',
      'How does the scattering angle change if the energy of the particles is raised? Why?',
      'Why are the scattering angles from aluminium nuclei smaller than from gold?',
      'Compare the radius of the nucleus with the closest distance $d$. How could Rutherford estimate the size of the nucleus?',
    ],
  },
};

const W = 900, H = 480;
const CX = 330, CY = 250, VR = 230, RFM = 250; // view centre, radius in px and in fm
const K = VR / RFM;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'α-бөлшектердің ядро маңындағы траекториялары, гониометр және санағыш', tgt: 'Фольга', E: 'α-бөлшек энергиясы E', b: 'Көздеу қашықтығы b', one: 'Бір бөлшек', beam: 'Шоқ (300 бөлшек)', th: 'Шашырау бұрышы θ', need: 'Алдымен бір бөлшекті жіберіп, бұрышты енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. θ ≈ ${v}°.`, gon: 'Гониометр', cnt: 'Санағыш: бұрыштар бойынша', bins: ['0–10°', '10–30°', '30–90°', '90–180°'], d: 'd', fm: 'фм', MeV: 'МэВ', nuc: 'ядро', col: { n: '№', t: 'Фольга', E: 'E, МэВ', b: 'b, фм', m: 'θ өлшенген, °', th: 'θ теория, °', ch: 'Тексеру' }, chart: 'Шашырау бұрышының көздеу қашықтығына тәуелділігі', theory: 'теория' },
      { scene: 'Paths of α particles near a nucleus, a goniometer and a counter', tgt: 'Foil', E: 'α particle energy E', b: 'Impact parameter b', one: 'One particle', beam: 'Beam (300 particles)', th: 'Scattering angle θ', need: 'First send one particle, then enter the angle.', ok: 'Correct!', bad: (v: string) => `Wrong. θ ≈ ${v}°.`, gon: 'Goniometer', cnt: 'Counter: by angle', bins: ['0–10°', '10–30°', '30–90°', '90–180°'], d: 'd', fm: 'fm', MeV: 'MeV', nuc: 'nucleus', col: { n: 'No.', t: 'Foil', E: 'E, MeV', b: 'b, fm', m: 'θ measured, °', th: 'θ theory, °', ch: 'Check' }, chart: 'Scattering angle against impact parameter', theory: 'theory' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ti = 0, E = 5.3, b = 40;
    const d = () => closestApproach(TARGETS[ti].Z, E);
    type Shot = { pts: [number, number][]; angle: number; t: number; one: boolean };
    let shots: Shot[] = [], last: Shot | null = null, counts = [0, 0, 0, 0], sent = 0;
    const clearAll = () => { shots = []; last = null; counts = [0, 0, 0, 0]; sent = 0; aE.clear(); theory.points = curve(); chart.draw(); };
    const tSel = c.select<string>({ label: S.tgt, options: TARGETS.map((t, i) => ({ value: String(i), text: `${t[L]} (Z = ${t.Z})` })), value: '0', onChange: (v) => { ti = Number(v); clearAll(); } });
    const eS = c.slider({ label: S.E, unit: S.MeV, min: 2, max: 8, step: 0.1, value: E, onInput: (v) => { E = v; clearAll(); } });
    const bS = c.slider({ label: S.b, unit: S.fm, min: 0, max: 200, step: 5, value: b, onInput: (v) => { b = v; last = null; aE.clear(); } });
    const oneB = c.button(S.one, () => { const tr = trajectory(b, d(), RFM + 5); last = { ...tr, t: 0, one: true }; shots.push(last); aE.clear(); });
    const beamB = c.button(S.beam, () => {
      // impact parameters spread evenly over a beam 600 fm in radius; only paths inside the view are drawn
      let drawn = 0;
      for (let i = 0; i < 300; i++) {
        const bb = 600 * Math.sqrt(Math.random()), side = Math.random() < 0.5 ? 1 : -1;
        const tr = trajectory(bb, d(), RFM + 5);
        counts[angleBin(tr.angle)]++; sent++;
        if (bb < RFM && drawn++ < 60) shots.push({ pts: tr.pts.map(([x, y]) => [x, side * y] as [number, number]), angle: tr.angle * side, t: Math.random() * -1.5, one: false });
      }
    });
    const aE = c.entry({ label: S.th, unit: '°' });
    type Row = { t: number; E: number; b: number; th: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = aE.read();
      if (a === null || !last) { c.msg.say(S.need); return; }
      const tt = scatterAngle(b, d()), ok = Math.abs(a - tt) <= 1 + kit.slack(tt);
      table.add({ t: ti, E, b, th: a, ok });
      pts.points.push([b, a]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tt, 0)));
      c.result({ foil: TARGETS[ti].id, E_MeV: E, b_fm: b, theta_deg: a });
    }, 'pri');
    c.panel(c.group('', tSel.el, eS.el, bS.el), c.group('', c.acts(oneB, beamB), aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.t, cell: (r) => TARGETS[r.t][L] },
      { head: S.col.E, cell: (r) => c.n(r.E, 1) },
      { head: S.col.b, cell: (r) => c.n(r.b, 0) },
      { head: S.col.m, cell: (r) => c.n(r.th, 0) },
      { head: S.col.th, cell: (r) => c.n(scatterAngle(r.b, closestApproach(TARGETS[r.t].Z, r.E)), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('b, фм', 'b, fm'), yLabel: 'θ, °', x: [0, 200], y: [0, 180], legend: true });
    { const tr = trajectory(b, d(), RFM + 5); last = { ...tr, t: 0, one: true }; shots.push(last); }
    const curve = (): [number, number][] => Array.from({ length: 81 }, (_, i) => [i * 2.5, scatterAngle(i * 2.5, d())]);
    const theory = chart.add({ name: S.theory, color: '#9aa1ad', points: curve(), dash: [6, 4] });
    const pts = chart.add({ name: c.t('өлшеу', 'measured'), color: '#d64535', points: [], dots: true });

    c.view3d(() => ({ tg: TARGETS[ti], E, b, d: d(), shots, counts, sent }));
    c.loop((dt) => {
      if (shots.length > 150) shots.splice(0, shots.length - 150);
      for (const s of shots) s.t += dt;
      st.begin();
      ctx.fillStyle = '#fbfbfd'; ctx.beginPath(); ctx.arc(CX, CY, VR, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = D.rule; ctx.lineWidth = 1; ctx.stroke();
      // closest-approach circle and the nucleus
      ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(214,69,53,0.5)'; ctx.beginPath(); ctx.arc(CX, CY, d() * K, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      kit.txt(ctx, `d = ${c.n(d(), 1)} ${S.fm}`, CX + d() * K * 0.72 + 4, CY - d() * K * 0.72 - 8, { size: 11, color: D.red, align: 'left', bg: 'rgba(255,255,255,0.8)' });
      kit.circle(ctx, CX, CY, Math.max(3, nuclearRadius(TARGETS[ti].A) * K), '#d64535', null);
      // impact-parameter guide
      kit.line(ctx, CX - VR, CY - b * K, CX - 20, CY - b * K, D.ac, 1, [3, 4]);
      kit.arrow(ctx, CX - VR + 18, CY, CX - VR + 18, CY - b * K, D.ac, 1.2, 6);
      if (b > 14) kit.txt(ctx, 'b', CX - VR + 28, CY - (b * K) / 2, { size: 12, color: D.ac, weight: 600 });
      kit.line(ctx, CX - VR, CY, CX + VR, CY, D.rule, 1, [2, 4]);
      // particles: each shot draws its path progressively
      for (const s of shots) {
        if (s.t <= 0) continue;
        const n = Math.min(s.pts.length, Math.floor(s.t * 260));
        ctx.strokeStyle = s.one ? (s === last ? D.ac : 'rgba(29,43,216,0.35)') : 'rgba(217,130,43,0.45)'; ctx.lineWidth = s === last ? 2 : 1.2;
        ctx.beginPath();
        for (let i = 0; i < n; i++) { const [x, y] = s.pts[i]; i ? ctx.lineTo(CX + x * K, CY - y * K) : ctx.moveTo(CX + x * K, CY - y * K); }
        ctx.stroke();
        if (n > 0 && n < s.pts.length) { const [x, y] = s.pts[n - 1]; kit.circle(ctx, CX + x * K, CY - y * K, 3.5, '#d9822b', null); }
      }
      // scale bar
      kit.line(ctx, 40, 462, 40 + 50 * K, 462, D.ink, 2);
      kit.txt(ctx, `50 ${S.fm}`, 40 + 25 * K, 450, { size: 11 });
      kit.txt(ctx, `${TARGETS[ti].id}: R ≈ ${c.n(nuclearRadius(TARGETS[ti].A), 1)} ${S.fm}`, 40, 30, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, c.t('атом радиусы ≈ 140 000 фм', 'atom radius ≈ 140 000 fm'), 40, 48, { size: 12, align: 'left', color: D.mute });
      // goniometer with a magnifier on its pointer
      const gx = 765, gy = 172, gr = 110;
      const gonio = () => {
        ctx.fillStyle = '#f7f7f9'; ctx.beginPath(); ctx.arc(gx, gy, gr, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = D.line; ctx.lineWidth = 1.5; ctx.stroke();
        for (let a = 0; a <= 180; a++) {
          const r = (a * Math.PI) / 180, L1 = a % 30 === 0 ? 13 : a % 10 === 0 ? 10 : a % 5 === 0 ? 7 : 4;
          kit.line(ctx, gx + Math.cos(r) * gr, gy - Math.sin(r) * gr, gx + Math.cos(r) * (gr - L1), gy - Math.sin(r) * (gr - L1), D.line, a % 5 ? 0.6 : 1);
          if (a % 10 === 0) kit.txt(ctx, `${a}`, gx + Math.cos(r) * (gr - 21), gy - Math.sin(r) * (gr - 21), { size: a % 30 === 0 ? 10 : 7.5, color: D.mute });
        }
        if (last && last.t * 260 >= last.pts.length) {
          const r = (Math.abs(last.angle) * Math.PI) / 180;
          kit.line(ctx, gx, gy, gx + Math.cos(r) * (gr + 4), gy - Math.sin(r) * (gr + 4), D.ac, 1.4);
        }
        kit.circle(ctx, gx, gy, 4, D.ink, null);
      };
      kit.txt(ctx, S.gon, gx, 30, { size: 13, weight: 600 });
      gonio();
      const done = last && last.t * 260 >= last.pts.length;
      const ar = done ? (Math.abs(last!.angle) * Math.PI) / 180 : Math.PI / 2;
      const tx = gx + Math.cos(ar) * (gr - 6), ty = gy - Math.sin(ar) * (gr - 6);
      kit.inset(ctx, [tx - 26, ty - 13, 52, 26], [660, 204, 210, 76], gonio);
      kit.txt(ctx, c.t('Лупа: гониометр көрсеткіші', 'Magnifier: goniometer pointer'), 660, 194, { size: 11, color: D.mute, align: 'left' });
      // counter
      kit.txt(ctx, S.cnt, gx, 304, { size: 12, weight: 600 });
      const mx = Math.max(1, ...counts);
      counts.forEach((n, i) => {
        const y = 320 + i * 34, w = (n / mx) * 90;
        kit.txt(ctx, S.bins[i], 650, y + 10, { size: 11, align: 'left' });
        ctx.fillStyle = i < 2 ? '#9aa1ad' : D.orange; ctx.fillRect(712, y, Math.max(1, w), 20);
        kit.txt(ctx, sent ? `${n} (${c.n((100 * n) / sent, 1)} %)` : '0', 716 + Math.max(1, w), y + 10, { size: 11, align: 'left' });
      });
      // the α source on the left, at the height b
      const sy = CY - b * K;
      kit.box(ctx, 14, sy - 14, 52, 28, '#5a5f68', D.line, 4); kit.box(ctx, 62, sy - 5, 8, 10, '#f2c14e', null, 2);
      kit.txt(ctx, 'α', 40, sy, { size: 13, weight: 700, color: '#fff' });
      kit.arrow(ctx, 72, sy, CX - VR + 2, sy, '#d9822b', 1.5, 7);
    });
    c.msg.say(c.t('b мәнін таңдап, «Бір бөлшек» батырмасын басыңыз.', 'Set b and press "One particle".'));
  },
});
