/** 7.5-6 Resultant force: adding forces along one line with two spring balances. */
import * as kit from '../../kit';
import { resultant, resultantSize } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Бір түзу бойымен әсер ететін екі күштің тең әрекетті күшін тәжірибе арқылы табу.',
    equipment: ['Үстелдегі арба', 'Екі динамометр ($5$ Н)', 'Жіптер'],
    theory: [
      'Денеге бірнеше күш әсер етсе, оларды бір күшпен алмастыруға болады. Осы күштердің бірлескен әрекетіндей әрекет ететін күш тең әрекетті күш деп аталады.',
      'Күштер бір бағытта болса: $$R = F_1 + F_2$$ Қарама-қарсы бағытта болса: $$R = F_1 - F_2$$ ($F_1 > F_2$), тең әрекетті күш үлкен күш жағына бағытталады.',
      'Тең әрекетті күш нөлге тең болса, дене тыныштықта қалады немесе бірқалыпты қозғалады.',
    ],
    steps: [
      'Бағытты таңдаңыз: күштер бір жаққа немесе қарама-қарсы.',
      '$F_1$ мен $F_2$ күштерін белгілеп, «Қоя беру» батырмасын басыңыз. Арбаның қай жаққа қозғалатынын байқаңыз.',
      'Тең әрекетті күшті есептеп жазыңыз. Үшінші динамометр сол күшті көрсетеді: ол екі күштің орнын баса ала ма?',
      'Арба орнынан қозғалмайтындай $F_1$ мен $F_2$-ні табыңыз.',
    ],
    questions: [
      'Бір бағыттағы екі күштің тең әрекетті күші неге тең?',
      'Қарама-қарсы бағыттағы күштердің тең әрекетті күші қайда бағытталады?',
      'Арба қашан тыныштықта қалды?',
    ],
  },
  en: {
    aim: 'To find by experiment the resultant of two forces that act along one line.',
    equipment: ['A trolley on a table', 'Two spring balances ($5$ N)', 'Threads'],
    theory: [
      'When several forces act on a body, they can be replaced by one force. The force that does the same as all of them together is the resultant force.',
      'If the forces point the same way: $$R = F_1 + F_2$$ If they point opposite ways: $$R = F_1 - F_2$$ ($F_1 > F_2$), and the resultant points the way of the larger force.',
      'If the resultant is zero, the body stays at rest or keeps moving steadily.',
    ],
    steps: [
      'Choose the directions: both forces the same way or opposite ways.',
      'Set $F_1$ and $F_2$ and press "Let go". Watch which way the trolley moves.',
      'Work out the resultant and enter it. A third spring balance pulls with that force alone: does it do the same as the two forces?',
      'Find values of $F_1$ and $F_2$ for which the trolley does not move.',
    ],
    questions: [
      'What is the resultant of two forces that point the same way?',
      'Which way does the resultant of two opposite forces point?',
      'When did the trolley stay at rest?',
    ],
  },
};

const W = 900, H = 360, PXN = 34;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Екі динамометрмен тартылған арба', dir: 'Бағыты', same: 'бір жаққа', opp: 'қарама-қарсы', go: 'Қоя беру', back: 'Орнына қою', R: 'Тең әрекетті күш R', need: 'Тең әрекетті күшті жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. R = ${v} Н.`, rest: 'Арба орнында тұр: күштер теңгерілген.', col: { n: '№', F1: 'F₁, Н', F2: 'F₂, Н', d: 'Бағыты', R: 'R, Н', ch: 'Тексеру' }, alone: 'Бір динамометр R күшімен' },
      { scene: 'A trolley pulled by two spring balances', dir: 'Directions', same: 'same way', opp: 'opposite ways', go: 'Let go', back: 'Put back', R: 'Resultant R', need: 'Enter the resultant.', ok: 'Correct!', bad: (v: string) => `Wrong. R = ${v} N.`, rest: 'The trolley does not move: the forces balance.', col: { n: 'No.', F1: 'F₁, N', F2: 'F₂, N', d: 'Directions', R: 'R, N', ch: 'Check' }, alone: 'One balance pulling with R' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let F1 = 3, F2 = 2, same = false, run = false, pos = 0, v = 0;
    const signed = () => resultant(F1, same ? F2 : -F2);
    const reset = () => { run = false; pos = 0; v = 0; rE.clear(); };
    const dS = c.select<string>({ label: S.dir, options: [{ value: 'o', text: S.opp }, { value: 's', text: S.same }], value: 'o', onChange: (x) => { same = x === 's'; reset(); } });
    const f1S = c.slider({ label: 'F₁', unit: c.t('Н', 'N'), min: 0, max: 5, step: 0.1, value: F1, onInput: (x) => { F1 = x; reset(); } });
    const f2S = c.slider({ label: 'F₂', unit: c.t('Н', 'N'), min: 0, max: 5, step: 0.1, value: F2, onInput: (x) => { F2 = x; reset(); } });
    const gB = c.button(S.go, () => { reset(); run = true; if (Math.abs(signed()) < 1e-9) c.msg.say(S.rest); });
    const bB = c.button(S.back, reset);
    const rE = c.entry({ label: S.R, unit: c.t('Н', 'N') });
    type Row = { F1: number; F2: number; same: boolean; R: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = rE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const R = resultantSize(F1, F2, same), ok = Math.abs(a - R) <= 0.05 + kit.slack(R);
      table.add({ F1, F2, same, R: a, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(R, 1)));
      c.result({ F1, F2, same: same ? 1 : 0, R: a });
    }, 'pri');
    c.panel(c.group('', dS.el, f1S.el, f2S.el, c.acts(gB, bB)), c.group('', rE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.F1, cell: (r) => c.n(r.F1, 1) },
      { head: S.col.F2, cell: (r) => c.n(r.F2, 1) },
      { head: S.col.d, cell: (r) => (r.same ? S.same : S.opp) },
      { head: S.col.R, cell: (r) => c.n(r.R, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    // a small horizontal spring balance pulled from its hook end; dir = +1 pulls right, −1 pulls left
    const balance = (hookX: number, y: number, F: number, dir: number) => {
      const len = 5 * 22, x0 = dir > 0 ? hookX : hookX - len - 20;
      kit.box(ctx, x0, y - 11, len + 20, 22, '#f2f3f6', D.line, 5);
      const zero = dir > 0 ? x0 + 10 : x0 + len + 10;
      kit.scale(ctx, { x: dir > 0 ? zero : zero - len, y: y + 2, from: 0, to: 5, px: 22, minor: 0.5, major: 1, side: 1, tick: 6, size: 9, fmt: (v) => String(dir > 0 ? v : 5 - v) });
      const xp = zero + dir * Math.min(F, 5) * 22;
      kit.line(ctx, xp, y - 8, xp, y + 6, D.red, 2.5);
    };
    const cart = (cx: number, y: number) => {
      kit.box(ctx, cx - 60, y - 34, 120, 34, '#dee2e6', D.line, 4);
      kit.circle(ctx, cx - 36, y + 4, 9, '#495057', '#212529');
      kit.circle(ctx, cx + 36, y + 4, 9, '#495057', '#212529');
    };
    c.view3d(() => ({ F1, F2, same, pos, v, run }));
    c.loop((dt) => {
      if (run) { const a = signed() * 0.25; v += a * dt; pos += v * dt * 60; if (Math.abs(pos) > 150) { pos = Math.sign(pos) * 150; v = 0; } }
      st.begin();
      const Y = 150, cx = 450 + pos;
      kit.line(ctx, 20, Y + 14, W - 20, Y + 14, D.line, 2);
      cart(cx, Y);
      // F1 always pulls to the right; F2 pulls to the left (opposite) or to the right (same way)
      kit.line(ctx, cx + 60, Y - 17, cx + 90, Y - 17, '#555', 1.2);
      balance(cx + 90, Y - 17, F1, 1);
      kit.arrow(ctx, cx + 60, Y - 52, cx + 60 + F1 * PXN, Y - 52, D.ac, 3);
      kit.txt(ctx, `F₁ = ${c.n(F1, 1)} ${c.t('Н', 'N')}`, cx + 60 + F1 * PXN / 2, Y - 66, { size: 12, color: D.ac });
      if (same) {
        kit.line(ctx, cx + 60, Y - 6, cx + 90, Y - 6, '#555', 1.2);
        balance(cx + 90, Y + 26, F2, 1);
        kit.line(ctx, cx + 90, Y - 6, cx + 90, Y + 26, '#555', 1.2);
        kit.arrow(ctx, cx + 60, Y - 78, cx + 60 + F2 * PXN, Y - 78, '#2b8a3e', 3);
        kit.txt(ctx, `F₂ = ${c.n(F2, 1)} ${c.t('Н', 'N')}`, cx + 60 + F2 * PXN / 2, Y - 92, { size: 12, color: '#2b8a3e' });
      } else {
        kit.line(ctx, cx - 60, Y - 17, cx - 90, Y - 17, '#555', 1.2);
        balance(cx - 90, Y - 17, F2, -1);
        kit.arrow(ctx, cx - 60, Y - 52, cx - 60 - F2 * PXN, Y - 52, '#2b8a3e', 3);
        kit.txt(ctx, `F₂ = ${c.n(F2, 1)} ${c.t('Н', 'N')}`, cx - 60 - F2 * PXN / 2, Y - 66, { size: 12, color: '#2b8a3e' });
      }
      // the same trolley pulled by one balance with the resultant
      const R = signed(), Y2 = 300, c2 = 450;
      kit.txt(ctx, S.alone, 20, Y2 - 60, { align: 'left', size: 12, color: D.mute });
      kit.line(ctx, 20, Y2 + 14, W - 20, Y2 + 14, D.rule, 1.5);
      cart(c2, Y2);
      if (Math.abs(R) > 1e-9) {
        const d = Math.sign(R), hx = c2 + d * 60;
        kit.line(ctx, hx, Y2 - 17, hx + d * 30, Y2 - 17, '#555', 1.2);
        balance(hx + d * 30, Y2 - 17, Math.abs(R), d);
        kit.arrow(ctx, c2, Y2 - 52, c2 + R * PXN, Y2 - 52, D.red, 3);
        if (run) kit.txt(ctx, `R = ${c.n(Math.abs(R), 1)} ${c.t('Н', 'N')}`, c2 + R * PXN / 2, Y2 - 66, { size: 12, color: D.red, weight: 600 });
      } else if (run) kit.txt(ctx, 'R = 0', c2, Y2 - 52, { size: 13, color: D.red, weight: 600 });
    });
    c.msg.say(c.t('Күштерді белгілеп, «Қоя беру» батырмасын басыңыз.', 'Set the forces and press "Let go".'));
  },
});
