/** 10.3B-1 Capacitance of a parallel-plate capacitor: change S, d and the dielectric, read a capacitance meter, find ε. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/J-circuit';
import { DIELECTRICS, type DielId, epsOf, capacitance, epsFrom, EPS0 } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жазық конденсатордың электрсыйымдылығының астарлардың ауданына, олардың ара қашықтығына және диэлектрикке тәуелділігін зерттеу, диэлектриктің диэлектрлік өтімділігін анықтау.',
    equipment: ['Жылжымалы астарлары бар жазық конденсатор', 'Диэлектрик пластиналар (парафин, слюда, шыны)', 'Сыйымдылық өлшегіш (цифрлық мультиметр)', 'Сызғыш'],
    theory: [
      'Конденсатордың электрсыйымдылығы — астардағы заряд пен астарлар арасындағы кернеудің қатынасы: $$C = q/U$$ Өлшем бірлігі — фарад: $1$ Ф $= {1 "Кл"}/{1 "В"}$. Іс жүзінде пикофарад қолданылады: $1$ пФ $= 10^{-12}$ Ф.',
      'Жазық конденсатордың сыйымдылығы: $$C = {ε ε_0 S}/d$$ мұндағы $S$ — бір астардың ауданы, $d$ — астарлардың ара қашықтығы, $ε_0 = 8,85·10^{-12}$ Ф/м — электр тұрақтысы, $ε$ — диэлектрлік өтімділік.',
      'Ауа үшін $ε ≈ 1$. Астарлар арасына диэлектрик енгізсе, сыйымдылық $ε$ есе артады, сондықтан $$ε = C/C_0$$ мұндағы $C_0 = {ε_0 S}/d$ — сол конденсатордың ауадағы сыйымдылығы.',
    ],
    steps: [
      'Ауаны таңдаңыз. Ауданды $S$ тұрақты ұстап, ара қашықтықты $d$ өзгертіңіз. Әр жолы өлшегіштің көрсетуін енгізіп, кестеге жазыңыз.',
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
      'For air $ε ≈ 1$. A dielectric between the plates makes the capacitance $ε$ times larger, so $$ε = C/C_0$$ where $C_0 = {ε_0 S}/d$ is the capacitance of the same capacitor in air.',
    ],
    steps: [
      'Choose air. Keep the area $S$ fixed and change the distance $d$. Each time enter the meter reading and record it.',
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
const FILL: Record<DielId, string | null> = { air: null, paraffin: 'rgba(240,226,170,0.8)', mica: 'rgba(196,170,120,0.55)', glass: 'rgba(160,210,220,0.55)' };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Жазық конденсатор және сыйымдылық өлшегіш', S: 'Астар ауданы S', d: 'Астарлардың ара қашықтығы d', diel: 'Диэлектрик', C: 'Өлшегіш көрсетуі C', cm2: 'см²', mm: 'мм', pF: 'пФ', names: { air: 'Ауа', paraffin: 'Парафин', mica: 'Слюда', glass: 'Шыны' } as Record<DielId, string>, side: 'Бүйірден', top: 'Жоғарыдан', need: 'Өлшегіштің көрсетуін енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Өлшегіш ${v} пФ көрсетіп тұр.`, col: { n: '№', e: 'Диэлектрик', S: 'S, см²', d: 'd, мм', C: 'C, пФ', C0: 'C₀ = ε₀S/d, пФ', eps: 'ε = C/C₀', ch: 'Тексеру' }, chart: 'Сыйымдылықтың S/d қатынасына тәуелділігі', meter: 'Сыйымдылық' },
      { scene: 'A parallel-plate capacitor and a capacitance meter', S: 'Plate area S', d: 'Distance between plates d', diel: 'Dielectric', C: 'Meter reading C', cm2: 'cm²', mm: 'mm', pF: 'pF', names: { air: 'Air', paraffin: 'Paraffin', mica: 'Mica', glass: 'Glass' } as Record<DielId, string>, side: 'Side view', top: 'Top view', need: 'Enter the meter reading.', ok: 'Correct!', bad: (v: string) => `Wrong. The meter shows ${v} pF.`, col: { n: 'No.', e: 'Dielectric', S: 'S, cm²', d: 'd, mm', C: 'C, pF', C0: 'C₀ = ε₀S/d, pF', eps: 'ε = C/C₀', ch: 'Check' }, chart: 'Capacitance against S/d', meter: 'Capacitance' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let Scm = 225, dmm = 4, diel: DielId = 'air', shown = 0;
    const Cpf = () => capacitance(epsOf(diel), Scm * 1e-4, dmm * 1e-3) * 1e12;
    const C0pf = (s: number, d: number) => (EPS0 * s * 1e-4) / (d * 1e-3) * 1e12;
    const sS = c.slider({ label: S.S, unit: S.cm2, min: 100, max: 400, step: 25, value: Scm, onInput: (v) => { Scm = v; cE.clear(); } });
    const dS = c.slider({ label: S.d, unit: S.mm, min: 1, max: 10, step: 0.5, value: dmm, digits: 1, onInput: (v) => { dmm = v; cE.clear(); } });
    const eS = c.select<DielId>({ label: S.diel, options: DIELECTRICS.map((d) => ({ value: d.id, text: S.names[d.id] })), value: diel, onChange: (v) => { diel = v; cE.clear(); } });
    const cE = c.entry({ label: S.C, unit: S.pF });
    type Row = { diel: DielId; S: number; d: number; C: number; ok: boolean };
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

    c.loop((dt) => {
      shown += (Cpf() - shown) * Math.min(1, dt * 5);
      st.begin();
      kit.box(ctx, 14, 14, 872, 412, '#fff', D.rule, 8);
      const cx = 240, cy = 225, len = Math.sqrt(Scm) * 12, gap = dmm * 16;
      kit.txt(ctx, S.side, 30, 34, { size: 12, align: 'left', color: D.mute });
      J.plates(ctx, cx, cy, len, gap, FILL[diel], 0.6);
      for (let x = cx - len / 2 + 12; x < cx + len / 2 - 4; x += 22) kit.arrow(ctx, x, cy - gap / 2 + 3, x, cy + gap / 2 - 3, 'rgba(29,43,216,0.45)', 1.2, 6);
      if (diel !== 'air') kit.txt(ctx, S.names[diel], cx, cy, { size: 12, weight: 600, color: D.ink, bg: 'rgba(255,255,255,0.8)' });
      // dimension: d
      const xd = cx + len / 2 + 26;
      kit.line(ctx, cx + len / 2 + 6, cy - gap / 2, xd + 6, cy - gap / 2, D.ac, 0.8, [3, 3]); kit.line(ctx, cx + len / 2 + 6, cy + gap / 2, xd + 6, cy + gap / 2, D.ac, 0.8, [3, 3]);
      kit.arrow(ctx, xd, cy, xd, cy - gap / 2, D.ac, 1.3, 6); kit.arrow(ctx, xd, cy, xd, cy + gap / 2, D.ac, 1.3, 6);
      kit.txt(ctx, `d = ${c.n(dmm, 1)} ${S.mm}`, xd + 8, cy, { size: 12, align: 'left', color: D.ac, bg: '#fff' });
      // leads to the meter
      B.wire(ctx, [[cx, cy - gap / 2 - 8], [cx, 50], [600, 50], [600, 300], [650, 300], [650, 254]]);
      B.wire(ctx, [[cx, cy + gap / 2 + 8], [cx, 400], [720, 400], [720, 254]]);
      // top view
      const s = Math.sqrt(Scm) * 4.5, tx = 480 - s / 2, ty = 330 - s / 2;
      kit.txt(ctx, S.top, 480, 262, { size: 12, color: D.mute });
      kit.box(ctx, tx, ty, s, s, '#d5d9e0', D.metalDark, 2);
      kit.txt(ctx, `S = ${Scm} ${S.cm2}`, 480, 330, { size: 12, weight: 600 });
      J.multimeter(ctx, 620, 100, c.n(shown, 1), S.pF, 'C');
      kit.txt(ctx, S.meter, 685, 86, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('Ара қашықтықты өзгертіп, өлшегіштің көрсетуін жазыңыз.', 'Change the distance and record the meter reading.'));
  },
});
