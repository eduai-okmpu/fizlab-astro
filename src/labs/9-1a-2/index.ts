/** 9.1A-2 A ball leaves the table edge horizontally: read the height on the upright tape and the range on the floor ruler, find the launch speed. */
import * as kit from '../../kit';
import { MARKS, G, launchSpeed, fallTime, range, speedFrom, position } from './physics';
import { mark } from '../_lib/D-mech';
import { magnifier } from '../_lib/QA-E';
import { tape, withinHalf, panel } from '../_lib/QA-L';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Горизонталь лақтырылған шариктің қозғалысын зерттеу: үстелдің биіктігі мен ұшу қашықтығын өлшеп, бастапқы жылдамдықты анықтау.',
    equipment: ['Үстел шетіне бекітілген иілген науа', 'Болат шарик', 'Ақ қағаз және көшіргі қағаз', 'Өлшеуіш лента және сызғыш', 'Тіктеуіш (отвес)'],
    theory: [
      'Горизонталь лақтырылған дене горизонталь бағытта бірқалыпты қозғалады, ал тік бағытта еркін түседі: $$x = v_0 t,  y = {gt^2}/2$$',
      'Биіктігі $h$ үстелден түсу уақыты бастапқы жылдамдыққа тәуелсіз: $$t = √{{2h}/g}$$',
      'Ұшу қашықтығы $l = v_0 t$, сондықтан бастапқы жылдамдық $$v_0 = l/t = l√{g/{2h}}$$ Дененің траекториясы — парабола.',
    ],
    steps: [
      'Үстелдің биіктігін және науадағы жіберу белгісін таңдаңыз. Тік лентадан үстел бетінің биіктігін $h$ (см) оқыңыз.',
      '«Жіберу» батырмасын басыңыз. Шарик еденге түсіп, көшіргі қағаз ақ қағазға із қалдырады.',
      'Ұлғайтқышта тіктеуіштің табанынан (сызғыштың нөлі) іздің ортасына дейінгі қашықтықты $l$ (см) оқыңыз.',
      '$h$ мен $l$ мәндерін енгізіп, кестеге жазыңыз. Кестеде $t = √{{2h}/g}$ және $v_0 = l/t$ есептеледі.',
      'Бір белгіден үстел биіктігін өзгертіп, кемінде төрт рет өлшеңіз. $l(t)$ графигі — түзу, оның еңісі $v_0$-ге тең. Басқа белгімен қайталаңыз.',
    ],
    questions: [
      'Бір белгіден жіберілген шарик үшін әр түрлі биіктіктерде алынған $v_0$ мәндері бірдей ме? Неге?',
      'Бір белгіден $h = 50$ см және $h = 100$ см биіктіктерде өлшеңіз. Биіктік 2 есе артқанда ұшу уақыты мен қашықтығы қанша есе өзгерді? Неге 2 есе емес?',
      'Стробоскоп нүктелерінің горизонталь және тік проекцияларының арақашықтықтары қалай өзгереді? Бұл қандай қозғалыстарды көрсетеді?',
      'Ауаның кедергісі ұшу қашықтығына қалай әсер етер еді?',
    ],
  },
  en: {
    aim: 'To study a horizontally launched ball: measure the table height and how far the ball flies, and find its launch speed.',
    equipment: ['A curved chute fixed at the table edge', 'A steel ball', 'White paper and carbon paper', 'A measuring tape and a ruler', 'A plumb line'],
    theory: [
      'A horizontally launched body moves steadily sideways and falls freely downwards: $$x = v_0 t,  y = {gt^2}/2$$',
      'The time to fall from a table of height $h$ does not depend on the launch speed: $$t = √{{2h}/g}$$',
      'The range is $l = v_0 t$, so the launch speed is $$v_0 = l/t = l√{g/{2h}}$$ The path of the body is a parabola.',
    ],
    steps: [
      'Choose the table height and the release mark on the chute. Read the height $h$ (cm) of the table top on the upright tape.',
      'Press "Release". The ball hits the floor and the carbon paper leaves a mark on the white paper.',
      'In the magnifier, read the distance $l$ (cm) from the foot of the plumb line (the zero of the ruler) to the centre of the mark.',
      'Enter $h$ and $l$ and record them. The table works out $t = √{{2h}/g}$ and $v_0 = l/t$.',
      'Keep the mark, change the table height and measure at least four times. The $l(t)$ graph is a straight line with slope $v_0$. Repeat with another mark.',
    ],
    questions: [
      'Are the values of $v_0$ for one release mark and different heights the same? Why?',
      'For one mark, measure at $h = 50$ cm and $h = 100$ cm. When the height doubles, by how many times do the flight time and the range change? Why not 2 times?',
      'How do the gaps between the horizontal and the vertical projections of the strobe dots change? What kinds of motion do they show?',
      'How would air resistance change the range?',
    ],
  },
};

const W = 900, H = 450, PX = 3, FLOOR = 392, EDGE = 250, CR = 100, R = 5, DT = 0.04;
const COLORS = ['#2f6fdf', '#2b8a3e', '#e8590c', '#9c36b5', '#0b7285'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Үстел, иілген науа, ұшып бара жатқан шарик, тік лента, тіктеуіш және едендегі сызғыш', h: 'Үстел биіктігі', mk: 'Жіберу белгісі', go: 'Жіберу', hE: 'Биіктік h', l: 'Ұшу қашықтығы l', need: 'Шарикті жіберіп, h пен l мәндерін енгізіңіз.', ok: (v: string) => `Дұрыс! v₀ = ${v} м/с.`, bad: (h: string, l: string) => `Қате. h = ${h} см, l ≈ ${l} см.`, zoom: 'Ұлғайтқыш: едендегі із және сызғыш, см', col: { n: '№', mk: 'Белгі', h: 'h, м', l: 'l, см', t: 't, с', v: 'v₀, м/с', ch: 'Тексеру' }, chart: 'Ұшу қашықтығының ұшу уақытына тәуелділігі', mark: 'белгі', plumb: 'тіктеуіш', start: 'Биіктік пен белгіні таңдап, шарикті жіберіңіз.', read: 'Едендегі ізге дейінгі қашықтықты оқыңыз.', info: 'Ұшу баяулатып көрсетілген (×0,5).', strobe: 'шариктің әр 0,04 с сайынғы орны', proj: 'проекциялары', tapeL: 'лента, см', paper: 'қағаз' },
      { scene: 'A table, a curved chute, a flying ball, an upright tape, a plumb line and a ruler on the floor', h: 'Table height', mk: 'Release mark', go: 'Release', hE: 'Height h', l: 'Range l', need: 'Release the ball, then enter h and l.', ok: (v: string) => `Correct! v₀ = ${v} m/s.`, bad: (h: string, l: string) => `Wrong. h = ${h} cm, l ≈ ${l} cm.`, zoom: 'Magnifier: the mark on the floor and the ruler, cm', col: { n: 'No.', mk: 'Mark', h: 'h, m', l: 'l, cm', t: 't, s', v: 'v₀, m/s', ch: 'Check' }, chart: 'Range against flight time', mark: 'mark', plumb: 'plumb line', start: 'Choose the height and the mark, then release the ball.', read: 'Read the distance to the mark on the floor.', info: 'The flight is shown in slow motion (×0.5).', strobe: 'the ball every 0.04 s', proj: 'its projections', tapeL: 'tape, cm', paper: 'paper' },
    );
    const cm = c.t('см', 'cm');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let hCm = 80, mi = 2, phase = 0, tc = 0, tf = 0;
    const h = () => hCm / 100, v0 = () => launchSpeed(MARKS[mi]);
    const back = () => { phase = 0; tc = 0; tf = 0; hE.clear(); lE.clear(); };
    const hS = c.slider({ label: S.h, unit: cm, min: 50, max: 100, step: 5, value: hCm, onInput: (v) => { hCm = v; back(); } });
    const mS = c.select<string>({ label: S.mk, options: MARKS.map((_, i) => ({ value: String(i), text: `${i + 1}` })), value: '2', onChange: (v) => { mi = Number(v); back(); } });
    const goB = c.button(S.go, () => { back(); phase = 1; });
    const hE = c.entry({ label: S.hE, unit: cm });
    const lE = c.entry({ label: S.l, unit: cm });
    type Row = { mi: number; h: number; l: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const hv = hE.read(), lv = lE.read();
      if (phase !== 3 || hv === null || lv === null || hv <= 0) { c.msg.say(S.need); return; }
      const lt = range(v0(), h()) * 100, ok = withinHalf(hv, hCm, 1) && withinHalf(lv, lt, 1);
      table.add({ mi, h: hv / 100, l: lv, ok });
      series[mi].points.push([fallTime(hv / 100), lv / 100]); series[mi].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(speedFrom(lv / 100, hv / 100), 2)) : S.bad(String(hCm), c.n(lt, 1)));
      c.result({ mark: mi + 1, h_m: hv / 100, l_cm: lv, v0: Number(speedFrom(lv / 100, hv / 100).toFixed(3)) });
    }, 'pri');
    c.panel(c.group('', hS.el, mS.el, c.acts(goB)), c.group('', hE.el, lE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.mk, cell: (r) => String(r.mi + 1) },
      { head: S.col.h, cell: (r) => c.n(r.h, 2) },
      { head: S.col.l, cell: (r) => c.n(r.l, 1) },
      { head: S.col.t, cell: (r) => c.n(fallTime(r.h), 3) },
      { head: S.col.v, cell: (r) => c.n(speedFrom(r.l / 100, r.h), 2) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('t, с', 't, s'), yLabel: c.t('l, м', 'l, m'), x: [0, 0.5], y: [0, 0.9], legend: true });
    const series = MARKS.map((_, i) => chart.add({ name: `${S.mark} ${i + 1}`, color: COLORS[i], points: [], dots: true }));

    // the floor seen from slightly above: a strip of paper with the mark, and the ruler with its zero under the plumb line
    const floor = (k: number, landed: boolean, lx: number) => {
      ctx.fillStyle = '#efe6d2'; ctx.fillRect(0, FLOOR, W, 46);
      kit.line(ctx, 0, FLOOR, W, FLOOR, D.woodDark, 1.2 / k);
      ctx.fillStyle = '#fff'; ctx.fillRect(EDGE + 30, FLOOR + 3, 260, 13);
      ctx.strokeStyle = D.rule; ctx.lineWidth = 1 / k; ctx.strokeRect(EDGE + 30, FLOOR + 3, 260, 13);
      const y0 = FLOOR + 17;
      ctx.fillStyle = '#f6e7b4'; ctx.fillRect(EDGE - 8, y0, 316, 22);
      ctx.strokeStyle = '#b49a55'; ctx.strokeRect(EDGE - 8, y0, 316, 22);
      for (let i = 0; i <= 100; i++) {
        const x = EDGE + i * PX, L = i % 10 === 0 ? 10 : i % 5 === 0 ? 7 : 4;
        kit.line(ctx, x, y0, x, y0 + L, D.ink, (i % 10 === 0 ? 1 : 0.7) / k);
        if (k > 2 ? i % 5 === 0 : i % 10 === 0) kit.txt(ctx, String(i), x, y0 + 16, { size: k > 2 ? 2.6 : 9 });
      }
      if (landed) { kit.circle(ctx, lx, FLOOR + 13, 1.5, '#2b2f36', null); kit.circle(ctx, lx, FLOOR + 13, 2.4, 'rgba(43,47,54,0.25)', null); }
    };
    const chute = (th: number, top: number): [number, number] => [EDGE - CR * Math.sin(th), top - CR * (1 - Math.cos(th))];
    const thOf = (hr: number) => Math.acos(1 - (hr * PX * 100) / CR);
    // the ball's centre on the chute: the chute point moved R towards the circle's centre
    const ballOn = (th: number, top: number): [number, number] => { const [x, y] = chute(th, top); return [x + R * Math.sin(th), y - R * Math.cos(th)]; };

    c.view3d(() => ({ h: h(), hr: MARKS[mi], v0: v0(), phase, tc, tf }));
    c.loop((dt) => {
      const top = FLOOR - hCm * PX, th0 = thOf(MARKS[mi]), T = fallTime(h());
      if (phase === 1) { tc += dt; if (tc >= 0.6) { phase = 2; tf = 0; } }
      else if (phase === 2) { tf += dt * 0.5; if (tf >= T) { tf = T; phase = 3; c.msg.say(S.read); } }
      st.begin();
      const lx = EDGE + range(v0(), h()) * PX * 100;
      floor(1, phase === 3, lx);
      // upright tape from the floor, and the table top level carried to it
      tape(ctx, 22, FLOOR, -Math.PI / 2, 110, PX, { every: 10, h: 16, size: 8, fmt: (v) => String(Math.round(v)) });
      kit.txt(ctx, S.tapeL, 30, FLOOR - 110 * PX - 12, { size: 11, color: D.mute });
      kit.line(ctx, 38, top, 44, top, D.ac, 1.2, [3, 2]);
      // the table
      kit.box(ctx, 44, top, EDGE - 44, 12, D.wood, D.woodDark, 2);
      ctx.fillStyle = D.woodDark; ctx.fillRect(58, top + 12, 12, FLOOR - top - 12); ctx.fillRect(EDGE - 28, top + 12, 12, FLOOR - top - 12);
      // the curved chute on its wooden support, with the release marks
      const thMax = 1.2, [xe, ye] = chute(thMax, top);
      ctx.fillStyle = '#e4d3b0'; ctx.beginPath(); ctx.moveTo(xe, top);
      for (let i = 0; i <= 30; i++) { const [x, y] = chute(thMax * (1 - i / 30), top); ctx.lineTo(x, y + 3); }
      ctx.lineTo(EDGE, top); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 4; ctx.beginPath();
      for (let i = 0; i <= 30; i++) { const [x, y] = chute((i / 30) * thMax, top); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke();
      kit.line(ctx, xe, ye, xe, top, D.woodDark, 3);
      MARKS.forEach((m, i) => { const [x, y] = chute(thOf(m), top); kit.line(ctx, x - 3, y - 2, x - 10, y - 4, i === mi ? D.red : D.mute, 2); kit.txt(ctx, String(i + 1), x - 17, y - 6, { size: 11, color: i === mi ? D.red : D.mute, weight: i === mi ? 700 : 400 }); });
      // the plumb line from the table edge
      kit.line(ctx, EDGE, top + 12, EDGE, FLOOR - 9, '#888', 1);
      ctx.fillStyle = D.metalDark; ctx.beginPath(); ctx.moveTo(EDGE - 4, FLOOR - 10); ctx.lineTo(EDGE + 4, FLOOR - 10); ctx.lineTo(EDGE, FLOOR - 2); ctx.closePath(); ctx.fill();
      kit.txt(ctx, S.plumb, EDGE + 7, FLOOR - 22, { size: 11, color: D.mute, align: 'left' });
      // strobe dots of the flight and their projections on the launch level and on the plumb line
      const y0 = top - R;
      if (phase >= 2) {
        kit.line(ctx, EDGE, y0, Math.max(EDGE + 40, lx + 16), y0, '#9aa3b5', 1, [4, 4]);
        for (let k = 1; k * DT <= tf + 1e-9; k++) {
          const [x, y] = position(v0(), k * DT), X = EDGE + x * PX * 100, Y = y0 + y * PX * 100;
          kit.circle(ctx, X, Y, 3.2, 'rgba(29,43,216,0.35)', null);
          kit.line(ctx, X, y0 - 4, X, y0 + 4, D.ac, 1.2);
          kit.line(ctx, EDGE - 4, Y, EDGE + 4, Y, D.ac, 1.2);
        }
      }
      // the ball
      if (phase < 3) {
        let bx: number, by: number;
        if (phase === 0) [bx, by] = ballOn(th0, top);
        else if (phase === 1) [bx, by] = ballOn(th0 * (1 - kit.easeInOut(Math.min(1, tc / 0.6))), top);
        else { const [x, y] = position(v0(), tf); bx = EDGE + x * PX * 100; by = y0 + y * PX * 100; }
        kit.circle(ctx, bx, by, R, '#b8bec8', D.metalDark, 1.3);
      }
      // magnifier on the landing area, notes
      magnifier(ctx, [lx - 25, FLOOR + 2, 50, 34], [600, 30, 280, 120], (k) => floor(k, phase === 3, lx), S.zoom);
      panel(ctx, 600, 166, 280, 104);
      kit.txt(ctx, `g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, 614, 186, { size: 13, align: 'left' });
      kit.txt(ctx, S.info, 614, 208, { size: 12, align: 'left', color: D.mute });
      kit.circle(ctx, 619, 230, 3.2, 'rgba(29,43,216,0.35)', null);
      kit.txt(ctx, S.strobe, 630, 230, { size: 12, align: 'left', color: D.mute });
      kit.line(ctx, 619, 246, 619, 256, D.ac, 1.4);
      kit.txt(ctx, S.proj, 630, 251, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(S.start);
  },
});
