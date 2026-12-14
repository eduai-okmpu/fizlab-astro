/** 9.2A-8 Satellites and the first cosmic velocity: Newton's cannon on a tower; predict the path for a launch speed, launch, and find the speed of a circular orbit. */
import * as kit from '../../kit';
import { R_E, v1, v2, shape, orbit, period, step, type Shape } from './physics';
import { mark, readout, plot } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жер бетінен $h$ биіктікте горизонталь лақтырылған дененің траекториясының жылдамдыққа тәуелділігін зерттеу, бірінші ғарыштық жылдамдықты анықтау.',
    equipment: ['Ньютон зеңбірегінің компьютерлік моделі (биік мұнарадағы зеңбірек)', 'Биіктік, жылдамдық және уақыт датчиктері'],
    theory: [
      'Дене Жерді шеңбер бойымен айналуы үшін бүкіләлемдік тартылыс күші центрге тартқыш күш болуы керек: $${mv^2}/{R + h} = G {Mm}/{(R + h)^2}$$ Осыдан бірінші ғарыштық жылдамдық: $$v_1 = √{{GM}/{R + h}}$$ Жер бетінің жанында $v_1 ≈ 7,9$ км/с.',
      'Шеңбер орбитадағы айналу периоды: $$T = {2π(R + h)}/{v_1}$$ Мысалы, $h = 400$ км биіктіктегі Халықаралық ғарыш станциясы Жерді шамамен $92$ минутта айналады.',
      'Траекторияның түрі жылдамдыққа тәуелді: $v < v_1$ — дене Жерге құлайды (немесе биіктен лақтырса, эллипс бойымен қозғалады); $v = v_1$ — шеңбер; $v_1 < v < v_2$ — эллипс; $v ≥ v_2 = √2·v_1 ≈ 11,2$ км/с — дене Жерден мүлде кетеді (парабола, гипербола).',
      'Тұңғыш жасанды серікті 1957 жылы 4 қазанда КСРО ұшырды. Ю. Гагарин 1961 жылы 12 сәуірде Байқоңырдан ғарышқа ұшты.',
    ],
    steps: [
      'Мұнараның биіктігін $h$ және ұшыру жылдамдығын $v$ таңдаңыз. Траекторияның түрін болжап, «Болжам» тізімінен белгілеңіз.',
      '«Ұшыру» басыңыз. Дене Жерге құлағанда, бір толық айналым жасағанда немесе Жерден кеткенде нәтижені кестеге жазыңыз.',
      'Жылдамдықты өзгертіп, биіктік датчигі тұрақты болатын (шеңбер орбита) жылдамдықты табыңыз. Оны $v_1 = √{{GM}/{R + h}}$ формуласымен салыстырыңыз.',
      'Басқа биіктіктер үшін $v_1$-ді тауып, периодты $T$ өлшеңіз. Екінші ғарыштық жылдамдықты да тексеріңіз.',
    ],
    questions: [
      'Биіктік артқанда бірінші ғарыштық жылдамдық пен айналу периоды қалай өзгереді?',
      'Жылдамдық $v_1$-ден аздап үлкен болса, орбита қандай болады? Перигей қай нүктеде?',
      'Неліктен серіктерді батыстан шығысқа қарай ұшырған тиімді?',
      'Байқоңыр ғарыш айлағы неге экваторға жақын орналасқаны тиімді?',
    ],
  },
  en: {
    aim: 'To study how the path of a body launched horizontally at a height $h$ above the Earth depends on its speed, and to find the first cosmic velocity.',
    equipment: ['A computer model of Newton’s cannon (a cannon on a tall tower)', 'Height, speed and time sensors'],
    theory: [
      'For a body to go round the Earth in a circle, gravity must provide the centripetal force: $${mv^2}/{R + h} = G {Mm}/{(R + h)^2}$$ Hence the first cosmic velocity: $$v_1 = √{{GM}/{R + h}}$$ Near the surface of the Earth $v_1 ≈ 7.9$ km/s.',
      'The period of a circular orbit is $$T = {2π(R + h)}/{v_1}$$ For example, the International Space Station at $h = 400$ km goes round the Earth in about $92$ minutes.',
      'The shape of the path depends on the speed: $v < v_1$, the body falls back to the Earth (or, from a great height, moves on an ellipse); $v = v_1$, a circle; $v_1 < v < v_2$, an ellipse; $v ≥ v_2 = √2·v_1 ≈ 11.2$ km/s, the body leaves the Earth for good (a parabola or a hyperbola).',
      'The first artificial satellite was launched on 4 October 1957. Yuri Gagarin flew into space from Baikonur in Kazakhstan on 12 April 1961.',
    ],
    steps: [
      'Choose the height of the tower $h$ and the launch speed $v$. Predict the kind of path and choose it in the “Prediction” list.',
      'Press “Launch”. When the body falls back, completes one turn, or leaves the Earth, record the result.',
      'Change the speed and find the one at which the height sensor stays constant (a circular orbit). Compare it with the formula $v_1 = √{{GM}/{R + h}}$.',
      'Find $v_1$ for other heights and measure the period $T$. Check the second cosmic velocity too.',
    ],
    questions: [
      'How do the first cosmic velocity and the period change as the height increases?',
      'What is the orbit like if the speed is a little greater than $v_1$? Where is its nearest point to the Earth?',
      'Why is it better to launch satellites from west to east?',
      'Why is it an advantage that the Baikonur cosmodrome is relatively close to the equator?',
    ],
  },
};

const W = 900, H = 500, OX = 285, OY = 250, VR = 225;
const nice = (v: number) => { const p = 10 ** Math.floor(Math.log10(v)), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Мұнарадағы Ньютон зеңбірегі, Жер және ұшырылған дененің траекториясы, биіктіктің уақытқа тәуелділік графигі', h: 'Биіктік h', km: 'км', v: 'Жылдамдық v', kms: 'км/с', pred: 'Болжам', go: 'Ұшыру', back: 'Қайта бастау', need: 'Алдымен ұшырып, нәтижені күтіңіз.', ok: 'Болжам дұрыс!', bad: (s: string) => `Болжам қате: ${s}.`, t: 't, мин', alt: 'Биіктік, км', sp: 'Жылдамдық, км/с', earth: 'Жер', shapes: { crash: 'Жерге құлайды', ellipse: 'Эллипс', circle: 'Шеңбер', escape: 'Жерден кетеді' } as Record<Shape, string>, col: { n: '№', h: 'h, км', v: 'v, км/с', p: 'Болжам', r: 'Нәтиже', T: 'T, мин', v1: 'v₁ (формула), км/с', ch: 'Тексеру' }, chart: 'Шеңбер орбита жылдамдығының биіктікке тәуелділігі', start: 'Биіктік пен жылдамдықты таңдап, траекторияны болжаңыз да, «Ұшыру» басыңыз.', gx: 't, мин', gy: 'h, км', away: 'Жерден алыстап барады' },
      { scene: 'Newton’s cannon on a tower, the Earth and the path of the launched body, with a graph of height against time', h: 'Height h', km: 'km', v: 'Speed v', kms: 'km/s', pred: 'Prediction', go: 'Launch', back: 'Start again', need: 'Launch first and wait for the result.', ok: 'Your prediction is right!', bad: (s: string) => `Wrong prediction: ${s}.`, t: 't, min', alt: 'Height, km', sp: 'Speed, km/s', earth: 'Earth', shapes: { crash: 'Falls to the Earth', ellipse: 'Ellipse', circle: 'Circle', escape: 'Leaves the Earth' } as Record<Shape, string>, col: { n: 'No.', h: 'h, km', v: 'v, km/s', p: 'Prediction', r: 'Result', T: 'T, min', v1: 'v₁ (formula), km/s', ch: 'Check' }, chart: 'Speed of a circular orbit against height', start: 'Choose the height and the speed, predict the path and press “Launch”.', gx: 't, min', gy: 'h, km', away: 'Moving away from the Earth' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let h = 300e3, v = 7000, pred: Shape = 'ellipse', state: 'ready' | 'fly' | 'done' = 'ready';
    let s: [number, number, number, number] = [0, 0, 0, 0], t = 0, sw = 0, Tm = 0, trail: [number, number][] = [], hist: [number, number][] = [], view = 1.5 * R_E;
    const back = () => { state = 'ready'; t = 0; sw = 0; Tm = 0; trail = []; hist = []; s = [0, R_E + h, v, 0]; goB.textContent = S.go; const o = orbit(h, v); view = Math.max(1.4 * R_E, Math.min(7 * R_E, (Number.isFinite(o.rMax) ? o.rMax : 7 * R_E) * 1.08)); };
    const hS = c.slider({ label: S.h, unit: S.km, min: 200, max: 2000, step: 50, value: 300, onInput: (x) => { h = x * 1000; back(); } });
    const vS = c.slider({ label: S.v, unit: S.kms, min: 5, max: 12, step: 0.05, value: 7, digits: 2, onInput: (x) => { v = x * 1000; back(); } });
    const pS = c.select<Shape>({ label: S.pred, options: (['crash', 'ellipse', 'circle', 'escape'] as Shape[]).map((k) => ({ value: k, text: S.shapes[k] })), value: 'ellipse', onChange: (x) => { pred = x; } });
    const goB = c.button(S.go, () => { if (state === 'ready') { back(); state = 'fly'; goB.textContent = S.back; } else back(); }, 'pri');
    type Row = { h: number; v: number; p: Shape; r: Shape; T: number };
    const recB = c.button(c.w.record, () => {
      if (state !== 'done') { c.msg.say(S.need); return; }
      const r = shape(h, v);
      table.add({ h, v, p: pred, r, T: Tm });
      if (r === 'circle') { dots.points.push([h / 1000, v / 1000]); chart.draw(); }
      c.msg.say(pred === r ? S.ok : S.bad(S.shapes[r]));
      c.result({ h: h / 1000, v: v / 1000, prediction: pred, result: r, T: Tm / 60, correct: pred === r ? 1 : 0 });
    });
    c.panel(c.group('', hS.el, vS.el), c.group('', pS.el, c.acts(goB, recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.h, cell: (r) => c.n(r.h / 1000, 0) },
      { head: S.col.v, cell: (r) => c.n(r.v / 1000, 2) },
      { head: S.col.p, cell: (r) => S.shapes[r.p] },
      { head: S.col.r, cell: (r) => S.shapes[r.r] },
      { head: S.col.T, cell: (r) => (r.T ? c.n(r.T / 60, 1) : '—') },
      { head: S.col.v1, cell: (r) => c.n(v1(r.h) / 1000, 2) },
      { head: S.col.ch, cell: (r) => mark(r.p === r.r) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('h, км', 'h, km'), yLabel: c.t('v, км/с', 'v, km/s'), x: [0, 2000], y: [6, 12], legend: true });
    const curve = (f: (x: number) => number): [number, number][] => Array.from({ length: 41 }, (_, i) => [i * 50, f(i * 50e3) / 1000]);
    chart.add({ name: 'v₁', color: '#2f6fdf', points: curve(v1), dash: [5, 4] });
    chart.add({ name: 'v₂', color: D.orange, points: curve(v2), dash: [5, 4] });
    const dots = chart.add({ name: '', color: D.green, points: [], dots: true });
    chart.draw();
    back();

    c.loop((dt) => {
      const sh = shape(h, v), o = orbit(h, v), Test = Number.isFinite(o.a) ? period(o.a) : 3 * 3600;
      const span = dt * Math.max(600, Test / 6), n = Math.max(1, Math.ceil(span / 20)), d = span / n;
      if (state === 'fly') {
        for (let i = 0; i < n && state === 'fly'; i++) {
          const a0 = Math.atan2(s[1], s[0]);
          s = step(s, d); t += d;
          let da = Math.atan2(s[1], s[0]) - a0; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI;
          sw += da;
          const r = Math.hypot(s[0], s[1]);
          if (r <= R_E) { const q = R_E / r; s = [s[0] * q, s[1] * q, 0, 0]; state = 'done'; }
          else if (Math.abs(sw) >= 2 * Math.PI) { Tm = t; state = 'done'; }
          else if (r > 7 * R_E) state = 'done';
        }
        trail.push([s[0], s[1]]); hist.push([t / 60, (Math.hypot(s[0], s[1]) - R_E) / 1000]);
        if (trail.length > 3000) { trail.shift(); hist.shift(); }
      } else if (state === 'done' && Tm) for (let i = 0; i < n; i++) s = step(s, d); // keeps orbiting
      const k = VR / view, P = (x: number, y: number): [number, number] => [OX + x * k, OY - y * k];
      st.begin();
      ctx.fillStyle = '#f1f3f8'; ctx.fillRect(OX - VR - 20, OY - VR - 20, 2 * VR + 40, 2 * VR + 40);
      ctx.save(); ctx.beginPath(); ctx.rect(OX - VR - 20, OY - VR - 20, 2 * VR + 40, 2 * VR + 40); ctx.clip();
      kit.circle(ctx, OX, OY, R_E * k, '#a5d8ff', '#1c7ed6', 1.5);
      ctx.fillStyle = '#b2f2bb'; ctx.beginPath(); ctx.ellipse(OX - R_E * k * 0.3, OY + R_E * k * 0.2, R_E * k * 0.35, R_E * k * 0.25, 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(OX + R_E * k * 0.35, OY - R_E * k * 0.25, R_E * k * 0.3, R_E * k * 0.18, -0.4, 0, Math.PI * 2); ctx.fill();
      kit.txt(ctx, S.earth, OX, OY, { size: 13, weight: 700, color: '#1c7ed6' });
      const [tx, ty] = P(0, R_E + h);
      kit.line(ctx, OX, OY - R_E * k, tx, ty, D.metalDark, 3);
      kit.box(ctx, tx - 6, ty - 6, 16, 8, '#495057', null, 2);
      if (trail.length > 1) { ctx.strokeStyle = D.red; ctx.lineWidth = 1.8; ctx.beginPath(); trail.forEach(([x, y], i) => (i ? ctx.lineTo(...P(x, y)) : ctx.moveTo(...P(x, y)))); ctx.stroke(); }
      const [bx, by] = P(s[0], s[1]);
      kit.circle(ctx, bx, by, 5, '#f08c00', D.ink, 1);
      if (state === 'fly' || state === 'ready') { const vv = Math.hypot(s[2], s[3]) || 1; kit.arrow(ctx, bx, by, bx + (s[2] / vv) * 30, by - (s[3] / vv) * 30, D.ac, 2, 8); }
      ctx.restore();
      const r = Math.hypot(s[0], s[1]);
      if (r > view && state !== 'ready') kit.txt(ctx, S.away + ' →', OX, OY - VR - 8, { size: 11, color: D.red, bg: 'rgba(255,255,255,0.85)' });
      kit.txt(ctx, `${c.n(view / R_E, 1)} R`, OX - VR - 14, OY + VR + 12, { size: 10, color: D.mute, align: 'left' });
      // sensors
      readout(ctx, 560, 20, 100, S.t, c.n((Tm || t) / 60, 1));
      readout(ctx, 670, 20, 105, S.alt, c.n(Math.max(0, r - R_E) / 1000, 0));
      readout(ctx, 785, 20, 100, S.sp, c.n(Math.hypot(s[2], s[3]) / 1000, 2));
      if (state === 'done') kit.txt(ctx, `${S.shapes[sh]}${Tm ? `, T = ${c.n(Tm / 60, 1)} ${c.t('мин', 'min')}` : ''}`, 722, 100, { size: 14, weight: 700, color: D.green });
      const tMax = Math.max(100, nice(Math.max(...hist.map((q) => q[0]), 1) * 1.05)), hMax = Math.max(2500, nice(Math.max(...hist.map((q) => q[1]), 1) * 1.1));
      plot(ctx, { x: 600, y: 150, w: 270, h: 280, xr: [0, tMax], yr: [0, hMax], xStep: tMax / 4, yStep: hMax / 5, xLabel: S.gx, yLabel: S.gy, fmt: (q) => c.n(q, 0), lines: [{ pts: hist, color: D.red }] });
    });
    c.msg.say(S.start);
  },
});
