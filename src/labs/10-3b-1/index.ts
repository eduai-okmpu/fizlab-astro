/** 10.3B-1 Capacitance of a parallel-plate capacitor: change S, d and the dielectric, read a capacitance meter, find ε. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/J-circuit';
import * as Q from '../_lib/QA-J';
import { DIELECTRICS, type DielId, epsOf, capacitance, epsFrom, EPS0 } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жазық конденсатордың электрсыйымдылығының астарлардың ауданына, олардың ара қашықтығына және диэлектрикке тәуелділігін зерттеу, диэлектриктің диэлектрлік өтімділігін анықтау.',
    equipment: ['Жылжымалы астарлары бар жазық конденсатор', 'Диэлектрик пластиналар (парафин, слюда, шыны)', 'Сыйымдылық өлшегіш (цифрлық мультиметр)', 'Сызғыш'],
    theory: [
      'Конденсатордың электрсыйымдылығы — астардағы заряд пен астарлар арасындағы кернеудің қатынасы: $$C = q/U$$ Өлшем бірлігі — фарад: $1$ Ф $= {1 "Кл"}/{1 "В"}$. Іс жүзінде пикофарад қолданылады: $1$ пФ $= 10^{-12}$ Ф.',
      'Жазық конденсатордың сыйымдылығы: $$C = {ε ε_0 S}/d$$ мұндағы $S$ — бір астардың ауданы, $d$ — астарлардың ара қашықтығы, $ε_0 = 8,85·10^{-12}$ Ф/м — электр тұрақтысы, $ε$ — диэлектрлік өтімділік.',
      'Ауа үшін $ε ≈ 1$. Астарлар арасына диэлектрик енгізсе, сыйымдылық $ε$ есе артады, сондықтан $$ε = C/C_0$$ мұндағы $C_0 = {ε_0 S}/d$ — сол конденсатордың ауадағы сыйымдылығы. Анықтамалық мәндер: парафин $2$–$2,3$, слюда $6$–$7,5$, шыны $5$–$10$ (шынының сортына байланысты).',
    ],
    steps: [
      'Ауаны таңдаңыз. Ауданды $S$ тұрақты ұстап, ара қашықтықты $d$ өзгертіңіз. Әр жолы сыйымдылық өлшегіштің көрсетуін пикофарадпен енгізіп, «Кестеге жазу» батырмасын басыңыз.',
      'Енді $d$ тұрақты ұстап, ауданды $S$ өзгертіңіз. Сыйымдылық қалай өзгереді?',
      'Астарлар арасына парафин, слюда немесе шыны енгізіп, өлшеуді қайталаңыз. Кестеде $ε = C/C_0$ есептеледі.',
      'Графикте $C$-ның ${S}/d$ қатынасына тәуелділігі сызылады. Әр диэлектрик үшін түзудің көлбеуін салыстырыңыз.',
    ],
    questions: [
      'Астарлардың ара қашықтығы $2$ есе артса, сыйымдылық қалай өзгереді?',
      'Неге әр диэлектриктің $C({S}/d)$ түзуі әр түрлі көлбеу?',
      'Тәжірибеде табылған слюда мен шынының $ε$ мәндерін кестедегі мәндермен салыстырыңыз.',
      'Сыйымдылығы $1$ Ф ауа конденсаторының астарлары $1$ мм қашықтықта болса, олардың ауданы қандай болар еді?',
    ],
  },
  en: {
    aim: 'To study how the capacitance of a parallel-plate capacitor depends on the area of the plates, the distance between them and the dielectric, and to find the relative permittivity of a dielectric.',
    equipment: ['A parallel-plate capacitor with movable plates', 'Dielectric sheets (paraffin, mica, glass)', 'A capacitance meter (digital multimeter)', 'A ruler'],
    theory: [
      'The capacitance of a capacitor is the ratio of the charge on a plate to the voltage between the plates: $$C = q/U$$ It is measured in farads: $1$ F $= {1 "C"}/{1 "V"}$. In practice picofarads are used: $1$ pF $= 10^{-12}$ F.',
      'The capacitance of a parallel-plate capacitor is $$C = {ε ε_0 S}/d$$ where $S$ is the area of one plate, $d$ is the distance between the plates, $ε_0 = 8.85·10^{-12}$ F/m is the electric constant and $ε$ is the relative permittivity.',
      'For air $ε ≈ 1$. A dielectric between the plates makes the capacitance $ε$ times larger, so $$ε = C/C_0$$ where $C_0 = {ε_0 S}/d$ is the capacitance of the same capacitor in air. Table values: paraffin $2$–$2.3$, mica $6$–$7.5$, glass $5$–$10$ (depending on the kind of glass).',
    ],
    steps: [
      'Choose air. Keep the area $S$ fixed and change the distance $d$. Each time enter the capacitance meter reading in picofarads and press “Record in the table”.',
      'Now keep $d$ fixed and change $S$. How does the capacitance change?',
      'Put paraffin, mica or glass between the plates and repeat. The table works out $ε = C/C_0$.',
      'The graph shows $C$ against the ratio ${S}/d$. Compare the slopes of the lines for the different dielectrics.',
    ],
    questions: [
      'How does the capacitance change if the distance between the plates is doubled?',
      'Why do the $C({S}/d)$ lines for different dielectrics have different slopes?',
      'Compare the values of $ε$ you found for mica and glass with the table values.',
      'What would the plate area of a $1$ F air capacitor be if its plates were $1$ mm apart?',
    ],
  },
};

const W = 900, H = 440;
const COLORS: Record<DielId, string> = { air: '#2f6fdf', paraffin: '#d9822b', mica: '#7a4fc2', glass: '#2f8a4a' };
const FILL: Record<DielId, string | null> = { air: null, paraffin: 'rgba(240,222,160,0.85)', mica: 'rgba(190,160,110,0.6)', glass: 'rgba(150,205,220,0.6)' };
type Row = { diel: DielId; S: number; d: number; C: number; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Жылжымалы астарлары бар жазық конденсатор, диэлектрик пластина және сыйымдылық өлшегіш', S: 'Астар ауданы S', d: 'Астарлардың ара қашықтығы d', diel: 'Диэлектрик', C: 'Өлшегіш көрсетуі C', cm2: 'см²', mm: 'мм', pF: 'пФ', names: { air: 'Ауа', paraffin: 'Парафин', mica: 'Слюда', glass: 'Шыны' } as Record<DielId, string>, need: 'Өлшегіштің көрсетуін енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Өлшегіш ${v} пФ көрсетіп тұр.`, col: { n: '№', e: 'Диэлектрик', S: 'S, см²', d: 'd, мм', C: 'C, пФ', C0: 'C₀ = ε₀S/d, пФ', eps: 'ε = C/C₀', ch: 'Тексеру' }, chart: 'Сыйымдылықтың S/d қатынасына тәуелділігі', meter: 'Сыйымдылық өлшегіш', a: 'Астардың қабырғасы', scale: 'd масштабы үлкейтілген', ins: 'Оқшаулағыш тірек', field: 'E' },
      { scene: 'A parallel-plate capacitor with movable plates, a dielectric sheet and a capacitance meter', S: 'Plate area S', d: 'Distance between plates d', diel: 'Dielectric', C: 'Meter reading C', cm2: 'cm²', mm: 'mm', pF: 'pF', names: { air: 'Air', paraffin: 'Paraffin', mica: 'Mica', glass: 'Glass' } as Record<DielId, string>, need: 'Enter the meter reading.', ok: 'Correct!', bad: (v: string) => `Wrong. The meter shows ${v} pF.`, col: { n: 'No.', e: 'Dielectric', S: 'S, cm²', d: 'd, mm', C: 'C, pF', C0: 'C₀ = ε₀S/d, pF', eps: 'ε = C/C₀', ch: 'Check' }, chart: 'Capacitance against S/d', meter: 'Capacitance meter', a: 'Side of a plate', scale: 'd is drawn enlarged', ins: 'Insulating stand', field: 'E' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let Scm = 225, dmm = 4, diel: DielId = 'air', shown = 0, sh = 0;
    const Cpf = () => capacitance(epsOf(diel), Scm * 1e-4, dmm * 1e-3) * 1e12;
    const C0pf = (s: number, d: number) => (EPS0 * s * 1e-4) / (d * 1e-3) * 1e12;
    const sS = c.slider({ label: S.S, unit: S.cm2, min: 100, max: 400, step: 25, value: Scm, onInput: (v) => { Scm = v; cE.clear(); } });
    const dS = c.slider({ label: S.d, unit: S.mm, min: 1, max: 10, step: 0.5, value: dmm, digits: 1, onInput: (v) => { dmm = v; cE.clear(); } });
    const eS = c.select<DielId>({ label: S.diel, options: DIELECTRICS.map((d) => ({ value: d.id, text: S.names[d.id] })), value: diel, onChange: (v) => { diel = v; cE.clear(); } });
    const cE = c.entry({ label: S.C, unit: S.pF });
    const series = new Map<DielId, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const v = cE.read();
      if (v === null || v <= 0) { c.msg.say(S.need); return; }
      const truth = Math.round(Cpf() * 10) / 10, ok = B.readOk(v, truth, 0.1);
      table.add({ diel, S: Scm, d: dmm, C: v, ok });
      if (!series.has(diel)) series.set(diel, chart.add({ name: S.names[diel], color: COLORS[diel], points: [[0, 0]] }));
      const s = series.get(diel)!; s.points.push([(Scm * 1e-4) / (dmm * 1e-3), v]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(truth, 1)));
      c.result({ dielectric: diel, S_cm2: Scm, d_mm: dmm, C_pF: v, eps: epsFrom(v, C0pf(Scm, dmm)) });
    }, 'pri');
    c.panel(c.group('', sS.el, dS.el, eS.el), c.group('', cE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.e, cell: (r) => S.names[r.diel] },
      { head: S.col.S, cell: (r) => String(r.S) },
      { head: S.col.d, cell: (r) => c.n(r.d, 1) },
      { head: S.col.C, cell: (r) => c.n(r.C, 1) },
      { head: S.col.C0, cell: (r) => c.n(C0pf(r.S, r.d), 1) },
      { head: S.col.eps, cell: (r) => c.n(epsFrom(r.C, C0pf(r.S, r.d)), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('S/d, м', 'S/d, m'), yLabel: c.t('C, пФ', 'C, pF'), x: [0, 40], y: [0, 400], autoY: true, legend: true });

    /** A square plate of side a seen from above at an angle: front-left corner at (x, y). Returns its corners. */
    const quad = (x: number, y: number, a: number) => {
      const dx = a * 0.5, dy = a * 0.32;
      return [[x, y], [x + a, y], [x + a + dx, y - dy], [x + dx, y - dy]] as [number, number][];
    };
    const poly = (q: [number, number][], fill: string, stroke: string | null = D.metalDark) => {
      ctx.beginPath(); q.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath();
      ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.4; ctx.stroke(); }
    };
    /** A metal plate with thickness t: top face, front and right edges. */
    const plate = (x: number, y: number, a: number, t: number) => {
      const q = quad(x, y, a);
      poly([q[0], q[1], [q[1][0], q[1][1] + t], [q[0][0], q[0][1] + t]], '#8f96a2');
      poly([q[1], q[2], [q[2][0], q[2][1] + t], [q[1][0], q[1][1] + t]], '#7a818d');
      poly(q, '#c5cad3');
      return q;
    };
    c.view3d(() => ({ S: Scm, d: dmm, diel, C: Cpf() }));
    c.loop((dt) => {
      shown += (Cpf() - shown) * Math.min(1, dt * 5);
      const aT = Math.sqrt(Scm) * 14; sh += (aT - sh) * Math.min(1, dt * 6);
      st.begin();
      kit.box(ctx, 14, 14, 872, 412, '#fff', D.rule, 8);
      const a = sh, gap = 10 + dmm * 8, t = 6;
      const x0 = 330 - (a * 1.5) / 2, yb = 318, yt = yb - gap - t, cx = x0 + a * 0.75;
      // insulating stand under the lower plate
      kit.box(ctx, cx - 13, yb + t - a * 0.16, 26, 380 - (yb + t - a * 0.16), '#e9dfc8', D.woodDark, 2);
      kit.box(ctx, cx - 70, 380, 140, 14, D.wood, D.woodDark, 3);
      kit.txt(ctx, S.ins, cx + 80, 388, { size: 11, align: 'left', color: D.mute });
      // lower plate, the dielectric, field lines, the upper plate
      const qb = plate(x0, yb, a, t);
      const fill = FILL[diel];
      if (fill) {
        const qd = quad(x0 + 4, yb - 2, a - 8), h = gap - 4;
        poly([qd[0], qd[1], [qd[1][0], qd[1][1] - h], [qd[0][0], qd[0][1] - h]], fill, 'rgba(0,0,0,0.25)');
        poly([qd[1], qd[2], [qd[2][0], qd[2][1] - h], [qd[1][0], qd[1][1] - h]], fill, 'rgba(0,0,0,0.25)');
        kit.txt(ctx, S.names[diel], x0 + a * 1.5 + 10, yb - a * 0.32 - gap / 2, { size: 12, weight: 600, align: 'left', color: D.ink });
      }
      for (let k = 1; k < 6; k++) { const xx = x0 + (a * k) / 6; kit.arrow(ctx, xx, yt + t + 3, xx, yb - 3, 'rgba(29,43,216,0.55)', 1.3, 6); }
      const qt = plate(x0, yt, a, t);
      kit.box(ctx, cx - 6, 34, 12, yt - a * 0.16 - 34, '#e9dfc8', D.woodDark, 2);
      kit.box(ctx, cx - 60, 26, 120, 10, D.metal, D.metalDark, 2);
      for (let k = 0; k < 7; k++) if (k !== 3) kit.txt(ctx, '+', qt[0][0] + a * 0.25 + (a * k) / 9 + a * 0.1, qt[0][1] - a * 0.16, { size: 12, weight: 700, color: D.red });
      kit.txt(ctx, `S = ${Scm} ${S.cm2}`, qt[0][0] + a * 0.42, qt[0][1] - a * 0.16 - 18, { size: 12, weight: 600, color: D.ink, bg: 'rgba(255,255,255,0.8)' });
      // side of the plate under the lower plate's front edge
      kit.line(ctx, qb[0][0], yb + t + 8, qb[1][0], yb + t + 8, D.mute, 1); kit.line(ctx, qb[0][0], yb + t + 4, qb[0][0], yb + t + 12, D.mute, 1); kit.line(ctx, qb[1][0], yb + t + 4, qb[1][0], yb + t + 12, D.mute, 1);
      kit.txt(ctx, `a = ${c.n(Math.sqrt(Scm), 1)} ${c.t('см', 'cm')}`, x0 + a * 0.5, yb + t + 22, { size: 11, color: D.mute });
      // the distance d at the front-left edge
      const xd = qb[0][0] - 14;
      kit.line(ctx, xd - 4, yt + t, qb[0][0], yt + t, D.ac, 0.8, [3, 3]); kit.line(ctx, xd - 4, yb, qb[0][0], yb, D.ac, 0.8, [3, 3]);
      kit.arrow(ctx, xd, (yt + t + yb) / 2, xd, yt + t, D.ac, 1.3, 6); kit.arrow(ctx, xd, (yt + t + yb) / 2, xd, yb, D.ac, 1.3, 6);
      kit.txt(ctx, `d = ${c.n(dmm, 1)} ${S.mm}`, xd - 8, (yt + t + yb) / 2, { size: 12, align: 'right', color: D.ac, bg: '#fff' });
      kit.txt(ctx, S.scale, 30, 414, { size: 11, align: 'left', color: D.mute });
      // leads to the meter
      const jr: B.Pt = [710, 286], jc: B.Pt = [780, 286];
      B.wire(ctx, [[qt[1][0], qt[1][1] + t / 2], [600, qt[1][1] + t / 2], [600, 400], [jr[0], 400], [jr[0], jr[1] + 6]], D.red);
      B.wire(ctx, [[qb[1][0], qb[1][1] + t / 2], [580, qb[1][1] + t / 2], [580, 412], [jc[0], 412], [jc[0], jc[1] + 6]]);
      kit.circle(ctx, qt[1][0], qt[1][1] + t / 2, 3, D.red, null); kit.circle(ctx, qb[1][0], qb[1][1] + t / 2, 3, D.ink, null);
      Q.dmm(ctx, 680, 132, c.n(shown, 1), S.pF, 'C');
      kit.txt(ctx, S.meter, 745, 116, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('Ара қашықтықты өзгертіп, өлшегіштің көрсетуін жазыңыз.', 'Change the distance and record the meter reading.'));
  },
});
