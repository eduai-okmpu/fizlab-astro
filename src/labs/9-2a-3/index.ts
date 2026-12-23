/** 9.2A-3 Measuring g with a simple pendulum: time 20 oscillations on a mechanical stopwatch, read it, and find g = 4π²l/T². */
import * as kit from '../../kit';
import { PLACES, period, gFrom, periodFrom, angle, errorPct, slope, gFromSlope } from './physics';
import { mark, readout } from '../_lib/D-mech';
import { zoomScale } from '../_lib/QA-M';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Математикалық маятниктің көмегімен еркін түсу үдеуін өлшеу және оның әр жерде әртүрлі болатынын көрсету.',
    equipment: ['Штатив', 'Жіпке ілінген ауыр шар (математикалық маятник)', 'Өлшеуіш сызғыш', 'Механикалық секундомер (бөлік құны 0,2 с)'],
    theory: [
      'Математикалық маятник — созылмайтын жеңіл жіпке ілінген, өлшемі жіптің ұзындығынан әлдеқайда кіші ауыр дене. Кіші ауытқуларда (5–6°) оның тербеліс периоды амплитудаға тәуелсіз: $$T = 2π√{l/g}$$',
      'Осыдан еркін түсу үдеуі: $$g = {4π^2 l}/{T^2}$$ Периодты дәлірек табу үшін $N$ толық тербелістің уақыты $t$ өлшенеді: $T = t/N$. Секундомерді іске қосу мен тоқтатудағы реакция қателігі $N$ тербеліске бөлінеді.',
      '$T^2 = {4π^2}/g·l$, сондықтан $T^2(l)$ графигі — координаталар басынан өтетін түзу. Оның көлбеулігі $k$ бойынша: $g = {4π^2}/k$.',
      '$g$ ендікке және биіктікке тәуелді: экваторда $9,78$ м/с², полюсте $9,83$ м/с². Айда $g = 1,62$ м/с², Марста $3,71$ м/с².',
    ],
    steps: [
      'Орынды таңдап, маятник жібінің ұзындығын $l$ орнатыңыз (сызғыштан тексеріңіз).',
      '«Бастау» басыңыз: маятник босатылады және секундомер іске қосылады. Тербелістерді санаңыз.',
      '$20$-тербеліс аяқталғанда «Тоқтату» басыңыз. Секундомердің минуттық және секундтық тілдерінен уақытты $t$ (с) оқып, енгізіңіз де кестеге жазыңыз.',
      'Тағы 3–4 ұзындық үшін қайталаңыз. $T^2(l)$ графигінен $g$ табыңыз. Басқа орындарда (Ай, Марс) өлшеңіз.',
    ],
    questions: [
      'Неліктен бір тербелістің емес, $20$ тербелістің уақытын өлшейміз?',
      'Жіптің ұзындығын $4$ есе арттырса, период қалай өзгереді?',
      'Айдағы маятниктің периоды Жердегіден неше есе үлкен?',
      'Өлшеген $g$ мәніңіз кестелік мәннен қаншалықты ерекшеленеді? Қателіктің себептерін атаңыз.',
    ],
  },
  en: {
    aim: 'To measure the free-fall acceleration with a simple pendulum and to show that it is different in different places.',
    equipment: ['A stand', 'A heavy bob on a thread (simple pendulum)', 'A measuring ruler', 'A mechanical stopwatch (division 0.2 s)'],
    theory: [
      'A simple pendulum is a heavy body much smaller than its light, unstretchable thread. For small swings (5–6°) its period does not depend on the amplitude: $$T = 2π√{l/g}$$',
      'Hence the free-fall acceleration is $$g = {4π^2 l}/{T^2}$$ To find the period more accurately we time $N$ full oscillations: $T = t/N$. The reaction error in starting and stopping the stopwatch is then shared among $N$ oscillations.',
      'Since $T^2 = {4π^2}/g·l$, the graph of $T^2(l)$ is a straight line through the origin; from its slope $k$ we get $g = {4π^2}/k$.',
      '$g$ depends on latitude and height: $9.78$ m/s² at the equator, $9.83$ m/s² at the pole. On the Moon $g = 1.62$ m/s², on Mars $3.71$ m/s².',
    ],
    steps: [
      'Choose a place and set the length of the thread $l$ (check it on the ruler).',
      'Press “Start”: the pendulum is released and the stopwatch starts. Count the oscillations.',
      'When the $20$th oscillation ends, press “Stop”. Read the time $t$ (s) from the minute and second hands of the stopwatch, enter it and record.',
      'Repeat for 3–4 more lengths. Find $g$ from the graph of $T^2(l)$. Measure in other places (the Moon, Mars).',
    ],
    questions: [
      'Why do we time $20$ oscillations instead of one?',
      'How does the period change if the thread is made $4$ times longer?',
      'How many times longer is the period of a pendulum on the Moon than on the Earth?',
      'How far is your value of $g$ from the table value? Name the causes of the error.',
    ],
  },
};

const W = 900, H = 480, PX = 250, PY = 46, KL = 180, CX = 590, CY = 262, R = 118, N = 20, TH0 = 0.1;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативке ілінген математикалық маятник, сызғыш және механикалық секундомер', place: 'Орын', l: 'Ұзындық l', m: 'м', speed: 'Уақыт жылдамдығы', t: 'Уақыт t (20 тербеліс)', s: 'с', start: 'Бастау', stop: 'Тоқтату', reset: 'Қайта бастау', need: 't уақытын енгізіңіз.', run: 'Алдымен секундомерді тоқтатыңыз.', ok: (g: string) => `Дұрыс оқылды. g = ${g} м/с².`, bad: (t: string) => `Секундомерден қате оқылды: t = ${t} с.`, n: 'Тербелістер', zoom: 'Ұлғайтқыш: секундтар', secHand: 'Минуттарды кіші циферблаттан оқыңыз', min: 'мин', col: { n: '№', p: 'Орын', l: 'l, м', t: 't, с', T: 'T, с', T2: 'T², с²', g: 'g, м/с²', e: 'Қате, %', ch: 'Оқу' }, chart: 'Период квадратының ұзындыққа тәуелділігі', hello: 'Ұзындықты таңдап, «Бастау» басыңыз. 20 тербелістен кейін «Тоқтату» басыңыз.', fit: (g: string) => `Графиктен: g = ${g} м/с²` },
      { scene: 'A simple pendulum on a stand, a ruler and a mechanical stopwatch', place: 'Place', l: 'Length l', m: 'm', speed: 'Time speed', t: 'Time t (20 oscillations)', s: 's', start: 'Start', stop: 'Stop', reset: 'Start again', need: 'Enter the time t.', run: 'Stop the stopwatch first.', ok: (g: string) => `Read correctly. g = ${g} m/s².`, bad: (t: string) => `Wrong stopwatch reading: t = ${t} s.`, n: 'Oscillations', zoom: 'Magnifier: seconds', secHand: 'Read the minutes on the small dial', min: 'min', col: { n: 'No.', p: 'Place', l: 'l, m', t: 't, s', T: 'T, s', T2: 'T², s²', g: 'g, m/s²', e: 'Error, %', ch: 'Reading' }, chart: 'Period squared against length', hello: 'Choose the length and press “Start”. Press “Stop” after 20 oscillations.', fit: (g: string) => `From the graph: g = ${g} m/s²` },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 0, l = 1, k = 1, mode: 'held' | 'run' | 'stopped' = 'held', tp = 0, sw = 0;
    const g = () => PLACES[pi].g, T = () => period(l, g());
    const swShown = () => Math.floor(sw / 0.2 + 1e-9) * 0.2;
    const reset = () => { mode = 'held'; tp = 0; sw = 0; tE.clear(); };
    const pS = c.select<string>({ label: S.place, options: PLACES.map((p, i) => ({ value: String(i), text: p[c.lang] })), value: '0', onChange: (v) => { pi = Number(v); reset(); theory(); } });
    const lS = c.slider({ label: S.l, unit: S.m, min: 0.3, max: 1.5, step: 0.1, value: l, onInput: (v) => { l = v; reset(); } });
    const kS = c.select<string>({ label: S.speed, options: [{ value: '1', text: '×1' }, { value: '2', text: '×2' }, { value: '5', text: '×5' }], value: '1', onChange: (v) => { k = Number(v); } });
    const goB = c.button(S.start, () => {
      if (mode === 'held') { mode = 'run'; goB.textContent = S.stop; }
      else if (mode === 'run') { mode = 'stopped'; goB.textContent = S.reset; }
      else { reset(); goB.textContent = S.start; }
    }, 'pri');
    const tE = c.entry({ label: S.t, unit: S.s });
    type Row = { p: number; l: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (mode !== 'stopped') { c.msg.say(S.run); return; }
      const t = tE.read();
      if (t === null || t <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(t - swShown()) <= 0.1 + 1e-9 + kit.slack(swShown()), Tm = periodFrom(t, N);
      table.add({ p: pi, l, t, ok });
      dots.points.push([l, Tm * Tm]);
      const kk = slope(dots.points); fitNote.set(S.fit(c.n(gFromSlope(kk), 2)));
      chart.draw();
      c.msg.say(ok ? S.ok(c.n(gFrom(l, Tm), 2)) : S.bad(c.n(swShown(), 1)));
      c.result({ place: PLACES[pi].id, l, t, T: Tm, g: gFrom(l, Tm), correct: ok ? 1 : 0 });
    });
    const fitNote = c.note('');
    c.panel(c.group('', pS.el, lS.el, kS.el), c.group('', c.acts(goB), tE.el, c.acts(recB), fitNote.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => PLACES[r.p][c.lang] },
      { head: S.col.l, cell: (r) => c.n(r.l, 2) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
      { head: S.col.T, cell: (r) => c.n(r.t / N, 3) },
      { head: S.col.T2, cell: (r) => c.n((r.t / N) ** 2, 2) },
      { head: S.col.g, cell: (r) => c.n(gFrom(r.l, r.t / N), 2) },
      { head: S.col.e, cell: (r) => c.n(errorPct(gFrom(r.l, r.t / N), PLACES[r.p].g), 1) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('l, м', 'l, m'), yLabel: c.t('T², с²', 'T², s²'), x: [0, 1.6], y: [0, 7], autoY: true });
    const line = chart.add({ name: '', color: '#adb5bd', points: [], dash: [5, 4] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    const theory = () => { line.points = [[0, 0], [1.6, period(1.6, g()) ** 2]]; chart.draw(); };
    theory();

    const watch = (x: number, y: number, r: number, s: number) => {
      kit.box(ctx, x - 9, y - r - 26, 18, 18, '#c3c7cf', D.metalDark, 3);
      kit.circle(ctx, x, y, r + 10, '#dfe2e7', D.line, 2);
      kit.circle(ctx, x, y, r, '#fff', D.line, 1);
      for (let i = 0; i < 300; i++) {
        const a = (i / 300) * 2 * Math.PI - Math.PI / 2, L = i % 25 === 0 ? 14 : i % 5 === 0 ? 9 : 5;
        kit.line(ctx, x + (r - 2) * Math.cos(a), y + (r - 2) * Math.sin(a), x + (r - 2 - L) * Math.cos(a), y + (r - 2 - L) * Math.sin(a), D.ink, i % 5 === 0 ? 1.2 : 0.6);
        if (i % 25 === 0) kit.txt(ctx, String(i / 5 || 60), x + (r - 28) * Math.cos(a), y + (r - 28) * Math.sin(a), { size: 12, weight: 600 });
      }
      const my = y + r * 0.4, mr = 30;
      kit.circle(ctx, x, my, mr, '#f8f9fa', D.line, 1);
      for (let i = 0; i < 15; i++) {
        const a = (i / 15) * 2 * Math.PI - Math.PI / 2;
        kit.line(ctx, x + (mr - 2) * Math.cos(a), my + (mr - 2) * Math.sin(a), x + (mr - (i % 5 ? 6 : 9)) * Math.cos(a), my + (mr - (i % 5 ? 6 : 9)) * Math.sin(a), D.ink, i % 5 ? 0.8 : 1.4);
        if (i % 5 === 0) kit.txt(ctx, String(i), x + (mr - 16) * Math.cos(a), my + (mr - 16) * Math.sin(a), { size: 9, weight: 600 });
      }
      kit.txt(ctx, S.min, x, my + 12, { size: 8, color: D.mute });
      const ma = ((s / 60) % 15) / 15 * 2 * Math.PI - Math.PI / 2;
      kit.line(ctx, x, my, x + (mr - 7) * Math.cos(ma), my + (mr - 7) * Math.sin(ma), D.ink, 2);
      kit.circle(ctx, x, my, 2.5, D.ink, null);
      const sa = ((s % 60) / 60) * 2 * Math.PI - Math.PI / 2;
      kit.line(ctx, x - 16 * Math.cos(sa), y - 16 * Math.sin(sa), x + (r - 4) * Math.cos(sa), y + (r - 4) * Math.sin(sa), D.red, 1.6);
      kit.circle(ctx, x, y, 5, D.red, null);
      return [x + (r - 10) * Math.cos(sa), y + (r - 10) * Math.sin(sa)];
    };
    c.view3d(() => ({ place: PLACES[pi], g: g(), l, k, mode, tp, T: T(), sw: swShown() }));
    c.loop((dt) => {
      if (mode !== 'held') tp += dt * k;
      if (mode === 'run') sw += dt * k;
      const th = mode === 'held' ? TH0 : angle(TH0, T(), tp), L = l * KL;
      const bx = PX + L * Math.sin(th), by = PY + L * Math.cos(th);
      st.begin();
      // stand and ruler
      kit.box(ctx, 60, 452, 280, 12, D.metal, D.metalDark, 3);
      kit.box(ctx, 66, 30, 10, 424, D.metal, D.metalDark, 2);
      kit.box(ctx, 66, 30, PX - 40, 10, D.metal, D.metalDark, 2);
      kit.box(ctx, 120, PY - 8, 36, 1.5 * KL + 20, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: 156, y: PY, from: 0, to: 1.5, px: KL, minor: 0.01, major: 0.1, vertical: true, down: true, side: -1, tick: 10, size: 9, fmt: (v) => c.n(v, 1) });
      kit.line(ctx, 156, by, PX - 14, by, 'rgba(214,69,53,0.6)', 1, [3, 3]);
      kit.line(ctx, PX, PY - 6, PX, PY + L + 16, 'rgba(61,64,72,0.25)', 1, [4, 4]);
      kit.line(ctx, PX, PY - 6, bx, by, D.line, 1.2);
      kit.circle(ctx, PX, PY - 6, 3, D.ink, null);
      kit.circle(ctx, bx, by, 11, '#868e96', D.ink, 1.5);
      // stopwatch and counter
      const shown = swShown(), [tx, ty] = watch(CX, CY, R, shown);
      zoomScale(ctx, [712, 46, 176, 84], { value: shown % 60, span: 5, minor: 0.2, major: 1, fmt: (v) => String(((Math.round(v) % 60) + 60) % 60), unit: S.s, label: S.zoom, spot: [tx - 16, ty - 16, 32, 32], fill: '#fff' });
      kit.txtWrap(ctx, S.secHand, 800, 148, 176, { size: 11, color: D.mute, align: 'center' });
      const nn = mode === 'held' ? 0 : Math.floor(sw / T() + 1e-9);
      readout(ctx, 712, 182, 176, S.n, `${nn} / ${N}`);
      kit.txt(ctx, `l = ${c.n(l, 1)} ${S.m}`, 800, 258, { size: 13, weight: 600 });
      kit.txt(ctx, PLACES[pi][c.lang], 800, 280, { size: 12, color: D.mute });
    });
    c.msg.say(S.hello);
  },
});
