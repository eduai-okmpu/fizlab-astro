/** 7.5-3 Measuring force with a spring balance: division value, range and readings. */
import * as kit from '../../kit';
import { DYNAMOMETERS, BODIES, weight, readingOk, overloaded } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Динамометрдің өлшеу шегін және бөлік құнын анықтауды үйрену, әр түрлі денелердің салмағын өлшеу.',
    equipment: ['Үш динамометр: $1$ Н, $4$ Н, $10$ Н', 'Әр түрлі денелер: қыстырғыштар, кілттер, алма, суы бар стақан, кітап, тас'],
    theory: [
      'Динамометр — күшті өлшейтін құрал. Оның негізгі бөлігі серіппе: күш неғұрлым үлкен болса, серіппе соғұрлым көп созылады.',
      'Бөлік құны: екі сандық белгінің айырмасын олардың арасындағы бөліктер санына бөледі: $$c = {F_2 - F_1}/n$$',
      'Өлшеу шегінен үлкен күшті өлшеуге болмайды: серіппе бүлінеді. Өлшеу қателігі бөлік құнының жартысына тең: $$ΔF = c/2$$',
    ],
    steps: [
      'Динамометрді таңдап, оның өлшеу шегі мен бөлік құнын анықтаңыз. Бөлік құнын жазып тексеріңіз.',
      'Денені іліп, көрсеткішті ұлғайтқыш арқылы оқыңыз. Күшті жазыңыз.',
      'Әр денені ең қолайлы динамометрмен өлшеңіз: өлшеу шегі жететін, бірақ бөлік құны ең кіші.',
      'Кестеде дененің массасы $$m = F/g$$ арқылы есептеледі.',
    ],
    questions: [
      'Үш динамометрдің өлшеу шегі мен бөлік құны қандай?',
      'Неге кіші денелерді $1$ Н динамометрмен өлшеген дұрыс?',
      'Тасты $1$ Н динамометрге ілгенде не болды? Неге?',
    ],
  },
  en: {
    aim: 'To learn to find the range and the division value of a spring balance, and to measure the weight of different bodies.',
    equipment: ['Three spring balances: $1$ N, $4$ N, $10$ N', 'Different bodies: paper clips, keys, an apple, a glass of water, a book, a stone'],
    theory: [
      'A spring balance (dynamometer) measures force. Its main part is a spring: the larger the force, the more the spring stretches.',
      'Division value: subtract two numbered marks and divide by the number of divisions between them: $$c = {F_2 - F_1}/n$$',
      'Never measure a force larger than the range: the spring gets damaged. The reading uncertainty is half a division: $$ΔF = c/2$$',
    ],
    steps: [
      'Choose a spring balance and find its range and division value. Enter the division value and check it.',
      'Hang a body and read the pointer through the magnifier. Enter the force.',
      'Measure each body with the best balance: one whose range is enough but whose division value is the smallest.',
      'The table works out the mass of the body with $$m = F/g$$',
    ],
    questions: [
      'What are the range and the division value of each of the three balances?',
      'Why is it better to weigh small bodies with the $1$ N balance?',
      'What happened when you hung the stone on the $1$ N balance? Why?',
    ],
  },
};

const W = 900, H = 420, LEN = 300;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативке ілінген динамометр және өлшенетін денелер', dyn: 'Динамометр', body: 'Дене', hang: 'Ілу', off: 'Алу', cE: 'Бөлік құны c', F: 'Күш F', cOk: 'Дұрыс!', cBad: (v: string) => `Қате. Бөлік құны c = ${v} Н.`, need: 'Алдымен денені іліңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. F = ${v} Н.`, over: 'Шектен тыс! Серіппе тым көп созылды: бұл денені үлкенірек динамометрмен өлшеңіз.', col: { n: '№', b: 'Дене', d: 'Динамометр', c: 'c, Н', F: 'F, Н', m: 'm = F/g, г', ch: 'Тексеру' }, zoom: 'Ұлғайтқыш', check: 'Тексеру' },
      { scene: 'A spring balance on a stand and bodies to weigh', dyn: 'Spring balance', body: 'Body', hang: 'Hang', off: 'Take off', cE: 'Division value c', F: 'Force F', cOk: 'Correct!', cBad: (v: string) => `Wrong. The division value is c = ${v} N.`, need: 'Hang a body first.', ok: 'Correct!', bad: (v: string) => `Wrong. F = ${v} N.`, over: 'Over the range! The spring is stretched too far: weigh this body with a larger balance.', col: { n: 'No.', b: 'Body', d: 'Balance', c: 'c, N', F: 'F, N', m: 'm = F/g, g', ch: 'Check' }, zoom: 'Magnifier', check: 'Check' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let di = 1, bi = 2, on = false, shown = 0;
    const dy = () => DYNAMOMETERS[di];
    const F = () => (on ? weight(BODIES[bi].m) : 0);
    const dS = c.select<string>({ label: S.dyn, options: DYNAMOMETERS.map((d, i) => ({ value: String(i), text: `${c.n(d.max, 0)} ${c.t('Н', 'N')}` })), value: '1', onChange: (v) => { di = Number(v); on = false; } });
    const bS = c.select<string>({ label: S.body, options: BODIES.map((b, i) => ({ value: String(i), text: b[c.lang] })), value: '2', onChange: (v) => { bi = Number(v); on = false; } });
    const hB = c.button(S.hang, () => { on = true; fE.clear(); if (overloaded(F(), dy().max)) c.msg.say(S.over); });
    const oB = c.button(S.off, () => { on = false; });
    const cEn = c.entry({ label: S.cE, unit: c.t('Н', 'N') });
    const cB = c.button(S.check, () => {
      const a = cEn.read(); if (a === null) return;
      c.msg.say(Math.abs(a - dy().c) < 1e-6 + kit.slack(dy().c) ? S.cOk : S.cBad(c.n(dy().c, 2)));
    });
    const fE = c.entry({ label: S.F, unit: c.t('Н', 'N') });
    type Row = { b: number; d: number; F: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = fE.read();
      if (a === null || !on) { c.msg.say(S.need); return; }
      if (overloaded(F(), dy().max)) { c.msg.say(S.over); return; }
      const ok = readingOk(a, F(), dy().c);
      table.add({ b: bi, d: di, F: a, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(F(), 2)));
      c.result({ body: BODIES[bi].id, F: a });
    }, 'pri');
    c.panel(c.group('', dS.el, cEn.el, c.acts(cB)), c.group('', bS.el, c.acts(hB, oB)), c.group('', fE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.b, cell: (r) => BODIES[r.b][c.lang] },
      { head: S.col.d, cell: (r) => `${DYNAMOMETERS[r.d].max} ${c.t('Н', 'N')}` },
      { head: S.col.c, cell: (r) => c.n(DYNAMOMETERS[r.d].c, 2) },
      { head: S.col.F, cell: (r) => c.n(r.F, 2) },
      { head: S.col.m, cell: (r) => c.n((r.F / 9.8) * 1000, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const body = (x: number, y: number) => {
      const b = BODIES[bi];
      if (b.id === 'apple') { kit.circle(ctx, x, y + 26, 24, '#e03131', '#9c1c1c'); kit.line(ctx, x, y, x, y + 4, '#555', 2); return; }
      if (b.id === 'cup') { kit.line(ctx, x, y, x, y + 6, '#555', 1.2); kit.box(ctx, x - 22, y + 6, 44, 60, 'rgba(126,186,236,0.5)', D.glass, 4); return; }
      if (b.id === 'book') { kit.line(ctx, x, y, x, y + 6, '#555', 1.2); kit.box(ctx, x - 40, y + 6, 80, 54, '#2f6fdf', '#1d4ea8', 3); return; }
      if (b.id === 'stone') { kit.line(ctx, x, y, x, y + 6, '#555', 1.2); ctx.fillStyle = '#8d8f94'; ctx.beginPath(); ctx.ellipse(x, y + 34, 38, 28, 0.2, 0, Math.PI * 2); ctx.fill(); return; }
      if (b.id === 'keys') { kit.circle(ctx, x, y + 10, 8, '#fff', D.metalDark); kit.box(ctx, x - 4, y + 16, 8, 34, '#d4af37', '#9c7c14', 2); kit.box(ctx, x + 4, y + 16, 7, 30, '#c0c4cc', D.metalDark, 2); return; }
      for (let i = 0; i < 6; i++) kit.box(ctx, x - 6, y + i * 10, 12, 9, 'transparent', D.metalDark, 3);
    };
    c.view3d(() => ({ d: dy(), b: BODIES[bi], on, F: shown }));
    c.loop((dt) => {
      const target = Math.min(F(), dy().max * 1.08);
      shown += (target - shown) * Math.min(1, dt * 6);
      st.begin();
      kit.box(ctx, 100, 20, 10, H - 40, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 100, 20, 200, 10, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 60, H - 24, 200, 14, '#d5d8de', D.metalDark, 3);
      const X = 250, d = dy();
      const minor = d.c, major = d.max <= 1 ? 0.1 : 1;
      const hook = kit.dynamometer(ctx, X, 48, shown, d.max, { minor, major, len: LEN, unit: c.t('Н', 'N') });
      if (on) body(X, hook);
      const yp = 48 + 16 + Math.min(shown, d.max * 1.02) * (LEN / d.max);
      kit.inset(ctx, [X - 24, yp - 18, 70, 36], [480, 40, 340, 176], () => { kit.dynamometer(ctx, X, 48, shown, d.max, { minor, major, len: LEN }); }, S.zoom);
      if (on && overloaded(F(), d.max)) kit.txtWrap(ctx, S.over, 650, 260, 380, { size: 13, color: D.red, weight: 600 });
    });
    c.msg.say(c.t('Динамометрдің бөлік құнын анықтап, денені іліңіз.', 'Find the division value, then hang a body.'));
  },
});
