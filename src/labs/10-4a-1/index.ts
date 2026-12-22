/** 10.4A-1 Horizontal component of the Earth's magnetic field, measured with a tangent galvanometer. */
import * as kit from '../../kit';
import { CITIES, coilField, deflection, earthFromAngle } from './physics';
import { compass } from '../_lib/C-magnet';
import { meter, rheostatPic, wire } from '../_lib/B-circuit';
import { needleStep } from '../_lib/K-mag';
import { zoom } from '../_lib/QA-A';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тангенс-гальванометрдің көмегімен Жердің магнит өрісі индукциясының горизонталь құраушысын анықтау.',
    equipment: ['Тангенс-гальванометр (радиусы $10$ см дөңгелек катушка, орам саны $5$, $10$, $20$, ортасында компас)', 'Тұрақты ток көзі', 'Реостат, амперметр, кілт, ток бағытын ауыстырғыш', 'Жалғағыш сымдар'],
    theory: [
      'Компас тілі Жердің магнит өрісінің горизонталь құраушысы $B_"г"$ бойымен, яғни магниттік меридиан бойымен орналасады.',
      'Катушка жазықтығын меридиан бойымен қойып, ток жіберсек, оның ортасында меридианға перпендикуляр өріс пайда болады: $$B_"к" = {μ_0 N I}/{2R}$$ мұндағы $μ_0 = 4π · 10^{-7}$ Тл·м/А — магниттік тұрақты.',
      'Тіл екі өрістің қосындысы бойымен бұрылады: $"tg" α = {B_"к"}/{B_"г"}$. Бұдан $$B_"г" = {μ_0 N I}/{2R "tg" α}$$ Өлшеу дәлдігі $α ≈ 45°$ маңында ең жоғары.',
    ],
    steps: [
      'Қаланы таңдаңыз. Катушка жазықтығы меридианмен дәл келетінін, ток жоқта тіл $0°$ көрсететінін тексеріңіз.',
      'Орам санын $N$ таңдап, реостатпен ток күшін $I$ орнатыңыз. Тіл тынышталғанша күтіңіз.',
      'Ауытқу бұрышын $α$ компас шкаласынан оқып, кестеге жазыңыз. Токтың бағытын ауыстырып, бұрышты тағы өлшеңіз.',
      'Әр түрлі $I$ және $N$ үшін өлшеуді қайталаңыз. Кестеден $B_"г"$ орташа мәнін тауып, анықтамалық мәнмен салыстырыңыз.',
    ],
    questions: [
      'Неге катушка жазықтығы магниттік меридиан бойымен орналасуы керек?',
      '$"tg" α$-ның $I$-ға тәуелділік графигі қандай? Оның көлбеулігі неге тәуелді?',
      'Неге $α$ бұрышы $45°$-қа жақын болғанда өлшеу дәлірек болады?',
      'Сіздің қалаңызда $B_"г"$ неге Алматыдағыдан кіші немесе үлкен?',
    ],
  },
  en: {
    aim: 'To measure the horizontal component of the Earth’s magnetic field with a tangent galvanometer.',
    equipment: ['A tangent galvanometer (a circular coil of radius $10$ cm with $5$, $10$ or $20$ turns and a compass at its centre)', 'A DC power supply', 'A rheostat, an ammeter, a switch and a reversing switch', 'Connecting wires'],
    theory: [
      'A compass needle lines up with the horizontal component $B_h$ of the Earth’s magnetic field, that is, along the magnetic meridian.',
      'If the plane of the coil lies along the meridian and a current flows, the coil makes a field at its centre at right angles to the meridian: $$B_c = {μ_0 N I}/{2R}$$ where $μ_0 = 4π · 10^{-7}$ T·m/A is the magnetic constant.',
      'The needle turns to the direction of the sum of the two fields: $"tan" α = {B_c}/{B_h}$. Hence $$B_h = {μ_0 N I}/{2R "tan" α}$$ The measurement is most accurate near $α ≈ 45°$.',
    ],
    steps: [
      'Choose the city. Check that the plane of the coil lies along the meridian and that the needle reads $0°$ with no current.',
      'Choose the number of turns $N$ and set the current $I$ with the rheostat. Wait until the needle settles.',
      'Read the deflection $α$ on the compass scale and record it. Reverse the current and measure the angle again.',
      'Repeat for different $I$ and $N$. Find the mean $B_h$ from the table and compare it with the reference value.',
    ],
    questions: [
      'Why must the plane of the coil lie along the magnetic meridian?',
      'What does the graph of $"tan" α$ against $I$ look like? What does its slope depend on?',
      'Why is the measurement more accurate when $α$ is close to $45°$?',
      'Why is $B_h$ in your city smaller or larger than in Almaty?',
    ],
  },
};

const W = 900, H = 470, RX = 190, RY = 180, RR = 115, CX = 720, CY = 210, CR = 150;
const NS = [5, 10, 20], COLS = ['#2f6fdf', '#2b8a3e', '#d9822b'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тангенс-гальванометр, ток көзі, реостат, амперметр және жоғарыдан көрінетін компас', city: 'Қала', N: 'Орам саны N', I: 'Ток күші I', rev: 'Ток бағытын ауыстыру', a: 'Ауытқу бұрышы α', need: 'Бұрышты жазыңыз.', zero: 'Ток жоқ немесе тым аз. Ток күшін арттырыңыз.', wait: 'Тіл әлі тербеліп тұр. Тынышталғанша күтіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. α = ${v}°.`, top: 'Компас (жоғарыдан)', zoom: 'Ұлғайтқыш', dirL: 'Ток бағыты', fwd: 'тура', back: 'кері', plane: 'Катушка жазықтығы = меридиан', front: 'Тангенс-гальванометр', src: 'Ток көзі', mean: (m: string, r: string) => `Өлшенген орташа Bг = ${m} мкТл. Анықтамалық мән: ${r} мкТл.`, col: { n: '№', city: 'Қала', N: 'N', I: 'I, А', a: 'α, °', tg: 'tg α', Bc: 'Bк, мкТл', Bh: 'Bг, мкТл', ch: 'Тексеру' }, chart: 'tg α-ның ток күшіне тәуелділігі', A: 'А' },
      { scene: 'A tangent galvanometer, a power supply, a rheostat, an ammeter and the compass seen from above', city: 'City', N: 'Number of turns N', I: 'Current I', rev: 'Reverse the current', a: 'Deflection α', need: 'Enter the angle.', zero: 'No current or too little. Increase the current.', wait: 'The needle is still swinging. Wait until it settles.', ok: 'Correct!', bad: (v: string) => `Wrong. α = ${v}°.`, top: 'Compass (from above)', zoom: 'Magnifier', dirL: 'Current direction', fwd: 'forward', back: 'reversed', plane: 'Plane of the coil = meridian', front: 'Tangent galvanometer', src: 'Power supply', mean: (m: string, r: string) => `Measured mean Bh = ${m} μT. Reference value: ${r} μT.`, col: { n: 'No.', city: 'City', N: 'N', I: 'I, A', a: 'α, °', tg: 'tan α', Bc: 'Bc, μT', Bh: 'Bh, μT', ch: 'Check' }, chart: 'tan α against the current', A: 'A' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ci = 0, ni = 1, I = 0.2, dir: 1 | -1 = 1, ang = 0, w = 0;
    const city = () => CITIES[ci], N = () => NS[ni];
    const alpha = () => dir * deflection(coilField(N(), I), city().Bh);
    const cS = c.select<string>({ label: S.city, options: CITIES.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { ci = Number(v); aE.clear(); showMean(); } });
    const nS = c.select<string>({ label: S.N, options: NS.map((n, i) => ({ value: String(i), text: String(n) })), value: '1', onChange: (v) => { ni = Number(v); aE.clear(); } });
    const iS = c.slider({ label: S.I, unit: S.A, min: 0, max: 0.5, step: 0.02, value: 0.2, digits: 2, onInput: (v) => { I = v; aE.clear(); } });
    const revB = c.button(S.rev, () => { dir = dir > 0 ? -1 : 1; aE.clear(); });
    const aE = c.entry({ label: S.a, unit: '°' });
    const mean = c.note('');
    type Row = { city: number; N: number; I: number; a: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (Math.abs(alpha()) < 5) { c.msg.say(S.zero); return; }
      if (Math.abs(w) > 0.08) { c.msg.say(S.wait); return; }
      const a = aE.read();
      if (a === null || a <= 0 || a >= 90) { c.msg.say(S.need); return; }
      const tru = Math.abs(alpha()), ok = Math.abs(a - tru) <= 1.05 + kit.slack(tru);
      table.add({ city: ci, N: N(), I, a, ok });
      series[ni].points.push([I, Math.tan((a * Math.PI) / 180)]); series[ni].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tru, 0)));
      c.result({ city: city().id, turns: N(), I_A: I, alpha_deg: a, Bh_uT: Number((earthFromAngle(N(), I, a) * 1e6).toFixed(2)) });
      showMean();
    }, 'pri');
    c.panel(c.group('', cS.el, nS.el, iS.el, c.acts(revB)), c.group('', aE.el, c.acts(recB), mean.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.city, cell: (r) => CITIES[r.city][c.lang] },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.a, cell: (r) => c.n(r.a, 0) },
      { head: S.col.tg, cell: (r) => c.n(Math.tan((r.a * Math.PI) / 180), 2) },
      { head: S.col.Bc, cell: (r) => c.n(coilField(r.N, r.I) * 1e6, 1) },
      { head: S.col.Bh, cell: (r) => c.n(earthFromAngle(r.N, r.I, r.a) * 1e6, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('I, А', 'I, A'), yLabel: c.t('tg α', 'tan α'), x: [0, 0.5], y: [0, 3], autoY: true, legend: true });
    const series = NS.map((n, i) => chart.add({ name: `N = ${n}`, color: COLS[i], points: [], dots: true }));
    function showMean() {
      const rows = table.rows.filter((r) => r.city === ci);
      if (!rows.length) { mean.set(''); return; }
      const m = rows.reduce((s, r) => s + earthFromAngle(r.N, r.I, r.a), 0) / rows.length;
      mean.set(S.mean(c.n(m * 1e6, 1), c.n(city().Bh * 1e6, 1)));
    }

    const ring = () => {
      ctx.lineWidth = 12; ctx.strokeStyle = '#b5651d'; ctx.beginPath(); ctx.arc(RX, RY, RR, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 1; ctx.strokeStyle = '#7a3f12';
      for (const r of [RR - 6, RR + 6]) { ctx.beginPath(); ctx.arc(RX, RY, r, 0, Math.PI * 2); ctx.stroke(); }
      if (I > 0) for (let k = 0; k < 4; k++) {
        const t = -Math.PI / 2 + k * Math.PI / 2 + 0.3, s = dir * 0.22;
        kit.arrow(ctx, RX + Math.cos(t) * (RR + 18), RY + Math.sin(t) * (RR + 18), RX + Math.cos(t + s) * (RR + 18), RY + Math.sin(t + s) * (RR + 18), D.red, 2, 8);
      }
    };

    c.view3d(() => ({ city: city(), N: N(), I, dir, a: alpha() }));
    c.loop((dt) => {
      [ang, w] = needleStep(ang, w, (alpha() * Math.PI) / 180, dt, 26, 2.2);
      st.begin();
      kit.box(ctx, 60, 355, 260, 8, D.table, null, 2);
      // tangent galvanometer, front view
      kit.box(ctx, RX - 90, RY + RR + 22, 180, 18, D.wood, D.woodDark, 3);
      kit.box(ctx, RX - 6, RY + RR + 4, 12, 20, D.woodDark, null, 2);
      ring();
      ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(RX, RY, 30, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      const L = 24;
      kit.line(ctx, RX, RY, RX - Math.cos(ang) * L, RY + Math.sin(ang) * 7, '#d64535', 3);
      kit.line(ctx, RX, RY, RX + Math.cos(ang) * L, RY - Math.sin(ang) * 7, '#3b6fd8', 3);
      kit.txt(ctx, `${S.front}, N = ${N()}`, RX, 30, { size: 13, weight: 600 });
      kit.txt(ctx, c.t('С', 'N'), RX - RR - 34, RY, { size: 13, weight: 700, color: D.mute });
      kit.txt(ctx, c.t('О', 'S'), RX + RR + 34, RY, { size: 13, weight: 700, color: D.mute });
      // circuit
      kit.box(ctx, 30, 392, 80, 52, '#e9eaee', D.line, 6);
      kit.txt(ctx, S.src, 70, 410, { size: 11, color: D.mute });
      kit.txt(ctx, '+   −', 70, 430, { size: 13, weight: 700 });
      rheostatPic(ctx, 150, 410, 150, 1 - I / 0.5);
      wire(ctx, [[RX - 30, RY + RR + 40], [RX - 30, 372], [50, 372], [50, 392]]);
      wire(ctx, [[RX + 30, RY + RR + 40], [RX + 30, 372], [525, 372], [525, 455], [486, 455], [486, 433]]);
      wire(ctx, [[90, 444], [90, 458], [142, 458], [142, 440]]);
      wire(ctx, [[308, 388], [326, 388], [326, 455], [364, 455], [364, 433]]);
      meter(ctx, { x: 340, y: 290, w: 170, h: 150 }, I, { max: 0.5, minor: 0.01, major: 0.1, digits: 1 }, { letter: 'A', unit: S.A, lang: c.lang });
      // compass from above
      ctx.fillStyle = 'rgba(181,101,29,0.55)'; ctx.fillRect(CX - 7, CY - CR - 26, 14, 2 * CR + 52);
      const comp = () => compass(ctx, CX, CY, CR, -Math.PI / 2 + ang, { dial: true });
      comp();
      const ta = -Math.PI / 2 + ang, tx = CX + Math.cos(ta) * CR * 0.86, ty = CY + Math.sin(ta) * CR * 0.86;
      zoom(ctx, [tx - 33, ty - 22, 66, 44], [362, 40, 180, 120], comp, S.zoom);
      kit.txt(ctx, S.top, CX, 22, { size: 12, color: D.mute });
      kit.arrow(ctx, 878, 130, 878, 70, D.mute, 2);
      kit.txt(ctx, c.t('С', 'N'), 878, 58, { size: 13, weight: 700, color: D.mute });
      kit.txt(ctx, S.plane, CX, CY + CR + 40, { size: 12, color: '#9b5a1f' });
      kit.txt(ctx, `${S.dirL}: ${dir > 0 ? S.fwd : S.back}`, CX, CY + CR + 62, { size: 12, color: dir > 0 ? D.mute : D.red });
    });
    c.msg.say(c.t('Ток күшін орнатып, компас тілі тынышталғанда ауытқу бұрышын оқыңыз.', 'Set the current and read the deflection when the compass needle has settled.'));
  },
});
