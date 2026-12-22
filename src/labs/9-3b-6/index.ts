/** 9.3B-6 How a mobile phone sends speech: an analogue signal is sampled, coded in bits and rebuilt (an activity). */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { signal, sampleTimes, level, levelValue, binary, rebuild, bitRate, errorPct, nyquist, FMAX } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ұялы телефонның сөйлеуді қалай жіберетінін модельдеу: аналогтық сигналды дискреттеу, кванттау, екілік кодқа айналдыру және қайта қалпына келтіру; сапаның дискреттеу жиілігі мен разрядтар санына тәуелділігін зерттеу.',
    equipment: ['Микрофон', 'Аналогтық-цифрлық түрлендіргіш (АЦТ)', 'Радиоарна (базалық станция)', 'Цифрлық-аналогтық түрлендіргіш (ЦАТ) және динамик'],
    theory: [
      'Микрофон дыбыс толқынын уақыт бойынша үздіксіз өзгеретін электр сигналына айналдырады. Мұндай сигнал аналогтық деп аталады.',
      'Телефон сигналдың мәнін секундына $ν_д$ рет өлшейді (дискреттеу), әр мәнді $N = 2^n$ деңгейдің біріне дөңгелектейді (кванттау) және $n$ разрядты екілік санмен жазады. Сонда секундына $$R = ν_д · n$$ бит жіберіледі.',
      'Котельников (Найквист) теоремасы: сигналды бұрмаламай қалпына келтіру үшін дискреттеу жиілігі сигналдағы ең жоғары жиіліктен кемінде екі есе үлкен болуы керек: $$ν_д ≥ 2ν_{max}$$',
      'Цифрлық сигнал радиотолқынмен базалық станцияға, одан басқа телефонға жетеді. Онда ЦАТ сигналды қалпына келтіріп, динамик қайтадан дыбыс шығарады. Цифрлық сигналдағы аздаған бөгеуіл нәтижеге әсер етпейді.',
    ],
    steps: [
      'Дискреттеу жиілігін $ν_д$ және разрядтар санын $n$ таңдап, үш жолақты бақылаңыз: аналогтық сигнал мен өлшеу нүктелері, екілік кодтар, қалпына келтірілген сигнал.',
      'Әр сынақты «Кестеге жазу» батырмасымен жазыңыз: кестеде секундына бит саны мен қалпына келтіру қателігі көрсетіледі, ал графикте қателіктің разрядтар санына тәуелділігі салынады.',
      'Кодтау тапсырмасы ($n ≤ 4$): «Кідірту» батырмасын басып, қызыл нүктенің деңгейін $k$ сол жақтағы шкаладан оқыңыз да, оның екілік кодын жазып, «Кодты тексеру» батырмасын басыңыз.',
      'Разрядтар саны $8$ болғанда, дискреттеу жиілігін біртіндеп азайтып, сигнал қашан бұзылатынын табыңыз.',
      'Сигналдағы ең жоғары жиілік $ν_{max} = 1400$ Гц. Ең аз дискреттеу жиілігін есептеп, жауапты тексеріңіз.',
    ],
    questions: [
      'Дискреттеу жиілігі $2ν_{max}$-тен кіші болғанда қалпына келтірілген сигнал неге бұрмаланады?',
      'Разрядтар санын $1$-ден $8$-ге дейін арттырғанда қателік қалай өзгерді? Ал секундына бит саны ше?',
      'Стационар телефон сөйлеуді $8000$ Гц жиілікпен, $8$ разрядпен жазады. Секундына неше бит жіберіледі?',
      'Цифрлық байланыстың аналогтық байланыстан артықшылығы неде?',
    ],
  },
  en: {
    aim: 'To model how a mobile phone sends speech: an analogue signal is sampled, quantised, written in binary code and rebuilt; to study how the quality depends on the sampling rate and the number of bits.',
    equipment: ['A microphone', 'An analogue-to-digital converter (ADC)', 'A radio link (base station)', 'A digital-to-analogue converter (DAC) and a loudspeaker'],
    theory: [
      'A microphone turns a sound wave into an electric signal that changes smoothly with time. Such a signal is called analogue.',
      'The phone measures the signal $ν_s$ times a second (sampling), rounds each value to one of $N = 2^n$ levels (quantisation) and writes it as an $n$-bit binary number. It then sends $$R = ν_s · n$$ bits per second.',
      'The sampling theorem (Nyquist): to rebuild a signal without distortion, the sampling rate must be at least twice the highest frequency in the signal: $$ν_s ≥ 2ν_{max}$$',
      'The digital signal travels by radio waves to a base station and on to the other phone. There a DAC rebuilds the signal and a loudspeaker turns it back into sound. A little noise on a digital signal does not change the result.',
    ],
    steps: [
      'Choose the sampling rate $ν_s$ and the number of bits $n$ and watch the three strips: the analogue signal with its samples, the binary codes, and the rebuilt signal.',
      'Record each trial with "Record in the table": it shows the bit rate and the error of the rebuilt signal, and the graph shows how the error depends on the number of bits.',
      'Coding task ($n ≤ 4$): press "Pause", read the level $k$ of the red sample on the scale on the left, enter its binary code and press "Check the code".',
      'With $8$ bits, lower the sampling rate step by step and find when the signal breaks down.',
      'The highest frequency in the signal is $ν_{max} = 1400$ Hz. Calculate the least sampling rate and check your answer.',
    ],
    questions: [
      'Why is the rebuilt signal distorted when the sampling rate is less than $2ν_{max}$?',
      'How did the error change when the number of bits grew from $1$ to $8$? And the bit rate?',
      'A landline telephone records speech at $8000$ Hz with $8$ bits. How many bits does it send per second?',
      'What are the advantages of digital communication over analogue?',
    ],
  },
};

const W = 900, H = 470, PX0 = 150, PX1 = 880, T = 20, Y1 = 105, Y3 = 385, AH = 58;
const RATES = [1000, 2000, 2800, 4000, 8000, 16000];
const COLS = ['#c2255c', '#d9480f', '#e8a400', '#2b8a3e', '#2f6fdf', '#7048e8'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Микрофон, АЦТ, радиоарна және динамик: аналогтық сигнал, екілік код және қалпына келтірілген сигнал', fs: 'Дискреттеу жиілігі', bits: 'Разрядтар саны n', guess: 'Ең аз дискреттеу жиілігі', check: 'Тексеру', r1: '1. Микрофон: аналогтық сигнал және өлшеу нүктелері', r2: '2. АЦТ: әр өлшеудің екілік коды → радиоарна', r3: '3. ЦАТ және динамик: қалпына келтірілген сигнал', adc: 'АЦТ', err: 'Қателік', q: ['жақсы', 'қанағаттанарлық', 'нашар'], need: 'Жиілікті герцпен жазыңыз.', okG: 'Дұрыс! Дискреттеу жиілігі кемінде 2·1400 = 2800 Гц болуы керек.', badG: 'Қате. Теореманы еске түсіріңіз: ν ≥ 2ν(max).', rec: (e: string) => `Қателік ${e} %.`, pause: 'Кідірту / жалғастыру', kE: 'Қызыл нүктенің деңгейі k', code: 'Екілік коды', chk: 'Кодты тексеру', needK: 'n ≤ 4 кезінде кідіртіп, деңгейді және екілік кодты жазыңыз.', okK: 'Дұрыс оқылды және дұрыс кодталды!', badK: (k: number, b: string) => `Қате: деңгей k = ${k}, коды ${b}.`, lev: 'деңгей', t2: 'Кодтау тапсырмасы', chart: 'Қалпына келтіру қателігінің разрядтар санына тәуелділігі', c2: { n: '№', b: 'n, бит', k: 'k', code: 'Код', ch: 'Тексеру' }, col: { n: '№', fs: 'ν, Гц', n2: 'n, бит', N: 'Деңгейлер', R: 'R, кбит/с', e: 'Қателік, %', q: 'Сапасы' } },
      { scene: 'Microphone, ADC, radio link and loudspeaker: the analogue signal, the binary code and the rebuilt signal', fs: 'Sampling rate', bits: 'Number of bits n', guess: 'Least sampling rate', check: 'Check', r1: '1. Microphone: analogue signal and samples', r2: '2. ADC: binary code of each sample → radio link', r3: '3. DAC and loudspeaker: rebuilt signal', adc: 'ADC', err: 'Error', q: ['good', 'fair', 'poor'], need: 'Enter a frequency in hertz.', okG: 'Correct! The sampling rate must be at least 2·1400 = 2800 Hz.', badG: 'Wrong. Remember the sampling theorem: ν ≥ 2ν(max).', rec: (e: string) => `Error ${e} %.`, pause: 'Pause / resume', kE: 'Level of the red sample k', code: 'Binary code', chk: 'Check the code', needK: 'With n ≤ 4, pause and enter the level and its binary code.', okK: 'Read and coded correctly!', badK: (k: number, b: string) => `Wrong: the level is k = ${k}, its code is ${b}.`, lev: 'level', t2: 'Coding task', chart: 'Error of the rebuilt signal against the number of bits', c2: { n: 'No.', b: 'n, bits', k: 'k', code: 'Code', ch: 'Check' }, col: { n: 'No.', fs: 'ν, Hz', n2: 'n, bits', N: 'Levels', R: 'R, kbit/s', e: 'Error, %', q: 'Quality' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, Hz = c.t('Гц', 'Hz'), ms = c.t('мс', 'ms');
    let fs = 8000, bits = 3, u = 0, paused = false;
    let times: number[] = [], lv: number[] = [], rb: [number, number][] = [], err = 0;
    const update = () => {
      times = sampleTimes(fs, T); lv = times.map((t) => level(signal(t), bits));
      rb = []; for (let t = 0; t <= T + 1e-9; t += 0.05) rb.push([t, rebuild(t, lv, fs, bits)]);
      err = errorPct(fs, bits, T);
    };
    const quality = (e: number) => (e < 1 ? 0 : e < 3 ? 1 : 2);
    const fSel = c.select<string>({ label: S.fs, options: RATES.map((r) => ({ value: String(r), text: `${r} ${Hz}` })), value: String(fs), onChange: (v) => { fs = Number(v); update(); } });
    const bS = c.slider({ label: S.bits, unit: '', min: 1, max: 8, step: 1, value: bits, onInput: (v) => { bits = v; update(); } });
    type Row = { fs: number; bits: number; e: number };
    const recB = c.button(c.w.record, () => {
      table.add({ fs, bits, e: err });
      (ser[RATES.indexOf(fs)] ??= chart.add({ name: `${fs} ${Hz}`, color: COLS[RATES.indexOf(fs)], points: [], dots: true })).points.push([bits, err]);
      chart.draw();
      c.msg.say(S.rec(c.n(err, 2)));
      c.result({ fs_Hz: fs, bits, bitrate: bitRate(fs, bits), error_pct: err });
    }, 'pri');
    const gE = c.entry({ label: S.guess, unit: Hz, width: '5.5em' });
    const gB = c.button(S.check, () => {
      const g = gE.read();
      if (g === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(g - nyquist(FMAX)) <= 1 + kit.slack(nyquist(FMAX));
      c.msg.say(ok ? S.okG : S.badG);
      c.result({ least_rate_Hz: g, correct: ok ? 1 : 0 });
    });
    const pB = c.button(S.pause, () => { paused = !paused; });
    const kE = c.entry({ label: S.kE, unit: '', width: '4em' }), cE = E.textBox(S.code, '6em');
    type Row2 = { bits: number; k: number; code: string; ok: boolean };
    const kB = c.button(S.chk, () => {
      const k = kE.read(), code = cE.value.trim();
      if (k === null || !code || bits > 4) { c.msg.say(S.needK); return; }
      const kt = lv[curIdx()], ok = k === kt && code === binary(kt, bits);
      table2.add({ bits, k, code, ok });
      c.msg.say(ok ? S.okK : S.badK(kt, binary(kt, bits)));
      c.result({ bits, level: k, code, correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', fSel.el, bS.el, c.acts(recB, pB)), c.group('', kE.el, cE.el, c.acts(kB), gE.el, c.acts(gB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.fs, cell: (r) => String(r.fs) },
      { head: S.col.n2, cell: (r) => String(r.bits) },
      { head: S.col.N, cell: (r) => String(2 ** r.bits) },
      { head: S.col.R, cell: (r) => c.n(bitRate(r.fs, r.bits) / 1000, 0) },
      { head: S.col.e, cell: (r) => c.n(r.e, 2) },
      { head: S.col.q, cell: (r) => S.q[quality(r.e)] },
    ]);
    const table2 = c.table<Row2>([
      { head: S.c2.n, cell: (_, i) => String(i + 1) },
      { head: S.c2.b, cell: (r) => String(r.bits) },
      { head: S.c2.k, cell: (r) => String(r.k) },
      { head: S.c2.code, cell: (r) => r.code },
      { head: S.c2.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ], S.t2);
    const chart = c.chart({ title: S.chart, xLabel: c.t('n, бит', 'n, bits'), yLabel: c.t('қателік, %', 'error, %'), x: [0, 8], y: [0, 10], autoY: true, legend: true });
    const ser: (kit.Series | undefined)[] = [];
    const curIdx = () => Math.min(times.length - 1, Math.floor((u * T) / (1000 / fs) + 1e-9));
    update();

    const X = (t: number) => PX0 + (t / T) * (PX1 - PX0);
    const axes = (y: number) => {
      kit.box(ctx, PX0 - 6, y - AH - 8, PX1 - PX0 + 12, 2 * AH + 16, '#fbfcfd', D.rule, 4);
      kit.line(ctx, PX0, y, PX1, y, D.rule, 1);
      for (let t = 0; t <= T; t += 5) kit.txt(ctx, `${t} ${ms}`, X(t), y + AH + 18, { size: 10, color: D.mute });
    };
    const curve = (pts: [number, number][], y: number, col: string, w = 2, dash?: number[]) => {
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash ?? []); ctx.beginPath();
      pts.forEach(([t, v], i) => { const P = [X(t), y - kit.clamp(v, -1.15, 1.15) * AH]; i ? ctx.lineTo(P[0], P[1]) : ctx.moveTo(P[0], P[1]); });
      ctx.stroke(); ctx.setLineDash([]);
    };
    const orig: [number, number][] = [];
    for (let t = 0; t <= T + 1e-9; t += 0.05) orig.push([t, signal(t)]);

    c.view3d(() => ({ fs, bits, u, times, lv, err, T, cur: curIdx() }));
    c.loop((dt) => {
      if (!paused) u = (u + dt / 8) % 1;
      const tc = u * T, cur = curIdx();
      st.begin();
      // strip 1: analogue signal, levels and samples
      kit.txt(ctx, S.r1, PX0, 22, { size: 13, weight: 600, align: 'left' });
      axes(Y1);
      if (bits <= 4) {
        const N = 2 ** bits;
        for (let k = 0; k <= N; k++) { const v = -1 + (2 * k) / N; kit.line(ctx, PX0, Y1 - v * AH, PX1, Y1 - v * AH, '#dee2e6', 1); }
        for (let k = 0; k < N; k++) if (N <= 8 || k % 2 === 0) kit.txt(ctx, String(k), PX0 - 12, Y1 - levelValue(k, bits) * AH, { size: N <= 8 ? 10 : 8, color: D.mute, align: 'right' });
        kit.txt(ctx, S.lev, PX0 - 12, Y1 - AH - 14, { size: 9, color: D.mute, align: 'right' });
      }
      curve(orig, Y1, '#2f6fdf', 2.2);
      times.forEach((t, i) => {
        const v = levelValue(lv[i], bits), x = X(t), on = i === cur;
        kit.line(ctx, x, Y1, x, Y1 - v * AH, on ? D.red : 'rgba(217,72,15,0.55)', on ? 2 : 1);
        if (fs <= 4000 || on) kit.circle(ctx, x, Y1 - v * AH, on ? 4.5 : 3, on ? D.red : '#d9480f', null);
      });
      kit.line(ctx, X(tc), Y1 - AH - 6, X(tc), Y1 + AH + 6, D.mute, 1, [3, 3]);
      E.mic(ctx, 56, Y1 - 16);
      // strip 2: binary codes
      kit.txt(ctx, S.r2, PX0, 205, { size: 13, weight: 600, align: 'left' });
      kit.box(ctx, 34, 222, 80, 50, '#e7f0ff', D.ac, 6);
      kit.txt(ctx, S.adc, 74, 247, { size: 14, weight: 700, color: D.ac });
      const bw = bits * 10 + 18;
      let bx = PX0;
      for (let i = cur; i < times.length && bx + bw <= PX1; i++, bx += bw + 8) {
        kit.box(ctx, bx, 228, bw, 30, i === cur ? '#ffe3d6' : '#f1f3f5', i === cur ? D.red : D.rule, 4);
        const hide = paused && i === cur && bits <= 4;
        kit.txt(ctx, hide ? '?'.repeat(bits) : binary(lv[i], bits), bx + bw / 2, 243, { size: 13, weight: 600, color: i === cur ? D.red : D.ink });
        kit.txt(ctx, hide ? '?' : `${lv[i]}`, bx + bw / 2, 268, { size: 10, color: D.mute });
      }
      kit.txt(ctx, `${c.n(fs, 0)} ${Hz} × ${bits} = ${c.n(bitRate(fs, bits) / 1000, 0)} ${c.t('кбит/с', 'kbit/s')}`, PX1, 205, { size: 12, align: 'right', color: D.mute });
      // radio link
      for (let k = 0; k < 3; k++) { ctx.strokeStyle = 'rgba(29,43,216,0.4)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(74, 300, 10 + k * 9 + ((u * 40) % 9), -2.4, -0.7); ctx.stroke(); }
      kit.line(ctx, 74, 300, 74, 330, D.metalDark, 2);
      // strip 3: rebuilt signal
      kit.txt(ctx, S.r3, PX0, 305, { size: 13, weight: 600, align: 'left' });
      axes(Y3);
      curve(orig, Y3, D.mute, 1.5, [5, 4]);
      curve(rb, Y3, '#2b8a3e', 2.4);
      E.speaker(ctx, 74, Y3 + 10, 0.9);
      const q = quality(err), qc = [D.green, D.orange, D.red][q];
      kit.txt(ctx, `${S.err}: ${c.n(err, 2)} %  (${S.q[q]})`, PX1, 305, { size: 13, weight: 600, align: 'right', color: qc });
    });
    c.msg.say(c.t('Дискреттеу жиілігі мен разрядтар санын өзгертіп, қалпына келтірілген сигналды түпнұсқамен салыстырыңыз.', 'Change the sampling rate and the number of bits and compare the rebuilt signal with the original.'));
  },
});
