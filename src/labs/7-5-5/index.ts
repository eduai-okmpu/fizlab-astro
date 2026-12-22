/** 7.5-5 How different materials stretch: elastic and plastic deformation. */
import * as kit from '../../kit';
import { MATERIALS, residual, extension } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Әр түрлі материалдардың (болат серіппе, резеңке, капрон жіп, мыс сым) созылуын салыстыру, серпімді және пластикалық деформацияны ажырату.',
    equipment: ['Штатив', 'Болат серіппе, резеңке бау, капрон жіп, мыс сым (ұзындығы бірдей)', 'Жүк ілгіш және жүктер', 'Сызғыш'],
    theory: [
      'Күш алынғаннан кейін дене бастапқы ұзындығына толық қайтса, деформация серпімді. Ұзындықтың бір бөлігі қалып қойса, деформация пластикалық.',
      'Әр материалдың серпімділік шегі бар. Шекке дейін созылу күшке пропорционал (Гук заңы $F = kx$), ал шектен кейін дене ұзарып қалады.',
      'Резеңке Гук заңына бағынбайды: оның графигі түзу емес, бірақ ол үлкен созылудан кейін де қалпына келеді.',
    ],
    steps: [
      'Материалды таңдаңыз. Күшті $0,5$–$1$ Н-нан арттыра отырып, әр жолы созылуды $x$ сызғыштан оқып жазыңыз.',
      'Әр өлшеуден кейін «Жүкті алу» батырмасын басып, үлгі бастапқы ұзындығына қайта ма, тексеріңіз.',
      'Күшті $8$ Н-ға дейін жеткізіңіз. Серпімділік шегінен өткенде не болатынын байқаңыз.',
      'Басқа материалдармен қайталап, графиктерді салыстырыңыз. Жаңа үлгі алу үшін «Жаңа үлгі» батырмасын басыңыз.',
    ],
    questions: [
      'Қай материалдар Гук заңына бағынады? Графиктері қандай?',
      'Қай материалда пластикалық деформация байқалды? Ол қандай күште басталды?',
      'Резеңкенің графигі серіппенің графигінен қалай ерекшеленеді?',
    ],
  },
  en: {
    aim: 'To compare how different materials (a steel spring, rubber, nylon line, copper wire) stretch, and to tell elastic deformation from plastic deformation.',
    equipment: ['A clamp stand', 'A steel spring, a rubber band, nylon line, copper wire (all the same length)', 'A mass hanger and masses', 'A ruler'],
    theory: [
      'If a body goes all the way back to its length when the force is removed, the deformation is elastic. If part of the stretch stays, the deformation is plastic.',
      'Each material has an elastic limit. Up to it, the stretch is proportional to the force (Hooke’s law $F = kx$); beyond it, the body stays longer.',
      'Rubber does not obey Hooke’s law: its graph is not a straight line, but it goes back to its length even after a large stretch.',
    ],
    steps: [
      'Choose a material. Increase the force in steps of $0.5$–$1$ N and each time read the extension $x$ on the ruler and enter it.',
      'After each reading press "Remove the load" and check whether the sample goes back to its length.',
      'Take the force up to $8$ N. Watch what happens past the elastic limit.',
      'Repeat with the other materials and compare the graphs. Press "New sample" to start with a fresh one.',
    ],
    questions: [
      'Which materials obey Hooke’s law? What do their graphs look like?',
      'In which materials did you see plastic deformation? At what force did it start?',
      'How is the graph for rubber different from the graph for the spring?',
    ],
  },
};

const W = 900, H = 540, TOP = 40, PX = 10, L0 = 12; // natural length of every sample, cm

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативке ілінген үлгі, жүктер және сызғыш', mat: 'Материал', F: 'Күш F', unload: 'Жүкті алу', fresh: 'Жаңа үлгі', x: 'Созылу x', need: 'Жүк іліп, созылуды жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. x = ${v} см.`, back: 'Үлгі бастапқы ұзындығына қайтты.', stay: (v: string) => `Үлгі ұзарып қалды: ${v} см. Бұл пластикалық деформация.`, over: 'Серпімділік шегінен өттіңіз!', col: { n: '№', m: 'Материал', F: 'F, Н', x: 'x, см', r: 'Жүкті алғаннан кейін, см', ch: 'Тексеру' }, chart: 'Созылудың күшке тәуелділігі', zoom: 'Ұлғайтқыш' },
      { scene: 'A sample on a clamp stand, masses and a ruler', mat: 'Material', F: 'Force F', unload: 'Remove the load', fresh: 'New sample', x: 'Extension x', need: 'Hang a load and enter the extension.', ok: 'Correct!', bad: (v: string) => `Wrong. x = ${v} cm.`, back: 'The sample went back to its length.', stay: (v: string) => `The sample stayed longer by ${v} cm. This is plastic deformation.`, over: 'You have gone past the elastic limit!', col: { n: 'No.', m: 'Material', F: 'F, N', x: 'x, cm', r: 'After unloading, cm', ch: 'Check' }, chart: 'Extension against force', zoom: 'Magnifier' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, F = 0, Fmax = 0, shown = 0, warned = false;
    const mat = () => MATERIALS[mi];
    const fresh = () => { F = 0; Fmax = 0; warned = false; fS.set(0, true); xE.clear(); };
    const mS = c.select<string>({ label: S.mat, options: MATERIALS.map((m, i) => ({ value: String(i), text: m[c.lang] })), value: '0', onChange: (v) => { mi = Number(v); fresh(); } });
    const fS = c.slider({ label: S.F, unit: c.t('Н', 'N'), min: 0, max: 8, step: 0.5, value: 0, onInput: (v) => {
      F = v; Fmax = Math.max(Fmax, F); xE.clear();
      if (F > mat().limit && !warned && !mat().rubber) { warned = true; c.msg.say(S.over); }
    } });
    const uB = c.button(S.unload, () => {
      F = 0; fS.set(0, true);
      const r = residual(mat(), Fmax);
      c.msg.say(r > 0.05 ? S.stay(c.n(r, 1)) : S.back);
    });
    const nB = c.button(S.fresh, fresh);
    const xE = c.entry({ label: S.x, unit: c.t('см', 'cm') });
    type Row = { m: number; F: number; x: number; r: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = xE.read();
      if (a === null || F === 0) { c.msg.say(S.need); return; }
      const x = extension(mat(), F, Fmax), ok = Math.abs(a - x) <= 0.15 + kit.slack(x);
      table.add({ m: mi, F, x: a, r: residual(mat(), Fmax), ok });
      const pts = series[mi].points; pts.push([F, a]); pts.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(x, 1)));
      c.result({ material: mat().id, F, x: a });
    }, 'pri');
    c.panel(c.group('', mS.el, fS.el, c.acts(uB, nB)), c.group('', xE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => MATERIALS[r.m][c.lang] },
      { head: S.col.F, cell: (r) => c.n(r.F, 1) },
      { head: S.col.x, cell: (r) => c.n(r.x, 1) },
      { head: S.col.r, cell: (r) => c.n(r.r, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('F, Н', 'F, N'), yLabel: c.t('x, см', 'x, cm'), x: [0, 8], y: [0, 30], legend: true });
    const series = MATERIALS.map((m) => chart.add({ name: m[c.lang], color: m.color, points: [], dots: true }));

    const sample = (x: number, y1: number, y2: number) => {
      const m = mat();
      if (m.id === 'spring') kit.spring(ctx, x, y1, x, y2, 16, 16, m.color);
      else if (m.id === 'rubber') { ctx.strokeStyle = m.color; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 4, y1); ctx.lineTo(x - 4, y2); ctx.moveTo(x + 4, y1); ctx.lineTo(x + 4, y2); ctx.stroke(); }
      else kit.line(ctx, x, y1, x, y2, m.color, m.id === 'copper' ? 2.5 : 1.5);
    };
    c.view3d(() => ({ mat: mat(), F, x: shown, res: residual(mat(), Fmax) }));
    c.loop((dt) => {
      const x = extension(mat(), F, Fmax);
      shown += (x - shown) * Math.min(1, dt * 6);
      st.begin();
      kit.box(ctx, 80, 20, 10, H - 40, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 80, 20, 200, 10, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 40, H - 22, 160, 14, '#d5d8de', D.metalDark, 3);
      const X = 230, yEnd = TOP + L0 * PX + shown * PX;
      kit.box(ctx, X - 14, TOP - 12, 28, 10, '#adb5bd', D.metalDark, 2);
      sample(X, TOP - 2, yEnd);
      kit.line(ctx, X, yEnd, X + 50, yEnd, D.red, 2);
      kit.line(ctx, X, yEnd, X, yEnd + 8, D.line, 2);
      if (F > 0) {
        const n = Math.ceil(F);
        for (let i = 0; i < n; i++) kit.box(ctx, X - 20, yEnd + 8 + i * 9, 40, 8, '#9aa1ad', D.metalDark, 2);
        kit.txt(ctx, `${c.n(F, 1)} ${c.t('Н', 'N')}`, X - 36, yEnd + 14, { size: 12, align: 'right', weight: 600 });
      }
      const R0 = TOP + L0 * PX, RX = X + 56;
      const ruler = () => {
        kit.box(ctx, RX - 4, R0 - 12, 44, 30 * PX + 24, '#f3e3b9', D.woodDark, 2);
        kit.scale(ctx, { x: RX, y: R0, from: 0, to: 30, px: PX, minor: 0.1, major: 1, vertical: true, down: true, side: 1, tick: 10, size: 9 });
      };
      kit.box(ctx, RX - 4, R0 - 12, 44, 30 * PX + 24, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: RX, y: R0, from: 0, to: 30, px: PX, minor: 0.5, major: 2, vertical: true, down: true, side: 1, tick: 10, size: 9 });
      kit.inset(ctx, [RX - 30, yEnd - 14, 70, 28], [520, 40, 330, 132], () => { ruler(); kit.line(ctx, X, yEnd, X + 50, yEnd, D.red, 2); }, S.zoom);
      kit.txt(ctx, `${c.t('Серпімділік шегі', 'Elastic limit')}: ${mat().rubber ? '—' : `${c.n(mat().limit, 0)} ${c.t('Н', 'N')}`}`, 685, 210, { size: 13, color: D.mute });
      const r = residual(mat(), Fmax);
      if (F === 0 && r > 0.05) kit.txt(ctx, c.t(`Қалдық ұзару: ${c.n(r, 1)} см`, `Permanent stretch: ${c.n(r, 1)} cm`), 685, 236, { size: 14, weight: 600, color: D.red });
    });
    c.msg.say(c.t('Материалды таңдап, күшті біртіндеп арттырыңыз.', 'Choose a material and increase the force step by step.'));
  },
});
