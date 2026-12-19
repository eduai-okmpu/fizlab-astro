/** 11.1B-5 AC power and rms values: an AC lamp and an identical DC lamp; set the DC voltage until a photometer shows equal brightness, read the AC amplitude on a scope and find U_m/U. */
import * as kit from '../../kit';
import * as L from '../_lib/L-osc';
import { wire, bulb } from '../_lib/B-circuit';
import { scopeScreen, scopeTrace, lcd } from '../_lib/K-mag';
import { cap, pu } from '../_lib/P-ac';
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
      'Айнымалы кернеудің амплитудасын таңдаңыз. Осциллографтың сезгіштігін (В/бөл.) кернеу экранға сиятындай етіп орнатыңыз.',
      'Тұрақты кернеуді фотометр тілшесі нөлге келгенше (шамдардың жарықтылығы тең болғанша) біртіндеп өзгертіңіз.',
      'Осциллографтан амплитуданы $U_m$ оқып енгізіңіз де, кестеге жазыңыз. Кестеде $U_m/U$ қатынасы есептеледі.',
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
      'Choose the amplitude of the AC voltage. Set the oscilloscope sensitivity (V/div) so that the trace fits on the screen.',
      'Change the DC voltage step by step until the photometer needle is at zero (the lamps are equally bright).',
      'Read the peak voltage $U_m$ on the oscilloscope, enter it and record. The table works out the ratio $U_m/U$.',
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
const SC = { x: 590, y: 34, w: 280, h: 200, nx: 10, ny: NY };
const P: L.Plot = { x: 636, y: 316, w: 230, h: 112, x0: 0, x1: 40, y0: 0, y1: 20 };
type Row = { Um: number; U: number; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Айнымалы және тұрақты кернеу көздеріне қосылған екі шам, фотометр, осциллограф және лездік қуат графигі', Um: 'Айнымалы кернеу амплитудасы', Udc: 'Тұрақты кернеу U', vd: 'Осциллограф сезгіштігі', read: 'Осциллограф бойынша U_m', need: 'Амплитуданы вольтпен енгізіңіз.', off: 'Сызық экраннан шығып кетті — сезгіштікті азайтыңыз (В/бөл. үлкенірек).', unbal: 'Шамдардың жарықтылығы әлі тең емес: тұрақты кернеуді фотометр тілшесі нөлге келгенше өзгертіңіз.', ok: 'Дұрыс оқыдыңыз!', bad: (v: string) => `Амплитуда дұрыс оқылмады: U_m = ${v} В.`, ac: 'Айнымалы ток көзі', dc: 'Тұрақты ток көзі', phot: 'Фотометр', eq: 'тең', p: 'Лездік қуат p(t)', col: { n: '№', Um: 'U_m, В', U: 'U, В', r: 'U_m/U', P: 'P = U²/R, Вт', ch: 'Тексеру' }, chart: 'Тұрақты кернеудің айнымалы кернеу амплитудасына тәуелділігі' },
      { scene: 'Two lamps on an AC and a DC source, a photometer, an oscilloscope and a graph of instantaneous power', Um: 'AC peak voltage', Udc: 'DC voltage U', vd: 'Scope sensitivity', read: 'U_m from the scope', need: 'Enter the peak voltage in volts.', off: 'The trace is off the screen: make the scope less sensitive (more V/div).', unbal: 'The lamps are not equally bright yet: change the DC voltage until the photometer needle is at zero.', ok: 'Read correctly!', bad: (v: string) => `The peak voltage is not read right: U_m = ${v} V.`, ac: 'AC source', dc: 'DC source', phot: 'Photometer', eq: 'equal', p: 'Instantaneous power p(t)', col: { n: 'No.', Um: 'U_m, V', U: 'U, V', r: 'U_m/U', P: 'P = U²/R, W', ch: 'Check' }, chart: 'DC voltage against the AC peak voltage' },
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
      const ok = Math.abs(a - Um) <= (MINOR * vd) / 2 + 1e-9;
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

    c.loop((dt, t) => {
      const Pac = meanPower(Um), Pdc = dcPower(Udc), b = balance(Um, Udc);
      needle += (b - needle) * Math.min(1, dt * 5);
      st.begin();
      // AC source and lamp 1 (top), DC source and lamp 2 (bottom)
      L.generator(ctx, 20, 30, 160, S.ac, String(F), hz, 2 * t);
      wire(ctx, [[160, 114], [240, 114], [240, 170], [282, 170]]); wire(ctx, [[134, 114], [134, 186], [318, 186], [318, 170]]);
      bulb(ctx, 300, 176, Pac / 9);
      kit.box(ctx, 20, 270, 160, 110, '#e9eaee', D.line, 8);
      kit.txt(ctx, S.dc, 100, 284, { size: 11, color: D.mute });
      lcd(ctx, 32, 296, 136, 36, c.n(Udc, 1), V);
      kit.circle(ctx, 134, 354, 6, '#c9ccd3', D.ink, 1.2); kit.circle(ctx, 160, 354, 6, D.red, D.ink, 1.2);
      kit.txt(ctx, '−', 118, 354, { size: 13, weight: 700 }); kit.txt(ctx, '+', 176, 340, { size: 12, weight: 700, color: D.red });
      wire(ctx, [[160, 354], [240, 354], [240, 410], [282, 410]]); wire(ctx, [[134, 360], [134, 426], [318, 426], [318, 410]]);
      bulb(ctx, 300, 416, Pdc / 9);
      cap(ctx, `${c.n(Pac, 2)} ${Wt}`, 380, 140, D.mute, 11); cap(ctx, `${c.n(Pdc, 2)} ${Wt}`, 380, 380, D.mute, 11);
      // photometer: two halves lit by the lamps, and a zero-centre needle
      kit.box(ctx, 400, 200, 150, 130, '#f2f3f6', D.line, 8);
      kit.txt(ctx, S.phot, 475, 214, { size: 11, color: D.mute });
      const lum = (p: number) => Math.round(120 + 135 * Math.min(1, p / 9));
      ctx.fillStyle = `rgb(${lum(Pac)},${lum(Pac)},${Math.round(lum(Pac) * 0.8)})`; ctx.fillRect(414, 226, 61, 36);
      ctx.fillStyle = `rgb(${lum(Pdc)},${lum(Pdc)},${Math.round(lum(Pdc) * 0.8)})`; ctx.fillRect(475, 226, 61, 36);
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.2; ctx.strokeRect(414, 226, 122, 36);
      kit.txt(ctx, '~', 444, 244, { size: 16, weight: 600 }); kit.txt(ctx, '=', 505, 244, { size: 16, weight: 600 });
      kit.scale(ctx, { x: 420, y: 302, from: -1, to: 1, px: 55, minor: 0.25, major: 1, tick: 9, size: 10, side: -1, fmt: (v) => (v === 0 ? '0' : v < 0 ? '−' : '+') });
      kit.line(ctx, 475 + needle * 55, 272, 475 + needle * 55, 304, D.red, 2.2);
      if (balanced(Um, Udc)) kit.txt(ctx, S.eq, 475, 344, { size: 11, weight: 600, color: D.green });
      // the scope shows u(t) of the AC lamp: two periods across the screen
      scopeScreen(ctx, SC, `${vd} ${pu('Vdiv', c.lang)}   ·   4 ${L.u('ms', c.lang)}/${L.u('div', c.lang)}`);
      scopeTrace(ctx, SC, (u) => (Um / vd) * Math.sin(4 * Math.PI * u), '#2b8a3e');
      // graph of instantaneous power with its mean and the DC power
      L.plotPanel(ctx, P, { mx: 10, my: 5, xl: c.t('t, мс', 't, ms'), yl: `p, ${Wt}`, lang: c.lang, dx: 0 });
      L.plotFn(ctx, P, (ms) => power(Um, ms / 1000), D.orange, 2);
      kit.line(ctx, P.x, L.py(P, Math.min(Pac, P.y1)), P.x + P.w, L.py(P, Math.min(Pac, P.y1)), D.orange, 1.5, [6, 4]);
      kit.line(ctx, P.x, L.py(P, Math.min(Pdc, P.y1)), P.x + P.w, L.py(P, Math.min(Pdc, P.y1)), D.ac, 1.8);
      kit.txt(ctx, S.p, P.x + P.w / 2, P.y - 12, { size: 11, color: D.ink });
      kit.txt(ctx, `R = ${RL} ${L.u('Ohm', c.lang)}`, 475, 368, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('Тұрақты кернеуді шамдардың жарықтылығы тең болғанша өзгертіңіз, сосын осциллографтан амплитуданы оқыңыз.', 'Change the DC voltage until the lamps are equally bright, then read the peak voltage on the oscilloscope.'));
  },
});
