/** 9.2A-2 Motion in the gravity field: calculate where a ball thrown at an angle lands, place the basket there, launch and measure the range on the tape. */
import * as kit from '../../kit';
import { flightTime, range, position, within } from './physics';
import { mark, readout } from '../_lib/D-mech';
import { zoomScale, panel } from '../_lib/QA-M';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жердің тартылыс өрісінде көкжиекке бұрыш жасай лақтырылған дененің қозғалысын есептеу: ұшу уақыты мен қашықтығын алдын ала есептеп, тәжірибемен тексеру.',
    equipment: ['Бұрышы мен жылдамдығы реттелетін лақтырғыш (баллистикалық тапанша)', 'Биіктігі өзгеретін үстел', 'Өлшеуіш таспа (бөлік құны 0,1 м)', 'Нысана-себет', 'Секундомер'],
    theory: [
      'Ауаның кедергісін ескермесек, дене тек ауырлық күшінің әсерінен $g = 9,81$ м/с² үдеумен қозғалады. Қозғалысты екі қозғалысқа жіктейміз: горизонталь бойымен — бірқалыпты, вертикаль бойымен — бірқалыпты үдемелі: $$x = v_0 "cos" α·t, y = h + v_0 "sin" α·t - {gt^2}/2$$',
      'Дене жерге $y = 0$ болғанда түседі. Ұшу уақыты: $$t = {v_0 "sin" α + √{v_0^2 "sin"^2 α + 2gh}}/g$$ Ұшу қашықтығы: $L = v_0 "cos" α·t$.',
      'Ең үлкен көтерілу биіктігі: $$H = h + {v_0^2 "sin"^2 α}/{2g}$$ Жерден ($h = 0$) лақтырғанда ең алыс ұшу $α = 45°$ кезінде болады, ал биіктіктен лақтырғанда бұл бұрыш $45°$-тан кіші.',
    ],
    steps: [
      'Лақтыру жылдамдығын $v_0$, бұрышын $α$ және үстелдің биіктігін $h$ таңдаңыз.',
      'Формулалар бойынша ұшу уақытын $t$ және қашықтығын $L$ есептеңіз. $L$-ді енгізіңіз: себет сол жерге қойылады.',
      '«Ату» батырмасын басыңыз. Доп түскен жерді ұлғайтқыштағы таспадан оқып, енгізіңіз және кестеге жазыңыз. Себетке тиді ме?',
      'Бұрышты өзгертіп ($v_0$ мен $h$ тұрақты) қайталаңыз. Қай бұрышта қашықтық ең үлкен?',
    ],
    questions: [
      'Неліктен горизонталь бойымен қозғалыс бірқалыпты, ал вертикаль бойымен — үдемелі?',
      '$α$ және $90° - α$ бұрыштарымен жерден лақтырылған доптардың ұшу қашықтықтарын салыстырыңыз.',
      'Биіктіктен лақтырғанда ең алыс ұшатын бұрыш неге $45°$-тан кіші?',
      'Ауаның кедергісі нақты ұшу қашықтығына қалай әсер етеді?',
    ],
  },
  en: {
    aim: 'To calculate the motion of a body thrown at an angle to the horizontal in the Earth’s gravity field: to work out the time and range of flight in advance and to check them by experiment.',
    equipment: ['A launcher with adjustable angle and speed (ballistic pistol)', 'A table of adjustable height', 'A measuring tape (division 0.1 m)', 'A target basket', 'A stopwatch'],
    theory: [
      'If air resistance is neglected, the body moves only under gravity with acceleration $g = 9.81$ m/s². We split the motion into two: horizontally it is uniform, vertically uniformly accelerated: $$x = v_0 "cos" α·t, y = h + v_0 "sin" α·t - {gt^2}/2$$',
      'The body lands when $y = 0$. The time of flight is $$t = {v_0 "sin" α + √{v_0^2 "sin"^2 α + 2gh}}/g$$ and the range is $L = v_0 "cos" α·t$.',
      'The greatest height is $$H = h + {v_0^2 "sin"^2 α}/{2g}$$ Thrown from the ground ($h = 0$) a body flies farthest at $α = 45°$; thrown from a height, the best angle is smaller than $45°$.',
    ],
    steps: [
      'Choose the launch speed $v_0$, the angle $α$ and the height of the table $h$.',
      'Work out the time of flight $t$ and the range $L$ from the formulas. Enter $L$: the basket is placed there.',
      'Press “Launch”. Read where the ball landed on the tape in the magnifier, enter it and record. Did it hit the basket?',
      'Change the angle (keep $v_0$ and $h$) and repeat. At which angle is the range greatest?',
    ],
    questions: [
      'Why is the horizontal motion uniform and the vertical motion accelerated?',
      'Compare the ranges of balls thrown from the ground at angles $α$ and $90° - α$.',
      'Why is the angle of the longest throw from a height smaller than $45°$?',
      'How does air resistance change the real range?',
    ],
  },
};

const W = 900, H = 480, GY = 430, X0 = 80, K = 34;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Үстел үстіндегі лақтырғыш, доптың траекториясы, жердегі өлшеуіш таспа және нысана-себет', v: 'Жылдамдық v₀', a: 'Бұрыш α', h: 'Биіктік h', ms: 'м/с', m: 'м', Lc: 'Есептелген L', Lm: 'Өлшенген L', fire: 'Ату', needC: 'Алдымен ұшу қашықтығын L есептеп енгізіңіз.', needM: 'Таспадан өлшенген L енгізіңіз.', fly: 'Алдымен атып көріңіз.', hit: 'Себетке тиді!', miss: (L: string) => `Себетке тимеді: доп ${L} м жерге түсті.`, ok: 'Дұрыс оқылды!', bad: (L: string) => `Таспадан оқу қате: L = ${L} м.`, zoom: 'Таспа (ұлғайтылған)', given: 'Берілгені', t: 't, с', x: 'x, м', y: 'y, м', col: { n: '№', v: 'v₀, м/с', a: 'α, °', h: 'h, м', c: 'L есеп., м', m: 'L өлш., м', t: 't, с', hit: 'Себет', ch: 'Оқу' }, chart: 'Ұшу қашықтығының лақтыру бұрышына тәуелділігі', start: 'Ұшу қашықтығын есептеп, енгізіңіз де, «Ату» басыңыз.' },
      { scene: 'A launcher on a table, the path of the ball, a measuring tape on the ground and a target basket', v: 'Speed v₀', a: 'Angle α', h: 'Height h', ms: 'm/s', m: 'm', Lc: 'Calculated L', Lm: 'Measured L', fire: 'Launch', needC: 'First work out the range L and enter it.', needM: 'Enter the range L measured on the tape.', fly: 'Launch the ball first.', hit: 'It hit the basket!', miss: (L: string) => `Missed the basket: the ball landed at ${L} m.`, ok: 'Read correctly!', bad: (L: string) => `Wrong tape reading: L = ${L} m.`, zoom: 'Tape (magnified)', given: 'Given', t: 't, s', x: 'x, m', y: 'y, m', col: { n: 'No.', v: 'v₀, m/s', a: 'α, °', h: 'h, m', c: 'L calc., m', m: 'L meas., m', t: 't, s', hit: 'Basket', ch: 'Reading' }, chart: 'Range against launch angle', start: 'Work out the range, enter it and press “Launch”.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let v0 = 8, al = 40, h = 1.5, state: 'ready' | 'fly' | 'landed' = 'ready', t = 0, Lc = 0;
    const reset = () => { state = 'ready'; t = 0; lmE.clear(); curve.points = theory(); chart.draw(); };
    const vS = c.slider({ label: S.v, unit: S.ms, min: 4, max: 12, step: 0.5, value: v0, onInput: (v) => { v0 = v; reset(); } });
    const aS = c.slider({ label: S.a, unit: '°', min: 0, max: 80, step: 5, value: al, onInput: (v) => { al = v; reset(); } });
    const hS = c.slider({ label: S.h, unit: S.m, min: 0, max: 4, step: 0.5, value: h, onInput: (v) => { h = v; reset(); } });
    const lcE = c.entry({ label: S.Lc, unit: S.m });
    const lmE = c.entry({ label: S.Lm, unit: S.m });
    const fireB = c.button(S.fire, () => {
      const L = lcE.read();
      if (L === null || L <= 0) { c.msg.say(S.needC); return; }
      Lc = L; state = 'fly'; t = 0; lmE.clear();
    }, 'pri');
    type Row = { v: number; a: number; h: number; c: number; m: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (state !== 'landed') { c.msg.say(S.fly); return; }
      const m = lmE.read();
      if (m === null) { c.msg.say(S.needM); return; }
      const L = range(v0, al, h), ok = within(m, L, 0.05);
      table.add({ v: v0, a: al, h, c: Lc, m, ok });
      dots.points.push([al, m]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(L, 2)));
      c.result({ v0, angle: al, h, Lcalc: Lc, Lmeas: m, hit: within(Lc, L, 0.15) ? 1 : 0, correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', vS.el, aS.el, hS.el), c.group('', lcE.el, c.acts(fireB), lmE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.v, cell: (r) => c.n(r.v, 1) },
      { head: S.col.a, cell: (r) => String(r.a) },
      { head: S.col.h, cell: (r) => c.n(r.h, 1) },
      { head: S.col.t, cell: (r) => c.n(flightTime(r.v, r.a, r.h), 2) },
      { head: S.col.c, cell: (r) => c.n(r.c, 2) },
      { head: S.col.m, cell: (r) => c.n(r.m, 2) },
      { head: S.col.hit, cell: (r) => mark(within(r.c, range(r.v, r.a, r.h), 0.15)) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('α, °', 'α, °'), yLabel: c.t('L, м', 'L, m'), x: [0, 90], y: [0, 20] });
    const theory = (): [number, number][] => Array.from({ length: 91 }, (_, i) => [i, range(v0, i, h)]);
    const curve = chart.add({ name: '', color: '#adb5bd', points: theory(), dash: [5, 4] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    const tape = () => {
      kit.box(ctx, X0 - 4, GY, 20 * K + 12, 24, '#f6e7a1', '#c9a227', 2);
      kit.scale(ctx, { x: X0, y: GY, from: 0, to: 20, px: K, minor: 0.1, major: 1, side: -1, tick: 11, size: 9 });
    };
    c.view3d(() => ({ v0, al, h, state, t }));
    c.loop((dt) => {
      const T = flightTime(v0, al, h), L = range(v0, al, h);
      if (state === 'fly') { t += dt; if (t >= T) { t = T; state = 'landed'; c.msg.say(within(Lc, L, 0.15) ? S.hit : S.miss(c.n(L, 2))); } }
      const P = (tt: number): [number, number] => { const [x, y] = position(v0, al, h, tt); return [X0 + x * K, GY - y * K]; };
      st.begin();
      ctx.fillStyle = D.sky; ctx.fillRect(0, 0, W, GY);
      ctx.fillStyle = D.grass; ctx.fillRect(0, GY, W, H - GY);
      tape();
      kit.txt(ctx, S.m, X0 + 20 * K + 16, GY + 12, { size: 10, color: D.mute, align: 'left' });
      // table with its height marked, and the launcher with v₀ and α
      const [lx, ly] = [X0, GY - h * K], ar = (al * Math.PI) / 180;
      if (h > 0) {
        kit.box(ctx, X0 - 46, ly, 52, 8, D.wood, D.woodDark, 2); kit.box(ctx, X0 - 40, ly + 8, 6, h * K - 8, D.woodDark, null, 0); kit.box(ctx, X0 - 6, ly + 8, 6, h * K - 8, D.woodDark, null, 0);
        kit.line(ctx, X0 - 60, ly, X0 - 60, GY, D.mute, 1); kit.line(ctx, X0 - 65, ly, X0 - 55, ly, D.mute, 1); kit.line(ctx, X0 - 65, GY, X0 - 55, GY, D.mute, 1);
        kit.txt(ctx, 'h', X0 - 68, (ly + GY) / 2, { size: 13, weight: 600, color: D.mute, align: 'right' });
      }
      ctx.save(); ctx.translate(lx, ly - 6); ctx.rotate(-ar);
      kit.box(ctx, -12, -7, 40, 14, '#495057', D.ink, 3); kit.box(ctx, 24, -8, 6, 16, '#343a40', null, 2); ctx.restore();
      kit.circle(ctx, lx - 4, ly - 4, 7, '#868e96', D.ink, 1);
      if (state === 'ready') {
        kit.line(ctx, lx, ly - 6, lx + 60, ly - 6, D.mute, 1, [3, 3]);
        ctx.strokeStyle = D.orange; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(lx, ly - 6, 44, -ar, 0); ctx.stroke();
        kit.txt(ctx, 'α', lx + 52, ly - 6 - 44 * Math.sin(ar / 2) - 2, { size: 13, weight: 600, color: D.orange, align: 'left' });
        kit.arrow(ctx, lx + 30 * Math.cos(ar), ly - 6 - 30 * Math.sin(ar), lx + (30 + v0 * 6) * Math.cos(ar), ly - 6 - (30 + v0 * 6) * Math.sin(ar), D.ac, 2.5, 9);
        kit.txt(ctx, 'v₀', lx + (36 + v0 * 6) * Math.cos(ar) + 4, ly - 14 - (36 + v0 * 6) * Math.sin(ar), { size: 13, weight: 600, color: D.ac, align: 'left' });
      }
      if (state !== 'ready') {
        for (let s2 = 0.1; s2 < t; s2 += 0.1) kit.circle(ctx, ...P(s2), 2.2, 'rgba(29,43,216,0.45)', null);
        const [bx, by] = P(t);
        kit.circle(ctx, bx, Math.min(by, GY - 5), 5.5, '#f08c00', D.ink, 1);
      }
      // basket at the calculated range
      if (state !== 'ready' && Lc > 0 && Lc <= 21) {
        const bx = X0 + Lc * K;
        ctx.strokeStyle = D.green; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx - 9, GY - 16); ctx.lineTo(bx - 6, GY); ctx.lineTo(bx + 6, GY); ctx.lineTo(bx + 9, GY - 16); ctx.stroke();
        for (const q of [-4, 0, 4]) kit.line(ctx, bx + q, GY - 15, bx + q * 0.7, GY, D.green, 1);
      }
      // the given values and the calculated range
      panel(ctx, 290, 14, 250, 74, S.given);
      kit.txt(ctx, `v₀ = ${c.n(v0, 1)} ${S.ms},  α = ${al}°,  h = ${c.n(h, 1)} ${S.m}`, 302, 44, { size: 13, align: 'left' });
      kit.txt(ctx, `${S.Lc}: ${Lc > 0 && state !== 'ready' ? `${c.n(Lc, 2)} ${S.m}` : '?'}`, 302, 70, { size: 13, weight: 600, align: 'left', color: D.green });
      if (state === 'landed') {
        const lxx = X0 + L * K;
        kit.line(ctx, lxx, GY - 12, lxx, GY + 24, D.red, 1.5);
        zoomScale(ctx, [600, 30, 280, 64], { value: L, span: 2.4, minor: 0.1, major: 1, every: 0.5, fmt: (q) => c.n(q, 1), unit: S.m, label: S.zoom, spot: [lxx - 18, GY - 6, 36, 32], min: 0, max: 20, fill: '#f6e7a1' });
      }
      const [, yy] = position(v0, al, h, t);
      readout(ctx, 770, 120, 110, S.t, c.n(t, 2));
      readout(ctx, 770, 180, 110, S.y, c.n(Math.max(0, state === 'ready' ? h : yy), 2));
    });
    c.msg.say(S.start);
  },
});
