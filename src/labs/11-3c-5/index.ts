/** 11.3C-5 Nuclear reactors and fusion: move the control rods of a model reactor, read the multiplication factor k, find the critical rod depth and keep the power steady; compare the energy of fission and fusion fuel. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import * as N from '../_lib/N-quantum';
import { CORE, kEff, reactivity, powerAfter, doubling, FUELS } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ядролық реактордың жұмысын зерттеу: басқарушы стерженьдердің тереңдігін өзгертіп, нейтрондардың көбею коэффициентін $k$ өлшеу, реактордың критикалық күйін табу және қуатты тұрақты ұстау; бөліну мен термоядролық синтездің энергиясын салыстыру.',
    equipment: ['Жылулық нейтрондағы су-сулы реактордың моделі', 'Басқарушы стерженьдер (бор)', 'Көбею коэффициентінің өлшегіші (реактивтілік өлшегіш) және ұлғайтқыш', 'Реактор қуатының өлшегіші'],
    theory: [
      'Уран-235 ядросы нейтронды жұтып, екі сыныққа бөлінеді де, 2–3 жаңа нейтрон және $≈ 200 "МэВ"$ энергия бөледі. Жаңа нейтрондар келесі ядроларды бөледі — тізбекті реакция жүреді.',
      'Нейтрондардың көбею коэффициенті $k$ — бір буындағы нейтрондар санының алдыңғы буындағыға қатынасы. $k = 1$ — реактор критикалық, қуаты тұрақты; $k > 1$ — қуат артады; $k < 1$ — реакция сөнеді. Қуат $$P = P_0 e^{ρt/ℓ}, ρ = {k − 1}/k$$ мұндағы $ℓ$ — нейтрон буынының тиімді уақыты.',
      'Су нейтрондарды баяулатады (баяулатқыш) және жылуды алып кетеді (жылу тасымалдағыш). Бор стерженьдері нейтрондарды жұтады: оларды тереңірек батырса, $k$ кемиді.',
      'Термоядролық синтезде жеңіл ядролар бірігеді: ${}_1^2"H" + {}_1^3"H" → {}_2^4"He" + {}_0^1 n + 17,6 "МэВ"$. Ол үшін плазманың температурасы $≈ 10^8 "К"$ болуы керек. 1 кг отынға шаққанда синтез бөлінуден бірнеше есе көп энергия береді.',
    ],
    steps: [
      'Стерженьдердің тереңдігін $h$ орнатыңыз. Көбею коэффициентін $k$ өлшегіштен (ұлғайтқыштан) оқып, енгізіңіз.',
      '«Кестеге жазу» батырмасын басыңыз. $h$-ты 0-ден 100 %-ға дейін 10 % қадаммен өзгертіп қайталаңыз.',
      '$k(h)$ графигінен $k = 1$ болатын критикалық тереңдікті табыңыз. Стерженьдерді сол тереңдікке қойып, қуат тұрақты болатынына көз жеткізіңіз.',
      'Стерженьдерді сәл көтеріп, қуаттың екі есе өсу уақытын бақылаңыз. Қуат 120 %-дан асса, апаттық қорғаныс іске қосылады.',
    ],
    questions: [
      'Неге $k$ стерженьдердің тереңдігіне сызықты емес тәуелді?',
      'Реакторды іске қосқанда және тоқтатқанда стерженьдер қалай қозғалады?',
      '3000 МВт жылулық қуатта реактор тәулігіне шамамен қанша уран-235 жұмсайды?',
      'Неге синтез 1 кг отынға шаққанда бөлінуден көп энергия береді, бірақ синтездік электр станциялары әлі жоқ?',
    ],
  },
  en: {
    aim: 'To study how a nuclear reactor works: change the depth of the control rods, measure the neutron multiplication factor $k$, find the critical state of the reactor and keep the power steady; compare the energy of fission and fusion.',
    equipment: ['A model of a water-cooled, water-moderated thermal reactor', 'Control rods (boron)', 'A meter of the multiplication factor (reactivity meter) with a magnifier', 'A reactor power meter'],
    theory: [
      'A uranium-235 nucleus absorbs a neutron and splits into two fragments, giving off 2–3 new neutrons and $≈ 200 "MeV"$ of energy. The new neutrons split further nuclei: a chain reaction goes on.',
      'The neutron multiplication factor $k$ is the ratio of the number of neutrons in one generation to that in the one before. $k = 1$: the reactor is critical and its power is steady; $k > 1$: the power grows; $k < 1$: the reaction dies out. The power is $$P = P_0 e^{ρt/ℓ}, ρ = {k − 1}/k$$ where $ℓ$ is the effective time of one neutron generation.',
      'Water slows the neutrons down (the moderator) and carries the heat away (the coolant). Boron rods absorb neutrons: the deeper they go in, the smaller $k$.',
      'In fusion light nuclei join: ${}_1^2"H" + {}_1^3"H" → {}_2^4"He" + {}_0^1 n + 17.6 "MeV"$. This needs a plasma at $≈ 10^8 "K"$. Per kilogram of fuel, fusion gives several times more energy than fission.',
    ],
    steps: [
      'Set the depth of the rods $h$. Read the multiplication factor $k$ on the meter (in the magnifier) and enter it.',
      'Press "Record in the table". Repeat, changing $h$ from 0 to 100 % in steps of 10 %.',
      'From the graph of $k(h)$ find the critical depth where $k = 1$. Set the rods to that depth and check that the power stays steady.',
      'Raise the rods a little and watch how long the power takes to double. If the power goes above 120 %, the emergency protection acts.',
    ],
    questions: [
      'Why does $k$ not depend linearly on the depth of the rods?',
      'How do the rods move when the reactor is started and when it is shut down?',
      'About how much uranium-235 does a reactor of 3000 MW thermal power use per day?',
      'Why does fusion give more energy per kilogram of fuel than fission, while there are still no fusion power stations?',
    ],
  },
};

const W = 900, H = 480;
const VX = 40, VY = 70, VW = 290, VH = 340;
const MX = 505, MY = 115, MW = 200;
const GX = 380, GY = 300, GW = 260, GH = 130;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Ядролық реактор активті аймағы, басқарушы стерженьдер, көбею коэффициентінің өлшегіші, қуат графигі және отын энергиясының салыстыруы', h: 'Стерженьдер тереңдігі h', pc: '%', k: 'Көбею коэффициенті k', need: 'k мәнін енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Өлшегіш k = ${v} көрсетеді.`, scram: 'Апаттық тоқтату', reset: 'Қуатты 100 %-ға қайтару', auto: 'Қуат 120 %-дан асты: апаттық қорғаныс стерженьдерді түсірді!', fuel: 'отын (UO₂)', rods: 'бор стерженьдері', water: 'су: баяулатқыш және жылу тасымалдағыш', mag: 'Ұлғайтқыш', Pw: 'Қуат, номиналдан %', trend: 'Қуат, % (соңғы 60 с)', en: '1 кг отынның энергиясы, Дж', col: { i: '№', h: 'h, %', k: 'k', ch: 'Тексеру' }, chart: 'Көбею коэффициентінің стерженьдер тереңдігіне тәуелділігі', crit: (h: string) => `Графиктен: $k = 1$ болатын $h ≈ ${h} "%"$`, state: ['артады', 'тұрақты', 'кемиді'] },
      { scene: 'The core of a nuclear reactor, control rods, a meter of the multiplication factor, a power trend and a comparison of fuel energies', h: 'Depth of the rods h', pc: '%', k: 'Multiplication factor k', need: 'Enter k.', ok: 'Correct!', bad: (v: string) => `Wrong. The meter shows k = ${v}.`, scram: 'Emergency shutdown', reset: 'Bring power back to 100 %', auto: 'Power went above 120 %: the emergency protection dropped the rods!', fuel: 'fuel (UO₂)', rods: 'boron rods', water: 'water: moderator and coolant', mag: 'Magnifier', Pw: 'Power, % of nominal', trend: 'Power, % (last 60 s)', en: 'Energy of 1 kg of fuel, J', col: { i: 'No.', h: 'h, %', k: 'k', ch: 'Check' }, chart: 'Multiplication factor against the depth of the rods', crit: (h: string) => `From the graph: $k = 1$ at $h ≈ ${h} "%"$`, state: ['grows', 'steady', 'falls'] },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let h = 0.6, P = 100, shown = 0.6, clock = 0, lastS = 0;
    const hist: [number, number][] = [];
    const neu = Array.from({ length: 40 }, () => ({ x: VX + 20 + Math.random() * (VW - 40), y: VY + 40 + Math.random() * (VH - 70), a: Math.random() * 6.3 }));
    const hS = c.slider({ label: S.h, unit: S.pc, min: 0, max: 100, step: 1, value: 60, onInput: (v) => { h = v / 100; kE.clear(); } });
    const kE = c.entry({ label: S.k, unit: '' });
    type Row = { h: number; k: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = kE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const t = kEff(h), ok = Math.abs(a - t) <= 0.001 + 1e-9 + kit.slack(t);
      table.add({ h, k: a, ok });
      const i = pts.points.findIndex((q) => q[0] === h * 100);
      if (i >= 0) pts.points.splice(i, 1);
      pts.points.push([h * 100, a]); pts.points.sort((x, y) => x[0] - y[0]);
      line.points = pts.points.slice();
      const q = pts.points;
      for (let j = 1; j < q.length; j++) if ((q[j - 1][1] - 1) * (q[j][1] - 1) <= 0 && q[j][1] !== q[j - 1][1]) {
        const x = q[j - 1][0] + ((1 - q[j - 1][1]) * (q[j][0] - q[j - 1][0])) / (q[j][1] - q[j - 1][1]);
        res.set(S.crit(c.n(x, 0)));
      }
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t, 3)));
      c.result({ h_pct: Math.round(h * 100), k: a });
    }, 'pri');
    const scrB = c.button(S.scram, () => { hS.set(100); }, 'danger');
    const rstB = c.button(S.reset, () => { P = 100; });
    const res = c.note('');
    c.panel(c.group('', hS.el, c.acts(scrB, rstB)), c.group('', kE.el, c.acts(recB), res.el));
    const table = c.table<Row>([
      { head: S.col.i, cell: (_, i) => String(i + 1) },
      { head: S.col.h, cell: (r) => c.n(r.h * 100, 0) },
      { head: S.col.k, cell: (r) => c.n(r.k, 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'h, %', yLabel: 'k', x: [0, 100], y: [0.93, 1.05] });
    chart.add({ name: '', color: '#9aa1ad', points: [[0, 1], [100, 1]], dash: [4, 4] });
    const line = chart.add({ name: '', color: D.ac, points: [] });
    const pts = chart.add({ name: '', color: D.red, points: [], dots: true });
    chart.draw();

    const kMeter = () => F.meter(ctx, { x: MX, y: MY, w: MW, value: kEff(shown), min: 0.94, max: 1.06, minor: 0.002, major: 0.02, unit: 'k', fmt: (v) => c.n(v, 2) });
    c.view3d(() => ({ h: shown, P }));
    c.loop((dt) => {
      clock += dt;
      shown += (h - shown) * Math.min(1, dt * 3);
      const k = kEff(shown);
      P = Math.max(1e-3, Math.min(400, powerAfter(P, k, dt)));
      if (P > 120 && h < 1) { hS.set(100); c.msg.say(S.auto); }
      if (clock - lastS > 0.25) { lastS = clock; hist.push([clock, P]); while (hist.length && hist[0][0] < clock - 60) hist.shift(); }
      st.begin();
      // reactor vessel with water, fuel and rods
      kit.box(ctx, VX, VY, VW, VH, 'rgba(126,186,236,0.35)', D.line, 10);
      const top = VY + 30, bot = VY + VH - 20, core = bot - top;
      for (let i = 0; i < 8; i++) kit.box(ctx, VX + 30 + i * 33, top, 12, core, '#c9a46a', D.woodDark, 2);
      for (let i = 0; i < 7; i++) { const x = VX + 47 + i * 33, y1 = top + shown * core; kit.box(ctx, x, VY - 40, 10, y1 - VY + 40, '#3d4048', null, 2); }
      kit.box(ctx, VX + 40, VY - 48, VW - 80, 10, D.metalDark, null, 3);
      for (const n of neu) {
        n.a += (Math.random() - 0.5) * 0.8; n.x += Math.cos(n.a) * 90 * dt; n.y += Math.sin(n.a) * 90 * dt;
        if (n.x < VX + 10 || n.x > VX + VW - 10) n.a = Math.PI - n.a;
        if (n.y < top + 4 || n.y > bot - 4) n.a = -n.a;
        n.x = Math.max(VX + 10, Math.min(VX + VW - 10, n.x)); n.y = Math.max(top + 4, Math.min(bot - 4, n.y));
      }
      const nShow = Math.max(0, Math.min(40, Math.round(8 + 6 * Math.log10(P))));
      for (let i = 0; i < nShow; i++) kit.circle(ctx, neu[i].x, neu[i].y, 2.4, D.violet, null);
      if (Math.random() < Math.min(0.9, P / 120)) { const n = neu[Math.floor(Math.random() * nShow)]; if (n) kit.circle(ctx, n.x, n.y, 7, 'rgba(217,130,43,0.6)', null); }
      kit.arrow(ctx, VX - 30, bot - 10, VX - 2, bot - 10, D.ac, 2, 7); kit.arrow(ctx, VX + VW + 2, top + 10, VX + VW + 30, top + 10, D.red, 2, 7);
      kit.txt(ctx, `${S.rods}: h = ${c.n(shown * 100, 0)} %`, VX + VW / 2, VY - 58, { size: 12, color: D.ink });
      kit.txt(ctx, S.fuel, VX + VW / 2, VY + VH + 12, { size: 11, color: D.woodDark });
      kit.txt(ctx, S.water, VX + VW / 2, VY + VH + 28, { size: 11, color: D.waterLine });
      // k meter, magnifier and power
      kMeter();
      const A = (55 * Math.PI) / 180, ang = -A + ((Math.max(0.936, Math.min(1.064, k)) - 0.94) / 0.12) * 2 * A;
      const tx = MX + Math.sin(ang) * MW * 0.4, ty = MY + MW * 0.72 * 0.32 - Math.cos(ang) * MW * 0.4;
      kit.inset(ctx, [tx - 44, ty - 26, 88, 52], [690, 30, 190, 112], kMeter, S.mag);
      const stt = Math.abs(reactivity(k)) < 2e-4 ? 1 : k > 1 ? 0 : 2;
      N.lcd(ctx, GX, 214, 130, c.n(P, P < 10 ? 2 : 0), S.Pw);
      kit.txt(ctx, `${c.n(P * CORE.nominalMW / 100, 0)} ${c.t('МВт', 'MW')} · ${S.state[stt]}`, GX + 140, 231, { size: 12, align: 'left', color: stt === 0 ? D.red : stt === 1 ? D.green : D.ac });
      if (stt === 0) kit.txt(ctx, c.t(`екі есе өсу уақыты ≈ ${c.n(doubling(k), 1)} с`, `doubling time ≈ ${c.n(doubling(k), 1)} s`), GX + 140, 250, { size: 11, align: 'left', color: D.mute });
      const f = F.plotFrame(ctx, { x: GX, y: GY, w: GW, h: GH, x0: -60, x1: 0, y0: 0, y1: 150, xStep: 20, yStep: 50, xLabel: c.t('t, с', 't, s'), yLabel: S.trend, fmtX: (v) => c.n(v, 0), fmtY: (v) => c.n(v, 0) });
      kit.line(ctx, GX, f.Y(120), GX + GW, f.Y(120), D.red, 1, [4, 3]);
      ctx.strokeStyle = D.ac; ctx.lineWidth = 2; ctx.beginPath();
      hist.forEach(([t, p], i) => { const X = f.X(t - clock), Y = f.Y(Math.min(150, p)); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
      ctx.stroke();
      // energy of 1 kg of fuel (log scale)
      kit.txt(ctx, S.en, 790, 178, { size: 12, weight: 600 });
      FUELS.forEach((u, i) => {
        const y = 200 + i * 78, wv = ((Math.log10(u.J) - 6) / 9) * 180;
        kit.txtWrap(ctx, u[L], 700, y, 190, { size: 11, align: 'left', color: D.mute });
        kit.box(ctx, 700, y + 18, wv, 16, [D.mute, D.orange, D.violet][i], null, 3);
        const e = Math.floor(Math.log10(u.J)), m = u.J / 10 ** e;
        kit.txt(ctx, `${c.n(m, 1)}·10^${e}`.replace(/\^(\d+)/, (_, d) => d.split('').map((x: string) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(x)]).join('')), 700, y + 48, { size: 12, align: 'left' });
      });
      kit.txt(ctx, c.t('шкала логарифмдік; 1 бөліну ≈ 200 МэВ', 'logarithmic scale; 1 fission ≈ 200 MeV'), 790, 446, { size: 11, color: D.mute });
    });
    c.msg.say(c.t(`Стерженьдерді жылжытып, k өлшегішін бақылаңыз.`, 'Move the rods and watch the k meter.'));
  },
});
