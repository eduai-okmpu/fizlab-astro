/** 8.1-8 Temperature scales: read a Celsius thermometer and convert to kelvin and degrees Fahrenheit. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { thermoLoupe, thermoSpot, withinHalf, mark } from '../_lib/QA-P';
import { SAMPLES, toKelvin, toFahrenheit } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Цельсий, Кельвин және Фаренгейт температура шкалаларымен танысып, температураны бір шкаладан екіншісіне ауыстыруды үйрену.',
    equipment: ['Цельсий шкаласы бар термометр', 'Кельвин шкаласы бар термометр', 'Фаренгейт шкаласы бар термометр', 'Әртүрлі температурадағы денелер'],
    theory: [
      'Цельсий шкаласында мұздың балқу температурасы $0$ °C, судың қалыпты қысымдағы қайнау температурасы $100$ °C деп алынған.',
      'Кельвин шкаласы (абсолют шкала) абсолют нөлден басталады: $-273$ °C. Бір кельвин бір градус Цельсийге тең, сондықтан $T = t + 273$.',
      'Фаренгейт шкаласында мұз $32$ °F-та балқиды, су $212$ °F-та қайнайды, $1$ °C айырма $1,8$ °F-қа тең: $t_F = 1,8 t + 32$, ал керісінше $t = {t_F - 32}/{1,8}$.',
    ],
    steps: [
      'Денені таңдаңыз. Термометрлер оның температурасын көрсеткенше күтіңіз.',
      'Цельсий термометрінің көрсетуін $t$ ұлғайтқыштан оқып, енгізіңіз.',
      'Кельвинмен $T$ және Фаренгейтпен $t_F$ мәндерін формулалар арқылы есептеп, енгізіңіз.',
      '«Кестеге жазу» батырмасын басыңыз: жабық термометрлер ашылады, жауабыңызды тексеріңіз.',
      'Кемінде бес денемен қайталап, $T(t)$ және $t_F(t)$ графиктерін қараңыз.',
    ],
    questions: [
      'Неге Кельвин шкаласында теріс температура болмайды?',
      'Қай температурада Цельсий мен Фаренгейт термометрлері бірдей санды көрсетеді?',
      'Температура $10$ °C-қа артса, Кельвин және Фаренгейт шкалаларында ол қаншаға артады?',
      '$T(t)$ және $t_F(t)$ графиктері қандай сызықтар болып шықты?',
    ],
  },
  en: {
    aim: 'To get to know the Celsius, Kelvin and Fahrenheit temperature scales and to learn to convert a temperature from one scale to another.',
    equipment: ['A thermometer with a Celsius scale', 'A thermometer with a Kelvin scale', 'A thermometer with a Fahrenheit scale', 'Bodies at different temperatures'],
    theory: [
      'On the Celsius scale ice melts at $0$ °C and water boils at normal pressure at $100$ °C.',
      'The Kelvin (absolute) scale starts at absolute zero, $-273$ °C. One kelvin equals one degree Celsius, so $T = t + 273$.',
      'On the Fahrenheit scale ice melts at $32$ °F and water boils at $212$ °F; a change of $1$ °C is $1.8$ °F: $t_F = 1.8 t + 32$, and back $t = {t_F - 32}/{1.8}$.',
    ],
    steps: [
      'Choose a body. Wait until the thermometers show its temperature.',
      'Read the Celsius thermometer $t$ in the magnifier and type it in.',
      'Work out the temperature in kelvin $T$ and in degrees Fahrenheit $t_F$ with the formulas and type them in.',
      'Press "Record in the table": the covered thermometers open, so you can check your answer.',
      'Repeat with at least five bodies and look at the graphs of $T(t)$ and $t_F(t)$.',
    ],
    questions: [
      'Why are there no negative temperatures on the Kelvin scale?',
      'At what temperature do Celsius and Fahrenheit thermometers show the same number?',
      'If the temperature rises by $10$ °C, by how much does it rise on the Kelvin and Fahrenheit scales?',
      'What kind of lines are the graphs of $T(t)$ and $t_F(t)$?',
    ],
  },
};

const W = 900, H = 470, TOP = 80, BOT = 380;
const PX = (BOT - TOP) / 150; // px per °C
const TC = { x: 110, min: -40, max: 110, minor: 1, major: 10 };
const TK = { x: 250, min: 230, max: 380, minor: 2, major: 10 };
const TF = { x: 390, min: -40, max: 230, minor: 5, major: 20 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Цельсий, Кельвин және Фаренгейт шкалалары бар үш термометр, ұлғайтқыш', body: 'Дене', tC: 'Цельсий бойынша t', tK: 'Кельвин бойынша T', tF: 'Фаренгейт бойынша tF', zoom: 'Ұлғайтқыш (°C)', wait: 'Термометрлер әлі өзгеріп жатыр, күте тұрыңыз.', need: 'Үш мәнді де енгізіңіз.', ok: 'Бәрі дұрыс!', bad: (a: string, b: string, f: string) => `Тексеріңіз: t = ${a} °C, T = ${b} К, tF = ${f} °F.`, ready: 'Цельсий термометрін оқып, T мен tF мәндерін есептеңіз.', hidden: 'жабық', col: { n: '№', s: 'Дене', t: 't, °C', T: 'T, К', F: 'tF, °F', ch: 'Тексеру' }, chart: 'T және tF-тің t-ға тәуелділігі', K: 'К', serK: 'T, К', serF: 'tF, °F', f1: 'T = t + 273', f2: 'tF = 1,8·t + 32' },
      { scene: 'Three thermometers with Celsius, Kelvin and Fahrenheit scales, and a magnifier', body: 'Body', tC: 'Celsius t', tK: 'Kelvin T', tF: 'Fahrenheit tF', zoom: 'Magnifier (°C)', wait: 'The thermometers are still changing, please wait.', need: 'Type in all three values.', ok: 'All correct!', bad: (a: string, b: string, f: string) => `Check: t = ${a} °C, T = ${b} K, tF = ${f} °F.`, ready: 'Read the Celsius thermometer and work out T and tF.', hidden: 'covered', col: { n: 'No.', s: 'Body', t: 't, °C', T: 'T, K', F: 'tF, °F', ch: 'Check' }, chart: 'T and tF against t', K: 'K', serK: 'T, K', serF: 'tF, °F', f1: 'T = t + 273', f2: 'tF = 1.8·t + 32' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 3, t = 21, open = false;
    const sample = () => SAMPLES[si];
    const sel = c.select<string>({ label: S.body, options: SAMPLES.map((s, i) => ({ value: String(i), text: s[c.lang] })), value: String(si), onChange: (v) => { si = Number(v); open = false; eC.clear(); eK.clear(); eF.clear(); c.msg.say(S.ready); } });
    const eC = c.entry({ label: S.tC, unit: '°C' }), eK = c.entry({ label: S.tK, unit: S.K }), eF = c.entry({ label: S.tF, unit: '°F' });
    type Row = { s: number; t: number; T: number; F: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = eC.read(), b = eK.read(), f = eF.read();
      if (a === null || b === null || f === null) { c.msg.say(S.need); return; }
      if (Math.abs(t - sample().t) > 0.05) { c.msg.say(S.wait); return; }
      const T0 = sample().t;
      const ok = withinHalf(a, T0, TC.minor) && Math.abs(b - toKelvin(T0)) <= 1.5 + kit.slack(toKelvin(T0)) && Math.abs(f - toFahrenheit(T0)) <= 2 + kit.slack(toFahrenheit(T0));
      table.add({ s: si, t: a, T: b, F: f, ok });
      sK.points.push([a, b]); sF.points.push([a, f]); chart.draw();
      open = true;
      c.msg.say(ok ? S.ok : S.bad(c.n(T0, 0), c.n(toKelvin(T0), 0), c.n(toFahrenheit(T0), 0)));
      c.result({ body: sample().id, t_C: a, T_K: b, t_F: f, ok: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', sel.el), c.group('', eC.el, eK.el, eF.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => SAMPLES[r.s][c.lang] },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.T, cell: (r) => c.n(r.T, 0) },
      { head: S.col.F, cell: (r) => c.n(r.F, 0) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 't, °C', yLabel: c.t('T, К; tF, °F', 'T, K; tF, °F'), x: [-40, 110], y: [-50, 400], legend: true });
    const sK = chart.add({ name: S.serK, color: D.ac, points: [], dots: true });
    const sF = chart.add({ name: S.serF, color: D.orange, points: [], dots: true });

    const cover = (x: number) => {
      kit.box(ctx, x - 16, TOP - 12, 72, BOT - TOP + 26, 'rgba(236,238,243,0.96)', D.mute, 6);
      kit.txt(ctx, '?', x + 20, (TOP + BOT) / 2 - 12, { size: 34, weight: 700, color: D.mute });
      kit.txt(ctx, S.hidden, x + 20, (TOP + BOT) / 2 + 22, { size: 12, color: D.mute });
    };
    c.view3d(() => ({ smp: sample(), t, open }));
    c.loop((dt, T) => {
      t += (sample().t - t) * Math.min(1, dt * 1.6);
      if (Math.abs(t - sample().t) < 0.02) t = sample().t;
      st.begin();
      // the body: a tray the three bulbs dip into
      const col = sample().t >= 30 ? A.waterColor(sample().t, 0.55) : sample().t <= 0 ? 'rgba(200,225,245,0.8)' : 'rgba(214,232,247,0.7)';
      kit.box(ctx, 50, 386, 420, 56, col, D.glass, 8);
      if (sample().t >= 60) A.steam(ctx, 260, 386, T, 0.7, 200);
      kit.txt(ctx, sample()[c.lang], 260, 456, { size: 13, weight: 600 });
      const oC = { x: TC.x, top: TOP, bottom: BOT, t, ...TC, label: '°C', unit: '' };
      A.thermometer(ctx, oC);
      A.thermometer(ctx, { x: TK.x, top: TOP + 3.15 * PX, bottom: BOT + 3.15 * PX, t: toKelvin(t), ...TK, label: S.K, unit: '' });
      A.thermometer(ctx, { x: TF.x, top: TOP, bottom: BOT, t: toFahrenheit(t), ...TF, label: '°F', unit: '' });
      if (!open) { cover(TK.x); cover(TF.x); }
      thermoLoupe(ctx, [560, 40, 220, 150], { t, minor: TC.minor, major: TC.major, every: 5, span: 14, fmt: (v) => c.n(v, 0), label: S.zoom, unit: '°C', min: TC.min, max: TC.max, spot: thermoSpot(oC) });
      // reference points and formulas
      kit.box(ctx, 520, 210, 340, 160, '#fafbfc', D.rule, 6);
      kit.txt(ctx, S.f1, 690, 238, { size: 16, weight: 600, color: D.ac });
      kit.txt(ctx, S.f2, 690, 270, { size: 16, weight: 600, color: D.orange });
      const ref = c.t(['0 °C = 273 К = 32 °F', '100 °C = 373 К = 212 °F', '−273 °C = 0 К'], ['0 °C = 273 K = 32 °F', '100 °C = 373 K = 212 °F', '−273 °C = 0 K']);
      ref.forEach((s, i) => kit.txt(ctx, s, 690, 304 + i * 22, { size: 13, color: D.mute }));
    });
    c.msg.say(S.ready);
  },
});
