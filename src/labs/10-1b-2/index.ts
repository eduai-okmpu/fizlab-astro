/** 10.1B-2 A launcher fires a ball at angle α; read the range on the ground tape and plot L(α), with and without air resistance. */
import * as kit from '../../kit';
import { G, K_AIR, range, maxHeight, fly, rad } from './physics';
import { mark } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Көкжиекке бұрыш жасай лақтырылған дененің ұшу қашықтығының лақтыру бұрышына тәуелділігін зерттеу және ең үлкен қашықтық беретін бұрышты табу.',
    equipment: ['Лақтырғыш (бұрышы мен бастапқы жылдамдығы өзгертіледі)', 'Доп', 'Жерге төселген өлшеуіш лента (бөлік құны $0,5$ м)', 'Транспортир'],
    theory: [
      'Ауа кедергісі болмаса, дене горизонталь бойымен бірқалыпты, ал тік бойымен $g$ үдеумен қозғалады: $$x = v_0 "cos" α · t, y = v_0 "sin" α · t - {gt^2}/2$$',
      'Ұшу уақыты $t = {2v_0 "sin" α}/g$, сондықтан ұшу қашықтығы: $$L = {v_0^2 "sin" 2α}/g$$',
      'Ең үлкен қашықтық $"sin" 2α = 1$, яғни $α = 45°$ болғанда алынады. Қосындысы $90°$ болатын бұрыштар (мысалы, $30°$ пен $60°$) бірдей қашықтық береді.',
      'Ауа кедергісі қашықтықты азайтады, ал ең тиімді бұрыш $45°$-тан кіші болады.',
    ],
    steps: [
      'Бастапқы жылдамдықты $v_0$ таңдап, «Ауа кедергісі жоқ» режимін қалдырыңыз.',
      'Бұрышты $α$ орнатып, «Атқылау» басыңыз. Доптың жерге түскен нүктесін лентадан (ұлғайтқыштан) оқып, $L$ енгізіңіз де, кестеге жазыңыз.',
      'Бұрышты $10°$-тан $80°$-қа дейін өзгертіп, $L(α)$ графигін тұрғызыңыз. Ең үлкен қашықтықты беретін бұрышты табыңыз.',
      'Ауа кедергісін қосып, тәжірибені қайталаңыз. Екі қисықты салыстырыңыз.',
    ],
    questions: [
      'Қандай бұрышта ұшу қашықтығы ең үлкен болды?',
      'Қай бұрыштар жұбы бірдей қашықтық берді? Неге?',
      'Бастапқы жылдамдықты екі есе арттырғанда ұшу қашықтығы қалай өзгереді?',
      'Ауа кедергісі бар кезде ең тиімді бұрыш қалай өзгерді?',
    ],
  },
  en: {
    aim: 'To study how the range of a body launched at an angle to the horizontal depends on the launch angle, and to find the angle that gives the greatest range.',
    equipment: ['A launcher (adjustable angle and launch speed)', 'A ball', 'A measuring tape on the ground (division $0.5$ m)', 'A protractor'],
    theory: [
      'Without air resistance the body moves uniformly along the horizontal and with acceleration $g$ along the vertical: $$x = v_0 "cos" α · t, y = v_0 "sin" α · t - {gt^2}/2$$',
      'The flight time is $t = {2v_0 "sin" α}/g$, so the range is: $$L = {v_0^2 "sin" 2α}/g$$',
      'The range is greatest when $"sin" 2α = 1$, that is at $α = 45°$. Angles that add up to $90°$ (for example $30°$ and $60°$) give the same range.',
      'Air resistance shortens the range, and the best angle becomes smaller than $45°$.',
    ],
    steps: [
      'Choose the launch speed $v_0$ and keep the mode “No air resistance”.',
      'Set the angle $α$ and press “Fire”. Read where the ball lands on the tape (in the magnifier), enter $L$ and record it.',
      'Change the angle from $10°$ to $80°$ and build the graph of $L(α)$. Find the angle of the greatest range.',
      'Switch on air resistance and repeat. Compare the two curves.',
    ],
    questions: [
      'At which angle was the range greatest?',
      'Which pairs of angles gave the same range? Why?',
      'How does the range change when the launch speed is doubled?',
      'How did the best angle change with air resistance?',
    ],
  },
};

const W = 900, H = 480, X0 = 50, GY = 430, PX = 18, COLORS = ['#2f6fdf', '#e8590c', '#2b8a3e', '#9c36b5', '#0b7285', '#c2255c'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Лақтырғыш, доптың траекториясы және жердегі өлшеуіш лента', v: 'Бастапқы жылдамдық v₀', ang: 'Лақтыру бұрышы α', air: 'Ауа', airs: ['Ауа кедергісі жоқ', 'Ауа кедергісі бар'], go: 'Атқылау', L: 'Ұшу қашықтығы L', need: 'Атқылап, қашықтықты енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. L = ${v} м.`, zoom: 'Ұлғайтқыш', col: { n: '№', v: 'v₀, м/с', a: 'α, °', air: 'Ауа', L: 'L, м', th: 'v₀²sin2α/g, м', ch: 'Тексеру' }, yes: 'бар', no: 'жоқ', chart: 'Ұшу қашықтығының лақтыру бұрышына тәуелділігі', theory: 'ауасыз (теория)', start: 'Жылдамдық пен бұрышты таңдап, атқылаңыз.', read: 'Доптың түскен жерін лентадан оқыңыз.' },
      { scene: 'A launcher, the path of the ball and a measuring tape on the ground', v: 'Launch speed v₀', ang: 'Launch angle α', air: 'Air', airs: ['No air resistance', 'With air resistance'], go: 'Fire', L: 'Range L', need: 'Fire, then enter the range.', ok: 'Correct!', bad: (v: string) => `Wrong. L = ${v} m.`, zoom: 'Magnifier', col: { n: 'No.', v: 'v₀, m/s', a: 'α, °', air: 'Air', L: 'L, m', th: 'v₀²sin2α/g, m', ch: 'Check' }, yes: 'yes', no: 'no', chart: 'Range against launch angle', theory: 'no air (theory)', start: 'Choose the speed and the angle, then fire.', read: 'Read where the ball landed on the tape.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let v0 = 15, ang = 45, air = 0, tm = 0, flight: ReturnType<typeof fly> | null = null, landed = false;
    const k = () => (air ? K_AIR : 0);
    const back = () => { flight = null; landed = false; tm = 0; lE.clear(); };
    const vS = c.slider({ label: S.v, unit: c.t('м/с', 'm/s'), min: 8, max: 20, step: 1, value: v0, onInput: (q) => { v0 = q; back(); theoryLine(); } });
    const aS = c.slider({ label: S.ang, unit: '°', min: 10, max: 80, step: 5, value: ang, onInput: (q) => { ang = q; back(); } });
    const airS = c.select<string>({ label: S.air, options: S.airs.map((t, i) => ({ value: String(i), text: t })), value: '0', onChange: (q) => { air = Number(q); back(); } });
    const goB = c.button(S.go, () => { back(); flight = fly(v0, ang, k()); }, 'pri');
    const lE = c.entry({ label: S.L, unit: c.t('м', 'm') });
    type Row = { v: number; a: number; air: number; L: number; ok: boolean };
    const series = new Map<string, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const L = lE.read();
      if (!landed || !flight || L === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(L - flight.range) <= 0.25 + 1e-9;
      table.add({ v: v0, a: ang, air, L, ok });
      const key = `${v0}-${air}`;
      if (!series.has(key)) series.set(key, chart.add({ name: `${v0} ${c.t('м/с', 'm/s')}, ${air ? S.yes : S.no}`, color: COLORS[series.size % COLORS.length], points: [], dots: true }));
      const sr = series.get(key)!; sr.points.push([ang, L]); sr.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(flight.range, 1)));
      c.result({ v0, angle: ang, air, L, correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', vS.el, aS.el, airS.el, c.acts(goB)), c.group('', lE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.v, cell: (r) => c.n(r.v, 0) },
      { head: S.col.a, cell: (r) => c.n(r.a, 0) },
      { head: S.col.air, cell: (r) => (r.air ? S.yes : S.no) },
      { head: S.col.L, cell: (r) => c.n(r.L, 1) },
      { head: S.col.th, cell: (r) => c.n(range(r.v, r.a), 1) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('α, °', 'α, °'), yLabel: c.t('L, м', 'L, m'), x: [0, 90], y: [0, 45], legend: true });
    const th = chart.add({ name: S.theory, color: '#adb5bd', points: [], dash: [5, 4] });
    const theoryLine = () => { th.points = Array.from({ length: 19 }, (_, i) => [i * 5, range(v0, i * 5)] as [number, number]); chart.draw(); };
    theoryLine();

    const tape = () => {
      kit.box(ctx, X0 - 6, GY, 46 * PX + 12, 26, '#fff3bf', '#d9a400', 2);
      for (let i = 0; i <= 92; i++) {
        const x = X0 + i * PX / 2, L = i % 10 === 0 ? 12 : i % 2 === 0 ? 8 : 5;
        kit.line(ctx, x, GY, x, GY + L, D.ink, 0.8);
        if (i % 10 === 0) kit.txt(ctx, String(i / 2), x, GY + 19, { size: 9 });
      }
    };
    const pos = (t: number): [number, number] => {
      if (!flight) return [0, 0];
      const p = flight.pts; let i = 1;
      while (i < p.length - 1 && p[i][0] < t) i++;
      const [t0, x0, y0] = p[i - 1], [t1, x1, y1] = p[i], f = t1 > t0 ? kit.clamp((t - t0) / (t1 - t0), 0, 1) : 1;
      return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f];
    };
    c.loop((dt) => {
      if (flight && !landed) { tm += dt * 1.2; if (tm >= flight.time) { tm = flight.time; landed = true; c.msg.say(S.read); } }
      st.begin();
      ctx.fillStyle = D.grass; ctx.fillRect(0, GY, W, H - GY);
      tape();
      kit.txt(ctx, c.t('м', 'm'), X0 - 26, GY + 19, { size: 10, color: D.mute });
      // path so far
      if (flight) {
        ctx.fillStyle = 'rgba(29,43,216,0.35)';
        for (let t = 0; t < tm; t += 0.08) { const [x, y] = pos(t); ctx.beginPath(); ctx.arc(X0 + x * PX, GY - 6 - y * PX, 2.5, 0, 7); ctx.fill(); }
      }
      // launcher
      const a = rad(ang);
      ctx.save(); ctx.translate(X0, GY - 6); ctx.rotate(-a); kit.box(ctx, -6, -7, 46, 14, '#495057', D.ink, 3); ctx.restore();
      kit.circle(ctx, X0, GY - 6, 10, '#868e96', D.ink, 1.5);
      ctx.strokeStyle = D.ac; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(X0, GY - 6, 58, -a, 0); ctx.stroke();
      kit.txt(ctx, `${ang}°`, X0 + 66 * Math.cos(a / 2) + 6, GY - 6 - 66 * Math.sin(a / 2), { size: 12, color: D.ac, align: 'left' });
      const [bx, by] = flight ? pos(tm) : [0, 0];
      kit.circle(ctx, X0 + bx * PX, GY - 6 - by * PX, 6, '#f08c00', '#a85d00', 1.2);
      if (landed && flight) kit.circle(ctx, X0 + flight.range * PX, GY + 2, 2.5, D.red, null);
      // magnifier on the landing spot
      const lx = X0 + (flight ? flight.range : range(v0, ang)) * PX;
      kit.inset(ctx, [lx - 20, GY - 14, 40, 40], [640, 20, 230, 150], () => { ctx.fillStyle = D.grass; ctx.fillRect(lx - 30, GY, 60, 40); tape(); if (landed) { kit.circle(ctx, lx, GY - 6, 6, '#f08c00', '#a85d00', 1.2); kit.line(ctx, lx, GY, lx, GY + 14, D.red, 0.8); } }, S.zoom);
      kit.txt(ctx, `v₀ = ${v0} ${c.t('м/с', 'm/s')}`, 640, 190, { size: 13, align: 'left' });
      kit.txt(ctx, `H = ${c.n(flight ? Math.max(...flight.pts.map((p) => p[2])) : maxHeight(v0, ang), 1)} ${c.t('м', 'm')}`, 640, 212, { size: 13, align: 'left', color: D.mute });
      kit.txt(ctx, `g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, 640, 234, { size: 13, align: 'left', color: D.mute });
    });
    c.msg.say(S.start);
  },
});
