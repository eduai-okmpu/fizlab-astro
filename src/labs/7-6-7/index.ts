/** 7.6-7 The hydraulic press: a small force on a small piston makes a large force on a large one. */
import * as kit from '../../kit';
import { pressure, bigForce, bigStroke, work } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Гидравликалық престің жұмыс принципін зерттеу: үлкен поршеньге әсер ететін күш пен поршеньдердің жүрісін анықтау.',
    equipment: ['Гидравликалық пресс моделі (кіші және үлкен поршеньдер)', 'Манометр', 'Сызғыш'],
    theory: [
      'Паскаль заңы: сұйыққа түсірілген қысым оның әр нүктесіне өзгеріссіз беріледі. Сондықтан екі поршеньде қысым бірдей: $$F_1/S_1 = F_2/S_2$$',
      'Демек үлкен поршеньдегі күш: $$F_2 = {F_1 S_2}/{S_1}$$ Пресс күштен $S_2/S_1$ есе ұтыс береді.',
      'Бірақ үлкен поршень сонша есе аз жылжиды: $$h_2 = {h_1 S_1}/{S_2}$$ Жұмыстан ұтыс жоқ: $F_1 h_1 = F_2 h_2$.',
    ],
    steps: [
      'Поршеньдердің аудандарын $S_1$, $S_2$ таңдап, кіші поршеньге $F_1$ күшін түсіріңіз.',
      'Манометрден қысымды $p$ оқыңыз. Үлкен поршеньдегі күшті $F_2 = pS_2$ есептеп жазыңыз.',
      '«Басу» батырмасын басыңыз: кіші поршень $10$ см төмендейді. Үлкен поршеньнің көтерілуін сызғыштан қараңыз.',
      'Аудандарды өзгертіп қайталаңыз. Кестеде $F_2/F_1$ мен $S_2/S_1$ және екі поршеньнің жұмысы салыстырылады.',
    ],
    questions: [
      '$F_2/F_1$ қатынасы $S_2/S_1$ қатынасына тең бе?',
      'Неге үлкен поршень кіші поршеньге қарағанда аз жылжиды?',
      'Гидравликалық пресс жұмыстан ұтыс бере ме? Ол қайда қолданылады?',
    ],
  },
  en: {
    aim: 'To study how a hydraulic press works: to find the force on the large piston and the strokes of the two pistons.',
    equipment: ['A model hydraulic press (small and large pistons)', 'A pressure gauge', 'A ruler'],
    theory: [
      'Pascal’s law: pressure applied to a liquid passes on unchanged to every point of it. So the pressure on the two pistons is the same: $$F_1/S_1 = F_2/S_2$$',
      'So the force on the large piston is $$F_2 = {F_1 S_2}/{S_1}$$ The press multiplies the force by $S_2/S_1$.',
      'But the large piston moves that many times less: $$h_2 = {h_1 S_1}/{S_2}$$ There is no gain in work: $F_1 h_1 = F_2 h_2$.',
    ],
    steps: [
      'Choose the piston areas $S_1$ and $S_2$ and apply a force $F_1$ to the small piston.',
      'Read the pressure $p$ on the gauge. Work out the force on the large piston, $F_2 = pS_2$, and enter it.',
      'Press "Push": the small piston goes down $10$ cm. Watch on the ruler how far the large piston rises.',
      'Change the areas and repeat. The table compares $F_2/F_1$ with $S_2/S_1$ and the work on the two pistons.',
    ],
    questions: [
      'Is the ratio $F_2/F_1$ equal to $S_2/S_1$?',
      'Why does the large piston move less than the small one?',
      'Does a hydraulic press give a gain in work? Where is it used?',
    ],
  },
};

const W = 900, H = 420, H1 = 10;
const S1S = [2, 4], S2S = [40, 80, 160];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Гидравликалық пресс, манометр және сызғыш', s1: 'Кіші поршень S₁', s2: 'Үлкен поршень S₂', F1: 'Күш F₁', push: 'Басу', back: 'Қайтару', F2: 'Күш F₂', need: 'F₂-ні жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. F₂ = ${v} Н.`, col: { n: '№', s1: 'S₁, см²', s2: 'S₂, см²', F1: 'F₁, Н', F2: 'F₂, Н', r: 'F₂/F₁', q: 'S₂/S₁', h2: 'h₂, см', A: 'F₁h₁ және F₂h₂, Дж', ch: 'Тексеру' }, zoom: 'Ұлғайтқыш', kpa: 'кПа' },
      { scene: 'A hydraulic press, a pressure gauge and a ruler', s1: 'Small piston S₁', s2: 'Large piston S₂', F1: 'Force F₁', push: 'Push', back: 'Reset', F2: 'Force F₂', need: 'Enter F₂.', ok: 'Correct!', bad: (v: string) => `Wrong. F₂ = ${v} N.`, col: { n: 'No.', s1: 'S₁, cm²', s2: 'S₂, cm²', F1: 'F₁, N', F2: 'F₂, N', r: 'F₂/F₁', q: 'S₂/S₁', h2: 'h₂, cm', A: 'F₁h₁ and F₂h₂, J', ch: 'Check' }, zoom: 'Magnifier', kpa: 'kPa' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let s1 = 2, s2 = 80, F1 = 50, stroke = 0, target = 0, shownP = 0;
    const cm2 = (v: number) => `${v} ${c.t('см²', 'cm²')}`;
    const a1 = c.select<string>({ label: S.s1, options: S1S.map((v) => ({ value: String(v), text: cm2(v) })), value: '2', onChange: (v) => { s1 = Number(v); target = 0; fE.clear(); } });
    const a2 = c.select<string>({ label: S.s2, options: S2S.map((v) => ({ value: String(v), text: cm2(v) })), value: '80', onChange: (v) => { s2 = Number(v); target = 0; fE.clear(); } });
    const fS = c.slider({ label: S.F1, unit: c.t('Н', 'N'), min: 10, max: 100, step: 5, value: F1, onInput: (v) => { F1 = v; fE.clear(); } });
    const pB = c.button(S.push, () => { target = 1; });
    const bB = c.button(S.back, () => { target = 0; });
    const fE = c.entry({ label: S.F2, unit: c.t('Н', 'N') });
    type Row = { s1: number; s2: number; F1: number; F2: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = fE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const F2 = bigForce(F1, s1, s2), ok = Math.abs(a - F2) <= 0.03 * F2 + kit.slack(F2);
      table.add({ s1, s2, F1, F2: a, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(F2, 0)));
      c.result({ S1: s1, S2: s2, F1, F2: a });
    }, 'pri');
    c.panel(c.group('', a1.el, a2.el, fS.el, c.acts(pB, bB)), c.group('', fE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s1, cell: (r) => String(r.s1) },
      { head: S.col.s2, cell: (r) => String(r.s2) },
      { head: S.col.F1, cell: (r) => c.n(r.F1, 0) },
      { head: S.col.F2, cell: (r) => c.n(r.F2, 0) },
      { head: S.col.r, cell: (r) => c.n(r.F2 / r.F1, 1) },
      { head: S.col.q, cell: (r) => c.n(r.s2 / r.s1, 0) },
      { head: S.col.h2, cell: (r) => c.n(bigStroke(H1, r.s1, r.s2), 2) },
      { head: S.col.A, cell: (r) => `${c.n(work(r.F1, H1), 1)} / ${c.n(work(r.F2, bigStroke(H1, r.s1, r.s2)), 1)}` },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const MAXP = 500; // kPa on the gauge
    const gauge = (x: number, y: number, R: number, pk: number) => {
      kit.circle(ctx, x, y, R, '#fff', D.line, 2);
      const a0 = Math.PI * 0.75, span = Math.PI * 1.5;
      for (let v = 0; v <= MAXP; v += 10) {
        const a = a0 + (v / MAXP) * span, major = v % 50 === 0, L = major ? 12 : 6;
        kit.line(ctx, x + Math.cos(a) * (R - 3), y + Math.sin(a) * (R - 3), x + Math.cos(a) * (R - 3 - L), y + Math.sin(a) * (R - 3 - L), D.ink, major ? 1.5 : 1);
        if (v % 100 === 0) kit.txt(ctx, String(v), x + Math.cos(a) * (R - 26), y + Math.sin(a) * (R - 26), { size: 10 });
      }
      const a = a0 + (Math.min(pk, MAXP) / MAXP) * span;
      kit.line(ctx, x, y, x + Math.cos(a) * (R - 10), y + Math.sin(a) * (R - 10), D.red, 2.5);
      kit.circle(ctx, x, y, 4, D.red, null);
      kit.txt(ctx, S.kpa, x, y + R * 0.45, { size: 11, color: D.mute });
    };
    c.view3d(() => ({ s1, s2, F1, k: stroke, p: shownP }));
    c.loop((dt) => {
      stroke += (target - stroke) * Math.min(1, dt * 1.5);
      shownP += (pressure(F1, s1) / 1000 - shownP) * Math.min(1, dt * 4);
      st.begin();
      const BASE = 360, PX = 12; // px per cm of stroke
      const w1 = Math.sqrt(s1) * 16, w2 = Math.sqrt(s2) * 11;
      const X1 = 150, X2 = 520, TOPL = 160;
      const liquid = 'rgba(235,200,90,0.6)';
      const y1 = TOPL + stroke * H1 * PX, y2 = TOPL + 60 - stroke * bigStroke(H1, s1, s2) * PX;
      ctx.fillStyle = liquid;
      ctx.fillRect(X1 - w1 / 2, y1, w1, BASE - y1); ctx.fillRect(X2 - w2 / 2, y2, w2, BASE - y2); ctx.fillRect(X1 - w1 / 2, BASE, X2 - X1 + w2 / 2 + w1 / 2, 24);
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 2.5; ctx.beginPath();
      ctx.moveTo(X1 - w1 / 2, 60); ctx.lineTo(X1 - w1 / 2, BASE + 24); ctx.lineTo(X2 + w2 / 2, BASE + 24); ctx.lineTo(X2 + w2 / 2, 120);
      ctx.moveTo(X1 + w1 / 2, 60); ctx.lineTo(X1 + w1 / 2, BASE); ctx.lineTo(X2 - w2 / 2, BASE); ctx.lineTo(X2 - w2 / 2, 120); ctx.stroke();
      kit.box(ctx, X1 - w1 / 2, y1 - 10, w1, 10, '#495057', '#212529', 2);
      kit.box(ctx, X2 - w2 / 2, y2 - 14, w2, 14, '#495057', '#212529', 2);
      kit.arrow(ctx, X1, y1 - 70, X1, y1 - 14, D.ac, 3);
      kit.txt(ctx, `F₁ = ${F1} ${c.t('Н', 'N')}`, X1 + 14, y1 - 60, { size: 12, align: 'left', color: D.ac });
      const F2 = bigForce(F1, s1, s2);
      kit.arrow(ctx, X2, y2 - 16, X2, y2 - 16 - Math.min(90, 20 + F2 / 60), D.red, 3.5);
      kit.txt(ctx, 'F₂', X2 + 14, y2 - 50, { size: 13, align: 'left', color: D.red, weight: 600 });
      // ruler beside the large piston, zero at the piston's starting height
      const RX = X2 + w2 / 2 + 12, R0 = TOPL + 60 - 14;
      const ruler = () => { kit.box(ctx, RX - 2, R0 - 60, 30, 72, '#f3e3b9', D.woodDark, 2); kit.scale(ctx, { x: RX, y: R0, from: 0, to: 4, px: PX, minor: 0.1, major: 1, vertical: true, side: 1, tick: 8, size: 9 }); kit.line(ctx, X2 - w2 / 2, y2 - 14, RX + 10, y2 - 14, D.red, 1, [4, 3]); };
      ruler();
      // gauge on the connecting pipe
      kit.line(ctx, 330, BASE, 330, 300, D.metalDark, 3);
      gauge(330, 250, 52, shownP);
      kit.inset(ctx, [278, 198, 104, 104], [700, 40, 180, 180], () => gauge(330, 250, 52, shownP), S.zoom);
      if (stroke > 0.05) { kit.line(ctx, X1 - w1 / 2 - 10, TOPL - 10, X1 - w1 / 2 - 10, y1 - 10, D.mute, 1); kit.txt(ctx, `h₁ = ${c.n(stroke * H1, 0)} ${c.t('см', 'cm')}`, X1 - w1 / 2 - 16, (TOPL + y1) / 2 - 10, { size: 12, align: 'right', color: D.mute }); }
    });
    c.msg.say(c.t('Аудандар мен күшті таңдап, манометрден қысымды оқыңыз.', 'Choose the areas and the force, and read the pressure on the gauge.'));
  },
});
