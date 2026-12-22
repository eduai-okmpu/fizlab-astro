/** 10.1C-4 Young's modulus of rubber: load a cord with masses, read its length on a millimetre scale, then σ = F/S, ε = Δl/l0, E = σ/ε. */
import * as kit from '../../kit';
import { G, L0, CORDS, extension, stress, strain, young } from './physics';
import { mark } from '../_lib/D-mech';
import { stand } from '../_lib/G-mech';
import { vRuler, infoCard } from '../_lib/QA-G';
import { magnifier } from '../_lib/QA-E';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Резеңкенің серпімділік модулін (Юнг модулін) өлшеу және серпімді деформация кезінде механикалық кернеудің салыстырмалы ұзаруға тура пропорционал екенін тексеру.',
    equipment: ['Штатив пен қысқыш', 'Резеңке баулар ($d = 4$ мм және $d = 6$ мм) және резеңке таспа', 'Әрқайсысы $100$ г жүктер жиыны', 'Миллиметрлік сызғыш пен көрсеткіш'],
    theory: [
      'Созылған баудағы механикалық кернеу — көлденең қимасының бірлік ауданына келетін күш: $$σ = F/S$$ Салыстырмалы ұзару: $$ε = {Δl}/{l_0}$$',
      'Гук заңы: серпімді деформацияда кернеу салыстырмалы ұзаруға тура пропорционал: $$σ = Eε$$ мұндағы $E$ — серпімділік модулі (Юнг модулі), ол тек материалға тәуелді.',
      'Демек $$E = {Fl_0}/{SΔl}$$ Дөңгелек баудың қимасы $S = {πd^2}/4$. Резеңке үшін $E$ бірнеше мегапаскаль, ал болат үшін шамамен $200$ ГПа.',
    ],
    steps: [
      'Бауды таңдаңыз. Жүксіз баудың ұзындығы $l_0 = 30,0$ см екенін сызғыштан тексеріңіз.',
      'Ілгекке жүк іліп, көрсеткіштің орнын $l$ ұлғайтқыштан миллиметрге дейін оқыңыз да, енгізіп, кестеге жазыңыз.',
      'Жүкті $100$ г-нан $500$ г-ға дейін арттырып, өлшеуді қайталаңыз. Кестеде $σ$, $ε$ және $E$ есептеледі.',
      '$σ(ε)$ графигінің көлбеулігінен $E$-ні табыңыз. Басқа баулармен қайталаңыз.',
    ],
    questions: [
      'Резеңке үшін $σ(ε)$ графигі түзу ме? Гук заңы орындала ма?',
      'Жуандығы әр түрлі екі резеңке баудың Юнг модульдері бірдей шықты ма? Неге?',
      'Неліктен бірдей жүк жуан баудың ұзаруын азырақ тудырады?',
      'Өлшеудің ең үлкен салыстырмалы қателігі қай шамадан келеді?',
    ],
  },
  en: {
    aim: 'To measure Young’s modulus of rubber and to check that in elastic deformation the stress is directly proportional to the strain.',
    equipment: ['A stand and a clamp', 'Rubber cords ($d = 4$ mm and $d = 6$ mm) and a rubber strip', 'A set of $100$ g masses', 'A millimetre scale and a pointer'],
    theory: [
      'The stress in a stretched cord is the force per unit area of its cross-section: $$σ = F/S$$ The strain is the relative extension: $$ε = {Δl}/{l_0}$$',
      'Hooke’s law: in elastic deformation the stress is directly proportional to the strain: $$σ = Eε$$ where $E$ is the modulus of elasticity (Young’s modulus), which depends only on the material.',
      'So $$E = {Fl_0}/{SΔl}$$ A round cord has the cross-section $S = {πd^2}/4$. For rubber $E$ is a few megapascals; for steel it is about $200$ GPa.',
    ],
    steps: [
      'Choose a cord. Check on the scale that the unloaded length is $l_0 = 30.0$ cm.',
      'Hang a mass on the hook, read the position of the pointer $l$ to a millimetre in the magnifier, enter it and record it.',
      'Increase the load from $100$ g to $500$ g and repeat. The table works out $σ$, $ε$ and $E$.',
      'Find $E$ from the slope of the $σ(ε)$ graph. Repeat with the other cords.',
    ],
    questions: [
      'Is the $σ(ε)$ graph for rubber a straight line? Does Hooke’s law hold?',
      'Did the two rubber cords of different thickness give the same Young’s modulus? Why?',
      'Why does the same load stretch the thicker cord less?',
      'Which quantity brings the largest relative error into the result?',
    ],
  },
};

const W = 900, H = 480, X = 262, TOP = 46, PXC = 9, RX = 214, FLOOR = 462;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативке қысылған резеңке бау, ілінген жүктер, миллиметрлік сызғыш және ұлғайтқыш', cord: 'Бау', m: 'Жүктің массасы m', g: 'г', l: 'Көрсеткіш орны l', cm: 'см', need: 'Жүк іліп, көрсеткіштің орнын енгізіңіз.', zero: 'Алдымен жүк іліңіз.', ok: (e: string) => `Дұрыс! E = ${e} МПа.`, bad: (l: string) => `Қате. l = ${l} см.`, zoom: 'Ұлғайтқыш', col: { n: '№', c: 'Бау', m: 'm, г', F: 'F = mg, Н', l: 'l, см', dl: 'Δl, см', s: 'σ = F/S, кПа', e: 'ε = Δl/l₀', E: 'E = σ/ε, МПа', ch: 'Тексеру' }, chart: 'Механикалық кернеудің салыстырмалы ұзаруға тәуелділігі', start: 'Бауды таңдап, жүк іліңіз де, көрсеткіштің орнын оқыңыз.' },
      { scene: 'A rubber cord clamped in a stand, hanging masses, a millimetre scale and a magnifier', cord: 'Cord', m: 'Load m', g: 'g', l: 'Pointer position l', cm: 'cm', need: 'Hang a load, then enter the pointer position.', zero: 'Hang a load first.', ok: (e: string) => `Correct! E = ${e} MPa.`, bad: (l: string) => `Wrong. l = ${l} cm.`, zoom: 'Magnifier', col: { n: 'No.', c: 'Cord', m: 'm, g', F: 'F = mg, N', l: 'l, cm', dl: 'Δl, cm', s: 'σ = F/S, kPa', e: 'ε = Δl/l₀', E: 'E = σ/ε, MPa', ch: 'Check' }, chart: 'Stress against strain', start: 'Choose a cord, hang a load and read the pointer position.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ci = 0, m = 0, shown = 0;
    const cord = () => CORDS[ci];
    const dl = () => extension((m / 1000) * G, cord().E, cord().S);
    const cS = c.select<string>({ label: S.cord, options: CORDS.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '0', onChange: (q) => { ci = Number(q); lE.clear(); } });
    const mS = c.slider({ label: S.m, unit: S.g, min: 0, max: 500, step: 100, value: 0, onInput: (q) => { m = q; lE.clear(); } });
    const lE = c.entry({ label: S.l, unit: S.cm });
    type Row = { c: number; m: number; l: number; ok: boolean };
    const series = CORDS.map(() => null as kit.Series | null);
    const recB = c.button(c.w.record, () => {
      const l = lE.read();
      if (m === 0) { c.msg.say(S.zero); return; }
      if (l === null) { c.msg.say(S.need); return; }
      const truth = (L0 + dl()) * 100, ok = Math.abs(l - truth) <= 0.05 + 1e-9 + kit.slack(truth);
      const F = (m / 1000) * G, d = l / 100 - L0, E = young(stress(F, cord().S), strain(d));
      table.add({ c: ci, m, l, ok });
      const sr = series[ci] ??= chart.add({ name: cord()[c.lang], color: ['#2f6fdf', '#2b8a3e', '#c2255c'][ci], points: [], dots: true });
      sr.points.push([strain(d), stress(F, cord().S) / 1000]); sr.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(E / 1e6, 2)) : S.bad(c.n(truth, 1)));
      c.result({ cord: cord().id, m, F, l_cm: l, dl: d, E, correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', cS.el, mS.el), c.group('', lE.el, c.acts(recB)));
    const row = (r: Row) => { const F = (r.m / 1000) * G, d = r.l / 100 - L0; return { F, d, s: stress(F, CORDS[r.c].S), e: strain(d) }; };
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.c, cell: (r) => CORDS[r.c][c.lang] },
      { head: S.col.m, cell: (r) => c.n(r.m, 0) },
      { head: S.col.F, cell: (r) => c.n(row(r).F, 2) },
      { head: S.col.l, cell: (r) => c.n(r.l, 1) },
      { head: S.col.dl, cell: (r) => c.n(row(r).d * 100, 1) },
      { head: S.col.s, cell: (r) => c.n(row(r).s / 1000, 0) },
      { head: S.col.e, cell: (r) => c.n(row(r).e, 3) },
      { head: S.col.E, cell: (r) => (row(r).d > 0 ? c.n(young(row(r).s, row(r).e) / 1e6, 2) : '—') },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'ε', yLabel: c.t('σ, кПа', 'σ, kPa'), x: [0, 0.2], y: [0, 400], legend: true });

    // the ruler: 0 at the clamp, 1 mm divisions; numbers every 5 cm here and every 1 cm in the magnifier
    const ruler = (k = 1) => vRuler(ctx, RX, TOP, 0, 42, PXC, { minor: 0.1, major: 1, every: k > 1 ? 1 : 5, fmt: (v) => String(v), size: k > 1 ? 15 : 10, k, w: 40 });
    const yOf = (lcm: number) => TOP + lcm * PXC;
    const rig = (k = 1) => {
      const bot = yOf((L0 + shown) * 100), cw = cord().w;
      // the cord, a little thinner as it stretches
      const wNow = cw * Math.sqrt(L0 / (L0 + shown));
      ctx.fillStyle = cord().color; ctx.fillRect(X - wNow / 2, TOP, wNow, bot - TOP);
      kit.box(ctx, X - 16, TOP - 12, 32, 14, D.metalDark, null, 2);
      kit.box(ctx, X - 9, bot - 3, 18, 9, D.metalDark, null, 2);
      // the pointer: a thin needle from the lower clip to the ruler edge
      kit.line(ctx, X - 9, bot + 1, RX + 2, bot + 1, D.red, 1.4 / Math.max(1, k * 0.6));
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(RX + 0.5, bot + 1); ctx.lineTo(RX + 7, bot - 2.5); ctx.lineTo(RX + 7, bot + 4.5); ctx.closePath(); ctx.fill();
      return bot;
    };
    // slotted masses on a hanger: each disc is 100 g
    const load = (bot: number) => {
      kit.line(ctx, X, bot + 6, X, bot + 16, D.metalDark, 2);
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X, bot + 20, 4, -Math.PI / 2, Math.PI); ctx.stroke();
      const n = m / 100;
      if (!n) return;
      kit.line(ctx, X, bot + 24, X, bot + 30 + n * 10, D.metalDark, 3);
      for (let i = 0; i < n; i++) {
        const y = bot + 28 + i * 10;
        kit.box(ctx, X - 26, y, 52, 9, i % 2 ? '#aeb4bf' : '#c3c8d1', D.line, 2);
      }
      kit.txt(ctx, `${m} ${S.g}`, X + 34, bot + 30 + n * 5, { size: 12, align: 'left', weight: 600 });
    };
    c.view3d(() => ({ cord: cord(), m, dl: dl() }));
    c.loop((dt) => {
      shown += (dl() - shown) * Math.min(1, dt * 4);
      st.begin();
      kit.box(ctx, 20, FLOOR, 420, 10, D.table, null, 0);
      stand(ctx, 92, FLOOR + 10, 26, X - 92);
      ruler();
      kit.txt(ctx, c.t('см', 'cm'), RX - 20, TOP + 42 * PXC + 18, { size: 11, color: D.mute });
      // the unstretched length l₀ (dashed)
      kit.line(ctx, RX + 4, yOf(L0 * 100), X + 40, yOf(L0 * 100), D.ac, 1, [4, 4]);
      kit.txt(ctx, 'l₀', X + 46, yOf(L0 * 100), { size: 12, color: D.ac, align: 'left' });
      const bot = rig();
      load(bot);
      // magnifier on the pointer and the ruler
      const mx = RX - 40, my = bot - 18;
      magnifier(ctx, [mx, my, 62, 36], [470, 36, 400, 236], (k) => { ruler(k); rig(k); }, S.zoom);
      // values
      infoCard(ctx, 470, 300, 400, [
        [cord()[c.lang], D.ink, true],
        `S = ${c.n(cord().S * 1e6, 1)} ${c.t('мм²', 'mm²')},  l₀ = ${c.n(L0 * 100, 1)} ${S.cm}`,
        [`m = ${m} ${S.g},  F = mg = ${c.n((m / 1000) * G, 2)} ${c.t('Н', 'N')}`, D.mute],
        [c.t('Сызғыштың бөлік құны 1 мм', 'Ruler division 1 mm'), D.mute],
      ]);
      // the cross-section of the cord
      const r = cord().id === 'st' ? 9 : Math.sqrt(cord().S * 1e6 / Math.PI) * 6;
      if (cord().id === 'st') kit.box(ctx, 826 - 36, 350 - 4.5, 72, 9, cord().color, D.ink, 1);
      else kit.circle(ctx, 826, 350, r, cord().color, D.ink, 1);
      kit.txt(ctx, c.t('қимасы S', 'section S'), 826, 350 + r + 13, { size: 11, color: D.mute });
    });
    c.msg.say(S.start);
  },
});
