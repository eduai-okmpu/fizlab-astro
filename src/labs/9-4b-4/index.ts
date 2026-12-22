/** 9.4B-4 Nuclear chain reaction: neutrons multiply in a uranium sphere; find k and the critical mass. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { E_FISSION, kEff, radiusFromMass, nextGeneration, observedK, regime } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Уран шарындағы тізбекті ядролық реакцияның дамуын бақылау, нейтрондардың көбею коэффициентін анықтау және критикалық масса ұғымын түсіну.',
    equipment: ['Уран шарының моделі (массасы мен байыту дәрежесі өзгереді)', 'Нейтрон көзі', 'Әр ұрпақтағы нейтрондарды санағыш'],
    theory: [
      'Уран-235 ядросы нейтронды жұтқанда екі жарықшаққа бөлініп, орта есеппен $2,4$ жаңа нейтрон және шамамен $200 "МэВ"$ энергия бөледі. Жаңа нейтрондар келесі ядроларды бөледі — тізбекті реакция жүреді.',
      'Нейтрондардың бір бөлігі шардан ұшып шығады, бір бөлігін уран-238 бөлінбей жұтады. Нейтрондардың көбею коэффициенті — келесі ұрпақтағы нейтрондар санының алдыңғы ұрпақтағы санға қатынасы: $$k = {N_{n+1}}/{N_n}$$',
      '$k < 1$ болса, реакция сөнеді; $k = 1$ болса, тұрақты жүреді (критикалық күй); $k > 1$ болса, нейтрондар саны $N = N_0·k^n$ заңымен күрт өседі.',
      'Шар үлкейген сайын оның көлемі бетіне қарағанда тезірек өседі, сондықтан нейтрондар аз ұшып кетеді. $k = 1$ болатын ең кіші масса — критикалық масса. Таза уран-235 үшін ол шамамен $52 "кг"$.',
    ],
    steps: [
      'Байыту дәрежесін және шардың массасын таңдаңыз. «Бастау» батырмасымен шарға $50$ нейтрон жіберіңіз.',
      'Әр ұрпақтағы нейтрондар санын $N_0, N_1, N_2, …$ бағаналы диаграммадан жазып алыңыз.',
      'Көбею коэффициентін есептеңіз: $$k = {N_1 + N_2 + … + N_n}/{N_0 + N_1 + … + N_{n-1}}$$ мәнін енгізіп, кестеге жазыңыз.',
      'Массаны өзгертіп, тәжірибені қайталаңыз. Графиктен $k = 1$ болатын критикалық массаны табыңыз. Басқа байыту дәрежесі үшін салыстырыңыз.',
    ],
    questions: [
      'Неге кіші уран кесегінде тізбекті реакция жүрмейді?',
      'Таза уран-235 үшін критикалық масса неге тең болды? Байыту дәрежесі азайғанда ол қалай өзгереді?',
      'Неге АЭС отыны (уран-235 шамамен 3 %) ешқашан атом бомбасы сияқты жарыла алмайды?',
      'Егер $k = 1,2$ болса, 10 ұрпақтан кейін нейтрондар саны неше есе артады?',
    ],
  },
  en: {
    aim: 'To watch a nuclear chain reaction develop in a sphere of uranium, find the neutron multiplication factor and understand the idea of critical mass.',
    equipment: ['A model sphere of uranium (mass and enrichment can be changed)', 'A neutron source', 'A counter of neutrons in each generation'],
    theory: [
      'When a uranium-235 nucleus absorbs a neutron it splits into two fragments and releases on average $2.4$ new neutrons and about $200 "MeV"$ of energy. The new neutrons split further nuclei: a chain reaction.',
      'Some neutrons escape from the sphere and some are absorbed by uranium-238 without fission. The multiplication factor is the number of neutrons in the next generation divided by the number in this one: $$k = {N_{n+1}}/{N_n}$$',
      'If $k < 1$ the reaction dies out; if $k = 1$ it runs steadily (critical); if $k > 1$ the number of neutrons grows as $N = N_0·k^n$.',
      'As the sphere grows, its volume grows faster than its surface, so fewer neutrons escape. The smallest mass with $k = 1$ is the critical mass. For pure uranium-235 it is about $52 "kg"$.',
    ],
    steps: [
      'Choose the enrichment and the mass of the sphere. Press Start to send $50$ neutrons into it.',
      'Write down the number of neutrons in each generation $N_0, N_1, N_2, …$ from the bar chart.',
      'Work out the multiplication factor $$k = {N_1 + N_2 + … + N_n}/{N_0 + N_1 + … + N_{n-1}}$$ enter it and record it.',
      'Change the mass and repeat. Find the critical mass where $k = 1$ on the graph. Compare with another enrichment.',
    ],
    questions: [
      'Why does a chain reaction not run in a small piece of uranium?',
      'What critical mass did you find for pure uranium-235? How does it change when the enrichment is lower?',
      'Why can nuclear power plant fuel (about 3 % uranium-235) never explode like a nuclear bomb?',
      'If $k = 1.2$, by what factor does the number of neutrons grow after 10 generations?',
    ],
  },
};

const W = 900, H = 480, CX = 255, CY = 255, PXCM = 14.5, GMAX = 10, NMAX = 1e5;
const BX = 580, BY = 70, BW = 290, BH = 300; // bar chart of generations (log scale)
const ENR = [1, 0.9, 0.6, 0.2, 0.03];
type Vis = { x0: number; y0: number; x1: number; y1: number; fate: 0 | 1 | 2 }; // 0 leak, 1 capture, 2 fission

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Уран шарындағы тізбекті реакция және нейтрондар ұрпақтарының диаграммасы', m: 'Шардың массасы m', e: 'Байыту (уран-235 үлесі)', k: 'Көбею коэффициенті k', need: 'k мәнін енгізіңіз.', wait: 'Алдымен реакцияны бастап, аяқталуын күтіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Санақтар бойынша k ≈ ${v}.`, kg: 'кг', gen: 'Ұрпақ', N: 'N', died: 'Реакция сөнді', boom: 'Нейтрондар саны күрт өсті!', u5: 'уран-235', u8: 'уран-238', n: 'нейтрон', R: 'R', cm: 'см', E: 'Бөлінген энергия', reg: ['реакция сөнеді', 'критикалық', 'реакция үдейді'], col: { n: '№', m: 'm, кг', e: 'Байыту, %', g: 'Ұрпақ', k: 'k (сіздің)', ko: 'k (санақ)', km: 'k (модель)', r: 'Күйі', ch: 'Тексеру' }, chart: 'k-ның шар массасына тәуелділігі', t: 'бір ұрпақ ≈ 10⁻⁸ с' },
      { scene: 'A chain reaction in a uranium sphere and a bar chart of neutron generations', m: 'Mass of the sphere m', e: 'Enrichment (share of uranium-235)', k: 'Multiplication factor k', need: 'Enter k.', wait: 'Start the reaction first and wait until it ends.', ok: 'Correct!', bad: (v: string) => `Wrong. From the counts k ≈ ${v}.`, kg: 'kg', gen: 'Generation', N: 'N', died: 'The reaction died out', boom: 'The number of neutrons shot up!', u5: 'uranium-235', u8: 'uranium-238', n: 'neutron', R: 'R', cm: 'cm', E: 'Energy released', reg: ['subcritical', 'critical', 'supercritical'], col: { n: 'No.', m: 'm, kg', e: 'Enrichment, %', g: 'Generations', k: 'k (yours)', ko: 'k (counts)', km: 'k (model)', r: 'Regime', ch: 'Check' }, chart: 'k against the mass of the sphere', t: 'one generation ≈ 10⁻⁸ s' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const rnd = F.rng(7);
    const pts: [number, number, number][] = []; // nuclei in a unit disk: x, y, type key
    for (let i = 0; i < 170; i++) { const r = Math.sqrt(rnd()) * 0.94, a = rnd() * Math.PI * 2; pts.push([Math.cos(a) * r, Math.sin(a) * r, rnd()]); }
    let m = 40, ei = 0, gens: number[] = [], vis: Vis[] = [], ph = 0, running = false, done = false, fissions = 0, flash: [number, number, number][] = [];
    const e = () => ENR[ei];
    const Rpx = () => radiusFromMass(m) * PXCM;
    const at = (p: [number, number, number]): [number, number] => [CX + p[0] * Rpx(), CY + p[1] * Rpx()];
    const pick = (u235: boolean): [number, number] => {
      const list = pts.filter((p) => (p[2] < e()) === u235);
      return at(list.length ? list[Math.floor(Math.random() * list.length)] : pts[0]);
    };
    const reset = () => { gens = []; vis = []; running = false; done = false; fissions = 0; flash = []; kE.clear(); };
    const makeVis = (N: number, f: ReturnType<typeof nextGeneration>, from: [number, number][]) => {
      vis = [];
      const show = Math.min(N, 36), share = (v: number) => (v > 0 ? Math.max(1, Math.round((show * v) / N)) : 0);
      const fates: (0 | 1 | 2)[] = [...Array(share(f.leaks)).fill(0), ...Array(share(f.captures)).fill(1), ...Array(share(f.fissions)).fill(2)];
      fates.forEach((fate, i) => {
        const [x0, y0] = from[i % from.length];
        let x1: number, y1: number;
        if (fate === 0) { const a = Math.random() * Math.PI * 2; x1 = CX + Math.cos(a) * (Rpx() + 40); y1 = CY + Math.sin(a) * (Rpx() + 40); }
        else [x1, y1] = pick(fate === 2);
        vis.push({ x0, y0, x1, y1, fate });
      });
    };
    let pending: ReturnType<typeof nextGeneration> | null = null;
    const step = (from: [number, number][]) => {
      const N = gens[gens.length - 1];
      pending = nextGeneration(N, m, e());
      makeVis(N, pending, from); ph = 0;
    };
    const startB = c.button(c.w.start, () => { reset(); gens = [50]; running = true; step([[CX - Rpx() - 60, CY]]); }, 'pri');
    const resetB = c.button(c.w.reset, () => reset());
    const mS = c.slider({ label: S.m, unit: S.kg, min: 5, max: 150, step: 1, value: m, digits: 0, onInput: (v) => { m = v; reset(); } });
    const eSel = c.select<string>({ label: S.e, options: ENR.map((v, i) => ({ value: String(i), text: `${c.n(v * 100, 0)} %` })), value: '0', onChange: (v) => { ei = Number(v); reset(); model.points = curve(); chart.draw(); } });
    const kE = c.entry({ label: S.k, unit: '' });
    type Row = { m: number; e: number; g: number; k: number; ko: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = kE.read();
      if (v === null) { c.msg.say(S.need); return; }
      if (!done || gens.length < 2) { c.msg.say(S.wait); return; }
      const ko = observedK(gens), ok = Math.abs(v - ko) <= Math.max(0.04, 0.05 * ko) + kit.slack(ko);
      table.add({ m, e: e(), g: gens.length - 1, k: v, ko, ok });
      dots.points.push([m, v]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(ko, 2)));
      c.result({ mass_kg: m, enrichment: e(), k: v });
    }, 'pri');
    c.panel(c.group('', eSel.el, mS.el, c.acts(startB, resetB)), c.group('', kE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => c.n(r.m, 0) },
      { head: S.col.e, cell: (r) => c.n(r.e * 100, 0) },
      { head: S.col.g, cell: (r) => String(r.g) },
      { head: S.col.k, cell: (r) => c.n(r.k, 2) },
      { head: S.col.ko, cell: (r) => c.n(r.ko, 2) },
      { head: S.col.km, cell: (r) => c.n(kEff(r.m, r.e), 2) },
      { head: S.col.r, cell: (r) => S.reg[regime(r.ko, 0.05) + 1] },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('m, кг', 'm, kg'), yLabel: 'k', x: [0, 150], y: [0, 1.4], legend: true });
    const curve = () => Array.from({ length: 30 }, (_, i) => [5 + i * 5, kEff(5 + i * 5, e())] as [number, number]);
    const dots = chart.add({ name: c.t('өлшеу', 'measured'), color: '#d64535', points: [], dots: true });
    const model = chart.add({ name: c.t('модель', 'model'), color: '#9aa1ad', points: curve(), dash: [6, 4] });
    chart.add({ name: 'k = 1', color: '#2f8a4a', points: [[0, 1], [150, 1]], dash: [2, 3] });

    c.view3d(() => ({ m, R: Rpx(), O: [CX, CY], en: e(), gens, vis, ph, running, done, fissions }));
    c.loop((dt) => {
      if (running && pending) {
        ph += dt / 0.9;
        if (ph >= 1) {
          const f = pending; fissions += f.fissions;
          const targets = vis.filter((v) => v.fate === 2).map((v) => [v.x1, v.y1] as [number, number]);
          targets.forEach(([x, y]) => flash.push([x, y, 1]));
          gens.push(f.born); pending = null;
          if (f.born === 0 || f.born > NMAX || gens.length > GMAX) { running = false; done = true; c.msg.say(f.born === 0 ? S.died : f.born > NMAX ? S.boom : c.t('Санау аяқталды. k мәнін есептеңіз.', 'Counting finished. Work out k.')); }
          else step(targets.length ? targets : [[CX, CY]]);
        }
      }
      flash.forEach((f) => (f[2] -= dt * 2)); flash = flash.filter((f) => f[2] > 0);
      st.begin();
      // the uranium sphere
      const R = Rpx();
      const g = ctx.createRadialGradient(CX - R * 0.3, CY - R * 0.3, R * 0.1, CX, CY, R);
      g.addColorStop(0, '#e9ece4'); g.addColorStop(1, '#b9bfb2');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.5; ctx.stroke();
      const rN = Math.max(2, Math.min(4.5, R / 22));
      for (const p of pts) { const [x, y] = at(p); kit.circle(ctx, x, y, rN, p[2] < e() ? '#3c9a55' : '#8a909b', null); }
      for (const [x, y, a] of flash) { ctx.fillStyle = `rgba(255,170,40,${a * 0.7})`; ctx.beginPath(); ctx.arc(x, y, 6 + (1 - a) * 14, 0, Math.PI * 2); ctx.fill(); }
      const p = Math.min(1, ph);
      for (const v of vis) {
        const x = v.x0 + (v.x1 - v.x0) * p, y = v.y0 + (v.y1 - v.y0) * p;
        kit.circle(ctx, x, y, 3, v.fate === 0 ? '#7f8fb0' : '#1d2bd8', null);
      }
      // size line and labels
      kit.line(ctx, CX, CY + R + 18, CX + R, CY + R + 18, D.ink, 1); kit.line(ctx, CX, CY + R + 13, CX, CY + R + 23, D.ink, 1); kit.line(ctx, CX + R, CY + R + 13, CX + R, CY + R + 23, D.ink, 1);
      kit.txt(ctx, `${S.R} = ${c.n(radiusFromMass(m), 1)} ${S.cm}`, CX + R / 2, CY + R + 32, { size: 12 });
      kit.txt(ctx, `m = ${c.n(m, 0)} ${S.kg},  ${c.n(e() * 100, 0)} % ²³⁵U`, CX, 24, { size: 15, weight: 600 });
      // legend
      [[S.u5, '#3c9a55'], [S.u8, '#8a909b'], [S.n, '#1d2bd8']].forEach(([s, col], i) => { kit.circle(ctx, 24, 400 + i * 22, 5, col, null); kit.txt(ctx, s, 36, 400 + i * 22, { size: 12, align: 'left' }); });
      kit.txt(ctx, S.t, 24, 466, { size: 11, color: D.mute, align: 'left' });
      // bar chart of generations, log scale
      kit.box(ctx, BX - 50, BY - 40, BW + 70, BH + 95, '#fbfbfd', D.line, 8);
      kit.txt(ctx, `${S.N} (${c.t('ұрпақтар', 'generations')})`, BX - 40, BY - 20, { size: 13, weight: 600, align: 'left' });
      const Y = (n: number) => Math.max(BY, BY + BH - (Math.log10(Math.max(n, 1)) / 5) * BH);
      for (let d = 0; d <= 5; d++) { kit.line(ctx, BX, Y(10 ** d), BX + BW, Y(10 ** d), D.rule, 1); kit.txt(ctx, d === 0 ? '1' : `10${'⁰¹²³⁴⁵'[d]}`, BX - 6, Y(10 ** d), { size: 11, color: D.mute, align: 'right' }); }
      kit.line(ctx, BX, BY, BX, BY + BH, D.ink, 1.5); kit.line(ctx, BX, BY + BH, BX + BW, BY + BH, D.ink, 1.5);
      const bw = BW / (GMAX + 1);
      for (let i = 0; i <= GMAX; i++) {
        const x = BX + i * bw + 3;
        kit.txt(ctx, String(i), x + bw / 2 - 3, BY + BH + 12, { size: 11, color: D.mute });
        if (i < gens.length) {
          const n = gens[i];
          if (n > 0) kit.box(ctx, x, Y(n), bw - 6, BY + BH - Y(n), i === gens.length - 1 ? '#7a8cf0' : '#b7c1f5', null, 2);
          ctx.save(); ctx.translate(x + bw / 2 - 3, Math.max(BY + 44, Y(n) - 6)); ctx.rotate(-Math.PI / 2);
          kit.txt(ctx, String(n), 0, 0, { size: 11, align: 'left', weight: 600 }); ctx.restore();
        }
      }
      kit.txt(ctx, S.gen, BX + BW, BY + BH + 28, { size: 12, align: 'right' });
      const Ej = fissions * E_FISSION * 1.602e-13, ex = Ej > 0 ? Math.floor(Math.log10(Ej)) : 0;
      const sup = (k: number) => String(k).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
      kit.txt(ctx, `${S.E}: ${Ej > 0 ? `${c.n(Ej / 10 ** ex, 2)}·10${sup(ex)}` : '0'} ${c.t('Дж', 'J')}`, BX - 40, BY + BH + 46, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Массаны таңдап, «Бастау» батырмасын басыңыз.', 'Choose the mass and press Start.'));
  },
});
