/** 9.3B-9 Pitch and loudness: period and amplitude of a sound on an oscilloscope, wavelength in air and the speed of sound. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { periodMs, freqFrom, voltageAt, decibels, wavelength, SOURCES } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Дыбыстың биіктігі тербеліс жиілігімен, ал қаттылығы тербеліс амплитудасымен анықталатынын осциллограф арқылы көрсету; ауадағы толқын ұзындығын өлшеп, дыбыс жылдамдығын табу.',
    equipment: ['Дыбыс генераторы және динамик', 'Жиіліктері әртүрлі камертондар', 'Ысқырық', 'Микрофон', 'Осциллограф', 'Өлшеуіш сызғыш'],
    theory: [
      'Дыбыс — серпімді ортада таралатын механикалық толқын. Адам құлағы жиілігі шамамен $16$ Гц-тен $20000$ Гц-ке дейінгі тербелістерді естиді.',
      'Дыбыстың биіктігі тербеліс жиілігіне байланысты: жиілік неғұрлым үлкен болса, дыбыс соғұрлым жоғары (жіңішке) естіледі. Осциллограф экранынан периодты оқып, жиілікті табамыз: $$ν = 1/T$$',
      'Дыбыстың қаттылығы тербеліс амплитудасына байланысты. Көзден алыстаған сайын амплитуда кемиді: микрофондағы кернеу $U ∼ 1/r$.',
      'Толқын ұзындығы — көршілес екі қоюланудың арақашықтығы. Дыбыс жылдамдығы: $$v = λν$$ Ауада $20$ °C кезінде $v ≈ 340$ м/с.',
    ],
    steps: [
      'Дыбыс көзін және микрофонға дейінгі қашықтықты $r$ таңдаңыз. Осциллографтың уақыт пен кернеу бойынша масштабын трасса экранға толық сиятындай етіп қойыңыз.',
      'Экраннан бір периодқа келетін бөліктер санын оқып, периодты $T$ (мс) табыңыз. Ең үлкен ауытқудан амплитуданы $U$ (мВ) табыңыз.',
      '«Суретті тоқтату» батырмасын басып, екі қызыл сызықты тінтуірмен көршілес екі қоюланудың (қою жолақтың) ортасына қойыңыз да, сызғыш бойынша толқын ұзындығын $λ$ жазыңыз. «Кестеге жазу» батырмасын басыңыз: $ν = 1/T$ және $v = λν$ есептеледі.',
      'Камертондарды салыстырыңыз. Генератордың жиілігі мен қаттылығын өзгертіп, «Дыбысты қосу» арқылы тыңдаңыз. Қашықтықты өзгертіп, амплитуданы бақылаңыз.',
    ],
    questions: [
      'Қай камертонның дыбысы ең жоғары? Мұны осциллограммадан қалай білуге болады?',
      'Микрофонды көзден $2$ есе алыстатқанда амплитуда қалай өзгерді? Дыбыс қаттылығы ше?',
      'Әртүрлі көздер үшін есептелген дыбыс жылдамдығы $v = λν$ бірдей болды ма? Неге?',
      'Жиілік артқанда ауадағы дыбыс толқынының ұзындығы қалай өзгереді?',
    ],
  },
  en: {
    aim: 'To show on an oscilloscope that the pitch of a sound is set by the frequency of its oscillations and the loudness by their amplitude; to measure the wavelength in air and find the speed of sound.',
    equipment: ['A signal generator and a loudspeaker', 'Tuning forks of different frequencies', 'A whistle', 'A microphone', 'An oscilloscope', 'A measuring rule'],
    theory: [
      'Sound is a mechanical wave travelling through an elastic medium. The human ear hears oscillations with frequencies from about $16$ Hz to $20000$ Hz.',
      'The pitch of a sound depends on its frequency: the higher the frequency, the higher the note. Read the period on the oscilloscope screen and find the frequency: $$ν = 1/T$$',
      'The loudness of a sound depends on the amplitude of the oscillations. The amplitude falls with distance from the source: the microphone voltage is $U ∼ 1/r$.',
      'The wavelength is the distance between two neighbouring compressions. The speed of sound is $$v = λν$$ In air at $20$ °C, $v ≈ 340$ m/s.',
    ],
    steps: [
      'Choose a source and the distance to the microphone $r$. Set the time and voltage scales of the oscilloscope so that the trace fits the screen.',
      'Count the divisions in one period on the screen and find the period $T$ (ms). From the largest deflection find the amplitude $U$ (mV).',
      'Press "Freeze the picture", drag the two red lines to the middles of two neighbouring compressions (dark bands) and enter the wavelength $λ$ read on the rule. Press "Record in the table": it works out $ν = 1/T$ and $v = λν$.',
      'Compare the tuning forks. Change the frequency and the level of the generator and listen with "Sound on". Change the distance and watch the amplitude.',
    ],
    questions: [
      'Which tuning fork gives the highest note? How can you tell from the trace?',
      'How did the amplitude change when the microphone was moved twice as far away? And the loudness?',
      'Was the speed of sound $v = λν$ the same for different sources? Why?',
      'How does the wavelength of sound in air change as the frequency grows?',
    ],
  },
};

const W = 900, H = 520, AX = 80, PXM = 150, SX = 120, SY = 262, SW = 480, SH = 224, NY = 8;
const COL_W = '#c8a272';
const COLORS = ['#7048e8', '#2f6fdf', '#d9480f', '#2b8a3e', '#c2255c'];
const TDIV = [0.1, 0.2, 0.5, 1, 2], VDIV = [2, 5, 10, 20, 50];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Дыбыс көзі, ауадағы дыбыс толқыны, өлшеуіш сызғыш, микрофон және осциллограф', src: 'Дыбыс көзі', f: 'Генератор жиілігі', lev: 'Генератор қаттылығы (1 м-де)', r: 'Микрофонға дейінгі қашықтық r', td: 'Уақыт масштабы', vd: 'Кернеу масштабы', snd: 'Дыбысты қосу / өшу', frz: 'Суретті тоқтату / жүргізу', drag: 'Қызыл сызықтарды тінтуірмен жылжытыңыз', T: 'Период T', U: 'Амплитуда U', lam: 'Толқын ұзындығы λ', need: 'Периодты (мс) және амплитуданы (мВ) экраннан оқып жазыңыз.', ok: 'Дұрыс оқылды!', badT: (v: string) => `Период дәл емес: T ≈ ${v} мс. Бір периодтағы бөліктерді қайта санаңыз.`, badU: (v: string) => `Амплитуда дәл емес: U ≈ ${v} мВ.`, badL: (v: string) => `Толқын ұзындығы дәл емес: λ ≈ ${v} м.`, slow: 'ауадағы толқын (баяулатылған)', mic: 'микрофон', dbL: 'деңгей 1 м-ге қатысты', col: { n: '№', s: 'Көз', r: 'r, м', T: 'T, мс', f: 'ν, Гц', U: 'U, мВ', l: 'λ, м', v: 'v, м/с', ch: 'Тексеру' }, chart: 'Амплитуданың қашықтыққа тәуелділігі' },
      { scene: 'A sound source, the sound wave in the air, a measuring rule, a microphone and an oscilloscope', src: 'Sound source', f: 'Generator frequency', lev: 'Generator level (at 1 m)', r: 'Distance to the microphone r', td: 'Time scale', vd: 'Voltage scale', snd: 'Sound on / off', frz: 'Freeze the picture / run', drag: 'Drag the red lines with the mouse', T: 'Period T', U: 'Amplitude U', lam: 'Wavelength λ', need: 'Read the period (ms) and the amplitude (mV) on the screen and enter them.', ok: 'Read correctly!', badT: (v: string) => `The period is off: T ≈ ${v} ms. Count the divisions in one period again.`, badU: (v: string) => `The amplitude is off: U ≈ ${v} mV.`, badL: (v: string) => `The wavelength is off: λ ≈ ${v} m.`, slow: 'wave in the air (slowed down)', mic: 'microphone', dbL: 'level relative to 1 m', col: { n: 'No.', s: 'Source', r: 'r, m', T: 'T, ms', f: 'ν, Hz', U: 'U, mV', l: 'λ, m', v: 'v, m/s', ch: 'Check' }, chart: 'Amplitude against distance' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, Hz = c.t('Гц', 'Hz'), mV = c.t('мВ', 'mV'), ms = c.t('мс', 'ms'), mU = c.t('м', 'm');
    const tone = new E.Tone();
    c.onDestroy(() => tone.close());
    let si = 1, gf = 440, gU = 40, r = 1, td = 0.5, vd = 10, sound = false, ph = 0, frozen = false, k1 = 0.4, k2 = 1.2, grab = 0;
    const src = () => SOURCES[si];
    const f = () => (src().f || gf);
    const U1 = () => (src().U1 || gU);
    const U = () => voltageAt(U1(), r);
    const sSel = c.select<string>({ label: S.src, options: SOURCES.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: String(si), onChange: (v) => { si = Number(v); gen(); } });
    const fS = c.slider({ label: S.f, unit: Hz, min: 100, max: 2000, step: 10, value: gf, onInput: (v) => { gf = v; } });
    const lS = c.slider({ label: S.lev, unit: mV, min: 10, max: 80, step: 5, value: gU, onInput: (v) => { gU = v; } });
    const rS = c.slider({ label: S.r, unit: mU, min: 0.5, max: 3, step: 0.1, value: r, onInput: (v) => { r = v; } });
    const tSel = c.select<string>({ label: S.td, options: TDIV.map((q) => ({ value: String(q), text: `${c.n(q, 1)} ${ms}/${c.t('бөл.', 'div')}` })), value: String(td), onChange: (v) => { td = Number(v); } });
    const vSel = c.select<string>({ label: S.vd, options: VDIV.map((q) => ({ value: String(q), text: `${q} ${mV}/${c.t('бөл.', 'div')}` })), value: String(vd), onChange: (v) => { vd = Number(v); } });
    const gen = () => { const on = src().f === 0; fS.setDisabled(!on); lS.setDisabled(!on); };
    const sndB = c.button(S.snd, () => { sound = !sound; if (!sound) tone.off(); });
    const frzB = c.button(S.frz, () => { frozen = !frozen; });
    const tE = c.entry({ label: S.T, unit: ms }), uE = c.entry({ label: S.U, unit: mV }), lE = c.entry({ label: S.lam, unit: mU });
    type Row = { si: number; r: number; T: number; U: number; l: number | null; f: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const T = tE.read(), Uin = uE.read(), l = lE.read();
      if (T === null || Uin === null || T <= 0 || Uin <= 0) { c.msg.say(S.need); return; }
      const Tt = periodMs(f()), Ut = U(), lt = wavelength(f());
      const okT = Math.abs(T - Tt) <= Math.max(td / 10, 0.02 * Tt) + kit.slack(Tt), okU = Math.abs(Uin - Ut) <= Math.max(vd / 10, 0.03 * Ut) + kit.slack(Ut);
      const okL = l === null || Math.abs(l - lt) <= Math.max(0.03, 0.05 * lt) + kit.slack(lt);
      table.add({ si, r, T, U: Uin, l, f: f(), ok: okT && okU && okL });
      (pts[si] ??= chart.add({ name: src()[c.lang], color: COLORS[si], points: [], dots: true })).points.push([r, Uin]);
      chart.draw();
      c.msg.say(!okT ? S.badT(c.n(Tt, 2)) : !okU ? S.badU(c.n(Ut, 1)) : !okL ? S.badL(c.n(lt, 2)) : S.ok);
      c.result({ source: src().id, r_m: r, T_ms: T, f_Hz: freqFrom(T), U_mV: Uin, lambda_m: l ?? '', v_ms: l === null ? '' : l * freqFrom(T) });
    }, 'pri');
    c.panel(c.group('', sSel.el, fS.el, lS.el, rS.el, c.acts(sndB, frzB)), c.group('', tSel.el, vSel.el, tE.el, uE.el, lE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (q) => SOURCES[q.si][c.lang] },
      { head: S.col.r, cell: (q) => c.n(q.r, 1) },
      { head: S.col.T, cell: (q) => c.n(q.T, 2) },
      { head: S.col.f, cell: (q) => c.n(freqFrom(q.T), 0) },
      { head: S.col.U, cell: (q) => c.n(q.U, 1) },
      { head: S.col.l, cell: (q) => (q.l === null ? '—' : c.n(q.l, 2)) },
      { head: S.col.v, cell: (q) => (q.l === null ? '—' : c.n(q.l * freqFrom(q.T), 0)) },
      { head: S.col.ch, cell: (q) => (q.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('r, м', 'r, m'), yLabel: c.t('U, мВ', 'U, mV'), x: [0, 3], y: [0, 100], autoY: true, legend: true });
    const pts: (kit.Series | undefined)[] = [];
    gen();
    E.drag(st, (x, y) => {
      if (y < 56 || y > 214 || x < AX - 10 || x > AX + 3 * PXM + 10) return false;
      grab = Math.abs(x - (AX + k1 * PXM)) <= Math.abs(x - (AX + k2 * PXM)) ? 1 : 2;
      return true;
    }, (x) => {
      const v = Math.round(kit.clamp((x - AX) / PXM, 0, 3) * 100) / 100;
      if (grab === 1) k1 = v; else k2 = v;
    });

    c.view3d(() => ({ src: src(), f: f(), U: U(), r, td, vd, sound, frozen }));
    c.loop((dt) => {
      if (!frozen) ph = (ph + dt * 0.5) % 1;
      const fr = f(), lam = wavelength(fr), u = U();
      if (sound) tone.set(fr, kit.clamp(u / 80, 0.05, 1));
      st.begin();
      // the wave in the air: darker bands are compressions
      kit.txt(ctx, S.slow, AX, 232, { size: 12, color: D.mute, align: 'left' });
      for (let x = AX + 12; x < AX + 3 * PXM + 6; x += 2) {
        const d = (x - AX) / PXM, p = Math.sin(2 * Math.PI * (d / lam - ph)), k = 1 / (1 + 0.35 * d);
        ctx.fillStyle = `rgba(47,111,223,${(0.05 + 0.4 * k * (p + 1) / 2).toFixed(3)})`;
        ctx.fillRect(x, 62, 2, 96);
      }
      if (src().id.startsWith('fork')) {
        kit.box(ctx, 26, 128, 54, 34, COL_W, D.woodDark, 3);
        kit.box(ctx, 38, 120, 30, 8, D.metalDark, null, 2);
        const wob = frozen ? 0 : Math.sin(ph * 40) * 1.2;
        kit.line(ctx, 46 - wob, 120, 46 - wob, 66, D.metalDark, 5); kit.line(ctx, 60 + wob, 120, 60 + wob, 66, D.metalDark, 5);
      } else if (src().id === 'whistle') {
        kit.box(ctx, 24, 98, 52, 24, '#c9ccd3', D.line, 10); kit.box(ctx, 8, 104, 20, 12, D.metalDark, null, 3);
        kit.box(ctx, 50, 98, 12, 8, '#fff', D.line, 2);
      } else E.speaker(ctx, 62, 110, 1.4);
      const mx = AX + r * PXM;
      E.mic(ctx, mx + 4, 110);
      kit.txt(ctx, S.mic, mx + 10, 50, { size: 11, color: D.mute });
      kit.box(ctx, AX - 8, 180, 3 * PXM + 16, 32, '#fff7d6', D.woodDark, 2);
      kit.scale(ctx, { x: AX, y: 212, from: 0, to: 3, px: PXM, minor: 0.05, major: 0.5, side: 1, tick: 12, size: 10, fmt: (v) => c.n(v, 1) });
      kit.txt(ctx, mU, AX + 3 * PXM + 22, 200, { size: 11, color: D.mute });
      for (const q of [k1, k2]) kit.line(ctx, AX + q * PXM, 56, AX + q * PXM, 212, D.red, 1.5, [6, 4]);
      kit.txt(ctx, S.drag, AX + 3 * PXM, 232, { size: 11, color: D.mute, align: 'right' });
      // cable from the microphone to the scope
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(mx + 30, 172); ctx.lineTo(630, 172); ctx.lineTo(630, 300); ctx.lineTo(SX + SW + 14, 300); ctx.stroke();
      // oscilloscope
      E.scopeGrid(ctx, SX, SY, SW, SH, 10, NY);
      E.scopeTrace(ctx, SX, SY, SW, SH, NY, (q) => (u / vd) * Math.sin(2 * Math.PI * fr * (q * 10 * td) / 1000), '#2b8a3e', 2.2);
      kit.txt(ctx, `${c.n(td, 1)} ${ms}/${c.t('бөл.', 'div')}`, SX + SW, SY + SH + 24, { size: 12, align: 'right', color: D.mute });
      kit.txt(ctx, `${vd} ${mV}/${c.t('бөл.', 'div')}`, SX, SY + SH + 24, { size: 12, align: 'left', color: D.mute });
      // readouts
      const gen0 = src().f === 0;
      E.lcd(ctx, 750, 70, 190, src()[c.lang], { size: 14, label: S.src });
      E.lcd(ctx, 750, 130, 190, gen0 ? `${c.n(fr, 0)} ${Hz}` : `? ${Hz}`, { size: 16, label: c.t('Көздің жиілігі', 'Frequency of the source') });
      kit.txt(ctx, `r = ${c.n(r, 1)} ${mU}`, 750, 172, { size: 13 });
      kit.txt(ctx, `${c.n(decibels(u, U1()), 1)} ${c.t('дБ', 'dB')} (${S.dbL})`, 750, 194, { size: 12, color: D.mute });
      if (sound) for (let k = 0; k < 3; k++) { ctx.strokeStyle = 'rgba(29,43,216,0.5)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(72, 110, 30 + k * 9, -0.8, 0.8); ctx.stroke(); }
      E.lcd(ctx, 750, 330, 190, `${c.n(td, 1)} ${ms} · ${vd} ${mV}`, { size: 14, label: c.t('Бір бөлік', 'One division') });
      kit.txt(ctx, c.t('Трасса тұрақты: синхрондау қосулы', 'The trace is held still: trigger on'), 750, 372, { size: 11, color: D.mute });
    });
    c.msg.say(c.t('Осциллограф экранынан периодты және амплитуданы оқыңыз, сызғышпен толқын ұзындығын өлшеңіз.', 'Read the period and the amplitude on the scope screen and measure the wavelength with the rule.'));
  },
});
