/** 7.5-1 Elastic deformation: Hooke's law with a spring, slotted masses and a ruler. */
import * as kit from '../../kit';
import { SPRINGS, weightN, extensionCm, fitK } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Серіппенің созылуы оған түсірілген күшке қалай тәуелді екенін зерттеу және серіппенің қатаңдығын анықтау.',
    equipment: ['Штатив', 'Үш түрлі серіппе', 'Әрқайсысы $50$ г жүктер жиыны', 'Сызғыш (мм бөліктері бар)'],
    theory: [
      'Күш әсерінен дененің пішіні немесе өлшемі өзгереді: бұл деформация. Күш алынғанда дене бастапқы пішініне қайтса, деформация серпімді деп аталады.',
      'Серпімді деформация кезінде серпімділік күші созылуға тура пропорционал (Гук заңы): $$F = kx$$ мұндағы $k$ — серіппенің қатаңдығы, Н/м.',
      'Жүктің салмағы: $F = mg$, мұндағы $g = 9,8$ Н/кг. Мысалы, $50$ г жүк серіппені $0,49$ Н күшпен тартады.',
    ],
    steps: [
      'Серіппені таңдаңыз. Жүксіз серіппенің ұзындығы $l_0$ сызғыштағы нөлге сәйкес келеді.',
      'Бір жүк іліңіз. Көрсеткішті ұлғайтқыштан қарап, созылуды $x$ см-мен оқыңыз да, жазыңыз.',
      'Жүктерді бір-бірлеп қосып, кемінде 5 өлшеу жасаңыз. График $F(x)$ сызылады.',
      'Барлық жүкті алып тастаңыз: серіппе бастапқы ұзындығына қайта ма? Қатаңдықты $$k = F/x$$ арқылы есептеп, жазыңыз.',
    ],
    questions: [
      'График қандай сызық болды? Бұл Гук заңын растай ма?',
      'Үш серіппенің қайсысы ең қатаң? Мұны графиктен қалай білуге болады?',
      'Жүктер алынғанда серіппе бастапқы күйіне қайтты ма? Деформация қандай болды?',
    ],
  },
  en: {
    aim: 'To find how the extension of a spring depends on the force on it, and to find the stiffness of the spring.',
    equipment: ['A clamp stand', 'Three different springs', 'A set of $50$ g slotted masses', 'A ruler marked in mm'],
    theory: [
      'A force can change the shape or size of a body: this is deformation. If the body goes back to its shape when the force is removed, the deformation is elastic.',
      'In elastic deformation the elastic force is directly proportional to the extension (Hooke’s law): $$F = kx$$ where $k$ is the stiffness of the spring in N/m.',
      'The weight of a load is $F = mg$, where $g = 9.8$ N/kg. For example, a $50$ g mass pulls the spring with $0.49$ N.',
    ],
    steps: [
      'Choose a spring. With no load, its pointer is at zero on the ruler.',
      'Hang one mass. Read the extension $x$ in cm through the magnifier and enter it.',
      'Add the masses one at a time and take at least 5 readings. The $F(x)$ graph is drawn.',
      'Take all the masses off: does the spring go back to its length? Work out the stiffness with $$k = F/x$$ and enter it.',
    ],
    questions: [
      'What kind of line is the graph? Does it confirm Hooke’s law?',
      'Which of the three springs is the stiffest? How can you tell from the graph?',
      'Did the spring go back to its length when the masses were removed? What kind of deformation was it?',
    ],
  },
};

const W = 900, H = 460, TOP = 50, PX = 11; // px per cm on the ruler

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативке ілінген серіппе, жүктер және тік сызғыш', spring: 'Серіппе', add: 'Жүк қосу', rem: 'Жүкті алу', x: 'Созылу x', k: 'Қатаңдық k', need: 'Алдымен жүк іліп, созылуды жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. x = ${v} см.`, kNeed: 'Алдымен кемінде 3 өлшеу жазыңыз.', kOk: (v: string) => `Дұрыс! k ≈ ${v} Н/м.`, kBad: (v: string) => `Қате. Графиктен k ≈ ${v} Н/м шығады.`, col: { n: '№', m: 'm, г', F: 'F, Н', x: 'x, см', k: 'k = F/x, Н/м', ch: 'Тексеру' }, chart: 'Серпімділік күшінің созылуға тәуелділігі', zoom: 'Ұлғайтқыш', back: 'Серіппе бастапқы ұзындығына қайтты: деформация серпімді.' },
      { scene: 'A spring on a clamp stand, slotted masses and a vertical ruler', spring: 'Spring', add: 'Add a mass', rem: 'Remove a mass', x: 'Extension x', k: 'Stiffness k', need: 'Hang a mass and enter the extension first.', ok: 'Correct!', bad: (v: string) => `Wrong. x = ${v} cm.`, kNeed: 'Record at least 3 readings first.', kOk: (v: string) => `Correct! k ≈ ${v} N/m.`, kBad: (v: string) => `Wrong. The graph gives k ≈ ${v} N/m.`, col: { n: 'No.', m: 'm, g', F: 'F, N', x: 'x, cm', k: 'k = F/x, N/m', ch: 'Check' }, chart: 'Elastic force against extension', zoom: 'Magnifier', back: 'The spring went back to its length: the deformation is elastic.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 0, n = 0, shown = 0;
    const names = ['A', 'B', 'C'];
    const sp = () => SPRINGS[si];
    const xNow = () => extensionCm(weightN(n * 50), sp().k);
    const sS = c.select<string>({ label: S.spring, options: SPRINGS.map((_, i) => ({ value: String(i), text: `${S.spring} ${names[i]}` })), value: '0', onChange: (v) => { si = Number(v); n = 0; shown = 0; } });
    const addB = c.button(S.add, () => { if (n < 8) { n++; xE.clear(); } upd(); });
    const remB = c.button(S.rem, () => { if (n > 0) { n--; xE.clear(); } upd(); if (n === 0) c.msg.say(S.back); });
    const upd = () => { addB.disabled = n >= 8; remB.disabled = n <= 0; };
    const xE = c.entry({ label: S.x, unit: c.t('см', 'cm') });
    type Row = { s: number; m: number; F: number; x: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = xE.read();
      if (a === null || n === 0) { c.msg.say(S.need); return; }
      const x = xNow(), F = weightN(n * 50), ok = Math.abs(a - x) <= 0.15 + kit.slack(x);
      table.add({ s: si, m: n * 50, F, x: a, ok });
      const pts = series[si].points; pts.push([a, F]); pts.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(x, 1)));
      c.result({ spring: names[si], m_g: n * 50, x_cm: a });
    }, 'pri');
    const kE = c.entry({ label: S.k, unit: c.t('Н/м', 'N/m') });
    const kB = c.button(c.t('Тексеру', 'Check'), () => {
      const a = kE.read(), pts = series[si].points;
      if (a === null || pts.length < 3) { c.msg.say(S.kNeed); return; }
      const k = fitK(pts);
      c.msg.say(Math.abs(a - k) <= 0.06 * k + kit.slack(k) ? S.kOk(c.n(k, 0)) : S.kBad(c.n(k, 0)));
      c.result({ spring: names[si], k: a });
    });
    c.panel(c.group('', sS.el, c.acts(addB, remB)), c.group('', xE.el, c.acts(recB)), c.group('', kE.el, c.acts(kB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.spring, cell: (r) => names[r.s] },
      { head: S.col.m, cell: (r) => c.n(r.m, 0) },
      { head: S.col.F, cell: (r) => c.n(r.F, 2) },
      { head: S.col.x, cell: (r) => c.n(r.x, 1) },
      { head: S.col.k, cell: (r) => c.n(r.F / (r.x / 100), 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('x, см', 'x, cm'), yLabel: c.t('F, Н', 'F, N'), x: [0, 20], y: [0, 4.5], legend: true });
    const series = SPRINGS.map((_, i) => chart.add({ name: `${S.spring} ${names[i]}`, color: ['#2f6fdf', '#d9480f', '#2b8a3e'][i], points: [], dots: true }));
    upd();

    c.view3d(() => ({ si, n, x: shown, sp: sp(), name: names[si] }));
    c.loop((dt) => {
      shown += (xNow() - shown) * Math.min(1, dt * 6);
      st.begin();
      // stand
      kit.box(ctx, 60, H - 30, 260, 16, '#d5d8de', D.metalDark, 3);
      kit.box(ctx, 80, 30, 10, H - 60, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 80, 30, 200, 10, '#c3c7cf', D.metalDark, 2);
      const X = 230, L0 = sp().L0 * PX, yEnd = TOP + L0 + shown * PX;
      kit.spring(ctx, X, TOP - 10, X, yEnd, 14, 18 - si * 2);
      // pointer
      kit.line(ctx, X, yEnd, X + 50, yEnd, D.red, 2);
      // hanger and masses
      kit.line(ctx, X, yEnd, X, yEnd + 8, D.line, 2);
      for (let i = 0; i < n; i++) kit.box(ctx, X - 22, yEnd + 8 + i * 11, 44, 10, '#9aa1ad', D.metalDark, 2);
      // ruler: zero at the unloaded pointer
      const R0 = TOP + L0, RX = X + 56;
      kit.box(ctx, RX - 4, R0 - 12, 44, 22 * PX + 24, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: RX, y: R0, from: 0, to: 22, px: PX, minor: 0.5, major: 1, vertical: true, down: true, side: 1, tick: 10, size: 10 });
      kit.txt(ctx, c.t('см', 'cm'), RX + 20, R0 - 4, { size: 10, color: D.mute });
      if (n > 0) kit.inset(ctx, [RX - 30, yEnd - 14, 70, 28], [560, 40, 300, 120], () => {
        kit.box(ctx, RX - 4, R0 - 12, 44, 22 * PX + 24, '#f3e3b9', D.woodDark, 2);
        kit.scale(ctx, { x: RX, y: R0, from: 0, to: 22, px: PX, minor: 0.1, major: 1, vertical: true, down: true, side: 1, tick: 10, size: 10 });
        kit.line(ctx, X, yEnd, X + 50, yEnd, D.red, 2);
      }, S.zoom);
      kit.txt(ctx, `m = ${n * 50} ${c.t('г', 'g')}`, 600, 200, { size: 15, weight: 600 });
      kit.txt(ctx, `F = mg = ${c.n(weightN(n * 50), 2)} ${c.t('Н', 'N')}`, 600, 226, { size: 14, color: D.mute });
    });
    c.msg.say(c.t('Серіппені таңдап, жүк іліңіз.', 'Choose a spring and hang a mass.'));
  },
});
