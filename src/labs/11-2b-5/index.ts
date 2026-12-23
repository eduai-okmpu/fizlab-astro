/** 11.2B-5 The path of a ray through a prism: the deviation δ read on an arc protractor, δ(α) with its minimum, white light split into a spectrum. */
import * as kit from '../../kit';
import { PRISMS, RAD, nAt, path, indexFromMin, randomN } from './physics';
import { laser, refract, reflect } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';
import { nmColor } from '../_lib/M-wave';
import { protractor, card } from '../_lib/QA-B';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Үшжақты призмадағы сәуленің жолын зерттеу, ауытқу бұрышының түсу бұрышына тәуелділігін өлшеу және ең кіші ауытқу бұрышы бойынша призма затының сыну көрсеткішін анықтау.',
    equipment: ['Сындырушы бұрыштары $30°$, $45°$, $60°$ шыны призмалар және су құйылған қуыс призма', 'Сары жарық көзі ($589$ нм) және ақ жарық көзі', 'Транспортир', 'Ақ қағаз'],
    theory: [
      'Призмаға түскен сәуле екі рет сынады: бірінші жағында ауадан шыныға, екінші жағында шыныдан ауаға өтеді. Сәуле өтетін екі жақтың арасындағы $A$ бұрышы призманың сындырушы бұрышы деп аталады. Сыну заңы бойынша $"sin" α_1 = n "sin" β_1$, $n "sin" β_2 = "sin" α_2$, мұндағы $β_1 + β_2 = A$.',
      'Призмадан шыққан сәуле призманың табанына қарай ауытқиды. Түскен және шыққан сәулелердің арасындағы ауытқу бұрышы: $$δ = α_1 + α_2 - A$$',
      'Сәуле призманың ішінде табанына параллель жүргенде ($α_1 = α_2$) ауытқу бұрышы ең кіші болады. Ең кіші ауытқу бұрышы $δ_"min"$ бойынша сыну көрсеткішін табуға болады: $$n = {"sin"{{A + δ_"min"}/2}}/{"sin"{A/2}}$$',
      'Заттың сыну көрсеткіші жарықтың түсіне байланысты: күлгін жарық үшін $n$ қызыл жарыққа қарағанда үлкен. Сондықтан ақ жарық призмада спектрге жіктеледі. Бұл құбылыс жарық дисперсиясы деп аталады.',
    ],
    steps: [
      'Призманы және оның сындырушы бұрышын $A$ таңдаңыз. Жарық көзін тінтуірмен немесе жүгірткімен бұрып, түсу бұрышын $α_1$ орнатыңыз.',
      'Ұлғайтқыштағы транспортир шкаласы бойынша ауытқу бұрышын $δ$ градуспен оқып, енгізіңіз де, кестеге жазыңыз.',
      'Түсу бұрышын $20°$-тан $80°$-қа дейін өзгертіп, кемінде 6 рет өлшеңіз. $δ(α_1)$ графигінен ең кіші ауытқу бұрышын $δ_"min"$ табыңыз.',
      '$δ_"min"$ бойынша призма затының сыну көрсеткішін есептеңіз, белгісіз призманың сыну көрсеткішін анықтаңыз. Ақ жарықты қосып, спектрді бақылаңыз.',
    ],
    questions: [
      'Түсу бұрышы артқанда ауытқу бұрышы қалай өзгереді? Графиктің түрін сипаттаңыз.',
      'Ең кіші ауытқу кезінде сәуле призманың ішінде қалай жүреді?',
      'Неліктен түсу бұрышы кіші болғанда сәуле призманың екінші жағынан шықпай, толық шағылады?',
      'Ақ жарықтың қай түсі призмада көбірек ауытқиды? Неге?',
    ],
  },
  en: {
    aim: 'To study the path of a ray through a triangular prism, to measure how the angle of deviation depends on the angle of incidence and to find the refractive index of the prism from the minimum deviation.',
    equipment: ['Glass prisms with refracting angles of $30°$, $45°$ and $60°$ and a hollow prism filled with water', 'A yellow light source ($589$ nm) and a white light source', 'A protractor', 'White paper'],
    theory: [
      'A ray entering a prism is refracted twice: at the first face from air into glass and at the second face from glass into air. The angle $A$ between the two faces the ray passes through is the refracting angle of the prism. By the law of refraction $"sin" α_1 = n "sin" β_1$ and $n "sin" β_2 = "sin" α_2$, where $β_1 + β_2 = A$.',
      'The ray leaving the prism is bent towards the base of the prism. The angle of deviation between the incident and the emerging rays is $$δ = α_1 + α_2 - A$$',
      'The deviation is smallest when the ray inside the prism runs parallel to the base ($α_1 = α_2$). From the minimum deviation $δ_"min"$ the refractive index is $$n = {"sin"{{A + δ_"min"}/2}}/{"sin"{A/2}}$$',
      'The refractive index depends on the colour of light: it is larger for violet light than for red light. That is why a prism splits white light into a spectrum. This is called dispersion of light.',
    ],
    steps: [
      'Choose a prism and its refracting angle $A$. Turn the light source with the mouse or the slider to set the angle of incidence $α_1$.',
      'Read the angle of deviation $δ$ in degrees on the protractor in the magnifier, enter it and record it.',
      'Change the angle of incidence from $20°$ to $80°$ and measure at least 6 times. Find the minimum deviation $δ_"min"$ on the graph of $δ(α_1)$.',
      'Work out the refractive index from $δ_"min"$ and find the refractive index of the unknown prism. Switch on white light and watch the spectrum.',
    ],
    questions: [
      'How does the angle of deviation change as the angle of incidence grows? Describe the shape of the graph.',
      'How does the ray travel inside the prism at minimum deviation?',
      'Why does the ray not leave through the second face, but is totally reflected, when the angle of incidence is small?',
      'Which colour of white light is deviated more by a prism? Why?',
    ],
  },
};

type P = [number, number];
const W = 900, H = 440, AP: P = [300, 50], LS = 340, YEL = '#d98a00', R = 190, PW = 636;
const COLS = ['#1c7ed6', '#7048e8', '#0b7285', '#e8590c'];
const SPEC = [410, 450, 490, 530, 570, 589, 620, 680];
const unit = (v: P): P => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l]; };
/** Ray p + t·d against segment a–b: t and the place s (0…1) along the segment. */
const cross = (p: P, d: P, a: P, b: P) => {
  const ex = b[0] - a[0], ey = b[1] - a[1], det = d[0] * -ey - d[1] * -ex;
  if (Math.abs(det) < 1e-12) return null;
  const ax = a[0] - p[0], ay = a[1] - p[1];
  return { t: (ax * -ey - ay * -ex) / det, s: (d[0] * ay - d[1] * ax) / det };
};

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Үшжақты призма, жарық көзі, сәуленің жолы және ауытқу бұрышын өлшейтін транспортир', pr: 'Призма', A: 'Сындырушы бұрыш A', a: 'Түсу бұрышы α₁', light: 'Жарық', lights: { mono: 'Сары (589 нм)', white: 'Ақ жарық' }, dev: 'Ауытқу бұрышы δ', need: 'Ауытқу бұрышын градуспен жазыңыз.', tir: 'Сәуле екінші жағынан шықпайды: толық ішкі шағылу.', ok: 'Дұрыс!', bad: (v: string) => `Дәл емес. Транспортир бойынша δ ≈ ${v}°.`, zoom: 'Ұлғайтқыш: δ', tirC: 'Толық ішкі шағылу', scr: 'Алыс экрандағы дақ', more: 'δ артады →', col: { n: '№', p: 'Призма', A: 'A, °', a: 'α₁, °', d: 'δ, °', nn: 'n (δ = δmin болса)', ch: 'Тексеру' }, chart: 'Ауытқу бұрышының түсу бұрышына тәуелділігі', ax: ['α₁, °', 'δ, °'] },
      { scene: 'A triangular prism, a light source, the path of the ray and a protractor that measures the deviation', pr: 'Prism', A: 'Refracting angle A', a: 'Angle of incidence α₁', light: 'Light', lights: { mono: 'Yellow (589 nm)', white: 'White light' }, dev: 'Angle of deviation δ', need: 'Enter the angle of deviation in degrees.', tir: 'The ray does not leave the second face: total internal reflection.', ok: 'Correct!', bad: (v: string) => `Too far off. On the protractor δ ≈ ${v}°.`, zoom: 'Magnifier: δ', tirC: 'Total internal reflection', scr: 'Spot on a distant screen', more: 'δ grows →', col: { n: 'No.', p: 'Prism', A: 'A, °', a: 'α₁, °', d: 'δ, °', nn: 'n (if δ = δmin)', ch: 'Check' }, chart: 'Angle of deviation against angle of incidence', ax: ['α₁, °', 'δ, °'] },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const hiddenN = randomN();
    let pi = 0, A = 60, a = 45, white = false;
    const nD = () => PRISMS[pi].n || hiddenN;
    const pS = c.select<string>({ label: S.pr, options: PRISMS.map((q, i) => ({ value: String(i), text: q.n ? `${q[c.lang]}, n = ${c.n(q.n, q.n < 1.4 ? 3 : 2)}` : `${q[c.lang]} (n = ?)` })), value: '0', onChange: (v) => { pi = Number(v); dE.clear(); } });
    const AS = c.select<string>({ label: S.A, options: [30, 45, 60].map((v) => ({ value: String(v), text: `${v}°` })), value: '60', onChange: (v) => { A = Number(v); dE.clear(); } });
    const aS = c.slider({ label: S.a, unit: '°', min: 10, max: 85, step: 1, value: a, digits: 0, onInput: (v) => { a = v; dE.clear(); } });
    const lS = c.select<'mono' | 'white'>({ label: S.light, options: (['mono', 'white'] as const).map((v) => ({ value: v, text: S.lights[v] })), value: 'mono', onChange: (v) => { white = v === 'white'; } });
    const dE = c.entry({ label: S.dev, unit: '°' });
    type Row = { pi: number; A: number; a: number; d: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = dE.read(), tr = path(a, A, nD()).dev;
      if (tr === null) { c.msg.say(S.tir); return; }
      if (v === null || v <= 0 || v >= 90) { c.msg.say(S.need); return; }
      const ok = Math.abs(v - tr) <= 0.5 + 1e-9 + kit.slack(tr);
      table.add({ pi, A, a, d: v, ok });
      series[pi].points.push([a, v]); series[pi].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tr, 1)));
      c.result({ prism: PRISMS[pi].id, A_deg: A, alpha_deg: a, delta_deg: v });
    }, 'pri');
    c.panel(c.group('', pS.el, AS.el, lS.el), c.group('', aS.el, dE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => PRISMS[r.pi][c.lang] },
      { head: S.col.A, cell: (r) => String(r.A) },
      { head: S.col.a, cell: (r) => String(r.a) },
      { head: S.col.d, cell: (r) => c.n(r.d, 1) },
      { head: S.col.nn, cell: (r) => c.n(indexFromMin(r.A, r.d), 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.ax[0], yLabel: S.ax[1], x: [10, 90], y: [0, 80], legend: true });
    const series = PRISMS.map((q, i) => chart.add({ name: q[c.lang], color: COLS[i], points: [], dots: true }));

    const geom = () => {
      const h = A / 2 * RAD, L: P = [AP[0] - LS * Math.sin(h), AP[1] + LS * Math.cos(h)], Rt: P = [AP[0] + LS * Math.sin(h), L[1]];
      const p1: P = [AP[0] + 0.42 * (L[0] - AP[0]), AP[1] + 0.42 * (L[1] - AP[1])];
      const nin = unit([L[1] - AP[1], -(L[0] - AP[0])]), ang = Math.atan2(nin[1], nin[0]) - a * RAD;
      return { L, Rt, p1, nin, din: [Math.cos(ang), Math.sin(ang)] as P };
    };
    drag(st, (x, y) => { const g = geom(); return Math.hypot(x - (g.p1[0] - g.din[0] * 150), y - (g.p1[1] - g.din[1] * 150)) < 45; }, (x, y) => {
      const g = geom(), ang = Math.atan2(g.nin[1], g.nin[0]) - Math.atan2(g.p1[1] - y, g.p1[0] - x);
      aS.set(kit.clamp(Math.round(ang / RAD), 10, 85));
    });

    /** Traces one colour; returns the exit point and direction, or null when it is totally reflected. */
    const trace = (n: number, col: string, w: number) => {
      const g = geom(), inR = unit([g.Rt[0] - AP[0], g.Rt[1] - AP[1]]), nR: P = [-inR[1], inR[0]];
      const d1 = refract(g.din[0], g.din[1], -g.nin[0], -g.nin[1], 1, n)!;
      const hR = cross(g.p1, d1, AP, g.Rt), hB = cross(g.p1, d1, g.L, g.Rt);
      if (!hR || hR.s < 0 || hR.s > 1) { if (hB) kit.line(ctx, g.p1[0], g.p1[1], g.p1[0] + d1[0] * hB.t, g.p1[1] + d1[1] * hB.t, col, w); return null; }
      const e: P = [g.p1[0] + d1[0] * hR.t, g.p1[1] + d1[1] * hR.t];
      kit.line(ctx, g.p1[0], g.p1[1], e[0], e[1], col, w);
      const nn: P = nR[0] * d1[0] + nR[1] * d1[1] > 0 ? [-nR[0], -nR[1]] : nR;
      const d2 = refract(d1[0], d1[1], nn[0], nn[1], n, 1);
      if (!d2) {
        const rd = reflect(d1[0], d1[1], nn[0], nn[1]), hb = cross(e, rd, g.L, g.Rt), hl = cross(e, rd, AP, g.L);
        const t = Math.min(hb && hb.t > 1e-6 && hb.s >= 0 && hb.s <= 1 ? hb.t : 1e9, hl && hl.t > 1e-6 && hl.s >= 0 && hl.s <= 1 ? hl.t : 1e9, 300);
        kit.arrow(ctx, e[0], e[1], e[0] + rd[0] * t, e[1] + rd[1] * t, col, w, 8);
        return null;
      }
      kit.arrow(ctx, e[0], e[1], e[0] + d2[0] * 250, e[1] + d2[1] * 250, col, w, 9);
      return { e, d2 };
    };

    const scene = () => {
      const g = geom(), n = nD();
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, PW, H);
      ctx.fillStyle = PRISMS[pi].id === 'water' ? 'rgba(126,186,236,0.35)' : 'rgba(170,215,230,0.4)'; ctx.strokeStyle = '#4b7fb8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(AP[0], AP[1]); ctx.lineTo(g.L[0], g.L[1]); ctx.lineTo(g.Rt[0], g.Rt[1]); ctx.closePath(); ctx.fill(); ctx.stroke();
      // the refracting angle at the top
      ctx.strokeStyle = '#2c5d8f'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(AP[0], AP[1], 30, Math.PI / 2 + (A / 2) * RAD, Math.PI / 2 - (A / 2) * RAD, true); ctx.stroke();
      kit.txt(ctx, `A = ${A}°`, AP[0], AP[1] + 46, { size: 12, color: '#2c5d8f' });
      kit.txt(ctx, PRISMS[pi][c.lang], (g.L[0] + g.Rt[0]) / 2, g.L[1] - 16, { size: 12, color: '#2c5d8f' });
      kit.line(ctx, g.p1[0] - g.nin[0] * 60, g.p1[1] - g.nin[1] * 60, g.p1[0] + g.nin[0] * 40, g.p1[1] + g.nin[1] * 40, D.mute, 1, [5, 4]);
      const lx = g.p1[0] - g.din[0] * 150, ly = g.p1[1] - g.din[1] * 150;
      kit.line(ctx, lx, ly, g.p1[0], g.p1[1], white ? '#9aa0aa' : YEL, 2.4);
      laser(ctx, lx, ly, Math.atan2(g.din[1], g.din[0]));
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, PW, H); ctx.clip();
      let out: { e: P; d2: P } | null = null;
      if (white) for (const nm of SPEC) { const r = trace(nAt(n, PRISMS[pi].B, nm), nmColor(nm, 0.9), 1.6); if (nm === 589) out = r; }
      else out = trace(n, YEL, 2.4);
      if (!out) { ctx.restore(); kit.txt(ctx, S.tirC, 316, H - 20, { size: 15, weight: 700, color: D.red }); return null; }
      // a protractor laid where the incident ray and the emerging ray (extended back) meet
      const k = cross(g.p1, g.din, out.e, out.d2);
      if (!k) { ctx.restore(); return null; }
      const q: P = [g.p1[0] + g.din[0] * k.t, g.p1[1] + g.din[1] * k.t];
      protractor(ctx, q[0], q[1], R, Math.atan2(g.din[1], g.din[0]), 70);
      kit.line(ctx, g.p1[0], g.p1[1], q[0] + g.din[0] * (R + 24), q[1] + g.din[1] * (R + 24), white ? '#9aa0aa' : YEL, 1.3, [6, 4]);
      kit.line(ctx, out.e[0], out.e[1], q[0], q[1], YEL, 1.3, [6, 4]);
      ctx.restore();
      return [q[0] + out.d2[0] * (R - 6), q[1] + out.d2[1] * (R - 6)] as P;
    };

    c.view3d(() => ({ n: nD(), A, a, white }));
    c.loop(() => {
      st.begin();
      const x = scene();
      kit.line(ctx, PW, 0, PW, H, D.rule, 1);
      if (x) kit.inset(ctx, [x[0] - 24, x[1] - 17, 48, 34], [652, 14, 236, 168], () => { scene(); }, S.zoom);
      else { kit.box(ctx, 652, 14, 236, 168, D.soft, D.line, 0); kit.txt(ctx, S.tirC, 770, 98, { size: 13, color: D.red, weight: 600 }); }
      card(ctx, 652, 196, 236, [`α₁ = ${a}°`, `A = ${A}°`, PRISMS[pi].n ? `n = ${c.n(nD(), PRISMS[pi].n < 1.4 ? 3 : 2)}` : 'n = ?', 'δ = α₁ + α₂ − A'], { size: 14, gap: 24 });
      // the spot on a far screen: one yellow line, or a spectrum spread by dispersion
      const sx = 652, sy = 336, sw = 236, sh = 44, mid = sx + sw / 2;
      kit.txt(ctx, S.scr, sx, sy - 12, { size: 12, color: D.mute, align: 'left' });
      kit.box(ctx, sx, sy, sw, sh, '#24262c', D.line, 3);
      const dY = path(a, A, nD()).dev;
      if (dY !== null) {
        const nms = white ? [400, 420, 440, 460, 480, 500, 520, 540, 560, 580, 600, 620, 640, 660, 680, 700] : [589];
        for (const nm of nms) {
          const dv = path(a, A, nAt(nD(), PRISMS[pi].B, nm)).dev;
          if (dv === null) continue;
          const X = mid + (dv - dY) * 45;
          if (X > sx + 2 && X < sx + sw - 2) { ctx.fillStyle = white ? nmColor(nm, 0.95) : YEL; ctx.fillRect(X - (white ? 4 : 1.5), sy + 4, white ? 8 : 3, sh - 8); }
        }
      }
      kit.txt(ctx, S.more, sx + sw, sy + sh + 13, { size: 11, color: D.mute, align: 'right' });
    });
    c.msg.say(c.t('Жарық көзін бұрып, ауытқу бұрышын ұлғайтқыштағы транспортир бойынша оқыңыз.', 'Turn the light source and read the angle of deviation on the protractor in the magnifier.'));
  },
});
