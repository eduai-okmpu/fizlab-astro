/** 9.3B-5 Investigating waves on a stretched cord: wavelength, frequency, speed and reflection from the end. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as M from '../_lib/QA-M';
import { speed, shape, type End, MU, TENSIONS, LEN } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Созылған бау бойымен таралатын толқынның ұзындығын, жиілігін және жылдамдығын өлшеу, жылдамдықтың баудың керілу күшіне тәуелділігін және толқынның шағылуын зерттеу.',
    equipment: ['Ұзындығы $3$ м резеңке бау (сызықтық тығыздығы $0,2$ кг/м)', 'Жиілігі реттелетін тербеткіш', 'Керілу күшін беретін жүктер', 'Метрлік сызғыш'],
    theory: [
      'Толқын — тербелістің кеңістікте таралуы. Баудағы толқын көлденең: бау бөліктері толқынның таралу бағытына перпендикуляр тербеледі.',
      'Толқын ұзындығы $λ$ — бірдей фазада тербелетін көршілес екі нүктенің (мысалы, екі өркештің) арақашықтығы. Толқынның жылдамдығы: $$v = λν$$',
      'Баудағы толқынның жылдамдығы керілу күші $F$ мен баудың $1$ м ұзындығының массасына $μ$ тәуелді: $$v = √{F/μ}$$ Ол тербеткіштің жиілігіне тәуелді емес.',
      'Бекітілген ұшта толқын төңкеріліп шағылады, бос ұшта төңкерілмей шағылады. Түскен және шағылған толқындар қосылып, тұрғын толқын түзеді: көршілес түйіндердің арақашықтығы $λ/2$.',
    ],
    steps: [
      'Керілу күшін $F$, тербеткіш жиілігін $ν$ және баудың ұшын «жұтқыш» етіп таңдаңыз. «Іске қосу» батырмасын басыңыз.',
      'Толқын бүкіл бауға таралғанда «Кідірту» батырмасын басыңыз. Қызыл сызықтарды тінтуірмен екі өркешке қойыңыз (олардың арасында $N$ толқын болсын). Ұлғайтқыштар арқылы олардың орындарын $x_1$ және $x_2$ ($1$ см дәлдікпен) оқыңыз.',
      '$x_1$, $x_2$ және $N$ мәндерін жазып, «Кестеге жазу» батырмасын басыңыз: $λ = {x_2 - x_1}/N$ және $v = λν$ есептеліп, $√{F/μ}$ мәнімен салыстырылады.',
      'Басқа жиіліктер мен керілу күштері үшін қайталаңыз. Жалғыз импульсті жіберіп, оның бекітілген және бос ұштан шағылуын бақылаңыз.',
    ],
    questions: [
      'Жиілікті арттырғанда толқын ұзындығы мен жылдамдығы қалай өзгерді?',
      'Керілу күшін 4 есе арттырғанда толқын жылдамдығы неше есе өзгерді?',
      'Бекітілген және бос ұштан шағылған импульстер несімен ерекшеленеді?',
      'Тұрғын толқында түйіндердің арақашықтығы толқын ұзындығымен қалай байланысты?',
    ],
  },
  en: {
    aim: 'To measure the wavelength, frequency and speed of a wave on a stretched cord, and to study how the speed depends on the tension and how the wave is reflected.',
    equipment: ['A rubber cord $3$ m long ($0.2$ kg per metre)', 'A vibrator with adjustable frequency', 'Loads that set the tension', 'A metre rule'],
    theory: [
      'A wave is an oscillation that travels through space. A wave on a cord is transverse: the parts of the cord move at right angles to the direction the wave travels.',
      'The wavelength $λ$ is the distance between two neighbouring points that oscillate in step, for example two crests. The speed of the wave is $$v = λν$$',
      'The speed of a wave on a cord depends on the tension $F$ and the mass of $1$ m of cord $μ$: $$v = √{F/μ}$$ It does not depend on the frequency of the vibrator.',
      'At a fixed end the wave is reflected upside down; at a loose end it is reflected the same way up. The incident and reflected waves add up to a standing wave: neighbouring nodes are $λ/2$ apart.',
    ],
    steps: [
      'Choose the tension $F$, the vibrator frequency $ν$ and an "absorbing" end. Press "Start".',
      'When the wave fills the cord, press "Pause". Drag the red lines onto two crests with $N$ waves between them. Read their positions $x_1$ and $x_2$ through the magnifiers (to $1$ cm).',
      'Enter $x_1$, $x_2$ and $N$ and press "Record in the table": it works out $λ = {x_2 - x_1}/N$ and $v = λν$ and compares $v$ with $√{F/μ}$.',
      'Repeat for other frequencies and tensions. Send a single pulse and watch it reflect from a fixed and from a loose end.',
    ],
    questions: [
      'How did the wavelength and the speed change when you raised the frequency?',
      'How many times did the speed change when the tension was made 4 times larger?',
      'How does a pulse reflected from a fixed end differ from one reflected from a loose end?',
      'In a standing wave, how is the distance between nodes related to the wavelength?',
    ],
  },
};

const W = 900, H = 450, X0 = 70, PX = 250, CY = 165, AMP = 40, RY = 300;
type Kind = 'wave' | 'pulse';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тербеткішке жалғанған созылған бау, метрлік сызғыш және өлшеу сызықтары', F: 'Керілу күші F', f: 'Тербеткіш жиілігі ν', end: 'Баудың ұшы', ends: { none: 'жұтқыш (шағылмайды)', fixed: 'бекітілген', loose: 'бос (сақинада)' }, kind: 'Көз', kinds: { wave: 'үздіксіз толқын', pulse: 'жалғыз импульс' }, go: 'Іске қосу', pause: 'Кідірту / жалғастыру', x1: '1-сызықтың орны x₁', x2: '2-сызықтың орны x₂', nw: 'Толқындар саны N', need: 'x₁ < x₂ орындарын метрмен және толқындар санын N жазыңыз.', ok: (v: string) => `Дұрыс! v = λν = ${v} м/с.`, badR: 'Сызықтардың орны дұрыс оқылмады. Ұлғайтқышқа қараңыз.', bad: (l: string) => `Оқу дұрыс, бірақ λ дәл емес: λ ≈ ${l} м. Сызықтарды өркештерге дәлірек қойып, N-ді тексеріңіз.`, lens: (k: number) => `Ұлғайтқыш: ${k}-сызық`, paused: 'Кідіртілді', gen: 'Тербеткіш', col: { n: '№', F: 'F, Н', f: 'ν, Гц', x1: 'x₁, м', x2: 'x₂, м', N: 'N', l: 'λ, м', v: 'v = λν, м/с', vt: '√(F/μ), м/с', c1: 'Оқу', ch: 'λ' }, chart: 'Толқын жылдамдығының керілу күшіне тәуелділігі' },
      { scene: 'A stretched cord joined to a vibrator, a metre rule and two marker lines', F: 'Tension F', f: 'Vibrator frequency ν', end: 'End of the cord', ends: { none: 'absorbing (no reflection)', fixed: 'fixed', loose: 'loose (on a ring)' }, kind: 'Source', kinds: { wave: 'continuous wave', pulse: 'single pulse' }, go: 'Start', pause: 'Pause / resume', x1: 'Position of line 1, x₁', x2: 'Position of line 2, x₂', nw: 'Number of waves N', need: 'Enter the positions x₁ < x₂ in metres and the number of waves N.', ok: (v: string) => `Correct! v = λν = ${v} m/s.`, badR: 'The positions of the lines are misread. Look through the magnifiers.', bad: (l: string) => `Read correctly, but λ is off: λ ≈ ${l} m. Put the lines more exactly on crests and check N.`, lens: (k: number) => `Magnifier: line ${k}`, paused: 'Paused', gen: 'Vibrator', col: { n: 'No.', F: 'F, N', f: 'ν, Hz', x1: 'x₁, m', x2: 'x₂, m', N: 'N', l: 'λ, m', v: 'v = λν, m/s', vt: '√(F/μ), m/s', c1: 'Reading', ch: 'λ' }, chart: 'Speed of the wave against tension' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, m = c.t('м', 'm'), Hz = c.t('Гц', 'Hz');
    let Fi = 1, f = 2, end: End = 'none', kind: Kind = 'wave', t = 0, run = false, paused = false, m1 = 0.6, m2 = 1.6, grab = 0;
    const o = () => ({ A: 1, f, v: speed(TENSIONS[Fi], MU), Len: LEN, end, damp: 0.04, pulse: kind === 'pulse' });
    const reset = () => { t = 0; run = false; paused = false; };
    const fSel = c.select<string>({ label: S.F, options: TENSIONS.map((F, i) => ({ value: String(i), text: `${F} ${c.t('Н', 'N')}` })), value: '1', onChange: (v) => { Fi = Number(v); reset(); } });
    const fS = c.slider({ label: S.f, unit: Hz, min: 0.5, max: 5, step: 0.1, value: f, onInput: (v) => { f = v; reset(); } });
    const eSel = c.select<End>({ label: S.end, options: (['none', 'fixed', 'loose'] as End[]).map((e) => ({ value: e, text: S.ends[e] })), value: end, onChange: (v) => { end = v; reset(); } });
    const kSel = c.select<Kind>({ label: S.kind, options: (['wave', 'pulse'] as Kind[]).map((k) => ({ value: k, text: S.kinds[k] })), value: kind, onChange: (v) => { kind = v; reset(); } });
    const goB = c.button(S.go, () => { t = 0; run = true; paused = false; });
    const pB = c.button(S.pause, () => { if (run) paused = !paused; });
    const e1 = c.entry({ label: S.x1, unit: m }), e2 = c.entry({ label: S.x2, unit: m }), nE = c.entry({ label: S.nw, unit: '', width: '4em' });
    type Row = { Fi: number; f: number; x1: number; x2: number; n: number; okR: boolean; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const x1 = e1.read(), x2 = e2.read(), n = nE.read();
      if (x1 === null || x2 === null || n === null || x2 <= x1 || n < 1 || n !== Math.round(n)) { c.msg.say(S.need); return; }
      const a = Math.min(m1, m2), b = Math.max(m1, m2), okR = M.withinHalf(x1, a, 0.01) && M.withinHalf(x2, b, 0.01);
      const l = (x2 - x1) / n, lt = speed(TENSIONS[Fi], MU) / f, ok = Math.abs(l - lt) <= 0.04 * lt + 0.02 / n;
      table.add({ Fi, f, x1, x2, n, okR, ok });
      pts.points.push([TENSIONS[Fi], l * f]); chart.draw();
      c.msg.say(!okR ? S.badR : ok ? S.ok(c.n(l * f, 2)) : S.bad(c.n(lt, 2)));
      c.result({ F_N: TENSIONS[Fi], f_Hz: f, x1_m: x1, x2_m: x2, N: n, lambda_m: l, v_m_s: l * f });
    }, 'pri');
    c.panel(c.group('', fSel.el, fS.el, eSel.el, kSel.el, c.acts(goB, pB)), c.group('', e1.el, e2.el, nE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.F, cell: (r) => String(TENSIONS[r.Fi]) },
      { head: S.col.f, cell: (r) => c.n(r.f, 1) },
      { head: S.col.x1, cell: (r) => c.n(r.x1, 2) },
      { head: S.col.x2, cell: (r) => c.n(r.x2, 2) },
      { head: S.col.N, cell: (r) => String(r.n) },
      { head: S.col.l, cell: (r) => c.n((r.x2 - r.x1) / r.n, 3) },
      { head: S.col.v, cell: (r) => c.n(((r.x2 - r.x1) / r.n) * r.f, 2) },
      { head: S.col.vt, cell: (r) => c.n(speed(TENSIONS[r.Fi], MU), 2) },
      { head: S.col.c1, cell: (r) => (r.okR ? '✓' : '✗') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('F, Н', 'F, N'), yLabel: c.t('v, м/с', 'v, m/s'), x: [0, 5], y: [0, 5.5], legend: true });
    const th: [number, number][] = [];
    for (let F = 0; F <= 5.0001; F += 0.05) th.push([F, speed(F, MU)]);
    chart.add({ name: 'v = √(F/μ)', color: D.mute, points: th, dash: [5, 4] });
    const pts = chart.add({ name: c.t('өлшеу', 'measured'), color: '#d9480f', points: [], dots: true });

    E.drag(st, (x, y) => {
      if (y < 60 || y > RY + 40) return false;
      const X1 = X0 + m1 * PX, X2 = X0 + m2 * PX;
      grab = Math.abs(x - X1) <= Math.abs(x - X2) ? 1 : 2;
      return true;
    }, (x) => {
      const v = Math.round(kit.clamp((x - X0) / PX, 0, LEN) * 100) / 100;
      if (grab === 1) m1 = v; else m2 = v;
    });

    c.view3d(() => ({ o: o(), F: TENSIONS[Fi], kind, t, run, m1, m2 }));
    c.loop((dt) => {
      if (run && !paused) t += dt;
      st.begin();
      const X1 = X0 + LEN * PX;
      kit.txt(ctx, `F = ${TENSIONS[Fi]} ${c.t('Н', 'N')},  μ = ${c.n(MU, 1)} ${c.t('кг/м', 'kg/m')},  ν = ${c.n(f, 1)} ${Hz}`, 20, 20, { size: 14, weight: 600, align: 'left' });
      kit.txt(ctx, `t = ${c.n(t, 2)} ${c.t('с', 's')}`, W - 20, 20, { size: 13, align: 'right', color: paused ? D.red : D.mute });
      if (paused) kit.txt(ctx, S.paused, W - 20, 40, { size: 12, align: 'right', color: D.red });
      // vibrator
      const y0 = run ? shape(0, t, o()) : 0;
      kit.box(ctx, 20, CY + 60, 70, 50, '#f2f3f6', D.line, 6);
      kit.txt(ctx, S.gen, 55, CY + 120, { size: 11, color: D.mute });
      E.lcd(ctx, 55, CY + 85, 56, `${c.n(f, 1)}`, { h: 22, size: 13 });
      kit.line(ctx, X0, CY + 60, X0, CY - y0 * AMP, D.metalDark, 4);
      // far end
      if (end === 'fixed') { kit.box(ctx, X1, CY - 90, 16, 180, '#c3c7cf', D.metalDark, 2); }
      else if (end === 'loose') { kit.line(ctx, X1 + 6, CY - 95, X1 + 6, CY + 95, D.metalDark, 3); }
      // cord
      ctx.strokeStyle = '#c2410c'; ctx.lineWidth = 3; ctx.beginPath();
      let yEnd = 0;
      for (let X = X0; X <= X1; X += 2) {
        const yy = run ? shape((X - X0) / PX, t, o()) : 0;
        const Y = CY - kit.clamp(yy, -2.2, 2.2) * AMP;
        X === X0 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y);
        yEnd = Y;
      }
      ctx.stroke();
      if (end === 'loose') kit.circle(ctx, X1 + 6, yEnd, 7, 'rgba(0,0,0,0)', D.ink, 2);
      if (end === 'none') {
        kit.box(ctx, X1 - 70, CY - 60, 86, 120, 'rgba(201,165,114,0.85)', D.woodDark, 8);
        for (let k = 0; k < 5; k++) kit.line(ctx, X1 - 60 + k * 17, CY - 52, X1 - 60 + k * 17, CY + 52, 'rgba(155,122,79,0.5)', 1, [3, 4]);
        kit.txt(ctx, c.t('жұтқыш', 'absorber'), X1 - 27, CY + 74, { size: 11, color: D.mute });
      }
      // metre rule
      kit.box(ctx, X0 - 10, RY, LEN * PX + 20, 34, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: X0, y: RY, from: 0, to: LEN, px: PX, minor: 0.05, major: 0.5, side: -1, tick: 12, size: 11, fmt: (q) => c.n(q, 1) });
      kit.txt(ctx, m, X1 + 16, RY + 26, { size: 11, color: D.mute, align: 'left' });
      // marker lines and their magnifiers
      [m1, m2].forEach((q, i) => {
        kit.line(ctx, X0 + q * PX, 64, X0 + q * PX, RY + 34, D.red, 1.5, [6, 4]);
        kit.txt(ctx, String(i + 1), X0 + q * PX, 56, { size: 12, weight: 700, color: D.red });
        M.zoomScale(ctx, [110 + i * 380, 372, 300, 64], { value: q, span: 0.24, minor: 0.01, major: 0.1, fmt: (v) => c.n(v, 1), unit: m, label: S.lens(i + 1), spot: [X0 + q * PX - 16, RY - 2, 32, 38], min: 0, max: LEN });
      });
    });
    c.msg.say(c.t('«Іске қосу» батырмасын басып, толқынның таралуын бақылаңыз. Қызыл сызықтарды тінтуірмен жылжытуға болады.', 'Press "Start" and watch the wave travel. You can drag the red lines with the mouse.'));
  },
});
