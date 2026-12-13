/** 9.1A-2 A ball leaves the table edge horizontally: read the range on the floor ruler and find the launch speed. */
import * as kit from '../../kit';
import { MARKS, G, launchSpeed, fallTime, range, speedFrom, position } from './physics';
import { mark } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Горизонталь лақтырылған шариктің қозғалысын зерттеу: ұшу қашықтығын өлшеп, бастапқы жылдамдықты анықтау.',
    equipment: ['Үстел шетіне бекітілген иілген науа', 'Болат шарик', 'Ақ және көшіргі қағаз', 'Өлшеуіш лента', 'Тіктеуіш (отвес)'],
    theory: [
      'Горизонталь лақтырылған дене горизонталь бағытта бірқалыпты, ал тік бағытта еркін түседі: $$x = v_0 t, y = {gt^2}/2$$',
      'Биіктігі $h$ үстелден түсу уақыты бастапқы жылдамдыққа тәуелсіз: $$t = √{{2h}/g}$$',
      'Ұшу қашықтығы $l = v_0 t$, сондықтан бастапқы жылдамдық $$v_0 = l/t = l√{g/{2h}}$$ Траектория — парабола.',
    ],
    steps: [
      'Үстелдің биіктігін $h$ және науадағы жіберу белгісін таңдаңыз.',
      '«Жіберу» батырмасын басыңыз. Шарик көшіргі қағазға із қалдырады.',
      'Тіктеуіштен бастап іздің қашықтығын $l$ еденнің сызғышынан (ұлғайтқышпен) оқып, енгізіңіз.',
      'Кестеде $t$ және $v_0$ есептеледі. Бір белгіден үстел биіктігін өзгертіп, қайталаңыз. График $l(t)$ — түзу, оның еңісі $v_0$-ге тең.',
    ],
    questions: [
      'Үстел биіктігі 4 есе артса, ұшу уақыты мен қашықтығы қалай өзгереді?',
      'Бір белгіден жіберілген шарик үшін $l(t)$ графигі неге түзу болады?',
      'Шарик еденге қандай жылдамдықпен тиеді? Ол неге $v_0$-ден үлкен?',
      'Ауаның кедергісі ұшу қашықтығына қалай әсер етер еді?',
    ],
  },
  en: {
    aim: 'To study a horizontally launched ball: measure how far it flies and find its launch speed.',
    equipment: ['A curved chute fixed at the table edge', 'A steel ball', 'White paper and carbon paper', 'A measuring tape', 'A plumb line'],
    theory: [
      'A horizontally launched body moves steadily sideways and falls freely downwards: $$x = v_0 t, y = {gt^2}/2$$',
      'The time to fall from a table of height $h$ does not depend on the launch speed: $$t = √{{2h}/g}$$',
      'The range is $l = v_0 t$, so the launch speed is $$v_0 = l/t = l√{g/{2h}}$$ The path is a parabola.',
    ],
    steps: [
      'Choose the table height $h$ and the release mark on the chute.',
      'Press "Release". The ball leaves a mark on the carbon paper.',
      'Read the distance $l$ from the plumb line to the mark on the floor ruler (use the magnifier) and enter it.',
      'The table works out $t$ and $v_0$. Keep the mark, change the table height and repeat. The $l(t)$ graph is a straight line with slope $v_0$.',
    ],
    questions: [
      'If the table were 4 times higher, how would the flight time and the range change?',
      'Why is the $l(t)$ graph a straight line for one release mark?',
      'How fast does the ball hit the floor? Why is it faster than $v_0$?',
      'How would air resistance change the range?',
    ],
  },
};

const W = 900, H = 460, PX = 300, FLOOR = 420, EDGE = 220, CR = 100;
const COLORS = ['#2f6fdf', '#2b8a3e', '#e8590c', '#9c36b5', '#0b7285'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Үстел, иілген науа, ұшып бара жатқан шарик және едендегі сызғыш', h: 'Үстел биіктігі h', mk: 'Жіберу белгісі', go: 'Жіберу', l: 'Ұшу қашықтығы l', need: 'Шарикті жіберіп, қашықтықты енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. l = ${v} см.`, zoom: 'Ұлғайтқыш', col: { n: '№', mk: 'Белгі', h: 'h, м', l: 'l, см', t: 't, с', v: 'v₀, м/с', ch: 'Тексеру' }, chart: 'Ұшу қашықтығының ұшу уақытына тәуелділігі', mark: 'белгі', plumb: 'тіктеуіш', start: 'Биіктік пен белгіні таңдап, шарикті жіберіңіз.', read: 'Едендегі ізге дейінгі қашықтықты оқыңыз.' },
      { scene: 'A table, a curved chute, a flying ball and a ruler on the floor', h: 'Table height h', mk: 'Release mark', go: 'Release', l: 'Range l', need: 'Release the ball, then enter the range.', ok: 'Correct!', bad: (v: string) => `Wrong. l = ${v} cm.`, zoom: 'Magnifier', col: { n: 'No.', mk: 'Mark', h: 'h, m', l: 'l, cm', t: 't, s', v: 'v₀, m/s', ch: 'Check' }, chart: 'Range against flight time', mark: 'mark', plumb: 'plumb line', start: 'Choose the height and the mark, then release the ball.', read: 'Read the distance to the mark on the floor.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let h = 0.8, mi = 2, phase = 0, tc = 0, tf = 0;
    const v0 = () => launchSpeed(MARKS[mi]);
    const back = () => { phase = 0; tc = 0; tf = 0; lE.clear(); };
    const hS = c.slider({ label: S.h, unit: c.t('м', 'm'), min: 0.5, max: 1.0, step: 0.05, value: h, digits: 2, onInput: (v) => { h = v; back(); } });
    const mS = c.select<string>({ label: S.mk, options: MARKS.map((_, i) => ({ value: String(i), text: `${i + 1}` })), value: '2', onChange: (v) => { mi = Number(v); back(); } });
    const goB = c.button(S.go, () => { back(); phase = 1; });
    const lE = c.entry({ label: S.l, unit: c.t('см', 'cm') });
    type Row = { mi: number; h: number; l: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const lv = lE.read();
      if (phase !== 3 || lv === null) { c.msg.say(S.need); return; }
      const lt = range(v0(), h) * 100, ok = Math.abs(lv - lt) <= 0.55;
      table.add({ mi, h, l: lv, ok });
      series[mi].points.push([fallTime(h), lv / 100]); series[mi].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(lt, 1)));
      c.result({ mark: mi + 1, h, l_cm: lv, v0: speedFrom(lv / 100, h) });
    }, 'pri');
    c.panel(c.group('', hS.el, mS.el, c.acts(goB)), c.group('', lE.el, c.acts(recB)));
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

    const chute = (th: number): [number, number] => [EDGE - CR * Math.sin(th), FLOOR - h * PX - 8 - CR * (1 - Math.cos(th))];
    const thOf = (hr: number) => Math.acos(1 - (hr * PX) / CR);
    const scene = (top: number) => {
      ctx.fillStyle = '#fff'; ctx.fillRect(EDGE, FLOOR - 10, 320, 10);
      kit.box(ctx, EDGE - 10, FLOOR, 330, 26, '#f3e3b9', D.woodDark, 2);
      for (let i = 0; i <= 100; i++) {
        const x = EDGE + (i / 100) * PX, L = i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 5;
        kit.line(ctx, x, FLOOR, x, FLOOR + L, D.ink, 0.8);
        if (i % 10 === 0) kit.txt(ctx, String(i), x, FLOOR + 19, { size: 9 });
      }
      kit.line(ctx, EDGE, top, EDGE, FLOOR, D.mute, 0.8, [2, 3]);
    };
    c.loop((dt) => {
      const top = FLOOR - h * PX, th0 = thOf(MARKS[mi]);
      if (phase === 1) { tc += dt; if (tc >= 0.6) { phase = 2; tf = 0; } }
      else if (phase === 2) { tf += dt * 0.5; if (tf >= fallTime(h)) { tf = fallTime(h); phase = 3; c.msg.say(S.read); } }
      st.begin();
      kit.box(ctx, 20, FLOOR + 26, W - 40, 12, D.table, null, 0);
      // table
      kit.box(ctx, 30, top, EDGE - 30, 12, D.wood, D.woodDark, 2);
      ctx.fillStyle = D.woodDark; ctx.fillRect(44, top + 12, 12, FLOOR - top - 12); ctx.fillRect(EDGE - 26, top + 12, 12, FLOOR - top - 12);
      // chute and marks
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 4; ctx.beginPath();
      for (let i = 0; i <= 30; i++) { const [x, y] = chute((i / 30) * 1.25); i ? ctx.lineTo(x, y + 10) : ctx.moveTo(x, y + 10); }
      ctx.stroke();
      kit.line(ctx, EDGE - CR * Math.sin(1.25), top - CR * (1 - Math.cos(1.25)) + 2, EDGE - CR * Math.sin(1.25), top, D.metalDark, 3);
      MARKS.forEach((m, i) => { const [x, y] = chute(thOf(m)); kit.line(ctx, x - 6, y + 4, x - 14, y + 2, i === mi ? D.red : D.mute, 2); kit.txt(ctx, String(i + 1), x - 22, y + 1, { size: 10, color: i === mi ? D.red : D.mute }); });
      scene(top);
      kit.txt(ctx, S.plumb, EDGE + 6, top + 26, { size: 10, color: D.mute, align: 'left' });
      // height arrow
      kit.arrow(ctx, 14, top + 20, 14, top, D.ac, 1.5, 7); kit.arrow(ctx, 14, FLOOR - 20, 14, FLOOR, D.ac, 1.5, 7);
      kit.txt(ctx, `h = ${c.n(h, 2)} ${c.t('м', 'm')}`, 28, (top + FLOOR) / 2, { size: 13, align: 'left', bg: 'rgba(255,255,255,0.8)' });
      // the ball
      let bx: number, by: number;
      if (phase === 0) [bx, by] = chute(th0);
      else if (phase === 1) [bx, by] = chute(th0 * (1 - kit.easeInOut(Math.min(1, tc / 0.6))));
      else { const [x, y] = position(v0(), tf); bx = EDGE + x * PX; by = top - 8 + y * PX; }
      if (phase >= 2) {
        ctx.fillStyle = 'rgba(29,43,216,0.35)';
        for (let k = 0.04; k < tf; k += 0.04) { const [x, y] = position(v0(), k); ctx.beginPath(); ctx.arc(EDGE + x * PX, top - 8 + y * PX, 4, 0, 7); ctx.fill(); }
      }
      if (phase === 3) { kit.circle(ctx, bx, FLOOR - 2, 3, D.ink, null); by = Math.min(by, FLOOR - 8); }
      kit.circle(ctx, bx, by, 8, '#b8bec8', D.metalDark, 1.5);
      // magnifier on the landing area
      const lx = EDGE + range(v0(), h) * PX;
      kit.inset(ctx, [lx - 25, FLOOR - 14, 50, 40], [600, 30, 270, 216], () => { scene(top); if (phase === 3) kit.circle(ctx, lx, FLOOR - 2, 3, D.ink, null); }, S.zoom);
      kit.txt(ctx, `g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, 600, 270, { size: 13, align: 'left', color: D.mute });
    });
    c.msg.say(S.start);
  },
});
