/** 9.2A-7 Weight in a lift: a body on a dial spring balance in a moving lift; read the weight P in each kind of motion and check P = m(g + a); in free fall P = 0. */
import * as kit from '../../kit';
import { G, PHASES, weight, overload, phaseAccel } from './physics';
import { mark, readout, dial, person, plot } from '../_lib/D-mech';
import { dialFace } from '../_lib/QA-M';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Үдеумен қозғалатын лифтідегі дененің салмағының өзгерісін зерттеу, асқын салмақ пен салмақсыздық құбылыстарын түсіндіру.',
    equipment: ['Лифт кабинасы (модель)', 'Кабина төбесіне ілінген циферблатты динамометр (0–60 Н, бөлік құны 1 Н)', 'Массасы 2, 3, 4 кг жүктер', 'Лифт үдеуін көрсететін датчик'],
    theory: [
      'Салмақ $P$ — дененің тірекке немесе аспаға әсер ететін күші. Ньютонның үшінші заңы бойынша ол динамометрдің денеге әсер ететін серпімділік күшіне тең. Тыныштықта $P = mg$.',
      'Лифт жоғары қарай $a$ үдеумен қозғалса (жоғары жылдамдайды немесе төмен тежеледі), Ньютонның екінші заңы бойынша $N - mg = ma$, сондықтан $$P = m(g + a)$$ — асқын салмақ. Төмен қарай үдеумен қозғалса (төмен жылдамдайды немесе жоғары тежеледі) $$P = m(g - a)$$ — салмақ азаяды.',
      'Асқын салмақ коэффициенті: $$n = P/{mg} = {g + a}/g$$ Лифт бірқалыпты қозғалса, $a = 0$ және салмақ тыныштықтағыдай.',
      'Еркін түскенде $a = g$ төмен, сондықтан $P = 0$ — салмақсыздық. Ауырлық күші жойылмайды, бірақ дене тірекке қысым түсірмейді. Ғарышкерлер орбитада үнемі осындай күйде болады.',
    ],
    steps: [
      'Жүктің массасын $m$ және лифт үдеуінің модулін $a$ таңдаңыз. «Тыныштықта» режимінде динамометрдің көрсетуін оқып, $P = mg$ екенін тексеріңіз.',
      'Лифт қозғалысының түрлерін кезекпен таңдаңыз. Әрқайсысында ұлғайтқыштан динамометрдің көрсетуін $P$ (Н) оқып, енгізіңіз және кестеге жазыңыз.',
      'Кестеде өлшенген $P$-ны $m(g + a)$ мәнімен салыстырыңыз ($a$ жоғары бағытталса оң).',
      '«Еркін түсу» режимін таңдап, салмақсыздықты бақылаңыз.',
    ],
    questions: [
      'Лифт қозғалысының қай түрлерінде салмақ артады, қайсысында азаяды? Неге бірқалыпты қозғалыста өзгермейді?',
      'Массасы $60$ кг адам $2$ м/с² үдеумен жоғары көтеріле бастаған лифтіде таразыда қандай салмақ көрсетеді?',
      'Салмақсыздық кезінде ауырлық күші жойыла ма? Түсіндіріңіз.',
      'Неліктен ғарыш кемесі ұшқанда ғарышкерлер асқын салмақты сезінеді?',
    ],
  },
  en: {
    aim: 'To study how the weight of a body changes in an accelerating lift and to explain overload and weightlessness.',
    equipment: ['A lift cabin (model)', 'A dial spring balance hanging from the ceiling of the cabin (0–60 N, division 1 N)', 'Masses of 2, 3 and 4 kg', 'A sensor showing the acceleration of the lift'],
    theory: [
      'Weight $P$ is the force with which a body presses on its support or pulls on its hanger. By Newton’s third law it equals the elastic force of the balance on the body. At rest $P = mg$.',
      'If the lift accelerates upward with $a$ (speeding up going up or slowing down going down), Newton’s second law gives $N - mg = ma$, so $$P = m(g + a)$$ which is overload. If it accelerates downward (speeding up going down or slowing down going up), $$P = m(g - a)$$ and the weight is smaller.',
      'The overload factor is $$n = P/{mg} = {g + a}/g$$ When the lift moves at a steady speed, $a = 0$ and the weight is the same as at rest.',
      'In free fall $a = g$ downward, so $P = 0$: weightlessness. Gravity does not vanish, but the body no longer presses on its support. Astronauts in orbit are in this state all the time.',
    ],
    steps: [
      'Choose the mass $m$ and the size of the lift’s acceleration $a$. In “At rest” read the balance and check that $P = mg$.',
      'Choose the kinds of motion of the lift one after another. In each, read the balance $P$ (N) in the magnifier, enter it and record.',
      'Compare the measured $P$ with $m(g + a)$ in the table ($a$ is positive when it points upward).',
      'Choose “Free fall” and watch weightlessness.',
    ],
    questions: [
      'In which kinds of motion of the lift does the weight increase, and in which does it decrease? Why does it not change at a steady speed?',
      'What weight does a $60$ kg person show on scales in a lift that starts going up with an acceleration of $2$ m/s²?',
      'Does gravity disappear in weightlessness? Explain.',
      'Why do astronauts feel overload when a spacecraft takes off?',
    ],
  },
};

const W = 900, H = 470, CX0 = 80, CW = 260, CT = 110, CB = 420, DX = 200, DY = 185, DR = 55, PXM = 30;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Лифт кабинасы: төбеге ілінген циферблатты динамометр мен жүк, адам, лифт шахтасының қабаттары', ph: 'Лифт қозғалысы', a: 'Үдеу модулі a', ms2: 'м/с²', m: 'Жүк массасы', kg: 'кг', P: 'Салмақ P', N: 'Н', need: 'P мәнін енгізіңіз.', ok: 'Дұрыс оқылды!', bad: (p: string) => `Қате. P = ${p} Н.`, zoom: 'Динамометр (ұлғайтылған)', Fel: 'Fсерп', tx: 't, с', py: 'P, Н', v: 'Жылдамдық v, м/с', acc: 'Лифт үдеуі a, м/с²', up: 'жоғары +', floor: 'қабат', wl: 'Салмақсыздық!', col: { n: '№', p: 'Қозғалыс', m: 'm, кг', a: 'a, м/с²', P: 'P, Н', th: 'm(g + a), Н', k: 'n = P/mg', ch: 'Тексеру' }, chart: 'Салмақтың лифт үдеуіне тәуелділігі', start: 'Қозғалыс түрін таңдап, динамометрдің көрсетуін оқыңыз.' },
      { scene: 'A lift cabin: a dial spring balance with a mass hanging from the ceiling, a person, and the floors of the lift shaft', ph: 'Lift motion', a: 'Acceleration size a', ms2: 'm/s²', m: 'Mass', kg: 'kg', P: 'Weight P', N: 'N', need: 'Enter P.', ok: 'Read correctly!', bad: (p: string) => `Wrong. P = ${p} N.`, zoom: 'Spring balance (magnified)', Fel: 'Fel', tx: 't, s', py: 'P, N', v: 'Speed v, m/s', acc: 'Lift acceleration a, m/s²', up: 'up +', floor: 'floor', wl: 'Weightlessness!', col: { n: 'No.', p: 'Motion', m: 'm, kg', a: 'a, m/s²', P: 'P, N', th: 'm(g + a), N', k: 'n = P/mg', ch: 'Check' }, chart: 'Weight against the acceleration of the lift', start: 'Choose a kind of motion and read the spring balance.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 0, a0 = 2, m = 3, sp = 0, pos = 0, tt = 0;
    const hist: [number, number][] = [];
    let clock = 0;
    const ph = () => PHASES[pi], acc = () => phaseAccel(ph().id, a0);
    const startSpeed = () => (ph().v === 0 ? 0 : ph().a === 0 ? 2 : ph().a * ph().v > 0 ? 0 : 4);
    const pS = c.select<string>({ label: S.ph, options: PHASES.map((p, i) => ({ value: String(i), text: p[c.lang] })), value: '0', onChange: (v) => { pi = Number(v); sp = startSpeed(); tt = 0; pE.clear(); } });
    const aS = c.slider({ label: S.a, unit: S.ms2, min: 0.5, max: 5, step: 0.5, value: a0, onInput: (v) => { a0 = v; pE.clear(); } });
    const mS = c.select<string>({ label: S.m, options: [2, 3, 4].map((x) => ({ value: String(x), text: `${x} ${S.kg}` })), value: '3', onChange: (v) => { m = Number(v); pE.clear(); line.points = theory(); chart.draw(); } });
    const pE = c.entry({ label: S.P, unit: S.N });
    type Row = { p: number; m: number; a: number; P: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const P = pE.read();
      if (P === null || P < 0) { c.msg.say(S.need); return; }
      const a = acc(), Pt = weight(m, a), ok = Math.abs(P - Pt) <= 0.5 + 1e-9 + kit.slack(Pt);
      table.add({ p: pi, m, a, P, ok });
      dots.points.push([a, P]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(Pt, 1)));
      c.result({ motion: ph().id, m, a, P, overload: overload(a), correct: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', pS.el, aS.el, mS.el), c.group('', pE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => PHASES[r.p][c.lang] },
      { head: S.col.m, cell: (r) => String(r.m) },
      { head: S.col.a, cell: (r) => c.n(r.a, 2) },
      { head: S.col.P, cell: (r) => c.n(r.P, 1) },
      { head: S.col.th, cell: (r) => c.n(weight(r.m, r.a), 1) },
      { head: S.col.k, cell: (r) => c.n(r.P / (r.m * G), 2) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('a, м/с²', 'a, m/s²'), yLabel: c.t('P, Н', 'P, N'), x: [-10, 5], y: [0, 60] });
    const theory = (): [number, number][] => [[-G, 0], [5, weight(m, 5)]];
    const line = chart.add({ name: '', color: '#adb5bd', points: theory(), dash: [5, 4] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    const face = (P: number) => dial(ctx, DX, DY, DR, P, 60, 1, 10, S.N, (v) => String(v));
    c.view3d(() => ({ ph: ph(), a: acc(), m, sp, pos, tt }));
    c.loop((dt) => {
      const p = ph(), a = acc(), P = weight(m, a), free = p.id === 'free';
      tt += dt; clock += dt;
      if (p.v !== 0) {
        sp += Math.abs(a) * dt * (p.a * p.v > 0 || free ? 1 : p.a === 0 ? 0 : -1);
        if (sp > (free ? 12 : 4) || sp < 0) sp = startSpeed();
      }
      const v = p.v * sp;
      pos += v * dt;
      st.begin();
      // the shaft with floors scrolling past
      ctx.fillStyle = '#e9ecef'; ctx.fillRect(CX0 - 30, 0, CW + 60, H);
      ctx.save(); ctx.beginPath(); ctx.rect(CX0 - 30, 0, CW + 60, H); ctx.clip();
      for (let k = Math.floor((pos * PXM - 400) / 90); k <= Math.ceil((pos * PXM + 500) / 90); k++) {
        const y = CB + pos * PXM - k * 90;
        if (y < -10 || y > H + 10) continue;
        kit.line(ctx, CX0 - 30, y, CX0 - 2, y, D.metalDark, 2); kit.line(ctx, CX0 + CW + 2, y, CX0 + CW + 30, y, D.metalDark, 2);
        kit.txt(ctx, String(((k % 30) + 30) % 30 + 1), CX0 - 16, y - 10, { size: 10, color: D.mute });
      }
      ctx.restore();
      kit.line(ctx, CX0 + CW / 2, 0, CX0 + CW / 2, CT, free ? 'rgba(61,64,72,0.2)' : D.line, 2, free ? [4, 6] : undefined);
      // cabin
      kit.box(ctx, CX0, CT, CW, CB - CT, '#f8f9fa', D.line, 4);
      kit.box(ctx, CX0, CB, CW, 10, D.metal, D.metalDark, 2);
      kit.line(ctx, DX, CT, DX, DY - DR - 6, D.metalDark, 3);
      face(P);
      const hy = DY + DR + 6, float = free ? 10 * Math.sin(tt * 2) + 14 : 0;
      kit.line(ctx, DX, hy, DX, hy + 8, D.metalDark, 2);
      const by = kit.weight(ctx, DX, hy + 4, `${m} ${S.kg}`, 34, 46);
      // forces on the mass: gravity down from its centre, the balance pulls up at the hook
      const bc = (hy + 12 + by) / 2;
      kit.arrow(ctx, DX + 26, bc, DX + 26, bc + m * G * 1.1, D.ac, 2.5, 9);
      kit.txt(ctx, 'mg', DX + 32, bc + m * G * 1.1 - 4, { size: 12, color: D.ac, align: 'left', weight: 700 });
      if (P > 0.2) { kit.arrow(ctx, DX - 26, bc, DX - 26, bc - P * 1.1, D.red, 2.5, 9); kit.txt(ctx, S.Fel, DX - 32, bc - P * 1.1 + 8, { size: 12, color: D.red, align: 'right', weight: 700 }); }
      person(ctx, CX0 + CW - 50, CB - float, 118, '#4a6fa5', -1);
      if (free) kit.txt(ctx, S.wl, CX0 + 90, CB - 40, { size: 15, weight: 700, color: D.red, bg: 'rgba(255,255,255,0.85)' });
      kit.box(ctx, DX - DR - 10, DY - DR - 10, 2 * DR + 20, 2 * DR + 20, 'rgba(0,0,0,0)', 'rgba(29,43,216,0.5)', 2);
      // the same dial, magnified
      kit.txt(ctx, S.zoom, 525, 22, { size: 11, color: D.mute });
      dialFace(ctx, 525, 150, 104, P, { max: 60, minor: 1, major: 10, fmt: (q) => String(q), unit: S.N });
      // sensors
      readout(ctx, 680, 30, 200, S.v, c.n(v, 1));
      readout(ctx, 680, 92, 200, S.acc, c.n(a, 2));
      kit.txt(ctx, `(${S.up})`, 780, 156, { size: 11, color: D.mute });
      kit.txtWrap(ctx, p[c.lang], 680, 182, 200, { size: 13, weight: 600, align: 'left' });
      kit.line(ctx, 690, 268, 870, 268, D.rule, 1);
      if (p.v !== 0) kit.arrow(ctx, 730, 268, 730, 268 - p.v * 40, D.green, 3, 10);
      kit.txt(ctx, 'v', 744, 268 - p.v * 26, { size: 13, weight: 700, color: D.green, align: 'left' });
      if (Math.abs(a) > 0.01) kit.arrow(ctx, 820, 268, 820, 268 - Math.sign(a) * Math.min(44, 8 + Math.abs(a) * 4), D.orange, 3, 10);
      kit.txt(ctx, 'a', 834, 268 - Math.sign(a) * 26, { size: 13, weight: 700, color: D.orange, align: 'left' });
      // the balance reading over the last 12 s
      hist.push([clock, P]); while (hist.length && hist[0][0] < clock - 12) hist.shift();
      const t0 = Math.max(0, clock - 12);
      plot(ctx, { x: 440, y: 330, w: 420, h: 104, xr: [t0, t0 + 12], yr: [0, 60], xStep: 2, yStep: 20, xLabel: S.tx, yLabel: S.py, fmt: (q) => c.n(q, 0), lines: [{ pts: hist, color: D.red, width: 2 }, { pts: [[t0, m * G], [t0 + 12, m * G]], color: D.mute, dash: [4, 4] }] });
      kit.txt(ctx, 'mg', 866, 434 - (m * G / 60) * 104, { size: 11, color: D.mute, align: 'left' });
    });
    c.msg.say(S.start);
  },
});
