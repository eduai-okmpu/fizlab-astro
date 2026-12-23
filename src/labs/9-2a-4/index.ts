/** 9.2A-4 Newton's second law: a glider on an air track pulled by a hanging mass; measure a = 2s/t² with a photogate and check a = F/m. */
import * as kit from '../../kit';
import { force, accel, accelFrom } from './physics';
import { mark, readout, trolley } from '../_lib/D-mech';
import { zoomScale, panel } from '../_lib/QA-M';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Дененің үдеуінің оған әсер ететін күшке және оның массасына тәуелділігін зерттеп, Ньютонның екінші заңын тексеру.',
    equipment: ['Ауа жастықшалы жол және арба', 'Блок пен жіп', 'Массасы 10 г жүктер жиыны', 'Фотоқақпа мен электрондық секундомер', 'Жолға бекітілген сызғыш (бөлік құны 1 см)'],
    theory: [
      'Ньютонның екінші заңы: дененің үдеуі оған әсер ететін тең әрекетті күшке тура, массасына кері пропорционал: $$a = F/m, F = ma$$',
      'Ауа жастықшасы үйкелісті жояды. Арбаны блок арқылы ілінген $m_ж$ жүктің салмағы $F = m_ж g$ тартады. Бұл күш арба мен жүктің екеуін де үдетеді, сондықтан қозғалатын масса $m = M + m_ж$: $$a = {m_ж g}/{M + m_ж}$$',
      'Арба тыныштықтан бастап қозғалады, сондықтан фотоқақпаға дейінгі $s$ қашықтық пен уақыт $t$ бойынша: $$a = {2s}/{t^2}$$',
      '$F$-ті өзгерткенде жалпы масса тұрақты болуы үшін жүктерді арбадан ілгекке ауыстырамыз. Сонда $a(F)$ — түзу, ал $F$ тұрақты болғанда $a$ мен $1/m$ пропорционал.',
    ],
    steps: [
      '«Жалпы масса тұрақты» сериясын таңдаңыз. Фотоқақпаны тінтуірмен жылжытып, оның орнын $s$ сызғыштан (ұлғайтқыштан) оқыңыз.',
      '«Жіберу» басыңыз. Арба фотоқақпадан өткенде секундомер $t$ уақытын көрсетеді. $s$ пен $t$ енгізіп, кестеге жазыңыз: $a = {2s}/{t^2}$ есептеледі.',
      'Ілінген жүктің массасын өзгертіп (оны арбадан аламыз), 4–5 өлшеу жасаңыз. $a(F)$ графигін қараңыз.',
      '«Күш тұрақты» сериясында арбаға жүк қосып, $a$-ның $1/m$-ге тәуелділігін зерттеңіз.',
    ],
    questions: [
      '$a(F)$ графигі қандай? Оның көлбеулігі неге тең?',
      'Массаны екі есе арттырғанда үдеу қалай өзгереді?',
      'Неліктен күшті өзгерткенде жүктерді арбадан ілгекке ауыстырамыз?',
      'Жіптің керілу күші ілінген жүктің салмағынан неге кіші?',
    ],
  },
  en: {
    aim: 'To study how the acceleration of a body depends on the force acting on it and on its mass, and to check Newton’s second law.',
    equipment: ['An air track with a glider', 'A pulley and a thread', 'A set of 10 g masses', 'A photogate with an electronic timer', 'A ruler fixed to the track (division 1 cm)'],
    theory: [
      'Newton’s second law: the acceleration of a body is directly proportional to the net force on it and inversely proportional to its mass: $$a = F/m, F = ma$$',
      'The air cushion removes friction. The glider is pulled through a pulley by the weight $F = m_h g$ of a hanging mass $m_h$. This force accelerates both the glider and the hanger, so the moving mass is $m = M + m_h$: $$a = {m_h g}/{M + m_h}$$',
      'The glider starts from rest, so from the distance $s$ to the photogate and the time $t$: $$a = {2s}/{t^2}$$',
      'To keep the total mass constant when $F$ is changed, we move masses from the glider to the hanger. Then $a(F)$ is a straight line, and for a constant $F$, $a$ is proportional to $1/m$.',
    ],
    steps: [
      'Choose the series “Total mass constant”. Drag the photogate with the mouse and read its position $s$ on the ruler (in the magnifier).',
      'Press “Release”. When the glider passes the photogate, the timer shows the time $t$. Enter $s$ and $t$ and record: $a = {2s}/{t^2}$ is worked out.',
      'Change the hanging mass (taking it from the glider) and make 4–5 measurements. Look at the graph of $a(F)$.',
      'In the series “Force constant” add masses to the glider and study how $a$ depends on $1/m$.',
    ],
    questions: [
      'What does the graph of $a(F)$ look like? What is its slope equal to?',
      'How does the acceleration change when the mass is doubled?',
      'Why do we move the masses from the glider to the hanger when we change the force?',
      'Why is the tension in the thread smaller than the weight of the hanging mass?',
    ],
  },
};

const W = 900, H = 480, X0 = 150, K = 600, TY = 190, CW = 72, END = 0.92, TOTAL = 0.6, M0 = 0.2;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ауа жастықшалы жолдағы арба, блок арқылы ілінген жүк, фотоқақпа және сызғыш', ser: 'Серия', serA: 'Жалпы масса тұрақты (F өзгереді)', serB: 'Күш тұрақты (масса өзгереді)', mh: 'Ілінген жүк mж', add: 'Арбадағы қосымша жүк', g: 'г', s: 'Қақпаға дейін s', t: 'Уақыт t', m: 'м', sec: 'с', go: 'Жіберу', back: 'Орнына қою', cm: 'см', need: 's пен t енгізіңіз.', wait: 'Алдымен арбаны жіберіңіз.', ok: (a: string) => `Дұрыс! a = ${a} м/с².`, bad: (s: string, t: string) => `Қате. s = ${s} м, t = ${t} с.`, timer: 'Секундомер, с', mass: 'M + mж, кг', zoom: 'Сызғыш (ұлғайтылған): фотоқақпаның орны', given: 'Тәжірибе шарты', drag: 'Фотоқақпаны тінтуірмен жылжытыңыз', col: { n: '№', M: 'M, кг', mh: 'mж, г', F: 'F = mж g, Н', m: 'm, кг', s: 's, м', t: 't, с', a: 'a = 2s/t², м/с²', Fm: 'F/m, м/с²', ch: 'Тексеру' }, chA: 'Үдеудің күшке тәуелділігі (m = const)', chB: 'Үдеудің 1/m шамасына тәуелділігі (F = const)', start: 'Фотоқақпаның орнын оқып, арбаны жіберіңіз.' },
      { scene: 'A glider on an air track, a mass hanging over a pulley, a photogate and a ruler', ser: 'Series', serA: 'Total mass constant (F changes)', serB: 'Force constant (mass changes)', mh: 'Hanging mass mh', add: 'Extra mass on the glider', g: 'g', s: 'Distance to gate s', t: 'Time t', m: 'm', sec: 's', go: 'Release', back: 'Put back', cm: 'cm', need: 'Enter s and t.', wait: 'Release the glider first.', ok: (a: string) => `Correct! a = ${a} m/s².`, bad: (s: string, t: string) => `Wrong. s = ${s} m, t = ${t} s.`, timer: 'Timer, s', mass: 'M + mh, kg', zoom: 'Ruler (magnified): position of the photogate', given: 'Set-up', drag: 'Drag the photogate with the mouse', col: { n: 'No.', M: 'M, kg', mh: 'mh, g', F: 'F = mh g, N', m: 'm, kg', s: 's, m', t: 't, s', a: 'a = 2s/t², m/s²', Fm: 'F/m, m/s²', ch: 'Check' }, chA: 'Acceleration against force (m = const)', chB: 'Acceleration against 1/m (F = const)', start: 'Read the position of the photogate and release the glider.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ser: 'A' | 'B' = 'A', mh = 0.04, extra = 0, gs = kit.rand(0.4, 0.8), x = 0, v = 0, t = 0, tg = 0, state: 'ready' | 'run' | 'done' = 'ready', drag = false;
    const masses = () => (ser === 'A' ? { M: TOTAL - mh, m: mh } : { M: M0 + extra, m: 0.04 });
    const back = () => { state = 'ready'; x = 0; v = 0; t = 0; tg = 0; sE.clear(); tE.clear(); };
    const serS = c.select<'A' | 'B'>({ label: S.ser, options: [{ value: 'A', text: S.serA }, { value: 'B', text: S.serB }], value: 'A', onChange: (v2) => { ser = v2; mS.setDisabled(ser === 'B'); eS.setDisabled(ser === 'A'); back(); } });
    const mS = c.slider({ label: S.mh, unit: S.g, min: 10, max: 100, step: 10, value: 40, onInput: (v2) => { mh = v2 / 1000; back(); } });
    const eS = c.slider({ label: S.add, unit: S.g, min: 0, max: 800, step: 100, value: 0, onInput: (v2) => { extra = v2 / 1000; back(); } });
    eS.setDisabled(true);
    const goB = c.button(S.go, () => { if (state === 'ready') state = 'run'; else back(); goB.textContent = state === 'run' ? S.back : S.go; }, 'pri');
    const sE = c.entry({ label: S.s, unit: S.m });
    const tE = c.entry({ label: S.t, unit: S.sec });
    type Row = { M: number; m: number; s: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!tg) { c.msg.say(S.wait); return; }
      const s = sE.read(), tt = tE.read();
      if (s === null || tt === null || s <= 0 || tt <= 0) { c.msg.say(S.need); return; }
      const { M, m } = masses(), ok = Math.abs(s - gs) <= 0.005 + 1e-9 + kit.slack(gs) && Math.abs(tt - tg) <= 0.0015 + kit.slack(tg);
      table.add({ M, m, s, t: tt, ok });
      const a = accelFrom(s, tt);
      (ser === 'A' ? dA : dB).points.push(ser === 'A' ? [force(m), a] : [1 / (M + m), a]);
      chA.draw(); chB.draw();
      c.msg.say(ok ? S.ok(c.n(a, 3)) : S.bad(c.n(gs, 3), c.n(tg, 3)));
      c.result({ series: ser, M, mh: m, F: force(m), s, t: tt, a, correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', serS.el, mS.el, eS.el, c.acts(goB)), c.group('', sE.el, tE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.M, cell: (r) => c.n(r.M, 2) },
      { head: S.col.mh, cell: (r) => c.n(r.m * 1000, 0) },
      { head: S.col.F, cell: (r) => c.n(force(r.m), 3) },
      { head: S.col.m, cell: (r) => c.n(r.M + r.m, 2) },
      { head: S.col.s, cell: (r) => c.n(r.s, 3) },
      { head: S.col.t, cell: (r) => c.n(r.t, 3) },
      { head: S.col.a, cell: (r) => c.n(accelFrom(r.s, r.t), 3) },
      { head: S.col.Fm, cell: (r) => c.n(force(r.m) / (r.M + r.m), 3) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chA = c.chart({ title: S.chA, xLabel: c.t('F, Н', 'F, N'), yLabel: c.t('a, м/с²', 'a, m/s²'), x: [0, 1], y: [0, 1.8] });
    chA.add({ name: '', color: '#adb5bd', points: [[0, 0], [1, 1 / TOTAL]], dash: [5, 4] });
    const dA = chA.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    const chB = c.chart({ title: S.chB, xLabel: c.t('1/m, кг⁻¹', '1/m, kg⁻¹'), yLabel: c.t('a, м/с²', 'a, m/s²'), x: [0, 4.5], y: [0, 1.8] });
    chB.add({ name: '', color: '#adb5bd', points: [[0, 0], [4.5, 4.5 * force(0.04)]], dash: [5, 4] });
    const dB = chB.add({ name: '', color: D.orange, points: [], dots: true });
    chA.draw(); chB.draw();

    const gX = () => X0 + gs * K;
    st.canvas.addEventListener('pointerdown', (e) => { const [px, py] = st.point(e); if (Math.abs(px - gX()) < 26 && py > TY - 80 && py < TY + 50) { drag = true; st.canvas.setPointerCapture?.(e.pointerId); } });
    st.canvas.addEventListener('pointermove', (e) => { if (!drag) return; const [px] = st.point(e); gs = Math.max(0.3, Math.min(0.85, (px - X0) / K)); back(); });
    st.canvas.addEventListener('pointerup', () => { drag = false; });
    const ruler = () => {
      kit.box(ctx, X0 - 10, TY + 14, K + 20, 28, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: X0, y: TY + 14, from: 0, to: 1, px: K, minor: 0.01, major: 0.1, side: -1, tick: 10, size: 10, fmt: (u) => c.n(u, 1) });
    };
    const gate = (gx: number) => {
      kit.box(ctx, gx - 18, TY - 74, 36, 12, '#343a40', null, 3);
      kit.box(ctx, gx - 18, TY - 64, 7, 64, '#343a40', null, 1); kit.box(ctx, gx + 11, TY - 64, 7, 64, '#343a40', null, 1);
      kit.line(ctx, gx - 11, TY - 40, gx + 11, TY - 40, 'rgba(214,69,53,0.7)', 1.5);
      kit.line(ctx, gx, TY - 2, gx, TY + 26, D.red, 1.5);
    };
    c.view3d(() => ({ ser, ...masses(), gs, x, v, t, tg, state }));
    c.loop((dt) => {
      const { M, m } = masses(), a = accel(M, m);
      if (state === 'run') {
        t += dt; v += a * dt; x += v * dt;
        if (!tg && x >= gs) tg = Math.sqrt((2 * gs) / a);
        if (x >= END) { x = END; v = 0; state = 'done'; }
      }
      st.begin();
      // air track, ruler, gate
      kit.box(ctx, X0 - 90, TY, K + 120, 14, '#ced4da', D.metalDark, 3);
      for (let i = 0; i < 40; i++) kit.circle(ctx, X0 - 80 + i * 18, TY + 7, 1.4, D.metalDark, null);
      ruler();
      kit.txt(ctx, S.m, X0 + K + 18, TY + 30, { size: 10, color: D.mute, align: 'left' });
      gate(gX());
      // glider with its masses
      const fx = X0 + x * K;
      trolley(ctx, fx - CW, TY, CW, 24, '#4f7cc9', `${c.n(M * 1000, 0)} ${S.g}`);
      kit.line(ctx, fx - CW / 2, TY - 6, fx - CW / 2, TY - 2, D.line, 1);
      // pulley, thread and hanger
      const px = X0 + K + 34, py = TY - 12;
      kit.line(ctx, fx, TY - 20, px, py - 13, D.line, 1);
      kit.box(ctx, px - 4, py, 8, 30, D.metalDark, null, 1);
      kit.circle(ctx, px, py, 13, '#dee2e6', D.line, 1.5); kit.circle(ctx, px, py, 3, D.line, null);
      // the hanger's fall is drawn shortened (a break on the thread), so it stays in view
      const hy = TY + 70 + x * K * 0.25, bx = px + 13, by0 = TY + 34;
      kit.line(ctx, bx, py, bx, by0, D.line, 1);
      ctx.strokeStyle = D.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx, by0); ctx.lineTo(bx - 5, by0 + 4); ctx.lineTo(bx + 5, by0 + 9); ctx.lineTo(bx, by0 + 13); ctx.stroke();
      kit.line(ctx, bx - 8, by0 + 2, bx + 8, by0 + 2, D.mute, 1); kit.line(ctx, bx - 8, by0 + 11, bx + 8, by0 + 11, D.mute, 1);
      kit.line(ctx, bx, by0 + 13, bx, hy, D.line, 1);
      kit.weight(ctx, bx, hy, `${c.n(m * 1000, 0)} ${S.g}`, 22, 40);
      kit.arrow(ctx, bx + 22, hy + 8, bx + 22, hy + 8 + Math.min(40, 8 + force(m) * 32), D.ac, 2, 8);
      kit.txt(ctx, `${c.t('mж', 'mh')}g`, bx + 28, hy + 30, { size: 11, color: D.ac, align: 'left', weight: 600 });
      // timer (wired to the gate) and the given values
      kit.line(ctx, gX() + 18, TY - 70, gX() + 40, TY - 100, D.mute, 1, [3, 3]); kit.line(ctx, gX() + 40, TY - 100, 385, 72, D.mute, 1, [3, 3]);
      readout(ctx, 300, 20, 170, S.timer, c.n(tg || (state === 'run' ? t : 0), 3));
      readout(ctx, 490, 20, 150, S.mass, c.n(M + m, 2));
      zoomScale(ctx, [60, 300, 330, 74], { value: gs, span: 0.14, minor: 0.01, major: 0.1, every: 0.05, fmt: (u) => c.n(u, 2), unit: S.m, label: S.zoom, spot: [gX() - 20, TY + 10, 40, 34], min: 0, max: 1, fill: '#f3e3b9', pointer: 'full' });
      kit.txt(ctx, S.drag, 225, 392, { size: 11, color: D.mute });
      panel(ctx, 430, 290, 300, 112, S.given);
      kit.txt(ctx, `M = ${c.n(M * 1000, 0)} ${S.g}`, 444, 320, { size: 13, align: 'left', color: '#4f7cc9', weight: 600 });
      kit.txt(ctx, `mж = ${c.n(m * 1000, 0)} ${S.g}`.replace('mж', c.t('mж', 'mh')), 444, 346, { size: 13, align: 'left', color: D.ink, weight: 600 });
      kit.txt(ctx, `F = ${c.t('mж', 'mh')}g = ${c.n(force(m), 3)} ${c.t('Н', 'N')}`, 444, 372, { size: 13, align: 'left' });
      kit.txt(ctx, `m = M + ${c.t('mж', 'mh')} = ${c.n(M + m, 2)} ${c.t('кг', 'kg')}`, 590, 320, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(S.start);
  },
});
