/** 11.1A-5 Adding oscillations: two generators on a two-channel oscilloscope; measure the amplitude of the sum at a phase difference, then the beat period. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as L from '../_lib/L-osc';
import { scopeScreen } from '../_lib/K-mag';
import { osc, resultant, resultantPhase, beatPeriod, envelope, rad } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Бір түзу бойымен бағытталған екі гармониялық тербелістің қосылуын зерттеу: жиіліктері бірдей тербелістердің қорытқы амплитудасының фазалар айырымына тәуелділігін және жиіліктері жақын тербелістер қосылғанда пайда болатын соғуларды зерттеу.',
    equipment: ['Екі дыбыс генераторы', 'Қосқыш (екі сигналды қосатын тізбек)', 'Екі арналы осциллограф', 'Динамик'],
    theory: [
      'Жиіліктері бірдей екі тербеліс $x_1 = A_1 cos ωt$ және $x_2 = A_2 cos(ωt + Δφ)$ қосылғанда, сол жиіліктегі гармониялық тербеліс шығады. Оның амплитудасын векторлық диаграммадан табады: $$A = √{A_1^2 + A_2^2 + 2A_1 A_2 cos Δφ}$$',
      '$Δφ = 0$ болғанда тербелістер бірін-бірі күшейтеді: $A = A_1 + A_2$. $Δφ = π$ болғанда әлсіретеді: $A = |A_1 - A_2|$.',
      'Жиіліктері жақын екі тербеліс қосылғанда қорытқы тербелістің амплитудасы баяу периодты түрде өзгереді. Бұл құбылыс соғу деп аталады. Соғу жиілігі мен периоды: $$ν_с = |ν_1 - ν_2|, T_с = 1/{|ν_1 - ν_2|}$$',
    ],
    steps: [
      '«Бірдей жиіліктер» режимін таңдаңыз. Амплитудаларды $A_1$, $A_2$ және фазалар айырымын $Δφ$ орнатыңыз.',
      'Осциллограф экранынан қорытқы (жасыл) тербелістің амплитудасын $A$ оқыңыз ($1$ бөлік $= 1$ В), енгізіп, кестеге жазыңыз. $Δφ$ мәнін $0°$-тан $360°$-қа дейін өзгертіп қайталаңыз.',
      '«Соғулар» режимін таңдаңыз, $ν_1$ мен $ν_2$ жиіліктерін жақын етіп орнатыңыз. Уақыт масштабын таңдап, экраннан соғу периодын $T_с$ (амплитуданың екі ең кіші мәнінің арасындағы уақыт) өлшеңіз.',
      'Жиіліктер айырымын өзгертіп қайталаңыз. «Тыңдау» батырмасымен соғуларды естуге болады.',
    ],
    questions: [
      'Фазалар айырымы қандай болғанда қорытқы амплитуда ең үлкен және ең кіші болды?',
      'Амплитудалары бірдей екі тербеліс $Δφ = 180°$ болғанда қосылса не болады?',
      'Жиіліктер айырымы азайғанда соғу периоды қалай өзгереді? Музыкалық аспапты баптағанда соғуларды қалай пайдаланады?',
      'Соғу кезінде қорытқы тербелістің амплитудасы қандай шектерде өзгереді?',
    ],
  },
  en: {
    aim: 'To study how two harmonic oscillations along one line add up: how the amplitude of the sum of two oscillations of equal frequency depends on their phase difference, and the beats that appear when the frequencies are close.',
    equipment: ['Two signal generators', 'A summing circuit that adds the two signals', 'A two-channel oscilloscope', 'A loudspeaker'],
    theory: [
      'Two oscillations of the same frequency $x_1 = A_1 cos ωt$ and $x_2 = A_2 cos(ωt + Δφ)$ add up to a harmonic oscillation of that frequency. Its amplitude follows from the vector (phasor) diagram: $$A = √{A_1^2 + A_2^2 + 2A_1 A_2 cos Δφ}$$',
      'At $Δφ = 0$ the oscillations reinforce each other: $A = A_1 + A_2$. At $Δφ = π$ they weaken each other: $A = |A_1 - A_2|$.',
      'When two oscillations of close frequencies add up, the amplitude of the sum rises and falls slowly and periodically. These are beats. The beat frequency and period are $$f_b = |f_1 - f_2|, T_b = 1/{|f_1 - f_2|}$$',
    ],
    steps: [
      'Choose the mode "Equal frequencies". Set the amplitudes $A_1$, $A_2$ and the phase difference $Δφ$.',
      'Read the amplitude $A$ of the sum (green trace) on the screen ($1$ division $= 1$ V), enter it and record it. Repeat for $Δφ$ from $0°$ to $360°$.',
      'Choose the mode "Beats" and set close frequencies $f_1$ and $f_2$. Choose a time base and measure the beat period $T_b$ on the screen (the time between two smallest amplitudes).',
      'Change the difference of the frequencies and repeat. Press "Listen" to hear the beats.',
    ],
    questions: [
      'At what phase difference was the amplitude of the sum largest, and at what smallest?',
      'What happens when two oscillations of equal amplitude add up with $Δφ = 180°$?',
      'How does the beat period change as the difference of the frequencies gets smaller? How are beats used to tune a musical instrument?',
      'Between what values does the amplitude of the sum change during beats?',
    ],
  },
};

const W = 900, H = 470;
const SC: L.Screen = { x: 40, y: 40, w: 520, h: 320, nx: 10, ny: 8 };
const TB = [10, 20, 50, 100, 200, 500]; // ms per division
type Mode = 'phase' | 'beats';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Екі генератор сигналы және олардың қосындысы көрсетілген осциллограф экраны мен векторлық диаграмма', mode: 'Режим', ph: 'Бірдей жиіліктер', bt: 'Соғулар', A1: 'Амплитуда A₁', A2: 'Амплитуда A₂', f1: 'Жиілік ν₁', f2: 'Жиілік ν₂', dp: 'Фазалар айырымы Δφ', tb: 'Уақыт масштабы', all: 'Барлық сигналдар', sum: 'Тек қосынды', tr: 'Көрсету', hear: 'Тыңдау: қосу / өшіру', A: 'Қосындының амплитудасы A', T: 'Соғу периоды Tс', needA: 'Қосынды амплитудасын вольтпен енгізіңіз.', needT: 'Соғу периодын секундпен енгізіңіз (жиіліктер әртүрлі болуы керек).', ok: 'Дұрыс!', bad: (v: string, un: string) => `Дәл емес: дұрыс мәні ≈ ${v} ${un}.`, vec: 'Векторлық диаграмма', meas: 'Өлшенді', theo: 'Теория', col: { n: '№', m: 'Режим', f1: 'ν₁, Гц', f2: 'ν₂, Гц', A1: 'A₁, В', A2: 'A₂, В', dp: 'Δφ, °', me: 'Өлшенді', th: 'Теория', ch: 'Тексеру' }, chA: 'Қорытқы амплитуданың фазалар айырымына тәуелділігі', chB: 'Соғу жиілігінің (1/Tс) жиіліктер айырымына тәуелділігі' },
      { scene: 'An oscilloscope screen with two generator signals and their sum, and a phasor diagram', mode: 'Mode', ph: 'Equal frequencies', bt: 'Beats', A1: 'Amplitude A₁', A2: 'Amplitude A₂', f1: 'Frequency f₁', f2: 'Frequency f₂', dp: 'Phase difference Δφ', tb: 'Time base', all: 'All signals', sum: 'Sum only', tr: 'Show', hear: 'Listen: on / off', A: 'Amplitude of the sum A', T: 'Beat period Tb', needA: 'Enter the amplitude of the sum in volts.', needT: 'Enter the beat period in seconds (the frequencies must differ).', ok: 'Correct!', bad: (v: string, un: string) => `Too far off: the right value is about ${v} ${un}.`, vec: 'Phasor diagram', meas: 'Measured', theo: 'Theory', col: { n: 'No.', m: 'Mode', f1: 'f₁, Hz', f2: 'f₂, Hz', A1: 'A₁, V', A2: 'A₂, V', dp: 'Δφ, °', me: 'Measured', th: 'Theory', ch: 'Check' }, chA: 'Amplitude of the sum against the phase difference', chB: 'Beat frequency (1/Tb) against the difference of the frequencies' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, V = L.u('V', c.lang), hz = L.u('Hz', c.lang), sU = L.u('s', c.lang), ms = L.u('ms', c.lang), dv = L.u('div', c.lang);
    let mode: Mode = 'phase', A1 = 2, A2 = 1.5, f1 = 20, f2 = 21, dp = 60, tb = 20, all = true, hear = false;
    const t1 = new E.Tone(), t2 = new E.Tone();
    c.onDestroy(() => { t1.close(); t2.close(); });
    const F2 = () => (mode === 'phase' ? f1 : f2);
    const modeSel = c.select<Mode>({ label: S.mode, options: [{ value: 'phase', text: S.ph }, { value: 'beats', text: S.bt }], value: 'phase', onChange: (v) => { mode = v; f2S.setDisabled(v === 'phase'); tb = v === 'phase' ? 20 : 200; tbSel.value = String(tb); tbSel.el.querySelector('select')!.value = String(tb); } });
    const a1S = c.slider({ label: S.A1, unit: V, min: 0.5, max: 2, step: 0.1, value: A1, onInput: (v) => { A1 = v; } });
    const a2S = c.slider({ label: S.A2, unit: V, min: 0.5, max: 2, step: 0.1, value: A2, onInput: (v) => { A2 = v; } });
    const f1S = c.slider({ label: S.f1, unit: hz, min: 10, max: 30, step: 0.1, value: f1, onInput: (v) => { f1 = v; } });
    const f2S = c.slider({ label: S.f2, unit: hz, min: 10, max: 30, step: 0.1, value: f2, onInput: (v) => { f2 = v; } });
    f2S.setDisabled(true);
    const dpS = c.slider({ label: S.dp, unit: '°', min: 0, max: 360, step: 15, value: dp, onInput: (v) => { dp = v; } });
    const tbSel = c.select<string>({ label: S.tb, options: TB.map((q) => ({ value: String(q), text: `${q} ${ms}/${dv}` })), value: '20', onChange: (v) => { tb = Number(v); } });
    const trSel = c.select<string>({ label: S.tr, options: [{ value: 'all', text: S.all }, { value: 'sum', text: S.sum }], value: 'all', onChange: (v) => { all = v === 'all'; } });
    const hearB = c.button(S.hear, () => { hear = !hear; if (!hear) { t1.off(); t2.off(); } });
    const aE = c.entry({ label: S.A, unit: V });
    const tE = c.entry({ label: S.T, unit: sU });
    type Row = { mode: Mode; f1: number; f2: number; A1: number; A2: number; dp: number; me: number; th: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      let me: number | null, th: number, ok: boolean;
      if (mode === 'phase') {
        me = aE.read(); th = resultant(A1, A2, rad(dp));
        if (me === null || me < 0) { c.msg.say(S.needA); return; }
        ok = Math.abs(me - th) <= 0.1 + kit.slack(th);
        pA.points.push([dp, me]); pA.points.sort((p, q) => p[0] - q[0]);
        cA.points = []; for (let d = 0; d <= 360; d += 5) cA.points.push([d, resultant(A1, A2, rad(d))]);
        chartA.draw();
      } else {
        me = tE.read(); th = beatPeriod(f1, f2);
        if (me === null || me <= 0 || !Number.isFinite(th)) { c.msg.say(S.needT); return; }
        ok = Math.abs(me - th) <= Math.max(0.02, 0.05 * th) + kit.slack(th);
        pB.points.push([Math.abs(f1 - f2), 1 / me]); pB.points.sort((p, q) => p[0] - q[0]);
        chartB.draw();
      }
      table.add({ mode, f1, f2: F2(), A1, A2, dp, me, th, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(th, 2), mode === 'phase' ? V : sU));
      c.result({ mode, f1_Hz: f1, f2_Hz: F2(), A1_V: A1, A2_V: A2, dphi_deg: dp, measured: me, theory: th });
    }, 'pri');
    c.panel(c.group('', modeSel.el, a1S.el, a2S.el, dpS.el), c.group('', f1S.el, f2S.el, tbSel.el, trSel.el, c.acts(hearB)), c.group('', aE.el, tE.el, c.acts(recB)));
    const unitOf = (r: Row) => (r.mode === 'phase' ? V : sU);
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => (r.mode === 'phase' ? S.ph : S.bt) },
      { head: S.col.f1, cell: (r) => c.n(r.f1, 1) },
      { head: S.col.f2, cell: (r) => c.n(r.f2, 1) },
      { head: S.col.A1, cell: (r) => c.n(r.A1, 1) },
      { head: S.col.A2, cell: (r) => c.n(r.A2, 1) },
      { head: S.col.dp, cell: (r) => String(r.dp) },
      { head: S.col.me, cell: (r) => `${r.mode === 'phase' ? 'A' : 'Tb'} = ${c.n(r.me, 2)} ${unitOf(r)}` },
      { head: S.col.th, cell: (r) => `${c.n(r.th, 2)} ${unitOf(r)}` },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chartA = c.chart({ title: S.chA, xLabel: 'Δφ, °', yLabel: c.t('A, В', 'A, V'), x: [0, 360], y: [0, 4], legend: true });
    const cA = chartA.add({ name: S.theo, color: '#9aa0ab', points: [], dash: [5, 4] });
    const pA = chartA.add({ name: S.meas, color: '#2b8a3e', points: [], dots: true });
    const chartB = c.chart({ title: S.chB, xLabel: c.t('|ν₁ − ν₂|, Гц', '|f₁ − f₂|, Hz'), yLabel: c.t('1/Tс, Гц', '1/Tb, Hz'), x: [0, 6], y: [0, 6], legend: true });
    chartB.add({ name: S.theo, color: '#9aa0ab', points: [[0, 0], [6, 6]], dash: [5, 4] });
    const pB = chartB.add({ name: S.meas, color: '#d9480f', points: [], dots: true });
    chartB.draw();

    c.view3d(() => ({ mode, A1, A2, f1, F2: F2(), dp }));
    c.loop((_dt, t) => {
      const g2 = F2(), span = (10 * tb) / 1000, phi = rad(dp);
      if (hear) { t1.set(400 + f1, 0.3 * A1 / 2); t2.set(400 + g2, 0.3 * A2 / 2); }
      st.begin();
      scopeScreen(ctx, SC);
      const n = Math.min(6000, Math.max(800, Math.round(span * Math.max(f1, g2) * 24)));
      if (all) {
        L.denseTrace(ctx, SC, (u) => osc(A1, f1, 0, u * span), 'rgba(47,111,223,0.75)', n, 1.4);
        L.denseTrace(ctx, SC, (u) => osc(A2, g2, phi, u * span), 'rgba(217,72,15,0.75)', n, 1.4);
      }
      L.denseTrace(ctx, SC, (u) => osc(A1, f1, 0, u * span) + osc(A2, g2, phi, u * span), '#2b8a3e', n, 2.2);
      if (mode === 'beats' && Math.abs(g2 - f1) > 0.05) for (const sg of [1, -1]) {
        ctx.setLineDash([5, 4]); L.denseTrace(ctx, SC, (u) => sg * envelope(A1, A2, f1, g2, phi, u * span), 'rgba(98,101,111,0.8)', 600, 1.3); ctx.setLineDash([]);
      }
      kit.txt(ctx, `1 ${V}/${dv}`, SC.x, SC.y + SC.h + 40, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, `${tb} ${ms}/${dv}`, SC.x + SC.w, SC.y + SC.h + 40, { size: 12, align: 'right', color: D.mute });
      if (all) { kit.txt(ctx, '— x₁', SC.x + 110, SC.y + SC.h + 40, { size: 12, color: '#2f6fdf' }); kit.txt(ctx, '— x₂', SC.x + 180, SC.y + SC.h + 40, { size: 12, color: '#d9480f' }); }
      kit.txt(ctx, '— x₁ + x₂', SC.x + 280, SC.y + SC.h + 40, { size: 12, color: '#2b8a3e' });
      // phasor diagram (turning slowly; in beats mode x₂ turns relative to x₁ at the beat frequency)
      kit.box(ctx, 600, 30, 280, 290, '#fbfcfd', D.line, 6);
      kit.txt(ctx, S.vec, 740, 46, { size: 12, color: D.mute });
      const cx = 740, cy = 182, k = 30, base = 2 * Math.PI * 0.15 * t, rel = mode === 'beats' ? 2 * Math.PI * (g2 - f1) * t : 0;
      kit.line(ctx, cx - 130, cy, cx + 130, cy, D.rule, 1); kit.line(ctx, cx, cy - 125, cx, cy + 125, D.rule, 1);
      const a1 = base, a2 = base + phi + rel;
      const sx = A1 * Math.cos(a1) + A2 * Math.cos(a2), sy = A1 * Math.sin(a1) + A2 * Math.sin(a2);
      L.phasor(ctx, cx, cy, A1 * k, a1, '#2f6fdf', 'A₁');
      kit.line(ctx, cx + A1 * k * Math.cos(a1), cy - A1 * k * Math.sin(a1), cx + sx * k, cy - sy * k, 'rgba(217,72,15,0.5)', 1.5, [4, 3]);
      L.phasor(ctx, cx, cy, A2 * k, a2, '#d9480f', 'A₂');
      L.phasor(ctx, cx, cy, Math.hypot(sx, sy) * k, Math.atan2(sy, sx), '#2b8a3e', 'A');
      kit.line(ctx, cx + sx * k, cy - sy * k, cx + sx * k, cy + 130, 'rgba(43,138,62,0.25)', 1, [2, 3]);
      // generator displays
      E.lcd(ctx, 668, 360, 130, `${c.t('ν', 'f')}₁ = ${c.n(f1, 1)}`, { size: 14, label: `${c.t('Генератор', 'Generator')} 1, ${hz}` });
      E.lcd(ctx, 812, 360, 130, `${c.t('ν', 'f')}₂ = ${c.n(g2, 1)}`, { size: 14, label: `${c.t('Генератор', 'Generator')} 2, ${hz}` });
      if (mode === 'phase') kit.txt(ctx, `Δφ = ${dp}° (φ₀ = ${c.n((resultantPhase(A1, A2, phi) * 180) / Math.PI, 0)}°)`, 740, 410, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('Фазалар айырымын өзгертіп, қорытқы тербеліс амплитудасын экраннан оқыңыз.', 'Change the phase difference and read the amplitude of the sum on the screen.'));
  },
});
