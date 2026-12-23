/** 11.1A-6 The Doppler effect: a car with a siren drives between two microphones; measure the frequency ahead of it and behind it on two oscilloscopes. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as L from '../_lib/L-osc';
import { scopeScreen } from '../_lib/K-mag';
import { V_SOUND, FREQS, heard, speedFrom, kmh } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Дыбыс көзі қозғалғанда қабылданатын жиіліктің өзгеруін (Доплер эффектісін) зерттеу және өлшенген жиіліктер бойынша дыбыс көзінің жылдамдығын анықтау.',
    equipment: ['Жиілігі белгілі сиренасы бар автомобиль (дыбыс көзі)', 'Жолдың екі жағына қойылған екі микрофон', 'Екі осциллограф', 'Дыбыстың ауадағы жылдамдығы $v = 340$ м/с'],
    theory: [
      'Дыбыс көзі қозғалса, оның алдындағы толқын шептері жиілейді, артындағылары сирейді. Алдында толқын ұзындығы $λ = {v - v_к}/ν_0$, артында $λ = {v + v_к}/ν_0$.',
      'Тыныштықтағы бақылаушы қабылдайтын жиілік: $$ν = ν_0 · v/{v ∓ v_к}$$ «−» таңбасы — дыбыс көзі жақындағанда, «+» таңбасы — алыстағанда. Жақындағанда дыбыс жіңішкереді, алыстағанда жуандайды.',
      'Алдындағы $ν_1$ және артындағы $ν_2$ жиіліктерді өлшеп, дыбыс көзінің жылдамдығын табуға болады: $$v_к = v · {ν_1 - ν_2}/{ν_1 + ν_2}$$ Осы құбылысты жол полициясының радары мен медицинадағы УДЗ пайдаланады.',
    ],
    steps: [
      'Сиренаның жиілігін $ν_0$ және автомобильдің жылдамдығын $v_к$ таңдаңыз. Толқын шептерінің көлік алдында және артында қалай орналасатынын бақылаңыз.',
      'Әр осциллографтан бірнеше толық тербелістің уақытын оқып ($1$ бөлік $= 0,5$ мс), периодты $T$ және жиілікті $ν = 1/T$ есептеңіз.',
      'Екі жиілікті енгізіп, «Кестеге жазу» батырмасын басыңыз. Кестеде дыбыс көзінің жылдамдығы өлшеулерден есептеледі.',
      'Жылдамдықты өзгертіп, тәжірибені қайталаңыз. «Тыңдау» арқылы дыбыстың өзгерісін естуге болады.',
    ],
    questions: [
      'Дыбыс көзі жақындағанда және алыстағанда жиілік қалай өзгереді? Неліктен?',
      'Дыбыс көзі тоқтап тұрса, екі микрофон қандай жиілік тіркейді?',
      'Өлшенген жиіліктерден табылған жылдамдық берілген жылдамдыққа сәйкес келді ме?',
      'Доплер эффектісі жарық толқындарында қалай байқалады (галактикалардың «қызыл ығысуы»)?',
    ],
  },
  en: {
    aim: 'To study how the heard frequency changes when a sound source moves (the Doppler effect), and to find the speed of the source from the measured frequencies.',
    equipment: ['A car with a siren of known frequency (the source)', 'Two microphones on either side of the road', 'Two oscilloscopes', 'The speed of sound in air $v = 340$ m/s'],
    theory: [
      'When a source moves, the wavefronts in front of it crowd together and those behind it spread out. In front the wavelength is $λ = {v - v_s}/f_0$, behind it is $λ = {v + v_s}/f_0$.',
      'A still observer hears the frequency $$f = f_0 · v/{v ∓ v_s}$$ with "−" when the source approaches and "+" when it moves away. An approaching source sounds higher, a receding one lower.',
      'Measuring the frequency ahead $f_1$ and behind $f_2$ gives the speed of the source: $$v_s = v · {f_1 - f_2}/{f_1 + f_2}$$ Police speed radars and Doppler ultrasound in medicine use this effect.',
    ],
    steps: [
      'Choose the siren frequency $f_0$ and the speed of the car $v_s$. Watch how the wavefronts lie ahead of the car and behind it.',
      'On each oscilloscope read the time of several full oscillations ($1$ division $= 0.5$ ms), work out the period $T$ and the frequency $f = 1/T$.',
      'Enter both frequencies and press "Record in the table". The table works out the speed of the source from your measurements.',
      'Change the speed and repeat. Use "Listen" to hear how the sound changes.',
    ],
    questions: [
      'How does the frequency change when the source approaches and when it moves away? Why?',
      'What frequency do both microphones record when the source stands still?',
      'Did the speed found from the measured frequencies agree with the set speed?',
      'How is the Doppler effect seen in light (the "red shift" of galaxies)?',
    ],
  },
};

const W = 900, H = 500, ROAD = 168, YS = 140, CV = 160; // CV: px per second of a wavefront on screen
const SA: L.Screen = { x: 500, y: 290, w: 340, h: 136, nx: 10, ny: 4 };
const SB: L.Screen = { x: 60, y: 290, w: 340, h: 136, nx: 10, ny: 4 };
const MSDIV = 0.5;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Сиренасы бар автомобиль, екі микрофон, толқын шептері және екі осциллограф', f0: 'Сирена жиілігі ν₀', vs: 'Автомобиль жылдамдығы vк', hear: 'Тыңдау', off: 'өшірулі', ahead: 'алдындағы микрофон', behind: 'артындағы микрофон', fa: 'Алдындағы жиілік ν₁', fb: 'Артындағы жиілік ν₂', need: 'Екі жиілікті де герцпен енгізіңіз.', ok: 'Дұрыс өлшедіңіз!', bad: (a: string, b: string) => `Дәл емес: ν₁ ≈ ${a} Гц, ν₂ ≈ ${b} Гц. Осциллографтан периодты қайта өлшеңіз.`, micA: 'Микрофон 1 (алда)', micB: 'Микрофон 2 (артта)', schem: 'Толқын шептері сұлба түрінде, баяулатылып көрсетілген', col: { n: '№', f0: 'ν₀, Гц', vs: 'vк, м/с', fa: 'ν₁, Гц', fat: 'ν₁ (теория), Гц', fb: 'ν₂, Гц', fbt: 'ν₂ (теория), Гц', vc: 'vк өлшеуден, м/с', ch: 'Тексеру' }, chart: 'Қабылданатын жиіліктің көз жылдамдығына тәуелділігі', A: 'Алдында', B: 'Артында' },
      { scene: 'A car with a siren, two microphones, wavefronts and two oscilloscopes', f0: 'Siren frequency f₀', vs: 'Speed of the car vs', hear: 'Listen', off: 'off', ahead: 'microphone ahead', behind: 'microphone behind', fa: 'Frequency ahead f₁', fb: 'Frequency behind f₂', need: 'Enter both frequencies in hertz.', ok: 'Measured correctly!', bad: (a: string, b: string) => `Too far off: f₁ ≈ ${a} Hz, f₂ ≈ ${b} Hz. Measure the period on the oscilloscopes again.`, micA: 'Microphone 1 (ahead)', micB: 'Microphone 2 (behind)', schem: 'Wavefronts are shown as a sketch, slowed down', col: { n: 'No.', f0: 'f₀, Hz', vs: 'vs, m/s', fa: 'f₁, Hz', fat: 'f₁ (theory), Hz', fb: 'f₂, Hz', fbt: 'f₂ (theory), Hz', vc: 'vs from data, m/s', ch: 'Check' }, chart: 'Heard frequency against the speed of the source', A: 'Ahead', B: 'Behind' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, hz = L.u('Hz', c.lang), ms1 = L.u('ms1', c.lang);
    let f0: number = FREQS[1], vs = 40, hear = 'off', xs = 150;
    let fronts: [number, number][] = [];
    const tone = new E.Tone();
    c.onDestroy(() => tone.close());
    const fSel = c.select<string>({ label: S.f0, options: FREQS.map((q) => ({ value: String(q), text: `${q} ${hz}` })), value: String(f0), onChange: (v) => { f0 = Number(v); } });
    const vS = c.slider({ label: S.vs, unit: ms1, min: 0, max: 60, step: 5, value: vs, onInput: (v) => { vs = v; fronts = []; xs = vs ? 150 : 450; } });
    const hSel = c.select<string>({ label: S.hear, options: [{ value: 'off', text: S.off }, { value: 'a', text: S.ahead }, { value: 'b', text: S.behind }], value: 'off', onChange: (v) => { hear = v; if (v === 'off') tone.off(); } });
    const aE = c.entry({ label: S.fa, unit: hz });
    const bE = c.entry({ label: S.fb, unit: hz });
    type Row = { f0: number; vs: number; fa: number; fb: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const fa = aE.read(), fb = bE.read();
      if (fa === null || fb === null || fa <= 0 || fb <= 0) { c.msg.say(S.need); return; }
      const ta = heard(f0, vs, 1), tb = heard(f0, vs, -1);
      const ok = Math.abs(fa - ta) <= 0.03 * ta + kit.slack(ta) && Math.abs(fb - tb) <= 0.03 * tb + kit.slack(tb);
      table.add({ f0, vs, fa, fb, ok });
      pa.points.push([vs, fa]); pb.points.push([vs, fb]); pa.points.sort((p, q) => p[0] - q[0]); pb.points.sort((p, q) => p[0] - q[0]);
      la.points = []; lb.points = []; for (let v = 0; v <= 60; v += 5) { la.points.push([v, heard(f0, v, 1)]); lb.points.push([v, heard(f0, v, -1)]); }
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(ta, 0), c.n(tb, 0)));
      c.result({ f0_Hz: f0, vs_ms: vs, f_ahead_Hz: fa, f_behind_Hz: fb, vs_from_data: speedFrom(fa, fb) });
    }, 'pri');
    c.panel(c.group('', fSel.el, vS.el, hSel.el), c.group('', aE.el, bE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.f0, cell: (r) => String(r.f0) },
      { head: S.col.vs, cell: (r) => String(r.vs) },
      { head: S.col.fa, cell: (r) => c.n(r.fa, 0) },
      { head: S.col.fat, cell: (r) => c.n(heard(r.f0, r.vs, 1), 0) },
      { head: S.col.fb, cell: (r) => c.n(r.fb, 0) },
      { head: S.col.fbt, cell: (r) => c.n(heard(r.f0, r.vs, -1), 0) },
      { head: S.col.vc, cell: (r) => c.n(speedFrom(r.fa, r.fb), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('vк, м/с', 'vs, m/s'), yLabel: c.t('ν, Гц', 'f, Hz'), x: [0, 60], y: [300, 1100], legend: true });
    const la = chart.add({ name: '', color: '#d9480f', points: [], dash: [5, 4] });
    const lb = chart.add({ name: '', color: '#2f6fdf', points: [], dash: [5, 4] });
    const pa = chart.add({ name: S.A, color: '#d9480f', points: [], dots: true });
    const pb = chart.add({ name: S.B, color: '#2f6fdf', points: [], dots: true });

    const car = (x: number) => {
      kit.box(ctx, x - 44, ROAD - 26, 88, 22, '#f1f3f5', D.line, 6);
      kit.box(ctx, x - 26, ROAD - 42, 50, 18, '#e9ecef', D.line, 6);
      kit.box(ctx, x - 8, ROAD - 52, 16, 10, D.red, D.ink, 3);
      kit.circle(ctx, x - 26, ROAD - 3, 9, '#343a40', null); kit.circle(ctx, x + 26, ROAD - 3, 9, '#343a40', null);
    };
    const micAt = (x: number, dir: 1 | -1, label: string) => {
      kit.line(ctx, x, YS + 8, x, ROAD + 30, D.metalDark, 3);
      kit.box(ctx, x - 8, YS - 10, 16, 22, '#495057', null, 7);
      kit.txt(ctx, label, x - dir * 16, YS - 2, { size: 13, weight: 700, color: D.ink, bg: 'rgba(255,255,255,0.85)' });
    };
    const scope = (s: L.Screen, f: number, title: string) => {
      scopeScreen(ctx, s);
      L.denseTrace(ctx, s, (u) => 1.5 * Math.sin(2 * Math.PI * f * u * 10 * MSDIV / 1000), '#2b8a3e', 800, 2);
      kit.txt(ctx, title, s.x + s.w / 2, s.y - 24, { size: 12, weight: 600 });
      kit.txt(ctx, `${c.n(MSDIV, 1)} ${L.u('ms', c.lang)}/${L.u('div', c.lang)}`, s.x + s.w, s.y + s.h + 14, { size: 11, align: 'right', color: '#e8e9ee' });
    };

    c.view3d(() => ({ f0, vs, xs }));
    c.loop((dt, t) => {
      const vv = (vs / V_SOUND) * CV;
      xs += vv * dt;
      if (xs > 750) { xs = 150; fronts = []; }
      if (!fronts.length || t - fronts[fronts.length - 1][1] >= 0.22) fronts.push([xs, t]);
      fronts = fronts.filter(([, te]) => (t - te) * CV < 1000);
      if (hear !== 'off') tone.set(heard(f0, vs, hear === 'a' ? 1 : -1), 0.5);
      st.begin();
      ctx.fillStyle = D.sky; ctx.fillRect(0, 0, W, ROAD);
      ctx.fillStyle = '#ced4da'; ctx.fillRect(0, ROAD, W, 50);
      for (let x = 0; x < W; x += 60) kit.line(ctx, x, ROAD + 25, x + 30, ROAD + 25, '#fff', 3);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, ROAD + 50); ctx.clip();
      for (const [x, te] of fronts) { const r = (t - te) * CV; ctx.strokeStyle = `rgba(29,43,216,${Math.max(0.08, 0.55 - r / 1200).toFixed(2)})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, YS - 6, r, 0, Math.PI * 2); ctx.stroke(); }
      ctx.restore();
      car(xs);
      if (vs > 0) kit.arrow(ctx, xs + 50, ROAD - 64, xs + 50 + 12 + vs / 3, ROAD - 64, D.ac, 2.5, 9);
      kit.txt(ctx, `${c.t('vк', 'vs')} = ${vs} ${ms1} (${c.n(kmh(vs), 0)} ${L.u('kmh', c.lang)})`, xs, ROAD - 84, { size: 12, weight: 600, bg: 'rgba(255,255,255,0.85)' });
      micAt(860, 1, '1'); micAt(40, -1, '2');
      scope(SB, heard(f0, vs, -1), S.micB);
      scope(SA, heard(f0, vs, 1), S.micA);
      kit.txt(ctx, S.schem, 450, 484, { size: 11, color: D.mute });
    });
    c.msg.say(c.t('Жылдамдықты таңдап, екі осциллографтан периодты өлшеңіз де, жиіліктерді есептеңіз.', 'Choose a speed, measure the period on both oscilloscopes and work out the frequencies.'));
  },
});
