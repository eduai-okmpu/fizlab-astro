/** 10.1B-2 A launcher fires a ball at angle α; read the range on the ground tape and plot L(α), with and without air resistance. */
import * as kit from '../../kit';
import { G, K_AIR, range, fly, rad } from './physics';
import { mark } from '../_lib/D-mech';
import { hTape, infoCard } from '../_lib/QA-G';
import { magnifier } from '../_lib/QA-E';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Көкжиекке бұрыш жасай лақтырылған дененің ұшу қашықтығының лақтыру бұрышына тәуелділігін зерттеу және ең үлкен қашықтық беретін бұрышты табу.',
    equipment: ['Лақтырғыш (бұрышы мен бастапқы жылдамдығы өзгертіледі)', 'Доп', 'Жерге төселген өлшеуіш таспа (бөлік құны $0,5$ м)', 'Транспортир'],
    theory: [
      'Ауа кедергісі болмаса, дене горизонталь бойымен бірқалыпты, ал тік бойымен $g$ үдеумен қозғалады: $$x = v_0 "cos" α · t, y = v_0 "sin" α · t - {gt^2}/2$$',
      'Ұшу уақыты $t = {2v_0 "sin" α}/g$, сондықтан ұшу қашықтығы: $$L = {v_0^2 "sin" 2α}/g$$',
      'Ең үлкен қашықтық $"sin" 2α = 1$, яғни $α = 45°$ болғанда алынады. Қосындысы $90°$ болатын бұрыштар (мысалы, $30°$ пен $60°$) бірдей қашықтық береді.',
      'Ауа кедергісі қашықтықты азайтады, ал ең тиімді бұрыш $45°$-тан кіші болады.',
    ],
    steps: [
      'Бастапқы жылдамдықты $v_0$ таңдап, «Ауа кедергісі жоқ» режимін қалдырыңыз.',
      'Бұрышты $α$ орнатып, «Атқылау» басыңыз. Доптың жерге түскен нүктесін таспадан (ұлғайтқыштан) оқып, $L$ енгізіңіз де, кестеге жазыңыз.',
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

const W = 900, H = 480, X0 = 50, GY = 430, PX = 18, BR = 6, COLORS = ['#2f6fdf', '#e8590c', '#2b8a3e', '#9c36b5', '#0b7285', '#c2255c'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Лақтырғыш, доптың траекториясы және жердегі өлшеуіш таспа', v: 'Бастапқы жылдамдық v₀', ang: 'Лақтыру бұрышы α', air: 'Ауа', airs: ['Ауа кедергісі жоқ', 'Ауа кедергісі бар'], go: 'Атқылау', L: 'Ұшу қашықтығы L', need: 'Атқылап, қашықтықты енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. L = ${v} м.`, zoom: 'Ұлғайтқыш', col: { n: '№', v: 'v₀, м/с', a: 'α, °', air: 'Ауа', L: 'L, м', th: 'v₀²sin2α/g, м', ch: 'Тексеру' }, yes: 'бар', no: 'жоқ', chart: 'Ұшу қашықтығының лақтыру бұрышына тәуелділігі', theory: 'ауасыз (теория)', start: 'Жылдамдық пен бұрышты таңдап, атқылаңыз.', read: 'Доптың түскен жерін таспадан оқыңыз.' },
      { scene: 'A launcher, the path of the ball and a measuring tape on the ground', v: 'Launch speed v₀', ang: 'Launch angle α', air: 'Air', airs: ['No air resistance', 'With air resistance'], go: 'Fire', L: 'Range L', need: 'Fire, then enter the range.', ok: 'Correct!', bad: (v: string) => `Wrong. L = ${v} m.`, zoom: 'Magnifier', col: { n: 'No.', v: 'v₀, m/s', a: 'α, °', air: 'Air', L: 'L, m', th: 'v₀²sin2α/g, m', ch: 'Check' }, yes: 'yes', no: 'no', chart: 'Range against launch angle', theory: 'no air (theory)', start: 'Choose the speed and the angle, then fire.', read: 'Read where the ball landed on the tape.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let v0 = 15, ang = 45, air = 0, tm = 0, flight: ReturnType<typeof fly> | null = null, landed = false;
    const k = () => (air ? K_AIR : 0);
    const back = () => { flight = null; landed = false; tm = 0; lE.clear(); };
    const vS = c.slider({ label: S.v, unit: c.t('м/с', 'm/s'), min: 8, max: 20, step: 1, value: v0, onInput: (q) => { v0 = q; back(); old.length = 0; theoryLine(); } });
    const aS = c.slider({ label: S.ang, unit: '°', min: 10, max: 80, step: 5, value: ang, onInput: (q) => { ang = q; back(); } });
    const airS = c.select<string>({ label: S.air, options: S.airs.map((t, i) => ({ value: String(i), text: t })), value: '0', onChange: (q) => { air = Number(q); back(); old.length = 0; } });
    const goB = c.button(S.go, () => { back(); flight = fly(v0, ang, k()); }, 'pri');
    const lE = c.entry({ label: S.L, unit: c.t('м', 'm') });
    type Row = { v: number; a: number; air: number; L: number; ok: boolean };
    const series = new Map<string, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const L = lE.read();
      if (!landed || !flight || L === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(L - flight.range) <= 0.25 + 1e-9 + kit.slack(flight.range);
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

    // the tape on the ground: 0.5 m divisions, numbers every 5 m (every metre in the magnifier)
    const tape = (k = 1) => hTape(ctx, X0, GY, 0, 46, PX, { minor: 0.5, major: 5, every: k > 1 ? 1 : 5, fmt: (v) => String(v), size: k > 1 ? 15 : 10, k, h: 26 });
    const pos = (t: number): [number, number] => {
      if (!flight) return [0, 0];
      const p = flight.pts; let i = 1;
      while (i < p.length - 1 && p[i][0] < t) i++;
      const [t0, x0, y0] = p[i - 1], [t1, x1, y1] = p[i], f = t1 > t0 ? kit.clamp((t - t0) / (t1 - t0), 0, 1) : 1;
      return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f];
    };
    // earlier shots stay on the picture as faint paths, so that equal ranges at α and 90° − α can be seen
    const old: { pts: [number, number][]; a: number; col: string }[] = [];
    const path = (pts: [number, number][], col: string, w: number, dash?: number[]) => {
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash ?? []); ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(X0 + x * PX, GY - BR - y * PX) : ctx.moveTo(X0 + x * PX, GY - BR - y * PX)));
      ctx.stroke(); ctx.setLineDash([]);
    };
    const keep = () => {
      if (!flight || !landed) return;
      old.push({ pts: flight.pts.filter((_, i) => i % 6 === 0).map((p) => [p[1], p[2]] as [number, number]).concat([[flight.range, 0]]), a: ang, col: COLORS[old.length % COLORS.length] });
      if (old.length > 5) old.shift();
    };
    const ball = (x: number, y: number) => { kit.circle(ctx, x, y, BR, '#f08c00', '#a85d00', 1.2); kit.circle(ctx, x - 2, y - 2, 1.6, 'rgba(255,255,255,0.8)', null); };
    c.view3d(() => ({ v0, ang, air, tm, flight, landed }));
    c.loop((dt) => {
      if (flight && !landed) { tm += dt * 1.2; if (tm >= flight.time) { tm = flight.time; landed = true; keep(); c.msg.say(S.read); } }
      st.begin();
      ctx.fillStyle = D.grass; ctx.fillRect(0, GY, W, H - GY);
      tape();
      kit.txt(ctx, c.t('м', 'm'), X0 - 30, GY + 19, { size: 11, color: D.mute });
      // earlier paths, each with its angle at the top
      for (const o of old) {
        path(o.pts, o.col + '66', 1.5, [5, 4]);
        const top = o.pts.reduce((p, q) => (q[1] > p[1] ? q : p));
        kit.txt(ctx, `${o.a}°`, X0 + top[0] * PX, GY - BR - top[1] * PX - 10, { size: 11, color: o.col });
      }
      // the present flight: dots every 0.1 s, like a flash photograph
      if (flight) {
        ctx.fillStyle = 'rgba(29,43,216,0.45)';
        for (let t = 0; t < tm; t += 0.1) { const [x, y] = pos(t); ctx.beginPath(); ctx.arc(X0 + x * PX, GY - BR - y * PX, 2.4, 0, 7); ctx.fill(); }
      }
      // the launcher on its stand with an angle scale
      const a = rad(ang);
      ctx.strokeStyle = D.rule; ctx.lineWidth = 1;
      for (let d = 0; d <= 90; d += 10) { const t = -rad(d); kit.line(ctx, X0 + 46 * Math.cos(t), GY - BR + 46 * Math.sin(t), X0 + 52 * Math.cos(t), GY - BR + 52 * Math.sin(t), D.mute, 1); }
      ctx.save(); ctx.translate(X0, GY - BR); ctx.rotate(-a); kit.box(ctx, -8, -8, 50, 16, '#495057', D.ink, 3); kit.box(ctx, 34, -9, 10, 18, '#343a40', null, 2); ctx.restore();
      kit.box(ctx, X0 - 14, GY - BR, 28, BR, '#868e96', D.ink, 2);
      kit.circle(ctx, X0, GY - BR, 7, '#adb5bd', D.ink, 1.5);
      ctx.strokeStyle = D.ac; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(X0, GY - BR, 62, -a, 0); ctx.stroke();
      kit.txt(ctx, `α = ${ang}°`, X0 + 74 * Math.cos(a / 2) + 4, GY - BR - 74 * Math.sin(a / 2), { size: 12, color: D.ac, align: 'left', weight: 600 });
      const [bx, by] = flight ? pos(tm) : [0, 0];
      if (flight) ball(X0 + bx * PX, GY - BR - by * PX);
      // magnifier on the landing spot
      const lx = X0 + (flight ? flight.range : range(v0, ang)) * PX;
      magnifier(ctx, [lx - 30, GY - 16, 60, 44], [600, 34, 280, 205], (k) => {
        ctx.fillStyle = D.grass; ctx.fillRect(lx - 40, GY, 80, 50); tape(k);
        if (landed) { ball(lx, GY - BR); kit.line(ctx, lx, GY, lx, GY + 9, D.red, 1.2 / k); }
      }, S.zoom);
      infoCard(ctx, 300, 22, 270, [
        [`v₀ = ${v0} ${c.t('м/с', 'm/s')},  α = ${ang}°`, D.ink, true],
        [`${S.airs[air]},  g = ${c.n(G, 2)} ${c.t('м/с²', 'm/s²')}`, D.mute],
        [c.t('Таспаның бөлік құны 0,5 м', 'Tape division 0.5 m'), D.mute],
      ], { size: 12, gap: 20 });
    });
    c.msg.say(S.start);
  },
});
