/** 10.4B-3 Self-induction: two lamps, one in series with a coil, and an oscilloscope trace of the coil current; τ = L/R gives L. */
import * as kit from '../../kit';
import { COILS, EMF, R_COIL, tau, rise, decay, selfEmf, inductanceFrom, timeBase, fieldEnergy } from './physics';
import { cell, key, lamp, resistor, wire, node } from '../_lib/B-circuit';
import { inductor, scopeScreen, scopeTrace, type Scope } from '../_lib/K-mag';
import { zoom } from '../_lib/QA-A';
import { panel } from '../_lib/QA-K';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Өздік индукция құбылысын бақылау және катушка тогының өсу уақытын осциллографпен өлшеп, оның индуктивтілігін анықтау.',
    equipment: ['Өзексіз, түзу темір өзекті және тұйық темір өзекті катушкалар (орам кедергісі $10$ Ом)', 'Екі бірдей шам, кедергілер қорабы', 'Ток көзі ($ε = 6$ В), кілт', 'Электрондық осциллограф'],
    theory: [
      'Катушкадағы ток өзгергенде оның өз магнит ағыны да өзгереді де, катушканың өзінде ЭҚК пайда болады. Бұл — өздік индукция: $$ε_"өз" = -L {ΔI}/{Δt}$$ мұндағы $L$ — катушканың индуктивтілігі, өлшем бірлігі генри (Гн). Өзекке темір салса, $L$ бірнеше есе артады.',
      'Тізбекті тұйықтағанда өздік индукция ЭҚК-і токтың өсуіне кедергі жасайды, сондықтан катушка тогы бірден емес, біртіндеп өседі: $$I = ε/R (1 - e^{-t/τ})$$ мұндағы $τ = L/R$ — уақыт тұрақтысы. $t = τ$ уақытта ток ең үлкен мәнінің $63$ %-на жетеді.',
      'Тізбекті ажыратқанда катушка магнит өрісінің энергиясы $W = {L I^2}/2$ токты біраз уақыт ұстап тұрады, сондықтан шам жарқ етеді.',
    ],
    steps: [
      'Катушканы және катушка тармағындағы қосымша кедергіні $R_0$ таңдаңыз (тармақтың толық кедергісі $R = R_0 + r$, $r = 10$ Ом). «Кілтті тұйықтау» батырмасын басыңыз: қай шам кешігіп жанатынын байқаңыз.',
      'Осциллограф экранында катушка тогының өсуін қараңыз. Қисық $0,63 I_"max"$ сызығын қиып өтетін уақытты $τ$ ұлғайтқыштан оқыңыз (бөлік құны экран астында жазылған).',
      '$τ$ мәнін кестеге жазыңыз, индуктивтілік $L = τR$ есептеледі.',
      'Әртүрлі $R$ және өзек үшін қайталаңыз. Кілтті ажыратып, шамдардың қалай жанатынын байқаңыз.',
    ],
    questions: [
      'Неге катушкасы бар тармақтағы шам кешігіп жанады?',
      'Темір өзек катушканың индуктивтілігін қалай өзгертеді?',
      'Кедергіні арттырғанда $τ$ қалай өзгереді? $τ(1/R)$ графигі неге түзу?',
      'Неге тізбекті ажыратқанда шам жарқ етеді? Энергия қайдан алынады?',
    ],
  },
  en: {
    aim: 'To observe self-induction and to find the inductance of a coil by measuring with an oscilloscope how fast its current grows.',
    equipment: ['Coils without a core, with a straight iron rod and with a closed iron core (winding resistance $10$ Ω)', 'Two identical lamps, a resistance box', 'A power supply ($ε = 6$ V) and a switch', 'An electronic oscilloscope'],
    theory: [
      'When the current in a coil changes, its own magnetic flux changes too, and an EMF is induced in the coil itself. This is self-induction: $$ε_"self" = -L {ΔI}/{Δt}$$ where $L$ is the inductance of the coil, measured in henries (H). An iron core makes $L$ many times larger.',
      'When the circuit is closed, the EMF of self-induction holds back the growth of the current, so the coil current rises gradually: $$I = ε/R (1 - e^{-t/τ})$$ where $τ = L/R$ is the time constant. At $t = τ$ the current reaches $63$ % of its final value.',
      'When the circuit is opened, the energy of the coil’s magnetic field $W = {L I^2}/2$ keeps the current going for a short time, so a lamp flashes.',
    ],
    steps: [
      'Choose the coil and the added resistance $R_0$ in the coil branch (the total resistance of the branch is $R = R_0 + r$, $r = 10$ Ω). Press "Close the switch" and see which lamp lights late.',
      'Watch the coil current grow on the oscilloscope. Read the time $τ$ when the curve crosses the $0.63 I_"max"$ line on the magnifier (the time per division is written under the screen).',
      'Record $τ$; the inductance $L = τR$ is worked out.',
      'Repeat for different $R$ and cores. Open the switch and see how the lamps behave.',
    ],
    questions: [
      'Why does the lamp in the branch with the coil light late?',
      'How does an iron core change the inductance of a coil?',
      'How does $τ$ change when the resistance is increased? Why is the graph of $τ$ against $1/R$ a straight line?',
      'Why does a lamp flash when the circuit is opened? Where does the energy come from?',
    ],
  },
};

const W = 900, H = 480, SC: Scope = { x: 470, y: 30, w: 400, h: 280, nx: 10, ny: 8 }, FULL = 6, SWEEP = 1.6;
const COLS = ['#2f6fdf', '#2b8a3e', '#d9822b'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Екі шамы бар тізбек: біреуі резистормен, екіншісі катушкамен; осциллограф', coil: 'Катушка', R: 'Қосымша кедергі R₀', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', tau: 'Уақыт тұрақтысы τ', need: 'τ мәнін жазыңыз.', first: 'Алдымен кілтті тұйықтап, экрандағы қисық толық сызылғанша күтіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. τ = ${v} мс.`, zoom: 'Ұлғайтқыш', div: (v: string) => `${v} мс/бөл.`, lamp: 'шам', line: '0,63 Imax', info: 'Катушка тармағы', iNow: 'Катушка тогы', eSelf: 'Өздік индукция ЭҚК-і', wF: 'Магнит өрісінің энергиясы', yName: 'I (катушка тогы)', col: { n: '№', c: 'Катушка', R: 'R, Ом', tau: 'τ, мс', L: 'L = τR, Гн', ch: 'Тексеру' }, chart: 'Уақыт тұрақтысының 1/R-ге тәуелділігі', ms: 'мс', Om: 'Ом' },
      { scene: 'A circuit with two lamps, one with a resistor and one with a coil; an oscilloscope', coil: 'Coil', R: 'Added resistance R₀', on: 'Close the switch', off: 'Open the switch', tau: 'Time constant τ', need: 'Enter τ.', first: 'First close the switch and wait until the trace is drawn across the screen.', ok: 'Correct!', bad: (v: string) => `Wrong. τ = ${v} ms.`, zoom: 'Magnifier', div: (v: string) => `${v} ms/div`, lamp: 'lamp', line: '0.63 Imax', info: 'Coil branch', iNow: 'Coil current', eSelf: 'Self-induced EMF', wF: 'Energy of the magnetic field', yName: 'I (coil current)', col: { n: 'No.', c: 'Coil', R: 'R, Ω', tau: 'τ, ms', L: 'L = τR, H', ch: 'Check' }, chart: 'Time constant against 1/R', ms: 'ms', Om: 'Ω' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ci = 1, Radd = 30, closed = false, ev: 'on' | 'off' | null = null, tEv = 0, I0 = 0, frozen = { L: COILS[1].L, R: 40 };
    const R = () => R_COIL + Radd, coil = () => COILS[ci];
    const cS = c.select<string>({ label: S.coil, options: COILS.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '1', onChange: (v) => { ci = Number(v); reset(); } });
    const rS = c.slider({ label: S.R, unit: S.Om, min: 10, max: 90, step: 10, value: 30, digits: 0, onInput: (v) => { Radd = v; reset(); } });
    const reset = () => { closed = false; ev = null; tE.clear(); };
    const onB = c.button(S.on, () => { if (closed) return; closed = true; ev = 'on'; tEv = 0; frozen = { L: coil().L, R: R() }; tE.clear(); });
    const offB = c.button(S.off, () => { if (!closed) return; closed = false; ev = 'off'; I0 = coilI(); tEv = 0; frozen = { L: coil().L, R: R() }; });
    const tE = c.entry({ label: S.tau, unit: S.ms });
    const base = () => timeBase(tau(frozen.L, frozen.R));
    const tSim = () => Math.min(1, tEv / SWEEP) * 10 * base();
    /** Coil current now (A). After opening, the current flows on through both lamps: resistance 2R. */
    const coilI = () => ev === 'on' ? rise(tSim(), frozen.L, frozen.R) : ev === 'off' ? decay(tSim(), I0, frozen.L, 2 * frozen.R) : 0;
    type Row = { c: number; R: number; tau: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (ev !== 'on' || tEv < SWEEP) { c.msg.say(S.first); return; }
      const a = tE.read();
      if (a === null || a <= 0) { c.msg.say(S.need); return; }
      const tru = tau(frozen.L, frozen.R) * 1e3, ok = Math.abs(a - tru) <= base() * 1e3 * 0.12 + kit.slack(tru);
      table.add({ c: ci, R: frozen.R, tau: a, ok });
      series[ci].points.push([1 / frozen.R, a]); series[ci].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tru, 2)));
      c.result({ coil: coil().id, R_ohm: frozen.R, tau_ms: a, L_H: Number(inductanceFrom(a / 1e3, frozen.R).toFixed(3)) });
    }, 'pri');
    c.panel(c.group('', cS.el, rS.el, c.acts(onB, offB)), c.group('', tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.c, cell: (r) => COILS[r.c][c.lang] },
      { head: S.col.R, cell: (r) => c.n(r.R, 0) },
      { head: S.col.tau, cell: (r) => c.n(r.tau, 2) },
      { head: S.col.L, cell: (r) => c.n(inductanceFrom(r.tau / 1e3, r.R), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('1/R, 1/Ом', '1/R, 1/Ω'), yLabel: c.t('τ, мс', 'τ, ms'), x: [0, 0.05], y: [0, 20], autoY: true, legend: true });
    const series = COILS.map((x, i) => chart.add({ name: x[c.lang], color: COLS[i], points: [], dots: true }));

    const curve = (u: number) => {
      if (!ev || u > tEv / SWEEP) return NaN;
      const t = u * 10 * base(), Im = EMF / frozen.R;
      return (ev === 'on' ? rise(t, frozen.L, frozen.R) : decay(t, I0, frozen.L, 2 * frozen.R)) / Im * FULL;
    };
    const screen = () => {
      scopeScreen(ctx, SC, S.div(c.n(base() * 1e3, base() < 1e-3 ? 1 : 0)));
      const y63 = SC.y + SC.h - 0.632 * FULL * (SC.h / SC.ny);
      kit.line(ctx, SC.x, y63, SC.x + SC.w, y63, D.red, 1.2, [6, 4]);
      kit.txt(ctx, S.line, SC.x + SC.w - 6, y63 + 11, { size: 11, color: D.red, align: 'right' });
      kit.txt(ctx, S.yName, SC.x + 6, SC.y + 12, { size: 11, color: D.mute, align: 'left' });
      const yM = SC.y + SC.h - FULL * (SC.h / SC.ny);
      kit.line(ctx, SC.x, yM, SC.x + SC.w, yM, D.mute, 1, [2, 4]);
      kit.txt(ctx, 'Imax', SC.x + SC.w - 6, yM - 10, { size: 11, color: D.mute, align: 'right' });
      if (ev) scopeTrace(ctx, SC, curve, '#2b8a3e', true);
    };

    c.view3d(() => ({ coil: coil(), R: R(), closed, ev, tEv, I: coilI() }));
    c.loop((dt) => {
      if (ev) tEv += dt;
      const Im = EMF / R(), i2 = coilI(), i1 = ev === 'on' ? Im : ev === 'off' ? -i2 : 0;
      st.begin();
      // circuit: lamp 1 with a resistor, lamp 2 with the coil, in parallel; switch and cell below
      wire(ctx, [[110, 180], [110, 300]]); wire(ctx, [[420, 180], [420, 300]]);
      lamp(ctx, 110, 180, 230, 180, (i1 / Im) ** 2, `${S.lamp} 1`, -1);
      resistor(ctx, 230, 180, 420, 180, `R = ${c.n(R(), 0)} ${S.Om}`, '#fff', -1);
      lamp(ctx, 110, 300, 230, 300, (i2 / Im) ** 2, `${S.lamp} 2`, 1);
      resistor(ctx, 230, 300, 300, 300, `R₀ = ${c.n(Radd, 0)} ${S.Om}`, '#fff', 1);
      inductor(ctx, 300, 420, 300, coil().core, 4);
      kit.txt(ctx, `L; r = ${c.n(R_COIL, 0)} ${S.Om}`, 360, 330, { size: 12, color: D.mute });
      wire(ctx, [[110, 300], [110, 400]]); key(ctx, 110, 400, 250, 400, closed);
      cell(ctx, 250, 400, 420, 400, { label: `ε = ${c.n(EMF, 0)} ${c.t('В', 'V')}`, side: 1 });
      wire(ctx, [[420, 400], [420, 300]]);
      node(ctx, 110, 300); node(ctx, 420, 300);
      panel(ctx, 24, 18, 400, 96, `${S.info}: R = R₀ + r = ${c.n(R(), 0)} ${S.Om}`);
      const eS = ev === 'on' ? selfEmf(tSim(), frozen.L, frozen.R) : ev === 'off' ? i2 * 2 * frozen.R : 0;
      const rows: [string, string][] = [[S.iNow, `${c.n(i2, 3)} ${c.t('А', 'A')}`], [S.eSelf, `${c.n(eS, 2)} ${c.t('В', 'V')}`], [S.wF, `${c.n(fieldEnergy(coil().L, i2) * 1e3, 1)} ${c.t('мДж', 'mJ')}`]];
      rows.forEach(([a, b], i) => { kit.txt(ctx, a, 36, 52 + i * 20, { size: 12, align: 'left', color: D.mute }); kit.txt(ctx, b, 410, 52 + i * 20, { size: 13, weight: 600, align: 'right' }); });
      // oscilloscope with a magnifier at the 63 % crossing
      screen();
      const tauX = SC.x + (Math.round(Math.min(10, tau(frozen.L, frozen.R) / base()) * 2) / 2) * SC.w / 10, y63 = SC.y + SC.h - 0.632 * FULL * (SC.h / SC.ny);
      zoom(ctx, [tauX - 40, y63 - 18, 80, 36], [470, 362, 400, 108], screen, S.zoom);
    });
    c.msg.say(c.t('Катушканы таңдап, кілтті тұйықтаңыз да, шамдарды бақылаңыз.', 'Choose a coil, close the switch and watch the lamps.'));
  },
});
