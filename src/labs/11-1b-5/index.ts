/** 11.1B-5 AC power and rms values: an AC lamp and an identical DC lamp; set the DC voltage until a photometer shows equal brightness, read the AC amplitude on a scope and find U_m/U. */
import * as kit from '../../kit';
import * as L from '../_lib/L-osc';
import { wire, bulb } from '../_lib/B-circuit';
import { scopeScreen, scopeTrace, lcd } from '../_lib/K-mag';
import { pu } from '../_lib/P-ac';
import { acFlow } from '../_lib/QA-A';
import { RL, F, VDIV, NY, MINOR, power, meanPower, dcPower, rms, balance, balanced, onScreen } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Айнымалы токтың әсерлік (әрекеттік) мәнінің мағынасын түсіну: айнымалы және тұрақты ток шамдарының жарықтылығын теңестіріп, кернеудің амплитудалық мәні мен әсерлік мәнінің қатынасын табу.',
    equipment: ['Айнымалы кернеу көзі ($50$ Гц, амплитудасы реттелетін)', 'Реттелетін тұрақты кернеу көзі және цифрлық вольтметр', 'Екі бірдей шам ($R = 12$ Ом)', 'Фотометр', 'Осциллограф'],
    theory: [
      'Резистордағы айнымалы токтың лездік қуаты $p = {u^2}/R$ уақыт бойынша өзгеріп, $0$ мен $P_m = {U_m^2}/R$ аралығында тербеледі. Оның бір период ішіндегі орташа мәні: $$P = {U_m^2}/{2R}$$',
      'Айнымалы токтың әсерлік мәні — резисторда сондай уақытта сондай жылу бөлетін тұрақты токтың мәні. ${U^2}/R = {U_m^2}/{2R}$ теңдігінен: $$U = {U_m}/{√2} ≈ 0,707 U_m, I = {I_m}/{√2}$$',
      'Вольтметрлер мен амперметрлер айнымалы кернеу мен токтың әсерлік мәндерін көрсетеді. Мысалы, желідегі $220$ В — әсерлік мән, оның амплитудасы $U_m = 220 · √2 ≈ 311$ В.',
    ],
    steps: [
      'Айнымалы кернеудің амплитудасын жүгірткімен таңдаңыз. «Осциллограф сезгіштігін» сызық экранға сиятындай, бірақ мүмкіндігінше биік болатындай етіп таңдаңыз.',
      '«Тұрақты кернеу U» жүгірткісімен шамдардың жарықтылығын теңестіріңіз: фотометрдің екі өрісі бірдей жарық, тілшесі нөлде болуы керек.',
      'Осциллографта шыңнан ойысқа дейінгі қашықтықты бөліктермен санап, оны екіге бөліңіз де, сезгіштікке көбейтіп, амплитуданы $U_m$ табыңыз. Оны енгізіп, «Кестеге жазу» батырмасын басыңыз. Кестеде $U_m/U$ қатынасы мен қуат есептеледі.',
      'Тәжірибені әртүрлі амплитудалар үшін қайталаңыз. $U(U_m)$ графигінің еңісін $1/{√2}$ мәнімен салыстырыңыз.',
    ],
    questions: [
      'Шамдардың жарықтылығы тең болғанда олардың қуаттары туралы не айтуға болады?',
      'Тәжірибеде $U_m/U$ қатынасы неге тең шықты? Оны $√2$ мәнімен салыстырыңыз.',
      'Неліктен айнымалы токтың орташа қуаты ең үлкен лездік қуаттың жартысына тең?',
      'Желідегі кернеу $220$ В болса, оның амплитудасы қандай? Неліктен конденсаторды осы кернеуге таңдағанда амплитудаға қарау керек?',
    ],
  },
  en: {
    aim: 'To understand the meaning of the rms (effective) value of alternating current: make an AC lamp and a DC lamp equally bright and find the ratio of the peak voltage to the rms voltage.',
    equipment: ['An AC source ($50$ Hz, adjustable amplitude)', 'An adjustable DC source with a digital voltmeter', 'Two identical lamps ($R = 12$ Ω)', 'A photometer', 'An oscilloscope'],
    theory: [
      'The instantaneous power of AC in a resistor, $p = {u^2}/R$, changes in time between $0$ and $P_m = {U_m^2}/R$. Its mean value over a period is $$P = {U_m^2}/{2R}$$',
      'The rms (effective) value of AC is the direct current that gives out the same heat in the same resistor in the same time. From ${U^2}/R = {U_m^2}/{2R}$: $$U = {U_m}/{√2} ≈ 0.707 U_m, I = {I_m}/{√2}$$',
      'AC voltmeters and ammeters show rms values. For example, the $220$ V of the mains is an rms value; its peak is $U_m = 220 · √2 ≈ 311$ V.',
    ],
    steps: [
      'Choose the amplitude of the AC voltage with its slider. Choose the "Scope sensitivity" so that the trace fits on the screen but is as tall as possible.',
      'Use the "DC voltage U" slider to make the lamps equally bright: both fields of the photometer must look the same and its needle must be at zero.',
      'On the oscilloscope count the divisions from a crest to a trough, halve the number and multiply by the sensitivity to get the peak voltage $U_m$. Enter it and press "Record in the table". The table works out the ratio $U_m/U$ and the power.',
      'Repeat for several amplitudes. Compare the gradient of the graph $U(U_m)$ with $1/{√2}$.',
    ],
    questions: [
      'What can you say about the powers of the lamps when they are equally bright?',
      'What ratio $U_m/U$ did you get? Compare it with $√2$.',
      'Why is the mean power of AC half of the largest instantaneous power?',
      'The mains voltage is $220$ V. What is its peak value? Why must a capacitor for the mains be chosen by the peak value?',
    ],
  },
};

const W = 900, H = 470;
const SC = { x: 486, y: 30, w: 380, h: 200, nx: 10, ny: NY };
const P: L.Plot = { x: 534, y: 318, w: 330, h: 110, x0: 0, x1: 40, y0: 0, y1: 20 };
const LX = 330, LA = 134, LD = 452; // x of the lamps, y of the bases of the AC and DC lamps
const PH = { x: 262, y: 186, w: 136, h: 168 }; // photometer
type Row = { Um: number; U: number; ok: boolean };
/** The top of a "nice" axis for a largest value v. */
const niceTop = (v: number) => [2, 5, 10, 20].find((q) => q >= v * 1.1) ?? 20;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Айнымалы және тұрақты кернеу көздеріне қосылған екі шам, фотометр, осциллограф және лездік қуат графигі', Um: 'Айнымалы кернеу амплитудасы', Udc: 'Тұрақты кернеу U', vd: 'Осциллограф сезгіштігі', read: 'Осциллограф бойынша U_m', need: 'Амплитуданы вольтпен енгізіңіз.', off: 'Сызық экраннан шығып кетті — сезгіштікті азайтыңыз (В/бөл. үлкенірек).', unbal: 'Шамдардың жарықтылығы әлі тең емес: тұрақты кернеуді фотометр тілшесі нөлге келгенше өзгертіңіз.', ok: 'Дұрыс оқыдыңыз!', bad: (v: string) => `Амплитуда дұрыс оқылмады: U_m = ${v} В.`, ac: 'Айнымалы ток көзі', dc: 'Тұрақты ток көзі', phot: 'Фотометр', eq: 'тең', p: 'Лездік қуат p(t)', mean: 'орташа', pdc: 'тұрақты ток', col: { n: '№', Um: 'U_m, В', U: 'U, В', r: 'U_m/U', P: 'P = U²/R, Вт', ch: 'Тексеру' }, chart: 'Тұрақты кернеудің айнымалы кернеу амплитудасына тәуелділігі' },
      { scene: 'Two lamps on an AC and a DC source, a photometer, an oscilloscope and a graph of instantaneous power', Um: 'AC peak voltage', Udc: 'DC voltage U', vd: 'Scope sensitivity', read: 'U_m from the scope', need: 'Enter the peak voltage in volts.', off: 'The trace is off the screen: make the scope less sensitive (more V/div).', unbal: 'The lamps are not equally bright yet: change the DC voltage until the photometer needle is at zero.', ok: 'Read correctly!', bad: (v: string) => `The peak voltage is not read right: U_m = ${v} V.`, ac: 'AC source', dc: 'DC source', phot: 'Photometer', eq: 'equal', p: 'Instantaneous power p(t)', mean: 'mean', pdc: 'DC lamp', col: { n: 'No.', Um: 'U_m, V', U: 'U, V', r: 'U_m/U', P: 'P = U²/R, W', ch: 'Check' }, chart: 'DC voltage against the AC peak voltage' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, V = L.u('V', c.lang), Wt = L.u('W', c.lang), hz = L.u('Hz', c.lang);
    let Um = 6, Udc = 2, vd = 2, needle = 0;
    const umS = c.slider({ label: S.Um, unit: V, min: 2, max: 15, step: 0.5, value: Um, digits: 1, onInput: (v) => { Um = v; uE.clear(); } });
    const dcS = c.slider({ label: S.Udc, unit: V, min: 0, max: 12, step: 0.1, value: Udc, digits: 1, onInput: (v) => { Udc = v; } });
    const vSel = c.select<string>({ label: S.vd, options: VDIV.map((q) => ({ value: String(q), text: `${q} ${pu('Vdiv', c.lang)}` })), value: '2', onChange: (v) => { vd = Number(v); } });
    const uE = c.entry({ label: S.read, unit: V });
    const recB = c.button(c.w.record, () => {
      if (!onScreen(Um, vd)) { c.msg.say(S.off); return; }
      if (!balanced(Um, Udc)) { c.msg.say(S.unbal); return; }
      const a = uE.read();
      if (a === null || a <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - Um) <= (MINOR * vd) / 2 + 1e-9 + kit.slack(Um);
      table.add({ Um: a, U: Udc, ok });
      pts.points.push([a, Udc]); pts.points.sort((p, q) => p[0] - q[0]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(Um, 1)));
      c.result({ Um_V: a, U_dc_V: Udc, ratio: a / Udc });
    }, 'pri');
    c.panel(c.group('', umS.el, vSel.el, uE.el), c.group('', dcS.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.Um, cell: (r) => c.n(r.Um, 1) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.r, cell: (r) => (r.U > 0 ? c.n(r.Um / r.U, 2) : '—') },
      { head: S.col.P, cell: (r) => c.n(dcPower(r.U), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('U_m, В', 'U_m, V'), yLabel: c.t('U, В', 'U, V'), x: [0, 16], y: [0, 12], legend: true });
    chart.add({ name: c.t('U = U_m/√2', 'U = U_m/√2'), color: '#adb5bd', points: [[0, 0], [16, rms(16)]], dash: [5, 4] });
    const pts = chart.add({ name: c.t('тәжірибе', 'experiment'), color: '#2f6fdf', points: [], dots: true });

    c.view3d(() => ({ Um, Udc }));
    c.loop((dt, t) => {
      const Pac = meanPower(Um), Pdc = dcPower(Udc), b = balance(Um, Udc);
      needle += (b - needle) * Math.min(1, dt * 5);
      st.begin();
      // AC source and its lamp (top)
      L.generator(ctx, 20, 30, 160, S.ac, String(F), hz, 2 * t);
      wire(ctx, [[160, 114], [230, 114], [230, LA - 1], [LX - 22, LA - 1]]);
      wire(ctx, [[134, 114], [134, 160], [376, 160], [376, LA - 1], [LX + 22, LA - 1]]);
      acFlow(ctx, [[160, 114], [230, 114], [230, LA - 1], [LX - 24, LA - 1]], 2 * Math.PI * 1.2 * t, Math.min(9, Um * 0.6));
      // DC source and its lamp (bottom)
      kit.box(ctx, 20, 318, 160, 110, '#e9eaee', D.line, 8);
      kit.txt(ctx, S.dc, 100, 332, { size: 11, color: D.mute });
      lcd(ctx, 32, 344, 136, 36, c.n(Udc, 1), V);
      kit.circle(ctx, 134, 404, 6, '#c9ccd3', D.ink, 1.2); kit.circle(ctx, 160, 404, 6, D.red, D.ink, 1.2);
      kit.txt(ctx, '−', 118, 404, { size: 13, weight: 700 }); kit.txt(ctx, '+', 160, 390, { size: 12, weight: 700, color: D.red });
      wire(ctx, [[160, 404], [230, 404], [230, LD - 1], [LX - 22, LD - 1]]);
      wire(ctx, [[134, 410], [134, 462], [376, 462], [376, LD - 1], [LX + 22, LD - 1]]);
      // light from each lamp onto its half of the photometer
      const beam = (y0: number, y1: number, p: number) => {
        const a = Math.min(0.35, 0.05 + p / 30);
        const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(255,214,90,${a})`); g.addColorStop(1, 'rgba(255,214,90,0.04)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(LX - 10, y0); ctx.lineTo(LX + 10, y0); ctx.lineTo(LX + 50, y1); ctx.lineTo(LX - 50, y1); ctx.closePath(); ctx.fill();
      };
      if (Pac > 0.05) beam(LA - 36, PH.y, Pac);
      if (Pdc > 0.05) beam(LD - 36, PH.y + PH.h, Pdc);
      bulb(ctx, LX, LA, Pac / 9);
      bulb(ctx, LX, LD, Pdc / 9);
      kit.txt(ctx, `R = ${RL} ${L.u('Ohm', c.lang)}`, LX + 34, LA - 30, { size: 11, align: 'left', color: D.mute });
      kit.txt(ctx, `R = ${RL} ${L.u('Ohm', c.lang)}`, LX + 34, LD - 30, { size: 11, align: 'left', color: D.mute });
      // photometer: the upper field lit by the AC lamp, the lower one by the DC lamp, and a zero-centre needle
      kit.box(ctx, PH.x, PH.y, PH.w, PH.h, '#f2f3f6', D.line, 8);
      kit.txt(ctx, S.phot, LX, PH.y + 13, { size: 11, color: D.mute });
      const lum = (p: number) => Math.round(90 + 165 * Math.min(1, Math.sqrt(p / 9)));
      const fx = PH.x + 16, fw = PH.w - 32;
      ctx.fillStyle = `rgb(${lum(Pac)},${lum(Pac)},${Math.round(lum(Pac) * 0.8)})`; ctx.fillRect(fx, PH.y + 26, fw, 38);
      ctx.fillStyle = `rgb(${lum(Pdc)},${lum(Pdc)},${Math.round(lum(Pdc) * 0.8)})`; ctx.fillRect(fx, PH.y + 64, fw, 38);
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.2; ctx.strokeRect(fx, PH.y + 26, fw, 76); kit.line(ctx, fx, PH.y + 64, fx + fw, PH.y + 64, D.line, 1);
      kit.txt(ctx, '~', LX, PH.y + 45, { size: 16, weight: 600 }); kit.txt(ctx, '=', LX, PH.y + 83, { size: 16, weight: 600 });
      kit.scale(ctx, { x: LX - 50, y: PH.y + 140, from: -1, to: 1, px: 50, minor: 0.25, major: 1, tick: 9, size: 10, side: -1, fmt: (v) => (v === 0 ? '0' : v < 0 ? '−' : '+') });
      kit.line(ctx, LX + needle * 50, PH.y + 112, LX + needle * 50, PH.y + 142, D.red, 2.2);
      if (balanced(Um, Udc)) kit.txt(ctx, S.eq, LX + 44, PH.y + 116, { size: 11, weight: 600, color: D.green });
      // the scope shows u(t) of the AC lamp: two periods across the screen
      scopeScreen(ctx, SC, `${vd} ${pu('Vdiv', c.lang)}   ·   4 ${L.u('ms', c.lang)}/${L.u('div', c.lang)}`);
      scopeTrace(ctx, SC, (u) => (Um / vd) * Math.sin(4 * Math.PI * u), '#2b8a3e');
      // graph of instantaneous power with its mean and the DC power
      const top = niceTop((Um * Um) / RL);
      const pp: L.Plot = { ...P, y1: top };
      const my = top === 2 ? 0.5 : top === 5 ? 1 : top === 10 ? 2 : 5;
      L.plotPanel(ctx, pp, { mx: 10, my, ny: 5, xl: c.t('t, мс', 't, ms'), yl: `p, ${Wt}`, lang: c.lang, dx: 0, dy: top < 4 ? 1 : 0 });
      L.plotFn(ctx, pp, (ms) => power(Um, ms / 1000), D.orange, 2);
      kit.line(ctx, pp.x, L.py(pp, Math.min(Pac, top)), pp.x + pp.w, L.py(pp, Math.min(Pac, top)), D.orange, 1.5, [6, 4]);
      kit.line(ctx, pp.x, L.py(pp, Math.min(Pdc, top)), pp.x + pp.w, L.py(pp, Math.min(Pdc, top)), D.ac, 1.8);
      kit.txt(ctx, S.p, pp.x + pp.w, pp.y - 12, { size: 11, align: 'right', color: D.ink });
      kit.txt(ctx, `— ${S.mean}`, pp.x + 40, pp.y - 12, { size: 10, align: 'left', color: D.orange });
      kit.txt(ctx, `— ${S.pdc}`, pp.x + 130, pp.y - 12, { size: 10, align: 'left', color: D.ac });
    });
    c.msg.say(c.t('Тұрақты кернеуді шамдардың жарықтылығы тең болғанша өзгертіңіз, сосын осциллографтан амплитуданы оқыңыз.', 'Change the DC voltage until the lamps are equally bright, then read the peak voltage on the oscilloscope.'));
  },
});
