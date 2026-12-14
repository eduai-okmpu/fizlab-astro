/** 11.1A-4 Standing waves on a string (Melde's experiment): tune the vibrator to resonances, count the loops and find the wave speed. */
import * as kit from '../../kit';
import * as L from '../_lib/L-osc';
import { G, MU, LENGTHS, LOADS, waveSpeed, lambdaN, gain, profile, nearest, DELTA } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Керілген баудағы тұрғын толқындарды бақылау: резонанстық жиіліктерді тауып, толқын ұзындығын және толқынның таралу жылдамдығын анықтау, оны $v = √{F/μ}$ формуласымен салыстыру.',
    equipment: ['Дыбыс генераторына қосылған электромагниттік вибратор', 'Ұзындығы $1$–$1,5$ м бау (сызықтық тығыздығы $μ = 1$ г/м)', 'Блок және жүктер', 'Өлшеуіш сызғыш'],
    theory: [
      'Вибратордан таралған толқын баудың бекітілген ұшынан шағылады. Қарама-қарсы бағытта жүретін екі толқын қосылып, тұрғын толқын түзеді: кейбір нүктелер мүлдем тербелмейді (түйіндер), ал олардың арасында тербеліс ең үлкен (шоқтар). Көрші түйіндердің арақашықтығы $λ/2$.',
      'Баудың екі ұшы да түйін болғандықтан, оның ұзындығына жарты толқындардың бүтін саны сыяды: $$L = n λ/2, ν_n = n v/{2L}$$ Осы жиіліктерде резонанс байқалады: бау қатты тербеледі.',
      'Керілген баудағы толқынның таралу жылдамдығы керілу күшіне $F$ және баудың сызықтық тығыздығына $μ$ тәуелді: $$v = √{F/μ}$$',
    ],
    steps: [
      'Баудың ұзындығын $L$ және керетін жүкті таңдаңыз. Керілу күші $F = mg$.',
      'Генератор жиілігін біртіндеп арттырып, бау ең қатты тербелетін жиілікті табыңыз (дәл баптау үшін ±0,1 Гц батырмаларын пайдаланыңыз).',
      'Шоқтар (бөліктер) санын $n$ санап, енгізіңіз де, кестеге жазыңыз. Кестеде $λ = 2L/n$ және $v = λν$ есептеледі.',
      'Келесі резонанстарды тауып, $n = 1$…$6$ үшін қайталаңыз. Жүкті өзгертіп, тәжірибені қайталаңыз.',
    ],
    questions: [
      'Резонанстық жиіліктер шоқтар санына қалай тәуелді? $ν(n)$ графигі қандай?',
      'Жүктің массасын $4$ есе арттырғанда толқын жылдамдығы мен резонанстық жиіліктер неше есе өзгерді?',
      'Тұрғын толқын энергияны тасымалдай ма? Түйін мен шоқтың айырмашылығы неде?',
      'Гитара ішегін қатайтқанда дыбыс неліктен жіңішкереді?',
    ],
  },
  en: {
    aim: 'To observe standing waves on a stretched cord: find the resonance frequencies, the wavelength and the wave speed, and compare the speed with $v = √{F/μ}$.',
    equipment: ['An electromagnetic vibrator driven by a signal generator', 'A cord $1$–$1.5$ m long (linear density $μ = 1$ g/m)', 'A pulley and loads', 'A metre rule'],
    theory: [
      'A wave from the vibrator is reflected at the fixed end of the cord. Two waves travelling in opposite directions add up to a standing wave: some points do not move at all (nodes), and between them the motion is largest (antinodes). Neighbouring nodes are $λ/2$ apart.',
      'Both ends of the cord are nodes, so a whole number of half-wavelengths fits on it: $$L = n λ/2, f_n = n v/{2L}$$ At these frequencies there is resonance: the cord vibrates strongly.',
      'The speed of a wave on a stretched cord depends on the tension $F$ and the linear density of the cord $μ$: $$v = √{F/μ}$$',
    ],
    steps: [
      'Choose the length of the cord $L$ and the hanging load. The tension is $F = mg$.',
      'Raise the generator frequency slowly and find where the cord vibrates most strongly (use the ±0.1 Hz buttons to fine-tune).',
      'Count the loops $n$, enter the number and record it. The table works out $λ = 2L/n$ and $v = λf$.',
      'Find the next resonances and repeat for $n = 1$…$6$. Change the load and repeat.',
    ],
    questions: [
      'How do the resonance frequencies depend on the number of loops? What does the graph of $f$ against $n$ look like?',
      'How many times did the wave speed and the resonance frequencies change when the load was made $4$ times heavier?',
      'Does a standing wave carry energy along the cord? How does a node differ from an antinode?',
      'Why does a guitar string sound higher when it is tightened?',
    ],
  },
};

const W = 900, H = 440, X0 = 110, YS = 170, PXM = 460, PXA = 2.2;
const COLORS = ['#2f6fdf', '#d9480f', '#2b8a3e'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Генераторға қосылған вибратор, блок арқылы жүкпен керілген бау және сызғыш', L: 'Баудың ұзындығы L', m: 'Жүктің массасы m', f: 'Генератор жиілігі ν', n: 'Шоқтар саны n', need: 'Шоқтар санын енгізіңіз (бүтін сан).', notRes: 'Бау резонанста емес: жиілікті дәлірек баптаңыз — бау ең қатты тербелуі керек.', ok: 'Дұрыс! Резонанс табылды.', bad: (v: string) => `Шоқтар саны қате: n = ${v}.`, gen: 'Дыбыс генераторы', vib: 'Вибратор', strobe: 'Баудың қозғалысы баяулатылып көрсетілген', col: { n: '№', L: 'L, м', m: 'm, кг', F: 'F, Н', k: 'n', f: 'ν, Гц', lam: 'λ = 2L/n, м', v: 'v = λν, м/с', vt: 'v = √(F/μ), м/с', ch: 'Тексеру' }, chart: 'Резонанстық жиіліктің шоқтар санына тәуелділігі' },
      { scene: 'A vibrator driven by a generator, a cord stretched over a pulley by a load, and a metre rule', L: 'Length of the cord L', m: 'Mass of the load m', f: 'Generator frequency f', n: 'Number of loops n', need: 'Enter the number of loops (a whole number).', notRes: 'The cord is not at resonance: tune the frequency more exactly, the cord must vibrate as strongly as it can.', ok: 'Correct! Resonance found.', bad: (v: string) => `Wrong number of loops: n = ${v}.`, gen: 'Signal generator', vib: 'Vibrator', strobe: 'The motion of the cord is shown slowed down', col: { n: 'No.', L: 'L, m', m: 'm, kg', F: 'F, N', k: 'n', f: 'f, Hz', lam: 'λ = 2L/n, m', v: 'v = λf, m/s', vt: 'v = √(F/μ), m/s', ch: 'Check' }, chart: 'Resonance frequency against the number of loops' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, hz = L.u('Hz', c.lang);
    let Ls: number = 1.2, mi = 1, f = 10, shown = 0;
    const F = () => LOADS[mi] * G;
    const v = () => waveSpeed(F());
    const fS = c.slider({ label: S.f, unit: hz, min: 5, max: 150, step: 0.1, value: f, digits: 1, onInput: (q) => { f = q; } });
    const lSel = c.select<string>({ label: S.L, options: LENGTHS.map((q) => ({ value: String(q), text: `${c.n(q, 1)} ${L.u('m', c.lang)}` })), value: '1.2', onChange: (q) => { Ls = Number(q); } });
    const mSel = c.select<string>({ label: S.m, options: LOADS.map((q, i) => ({ value: String(i), text: `${Math.round(q * 1000)} ${L.u('g', c.lang)}` })), value: '1', onChange: (q) => { mi = Number(q); } });
    const fine = (d: number) => c.button(`${d > 0 ? '+' : '−'}0${c.t(',', '.')}1 ${hz}`, () => fS.set(f + d));
    const nE = c.entry({ label: S.n, unit: '' });
    type Row = { L: number; mi: number; n: number; f: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const n = nE.read();
      if (n === null || n < 1 || !Number.isInteger(n)) { c.msg.say(S.need); return; }
      const nt = nearest(f, Ls, v()), res = gain(f, Ls, v()) * Math.sinh(DELTA) >= 0.5 && nt >= 1;
      if (!res) { c.msg.say(S.notRes); return; }
      const ok = n === nt;
      table.add({ L: Ls, mi, n, f, ok });
      pts[mi].points.push([n, f]); pts[mi].points.sort((a, b) => a[0] - b[0]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(String(nt)));
      c.result({ L_m: Ls, load_kg: LOADS[mi], n, f_Hz: f, v_ms: lambdaN(n, Ls) * f });
    }, 'pri');
    c.panel(c.group('', lSel.el, mSel.el), c.group('', fS.el, c.acts(fine(-0.1), fine(0.1))), c.group('', nE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.L, cell: (r) => c.n(r.L, 1) },
      { head: S.col.m, cell: (r) => c.n(LOADS[r.mi], 2) },
      { head: S.col.F, cell: (r) => c.n(LOADS[r.mi] * G, 2) },
      { head: S.col.k, cell: (r) => String(r.n) },
      { head: S.col.f, cell: (r) => c.n(r.f, 1) },
      { head: S.col.lam, cell: (r) => c.n(lambdaN(r.n, r.L), 3) },
      { head: S.col.v, cell: (r) => c.n(lambdaN(r.n, r.L) * r.f, 1) },
      { head: S.col.vt, cell: (r) => c.n(waveSpeed(LOADS[r.mi] * G), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'n', yLabel: c.t('ν, Гц', 'f, Hz'), x: [0, 7], y: [0, 150], legend: true });
    const pts = LOADS.map((q, i) => chart.add({ name: `${Math.round(q * 1000)} ${L.u('g', c.lang)}`, color: COLORS[i], points: [], dots: true }));

    c.loop((dt, t) => {
      const Lp = Ls * PXM, XE = X0 + Lp, amp = (x: number) => Math.min(46, profile(x, f, Ls, v()) * PXA);
      shown += (gain(f, Ls, v()) - shown) * Math.min(1, dt * 4);
      const ph = Math.cos(2 * Math.PI * 0.8 * t), sgn = (x: number) => Math.sign(Math.sin((2 * Math.PI * f * (Ls - x)) / v())) || 1;
      st.begin();
      // generator and vibrator
      L.generator(ctx, 20, 300, 180, S.gen, c.n(f, 1), hz, f / 20);
      kit.line(ctx, 154, 384, 154, 410, D.ink, 1.5); kit.line(ctx, 154, 410, 60, 410, D.ink, 1.5); kit.line(ctx, 60, 410, 60, 262, D.ink, 1.5);
      kit.box(ctx, 40, YS + 30, 60, 62, '#596070', D.ink, 4);
      kit.txt(ctx, S.vib, 70, YS + 104, { size: 11, color: D.mute });
      kit.line(ctx, 70, YS + 30, 70, YS, D.metalDark, 4);
      kit.line(ctx, 68, YS, X0, YS, D.metalDark, 4);
      // ruler under the cord
      kit.box(ctx, X0 - 8, YS + 62, Lp + 16, 26, '#fff7d6', D.woodDark, 2);
      kit.scale(ctx, { x: X0, y: YS + 62, from: 0, to: Ls * 100, px: PXM / 100, minor: 5, major: 10, side: -1, tick: 9, size: 9 });
      kit.txt(ctx, L.u('cm', c.lang), XE + 18, YS + 76, { size: 10, color: D.mute, align: 'left' });
      // the cord: blurred envelope and the slowed-down shape
      ctx.fillStyle = 'rgba(29,43,216,0.10)'; ctx.beginPath();
      for (let i = 0; i <= 300; i++) { const x = (i / 300) * Ls; ctx.lineTo(X0 + x * PXM, YS - amp(x)); }
      for (let i = 300; i >= 0; i--) { const x = (i / 300) * Ls; ctx.lineTo(X0 + x * PXM, YS + amp(x)); }
      ctx.fill();
      ctx.strokeStyle = '#b5651d'; ctx.lineWidth = 2; ctx.beginPath();
      for (let i = 0; i <= 300; i++) { const x = (i / 300) * Ls, y = YS + amp(x) * sgn(x) * ph; i ? ctx.lineTo(X0 + x * PXM, y) : ctx.moveTo(X0 + x * PXM, y); }
      ctx.stroke();
      // pulley, string over it, the load
      kit.line(ctx, XE, YS, XE + 14, YS, '#b5651d', 2);
      kit.circle(ctx, XE + 14, YS + 14, 14, '#dee2e6', D.metalDark, 2); kit.circle(ctx, XE + 14, YS + 14, 3, D.metalDark, null);
      kit.line(ctx, XE + 14, YS + 14, XE + 50, YS + 50, D.metalDark, 3);
      kit.line(ctx, XE + 28, YS + 14, XE + 28, YS + 110, '#b5651d', 2);
      kit.weight(ctx, XE + 28, YS + 110, `${Math.round(LOADS[mi] * 1000)} ${L.u('g', c.lang)}`, 18 + LOADS[mi] * 100, 46);
      // readouts
      kit.txt(ctx, `F = mg = ${c.n(F(), 2)} ${L.u('N', c.lang)}`, 240, 40, { size: 13, align: 'left' });
      kit.txt(ctx, `μ = ${c.n(MU * 1000, 1)} ${c.t('г/м', 'g/m')}`, 240, 62, { size: 13, align: 'left' });
      kit.txt(ctx, `L = ${c.n(Ls, 1)} ${L.u('m', c.lang)}`, 240, 84, { size: 13, align: 'left' });
      const lvl = Math.min(1, (shown * Math.sinh(DELTA)));
      kit.txt(ctx, c.t('Тербеліс', 'Vibration'), 520, 40, { size: 12, align: 'left', color: D.mute });
      kit.box(ctx, 600, 30, 200, 18, '#f1f3f5', D.rule, 3);
      if (lvl > 0.01) kit.box(ctx, 600, 30, 200 * lvl, 18, lvl > 0.5 ? D.green : D.orange, null, 3);
      kit.txt(ctx, S.strobe, 880, 420, { size: 11, align: 'right', color: D.mute });
    });
    c.msg.say(c.t('Жиілікті баяу арттырып, бау қатты тербелетін жиіліктерді табыңыз.', 'Raise the frequency slowly and find the frequencies at which the cord vibrates strongly.'));
  },
});
