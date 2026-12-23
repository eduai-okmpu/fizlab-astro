/** 11.1C-2 Modulation and detection: an audio signal modulates the amplitude of a high-frequency carrier; measure the depth of modulation on a scope and see how a diode and an RC filter get the sound back. */
import * as kit from '../../kit';
import * as L from '../_lib/L-osc';
import { wire, resistor, node } from '../_lib/B-circuit';
import { scopeScreen, scopeTrace, inductor } from '../_lib/K-mag';
import { capSym, diodeSym } from '../_lib/J-circuit';
import { cap, pu } from '../_lib/P-ac';
import { dragger } from '../_lib/F-nuclear';
import { hCursor, traceIn, screenFace, magnifier, readoutStrip, scrY, scrDiv } from '../_lib/QA-E';
import { FC, SPAN, RLOAD, CAPS, VDIV, MINOR, depth, depthFrom, am, envelope, tau, detect, extremes, overModulated, follows } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Амплитудалық модуляция мен детекторлаудың мәнін түсіну: модуляцияланған тербелістің осциллограммасынан модуляция тереңдігін өлшеу және детектор сүзгісінің уақыт тұрақтысының рөлін анықтау.',
    equipment: ['Жоғары жиілікті генератор ($100$ кГц, модельде)', 'Дыбыс жиілікті генератор ($0,5$–$2$ кГц)', 'Модулятор', 'Диодты детектор, резистор ($10$ кОм) және конденсаторлар ($1$; $10$; $220$ нФ)', 'Екі осциллограф ($1$ В/бөл., $0,2$ мс/бөл.); сол жағындағысында екі өлшеу курсоры мен ұлғайтқыш бар'],
    theory: [
      'Дыбыс жиілікті тербелістер өздері алысқа таралмайды. Оларды тасымалдау үшін жоғары жиілікті тербелістердің амплитудасын дыбыс сигналының ырғағымен өзгертеді. Бұл — амплитудалық модуляция: $$u = (U_c + U_m "sin" 2πν_m t) "sin" 2πν_c t$$',
      'Модуляция тереңдігі $m = U_m/U_c$. Оны осциллограммадағы амплитуданың ең үлкен және ең кіші мәндерінен табады: $$m = {U_"max" - U_"min"}/{U_"max" + U_"min"}$$ $m > 1$ болғанда (асқын модуляция) дыбыс бұрмаланады.',
      'Қабылдағышта сигналды детекторлайды: диод токты тек бір бағытта өткізеді, ал конденсатор мен резистордан тұратын сүзгі жоғары жиілікті құраушыны тегістеп, тек дыбыс сигналын қалдырады.',
      'Сүзгінің уақыт тұрақтысы $τ = RC$ тасымалдаушы тербелістің периодынан едәуір үлкен, ал дыбыс тербелісінің периодынан едәуір кіші болуы керек: $$1/{ν_c} ≪ τ ≪ 1/{ν_m}$$',
    ],
    steps: [
      'Тасымалдаушы тербелістің амплитудасын $U_c$, дыбыс сигналының амплитудасын $U_m$ және жиілігін $ν_m$ таңдаңыз.',
      'Сол жақ осциллографта $Y_1$ курсорын (жүгірткімен немесе экранда тінтуірмен сүйреп) амплитуданың қоршаушы қисығының ең жоғарғы нүктесіне қойыңыз. Ұлғайтқышта курсор тасымалдаушы толқынның ең биік өркешіне дәл тиюі керек. Курсордың мәнін экран астындағы таблодан оқыңыз: бұл $U_"max"$.',
      '$Y_2$ курсорын дәл осылай қоршаушы қисық ең төмен түскен жердегі өркештерге қойып, $U_"min"$ мәнін оқыңыз. Екі мәнді $0,1$ В дәлдікпен енгізіп, «Кестеге жазу» батырмасын басыңыз.',
      'Кестедегі өлшенген модуляция тереңдігін $m = U_m/U_c$ мәнімен салыстырыңыз. Тәжірибені бірнеше $U_m$ және $U_c$ үшін қайталаңыз.',
      'Сүзгінің конденсаторын ауыстырып, оң жақ осциллографтағы детектор шығысының пішінін бақылаңыз. $U_m > U_c$ болғанда не болатынын көріңіз.',
    ],
    questions: [
      'Неліктен дыбыс сигналын антеннамен тікелей таратуға болмайды?',
      'Модуляция тереңдігі неге тең болды? Ол $U_m/U_c$ қатынасымен сәйкес келе ме?',
      'Сүзгі конденсаторы тым кіші және тым үлкен болғанда детектор шығысы қандай болады? Неліктен?',
      'Асқын модуляция кезінде ($m > 1$) дыбыс неліктен бұрмаланады?',
    ],
  },
  en: {
    aim: 'To understand amplitude modulation and detection: measure the depth of modulation from the trace of a modulated signal and find out what the time constant of the detector’s filter does.',
    equipment: ['A high-frequency generator ($100$ kHz in the model)', 'An audio generator ($0.5$–$2$ kHz)', 'A modulator', 'A diode detector, a resistor ($10$ kΩ) and capacitors ($1$, $10$ and $220$ nF)', 'Two oscilloscopes ($1$ V/div, $0.2$ ms/div); the left one has two measuring cursors and a magnifier'],
    theory: [
      'Audio-frequency oscillations do not travel far on their own. To carry them, the amplitude of a high-frequency carrier is changed in step with the sound. This is amplitude modulation: $$u = (U_c + U_m "sin" 2πf_m t) "sin" 2πf_c t$$',
      'The depth of modulation is $m = U_m/U_c$. It is found from the largest and smallest amplitudes on the trace: $$m = {U_"max" - U_"min"}/{U_"max" + U_"min"}$$ When $m > 1$ (over-modulation) the sound is distorted.',
      'In the receiver the signal is detected: the diode lets current through in one direction only, and a filter of a capacitor and a resistor smooths out the high-frequency part, leaving only the audio signal.',
      'The time constant of the filter $τ = RC$ must be much longer than the period of the carrier and much shorter than the period of the sound: $$1/{f_c} ≪ τ ≪ 1/{f_m}$$',
    ],
    steps: [
      'Choose the carrier amplitude $U_c$, the audio amplitude $U_m$ and the audio frequency $f_m$.',
      'On the left oscilloscope move cursor $Y_1$ (with its slider, or drag it on the screen) to the highest point of the envelope. In the magnifier the cursor must just touch the tallest crest of the carrier. Read the cursor value on the display under the screen: this is $U_"max"$.',
      'In the same way put cursor $Y_2$ on the crests where the envelope is lowest and read $U_"min"$. Enter both values to $0.1$ V and press Record in the table.',
      'Compare the measured depth of modulation in the table with $m = U_m/U_c$. Repeat for several values of $U_m$ and $U_c$.',
      'Change the filter capacitor and watch the shape of the detector output on the right oscilloscope. See what happens when $U_m > U_c$.',
    ],
    questions: [
      'Why can an audio signal not be sent straight from an aerial?',
      'What depth of modulation did you get? Does it agree with $U_m/U_c$?',
      'What does the detector output look like when the filter capacitor is too small, and when it is too large? Why?',
      'Why is the sound distorted when the signal is over-modulated ($m > 1$)?',
    ],
  },
};

const W = 900, H = 590;
const S1 = { x: 40, y: 210, w: 380, h: 200, nx: 10, ny: 10 };
const S2 = { x: 486, y: 210, w: 380, h: 200, nx: 10, ny: 10 };
type Row = { Uc: number; Um: number; fm: number; hi: number; lo: number; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Таратқыш пен қабылдағыштың сұлбасы және модуляцияланған сигнал мен детектор шығысын көрсететін екі осциллограф', Uc: 'Тасымалдаушы амплитудасы U_c', Um: 'Дыбыс сигналының амплитудасы U_m', fm: 'Дыбыс жиілігі ν_m', C: 'Сүзгі конденсаторы C', hi: 'U_max', lo: 'U_min', need: 'Екі амплитуданы да вольтпен енгізіңіз.', over: 'Асқын модуляция (U_m > U_c): дыбыс бұрмаланады. U_m-ді азайтыңыз.', ok: 'Дұрыс оқыдыңыз!', bad: (a: string, b: string) => `Дәл емес: U_max = ${a} В, U_min = ${b} В.`, audio: 'Дыбыс генераторы', hf: 'ЖЖ генератор', mod: 'Модулятор', tx: 'Таратқыш', rx: 'Қабылдағыш', ph: 'телефон', sc1: 'Модуляцияланған сигнал', sc2: 'Детектор шығысы', fast: 'τ тым кіші: жоғары жиілік өтіп кетеді', slow: 'τ тым үлкен: сүзгі дыбысқа ілеспейді', good: 'τ сәйкес: дыбыс қалпына келді', y1: 'Курсор Y₁', y2: 'Курсор Y₂', z1: 'Ұлғайтқыш: Y₁, U_max маңы', z2: 'Ұлғайтқыш: Y₂, U_min маңы', cond: 'Сүзгі шарты', Tc: 'Tc', Tm: 'Tm', us: 'мкс', ms: 'мс', zone: 'τ-дің жарамды аймағы', col: { n: '№', Uc: 'U_c, В', Um: 'U_m, В', fm: 'ν_m, кГц', hi: 'U_max, В', lo: 'U_min, В', m: 'm (өлшенген)', mt: 'U_m/U_c', ch: 'Тексеру' }, chart: 'Модуляция тереңдігінің дыбыс сигналының амплитудасына тәуелділігі' },
      { scene: 'A diagram of a transmitter and a receiver and two oscilloscopes showing the modulated signal and the detector output', Uc: 'Carrier amplitude U_c', Um: 'Audio amplitude U_m', fm: 'Audio frequency f_m', C: 'Filter capacitor C', hi: 'U_max', lo: 'U_min', need: 'Enter both amplitudes in volts.', over: 'Over-modulation (U_m > U_c): the sound is distorted. Make U_m smaller.', ok: 'Read correctly!', bad: (a: string, b: string) => `Too far off: U_max = ${a} V, U_min = ${b} V.`, audio: 'Audio generator', hf: 'HF generator', mod: 'Modulator', tx: 'Transmitter', rx: 'Receiver', ph: 'earphone', sc1: 'Modulated signal', sc2: 'Detector output', fast: 'τ too small: the carrier gets through', slow: 'τ too large: the filter cannot follow the sound', good: 'τ is right: the sound is recovered', y1: 'Cursor Y₁', y2: 'Cursor Y₂', z1: 'Magnifier: Y₁, near U_max', z2: 'Magnifier: Y₂, near U_min', cond: 'Filter condition', Tc: 'Tc', Tm: 'Tm', us: 'µs', ms: 'ms', zone: 'range of good τ', col: { n: 'No.', Uc: 'U_c, V', Um: 'U_m, V', fm: 'f_m, kHz', hi: 'U_max, V', lo: 'U_min, V', m: 'm (measured)', mt: 'U_m/U_c', ch: 'Check' }, chart: 'Depth of modulation against the audio amplitude' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, V = L.u('V', c.lang), kHz = L.u('kHz', c.lang), nF = pu('nF', c.lang);
    let Uc = 2, Um = 1, fm = 1, ci = 1, key = '', out: number[] = [], y1 = 3.5, y2 = 0.5;
    const ucS = c.slider({ label: S.Uc, unit: V, min: 1, max: 2.5, step: 0.5, value: Uc, digits: 1, onInput: (v) => { Uc = v; clr(); } });
    const umS = c.slider({ label: S.Um, unit: V, min: 0, max: 2.5, step: 0.1, value: Um, digits: 1, onInput: (v) => { Um = v; clr(); } });
    const fmS = c.slider({ label: S.fm, unit: kHz, min: 0.5, max: 2, step: 0.25, value: fm, digits: 2, onInput: (v) => { fm = v; } });
    const cSel = c.select<string>({ label: S.C, options: CAPS.map((q, i) => ({ value: String(i), text: `${Math.round(q * 1e9)} ${nF}` })), value: '1', onChange: (v) => { ci = Number(v); } });
    const y1S = c.slider({ label: S.y1, unit: V, min: -5, max: 5, step: 0.05, value: y1, digits: 2, onInput: (v) => { y1 = v; } });
    const y2S = c.slider({ label: S.y2, unit: V, min: -5, max: 5, step: 0.05, value: y2, digits: 2, onInput: (v) => { y2 = v; } });
    const hiE = c.entry({ label: S.hi, unit: V }), loE = c.entry({ label: S.lo, unit: V });
    function clr() { hiE.clear(); loE.clear(); }
    const recB = c.button(c.w.record, () => {
      if (overModulated(Uc, Um)) { c.msg.say(S.over); return; }
      const hi = hiE.read(), lo = loE.read();
      if (hi === null || lo === null || hi <= 0 || lo < 0 || lo > hi) { c.msg.say(S.need); return; }
      const [tHi, tLo] = extremes(Uc, Um), tol = (MINOR * VDIV) / 2 + 1e-9;
      const ok = Math.abs(hi - tHi) <= tol + kit.slack(tHi) && Math.abs(lo - tLo) <= tol + kit.slack(tLo);
      table.add({ Uc, Um, fm, hi, lo, ok });
      pts.get(Uc)?.points.push([Um, depthFrom(hi, lo)]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tHi, 1), c.n(tLo, 1)));
      c.result({ Uc_V: Uc, Um_V: Um, fm_kHz: fm, Umax_V: hi, Umin_V: lo, m: depthFrom(hi, lo), m_set: depth(Uc, Um) });
    }, 'pri');
    c.panel(c.group('', ucS.el, umS.el, fmS.el, cSel.el), c.group('', y1S.el, y2S.el, hiE.el, loE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.Uc, cell: (r) => c.n(r.Uc, 1) },
      { head: S.col.Um, cell: (r) => c.n(r.Um, 1) },
      { head: S.col.fm, cell: (r) => c.n(r.fm, 2) },
      { head: S.col.hi, cell: (r) => c.n(r.hi, 1) },
      { head: S.col.lo, cell: (r) => c.n(r.lo, 1) },
      { head: S.col.m, cell: (r) => c.n(depthFrom(r.hi, r.lo), 2) },
      { head: S.col.mt, cell: (r) => c.n(depth(r.Uc, r.Um), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('U_m, В', 'U_m, V'), yLabel: 'm', x: [0, 2.6], y: [0, 1.1], legend: true });
    const COLS = ['#2f6fdf', '#d9480f', '#2b8a3e', '#7a4fc2'];
    const pts = new Map([1, 1.5, 2, 2.5].map((u, i) => [u, chart.add({ name: `U_c = ${c.n(u, 1)} ${V}`, color: COLS[i], points: [], dots: true })] as [number, kit.Series]));

    // drag a cursor on the left screen: the nearer one jumps to the pointer
    dragger<0 | 1>(st, {
      pick: (x, y) => (x >= S1.x && x <= S1.x + S1.w + 26 && y >= S1.y - 4 && y <= S1.y + S1.h + 4 ? (Math.abs(scrY(S1, y1 / VDIV) - y) <= Math.abs(scrY(S1, y2 / VDIV) - y) ? 0 : 1) : null),
      move: (k, _x, y) => { const v = Math.max(-5, Math.min(5, Math.round((scrDiv(S1, y) * VDIV) / 0.05) * 0.05)); if (k === 0) { y1 = v; y1S.set(v, true); } else { y2 = v; y2S.set(v, true); } },
      drop: () => {},
    });
    const sig = (u: number) => am(Uc, Um, fm * 1000, u * SPAN) / VDIV;
    /** A magnified piece of the left screen around u, centred on the cursor at value v. */
    const zoomAt = (u: number, v: number, col: string, name: string, dst: [number, number, number, number], label: string) => {
      const sw = 60, sh = (sw * dst[3]) / dst[2], cx = Math.max(S1.x + sw / 2, Math.min(S1.x + S1.w - sw / 2, S1.x + u * S1.w));
      const cy = Math.max(S1.y + sh / 2, Math.min(S1.y + S1.h - sh / 2, scrY(S1, v / VDIV)));
      magnifier(ctx, [cx - sw / 2, cy - sh / 2, sw, sh], dst, (k) => {
        screenFace(ctx, S1, 1 / k);
        const du = sw / S1.w;
        traceIn(ctx, S1, sig, (cx - S1.x) / S1.w - du, (cx - S1.x) / S1.w + du, 900, '#2b8a3e', 1.6 / k);
        hCursor(ctx, S1, v / VDIV, col, name, 1.4 / k);
      }, label);
    };
    // the time scale of the filter: Tc ≪ τ ≪ Tm on a logarithmic axis
    const timeScale = (x: number, y: number, w: number) => {
      kit.box(ctx, x, y, w, 130, D.soft, D.rule, 8);
      kit.txt(ctx, `${S.cond}:  Tc ≪ τ = RC ≪ Tm`, x + w / 2, y + 16, { size: 12, weight: 600 });
      const a0 = 0, a1 = 4, ax = x + 20, aw = w - 40, ay = y + 84; // 10^0 … 10^4 µs
      const X = (us: number) => ax + ((Math.log10(us) - a0) / (a1 - a0)) * aw;
      const lo = 5e6 / FC, m = Math.min(1, depth(Uc, Um)), hi = m > 0 ? (Math.sqrt(Math.max(0, 1 - m * m)) / (2 * Math.PI * fm * 1000 * m)) * 1e6 : 1e4;
      if (hi > lo) { const xr = Math.min(X(hi), ax + aw); ctx.fillStyle = 'rgba(47,138,74,0.16)'; ctx.fillRect(X(lo), ay - 16, xr - X(lo), 16); } kit.box(ctx, x + 14, y + 34, 12, 10, 'rgba(47,138,74,0.3)', null, 2); kit.txt(ctx, S.zone, x + 32, y + 39, { size: 11, color: D.green, align: 'left' });
      kit.line(ctx, ax, ay, ax + aw, ay, D.ink, 1.4);
      for (let e = a0; e <= a1; e++) {
        kit.line(ctx, X(10 ** e), ay, X(10 ** e), ay + 6, D.ink, 1.2);
        kit.txt(ctx, e < 3 ? `${10 ** e} ${S.us}` : `${10 ** (e - 3)} ${S.ms}`, X(10 ** e), ay + 16, { size: 10, color: D.mute });
        for (let k = 2; k < 10 && e < a1; k++) kit.line(ctx, X(k * 10 ** e), ay, X(k * 10 ** e), ay + 3, D.ink, 0.8);
      }
      const mk = (us: number, t: string, col: string, up: boolean) => {
        kit.line(ctx, X(us), ay - 18, X(us), ay + 2, col, 2.4);
        kit.txt(ctx, t, X(us), up ? ay - 32 : ay + 34, { size: 11, weight: 600, color: col, bg: 'rgba(245,246,248,0.9)' });
      };
      const tc = tau(CAPS[ci]) * 1e6;
      mk(1e6 / FC, `${S.Tc} = ${c.n(1e6 / FC, 0)} ${S.us}`, D.mute, false);
      mk(1000 / fm, `${S.Tm} = ${c.n(1000 / fm, 0)} ${S.us}`, D.mute, false);
      mk(tc, `τ = ${c.n(tc, 0)} ${S.us}`, tc < lo || tc > hi ? D.red : D.green, true);
    };
    const box = (x: number, y: number, w: number, t: string) => { kit.box(ctx, x, y, w, 40, '#e9eaee', D.line, 6); kit.txt(ctx, t, x + w / 2, y + 20, { size: 11 }); };
    c.view3d(() => ({ Uc, Um, fm, ci }));
    c.loop((_dt, t) => {
      const k = `${Uc}|${Um}|${fm}|${ci}`;
      if (k !== key) { key = k; out = detect(Uc, Um, fm * 1000, CAPS[ci]); }
      const tc = tau(CAPS[ci]);
      st.begin();
      // transmitter: audio and HF generators feed the modulator and the aerial
      kit.txt(ctx, S.tx, 150, 14, { size: 12, weight: 600, color: D.mute });
      box(20, 30, 120, S.audio); kit.txt(ctx, `${c.n(fm, 2)} ${kHz}`, 80, 84, { size: 11, color: D.mute });
      box(150, 110, 120, S.hf); kit.txt(ctx, `${Math.round(FC / 1000)} ${kHz}`, 210, 164, { size: 11, color: D.mute });
      box(170, 30, 100, S.mod);
      kit.arrow(ctx, 140, 50, 168, 50, D.ink, 1.6, 8); kit.arrow(ctx, 220, 110, 220, 72, D.ink, 1.6, 8);
      wire(ctx, [[270, 50], [286, 50], [286, 70], [296, 70]]); L.dipole(ctx, 300, 70, 80, 0, D.ac);
      for (let q = 0; q < 4; q++) { const R = ((t * 30 + q * 22) % 88) + 8; ctx.strokeStyle = `rgba(29,43,216,${(0.5 * (1 - R / 100)).toFixed(2)})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(300, 70, R, -0.5, 0.5); ctx.stroke(); }
      // receiver: aerial and coil, diode, filter C ∥ R, earphone
      kit.txt(ctx, S.rx, 640, 14, { size: 12, weight: 600, color: D.mute });
      L.dipole(ctx, 470, 70, 80, 0, D.red);
      wire(ctx, [[470, 110], [500, 110]]);
      ctx.save(); ctx.translate(500, 140); ctx.rotate(Math.PI / 2); inductor(ctx, -30, 30, 0, false, 3); ctx.restore();
      diodeSym(ctx, 500, 110, 600, 110, 'VD', -1);
      wire(ctx, [[600, 110], [700, 110]]); node(ctx, 620, 110); node(ctx, 700, 110);
      capSym(ctx, 620, 110, 620, 170, `${Math.round(CAPS[ci] * 1e9)} ${nF}`, 1);
      resistor(ctx, 700, 110, 700, 170, `${RLOAD / 1000} ${pu('kOhm', c.lang)}`, '#fff', -1);
      wire(ctx, [[500, 170], [800, 170]]); node(ctx, 620, 170); node(ctx, 700, 170);
      wire(ctx, [[700, 110], [800, 110], [800, 125]]); kit.box(ctx, 786, 125, 28, 30, '#3d4048', D.ink, 8); wire(ctx, [[800, 155], [800, 170]]);
      kit.txt(ctx, S.ph, 834, 140, { size: 11, color: D.mute, align: 'left' });
      kit.txt(ctx, `τ = RC = ${c.n(tc * 1e6, 0)} ${pu('us', c.lang)}`, 650, 188, { size: 12, weight: 600 });
      // left scope: the AM signal; right scope: what the detector gives, with the true envelope dashed
      scopeScreen(ctx, S1, `${S.sc1}: ${VDIV} ${pu('Vdiv', c.lang)}, ${c.n(0.2, 1)} ${pu('msdiv', c.lang)}`);
      L.denseTrace(ctx, S1, (u) => am(Uc, Um, fm * 1000, u * SPAN) / VDIV, '#2b8a3e', 4000, 1.2);
      scopeScreen(ctx, S2, `${S.sc2}: ${VDIV} ${pu('Vdiv', c.lang)}, ${c.n(0.2, 1)} ${pu('msdiv', c.lang)}`);
      L.denseTrace(ctx, S2, (u) => out[Math.round(u * (out.length - 1))] / VDIV, D.red, 4000, 1.6);
      ctx.save(); ctx.setLineDash([5, 4]);
      scopeTrace(ctx, S2, (u) => Math.max(0, envelope(Uc, Um, fm * 1000, u * SPAN)) / VDIV, 'rgba(29,43,216,0.55)');
      ctx.restore();
      const verdict = tc < 5 / FC ? S.fast : !follows(Uc, Um, fm * 1000, CAPS[ci]) ? S.slow : S.good;
      cap(ctx, verdict, S2.x + S2.w / 2, S2.y + 14, verdict === S.good ? D.green : D.red, 11, 600);
      if (overModulated(Uc, Um)) cap(ctx, `m > 1`, S1.x + S1.w / 2, S1.y + 14, D.red, 12, 600);
      // measuring cursors, their display and two magnifiers
      hCursor(ctx, S1, y1 / VDIV, D.orange, 'Y₁');
      hCursor(ctx, S1, y2 / VDIV, D.violet, 'Y₂');
      readoutStrip(ctx, S1.x - 14, S1.y + S1.h + 32, S1.w + 28, [[`Y₁ = ${c.n(y1, 2)} ${V}`, '#ffc078'], [`Y₂ = ${c.n(y2, 2)} ${V}`, '#d0bfff'], [`ΔY = ${c.n(Math.abs(y1 - y2), 2)} ${V}`, '#8ef58e']]);
      const per = 1 / (fm * 1000 * SPAN);
      zoomAt(per / 4, y1, D.orange, 'Y₁', [S1.x - 14, 498, 196, 84], S.z1);
      zoomAt((3 * per) / 4, y2, D.violet, 'Y₂', [S1.x + 198, 498, 196, 84], S.z2);
      timeScale(S2.x - 14, S2.y + S2.h + 32, S2.w + 28);
    });
    c.msg.say(c.t('Сол жақ осциллографтан U_max және U_min мәндерін оқып, кестеге жазыңыз.', 'Read U_max and U_min on the left oscilloscope and record them.'));
  },
});
