/** 11.1A-2 Speed of sound with standing waves: a loudspeaker over a glass tube whose air column is set by a water level; find two resonance lengths and v = 2f(L₂ − L₁). */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as L from '../_lib/L-osc';
import { meter } from '../_lib/B-circuit';
import { zoom } from '../_lib/QA-A';
import { FREQS, TEMPS, TUBE, soundSpeed, resonances, loudness, level, speedFrom } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ауа бағанындағы тұрғын толқындардың резонансы бойынша дыбыстың ауадағы жылдамдығын анықтау.',
    equipment: ['Ұзындығы $110$ см шыны түтік', 'Резеңке түтікпен жалғанған су ыдысы', 'Дыбыс генераторы және динамик', 'Микрофон мен дыбыс деңгейін өлшегіш', 'Өлшеуіш сызғыш, термометр'],
    theory: [
      'Динамиктен шыққан дыбыс толқыны су бетінен шағылады. Түсетін және шағылған толқындар қосылып, түтікте тұрғын толқын түзеді. Су бетінде ауа бөлшектері қозғалмайды (түйін), түтіктің ашық ұшында тербеліс ең үлкен (шоқ).',
      'Ауа бағанының ұзындығы ширек толқынның тақ санына тең болғанда резонанс болады, дыбыс күшейеді: $$L_n = (2n - 1) λ/4 - e$$ мұндағы $e ≈ 0,6r$ — ашық ұшқа түзету.',
      'Көрші екі резонанстың айырмасы жарты толқынға тең: $L_2 - L_1 = λ/2$. Сондықтан $$v = λν = 2ν(L_2 - L_1)$$ Бұл әдісте ашық ұштың түзетуі қысқарып кетеді.',
      'Дыбыс жылдамдығы ауа температурасына тәуелді: $v ≈ 331 √{1 + t/273}$ м/с.',
    ],
    steps: [
      'Генератордың жиілігін $ν$ таңдаңыз. Су деңгейін түтіктің жоғарғы жағына жақын қойыңыз.',
      'Су деңгейін біртіндеп түсіре отырып (ыдысты тінтуірмен жылжытыңыз немесе батырмаларды басыңыз), дыбыс деңгейі өлшегішінің тілшесін және «Дыбыс деңгейінің L-ге тәуелділігі» графигін бақылаңыз. Бірінші резонанста (график шыңында) ауа бағанының ұзындығын $L_1$ ұлғайтқыш арқылы сызғыштан оқыңыз.',
      'Су деңгейін әрі қарай түсіріп, екінші резонансты табыңыз, $L_2$ мәнін оқыңыз. Екі мәнді енгізіп, «Кестеге жазу» батырмасын басыңыз.',
      'Басқа жиіліктермен қайталаңыз. $λ(1/ν)$ графигінің еңісі дыбыс жылдамдығына тең.',
    ],
    questions: [
      'Неліктен түтіктегі ауа бағанының тек белгілі бір ұзындықтарында дыбыс күшейеді?',
      'Тәжірибеде $L_2 - L_1$ айырмасын пайдалану неліктен $L_1$-дің өзін пайдаланғаннан дәлірек?',
      'Жиілік артқанда резонанстық ұзындықтар қалай өзгереді?',
      'Ауа жылыса, дыбыс жылдамдығы мен резонанстық ұзындықтар қалай өзгереді?',
    ],
  },
  en: {
    aim: 'To find the speed of sound in air from the resonance of standing waves in an air column.',
    equipment: ['A glass tube $110$ cm long', 'A water reservoir joined by a rubber hose', 'A signal generator and a loudspeaker', 'A microphone with a sound level meter', 'A measuring scale, a thermometer'],
    theory: [
      'The sound wave from the loudspeaker is reflected by the water surface. The incident and reflected waves add up to a standing wave in the tube. At the water surface the air cannot move (a node); at the open end the motion is largest (an antinode).',
      'Resonance happens, and the sound gets louder, when the air column is an odd number of quarter-wavelengths long: $$L_n = (2n - 1) λ/4 - e$$ where $e ≈ 0.6r$ is the end correction.',
      'Two neighbouring resonances differ by half a wavelength: $L_2 - L_1 = λ/2$. So $$v = λf = 2f(L_2 - L_1)$$ In this method the end correction cancels out.',
      'The speed of sound depends on the air temperature: $v ≈ 331 √{1 + t/273}$ m/s.',
    ],
    steps: [
      'Choose the generator frequency $f$. Set the water level near the top of the tube.',
      'Lower the water step by step (drag the reservoir with the mouse or press the buttons) and watch the needle of the sound level meter and the graph "Sound level against L". At the first resonance (the peak of the graph) read the length of the air column $L_1$ on the scale in the magnifier.',
      'Lower the water further to the second resonance and read $L_2$. Enter both values and press "Record in the table".',
      'Repeat for the other frequencies. The gradient of the graph of $λ$ against $1/f$ is the speed of sound.',
    ],
    questions: [
      'Why does the sound get louder only at certain lengths of the air column?',
      'Why is it more accurate to use the difference $L_2 - L_1$ than $L_1$ alone?',
      'How do the resonance lengths change when the frequency is raised?',
      'How would the speed of sound and the resonance lengths change in warmer air?',
    ],
  },
};

const W = 900, H = 520, X = 330, TOP = 160, PX = 3, TW = 40;
const MM = { x: 640, y: 24, w: 220, h: 160 };
const LG: L.Plot = { x: 620, y: 370, w: 250, h: 104, x0: 0, x1: 120, y0: 40, y1: 70 };
const yOf = (cm: number) => TOP + cm * PX;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Динамик астындағы шыны түтік, су деңгейін өзгертетін ыдыс, сызғыш, ұлғайтқыш және дыбыс деңгейін өлшегіш', f: 'Генератор жиілігі ν', t: 'Ауа температурасы', lvl: 'Су деңгейі', snd: 'Дыбыс: қосу / өшіру', L1: 'Бірінші резонанс L₁', L2: 'Екінші резонанс L₂', need: 'Екі резонанстық ұзындықты сантиметрмен енгізіңіз (L₂ > L₁).', ok: 'Дұрыс! Екі резонанс та табылды.', bad: (a: string, b: string) => `Дәл емес: L₁ ≈ ${a} см, L₂ ≈ ${b} см. Тілше ең үлкен ауытқитын орынды дәлірек табыңыз.`, gen: 'Дыбыс генераторы', zoom: 'Ұлғайтқыш', drag: 'Ыдысты жоғары-төмен жылжытыңыз', meterT: 'Дыбыс деңгейі', log: 'Дыбыс деңгейінің L-ге тәуелділігі', col: { n: '№', f: 'ν, Гц', L1: 'L₁, см', L2: 'L₂, см', lam: 'λ = 2(L₂ − L₁), м', v: 'v = λν, м/с', vt: 'v (кесте), м/с', ch: 'Тексеру' }, chart: 'Толқын ұзындығының 1/ν шамасына тәуелділігі' },
      { scene: 'A glass tube under a loudspeaker, a reservoir that sets the water level, a scale, a magnifier and a sound level meter', f: 'Generator frequency f', t: 'Air temperature', lvl: 'Water level', snd: 'Sound: on / off', L1: 'First resonance L₁', L2: 'Second resonance L₂', need: 'Enter both resonance lengths in centimetres (L₂ > L₁).', ok: 'Correct! Both resonances found.', bad: (a: string, b: string) => `Too far off: L₁ ≈ ${a} cm, L₂ ≈ ${b} cm. Find where the needle swings furthest more exactly.`, gen: 'Signal generator', zoom: 'Magnifier', drag: 'Drag the reservoir up and down', meterT: 'Sound level', log: 'Sound level against L', col: { n: 'No.', f: 'f, Hz', L1: 'L₁, cm', L2: 'L₂, cm', lam: 'λ = 2(L₂ − L₁), m', v: 'v = λf, m/s', vt: 'v (table), m/s', ch: 'Check' }, chart: 'Wavelength against 1/f' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, cm = L.u('cm', c.lang), hz = L.u('Hz', c.lang);
    let f: number = FREQS[2], tC: number = 20, Lw = 8, sound = false, shown = 0;
    const log = new Map<number, number>(); // water level (mm) → sound level seen at it, dB
    const tone = new E.Tone();
    c.onDestroy(() => tone.close());
    const v = () => soundSpeed(tC);
    const g = () => loudness(Lw / 100, v(), f);
    const move = (d: number) => { Lw = kit.clamp(Math.round((Lw + d) * 10) / 10, 5, TUBE * 100 - 5); };
    const fSel = c.select<string>({ label: S.f, options: FREQS.map((q) => ({ value: String(q), text: `${q} ${hz}` })), value: String(f), onChange: (q) => { f = Number(q); l1E.clear(); l2E.clear(); log.clear(); } });
    const tSel = c.select<string>({ label: S.t, options: TEMPS.map((q) => ({ value: String(q), text: `${q} °C` })), value: '20', onChange: (q) => { tC = Number(q); log.clear(); } });
    const sndB = c.button(S.snd, () => { sound = !sound; if (!sound) tone.off(); });
    const btn = (s: string, d: number) => c.button(s, () => move(d));
    const l1E = c.entry({ label: S.L1, unit: cm });
    const l2E = c.entry({ label: S.L2, unit: cm });
    type Row = { f: number; t: number; L1: number; L2: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = l1E.read(), b = l2E.read();
      if (a === null || b === null || a <= 0 || b <= a) { c.msg.say(S.need); return; }
      const R = resonances(v(), f).map((q) => q * 100);
      const ok = Math.abs(a - R[0]) <= 1 + kit.slack(R[0]) && Math.abs(b - R[1]) <= 1 + kit.slack(R[1]);
      table.add({ f, t: tC, L1: a, L2: b, ok });
      pts.points.push([1000 / f, (2 * (b - a)) / 100]); pts.points.sort((p, q) => p[0] - q[0]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(R[0], 1), c.n(R[1], 1)));
      c.result({ f_Hz: f, t_C: tC, L1_cm: a, L2_cm: b, v_ms: speedFrom(a / 100, b / 100, f) });
    }, 'pri');
    c.panel(
      c.group('', fSel.el, tSel.el, c.acts(sndB)),
      c.group(S.lvl, c.acts(btn('↑ 1 ' + cm, -1), btn('↓ 1 ' + cm, 1)), c.acts(btn('↑ 1 ' + L.u('mm', c.lang), -0.1), btn('↓ 1 ' + L.u('mm', c.lang), 0.1))),
      c.group('', l1E.el, l2E.el, c.acts(recB)),
    );
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.f, cell: (r) => String(r.f) },
      { head: S.col.L1, cell: (r) => c.n(r.L1, 1) },
      { head: S.col.L2, cell: (r) => c.n(r.L2, 1) },
      { head: S.col.lam, cell: (r) => c.n((2 * (r.L2 - r.L1)) / 100, 3) },
      { head: S.col.v, cell: (r) => c.n(speedFrom(r.L1 / 100, r.L2 / 100, r.f), 0) },
      { head: S.col.vt, cell: (r) => c.n(soundSpeed(r.t), 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('1/ν, мс', '1/f, ms'), yLabel: c.t('λ, м', 'λ, m'), x: [0, 4.5], y: [0, 1.6], legend: true });
    chart.add({ name: 'v = 343 ' + L.u('ms1', c.lang), color: '#9aa0ab', points: [[0, 0], [4.5, 343 * 0.0045]], dash: [5, 4] });
    const pts = chart.add({ name: c.t('Өлшеу', 'Measured'), color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    const RES: [number, number, number, number] = [480, 0, 56, 0];
    const resY = () => yOf(Lw) - 30;
    E.drag(st, (px, py) => px > RES[0] - 10 && px < RES[0] + RES[2] + 10 && py > resY() - 10 && py < resY() + 80,
      (_px, py) => { Lw = kit.clamp(Math.round(((py - 5 - TOP) / PX) * 10) / 10, 5, TUBE * 100 - 5); });

    const scaleAt = () => kit.scale(ctx, { x: X - TW / 2 - 4, y: TOP, from: 0, to: TUBE * 100, px: PX, minor: 1, major: 10, vertical: true, down: true, side: -1, tick: 10, size: 10 });
    const tube = () => {
      const yw = yOf(Lw);
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(X - TW / 2, TOP, TW, yw - TOP);
      ctx.fillStyle = D.water; ctx.fillRect(X - TW / 2, yw, TW, yOf(TUBE * 100) - yw);
      kit.line(ctx, X - TW / 2, yw, X + TW / 2, yw, D.waterLine, 2);
      kit.box(ctx, X - TW / 2 - 34, TOP - 4, 28, TUBE * 100 * PX + 8, '#fff7d6', D.woodDark, 2);
      scaleAt();
      kit.line(ctx, X - TW / 2, TOP, X - TW / 2, yOf(TUBE * 100), D.glass, 2);
      kit.line(ctx, X + TW / 2, TOP, X + TW / 2, yOf(TUBE * 100), D.glass, 2);
    };

    c.view3d(() => ({ L: Lw, f, v: v(), g: g(), sound, setL: (q: number) => { Lw = kit.clamp(Math.round(q * 10) / 10, 5, TUBE * 100 - 5); } }));
    c.loop((dt, time) => {
      const gg = g(), dB = level(gg);
      shown += (dB - shown) * Math.min(1, dt * 6);
      if (sound) tone.set(f, 0.15 + 0.85 * gg);
      st.begin();
      L.generator(ctx, 24, 24, 190, S.gen, String(f), hz, f / 100);
      kit.txt(ctx, `t = ${tC} °C`, 119, 156, { size: 13 });
      ctx.strokeStyle = D.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(194, 108); ctx.lineTo(260, 108); ctx.lineTo(260, 94); ctx.lineTo(X - 16, 94); ctx.stroke();
      // loudspeaker facing down over the mouth
      kit.box(ctx, X - 16, 86, 32, 16, '#596070', null, 2);
      ctx.fillStyle = '#868e96'; ctx.beginPath(); ctx.moveTo(X - 12, 102); ctx.lineTo(X + 12, 102); ctx.lineTo(X + 28, 126); ctx.lineTo(X - 28, 126); ctx.closePath(); ctx.fill();
      for (let k = 0; k < 3; k++) { const r = ((time * 40 + k * 10) % 30); ctx.strokeStyle = `rgba(29,43,216,${(0.5 - r / 60).toFixed(2)})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(X, 126, 6 + r, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); }
      // microphone at the mouth, wired to the meter
      kit.box(ctx, X + 30, TOP - 18, 34, 12, '#495057', null, 6); kit.circle(ctx, X + 30, TOP - 12, 7, '#adb5bd', D.line, 1.2);
      kit.line(ctx, X + 64, TOP - 12, MM.x + 30, MM.y + MM.h, D.ink, 1.2);
      // tube, water, standing wave envelope
      tube();
      const lam = (v() / f) * 100, yw = yOf(Lw);
      if (gg > 0.05) {
        ctx.save(); ctx.beginPath(); ctx.rect(X - TW / 2, TOP, TW, yw - TOP); ctx.clip();
        const amp = 15 * gg;
        const ph = Math.cos(time * 6);
        ctx.fillStyle = 'rgba(29,43,216,0.12)'; ctx.beginPath();
        for (let y = TOP; y <= yw; y += 2) { const d = (yw - y) / PX; ctx.lineTo(X + Math.min(16, amp * Math.abs(Math.sin((2 * Math.PI * d) / lam))), y); }
        for (let y = yw; y >= TOP; y -= 2) { const d = (yw - y) / PX; ctx.lineTo(X - Math.min(16, amp * Math.abs(Math.sin((2 * Math.PI * d) / lam))), y); }
        ctx.fill();
        ctx.strokeStyle = D.ac; ctx.lineWidth = 1.8; ctx.beginPath();
        for (let y = TOP; y <= yw; y += 2) { const d = (yw - y) / PX, s = X + kit.clamp(amp * Math.sin((2 * Math.PI * d) / lam) * ph, -16, 16); y === TOP ? ctx.moveTo(s, y) : ctx.lineTo(s, y); }
        ctx.stroke(); ctx.restore();
      }
      kit.txt(ctx, cm, X - TW / 2 - 20, TOP - 12, { size: 10, color: D.mute });
      // hose and reservoir (its water surface is level with the tube's)
      const ry = resY(), bot = yOf(TUBE * 100);
      ctx.strokeStyle = '#495057'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(X, bot); ctx.lineTo(X, bot + 14); ctx.bezierCurveTo(X + 80, bot + 30, RES[0] - 30, ry + 120, RES[0] + 28, ry + 72); ctx.stroke();
      kit.line(ctx, RES[0] + 76, 150, RES[0] + 76, H - 10, D.metalDark, 4);
      kit.line(ctx, RES[0] + 56, ry + 20, RES[0] + 76, ry + 20, D.metalDark, 3);
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(RES[0], ry, 56, 70);
      ctx.fillStyle = D.water; ctx.fillRect(RES[0], ry + 30, 56, 40);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(RES[0], ry); ctx.lineTo(RES[0], ry + 70); ctx.lineTo(RES[0] + 56, ry + 70); ctx.lineTo(RES[0] + 56, ry); ctx.stroke();
      kit.txtWrap(ctx, S.drag, RES[0] + 28, ry - 30, 112, { size: 11, color: D.ac });
      // sound level meter and the magnifier on the water level
      meter(ctx, MM, shown, { max: 80, minor: 2, major: 10, digits: 0 }, { letter: c.t('дБ', 'dB'), unit: S.meterT, lang: c.lang });
      zoom(ctx, [X - TW / 2 - 40, yw - 14, 70, 28], [620, 226, 250, 92], tube, S.zoom);
      // the logger: sound level against the length of the air column, filled in as the water moves
      log.set(Math.round(Lw * 10), dB);
      L.plotPanel(ctx, LG, { mx: 20, my: 10, nx: 2, ny: 2, xl: c.t('L, см', 'L, cm'), yl: c.t('дБ', 'dB'), lang: c.lang, dx: 0 });
      ctx.fillStyle = D.ac;
      for (const [k, d] of log) ctx.fillRect(L.px(LG, k / 10) - 1.5, L.py(LG, Math.min(LG.y1, d)) - 1.5, 3, 3);
      L.cursor(ctx, LG, Lw, D.red, '');
      kit.txt(ctx, S.log, LG.x + LG.w, LG.y - 12, { size: 11, align: 'right', color: D.mute });
    });
    c.msg.say(c.t('Су деңгейін төмен түсіре отырып, дыбыс күшейетін екі орынды табыңыз.', 'Lower the water and find the two places where the sound gets louder.'));
  },
});
